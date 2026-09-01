import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Award } from 'lucide-react';
import { events } from '../data/events';
import SEOHead from '../components/SEOHead';

const ResultDetails = () => {
  const { id } = useParams();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const event = events.find(e => e.id === parseInt(id));

  if (!event || event.category !== 'result') {
    return <Navigate to="/" replace />;
  }

  // format date
  const dateObj = new Date(event.date);
  const formattedDate = event.category === 'result' ? event.date : isNaN(dateObj.getTime()) ? event.date : dateObj.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title={`${event.title} | Intelligence Educational Academy | Rawalpindi`}
        description={`${event.description ? event.description.slice(0, 140) + '...' : `FBISE result details for ${event.title} — Intelligence Educational Academy, Rawalpindi. Academic excellence since 2023.`}`}
        canonical={`/events/results/${id}`}
        keywords={`FBISE results Rawalpindi, IEA results, ${event.title}, Intelligence Educational Academy results, exam results Rawalpindi`}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button */}
        <Link to="/#events" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-8 group">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Events
        </Link>

        {/* Main Content */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-gray-100">
          <div className="p-8 md:p-12 bg-navy-dark text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            
            <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-flex items-center">
              <Award className="w-3 h-3 mr-1" />
              Academic Achievement
            </span>
            <h1 className="text-3xl md:text-5xl font-heading font-black mb-4 relative z-10">
              {event.title}
            </h1>
            <div className="flex flex-wrap gap-4 md:gap-8 text-sm md:text-base font-medium text-offwhite/90 relative z-10">
              <div className="flex items-center">
                <Calendar className="w-5 h-5 mr-2 text-gold" />
                {formattedDate}
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-10 border-b border-gray-100">
            <h2 className="text-2xl font-heading font-bold text-navy-dark mb-4">
              Overview
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {event.description}
            </p>
          </div>

          <div className="p-6 md:p-10 bg-gray-50 flex justify-center items-center">
             <img 
               src={event.image} 
               alt={event.title} 
               className="max-w-full h-auto rounded-2xl shadow-lg border border-gray-200"
             />
          </div>
        </div>

      </div>
    </div>
  );
};

export default ResultDetails;
