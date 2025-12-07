import React from 'react';

export default function OurOffice() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Visit Our Office
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Find us where practical skills meet opportunity. We are ready to connect talent with industry needs.
          </p>
        </div>

        {/* MAIN GRID - Separated Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
            
          {/* LEFT COLUMN: OFFICE DETAILS CARD */}
          <div className=" p-8 md:p-12 rounded-3xl  h-full flex flex-col justify-center">
            
            <div className="inline-block self-start bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide mb-6">
              Headquarters
            </div>
            
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 leading-tight">
              Y4U ULTIMATE INDUSTRIAL SKILL TRAINING SOLUTIONS PVT LTD
            </h3>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex items-start">
                <div className=" mt-1 bg-blue-50 p-3 rounded-full text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div className="ml-5">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Address</h4>
                  <p className="text-slate-600 text-base leading-relaxed mt-1">
                    184, Subhash Nagar, Shankar Ashram,<br /> 
                    Alankar Complex, Jwalapur,<br />
                    Haridwar, Uttarakhand - 249407
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start">
                <div className=" mt-1 bg-blue-50 p-3 rounded-full text-blue-600">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                </div>
                <div className="ml-5">
                  <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide">Opening Hours</h4>
                  <p className="text-slate-600 text-base mt-1">9:00 AM - 6:00 PM</p>
                  <p className="text-slate-400 text-sm">Monday - Friday</p>
                </div>
              </div>
            </div>

            {/* Action Button */}
            <div className="mt-10 pt-8 border-t border-gray-100">
              <a 
                href="https://www.google.com/maps/place/Y4U+ULTIMATE+INDUSTRIAL+SKILL+TRAINING+SOLUTIONS+Pvt.LTD/@29.931174,78.126514,13z/data=!4m6!3m5!1s0x39094711105efa61:0x10ead441c71de046!8m2!3d29.931174!4d78.1265143" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-3.5 text-base font-semibold rounded-xl text-white bg-slate-900 hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
              >
                Get Directions
                <svg className="ml-2 -mr-1 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: MAP CARD */}
          <div className="relative w-full h-full min-h-[450px] rounded-3xl overflow-hidden shadow-lg border border-gray-200">
            <iframe 
              src="https://maps.google.com/maps?q=Y4U%20ULTIMATE%20INDUSTRIAL%20SKILL%20TRAINING%20SOLUTIONS%20Pvt.LTD%20Haridwar&t=&z=14&ie=UTF8&iwloc=&output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Y4U Office Location"
            ></iframe>
          </div>

        </div>

      </div>
    </section>
  );
}