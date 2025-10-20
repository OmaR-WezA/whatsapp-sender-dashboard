import Link from "next/link"

export function Navigation() {
  return (
    <nav className="flex gap-6">
      <Link href="/" className="hover:text-primary transition-colors">
        الرئيسية
      </Link>
      <Link href="/projects" className="hover:text-primary transition-colors">
        المشاريع
      </Link>
      <Link href="/whatsapp-sender" className="hover:text-primary transition-colors">
        WhatsApp Sender
      </Link>
      <Link href="/contact" className="hover:text-primary transition-colors">
        تواصل معي
      </Link>
    </nav>
  )
}
