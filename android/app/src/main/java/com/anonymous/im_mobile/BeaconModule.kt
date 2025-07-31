package com.anonymous.im_mobile

import android.content.Intent
import android.util.Log
import com.facebook.react.bridge.*

class BeaconModule(reactContext: ReactApplicationContext) :
        ReactContextBaseJavaModule(reactContext) {

    private val context: ReactApplicationContext = reactContext

    override fun getName(): String {
        return "BeaconModule"
    }

    @ReactMethod
    fun startScanning(promise: Promise) {
        Log.d("BeaconModule", "startScanning() called")
        try {
            val intent = Intent(context, BeaconForegroundService::class.java)
            Log.d("BeaconModule", "Starting service with intent")
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                (currentActivity ?: context).startForegroundService(intent)
            } else {
                (currentActivity ?: context).startService(intent)
            }
            promise.resolve("Scanning started")
            Log.d("BeaconModule", "Scanning started")
        } catch (e: Exception) {
            Log.e("BeaconModule", "Failed to start scanning: ${e.message}")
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
            Log.e("BeaconModule", "Failed to stop scanning: ${e.message}")
            promise.reject("SERVICE_ERROR", "Failed to stop scanning: ${e.message}")
        }
    }
}
