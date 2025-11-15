'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Briefcase, MapPin, Clock, Euro, CheckCircle } from 'lucide-react';

export default function VacanciesPage() {
  const { language } = useLanguage();

  const content = {
    ka: {
      title: 'ვაკანსიები',
      subtitle: 'შემოგვიერთდი ჩვენს გუნდს',
      intro: 'Credit Expert-ში ჩვენ ვეძებთ ტალანტურ პროფესიონალებს, რომლებსაც აქვთ ვნება ფინანსებისა და სამართლის მიმართ. ჩვენ ვთავაზობთ დინამიურ სამუშაო გარემოს, კარიერული ზრდის შესაძლებლობებს და კონკურენტუნარიან კომპენსაციას.',
      openPositions: 'ღია პოზიციები',
      noCurrent: 'ამჟამად ღია პოზიციები არ არის',
      benefits: 'ბენეფიტები',
      perks: [
        {
          title: 'კონკურენტუნარიანი ხელფასი',
          description: 'ბაზრის სტანდარტებზე მაღალი ხელფასი და ბონუსები'
        },
        {
          title: 'პროფესიული განვითარება',
          description: 'ტრენინგები, სერტიფიკაცია და კარიერული ზრდა'
        },
        {
          title: 'ჯანმრთელობის დაზღვევა',
          description: 'სრული ჯანმრთელობის დაზღვევის პაკეტი'
        },
        {
          title: 'მოქნილი გრაფიკი',
          description: 'მოქნილი სამუშაო საათები და დისტანციური მუშაობის შესაძლებლობა'
        },
        {
          title: 'თანამშრომლობითი გარემო',
          description: 'ინოვაციური და მხარდამჭერი გუნდური კულტურა'
        },
        {
          title: 'ოფისის ლოკაცია',
          description: 'თანამედროვე ოფისი თბილისის ცენტრში'
        }
      ],
      howToApply: 'როგორ მოვაწყოთ განაცხადი',
      applyText: 'გაგზავნეთ თქვენი CV და სამოტივაციო წერილი მისამართზე: careers@creditexpert.ge'
    },
    en: {
      title: 'Vacancies',
      subtitle: 'Join our team',
      intro: 'At Credit Expert, we are looking for talented professionals with a passion for finance and law. We offer a dynamic work environment, career growth opportunities, and competitive compensation.',
      openPositions: 'Open Positions',
      noCurrent: 'No open positions currently available',
      benefits: 'Benefits',
      perks: [
        {
          title: 'Competitive Salary',
          description: 'Above-market salary and performance bonuses'
        },
        {
          title: 'Professional Development',
          description: 'Training, certification, and career growth'
        },
        {
          title: 'Health Insurance',
          description: 'Comprehensive health insurance package'
        },
        {
          title: 'Flexible Schedule',
          description: 'Flexible working hours and remote work options'
        },
        {
          title: 'Collaborative Environment',
          description: 'Innovative and supportive team culture'
        },
        {
          title: 'Office Location',
          description: 'Modern office in central Tbilisi'
        }
      ],
      howToApply: 'How to Apply',
      applyText: 'Send your CV and cover letter to: careers@creditexpert.ge'
    }
  };

  const t = content[language];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h1>
            <p className="text-xl text-blue-100">{t.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg text-gray-600 leading-relaxed">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.benefits}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.perks.map((perk, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{perk.title}</h3>
                <p className="text-gray-600">{perk.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.openPositions}
          </h2>

          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-8">
              <Briefcase className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <p className="text-lg text-gray-600">{t.noCurrent}</p>
            </div>
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">{t.howToApply}</h2>
          <p className="text-xl text-blue-100">{t.applyText}</p>
        </div>
      </section>
    </div>
  );
}
