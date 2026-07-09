import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import API from '../services/api';
import { technicalEvents, nonTechnicalEvents } from '../services/mockData';
import { ArrowRight, Code, Users, Award, Calendar, MapPin, Mail, Phone, MapPin as MapPinIcon } from 'lucide-react';
import RevealLayer from '../components/RevealLayer';
import campusNight from '../assets/campus_night.png';
import eventraDashboard from '../assets/eventra_dashboard.jpg';

const Home = () => {
  const [dbEvents, setDbEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Mouse Spotlight Reveal states
  const [cursorPos, setCursorPos] = useState({ x: -999, y: -999 });
  const mouse = useRef({ x: -999, y: -999 });
  const smooth = useRef({ x: -999, y: -999 });
  const rafRef = useRef(null);

  // AI Assistant States
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello! I can help you find events, schedule and more.' }
  ]);
  const [isAiTyping, setIsAiTyping] = useState(false);

  // Certificate Generator States
  const [certStudentName, setCertStudentName] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);

  // Countdown Terminal Timer State
  const [countdown, setCountdown] = useState('02:15:47');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await API.get('/api/events');
        setDbEvents(response.data);
      } catch (err) {
        console.log('Error fetching events from API, using mock data instead', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  // Mouse Tracking Lerp Loop
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };

    window.addEventListener('mousemove', handleMouseMove);

    const tick = () => {
      if (mouse.current.x !== -999 && mouse.current.y !== -999) {
        if (smooth.current.x === -999) {
          smooth.current = { ...mouse.current };
        } else {
          smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
          smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;
        }
        setCursorPos({ x: smooth.current.x, y: smooth.current.y });
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  // Countdown Timer ticking interval
  useEffect(() => {
    let h = 2;
    let m = 15;
    let s = 47;

    const interval = setInterval(() => {
      s--;
      if (s < 0) {
        s = 59;
        m--;
        if (m < 0) {
          m = 59;
          h--;
          if (h < 0) {
            h = 2; // reset
          }
        }
      }
      
      const pad = (n) => String(n).padStart(2, '0');
      setCountdown(`${pad(h)}:${pad(m)}:${pad(s)}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Use DB events if loaded, otherwise fall back to mock events
  const getUpcomingEvents = () => {
    if (dbEvents.length > 0) {
      return dbEvents.slice(0, 3);
    }
    return [technicalEvents[0], nonTechnicalEvents[0], technicalEvents[4]];
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', message: '' });
    setTimeout(() => setContactSubmitted(false), 5000);
  };

  // AI Chat Submission
  const handleChatSubmit = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { sender: 'user', text: chatInput };
    setChatMessages(prev => [...prev, userMsg]);
    setChatInput('');
    setIsAiTyping(true);

    setTimeout(() => {
      let reply = "I'm here to coordinate college events! Ask me about schedules, registrations, or certificates.";
      const query = chatInput.toLowerCase();
      
      if (query.includes('event') || query.includes('technical') || query.includes('non-technical') || query.includes('hackathon')) {
        reply = "We have multiple technical and non-technical events active! Scroll down below or click Register to sign up.";
      } else if (query.includes('date') || query.includes('when') || query.includes('schedule') || query.includes('time')) {
        reply = "The Eventra schedule is live! The opening ceremony starts at 10:00 AM. Hackathon begins at 02:00 PM.";
      } else if (query.includes('certificate')) {
        reply = "Automated certificates are generated instantly. Enter your name in the block on the right to see a live preview!";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: reply }]);
      setIsAiTyping(false);
    }, 1000);
  };

  // Certificate Download
  const handleDownloadCert = () => {
    if (!certStudentName.trim()) {
      alert("Please enter a student name to generate a certificate.");
      return;
    }
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert(`Successfully downloaded Certificate of Achievement for ${certStudentName}!`);
    }, 1500);
  };

  const scrollToEvents = () => {
    document.getElementById('events-start')?.scrollIntoView({ behavior: 'smooth' });
  };

  const upcoming = getUpcomingEvents();

  return (
    <div className="bg-black text-white min-h-screen relative font-sans">
      {/* Background Layer: Sunset campus festival plaza backdrop */}
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat opacity-40 z-0"
        style={{
          backgroundImage: `url(${eventraDashboard})`,
          filter: 'brightness(0.65) contrast(1.1) saturate(1.15)',
        }}
      />

      {/* Dark Ambient Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/35 to-black z-0 pointer-events-none" />

      {/* Immersive Futuristic Eventra Dashboard Hero */}
      <section className="relative w-full min-h-screen py-24 px-4 sm:px-6 lg:px-8 z-10 flex flex-col items-center justify-center">
        {/* Central Stage Header */}
        <div className="text-center space-y-4 mb-12 mt-10 pointer-events-none">
          <h1 className="text-white leading-[0.95] flex flex-col items-center">
            <span
              className="block font-playfair italic font-normal text-5xl sm:text-7xl md:text-8xl hero-anim hero-reveal text-white/95"
              style={{ letterSpacing: '-0.03em', animationDelay: '0.2s' }}
            >
              EVENTRA
            </span>
            <span
              className="block font-display font-extrabold text-xl sm:text-3xl md:text-4xl -mt-1 hero-anim hero-reveal text-maroon tracking-[0.25em]"
              style={{ animationDelay: '0.4s' }}
            >
              Discover &bull; Compete &bull; Connect
            </span>
          </h1>
          <div className="flex flex-wrap justify-center gap-3 pt-4 pointer-events-auto">
            {['TECHNICAL TALKS', 'ROBOTICS CHALLENGE', 'STARTUP PITCHING'].map((pill) => (
              <span key={pill} className="bg-white/10 border border-white/20 text-white text-xs font-semibold px-4 py-1.5 rounded-full tracking-wider hover:bg-white/20 transition-all cursor-default">
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-20">
          {/* Left Column (lg:col-span-4) - Recommended & Event Schedule */}
          <div className="lg:col-span-4 space-y-6">
            {/* Recommended for you */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Award className="h-5 w-5 text-maroon" />
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">Recommended for you</h3>
              </div>
              <ul className="space-y-3 text-sm">
                {[
                  { name: 'Web Development Workshop', desc: 'React & Tailwind core skills' },
                  { name: 'Data Science Bootcamp', desc: 'Python & ML fundamentals' },
                  { name: 'UI/UX Design Challenge', desc: 'Interactive prototyping' }
                ].map((rec) => (
                  <li key={rec.name} className="p-3 bg-white/5 rounded-xl border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer">
                    <div className="font-semibold text-white">{rec.name}</div>
                    <div className="text-white/55 text-xs mt-0.5">{rec.desc}</div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Event Schedule */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Calendar className="h-5 w-5 text-maroon" />
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">Event Schedule</h3>
              </div>
              <ul className="space-y-3 text-xs">
                {[
                  { time: '10:00 AM', event: 'Opening Ceremony' },
                  { time: '11:30 AM', event: 'AI in Future Panel' },
                  { time: '02:00 PM', event: 'Hackathon Begins' },
                  { time: '05:00 PM', event: 'Networking Dinner' }
                ].map((sched) => (
                  <li key={sched.time} className="flex justify-between items-center p-2.5 bg-white/5 rounded-lg border border-white/5">
                    <span className="font-mono text-[#e8702a] font-semibold">{sched.time}</span>
                    <span className="text-white/80 font-medium">{sched.event}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Center Column (lg:col-span-4) - Scan to Register & Live Ticker */}
          <div className="lg:col-span-4 space-y-6 flex flex-col justify-center">
            {/* Scan to Register QR Card */}
            <div className="bg-black/60 backdrop-blur-md border border-white/15 p-6 rounded-2xl space-y-6 text-center hover:border-white/25 transition-all duration-300 shadow-xl shadow-black/50">
              <div className="border-b border-white/10 pb-3">
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">Scan to Register</h3>
              </div>
              <div className="flex flex-col items-center gap-4">
                {/* Simulated Glow QR Code SVG */}
                <div className="bg-white/5 p-4 rounded-xl border border-white/10 relative group">
                  <div className="absolute inset-0 bg-maroon/20 blur-md rounded-xl opacity-50 group-hover:opacity-80 transition-opacity" />
                  <svg className="w-32 h-32 text-white relative z-10" viewBox="0 0 100 100" fill="currentColor">
                    <rect x="5" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="10" width="15" height="15" />
                    <rect x="70" y="5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="75" y="10" width="15" height="15" />
                    <rect x="5" y="70" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="4" />
                    <rect x="10" y="75" width="15" height="15" />
                    <rect x="40" y="10" width="10" height="10" />
                    <rect x="50" y="25" width="10" height="5" />
                    <rect x="40" y="40" width="20" height="20" />
                    <rect x="70" y="45" width="10" height="10" />
                    <rect x="75" y="75" width="20" height="10" />
                    <rect x="10" y="45" width="15" height="10" />
                    <rect x="45" y="75" width="15" height="15" />
                  </svg>
                </div>
                <button
                  onClick={scrollToEvents}
                  className="w-full bg-maroon hover:bg-[#9a0000] text-white text-sm font-bold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-maroon/30 active:scale-[0.98] cursor-pointer tracking-wider"
                >
                  REGISTER NOW
                </button>
              </div>
            </div>

            {/* Dynamic Event Ticker (Kiosk view) */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-5 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <MapPinIcon className="h-5 w-5 text-maroon" />
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">Upcoming Kiosk</h3>
              </div>
              <div className="h-36 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                {upcoming.map((event) => (
                  <div key={event.id || event._id} className="p-2.5 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between hover:bg-white/10 transition-all">
                    <div>
                      <div className="text-xs font-semibold text-white truncate max-w-[160px]">{event.title}</div>
                      <div className="text-[10px] text-white/50">{event.venue}</div>
                    </div>
                    <span className="text-[10px] bg-maroon/20 text-[#ff5f5f] px-2 py-0.5 rounded-full font-semibold border border-maroon/30">
                      {new Date(event.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (lg:col-span-4) - AI Assistant & Certificate Generator */}
          <div className="lg:col-span-4 space-y-6">
            {/* AI Assistant */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/40 flex flex-col">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                  <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">AI Assistant</h3>
                </div>
                <span className="text-[10px] text-white/50 bg-white/10 px-2 py-0.5 rounded">Active</span>
              </div>
              
              {/* Chat Messages */}
              <div className="h-40 overflow-y-auto space-y-2.5 pr-1 text-xs flex flex-col justify-start custom-scrollbar">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`p-2.5 rounded-xl max-w-[85%] leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-maroon text-white self-end'
                      : 'bg-white/10 text-white/90 self-start border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                ))}
                {isAiTyping && (
                  <div className="bg-white/10 text-white/90 self-start p-2.5 rounded-xl border border-white/5 text-[10px] font-mono animate-pulse">
                    AI Coordinator typing...
                  </div>
                )}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleChatSubmit} className="flex gap-2 pt-2 border-t border-white/10 mt-auto">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask AI Coordinator..."
                  className="flex-grow bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all placeholder-white/30"
                />
                <button
                  type="submit"
                  className="bg-maroon hover:bg-[#9a0000] text-white px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  Send
                </button>
              </form>
            </div>

            {/* Certificate Generator */}
            <div className="bg-black/60 backdrop-blur-md border border-white/10 p-6 rounded-2xl space-y-4 hover:border-white/20 transition-all duration-300 shadow-xl shadow-black/40">
              <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                <Award className="h-5 w-5 text-maroon" />
                <h3 className="text-sm font-semibold tracking-wider text-white/90 uppercase font-display">Your Certificate</h3>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  value={certStudentName}
                  onChange={(e) => setCertStudentName(e.target.value)}
                  placeholder="Enter Student Name..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all placeholder-white/30"
                />
                
                {/* Live Certificate Preview Card */}
                {certStudentName.trim() && (
                  <div className="border border-white/10 p-4 rounded-xl bg-gradient-to-br from-[#1c0d02] via-[#0d070b] to-[#04091a] relative overflow-hidden text-center shadow-lg animate-fadeIn">
                    <div className="absolute inset-0 bg-maroon/5 blur-xl pointer-events-none" />
                    <div className="text-[9px] uppercase tracking-[0.15em] text-[#e8702a] font-semibold">Certificate of Merit</div>
                    <div className="text-white font-playfair italic text-sm my-2 font-normal">Proudly Presented to</div>
                    <div className="text-base font-extrabold text-white tracking-tight border-b border-white/20 pb-1.5 max-w-[85%] mx-auto truncate font-display">
                      {certStudentName}
                    </div>
                    <div className="text-[9px] text-white/60 mt-2">
                      For successful participation & automated verification in Eventra.
                    </div>
                  </div>
                )}
                
                <button
                  onClick={handleDownloadCert}
                  className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold py-2.5 rounded-xl transition-all hover:scale-[1.02] active:scale-95 cursor-pointer"
                >
                  {isDownloading ? 'Downloading PDF...' : 'Download Certificate'}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Foreground Sci-Fi Terminal: Coding Challenge Mockup */}
        <div className="w-full max-w-7xl mx-auto mt-10 relative z-20">
          <div className="bg-[#050508]/90 border border-white/10 rounded-2xl overflow-hidden shadow-2xl hover:border-white/20 transition-all duration-300">
            {/* Terminal Header */}
            <div className="bg-white/5 px-5 py-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
                <span className="text-xs text-white/60 font-mono pl-3">coding_challenge.js</span>
              </div>
              <div className="flex items-center space-x-2.5 font-mono text-xs">
                <span className="text-white/50">TIME LEFT:</span>
                <span className="text-[#e8702a] font-bold tracking-wider animate-pulse">{countdown}</span>
              </div>
            </div>
            
            {/* Terminal Body */}
            <div className="p-6 font-mono text-xs sm:text-sm text-green-400 space-y-4 bg-black/90">
              <div className="text-white/50">{"// Complete the code statement to submit your project"}</div>
              <div className="flex items-start">
                <span className="text-[#e8702a] mr-4 select-none">1</span>
                <span>
                  <span className="text-purple-400">const</span> eventra = <span className="text-blue-400">new</span> <span className="text-yellow-300">Portal</span>(<span className="text-orange-300">"Eventra"</span>);
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-[#e8702a] mr-4 select-none">2</span>
                <span>
                  <span className="text-purple-400">function</span> <span className="text-blue-300">compete</span>(developer) {"{"}
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-[#e8702a] mr-4 select-none">3</span>
                <span className="pl-6">
                  <span className="text-purple-400">return</span> developer.<span className="text-blue-300">code</span>().<span className="text-blue-300">innovate</span>();
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-[#e8702a] mr-4 select-none">4</span>
                <span>{"}"}</span>
              </div>
              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-white/50 font-sans text-xs">
                <span>Console active &bull; System checks complete</span>
                <span className="font-mono text-green-500 animate-pulse">Running...</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features summary */}
      <section id="events-start" className="py-20 bg-[#0a0a0a] border-t border-b border-white/10 scroll-mt-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center space-y-4 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/20 text-maroon rounded-full mb-2 shadow-lg shadow-maroon/20">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white">Seamless Events</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Discover and register for technical challenges, hackathons, and creative cultural events in one central hub.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center space-y-4 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/20 text-maroon rounded-full mb-2 shadow-lg shadow-maroon/20">
                <Users className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white">Team Collaborations</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Register individually or assemble standard teams with roll numbers to participate in team challenges.
              </p>
            </div>

            <div className="p-8 bg-white/5 border border-white/10 rounded-2xl text-center space-y-4 hover:border-white/20 transition-all duration-300 hover:scale-[1.02] backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/20 text-maroon rounded-full mb-2 shadow-lg shadow-maroon/20">
                <Award className="h-6 w-6 text-white" />
              </div>
              <h3 className="font-display font-semibold text-lg text-white">Automated Certificates</h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Download instant, verified PDF certificates of merit and participation directly from your student dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming Events Section */}
      <section className="py-20 bg-black relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">Upcoming Featured Events</h2>
              <p className="text-white/60 mt-2">Get registered before the participant slots fill up!</p>
            </div>
            <Link
              to="/events/technical"
              className="text-maroon hover:opacity-85 flex items-center space-x-1.5 font-semibold text-sm mt-4 sm:mt-0 transition-all"
            >
              <span>Browse All Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcoming.map((event) => (
              <div
                key={event.id || event._id}
                className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden flex flex-col hover:border-white/20 hover:shadow-2xl hover:shadow-maroon/10 transition-all duration-300 hover:scale-[1.01]"
              >
                <div className="h-52 bg-[#1a1a1a] overflow-hidden relative">
                  <img
                    src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87'}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 px-3.5 py-1 bg-maroon text-white text-xs font-semibold rounded-full capitalize tracking-wider">
                    {event.category}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-4">
                  <h3 className="text-xl font-display font-bold text-white leading-snug">{event.title}</h3>
                  <p className="text-white/70 text-sm line-clamp-3 flex-grow">{event.description}</p>
                  <div className="space-y-3.5 pt-4 border-t border-white/10 text-sm text-white/60">
                    <div className="flex items-center space-x-2.5">
                      <Calendar className="h-4 w-4 text-maroon" />
                      <span>{new Date(event.date).toLocaleDateString(undefined, { dateStyle: 'medium' })}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <MapPin className="h-4 w-4 text-maroon" />
                      <span>{event.venue}</span>
                    </div>
                  </div>
                  <Link
                    to={event.category === 'technical' ? '/events/technical' : '/events/non-technical'}
                    className="mt-5 block text-center px-4 py-2.5 bg-maroon hover:bg-[#9a0000] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg active:scale-[0.98]"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-[#0a0a0a] border-t border-b border-white/10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">About Eventra Portal</h2>
              <p className="text-white/75 text-base leading-relaxed">
                Eventra is the definitive event planning and registration platform for our college. Built to foster innovation and student participation, our portal acts as a bridge between event organizers and students.
              </p>
              <p className="text-white/75 text-base leading-relaxed">
                By replacing paper rosters and manual design cycles, Eventra enables instant student onboarding, standard team formulations, real-time analytics, and automated PDF certificate issuance based on attendance and merits.
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 space-y-6 backdrop-blur-md shadow-inner">
              <h3 className="font-display font-bold text-xl text-white">Our Standard Operations</h3>
              <ul className="space-y-4 text-white/80">
                <li className="flex items-start">
                  <span className="text-maroon font-bold text-xl mr-3 leading-none">&bull;</span>
                  <span>Fully digital individual and team sign-ups.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-maroon font-bold text-xl mr-3 leading-none">&bull;</span>
                  <span>Verification of attendance on-site by faculty coordinators.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-maroon font-bold text-xl mr-3 leading-none">&bull;</span>
                  <span>Secure bulk certificate generation using PDF templates.</span>
                </li>
                <li className="flex items-start">
                  <span className="text-maroon font-bold text-xl mr-3 leading-none">&bull;</span>
                  <span>Detailed statistics dashboard tracking event popularity metrics.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-black relative z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-14">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">Get in Touch</h2>
            <p className="text-white/60 max-w-lg mx-auto">Have questions about upcoming schedules, sponsorships, or merit details? Drop us a line.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-colors backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/10 rounded-full text-maroon">
                <Mail className="h-5 w-5 text-white" />
              </div>
              <h4 className="font-semibold text-white font-display">Email Support</h4>
              <p className="text-sm text-white/70">events@college.edu</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-colors backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/10 rounded-full text-maroon">
                <Phone className="h-5 w-5 text-white" />
              </div>
              <h4 className="font-semibold text-white font-display">Call Helpline</h4>
              <p className="text-sm text-white/70">+1 (555) 123-4567</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-colors backdrop-blur-md">
              <div className="inline-flex p-3 bg-maroon/10 rounded-full text-maroon">
                <MapPinIcon className="h-5 w-5 text-white" />
              </div>
              <h4 className="font-semibold text-white font-display">Office Location</h4>
              <p className="text-sm text-white/70">Student Council Office, Block D</p>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-5 border border-white/10 p-8 sm:p-10 rounded-2xl bg-white/5 backdrop-blur-md">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-white/80 mb-2">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-white/80 mb-2">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all"
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-white/80 mb-2">Your Message</label>
              <textarea
                id="contact-message"
                required
                rows="4"
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all resize-none"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full px-4 py-3 bg-maroon hover:bg-[#9a0000] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-maroon/20 active:scale-[0.99] cursor-pointer"
            >
              Send Message
            </button>
            {contactSubmitted && (
              <div className="p-3 bg-maroon/20 text-white border border-maroon rounded-xl text-center text-sm font-semibold animate-fadeIn">
                Thank you! Your message has been sent successfully. Our team will get back to you shortly.
              </div>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
