import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { nonTechnicalEvents } from '../services/mockData';
import RegistrationModal from '../components/RegistrationModal';
import { Calendar, MapPin, Users, CheckCircle, Search, X, AlertCircle } from 'lucide-react';

const NonTechnicalEvents = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all'); // all, individual, team
  const [registeredEventIds, setRegisteredEventIds] = useState(new Set());
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const fetchEventsAndRegistrations = async () => {
      try {
        const response = await API.get('/api/events');
        // Filter only non-technical events
        const nonTech = response.data.filter((e) => e.category === 'non-technical');
        setEvents(nonTech.length > 0 ? nonTech : nonTechnicalEvents);
      } catch (err) {
        console.log('Error loading events, using mock instead', err);
        setEvents(nonTechnicalEvents);
      } finally {
        setLoading(false);
      }

      if (user) {
        try {
          const regResponse = await API.get('/api/registrations');
          const ids = new Set(
            regResponse.data.map((r) => r.eventId?._id || r.eventId?.id || r.eventId)
          );
          setRegisteredEventIds(ids);
        } catch (err) {
          console.log('Error loading user registrations', err);
        }
      }
    };
    fetchEventsAndRegistrations();
  }, [user]);

  const handleRegisterClick = (event) => {
    if (!user) {
      alert('Please log in or sign up to register for events.');
      navigate('/login', { state: { from: '/events/non-technical' } });
      return;
    }
    
    if (user.role === 'admin') {
      alert('Administrators cannot register for events.');
      return;
    }

    setSelectedEvent(event);
  };

  const handleRegistrationSuccess = (eventId) => {
    setSelectedEvent(null);
    if (eventId) {
      setRegisteredEventIds((prev) => {
        const next = new Set(prev);
        next.add(eventId);
        return next;
      });
    }
    setSuccessMessage('Registration successful! Check details in "My Registrations"');
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  const filteredEvents = events.filter((e) => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (typeFilter === 'all') return matchesSearch;
    if (typeFilter === 'individual') {
      return matchesSearch && e.type.toLowerCase().includes('individual');
    }
    if (typeFilter === 'team') {
      return matchesSearch && e.type.toLowerCase().includes('team');
    }
    return matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8 bg-transparent min-h-screen relative z-10 font-sans">
      {/* Header */}
      <div className="text-center space-y-4 mb-12 mt-6">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">Non-Technical Events</h1>
        <p className="text-white/70 max-w-xl mx-auto text-base sm:text-lg leading-relaxed">
          Unleash your creativity in debate, treasure hunts, photography challenge, drawing, and stage performances.
        </p>
      </div>

      {successMessage && (
        <div className="max-w-md mx-auto mb-6 p-4 bg-green-950/20 border border-green-500 text-white font-semibold rounded-xl flex items-center space-x-2.5 shadow-lg animate-fadeIn">
          <CheckCircle className="h-5 w-5 text-green-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Filter and Search controls */}
      <div className="max-w-3xl mx-auto mb-12 flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Search */}
        <div className="w-full sm:w-80 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-white/50" />
          </div>
          <input
            type="text"
            placeholder="Search non-technical events..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-white/50 hover:text-white transition-all cursor-pointer"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex space-x-1.5 border border-white/10 rounded-xl p-1 bg-white/5 w-full sm:w-auto backdrop-blur-md">
          <button
            onClick={() => setTypeFilter('all')}
            className={`flex-grow sm:flex-none px-5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              typeFilter === 'all'
                ? 'bg-maroon text-white shadow-md'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setTypeFilter('individual')}
            className={`flex-grow sm:flex-none px-5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              typeFilter === 'individual'
                ? 'bg-maroon text-white shadow-md'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            Individual
          </button>
          <button
            onClick={() => setTypeFilter('team')}
            className={`flex-grow sm:flex-none px-5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              typeFilter === 'team'
                ? 'bg-maroon text-white shadow-md'
                : 'text-white/80 hover:text-white hover:bg-white/10'
            }`}
          >
            Team
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 font-display text-white/80 animate-pulse">Loading events...</div>
      ) : filteredEvents.length === 0 ? (
        <div className="text-center py-16 border border-white/10 border-dashed rounded-2xl space-y-4 max-w-md mx-auto bg-white/5 backdrop-blur-md">
          <AlertCircle className="h-12 w-12 text-white/40 mx-auto" />
          <h3 className="font-display font-bold text-lg text-white">No Events Found</h3>
          <p className="text-sm text-white/60 font-sans leading-relaxed">
            We couldn't find any events matching your criteria. Try adjusting your search query or filters.
          </p>
          <button
            onClick={() => { setSearchQuery(''); setTypeFilter('all'); }}
            className="px-5 py-2 bg-maroon hover:bg-[#9a0000] text-white text-sm font-semibold rounded-xl transition-all cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => {
            const isRegistered = registeredEventIds.has(event._id || event.id);
            return (
              <div key={event.id || event._id} className="border border-white/10 rounded-2xl bg-white/5 overflow-hidden flex flex-col hover:border-white/20 hover:shadow-2xl hover:shadow-maroon/10 hover:-translate-y-1 transition-all duration-300">
                <div className="h-52 bg-[#1a1a1a] overflow-hidden relative">
                  <img
                    src={event.image || 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba'}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <span className="absolute top-4 right-4 px-3.5 py-1 bg-maroon text-white text-xs font-semibold rounded-full uppercase tracking-wider">
                    {event.type}
                  </span>
                </div>
                <div className="p-6 flex flex-col flex-grow space-y-4 font-sans">
                  {/* Category & Type Badges */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 bg-white/10 text-white font-bold rounded">
                      {event.type.toLowerCase().includes('team') ? 'Team' : 'Individual'}
                    </span>
                    <span className="text-[10px] text-white/50 font-mono font-bold uppercase tracking-wider">{event.category}</span>
                  </div>

                  <h3 className="text-xl font-display font-bold text-white leading-snug">{event.title}</h3>
                  <p className="text-white/70 text-sm line-clamp-3 flex-grow leading-relaxed">{event.description}</p>
                  
                  <div className="space-y-3.5 pt-4 border-t border-white/10 text-sm text-white/60">
                    <div className="flex items-center space-x-2.5">
                      <Calendar className="h-4 w-4 text-maroon shrink-0 text-white" />
                      <span>{new Date(event.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <MapPin className="h-4 w-4 text-maroon shrink-0 text-white" />
                      <span>{event.venue}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <Users className="h-4 w-4 text-maroon shrink-0 text-white" />
                      <span>Slots: <strong className="text-white font-semibold">{event.maxParticipants} max participants</strong></span>
                    </div>
                  </div>

                  {isRegistered ? (
                    <button
                      disabled
                      className="mt-5 w-full py-2.5 bg-green-950/20 border border-green-500 text-green-400 font-bold rounded-xl flex items-center justify-center space-x-2 cursor-not-allowed"
                    >
                      <CheckCircle className="h-4 w-4 text-green-400" />
                      <span>Registered ✓</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleRegisterClick(event)}
                      className="mt-5 w-full py-2.5 bg-maroon hover:bg-[#9a0000] text-white font-semibold rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-maroon/20 active:scale-[0.98] cursor-pointer"
                    >
                      Register Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedEvent && (
        <RegistrationModal
          event={selectedEvent}
          onClose={() => setSelectedEvent(null)}
          onSuccess={handleRegistrationSuccess}
        />
      )}
    </div>
  );
};

export default NonTechnicalEvents;
