import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { NativeEventEmitter, NativeModules, Text, View } from 'react-native';

const { BeaconModule } = NativeModules;
const beaconEvents = new NativeEventEmitter(BeaconModule);

export default function IndoorMap() {
    const { t } = useTranslation();
    useEffect(() => {
        BeaconModule.startScanning().then(() => {
            console.log("Started scanning");
        });

        const subscription = beaconEvents.addListener("onBeaconsDetected", (beacons) => {
            console.log("Detected beacons:", beacons);
        });

        return () => {
            subscription.remove();
            BeaconModule.stopScanning();
        };
    }, []);

    return (
        <View>
            <Text>{t('indoorMap.ScanningIsActive')}</Text>
        </View>
    );
}
