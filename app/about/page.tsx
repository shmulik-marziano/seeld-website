import { Metadata } from 'next';
import { Shield, Award, HeadphonesIcon, Target, Users, Heart } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import CTABanner from '@/components/CTABanner';

export const metadata: Metadata = {
  title: 'אודות | SEELD פיננסים',
  description: 'הכירו את שמוליק מרציאנו וסוכנות SEELD פיננסים - סוכנות ביטוח ופיננסים עם גישה אישית.',
};

const values = [
  {
    icon: Shield,
    title: 'יושרה',
    description: 'שקיפות מלאה, בלי אותיות קטנות. מה שאנחנו אומרים - זה מה שאתה מקבל.',
  },
  {
    icon: Award,
    title: 'מקצועיות',
    description: 'ידע מעמיק והתעדכנות שוטפת. תמיד נמצא לך את הפתרון הטוב ביותר.',
  },
  {
    icon: HeadphonesIcon,
    title: 'זמינות',
    description: 'כשאתה צריך אותנו, אנחנו כאן. גם בוואטסאפ, גם בטלפון, גם פנים אל פנים.',
  },
];

const stats = [
  { number: '10+', label: 'שנות ניסיון' },
  { number: '500+', label: 'לקוחות מרוצים' },
  { number: '15+', label: 'חברות ביטוח' },
  { number: '24/7', label: 'זמינות' },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-bl from-primary to-primary-dark py-16 md:py-20">
        <div className="container">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">אודות SEELD</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            סוכנות ביטוח ופיננסים עם גישה אישית - כי אתה לא סתם עוד מספר
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image Placeholder */}
            <div className="bg-gradient-to-br from-primary-light to-secondary-light rounded-2xl aspect-square flex items-center justify-center">
              <div className="text-center">
                <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Users className="text-primary" size={64} />
                </div>
                <p className="text-muted">תמונה תתווסף בקרוב</p>
              </div>
            </div>

            {/* Text */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">שמוליק מרציאנו</h2>
              <h3 className="text-xl text-primary font-semibold mb-4">סוכן ביטוח מורשה ומייסד SEELD פיננסים</h3>
              
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  אחרי שנים בתחום המכירות, הבנתי שהדבר החשוב ביותר בעסקים הוא היחס האישי. 
                  כשהחלטתי להיכנס לעולם הביטוח והפיננסים, ידעתי שאני רוצה לעשות את זה אחרת.
                </p>
                <p>
                  ב-SEELD אנחנו לא מתייחסים אליך כאל עוד לקוח ברשימה. אנחנו לומדים להכיר אותך, 
                  את המשפחה שלך, את הצרכים והחלומות שלך - ומתאימים לך את הפתרון הביטוחי והפיננסי 
                  המושלם.
                </p>
                <p>
                  אני מאמין שכל אדם צריך לקבל את אותה רמת שירות שמקבלים לקוחות הפרימיום 
                  בחברות הגדולות. וזה בדיוק מה שאנחנו נותנים - ליווי אישי, מקצועי, וזמין.
                </p>
              </div>

              <div className="mt-8">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary-dark text-white">
                    בואו נדבר
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-background-alt">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">הערכים שלנו</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div 
                key={value.title}
                className="text-center p-8 rounded-2xl bg-white border border-border hover:border-primary hover:shadow-lg transition-all"
              >
                <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="text-primary" size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                <p className="text-muted leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-12 md:py-16 bg-primary-light">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center">
            <Target className="text-primary mx-auto mb-6" size={48} />
            <h2 className="text-2xl md:text-3xl font-bold mb-6">המשימה שלנו</h2>
            <p className="text-lg text-muted leading-relaxed">
              להנגיש לכל אדם שירות ביטוחי ופיננסי מקצועי, אישי וזמין. 
              אנחנו מאמינים שכל אחד ראוי לקבל את הייעוץ הטוב ביותר, 
              ללא תלות בגודל הפוליסה או גובה ההשקעה.
            </p>
          </div>
        </div>
      </section>

      <CTABanner />
    </>
  );
}
