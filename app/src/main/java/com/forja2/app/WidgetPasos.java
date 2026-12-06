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

  static void tam(RemoteViews v, int id, float sp) { v.setTextViewTextSize(id, android.util.TypedValue.COMPLEX_UNIT_SP, Math.max(7f, sp)); }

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
    int layout = d.equals("b") ? R.layout.widget_b : d.equals("c") ? R.layout.widget_c : d.equals("d") ? R.layout.widget_d : R.layout.widget_a;
    String tam = p.getString("wtam", "n");
    float fTam = tam.equals("p") ? .8f : tam.equals("g") ? 1.2f : 1f;
    int fondo = color(p.getString("wfondo", "#141414"), 0xFF141414), texto = color(p.getString("wtexto", "#FFFFFF"), 0xFFFFFFFF),
        acento = color(p.getString("wacento", "#CCFF44"), 0xFFCCFF44);
    int alfa = Math.max(0, Math.min(255, p.getInt("walfa", 100) * 255 / 100));
    Intent abrir = new Intent(c, MainActivity.class);
    PendingIntent pi = PendingIntent.getActivity(c, 30, abrir, PendingIntent.FLAG_IMMUTABLE);
    String f2s = p.getString("wfondo2", ""), dec = p.getString("wdec", "n");
    int fondo2 = f2s.isEmpty() ? fondo : color(f2s, fondo);
    float dens = c.getResources().getDisplayMetrics().density;
    for (int id : ids) {
      RemoteViews v = new RemoteViews(c.getPackageName(), layout);
      Bundle op = m.getAppWidgetOptions(id);
      int wd = op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH, 250), hd = op.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_HEIGHT, 110);
      int bw = Math.max(200, Math.min(720, Math.round(wd * dens))), bh = Math.max(80, Math.min(480, Math.round(hd * dens)));
      if (bw * bh > 720 * 480) bh = 480;
      float refW = d.equals("b") ? 170f : d.equals("d") ? 110f : 250f, refH = d.equals("b") ? 110f : d.equals("c") ? 40f : d.equals("d") ? 44f : 80f;
      float es = Math.max(.45f, Math.min(1.25f, Math.min(wd / refW, hd / refH))) * fTam;
      v.setImageViewBitmap(R.id.bg, fondo(bw, bh, fondo, fondo2, dec, acento));
      v.setInt(R.id.bg, "setImageAlpha", alfa);
      v.setTextViewText(R.id.tvPasos, String.format(new Locale("es", "ES"), "%,d", pasos));
      boolean solo = d.equals("d");
      if (!solo) {
        v.setTextViewText(R.id.tvKm, String.format(new Locale("es", "ES"), "%.1f", km));
        v.setTextViewText(R.id.tvKcal, String.valueOf(Math.round(kcal)));
      }
      for (int t : solo ? new int[]{R.id.tvPasos} : new int[]{R.id.tvPasos, R.id.tvKm, R.id.tvKcal}) v.setTextColor(t, acento);
      for (int t : solo ? new int[]{R.id.lblPasos} : new int[]{R.id.lblPasos, R.id.lblKm, R.id.lblKcal}) v.setTextColor(t, texto);
      if (d.equals("b")) { tam(v, R.id.tvPasos, 40 * es); tam(v, R.id.tvKm, 17 * es); tam(v, R.id.tvKcal, 17 * es); tam(v, R.id.lblPasos, 13 * es); tam(v, R.id.lblKm, 12 * es); tam(v, R.id.lblKcal, 12 * es); }
      else if (d.equals("c")) { tam(v, R.id.tvPasos, 17 * es); tam(v, R.id.tvKm, 17 * es); tam(v, R.id.tvKcal, 17 * es); tam(v, R.id.lblPasos, 11 * es); tam(v, R.id.lblKm, 11 * es); tam(v, R.id.lblKcal, 11 * es); }
      else if (d.equals("d")) { tam(v, R.id.tvPasos, 26 * es); tam(v, R.id.lblPasos, 14 * es); }
      else { tam(v, R.id.tvPasos, 24 * es); tam(v, R.id.tvKm, 24 * es); tam(v, R.id.tvKcal, 24 * es); tam(v, R.id.lblPasos, 12 * es); tam(v, R.id.lblKm, 12 * es); tam(v, R.id.lblKcal, 12 * es); }
      v.setOnClickPendingIntent(R.id.raiz, pi);
      m.updateAppWidget(id, v);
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
