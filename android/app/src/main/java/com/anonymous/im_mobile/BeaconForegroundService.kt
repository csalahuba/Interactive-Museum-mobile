package com.anonymous.im_mobile

import android.app.*
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.IBinder
import android.util.Log
import android.view.View
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import org.altbeacon.beacon.*

class BeaconForegroundService : Service(), BeaconConsumer {

    private lateinit var beaconManager: BeaconManager
    private var reactContext: ReactApplicationContext? = null
    private var isScanning = false
    private val TAG = "BeaconForegroundService"

    override fun onCreate() {
        super.onCreate()
        Log.d(TAG, "Service created")

        beaconManager = BeaconManager.getInstanceForApplication(this)
        Log.d(TAG, "BeaconManager initialized")

        beaconManager.beaconParsers.clear()
        beaconManager.beaconParsers.add(
                BeaconParser().setBeaconLayout("m:2-3=0215,i:4-19,i:20-21,i:22-23,p:24-24")
        )
        Log.d(TAG, "BeaconParser configured")

        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        Log.d(TAG, "onStartCommand called")

        if (intent?.action == "STOP") {
            Log.d(TAG, "Received STOP action")

            if (isScanning) {
                beaconManager.unbind(this)
                isScanning = false
                Log.d(TAG, "Stopped scanning")
            }

            stopForeground(true)
            stopSelf()
            return START_NOT_STICKY
        }

        Log.d(TAG, "Starting foreground notification")
        startForegroundNotification()

        Log.d(TAG, "Binding to beacon service")
        beaconManager.bind(this)
        isScanning = true

        return START_STICKY
    }

    private fun createNotificationChannel() {
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
            Log.d(TAG, "Creating notification channel")

            val channelId = "beacon_scan_channel"
            val channelName = "Beacon Scanning"
            val channel =
                    NotificationChannel(channelId, channelName, NotificationManager.IMPORTANCE_LOW)
            val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            manager.createNotificationChannel(channel)

            Log.d(TAG, "Notification channel created" + channel)
        }
    }

    private fun startForegroundNotification() {
        val channelId = "beacon_scan_channel"
        val notification =
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                            Notification.Builder(this, channelId)
                        } else {
                            Notification.Builder(this)
                        }
                        .setContentTitle("Beacon Scanning")
                        .setContentText("Scanning for beacons in the background")
                        .setSmallIcon(android.R.drawable.ic_dialog_info)
                        .setCategory(Notification.CATEGORY_SERVICE)
                        .setOngoing(true)
                        .setVisibility(View.VISIBLE)
                        .build()

        Log.d(TAG, "Built notification, calling startForeground")
        try {
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                startForeground(1, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION)
            } else {
                startForeground(1, notification)
            }

            Log.d(TAG, "Foreground notification started from main thread")
        } catch (e: Exception) {
            Log.e(TAG, "startForeground failed: ${e.message}", e)
        }
    }

    override fun onBeaconServiceConnect() {
        Log.d(TAG, "Beacon service connected")

        val region = Region("all-beacons-region", null, null, null)

        beaconManager.addRangeNotifier { beacons, _ ->
            if (beacons.isNotEmpty()) {
                Log.d(TAG, "Detected ${beacons.size} beacon(s)")
                sendBeaconEvent(beacons)
            } else {
                Log.d(TAG, "No beacons detected")
            }
        }

        try {
            beaconManager.startRangingBeacons(region)
            Log.d(TAG, "Started ranging beacons")
        } catch (e: Exception) {
            Log.e(TAG, "Failed to start ranging: ${e.message}", e)
            sendErrorEvent("RANGING_ERROR", "Failed to start ranging: ${e.message}")
        }
    }

    private fun sendBeaconEvent(beacons: Collection<Beacon>) {
        val beaconList = Arguments.createArray()
        for (beacon in beacons) {
            val beaconMap = Arguments.createMap()
            beaconMap.putString("uuid", beacon.id1.toString())
            beaconMap.putInt("major", beacon.id2.toInt())
            beaconMap.putInt("minor", beacon.id3.toInt())
            beaconMap.putDouble("distance", beacon.distance)
            beaconList.pushMap(beaconMap)
        }

        Log.d(TAG, "Sending beacons to JS: ${beaconList.size()} item(s)")
        Log.d(TAG, "BeaconList: ${beaconList}")
        try {
            reactContext
                    ?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                    ?.emit("onBeaconsDetected", beaconList)
            Log.d(TAG, "Emited beacons")
        } catch (e: Exception) {
            Log.d(TAG, "${e}")
        }
    }

    private fun sendErrorEvent(code: String, message: String) {
        Log.e(TAG, "Sending error to JS: $code - $message")

        val reactContext = this.getApplicationContext() as? ReactApplicationContext
        if (reactContext != null) {
            reactContext
                    .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                    .emit(
                            "onBeaconError",
                            Arguments.createMap().apply {
                                putString("code", code)
                                putString("message", message)
                            }
                    )
        } else {
            Log.e(TAG, "ReactApplicationContext is null – cannot send error")
        }
    }

    override fun onBind(intent: Intent?): IBinder? {
        Log.d(TAG, "onBind called")
        return null
    }

    override fun onDestroy() {
        Log.d(TAG, "Service destroyed")
        if (isScanning) {
            beaconManager.unbind(this)
            isScanning = false
            Log.d(TAG, "Unbound beaconManager")
        }
        super.onDestroy()
    }

    override fun bindService(
            intent: Intent,
            serviceConnection: android.content.ServiceConnection,
            flags: Int
    ): Boolean {
        Log.d(TAG, "bindService called")
        return bindService(intent, serviceConnection, flags)
    }

    override fun unbindService(serviceConnection: android.content.ServiceConnection) {
        Log.d(TAG, "unbindService called")
        unbindService(serviceConnection)
    }
}
