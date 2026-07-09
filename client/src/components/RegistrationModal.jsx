import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';
import { X, Plus, Trash2 } from 'lucide-react';

const RegistrationModal = ({ event, onClose, onSuccess }) => {
  const { user } = useAuth();
  const [isTeam, setIsTeam] = useState(false);
  const [teamName, setTeamName] = useState('');
  const [phone, setPhone] = useState('');
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});

  // Individual info from user context
  const [formData, setFormData] = useState({
    name: user?.name || '',
    rollNumber: user?.rollNumber || '',
    branch: user?.branch || '',
    year: user?.year || '',
    email: user?.email || '',
  });

  const modalRef = useRef(null);

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        rollNumber: user.rollNumber || '',
        branch: user.branch || '',
        year: user.year || '',
        email: user.email || '',
      });
    }
  }, [user]);

  // Trap focus and handle Escape key close
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.focus();
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const handleTabTrap = (e) => {
      if (e.key !== 'Tab' || !modalRef.current) return;
      
      const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
      const focusableElements = Array.from(modalRef.current.querySelectorAll(focusableSelectors))
        .filter(el => !el.disabled && el.tabIndex !== -1);
      
      if (focusableElements.length === 0) return;

      const first = focusableElements[0];
      const last = focusableElements[focusableElements.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          last.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === last) {
          first.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keydown', handleTabTrap);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keydown', handleTabTrap);
    };
  }, [onClose]);

  const addTeamMember = () => {
    // Check if slots are available based on maxParticipants
    const currentTotal = teamMembers.length + 1; // plus leader
    if (event.maxParticipants && currentTotal >= event.maxParticipants) {
      alert(`This event allows a maximum of ${event.maxParticipants} members per team.`);
      return;
    }

    setTeamMembers([
      ...teamMembers,
      { name: '', rollNumber: '', branch: '', year: '1st Year', email: '', phone: '' }
    ]);
  };

  const getFilledMembersCount = () => {
    return teamMembers.filter(
      (m) => m.name || m.rollNumber || m.branch || m.email || m.phone
    ).length;
  };

  const removeTeamMember = (index) => {
    const member = teamMembers[index];
    const isThisMemberFilled = !!(
      member.name ||
      member.rollNumber ||
      member.branch ||
      member.email ||
      member.phone
    );
    const filledCount = getFilledMembersCount();

    if (filledCount > 1 && isThisMemberFilled) {
      const confirmed = window.confirm(`Are you sure you want to remove Team Member ${index + 1}?`);
      if (!confirmed) return;
    }

    setTeamMembers(teamMembers.filter((_, i) => i !== index));
    setFieldErrors((prev) => {
      const next = { ...prev };
      if (next.members) {
        const nextMembers = [...next.members];
        nextMembers.splice(index, 1);
        if (nextMembers.every((m) => !m)) {
          delete next.members;
        } else {
          next.members = nextMembers;
        }
      }
      return next;
    });
  };

  const handleMemberChange = (index, field, value) => {
    const updated = [...teamMembers];
    updated[index][field] = value;
    setTeamMembers(updated);

    // Clear specific field error
    if (fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index][field]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        const nextMembers = [...next.members];
        const nextMemberErrs = { ...nextMembers[index] };
        delete nextMemberErrs[field];
        if (Object.keys(nextMemberErrs).length === 0) {
          nextMembers[index] = null;
        } else {
          nextMembers[index] = nextMemberErrs;
        }
        if (nextMembers.every((m) => !m)) {
          delete next.members;
        } else {
          next.members = nextMembers;
        }
        return next;
      });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!phone) {
      errors.phone = 'Phone number is required';
    }
    if (isTeam) {
      if (!teamName) {
        errors.teamName = 'Team name is required';
      }
      if (teamMembers.length === 0) {
        errors.teamList = 'Please add at least one team member';
      } else {
        const memberErrors = [];
        teamMembers.forEach((m, idx) => {
          const mErrs = {};
          if (!m.name) mErrs.name = 'Name is required';
          if (!m.rollNumber) mErrs.rollNumber = 'Roll number is required';
          if (!m.branch) mErrs.branch = 'Branch is required';
          if (!m.email) mErrs.email = 'Email is required';
          if (!m.phone) mErrs.phone = 'Phone is required';
          if (Object.keys(mErrs).length > 0) {
            memberErrors[idx] = mErrs;
          }
        });
        if (memberErrors.some((e) => e)) {
          errors.members = memberErrors;
        }
      }
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const payload = {
        eventId: event._id || event.id,
        isTeam,
        phone,
        ...(isTeam ? { teamName, teamMembers } : {})
      };

      await API.post('/api/register', payload);
      onSuccess(event._id || event.id);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register. You might already be registered.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-0 sm:p-4 overflow-y-auto backdrop-blur-md animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={modalRef}
        tabIndex="-1"
        className="bg-[#0e0e12] border border-white/10 w-full h-full sm:h-auto sm:max-w-2xl overflow-hidden shadow-2xl sm:max-h-[90vh] flex flex-col rounded-none sm:rounded-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="border-b border-white/10 p-5 flex justify-between items-center bg-[#0d0d11] shrink-0 font-sans">
          <div>
            <h3 className="text-xl font-display font-bold text-white">Register for {event.title}</h3>
            <p className="text-xs text-white/60 mt-1">Type: {event.type} | Venue: {event.venue}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white/70 hover:text-white focus:outline-none p-1 transition-all rounded-lg hover:bg-white/5 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-grow space-y-6 bg-[#0e0e12] text-white">
          {error && (
            <div className="p-3 bg-maroon/20 border border-maroon text-white text-sm font-semibold rounded-xl animate-fadeIn">
              {error}
            </div>
          )}

          {/* Registration Type Segmented Control */}
          <div className="font-sans">
            <label className="block text-sm font-medium text-white/80 mb-2">Registration Type</label>
            <div className="flex border border-white/10 rounded-xl p-1 bg-white/5 w-full shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsTeam(false);
                  setFieldErrors({});
                }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  !isTeam
                    ? 'bg-maroon text-white shadow-md'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                Individual Registration
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsTeam(true);
                  setFieldErrors({});
                }}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                  isTeam
                    ? 'bg-maroon text-white shadow-md'
                    : 'text-white/80 hover:text-white hover:bg-white/5'
                }`}
              >
                Team Registration
              </button>
            </div>
          </div>

          {/* Basic Student Information (Pre-populated) */}
          <div className="space-y-4 font-sans">
            <h4 className="font-display font-semibold text-md text-white border-b border-white/10 pb-1.5 shrink-0">
              Leader / Registrant Info
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">Student Name (Auto-filled)</label>
                <input
                  type="text"
                  disabled
                  value={formData.name}
                  className="w-full px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">Roll Number (Auto-filled)</label>
                <input
                  type="text"
                  disabled
                  value={formData.rollNumber}
                  className="w-full px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">Branch (Auto-filled)</label>
                <input
                  type="text"
                  disabled
                  value={formData.branch}
                  className="w-full px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/60 mb-1.5">Year (Auto-filled)</label>
                <input
                  type="text"
                  disabled
                  value={formData.year}
                  className="w-full px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-white/60 mb-1.5">Email (Auto-filled)</label>
                <input
                  type="email"
                  disabled
                  value={formData.email}
                  className="w-full px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-sm text-white/50 cursor-not-allowed"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="modal-phone" className="block text-xs font-medium text-white/80 mb-1.5">
                  Phone Number <span className="text-maroon font-bold text-red-500">*</span>
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (fieldErrors.phone) {
                      setFieldErrors(prev => {
                        const next = { ...prev };
                        delete next.phone;
                        return next;
                      });
                    }
                  }}
                  className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-sm text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                    fieldErrors.phone ? 'border-red-500 bg-red-950/10' : 'border-white/10'
                  }`}
                />
                {fieldErrors.phone && (
                  <span className="text-xs text-red-400 font-medium mt-1.5 block">{fieldErrors.phone}</span>
                )}
              </div>
            </div>
          </div>

          {/* Team Registration Specifics */}
          {isTeam && (
            <div className="space-y-4 pt-2 font-sans">
              <div className="border-b border-white/10 pb-2 flex justify-between items-center shrink-0">
                <h4 className="font-display font-semibold text-md text-white">
                  Team Details
                </h4>
                <button
                  type="button"
                  onClick={addTeamMember}
                  className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-maroon hover:bg-[#9a0000] text-white rounded-lg text-xs font-semibold hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Member</span>
                </button>
              </div>

              {fieldErrors.teamList && (
                <div className="p-3 bg-red-950/20 border border-red-500 text-red-400 text-xs font-semibold rounded-xl text-center">
                  {fieldErrors.teamList}
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label htmlFor="modal-team-name" className="block text-xs font-medium text-white/80 mb-1.5">
                    Team Name <span className="text-maroon font-bold text-red-500">*</span>
                  </label>
                  <input
                    id="modal-team-name"
                    type="text"
                    placeholder="Enter team name"
                    value={teamName}
                    onChange={(e) => {
                      setTeamName(e.target.value);
                      if (fieldErrors.teamName) {
                        setFieldErrors(prev => {
                          const next = { ...prev };
                          delete next.teamName;
                          return next;
                        });
                      }
                    }}
                    className={`w-full px-4 py-2.5 bg-white/5 border rounded-xl text-sm text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                      fieldErrors.teamName ? 'border-red-500 bg-red-950/10' : 'border-white/10'
                    }`}
                  />
                  {fieldErrors.teamName && (
                    <span className="text-xs text-red-400 font-medium mt-1.5 block">{fieldErrors.teamName}</span>
                  )}
                </div>

                {teamMembers.map((member, index) => (
                  <div key={index} className="border border-white/10 rounded-xl p-4 space-y-4 bg-white/5 relative">
                    <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                      <span className="text-xs font-bold text-white font-display">Team Member {index + 1}</span>
                      <button
                        type="button"
                        onClick={() => removeTeamMember(index)}
                        className="text-white/60 hover:text-red-400 p-1.5 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
                        title="Remove member"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Name <span className="text-maroon font-bold text-red-500">*</span></label>
                        <input
                          type="text"
                          placeholder="Full name"
                          value={member.name}
                          onChange={(e) => handleMemberChange(index, 'name', e.target.value)}
                          className={`w-full px-2.5 py-1.5 bg-white/5 border rounded-lg text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                            fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].name
                              ? 'border-red-500 bg-red-950/10'
                              : 'border-white/10'
                          }`}
                        />
                        {fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].name && (
                          <span className="text-[10px] text-red-400 font-medium mt-1 block font-sans">
                            {fieldErrors.members[index].name}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Roll Number <span className="text-maroon font-bold text-red-500">*</span></label>
                        <input
                          type="text"
                          placeholder="e.g. CS101"
                          value={member.rollNumber}
                          onChange={(e) => handleMemberChange(index, 'rollNumber', e.target.value)}
                          className={`w-full px-2.5 py-1.5 bg-white/5 border rounded-lg text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                            fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].rollNumber
                              ? 'border-red-500 bg-red-950/10'
                              : 'border-white/10'
                          }`}
                        />
                        {fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].rollNumber && (
                          <span className="text-[10px] text-red-400 font-medium mt-1 block font-sans">
                            {fieldErrors.members[index].rollNumber}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Branch <span className="text-maroon font-bold text-red-500">*</span></label>
                        <input
                          type="text"
                          placeholder="e.g. CSE"
                          value={member.branch}
                          onChange={(e) => handleMemberChange(index, 'branch', e.target.value)}
                          className={`w-full px-2.5 py-1.5 bg-white/5 border rounded-lg text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                            fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].branch
                              ? 'border-red-500 bg-red-950/10'
                              : 'border-white/10'
                          }`}
                        />
                        {fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].branch && (
                          <span className="text-[10px] text-red-400 font-medium mt-1 block font-sans">
                            {fieldErrors.members[index].branch}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Year <span className="text-maroon font-bold text-red-500">*</span></label>
                        <select
                          value={member.year}
                          onChange={(e) => handleMemberChange(index, 'year', e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-[#0e0e12] border border-white/10 rounded-lg text-xs text-white focus:outline-none focus:border-maroon transition-all"
                        >
                          <option value="1st Year">1st Year</option>
                          <option value="2nd Year">2nd Year</option>
                          <option value="3rd Year">3rd Year</option>
                          <option value="4th Year">4th Year</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Email <span className="text-maroon font-bold text-red-500">*</span></label>
                        <input
                          type="email"
                          placeholder="student@college.edu"
                          value={member.email}
                          onChange={(e) => handleMemberChange(index, 'email', e.target.value)}
                          className={`w-full px-2.5 py-1.5 bg-white/5 border rounded-lg text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                            fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].email
                              ? 'border-red-500 bg-red-950/10'
                              : 'border-white/10'
                          }`}
                        />
                        {fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].email && (
                          <span className="text-[10px] text-red-400 font-medium mt-1 block font-sans">
                            {fieldErrors.members[index].email}
                          </span>
                        )}
                      </div>
                      <div>
                        <label className="block text-[10px] font-medium text-white/70 mb-1">Phone <span className="text-maroon font-bold text-red-500">*</span></label>
                        <input
                          type="tel"
                          placeholder="Phone number"
                          value={member.phone}
                          onChange={(e) => handleMemberChange(index, 'phone', e.target.value)}
                          className={`w-full px-2.5 py-1.5 bg-white/5 border rounded-lg text-xs text-white focus:outline-none focus:border-maroon focus:bg-white/10 transition-all ${
                            fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].phone
                              ? 'border-red-500 bg-red-950/10'
                              : 'border-white/10'
                          }`}
                        />
                        {fieldErrors.members && fieldErrors.members[index] && fieldErrors.members[index].phone && (
                          <span className="text-[10px] text-red-400 font-medium mt-1 block font-sans">
                            {fieldErrors.members[index].phone}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={addTeamMember}
                  className="w-full py-2.5 border border-dashed border-white/20 text-white/80 hover:text-white hover:border-white/40 rounded-xl text-sm font-semibold flex items-center justify-center space-x-1.5 transition-all active:scale-[0.99] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Team Member</span>
                </button>
              </div>
            </div>
          )}
        </form>

        {/* Footer inside modal */}
        <div className="p-5 border-t border-white/10 flex justify-end space-x-3 bg-[#0a0a0d] shrink-0 font-sans">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border border-white/10 text-white rounded-xl hover:bg-white/5 text-sm font-medium transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="px-6 py-2.5 bg-maroon hover:bg-[#9a0000] text-white rounded-xl font-bold transition-all text-sm disabled:opacity-50 flex items-center justify-center space-x-2 cursor-pointer shadow-lg hover:shadow-maroon/20"
          >
            {loading && (
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            )}
            <span>{loading ? 'Registering...' : 'Submit Registration'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegistrationModal;
