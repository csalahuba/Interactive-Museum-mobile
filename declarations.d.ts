declare module "expo-video" {
    import * as React from "react";
    import { ViewProps } from "react-native";

    export interface VideoPlayer {
        play: () => Promise<void>;
        pause: () => Promise<void>;
        release: () => Promise<void>;
        stop: () => Promise<void>;
        loop: boolean;
        muted: boolean;
        volume: number;
        duration: number;
        currentTime: number;
    }

    export function isPictureInPictureSupported(): boolean;
    export function clearVideoCacheAsync(): Promise<void>;
    export function setVideoCacheSizeAsync(size: number): Promise<void>;
    export function getCurrentVideoCacheSize(): Promise<number>;

    export interface VideoViewProps extends ViewProps {
        player: VideoPlayer;
        allowsFullscreen?: boolean;
        allowsPictureInPicture?: boolean;
        nativeControls?: boolean;
    }
    export const VideoView: React.ComponentType<VideoViewProps>;

    export function useVideoPlayer(
        source: string | number,
        onReady?: (player: VideoPlayer) => void
    ): VideoPlayer;

    export function createVideoPlayer(
        source: string | number
    ): VideoPlayer;

    export const VideoThumbnail: React.ComponentType<{
        source: string | number;
        time?: number;
        style?: any;
    }>;
}
