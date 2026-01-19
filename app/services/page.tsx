import { Metadata } from 'next';
import { 
  Car, Home, Heart, Shield, Plane, PiggyBank, 
  Building2, Briefcase, Umbrella, FileCheck,
  Wallet, TrendingUp, ArrowLeft
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import CTABanner from '@/components/CTABanner';

export const metadata: Metadata = {
  title: 'שירותים | SEELD פיננסים',
  description: 'כל שירותי הביטוח והפיננסים במקום אחד: ביטוח רכב, דירה, בריאות, חיים, פנסיה, משכנתאות ועוד.',
};

const serviceCategories = [
  {
    title: 'ביטוח רכוש ועסק',
    services: [
      {
        icon: Car,
        name: 'ביטוח רכב',
        description: 'ביטוח חובה, מקיף וצד ג\'. השוואת מחירים מכל החברות הגדולות. חוסכים לך כסף בלי להתפשר על הכיסוי.',
        color: 'bg-blue-50',
        iconColor: 'text-blue-600',
      },
      {
        icon: Home,
        name: 'ביטוח דירה',
        description: 'הגנה מקיפה על הבית והתכולה מפני נזקי טבע, פריצות, נזקי צנרת ועוד. כולל כיסוי צד ג\'.',
        color: 'bg-green-50',
        iconColor: 'text-green-600',
      },
      {
        icon: Umbrella,
        name: 'ביטוח תכולה לשוכרים',
        description: 'גר בשכירות? הגן על הרכוש שלך עם ביטוח תכולה ייעודי במחירים נגישים.',
        color: 'bg-teal-50',
        iconColor: 'text-teal-600',
      },
      {
        icon: Briefcase,
        name: 'ביטוח עסק',
        description: 'פוליסות מותאמות לעסקים קטנים ובינוניים - אחריות מקצועית, רכוש, אובדן רווחים ועוד.',
        color: 'bg-indigo-50',
        iconColor: 'text-indigo-600',
      },
      {
        icon: FileCheck,
        name: 'ביטוח משכנתא',
        description: 'ביטוח מבנה וביטוח חיים לכיסוי המשכנתא - דרישות הבנק במחיר הטוב ביותר.',
        color: 'bg-amber-50',
        iconColor: 'text-amber-600',
      },
    ],
  },
  {
    title: 'ביטוח בריאות וחיים',
    services: [
      {
        icon: Heart,
        name: 'ביטוח בריאות',
        description: 'כיסוי מורחב להוצאות רפואיות, ניתוחים פרטיים, תרופות מצילות חיים ושירותים רפואיים נוספים.',
        color: 'bg-red-50',
        iconColor: 'text-red-600',
      },
      {
        icon: Shield,
        name: 'ביטוח חיים',
        description: 'הגנה כלכלית למשפחה שלך במקרה של אסון. שקט נפשי שאי אפשר לתת לו מחיר.',
        color: 'bg-purple-50',
        iconColor: 'text-purple-600',
      },
      {
        icon: Heart,
        name: 'ביטוח מחלות קשות',
        description: 'פיצוי כספי חד-פעמי במקרה של אבחון מחלה קשה - מאפשר להתרכז בהחלמה.',
        color: 'bg-pink-50',
        iconColor: 'text-pink-600',
      },
      {
        icon: Heart,
        name: 'ביטוח סיעודי',
        description: 'כיסוי למקרה של צורך בטיפול סיעודי - הגנה על החיסכון שלך ושל המשפחה.',
        color: 'bg-rose-50',
        iconColor: 'text-rose-600',
      },
    ],
  },
  {
    title: 'ביטוח נסיעות',
    services: [
      {
        icon: Plane,
        name: 'ביטוח נסיעות לחו"ל',
        description: 'כיסוי רפואי מקיף, ביטול טיסה, אובדן כבודה, ספורט אתגרי ועוד. טסים בראש שקט.',
        color: 'bg-cyan-50',
        iconColor: 'text-cyan-600',
      },
    ],
  },
  {
    title: 'פנסיה וחיסכון',
    services: [
      {
        icon: PiggyBank,
        name: 'קרן פנסיה',
        description: 'ניהול וייעוץ לקרן הפנסיה שלך. בדיקת דמי ניהול, מסלולי השקעה והתאמה לצרכים שלך.',
        color: 'bg-yellow-50',
        iconColor: 'text-yellow-600',
      },
      {
        icon: Wallet,
        name: 'קופת גמל',
        description: 'חיסכון לטווח ארוך עם הטבות מס. ניהול נכון יכול לחסוך לך עשרות אלפי שקלים.',
        color: 'bg-lime-50',
        iconColor: 'text-lime-600',
      },
      {
        icon: TrendingUp,
        name: 'קרן השתלמות',
        description: 'ניהול קרן השתלמות לשכירים ועצמאים - אחד מאפיקי החיסכון המשתלמים ביותר.',
        color: 'bg-emerald-50',
        iconColor: 'text-emerald-600',
      },
      {
        icon: Shield,
        name: 'ביטוח מנהלים',
        description: 'פוליסת חיסכון לשכירים עם הטבות מס ייחודיות. בדיקה האם מתאים לך.',
        color: 'bg-violet-50',
        iconColor: 'text-violet-600',
      },
    ],
  },
  {
    title: 'משכנתאות והלוואות',
    services: [
      {
        icon: Building2,
        name: 'ייעוץ משכנתא',
        description: 'בחירת המסלול הנכון ומשא ומתן מול הבנקים. יכול לחסוך לך מאות אלפי שקלים.',
        color: 'bg-orange-50',
        iconColor: 'text-orange-600',
      },
      {
        icon: TrendingUp,
        name: 'מחזור משכנתא',
        description: 'בדיקה חינם האם כדאי למחזר את המשכנתא שלך ולחסוך בתשלום החודשי.',
        color: 'bg-amber-50',
        iconColor: 'text-amber-600',
      },
      {
        icon: Wallet,
        name: 'הלוואות',
        description: 'ליווי בקבלת הלוואות בתנאים הטובים ביותר - השוואה בין כל הגופים הפיננסיים.',
        color: 'bg-sky-50',
        iconColor: 'text-sky-600',
      },
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-bl from-primary to-primary-dark py-16 md:py-20">
        <div className="container">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">השירותים שלנו</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            כל הביטוחים והשירותים הפיננסיים במקום אחד, עם ליווי אישי מקצועי
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="py-12 md:py-16">
        <div className="container">
          {serviceCategories.map((category) => (
            <div key={category.title} className="mb-16 last:mb-0">
              <h2 className="text-2xl md:text-3xl font-bold mb-8 pb-4 border-b border-border">
                {category.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service) => (
                  <div 
                    key={service.name}
                    className="bg-white rounded-xl p-6 border border-border hover:border-primary hover:shadow-lg transition-all"
                  >
                    <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-4`}>
                      <service.icon className={service.iconColor} size={28} />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{service.name}</h3>
                    <p className="text-muted leading-relaxed mb-4">{service.description}</p>
                    <Link 
                      href="/contact"
                      className="inline-flex items-center text-primary font-medium hover:underline"
                    >
                      לפרטים נוספים
                      <ArrowLeft className="mr-1" size={16} />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="py-8">
        <div className="container text-center">
          <p className="text-lg text-muted mb-6">לא מצאת את מה שחיפשת? דבר איתנו ונמצא לך את הפתרון המושלם.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary-dark text-white">
              צור קשר עכשיו
              <ArrowLeft className="mr-2" size={18} />
            </Button>
          </Link>
        </div>
      </div>

      <CTABanner />
    </>
  );
}
