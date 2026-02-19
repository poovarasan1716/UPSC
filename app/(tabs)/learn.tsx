import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { BookOpen, Globe, Scale, TrendingUp, Leaf, Cpu } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import colors from '../../constants/colors';
import { modules } from '../../mocks/modules';

const iconMap: Record<string, any> = {
    BookOpen,
    Globe,
    Scale,
    TrendingUp,
    Leaf,
    Cpu,
};

export default function LearnScreen() {
    const animatedValues = useRef(
        modules.map(() => ({
            opacity: new Animated.Value(0),
            translateY: new Animated.Value(30),
            scale: new Animated.Value(1),
        }))
    ).current;


    useEffect(() => {
        const animations = modules.map((_, index) =>
            Animated.parallel([
                Animated.timing(animatedValues[index].opacity, {
                    toValue: 1,
                    duration: 500,
                    delay: index * 100,
                    useNativeDriver: true,
                }),
                Animated.timing(animatedValues[index].translateY, {
                    toValue: 0,
                    duration: 500,
                    delay: index * 100,
                    useNativeDriver: true,
                }),
            ])
        );

        Animated.stagger(0, animations).start();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const createPressAnimation = (index: number) => {
        return {
            onPressIn: () => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                Animated.spring(animatedValues[index].scale, {
                    toValue: 0.97,
                    useNativeDriver: true,
                }).start();
            },
            onPressOut: () => {
                Animated.spring(animatedValues[index].scale, {
                    toValue: 1,
                    useNativeDriver: true,
                }).start();
            },
        };
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Learn</Text>
                <Text style={styles.headerSubtitle}>Master the UPSC syllabus</Text>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.content}>
                    {modules.map((module, index) => {
                        const IconComponent = iconMap[module.icon];
                        return (
                            <Animated.View
                                key={module.id}
                                style={{
                                    opacity: animatedValues[index].opacity,
                                    transform: [
                                        { translateY: animatedValues[index].translateY },
                                        { scale: animatedValues[index].scale },
                                    ],
                                }}
                            >
                                <TouchableOpacity
                                    style={styles.moduleCard}
                                    activeOpacity={1}
                                    {...createPressAnimation(index)}
                                >
                                    <View style={styles.moduleHeader}>
                                        <View
                                            style={[styles.moduleIcon, { backgroundColor: `${module.color}15` }]}
                                        >
                                            <IconComponent size={24} color={module.color} />
                                        </View>
                                        <View style={styles.moduleInfo}>
                                            <Text style={styles.moduleTitle}>{module.title}</Text>
                                            <Text style={styles.moduleDescription}>{module.description}</Text>
                                        </View>
                                    </View>

                                    <View style={styles.moduleProgress}>
                                        <View style={styles.progressInfo}>
                                            <Text style={styles.progressText}>
                                                {module.completedTopics}/{module.totalTopics} Topics
                                            </Text>
                                            <Text style={styles.progressPercent}>{module.progress}%</Text>
                                        </View>
                                        <View style={styles.progressBarContainer}>
                                            <View
                                                style={[
                                                    styles.progressBarFill,
                                                    {
                                                        width: `${module.progress}%`,
                                                        backgroundColor: module.color,
                                                    },
                                                ]}
                                            />
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            </Animated.View>
                        );
                    })}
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
    header: {
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
        backgroundColor: colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: colors.borderLight,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '700' as const,
        color: colors.text,
        marginBottom: 4,
    },
    headerSubtitle: {
        fontSize: 14,
        color: colors.textSecondary,
    },
    scrollView: {
        flex: 1,
    },
    content: {
        padding: 20,
    },
    moduleCard: {
        backgroundColor: colors.surface,
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: colors.cardShadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
    },
    moduleHeader: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 16,
    },
    moduleIcon: {
        width: 56,
        height: 56,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    moduleInfo: {
        flex: 1,
    },
    moduleTitle: {
        fontSize: 18,
        fontWeight: '700' as const,
        color: colors.text,
        marginBottom: 4,
    },
    moduleDescription: {
        fontSize: 13,
        color: colors.textSecondary,
        lineHeight: 18,
    },
    moduleProgress: {
        gap: 8,
    },
    progressInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    progressText: {
        fontSize: 13,
        color: colors.textSecondary,
        fontWeight: '600' as const,
    },
    progressPercent: {
        fontSize: 13,
        color: colors.text,
        fontWeight: '700' as const,
    },
    progressBarContainer: {
        height: 6,
        backgroundColor: colors.borderLight,
        borderRadius: 3,
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: 3,
    },
});
