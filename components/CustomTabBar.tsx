import Feather from '@expo/vector-icons/Feather';
import * as Haptics from 'expo-haptics';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useColors } from '@/hooks/useColors';
import { useThemeContext } from '@/context/ThemeContext';

const TABS = [
  {
    name: 'index',
    label: 'Home',
    icon: 'home',
  },
  {
    name: 'records',
    label: 'Records',
    icon: 'layers',
  },
  {
    name: 'people',
    label: 'People',
    icon: 'users',
  },
  {
    name: 'analytics',
    label: 'Analytics',
    icon: 'activity',
  },
  {
    name: 'profile',
    label: 'Profile',
    icon: 'user',
  },
] as const;

interface Props {
  state: { routes: { name: string }[]; index: number };
  navigation: { navigate: (name: string) => void };
}

export function CustomTabBar({ state, navigation }: Props) {
  const c = useColors();
  const { theme } = useThemeContext();
  const insets = useSafeAreaInsets();
  const isDark = theme === 'dark';
  const currentName = state.routes[state.index]?.name;

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.container,
        {
          paddingBottom: Math.max(
            insets.bottom,
            Platform.OS === 'web' ? 10 : 8,
          ),
        },
      ]}
    >
      <BlurView
        intensity={Platform.OS === 'android' ? 85 : 72}
        tint={isDark ? 'dark' : 'light'}
        style={[
          styles.glass,
          {
            backgroundColor: isDark
              ? 'rgba(24, 30, 27, 0.72)'
              : 'rgba(255, 255, 255, 0.70)',
            borderColor: isDark
              ? 'rgba(255, 255, 255, 0.16)'
              : 'rgba(255, 255, 255, 0.82)',
          },
        ]}
      >
        <View
          style={[
            styles.inner,
            {
              borderTopColor: isDark
                ? 'rgba(255,255,255,0.18)'
                : 'rgba(255,255,255,0.95)',
            },
          ]}
        >
          {TABS.map((tab) => {
            const isActive = currentName === tab.name;
            return (
              <TouchableOpacity
                key={tab.name}
                style={styles.tab}
                activeOpacity={0.82}
                accessibilityRole="tab"
                accessibilityState={{ selected: isActive }}
                accessibilityLabel={tab.label}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  navigation.navigate(tab.name);
                }}
              >
                {isActive ? (
                  <LinearGradient
                    colors={c.primaryGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.activePill}
                  >
                    <Feather
                      name={tab.icon}
                      size={19}
                      color={c.primaryForeground}
                    />
                    <Text
                      style={[
                        styles.label,
                        styles.activeLabel,
                        { color: c.primaryForeground },
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </LinearGradient>
                ) : (
                  <View style={styles.inactivePill}>
                    <Feather name={tab.icon} size={19} color={c.text2} />
                    <Text
                      style={[
                        styles.label,
                        {
                          color: c.text2,
                          fontWeight: '500',
                        },
                      ]}
                    >
                      {tab.label}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 13,
    paddingTop: 8,
  },
  glass: {
    borderRadius: 27,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 9 },
    shadowOpacity: 0.16,
    shadowRadius: 20,
    elevation: 14,
  },
  inner: {
    minHeight: 70,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 5,
    paddingVertical: 7,
    borderTopWidth: 1,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 54,
  },
  activePill: {
    minWidth: 58,
    minHeight: 52,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.16,
    shadowRadius: 6,
    elevation: 3,
  },
  inactivePill: {
    minWidth: 52,
    minHeight: 50,
    paddingHorizontal: 5,
    paddingVertical: 6,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  label: {
    fontSize: 10,
    lineHeight: 13,
  },
  activeLabel: {
    fontWeight: '600',
  },
});
