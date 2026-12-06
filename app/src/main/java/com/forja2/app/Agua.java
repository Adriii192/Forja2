package com.forja2.app;

import android.app.*;
import android.content.*;
import java.util.Calendar;

/* avisos para beber agua: cada 2 horas, solo entre las 9 y las 21 */
public class Agua extends BroadcastReceiver {
  private static final String[] FRASES = {
    "Un vaso ahora y seguimos.", "Tu músculo también bebe.", "Pausa de 10 segundos: agua.",
    "Constancia: un vaso más.", "Hoy cuenta. Bebe y a por ello."};

  static void programa(Context c, boolean activo) {
    c.getSharedPreferences("forja", Context.MODE_PRIVATE).edit().putBoolean("agua", activo).apply();
    AlarmManager a = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
    PendingIntent p = PendingIntent.getBroadcast(c, 10, new Intent(c, Agua.class), PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    a.cancel(p);
    long cada = 2 * AlarmManager.INTERVAL_HOUR;
    if (activo) a.setInexactRepeating(AlarmManager.RTC_WAKEUP, System.currentTimeMillis() + cada, cada, p);
  }

  @Override public void onReceive(Context c, Intent i) {
    boolean activo = c.getSharedPreferences("forja", Context.MODE_PRIVATE).getBoolean("agua", false);
    if (Intent.ACTION_BOOT_COMPLETED.equals(i.getAction()) || Intent.ACTION_MY_PACKAGE_REPLACED.equals(i.getAction())) {
      if (activo) programa(c, true);
      return;
    }
    int hora = Calendar.getInstance().get(Calendar.HOUR_OF_DAY);
    if (!activo || hora < 9 || hora >= 21) return;
    NotificationManager n = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
    n.createNotificationChannel(new NotificationChannel("agua", "Beber agua", NotificationManager.IMPORTANCE_DEFAULT));
    PendingIntent abrir = PendingIntent.getActivity(c, 11, new Intent(c, MainActivity.class), PendingIntent.FLAG_IMMUTABLE);
    n.notify(1, new Notification.Builder(c, "agua").setSmallIcon(R.drawable.icono).setContentTitle("💧 Hora de beber agua")
        .setContentText(FRASES[(hora / 2) % FRASES.length]).setContentIntent(abrir).setAutoCancel(true).build());
  }
}
