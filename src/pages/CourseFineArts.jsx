import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Brush, CheckCircle, Palette } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const FINEARTS_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Fine Arts Course',
    description: 'Explore painting, sketching, and visual arts at Intelligence Educational Academy in Rawalpindi. Fine Arts course for FSc FA students and creative learners of all levels.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Intelligence Educational Academy',
      sameAs: 'https://study-at-iea.vercel.app/',
    },
    url: 'https://study-at-iea.vercel.app/courses/fine-arts',
    educationalLevel: 'Beginner to Intermediate',
    teaches: 'Fine Arts, Painting, Sketching, Visual Arts, FSc FA',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: 'https://study-at-iea.vercel.app/#academics' },
      { '@type': 'ListItem', position: 3, name: 'Fine Arts Course', item: 'https://study-at-iea.vercel.app/courses/fine-arts' },
    ],
  },
];

const CourseFineArts = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Fine Arts Course | Intelligence Educational Academy | Rawalpindi"
        description="Study Fine Arts at Intelligence Educational Academy, Rawalpindi. Our FSc FA-aligned course covers painting, sketching & visual arts for all skill levels. Enroll today!"
        canonical="/courses/fine-arts"
        keywords="fine arts course Rawalpindi, FSc FA tuition, painting course, sketching classes, visual arts Rawalpindi, IEA fine arts, Intelligence Educational Academy fine arts"
        jsonLd={FINEARTS_JSON_LD}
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
              src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&q=80&w=1200" 
              alt="Fine Arts Course" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-dark/80 flex items-center justify-center p-5 md:p-8 text-center">
              <div>
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Course Introduction
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-heading font-black text-white mb-3 md:mb-4 leading-tight">
                  Explore Your Creativity
                </h1>
                <p className="text-base sm:text-xl text-gold-light font-medium">Fine Arts Course</p>
              </div>
            </div>
          </div>
          
          <div className="p-5 sm:p-8 md:p-12 space-y-10 md:space-y-12">
            
            {/* Introduction */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                  <Brush className="text-gold w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Introduction</h2>
              </div>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none">
                <p>
                  Unleash your imagination with our <strong>Fine Arts Course</strong> at Intelligence Educational Academy. Fine Arts is about expressing ideas, emotions, and beauty through colors, shapes, and creativity.
                </p>
                <p>
                  This course is designed for students who love to draw, paint, and create. We focus on building strong drawing skills, color sense, and artistic confidence. Whether you want to pursue art as a hobby or develop it as a future skill, this course gives you the right foundation.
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
                    <h3 className="font-bold text-navy-dark mb-1">Drawing & Sketching</h3>
                    <p className="text-sm text-gray-600">Basic shapes, shading, perspective, and portrait</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">2.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Painting Techniques</h3>
                    <p className="text-sm text-gray-600">Watercolor, poster colors, and mixed media</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">3.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Design & Composition</h3>
                    <p className="text-sm text-gray-600">Layout, balance, and creativity in artwork</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">4.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Art History & Appreciation</h3>
                    <p className="text-sm text-gray-600">Understanding famous artists and styles</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <span className="text-gold-dark font-bold text-xl mr-4">5.</span>
                  <div>
                    <h3 className="font-bold text-navy-dark mb-1">Practical Projects</h3>
                    <p className="text-sm text-gray-600">Landscapes, still life, calligraphy art, and craft work</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Who Can Join */}
            <section>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-4">Who Can Join</h2>
              <p className="text-base md:text-lg text-gray-600 bg-gold/10 p-4 md:p-5 rounded-xl border border-gold/20 inline-block">
                Students from Grade 1 to 10th and anyone who has a passion for art and creativity.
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
                  "Develop creativity, imagination, and self-expression",
                  "Improve focus, patience, and fine motor skills",
                  "Build a strong portfolio for school projects and competitions",
                  "Learn to appreciate beauty and culture through art"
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
                "At Intelligence Educational Academy, we believe every child is an artist. Join our Fine Arts Course and bring your ideas to life on paper and canvas."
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

export default CourseFineArts;
