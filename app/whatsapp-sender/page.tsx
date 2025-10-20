"use client"

import { useState, useEffect } from "react"
import { Download, AlertCircle, CheckCircle, Clock, ExternalLink } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Release {
  version: string
  date: string
  changelog: string[]
  download_url: string
  file_size: string
  is_latest: boolean
}

export default function WhatsAppSenderPage() {
  const [releases, setReleases] = useState<Release[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // محاكاة جلب البيانات من Firebase
    const mockReleases: Release[] = [
      {
        version: "1.2.0",
        date: "2025-01-15",
        changelog: ["إضافة نظام التحديثات التلقائية", "تحسين الأداء والسرعة", "إصلاح أخطاء متعددة", "دعم لغات إضافية"],
        download_url: "#",
        file_size: "145 MB",
        is_latest: true,
      },
      {
        version: "1.1.0",
        date: "2025-01-01",
        changelog: ["إضافة ميزة الإيقاف المؤقت", "تحسين واجهة المستخدم", "إصلاح مشاكل التوافق"],
        download_url: "#",
        file_size: "138 MB",
        is_latest: false,
      },
      {
        version: "1.0.0",
        date: "2024-12-15",
        changelog: ["الإصدار الأول من البرنامج", "دعم الإرسال الجماعي", "تتبع الرسائل المرسلة"],
        download_url: "#",
        file_size: "130 MB",
        is_latest: false,
      },
    ]
    setReleases(mockReleases)
    setLoading(false)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">WhatsApp Sender</h1>
          <p className="text-xl text-muted-foreground mb-8">
            برنامج احترافي لإرسال رسائل WhatsApp بكفاءة عالية مع نظام تتبع متقدم ولوحة تحكم شاملة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <Download className="w-5 h-5" />
              تحميل الإصدار الأخير
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <ExternalLink className="w-5 h-5" />
              <a href="https://dashboard.omarportfolios.vercel.app" target="_blank" rel="noopener noreferrer">
                لوحة التحكم
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">المميزات الرئيسية</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "إرسال جماعي",
                description: "أرسل رسائل لآلاف المستقبلين في وقت واحد",
                icon: "📤",
              },
              {
                title: "رسائل مخصصة",
                description: "أرسل رسائل مختلفة لكل مستقبل",
                icon: "✉️",
              },
              {
                title: "تتبع متقدم",
                description: "تابع حالة كل رسالة بدقة من لوحة التحكم",
                icon: "📊",
              },
              {
                title: "لوحة تحكم",
                description: "إدارة كاملة من لوحة تحكم احترافية وسهلة الاستخدام",
                icon: "🎛️",
              },
              {
                title: "تحديثات تلقائية",
                description: "احصل على أحدث الإصدارات تلقائياً دون الحاجة لإعادة التحميل",
                icon: "🔄",
              },
              {
                title: "دعم فني",
                description: "دعم فني متواصل وسريع للإجابة على استفساراتك",
                icon: "💬",
              },
            ].map((feature, index) => (
              <Card key={index} className="bg-background border-border">
                <CardHeader>
                  <div className="text-4xl mb-2">{feature.icon}</div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* System Requirements */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">متطلبات النظام</h2>
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle>المتطلبات الأساسية</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Windows 7 أو أحدث (64-bit)</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>Google Chrome مثبت على الجهاز</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>اتصال إنترنت مستقر</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span>حساب WhatsApp نشط</span>
                </li>
                <li className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                  <span>مساحة حرة على القرص: 200 MB على الأقل</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Releases Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">الإصدارات والتحديثات</h2>
          <div className="space-y-4">
            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
              </div>
            ) : (
              releases.map((release) => (
                <Card key={release.version} className="bg-background border-border">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <CardTitle className="text-lg">الإصدار {release.version}</CardTitle>
                          {release.is_latest && <Badge className="bg-green-500">الأحدث</Badge>}
                        </div>
                        <CardDescription className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {new Date(release.date).toLocaleDateString("ar-EG")}
                        </CardDescription>
                      </div>
                      <Button className="gap-2">
                        <Download className="w-4 h-4" />
                        تحميل ({release.file_size})
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">ما الجديد:</h4>
                      <ul className="space-y-2">
                        {release.changelog.map((item, index) => (
                          <li key={index} className="flex items-start gap-2 text-muted-foreground">
                            <span className="text-primary mt-1">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Installation Guide */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">دليل التثبيت</h2>
          <div className="space-y-4">
            {[
              {
                step: 1,
                title: "تحميل البرنامج",
                description: "انقر على زر التحميل واختر الإصدار المناسب",
              },
              {
                step: 2,
                title: "فك الضغط",
                description: "قم بفك ضغط ملف ZIP الذي تم تحميله",
              },
              {
                step: 3,
                title: "تشغيل البرنامج",
                description: "انقر نقراً مزدوجاً على ملف EXE لتشغيل البرنامج",
              },
              {
                step: 4,
                title: "قبول الشروط",
                description: "اقرأ واقبل شروط الاستخدام",
              },
              {
                step: 5,
                title: "استيراد البيانات",
                description: "استورد ملف Excel يحتوي على أرقام الهواتف والرسائل",
              },
              {
                step: 6,
                title: "بدء الإرسال",
                description: 'اضغط على زر "بدء الإرسال" وراقب التقدم من لوحة التحكم',
              },
            ].map((item) => (
              <Card key={item.step} className="bg-card border-border">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                      {item.step}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                      <CardDescription className="mt-1">{item.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-8">الأسئلة الشائعة</h2>
          <div className="space-y-4">
            {[
              {
                q: "هل البرنامج آمن؟",
                a: "نعم، البرنامج آمن تماماً ولا يحتوي على أي برامج ضارة. يمكنك فحصه بأي برنامج مكافحة فيروسات.",
              },
              {
                q: "هل يمكن استخدام البرنامج على أكثر من جهاز؟",
                a: "نعم، يمكنك استخدام البرنامج على عدة أجهزة في نفس الوقت وإدارتها جميعاً من لوحة التحكم.",
              },
              {
                q: "ماذا لو تم حظري من WhatsApp؟",
                a: "البرنامج غير مسؤول عن الحظر. يرجى استخدام البرنامج بحذر واتبع سياسات WhatsApp.",
              },
              {
                q: "هل هناك رسوم للاستخدام؟",
                a: "البرنامج مجاني تماماً ولا توجد أي رسوم إضافية.",
              },
              {
                q: "كيف أتابع الرسائل المرسلة؟",
                a: "يمكنك متابعة جميع الرسائل من لوحة التحكم التي تعرض إحصائيات مفصلة عن كل جهاز.",
              },
            ].map((item, index) => (
              <Card key={index} className="bg-background border-border">
                <CardHeader>
                  <CardTitle className="text-base">{item.q}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{item.a}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">جاهز للبدء؟</h2>
          <p className="text-lg text-muted-foreground mb-8">حمّل البرنامج الآن واستمتع بإرسال الرسائل بكفاءة عالية</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="gap-2">
              <Download className="w-5 h-5" />
              تحميل الآن
            </Button>
            <Button size="lg" variant="outline" className="gap-2 bg-transparent">
              <ExternalLink className="w-5 h-5" />
              <a href="https://dashboard.omarportfolios.vercel.app" target="_blank" rel="noopener noreferrer">
                الذهاب إلى لوحة التحكم
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
