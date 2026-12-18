import { Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";

type DescriptionAreaProps = {
  value: string;
};

export default function DescriptionArea({ value }: DescriptionAreaProps): JSX.Element {
  return (
    <View className="rounded-xl border border-white bg-[#2b2b28] px-3 py-2.5">
      <Typography.Paragraph selectable className="text-xl">
        {value}
      </Typography.Paragraph>
    </View>
  );
}

export { DescriptionAreaProps };
