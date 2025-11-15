'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { User, Linkedin, Mail } from 'lucide-react';

export default function OwnersPage() {
  const { language } = useLanguage();

  const content = {
    ka: {
      title: 'მფლობელები',
      subtitle: 'გაიცანით ჩვენი ხელმძღვანელობა',
      leadership: [
        {
          name: 'გიორგი მეშველიანი',
          position: 'დამფუძნებელი და აღმასრულებელი დირექტორი',
          bio: '20 წლიანი გამოცდილება ფინანსურ სექტორში. წინათ იმუშავა საქართველოს ეროვნულ ბანკში და წამყვან საინვესტიციო კომპანიებში.',
          education: 'ბიზნესის ადმინისტრირება, ლონდონის სკოლა ეკონომიკისა'
        },
        {
          name: 'ნინო ქავთარაძე',
          position: 'თანადამფუძნებელი და ოპერაციების დირექტორი',
          bio: 'ექსპერტი საერთაშორისო სამართალში და დავალიანების აღდგენაში. 15 წლიანი გამოცდილება იურიდიულ პრაქტიკაში.',
          education: 'სამართალი, თბილისის სახელმწიფო უნივერსიტეტი; LLM, ჰარვარდის სამართლის სკოლა'
        },
        {
          name: 'დავით ბერიძე',
          position: 'ფინანსური დირექტორი',
          bio: 'სპეციალისტი კორპორატიულ ფინანსებსა და რისკების მენეჯმენტში. აქვს გამოცდილება Big Four კონსულტინგში.',
          education: 'ფინანსები და ბუღალტერია, საქართველოს ტექნიკური უნივერსიტეტი'
        },
        {
          name: 'თამარ გელოვანი',
          position: 'იურიდიული დირექტორი',
          bio: 'სპეციალისტი სამოქალაქო სამართალში და აღსრულების პროცედურებში. წარმატებით გაატარა 500+ სასამართლო საქმე.',
          education: 'სამართალი, თბილისის სახელმწიფო უნივერსიტეტი'
        }
      ],
      vision: 'ხედვა',
      visionText: 'ჩვენი ხედვაა გავხდეთ საქართველოსა და რეგიონის წამყვანი დავალიანების დაბრუნების კომპანია, რომელიც ცნობილია თავისი პროფესიონალიზმით, ეთიკური სტანდარტებით და კლიენტზე ორიენტირებული მიდგომით.',
      values: 'ღირებულებები',
      coreValues: [
        {
          title: 'პროფესიონალიზმი',
          description: 'ჩვენ ვინარჩუნებთ უმაღლეს პროფესიულ სტანდარტებს'
        },
        {
          title: 'ეთიკა',
          description: 'მოქმედება ეთიკური პრინციპებისა და ინტეგრაციის შესაბამისად'
        },
        {
          title: 'შედეგები',
          description: 'ფოკუსირება კლიენტებისთვის საუკეთესო შედეგების მიღწევაზე'
        },
        {
          title: 'ინოვაცია',
          description: 'მუდმივი განვითარება და ინოვაციური გადაწყვეტილებები'
        }
      ]
    },
    en: {
      title: 'Owners',
      subtitle: 'Meet our leadership',
      leadership: [
        {
          name: 'Giorgi Meshveliani',
          position: 'Founder & CEO',
          bio: '20 years of experience in the financial sector. Previously worked at the National Bank of Georgia and leading investment companies.',
          education: 'Business Administration, London School of Economics'
        },
        {
          name: 'Nino Kavtaradze',
          position: 'Co-Founder & COO',
          bio: 'Expert in international law and debt recovery. 15 years of experience in legal practice.',
          education: 'Law, Tbilisi State University; LLM, Harvard Law School'
        },
        {
          name: 'Davit Beridze',
          position: 'CFO',
          bio: 'Specialist in corporate finance and risk management. Has experience with Big Four consulting.',
          education: 'Finance & Accounting, Georgian Technical University'
        },
        {
          name: 'Tamar Gelovani',
          position: 'Legal Director',
          bio: 'Specialist in civil law and enforcement procedures. Successfully handled 500+ court cases.',
          education: 'Law, Tbilisi State University'
        }
      ],
      vision: 'Vision',
      visionText: 'Our vision is to become the leading debt recovery company in Georgia and the region, known for our professionalism, ethical standards, and client-oriented approach.',
      values: 'Values',
      coreValues: [
        {
          title: 'Professionalism',
          description: 'We maintain the highest professional standards'
        },
        {
          title: 'Ethics',
          description: 'Acting according to ethical principles and integrity'
        },
        {
          title: 'Results',
          description: 'Focus on achieving the best outcomes for clients'
        },
        {
          title: 'Innovation',
          description: 'Continuous development and innovative solutions'
        }
      ]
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

      {/* Leadership Team */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {t.leadership.map((leader, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900">{leader.name}</h3>
                    <p className="text-blue-600 font-medium">{leader.position}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-3">{leader.bio}</p>
                <p className="text-sm text-gray-500 italic">{leader.education}</p>
                <div className="flex space-x-4 mt-4">
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-700 transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-6">
            {t.vision}
          </h2>
          <p className="text-lg text-gray-600 text-center leading-relaxed">
            {t.visionText}
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.values}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.coreValues.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg text-center"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
