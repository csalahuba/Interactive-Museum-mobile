/* eslint-disable react-native/no-inline-styles */
import { getEvaluatedArtifacts } from '@/src/api/services/artifactService';
import { getQuestions } from '@/src/api/services/questionsService';
import { ArtifactValuationDtoIn, LabelType, QuestionaireDto } from '@/src/api/types';
import MyButton from '@/src/components/MyButton';
import MyText from '@/src/components/MyText';
import questionnaireStyle from '@/src/designs/styles/questionnaireStyle';
import { useTheme } from '@/src/providers/ThemeProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';
import { t } from 'i18next';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, TouchableOpacity, View } from 'react-native';
import Toast from 'react-native-simple-toast';

const MUSEUM_KEY = 'chosen-museum';

export default function Questionnaire() {
    const { theme } = useTheme();
    const styles = questionnaireStyle(theme);

    const [museumId, setMuseumId] = useState<number | null>(null);
    const [questions, setQuestions] = useState<QuestionaireDto[]>([]);
    const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
    const [currentQuestionGroup, setCurrentQuestionGroup] = useState(0);
    const [loading, setLoading] = useState(true);

    const answers = [1, 2, 3, 4, 5];
    const questionsPerGroup = 3;

    useEffect(() => {
        const loadMuseumId = async () => {
            try {
                const museumItem = await AsyncStorage.getItem(MUSEUM_KEY);
                if (museumItem) {
                    const parsed = JSON.parse(museumItem);
                    const museumNumber = typeof parsed === 'number' ? parsed : parsed.id;
                    setMuseumId(museumNumber);
                } else {
                    Toast.show(t('questionnaire.NoSelectedMuseum'), Toast.LONG);
                }
            } catch (err) {
                Toast.show(t('questionnaire.CantLoadMuseum') + " " + err, Toast.LONG);
            }
        };
        loadMuseumId();
    }, []);

    useEffect(() => {
        if (museumId === null) return;

        const fetchQuestions = async () => {
            setLoading(true);
            try {
                const response: QuestionaireDto[] = await getQuestions(undefined, museumId);
                setQuestions(response);
            } catch (error: any) {
                Toast.show(t('questionnaire.CantLoadQuestions') + " " + error.message, Toast.LONG);
            } finally {
                setLoading(false);
            }
        };

        fetchQuestions();
    }, [museumId]);

    if (loading) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <ActivityIndicator size="large" color={theme.text.val} />
                <MyText style={{ marginTop: 10 }}>{t('museumInfo.LoadingMuseumID...')}</MyText>
            </View>
        );
    }

    if (!museumId) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <MyText>{t('questionnaire.NoMuseumIDAvailable')}</MyText>
                <MyButton title={t('questionnaire.Back')} onPress={() => router.push('/ChoseMode')} />
            </View>
        );
    }
    if (questions.length === 0) {
        return (
            <View style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <MyText>{t('questionnaire.NoQuestionsAvailable')}</MyText>
                <MyButton title={t('questionnaire.Back')} onPress={() => router.push('/ChoseMode')} />
            </View>
        );
    }

    const questionGroups: QuestionaireDto[][] = [];
    for (let i = 0; i < questions.length; i += questionsPerGroup) {
        questionGroups.push(questions.slice(i, i + questionsPerGroup));
    }

    const currentQuestions = questionGroups[currentQuestionGroup] || [];
    const isFirstGroup = currentQuestionGroup === 0;
    const isLastGroup = currentQuestionGroup === questionGroups.length - 1;

    const handleAnswerSelect = (questionIndex: number, answer: number) => {
        const newSelectedAnswers = [...selectedAnswers];
        const globalIndex = currentQuestionGroup * questionsPerGroup + questionIndex;
        newSelectedAnswers[globalIndex] = answer;
        setSelectedAnswers(newSelectedAnswers);
    };

    const calculateLabelScores = () => {
        const scores: Record<string, number> = {};

        questions.forEach((q, i) => {
            const answer = selectedAnswers[i];
            if (!answer) return;

            q.labels.forEach((label: LabelType) => {
                const labelName = label.label;
                const weighted = answer * label.weight;
                scores[labelName] = (scores[labelName] || 0) + weighted;
            });
        });
        return scores;
    };

    const handleNext = async () => {
        const unanswered = currentQuestions.some((_, index) => {
            const globalIndex = currentQuestionGroup * questionsPerGroup + index;
            return !selectedAnswers[globalIndex];
        });

        if (unanswered) {
            Toast.show(t('questionnaire.PleaseAnswerAllQuestions'), Toast.LONG);
            return;
        }

        if (!isLastGroup) {
            setCurrentQuestionGroup(currentQuestionGroup + 1);
        } else {
            const result = calculateLabelScores();

            const labels: LabelType[] = Object.entries(result).map(([label, weight]) => ({
                label,
                weight,
            }));

            if (!museumId) {
                Toast.show(t('questionnaire.MissingMuseumID'), Toast.LONG);
                return;
            }

            const payload: ArtifactValuationDtoIn = {
                museumId,
                labels,
            };

            try {
                Toast.show(t('questionnaire.EvaluatingYourAnswers'), Toast.SHORT);
                const evaluatedArtifacts = await getEvaluatedArtifacts(payload);
                router.push({
                    pathname: '/tabs/Interactive/IndoorMap',
                    params: { results: JSON.stringify(evaluatedArtifacts) },
                });
            } catch (error) {
                Toast.show(t('questionnaire.FailedToEvaluateArtifacts') + " " + error, Toast.LONG);
            }
        }
    };


    const handleBack = () => {
        if (currentQuestionGroup > 0) {
            setCurrentQuestionGroup(currentQuestionGroup - 1);
        } else {
            router.push('/ChoseMode');
        }
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.questionCard}>
                {currentQuestions.map((q, index) => {
                    const questionText = q.question?.[0]?.text || 'Unknown question';
                    const globalIndex = currentQuestionGroup * questionsPerGroup + index;
                    const selectedAnswer = selectedAnswers[globalIndex] || null;

                    return (
                        <View key={globalIndex} style={styles.questionGroup}>
                            <MyText style={styles.questionText}>{questionText}</MyText>

                            <View style={styles.answerContainer}>
                                {answers.map((answer) => (
                                    <TouchableOpacity
                                        key={answer}
                                        style={[
                                            styles.answerButton,
                                            {
                                                backgroundColor:
                                                    selectedAnswer === answer ? theme.button.val : theme.primary.val,
                                            },
                                        ]}
                                        onPress={() => handleAnswerSelect(index, answer)}
                                    >
                                        <MyText style={[styles.answerText, { marginBottom: 8, textAlignVertical: 'center' }]}>{answer}</MyText>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    );
                })}

                <View
                    style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 20,
                        width: '100%',
                    }}
                >
                    <View style={{ flex: 1, alignItems: 'flex-start' }}>
                        {!isFirstGroup && (
                            <MyButton title={t('questionnaire.Back')} onPress={handleBack} style={[styles.button, { width: 120 }]} />
                        )}
                    </View>

                    <View style={{ flex: 1, alignItems: 'flex-end' }}>
                        <MyButton
                            title={isLastGroup ? t('questionnaire.Finish') : t('questionnaire.Next')}
                            onPress={handleNext}
                            style={[styles.button, { width: 120 }]}
                        />
                    </View>
                </View>
            </View>
        </ScrollView>
    );
}