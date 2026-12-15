# another_password_manager

A project for a subject Mobile Applications

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## What's preconfigured

- **HeroUI Native** (`heroui-native`) wrapped in `HeroUINativeProvider` and `GestureHandlerRootView` in `src/app/_layout.tsx`
- **Uniwind** + **Tailwind CSS** wired through `metro.config.js` and `src/global.css`
- All HeroUI Native mandatory peer dependencies: `react-native-reanimated`, `react-native-gesture-handler`, `react-native-worklets`, `react-native-safe-area-context`, `react-native-svg`, `react-native-screens`
- `@gorhom/bottom-sheet` for bottom-sheet UIs
- TypeScript with `strict: true` and `@/*` path alias to `./src/*`
- React Compiler enabled

## Screens (everything here can be changed, this is just graph we wrote):

- Menu
- Settings (Color picker, dark mode, authors)
- Profile Picker
- Account Creation/Registration (email + password + quick verification: NFC, camera, one-time code send to e-mail)
- List of Password
- 2fa authorization
- articles/news about data-leaks
- login history (ip, localization)
- password tester (if in any breaches and strenght)

## Commit conventions

We use [Conventional Commits](https://www.conventionalcommits.org/). Format:

```
<type>(<optional scope>): <short description>
```

Example: `feat(auth): add NFC verification on registration`

| Type       | Meaning                                                               |
| ---------- | --------------------------------------------------------------------- |
| `feat`     | A new feature                                                         |
| `fix`      | A bug fix                                                             |
| `docs`     | Documentation-only changes (e.g. README)                              |
| `style`    | Formatting changes that don't affect logic (whitespace, semicolons)   |
| `refactor` | Code change that neither fixes a bug nor adds a feature               |
| `perf`     | A change that improves performance                                    |
| `test`     | Adding or fixing tests                                                |
| `build`    | Changes to the build system or dependencies (npm, Metro, Expo config) |
| `ci`       | Changes to CI configuration and scripts                               |
| `chore`    | Maintenance tasks that don't touch `src` or tests (e.g. `.gitignore`) |
| `revert`   | Reverts a previous commit                                             |

Append `!` after the type (e.g. `feat!: change vault format`) or add a `BREAKING CHANGE:` footer for breaking changes.

## Learn more

- [HeroUI Native components](https://heroui.com/docs/native) — full component reference
- [Expo documentation](https://docs.expo.dev/) — Expo fundamentals and guides
- [Uniwind documentation](https://docs.uniwind.dev) — Tailwind for React Native
- [Expo Router](https://docs.expo.dev/router/introduction) — file-based routing
