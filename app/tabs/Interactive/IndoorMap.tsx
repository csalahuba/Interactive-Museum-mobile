import MyText from '@/src/components/MyText';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from 'expo-router';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import type { EmitterSubscription } from 'react-native';
//eslint-disable-next-line
import { NativeEventEmitter, NativeModules, PermissionsAndroid, Platform } from 'react-native';
import Toast from 'react-native-simple-toast';
import { View } from 'tamagui';

let BeaconModule: any;
let beaconEvents: NativeEventEmitter | undefined;

if (Platform.OS === 'android') {
    BeaconModule = NativeModules.BeaconModule;
    const { BeaconForegroundService } = NativeModules;
    beaconEvents = new NativeEventEmitter(BeaconForegroundService);
}


async function requestPermissions() {
    if (Platform.OS === 'android' && Platform.Version >= 31) {
        try {
            const granted = await PermissionsAndroid.requestMultiple([
                PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
                PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
                PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
                PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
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
    const navigation = useNavigation<NativeStackNavigationProp<any>>();

    useEffect(() => {
        if (Platform.OS !== 'android') {
            return;
        }

        let subscription: EmitterSubscription | undefined;

        async function init() {
            const hasPermission = await requestPermissions();
            if (!hasPermission) {
                Toast.show("Not all permissions granted", Toast.SHORT);
                return;
            }

            try {
                await BeaconModule.startScanning();
                Toast.show("Beacon scan started", Toast.SHORT);
            } catch (e) {
                Toast.show("Start scan error: " + e, Toast.LONG);
            }

            subscription = beaconEvents?.addListener("onBeaconsDetected", (beacons) => {
                console.log(`Beacon detected:`, JSON.stringify(beacons));
            });
        }

        init();

        const unsubscribe = navigation.addListener('beforeRemove', () => {
            console.log("[IndoorMap] Navigation away — stopping foreground service");
            subscription?.remove();
            BeaconModule.stopScanning();
            Toast.show("Beacon scan stopped", Toast.SHORT);
        });

        return () => {
            unsubscribe();
        };
    }, []);

    return (
        <View>
            <MyText>{t('indoorMap.ScanningIsActive')}</MyText>
        </View>
    );
}
