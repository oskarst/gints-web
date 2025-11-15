'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Scale, Heart, Users, FileCheck, Eye } from 'lucide-react';

export default function CodeOfEthicsPage() {
  const { language } = useLanguage();

  const content = {
    ka: {
      title: 'ეთიკის კოდექსი',
      subtitle: 'ჩვენი ღირებულებები და პრინციპები',
      intro: 'Credit Expert-ში ჩვენ ვიცავთ უმაღლეს ეთიკურ სტანდარტებს ჩვენს ყველა საქმიანობაში. ეს ეთიკის კოდექსი განსაზღვრავს ჩვენს ვალდებულებებს კლიენტების, თანამშრომლებისა და საზოგადოების მიმართ.',
      principles: 'ძირითადი პრინციპები',
      sections: [
        {
          title: 'ინტეგრაცია და პატიოსნება',
          description: 'ჩვენ ვმოქმედებთ უმაღლესი პატიოსნებით და გამჭვირვალობით ჩვენს ყველა საქმიანობაში. ჩვენ არასოდეს ვიყენებთ არაკეთილსინდისიერ ან მოტყუებით პრაქტიკებს.',
          items: [
            'პატიოსანი და გამჭვირვალე კომუნიკაცია კლიენტებთან',
            'სრული ინფორმაციის გაზიარება ხარჯებისა და პროცესების შესახებ',
            'პროფესიონალური სტანდარტების დაცვა ყველა ტრანზაქციაში'
          ]
        },
        {
          title: 'კონფიდენციალურობა',
          description: 'ჩვენ ვიცავთ ჩვენი კლიენტების პირად და საქმიან ინფორმაციას აბსოლუტური კონფიდენციალურობით.',
          items: [
            'მონაცემთა დაცვა და კონფიდენციალურობის უზრუნველყოფა',
            'ინფორმაციის გაზიარება მხოლოდ კანონით დადგენილ შემთხვევებში',
            'უსაფრთხო და დაცული სისტემების გამოყენება'
          ]
        },
        {
          title: 'პროფესიონალიზმი',
          description: 'ჩვენი გუნდი ინარჩუნებს უმაღლეს პროფესიულ სტანდარტებს და უწყვეტად აუმჯობესებს უნარებს.',
          items: [
            'რეგულარული ტრენინგი და გადამზადება',
            'სამართლებრივი და ინდუსტრიული სტანდარტების დაცვა',
            'პროფესიონალური განვითარების ხელშეწყობა'
          ]
        },
        {
          title: 'სამართლიანობა',
          description: 'ჩვენ ვემსახურებით ყველა მხარეს სამართლიანად და თანასწორად, დისკრიმინაციის გარეშე.',
          items: [
            'თანასწორი მოპყრობა ყველა კლიენტისა და მოვალის მიმართ',
            'სამართლიანი და გონივრული პრაქტიკები',
            'დისკრიმინაციის ნებისმიერი ფორმის აკრძალვა'
          ]
        },
        {
          title: 'პატივისცემა',
          description: 'ჩვენ ვპატივსცემთ ყველა ადამიანის ღირსებას და უფლებებს.',
          items: [
            'პატივისცემიანი კომუნიკაცია ყველა მხარესთან',
            'ადამიანის უფლებების დაცვა',
            'კულტურული და ინდივიდუალური განსხვავებების პატივისცემა'
          ]
        },
        {
          title: 'სოციალური პასუხისმგებლობა',
          description: 'ჩვენ ვცნობთ ჩვენს პასუხისმგებლობას საზოგადოების წინაშე.',
          items: [
            'ეთიკური საქმიანი პრაქტიკები',
            'გარემოსდაცვითი პასუხისმგებლობა',
            'სოციალური პროექტების მხარდაჭერა'
          ]
        }
      ],
      compliance: 'შესაბამისობა',
      complianceText: 'ყველა თანამშრომელი ვალდებულია დაიცვას ეს ეთიკის კოდექსი. დარღვევის შემთხვევაში შესაძლებელია დისციპლინური ზომების მიღება. ჩვენ აქტიურად ვუზრუნველყოფთ ამ სტანდარტების დაცვას და რეგულარულად ვაწარმოებთ ტრენინგებს.'
    },
    en: {
      title: 'Code of Ethics',
      subtitle: 'Our values and principles',
      intro: 'At Credit Expert, we uphold the highest ethical standards in all our activities. This Code of Ethics defines our commitments to clients, employees, and society.',
      principles: 'Core Principles',
      sections: [
        {
          title: 'Integrity and Honesty',
          description: 'We act with the highest integrity and transparency in all our activities. We never use dishonest or deceptive practices.',
          items: [
            'Honest and transparent communication with clients',
            'Full disclosure of costs and processes',
            'Maintaining professional standards in all transactions'
          ]
        },
        {
          title: 'Confidentiality',
          description: 'We protect our clients\' personal and business information with absolute confidentiality.',
          items: [
            'Data protection and confidentiality assurance',
            'Information sharing only in legally mandated cases',
            'Use of secure and protected systems'
          ]
        },
        {
          title: 'Professionalism',
          description: 'Our team maintains the highest professional standards and continuously improves skills.',
          items: [
            'Regular training and retraining',
            'Compliance with legal and industry standards',
            'Promotion of professional development'
          ]
        },
        {
          title: 'Fairness',
          description: 'We serve all parties fairly and equally, without discrimination.',
          items: [
            'Equal treatment of all clients and debtors',
            'Fair and reasonable practices',
            'Prohibition of any form of discrimination'
          ]
        },
        {
          title: 'Respect',
          description: 'We respect the dignity and rights of all people.',
          items: [
            'Respectful communication with all parties',
            'Protection of human rights',
            'Respect for cultural and individual differences'
          ]
        },
        {
          title: 'Social Responsibility',
          description: 'We recognize our responsibility to society.',
          items: [
            'Ethical business practices',
            'Environmental responsibility',
            'Support for social projects'
          ]
        }
      ],
      compliance: 'Compliance',
      complianceText: 'All employees are required to comply with this Code of Ethics. Violations may result in disciplinary action. We actively ensure compliance with these standards and conduct regular training.'
    }
  };

  const t = content[language];

  const icons = [Shield, Scale, Users, Heart, Eye, FileCheck];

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
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-lg text-gray-600 text-center leading-relaxed">
            {t.intro}
          </p>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.principles}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.sections.map((section, index) => {
              const Icon = icons[index];
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">{section.title}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{section.description}</p>
                  <ul className="space-y-2">
                    {section.items.map((item, idx) => (
                      <li key={idx} className="flex items-start text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 mt-2 flex-shrink-0"></div>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            {t.compliance}
          </h2>
          <p className="text-lg text-gray-600 text-center leading-relaxed">
            {t.complianceText}
          </p>
        </div>
      </section>
    </div>
  );
}
