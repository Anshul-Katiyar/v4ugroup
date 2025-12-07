import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
 
        <div className="flex flex-col items-center text-center mb-16 max-w-3xl mx-auto">
          <div className="flex space-x-1 mb-4 text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
              </svg>
            ))}
          </div>
          
          <h3 className="text-xl md:text-2xl font-medium text-slate-200 leading-relaxed mb-6">
            "The apprentice program transformed our hiring process—candidates arrive skilled and confident, ready to contribute from day one."
          </h3>
          
          <div className=" space-x-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 overflow-hidden">
               <img src="/footer.avif" alt="Raj S." className="w-full h-full object-cover" /> 
              
            </div>
             <span className="font-semibold text-white mt-2">Raj S.</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-slate-800 pt-12">
          
          <div className="md:col-span-4 space-y-6">
            <h2 className="text-3xl font-bold tracking-tight text-white">Contact</h2>
            <p className="text-slate-400 text-lg">
              Reach out for tailored talent solutions. We are here to help you grow.
            </p>
            
            <div className="flex space-x-5 pt-2">
              <SocialIcon path="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /> 
              <SocialIcon path="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 01-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 017.8 2m-.2 2A3.6 3.6 0 004 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 003.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6z" /> {/* Instagram */}
              <SocialIcon path="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /> {/* X / Twitter */}
              <SocialIcon path="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" /> {/* Youtube */}
            </div>
          </div>

          <div className="md:col-span-4 space-y-8">
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Email</h4>
              <a href="mailto:info@y4uultimate.com" className="text-lg text-white hover:text-blue-400 transition-colors">
                info@y4uultimate.com
              </a>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-2">Phone</h4>
              <a href="tel:+918218911085" className="text-lg text-white hover:text-blue-400 transition-colors">
                +91-8218911085
              </a>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <h4 className="text-white font-semibold mb-4">Send us a message</h4>
              <form className="space-y-4">
                <div>
                  <label htmlFor="fullName" className="sr-only">Your Full Name</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Your Full Name"
                    className="w-full px-4 py-3 rounded-lg bg-white border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>

        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 text-center md:text-left">
          <p className="text-slate-500 text-sm">
            © 2025. All rights reserved.
          </p>
        </div>
        
      </div>
    </footer>
  );
}

function SocialIcon({ path }: { path: string }) {
  return (
    <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-800 text-slate-300 hover:bg-blue-600 hover:text-white transition-all duration-300">
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
        <path d={path} />
      </svg>
    </a>
  );
}