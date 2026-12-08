package com.forja2.app;

import android.content.SharedPreferences;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;
import com.google.mlkit.vision.codescanner.GmsBarcodeScanning;
import org.json.JSONObject;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;

public class MainActivity extends androidx.activity.ComponentActivity {
  private androidx.activity.result.ActivityResultLauncher<java.util.Set<String>> saludLanza;
  private WebView web;
  private ValueCallback<Uri[]> pendiente;
  private String copia;
  private android.speech.tts.TextToSpeech voz;
  private boolean vozLista;

  private void js(String codigo) { runOnUiThread(() -> web.evaluateJavascript(codigo, null)); }

  /* funciones que la página local puede pedir al móvil */
  class Puente {
    @JavascriptInterface public void widgetEstilo(String fondo, String texto, String acento, String diseno, int opacidad) {
      Pasos.pref(MainActivity.this).edit().putString("wfondo", fondo).putString("wtexto", texto).putString("wacento", acento)
        .putString("wdis", diseno).putInt("walfa", opacidad).apply();
      WidgetPasos.pinta(MainActivity.this);
    }
    @JavascriptInterface public void widgetFondo(String fondo2, String deco) {
      Pasos.pref(MainActivity.this).edit().putString("wfondo2", fondo2).putString("wdec", deco).apply();
    }
    @JavascriptInterface public void widgetTam(String t) { Pasos.pref(MainActivity.this).edit().putString("wtam", t).apply(); }
    @JavascriptInterface public boolean anadirWidgetTipo(String tipo) {
      android.appwidget.AppWidgetManager m = android.appwidget.AppWidgetManager.getInstance(MainActivity.this);
      if (!m.isRequestPinAppWidgetSupported()) return false;
      Class<?> k = tipo.equals("mini") ? WidgetPasosMini.class : tipo.equals("grande") ? WidgetPasosGrande.class : WidgetPasos.class;
      return m.requestPinAppWidget(new android.content.ComponentName(MainActivity.this, k), null, null);
    }
    @JavascriptInterface public String pasosHist() { return Pasos.pref(MainActivity.this).getString("hist", "{}"); }
    @JavascriptInterface public boolean widgetPuesto() {
      android.appwidget.AppWidgetManager m = android.appwidget.AppWidgetManager.getInstance(MainActivity.this);
      for (Class<?> k : new Class<?>[]{WidgetPasos.class, WidgetPasosMini.class, WidgetPasosGrande.class})
        if (m.getAppWidgetIds(new android.content.ComponentName(MainActivity.this, k)).length > 0) return true;
      return false;
    }
    @JavascriptInterface public boolean anadirWidget() {
      try {
        android.appwidget.AppWidgetManager m = android.appwidget.AppWidgetManager.getInstance(MainActivity.this);
        if (!m.isRequestPinAppWidgetSupported()) return false;
        return m.requestPinAppWidget(new android.content.ComponentName(MainActivity.this, WidgetPasos.class), null, null);
      } catch (Exception e) { return false; }
    }
    @JavascriptInterface public void widgetDatos(float peso, float altura, float extraKm, float extraKcal) {
      Pasos.pref(MainActivity.this).edit().putFloat("wpeso", peso).putFloat("walt", altura).putFloat("wkm", extraKm)
        .putFloat("wkcal", extraKcal).putString("wdia", Pasos.hoy()).apply();
      WidgetPasos.pinta(MainActivity.this);
    }
    @JavascriptInterface public void pasos() {
      runOnUiThread(() -> {
        if (android.os.Build.VERSION.SDK_INT >= 29
            && checkSelfPermission("android.permission.ACTIVITY_RECOGNITION") != android.content.pm.PackageManager.PERMISSION_GRANTED) {
          requestPermissions(new String[]{"android.permission.ACTIVITY_RECOGNITION"}, 4);
          return;
        }
        leerPasos();
      });
    }
    @JavascriptInterface public void saludConectar() {
      runOnUiThread(() -> {
        int st = Salud.estado(MainActivity.this);
        if (st != 3) {
          js("saludEstado('falta')");
          try { startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=" + Salud.PAQ))); } catch (Exception e) {}
          return;
        }
        new Thread(() -> {
          if (Salud.concedidos(MainActivity.this).contains(Salud.PERM)) { js("saludEstado('ok')"); leerSalud(); }
          else runOnUiThread(() -> { try { saludLanza.launch(java.util.Collections.singleton(Salud.PERM)); } catch (Exception e) { js("saludEstado('no')"); } });
        }).start();
      });
    }
    @JavascriptInterface public void saludPasos() { leerSalud(); }
    @JavascriptInterface public void recordarAgua(boolean activo) {
      runOnUiThread(() -> {
        if (activo && android.os.Build.VERSION.SDK_INT >= 33
            && checkSelfPermission("android.permission.POST_NOTIFICATIONS") != android.content.pm.PackageManager.PERMISSION_GRANTED)
          requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"}, 3);
        Agua.programa(MainActivity.this, activo);
      });
    }
    @JavascriptInterface public void decir(String texto) {
      if (vozLista) voz.speak(texto, android.speech.tts.TextToSpeech.QUEUE_FLUSH, null, "forja");
    }
    @JavascriptInterface public int version() {
      try { return getPackageManager().getPackageInfo(getPackageName(), 0).versionCode; }
      catch (Exception e) { return 0; }
    }
    @JavascriptInterface public void escanear() {
      runOnUiThread(() -> GmsBarcodeScanning.getClient(MainActivity.this).startScan()
        .addOnSuccessListener(c -> { if (c.getRawValue() != null) js("codigoLeido(" + JSONObject.quote(c.getRawValue()) + ")"); })
        .addOnFailureListener(e -> js("alert('No se pudo abrir el escáner. Escribe el número del código.')")));
    }
    @JavascriptInterface public void exportar(String datos, String nombre) {
      runOnUiThread(() -> {
        copia = datos;
        Intent i = new Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/json").putExtra(Intent.EXTRA_TITLE, nombre);
        try { startActivityForResult(i, 2); } catch (Exception e) { js("alert('No se pudo guardar.')"); }
      });
    }
    @JavascriptInterface public void pantalla(boolean encendida) {
      runOnUiThread(() -> {
        if (encendida) getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
        else getWindow().clearFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
      });
    }
    @JavascriptInterface public void descargas() {
      startActivity(new Intent(Intent.ACTION_VIEW, Uri.parse("https://github.com/Adriii192/Forja2/releases/latest")));
    }
  }

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    saludLanza = registerForActivityResult(androidx.health.connect.client.PermissionController.Companion.createRequestPermissionResultContract(Salud.PAQ), granted -> {
      boolean ok = granted != null && granted.contains(Salud.PERM);
      js("saludEstado('" + (ok ? "ok" : "no") + "')");
      if (ok) leerSalud();
    });
    web = new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.getSettings().setMediaPlaybackRequiresUserGesture(false);
    voz = new android.speech.tts.TextToSpeech(this, estado -> {
      if (estado == android.speech.tts.TextToSpeech.SUCCESS) {
        voz.setLanguage(new java.util.Locale("es", "ES"));
        voz.setSpeechRate(1.15f);
        vozLista = true;
      }
    });
    web.setWebViewClient(new WebViewClient());
    web.addJavascriptInterface(new Puente(), "Android");
    web.setWebChromeClient(new WebChromeClient() {
      /* avisos sin el título "La página file:// dice" */
      @Override public boolean onJsAlert(WebView v, String url, String msg, JsResult r) {
        new android.app.AlertDialog.Builder(MainActivity.this).setMessage(msg)
          .setPositiveButton("Aceptar", (d, w) -> r.confirm()).setOnCancelListener(d -> r.cancel()).show();
        return true;
      }
      @Override public boolean onJsConfirm(WebView v, String url, String msg, JsResult r) {
        new android.app.AlertDialog.Builder(MainActivity.this).setMessage(msg)
          .setPositiveButton("Aceptar", (d, w) -> r.confirm()).setNegativeButton("Cancelar", (d, w) -> r.cancel())
          .setOnCancelListener(d -> r.cancel()).show();
        return true;
      }
      @Override public boolean onShowFileChooser(WebView v, ValueCallback<Uri[]> cb, FileChooserParams p) {
        if (pendiente != null) pendiente.onReceiveValue(null);
        pendiente = cb;
        try { startActivityForResult(p.createIntent(), 1); }
        catch (Exception e) { pendiente = null; return false; }
        return true;
      }
    });
    setContentView(web);
    web.loadUrl("file:///android_asset/index.html");
  }

