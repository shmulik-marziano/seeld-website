import { User, FileText, Search, Settings } from 'lucide-react';
import Link from 'next/link';

const actions = [
  {
    icon: User,
    label: 'להתחבר לאזור האישי',
    href: '/personal-area',
  },
  {
    icon: FileText,
    label: 'להגיש תביעה',
    href: '/contact?subject=claim',
  },
  {
    icon: Search,
    label: 'לברר סטטוס תביעה',
    href: '/contact?subject=status',
  },
  {
    icon: Settings,
    label: 'לעדכן פרטים',
    href: '/contact?subject=update',
  },
];

export default function QuickActions() {
  return (
    <section className="bg-primary-light py-8 -mt-8 relative z-10">
      <div className="container">
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <h2 className="text-xl md:text-2xl font-semibold text-center mb-6">מה רצית לעשות היום?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {actions.map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-primary-light transition-colors group"
              >
                <div className="w-14 h-14 md:w-16 md:h-16 bg-primary-light group-hover:bg-white rounded-xl flex items-center justify-center transition-colors">
                  <action.icon className="text-primary" size={28} />
                </div>
                <span className="text-sm md:text-base font-medium text-center">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
