"use client"

import { useEffect, useState } from "react"
import { initializeApp } from "firebase/app"
import { getDatabase, ref, onValue, update, remove } from "firebase/database"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AlertCircle, Activity, Users, TrendingUp, Power, Trash2, RefreshCw } from "lucide-react"

const firebaseConfig = {
  apiKey: "AIzaSyBafP7uqt34lwHb9nkFOe4xWu-r7mg5ndI",
  authDomain: "whatsapp-sender-weza.firebaseapp.com",
  databaseURL: "https://whatsapp-sender-weza-default-rtdb.firebaseio.com",
  projectId: "whatsapp-sender-weza",
  storageBucket: "whatsapp-sender-weza.firebasestorage.app",
  messagingSenderId: "970829080005",
  appId: "1:970829080005:web:63495e43ad61224e7ad7ac",
  measurementId: "G-KWQZTKYRDZ",
}

interface Device {
  id: string
  device_id: string
  os: string
  version: string
  status: "active" | "inactive"
  is_disabled: boolean
  created_at: string
  last_heartbeat: string
  total_sent: number
  total_failed: number
}

interface DashboardStats {
  total_devices: number
  active_devices: number
  total_messages_sent: number
  total_messages_failed: number
  success_rate: number
}

export default function Dashboard() {
  const [devices, setDevices] = useState<Device[]>([])
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [db, setDb] = useState<any>(null)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    try {
      const app = initializeApp(firebaseConfig)
      const database = getDatabase(app)
      setDb(database)
    } catch (error) {
      console.error("[v0] Firebase initialization error:", error)
    }
  }, [])

  useEffect(() => {
    if (!db) return

    try {
      const devicesRef = ref(db, "devices")
      const unsubscribe = onValue(devicesRef, (snapshot) => {
        const data = snapshot.val()
        if (data) {
          const devicesList: Device[] = Object.entries(data).map(([key, value]: [string, any]) => ({
            id: key,
            ...value,
          }))
          setDevices(devicesList)
          calculateStats(devicesList)
        }
        setLoading(false)
      })

      return () => unsubscribe()
    } catch (error) {
      console.error("[v0] Error reading devices:", error)
      setLoading(false)
    }
  }, [db])

  const calculateStats = (devicesList: Device[]) => {
    const activeDevices = devicesList.filter((d) => d.status === "active" && !d.is_disabled).length
    const totalSent = devicesList.reduce((sum, d) => sum + (d.total_sent || 0), 0)
    const totalFailed = devicesList.reduce((sum, d) => sum + (d.total_failed || 0), 0)
    const successRate = totalSent > 0 ? ((totalSent - totalFailed) / totalSent) * 100 : 0

    setStats({
      total_devices: devicesList.length,
      active_devices: activeDevices,
      total_messages_sent: totalSent,
      total_messages_failed: totalFailed,
      success_rate: successRate,
    })
  }

  const handleDisableDevice = async (deviceId: string) => {
    if (!db) return
    try {
      await update(ref(db, `devices/${deviceId}`), { is_disabled: true })
    } catch (error) {
      console.error("[v0] Error disabling device:", error)
    }
  }

  const handleEnableDevice = async (deviceId: string) => {
    if (!db) return
    try {
      await update(ref(db, `devices/${deviceId}`), { is_disabled: false })
    } catch (error) {
      console.error("[v0] Error enabling device:", error)
    }
  }

  const handleDeleteDevice = async (deviceId: string) => {
    if (!confirm("هل أنت متأكد من حذف هذا الجهاز؟")) return
    if (!db) return
    try {
      await remove(ref(db, `devices/${deviceId}`))
    } catch (error) {
      console.error("[v0] Error deleting device:", error)
    }
  }

  const handleRefresh = async () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 1000)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري تحميل البيانات...</p>
        </div>
      </div>
    )
  }

  const chartData = [
    { name: "الأحد", sent: 120, failed: 10 },
    { name: "الاثنين", sent: 150, failed: 8 },
    { name: "الثلاثاء", sent: 200, failed: 12 },
    { name: "الأربعاء", sent: 180, failed: 9 },
    { name: "الخميس", sent: 220, failed: 15 },
    { name: "الجمعة", sent: 190, failed: 11 },
    { name: "السبت", sent: 210, failed: 13 },
  ]

  const pieData = [
    { name: "نجح", value: stats?.total_messages_sent || 0, color: "#10b981" },
    { name: "فشل", value: stats?.total_messages_failed || 0, color: "#ef4444" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">لوحة التحكم</h1>
            <p className="text-sm text-muted-foreground mt-1">إدارة تطبيقات WhatsApp Sender</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={refreshing}
              className="gap-2 bg-transparent"
            >
              <RefreshCw className={`w-4 h-4 ${refreshing ? "animate-spin" : ""}`} />
              تحديث
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Users className="w-4 h-4" />
                إجمالي الأجهزة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">{stats?.total_devices || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">{stats?.active_devices || 0} نشط حالياً</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Activity className="w-4 h-4" />
                الأجهزة النشطة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">{stats?.active_devices || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">
                {stats?.total_devices ? Math.round((stats.active_devices / stats.total_devices) * 100) : 0}% من الإجمالي
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                الرسائل المرسلة
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-blue-500">{stats?.total_messages_sent || 0}</div>
              <p className="text-xs text-muted-foreground mt-1">هذا الأسبوع</p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                معدل النجاح
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-purple-500">
                {stats?.success_rate ? stats.success_rate.toFixed(1) : 0}%
              </div>
              <p className="text-xs text-muted-foreground mt-1">من إجمالي الرسائل</p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader>
              <CardTitle>الرسائل المرسلة والفاشلة</CardTitle>
              <CardDescription>آخر 7 أيام</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Tooltip contentStyle={{ backgroundColor: "#1a1a1a", border: "1px solid #333" }} />
                  <Legend />
                  <Bar dataKey="sent" fill="#10b981" name="مرسلة" />
                  <Bar dataKey="failed" fill="#ef4444" name="فاشلة" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>توزيع النتائج</CardTitle>
              <CardDescription>نسبة النجاح والفشل</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Devices Table */}
        <Card className="bg-card border-border">
          <CardHeader>
            <CardTitle>الأجهزة المسجلة</CardTitle>
            <CardDescription>جميع الأجهزة المتصلة بالنظام</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-right py-3 px-4 font-semibold text-foreground">معرف الجهاز</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">نظام التشغيل</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">الإصدار</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">الحالة</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">آخر نبضة</th>
                    <th className="text-right py-3 px-4 font-semibold text-foreground">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {devices.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-muted-foreground">
                        لا توجد أجهزة مسجلة حتى الآن
                      </td>
                    </tr>
                  ) : (
                    devices.map((device) => (
                      <tr key={device.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-foreground font-mono text-xs">
                          {device.device_id?.substring(0, 8) || "N/A"}...
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{device.os || "N/A"}</td>
                        <td className="py-3 px-4 text-muted-foreground">{device.version || "N/A"}</td>
                        <td className="py-3 px-4">
                          <Badge
                            variant={device.status === "active" ? "default" : "secondary"}
                            className={device.status === "active" ? "bg-green-500" : "bg-gray-500"}
                          >
                            {device.status === "active" ? "نشط" : "غير نشط"}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground text-xs">
                          {device.last_heartbeat ? new Date(device.last_heartbeat).toLocaleString("ar-EG") : "N/A"}
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            {device.is_disabled ? (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleEnableDevice(device.id)}
                                className="text-xs"
                              >
                                <Power className="w-3 h-3 mr-1" />
                                تفعيل
                              </Button>
                            ) : (
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDisableDevice(device.id)}
                                className="text-xs"
                              >
                                <Power className="w-3 h-3 mr-1" />
                                تعطيل
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteDevice(device.id)}
                              className="text-xs text-red-500 hover:text-red-600"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
