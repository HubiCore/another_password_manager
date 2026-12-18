import { View, ViewProps } from "react-native";
import { Input } from "heroui-native";
import { useState } from "react";

import { GlassButton } from "./GlassButton";

type PasswordInputParams = {
  editable: boolean;
  value: string;
} & ViewProps

export default function PasswordInput({ editable, value, ...rest } : PasswordInputParams) {
  const [show, setShow] = useState(false);

  return (
    <View className="flex-auto flex-row w-full" {...rest}>
      <Input
        className="h-[56px] flex-auto"
        secureTextEntry={!show}
        editable={editable}
        value={value}
      />
      <GlassButton 
        onPress={() => setShow(!show)}
        className="size-[56px] flex-none"
      >
        <GlassButton.Icon
          iconName={show ? "eye-off-outline" : "eye-outline"}
        />
      </GlassButton>
    </View>
  )
}