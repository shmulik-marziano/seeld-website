import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-foreground text-white">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">SEELD</h3>
            <p className="text-gray-300 mb-4">
              סוכנות ביטוח ופיננסים עם ליווי אישי.
              כי אתה לא סתם עוד מספר.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">שירותים</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/services#car" className="hover:text-white transition-colors">ביטוח רכב</Link></li>
              <li><Link href="/services#home" className="hover:text-white transition-colors">ביטוח דירה</Link></li>
              <li><Link href="/services#health" className="hover:text-white transition-colors">ביטוח בריאות</Link></li>
              <li><Link href="/services#pension" className="hover:text-white transition-colors">פנסיה וחיסכון</Link></li>
              <li><Link href="/services#mortgage" className="hover:text-white transition-colors">משכנתאות</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">קישורים מהירים</h4>
            <ul className="space-y-2 text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">דף הבית</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">אודות</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">צור קשר</Link></li>
              <li><Link href="/personal-area" className="hover:text-white transition-colors">אזור אישי</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">צור קשר</h4>
            <ul className="space-y-3 text-gray-300">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-secondary shrink-0" />
                <a href="tel:0523097444" className="hover:text-white transition-colors">052-309-7444</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-secondary shrink-0" />
                <a href="mailto:shmulik@amitim.info" className="hover:text-white transition-colors">shmulik@amitim.info</a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-secondary shrink-0 mt-1" />
                <span>המלאכה 10, רעננה</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} SEELD פיננסים. כל הזכויות שמורות.</p>
          <p className="mt-2">שמוליק מרציאנו - סוכן ביטוח מורשה</p>
        </div>
      </div>
    </footer>
  );
}
