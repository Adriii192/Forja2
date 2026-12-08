package com.forja2.app;

import android.app.*;
import android.content.*;
import android.hardware.*;
import java.text.SimpleDateFormat;
import java.util.*;

/* Cuenta pasos con el sensor del móvil. El sensor da los pasos desde el último arranque;
   a medianoche guardamos la cifra para saber los de cada día. */
public class Pasos extends BroadcastReceiver {
  interface Lectura { void ok(float contador); }

  static String hoy() { return new SimpleDateFormat("yyyy-MM-dd", Locale.US).format(new Date()); }
  static SharedPreferences pref(Context c) { return c.getSharedPreferences("forja", Context.MODE_PRIVATE); }

  /* lee el contador una vez; devuelve false si no hay sensor */
  static boolean lee(Context c, Lectura l) {
    SensorManager sm = (SensorManager) c.getSystemService(Context.SENSOR_SERVICE);
    Sensor s = sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
    if (s == null) return false;
    sm.registerListener(new SensorEventListener() {
      boolean hecho;
      @Override public void onSensorChanged(SensorEvent e) {
        if (hecho) return; hecho = true; sm.unregisterListener(this); l.ok(e.values[0]);
      }
      @Override public void onAccuracyChanged(Sensor x, int a) {}
    }, s, SensorManager.SENSOR_DELAY_NORMAL);
    return true;
  }

  /* pasos de hoy a partir del contador */
  static void guardaHist(Context c, String dia, long n) {
    if (dia == null || dia.isEmpty() || n <= 0) return;
    try {
      org.json.JSONObject o = new org.json.JSONObject(pref(c).getString("hist", "{}"));
      o.put(dia, n);
      pref(c).edit().putString("hist", o.toString()).apply();
    } catch (Exception e) {}
  }

  static long hoyPasos(Context c, float contador) {
    SharedPreferences p = pref(c);
    String d = hoy();
    if (!d.equals(p.getString("pdia", ""))) {
      guardaHist(c, p.getString("pdia", ""), p.getLong("pult", 0));        // primer dato del día: empieza aquí
      p.edit().putString("pdia", d).putFloat("pbase", contador).putLong("pprev", 0).apply();
    }
    float base = p.getFloat("pbase", 0);
    if (contador < base) { p.edit().putLong("pprev", p.getLong("pult", 0)).putFloat("pbase", 0).apply(); base = 0; }   // el móvil se reinició: guardamos lo de hoy
    long n = p.getLong("pprev", 0) + (long) (contador - base);
    if (n < 0) n = 0;
    p.edit().putLong("pult", n).apply();
    return n;
  }

  static void programa(Context c) {
    AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent p = PendingIntent.getBroadcast(c, 20, new Intent(c, Pasos.class).setAction("MEDIANOCHE"),
        PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    Calendar m = Calendar.getInstance();
    m.add(Calendar.DAY_OF_YEAR, 1); m.set(Calendar.HOUR_OF_DAY, 0); m.set(Calendar.MINUTE, 0); m.set(Calendar.SECOND, 20);
    a.cancel(p);
    a.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, m.getTimeInMillis(), p);   // aviso de las 00:00, también con el móvil dormido
  }

  /* arreglo de la v0.1.24: las actualizaciones sumaban todos los pasos del móvil desde el último arranque */
  static void arregla(Context c) {
    SharedPreferences p = pref(c);
    if (p.getBoolean("fix24", false)) return;
    p.edit().putBoolean("fix24", true).putString("pdia", "").putLong("pult", 0).putLong("pprev", 0).putString("hist", "{}").apply();
  }

  @Override public void onReceive(Context c, Intent i) {
    String ac = i.getAction();
    if (!pref(c).getBoolean("pactivo", false)) return;
    if (Intent.ACTION_MY_PACKAGE_REPLACED.equals(ac)) { programa(c); PasosServicio.arranca(c); return; }   // al actualizar el contador NO se reinicia
    if (Intent.ACTION_BOOT_COMPLETED.equals(ac)) {
      programa(c);
      // tras reiniciar el móvil el contador vuelve a cero: guardamos lo que llevábamos hoy
      if (hoy().equals(pref(c).getString("pdia", "")))
        pref(c).edit().putLong("pprev", pref(c).getLong("pult", 0)).putFloat("pbase", 0).apply();
      PasosServicio.arranca(c);
      return;
    }
    programa(c);
    PasosServicio.arranca(c);
    PendingResult r = goAsync();
    if (!lee(c, v -> { SharedPreferences q = pref(c); String viejo = q.getString("pdia", "");
      if (!viejo.isEmpty() && !viejo.equals(hoy())) { float b = q.getFloat("pbase", 0); guardaHist(c, viejo, q.getLong("pprev", 0) + (long) (v >= b ? v - b : v)); }
      pref(c).edit().putString("pdia", hoy()).putFloat("pbase", v).putLong("pprev", 0).putLong("pult", 0).apply(); WidgetPasos.pinta(c); r.finish(); })) r.finish();
  }
}
