import { Accelerometer, Gyroscope, Magnetometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { createBandPassFilter, toMag } from "../utils/deadReckoningFunctions";

export function useDeadReckoning(initialPos: { x: number, y: number } | null, rotation: number) {
    const [position, setPosition] = useState<{ x: number; y: number } | null>(null);
    const [heading, setHeading] = useState(0);
    const [isFirstPos, setIsFirstPos] = useState(true);

    const accelWindow = useRef<number[]>([]);
    const lastStepTime = useRef<number>(Date.now());
    const lastTimestamp = useRef(Date.now());
    const gravity = useRef([0, 0, 0]);
    const isRising = useRef(false);
    const lastFiltered = useRef(0);
    const lastPeak = useRef(0);
    const gyroBias = useRef(0);
    const residualGyroBias = useRef(0);
    const correctedZ = useRef(0);
    const integratedHeading = useRef(0);
    const magnetHeading = useRef(0);
    const isHeadingInitialized = useRef(false);

    const filter = createBandPassFilter(50, 0.2, 2.5);
    const alpha = 0.9;

    const ANGULAR_THRESHOLD = 5;
    const MAG_NORM_MIN = 25;
    const MAG_NORM_MAX = 65;
    const BIAS_ALPHA = 0.005;

    useEffect(() => {
        if (!initialPos) return;

        if (isFirstPos) {
            setPosition(initialPos);
            setIsFirstPos(false);
        }


        Accelerometer.setUpdateInterval(20);
        const stepScale = 0.9;

        const sub = Accelerometer.addListener((data) => {
            gravity.current[0] = alpha * gravity.current[0] + (1 - alpha) * data.x;
            gravity.current[1] = alpha * gravity.current[1] + (1 - alpha) * data.y;
            gravity.current[2] = alpha * gravity.current[2] + (1 - alpha) * data.z;
            const linearAccel = {
                x: data.x - gravity.current[0],
                y: data.y - gravity.current[1],
                z: data.z - gravity.current[2],
            };

            const mag = toMag(linearAccel);
            const filteredValue = filter(mag);

            accelWindow.current.push(filteredValue);
            if (accelWindow.current.length > 100) {
                accelWindow.current.shift();
            }

            var average = accelWindow.current.reduce((p, c) => p + c, 0) / accelWindow.current.length;
            var std = Math.sqrt(accelWindow.current.reduce((p, c) => p + (c - average) ** 2, 0) / accelWindow.current.length);
            var threshold = Math.max(average + (2.2 * std), -0.03);

            const now = Date.now();
            const angularSpeed = Math.abs(correctedZ.current) * (180 / Math.PI);
            if (filteredValue > threshold && filteredValue > 0 && lastFiltered.current <= threshold && !isRising.current && angularSpeed < 100) {
                isRising.current = true;
                lastPeak.current = filteredValue;
            } else if (filteredValue > threshold && isRising.current && filteredValue > lastPeak.current) {
                lastPeak.current = filteredValue;
            } else if (filteredValue < threshold && isRising.current) {
                isRising.current = false;
                if (now - lastStepTime.current > 300) {
                    if (Math.abs(lastPeak.current) < 0.08) {
                        return;
                    }
                    lastStepTime.current = now;

                    let dynamicStepLength = stepScale * Math.pow(Math.abs(lastPeak.current), 0.25);
                    dynamicStepLength = Math.min(Math.max(dynamicStepLength, 0.4), 1.0);

                    const headingRad = ((heading - 90) * Math.PI) / 180;
                    setPosition((pos) => (
                        pos ? {
                            x: pos.x - (dynamicStepLength ? dynamicStepLength : 0) * Math.cos(headingRad),
                            y: pos.y + (dynamicStepLength ? dynamicStepLength : 0) * Math.sin(headingRad),
                        } : initialPos
                    ));
                }
            }
            lastFiltered.current = filteredValue;
        });

        return () => sub.remove();
    }, [initialPos, heading]);

    useEffect(() => {
        let samples: number[] = [];
        const calibSub = Gyroscope.addListener(({ z }) => {
            samples.push(z);
            if (samples.length >= 200) {
                gyroBias.current = samples.reduce((a, b) => a + b, 0) / samples.length;
                calibSub.remove();
            }
        });
        return () => calibSub.remove();
    }, []);

    useEffect(() => {
        Gyroscope.setUpdateInterval(20);
        const sub = Gyroscope.addListener(({ z }) => {
            const now = Date.now();
            const dt = (now - lastTimestamp.current) / 1000;
            lastTimestamp.current = now;

            correctedZ.current = z - gyroBias.current;
            const angularSpeed = Math.abs(correctedZ.current) * (180 / Math.PI);

            if (!isHeadingInitialized.current) {
                return;
            }

            integratedHeading.current += correctedZ.current * (180 / Math.PI) * dt;
            if (integratedHeading.current < 0) integratedHeading.current += 360;
            if (integratedHeading.current >= 360) integratedHeading.current -= 360;

            const dynamicAlpha = Math.min(0.98, 0.93 + Math.min(angularSpeed / 400, 0.05));

            if (angularSpeed < ANGULAR_THRESHOLD) {
                residualGyroBias.current = BIAS_ALPHA * correctedZ.current + (1 - BIAS_ALPHA) * residualGyroBias.current;

                const zaruAlpha = 0.7;
                let fused = zaruAlpha * integratedHeading.current + (1 - zaruAlpha) * magnetHeading.current;
                fused = (fused + rotation) % 360;
                console.log(fused);
                setHeading(fused);
            } else {
                let fused = dynamicAlpha * integratedHeading.current + (1 - dynamicAlpha) * magnetHeading.current;
                fused = (fused + rotation) % 360;
                setHeading(fused);
            }
        });

        return () => sub.remove();
    }, []);

    useEffect(() => {
        Magnetometer.setUpdateInterval(50);
        const sub = Magnetometer.addListener(({ x, y, z }) => {
            const normM = Math.sqrt(x ** 2 + y ** 2 + z ** 2);
            if (normM < MAG_NORM_MIN || normM > MAG_NORM_MAX) {
                return;
            }
            const normX = x / normM;
            const normY = y / normM;
            const normZ = z / normM;

            const normG = Math.sqrt(gravity.current[0] ** 2 + gravity.current[1] ** 2 + gravity.current[2] ** 2);
            const pitch = Math.asin(-gravity.current[1] / normG);
            const roll = Math.asin(gravity.current[0] / (normG * Math.cos(pitch)));

            const magXh = normX * Math.cos(pitch) + normZ * Math.sin(pitch);
            const magYh = normX * Math.sin(roll) * Math.sin(pitch) + normY * Math.cos(roll) - normZ * Math.sin(roll) * Math.cos(pitch);

            let angle = Math.atan2(magYh, magXh) * (180 / Math.PI);
            if (angle < 0) {
                angle += 360;
            }

            magnetHeading.current = angle;

            if (!isHeadingInitialized.current && normG > 0) { // Ensure gravity is somewhat initialized
                integratedHeading.current = angle;
                setHeading(angle);
                isHeadingInitialized.current = true;
            }
        });
        return () => sub.remove();
    }, []);

    return position;
}