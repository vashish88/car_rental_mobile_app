import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BottomTabInset, MaxContentWidth, Spacing } from '@/constants/theme';

const featuredCars = [
  {
    id: 1,
    name: 'Aero S',
    transmission: 'Automatic · EV',
    pricePerDay: 84,
    range: '320 mi',
    badge: 'Best seller',
    accent: '#2563eb',
  },
  {
    id: 2,
    name: 'Lumen X',
    transmission: 'Hybrid · AWD',
    pricePerDay: 96,
    range: '410 mi',
    badge: 'Premium',
    accent: '#7c3aed',
  },
  {
    id: 3,
    name: 'City Flex',
    transmission: 'Manual · Compact',
    pricePerDay: 59,
    range: '270 mi',
    badge: 'Budget',
    accent: '#0f766e',
  },
];

const quickActions = [
  { id: 1, label: 'Trips', icon: '🗓️' },
  { id: 2, label: 'Support', icon: '🛟' },
  { id: 3, label: 'Wallet', icon: '💳' },
  { id: 4, label: 'Favorites', icon: '⭐' },
];

const offers = [
  {
    id: 1,
    title: 'Weekend escape',
    detail: 'Free airport drop-off for 2-day bookings',
    tint: '#dbeafe',
  },
  {
    id: 2,
    title: 'Late arrival',
    detail: 'Extended pickup window until midnight',
    tint: '#ede9fe',
  },
];

export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <ThemedView type="backgroundElement" style={styles.heroCard}>
            <View style={styles.heroHeader}>
              <View style={styles.heroTextWrap}>
                <ThemedText type="small" themeColor="textSecondary">
                  Your ride awaits
                </ThemedText>
                <ThemedText type="subtitle">Find your next adventures</ThemedText>
              </View>
              <View style={styles.avatarBadge}>
                <ThemedText type="smallBold">R</ThemedText>
              </View>
            </View>

            <ThemedView type="background" style={styles.tripCard}>
              <ThemedText type="small" themeColor="textSecondary">
                Pickup · Downtown Seattle
              </ThemedText>
              <ThemedText type="smallBold">Today, 2:00 PM</ThemedText>
              <ThemedText type="small" themeColor="textSecondary">
                Drop-off · 2 days later
              </ThemedText>
            </ThemedView>

            <Pressable style={styles.primaryButton}>
              <ThemedText type="smallBold" style={styles.buttonText}>
                Book now
              </ThemedText>
            </Pressable>
          </ThemedView>

          <View style={styles.sectionHeader}>
            <ThemedText type="smallBold">Featured cars</ThemedText>
            <ThemedText type="linkPrimary">See all</ThemedText>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.carRow}>
            {featuredCars.map((car) => (
              <ThemedView key={car.id} type="backgroundElement" style={styles.carCard}>
                <View style={[styles.carIcon, { backgroundColor: car.accent }]}>
                  <ThemedText style={styles.carEmoji}>🚗</ThemedText>
                </View>
                <ThemedText type="smallBold">{car.name}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {car.transmission}
                </ThemedText>
                <View style={styles.priceRow}>
                  <ThemedText type="smallBold">${car.pricePerDay}/day</ThemedText>
                  <ThemedText type="small" themeColor="textSecondary">
                    {car.range}
                  </ThemedText>
                </View>
                <View style={styles.badgePill}>
                  <ThemedText type="small" style={styles.badgeText}>
                    {car.badge}
                  </ThemedText>
                </View>
              </ThemedView>
            ))}
          </ScrollView>

          <View style={styles.sectionHeader}>
            <ThemedText type="smallBold">Today&apos;s deals</ThemedText>
          </View>

          {offers.map((offer) => (
            <ThemedView key={offer.id} type="backgroundElement" style={styles.offerCard}>
              <View style={[styles.offerAccent, { backgroundColor: offer.tint }]} />
              <View style={styles.offerTextWrap}>
                <ThemedText type="smallBold">{offer.title}</ThemedText>
                <ThemedText type="small" themeColor="textSecondary">
                  {offer.detail}
                </ThemedText>
              </View>
            </ThemedView>
          ))}

          <View style={styles.quickActions}>
            {quickActions.map((action) => (
              <Pressable key={action.id} style={styles.actionButton}>
                <ThemedText style={styles.actionIcon}>{action.icon}</ThemedText>
                <ThemedText type="smallBold">{action.label}</ThemedText>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    flexDirection: 'row',
  },
  safeArea: {
    flex: 1,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
    maxWidth: MaxContentWidth,
  },
  scrollContent: {
    gap: Spacing.three,
    paddingVertical: Spacing.three,
  },
  heroCard: {
    borderRadius: Spacing.four,
    padding: Spacing.four,
    gap: Spacing.three,
  },
  heroHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heroTextWrap: {
    flex: 1,
    gap: Spacing.one,
  },
  avatarBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3b82f6',
  },
  tripCard: {
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.one,
  },
  primaryButton: {
    borderRadius: 999,
    paddingVertical: Spacing.two + 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2563eb',
  },
  buttonText: {
    color: '#ffffff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.one,
  },
  carRow: {
    gap: Spacing.three,
    paddingHorizontal: Spacing.one,
  },
  carCard: {
    width: 180,
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.two,
  },
  carIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.one,
  },
  carEmoji: {
    fontSize: 22,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgePill: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: Spacing.two,
    paddingVertical: Spacing.half,
    backgroundColor: '#e0f2fe',
  },
  badgeText: {
    color: '#0369a1',
    fontSize: 12,
  },
  offerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    gap: Spacing.three,
  },
  offerAccent: {
    width: 8,
    height: 48,
    borderRadius: 999,
  },
  offerTextWrap: {
    flex: 1,
    gap: Spacing.one,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.two,
  },
  actionButton: {
    flexBasis: '48%',
    borderRadius: Spacing.three,
    padding: Spacing.three,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    gap: Spacing.one,
  },
  actionIcon: {
    fontSize: 20,
  },
});
