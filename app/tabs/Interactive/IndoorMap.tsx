import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { EmitterSubscription } from 'react-native';
import { NativeEventEmitter, NativeModules, PermissionsAndroid, Platform, Text, View } from 'react-native';
import Toast from 'react-native-simple-toast';

const { BeaconModule, BeaconForegroundService } = NativeModules;
const beaconEvents = new NativeEventEmitter(BeaconForegroundService);

async function requestPermissions() {
    if (Platform.OS === 'android' && Platform.Version >= 31) {
        try {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
            ]);

            const allGranted = Object.values(granted).every(v => v === PermissionsAndroid.RESULTS.GRANTED);
            return allGranted;
        } catch (err) {
            Toast.show('Permission error!' + err, Toast.SHORT);
            return false;
        }
    }
    return true;
}

export default function IndoorMap() {
    const { t } = useTranslation();

    useEffect(() => {
        let subscription: EmitterSubscription | undefined;

        async function init() {
            console.log("[Beacon] Init start");
            const hasPermission = await requestPermissions();
            console.log("[Beacon] Permissions granted:", hasPermission);
            if (!hasPermission) {
                Toast.show("Not all permissions granted", Toast.SHORT);
                return;
            }

            try {
                console.log("[Beacon] Starting foreground service...");
                await BeaconModule.startScanning();
                console.log("[Beacon] Foreground service started");
                Toast.show("Beacon scan started", Toast.SHORT);
            } catch (e) {
                console.error("[Beacon] Failed to start scanning", e);
                Toast.show("Start scan error: " + e, Toast.LONG);
            }

            subscription = beaconEvents.addListener("onBeaconsDetected", (beacons) => {
                console.log(`Beacon detected:`, JSON.stringify(beacons));
            });
        }

        init();

        return () => {
            console.log("[Beacon] Cleaning up");
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show("Beacon scan stopped", Toast.SHORT);
        };
    }, []);

    return (
        <View>
            <Text>{t('indoorMap.ScanningIsActive')}</Text>
        </View>
    );
}
