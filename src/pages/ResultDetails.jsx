import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import NotFound from './NotFound';
import { ArrowLeft, Calendar, Award } from 'lucide-react';
import { events, eventDateLabel } from '../data/events';
import SEOHead from '../components/SEOHead';
import { breadcrumbs, snippet } from '../seo/structuredData';

const ResultDetails = () => {
  const { id } = useParams();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const event = events.find(e => e.id === String(id));

  if (!event || event.category !== 'result') {
    return <NotFound />;
  }

  const formattedDate = eventDateLabel(event);

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title={event.seo?.title || `${event.title} | Intelligence Educational Academy | Rawalpindi`}
        description={event.seo?.description || snippet(event.summary || `FBISE result details for ${event.title} — Intelligence Educational Academy, Rawalpindi. Academic excellence since 2023.`)}
        canonical={`/events/results/${id}`}
        ogImage={event.image}
        ogImageAlt={event.title}
        ogType="article"
        jsonLd={breadcrumbs([['Results', '/#results'], [event.title, `/events/results/${id}`]])}
        keywords={`FBISE results Rawalpindi, IEA results, ${event.title}, Intelligence Educational Academy results, exam results Rawalpindi`}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link to="/#events" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-5 md:mb-8 group py-1">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Events
        </Link>

        {/* Main Content */}
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden mb-8 md:mb-12 border border-gray-100">
          <div className="p-6 sm:p-8 md:p-12 bg-navy-dark text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-flex items-center">
              <Award className="w-3 h-3 mr-1" />
              Academic Achievement
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-heading font-black text-white mb-3 md:mb-4 relative z-10 leading-tight">
              {event.title}
            </h1>
            <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-8 text-sm md:text-base font-medium text-offwhite/90 relative z-10">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-gold" />
                {formattedDate}
              </div>
            </div>
          </div>
          
          <div className="p-5 sm:p-8 md:p-10 border-b border-gray-100">
            <h2 className="text-xl md:text-2xl font-heading font-bold text-navy-dark mb-4">
              Overview
            </h2>
            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              {event.summary}
            </p>
          </div>

          <div className="p-3 sm:p-6 md:p-10 bg-gray-50 flex justify-center items-center">
             <img 
               src={event.image} 
               alt={event.title} title={event.title} 
               fetchPriority="high"
               className="max-w-full h-auto rounded-xl md:rounded-2xl shadow-lg border border-gray-200"
             />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultDetails;
