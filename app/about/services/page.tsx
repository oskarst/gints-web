'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Scale,
  Calculator,
  TrendingUp,
  FileCheck,
  Gavel,
  FileSearch,
  UserCheck,
  ShieldCheck,
  Briefcase
} from 'lucide-react';

export default function ServicesPage() {
  const { language } = useLanguage();

  const content = {
    ka: {
      title: 'მომსახურებები',
      subtitle: 'ყოვლისმომცველი სერვისები დავალიანების დაბრუნებისთვის',
      services: [
        {
          title: 'იურიდიული დავალიანების შეგროვება',
          description: 'სრული იურიდიული მხარდაჭერა დავალიანების დაბრუნებისთვის სასამართლო პროცესებისა და მოლაპარაკებების საშუალებით.',
          features: ['სასამართლო წარმომადგენლობა', 'მოლაპარაკება', 'სამართლებრივი კონსულტაცია']
        },
        {
          title: 'დავალიანების პორტფელის შესყიდვა',
          description: 'არამუშავი დავალიანების პორტფელების შესყიდვა ბიზნესებისა და ფინანსური ინსტიტუტებისგან.',
          features: ['პორტფელის შეფასება', 'სამართლიანი ფასი', 'სწრაფი გარიგება']
        },
        {
          title: 'აქტივების დაბრუნება',
          description: 'სპეციალიზებული სერვისები აქტივების მოძებნისა და დაბრუნებისთვის გადახდაზე უარის მთქმელი მხარეებისგან.',
          features: ['აქტივების მოძებნა', 'სასამართლო პროცესები', 'აღსრულების მხარდაჭერა']
        },
        {
          title: 'კორპორატიული სერვისები',
          description: 'დავალიანების მართვის სერვისები კორპორატიული კლიენტებისთვის.',
          features: ['დავალიანების აუდიტი', 'რისკის შეფასება', 'სტრატეგია']
        },
        {
          title: 'ფინანსური რეკონსტრუქცია',
          description: 'დახმარება ფინანსური რეკონსტრუქციისა და რესტრუქტურიზაციის პროცესებში.',
          features: ['რეკონსტრუქციის გეგმა', 'კრედიტორებთან მოლაპარაკება', 'აღდგენის სტრატეგია']
        },
        {
          title: 'due diligence',
          description: 'სრული საკრედიტო და ფინანსური გადამოწმება ბიზნეს პარტნიორებისთვის.',
          features: ['ფინანსური ანალიზი', 'რისკის შეფასება', 'ანგარიში']
        }
      ],
      approach: 'ჩვენი მიდგომა',
      approachText: 'ჩვენ ვიყენებთ კომბინირებულ მიდგომას, რომელიც აერთიანებს იურიდიულ ექსპერტიზას, ფინანსურ ანალიტიკას და მოლაპარაკების უნარს. ჩვენი გუნდი მუშაობს მჭიდროდ თითოეულ კლიენტთან, რათა შეიმუშაოს მორგებული სტრატეგია, რომელიც მაქსიმალურად შეესაბამება მათ სპეციფიკურ საჭიროებებს.',
      whyChoose: 'რატომ ჩვენ?',
      reasons: [
        {
          title: 'გამოცდილება',
          description: '15+ წლიანი გამოცდილება დავალიანების დაბრუნების სფეროში'
        },
        {
          title: 'პროფესიონალიზმი',
          description: 'კვალიფიციური იურისტები და ფინანსური ექსპერტები'
        },
        {
          title: 'შედეგები',
          description: '98% წარმატების მაჩვენებელი დავალიანების დაბრუნებაში'
        },
        {
          title: 'უსაფრთხოება',
          description: 'სრული კონფიდენციალურობა და მონაცემთა დაცვა'
        }
      ]
    },
    en: {
      title: 'Services',
      subtitle: 'Comprehensive services for debt recovery',
      services: [
        {
          title: 'Legal Debt Collection',
          description: 'Full legal support for debt recovery through court proceedings and negotiations.',
          features: ['Court representation', 'Negotiation', 'Legal consultation']
        },
        {
          title: 'Debt Portfolio Purchase',
          description: 'Purchasing non-performing debt portfolios from businesses and financial institutions.',
          features: ['Portfolio evaluation', 'Fair pricing', 'Quick transaction']
        },
        {
          title: 'Asset Recovery',
          description: 'Specialized services for locating and recovering assets from defaulting parties.',
          features: ['Asset tracing', 'Court proceedings', 'Enforcement support']
        },
        {
          title: 'Corporate Services',
          description: 'Debt management services for corporate clients.',
          features: ['Debt audit', 'Risk assessment', 'Strategy development']
        },
        {
          title: 'Financial Restructuring',
          description: 'Assistance with financial reconstruction and restructuring processes.',
          features: ['Restructuring plan', 'Creditor negotiations', 'Recovery strategy']
        },
        {
          title: 'Due Diligence',
          description: 'Comprehensive credit and financial verification for business partners.',
          features: ['Financial analysis', 'Risk assessment', 'Detailed reporting']
        }
      ],
      approach: 'Our Approach',
      approachText: 'We use a combined approach that integrates legal expertise, financial analytics, and negotiation skills. Our team works closely with each client to develop a tailored strategy that best meets their specific needs.',
      whyChoose: 'Why Choose Us?',
      reasons: [
        {
          title: 'Experience',
          description: '15+ years of experience in debt recovery'
        },
        {
          title: 'Professionalism',
          description: 'Qualified lawyers and financial experts'
        },
        {
          title: 'Results',
          description: '98% success rate in debt recovery'
        },
        {
          title: 'Security',
          description: 'Complete confidentiality and data protection'
        }
      ]
    }
  };

  const t = content[language];

  const icons = [Scale, Calculator, TrendingUp, FileCheck, Gavel, FileSearch];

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

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {t.services.map((service, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <Icon className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            {t.approach}
          </h2>
          <p className="text-lg text-gray-600 text-center leading-relaxed">
            {t.approachText}
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.whyChoose}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.reasons.map((reason, index) => {
              const icons = [Briefcase, UserCheck, TrendingUp, ShieldCheck];
              const Icon = icons[index];
              return (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{reason.title}</h3>
                  <p className="text-gray-600">{reason.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
