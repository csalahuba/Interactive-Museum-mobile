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
    ArtifactName: Array<{ lang: string, text: string }>,
    ShortArtifactDescription: Array<{ lang: string, text: string }>
    ArtifactDescription: Array<{ lang: string, text: string }>,
    ArtifactImage: number,
    Labels: Array<Array<{ lang: string, text: string }>>,
    MuseumId: number,
    Beacon?: Beacons
};

export type ArtifactDtoOut = {
    Id: number,
    Floor: number,
    Room: number,
    ArtifactName: Array<{ lang: string, text: string }>,
    ShortArtifactDescription: Array<{ lang: string, text: string }>
    ArtifactDescription: Array<{ lang: string, text: string }>,
    ArtifactImage: Array<string>,
    Labels: Array<Array<{ lang: string, text: string }>>,
    MuseumId?: number,
    Beacon?: BeaconDto
};

export type MuseumDto = {
    Id: number,
    MuseumName: Array<{ lang: string, text: string }>,
    MuseumDescription: Array<{ lang: string, text: string }>,
    MuseumImage: number,
    RoomNumber: Array<number>,
    LatitudeMin: number,
    LongitudeMin: number,
    LatitudeMax: number,
    LongitudeMax: number,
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