import { View } from "react-native"
import { useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { GlassButton } from "@/components/GlassButton"
import ProgressBar from "@/components/ProgressBar"
import Pass from "@/components/Pass"

export default function TwoFA() {
  const [count, setCount] = useState(0)
  const { id, name, code } = useLocalSearchParams<{ id?: string; name?: string; code?: string }>()

  const handleAddPass = () => {
    setCount((prev) => prev + 1)
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-20 pb-12">
      <View className="flex-row gap-8">
        <GlassButton color="sky" onPress={handleAddPass}>
          <GlassButton.Icon iconName="add-circle-outline" />
          <GlassButton.Label buttonLabel="Dodaj kod" />
        </GlassButton>
      </View>
      {
        Array.from({ length: count }, (_, index) => String(index)).map((passId) => (
          <Pass
            key={passId}
            id={passId}
            name={passId === id ? name : undefined}
            code={passId === id ? code : undefined}
          />
        ))
      }
    </View >
  )
}
<ProgressBar progress={1} ></ProgressBar>
