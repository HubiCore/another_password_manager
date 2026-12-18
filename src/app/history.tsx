import { Typography } from "heroui-native";
import { useState, type JSX } from "react";
import { FlatList, View } from "react-native";

import { fetchLocationEntry, type LocationEntry } from "@/api/location";
import { GlassButton } from "@/components/GlassButton";
import LocationCard from "@/components/LocationCard";

export default function HistoryScreen(): JSX.Element {
  const [entries, setEntries] = useState<LocationEntry[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const addEntry = async () => {
    setLoading(true);
    setError(null);

    try {
      const entry = await fetchLocationEntry();
      setEntries((previous) => [entry, ...previous]);
    } catch (e) {
      setError((e as Error).message);
    }

    setLoading(false);
  };

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10 pb-12">
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <LocationCard entry={item} />}
        contentContainerClassName="gap-3"
        ListEmptyComponent={
          <Typography.Paragraph className="self-center">Historia jest pusta.</Typography.Paragraph>
        }
      />
      {error ? <Typography.Paragraph className="text-danger">{error}</Typography.Paragraph> : null}
      <View className="flex-row h-14">
        <GlassButton color="sky" isDisabled={loading} onPress={addEntry}>
          <GlassButton.Label buttonLabel={loading ? "Pobieranie..." : "Pobierz IP i lokalizację"} />
          <GlassButton.Icon iconName="locate-outline" />
        </GlassButton>
      </View>
    </View>
  );
}
