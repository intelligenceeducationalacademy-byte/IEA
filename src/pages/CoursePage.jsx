import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, BookOpen, PenTool, CheckCircle, Palette, Monitor, Globe, Award, Users } from 'lucide-react';
import { courses } from '../data/courses';
import SEOHead from '../components/SEOHead';
import RichText from '../components/RichText';
import NotFound from './NotFound';

const SITE = 'https://study-at-iea.vercel.app';
const ICONS = { 'pen-tool': PenTool, palette: Palette, monitor: Monitor, globe: Globe, 'book-open': BookOpen, award: Award, users: Users };

const jsonLd = (c) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.name,
    description: c.seo?.description || c.tagline,
    provider: { '@type': 'EducationalOrganization', name: 'Intelligence Educational Academy', sameAs: `${SITE}/` },
    url: `${SITE}/courses/${c.id}`,
    ...(c.level ? { educationalLevel: c.level } : {}),
    ...(c.teaches ? { teaches: c.teaches } : {}),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Courses', item: `${SITE}/#academics` },
      { '@type': 'ListItem', position: 3, name: c.name, item: `${SITE}/courses/${c.id}` },
    ],
  },
];

const CoursePage = () => {
  const { slug } = useParams();
  const course = courses.find((c) => c.id === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!course) return <NotFound />;

  const Icon = ICONS[course.icon] || PenTool;
  const groups = (course.moduleGroups || []).filter((g) => g.items?.length);
  const grouped = groups.length > 1 || groups.some((g) => g.title);
  // Modules are numbered continuously across groups.
  const starts = groups.map((_, gi) => groups.slice(0, gi).reduce((a, g) => a + g.items.length, 0));

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title={course.seo?.title || `${course.name} | Intelligence Educational Academy | Rawalpindi`}
        description={course.seo?.description || `${course.name} at Intelligence Educational Academy, Rawalpindi. ${course.tagline}.`}
        canonical={`/courses/${course.id}`}
        keywords={course.seo?.keywords || `${course.name} Rawalpindi, Intelligence Educational Academy`}
        jsonLd={jsonLd(course)}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/#academics" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-5 md:mb-8 group py-1">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Courses
        </Link>

        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden mb-8 md:mb-12 border border-gray-100">
          <div className="h-60 sm:h-64 md:h-80 w-full relative">
            {course.image && <img src={course.image} alt={course.name} fetchPriority="high" className="w-full h-full object-cover" />}
            <div className="absolute inset-0 bg-navy-dark/80 flex items-center justify-center p-5 md:p-8 text-center">
              <div>
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  Course Introduction
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl font-heading font-black text-white mb-3 md:mb-4 leading-tight">
                  {course.tagline}
                </h1>
                <p className="text-base sm:text-xl text-gold-light font-medium">{course.name}</p>
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-8 md:p-12 space-y-10 md:space-y-12">
            {course.intro?.length > 0 && (
              <section>
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center mr-3 md:mr-4 shrink-0">
                    <Icon className="text-gold w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Introduction</h2>
                </div>
                <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none space-y-4">
                  {course.intro.map((p, i) => <p key={i}><RichText text={p} /></p>)}
                </div>
              </section>
            )}

            {groups.length > 0 && (
              <section className="bg-gray-50 -mx-5 sm:-mx-8 md:-mx-12 px-5 sm:px-8 md:px-12 py-8 md:py-10 border-y border-gray-100">
                <div className="flex items-center mb-8">
                  <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center mr-4">
                    <BookOpen className="text-navy w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">What You Will Learn</h2>
                </div>
                <div className="space-y-8">
                  {groups.map((g, gi) => (
                    <div key={gi}>
                      {grouped && g.title && (
                        <h3 className="text-lg font-bold text-navy-dark mb-4 pb-2 border-b border-gray-200">{g.title}</h3>
                      )}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {g.items.map((m, mi) => {
                          const n = starts[gi] + mi + 1;
                          return (
                            <div key={mi} className="flex items-start">
                              <span className="text-gold-dark font-bold text-xl mr-4">{n}.</span>
                              <div>
                                {grouped && g.title
                                  ? <h4 className="font-bold text-navy-dark mb-1">{m.title}</h4>
                                  : <h3 className="font-bold text-navy-dark mb-1">{m.title}</h3>}
                                {m.desc && <p className="text-sm text-gray-600">{m.desc}</p>}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {course.whoCanJoin && (
              <section>
                <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-4">Who Can Join</h2>
                <p className="text-base md:text-lg text-gray-600 bg-gold/10 p-4 md:p-5 rounded-xl border border-gold/20 inline-block">
                  {course.whoCanJoin}
                </p>
              </section>
            )}

            {course.benefits?.length > 0 && (
              <section>
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center mr-4">
                    <Palette className="text-green-600 w-5 h-5" />
                  </div>
                  <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark">Course Benefits</h2>
                </div>
                <ul className="space-y-4">
                  {course.benefits.map((b, i) => (
                    <li key={i} className="flex items-start sm:items-center text-gray-700 text-[15px] md:text-base bg-white shadow-sm border border-gray-100 p-3.5 md:p-4 rounded-xl">
                      <CheckCircle className="text-gold w-5 h-5 mr-3 md:mr-4 flex-shrink-0 mt-0.5 sm:mt-0" />
                      {b}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <section className="text-center bg-navy rounded-2xl md:rounded-3xl p-6 md:p-8 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              {course.quote && (
                <p className="text-base sm:text-lg md:text-xl italic font-medium leading-relaxed relative z-10">
                  "{course.quote}"
                </p>
              )}
              <Link to="/#contact" className="mt-6 md:mt-8 inline-block w-full sm:w-auto px-8 py-3.5 sm:py-3 bg-gold hover:bg-gold-light text-navy-dark font-bold rounded-xl transition-colors relative z-10">
                {course.enrollText || 'Enroll Now'}
              </Link>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursePage;
