import { initializeApp } from "firebase/app"
import { getDatabase, ref, query, orderByChild, equalTo, limitToFirst, get, update } from "firebase/database"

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

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const deviceId = params.id
    const devicesRef = ref(db, "devices")
    const q = query(devicesRef, orderByChild("device_id"), equalTo(deviceId), limitToFirst(1))
    const snapshot = await get(q)

    if (snapshot.exists()) {
      const deviceKey = Object.keys(snapshot.val())[0]
      const deviceRef = ref(db, `devices/${deviceKey}`)

      await update(deviceRef, {
        is_disabled: true,
        status: "inactive",
      })

      return Response.json({ success: true, message: "Device disabled" })
    }

    return Response.json({ error: "Device not found" }, { status: 404 })
  } catch (error) {
    console.error("Error disabling device:", error)
    return Response.json({ error: "Internal server error" }, { status: 500 })
  }
}
