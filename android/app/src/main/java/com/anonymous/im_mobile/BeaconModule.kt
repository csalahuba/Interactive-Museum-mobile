package com.anonymous.im_mobile

import android.content.Intent
import com.facebook.react.bridge.*

class BeaconModule(reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {

    private val context: ReactApplicationContext = reactContext

    override fun getName(): String {
        return "BeaconModule"
    }

    @ReactMethod fun addListener(eventName: String) {}

    @ReactMethod fun removeListeners(count: Double) {}

    @ReactMethod
    fun startScanning(promise: Promise) {
        try {
            val intent = Intent(context, BeaconForegroundService::class.java)
            BeaconForegroundService.sharedReactContext = context
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                (currentActivity ?: context).startForegroundService(intent)
            } else {
                (currentActivity ?: context).startService(intent)
            }
            promise.resolve("Scanning started")
        } catch (e: Exception) {
            promise.reject("SERVICE_ERROR", "Failed to start scanning: ${e.message}")
        }
    }

    @ReactMethod
    fun stopScanning(promise: Promise) {
        try {
            val intent = Intent(context, BeaconForegroundService::class.java)
            context.stopService(intent)
            promise.resolve("Scanning stopped")
        } catch (e: Exception) {
            promise.reject("SERVICE_ERROR", "Failed to stop scanning: ${e.message}")
        }
    }
}
