import { View } from "react-native"
import { Button, TextField, Label, Input, Description, Typography } from "heroui-native"
import { Link } from "expo-router"
import { useState } from "react"
import { sha1 } from "js-sha1"

function minLen(val: string) : boolean { return val.length > 7; }
function hasCapital(val: string) : boolean { return val.toLowerCase() != val; }
function hasDigit(val: string) : boolean { return val.match("[0-9]") != null; }
function hasSpecial(val: string) : boolean { return val.match("[!@#<>,]") != null; }

const constraints = [
  { key: "minLen",     func: minLen,     txt: "Password is at least 8 characters long." },
  { key: "hasCapital", func: hasCapital, txt: "Password contains capital letter." },
  { key: "hasDigit",   func: hasDigit,   txt: "Password contains a digit." },
  { key: "hasSpecial", func: hasSpecial, txt: "Password contains a special character." }
]

export default function Tester() {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [leakedCheck, setLeakedCheck] = useState(false);
  const [leakCount, setLeakCount] = useState(0);

  let checkHaveIBeenPwned = async () => {
    if (password.length == 0) return;

    let hash = sha1(password);
    let subhash = hash.slice(0, 5);
    let resp = await fetch("https://api.pwnedpasswords.com/range/" + subhash, { method: "GET" })

    if (!resp.ok) {
      setError(true);
      return;
    }

    let text = await resp.text();
    let lines = text.split("\r\n");

    let matching = lines.filter((s) => subhash + s.toLowerCase().split(":")[0] == hash);

    setLeakedCheck(true);
    if (matching.length == 0) {
      setLeakCount(0)
    } else {
      setLeakCount(Number(matching[0].split(":")[1]));
    }
  }

  let onPasswordChange = (v: string) => { 
    setError(false); 
    setLeakedCheck(false); 
    setPassword(v) 
  }

  return (
    <View className="flex-1 bg-background justify-start gap-4 px-4 pt-20 pb-12">
      <View className="flex-row gap-8">
        <TextField className="w-full">
          <Label>Password</Label>
          <Input 
            value={password} 
            onChangeText={onPasswordChange}
            secureTextEntry/>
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
            <View className="flex-row" key={ constr.key }>
              <Typography className={ color }>
                { constr.txt }
              </Typography>
            </View>
          )
        })
      }
      {
        leakedCheck ? 
        leakCount > 0 ? 
        <View className="flex-row bg-red-600 px-1 py-2 rounded-sm">
          <Typography>
            Password has been leaked { Intl.NumberFormat("pl-PL").format(leakCount) } times.
          </Typography>
        </View> :
        <View className="flex-row bg-green-600 px-1 py-2 rounded-sm">
          <Typography>
            Password has not been leaked.
          </Typography>
        </View> : <></>
      }
      {
        error ? 
        <View className="flex-row bg-red-600 px-1 py-2 rounded-sm">
          <Typography>
            An error has occured. Try again later.
          </Typography>
        </View>
        : <></>
      }
      <View className="flex-row gap-4 mt-auto">
        <Button className="flex-1 gap-2 bg-sky-600" animation={{
          highlight: {
            backgroundColor: { value: "#000000" },
            opacity: { value: [0, 0.15] },
          },
        }} onPress={ checkHaveIBeenPwned }>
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