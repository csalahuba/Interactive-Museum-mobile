package com.anonymous.im_mobile

import android.app.*
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.os.IBinder
import android.view.View
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import org.altbeacon.beacon.*

class BeaconForegroundService : Service(), BeaconConsumer {

    private lateinit var beaconManager: BeaconManager
    private var isScanning = false

    companion object {
        var sharedReactContext: ReactApplicationContext? = null
    }

    private val reactContext
        get() = sharedReactContext

    override fun onCreate() {
        super.onCreate()

        beaconManager = BeaconManager.getInstanceForApplication(this)

        beaconManager.beaconParsers.clear()
        beaconManager.beaconParsers.add(
                BeaconParser().setBeaconLayout("m:2-3=0215,i:4-19,i:20-21,i:22-23,p:24-24")
        )

        createNotificationChannel()
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {

        if (intent?.action == "STOP") {

            if (isScanning) {
                beaconManager.unbind(this)
                isScanning = false
            }

            stopForeground(true)
            stopSelf()
            return START_NOT_STICKY
        }

        startForegroundNotification()

        beaconManager.bind(this)
        isScanning = true

        return START_STICKY
    }

    private fun createNotificationChannel() {
        if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {

            val channelId = "beacon_scan_channel"
            val channelName = "Beacon Scanning"
            val channel =
                    NotificationChannel(channelId, channelName, NotificationManager.IMPORTANCE_LOW)
            val manager = getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
            manager.createNotificationChannel(channel)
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
                        .setSmallIcon(R.drawable.ic_beacon_notification)
                        .setCategory(Notification.CATEGORY_SERVICE)
                        .setOngoing(true)
                        .setVisibility(View.VISIBLE)
                        .build()

        try {
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.O) {
                startForeground(1, notification, ServiceInfo.FOREGROUND_SERVICE_TYPE_LOCATION)
            } else {
                startForeground(1, notification)
            }
        } catch (e: Exception) {
            sendErrorEvent("FOREGROUND_ERROR", "Failed to start foreground: ${e.message}")
        }
    }

    override fun onBeaconServiceConnect() {

        val region = Region("all-beacons-region", null, null, null)

        beaconManager.addRangeNotifier { beacons, _ ->
            if (beacons.isNotEmpty()) {
                sendBeaconEvent(beacons)
            }
        }

        try {
            beaconManager.startRangingBeacons(region)
        } catch (e: Exception) {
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

        try {
            reactContext
                    ?.getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                    ?.emit("onBeaconsDetected", beaconList)
        } catch (e: Exception) {
            sendErrorEvent("EMITING_ERROR", "Failed to emit beacons: ${e.message}")
        }
    }

    private fun sendErrorEvent(code: String, message: String) {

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
        }
    }

    override fun onBind(intent: Intent?): IBinder? {
        return null
    }

    override fun onDestroy() {
        if (isScanning) {
            beaconManager.unbind(this)
            isScanning = false
        }
        super.onDestroy()
    }

    override fun bindService(
            intent: Intent,
            serviceConnection: android.content.ServiceConnection,
            flags: Int
    ): Boolean {
        return bindService(intent, serviceConnection, flags)
    }

    override fun unbindService(serviceConnection: android.content.ServiceConnection) {
        unbindService(serviceConnection)
    }
}
