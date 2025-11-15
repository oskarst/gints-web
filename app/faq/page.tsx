'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQPage() {
  const { language } = useLanguage();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const content = {
    ka: {
      title: 'ხშირად დასმული შეკითხვები',
      subtitle: 'პასუხები თქვენს შეკითხვებზე',
      faqs: [
        {
          question: 'რა არის დავალიანების დაბრუნების პროცესი?',
          answer: 'დავალიანების დაბრუნების პროცესი იწყება თქვენი საქმის შეფასებით. თქვენ წარმოადგენთ საჭირო დოკუმენტაციას, ჩვენი იურისტები აფასებენ საქმეს და აცნობებთ შეთავაზებას 2 სამუშაო დღის განმავლობაში. თანხმობის შემთხვევაში, ჩვენ ვიწყებთ იურიდიულ პროცესს თანხის დაბრუნებისთვის.'
        },
        {
          question: 'რამდენ ხანს გრძელდება დავალიანების დაბრუნება?',
          answer: 'დაბრუნების ვადა დამოკიდებულია საქმის სირთულეზე. უმარტივესი შემთხვევები შეიძლება გადაწყდეს 2-3 თვეში, ხოლო რთული საქმეები შეიძლება გასტანოს 6-12 თვე. ჩვენ რეგულარულად ვაცნობებთ თქვენ პროგრესს.'
        },
        {
          question: 'რა ღირს მომსახურება?',
          answer: 'ჩვენი ანაზღაურება ძირითადად ბაზირდება შედეგზე - ჩვენ ვიღებთ პროცენტს მხოლოდ წარმატებით დაბრუნებული თანხიდან. კონკრეტული პირობები განისაზღვრება თითოეული საქმის ინდივიდუალურად.'
        },
        {
          question: 'რა დოკუმენტაცია მჭირდება?',
          answer: 'საჭიროა ხელშეკრულებები, ინვოისები, მიმოწერა, სასამართლო გადაწყვეტილებები (თუ არის) და ნებისმიერი სხვა დოკუმენტი, რომელიც ადასტურებს დავალიანებას. ჩვენი გუნდი დაგეხმარებათ დოკუმენტაციის მოსამზადებლად.'
        },
        {
          question: 'მუშაობთ თუ არა საერთაშორისო საქმეებზე?',
          answer: 'დიახ, ჩვენ გვაქვს გამოცდილება საერთაშორისო დავალიანების დაბრუნებაში და ვთანამშრომლობთ პარტნიორ კომპანიებთან ევროპასა და სხვა ქვეყნებში.'
        },
        {
          question: 'რამდენად კონფიდენციალურია ჩემი ინფორმაცია?',
          answer: 'ჩვენ ვიცავთ სრულ კონფიდენციალურობას. ყველა თქვენი ინფორმაცია დაცულია და არ გადაეცემა მესამე მხარეს იურიდიული აუცილებლობის გარეშე. ჩვენ ვიცავთ GDPR სტანდარტებს.'
        },
        {
          question: 'შემიძლია თუ არა მივყვე ჩემი საქმის პროგრესს?',
          answer: 'დიახ, ჩვენ გთავაზობთ ონლაინ პლატფორმას, სადაც შეგიძლიათ ნახოთ თქვენი საქმის სტატუსი და ყველა განახლება რეალურ დროში.'
        },
        {
          question: 'რა ხდება, თუ დავალიანება ვერ დაბრუნდება?',
          answer: 'ჩვენ ვიყენებთ ყველა სამართლებრივ საშუალებას დავალიანების დასაბრუნებლად. წარუმატებლობის შემთხვევაში, თქვენ არ გადაიხდით ანაზღაურებას (No Win - No Fee პრინციპი).'
        }
      ]
    },
    en: {
      title: 'Frequently Asked Questions',
      subtitle: 'Answers to your questions',
      faqs: [
        {
          question: 'What is the debt recovery process?',
          answer: 'The debt recovery process begins with an assessment of your case. You submit the required documentation, our lawyers evaluate the case and provide you with a proposal within 2 business days. Upon agreement, we initiate the legal process for debt recovery.'
        },
        {
          question: 'How long does debt recovery take?',
          answer: 'Recovery time depends on the complexity of the case. Simple cases can be resolved in 2-3 months, while complex cases may take 6-12 months. We regularly update you on progress.'
        },
        {
          question: 'What does the service cost?',
          answer: 'Our compensation is primarily results-based - we take a percentage only from successfully recovered funds. Specific terms are determined individually for each case.'
        },
        {
          question: 'What documentation do I need?',
          answer: 'You need contracts, invoices, correspondence, court decisions (if any), and any other documents proving the debt. Our team will help you prepare the documentation.'
        },
        {
          question: 'Do you work on international cases?',
          answer: 'Yes, we have experience in international debt recovery and collaborate with partner companies in Europe and other countries.'
        },
        {
          question: 'How confidential is my information?',
          answer: 'We maintain complete confidentiality. All your information is protected and not shared with third parties without legal necessity. We comply with GDPR standards.'
        },
        {
          question: 'Can I track my case progress?',
          answer: 'Yes, we offer an online platform where you can see your case status and all updates in real time.'
        },
        {
          question: 'What happens if the debt cannot be recovered?',
          answer: 'We use all legal means to recover the debt. In case of failure, you do not pay compensation (No Win - No Fee principle).'
        }
      ]
    }
  };

  const t = content[language];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <HelpCircle className="w-16 h-16 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{t.title}</h1>
            <p className="text-xl text-blue-100">{t.subtitle}</p>
          </div>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {t.faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="text-lg font-semibold text-gray-900 pr-8">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <ChevronUp className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-6 h-6 text-blue-600 flex-shrink-0" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Contact us and our team will be happy to assist you
          </p>
          <a
            href="/contacts"
            className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <span>Contact Us</span>
          </a>
        </div>
      </section>
    </div>
  );
}
