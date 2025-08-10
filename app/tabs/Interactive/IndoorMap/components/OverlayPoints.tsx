import React from 'react';
import { Circle, Text } from 'react-native-svg';

type Beacon = {
    id: string | number;
    x: number;
    y: number;
};

type Room = {
    id: string | number;
    x: number;
    y: number;
    name: string;
};

type User = {
    x: number;
    y: number;
};

type OverlayPointsProps = {
    beacons: Beacon[];
    rooms: Room[];
    user?: User;
    mapWidthMeters: number;
    mapHeightMeters: number;
    svgWidth: number;
    svgHeight: number;
};

function meterToSvgCoords(
    xMeters: number,
    yMeters: number,
    mapWidthMeters: number,
    mapHeightMeters: number,
    mapWidthSvg: number,
    mapHeightSvg: number
) {
    const safeMapWidthMeters = mapWidthMeters > 0 ? mapWidthMeters : 1;
    const safeMapHeightMeters = mapHeightMeters > 0 ? mapHeightMeters : 1;

    const svgX = (mapWidthSvg / safeMapWidthMeters) * xMeters;
    const svgY = (mapHeightSvg / safeMapHeightMeters) * yMeters;

    console.log('worldToSvgCoords:', { xMeters, yMeters, svgX, svgY, mapWidthMeters, mapHeightMeters });

    return { svgX, svgY };
}

export default function OverlayPoints({
    beacons,
    rooms,
    user,
    mapWidthMeters,
    mapHeightMeters,
    svgWidth,
    svgHeight,
}: OverlayPointsProps) {
    console.log('OverlayPoints:', { beacons, rooms, user, mapWidthMeters, mapHeightMeters });

    return (
        <>
            {beacons.length > 0 ? (
                beacons.map(b => {
                    const { svgX, svgY } = meterToSvgCoords(
                        b.x,
                        b.y,
                        mapWidthMeters,
                        mapHeightMeters,
                        svgWidth,
                        svgHeight
                    );
                    console.log('Rendering beacon:', { id: b.id, svgX, svgY });
                    return (
                        <Circle
                            key={b.id}
                            cx={svgX}
                            cy={svgY}
                            r={8}
                            fill="blue"
                            stroke="white"
                            strokeWidth={1}
                        />
                    );
                })
            ) : (
                console.log('No beacons to render')
            )}
            {rooms.length > 0 ? (
                rooms.map(r => {
                    const { svgX, svgY } = meterToSvgCoords(
                        r.x,
                        r.y,
                        mapWidthMeters,
                        mapHeightMeters,
                        svgWidth,
                        svgHeight
                    );
                    console.log('Rendering room:', { id: r.id, name: r.name, svgX, svgY });
                    return (
                        <Text
                            key={r.id}
                            x={svgX}
                            y={svgY}
                            fontSize={16}
                            fill="green"
                            textAnchor="middle"
                        >
                            {r.name}
                        </Text>
                    );
                })
            ) : (
                console.log('No rooms to render')
            )}
            {user ? (
                (() => {
                    const { svgX, svgY } = meterToSvgCoords(
                        user.x,
                        user.y,
                        mapWidthMeters,
                        mapHeightMeters,
                        svgWidth,
                        svgHeight
                    );
                    console.log('Rendering user position:', { svgX, svgY });
                    return (
                        <Circle
                            cx={svgX}
                            cy={svgY}
                            r={10}
                            fill="red"
                            stroke="white"
                            strokeWidth={1}
                        />
                    );
                })()
            ) : (
                console.log('No user position to render')
            )}
        </>
    );
}