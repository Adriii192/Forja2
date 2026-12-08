package com.forja2.app;

import android.content.Context;
import androidx.health.connect.client.HealthConnectClient;
import androidx.health.connect.client.aggregate.AggregationResult;
import androidx.health.connect.client.records.StepsRecord;
import androidx.health.connect.client.request.AggregateRequest;
import androidx.health.connect.client.time.TimeRangeFilter;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.util.Collections;
import java.util.Set;
import kotlin.coroutines.EmptyCoroutineContext;
import kotlinx.coroutines.BuildersKt;

/* Lee los pasos de hoy desde Health Connect (reloj, Samsung Health, Google Fit...). */
class Salud {
  static final String PERM = "android.permission.health.READ_STEPS";
  static final String PAQ = "com.google.android.apps.healthdata";

  /* 3 = listo, 2 = hay que actualizar Health Connect, 1 = no disponible */
  static int estado(Context c) {
    try { return HealthConnectClient.Companion.getSdkStatus(c, PAQ); } catch (Throwable e) { return 1; }
  }

  static Set<String> concedidos(Context c) {
    try {
      HealthConnectClient cli = HealthConnectClient.Companion.getOrCreate(c, PAQ);
      return BuildersKt.<Set<String>>runBlocking(EmptyCoroutineContext.INSTANCE,
          (scope, cont) -> cli.getPermissionController().getGrantedPermissions(cont));
    } catch (Throwable e) { return Collections.emptySet(); }
  }

  /* pasos de hoy (suma sin duplicados entre fuentes), o -1 si no se puede leer */
  static long pasosHoy(Context c) {
    try {
      HealthConnectClient cli = HealthConnectClient.Companion.getOrCreate(c, PAQ);
      Instant ini = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant();
      AggregateRequest req = new AggregateRequest(Collections.singleton(StepsRecord.COUNT_TOTAL),
          TimeRangeFilter.Companion.between(ini, Instant.now()), Collections.emptySet());
      AggregationResult r = BuildersKt.<AggregationResult>runBlocking(EmptyCoroutineContext.INSTANCE,
          (scope, cont) -> cli.aggregate(req, cont));
      Long n = r.get(StepsRecord.COUNT_TOTAL);
      return n == null ? 0 : n;
    } catch (Throwable e) { return -1; }
  }
}
