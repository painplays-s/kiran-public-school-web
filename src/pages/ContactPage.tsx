import { Clock, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import RouteLink from '../components/RouteLink';
import EnquiryForm from '../components/EnquiryForm';
import { SocialIconLinks } from '../components/SocialLinks';
import { useSiteData } from '../context/SiteDataContext';

export default function ContactPage() {
  const { data } = useSiteData();
  const { schoolInfo } = data;
  const schoolYear = schoolInfo.academicYear;

  return (
    <div className="py-12 sm:py-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl">
          <span className="text-xs font-extrabold uppercase tracking-wider text-amber-600">Get In Touch</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
            Contact & Campus Directions
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Have questions regarding admissions, bus routes, or transfer certificates? Reach our front desk directly, or submit an admission enquiry below.
          </p>
        </div>

        <section id="enquiry" className="scroll-mt-28">
          <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50 via-white to-blue-50 p-5 sm:p-8 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-4 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-extrabold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Admissions {schoolYear}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
                  Admission Enquiry
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Share a few details and our admissions office will guide you through the next steps, campus visits, and fee structure.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Personal response from the school office
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Guidance on documents &amp; eligibility
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                    Campus visit scheduling
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-8">
                <EnquiryForm />
              </div>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Campus Address</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{schoolInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Phone & Admissions Desk</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{schoolInfo.phone} / {schoolInfo.altPhone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Official Email</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{schoolInfo.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-900 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Visiting Hours</h3>
                  <p className="text-sm text-slate-600 mt-0.5">{schoolInfo.officeHours}</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-slate-200">
              <div className="rounded-xl bg-slate-100 border border-slate-200 p-6 text-center space-y-2">
                <MapPin className="w-8 h-8 text-amber-600 mx-auto" />
                <p className="font-bold text-slate-900 text-sm">{schoolInfo.address}</p>
                <p className="text-xs text-slate-500">Directions are shared by the school office when a visit is confirmed.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-2xs space-y-6">
            <h2 className="text-xl font-extrabold text-slate-900">Reach the Campus Office Directly</h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              The admissions desk is staffed during working hours. Contact the school office for assistance with admissions, fees, or campus visits.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <Phone className="w-5 h-5 text-blue-900 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-900">Call Us</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{schoolInfo.phone}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-center">
                <Mail className="w-5 h-5 text-blue-900 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-900">Email Us</p>
                <p className="text-[11px] text-slate-500 mt-0.5">{schoolInfo.email}</p>
              </div>
              <RouteLink
                to="/admissions"
                className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-center cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500"
              >
                <span className="block text-xs font-bold text-amber-800">Admissions Desk</span>
                <span className="block text-[11px] text-amber-700 mt-0.5">Fee structure &amp; sessions</span>
              </RouteLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
