import { openaiTTS } from '@/src/hooks/openaiTTS';
import { useEffect, useRef, useState } from 'react';
import { ArtifactDtoIn } from '../api/types';

function distance(x1: number, y1: number, x2: number, y2: number) {
    return Math.hypot(x1 - x2, y1 - y2);
}


export function useProximitySpeechAI(
    userPos: { x: number; y: number } | undefined,
    artifacts: ArtifactDtoIn[],
    lang: string
) {
    const [closest, setClosest] = useState<ArtifactDtoIn | null>(null);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        if (!userPos || artifacts.length === 0) return;

        let nearest = artifacts[0];
        let minDist = distance(userPos.x, userPos.y, nearest.coordinateX, nearest.coordinateY);

        for (const art of artifacts) {
            const d = distance(userPos.x, userPos.y, art.coordinateX, art.coordinateY);
            if (d < minDist) {
                minDist = d;
                nearest = art;
            }
        }

        if (minDist <= 2) {
            if (closest?.id !== nearest.id) {
                setClosest(nearest);

                if (timerRef.current) clearTimeout(timerRef.current);

                timerRef.current = setTimeout(async () => {
                    const desc =
                        nearest.artifactDescription.find(
                            d => d.lang.toLowerCase().includes(lang.split('-')[0].toLowerCase())
                        ) || nearest.artifactDescription[0];

                    if (desc) {
                        await openaiTTS(desc.text, lang);
                    }
                }, 3000);
            }
        } else {
            setClosest(null);
            if (timerRef.current) {
                clearTimeout(timerRef.current);
                timerRef.current = null;
            }
        }
    }, [userPos, artifacts, lang]);

    return closest;
}