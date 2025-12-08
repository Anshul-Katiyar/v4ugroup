import Image from 'next/image'
import React from 'react'

type BioProps = {
  name?: string
  title?: string
  description?: string
  imageSrc?: string
  ctaHref?: string
}

export default function Bio({
  name = 'Yogesh Kumar Gangwar',
  title = 'Founder & Managing Director',
  description = `Guiding V4U Group's mission to bridge talent and opportunity. With a foundation built on trust and experience, ensuring that every connection between professionals and employers reflects our values of integrity, dedication, and global reach.`,
  imageSrc = '/yogesh.jpg',
  ctaHref = '/contact',
}: BioProps) {
  return (
    <section className="relative bg-white py-16 lg:py-24 overflow-hidden">
      {/* Decorative background faint element */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-amber-50 rounded-full blur-3xl opacity-50 -z-10" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Text Content */}
          <div className="flex flex-col items-start order-2 lg:order-1">
            
            {/* Badge / Pill - Inspired by "Award-Winning AI..." */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-200 text-amber-900 text-sm font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-600"></span>
              </span>
              {title}
            </div>

            {/* Headline - Inspired by "Transform Your Brand" */}
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6">
              Building Trust. <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600">
                  Bridging Talent.
                </span>
                {/* Underline accent */}
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-amber-200 -z-0" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h2>

            {/* Description */}
            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-lg">
              {description}
            </p>

            {/* Buttons Row */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <a 
                href={ctaHref}
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-white transition-all duration-200 bg-slate-900 rounded-xl hover:bg-slate-800 hover:shadow-lg hover:-translate-y-0.5"
              >
                Get in Touch
                <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a 
                href="/about"
                className="inline-flex items-center justify-center px-8 py-3.5 text-base font-bold text-slate-700 transition-all duration-200 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-900"
              >
                Read Full Bio
              </a>
            </div>

            {/* Social Proof / Stats - Inspired by "Trusted by 1.5L+ students" */}
            <div className="flex items-center gap-4 pt-6 border-t border-slate-100 w-full">
              {/* Avatar Stack Mockup */}
              <div className="flex -space-x-3">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-xs font-medium text-slate-500">HR</div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-300 flex items-center justify-center text-xs font-medium text-slate-600">IT</div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-800 text-white flex items-center justify-center text-[10px]">V4U</div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg key={star} className="w-4 h-4 text-amber-500 fill-current" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-sm font-medium text-slate-600">
                  <span className="font-bold text-slate-900">{name}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Image Area */}
          <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
             {/* Geometric Shape Background - Inspired by the reference shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[110%] lg:w-[130%] lg:h-[120%] bg-gradient-to-tr from-amber-100 to-amber-50 rounded-[3rem] -rotate-6 -z-10" />
            
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative w-72 sm:w-80 lg:w-96 aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl shadow-slate-200 border-4 border-white">
                <Image
                  src={imageSrc}
                  alt={name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
                {/* Gradient overlay at bottom for name pop if needed */}
                <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Floating Badge (Decorative) */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-100 max-w-[180px]">
                <p className="text-xs text-slate-500 uppercase font-bold tracking-wider mb-1">Established</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900">20+</span>
                  <span className="text-sm font-medium text-slate-600">Years Exp.</span>
                </div>
              </div>

               {/* Floating Icon (Decorative) */}
               

            </div>
          </div>

        </div>
      </div>
    </section>
  )
}