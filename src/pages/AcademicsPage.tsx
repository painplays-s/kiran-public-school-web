import { BookOpen, Building2, FlaskConical, Library, Monitor, ShieldCheck, Trophy } from 'lucide-react';
import RouteLink from '../components/RouteLink';

export default function AcademicsPage() {
  return (
    <div className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Curriculum & Campus</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">
            Academics & World-Class Facilities
          </h1>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Structured under the National Education Policy (NEP 2020) 5+3+3+4 framework, balancing conceptual mastery with co-curricular discovery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              stage: 'Foundational Stage (Nursery – Class II)',
              badge: 'Ages 3 – 8',
              desc: 'Play-based, activity-driven Montessori & foundational numeracy/literacy curriculum in colorful, child-safe learning studios.',
              highlights: ['Phonics & Storytelling', 'Sensory & Motor Skill Labs', 'Zero Bag-Load Policy']
            },
            {
              stage: 'Preparatory Stage (Classes III – V)',
              badge: 'Ages 8 – 11',
              desc: 'Transition to structured inquiry in Languages, Mathematics, Environmental Studies, Coding basics, and Performing Arts.',
              highlights: ['Hands-on Math Lab', 'Spoken English & Theatre', 'Visual Arts & Clay Modeling']
            },
            {
              stage: 'Middle Stage (Classes VI – VIII)',
              badge: 'Ages 11 – 14',
              desc: 'Subject-specialist teaching in Physics, Chemistry, Biology, Social Sciences, Sanskrit/French, and Atal Tinkering Robotics.',
              highlights: ['AI & Python Coding', 'Olympiad Foundation', 'Science & Model UN Clubs']
            },
            {
              stage: 'Senior Secondary (Classes IX – XII)',
              badge: 'CBSE Board Streams',
              desc: 'Focused academic tracks in Science (PCM/PCB), Commerce (with Applied Math/IP), and Humanities with career counseling.',
              highlights: ['JEE / NEET / CUET Guidance', 'Dedicated Research Labs', '1-on-1 Academic Mentoring']
            }
          ].map((wing, idx) => (
            <div key={idx} className="bg-white p-7 rounded-2xl border border-slate-200 shadow-2xs">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-xs font-bold">
                  {wing.badge}
                </span>
                <BookOpen className="w-5 h-5 text-amber-600" />
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mb-2">{wing.stage}</h2>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">{wing.desc}</p>
              <div className="flex flex-wrap gap-2">
                {wing.highlights.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                  >
                    • {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">Campus Infrastructure & Facilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FlaskConical, title: 'Composite & Senior Science Labs', text: 'Separate Physics, Chemistry, Biology, and Biotechnology laboratories adhering to CBSE safety norms.' },
              { icon: Library, title: 'Automated Digital Library', text: '18,000+ books, NCERT archives, encyclopedias, and quiet reading zones for senior students.' },
              { icon: Monitor, title: 'Computer & AI Innovation Hub', text: '60 high-speed workstations with fiber internet, coding suites, and 3D prototyping tools.' },
              { icon: Trophy, title: 'Multi-Sport Complex', text: '400m athletics track, football field, basketball & volleyball courts, and indoor table tennis.' },
              { icon: Building2, title: '750-Seat Auditorium', text: 'Air-conditioned acoustic hall for inter-school debates, annual concerts, and seminars.' },
              { icon: ShieldCheck, title: 'Medical Infirmary & Transport', text: 'Full-time qualified nurse on campus and GPS-enabled buses with female attendants.' }
            ].map((fac, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                  <fac.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base">{fac.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">{fac.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold">Want to Experience Our Campus in Person?</h3>
            <p className="text-blue-200 text-sm mt-1">Book a guided weekday campus tour with our academic counselor.</p>
          </div>
          <RouteLink
            to="/admissions"
            className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Schedule Campus Visit
          </RouteLink>
        </div>
      </div>
    </div>
  );
}
