import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle } from 'lucide-react';

export default function CTABanner() {
  return (
    <section className="py-16 md:py-20 bg-gradient-to-bl from-primary to-primary-dark">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6">
            רוצה לדעת אם אתה משלם יותר מדי על הביטוחים שלך?
          </h2>
          <p className="text-lg md:text-xl text-white/90 mb-8">
            בדיקה פיננסית חינם - ללא התחייבות
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-8 text-white/90">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-secondary" />
              <span>השוואת מחירים</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-secondary" />
              <span>ללא עלות</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} className="text-secondary" />
              <span>תוך 24 שעות</span>
            </div>
          </div>

          <Link href="/contact">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-secondary/90 text-white font-semibold text-lg px-10 py-6"
            >
              לבדיקה חינם
              <ArrowLeft className="mr-2" size={20} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
