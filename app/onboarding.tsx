import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import colors from '../constants/colors';

const { width } = Dimensions.get('window');

export default function OnboardingScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.emoji}>🎯</Text>
                <Text style={styles.title}>Welcome to SuperKalam</Text>
                <Text style={styles.description}>
                    Master UPSC with structured learning, daily current affairs, and practice questions.
                </Text>
                <TouchableOpacity style={styles.button} onPress={() => router.replace('/login')}>
                    <Text style={styles.buttonText}>Get Started</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
    content: { alignItems: 'center', padding: 40 },
    emoji: { fontSize: 80, marginBottom: 24 },
    title: { fontSize: 28, fontWeight: '700' as const, color: colors.text, marginBottom: 12, textAlign: 'center' },
    description: { fontSize: 16, color: colors.textSecondary, textAlign: 'center', lineHeight: 24, marginBottom: 40 },
    button: { backgroundColor: colors.primary, paddingHorizontal: 48, paddingVertical: 16, borderRadius: 12, width: width - 80, alignItems: 'center' },
    buttonText: { color: colors.textLight, fontSize: 18, fontWeight: '700' as const },
});
