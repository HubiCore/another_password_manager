import { useCallback, useState, useRef, useEffect } from "react";
import { FlatList, Text, View, ActivityIndicator } from "react-native";

import { api } from "@/api/client";
import { PasswordHeader } from "@/api/types";
import { GlassButton } from "@/components/GlassButton";
import ExtendablePanel, { getExtendablePanelConetext } from "@/components/ExtendablePanel";
import PasswordDetailsPanel from "@/components/PasswordDetailsPanel";

export default function PasswordsScreen() {
  const [domainList, setDomainList] = useState<PasswordHeader[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastRequest = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++lastRequest.current;
    setLoading(true);
    setError(null);

    try {
      const data = await api.getPasswordHeaders();
      if (requestId !== lastRequest.current) return;
      setDomainList(data);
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
      <FlatList
        data={domainList}
        renderItem={({ item }) => (
          <ExtendablePanel header={item.domain} height={140}>
            <PasswordDetailsPanel 
              extendedFunction={getExtendablePanelConetext}
              id={item.id}
            />
          </ExtendablePanel>
        )}
      />
    );
  }

  return (
    <View className="flex-1 flex-col bg-background justify-start gap-4 px-4 pt-10">
      <View className="flex flex-row m-2">
        <Text className="flex-9 text-white mx-2 text-4xl font-bold self-center">
          Passwords
        </Text>
        <GlassButton
          color="white"
          className="flex-1 size-[65px] rounded-full"
          onPress={() => void load()}
        >
          <GlassButton.Icon size={30} iconName="refresh" />
        </GlassButton>
      </View>
      {content}
    </View>
  );
}