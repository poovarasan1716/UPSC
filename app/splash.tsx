import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Easing } from 'react-native';
import { useRouter } from 'expo-router';
import colors from '../constants/colors';

export default function SplashScreen() {
    const router = useRouter();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;


    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
            Animated.timing(scaleAnim, { toValue: 1, duration: 800, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
        ]).start();

        const timeout = setTimeout(() => { router.replace('/onboarding'); }, 2000);
        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <View style={styles.container}>
            <Animated.View style={{ opacity: fadeAnim, transform: [{ scale: scaleAnim }] }}>
                <Text style={styles.emoji}>📚</Text>
                <Text style={styles.title}>SuperKalam</Text>
                <Text style={styles.subtitle}>Crack UPSC IAS</Text>
            </Animated.View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
    emoji: { fontSize: 80, textAlign: 'center', marginBottom: 16 },
    title: { fontSize: 36, fontWeight: '700' as const, color: colors.primary, textAlign: 'center', marginBottom: 8 },
    subtitle: { fontSize: 16, color: colors.textSecondary, opacity: 0.9, textAlign: 'center' },
});
