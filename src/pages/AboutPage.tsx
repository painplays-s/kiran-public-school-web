import { ArrowRight, CheckCircle2 } from 'lucide-react';
import RouteLink from '../components/RouteLink';
import { SCHOOL_INFO } from '../data/site';
import { PRINCIPAL_MESSAGE } from '../data/home';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">About Our Institution</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">
            28 Years of Shaping Scholars & Responsible Citizens
          </h1>
          <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
            Founded in {SCHOOL_INFO.established} by the Kiran Educational Trust, our institution has grown into one of the region’s premier CBSE Senior Secondary schools, serving over 1,850 students.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-blue-950 text-white shadow-lg">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-extrabold uppercase mb-4">Our Vision</span>
            <h2 className="text-2xl font-bold mb-3">Empowering Lifelong Learners</h2>
            <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
              To be a benchmark center of joyful, future-ready schooling where intellectual curiosity, scientific temper, cultural rootedness, and ethical leadership flourish in every child.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-900 text-xs font-extrabold uppercase mb-4">Our Mission</span>
            <h2 className="text-2xl font-bold text-slate-900 mb-3">Excellence with Empathy</h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Deliver experiential, competency-based CBSE education aligned with NEP 2020.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Foster critical thinking, environmental stewardship, and digital literacy.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Ensure individual mentorship through small class sizes and dedicated faculty.</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-blue-950 text-white rounded-2xl p-8 shadow-lg">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-400">From the Principal&apos;s Desk</span>
          <h2 className="text-2xl font-extrabold mt-2">Education That Awakens Curiosity & Purpose</h2>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed mt-4">{PRINCIPAL_MESSAGE.quote}</p>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed mt-3">{PRINCIPAL_MESSAGE.response}</p>
          <div className="mt-6 flex items-center gap-3">
            <img
              src={PRINCIPAL_MESSAGE.image}
              alt={PRINCIPAL_MESSAGE.name}
              className="w-12 h-12 rounded-full object-cover border border-amber-300/40 bg-slate-100"
              loading="lazy"
            />
            <div>
              <p className="font-bold text-white text-sm">{PRINCIPAL_MESSAGE.name}</p>
              <p className="text-xs text-blue-200">{PRINCIPAL_MESSAGE.credential}</p>
            </div>
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200">
          <h3 className="text-xl font-extrabold text-slate-900 mb-6">Academic Leadership & Faculty Strength</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Qualified Educators', value: '95+', sub: 'Post-graduates & B.Ed. certified' },
              { label: 'Average Experience', value: '11 Yrs', sub: 'Continuous CBSE training' },
              { label: 'Student Clubs', value: '18', sub: 'Robotics, Eco, Debate, Music' },
              { label: 'Alumni Network', value: '4,200+', sub: 'Placed in IITs, NITs, AIIMS & global universities' }
            ].map((stat, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-slate-200/80">
                <p className="text-2xl sm:text-3xl font-extrabold text-blue-900">{stat.value}</p>
                <p className="font-bold text-slate-900 text-sm mt-1">{stat.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.sub}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-end">
            <RouteLink
              to="/admissions"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Join Our School Community
              <ArrowRight className="w-4 h-4" />
            </RouteLink>
          </div>
        </div>
      </div>
    </div>
  );
}
