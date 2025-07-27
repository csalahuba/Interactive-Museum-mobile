package com.anonymous.im_mobile

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.Promise
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.bridge.ReactContextBaseJavaModule
import com.facebook.react.bridge.ReactMethod
import com.facebook.react.bridge.WritableMap

class GPSModule(reactContext: ReactApplicationContext) : ReactContextBaseJavaModule(reactContext) {

    override fun getName(): String {
        return "GPSModule"
    }

    @ReactMethod
    fun getCurrentLocation(promise: Promise) {
<<<<<<< HEAD
        val dummyLatitude = 46.539681
        val dummyLongitude = 24.544838
=======
        val dummyLatitude = 46.539726
        val dummyLongitude = 24.544719
>>>>>>> 171e8d5 (Resolved the incompatible AltBeacon lib, and th google maps finally appears)

        val result: WritableMap = Arguments.createMap()
        result.putDouble("latitude", dummyLatitude)
        result.putDouble("longitude", dummyLongitude)

        promise.resolve(result)
    }
}
