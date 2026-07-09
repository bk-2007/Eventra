import React, { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-transparent min-h-screen relative z-10 font-sans">
      <div className="text-center space-y-4 mb-16 mt-6">
        <h1 className="text-4xl sm:text-5xl font-display font-bold text-white tracking-tight">Contact Support</h1>
        <p className="text-white/70 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          Get in touch with the Eventra Student Coordinating Committee for scheduling or award concerns.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-all hover:scale-[1.02] duration-300 backdrop-blur-md shadow-lg">
          <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
            <Mail className="h-6 w-6" />
          </div>
          <h3 className="font-display font-semibold text-white text-lg">Email Us</h3>
          <p className="text-sm text-white/80">events@college.edu</p>
          <p className="text-xs text-white/50">24h response time</p>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-all hover:scale-[1.02] duration-300 backdrop-blur-md shadow-lg">
          <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
            <Phone className="h-6 w-6" />
          </div>
          <h3 className="font-display font-semibold text-white text-lg">Call Helpdesk</h3>
          <p className="text-sm text-white/80">+1 (555) 123-4567</p>
          <p className="text-xs text-white/50">Mon - Fri, 9am - 5pm</p>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-3 hover:border-white/20 transition-all hover:scale-[1.02] duration-300 backdrop-blur-md shadow-lg">
          <div className="inline-flex p-3 bg-maroon/20 text-white rounded-full shadow-lg shadow-maroon/20">
            <MapPin className="h-6 w-6" />
          </div>
          <h3 className="font-display font-semibold text-white text-lg">Office Location</h3>
          <p className="text-sm text-white/80">Student Council, Block D</p>
          <p className="text-xs text-white/50">Academic Campus</p>
        </div>
      </div>

      {submitted && (
        <div className="p-4 mb-6 bg-maroon/20 border border-maroon text-white font-semibold rounded-xl flex items-center space-x-2.5 animate-fadeIn">
          <CheckCircle className="h-5 w-5" />
          <span>Thank you! Your message has been received. We will get back to you shortly.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6 border border-white/10 p-8 sm:p-10 rounded-2xl bg-white/5 backdrop-blur-md shadow-2xl">
        <h3 className="font-display font-bold text-xl text-white">Send a Message</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="contact-name-page" className="block text-sm font-medium text-white/80 mb-2">Name</label>
            <input
              id="contact-name-page"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
              placeholder="Varun Sharma"
            />
          </div>
          <div>
            <label htmlFor="contact-email-page" className="block text-sm font-medium text-white/80 mb-2">Email</label>
            <input
              id="contact-email-page"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans"
              placeholder="name@college.edu"
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message-page" className="block text-sm font-medium text-white/80 mb-2">Message</label>
          <textarea
            id="contact-message-page"
            required
            rows="5"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-maroon focus:bg-white/10 transition-all text-sm font-sans resize-none"
            placeholder="Type your message here..."
          ></textarea>
        </div>
        <button
          type="submit"
          className="w-full px-4 py-3 bg-maroon hover:bg-[#9a0000] text-white font-bold rounded-xl shadow-lg hover:shadow-maroon/20 hover:scale-[1.01] transition-all cursor-pointer"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default Contact;
