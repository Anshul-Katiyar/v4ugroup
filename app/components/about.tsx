import React from 'react';

export default function AboutSection() {
  return (
    <section className="py-20 bg-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* LEFT SIDE: TEXT CONTENT */}
          <div className="order-2 lg:order-1">
            
            {/* Small Badge */}
            <div className="inline-block px-4 py-1.5 bg-blue-50 text-blue-700 font-semibold text-sm rounded-full mb-6">
              Who We Are
            </div>

            {/* Main Heading */}
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 leading-tight mb-6">
              Empowering the Next Generation of <span className="text-blue-600">Industrial Leaders.</span>
            </h2>

            {/* Description Paragraphs */}
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              At Y4U Ultimate, we bridge the gap between academic learning and industrial requirements. Our mission is simple: to provide practical, hands-on training that makes you job-ready from day one.
            </p>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Whether you are a fresh graduate looking for your first break or a professional seeking to upgrade your skills, our expert-led programs are designed to fast-track your career growth.
            </p>

            {/* Stats Row */}
            <div className="grid grid-cols-3 gap-6 border-t border-slate-100 pt-8">
              <div>
                <h4 className="text-4xl font-bold text-slate-900">10+</h4>
                <p className="text-sm text-slate-500 mt-1">Years Experience</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-slate-900">5k+</h4>
                <p className="text-sm text-slate-500 mt-1">Students Trained</p>
              </div>
              <div>
                <h4 className="text-4xl font-bold text-slate-900">100%</h4>
                <p className="text-sm text-slate-500 mt-1">Placement Assist</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="mt-10">
              <button className="bg-slate-900 hover:bg-blue-700 text-white font-medium py-3.5 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Learn More About Us
              </button>
            </div>

          </div>

          {/* RIGHT SIDE: CREATIVE IMAGE COMPOSITION */}
          <div className="order-1 lg:order-2 relative">
            
            {/* Decoration Circle (Behind) */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 bg-blue-50 rounded-full blur-3xl opacity-60"></div>

            <div className="relative">
              {/* Main Large Image */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl z-10">
                <img 
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Team working together" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Small Floating Image (Bottom Left) */}
              <div className="absolute -bottom-10 -left-10 w-2/5 rounded-xl overflow-hidden shadow-2xl border-4 border-white z-20 hidden md:block">
                <img 
                  src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=400" 
                  alt="Students learning" 
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating Badge (Top Right) */}
              <div className="absolute top-10 -right-6 bg-white p-4 rounded-xl shadow-xl z-30 animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Certified</p>
                    <p className="text-sm font-bold text-gray-900">Training Center</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}