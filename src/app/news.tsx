import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState, useRef, useCallback } from "react";
import { FlatList, View, Text, ActivityIndicator, Pressable } from "react-native";

import { api } from "../api/client";
import { NewsType } from "../api/types";

export default function NewsScreen() {
  const [newsList, setNews] = useState<NewsType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastRequest = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++lastRequest.current;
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

  let child;

  if (error) {
    child = (
      <Text className="text-red-500 self-center font-bold text-xl mt-5">
        {error}
      </Text>
    );
  } else if (loading) {
    child = (
      <ActivityIndicator size="large" />
    );
  } else {
    child = (
      <FlatList
        data={newsList}
        renderItem={({ item }) => (
          <View className="border-2 border-sky-600 rounded-md p-3 m-1">
            <Text className="text-white text-lg font-semibold self-center">
              {item.contents.toUpperCase()}
            </Text>
            <Text className="text-white self-center">
              Autor: {item.author}
            </Text>
          </View>
        )}
      />
    );
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-10 pb-12">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-white mx-2 text-4xl font-bold self-center">
          Real fake news
        </Text>
        <Ionicons
          className="flex-1"
          size={30}
          color="#ffffff"
          name="refresh"
          onPress={() => void load()}
        />
      </View>
      {child}
    </View>
  );
}