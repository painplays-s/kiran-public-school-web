export interface FeeRow {
  grade: string;
  registration: string;
  admissionFee: string;
  quarterlyTuition: string;
  annualCharges: string;
}

export const FEE_STRUCTURE: FeeRow[] = [
  {
    grade: "Pre-Primary (Nursery, LKG, UKG)",
    registration: "₹1,000",
    admissionFee: "₹12,000",
    quarterlyTuition: "₹8,400",
    annualCharges: "₹4,500"
  },
  {
    grade: "Primary Wing (Classes I – V)",
    registration: "₹1,000",
    admissionFee: "₹15,000",
    quarterlyTuition: "₹9,600",
    annualCharges: "₹5,500"
  },
  {
    grade: "Middle School (Classes VI – VIII)",
    registration: "₹1,000",
    admissionFee: "₹16,500",
    quarterlyTuition: "₹10,800",
    annualCharges: "₹6,200"
  },
  {
    grade: "Secondary (Classes IX – X)",
    registration: "₹1,200",
    admissionFee: "₹18,000",
    quarterlyTuition: "₹12,200",
    annualCharges: "₹7,000"
  },
  {
    grade: "Senior Secondary (Classes XI – XII)",
    registration: "₹1,200",
    admissionFee: "₹20,000",
    quarterlyTuition: "₹13,800",
    annualCharges: "₹7,800"
  }
];

export interface AdmissionStep {
  step: string;
  title: string;
  desc: string;
}

export const ADMISSION_STEPS: AdmissionStep[] = [
  { step: "01", title: "Book an Appointment", desc: "Call the school office to book an appointment for a campus visit." },
  { step: "02", title: "Campus Visit & Interaction", desc: "Meet our counselor, tour the labs, and complete informal interaction." },
  { step: "03", title: "Document Verification", desc: "Submit Birth Certificate, previous Report Card, and Transfer Certificate." },
  { step: "04", title: "Fee Confirmation", desc: "Complete admission fee payment to confirm enrollment for 2026–27." }
];
