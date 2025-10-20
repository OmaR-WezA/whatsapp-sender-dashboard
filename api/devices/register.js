import { initializeApp } from "firebase/app"
import { getDatabase, ref, set, push } from "firebase/database"

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  databaseURL: process.env.FIREBASE_DATABASE_URL,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
}

const app = initializeApp(firebaseConfig)
const db = getDatabase(app)

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { device_id, os, version } = req.body

    if (!device_id) {
      return res.status(400).json({ error: "device_id is required" })
    }

    const devicesRef = ref(db, "devices")
    const newDeviceRef = push(devicesRef)

    await set(newDeviceRef, {
      device_id,
      os,
      version,
      status: "active",
      created_at: new Date().toISOString(),
      last_heartbeat: new Date().toISOString(),
      is_disabled: false,
    })

    res.status(200).json({
      success: true,
      message: "Device registered successfully",
      device_key: newDeviceRef.key,
    })
  } catch (error) {
    console.error("Error registering device:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
