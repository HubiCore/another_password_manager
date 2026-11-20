import { View } from "react-native"
import { useState } from "react"
import { GlassButton } from "@/components/GlassButton"
import Pass from "@/components/Pass"

export default function TwoFA() {
  const [passes, setPasses] = useState<string[]>([])

  const handleCheckLeaks = () => {
    setPasses((prev) => [...prev, "0"])
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-20 pb-12">
      <View className="flex-row gap-8">
        <GlassButton color="sky" onPress={handleCheckLeaks}>
          <GlassButton.Icon iconName="add-circle-outline" />
          <GlassButton.Label buttonLabel="Dodaj kod" />
        </GlassButton>
      </View>

      {passes.map((value, index) => (
        <Pass key={`${value}-${index}`} value={value} />
      ))}
    </View>
  )
}
