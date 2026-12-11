import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, MapPin, Users } from 'lucide-react';
import { events, eventDateLabel } from '../data/events';
import SEOHead from '../components/SEOHead';
import { breadcrumbs, event as eventLd, snippet } from '../seo/structuredData';
import RichText from '../components/RichText';
import VideoPlayer from '../components/VideoPlayer';
import FitImage from '../components/FitImage';
import NotFound from './NotFound';

const CATEGORY_LABEL = { workshop: 'Workshop', activity: 'Activity', competition: 'Competition', result: 'Result' };

const Media = ({ item, dark, fallbackPoster }) => {
  // Photo frames start 16:9 (so the space is reserved) and take the photo's real shape once it loads.
  const [ratio, setRatio] = useState(null);
  const imgRef = useRef(null);
  const measure = (i) => { if (i && i.complete && i.naturalWidth && i.naturalHeight) setRatio(i.naturalWidth / i.naturalHeight); };
  useEffect(() => { measure(imgRef.current); }, []); // already loaded before React took over (cached photo)
  // Videos use a 16:9 frame; photos take their own shape, so nothing is cut off.
  const frame = (dark
    ? 'rounded-xl md:rounded-2xl overflow-hidden shadow-2xl border-2 border-white/10 bg-black'
    : 'rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-black') + (item.type === 'video' ? ' aspect-video' : '');
  return (
    <section className={dark
      ? 'bg-navy rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl text-white'
      : 'bg-white rounded-2xl md:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100'}>
      {item.title && (
        <h3 className={`text-lg md:text-2xl font-heading font-bold mb-4 md:mb-6 flex items-center ${dark ? 'text-gold' : 'text-navy-dark'}`}>
          <span className={`w-6 md:w-8 h-1 rounded-full mr-3 shrink-0 ${dark ? 'bg-gold' : 'bg-navy'}`}></span>
          {item.title}
        </h3>
      )}
      <div className={frame}>
        {item.type === 'video' ? (
          <VideoPlayer src={item.src} poster={item.poster} fallbackPoster={fallbackPoster} title={item.title} />
        ) : (
          <img ref={imgRef} src={item.src} alt={item.title || ''} title={item.title || ''} loading="lazy"
            onLoad={(e) => measure(e.currentTarget)}
            style={{ aspectRatio: ratio || 16 / 9 }}
            className="block w-full h-auto max-h-[85vh] object-contain mx-auto" />
        )}
      </div>
    </section>
  );
};

const EventPage = () => {
  const { slug } = useParams();
  const event = events.find((e) => e.id === slug && e.category !== 'result');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!event) return <NotFound />;

  const title = event.pageTitle || event.title;
  const url = `/events/${event.id}`;

  return (
    <div className="pt-24 pb-20 bg-offwhite min-h-screen">
      <SEOHead
        title={event.seo?.title || `${title} | Intelligence Educational Academy | Rawalpindi`}
        description={event.seo?.description || snippet(event.summary || title)}
        canonical={url}
        keywords={event.seo?.keywords || `${title}, IEA events, Intelligence Educational Academy`}
        ogImage={event.image}
        ogImageAlt={title}
        ogType="article"
        jsonLd={[eventLd(event, url), breadcrumbs([['Events', '/#events'], [title, url]])]}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/#events" className="inline-flex items-center text-navy font-semibold hover:text-gold transition-colors mb-5 md:mb-8 group py-1">
          <ArrowLeft className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
          Back to Events
        </Link>

        <div className="bg-white rounded-2xl md:rounded-3xl shadow-xl overflow-hidden mb-8 md:mb-16">
          <div className="h-80 md:h-96 w-full relative">
            <FitImage src={event.image} alt={title} title={title} loading="eager" fetchPriority="high" />
            <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/70 to-transparent flex items-end">
              <div className="p-5 sm:p-8 md:p-12 text-white w-full">
                <span className="bg-gold text-navy-dark text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full mb-4 inline-block">
                  {CATEGORY_LABEL[event.category] || event.category}
                </span>
                <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-heading font-black text-white drop-shadow-md mb-3 md:mb-4 leading-tight">
                  {title}
                </h1>
                <div className="flex flex-wrap gap-x-4 gap-y-2 md:gap-8 text-sm md:text-base font-medium text-offwhite/90">
                  <div className="flex items-center"><Calendar className="w-5 h-5 mr-2 text-gold" />{eventDateLabel(event)}</div>
                  {event.location && <div className="flex items-center"><MapPin className="w-5 h-5 mr-2 text-gold" />{event.location}</div>}
                  {event.audience && <div className="flex items-center"><Users className="w-5 h-5 mr-2 text-gold" />{event.audience}</div>}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-12">
          <div className="lg:col-span-2 space-y-6 md:space-y-12">
            {event.body?.length > 0 && (
              <section className="bg-white p-5 sm:p-8 md:p-10 rounded-2xl md:rounded-3xl shadow-sm border border-gray-100">
                <h2 className="text-xl sm:text-2xl md:text-3xl font-heading font-bold text-navy-dark mb-4 md:mb-6 border-b border-gray-100 pb-3 md:pb-4">
                  {event.aboutTitle || 'About The Event'}
                </h2>
                <div className="prose prose-lg text-gray-600 text-[15px] md:text-base leading-relaxed max-w-none space-y-4">
                  {event.body.map((p, i) => <p key={i}><RichText text={p} /></p>)}
                </div>
              </section>
            )}
            {(event.media || []).map((m, i) => (
              <Media key={i} item={m} dark={i % 2 === 0} fallbackPoster={i === 0 ? event.image : ''} />
            ))}
          </div>

          <div className="space-y-8">
            <div className="bg-navy-dark text-white p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
              <h3 className="text-xl font-heading font-bold text-gold mb-4">{event.ctaTitle || 'Want to Join?'}</h3>
              {event.ctaText && <p className="text-offwhite/80 mb-6 text-sm leading-relaxed">{event.ctaText}</p>}
              <Link to="/#contact" className="block w-full py-3 px-4 bg-gold hover:bg-gold-light text-navy-dark font-bold rounded-xl text-center transition-colors">
                Contact for Admissions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventPage;
