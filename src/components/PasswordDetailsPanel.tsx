import { Text, View, ActivityIndicator } from "react-native";
import { ExtendablePanelContextValue } from "./ExtendablePanel";
import { useEffect, useState, useRef, useCallback } from "react";

import { api } from "@/api/client";
import { PasswordDetails } from "@/api/types";
import PasswordInput from "./PasswordInput";

type PasswordDetailsParams = {
  extendedFunction: () => ExtendablePanelContextValue;
  id: string;
}

export default function PasswordDetailsPanel({ extendedFunction, id } : PasswordDetailsParams) {
  const { extended } = extendedFunction();

  const [details, setDetails] = useState<PasswordDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastRequest = useRef(0);

  const load = useCallback(async () => {
    const requestId = ++lastRequest.current;
    setLoading(true);
    setError(null);

    try {
      const data = await api.getPasswordDetails(id);
      if (requestId !== lastRequest.current) return;
      setDetails({ id: data.id, password: data.password, lastAccess: new Date(data.lastAccess) });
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

  useEffect(() => {
    if (extended) void load();
  }, [load, extended]);
  
  if (!extended) {
    return (<></>);
  }
  
  let content;

  if (error !== null) {
    content = (
      <Text className="text-red-500 self-center font-bold mt-5">
        {error}
      </Text>
    )
  } else if (loading) {
    content = (
      <ActivityIndicator size="large" className="mt-3" />
    )
  } else {
    content = (
      <View className="m-3">
        <View className="flex-row items-center">
          <Text className="text-white mr-3">
            Hasło:
          </Text>
          <PasswordInput editable={false} value={details?.password ?? ""} />
        </View>
        <View className="flex-row items-center">
          <Text className="text-white mr-3">
            Ostatnio użyte:
          </Text>
          <View className="flex-auto h-[48px] bg-zinc-900 rounded-[14px] my-3 p-3">
            <Text className="text-white">
              {details?.lastAccess.toLocaleDateString()}
            </Text>
          </View>
        </View>
      </View>
    );
  }
  
  return content;
}