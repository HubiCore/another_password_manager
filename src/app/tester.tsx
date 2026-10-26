import { View } from "react-native"
import { Button, TextField, Label, Input, Description, Typography } from "heroui-native"
import { Link } from "expo-router"
import { useState } from "react"

function minLen(val: string) : boolean { return val.length > 8; }
function hasCapital(val: string) : boolean { return val.toLowerCase() != val; }
function hasDigit(val: string) : boolean { return val.match("[0-9]") != null; }
function hasSpecial(val: string) : boolean { return val.match("[!@#<>,]") != null; }

// TODO: Zadzwonić do HaveIBeenPwned czy wpisane hasło wyciekło

export default function Tester() {
  const [password, setPassword] = useState('');

  const constraints = [
    { key: "minLen",     func: minLen,     txt: "Password is at least 8 characters long." },
    { key: "hasCapital", func: hasCapital, txt: "Password contains capital letter." },
    { key: "hasDigit",   func: hasDigit,   txt: "Password contains a digit." },
    { key: "hasSpecial", func: hasSpecial, txt: "Password contains a special character." }
  ]

  return (
    <View className="flex-1 gap-2 bg-background justify-start gap-4 px-6 pt-20 pb-12">
      <View className="flex-row gap-8">
        <TextField className="w-full">
          <Label>Password</Label>
          <Input 
            value={password} 
            onChangeText={setPassword}
            secureTextEntry/>
          <Description>Type in your password to check it's strength</Description>
        </TextField>
      </View>
      {
        constraints.map((pair) => {
          let color = "text-neutral-400";
          
          if (password.length > 0) {
            if (pair.func(password)) {
              color = "text-green-600";
            } else {
              color = "text-red-600";
            }
          }

          return (
            <View className="flex-row" key={ pair.key }>
              <Typography className={ color }>
                { pair.txt }
              </Typography>
            </View>
          )
        })
      }
      <View className="flex-row gap-4 mt-auto">
        <Button className="flex-1 gap-2 bg-sky-600" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }}>
          <Button.Label>Check leaks</Button.Label>
        </Button>
        <Link href="/" dismissTo asChild>
          <Button className="flex-1 gap-2 bg-amber-600" animation={{
            highlight: {
              backgroundColor: { value: "#000000" },
              opacity: { value: [0, 0.15] },
            },
          }}>
            <Button.Label>Back</Button.Label>
          </Button>
        </Link>
      </View>
    </View>
  )
}