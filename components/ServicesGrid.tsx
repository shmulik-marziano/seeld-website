import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Car, 
  Home, 
  Heart, 
  Shield, 
  Plane, 
  PiggyBank, 
  Building2, 
  Briefcase,
  ArrowLeft
} from 'lucide-react';

const services = [
  {
    icon: Car,
    title: 'ביטוח רכב',
    description: 'חובה, מקיף וצד ג\' במחירים הטובים ביותר',
    color: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    icon: Home,
    title: 'ביטוח דירה',
    description: 'הגנה מלאה על הבית והתכולה שלך',
    color: 'bg-green-50',
    iconColor: 'text-green-600',
  },
  {
    icon: Heart,
    title: 'ביטוח בריאות',
    description: 'כיסוי מורחב להוצאות רפואיות',
    color: 'bg-red-50',
    iconColor: 'text-red-600',
  },
  {
    icon: Shield,
    title: 'ביטוח חיים',
    description: 'ביטחון כלכלי למשפחה שלך',
    color: 'bg-purple-50',
    iconColor: 'text-purple-600',
  },
  {
    icon: Plane,
    title: 'ביטוח נסיעות',
    description: 'טסים בראש שקט עם כיסוי מלא',
    color: 'bg-cyan-50',
    iconColor: 'text-cyan-600',
  },
  {
    icon: PiggyBank,
    title: 'פנסיה וחיסכון',
    description: 'ניהול וייעוץ לעתיד שלך',
    color: 'bg-yellow-50',
    iconColor: 'text-yellow-600',
  },
  {
    icon: Building2,
    title: 'משכנתאות',
    description: 'ייעוץ ומחזור בתנאים הטובים ביותר',
    color: 'bg-orange-50',
    iconColor: 'text-orange-600',
  },
  {
    icon: Briefcase,
    title: 'ביטוח עסקי',
    description: 'הגנה מקיפה לעסק שלך',
    color: 'bg-indigo-50',
    iconColor: 'text-indigo-600',
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-16 md:py-24 bg-background-alt">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">השירותים שלנו</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            כל הביטוחים והשירותים הפיננסיים במקום אחד, עם ליווי אישי וזמינות מלאה
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-lg transition-shadow border-0 overflow-hidden"
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <service.icon className={service.iconColor} size={28} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-muted text-sm mb-4">{service.description}</p>
                <Link 
                  href={`/services#${service.title.replace(/\s/g, '-')}`}
                  className="inline-flex items-center text-primary font-medium text-sm group-hover:underline"
                >
                  לפרטים נוספים
                  <ArrowLeft className="mr-1" size={16} />
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services">
            <Button size="lg" className="bg-primary hover:bg-primary-dark text-white">
              לכל השירותים שלנו
              <ArrowLeft className="mr-2" size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
