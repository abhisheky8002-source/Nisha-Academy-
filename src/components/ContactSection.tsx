import { useState } from 'react';
import { LucideIcon } from './LucideIcon';
import { InquiryForm } from './InquiryForm';
import { motion } from 'motion/react';

export function ContactSection() {
  const [activeTab, setActiveTab] = useState<'details' | 'hours'>('details');

  return (
    <section id="contact-section" className="py-16 md:py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information & Maps (7 cols on Desktop) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="text-left">
              <span className="text-xs font-bold font-heading text-brand-blue bg-brand-sky px-3 py-1 rounded-full uppercase tracking-wider">
                Locate or Call Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-navy mt-3 leading-tight">
                Visit our Vikaspuri <span className="text-brand-blue font-normal italic">Academy Site</span>
              </h2>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 max-w-xl">
                Nisha Academy is situated right in the center of Vikaspuri’s primary commercial avenue, near the landmarks of PVR West Delhi. You are welcome to drop by for in-person counseling.
              </p>
            </div>

            {/* Structured Details Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-xl border border-slate-150 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-sky text-brand-blue flex items-center justify-center shrink-0">
                  <LucideIcon name="MapPin" size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Our address</div>
                  <address className="text-xs font-semibold text-brand-navy mt-1.5 not-italic leading-relaxed">
                    GG-1/143 B, 1st Floor,<br />
                    Near PVR, PVR Road,<br />
                    Vikaspuri, Delhi – 110018
                  </address>
                  <div className="text-[10px] text-brand-gold font-bold uppercase tracking-wider mt-1.5 flex items-center gap-1">
                    <LucideIcon name="Navigation" size={10} />
                    <span>Landmark: Near PVR Vikaspuri</span>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-slate-150 flex gap-4">
                <div className="w-10 h-10 rounded-lg bg-brand-gold-light text-brand-gold flex items-center justify-center shrink-0">
                  <LucideIcon name="Clock" size={18} />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">Academy timings</div>
                  <div className="text-xs font-semibold text-brand-navy mt-2 space-y-1">
                    <div className="flex justify-between gap-10">
                      <span>Mon - Sun:</span>
                      <span className="text-brand-blue">10:00 AM – 8:00 PM</span>
                    </div>
                    <div className="text-[10px] text-slate-500 italic mt-1 font-sans">
                      *Open all 7 days for doubt-clinics & revisions
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Help Call Center */}
            <div className="p-6 bg-brand-navy rounded-2xl text-white flex flex-col sm:flex-row shadow-lg justify-between items-center gap-6 relative overflow-hidden">
              <div className="text-left relative z-10">
                <div className="text-[10px] uppercase tracking-widest text-[#25D366] font-bold flex items-center gap-1">
                  <span>● Live Consultation Available</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-white mt-1">Prefer direct talking with a counselor?</h4>
                <p className="text-slate-400 text-xs mt-1">Dial or chat with our Coordinator for schedules & slot rates.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 shrink-0 relative z-10 w-full sm:w-auto">
                <a 
                  href="tel:+919811000000"
                  className="px-4 py-2.5 bg-brand-blue hover:bg-blue-700 text-white font-heading text-xs font-bold rounded-lg flex items-center justify-center gap-2 duration-150"
                >
                  <LucideIcon name="Phone" size={13} />
                  <span>Call +91-9811000000</span>
                </a>
                <a 
                  href="https://wa.me/919811000000?text=Hello%20Nisha%20Academy%2C%20I%3Dwant%20to%20know%20more%20about%20undergraduate%20BBA%2FCommerce%20coaching%20timings%20for%20my%20child."
                  target="_blank"
                  rel="noreferrer referrer"
                  className="px-4 py-2.5 bg-[#25D366] hover:bg-[#128C7E] text-white font-heading text-xs font-bold rounded-lg flex items-center justify-center gap-2 duration-150"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.42 9.864-9.864.002-2.637-1.03-5.114-2.904-6.986C16.257 1.88 13.774.85 11.147.85c-5.443 0-9.87 4.42-9.874 9.865-.001 1.777.464 3.51 1.346 5.048L1.6 22.148l6.568-1.722z" />
                  </svg>
                  <span>WhatsApp Instantly</span>
                </a>
              </div>
            </div>

            {/* Clean responsive Google Maps Embed iframe */}
            <div className="w-full h-[320px] rounded-2xl overflow-hidden border border-slate-150 bg-slate-200 relative shadow-inner">
              <iframe
                title="Nisha Academy Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14006.182470719875!2d77.067184!3d28.6433602!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d04bf4de52d37%3A0x9d1db8434698501e!2sPVR%20Vikaspuri!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Right inquiry Form Column (5 cols on Desktop) */}
          <div className="lg:col-span-5" id="inquiry-form-container">
            <InquiryForm />
          </div>

        </div>
      </div>
    </section>
  );
}
