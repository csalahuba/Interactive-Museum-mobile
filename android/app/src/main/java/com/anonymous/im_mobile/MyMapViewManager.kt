package com.yourapp.maps

import android.os.Handler
import android.os.Looper
import android.util.Log
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.ReactApplicationContext
import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext
import com.google.android.gms.maps.MapView
import com.google.android.gms.maps.GoogleMap

class MyMapViewManager(private val reactContext: ReactApplicationContext) : SimpleViewManager<MapView>() {

    companion object {
        private const val TAG = "MyMapViewManager"
        private const val CMD_RELEASE_MAP = 1
    }

    override fun getName(): String = "MyMapView"

    override fun createViewInstance(reactContext: ThemedReactContext): MapView {
        val mapView = MapView(reactContext)
        try {
            mapView.onCreate(null)
        } catch (e: Exception) {
            Log.e(TAG, "Error during MapView.onCreate()", e)
        }
        return mapView
    }

    override fun getCommandsMap(): Map<String, Int>? {
        return mapOf("releaseMap" to CMD_RELEASE_MAP)
    }

    override fun receiveCommand(root: MapView, commandId: Int, args: ReadableArray?) {
        if (commandId == CMD_RELEASE_MAP) {

            Handler(Looper.getMainLooper()).post {
                try {
                    root.getMapAsync { googleMap: GoogleMap ->
                        try {
                            googleMap.clear()
                        } catch (e: Exception) {
                            Log.e(TAG, "Error while clearing GoogleMap", e)
                        }
                    }

                    try {
                        root.onPause()
                    } catch (e: Exception) {
                        Log.e(TAG, "Error calling onPause()", e)
                    }

                    try {
                        root.onStop()
                    } catch (e: Exception) {
                        Log.e(TAG, "Error calling onStop()", e)
                    }

                    try {
                        root.onDestroy()
                    } catch (e: Exception) {
                        Log.e(TAG, "Error calling onDestroy()", e)
                    }

                } catch (outer: Exception) {
                    Log.e(TAG, "Unexpected error in releaseMap command", outer)
                }
            }
        } else {
            Log.w(TAG, "Unknown commandId: $commandId")
        }
    }
}
