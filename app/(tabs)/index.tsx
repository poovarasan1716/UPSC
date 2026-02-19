import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    Easing,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Flame, Target, Trophy, TrendingUp, ChevronRight, BookOpen, PenTool } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import colors from '../../constants/colors';

export default function HomeScreen() {
    const currentStreak = 12;
    const todayTarget = 5;
    const todayCompleted = 3;
    const weeklyScore = 78;

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(50)).current;
    const streakScale = useRef(new Animated.Value(1)).current;
    const progressAnim = useRef(new Animated.Value(0)).current;
    const stat1Anim = useRef(new Animated.Value(0)).current;
    const stat2Anim = useRef(new Animated.Value(0)).current;
    const stat3Anim = useRef(new Animated.Value(0)).current;
    const action1Anim = useRef(new Animated.Value(0)).current;
    const action2Anim = useRef(new Animated.Value(0)).current;
    const action3Anim = useRef(new Animated.Value(0)).current;
    const action1Scale = useRef(new Animated.Value(1)).current;
    const action2Scale = useRef(new Animated.Value(1)).current;
    const action3Scale = useRef(new Animated.Value(1)).current;


    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
        ]).start();

        Animated.loop(
            Animated.sequence([
                Animated.timing(streakScale, {
                    toValue: 1.05,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
                Animated.timing(streakScale, {
                    toValue: 1,
                    duration: 1000,
                    easing: Easing.inOut(Easing.ease),
                    useNativeDriver: true,
                }),
            ])
        ).start();

        Animated.stagger(150, [
            Animated.timing(progressAnim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(stat1Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(stat2Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(stat3Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(action1Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(action2Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
            Animated.timing(action3Anim, {
                toValue: 1,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);
    /* eslint-enable react-hooks/exhaustive-deps */

    const handleStreakPress = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        Animated.sequence([
            Animated.timing(streakScale, {
                toValue: 0.95,
                duration: 100,
                useNativeDriver: true,
            }),
            Animated.timing(streakScale, {
                toValue: 1,
                duration: 100,
                useNativeDriver: true,
            }),
        ]).start();
    };

    const createPressAnimation = (scale: Animated.Value) => {
        return {
            onPressIn: () => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                Animated.spring(scale, {
                    toValue: 0.96,
                    useNativeDriver: true,
                }).start();
            },
            onPressOut: () => {
                Animated.spring(scale, {
                    toValue: 1,
                    useNativeDriver: true,
                }).start();
            },
        };
    };

    return (
        <View style={styles.container}>
            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Good Morning</Text>
                        <Text style={styles.userName}>Aspirant</Text>
                    </View>
                    <TouchableOpacity style={styles.notificationButton}>
                        <View style={styles.notificationDot} />
                    </TouchableOpacity>
                </View>

                <Animated.View
                    style={[
                        styles.streakCard,
                        {
                            opacity: fadeAnim,
                            transform: [{ translateY: slideAnim }, { scale: streakScale }],
                        },
                    ]}
                >
                    <LinearGradient
                        colors={[colors.primary, colors.primaryDark]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.streakGradient}
                    >
                        <View style={styles.streakContent}>
                            <View style={styles.streakLeft}>
                                <Flame size={32} color={colors.textLight} />
                                <View style={styles.streakInfo}>
                                    <Text style={styles.streakNumber}>{currentStreak} Days</Text>
                                    <Text style={styles.streakLabel}>Current Streak</Text>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.streakButton} onPress={handleStreakPress}>
                                <Text style={styles.streakButtonText}>Keep Going!</Text>
                            </TouchableOpacity>
                        </View>
                    </LinearGradient>
                </Animated.View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>{"Today's Progress"}</Text>
                    <Animated.View
                        style={[
                            styles.progressCard,
                            {
                                opacity: progressAnim,
                                transform: [
                                    {
                                        translateY: progressAnim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [30, 0],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        <View style={styles.progressHeader}>
                            <Text style={styles.progressTitle}>Daily Target</Text>
                            <Text style={styles.progressCount}>
                                {todayCompleted}/{todayTarget}
                            </Text>
                        </View>
                        <View style={styles.progressBarContainer}>
                            <View
                                style={[
                                    styles.progressBarFill,
                                    { width: `${(todayCompleted / todayTarget) * 100}%` },
                                ]}
                            />
                        </View>
                        <Text style={styles.progressSubtext}>Complete 2 more tasks to keep your streak</Text>
                    </Animated.View>
                </View>

                <View style={styles.statsGrid}>
                    <Animated.View
                        style={[
                            styles.statCard,
                            {
                                opacity: stat1Anim,
                                transform: [
                                    {
                                        translateY: stat1Anim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [30, 0],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        <View style={[styles.statIconWrapper, { backgroundColor: colors.primary + '15' }]}>
                            <Target size={24} color={colors.primary} />
                        </View>
                        <Text style={styles.statValue}>24</Text>
                        <Text style={styles.statLabel}>Tests Taken</Text>
                    </Animated.View>
                    <Animated.View
                        style={[
                            styles.statCard,
                            {
                                opacity: stat2Anim,
                                transform: [
                                    {
                                        translateY: stat2Anim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [30, 0],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        <View style={[styles.statIconWrapper, { backgroundColor: colors.accent + '15' }]}>
                            <Trophy size={24} color={colors.accent} />
                        </View>
                        <Text style={styles.statValue}>{weeklyScore}%</Text>
                        <Text style={styles.statLabel}>Weekly Score</Text>
                    </Animated.View>
                    <Animated.View
                        style={[
                            styles.statCard,
                            {
                                opacity: stat3Anim,
                                transform: [
                                    {
                                        translateY: stat3Anim.interpolate({
                                            inputRange: [0, 1],
                                            outputRange: [30, 0],
                                        }),
                                    },
                                ],
                            },
                        ]}
                    >
                        <View style={[styles.statIconWrapper, { backgroundColor: colors.success + '15' }]}>
                            <TrendingUp size={24} color={colors.success} />
                        </View>
                        <Text style={styles.statValue}>+12%</Text>
                        <Text style={styles.statLabel}>Improvement</Text>
                    </Animated.View>
                </View>

                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Quick Actions</Text>
                    </View>
                    <Animated.View
                        style={{
                            opacity: action1Anim,
                            transform: [
                                { scale: action1Scale },
                                {
                                    translateY: action1Anim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [30, 0],
                                    }),
                                },
                            ],
                        }}
                    >
                        <TouchableOpacity
                            style={styles.actionCard}
                            activeOpacity={1}
                            {...createPressAnimation(action1Scale)}
                        >
                            <View style={styles.actionLeft}>
                                <View style={[styles.actionIcon, { backgroundColor: colors.primary + '15' }]}>
                                    <BookOpen size={24} color={colors.primary} />
                                </View>
                                <View>
                                    <Text style={styles.actionTitle}>Daily Current Affairs</Text>
                                    <Text style={styles.actionSubtitle}>5 new updates today</Text>
                                </View>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>
                    </Animated.View>

                    <Animated.View
                        style={{
                            opacity: action2Anim,
                            transform: [
                                { scale: action2Scale },
                                {
                                    translateY: action2Anim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [30, 0],
                                    }),
                                },
                            ],
                        }}
                    >
                        <TouchableOpacity
                            style={styles.actionCard}
                            activeOpacity={1}
                            {...createPressAnimation(action2Scale)}
                        >
                            <View style={styles.actionLeft}>
                                <View style={[styles.actionIcon, { backgroundColor: colors.accent + '15' }]}>
                                    <PenTool size={24} color={colors.accent} />
                                </View>
                                <View>
                                    <Text style={styles.actionTitle}>Practice MCQs</Text>
                                    <Text style={styles.actionSubtitle}>Test your knowledge</Text>
                                </View>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>
                    </Animated.View>

                    <Animated.View
                        style={{
                            opacity: action3Anim,
                            transform: [
                                { scale: action3Scale },
                                {
                                    translateY: action3Anim.interpolate({
                                        inputRange: [0, 1],
                                        outputRange: [30, 0],
                                    }),
                                },
                            ],
                        }}
                    >
                        <TouchableOpacity
                            style={styles.actionCard}
                            activeOpacity={1}
                            {...createPressAnimation(action3Scale)}
                        >
                            <View style={styles.actionLeft}>
                                <View style={[styles.actionIcon, { backgroundColor: colors.primary + '15' }]}>
                                    <BookOpen size={24} color={colors.primary} />
                                </View>
                                <View>
                                    <Text style={styles.actionTitle}>Continue Learning</Text>
                                    <Text style={styles.actionSubtitle}>Polity - Article 356</Text>
                                </View>
                            </View>
                            <ChevronRight size={20} color={colors.textTertiary} />
                        </TouchableOpacity>
                    </Animated.View>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollView: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    greeting: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    userName: {
        fontSize: 28,
        fontWeight: '700' as const,
        color: colors.text,
        marginTop: 4,
    },
    notificationButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    notificationDot: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.accent,
    },
    streakCard: {
        marginHorizontal: 20,
        marginBottom: 24,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: colors.cardShadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 5,
    },
    streakGradient: {
        padding: 20,
    },
    streakContent: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    streakLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    streakInfo: {
        gap: 2,
    },
    streakNumber: {
        fontSize: 24,
        fontWeight: '700' as const,
        color: colors.textLight,
    },
    streakLabel: {
        fontSize: 14,
        color: colors.textLight,
        opacity: 0.9,
    },
    streakButton: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 8,
    },
    streakButtonText: {
        color: colors.textLight,
        fontSize: 14,
        fontWeight: '600' as const,
    },
    section: {
        marginHorizontal: 20,
        marginBottom: 24,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700' as const,
        color: colors.text,
        marginBottom: 12,
    },
    progressCard: {
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: 16,
        shadowColor: colors.cardShadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    progressHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    progressTitle: {
        fontSize: 16,
        fontWeight: '600' as const,
        color: colors.text,
    },
    progressCount: {
        fontSize: 16,
        fontWeight: '700' as const,
        color: colors.primary,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: colors.borderLight,
        borderRadius: 4,
        overflow: 'hidden',
        marginBottom: 8,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: colors.success,
        borderRadius: 4,
    },
    progressSubtext: {
        fontSize: 12,
        color: colors.textSecondary,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: 12,
        paddingHorizontal: 20,
        marginBottom: 24,
    },
    statCard: {
        flex: 1,
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: colors.cardShadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    statIconWrapper: {
        width: 48,
        height: 48,
        borderRadius: 24,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '700' as const,
        color: colors.text,
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 11,
        color: colors.textSecondary,
        textAlign: 'center',
    },
    actionCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
        shadowColor: colors.cardShadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    actionLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    actionIcon: {
        width: 48,
        height: 48,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    actionTitle: {
        fontSize: 16,
        fontWeight: '600' as const,
        color: colors.text,
        marginBottom: 2,
    },
    actionSubtitle: {
        fontSize: 13,
        color: colors.textSecondary,
    },
});
