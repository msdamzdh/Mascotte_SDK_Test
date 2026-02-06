import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  MascotteAvatar,
  type MascotteAvatarRef,
  type ConnectionState,
  type AvatarMessage,
  type MascotteError,
  type SDKSessionInfo,
  type CreditStatus,
} from "@mascotte/avatar-sdk";

function App() {
  const avatarRef = useRef<MascotteAvatarRef>(null);
  const [appState, setAppState] = useState<ConnectionState>("disconnected");
  const [credits, setCredits] = useState<number>(0);

  const voices = ["Samantha", "Richard", "Emily", "John", "Puck"];
  const hairs = [
    "Hair_Male_01",
    "Hair_Male_03",
    "Hair_Wavy_02",
    "Hair_Straight_02",
    "Pixie_cut",
  ];
  const avatars = [
    "Xiao",
    "Achaya",
    "African_Male",
    "Asian_Female",
    "Lu",
    "Alex",
    "Caucasian_Male",
  ];
  const cameraViews = ["head", "torso", "body"] as const;

  //styles object
  const styles: { [key: string]: React.CSSProperties } = {
    container: {
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      padding: "24px",
      fontFamily: "sans-serif",
      color: "#0f172a",
    },
    grid: {
      maxWidth: "1152px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
      gap: "32px",
    },
    leftColumn: { display: "flex", flexDirection: "column", gap: "16px" },
    avatarWrapper: {
      position: "relative",
      aspectRatio: "1/1",
      width: "100%",
      maxWidth: "640px",
      backgroundColor: "#000",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
      border: "4px solid #fff",
    },
    statusStrip: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#fff",
      padding: "16px",
      borderRadius: "12px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    },
    statusDot: {
      height: "12px",
      width: "12px",
      borderRadius: "50%",
      backgroundColor: appState === "connected" ? "#22c55e" : "#f87171",
    },
    balanceBadge: {
      fontSize: "14px",
      fontWeight: "bold",
      color: "#4f46e5",
      backgroundColor: "#eef2ff",
      padding: "4px 12px",
      borderRadius: "9999px",
    },
    panel: {
      backgroundColor: "#fff",
      padding: "24px",
      borderRadius: "16px",
      border: "1px solid #e2e8f0",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    label: {
      fontSize: "12px",
      fontWeight: "bold",
      color: "#64748b",
      textTransform: "uppercase",
      display: "block",
      marginBottom: "4px",
    },
    select: {
      width: "100%",
      padding: "10px",
      backgroundColor: "#f8fafc",
      border: "1px solid #e2e8f0",
      borderRadius: "8px",
      outline: "none",
      fontSize: "14px",
    },
    btnGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
    btnPrimary: {
      backgroundColor: "#4f46e5",
      color: "#fff",
      fontWeight: "bold",
      padding: "14px",
      borderRadius: "12px",
      border: "none",
      cursor: "pointer",
      transition: "background 0.2s",
    },
    btnDark: {
      backgroundColor: "#1e293b",
      color: "#fff",
      fontWeight: "bold",
      padding: "14px",
      borderRadius: "12px",
      border: "none",
      cursor: "pointer",
    },
    btnGhost: {
      backgroundColor: "#fff",
      border: "1px solid #e2e8f0",
      fontWeight: "600",
      padding: "10px",
      borderRadius: "12px",
      cursor: "pointer",
    },
    btnStop: {
      gridColumn: "span 2",
      color: "#ef4444",
      backgroundColor: "transparent",
      border: "1px solid #fee2e2",
      fontWeight: "bold",
      padding: "10px",
      borderRadius: "12px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.grid}>
        {/* --- LEFT: AVATAR VIEWPORT --- */}
        <div style={styles.leftColumn}>
          <div style={styles.avatarWrapper}>
            <MascotteAvatar
              ref={avatarRef}
              mascotteApiKey={import.meta.env.VITE_MASCOTTE_API_KEY}
              userToken={import.meta.env.VITE_MASCOTTE_USER_TOKEN}
              customization={{
                voice: "Samantha",
                hair: "Hair_Wavy_02",
                avatar: "Xiao",
              }}
              showChat={true}
              showControls={true}
              showLoading={true}
              debug={true}
              onConnect={() => console.log("Connected")}
              onReady={() => console.log("Ready")}
              onDisconnect={(reason) => console.log("Disconnected:", reason)}
              onMessage={(msg: AvatarMessage) =>
                console.log("AI:", msg.content)
              }
              onSpeakStart={(text: string) => console.log("Speaking:", text)}
              onSpeakEnd={() => console.log("Speech finished")}
              onError={(err: MascotteError) =>
                console.error("Error code:", err.code)
              }
              onStateChange={(state: ConnectionState) => setAppState(state)}
              onSessionStart={(session: SDKSessionInfo) =>
                setCredits(session.creditBalance)
              }
              onCreditUpdate={(status: CreditStatus) =>
                setCredits(status.balance)
              }
              onLowCredits={(balance: number) =>
                alert(`Low credits: ${balance}`)
              }
            />
          </div>

          <div style={styles.statusStrip}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={styles.statusDot}></div>
              <p
                style={{
                  fontSize: "14px",
                  fontWeight: "600",
                  color: "#64748b",
                  margin: 0,
                }}
              >
                STATUS: {appState.toUpperCase()}
              </p>
            </div>
            <div style={styles.balanceBadge}>{credits} Credits</div>
          </div>
        </div>

        {/* --- RIGHT: CONTROLS PANEL --- */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={styles.panel}>
            <h3
              style={{
                margin: "0 0 8px 0",
                fontSize: "18px",
                borderBottom: "1px solid #f1f5f9",
                paddingBottom: "12px",
              }}
            >
              Customization
            </h3>

            <div>
              <label style={styles.label}>Voice</label>
              <select
                style={styles.select}
                onChange={() => console.log("setVoice not implemented")}
              >
                {voices.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={styles.label}>Hair Style</label>
              <select
                style={styles.select}
                onChange={(e) => avatarRef.current?.setHair(e.target.value)}
              >
                {hairs.map((h) => (
                  <option key={h} value={h}>
                    {h}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={styles.label}>Character</label>
              <select
                style={styles.select}
                onChange={(e) => avatarRef.current?.setAvatar(e.target.value)}
              >
                {avatars.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label style={styles.label}>Camera View</label>
              <select
                style={styles.select}
                onChange={(e) =>
                  avatarRef.current?.setCamera(e.target.value as any)
                }
              >
                {cameraViews.map((view) => (
                  <option key={view} value={view}>
                    {view.charAt(0).toUpperCase() + view.slice(1)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={styles.btnGrid}>
            <button
              style={styles.btnPrimary}
              onClick={() => avatarRef.current?.speak("Hello world")}
            >
              Speak
            </button>
            <button
              style={styles.btnDark}
              onClick={() => console.log("sendMessage not implemented")}
            >
              Ask AI
            </button>
            <button
              style={styles.btnGhost}
              onClick={() => avatarRef.current?.reconnect()}
            >
              Reconnect
            </button>
            <button
              style={styles.btnGhost}
              onClick={() => avatarRef.current?.disconnect()}
            >
              Disconnect
            </button>
            <button
              style={styles.btnStop}
              onClick={() => avatarRef.current?.stopSpeaking()}
            >
              Stop Speech
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("root")!);
root.render(<App />);
