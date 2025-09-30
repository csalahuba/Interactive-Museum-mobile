import { Accelerometer, Gyroscope, Magnetometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";
import { HeadingKalman } from "../utils/HeadingKalman";
import { KalmanFilter } from "../utils/KalmanFilter";

function toMag(acc: { x: number, y: number, z: number }) {
    return Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
}

export function useDeadReckoning(initialPos = { x: 4, y: 3.75 }, stepLength = 0.7) {
    const [position, setPosition] = useState(initialPos);
    const [heading, setHeading] = useState(0);

    const accelWindow = useRef<number[]>([]);
    const lastStepTime = useRef<number>(0);

    const lastTimestamp = useRef(Date.now());

    const headingFilter = useRef(new HeadingKalman({ R: 5, Q: 0.01 }));
    const stepFilter = useRef(new KalmanFilter({ R: 4, Q: 0.1 }));

    useEffect(() => {
        Accelerometer.setUpdateInterval(100);
        const sub = Accelerometer.addListener((data) => {
            const mag = toMag(data);

            accelWindow.current.push(mag);


            if (accelWindow.current.length > 15) {
                accelWindow.current.shift();
            }

            var average = accelWindow.current.reduce((p, c) => p + c, 0) / accelWindow.current.length;
            var std = Math.sqrt(accelWindow.current.reduce((p, c) => p + (c - average) ** 2, 0) / accelWindow.current.length);

            var threshold = average + (1.9 * std);

            const now = Date.now();
            if (mag > threshold && now - lastStepTime.current > 300) {
                lastStepTime.current = now;

                const headingRad = ((heading - 90) * Math.PI) / 180;

                setPosition((pos) => ({
                    x: pos.x + stepLength * Math.cos(headingRad),
                    y: pos.y + stepLength * Math.sin(headingRad),
                }));
            }
        })

        return () => sub.remove();
    }, [heading]);

    useEffect(() => {
        Gyroscope.setUpdateInterval(100);
        const sub = Gyroscope.addListener(({ z }) => {
            const now = Date.now();
            const dt = (now - lastTimestamp.current) / 1000;
            lastTimestamp.current = now;

            headingFilter.current.predict(z, dt);
            setHeading(headingFilter.current.getHeading() ?? 0);
        });

        return () => sub.remove();
    }, [heading]);

    useEffect(() => {
        Magnetometer.setUpdateInterval(200);
        const sub = Magnetometer.addListener(({ x, y }) => {
            let angle = Math.atan2(y, x) * (180 / Math.PI);
            if (angle < 0) {
                angle += 360;
            }

            var fused = headingFilter.current.update(angle);

            setHeading(fused);
        });
        return () => sub.remove();
    }, []);

    return position;
}