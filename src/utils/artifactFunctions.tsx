export function getArtifactNameText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactName.find((e: any) => e.lang === lang)?.text ||
        artifact.artifactName.find((e: any) => e.lang === fallback)?.text ||
        ''
    );
}

export function getArtifactDetailText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactName.find((e: any) => e.lang === lang)?.text ||
        artifact.artifactName.find((e: any) => e.lang === fallback)?.text ||
        ''
    );
}

export function getArtifactShortText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactName.find((e: any) => e.lang === lang)?.text ||
        artifact.artifactName.find((e: any) => e.lang === fallback)?.text ||
        ''
    );
}

export default { getArtifactNameText, getArtifactDetailText, getArtifactShortText }