# Mascotte SDK - React & TypeScript Example

This project provides a type-safe implementation of the Mascotte Avatar SDK.

## 🛠 Installation

1.  **Install Dependencies**

    ```bash
    npm install
    # Includes types for react and react-dom
    ```

2.  **Environment Setup**
    Create a `.env` file:

    ```env
    VITE_MASCOTTE_API_KEY=YOUR_MASCOTTE_API_KEY
    VITE_MASCOTTE_USER_TOKEN=YOUR_MASCOTTE_USER_TOKEN
    ```

3.  **Type Definitions**
    Ensure `vite-env.d.ts` is configured to recognize the `VITE_` environment variables for full IntelliSense support.
    ```vite-env.d.ts
    interface ImportMetaEnv {
    readonly VITE_MASCOTTE_API_KEY: string;
    readonly VITE_MASCOTTE_USER_TOKEN: string;
    }
    interface ImportMeta {
    readonly env: ImportMetaEnv;
    }
    ```

## 💻 Implementation Details

The implementation in `index.tsx` uses strict typing for:

- `MascotteAvatarRef`
- `ConnectionState`
- `AvatarMessage`
- `MascotteError`
- `SDKSessionInfo`

## 🏃‍♂️ Running the Project

**Development Mode**

```bash
npm run dev
```

**Production Build**

```bash
npm run build
```

## ⚠️ Known Issues

**UI Element Overlap**: Similar to the React version, control buttons may overlap. CSS overrides are recommended as a temporary fix.

**Chat History Overlay**: The chat overlay positions directly over the avatar, which may require layout adjustments.

**setVoice** method dose not implemented

**sendMessage** method dose not implemented (Because it is not integrated with llm)
