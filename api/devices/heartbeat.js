import { initializeApp } from "firebase/app"
import { getDatabase, ref, query, equalTo, orderByChild, limitToFirst, get, update } from "firebase/database"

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
    const { device_id, status, timestamp } = req.body

    if (!device_id) {
      return res.status(400).json({ error: "device_id is required" })
    }

    const devicesRef = ref(db, "devices")
    const q = query(devicesRef, orderByChild("device_id"), equalTo(device_id), limitToFirst(1))
    const snapshot = await get(q)

    if (snapshot.exists()) {
      const deviceKey = Object.keys(snapshot.val())[0]
      const deviceRef = ref(db, `devices/${deviceKey}`)

      await update(deviceRef, {
        last_heartbeat: timestamp,
        status: status || "active",
      })

      res.status(200).json({ success: true, message: "Heartbeat recorded" })
    } else {
      res.status(404).json({ error: "Device not found" })
    }
  } catch (error) {
    console.error("Error recording heartbeat:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
