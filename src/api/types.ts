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

export type Beacons = {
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

export type MultiLanguage = {
    lang: string;
    text: string;
};

export type LabelType = {
    label: string;
    weight: number;
};

export type QuestionaireDto = {
    id: number;
    museum: number;
    question: Array<MultiLanguage>;
    labels: Array<LabelType>;
};


export type MuseumDto = {
    id: number;
    museumName: Array<{ lang: string; text: string }>;
    museumDescription: Array<{ lang: string; text: string }>;
    museumImages: string[];
    roomNumber?: number[];
    latitude?: number;
    longitude?: number;
    floorPlan?: string;
    floorPlanWidth?: number;
    floorPlanHeight?: number;
    floorPlanWidthSvg?: number;
    floorPlanHeightSvg?: number;
    artifacts?: Array<ArtifactDtoOut>;
    beacons?: Array<BeaconDto>;
};


export type ArtifactProjectionDtoIn = {
    museumId: number;
    labels: Array<LabelType>;
};

export type ArtifactProjectionDtoOut = {
    ArtifactId: number;
    ArtifactName: Array<MultiLanguage>;
    Weight: number;
};

export type EvaluationResult = {
    artifactId: number;
    score: number;
    recommendationLevel: string;
};

type myTypes = {
    Beacons: Beacons;
    BeaconDto: BeaconDto;
    ArtifactDtoIn: ArtifactDtoIn;
    ArtifactDtoOut: ArtifactDtoOut;
    MuseumDto: MuseumDto;
    QuestionaireDto: QuestionaireDto;
    MultiLanguage: MultiLanguage;
    LabelType: LabelType;
    ArtifactProjectionDtoIn: ArtifactProjectionDtoIn;
    ArtifactProjectionDtoOut: ArtifactProjectionDtoOut;
    EvaluationResult: EvaluationResult;
};
export default myTypes;