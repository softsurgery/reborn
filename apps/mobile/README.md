# Reborn Mobile App

A modern mobile application built with **React Native** and **Expo**, utilizing **Expo Router** for file-based routing and **NativeWind** for styling.

## 🚀 Features

- **File-based Routing**: Powered by `expo-router`.
- **Modern UI Components**: Using `@rn-primitives`, `@softsurgery/mobile-ui`, and `@softsurgery/mobile-components`.
- **Styling**: Utility-first CSS with **NativeWind** (Tailwind CSS for React Native).
- **State Management**: Efficient state handling with **Zustand** and **React Query**.
- **Internationalization**: Multi-language support via `i18next` and the shared `i18n` workspace package.
- **Real-time Communication**: Integrated with `socket.io-client` for chat and notifications.
- **Maps & Location**: Native map integration and live geolocation tracking.
- **Theming**: Light and dark mode support.

## 🛠 Tech Stack

- **Framework**: [Expo](https://expo.dev/) (SDK 58)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Routing**: [Expo Router](https://docs.expo.dev/router/introduction/)
- **Styling**: [NativeWind](https://www.nativewind.dev/) / Tailwind CSS
- **Icons**: [Lucide React Native](https://lucide.dev/) & Tabler Icons
- **Animations**: [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) & [Lottie](https://github.com/lottie-react-native/lottie-react-native)
- **Forms & Validation**: [Zod](https://zod.dev/) & `@softsurgery/mobile-form-builder`

## 📂 Project Structure

```bash
apps/mobile/
├── api/          # API services & endpoint hooks
├── app/          # Expo Router pages (Screens)
│   ├── auth/     # Authentication flow (Sign In/Up)
│   └── main/     # Main application flow
├── assets/       # Images, fonts, and animations
├── components/   # App-specific UI components
├── constants/    # App, chat, layout, and monitor bootstrap configs
├── contexts/     # React Context providers
├── hooks/        # Custom React hooks
├── lib/          # Utilities and helper functions
├── types/        # TypeScript type definitions
├── metro.config.js
└── package.json
```

## 📦 Shared Workspace Packages

This app resolves shared monorepo packages via `workspace:*` dependencies in `package.json` and `watchFolders` / `extraNodeModules` in `metro.config.js`:

- `@softsurgery/contexts`, `@softsurgery/hooks`, `@softsurgery/lib`
- `@softsurgery/mobile-ui`, `@softsurgery/mobile-components`, `@softsurgery/mobile-form-builder`
- `@softsurgery/mobile-hooks`, `@softsurgery/mobile-lib`, `@softsurgery/mobile-monitor`
- `@softsurgery/notification-materials`
- `api-client`, `i18n`

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS)
- [pnpm](https://pnpm.io/)
- [Expo Dev Client](https://docs.expo.dev/develop/development-builds/introduction/) or an Android/iOS emulator

### Installation

1. From the monorepo root, install dependencies:
   ```bash
   pnpm install
   ```
2. Start the development server:
   ```bash
   pnpm dev:mobile
   ```
   Or inside `apps/mobile`:
   ```bash
   pnpm dev
   ```

### Available Scripts

- `pnpm dev`: Starts the Expo dev-client server (`expo start --dev-client`).
- `pnpm start`: Starts the Expo development server.
- `pnpm start:clear`: Starts the Expo dev-client server with Metro cache cleared (`-c`).
- `pnpm android`: Builds and runs the app on Android.
- `pnpm ios`: Builds and runs the app on iOS.
- `pnpm web`: Starts the app in a web browser with cache cleared.
- `pnpm lint`: Runs `expo lint`.
- `pnpm clean`: Removes `.expo` and `node_modules`.

## 📱 Development

- **Adding Components**: Shared UI primitives live in `@softsurgery/mobile-ui` and `@softsurgery/mobile-components`; app-specific components live in `components/`.
- **App Bootstrap Configs**: Global app, chat, layout, and monitor configuration hooks/constants are defined in `constants/`.
- **Styling**: Use Tailwind classes via the `className` prop.
- **Environment Variables**: Managed via `.env` file (see `.env.example`).

## 📄 License

Internal Project - All Rights Reserved.
