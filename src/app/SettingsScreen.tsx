import React, { ComponentProps, PropsWithChildren, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleProp,
  StyleSheet,
  Switch,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Slider from '@react-native-community/slider';

type IconName = ComponentProps<typeof MaterialCommunityIcons>['name'];

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */
export const COLORS = {
  background: '#07070A',
  surface: '#111117',
  surfaceBorder: '#1E1E27',
  textPrimary: '#FFFFFF',
  textSecondary: '#8A8A98',
  switchOff: '#2A2A33',
  green: '#009966',
  orange: '#E07000',
  purple: '#A800B7',
  red: '#C00000',
  pink: '#FF2D3F',
  blue: '#00A8F5',
  gearBlue: '#0A84FF',
  gearRing: '#0B4A8F',
};

const PILL_HEIGHT = 48;
const SCREEN_PADDING = 24;
const STORAGE_KEY = 'apm:settings:v1';
const ANDROID_TOP = Platform.OS === 'android' ? StatusBar.currentHeight ?? 0 : 0;

/* ------------------------------------------------------------------ */
/* Ustawienia i listy opcji                                            */
/* ------------------------------------------------------------------ */
type Option = { label: string; value: string };

const AUTO_LOCK_OPTIONS: Option[] = [
  { label: '30 seconds', value: '30 s' },
  { label: '1 minute', value: '1 min' },
  { label: '5 minutes', value: '5 min' },
  { label: 'Never', value: 'Never' },
];

const MIN_LENGTH_OPTIONS: Option[] = [
  { label: '8 characters', value: '8' },
  { label: '12 characters', value: '12' },
  { label: '16 characters', value: '16' },
  { label: '20 characters', value: '20' },
];

const REGION_OPTIONS: Option[] = [
  { label: 'Poland', value: 'Poland' },
  { label: 'Germany', value: 'Germany' },
  { label: 'Czechia', value: 'Czechia' },
  { label: 'France', value: 'France' },
  { label: 'Italy', value: 'Italy' },
  { label: 'Spain', value: 'Spain' },
  { label: 'United Kingdom', value: 'United Kingdom' },
  { label: 'United States', value: 'United States' },
];

const LANGUAGE_OPTIONS = ['PL', 'EN'];
const THEME_OPTIONS = ['System', 'Light', 'Dark'];

export const DEFAULT_SETTINGS = {
  // Passwords
  biometric: true,
  hidePasswords: true,
  clearClipboard: true,
  autoLock: '1 min',
  // 2fa
  copyOnTap: true,
  showNextCode: false,
  // Data leaks
  autoLeakCheck: true,
  leakNotifications: true,
  // Appearance
  theme: 'Dark',
  // Notifications
  notificationSound: true,
  notificationLevel: 60, // głośność 0-100
  vibration: true,
  // Tester
  weakWarnings: true,
  minLength: '12',
  // General
  language: 'PL',
  region: 'Poland',
};

export type Settings = typeof DEFAULT_SETTINGS;

/* ------------------------------------------------------------------ */
/* Komponenty pomocnicze                                               */
/* ------------------------------------------------------------------ */
type PillProps = {
  color: string;
  icon: IconName;
  label: string;
  onPress?: () => void;
  style?: StyleProp<ViewStyle>;
};

export function Pill({ color, icon, label, onPress, style }: PillProps) {
  const content = (
    <>
      <MaterialCommunityIcons name={icon} size={22} color="#FFFFFF" />
      <Text style={styles.pillLabel}>{label}</Text>
    </>
  );

  if (!onPress) {
    return <View style={[styles.pill, { backgroundColor: color }, style]}>{content}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.pill,
        { backgroundColor: color },
        pressed && styles.pressed,
        style,
      ]}
    >
      {content}
    </Pressable>
  );
}

function Section({
  color,
  icon,
  title,
  children,
}: PropsWithChildren<{ color: string; icon: IconName; title: string }>) {
  return (
    <View style={styles.section}>
      <Pill color={color} icon={icon} label={title} />
      <View style={styles.sectionBody}>{children}</View>
    </View>
  );
}

type RowProps = PropsWithChildren<{
  label: string;
  hint?: string;
  last?: boolean;
  onPress?: () => void;
}>;

function Row({ label, hint, last, onPress, children }: RowProps) {
  const inner = (
    <>
      <View style={styles.rowText}>
        <Text style={styles.rowLabel}>{label}</Text>
        {hint ? <Text style={styles.rowHint}>{hint}</Text> : null}
      </View>
      {children}
    </>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        style={[styles.row, !last && styles.rowDivider]}
      >
        {inner}
      </Pressable>
    );
  }
  return <View style={[styles.row, !last && styles.rowDivider]}>{inner}</View>;
}

