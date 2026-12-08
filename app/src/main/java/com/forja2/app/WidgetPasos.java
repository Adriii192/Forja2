package com.forja2.app;

import android.app.PendingIntent;
import android.appwidget.*;
import android.content.*;
import android.graphics.*;
import android.os.Bundle;
import android.widget.RemoteViews;
import java.util.Locale;

/* Widget de pantalla de inicio: pasos, distancia y calorías de hoy. Estilo editable desde la app. */
public class WidgetPasos extends AppWidgetProvider {

  static int color(String s, int defecto) { try { return Color.parseColor(s); } catch (Exception e) { return defecto; } }

  /* fondo dibujado: degradado de dos colores + adorno, con esquinas redondas */
  static Bitmap fondo(int w, int h, int c1, int c2, String dec, int acento) {
    Bitmap b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
    Canvas cv = new Canvas(b);
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    p.setShader(new LinearGradient(0, 0, w, h, c1, c2, Shader.TileMode.CLAMP));
    cv.drawRect(0, 0, w, h, p);
    p.setShader(null);
    int suave = (acento & 0x00FFFFFF);
    float u = h / 110f;
    switch (dec) {
      case "r": p.setColor(suave | 0x28000000); p.setStrokeWidth(9 * u); p.setStyle(Paint.Style.STROKE);
        for (float x = -h; x < w + h; x += 34 * u) cv.drawLine(x, h, x + h, 0, p); break;
      case "c": p.setStyle(Paint.Style.FILL); p.setColor(suave | 0x33000000); cv.drawCircle(w * 0.92f, h * 0.05f, h * 0.85f, p);
        p.setColor(suave | 0x26000000); cv.drawCircle(w * 0.06f, h * 1.0f, h * 0.55f, p); break;
      case "o": p.setStyle(Paint.Style.FILL);
        for (int k = 0; k < 2; k++) { Path o = new Path(); float base = h * (0.72f + k * 0.14f); o.moveTo(0, h);
          for (int x = 0; x <= w; x += 6) o.lineTo(x, base + (float) Math.sin(x / (w / 7f) + k * 2) * h * 0.07f);
          o.lineTo(w, h); o.close(); p.setColor(suave | (k == 0 ? 0x3A000000 : 0x2A000000)); cv.drawPath(o, p); } break;
      case "z": p.setStyle(Paint.Style.FILL); p.setTextSize(h * 0.95f); p.setColor(suave | 0x44000000); cv.save(); cv.rotate(-18, w * 0.88f, h * 0.5f);
        cv.drawText("\uD83D\uDC5F", w * 0.74f, h * 0.85f, p); cv.restore(); break;
      case "b": p.setStyle(Paint.Style.FILL); p.setColor(acento); cv.drawRect(0, h - 7 * u, w, h, p);
        p.setColor(suave | 0x55000000); cv.drawRect(0, h - 14 * u, w * 0.45f, h - 9 * u, p); break;
      default: break;
    }
    // esquinas redondas con borde suave
    Paint m = new Paint(Paint.ANTI_ALIAS_FLAG);
    m.setXfermode(new PorterDuffXfermode(PorterDuff.Mode.DST_IN));
    Bitmap mask = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
    new Canvas(mask).drawRoundRect(new RectF(0, 0, w, h), h * 0.2f, h * 0.2f, new Paint(Paint.ANTI_ALIAS_FLAG) {{ setColor(0xFFFFFFFF); }});
    cv.drawBitmap(mask, 0, 0, m);
    mask.recycle();
    return b;
  }

  /* ---- texto dibujado directamente en la imagen: así el tamaño elegido se ve igual en cualquier escritorio ---- */
  static final class Tr { String s; int col; boolean neg; Tr(String s, int col, boolean neg) { this.s = s; this.col = col; this.neg = neg; } }

  static float cabe(Paint p, boolean neg, String s, float maxW, float maxS) {
    p.setFakeBoldText(neg); p.setTextSize(100f);
    float w = p.measureText(s);
    return Math.min(maxS, 100f * maxW / Math.max(1f, w));
  }

  static void centro(Canvas cv, Paint p, String s, float cx, float cy, float size, int col, boolean neg) {
    p.setTextAlign(Paint.Align.CENTER); p.setFakeBoldText(neg); p.setTextSize(size); p.setColor(col);
    Paint.FontMetrics fm = p.getFontMetrics();
    cv.drawText(s, cx, cy - (fm.ascent + fm.descent) / 2f, p);
  }

