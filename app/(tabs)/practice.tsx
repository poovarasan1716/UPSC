import React, { useState, useEffect, useRef } from 'react';
import {
    View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, Easing,
} from 'react-native';
import { CheckCircle, XCircle, Lightbulb } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import colors from '../../constants/colors';
import { questions } from '../../mocks/questions';

export default function PracticeScreen() {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
    const [showExplanation, setShowExplanation] = useState(false);
    const [score, setScore] = useState(0);
    const [answeredQuestions, setAnsweredQuestions] = useState(0);

    const questionAnim = useRef(new Animated.Value(1)).current;
    const optionAnims = useRef([0, 1, 2, 3].map(() => new Animated.Value(0))).current;
    const explanationAnim = useRef(new Animated.Value(0)).current;
    const scoreAnim = useRef(new Animated.Value(1)).current;
    const currentQuestion = questions[currentQuestionIndex];
    const isCorrect = selectedAnswer === currentQuestion.correctAnswer;

    useEffect(() => {
        animateQuestionEntrance(); // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [currentQuestionIndex]);

    useEffect(() => {
        if (showExplanation) {
            Animated.spring(explanationAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }).start();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showExplanation]);

    const animateQuestionEntrance = () => {
        questionAnim.setValue(1);
        optionAnims.forEach((a) => a.setValue(0));
        explanationAnim.setValue(0);
        Animated.stagger(100, optionAnims.map((a) => Animated.spring(a, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }))).start();
    };

    const handleAnswerSelect = (index: number) => {
        if (selectedAnswer !== null) return;
        setSelectedAnswer(index);
        setShowExplanation(true);
        setAnsweredQuestions(answeredQuestions + 1);
        if (index === currentQuestion.correctAnswer) {
            setScore(score + 1);
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Animated.sequence([
                Animated.timing(scoreAnim, { toValue: 1.2, duration: 200, useNativeDriver: true }),
                Animated.spring(scoreAnim, { toValue: 1, tension: 50, friction: 3, useNativeDriver: true }),
            ]).start();
        } else {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        }
    };

    const navigateQuestion = (direction: number) => {
        const nextIndex = currentQuestionIndex + direction;
        if (nextIndex < 0 || nextIndex >= questions.length) return;
        Animated.timing(questionAnim, { toValue: 0, duration: 200, easing: Easing.ease, useNativeDriver: true }).start(() => {
            setCurrentQuestionIndex(nextIndex);
            setSelectedAnswer(null);
            setShowExplanation(false);
            Animated.timing(questionAnim, { toValue: 1, duration: 300, easing: Easing.ease, useNativeDriver: true }).start();
        });
    };

    const getDifficultyColor = (d: string) => {
        if (d === 'easy') return colors.success;
        if (d === 'medium') return colors.warning;
        if (d === 'hard') return colors.error;
        return colors.textSecondary;
    };

    return (
        <View style={s.container}>
            <View style={s.header}>
                <Text style={s.headerTitle}>Practice</Text>
                <Animated.View style={[s.scoreContainer, { transform: [{ scale: scoreAnim }] }]}>
                    <Text style={s.scoreText}>Score: {score}/{answeredQuestions}</Text>
                </Animated.View>
            </View>
            <ScrollView style={s.scrollView} showsVerticalScrollIndicator={false}>
                <Animated.View style={[s.content, { opacity: questionAnim }]}>
                    <View style={s.questionHeader}>
                        <View style={s.questionMeta}>
                            <View style={s.categoryBadge}><Text style={s.categoryText}>{currentQuestion.category}</Text></View>
                            <View style={[s.difficultyBadge, { backgroundColor: `${getDifficultyColor(currentQuestion.difficulty)}15` }]}>
                                <Text style={[s.difficultyText, { color: getDifficultyColor(currentQuestion.difficulty) }]}>{currentQuestion.difficulty}</Text>
                            </View>
                            {currentQuestion.year && <View style={s.yearBadge}><Text style={s.yearText}>UPSC {currentQuestion.year}</Text></View>}
                        </View>
                        <Text style={s.questionNumber}>Question {currentQuestionIndex + 1} of {questions.length}</Text>
                    </View>
                    <View style={s.questionCard}><Text style={s.questionText}>{currentQuestion.question}</Text></View>
                    <View style={s.optionsContainer}>
                        {currentQuestion.options.map((option, index) => {
                            const isSel = selectedAnswer === index;
                            const isCorr = index === currentQuestion.correctAnswer;
                            const showCorr = showExplanation && isCorr;
                            const showIncorr = showExplanation && isSel && !isCorrect;
                            return (
                                <Animated.View key={index} style={{ opacity: optionAnims[index], transform: [{ translateY: optionAnims[index].interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
                                    <TouchableOpacity style={[s.optionCard, isSel && s.optionCardSelected, showCorr && s.optionCardCorrect, showIncorr && s.optionCardIncorrect]} onPress={() => handleAnswerSelect(index)} disabled={selectedAnswer !== null} activeOpacity={0.7}>
                                        <View style={s.optionContent}>
                                            <View style={[s.optionCircle, isSel && s.optionCircleSelected, showCorr && s.optionCircleCorrect, showIncorr && s.optionCircleIncorrect]}>
                                                {showCorr && <CheckCircle size={20} color={colors.textLight} />}
                                                {showIncorr && <XCircle size={20} color={colors.textLight} />}
                                                {!showCorr && !showIncorr && <Text style={[s.optionLabel, isSel && s.optionLabelSelected]}>{String.fromCharCode(65 + index)}</Text>}
                                            </View>
                                            <Text style={[s.optionText, (showCorr || showIncorr) && s.optionTextHighlight]}>{option}</Text>
                                        </View>
                                    </TouchableOpacity>
                                </Animated.View>
                            );
                        })}
                    </View>
                    {showExplanation && (
                        <Animated.View style={[s.explanationCard, { opacity: explanationAnim, transform: [{ translateY: explanationAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }, { scale: explanationAnim }] }]}>
                            <View style={s.explanationHeader}><Lightbulb size={20} color={colors.warning} /><Text style={s.explanationTitle}>Explanation</Text></View>
                            <Text style={s.explanationText}>{currentQuestion.explanation}</Text>
                        </Animated.View>
                    )}
                    {showExplanation && (
                        <Animated.View style={[s.navigationButtons, { opacity: explanationAnim }]}>
                            <TouchableOpacity style={[s.navButton, currentQuestionIndex === 0 && s.navButtonDisabled]} onPress={() => navigateQuestion(-1)} disabled={currentQuestionIndex === 0} activeOpacity={0.7}>
                                <Text style={[s.navButtonText, currentQuestionIndex === 0 && s.navButtonTextDisabled]}>Previous</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[s.navButton, s.navButtonPrimary, currentQuestionIndex === questions.length - 1 && s.navButtonDisabled]} onPress={() => navigateQuestion(1)} disabled={currentQuestionIndex === questions.length - 1} activeOpacity={0.7}>
                                <Text style={[s.navButtonText, s.navButtonTextPrimary]}>Next Question</Text>
                            </TouchableOpacity>
                        </Animated.View>
                    )}
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
    headerTitle: { fontSize: 32, fontWeight: '700' as const, color: colors.text },
    scoreContainer: { backgroundColor: colors.primaryLight + '15', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
    scoreText: { fontSize: 14, fontWeight: '700' as const, color: colors.primary },
    scrollView: { flex: 1 },
    content: { padding: 20 },
    questionHeader: { marginBottom: 16 },
    questionMeta: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
    categoryBadge: { backgroundColor: colors.primaryLight + '15', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    categoryText: { fontSize: 11, fontWeight: '600' as const, color: colors.primary },
    difficultyBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    difficultyText: { fontSize: 11, fontWeight: '700' as const, textTransform: 'uppercase' },
    yearBadge: { backgroundColor: colors.surfaceAlt, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
    yearText: { fontSize: 11, fontWeight: '600' as const, color: colors.textSecondary },
    questionNumber: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' as const },
    questionCard: { backgroundColor: colors.surface, borderRadius: 16, padding: 20, marginBottom: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
    questionText: { fontSize: 17, color: colors.text, lineHeight: 26, fontWeight: '500' as const },
    optionsContainer: { gap: 12 },
    optionCard: { backgroundColor: colors.surface, borderRadius: 12, padding: 16, borderWidth: 2, borderColor: colors.borderLight },
    optionCardSelected: { borderColor: colors.primary, backgroundColor: colors.primaryLight + '08' },
    optionCardCorrect: { borderColor: colors.success, backgroundColor: colors.success + '08' },
    optionCardIncorrect: { borderColor: colors.error, backgroundColor: colors.error + '08' },
    optionContent: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    optionCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: colors.surfaceAlt, alignItems: 'center', justifyContent: 'center' },
    optionCircleSelected: { backgroundColor: colors.primary },
    optionCircleCorrect: { backgroundColor: colors.success },
    optionCircleIncorrect: { backgroundColor: colors.error },
    optionLabel: { fontSize: 14, fontWeight: '700' as const, color: colors.textSecondary },
    optionLabelSelected: { color: colors.textLight },
    optionText: { flex: 1, fontSize: 15, color: colors.text, lineHeight: 22 },
    optionTextHighlight: { fontWeight: '600' as const },
    explanationCard: { backgroundColor: colors.warning + '08', borderRadius: 12, padding: 16, marginTop: 20, borderWidth: 1, borderColor: colors.warning + '20' },
    explanationHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
    explanationTitle: { fontSize: 16, fontWeight: '700' as const, color: colors.text },
    explanationText: { fontSize: 14, color: colors.text, lineHeight: 22 },
    navigationButtons: { flexDirection: 'row', gap: 12, marginTop: 20 },
    navButton: { flex: 1, paddingVertical: 16, borderRadius: 12, alignItems: 'center', backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
    navButtonPrimary: { backgroundColor: colors.primary, borderColor: colors.primary },
    navButtonDisabled: { opacity: 0.5 },
    navButtonText: { fontSize: 16, fontWeight: '600' as const, color: colors.text },
    navButtonTextPrimary: { color: colors.textLight },
    navButtonTextDisabled: { color: colors.textSecondary },
});
