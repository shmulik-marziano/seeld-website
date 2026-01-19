'use client';

import { useState } from 'react';
import { Metadata } from 'next';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';

const contactInfo = [
  {
    icon: Phone,
    label: 'טלפון',
    value: '052-309-7444',
    href: 'tel:0523097444',
  },
  {
    icon: Mail,
    label: 'אימייל',
    value: 'shmulik@amitim.info',
    href: 'mailto:shmulik@amitim.info',
  },
  {
    icon: MapPin,
    label: 'כתובת',
    value: 'המלאכה 10, רעננה',
    href: 'https://maps.google.com/?q=המלאכה 10 רעננה',
  },
  {
    icon: Clock,
    label: 'שעות פעילות',
    value: 'א\'-ה\' 09:00-18:00',
    href: null,
  },
];

const subjects = [
  'ביטוח רכב',
  'ביטוח דירה',
  'ביטוח בריאות',
  'ביטוח חיים',
  'ביטוח נסיעות',
  'פנסיה וחיסכון',
  'משכנתא',
  'בדיקה פיננסית',
  'אחר',
];

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setIsLoading(false);
    setIsSubmitted(true);
  };

  return (
    <>
      {/* Header */}
      <section className="bg-gradient-to-bl from-primary to-primary-dark py-16 md:py-20">
        <div className="container">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">צור קשר</h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            נשמח לשמוע ממך! השאירו פרטים ונחזור אליכם בהקדם
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-2xl font-bold mb-6">השאירו פרטים</h2>
              
              {isSubmitted ? (
                <Card className="border-secondary">
                  <CardContent className="p-8 text-center">
                    <CheckCircle className="text-secondary mx-auto mb-4" size={64} />
                    <h3 className="text-xl font-semibold mb-2">תודה רבה!</h3>
                    <p className="text-muted">
                      קיבלנו את הפנייה שלך ונחזור אליך בהקדם האפשרי.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">שם מלא *</Label>
                      <Input 
                        id="name" 
                        name="name" 
                        required 
                        placeholder="ישראל ישראלי"
                        className="text-right"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">טלפון *</Label>
                      <Input 
                        id="phone" 
                        name="phone" 
                        type="tel" 
                        required 
                        placeholder="050-000-0000"
                        className="text-right"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">אימייל</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="your@email.com"
                      className="text-right"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject">נושא הפנייה</Label>
                    <select 
                      id="subject" 
                      name="subject"
                      className="w-full h-10 px-3 py-2 text-right bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="">בחר נושא...</option>
                      {subjects.map((subject) => (
                        <option key={subject} value={subject}>{subject}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">הודעה</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      rows={5}
                      placeholder="איך נוכל לעזור לך?"
                      className="text-right resize-none"
                    />
                  </div>

                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-primary hover:bg-primary-dark text-white"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      'שולח...'
                    ) : (
                      <>
                        שלח פנייה
                        <Send className="mr-2" size={18} />
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-2xl font-bold mb-6">פרטי התקשרות</h2>
              
              <div className="space-y-4 mb-8">
                {contactInfo.map((info) => (
                  <Card key={info.label} className="hover:border-primary transition-colors">
                    <CardContent className="p-4">
                      {info.href ? (
                        <a 
                          href={info.href}
                          target={info.href.startsWith('http') ? '_blank' : undefined}
                          rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className="flex items-center gap-4 hover:text-primary transition-colors"
                        >
                          <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center shrink-0">
                            <info.icon className="text-primary" size={24} />
                          </div>
                          <div>
                            <div className="text-sm text-muted">{info.label}</div>
                            <div className="font-medium">{info.value}</div>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 bg-primary-light rounded-xl flex items-center justify-center shrink-0">
                            <info.icon className="text-primary" size={24} />
                          </div>
                          <div>
                            <div className="text-sm text-muted">{info.label}</div>
                            <div className="font-medium">{info.value}</div>
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="bg-gray-100 rounded-xl aspect-video flex items-center justify-center">
                <div className="text-center text-muted">
                  <MapPin size={48} className="mx-auto mb-2 text-gray-400" />
                  <p>המלאכה 10, רעננה</p>
                  <a 
                    href="https://maps.google.com/?q=המלאכה 10 רעננה"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline text-sm"
                  >
                    פתח במפות גוגל
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
