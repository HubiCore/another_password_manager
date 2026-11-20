import { ActivityIndicator, View } from "react-native"
import { TextField, Label, Input, Description, Typography } from "heroui-native"
import { useState, useRef } from "react"
import { sha1 } from "js-sha1"

import { GlassButton } from "@/components/GlassButton";
import { api } from "@/api/client"

function minLen(val: string): boolean { return val.length > 7; }
function hasCapital(val: string): boolean { return val.toLowerCase() != val; }
function hasDigit(val: string): boolean { return val.match("[0-9]") != null; }
function hasSpecial(val: string): boolean { return val.match("[!@#<>,]") != null; }

const constraints = [
  { key: "minLen", func: minLen, txt: "Password is at least 8 characters long." },
  { key: "hasCapital", func: hasCapital, txt: "Password contains capital letter." },
  { key: "hasDigit", func: hasDigit, txt: "Password contains a digit." },
  { key: "hasSpecial", func: hasSpecial, txt: "Password contains a special character." }
]

export default function Tester() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [leakCount, setLeakCount] = useState<number | null>(null);

  const lastRequest = useRef(0);

  let checkHaveIBeenPwned = async () => {
    if (password.length == 0) return;

    let hash = sha1(password);
    let subhash = hash.slice(0, 5);
    const requestId = ++lastRequest.current;
    setLoading(true);

    try {
      const data = await api.getHaveIBeenPwnedLeaks(subhash);
      if (requestId !== lastRequest.current) return;
      let lines = data.split("\r\n");

      let matching = lines.filter((s) => subhash + s.toLowerCase().split(":")[0] == hash);
      if (matching.length == 0) {
        setLeakCount(null);
      } else {
        setLeakCount(Number(matching[0].split(":")[1]));
      }
    } catch (e) {
      if (requestId !== lastRequest.current) return;
      setError((e as Error).message);
    } finally {
      if (requestId === lastRequest.current) {
        setLoading(false);
      }
    }
  }

  let onPasswordChange = (v: string) => {
    setError(null);
    setLeakCount(null);
    setPassword(v)
  }

  let checkLeakMessage = undefined;

  if (error !== null) {
    checkLeakMessage = (
      <View className="flex-row bg-red-600 px-1 py-2 rounded-sm">
        <Typography>
          {error}
        </Typography>
      </View>
    );
  } else if (leakCount !== null) {
    if (leakCount > 0) {
      checkLeakMessage = (
        <View className="flex-row bg-red-600 px-1 py-2 rounded-sm">
          <Typography>
            Password has been leaked {Intl.NumberFormat("pl-PL").format(leakCount)} times.
          </Typography>
        </View>
      );
    } else {
      checkLeakMessage = (
        <View className="flex-row bg-green-600 px-1 py-2 rounded-sm">
          <Typography>
            Password has not been leaked.
          </Typography>
        </View>
      );
    }
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-20 pb-12">
      <View className="flex-row gap-8">
        <TextField className="w-full">
          <Label>Password</Label>
          <Input
            value={password}
            onChangeText={onPasswordChange}
            secureTextEntry
          />
          <Description>Type in your password to check it's strength</Description>
        </TextField>
      </View>
      {
        constraints.map((constr) => {
          let color = "text-neutral-400";

          if (password.length > 0) {
            if (constr.func(password)) {
              color = "text-green-600";
            } else {
              color = "text-red-600";
            }
          }

          return (
            <View className="flex-row" key={constr.key}>
              <Typography className={color}>
                {constr.txt}
              </Typography>
            </View>
          )
        })
      }
      {checkLeakMessage}
      <View className="flex-row gap-4 mt-auto">
        <GlassButton color="sky" onPress={checkHaveIBeenPwned}>
          { 
            loading ? 
            <ActivityIndicator /> : 
            <GlassButton.Label buttonLabel="Check leaks" /> 
          }
        </GlassButton>
      </View>
    </View>
  )
}