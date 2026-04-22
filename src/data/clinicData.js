// Central mock data for VitaCare Clinic
import {
  FaHeartbeat, FaBone, FaBrain, FaBaby, FaTooth, FaXRay
} from 'react-icons/fa'

export const clinic = {
  name: 'VitaCare Clinic',
  tagline: 'Private-care standards, delivered with human warmth.',
  phone: '+91 98765 43210',
  email: 'care@vitacare.clinic',
  address: '123 Health Avenue, Sector 21, Pune - 411033',
  timings: {
    weekdays: 'Mon - Sat: 8:00 AM - 9:00 PM',
    sunday: 'Sunday: 9:00 AM - 2:00 PM',
    emergency: 'Emergency: 24 x 7'
  }
}

export const services = [
  { icon: FaHeartbeat, title: 'Cardiology', desc: 'Advanced heart care with state-of-the-art diagnostics and intervention.' },
  { icon: FaBone, title: 'Orthopedics', desc: 'Joint replacement, sports injury and spine care by senior surgeons.' },
  { icon: FaBrain, title: 'Neurology', desc: 'Comprehensive brain and nervous-system care with modern imaging.' },
  { icon: FaBaby, title: 'Pediatrics', desc: 'Compassionate child-centric care from newborn to adolescence.' },
  { icon: FaTooth, title: 'Dental Care', desc: 'Cosmetic, restorative and preventive dentistry in a spa-like suite.' },
  { icon: FaXRay, title: 'Diagnostics', desc: 'NABL-accredited lab and imaging with same-day digital reports.' }
]

export const doctors = [
  { name: 'Dr. Aditi Rao', specialization: 'Senior Cardiologist', experience: '18+ yrs',
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800&q=80&auto=format&fit=crop' },
  { name: 'Dr. Rohan Mehta', specialization: 'Orthopedic Surgeon', experience: '15+ yrs',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&auto=format&fit=crop' },
  { name: 'Dr. Priya Nair', specialization: 'Consultant Neurologist', experience: '12+ yrs',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80&auto=format&fit=crop' },
  { name: 'Dr. Kabir Shah', specialization: 'Pediatric Specialist', experience: '14+ yrs',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=800&q=80&auto=format&fit=crop' }
]

export const images = {
  heroDoctor: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=80&auto=format&fit=crop',
  heroClinic: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1200&q=80&auto=format&fit=crop',
  aboutClinic: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=1000&q=80&auto=format&fit=crop'
}

export const stats = [
  { value: '15+', label: 'Years of Excellence' },
  { value: '50K+', label: 'Happy Patients' },
  { value: '25+', label: 'Expert Doctors' },
  { value: '10+', label: 'Awards Won' }
]

export const testimonials = [
  { name: 'Ananya Sharma', role: 'Patient', rating: 5, quote: 'The care I received at VitaCare was unparalleled. From the doctors to the staff, every detail felt thoughtful and calm.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80&auto=format&fit=crop' },
  { name: 'Vikram Desai', role: 'Patient', rating: 5, quote: 'Luxurious ambience, world-class doctors, seamless experience. Highly recommended for specialist care.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop' },
  { name: 'Meera Iyer', role: 'Patient', rating: 5, quote: 'They treated my mother with such dignity. Truly a premium healthcare experience in the city.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop' }
]

export const departments = [
  'Cardiology', 'Orthopedics', 'Neurology', 'Pediatrics', 'Dental Care', 'Diagnostics', 'General Consultation'
]

export const faqs = [
  { q: 'Do I need an appointment?', a: 'Walk-ins are welcome, but appointments guarantee priority service.' },
  { q: 'Is insurance accepted?', a: 'Yes - all major cashless insurers are supported.' }
]
