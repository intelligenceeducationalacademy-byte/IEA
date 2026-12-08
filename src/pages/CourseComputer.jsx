import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Monitor, CheckCircle, Cpu, FileText, Database } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const COMPUTER_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: 'Computer & Artificial Intelligence Course',
    description: 'Master computer fundamentals and AI basics at Intelligence Educational Academy, Rawalpindi. Ideal for ICS students and anyone looking to build future-ready digital skills.',
    provider: {
      '@type': 'EducationalOrganization',
      name: 'Intelligence Educational Academy',
      sameAs: 'https://study-at-iea.vercel.app/',
    },
    url: 'https://study-at-iea.vercel.app/courses/computer',
    educationalLevel: 'Beginner to Intermediate',
    teaches: 'Computer Science, Artificial Intelligence, ICS, MS Office, Programming',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://study-at-iea.vercel.app/' },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: 'https://study-at-iea.vercel.app/#academics' },
      { '@type': 'ListItem', position: 3, name: 'Computer & AI Course', item: 'https://study-at-iea.vercel.app/courses/computer' },
    ],
  },
];

const CourseComputer = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title="Computer & AI Course | Intelligence Educational Academy | Rawalpindi"
        description="Learn Computer Science & Artificial Intelligence at Intelligence Educational Academy, Rawalpindi. ICS-aligned course covering programming, MS Office, databases & AI basics."
        canonical="/courses/computer"
        keywords="computer course Rawalpindi, ICS tuition Rawalpindi, artificial intelligence course, programming classes, computer science academy, IEA computer, Intelligence Educational Academy ICS"
        jsonLd={COMPUTER_JSON_LD}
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
              src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
              alt="Computer & AI Course" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-navy-dark/80 flex items-center justify-center p-5 md:p-8 text-center">
              <div>
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Course Introduction
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-heading font-black text-white mb-3 md:mb-4 leading-tight">
                  From Basics to Future Skills
                </h1>
                <p className="text-base sm:text-xl text-gold-light font-medium">Computer & Artificial Intelligence</p>
              </div>
            </div>
          </div>
          
          <div className="p-5 sm:p-8 md:p-12 space-y-10 md:space-y-12">
            
            {/* Introduction */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                  <Monitor className="text-gold w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Introduction</h2>
              </div>
              <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none">
                <p>
                  Get ready for the digital future with our <strong>Computer & AI Course</strong> at Intelligence Educational Academy. This course starts from the very basics of computers and takes students all the way to using <strong>MS Office and Artificial Intelligence tools</strong> like a pro.
                </p>
                <p>
                  We believe every student should not only know how to use a computer, but also how to use <strong>AI smartly for learning and creativity</strong>. The course is 100% hands-on and designed for beginners.
                </p>
              </div>
            </section>

            {/* What You Will Learn */}
            <section className="bg-gray-50 -mx-5 sm:-mx-8 md:-mx-12 px-5 sm:px-8 md:px-12 py-8 md:py-10 border-y border-gray-100">
              <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-6 md:mb-8">What You Will Learn</h2>
              
              <div className="space-y-8">
                {/* Module 1 */}
                <div>
                  <h3 className="text-lg font-bold text-navy-dark flex items-center mb-4 pb-2 border-b border-gray-200">
                    <Database className="w-5 h-5 text-gold mr-2" />
                    Module 1: Computer Fundamentals
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:pl-7">
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">1.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">Computer Basics</h4>
                        <p className="text-sm text-gray-600">Hardware, Software, Keyboard & Mouse skills</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">2.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">Windows & File Management</h4>
                        <p className="text-sm text-gray-600">Creating folders, saving and organizing files</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">3.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">Internet & Email</h4>
                        <p className="text-sm text-gray-600">Safe browsing, research, and email communication</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Module 2 */}
                <div>
                  <h3 className="text-lg font-bold text-navy-dark flex items-center mb-4 pb-2 border-b border-gray-200">
                    <FileText className="w-5 h-5 text-gold mr-2" />
                    Module 2: MS Office Mastery
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:pl-7">
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">4.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">MS Word</h4>
                        <p className="text-sm text-gray-600">Typing, formatting, assignments, and certificates</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">5.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">MS Excel</h4>
                        <p className="text-sm text-gray-600">Tables, formulas, and data calculations</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">6.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">MS PowerPoint</h4>
                        <p className="text-sm text-gray-600">Creating presentations and school projects</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Module 3 */}
                <div>
                  <h3 className="text-lg font-bold text-navy-dark flex items-center mb-4 pb-2 border-b border-gray-200">
                    <Cpu className="w-5 h-5 text-gold mr-2" />
                    Module 3: Artificial Intelligence
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:pl-7">
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">7.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">AI Basics</h4>
                        <p className="text-sm text-gray-600">What is AI and how we use it daily</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">8.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">AI Tools for Students</h4>
                        <p className="text-sm text-gray-600">ChatGPT, Image Generators, and learning apps</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">9.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">AI for Productivity</h4>
                        <p className="text-sm text-gray-600">Using AI for homework, writing, and presentations</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <span className="text-gold-dark font-bold mr-3">10.</span>
                      <div>
                        <h4 className="font-bold text-navy-dark">Digital Ethics</h4>
                        <p className="text-sm text-gray-600">Safe and responsible use of AI with Islamic values</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Who Can Join */}
            <section>
              <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-4">Who Can Join</h2>
              <p className="text-base md:text-lg text-gray-600 bg-gold/10 p-4 md:p-5 rounded-xl border border-gold/20 inline-block">
                Students from Grade 4 to 10th and anyone who wants basic to advanced computer + AI skills.
              </p>
            </section>

            {/* Course Benefits */}
            <section>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                  <Monitor className="text-blue-600 w-5 h-5" />
                </div>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Course Benefits</h2>
              </div>
              <ul className="space-y-4">
                {[
                  "Learn complete computer skills from zero to MS Office",
                  "Understand and use AI tools for study and creativity",
                  "Improve typing, digital skills, and problem-solving",
                  "Become future-ready for school, college, and careers",
                  "Practice on real computers in every class"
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
                "At Intelligence Educational Academy, we don't just teach computers. We teach students to lead with Technology + AI."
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

export default CourseComputer;
