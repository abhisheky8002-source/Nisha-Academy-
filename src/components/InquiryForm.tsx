import React, { useState } from 'react';
import { COURSES } from '../data';
import { InquiryFormData } from '../types';
import { LucideIcon } from './LucideIcon';
import { motion, AnimatePresence } from 'motion/react';

interface InquiryFormProps {
  initialCourseId?: string;
  onSuccessClose?: () => void;
}

export function InquiryForm({ initialCourseId = '', onSuccessClose }: InquiryFormProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    phone: '',
    email: '',
    courseOfInterest: initialCourseId,
    currentClassGrade: '',
    preferredTiming: 'Afternoon (3 PM - 6 PM)',
    message: ''
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.fullName.trim()) {
      setErrorMessage('Please enter student or parent full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.length < 10) {
      setErrorMessage('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.courseOfInterest) {
      setErrorMessage('Please select a course or program of interest.');
      return;
    }

    setLoading(true);

    // Simulate an API call with high professional reliability
    setTimeout(() => {
      const generatedRef = "NA-" + Math.floor(100000 + Math.random() * 900000);
      setRefNumber(generatedRef);
      setLoading(false);
      setSubmitted(true);
      
      // Save to local storage mock register for display demo
      try {
        const existing = JSON.parse(localStorage.getItem('nisha_academy_inquiries') || '[]');
        existing.push({
          ...formData,
          id: generatedRef,
          date: new Date().toISOString()
        });
        localStorage.setItem('nisha_academy_inquiries', JSON.stringify(existing));
      } catch (err) {
        console.warn("Storage warning:", err);
      }
    }, 1200);
  };

  return (
    <div id="counseling-card" className="bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100 relative">
      <div className="bg-brand-navy p-6 md:p-8 text-white relative">
        <div className="absolute top-0 right-0 p-8 opacity-10">
          <LucideIcon name="CalendarCheck" size={120} />
        </div>
        <div className="flex items-center gap-2 text-brand-gold font-heading text-xs uppercase tracking-wider font-semibold mb-2">
          <LucideIcon name="Sparkles" size={14} />
          <span>Syllabus Enrollment Open</span>
        </div>
        <h3 className="font-heading text-2xl font-bold tracking-tight text-white">Book Free counseling Session</h3>
        <p className="text-slate-300 text-sm mt-1">Get custom study charts and mapping advice from Delhi’s top academy.</p>
      </div>

      <div className="p-6 md:p-8">
        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.form 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              onSubmit={handleSubmit} 
              className="space-y-4"
            >
              {errorMessage && (
                <div id="form-error" className="p-3 bg-red-50 text-red-600 rounded-lg text-xs flex items-start gap-2 border border-red-100 font-medium transition-all">
                  <LucideIcon name="AlertCircle" size={16} className="shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div>
                <label htmlFor="fullName" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <LucideIcon name="Users" size={16} />
                  </span>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Enter Student or Parent Name"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-all text-ellipsis"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Mobile Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                      <span className="text-xs font-bold leading-normal">+91</span>
                    </span>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      maxLength={10}
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="98765 43210"
                      className="w-full pl-12 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Email Address
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                      <span className="text-xs font-bold leading-normal">@</span>
                    </span>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="name@gmail.com"
                      className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="courseOfInterest" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Program / Course <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="courseOfInterest"
                    name="courseOfInterest"
                    required
                    value={formData.courseOfInterest}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition-all"
                  >
                    <option value="">Select Course...</option>
                    <optgroup label="School Education">
                      {COURSES.filter(c => c.category === 'school').map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Higher Education">
                      {COURSES.filter(c => c.category === 'higher').map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </optgroup>
                    <optgroup label="Entrance Exams">
                      {COURSES.filter(c => c.category === 'entrance').map(c => (
                        <option key={c.id} value={c.name}>{c.name}</option>
                      ))}
                    </optgroup>
                  </select>
                </div>

                <div>
                  <label htmlFor="currentClassGrade" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                    Current Class / College Year
                  </label>
                  <input
                    type="text"
                    id="currentClassGrade"
                    name="currentClassGrade"
                    value={formData.currentClassGrade}
                    onChange={handleInputChange}
                    placeholder="e.g., Class 11 Commerce, B.Com 2nd Yr"
                    className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="preferredTiming" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Preferred Call/Visit Timing
                </label>
                <select
                  id="preferredTiming"
                  name="preferredTiming"
                  value={formData.preferredTiming}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:border-brand-blue focus:bg-white transition-all"
                >
                  <option value="Morning (10 AM - 12 PM)">Morning (10 AM - 12 PM)</option>
                  <option value="Afternoon (12 PM - 3 PM)">Afternoon (12 PM - 3 PM)</option>
                  <option value="Late Afternoon (3 PM - 6 PM)">Late Afternoon (3 PM - 6 PM)</option>
                  <option value="Evening (6 PM - 8 PM)">Evening (6 PM - 8 PM)</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1">
                  Specific Learning Concerns or Weak Subjects
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about difficult subjects (e.g. Accounts, Costing) or boards goal so that our coordinator matches correct faculty profiles..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-brand-blue focus:bg-white transition-all resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-brand-blue text-white rounded-lg text-sm font-heading font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-brand-blue/10 active:scale-[0.98] disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Registering session...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Free Counseling Session</span>
                    <LucideIcon name="ArrowRight" size={16} />
                  </>
                )}
              </button>
            </motion.form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-6 px-4"
            >
              <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto mb-4 border border-emerald-100">
                <LucideIcon name="CheckCircle2" size={32} />
              </div>
              <h4 className="font-heading text-xl font-bold text-slate-900">Counseling slot locked!</h4>
              <p className="text-slate-600 text-sm mt-2 max-w-sm mx-auto">
                Thank you <strong className="text-slate-800">{formData.fullName}</strong>. Your guidance appointment has been recorded.
              </p>

              <div className="my-6 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200 inline-block text-left w-full max-w-xs">
                <div className="text-xs text-slate-500 font-mono tracking-wider uppercase">Reference Appointment Ref</div>
                <div className="text-lg font-heading font-bold text-brand-navy tracking-tight">{refNumber}</div>
                <div className="h-px bg-slate-200 my-2"></div>
                <div className="space-y-1.5 text-xs text-slate-600 font-sans">
                  <div className="flex gap-2">
                    <span className="font-semibold text-slate-800">Course:</span> <span>{formData.courseOfInterest}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-semibold text-slate-800">Timing:</span> <span>{formData.preferredTiming}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="font-semibold text-slate-800">Assigned:</span> <span className="text-brand-blue font-medium">Senior Academic Advisor</span>
                  </div>
                </div>
              </div>

              <div className="bg-brand-sky/50 p-3 rounded-lg text-xs text-brand-blue border border-brand-sky flex items-center justify-center gap-2 max-w-xs mx-auto mb-6">
                <LucideIcon name="Clock" size={14} className="shrink-0" />
                <span>Our coordinator will call you in 30 minutes.</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 justify-center">
                <a
                  href={`https://wa.me/919811000000?text=Hello%20Nisha%20Academy%2C%20I%20have%20booked%20a%20counseling%20session%20with%20Ref%20ID%20${refNumber}.%20Can%20we%20confirm%20the%20details%3F`}
                  target="_blank"
                  rel="noreferrer referrer"
                  className="px-4 py-2 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.114-2.904-6.986C16.257 1.88 13.774.85 11.147.85c-5.443 0-9.87 4.42-9.874 9.865-.001 1.777.464 3.51 1.346 5.048L1.6 22.148l6.568-1.722z" />
                  </svg>
                  <span>Connect on WhatsApp</span>
                </a>
                
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    if (onSuccessClose) onSuccessClose();
                  }}
                  className="px-4 py-2 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-lg text-xs font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  Book Another Session
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
