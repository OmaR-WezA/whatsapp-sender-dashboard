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

export async function GET() {
  try {
    const devicesRef = ref(db, "devices")
    const devicesSnapshot = await get(devicesRef)

    const reportsRef = ref(db, "reports/sending")
    const reportsSnapshot = await get(reportsRef)

    let devices = []
    let totalSent = 0
    let totalFailed = 0
    let activeDevices = 0

    if (devicesSnapshot.exists()) {
      const devicesData = devicesSnapshot.val()
      devices = Object.entries(devicesData).map(([key, value]: any) => ({
        id: key,
        ...value,
      }))

      activeDevices = devices.filter((d: any) => d.status === "active").length
    }

    if (reportsSnapshot.exists()) {
      const reportsData = reportsSnapshot.val()
      Object.values(reportsData).forEach((report: any) => {
        totalSent += report.total_sent || 0
        totalFailed += report.total_failed || 0
      })
    }

    const successRate = totalSent + totalFailed > 0 ? (totalSent / (totalSent + totalFailed)) * 100 : 0

    return Response.json({
      stats: {
        total_devices: devices.length,
        active_devices: activeDevices,
        total_messages_sent: totalSent,
        total_messages_failed: totalFailed,
        success_rate: successRate,
      },
      devices,
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return Response.json({ error: "Internal server error" }, { status: 500 })
  }
}
