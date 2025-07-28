package com.anonymous.im_mobile
import android.os.RemoteException
import android.util.Log
import com.facebook.react.bridge.*
import com.facebook.react.modules.core.DeviceEventManagerModule
import org.altbeacon.beacon.*
import android.content.Context
import android.content.Intent
import android.content.ServiceConnection
class BeaconModule(reactContext: ReactApplicationContext) :
    ReactContextBaseJavaModule(reactContext), BeaconConsumer {

    private val beaconManager: BeaconManager =
        BeaconManager.getInstanceForApplication(reactContext.applicationContext)
    private val context: ReactApplicationContext = reactContext

    override fun getName(): String {
        return "BeaconModule"
    }

    private var isScanning = false

    init {
        beaconManager.beaconParsers.clear()
        beaconManager.beaconParsers.add(
            BeaconParser().setBeaconLayout("m:2-3=be ac,i:4-19,i:20-21,i:22-23,p:24-24")
        )
    }
    override fun getApplicationContext(): Context {
        return context.applicationContext
    }

    override fun bindService(intent: Intent, serviceConnection: ServiceConnection, mode: Int): Boolean {
        return context.bindService(intent, serviceConnection, mode)
    }

    override fun unbindService(serviceConnection: ServiceConnection) {
        context.unbindService(serviceConnection)
    }

    @ReactMethod
    fun startScanning(promise: Promise) {
        if (isScanning) {
            promise.resolve("Already scanning")
            return
        }

        beaconManager.bind(this)
        isScanning = true
        promise.resolve("Scanning started")
    }

    @ReactMethod
    fun stopScanning(promise: Promise) {
        if (isScanning) {
            beaconManager.unbind(this)
            isScanning = false
            promise.resolve("Scanning stopped")
        } else {
            promise.resolve("Not scanning")
        }
    }

    override fun onBeaconServiceConnect() {
        val region = Region("all-beacons-region", null, null, null)

        beaconManager.addRangeNotifier { beacons, _ ->
            val beaconList = Arguments.createArray()
            for (beacon in beacons) {
                val beaconMap = Arguments.createMap()
                beaconMap.putString("uuid", beacon.id1.toString())
                beaconMap.putInt("major", beacon.id2.toInt())
                beaconMap.putInt("minor", beacon.id3.toInt())
                beaconMap.putDouble("distance", beacon.distance)
                beaconList.pushMap(beaconMap)
            }

            context
                .getJSModule(DeviceEventManagerModule.RCTDeviceEventEmitter::class.java)
                .emit("onBeaconsDetected", beaconList)
        }

        try {
            beaconManager.startRangingBeacons(region)
        } catch (e: RemoteException) {
            Log.e("BeaconModule", "Error starting ranging: ${e.message}")
        }
    }
}
