/* eslint-disable no-unused-vars */
declare module 'kalman-filter' {
    type KalmanFilterOptions = {
        R?: number;
        Q?: number;
    };

    class KalmanFilter {
        constructor(options?: KalmanFilterOptions);
        filter(value: number): number;
    }

    export { KalmanFilter };
}