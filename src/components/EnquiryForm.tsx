import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { submitEnquiry } from '../lib/api';

interface FormState {
  student_name: string;
  father_name: string;
  mother_name: string;
  email: string;
  contact_no: string;
  admission_class: string;
  present_address: string;
  previous_school: string;
  website: string;
}

const EMPTY: FormState = {
  student_name: '',
  father_name: '',
  mother_name: '',
  email: '',
  contact_no: '',
  admission_class: '',
  present_address: '',
  previous_school: '',
  website: '',
};

function validate(values: FormState): Record<string, string> {
  const errors: Record<string, string> = {};
  if (values.student_name.trim().length < 2) errors.student_name = "Enter the student's full name.";
  if (values.father_name.trim().length < 2) errors.father_name = "Enter the father's name.";
  if (values.mother_name.trim().length < 2) errors.mother_name = "Enter the mother's name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors.email = 'Enter a valid email address.';
  if (!/^\d{10}$/.test(values.contact_no.trim())) errors.contact_no = 'Enter a valid 10-digit mobile number.';
  if (!values.admission_class) errors.admission_class = 'Select a class.';
  if (values.present_address.trim().length < 5) errors.present_address = 'Enter the full present address.';
  return errors;
}

export default function EnquiryForm() {
  const { data } = useSiteData();
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setServerError(null);
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setSubmitting(true);
    try {
      await submitEnquiry({
        student_name: values.student_name.trim(),
        father_name: values.father_name.trim(),
        mother_name: values.mother_name.trim(),
        email: values.email.trim(),
        contact_no: values.contact_no.trim(),
        admission_class: values.admission_class,
        present_address: values.present_address.trim(),
        previous_school: values.previous_school.trim(),
        website: values.website,
      });
      setSuccess(true);
      setValues(EMPTY);
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Could not submit the enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 shadow-2xs transition focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-300 focus:ring-red-400'
        : 'border-slate-300 focus:ring-blue-900'
    }`;

  if (success) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-emerald-200 shadow-2xs text-center space-y-4">
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center border border-emerald-200">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className="text-xl font-extrabold text-slate-900">Enquiry submitted</h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Thank you for contacting {data.schoolInfo.name}. Our admissions office will reach out to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-900 hover:bg-blue-950 text-white text-sm font-bold cursor-pointer focus-visible:ring-2 focus-visible:ring-blue-900 focus-visible:ring-offset-2"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white p-6 sm:p-8 rounded-2xl border border-amber-200 shadow-sm space-y-5"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="enq-website">Leave this field empty</label>
        <input
          id="enq-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="student_name" className="block text-sm font-bold text-slate-800 mb-1.5">
            Student&apos;s Name <span className="text-red-500">*</span>
          </label>
          <input
            id="student_name"
            name="student_name"
            type="text"
            autoComplete="name"
            placeholder="Enter Student's Full Name"
            value={values.student_name}
            onChange={handleChange}
            className={inputClass('student_name')}
            required
          />
          {errors.student_name && <p className="text-xs text-red-600 mt-1">{errors.student_name}</p>}
        </div>

        <div>
          <label htmlFor="father_name" className="block text-sm font-bold text-slate-800 mb-1.5">
            Father&apos;s Name <span className="text-red-500">*</span>
          </label>
          <input
            id="father_name"
            name="father_name"
            type="text"
            placeholder="Enter Father's Name"
            value={values.father_name}
            onChange={handleChange}
            className={inputClass('father_name')}
            required
          />
          {errors.father_name && <p className="text-xs text-red-600 mt-1">{errors.father_name}</p>}
        </div>

        <div>
          <label htmlFor="mother_name" className="block text-sm font-bold text-slate-800 mb-1.5">
            Mother&apos;s Name <span className="text-red-500">*</span>
          </label>
          <input
            id="mother_name"
            name="mother_name"
            type="text"
            placeholder="Enter Mother's Name"
            value={values.mother_name}
            onChange={handleChange}
            className={inputClass('mother_name')}
            required
          />
          {errors.mother_name && <p className="text-xs text-red-600 mt-1">{errors.mother_name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-bold text-slate-800 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Enter Email Address"
            value={values.email}
            onChange={handleChange}
            className={inputClass('email')}
            required
          />
          {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact_no" className="block text-sm font-bold text-slate-800 mb-1.5">
            Contact No. <span className="text-red-500">*</span>
          </label>
          <input
            id="contact_no"
            name="contact_no"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            placeholder="Enter 10-digit Mobile Number"
            value={values.contact_no}
            onChange={(event) => {
              const digits = event.target.value.replace(/\D/g, '').slice(0, 10);
              setValues((prev) => ({ ...prev, contact_no: digits }));
              setErrors((prev) => ({ ...prev, contact_no: '' }));
            }}
            className={inputClass('contact_no')}
            required
          />
          {errors.contact_no && <p className="text-xs text-red-600 mt-1">{errors.contact_no}</p>}
        </div>

        <div>
          <label htmlFor="admission_class" className="block text-sm font-bold text-slate-800 mb-1.5">
            Class for Admission <span className="text-red-500">*</span>
          </label>
          <select
            id="admission_class"
            name="admission_class"
            value={values.admission_class}
            onChange={handleChange}
            className={inputClass('admission_class')}
            required
          >
            <option value="">Select Class</option>
            {data.admissionClasses.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.admission_class && <p className="text-xs text-red-600 mt-1">{errors.admission_class}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="present_address" className="block text-sm font-bold text-slate-800 mb-1.5">
            Present Address <span className="text-red-500">*</span>
          </label>
          <textarea
            id="present_address"
            name="present_address"
            rows={3}
            placeholder="Enter Full Address"
            value={values.present_address}
            onChange={handleChange}
            className={inputClass('present_address')}
            required
          />
          {errors.present_address && <p className="text-xs text-red-600 mt-1">{errors.present_address}</p>}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="previous_school" className="block text-sm font-bold text-slate-800 mb-1.5">
            Previous School Details
          </label>
          <textarea
            id="previous_school"
            name="previous_school"
            rows={3}
            placeholder="Enter Previous School Information"
            value={values.previous_school}
            onChange={handleChange}
            className={inputClass('previous_school')}
          />
        </div>
      </div>

      {serverError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {serverError}
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
        <p className="text-xs text-slate-500">
          Your details are used only to respond to this admission enquiry.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 text-sm font-extrabold shadow-sm transition cursor-pointer focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
        >
          {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          {submitting ? 'Submitting…' : 'Submit Enquiry'}
        </button>
      </div>
    </form>
  );
}
