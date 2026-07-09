import React from 'react';
import { Award, ShieldCheck, HeartHandshake, Zap } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-transparent min-h-screen relative z-10 font-sans">
      <div className="text-center space-y-4 mb-16 mt-6">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">About Eventra</h1>
        <p className="text-white/70 max-w-2xl mx-auto text-lg leading-relaxed">
          Empowering student innovation and simplifying certificate verification through automated systems.
        </p>
      </div>

      {/* Detail section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
        <div className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">Our Vision</h2>
          <p className="text-white/80 leading-relaxed text-base">
            At Eventra, our goal is to eliminate paper lists, slow check-ins, and manual certificate design bottlenecks that occur during campus events.
          </p>
          <p className="text-white/80 leading-relaxed text-base">
            By consolidating technical and creative cultural competitions under a single portal, students can assemble teams, keep track of schedules, and download instant PDFs of their certificates that can be shared on professional portals.
          </p>
        </div>
        <div className="h-68 bg-white/5 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative group">
          <div className="absolute inset-0 bg-maroon/10 opacity-20 group-hover:opacity-0 transition-opacity" />
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c"
            alt="Students collaborating"
            className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
          />
        </div>
      </div>

      {/* Core Values */}
      <div className="border-t border-white/10 pt-16 mb-12">
        <h3 className="text-3xl font-display font-bold text-center text-white mb-12 tracking-tight">Why Choose Our Portal</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4 text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-white/20 transition-all hover:scale-[1.02] duration-300">
            <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
              <Zap className="h-6 w-6" />
            </div>
            <h4 className="font-display font-bold text-white text-lg leading-snug">Instant Tracking</h4>
            <p className="text-xs text-white/60 font-sans leading-relaxed">Track registrations, slots, schedules, and locations instantly in real time.</p>
          </div>
          <div className="space-y-4 text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-white/20 transition-all hover:scale-[1.02] duration-300">
            <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h4 className="font-display font-bold text-white text-lg leading-snug">Secure Verification</h4>
            <p className="text-xs text-white/60 font-sans leading-relaxed">Every certificate gets a unique ID printed onto the PDF for easy recruitment checks.</p>
          </div>
          <div className="space-y-4 text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-white/20 transition-all hover:scale-[1.02] duration-300">
            <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
              <Award className="h-6 w-6" />
            </div>
            <h4 className="font-display font-bold text-white text-lg leading-snug">Bulk Automated Flow</h4>
            <p className="text-xs text-white/60 font-sans leading-relaxed">Administrators mark attendance and trigger bulk PDFs for all present participants.</p>
          </div>
          <div className="space-y-4 text-center p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md hover:border-white/20 transition-all hover:scale-[1.02] duration-300">
            <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
              <HeartHandshake className="h-6 w-6" />
            </div>
            <h4 className="font-display font-bold text-white text-lg leading-snug">Team Signups</h4>
            <p className="text-xs text-white/60 font-sans leading-relaxed">Form teams inside registrations with user roll numbers in a simple form flow.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
