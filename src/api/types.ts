export type BeaconDto = {
    uuid: string,
    major: number,
    minor: number,
    txPower?: number,
    powerFromOneMeter?: number,
    label: string
};

type Beacons = {
    Id: number,
    UUID: string,
    Major: number,
    Minor: number,
    TxPower?: number,
    PowerFromOneMeter?: number,
    Label: string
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
    MuseumImage: number,
    LatitudeMin: number,
    LongitudeMin: number,
    LatitudeMax: number,
    LongitudeMax: number,
    Artifacts: Array<ArtifactDtoOut>,
    Beacons: Array<BeaconDto>
};

type myTypes = {
    BeaconDto: BeaconDto,
    ArtifactDtoIn: ArtifactDtoIn,
    ArtifactDtoOut: ArtifactDtoOut,
    MuseumDto: MuseumDto
};

export default myTypes;