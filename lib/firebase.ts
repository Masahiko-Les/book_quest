"use client";

import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { connectAuthEmulator, getAuth, type Auth } from "firebase/auth";
import { connectFirestoreEmulator, getFirestore, type Firestore } from "firebase/firestore";

// .env.local に Firebase の設定があれば Firebase を使う。なければ localStorage（フェーズ1と同じ）
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
const useEmulator = process.env.NEXT_PUBLIC_FIREBASE_EMULATOR === "1";

export const firebaseEnabled = Boolean(config.projectId && config.apiKey);

let cached: { app: FirebaseApp; auth: Auth; db: Firestore } | null = null;

// ブラウザで初めて必要になったときに初期化する（サーバー描画中は呼ばない）
export function fb() {
  if (cached) return cached;
  const app = getApps()[0] ?? initializeApp(config);
  const auth = getAuth(app);
  const db = getFirestore(app);
  if (useEmulator) {
    connectAuthEmulator(auth, `http://127.0.0.1:${process.env.NEXT_PUBLIC_AUTH_EMULATOR_PORT ?? "9199"}`, { disableWarnings: true });
    connectFirestoreEmulator(db, "127.0.0.1", Number(process.env.NEXT_PUBLIC_FIRESTORE_EMULATOR_PORT ?? "8181"));
  }
  cached = { app, auth, db };
  return cached;
}
