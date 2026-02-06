"use client";

import React, { useRef, useState } from "react";
import { MascotteAvatar } from "@mascotte/avatar-sdk";

import type {
  MascotteAvatarRef,
  ConnectionState,
  AvatarMessage,
  MascotteError,
  SDKSessionInfo,
  CreditStatus,
} from "@mascotte/avatar-sdk";

export default function AvatarPage() {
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
  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans text-slate-900">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* --- AVATAR VIEWPORT --- */}
        <div className="lg:col-span-2 space-y-4">
          <div className="relative aspect-square w-full max-w-[640px] bg-black rounded-2xl shadow-2xl overflow-hidden border-4 border-white">
            <MascotteAvatar
              ref={avatarRef}
              mascotteApiKey={process.env.NEXT_PUBLIC_MASCOTTE_API_KEY || ""}
              userToken={process.env.NEXT_PUBLIC_MASCOTTE_USER_TOKEN || ""}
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
              onDisconnect={(reason: any) =>
                console.log("Disconnected:", reason)
              }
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

          <div className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <div className="flex items-center gap-2">
              <span
                className={`h-3 w-3 rounded-full ${
                  appState === "connected"
                    ? "bg-green-500 animate-pulse"
                    : "bg-red-400"
                }`}
              ></span>
              <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                Status: {appState}
              </p>
            </div>
            <p className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              Balance: {credits} credits
            </p>
          </div>
        </div>

        {/* --- CONTROLS PANEL --- */}
        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold border-b pb-2">Customization</h3>

            <div className="space-y-4">
              {/* Voice Select */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Voice
                </label>
                <select
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  onChange={() =>
                    console.log("setVoice method not implemented")
                  }
                >
                  {voices.map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              {/* Hair Select */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Hair Style
                </label>
                <select
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  onChange={(e) => avatarRef.current?.setHair(e.target.value)}
                >
                  {hairs.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>

              {/* Avatar Select */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Character
                </label>
                <select
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  onChange={(e) => avatarRef.current?.setAvatar(e.target.value)}
                >
                  {avatars.map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
                </select>
              </div>

              {/* Camera View Select */}
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-slate-500 uppercase">
                  Camera Angle
                </label>
                <select
                  className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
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
          </div>

          {/* --- ACTION BUTTONS --- */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => avatarRef.current?.speak("Hello world")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-indigo-200"
            >
              Speak
            </button>
            <button
              onClick={() => console.log("sendMessage method not implemented")}
              className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-3 rounded-xl transition-colors shadow-lg shadow-slate-200"
            >
              Ask AI
            </button>
            <button
              onClick={() => avatarRef.current?.reconnect()}
              className="col-span-1 bg-white border border-slate-200 hover:bg-slate-50 font-semibold py-2 rounded-xl transition-colors"
            >
              Reconnect
            </button>
            <button
              onClick={() => avatarRef.current?.disconnect()}
              className="col-span-1 bg-white border border-slate-200 hover:bg-slate-50 font-semibold py-2 rounded-xl transition-colors"
            >
              Disconnect
            </button>
            <button
              onClick={() => avatarRef.current?.stopSpeaking()}
              className="col-span-2 text-red-500 hover:bg-red-50 font-bold py-2 rounded-xl border border-red-100 transition-colors"
            >
              Stop Speech
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
