import { Metadata } from 'next';
import { Lock, Bell, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export const metadata: Metadata = {
  title: 'אזור אישי | SEELD פיננסים',
  description: 'אזור אישי ללקוחות SEELD פיננסים - בקרוב!',
};

export default function PersonalAreaPage() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center py-16 md:py-24">
      <div className="container">
        <div className="max-w-xl mx-auto text-center">
          <div className="w-20 h-20 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-8">
            <Lock className="text-primary" size={40} />
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4">אזור אישי - בקרוב!</h1>
          
          <p className="text-lg text-muted mb-8 leading-relaxed">
            אנחנו עובדים על אזור אישי חדש שיאפשר לך לצפות בפוליסות, 
            להגיש תביעות ולעקוב אחר הסטטוס - הכל במקום אחד.
          </p>

          <div className="bg-background-alt rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-4 justify-center">
              <Bell className="text-primary" size={24} />
              <h3 className="font-semibold">רוצה לשמוע כשזה מוכן?</h3>
            </div>
            <form className="flex gap-2 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="הכנס אימייל" 
                className="text-right flex-1"
              />
              <Button type="submit" className="bg-primary hover:bg-primary-dark text-white shrink-0">
                עדכנו אותי
              </Button>
            </form>
          </div>

          <p className="text-muted mb-6">בינתיים, אתה מוזמן ליצור איתנו קשר:</p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/contact">
              <Button variant="outline" className="border-primary text-primary hover:bg-primary-light">
                צור קשר
                <ArrowLeft className="mr-2" size={18} />
              </Button>
            </Link>
            <a href="tel:0523097444">
              <Button className="bg-primary hover:bg-primary-dark text-white">
                052-309-7444
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
