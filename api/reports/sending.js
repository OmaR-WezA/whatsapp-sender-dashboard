import { initializeApp } from "firebase/app"
import { getDatabase, ref, push, set } from "firebase/database"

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
    const { device_id, total_sent, total_failed, timestamp } = req.body

    if (!device_id) {
      return res.status(400).json({ error: "device_id is required" })
    }

    const reportsRef = ref(db, "reports/sending")
    const newReportRef = push(reportsRef)

    await set(newReportRef, {
      device_id,
      total_sent,
      total_failed,
      timestamp,
      success_rate: (total_sent / (total_sent + total_failed)) * 100,
    })

    res.status(200).json({ success: true, message: "Report recorded" })
  } catch (error) {
    console.error("Error recording report:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
