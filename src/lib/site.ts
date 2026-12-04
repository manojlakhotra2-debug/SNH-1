import type { LucideIcon } from 'lucide-react';
import {
  Stethoscope,
  Baby,
  HeartPulse,
  Ribbon,
  FlaskConical,
  BedDouble,
  Pill,
  Syringe,
  Wind,
} from 'lucide-react';

export const SITE = {
  name: 'Singla Nursing Home',
  tagline: 'Compassionate Care, Trusted Since Decades',
  city: 'Ludhiana',
  phonePrimary: '0161-5050500',
  phonePrimaryHref: 'tel:01615050500',
  phoneSecondary: '98150-25040',
  phoneSecondaryHref: 'tel:+919815025040',
  email: 'care@singlanursinghome.in',
  addressLines: [
    'Plot Number B-25/297, Near Amar Sweet',
    'G T Road / Salem Tabri, Ludhiana - 141008',
    'Punjab, India',
  ],
  addressShort: 'G.T. Road, Salem Tabri, Ludhiana',
  hours: [
    { day: 'Monday – Saturday', time: '9:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '10:00 AM – 2:00 PM' },
    { day: 'Emergency & Indoor', time: '24 × 7' },
  ],
};

export type Doctor = {
  name: string;
  qualifications: string;
  roles: string[];
  experience: string;
  bio: string;
  specialties: string[];
  image: string;
};

export const DOCTORS: Doctor[] = [
  {
    name: 'Dr. Sham Sunder',
    qualifications: 'MBBS, PGD, DMC&H',
    roles: ['General Physician', 'Chest Specialist'],
    experience: '35+ years of clinical practice',
    bio: 'A highly respected physician in Ludhiana, Dr. Sham Sunder has dedicated his career to the diagnosis and management of general medicine and respiratory illness. Patients know him for careful listening, precise diagnosis and honest, affordable treatment.',
    specialties: [
      'Fever & General Illness',
      'Chest Diseases & Asthma',
      'Diabetes & Hypertension',
      'Preventive Health Checkups',
    ],
    image:
      'https://images.pexels.com/photos/19438563/pexels-photo-19438563.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  },
  {
    name: 'Dr. (Mrs.) Anju Singla',
    qualifications: 'MBBS, DGO',
    roles: ['Obstetrician & Gynaecologist'],
    experience: '30+ years in women\u2019s health',
    bio: 'Dr. Anju Singla has guided thousands of mothers through safe pregnancies and deliveries. Her gentle, patient-first approach to obstetrics and gynaecology has made Singla Nursing Home one of the most trusted maternity destinations on G.T. Road, Ludhiana.',
    specialties: [
      'Normal Delivery & C-Section',
      'Antenatal Care',
      'Infertility Evaluation & Clinic',
      'Women\u2019s Wellness & Vaccination',
    ],
    image:
      'https://images.pexels.com/photos/19963165/pexels-photo-19963165.jpeg?auto=compress&cs=tinysrgb&h=900&w=700',
  },
];

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
  image?: string;
  points: string[];
};

export const SERVICES: Service[] = [
  {
    title: 'General Physician',
    description:
      'Complete diagnosis and treatment for fever, infections, diabetes, blood pressure and everyday health concerns of the whole family.',
    icon: Stethoscope,
    points: [
      'Adult & family medicine',
      'Diabetes and hypertension management',
      'ECG and routine health checkups',
    ],
    image:
      'https://images.pexels.com/photos/6129444/pexels-photo-6129444.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Chest Specialist',
    description:
      'Expert care for asthma, bronchitis, allergies and other diseases of the chest and respiratory system under Dr. Sham Sunder.',
    icon: Wind,
    points: [
      'Asthma & COPD treatment',
      'Seasonal allergies & persistent cough',
      'Chest infection management',
    ],
    image:
      'https://images.pexels.com/photos/7659869/pexels-photo-7659869.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Obstetrics & Gynaecology',
    description:
      'Comprehensive women\u2019s health — from adolescence through pregnancy to menopause — led by Dr. (Mrs.) Anju Singla.',
    icon: Ribbon,
    points: [
      'Antenatal & postnatal care',
      'Gynaecological consultations',
      'Women\u2019s wellness exams',
    ],
    image:
      'https://images.pexels.com/photos/7089329/pexels-photo-7089329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Normal Delivery',
    description:
      'Safe, personal and closely monitored natural childbirth in a calm, homely environment with round-the-clock nursing support.',
    icon: Baby,
    points: [
      'Dedicated labour room',
      'Experienced obstetric team',
      'Newborn care & guidance',
    ],
    image:
      'https://images.pexels.com/photos/3259628/pexels-photo-3259628.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Caesarean Section',
    description:
      'Modern operation theatre facilities for safe and timely C-sections, with careful post-operative monitoring for mother and baby.',
    icon: HeartPulse,
    points: [
      'Emergency C-section capability',
      'Skilled surgical & anaesthesia team',
      'Comfortable post-operative wards',
    ],
    image:
      'https://images.pexels.com/photos/6129676/pexels-photo-6129676.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Infertility Clinic',
    description:
      'Sensitive, confidential evaluation and treatment guidance for couples trying to conceive, with a structured step-by-step approach.',
    icon: Baby,
    points: [
      'Couple counselling',
      'Cycle tracking & ovulation studies',
      'Referral coordination when needed',
    ],
    image:
      'https://images.pexels.com/photos/35424190/pexels-photo-35424190.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Vaccination',
    description:
      'Complete immunisation for infants, children and adults — maintained cold chain, genuine vaccines and reminder support.',
    icon: Syringe,
    points: [
      'Childhood immunisation schedule',
      'Adult & booster vaccines',
      'Cold-chain maintained storage',
    ],
    image:
      'https://images.pexels.com/photos/7089015/pexels-photo-7089015.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export type Facility = {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
};

export const FACILITIES: Facility[] = [
  {
    title: 'Laboratory',
    description:
      'In-house pathology laboratory for fast, accurate blood tests and diagnostics — most reports available the same day.',
    icon: FlaskConical,
    image:
      'https://images.pexels.com/photos/8442033/pexels-photo-8442033.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Patient Wards & Indoor Facility',
    description:
      'Clean, comfortable and well-ventilated wards with attentive nursing care, for patients who need admission and observation.',
    icon: BedDouble,
    image:
      'https://images.pexels.com/photos/6129680/pexels-photo-6129680.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
  {
    title: 'Medical Store',
    description:
      'A stocked in-house medical store means prescribed medicines are always available quickly — day or night, without leaving the premises.',
    icon: Pill,
    image:
      'https://images.pexels.com/photos/8657301/pexels-photo-8657301.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  },
];

export const STATS = [
  { value: '35+', label: 'Years of Service' },
  { value: '50,000+', label: 'Patients Treated' },
  { value: '10,000+', label: 'Safe Deliveries' },
  { value: '24×7', label: 'Emergency Care' },
];

export const IMAGES = {
  heroBuilding:
    'https://images.pexels.com/photos/1692693/pexels-photo-1692693.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1920',
  buildingDay:
    'https://images.pexels.com/photos/668300/pexels-photo-668300.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  clinicModern:
    'https://images.pexels.com/photos/6473188/pexels-photo-6473188.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  corridor:
    'https://images.pexels.com/photos/29948395/pexels-photo-29948395.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ward:
    'https://images.pexels.com/photos/11660581/pexels-photo-11660581.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  consultation:
    'https://images.pexels.com/photos/5593720/pexels-photo-5593720.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  doctorTablet:
    'https://images.pexels.com/photos/6010865/pexels-photo-6010865.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ultrasound:
    'https://images.pexels.com/photos/7108418/pexels-photo-7108418.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  motherNewborn:
    'https://images.pexels.com/photos/4041804/pexels-photo-4041804.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  newbornCheck:
    'https://images.pexels.com/photos/19550816/pexels-photo-19550816.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  labScientist:
    'https://images.pexels.com/photos/4031416/pexels-photo-4031416.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  nurseBedside:
    'https://images.pexels.com/photos/6129685/pexels-photo-6129685.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
};
