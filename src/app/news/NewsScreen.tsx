import { useEffect, useState, useRef, useCallback } from "react";
import { FlatList, View, Text, ActivityIndicator } from "react-native";

import { api } from "@/api/client";
import { NewsDetailsType } from "@/api/types";
import { useRouter } from "expo-router";
import { GlassButton } from "@/components/GlassButton";

export default function NewsScreen() {
  const [newsList, setNews] = useState<NewsDetailsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastRequest = useRef(0);

  const router = useRouter();

  const load = useCallback(async () => {
    const requestId = ++lastRequest.current;
    setLoading(true);
    setError(null);

    try {
      const data = await api.listNews();
      if (requestId !== lastRequest.current) return;
      setNews(data);
      setError(null);
    } catch (e) {
      if (requestId !== lastRequest.current) return;
      setError((e as Error).message);
    } finally {
      if (requestId === lastRequest.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => void load(), [])

  let children;

  if (error) {
    children = (
      <Text className="text-red-500 self-center font-bold text-xl mt-5">
        {error}
      </Text>
    );
  } else if (loading) {
    children = (
      <ActivityIndicator size="large" />
    );
  } else {
    children = (
      <FlatList
        data={newsList}
        renderItem={({ item }) => (
          <GlassButton
            onPress={() => {
              router.navigate(`/news/NewsDetails?id=${item.id}`);
            }}
            className="flex-col justify-start items-start my-1 h-auto"
          >
            <Text className="text-foreground text-3xl font-bold mt-6 ml-2">
              {item.title.toUpperCase()}
            </Text>
            <Text className="text-foreground text-sm ml-2">
              Autor: {item.author}
            </Text>
            <Text className="text-foreground text-sm mb-6 ml-2">
              {item.synopsis}
            </Text>
          </GlassButton>
        )}
      />
    );
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-foreground mx-2 text-4xl font-bold self-center">
          Real fake news
        </Text>
        <GlassButton
          color="white"
          className="flex-1 h-[65px] w-[65px] rounded-full"
          onPress={() => void load()}
        >
          <GlassButton.Icon size={30} iconName="refresh" />
        </GlassButton>
      </View>
      {children}
    </View>
  );
}
