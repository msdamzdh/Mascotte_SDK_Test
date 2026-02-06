# Mascotte SDK - Vanilla JS Example

This project demonstrates how to integrate the Mascotte Avatar SDK into a lightweight Vanilla JavaScript application using Vite.

## 🛠 Installation

1.  **Install Dependencies**
    Run the following command to install the required packages:

    ```bash
    npm install
    # Note: Requires react-dom, vite, and @mascotte/avatar-sdk
    ```

2.  **Environment Setup**
    Create a `.env` file in this directory and add your credentials. **Note:** In Vite, variables must be prefixed with `VITE_`.
    ```env
    VITE_MASCOTTE_API_KEY=YOUR_MASCOTTE_API_KEY
    VITE_MASCOTTE_USER_TOKEN=YOUR_MASCOTTE_USER_TOKEN
    ```

## 🏃‍♂️ Running the Project

**Development Mode**
To start the project with Hot Module Replacement (HMR):

```bash
npm run dev
```

Open your browser and navigate to http://localhost:5173/
**Production Build** To bundle your files for deployment:

```bash
npm run dev
```

## 🐛 Troubleshooting

**Missing react-dom**: If the app fails with a "module not found" error, ensure react-dom is installed manually, as it is a required peer dependency.

**Layout Issues**: If the SDK container expands to take the entire viewport, ensure it is wrapped in a parent container with defined dimensions (e.g., width: 600px; height: 600px).

**setVoice** method dose not implemented

**sendMessage** method dose not implemented (Because it is not integrated with llm)
