'use client';

import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Calendar, Award, Users, TrendingUp } from 'lucide-react';

export default function HistoryPage() {
  const { language } = useLanguage();

  const content = {
    ka: {
      title: 'ისტორია',
      subtitle: 'ჩვენი მოგზაურობა და მიღწევები წლების განმავლობაში',
      timeline: [
        {
          year: '2008',
          title: 'დაარსება',
          description: 'Credit Expert-ი დაარსდა თბილისში, როგორც პროფესიონალური დავალიანების დაბრუნების კომპანია.'
        },
        {
          year: '2010',
          title: 'გაფართოება',
          description: 'გავხსენით ახალი ოფისი და გავზარდეთ ჩვენი გუნდი 20 პროფესიონალამდე.'
        },
        {
          year: '2013',
          title: 'საერთაშორისო აღიარება',
          description: 'მივიღეთ ISO 9001 სერტიფიკატი და დავიწყეთ თანამშრომლობა ევროპულ პარტნიორებთან.'
        },
        {
          year: '2015',
          title: 'ციფრული ტრანსფორმაცია',
          description: 'დავნერგეთ თანამედროვე ტექნოლოგიები და ონლაინ პლატფორმა კლიენტებისთვის.'
        },
        {
          year: '2018',
          title: '10 წლის იუბილე',
          description: 'აღვნიშნეთ 10 წლის წარმატებული მუშაობა 3000+ დაბრუნებული საქმით.'
        },
        {
          year: '2020',
          title: 'ახალი სერვისები',
          description: 'გავაფართოეთ ჩვენი სერვისები და დავამატეთ ფინანსური რეკონსტრუქცია.'
        },
        {
          year: '2023',
          title: 'ინდუსტრიის ლიდერი',
          description: 'გავხდით საქართველოს წამყვანი დავალიანების დაბრუნების კომპანია.'
        },
        {
          year: '2024',
          title: 'მომავალი',
          description: 'განვაგრძობთ ინოვაციებს და ვაფართოვებთ ჩვენს მომსახურებას რეგიონში.'
        }
      ],
      achievements: 'მიღწევები',
      stats: [
        { number: '15+', label: 'წლიანი გამოცდილება' },
        { number: '5000+', label: 'დახურული საქმე' },
        { number: '€50M+', label: 'დაბრუნებული თანხა' },
        { number: '98%', label: 'წარმატების მაჩვენებელი' }
      ]
    },
    en: {
      title: 'History',
      subtitle: 'Our journey and achievements over the years',
      timeline: [
        {
          year: '2008',
          title: 'Foundation',
          description: 'Credit Expert was founded in Tbilisi as a professional debt recovery company.'
        },
        {
          year: '2010',
          title: 'Expansion',
          description: 'Opened a new office and grew our team to 20 professionals.'
        },
        {
          year: '2013',
          title: 'International Recognition',
          description: 'Received ISO 9001 certification and started cooperation with European partners.'
        },
        {
          year: '2015',
          title: 'Digital Transformation',
          description: 'Implemented modern technologies and online platform for clients.'
        },
        {
          year: '2018',
          title: '10th Anniversary',
          description: 'Celebrated 10 years of successful operation with 3000+ recovered cases.'
        },
        {
          year: '2020',
          title: 'New Services',
          description: 'Expanded our services to include financial restructuring.'
        },
        {
          year: '2023',
          title: 'Industry Leader',
          description: 'Became Georgia\'s leading debt recovery company.'
        },
        {
          year: '2024',
          title: 'Future',
          description: 'Continuing to innovate and expand our services in the region.'
        }
      ],
      achievements: 'Achievements',
      stats: [
        { number: '15+', label: 'Years of Experience' },
        { number: '5000+', label: 'Cases Solved' },
        { number: '€50M+', label: 'Funds Recovered' },
        { number: '98%', label: 'Success Rate' }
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

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            {t.achievements}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {t.stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-blue-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {t.timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Year circle */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                      {item.year}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`ml-24 md:ml-0 md:w-1/2 ${
                      index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'
                    }`}
                  >
                    <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
