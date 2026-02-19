import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import colors from '../constants/colors';

export default function LoginScreen() {
    const router = useRouter();

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.logo}>📚</Text>
                <Text style={styles.title}>SuperKalam</Text>
                <Text style={styles.subtitle}>Your UPSC Preparation Partner</Text>
                <TouchableOpacity style={styles.loginButton} onPress={() => router.replace('/(tabs)')}>
                    <Text style={styles.loginButtonText}>Login</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.signupButton} onPress={() => router.replace('/(tabs)')}>
                    <Text style={styles.signupButtonText}>Create Account</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    content: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 40 },
    logo: { fontSize: 64, marginBottom: 16 },
    title: { fontSize: 36, fontWeight: '700' as const, color: colors.text, marginBottom: 8 },
    subtitle: { fontSize: 16, color: colors.textSecondary, opacity: 0.9, marginBottom: 48, textAlign: 'center' },
    loginButton: {
        backgroundColor: colors.primary,
        paddingHorizontal: 48,
        paddingVertical: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        marginBottom: 12,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    loginButtonText: { color: colors.textLight, fontSize: 16, fontWeight: '700' as const },
    signupButton: {
        borderWidth: 2,
        borderColor: colors.primary,
        paddingHorizontal: 48,
        paddingVertical: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center'
    },
    signupButtonText: { color: colors.primary, fontSize: 16, fontWeight: '600' as const },
});
