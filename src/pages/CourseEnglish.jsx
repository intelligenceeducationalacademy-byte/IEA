import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Globe, CheckCircle, MessageCircle } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const ENGLISH_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'English Language Course',
    description: 'Improve spoken and written English at Intelligence Educational Academy, Rawalpindi. Structured English language course covering grammar, conversation, and academic writing.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Intelligence Educational Academy',
      sameAs: 'https://study-at-iea.vercel.app/',
    },
    url: 'https://study-at-iea.vercel.app/courses/english',
    educationalLevel: 'Beginner to Advanced',
    inLanguage: 'en',
    teaches: 'English Language, Grammar, Spoken English, Academic Writing, Communication',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: 'https://study-at-iea.vercel.app/#academics' },
      { '@type': 'ListItem', position: 3, name: 'English Language Course', item: 'https://study-at-iea.vercel.app/courses/english' },
    ],
  },
];

const CourseEnglish = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="English Language Course | Intelligence Educational Academy | Rawalpindi"
        description="Master English language skills at Intelligence Educational Academy, Rawalpindi. Our course covers grammar, spoken English, conversation & academic writing for all levels."
        canonical="/courses/english"
        keywords="English language course Rawalpindi, spoken English classes, English grammar, English academy Rawalpindi, IEA English course, Intelligence Educational Academy English"
        jsonLd={ENGLISH_JSON_LD}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/#academics" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-8 group">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Courses
        </Link>

        {/* Hero Section */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="h-64 md:h-80 w-full relative">
            <img 
              src="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200" 
              alt="English Language Course" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-dark/70 flex items-center justify-center p-8 text-center">
              <div>
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Course Introduction
                </span>
                <h1 className="text-3xl md:text-5xl font-heading font-black text-white mb-4 leading-tight">
                  Grammar & Vocabulary Mastery
                </h1>
                <p className="text-xl text-gold font-medium">English Language Course</p>
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-12 space-y-12">
            
            {/* Introduction */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mr-4">
                  <Globe className="text-gold w-5 h-5" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-navy-dark">Introduction</h2>
              </div>
              <div className="prose prose-lg text-gray-600 leading-relaxed max-w-none">
                <p>
                  Master the English language with confidence at <strong>Intelligence Educational Academy</strong>. Our <strong>English Language Course</strong> is specially designed to strengthen the foundation of English with a strong focus on <strong>Grammar and Vocabulary</strong>.
                </p>
                <p>
                  This course helps students speak, write, and understand English correctly and fluently. Whether you struggle with tenses, sentence making, or new words, this program will build your skills step by step in a simple and practical way.
                </p>
              </div>
            </section>

            {/* What You Will Learn */}
            <section className="bg-gray-50 -mx-8 md:-mx-12 px-8 md:px-12 py-10 border-y border-gray-100">
              <div className="flex items-center mb-8">
                <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center mr-4">
                  <BookOpen className="text-navy w-5 h-5" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-navy-dark">What You Will Learn</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <span className="text-gold font-bold text-xl mr-4">1.</span>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1">Grammar Fundamentals</h4>
                    <p className="text-sm text-gray-600">Tenses, Parts of Speech, Sentence Structure, Punctuation</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold font-bold text-xl mr-4">2.</span>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1">Vocabulary Building</h4>
                    <p className="text-sm text-gray-600">Daily use words, Synonyms, Antonyms, Idioms & Phrases</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold font-bold text-xl mr-4">3.</span>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1">Speaking Skills</h4>
                    <p className="text-sm text-gray-600">Basic conversation, pronunciation, and fluency</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold font-bold text-xl mr-4">4.</span>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1">Writing Skills</h4>
                    <p className="text-sm text-gray-600">Paragraph writing, Letter writing, and Correct sentence formation</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold font-bold text-xl mr-4">5.</span>
                  <div>
                    <h4 className="font-bold text-navy-dark mb-1">Reading & Comprehension</h4>
                    <p className="text-sm text-gray-600">Understanding passages and improving reading speed</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Who Can Join */}
            <section>
              <h2 className="text-2xl font-heading font-bold text-navy-dark mb-4">Who Can Join</h2>
              <p className="text-lg text-gray-600 bg-gold/10 p-5 rounded-xl border border-gold/20 inline-block">
                Students from Grade 1 to 10th and anyone who wants to improve their English for school, exams, and daily life.
              </p>
            </section>

            {/* Course Benefits */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
                  <MessageCircle className="text-green-600 w-5 h-5" />
                </div>
                <h2 className="text-2xl font-heading font-bold text-navy-dark">Course Benefits</h2>
              </div>
              <ul className="space-y-4">
                {[
                  "Build strong Grammar base for exams and board classes",
                  "Increase Vocabulary for better speaking and writing",
                  "Remove hesitation in speaking English",
                  "Improve academic performance in all subjects",
                  "Gain confidence in communication"
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-center text-gray-700 bg-white shadow-sm border border-gray-100 p-4 rounded-xl">
                    <CheckCircle className="text-gold w-5 h-5 mr-4 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            {/* Conclusion */}
            <section className="text-center bg-navy rounded-3xl p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <p className="text-lg md:text-xl italic font-medium leading-relaxed relative z-10">
                "At Intelligence Educational Academy, we don't just teach English — we make you think, speak, and write in English."
              </p>
              <Link to="/#contact" className="mt-8 inline-block px-8 py-3 bg-gold hover:bg-gold-light text-navy-dark font-bold rounded-xl transition-colors relative z-10">
                Enroll Now
              </Link>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseEnglish;
