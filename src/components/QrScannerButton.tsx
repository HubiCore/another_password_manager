import { useRef, useState } from "react";
import { Modal, View } from "react-native";
import { Button } from "heroui-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { GlassButton } from "./GlassButton";
import { useSettings } from "./SettingsContext";
export function QrScannerButton({ onScan }: { onScan: (v: string) => void }) {
  const [open, setOpen] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();
  const scanned = useRef(false);
  const { settings } = useSettings();

  const handleOpen = async () => {
    if (!permission?.granted) {
      const res = await requestPermission();
      if (!res.granted) return;
    }
    scanned.current = false;
    setOpen(true);
  };

  return (
    <>
      <Button onPress={handleOpen}>
        <Button.Label>Skanuj QR</Button.Label>
      </Button>

      <Modal visible={open} animationType={settings.reduceMotion ? "none" : "slide"} onRequestClose={() => setOpen(false)}>
        <View className="flex-1 bg-black">
          <CameraView
            style={{ flex: 1 }}
            barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
            onBarcodeScanned={({ data }) => {
              if (scanned.current) return; // liczy się tylko pierwszy odczyt
              scanned.current = true;
              setOpen(false);
              onScan(data);
            }}
          />
          <GlassButton color="red" className="flex-none self-center w-32 h-[40px] my-4" onPress={() => setOpen(false)}>
            <GlassButton.Label buttonLabel="Wyjdź" />
          </GlassButton>
        </View>
      </Modal>
    </>
  );
}
