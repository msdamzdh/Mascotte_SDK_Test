# Mascotte SDK - React Example

This project demonstrates a modern, component-based integration of the Mascotte Avatar SDK using React.

## 🛠 Installation

1.  **Install Dependencies**

    ```bash
    npm install
    ```

2.  **Environment Setup**
    Create a `.env` file in this directory. Vite requires the `VITE_` prefix for client-side exposure.
    ```env
    VITE_MASCOTTE_API_KEY=YOUR_MASCOTTE_API_KEY
    VITE_MASCOTTE_USER_TOKEN=YOUR_MASCOTTE_USER_TOKEN
    ```

## 💻 Usage

The core logic is implemented in `index.jsx`, utilizing the `MascotteAvatar` component. It includes handlers for lifecycle events such as `onConnect`, `onSpeakStart`, and `onSessionStart`.

## 🏃‍♂️ Running the Project

**Development Mode**

```bash
npm run dev
```

Visit http://localhost:5173/ to view the application.

**Production Build**

```bash
npm run build
```

## ⚠️ Known Issues

**UI Element Overlap**: The "Mute/Unmute" and "Submit" buttons may overlap in the control panel. It is recommended to apply a CSS margin or transform to separate them until a fix is released.

**Chat History Overlay**: By default, chat history may obscure the avatar. Consider moving the chat history to a sidebar layout via CSS.

**setVoice** method dose not implemented

**sendMessage** method dose not implemented (Because it is not integrated with llm)
