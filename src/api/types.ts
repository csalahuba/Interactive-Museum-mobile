export type BeaconDto = {
    id: number,
    museum: number,
    uuid: string,
    major: number,
    minor: number,
    label: string,
    coordinateX: number,
    coordinateY: number,
    roomNr: number
};

export type Beacons = {
    id: number,
    uuid: string,
    major: number,
    minor: number,
    label: string,
    coordinateX: number,
    coordinateY: number,
    roomNr: number
};

export type ArtifactDto = {
    id: number;
    floor: number;
    room: number;
    artifactName: Array<MultiLanguage>;
    artifactDescription: Array<MultiLanguage>;
    artifactImage: Array<string>;
    labels: Array<LabelType>;
    museumId: number;
    coordinateX: number;
    coordinateY: number;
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
    museumName: Array<MultiLanguage>;
    museumDescription: Array<MultiLanguage>;
    museumImages: Array<string>;
    roomNumber: Array<FloorOfRooms>;
    nrOfFloors: number;
    latitude: number;
    longitude: number;
    floorPlan: Array<string>;
    floorPlanWidth: Array<number>;
    floorPlanHeight: Array<number>;
    floorPlanWidthSvg: Array<number>;
    floorPlanHeightSvg: Array<number>;
    floorPlanRotation: number;
    isInteractive: boolean;
};

export type MuseumProjectionDto = {
    id: number;
    museumImages: string;
    roomNumber: Array<FloorOfRooms>;
    latitude: number;
    longitude: number;
    floorPlanRotation: number;
};

export type FloorOfRooms = {
    floor: number;
    room: number;
};


export type ArtifactValuationDtoIn = {
    museumId: number;
    labels: Array<LabelType>;
};

export type ArtifactValuationDtoOut = {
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
    ArtifactDto: ArtifactDto;
    MuseumDto: MuseumDto;
    MuseumProjectionDto: MuseumProjectionDto;
    QuestionaireDto: QuestionaireDto;
    MultiLanguage: MultiLanguage;
    LabelType: LabelType;
    ArtifactValuationDtoIn: ArtifactValuationDtoIn;
    ArtifactValuationDtoOut: ArtifactValuationDtoOut;
    EvaluationResult: EvaluationResult;
};
export default myTypes;