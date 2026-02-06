import React, { useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { MascotteAvatar } from "@mascotte/avatar-sdk";

function App() {
  const avatarRef = useRef(null);
  const [appState, setAppState] = useState("disconnected");
  const [credits, setCredits] = useState(0);

  const voices = ["Samantha", "Richard", "Emily", "John", "Puck"];
  const hairs = ["Hair_Male_01", "Hair_Male_03", "Hair_Wavy_02", "Hair_Straight_02", "Pixie_cut"];
  const avatars = ["Xiao", "Achaya", "African_Male", "Asian_Female", "Lu", "Alex", "Caucasian_Male"];
  const cameraViews = ["head", "torso", "body"];

  // Style objects
  const styles = {
    container: { minHeight: "100vh", backgroundColor: "#f8fafc", padding: "24px", fontFamily: "sans-serif", color: "#0f172a" },
    wrapper: { maxWidth: "1152px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "32px" },
    leftCol: { gridColumn: "span 2", display: "flex", flexDirection: "column", gap: "16px" },
    viewport: { position: "relative", aspectRatio: "1/1", width: "100%", maxWidth: "640px", background: "#000", borderRadius: "16px", overflow: "hidden", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)", border: "4px solid #fff" },
    statusCard: { display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fff", padding: "16px", borderRadius: "12px", border: "1px solid #e2e8f0", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" },
    statusIndicator: { height: "12px", width: "12px", borderRadius: "50%", backgroundColor: appState === "connected" ? "#22c55e" : "#f87171" },
    balanceBadge: { fontSize: "14px", fontWeight: "bold", color: "#4f46e5", backgroundColor: "#eef2ff", padding: "4px 12px", borderRadius: "9999px" },
    rightCol: { display: "flex", flexDirection: "column", gap: "24px" },
    panel: { background: "#fff", padding: "24px", borderRadius: "16px", border: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "16px" },
    label: { fontSize: "12px", fontWeight: "bold", color: "#64748b", textTransform: "uppercase", marginBottom: "4px", display: "block" },
    select: { width: "100%", padding: "8px", backgroundColor: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", outline: "none" },
    buttonGrid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" },
    btnPrimary: { backgroundColor: "#4f46e5", color: "#fff", fontWeight: "bold", padding: "12px", borderRadius: "12px", border: "none", cursor: "pointer" },
    btnSecondary: { backgroundColor: "#fff", border: "1px solid #e2e8f0", fontWeight: "semibold", padding: "8px", borderRadius: "12px", cursor: "pointer" },
    btnDanger: { gridColumn: "span 2", color: "#ef4444", backgroundColor: "transparent", border: "1px solid #fee2e2", fontWeight: "bold", padding: "8px", borderRadius: "12px", cursor: "pointer" }
  };

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        
        {/* --- AVATAR VIEWPORT --- */}
        <div style={styles.leftCol}>
          <div style={styles.viewport}>
            <MascotteAvatar
              ref={avatarRef}
              mascotteApiKey={import.meta.env.VITE_MASCOTTE_API_KEY}
              userToken={import.meta.env.VITE_MASCOTTE_USER_TOKEN}
              customization={{ voice: "Samantha", hair: "Hair_Wavy_02", avatar: "Xiao" }}
              showChat={true}
              showControls={true}
              showLoading={true}
              onConnect={() => console.log("Connected")}
              onStateChange={(state) => setAppState(state)}
              onCreditUpdate={(status) => setCredits(status.balance)}
              onMessage={(msg) => console.log("AI:", msg.content)}
              onError={(err) => console.error("Error:", err.code)}
              onLowCredits={(balance) => alert(`Warning: ${balance} credits left!`)}
              onReady={() => console.log("Ready")} 
              onDisconnect={(reason) => console.log("Disconnected:", reason)}
              onSpeakStart={(text) => console.log("Speaking:", text)}
              onSpeakEnd={() => console.log("Speech finished")}
              onSessionStart={(session) => setCredits(session.creditBalance)}
              onSessionEnd={(data) => console.log("Used:", data.creditsUsed)}
            />
          </div>

          <div style={styles.statusCard}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={styles.statusIndicator}></div>
              <span style={{ fontSize: "14px", fontWeight: "bold", color: "#64748b", textTransform: "uppercase" }}>
                Status: {appState}
              </span>
            </div>
            <div style={styles.balanceBadge}>Balance: {credits} credits</div>
          </div>
        </div>

        {/* --- CONTROLS PANEL --- */}
        <div style={styles.rightCol}>
          <div style={styles.panel}>
            <h3 style={{ margin: 0, fontSize: "18px", borderBottom: "1px solid #eee", paddingBottom: "8px" }}>Customization</h3>
            
            <div>
              <label style={styles.label}>Voice</label>
              <select style={styles.select} onChange={(e) => avatarRef.current?.setVoice(e.target.value)}>
                {voices.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>

            <div>
              <label style={styles.label}>Hair Style</label>
              <select style={styles.select} onChange={(e) => avatarRef.current?.setHair(e.target.value)}>
                {hairs.map(h => <option key={h} value={h}>{h}</option>)}
              </select>
            </div>

            <div>
              <label style={styles.label}>Character</label>
              <select style={styles.select} onChange={(e) => avatarRef.current?.setAvatar(e.target.value)}>
                {avatars.map(a => <option key={a} value={a}>{a}</option>)}
              </select>
            </div>

            <div>
              <label style={styles.label}>Camera Angle</label>
              <select style={styles.select} onChange={(e) => avatarRef.current?.setCamera(e.target.value)}>
                {cameraViews.map(view => <option key={view} value={view}>{view}</option>)}
              </select>
            </div>
          </div>

          <div style={styles.buttonGrid}>
            <button style={styles.btnPrimary} onClick={() => avatarRef.current?.speak("Hello! How can I help you?")}>Speak</button>
            <button style={{...styles.btnPrimary, backgroundColor: "#1e293b"}} onClick={() => avatarRef.current?.sendMessage("Tell me a space fact")}>Ask AI</button>
            <button style={styles.btnSecondary} onClick={() => avatarRef.current?.reconnect()}>Reconnect</button>
            <button style={styles.btnSecondary} onClick={() => avatarRef.current?.disconnect()}>Disconnect</button>
            <button style={styles.btnDanger} onClick={() => avatarRef.current?.stopSpeaking()}>Stop Speech</button>
          </div>
        </div>

      </div>
    </div>
  );
}

const root = createRoot(document.getElementById('root'));
root.render(<App />);