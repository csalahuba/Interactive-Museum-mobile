export function getArtifactNameText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactName.find((e: any) => e.lang === lang)?.text ||
        artifact.artifactName.find((e: any) => e.lang === fallback)?.text ||
        ''
    );
}

export function getArtifactDetailText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactDescription.find((e: any) => e.lang === lang)?.text ||
        artifact.artifactDescription.find((e: any) => e.lang === fallback)?.text ||
        ''
    );
}

export function getArtifactShortText(artifact: any, lang: string, fallback: string = 'EN') {
    return (
        artifact.artifactDescription.find((e: any) => e.lang === lang)?.text.slice(0, 40) + '...' ||
        artifact.artifactDescription.find((e: any) => e.lang === fallback)?.text.slice(0, 40) + '...' ||
        ''
    );
}

export default { getArtifactNameText, getArtifactDetailText, getArtifactShortText };