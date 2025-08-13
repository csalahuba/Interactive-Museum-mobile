export type BeaconDto = {
    id: number,
    uuid: string,
    major: number,
    minor: number,
    txPower?: number,
    powerFromOneMeter?: number,
    label: string,
    CoordinateX: number,
    CoordinateY: number
};

type Beacons = {
    Id: number,
    UUID: string,
    Major: number,
    Minor: number,
    TxPower?: number,
    PowerFromOneMeter?: number,
    Label: string,
    CoordinateX: number,
    CoordinateY: number
};

export type ArtifactDtoIn = {
    Id: number,
    Floor: number,
    Room: number,
    ArtifactName: { key: string, value: string },
    ArtifactDescription: { key: string, value: string },
    ArtifactImage: number,
    Labels: Array<{ key: string, value: string }>,
    MuseumId: number,
    Beacon?: Beacons
};

export type ArtifactDtoOut = {
    Id: number,
    Floor: number,
    Room: number,
    ArtifactName: { key: string, value: string },
    ArtifactDescription: { key: string, value: string },
    ArtifactImage: number,
    Labels: Array<{ key: string, value: string }>,
    MuseumId?: number,
    Beacon?: BeaconDto
};

export type MuseumDto = {
    Id: number,
    MuseumName: { key: string, value: string },
    MuseumDescription: { key: string, value: string },
    MuseumImages: Array<string>,
    Latitude: number,
    Longitude: number,
    Artifacts: Array<ArtifactDtoOut>,
    Beacons: Array<BeaconDto>,
    FloorPlan: string,
    FloorPlanWidth: number,
    FloorPlanHeight: number,
    FloorPlanWidthSvg: number,
    FloorPlanHeightSvg: number
};

type myTypes = {
    BeaconDto: BeaconDto,
    ArtifactDtoIn: ArtifactDtoIn,
    ArtifactDtoOut: ArtifactDtoOut,
    MuseumDto: MuseumDto
};

export default myTypes;