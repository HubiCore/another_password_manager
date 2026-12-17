import { useState, useEffect, useRef, useCallback } from "react";
import { View, Text, ActivityIndicator, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

import { api } from "@/api/client";
import { NewsFullType } from "@/api/types";
import { GlassButton } from "@/components/GlassButton";

export default function NewsDetails() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();

  const [newsDetails, setNewsDetails] = useState<NewsFullType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastRequest = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++lastRequest.current;
    setLoading(true);
    setError(null);

    try {
      const data = await api.getNews(id);
      if (requestId !== lastRequest.current) return;
      setNewsDetails(data);
      setError(null);
    } catch (e) {
      if (requestId !== lastRequest.current) return;
      setError((e as Error).message);
    } finally {
      if (requestId === lastRequest.current) {
        setLoading(false);
      }
    }
  }, [id]);

  useEffect(() => void load(), [load]);

  let content;

  if (error !== null) {
    content = (
      <Text className="text-red-500 self-center font-bold text-xl mt-5">
        {error}
      </Text>
    )
  } else if (loading) {
    content = (
      <ActivityIndicator size="large" />
    )
  } else {
    content = (
      <ScrollView className="flex flex-col m-2">
        <View className="flex flex-col items-center">
          <Text className="text-foreground text-center text-5xl leading-tight font-extrabold">
            {newsDetails?.title.toUpperCase()}
          </Text>
          <Text className="text-foreground text-base">
            Autor: {newsDetails?.author}
          </Text>
        </View>
        <Text className="text-foreground mt-3 font-medium text-base">
          {newsDetails?.contents}
        </Text>
      </ScrollView>
    )
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10">
      {content}
      <View className="flex flex-row m-2 mt-auto">
        <GlassButton color="amber" onPress={() => router.back()}>
          <GlassButton.Label buttonLabel="Wróć" />
        </GlassButton>
      </View>
    </View>
  );
}
