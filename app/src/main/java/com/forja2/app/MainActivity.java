package com.forja2.app;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.webkit.*;

public class MainActivity extends Activity {
  private WebView web;
  private ValueCallback<Uri[]> pendiente;

  @Override protected void onCreate(Bundle b) {
    super.onCreate(b);
    web = new WebView(this);
    web.getSettings().setJavaScriptEnabled(true);
    web.getSettings().setDomStorageEnabled(true);
    web.setWebViewClient(new WebViewClient());
    web.setWebChromeClient(new WebChromeClient() {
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

  @Override protected void onActivityResult(int req, int res, Intent data) {
    if (req == 1 && pendiente != null) {
      pendiente.onReceiveValue(WebChromeClient.FileChooserParams.parseResult(res, data));
      pendiente = null;
    }
  }

  @Override public void onBackPressed() {
    web.evaluateJavascript("window.atras&&window.atras()", r -> { if (!"true".equals(r)) finish(); });
  }
}
