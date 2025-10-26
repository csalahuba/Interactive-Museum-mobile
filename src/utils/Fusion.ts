export function fusePositions(
    pos1: { x: number; y: number }, R1: number,
    pos2: { x: number; y: number }, R2: number
): { x: number; y: number } {
    const x = (pos1.x / R1 + pos2.x / R2) / (1 / R1 + 1 / R2);
    const y = (pos1.y / R1 + pos2.y / R2) / (1 / R1 + 1 / R2);
    return { x, y };
}