  /* varias piezas de texto con colores distintos en una sola línea centrada */
  static float linea(Canvas cv, Paint p, Tr[] tr, float cx, float cy, float maxW, float maxS, float f, boolean dibuja) {
    p.setTextAlign(Paint.Align.LEFT);
    float w100 = 0;
    p.setTextSize(100f);
    for (Tr t : tr) { p.setFakeBoldText(t.neg); w100 += p.measureText(t.s); }
    float size = Math.min(maxS, 100f * maxW / Math.max(1f, w100)) * f;
    if (!dibuja) return size;
    float w = 0;
    p.setTextSize(size);
    for (Tr t : tr) { p.setFakeBoldText(t.neg); w += p.measureText(t.s); }
    float x = cx - w / 2f;
    Paint.FontMetrics fm = p.getFontMetrics();
    float y = cy - (fm.ascent + fm.descent) / 2f;
    for (Tr t : tr) { p.setFakeBoldText(t.neg); p.setColor(t.col); cv.drawText(t.s, x, y, p); x += p.measureText(t.s); }
    return size;
  }

  static void textos(Canvas cv, int W, int H, String d, String pasos, String km, String kcal, int acento, int texto, float f) {
    Paint p = new Paint(Paint.ANTI_ALIAS_FLAG);
    if (d.equals("b")) {
      float sP = cabe(p, true, pasos, W * .8f, H * .46f) * f, sL = cabe(p, false, "\uD83D\uDC5F pasos hoy", W * .7f, H * .16f) * f;
      Tr[] fila = { new Tr(km, acento, true), new Tr(" km    ", texto, false), new Tr(kcal, acento, true), new Tr(" kcal", texto, false) };
      float sF = linea(cv, p, fila, 0, 0, W * .88f, H * .2f, f, false);
      float tot = sP * 1.05f + sL * 1.15f + sF * 1.2f, top = (H - tot) / 2f;
      centro(cv, p, pasos, W / 2f, top + sP * .52f, sP, acento, true);
      centro(cv, p, "\uD83D\uDC5F pasos hoy", W / 2f, top + sP * 1.05f + sL * .55f, sL, texto, false);
      linea(cv, p, fila, W / 2f, top + sP * 1.05f + sL * 1.15f + sF * .6f, W * .88f, H * .2f, f, true);
    } else if (d.equals("c")) {
      Tr[] l = { new Tr(pasos, acento, true), new Tr(" \uD83D\uDC5F   ", texto, false), new Tr(km, acento, true), new Tr(" km   ", texto, false), new Tr(kcal, acento, true), new Tr(" kcal", texto, false) };
      linea(cv, p, l, W / 2f, H / 2f, W * .92f, H * .5f, f, true);
    } else if (d.equals("d")) {
      Tr[] l = { new Tr("\uD83D\uDC5F ", texto, false), new Tr(pasos, acento, true) };
      linea(cv, p, l, W / 2f, H / 2f, W * .9f, H * .52f, f, true);
    } else {
      String[] n = { pasos, km, kcal }, e = { "\uD83D\uDC5F pasos", "\uD83D\uDCCF km", "\uD83D\uDD25 kcal" };
      float colW = W / 3f, sN = 1e9f, sL = 1e9f;
      for (int i = 0; i < 3; i++) { sN = Math.min(sN, cabe(p, true, n[i], colW * .88f, H * .42f)); sL = Math.min(sL, cabe(p, false, e[i], colW * .92f, H * .2f)); }
      sN *= f; sL = Math.min(sL * f, sN * .55f);
      float tot = sN * 1.05f + sL * 1.15f, top = (H - tot) / 2f;
      for (int i = 0; i < 3; i++) {
        centro(cv, p, n[i], colW * (i + .5f), top + sN * .52f, sN, acento, true);
        centro(cv, p, e[i], colW * (i + .5f), top + sN * 1.05f + sL * .58f, sL, texto, false);
      }
    }
  }

  /* tamaños: pequeño / normal / grande (se calculan sobre lo máximo que cabe, así siempre se nota el cambio) */
  static float factor(String t) { return t.equals("p") ? .62f : t.equals("g") ? 1f : .8f; }

