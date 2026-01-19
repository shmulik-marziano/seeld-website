import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Shield, Users, Clock } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-bl from-primary via-primary to-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-64 h-64 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container relative py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            הביטחון הפיננסי שלך
            <br />
            מתחיל כאן
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
            ליווי אישי בביטוח, פנסיה וחיסכון - כי אתה לא סתם עוד מספר.
            <br />
            שמוליק מרציאנו, סוכן ביטוח מורשה, לשירותך.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact">
              <Button size="lg" className="bg-white text-primary hover:bg-gray-100 font-semibold text-lg px-8">
                לייעוץ חינם
                <ArrowLeft className="mr-2" size={20} />
              </Button>
            </Link>
            <Link href="/services">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-semibold text-lg px-8">
                לכל השירותים
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-16 max-w-2xl">
          <div className="text-center">
            <div className="bg-white/20 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <Shield className="text-white" size={24} />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white">10+</div>
            <div className="text-white/80 text-sm md:text-base">שנות ניסיון</div>
          </div>
          <div className="text-center">
            <div className="bg-white/20 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <Users className="text-white" size={24} />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white">500+</div>
            <div className="text-white/80 text-sm md:text-base">לקוחות מרוצים</div>
          </div>
          <div className="text-center">
            <div className="bg-white/20 rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-2 md:mb-3">
              <Clock className="text-white" size={24} />
            </div>
            <div className="text-2xl md:text-3xl font-bold text-white">24/7</div>
            <div className="text-white/80 text-sm md:text-base">זמינות</div>
          </div>
        </div>
      </div>
    </section>
  );
}
