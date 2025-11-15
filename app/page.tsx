'use client';

import React from 'react';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  ArrowRight,
  CheckCircle,
  FileText,
  MessageSquare,
  Banknote,
  Shield,
  Users,
  TrendingUp,
  Award
} from 'lucide-react';

export default function Home() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center space-x-2 bg-blue-500/30 backdrop-blur-sm px-4 py-2 rounded-full border border-blue-400/30">
                <Award className="w-5 h-5" />
                <span className="text-sm font-medium">Professional Debt Recovery</span>
              </div>

              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {t('hero.title')}
              </h1>

              <p className="text-xl text-blue-100 leading-relaxed">
                {t('hero.subtitle')}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/money-recovery"
                  className="inline-flex items-center justify-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl"
                >
                  <span>{t('hero.cta')}</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>

                <Link
                  href="/about/services"
                  className="inline-flex items-center justify-center space-x-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-all"
                >
                  <span>{t('hero.learnMore')}</span>
                </Link>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div>
                  <div className="text-3xl font-bold">98%</div>
                  <div className="text-sm text-blue-200">Success Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">15+</div>
                  <div className="text-sm text-blue-200">Years Experience</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">5000+</div>
                  <div className="text-sm text-blue-200">Cases Solved</div>
                </div>
              </div>
            </div>

            {/* Hero Image/Illustration */}
            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-blue-400 rounded-3xl transform rotate-6 opacity-20"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4 bg-white/20 rounded-lg p-4">
                      <Shield className="w-8 h-8" />
                      <div>
                        <div className="font-semibold">Secure & Confidential</div>
                        <div className="text-sm text-blue-100">Your data is protected</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-white/20 rounded-lg p-4">
                      <Users className="w-8 h-8" />
                      <div>
                        <div className="font-semibold">Expert Team</div>
                        <div className="text-sm text-blue-100">Qualified professionals</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 bg-white/20 rounded-lg p-4">
                      <TrendingUp className="w-8 h-8" />
                      <div>
                        <div className="font-semibold">Fast Results</div>
                        <div className="text-sm text-blue-100">Quick turnaround time</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              {t('process.title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Simple, transparent process to recover your funds
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-8 h-8 text-blue-600" />
                </div>
                <div className="absolute -top-4 -right-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  1
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {t('process.step1.title')}
                </h3>
                <p className="text-gray-600">
                  {t('process.step1.desc')}
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <div className="absolute -top-4 -right-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  2
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {t('process.step2.title')}
                </h3>
                <p className="text-gray-600">
                  {t('process.step2.desc')}
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <MessageSquare className="w-8 h-8 text-blue-600" />
                </div>
                <div className="absolute -top-4 -right-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  3
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {t('process.step3.title')}
                </h3>
                <p className="text-gray-600">
                  {t('process.step3.desc')}
                </p>
              </div>
            </div>

            {/* Step 4 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-gray-100">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Banknote className="w-8 h-8 text-blue-600" />
                </div>
                <div className="absolute -top-4 -right-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                  4
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {t('process.step4.title')}
                </h3>
                <p className="text-gray-600">
                  {t('process.step4.desc')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About/Company Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                {t('about.title')}
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                {t('about.description')}
              </p>

              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-full p-2">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Expert Legal Team</h3>
                    <p className="text-gray-600">Highly qualified lawyers with proven track record</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-full p-2">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">International Experience</h3>
                    <p className="text-gray-600">Extensive knowledge of European financial markets</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-blue-100 rounded-full p-2">
                    <CheckCircle className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">Results-Driven</h3>
                    <p className="text-gray-600">Focused on achieving the best outcomes for clients</p>
                  </div>
                </div>
              </div>

              <Link
                href="/about/services"
                className="inline-flex items-center space-x-2 mt-8 text-blue-600 font-semibold hover:text-blue-700 transition-colors"
              >
                <span>Learn more about our services</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
                  <div className="text-4xl font-bold mb-2">15+</div>
                  <div className="text-blue-100">Years in Business</div>
                </div>
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white mt-8">
                  <div className="text-4xl font-bold mb-2">50+</div>
                  <div className="text-blue-100">Team Members</div>
                </div>
                <div className="bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl p-8 text-white -mt-8">
                  <div className="text-4xl font-bold mb-2">€50M+</div>
                  <div className="text-blue-100">Funds Recovered</div>
                </div>
                <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-8 text-white">
                  <div className="text-4xl font-bold mb-2">98%</div>
                  <div className="text-blue-100">Client Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Recover Your Funds?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Get started today and let our expert team handle your case professionally
          </p>
          <Link
            href="/money-recovery"
            className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl"
          >
            <span>Start Your Case</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
