import { Accelerometer, Magnetometer } from "expo-sensors";
import { useEffect, useRef, useState } from "react";

function toMag(acc: { x: number, y: number, z: number }) {
    return Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
}

export function useDeadReckoning(initialPos = { x: 4, y: 3.75 }, stepLength = 0.7) {
    const [position, setPosition] = useState(initialPos);
    const [heading, setHeading] = useState(0);

    const accelWindow = useRef<number[]>([]);
    const lastStepTime = useRef<number>(0);

    useEffect(() => {
        Accelerometer.setUpdateInterval(100);
        const sub = Accelerometer.addListener((data) => {
            const mag = toMag(data);
            var window = accelWindow.current;
            window.push(mag);

            if (window.length > 10) {
                window.shift();
            }

            var average = window.reduce((p, c) => p + c, 0) / window.length;
            var std = Math.sqrt(window.reduce((p, c) => p + (c - average) ** 2, 0) / window.length);

            var threshold = average + (2.5 * std);

            const now = Date.now();
            if (mag > threshold && now - lastStepTime.current > 500) {
                lastStepTime.current = now;

                const headingRad = (heading * Math.PI) / 180;

                const stepLength = 0.7;

                setPosition((pos) => ({
                    x: pos.x + stepLength * Math.cos(headingRad),
                    y: pos.y + stepLength * Math.sin(headingRad),
                }));
            }
        })

        return () => sub.remove();
    }, [heading, stepLength]);

    useEffect(() => {
        Magnetometer.setUpdateInterval(200);
        const sub = Magnetometer.addListener(({ x, y }) => {
            let angle = Math.atan2(y, x) * (180 / Math.PI);
            if (angle < 0) {
                angle += 360;
            }
            setHeading(angle);
        });
        return () => sub.remove();
    }, []);

    return position;
}