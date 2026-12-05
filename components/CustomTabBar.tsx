import { Feather } from '@expo/vector-icons';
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

const TABS = [
  {
    name: 'index',
    label: 'Home',
    icon: 'home',
    colors: ['#2F9E68', '#176B50'] as const,
    foreground: '#FFFFFF',
  },
  {
    name: 'records',
    label: 'Records',
    icon: 'layers',
    colors: ['#4389E8', '#315FC4'] as const,
    foreground: '#FFFFFF',
  },
  {
    name: 'people',
    label: 'People',
    icon: 'users',
    colors: ['#A477E8', '#7950C8'] as const,
    foreground: '#FFFFFF',
  },
  {
    name: 'analytics',
    label: 'Analytics',
    icon: 'activity',
    colors: ['#E39A45', '#C66B32'] as const,
    foreground: '#FFFFFF',
  },
  {
    name: 'profile',
    label: 'Profile',
    icon: 'user',
    colors: ['#E27691', '#C34E78'] as const,
    foreground: '#FFFFFF',
  },
] as const;

interface Props {
  state: { routes: { name: string }[]; index: number };
  navigation: { navigate: (name: string) => void };
}

export function CustomTabBar({ state, navigation }: Props) {
  const c = useColors();
  const insets = useSafeAreaInsets();
  const isDark = c.background === '#111311';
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
        blurMethod="dimezisBlurViewSdk31Plus"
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
                    colors={tab.colors}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.activePill}
                  >
                    <Feather
                      name={tab.icon}
                      size={19}
                      color={tab.foreground}
                    />
                    <Text
                      style={[
                        styles.label,
                        styles.activeLabel,
                        { color: tab.foreground },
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
                          fontFamily: 'Inter_500Medium',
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
    fontFamily: 'Inter_600SemiBold',
  },
});
