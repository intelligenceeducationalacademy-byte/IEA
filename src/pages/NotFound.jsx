import React from 'react';
import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import SEOHead from '../components/SEOHead';

const NotFound = () => (
  <main className="flex-grow pt-28 pb-24 bg-offwhite min-h-[70vh] flex items-center">
    <SEOHead title="Page not found | Intelligence Educational Academy" description="This page does not exist." noindex />
    <div className="max-w-xl mx-auto px-4 text-center">
      <p className="text-gold-dark font-bold tracking-widest text-xs uppercase mb-3">Error 404</p>
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-navy-dark mb-4">Page not found</h1>
      <p className="text-gray-600 mb-8">The page you are looking for has moved or no longer exists.</p>
      <Link to="/" className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-semibold rounded-full hover:bg-navy-light transition-colors">
        <Home className="w-4 h-4" aria-hidden="true" />
        Back to home
      </Link>
    </div>
  </main>
);

export default NotFound;
