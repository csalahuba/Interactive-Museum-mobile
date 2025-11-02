import { ArtifactDtoIn, BeaconDto } from '@/src/api/types';
import { Circle, Text } from 'react-native-svg';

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
    beacons: BeaconDto[];
    rooms: Room[];
    artifacts: ArtifactDtoIn[];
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

    return { svgX, svgY };
}

export default function OverlayPoints({
    beacons,
    rooms,
    artifacts,
    user,
    mapWidthMeters,
    mapHeightMeters,
    svgWidth,
    svgHeight,
}: OverlayPointsProps) {
    return (
        <>
            {beacons.length > 0 &&
                beacons.map(b => {
                    const { svgX, svgY } = meterToSvgCoords(
                        b.coordinateX,
                        b.coordinateY,
                        mapWidthMeters,
                        mapHeightMeters,
                        svgWidth,
                        svgHeight
                    );
                    return (
                        <Circle
                            key={`beacon-${b.minor}`}
                            cx={svgX}
                            cy={svgY}
                            r={8}
                            fill="blue"
                            stroke="white"
                            strokeWidth={1}
                        />
                    );
                })
            }
            {rooms.length > 0 &&
                rooms.map(r => {
                    const { svgX, svgY } = meterToSvgCoords(
                        r.x,
                        r.y,
                        mapWidthMeters,
                        mapHeightMeters,
                        svgWidth,
                        svgHeight
                    );
                    return (
                        <Text
                            key={`room-${r.id}`}
                            x={svgX}
                            y={svgY}
                            fontSize={16}
                            fill="green"
                            textAnchor="middle"
                        />
                    );
                })
            }
            {artifacts.map((artifact) => {
                const { svgX, svgY } = meterToSvgCoords(
                    artifact.coordinateX,
                    artifact.coordinateY,
                    mapWidthMeters,
                    mapHeightMeters,
                    svgWidth,
                    svgHeight
                );
                return (
                    <Circle
                        key={`artifact-${artifact.id}`}
                        cx={svgX}
                        cy={svgY}
                        r={6}
                        fill="purple"
                        stroke="white"
                        strokeWidth={1}
                        opacity={0.9}
                    />
                );
            })}
            {user && (() => {
                const { svgX, svgY } = meterToSvgCoords(
                    user.x,
                    user.y,
                    mapWidthMeters,
                    mapHeightMeters,
                    svgWidth,
                    svgHeight
                );
                return (
                    <Circle
                        key="user"
                        cx={svgX}
                        cy={svgY}
                        r={10}
                        fill="red"
                        stroke="white"
                        strokeWidth={1}
                    />
                );
            })()}
        </>
    );
}