  private void leerSalud() {
    new Thread(() -> { if (Salud.estado(this) != 3) return; long n = Salud.pasosHoy(this); if (n >= 0) js("saludLeidos(" + n + ")"); }).start();
  }

  private void leerPasos() {
    Pasos.arregla(this);
    getSharedPreferences("forja", MODE_PRIVATE).edit().putBoolean("pactivo", true).apply();
    Pasos.programa(this);
    PasosServicio.arranca(this);
    final boolean[] respondido = {false};
    if (!Pasos.lee(this, v -> { long n = Pasos.hoyPasos(this, v); respondido[0] = true; js("pasosLeidos(" + n + ")"); WidgetPasos.pinta(this); })) { js("pasosLeidos(-1)"); return; }
    /* si el sensor no contesta enseguida, usamos lo que el servicio ya tiene guardado */
    new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> {
      SharedPreferences q = Pasos.pref(this);
      if (!respondido[0] && Pasos.hoy().equals(q.getString("pdia", ""))) js("pasosLeidos(" + q.getLong("pult", 0) + ")");
    }, 1500);
  }

  @Override public void onRequestPermissionsResult(int req, String[] p, int[] r) {
    if (req == 4 && r.length > 0 && r[0] == android.content.pm.PackageManager.PERMISSION_GRANTED) leerPasos();
  }

  @Override protected void onDestroy() {
    if (voz != null) voz.shutdown();
    super.onDestroy();
  }

  @Override protected void onActivityResult(int req, int res, Intent data) {
    if (req == 2) {
      if (res == RESULT_OK && data != null && data.getData() != null && copia != null) {
        try (OutputStream o = getContentResolver().openOutputStream(data.getData(), "wt")) {
          o.write(copia.getBytes(StandardCharsets.UTF_8));
          js("alert('Copia guardada ✅')");
        } catch (Exception e) { js("alert('No se pudo guardar la copia.')"); }
      }
      copia = null;
    }
    if (req == 1 && pendiente != null) {
      pendiente.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
      pendiente = null;
    }
  }

  @Override public void onBackPressed() {
    web.evaluateJavascript("window.atras&&window.atras()", r -> { if (!"true".equals(r)) finish(); });
  }
}