function SwitchRow(props: {
  label: string;
  hint?: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  color: string;
  last?: boolean;
}) {
  const { label, hint, value, onValueChange, color, last } = props;
  return (
    <Row label={label} hint={hint} last={last}>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: COLORS.switchOff, true: color }}
        thumbColor="#FFFFFF"
        ios_backgroundColor={COLORS.switchOff}
        accessibilityLabel={label}
      />
    </Row>
  );
}

// Wiersz, który po dotknięciu otwiera listę wyboru (okno od dołu ekranu)
function PickerRow(props: {
  label: string;
  hint?: string;
  title?: string;
  value: string;
  options: Option[];
  onChange: (value: string) => void;
  color: string;
  last?: boolean;
}) {
  const { label, hint, title, value, options, onChange, color, last } = props;
  const [open, setOpen] = useState(false);
  const current = options.find((option) => option.value === value);

  return (
    <>
      <Row label={label} hint={hint} last={last} onPress={() => setOpen(true)}>
        <View style={styles.choiceValue}>
          <Text style={[styles.choiceText, { color }]}>{current ? current.label : value}</Text>
          <MaterialCommunityIcons name="chevron-down" size={20} color={COLORS.textSecondary} />
        </View>
      </Row>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setOpen(false)}
      >
        <View style={styles.modalRoot}>
          {/* Dotknięcie tła zamyka listę */}
          <Pressable
            style={StyleSheet.absoluteFill}
            onPress={() => setOpen(false)}
            accessibilityLabel="Close list"
          />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>{title ?? label}</Text>
            <ScrollView style={styles.sheetList} showsVerticalScrollIndicator={false}>
              {options.map((option, index) => {
                const selected = option.value === value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => {
                      onChange(option.value);
                      setOpen(false);
                    }}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    style={[styles.option, index < options.length - 1 && styles.rowDivider]}
                  >
                    <Text
                      style={[
                        styles.optionText,
                        selected && { color, fontWeight: '700' },
                      ]}
                    >
                      {option.label}
                    </Text>
                    {selected ? (
                      <MaterialCommunityIcons name="check" size={22} color={color} />
                    ) : null}
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

function SegmentedRow(props: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  color: string;
  last?: boolean;
}) {
  const { label, value, options, onChange, color, last } = props;
  return (
    <Row label={label} last={last}>
      <View style={styles.segmented}>
        {options.map((option) => {
          const active = option === value;
          return (
            <Pressable
              key={option}
              onPress={() => onChange(option)}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              style={[styles.segment, active && { backgroundColor: color }]}
            >
              <Text style={[styles.segmentText, active && styles.segmentTextActive]}>
                {option}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </Row>
  );
}

// Suwak głośności: wartość na żywo w polu obok, zapis dopiero po puszczeniu suwaka
function VolumeRow(props: {
  value: number;
  onCommit: (value: number) => void;
  color: string;
  enabled: boolean;
  last?: boolean;
}) {
  const { value, onCommit, color, enabled, last } = props;
  const [draft, setDraft] = useState(value);

  // Gdy wartość zmieni się z zewnątrz (np. Reset), suwak ją przejmuje
  useEffect(() => {
    setDraft(value);
  }, [value]);

  return (
    <View
      style={[
        styles.volumeRow,
        !last && styles.rowDivider,
        !enabled && styles.disabled,
      ]}
    >
      <View style={styles.volumeHeader}>
        <View style={styles.rowText}>
          <Text style={styles.rowLabel}>Volume</Text>
          <Text style={styles.rowHint}>
            {enabled ? 'Drag to set notification loudness' : 'Turn on sound to change'}
          </Text>
        </View>
        <Text style={[styles.choiceText, { color }]}>{Math.round(draft)}%</Text>
      </View>

      <View style={styles.sliderLine}>
        <MaterialCommunityIcons name="volume-low" size={22} color={COLORS.textSecondary} />
        <Slider
          style={styles.slider}
          minimumValue={0}
          maximumValue={100}
          step={1}
          value={draft}
          disabled={!enabled}
          onValueChange={setDraft}
          onSlidingComplete={(v) => onCommit(Math.round(v))}
          minimumTrackTintColor={color}
          maximumTrackTintColor={COLORS.switchOff}
          thumbTintColor="#FFFFFF"
          accessibilityLabel="Notification volume"
        />
        <MaterialCommunityIcons name="volume-high" size={22} color={COLORS.textSecondary} />
      </View>
    </View>
  );
}

/* ------------------------------------------------------------------ */
/* Ekran                                                               */
/* ------------------------------------------------------------------ */
type Props = {
  onBack?: () => void;
  onDone?: (settings: Settings) => void;
};

export default function SettingsScreen({ onBack, onDone }: Props) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [loaded, setLoaded] = useState(false);

  // Wczytanie zapisanych ustawień. Przejmujemy tylko klucze o poprawnym typie,
  // więc stare lub uszkodzone wpisy z poprzednich wersji nie psują ekranu.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw && !cancelled) {
          const parsed = JSON.parse(raw) as Record<string, unknown>;
          const merged: Record<string, unknown> = { ...DEFAULT_SETTINGS };
          (Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]).forEach((key) => {
            if (typeof parsed[key] === typeof DEFAULT_SETTINGS[key]) {
              merged[key] = parsed[key];
            }
          });
          setSettings(merged as Settings);
        }
      } catch (e) {
        console.warn('Nie udało się wczytać ustawień', e);
      } finally {
        if (!cancelled) setLoaded(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  // Automatyczny zapis po każdej zmianie (dopiero po wczytaniu)
  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(settings)).catch((e) =>
      console.warn('Nie udało się zapisać ustawień', e),
    );
  }, [settings, loaded]);

  const update =
    <K extends keyof Settings>(key: K) =>
    (value: Settings[K]) =>
      setSettings((prev) => ({ ...prev, [key]: value }));

  const handleReset = () => {
    Alert.alert('Reset settings', 'Restore all settings to their default values?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: () => setSettings(DEFAULT_SETTINGS) },
    ]);
  };

  const handleDone = () => {
    if (onDone) onDone(settings);
    else if (onBack) onBack();
  };

  if (!loaded) {
    return (
      <SafeAreaView style={[styles.screen, styles.centered]}>
        <ActivityIndicator color={COLORS.blue} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />

      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        {onBack ? (
          <Pressable
            onPress={onBack}
            accessibilityRole="button"
            accessibilityLabel="Go back"
            style={({ pressed }) => [styles.roundButton, pressed && styles.pressed]}
          >
            <MaterialCommunityIcons name="arrow-left" size={24} color="#FFFFFF" />
          </Pressable>
        ) : null}
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Section color={COLORS.green} icon="key-outline" title="Passwords">
          <SwitchRow
            label="Biometric unlock"
            hint="Use Face ID or fingerprint"
            value={settings.biometric}
            onValueChange={update('biometric')}
            color={COLORS.green}
          />
          <SwitchRow
            label="Hide passwords"
            hint="Mask passwords in lists"
            value={settings.hidePasswords}
            onValueChange={update('hidePasswords')}
            color={COLORS.green}
          />
          <SwitchRow
            label="Clear clipboard"
            hint="Remove copied passwords after 30 s"
            value={settings.clearClipboard}
            onValueChange={update('clearClipboard')}
            color={COLORS.green}
          />
          <PickerRow
            label="Auto-lock"
            title="Lock the app after"
            value={settings.autoLock}
            options={AUTO_LOCK_OPTIONS}
            onChange={update('autoLock')}
            color={COLORS.green}
            last
          />
        </Section>

        <Section color={COLORS.orange} icon="shield-check-outline" title="2fa">
          <SwitchRow
            label="Copy code on tap"
            value={settings.copyOnTap}
            onValueChange={update('copyOnTap')}
            color={COLORS.orange}
          />
          <SwitchRow
            label="Show next code"
            hint="Preview the code that follows the current one"
            value={settings.showNextCode}
            onValueChange={update('showNextCode')}
            color={COLORS.orange}
            last
          />
        </Section>

        <Section color={COLORS.purple} icon="alert-outline" title="Data leaks">
          <SwitchRow
            label="Check automatically"
            hint="Scan saved accounts once a day"
            value={settings.autoLeakCheck}
            onValueChange={update('autoLeakCheck')}
            color={COLORS.purple}
          />
          <SwitchRow
            label="Leak notifications"
            value={settings.leakNotifications}
            onValueChange={update('leakNotifications')}
            color={COLORS.purple}
            last
          />
        </Section>

        <Section color={COLORS.pink} icon="palette-outline" title="Appearance">
          <SegmentedRow
            label="Theme"
            value={settings.theme}
            options={THEME_OPTIONS}
            onChange={update('theme')}
            color={COLORS.pink}
            last
          />
        </Section>

        <Section color={COLORS.orange} icon="bell-outline" title="Notifications">
          <SwitchRow
            label="Sound"
            value={settings.notificationSound}
            onValueChange={update('notificationSound')}
            color={COLORS.orange}
          />
          <VolumeRow
            value={settings.notificationLevel}
            onCommit={update('notificationLevel')}
            color={COLORS.orange}
            enabled={settings.notificationSound}
          />
          <SwitchRow
            label="Vibration"
            value={settings.vibration}
            onValueChange={update('vibration')}
            color={COLORS.orange}
            last
          />
        </Section>

        <Section color={COLORS.red} icon="flask-outline" title="Tester">
          <SwitchRow
            label="Warn about weak passwords"
            value={settings.weakWarnings}
            onValueChange={update('weakWarnings')}
            color={COLORS.red}
          />
          <PickerRow
            label="Minimum length"
            hint="Shorter passwords are marked as weak"
            title="Minimum password length"
            value={settings.minLength}
            options={MIN_LENGTH_OPTIONS}
            onChange={update('minLength')}
            color={COLORS.red}
            last
          />
        </Section>

        <Section color={COLORS.blue} icon="web" title="General">
          <SegmentedRow
            label="Language"
            value={settings.language}
            options={LANGUAGE_OPTIONS}
            onChange={update('language')}
            color={COLORS.blue}
          />
          <PickerRow
            label="Region"
            title="Choose your region"
            value={settings.region}
            options={REGION_OPTIONS}
            onChange={update('region')}
            color={COLORS.blue}
            last
          />
        </Section>
      </ScrollView>

      <View style={styles.footer}>
        <Pill color={COLORS.pink} icon="restore" label="Reset" onPress={handleReset} style={styles.footerPill} />
        <Pill color={COLORS.blue} icon="check" label="Done" onPress={handleDone} style={styles.footerPill} />
      </View>
    </SafeAreaView>
  );
}

/* ------------------------------------------------------------------ */
/* Style                                                               */
/* ------------------------------------------------------------------ */
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
    paddingTop: ANDROID_TOP,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: {
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 16,
    paddingBottom: 20,
    minHeight: 96,
    justifyContent: 'center',
  },
  title: {
    color: COLORS.textPrimary,
    fontSize: 34,
    fontWeight: '700',
    letterSpacing: -0.5,
    paddingRight: 72,
  },
  roundButton: {
    position: 'absolute',
    top: 4,
    right: SCREEN_PADDING - 4,
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.gearBlue,
    borderWidth: 4,
    borderColor: COLORS.gearRing,
    alignItems: 'center',
    justifyContent: 'center',
  },

  content: {
    paddingHorizontal: SCREEN_PADDING,
    paddingBottom: 24,
    gap: 24,
  },
  section: {
    gap: 8,
  },
  sectionBody: {
    backgroundColor: COLORS.surface,
    borderRadius: 24,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: COLORS.surfaceBorder,
    paddingHorizontal: 16,
  },

  pill: {
    height: PILL_HEIGHT,
    borderRadius: PILL_HEIGHT / 2,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  pillLabel: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.45,
  },

  row: {
    minHeight: 60,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  rowDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.surfaceBorder,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '500',
  },
  rowHint: {
    color: COLORS.textSecondary,
    fontSize: 13,
    marginTop: 2,
  },

  choiceValue: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  choiceText: {
    fontSize: 17,
    fontWeight: '600',
  },

  segmented: {
    flexDirection: 'row',
    backgroundColor: COLORS.switchOff,
    borderRadius: 18,
    padding: 3,
  },
  segment: {
    minWidth: 52,
    height: 32,
    borderRadius: 15,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segmentText: {
    color: COLORS.textSecondary,
    fontSize: 15,
    fontWeight: '600',
  },
  segmentTextActive: {
    color: '#FFFFFF',
  },

  // Suwak głośności
  volumeRow: {
    paddingTop: 12,
    paddingBottom: 8,
  },
  volumeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  sliderLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
  },
  slider: {
    flex: 1,
    height: 40,
  },

  // Okno z listą wyboru
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(0, 0, 0, 0.65)',
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 12,
    paddingBottom: 32,
    maxHeight: '70%',
  },
  sheetHandle: {
    alignSelf: 'center',
    width: 44,
    height: 5,
    borderRadius: 3,
    backgroundColor: COLORS.switchOff,
    marginBottom: 16,
  },
  sheetTitle: {
    color: COLORS.textPrimary,
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
  },
  sheetList: {
    flexGrow: 0,
  },
  option: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionText: {
    color: COLORS.textPrimary,
    fontSize: 17,
    fontWeight: '500',
  },

  footer: {
    flexDirection: 'row',
    gap: 16,
    paddingHorizontal: SCREEN_PADDING,
    paddingTop: 12,
    paddingBottom: 16,
    backgroundColor: COLORS.background,
  },
  footerPill: {
    flex: 1,
  },
});
