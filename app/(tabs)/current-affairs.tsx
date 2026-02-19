import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { Calendar, Tag } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import colors from '../../constants/colors';
import { currentAffairs } from '../../mocks/currentAffairs';

const importanceColors = {
    high: colors.error,
    medium: colors.warning,
    low: colors.success,
};

export default function CurrentAffairsScreen() {
    const animatedValues = useRef(
        currentAffairs.map(() => ({
            opacity: new Animated.Value(0),
            translateY: new Animated.Value(30),
            scale: new Animated.Value(1),
        }))
    ).current;

    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        const animations = currentAffairs.map((_: any, index: number) =>
            Animated.parallel([
                Animated.timing(animatedValues[index].opacity, {
                    toValue: 1,
                    duration: 500,
                    delay: index * 80,
                    useNativeDriver: true,
                }),
                Animated.timing(animatedValues[index].translateY, {
                    toValue: 0,
                    duration: 500,
                    delay: index * 80,
                    useNativeDriver: true,
                }),
            ])
        );

        Animated.stagger(0, animations).start();
    }, []);
    /* eslint-enable react-hooks/exhaustive-deps */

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
                <Text style={styles.headerTitle}>Current Affairs</Text>
                <Text style={styles.headerSubtitle}>Stay updated with daily news</Text>
            </View>

            <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
                <View style={styles.content}>
                    {currentAffairs.map((affair, index) => (
                        <Animated.View
                            key={affair.id}
                            style={{
                                opacity: animatedValues[index].opacity,
                                transform: [
                                    { translateY: animatedValues[index].translateY },
                                    { scale: animatedValues[index].scale },
                                ],
                            }}
                        >
                            <TouchableOpacity
                                style={styles.affairCard}
                                activeOpacity={1}
                                {...createPressAnimation(index)}
                            >
                                <View style={styles.affairHeader}>
                                    <View
                                        style={[
                                            styles.importanceBadge,
                                            { backgroundColor: `${importanceColors[affair.importance]}15` },
                                        ]}
                                    >
                                        <View
                                            style={[
                                                styles.importanceDot,
                                                { backgroundColor: importanceColors[affair.importance] },
                                            ]}
                                        />
                                        <Text
                                            style={[
                                                styles.importanceText,
                                                { color: importanceColors[affair.importance] },
                                            ]}
                                        >
                                            {affair.importance}
                                        </Text>
                                    </View>
                                    <View style={styles.categoryBadge}>
                                        <Text style={styles.categoryText}>{affair.category}</Text>
                                    </View>
                                </View>

                                <Text style={styles.affairTitle}>{affair.title}</Text>
                                <Text style={styles.affairSummary}>{affair.summary}</Text>

                                <View style={styles.affairFooter}>
                                    <View style={styles.footerItem}>
                                        <Calendar size={14} color={colors.textTertiary} />
                                        <Text style={styles.footerText}>
                                            {new Date(affair.date).toLocaleDateString('en-IN', {
                                                day: 'numeric',
                                                month: 'short',
                                            })}
                                        </Text>
                                    </View>
                                    <View style={styles.footerItem}>
                                        <Tag size={14} color={colors.textTertiary} />
                                        <Text style={styles.footerText}>{affair.source}</Text>
                                    </View>
                                </View>

                                <View style={styles.tags}>
                                    {affair.tags.map((tag, tagIndex) => (
                                        <View key={tagIndex} style={styles.tag}>
                                            <Text style={styles.tagText}>{tag}</Text>
                                        </View>
                                    ))}
                                </View>
                            </TouchableOpacity>
                        </Animated.View>
                    ))}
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
    affairCard: {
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
    affairHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    importanceBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
        gap: 4,
    },
    importanceDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
    },
    importanceText: {
        fontSize: 11,
        fontWeight: '700' as const,
        textTransform: 'uppercase',
    },
    categoryBadge: {
        backgroundColor: colors.primaryLight + '15',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 6,
    },
    categoryText: {
        fontSize: 11,
        fontWeight: '600' as const,
        color: colors.primary,
    },
    affairTitle: {
        fontSize: 18,
        fontWeight: '700' as const,
        color: colors.text,
        marginBottom: 8,
        lineHeight: 24,
    },
    affairSummary: {
        fontSize: 14,
        color: colors.textSecondary,
        lineHeight: 20,
        marginBottom: 12,
    },
    affairFooter: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 12,
    },
    footerItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    footerText: {
        fontSize: 12,
        color: colors.textTertiary,
    },
    tags: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
    },
    tag: {
        backgroundColor: colors.surfaceAlt,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 4,
    },
    tagText: {
        fontSize: 11,
        color: colors.textSecondary,
        fontWeight: '500' as const,
    },
});
