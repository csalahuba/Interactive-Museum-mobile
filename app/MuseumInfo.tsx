/* eslint-disable react-native/no-color-literals */
/* eslint-disable react-native/no-inline-styles */

import apiClient from '@/src/api/client';
import ENDPOINTS from '@/src/api/endpoint';
import { getMuseums } from '@/src/api/services/museumService';
import { MuseumDto } from '@/src/api/types';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import museumDetailStyle from '@/src/designs/styles/museumDetailStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Toast from 'react-native-simple-toast';
import { Image, ScrollView, View } from 'tamagui';

const MUSEUM_KEY = 'chosen-museum';

export default function DefaultDetails() {
    const [museumId, setMuseumId] = useState<number | null>(null);
    const [museum, setMuseum] = useState<MuseumDto | null>(null);
    const [loading, setLoading] = useState(true);
    const [more, setMore] = useState(false);
    const { theme } = useTheme();
    const { t } = useTranslation();

    useEffect(() => {
        const loadMuseumId = async () => {
            try {
                const msm = await AsyncStorage.getItem(MUSEUM_KEY);
                if (msm) {
                    const parsedId = JSON.parse(msm);
                    setMuseumId(parsedId);
                }
            } catch {
                Toast.show(t('museumInfo.CantLoadMuseum'), Toast.LONG);
            } finally {
                setLoading(false);
            }
        };
        loadMuseumId();
    }, []);

    useEffect(() => {
        if (!museumId) return;

        const fetchMuseum = async () => {
            try {
                const response: MuseumDto[] = await getMuseums(museumId);
                console.log('getMuseums response:', response);

                if (!response || response.length === 0) {
                    const pathUrl = `${ENDPOINTS.museum}/${museumId}`;
                    const pathResponse = await apiClient.get<MuseumDto>(pathUrl);
                    if (pathResponse.data) {
                        setMuseum(pathResponse.data);
                        return;
                    }
                }

                if (response && response.length > 0) {
                    setMuseum(response[0]);
                } else {
                    setMuseum(null);
                }
            } catch (error) {
                console.error('Fetch error:', error);
                Toast.show(t('museumInfo.CantLoadMuseum'), Toast.LONG);
            }
        };

        fetchMuseum();
    }, [museumId]);

    if (loading) {
        return (
            <View style={{ padding: 20 }}>
                <MyText>{t('museumInfo.LoadingMuseumID...')}</MyText>
            </View>
        );
    }

    if (!museumId) {
        return (
            <View style={{ padding: 20 }}>
                <MyText>{t('museumInfo.NoMuseumIDAvailable')}</MyText>
            </View>
        );
    }

    if (!museum) {
        return (
            <ScrollView style={{ flex: 1 }}>
                <View style={{ padding: 20, alignItems: 'center' }}>
                    <MyText>{t('museumInfo.MuseumDataNotFound')}</MyText>
                </View>
            </ScrollView>
        );
    }

    return (
        <ScrollView style={{ flex: 1 }}>
            <ScrollView horizontal style={museumDetailStyle(theme).ImageScroll}>
                {museum.museumImages && museum.museumImages.length > 0 ? (
                    museum.museumImages.map((image: string, index: number) => (
                        <Image
                            key={index}
                            source={{ uri: `data:image/jpeg;base64,${image}` }}
                            style={museumDetailStyle(theme).Image}
                            resizeMode="cover"
                        />
                    ))
                ) : (
                    <View
                        style={[
                            museumDetailStyle(theme).Image,
                            {
                                justifyContent: 'center',
                                alignItems: 'center',
                                backgroundColor: '#f0f0f0',
                            },
                        ]}
                    >
                        <MyText>{t('museumInfo.NoImageAvailable')}</MyText>
                    </View>
                )}
            </ScrollView>

            <View style={museumDetailStyle(theme).ImageScroll}>
                {more ? (
                    museum.museumDescription[0].text && museum.museumDescription[0].text.length > 0 ? (
                        <MyText>{museum.museumDescription[0].text}</MyText>
                    ) : (
                        <MyText>{t('museumInfo.NoDetailedDescriptionAvailable')}</MyText>
                    )
                ) : museum.museumDescription[0].text && museum.museumDescription[0].text.length > 0 ? (
                    <MyText>{museum.museumDescription[0].text.slice(0, 40) + '...'}</MyText>
                ) : (
                    <MyText>{t('museumInfo.NoDescriptionAvailable')}</MyText>
                )}

                <MyButton
                    title={more ? t('museumInfo.Less') : t('museumInfo.More')}
                    style={museumDetailStyle(theme).button}
                    onPress={() => setMore(!more)}
                />
            </View>

            <View style={museumDetailStyle(theme).descriptionContainer}>
                <MyButton
                    title={t('museumInfo.StartJourney')}
                    style={museumDetailStyle(theme).startJourneyButton}
                    styleText={{ fontWeight: 'bold' }}
                    onPress={() => router.push('/ChoseMode')}
                />
            </View>
        </ScrollView>
    );
}
