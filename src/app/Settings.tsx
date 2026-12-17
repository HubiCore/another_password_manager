import { ListGroup, RadioGroup, Switch, Typography } from "heroui-native";
import type { JSX, ReactNode } from "react";
import { ScrollView, View } from "react-native";
import { useSettings, type FontSizeSetting, type ThemeSetting } from "@/components/SettingsContext";

const THEME_OPTIONS: { value: ThemeSetting; label: string }[] = [
  { value: "system", label: "Systemowy" },
  { value: "light", label: "Jasny" },
  { value: "dark", label: "Ciemny" },
];

const FONT_SIZE_OPTIONS: { value: FontSizeSetting; label: string }[] = [
  { value: "small", label: "Mała" },
  { value: "normal", label: "Normalna" },
  { value: "large", label: "Duża" },
  { value: "xlarge", label: "Bardzo duża" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View className="gap-2">
      <Typography.Heading type="h5">{title}</Typography.Heading>
      <ListGroup>{children}</ListGroup>
    </View>
  );
}

function SwitchRow(props: {
  title: string;
  description: string;
  value: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <ListGroup.Item onPress={() => props.onChange(!props.value)}>
      <ListGroup.ItemContent>
        <ListGroup.ItemTitle>{props.title}</ListGroup.ItemTitle>
        <ListGroup.ItemDescription>{props.description}</ListGroup.ItemDescription>
      </ListGroup.ItemContent>
      <ListGroup.ItemSuffix>
        <Switch isSelected={props.value} onSelectedChange={props.onChange} />
      </ListGroup.ItemSuffix>
    </ListGroup.Item>
  );
}

export default function SettingsScreen(): JSX.Element {
  const { settings, updateSettings } = useSettings();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="gap-6 px-4 pt-10 pb-12">
      <Typography.Heading type="h1">Ustawienia</Typography.Heading>

      <Section title="Motyw">
        <RadioGroup
          className="p-4"
          value={settings.theme}
          onValueChange={(value) => updateSettings({ theme: value as ThemeSetting })}
        >
          {THEME_OPTIONS.map((o) => (
            <RadioGroup.Item key={o.value} value={o.value}>{o.label}</RadioGroup.Item>
          ))}
        </RadioGroup>
      </Section>

      <Section title="Rozmiar czcionki">
        <View className="p-4 gap-4">
          <RadioGroup
            value={settings.fontSize}
            onValueChange={(value) => updateSettings({ fontSize: value as FontSizeSetting })}
          >
            {FONT_SIZE_OPTIONS.map((o) => (
              <RadioGroup.Item key={o.value} value={o.value}>{o.label}</RadioGroup.Item>
            ))}
          </RadioGroup>
          <Typography.Paragraph color="muted">Tak będzie wyglądał tekst w aplikacji.</Typography.Paragraph>
        </View>
      </Section>

      <Section title="Bezpieczeństwo">
        <SwitchRow
          title="Ukrywaj kody 2FA"
          description="Kod jest widoczny dopiero po tapnięciu"
          value={settings.hideCodes}
          onChange={(hideCodes) => updateSettings({ hideCodes })}
        />
      </Section>

      <Section title="Dostępność">
        <SwitchRow
          title="Ogranicz animacje"
          description="Wyłącza animacje przejść, przycisków i paska postępu"
          value={settings.reduceMotion}
          onChange={(reduceMotion) => updateSettings({ reduceMotion })}
        />
      </Section>
    </ScrollView>
  );
}
