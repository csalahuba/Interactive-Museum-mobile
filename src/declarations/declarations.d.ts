declare module '*.svg' {
    import React from 'react';
    import { SvgProps } from 'react-native-svg';
    const content: React.FC<SvgProps>;
    export default content;
}
declare module '*.json' {
    const value: any;
    export default value;
}
declare module 'react-native-svg-pan-zoom' {
    import { ComponentType, ReactNode } from 'react';

    export interface SvgPanZoomProps {
        canvasWidth: number;
        canvasHeight: number;
        minScale?: number;
        maxScale?: number;
        initialScale?: number;
        children?: ReactNode;
    }

    const SvgPanZoom: ComponentType<SvgPanZoomProps>;
    export default SvgPanZoom;
}
