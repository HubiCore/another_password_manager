import { Typography } from "heroui-native";
import type { JSX } from "react";
import { View } from "react-native";

type DescriptionAreaProps = {
  value: string;
};

export default function DescriptionArea({ value }: DescriptionAreaProps): JSX.Element {
  return (
    <View
      style={{
        backgroundColor: "#2b2b28",
        borderWidth: 1,
        borderColor: "#fff",
        borderRadius: 12,
        paddingHorizontal: 12,
        paddingVertical: 10,
      }}
    >
      <Typography.Paragraph selectable style={{ fontSize: 20 }}>
        {value}
      </Typography.Paragraph>
    </View>
  );
}

export { DescriptionAreaProps };
