import { initializeApp } from "firebase/app"
import { getDatabase, ref, get } from "firebase/database"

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
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" })
  }

  try {
    const { device_id, current_version } = req.query

    const updatesRef = ref(db, "updates/latest")
    const snapshot = await get(updatesRef)

    if (snapshot.exists()) {
      const latestUpdate = snapshot.val()

      if (latestUpdate.version !== current_version) {
        return res.status(200).json({
          update_available: true,
          version: latestUpdate.version,
          download_url: latestUpdate.download_url,
          changelog: latestUpdate.changelog,
          force_update: latestUpdate.force_update || false,
        })
      }
    }

    res.status(200).json({ update_available: false })
  } catch (error) {
    console.error("Error checking updates:", error)
    res.status(500).json({ error: "Internal server error" })
  }
}
