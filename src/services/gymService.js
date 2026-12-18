import { isSupabaseConfigured, supabase } from '../lib/supabase';

export const FALLBACK_PLANS = [
  {
    id: 'basic',
    name: 'Basic',
    price: 999,
    features: [
      'Full gym floor & cardio zone access',
      'Strength & free-weight equipment',
      'Locker room & shower facility',
      '1 fitness assessment on joining',
    ],
    is_popular: false,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 1499,
    features: [
      'Everything in Basic, plus:',
      'Unlimited group classes (HIIT & Yoga)',
      'Personal training (1 session/month)',
      'Monthly body composition check-in',
    ],
    is_popular: true,
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 1999,
    features: [
      'Everything in Premium, plus:',
      'Personal training (4 sessions/month)',
      'Customized meal & nutrition plan',
      'Priority coach booking & recovery',
    ],
    is_popular: false,
  },
];

export const FALLBACK_TRAINERS = [
  {
    id: 1,
    name: 'Aarav Sharma',
    specialty: 'Strength Coach',
    experience: 8,
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?auto=format&fit=crop&w=700&q=85',
    bio: 'Specializes in strength training and weight-loss programs.',
  },
  {
    id: 2,
    name: 'Neha Kapoor',
    specialty: 'Yoga Trainer',
    experience: 6,
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?auto=format&fit=crop&w=700&q=85',
    bio: 'Helps members improve flexibility, balance and wellbeing.',
  },
  {
    id: 3,
    name: 'Rohan Mehta',
    specialty: 'Cardio Specialist',
    experience: 7,
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=700&q=85',
    bio: 'Focused on endurance, conditioning and overall fitness.',
  },
  {
    id: 4,
    name: 'Priya Nair',
    specialty: 'Nutrition Coach',
    experience: 5,
    image: 'https://images.unsplash.com/photo-1549476464-37392f717541?auto=format&fit=crop&w=700&q=85',
    bio: 'Provides practical nutrition guidance and meal planning.',
  },
];

export async function fetchTrainers() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: FALLBACK_TRAINERS, source: 'fallback' };
  }

  const { data, error } = await supabase
    .from('trainers')
    .select('id, name, specialty, experience, image, bio')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(error.message || 'Unable to load trainers from Supabase.');
  }

  return { data: data ?? [], source: 'supabase' };
}

export async function fetchPlans() {
  if (!isSupabaseConfigured || !supabase) {
    return { data: FALLBACK_PLANS, source: 'fallback' };
  }

  const { data, error } = await supabase
    .from('plans')
    .select('id, name, price, features, is_popular, sort_order')
    .order('sort_order', { ascending: true });

  if (error) {
    throw new Error(error.message || 'Unable to load membership plans from Supabase.');
  }

  return { data: data ?? [], source: 'supabase' };
}

export async function createRegistration(formData) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured yet. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.'
    );
  }

  const payload = {
    name: formData.name.trim(),
    email: formData.email.trim(),
    phone: formData.phone.trim(),
    age: Number(formData.age),
    plan: formData.plan,
    message: formData.message.trim() || null,
  };

  const { error } = await supabase.from('registrations').insert([payload]);

  if (error) {
    throw new Error(error.message || 'Unable to save registration.');
  }
}
