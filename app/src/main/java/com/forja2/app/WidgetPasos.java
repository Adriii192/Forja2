package com.forja2.app;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.graphics.Color;
import android.widget.RemoteViews;
import java.util.Locale;

/* Widget de pantalla de inicio: pasos, distancia y calorías de hoy. Estilo editable desde la app. */
public class WidgetPasos extends AppWidgetProvider {

  static int color(String s, int defecto) { try { return Color.parseColor(s); } catch (Exception e) { return defecto; } }

  static void pinta(Context c) {
    AppWidgetManager m = AppWidgetManager.getInstance(c);
    int[] ids = m.getAppWidgetIds(new ComponentName(c, WidgetPasos.class));
    if (ids.length == 0) return;
    SharedPreferences p = Pasos.pref(c);
    String hoy = Pasos.hoy();
    long pasos = hoy.equals(p.getString("pdia", "")) ? p.getLong("pult", 0) : 0;
    float altura = p.getFloat("walt", 170), peso = p.getFloat("wpeso", 70);
    boolean extraHoy = hoy.equals(p.getString("wdia", ""));
    float km = pasos * altura * 0.415f / 100000f, kcal = km * peso * 0.55f;
    if (extraHoy) { km += p.getFloat("wkm", 0); kcal += p.getFloat("wkcal", 0); }
    String d = p.getString("wdis", "a");
    int layout = d.equals("b") ? R.layout.widget_b : d.equals("c") ? R.layout.widget_c : R.layout.widget_a;
    int fondo = color(p.getString("wfondo", "#141414"), 0xFF141414), texto = color(p.getString("wtexto", "#FFFFFF"), 0xFFFFFFFF),
        acento = color(p.getString("wacento", "#CCFF44"), 0xFFCCFF44);
    int alfa = Math.max(0, Math.min(255, p.getInt("walfa", 100) * 255 / 100));
    Intent abrir = new Intent(c, MainActivity.class);
    PendingIntent pi = PendingIntent.getActivity(c, 30, abrir, PendingIntent.FLAG_IMMUTABLE);
    for (int id : ids) {
      RemoteViews v = new RemoteViews(c.getPackageName(), layout);
      v.setInt(R.id.bg, "setColorFilter", fondo);
      v.setInt(R.id.bg, "setImageAlpha", alfa);
      v.setTextViewText(R.id.tvPasos, String.format(new Locale("es", "ES"), "%,d", pasos));
      v.setTextViewText(R.id.tvKm, String.format(new Locale("es", "ES"), "%.1f", km));
      v.setTextViewText(R.id.tvKcal, String.valueOf(Math.round(kcal)));
      for (int t : new int[]{R.id.tvPasos, R.id.tvKm, R.id.tvKcal}) v.setTextColor(t, acento);
      for (int t : new int[]{R.id.lblPasos, R.id.lblKm, R.id.lblKcal}) v.setTextColor(t, texto);
      v.setOnClickPendingIntent(R.id.raiz, pi);
      m.updateAppWidget(id, v);
    }
  }

  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
    pinta(c);                                   // primero lo último que sabemos
    if (!Pasos.pref(c).getBoolean("pactivo", false)) return;
    PendingResult r = goAsync();                // y luego una lectura fresca del sensor
    boolean ok = Pasos.lee(c, v -> { Pasos.hoyPasos(c, v); pinta(c); r.finish(); });
    if (!ok) { r.finish(); return; }
    new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> { try { r.finish(); } catch (Exception e) {} }, 8000);
  }
}
