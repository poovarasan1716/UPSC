import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated } from 'react-native';
import { User, Settings, Bell, Book, Award, CreditCard, HelpCircle, LogOut, ChevronRight } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import colors from '../../constants/colors';

export default function ProfileScreen() {
    const menuItems = [
        { icon: Settings, label: 'Settings', color: colors.textSecondary },
        { icon: Bell, label: 'Notifications', color: colors.primary },
        { icon: Book, label: 'My Learning', color: colors.accent },
        { icon: Award, label: 'Achievements', color: colors.warning },
        { icon: CreditCard, label: 'Subscription', color: colors.primary },
        { icon: HelpCircle, label: 'Help & Support', color: colors.accent },
    ];

    const avatarScale = useRef(new Animated.Value(0)).current;
    const profileCardAnim = useRef(new Animated.Value(0)).current;
    const menuAnims = useRef(menuItems.map(() => new Animated.Value(0))).current;
    const logoutAnim = useRef(new Animated.Value(0)).current;
    const menuScales = useRef(menuItems.map(() => new Animated.Value(1))).current;


    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        Animated.sequence([
            Animated.spring(avatarScale, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }),
            Animated.timing(profileCardAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
        ]).start();
        Animated.stagger(80, menuAnims.map((a) => Animated.spring(a, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }))).start();
        setTimeout(() => { Animated.spring(logoutAnim, { toValue: 1, tension: 50, friction: 7, useNativeDriver: true }).start(); }, menuItems.length * 80 + 200);
    }, []);
    /* eslint-enable react-hooks/exhaustive-deps */

    const createMenuPressAnimation = (index: number) => ({
        onPressIn: () => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); Animated.spring(menuScales[index], { toValue: 0.96, useNativeDriver: true }).start(); },
        onPressOut: () => { Animated.spring(menuScales[index], { toValue: 1, useNativeDriver: true }).start(); },
    });

    return (
        <View style={s.container}>
            <View style={s.header}><Text style={s.headerTitle}>Profile</Text></View>
            <ScrollView style={s.scrollView} showsVerticalScrollIndicator={false}>
                <View style={s.content}>
                    <View style={s.profileCard}>
                        <View style={s.avatarContainer}>
                            <Animated.View style={[s.avatar, { transform: [{ scale: avatarScale }] }]}>
                                <User size={40} color={colors.textLight} />
                            </Animated.View>
                            <TouchableOpacity style={s.editButton}><Text style={s.editButtonText}>Edit</Text></TouchableOpacity>
                        </View>
                        <Animated.View style={{ opacity: profileCardAnim, transform: [{ translateY: profileCardAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
                            <Text style={s.userName}>UPSC Aspirant</Text>
                            <Text style={s.userEmail}>aspirant@example.com</Text>
                        </Animated.View>
                        <Animated.View style={[s.statsContainer, { opacity: profileCardAnim }]}>
                            <View style={s.statItem}><Text style={s.statValue}>12</Text><Text style={s.statLabel}>Day Streak</Text></View>
                            <View style={s.statDivider} />
                            <View style={s.statItem}><Text style={s.statValue}>24</Text><Text style={s.statLabel}>Tests</Text></View>
                            <View style={s.statDivider} />
                            <View style={s.statItem}><Text style={s.statValue}>78%</Text><Text style={s.statLabel}>Avg Score</Text></View>
                        </Animated.View>
                    </View>
                    <View style={s.menuSection}>
                        {menuItems.map((item, index) => {
                            const IconComponent = item.icon;
                            return (
                                <Animated.View key={index} style={{ opacity: menuAnims[index], transform: [{ translateX: menuAnims[index].interpolate({ inputRange: [0, 1], outputRange: [50, 0] }) }, { scale: menuScales[index] }] }}>
                                    <TouchableOpacity style={s.menuItem} activeOpacity={1} {...createMenuPressAnimation(index)}>
                                        <View style={s.menuItemLeft}>
                                            <View style={[s.menuIconContainer, { backgroundColor: `${item.color}15` }]}><IconComponent size={20} color={item.color} /></View>
                                            <Text style={s.menuItemText}>{item.label}</Text>
                                        </View>
                                        <ChevronRight size={20} color={colors.textTertiary} />
                                    </TouchableOpacity>
                                </Animated.View>
                            );
                        })}
                    </View>
                    <Animated.View style={{ opacity: logoutAnim, transform: [{ scale: logoutAnim }] }}>
                        <TouchableOpacity style={s.logoutButton} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
                            <LogOut size={20} color={colors.error} /><Text style={s.logoutText}>Logout</Text>
                        </TouchableOpacity>
                    </Animated.View>
                    <Text style={s.version}>Version 1.0.0</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const s = StyleSheet.create({
    container: { flex: 1, backgroundColor: colors.background },
    header: { paddingHorizontal: 20, paddingTop: 60, paddingBottom: 20, backgroundColor: colors.surface, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
    headerTitle: { fontSize: 32, fontWeight: '700' as const, color: colors.text },
    scrollView: { flex: 1 },
    content: { padding: 20 },
    profileCard: { backgroundColor: colors.surface, borderRadius: 16, padding: 24, alignItems: 'center', marginBottom: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
    avatarContainer: { position: 'relative', marginBottom: 16 },
    avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    editButton: { position: 'absolute', bottom: 0, right: 0, backgroundColor: colors.accent, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
    editButtonText: { fontSize: 12, fontWeight: '600' as const, color: colors.textLight },
    userName: { fontSize: 24, fontWeight: '700' as const, color: colors.text, marginBottom: 4 },
    userEmail: { fontSize: 14, color: colors.textSecondary, marginBottom: 20 },
    statsContainer: { flexDirection: 'row', alignItems: 'center', width: '100%', justifyContent: 'space-around' },
    statItem: { alignItems: 'center', flex: 1 },
    statValue: { fontSize: 24, fontWeight: '700' as const, color: colors.primary, marginBottom: 4 },
    statLabel: { fontSize: 12, color: colors.textSecondary },
    statDivider: { width: 1, height: 40, backgroundColor: colors.borderLight },
    menuSection: { backgroundColor: colors.surface, borderRadius: 16, overflow: 'hidden', marginBottom: 20, shadowColor: colors.cardShadow, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 8, elevation: 3 },
    menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16, borderBottomWidth: 1, borderBottomColor: colors.borderLight },
    menuItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    menuIconContainer: { width: 40, height: 40, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
    menuItemText: { fontSize: 16, fontWeight: '600' as const, color: colors.text },
    logoutButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: colors.surface, paddingVertical: 16, borderRadius: 12, gap: 8, marginBottom: 20, borderWidth: 1, borderColor: colors.error + '20' },
    logoutText: { fontSize: 16, fontWeight: '600' as const, color: colors.error },
    version: { fontSize: 12, color: colors.textTertiary, textAlign: 'center', marginBottom: 20 },
});
