import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, PenTool, CheckCircle, Palette } from 'lucide-react';
import caligraphyImg from '../assets/Caligraphy Workshop 1.jpeg'; // Reusing an existing image
import SEOHead from '../components/SEOHead';

const CALLIGRAPHY_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Calligraphy Course',
    description: 'Learn the art of beautiful writing at Intelligence Educational Academy Rawalpindi. Covers basics, letter formation, Arabic & modern styles, layouts, and practical projects.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Intelligence Educational Academy',
      sameAs: 'https://study-at-iea.vercel.app/',
    },
    url: 'https://study-at-iea.vercel.app/courses/calligraphy',
    educationalLevel: 'Beginner to Intermediate',
    inLanguage: 'ur',
    teaches: 'Calligraphy, Arabic Script, Modern Calligraphy, Decorative Writing',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: 'https://study-at-iea.vercel.app/#academics' },
      { '@type': 'ListItem', position: 3, name: 'Calligraphy Course', item: 'https://study-at-iea.vercel.app/courses/calligraphy' },
    ],
  },
];

const CourseCalligraphy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Calligraphy Course | Intelligence Educational Academy | Rawalpindi"
        description="Learn the art of beautiful writing at Intelligence Educational Academy, Rawalpindi. Calligraphy course covers Arabic, modern & decorative styles for all ages. Enroll now!"
        canonical="/courses/calligraphy"
        keywords="calligraphy course Rawalpindi, calligraphy classes, Arabic calligraphy, beautiful writing, IEA calligraphy, Intelligence Educational Academy calligraphy"
        jsonLd={CALLIGRAPHY_JSON_LD}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/#academics" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-5 md:mb-8 group py-1">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Courses
        </Link>

        {/* Hero Section */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden mb-8 md:mb-12 border border-gray-100">
          <div className="h-60 sm:h-64 md:h-80 w-full relative">
            <img 
              src={caligraphyImg} 
              alt="Calligraphy Course" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-dark/80 flex items-center justify-center p-5 md:p-8 text-center">
              <div>
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Course Introduction
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-heading font-black text-white mb-3 md:mb-4 leading-tight">
                  Art of Beautiful Writing
                </h1>
                <p className="text-base sm:text-xl text-gold-light font-medium">Calligraphy Course</p>
              </div>
            </div>
          </div>
          
          <div className="p-5 sm:p-8 md:p-12 space-y-10 md:space-y-12">
            
            {/* Introduction */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                  <PenTool className="text-gold w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Introduction</h2>
              </div>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none">
                <p>
                  Discover the beauty of letters with our <strong>Calligraphy Course</strong> at Intelligence Educational Academy. Calligraphy is more than just writing — it's the art of expressing words with creativity, patience, and elegance.
                </p>
                <p>
                  This course is designed for students of all ages who want to improve their handwriting, develop artistic skills, and learn different styles of calligraphy. Whether you want to write for school projects, certificates, events, or simply as a hobby, this course will guide you step by step.
                </p>
              </div>
            </section>

            {/* What You Will Learn */}
            <section className="bg-gray-50 -mx-5 sm:-mx-8 md:-mx-12 px-5 sm:px-8 md:px-12 py-8 md:py-10 border-y border-gray-100">
              <div className="flex items-center mb-8">
                <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center mr-4">
                  <BookOpen className="text-navy w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">What You Will Learn</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">1.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Basics of Calligraphy</h3>
                    <p className="text-sm text-gray-600">Proper grip, posture, and tools</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">2.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Letter Formation</h3>
                    <p className="text-sm text-gray-600">Clean, balanced, and attractive alphabets</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">3.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Styles & Techniques</h3>
                    <p className="text-sm text-gray-600">Modern, Arabic, and decorative calligraphy</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">4.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Layouts & Design</h3>
                    <p className="text-sm text-gray-600">Headings, borders, and page decoration</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">5.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Practical Projects</h3>
                    <p className="text-sm text-gray-600">Quotes, certificates, cards, and name plates</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Who Can Join */}
            <section>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-4">Who Can Join</h2>
              <p className="text-base md:text-lg text-gray-600 bg-gold/10 p-4 md:p-5 rounded-xl border border-gold/20 inline-block">
                Students from Grade 1 to 10th, teachers, and anyone who loves art and beautiful writing.
              </p>
            </section>

            {/* Course Benefits */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
                  <Palette className="text-green-600 w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Course Benefits</h2>
              </div>
              <ul className="space-y-4">
                {[
                  "Improve handwriting and presentation skills",
                  "Develop focus, patience, and creativity",
                  "Learn a valuable skill for academic and professional use",
                  "Build confidence in art and design"
                ].map((benefit, idx) => (
                  <li key={idx} className="flex items-start sm:items-center text-gray-700 text-[15px] md:text-base bg-white shadow-sm border border-gray-100 p-3.5 md:p-4 rounded-xl">
                    <CheckCircle className="text-gold w-5 h-5 mr-3 md:mr-4 flex-shrink-0 mt-0.5 sm:mt-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </section>

            {/* Conclusion */}
            <section className="text-center bg-navy rounded-2xl md:rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <p className="text-base sm:text-lg md:text-xl italic font-medium leading-relaxed relative z-10">
                "At Intelligence Educational Academy, we believe that beautiful writing reflects a beautiful mind. Join our Calligraphy Course and turn your writing into art."
              </p>
              <Link to="/#contact" className="mt-6 md:mt-8 inline-block w-full sm:w-auto px-8 py-3.5 sm:py-3 bg-gold hover:bg-gold-light text-navy-dark font-bold rounded-xl transition-colors relative z-10">
                Enroll Now
              </Link>
            </section>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CourseCalligraphy;
