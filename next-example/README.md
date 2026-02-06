# Mascotte SDK - Next.js Example

This project demonstrates a full-stack framework integration using Next.js. It includes specific Webpack and SSR configurations required for the SDK.

## ⚙️ Configuration Highlights

- **Webpack:** We explicitly enable Webpack to ensure compatibility with underlying dependencies.
- **Transpilation:** The `next.config.ts` (or `.js`) is configured to transpile `@mascotte/avatar-sdk` and `@arcware-cloud/pixelstreaming-websdk`.
- **Client-Side Rendering:** Page files use the `"use client"` directive to prevent server-side rendering of the avatar components.

## 🛠 Installation

1.  **Install Dependencies**

    ```bash
    npm install
    ```

2.  **Environment Setup**
    Create a `.env` file. **Note:** Next.js uses the `NEXT_PUBLIC_` prefix for browser accessibility.
    ```env
    NEXT_PUBLIC_MASCOTTE_API_KEY=YOUR_MASCOTTE_API_KEY
    NEXT_PUBLIC_MASCOTTE_USER_TOKEN=YOUR_MASCOTTE_USER_TOKEN
    ```

## 🏃‍♂️ Running the Project

**Development Mode**

```bash
npm run dev
```

**React implementation**: http://localhost:3000/react

**TypeScript implementation**: http://localhost:3000/typescript

**Production Build**

```bash
npm run build
npm run start
```

## ⚠️ Known Issues

**UI Element Overlap**: The "Mute/Unmute" and "Submit" buttons may overlap in the control panel. It is recommended to apply a CSS margin or transform to separate them until a fix is released.

**Chat History Overlay**: By default, chat history may obscure the avatar. Consider moving the chat history to a sidebar layout via CSS.

**setVoice** method dose not implemented

**sendMessage** method dose not implemented (Because it is not integrated with llm)
