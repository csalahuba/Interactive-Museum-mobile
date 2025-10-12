export type BeaconDto = {
    id: number,
    museum: number,
    uuid: string,
    major: number,
    minor: number,
    txPower?: number,
    powerFromOneMeter?: number,
    label: string,
    CoordinateX: number,
    CoordinateY: number
};

export type ArtifactDtoOut = {
    id: number,
    floor: number,
    room: number,
    artifactName: Array<{ lang: string, text: string }>,
    shortArtifactDescription: Array<{ lang: string, text: string }>
    artifactDescription: Array<{ lang: string, text: string }>,
    artifactImage: Array<string>,
    labels: Array<Array<{ lang: string, text: string }>>,
    museumId?: number,
    beacon?: BeaconDto
};

export type MuseumDto = {
    id: number,
    museumName: Array<{ lang: string, text: string }>,
    museumDescription: Array<{ lang: string, text: string }>,
    museumImage?: Array<string>,
    latitude: number,
    longitude: number,
    floorPlan: string,
    floorPlanWidth: number,
    floorPlanHeight: number,
    floorPlanWidthSvg: number,
    floorPlanHeightSvg: number,
    isInteractive: boolean
};

type myTypes = {
    BeaconDto: BeaconDto,
    ArtifactDtoOut: ArtifactDtoOut,
    MuseumDto: MuseumDto
};

export default myTypes;