  static void pinta(Context c) {
    AppWidgetManager m = AppWidgetManager.getInstance(c);
    Class<?>[] tipos = { WidgetPasos.class, WidgetPasosMini.class, WidgetPasosGrande.class };
    SharedPreferences p = Pasos.pref(c);
    String hoy = Pasos.hoy();
    long pasos = hoy.equals(p.getString("pdia", "")) ? p.getLong("pult", 0) : 0;
    float altura = p.getFloat("walt", 170), peso = p.getFloat("wpeso", 70);
    boolean extraHoy = hoy.equals(p.getString("wdia", ""));
    float km = pasos * altura * 0.415f / 100000f, kcal = km * peso * 0.55f;
    if (extraHoy) { km += p.getFloat("wkm", 0); kcal += p.getFloat("wkcal", 0); }
    String dElegido = p.getString("wdis", "a");
    float f = factor(p.getString("wtam", "n"));
    int fondo = color(p.getString("wfondo", "#141414"), 0xFF141414), texto = color(p.getString("wtexto", "#FFFFFF"), 0xFFFFFFFF),
        acento = color(p.getString("wacento", "#CCFF44"), 0xFFCCFF44);
    int alfa = Math.max(0, Math.min(255, p.getInt("walfa", 100) * 255 / 100));
    PendingIntent pi = PendingIntent.getActivity(c, 30, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    String f2s = p.getString("wfondo2", ""), dec = p.getString("wdec", "n");
    int fondo2 = f2s.isEmpty() ? fondo : color(f2s, fondo);
    float dens = c.getResources().getDisplayMetrics().density;
    Locale es = new Locale("es", "ES");
    String sPasos = String.format(es, "%,d", pasos), sKm = String.format(es, "%.1f", km), sKcal = String.valueOf(Math.round(kcal));
    for (Class<?> tipo : tipos) {
      int[] ids = m.getAppWidgetIds(new ComponentName(c, tipo));
      for (int id : ids) {
        RemoteViews v = new RemoteViews(c.getPackageName(), R.layout.widget_img);
        Bundle op = m.getAppWidgetOptions(id);
        int wd = op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250), hd = op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 80);
        float bw = Math.max(60f, wd * dens), bh = Math.max(60f, hd * dens);
        float esc = Math.min(1f, Math.min(720f / bw, 480f / bh));
        int W = Math.max(40, Math.round(bw * esc)), H = Math.max(40, Math.round(bh * esc));
        String d = tipo == WidgetPasosMini.class ? "d" : dElegido;
        if (tipo != WidgetPasosMini.class && W < H * 1.35f && !d.equals("b")) d = "d";   // casi cuadrado: solo pasos
        Bitmap fb = fondo(W, H, fondo, fondo2, dec, acento), b = Bitmap.createBitmap(W, H, Bitmap.Config.ARGB_8888);
        Canvas cv = new Canvas(b);
        Paint ap = new Paint(Paint.ANTI_ALIAS_FLAG); ap.setAlpha(alfa);   // la opacidad es solo del fondo; el texto siempre se ve
        cv.drawBitmap(fb, 0, 0, ap);
        fb.recycle();
        textos(cv, W, H, d, sPasos, sKm, sKcal, acento, texto, f);
        v.setImageViewBitmap(R.id.bg, b);
        v.setOnClickPendingIntent(R.id.raiz, pi);
        m.updateAppWidget(id, v);
      }
    }
  }

  @Override public void onAppWidgetOptionsChanged(Context c, AppWidgetManager m, int id, Bundle o) { pinta(c); }

  @Override public void onUpdate(Context c, AppWidgetManager m, int[] ids) {
    pinta(c);                                   // primero lo último que sabemos
    if (!Pasos.pref(c).getBoolean("pactivo", false)) return;
    PendingResult r = goAsync();                // y luego una lectura fresca del sensor
    boolean ok = Pasos.lee(c, v -> { Pasos.hoyPasos(c, v); pinta(c); r.finish(); });
    if (!ok) { r.finish(); return; }
    new android.os.Handler(android.os.Looper.getMainLooper()).postDelayed(() -> { try { r.finish(); } catch (Exception e) {} }, 8000);
  }
}
