package com.forja2.app;

import android.app.*;
import android.content.*;
import android.content.pm.ServiceInfo;
import android.hardware.*;
import android.os.*;

/* Mantiene el contador de pasos activo siempre, para que ningún paso se pierda aunque la app esté cerrada. */
public class PasosServicio extends Service implements SensorEventListener {
  static final String CANAL = "pasos";
  private SensorManager sm;
  private long ultNotif = -1, ultWidget = -1;

  static void arranca(Context c) {
    try {
      if (c.checkSelfPermission(android.Manifest.permission.ACTIVITY_RECOGNITION) != android.content.pm.PackageManager.PERMISSION_GRANTED) return;
      if (!Pasos.pref(c).getBoolean("pactivo", false)) return;
      Intent i = new Intent(c, PasosServicio.class);
      if (Build.VERSION.SDK_INT >= 26) c.startForegroundService(i); else c.startService(i);
    } catch (Exception e) {}
  }

  private Notification aviso(long n) {
    NotificationManager nm = (NotificationManager) getSystemService(NOTIFICATION_SERVICE);
    nm.createNotificationChannel(new NotificationChannel(CANAL, "Contador de pasos", NotificationManager.IMPORTANCE_MIN));
    PendingIntent abre = PendingIntent.getActivity(this, 0, new Intent(this, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    return new Notification.Builder(this, CANAL).setSmallIcon(R.drawable.icono).setContentTitle("👟 " + n + " pasos hoy")
        .setContentText("Forja2 cuenta tus pasos").setOngoing(true).setContentIntent(abre).build();
  }

  @Override public int onStartCommand(Intent i, int flags, int id) {
    long n = Pasos.pref(this).getString("pdia", "").equals(Pasos.hoy()) ? Pasos.pref(this).getLong("pult", 0) : 0;
    try {
      if (Build.VERSION.SDK_INT >= 34) startForeground(7, aviso(n), ServiceInfo.FOREGROUND_SERVICE_TYPE_HEALTH);
      else startForeground(7, aviso(n));
    } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
    if (sm == null) {
      sm = (SensorManager) getSystemService(SENSOR_SERVICE);
      Sensor s = sm.getDefaultSensor(Sensor.TYPE_STEP_COUNTER);
      if (s == null) { stopSelf(); return START_NOT_STICKY; }
      sm.registerListener(this, s, SensorManager.SENSOR_DELAY_NORMAL);
    }
    return START_STICKY;
  }

  @Override public void onSensorChanged(SensorEvent e) {
    long n = Pasos.hoyPasos(this, e.values[0]);
    if (ultNotif < 0 || Math.abs(n - ultNotif) >= 25) {
      ultNotif = n;
      try { ((NotificationManager) getSystemService(NOTIFICATION_SERVICE)).notify(7, aviso(n)); } catch (Exception x) {}
    }
    if (ultWidget < 0 || Math.abs(n - ultWidget) >= 50) { ultWidget = n; try { WidgetPasos.pinta(this); } catch (Exception x) {} }
  }

  @Override public void onAccuracyChanged(Sensor s, int a) {}
  @Override public void onDestroy() { if (sm != null) sm.unregisterListener(this); super.onDestroy(); }
  @Override public IBinder onBind(Intent i) { return null; }
}
