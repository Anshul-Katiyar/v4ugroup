import Image from 'next/image'
import React from 'react'

export type Service = {
  id: string
  title: string
  short: string
  long?: string
  icon?: React.ReactNode
  image?: string
}

type ServicesProps = {
  services?: Service[]
}

const defaultServices: Service[] = [
  {
  id: 'consulting',
  title: 'Consulting',
  short: 'Strategic guidance that helps businesses optimize operations, develop skilled teams, and achieve sustainable growth.',
  long: 'Our consulting solutions empower organizations with expert insights in workforce development, operational efficiency, and skill-based transformation. We analyze challenges, design tailored strategies, and support execution to ensure measurable improvement in productivity, talent readiness, and business outcomes.',
  icon: undefined,
  image: '/service1.avif',
},
  {
    id: 'placement',
    title: 'Talent Placement',
    short: 'Connecting skilled candidates with manufacturing, banking, and corporate roles.',
    long: 'We partner with recruiters and companies to place candidates in entry and mid-level roles after careful assessment and preparation.',
    image: '/service2.avif',
  },
  {
    id: 'apprenticeship',
    title: 'Apprenticeship',
    short: 'Practical skill development in SAP, Marg software, Excel, Adobe, plus soft skills for finance and HR.',
    long: 'Structured apprenticeships with real-world projects, mentor support and soft-skill workshops to ensure on-the-job readiness.',
    image: '/service1.avif',
  },
]

export default function Services({ services = defaultServices }: ServicesProps) {
  return (
    <section className="py-16  bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">Our Services</h2>
          <p className="mt-3 text-lg text-slate-600 max-w-2xl mx-auto">
            Tailored training & industry connections that make learners job-ready.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, idx) => (
            <article
              key={s.id}
              className="group relative bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image (top for mobile, left for large if you prefer) */}
              <div className="h-44 md:h-40 w-full relative">
                {s.image && (
                  <Image
                    src={s.image}
                    alt={s.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover brightness-95 group-hover:scale-105 transition-transform duration-500"
                  />
                )}
                <div className="absolute inset-0  from-black/30 to-transparent" aria-hidden />
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{s.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{s.short}</p>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <a
                    href={`#${s.id}`}
                    className="inline-flex items-center gap-2 text-pink-600 hover:text-pink-700 font-medium text-sm"
                    aria-label={`Learn more about ${s.title}`}
                  >
                    Learn More
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </a>
                  <span className="text-xs text-slate-400">Trusted • Practical • Job-ready</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
