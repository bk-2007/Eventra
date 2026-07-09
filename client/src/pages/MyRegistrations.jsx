import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { Calendar, MapPin, CheckCircle2, XCircle, AlertCircle, Users } from 'lucide-react';

const MyRegistrations = () => {
  const { user } = useAuth();
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const response = await API.get('/api/registrations');
        setRegistrations(response.data);
      } catch (err) {
        setError('Failed to fetch registrations.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRegistrations();
  }, []);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'present':
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-green-950/20 border border-green-500 text-green-400 text-xs font-semibold rounded-full uppercase">
            <CheckCircle2 className="h-3 w-3" />
            <span>Present</span>
          </span>
        );
      case 'absent':
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-red-950/20 border border-red-500 text-red-400 text-xs font-semibold rounded-full uppercase">
            <XCircle className="h-3 w-3" />
            <span>Absent</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center space-x-1 px-3 py-1 bg-white/5 border border-white/30 text-white/80 text-xs font-semibold rounded-full uppercase">
            <AlertCircle className="h-3 w-3 animate-pulse" />
            <span>Pending</span>
          </span>
        );
    }
  };

  if (!user) {
    return <div className="text-center py-10 font-display text-white animate-pulse">Please log in to view registrations.</div>;
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 bg-transparent min-h-screen relative z-10 font-sans">
      <div className="space-y-6">
        <div className="mt-6 border-b border-white/10 pb-4">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white tracking-tight">My Registrations</h1>
          <p className="text-white/70 mt-1.5">Check your registered events, team list, and attendance verification status.</p>
        </div>

        {error && (
          <div className="p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl animate-fadeIn">
            {error}
          </div>
        )}

        {loading ? (
          <div className="text-center py-10 font-display text-white/80 animate-pulse">Loading registrations...</div>
        ) : registrations.length === 0 ? (
          <div className="border border-white/10 border-dashed rounded-2xl p-12 text-center space-y-4 bg-white/5">
            <Calendar className="h-12 w-12 text-white/40 mx-auto" />
            <p className="text-white font-medium">You haven't registered for any events yet.</p>
            <p className="text-xs text-white/60">Go to the Technical or Non-Technical event pages to get registered!</p>
          </div>
        ) : (
          <div className="space-y-6">
            {registrations.map((reg) => {
              const event = reg.eventId;
              if (!event) return null;

              return (
                <div key={reg._id} className="border border-white/10 rounded-2xl bg-white/5 p-6 hover:border-white/20 hover:shadow-2xl transition-all duration-300 flex flex-col space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-3 gap-2">
                    <div>
                      <span className="px-2 py-0.5 bg-white/10 text-white text-[10px] uppercase font-bold rounded">
                        {event.category}
                      </span>
                      <h3 className="text-xl font-display font-bold text-white mt-2 leading-snug">{event.title}</h3>
                    </div>
                    <div>
                      {getStatusBadge(reg.attendanceStatus)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-white/80">
                    <div className="flex items-center space-x-2.5">
                      <Calendar className="h-4.5 w-4.5 text-white/70" />
                      <span>{new Date(event.date).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })}</span>
                    </div>
                    <div className="flex items-center space-x-2.5">
                      <MapPin className="h-4.5 w-4.5 text-white/70" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  {/* Team Registration details */}
                  {reg.isTeam && (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3">
                      <div className="flex items-center space-x-2 border-b border-white/10 pb-1.5">
                        <Users className="h-4 w-4 text-white" />
                        <span className="text-sm font-semibold text-white font-display">Team Registration</span>
                      </div>
                      <div className="text-xs space-y-2 text-white/80">
                        <p><strong>Team Name:</strong> {reg.teamName}</p>
                        <div>
                          <strong>Members:</strong>
                          <ul className="list-disc list-inside mt-1.5 space-y-1.5 pl-1 text-white/70">
                            {reg.teamMembers?.map((m, idx) => (
                              <li key={idx}>
                                {m.name} ({m.rollNumber} - {m.branch}, {m.year})
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="text-[10px] text-white/50 text-right font-mono">
                    Registered on: {new Date(reg.registrationDate).toLocaleDateString()}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyRegistrations;
