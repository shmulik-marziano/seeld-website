import { UserCheck, Award, HeadphonesIcon } from 'lucide-react';

const reasons = [
  {
    icon: UserCheck,
    title: 'ליווי אישי',
    description: 'לא קול סנטר. אתה מדבר ישירות עם הסוכן שלך, שמכיר אותך ואת הצרכים שלך.',
  },
  {
    icon: Award,
    title: 'מומחיות רחבה',
    description: 'כל סוגי הביטוח והפיננסים במקום אחד. חוסכים לך זמן וכסף עם פתרון כולל.',
  },
  {
    icon: HeadphonesIcon,
    title: 'זמינות מלאה',
    description: 'זמינים בכל שעה, גם בוואטסאפ. כשאתה צריך אותנו, אנחנו כאן.',
  },
];

export default function WhySeeld() {
  return (
    <section className="py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">למה SEELD?</h2>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            כי אנחנו מאמינים שלקוח צריך לקבל יחס אישי, מקצועי, וזמין
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason) => (
            <div 
              key={reason.title} 
              className="text-center p-6 md:p-8 rounded-2xl bg-white border border-border hover:border-primary hover:shadow-lg transition-all"
            >
              <div className="w-16 h-16 bg-primary-light rounded-full flex items-center justify-center mx-auto mb-6">
                <reason.icon className="text-primary" size={32} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{reason.title}</h3>
              <p className="text-muted leading-relaxed">{reason.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
