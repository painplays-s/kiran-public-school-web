import RouteLink from '../components/RouteLink';
import { useSiteData } from '../context/SiteDataContext';

export default function AdmissionsPage() {
  const { data } = useSiteData();
  const { schoolInfo, admissionSteps, feeStructure } = data;

  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">
            Session {schoolInfo.academicYear}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1.5">
            Admissions Process & Fee Structure
          </h1>
          <p className="text-slate-600 text-base mt-3 leading-relaxed">
            Transparent, merit-driven admissions from Nursery to Class IX and Class XI.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {admissionSteps.map((item) => (
            <div key={item.step} className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
              <span className="text-xs font-black px-2.5 py-1 rounded-md bg-blue-900 text-amber-400">
                STEP {item.step}
              </span>
              <h3 className="font-bold text-slate-900 text-base mt-3">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="px-6 py-5 bg-slate-900 text-white flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold">Indicative Fee Structure ({schoolInfo.academicYear})</h2>
              <p className="text-xs text-slate-400">All amounts in INR (₹) – Sibling concession of 15% on tuition fee applicable</p>
            </div>
            <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold">
              No Hidden Charges
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <caption className="px-6 py-3 text-left text-xs text-slate-500">
                Indicative fee structure for the {schoolInfo.academicYear} academic session.
              </caption>
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-bold">
                  <th scope="col" className="py-3.5 px-6">Grade / Wing</th>
                  <th scope="col" className="py-3.5 px-4">Registration (One-Time)</th>
                  <th scope="col" className="py-3.5 px-4">Admission Fee (One-Time)</th>
                  <th scope="col" className="py-3.5 px-4">Quarterly Tuition</th>
                  <th scope="col" className="py-3.5 px-6">Annual Lab & Activity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {feeStructure.map((row, idx) => (
                  <tr key={idx} className="hover:bg-blue-50/40 transition">
                    <td className="py-3.5 px-6 font-bold text-slate-900">{row.grade}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.registration}</td>
                    <td className="py-3.5 px-4 text-slate-600">{row.admissionFee}</td>
                    <td className="py-3.5 px-4 font-semibold text-blue-900">{row.quarterlyTuition}</td>
                    <td className="py-3.5 px-6 text-slate-600">{row.annualCharges}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-blue-900 text-white rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-extrabold">Want to Experience Our Campus in Person?</h3>
            <p className="text-blue-200 text-sm mt-1">Book a guided weekday campus tour with our academic counselor.</p>
          </div>
          <RouteLink
            to="/contact"
            className="shrink-0 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
          >
            Schedule Campus Visit
          </RouteLink>
        </div>
      </div>
    </div>
  );
}

