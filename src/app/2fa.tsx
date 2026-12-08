import { ScrollView, View } from "react-native"
import { useEffect, useState } from "react"
import { useLocalSearchParams } from "expo-router"
import { GlassButton } from "@/components/GlassButton"
import ProgressBar from "@/components/ProgressBar"
import Pass from "@/components/Pass"

export default function TwoFA() {
  const [count, setCount] = useState(0)
  const { id, name, code } = useLocalSearchParams<{ id?: string; name?: string; code?: string }>()

  // Parametry trasy niosą tylko ostatnio dodany kod, więc zbieramy wszystkie w stanie
  const [saved, setSaved] = useState<Record<string, { name: string; code: string }>>({})

  useEffect(() => {
    if (!id || !name || !code) return
    setSaved((prev) => ({ ...prev, [id]: { name, code } }))
  }, [id, name, code])

  const handleAddPass = () => {
    setCount((prev) => prev + 1)
  }

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-4 px-4 pt-20 pb-12"
    >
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
            name={saved[passId]?.name}
            code={saved[passId]?.code}
          />
        ))
      }
    </ScrollView>
  )
}
<ProgressBar progress={1} ></ProgressBar>
