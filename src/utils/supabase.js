import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || import.meta.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || import.meta.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || '';

export const supabase = supabaseUrl && supabaseKey 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const submitContactForm = async (formData) => {
  // 1. Try Vercel Serverless /api/contact endpoint first
  try {
    const apiBase = import.meta.env.VITE_API_URL || '';
    const response = await fetch(`${apiBase}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      const data = await response.json();
      return { success: true, message: data.message || 'Thanks! Your transmission was received.' };
    }
    
    // If it's a validation or server error (not 404), throw to show to user
    if (response.status !== 404) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || 'Server error occurred.');
    }
  } catch (apiError) {
    console.warn('API endpoint failed or not found, trying Supabase/Demo:', apiError.message);
    // If it's a specific validation error from the API (not a network error/404), rethrow it
    if (apiError.message && apiError.message !== 'Failed to fetch' && !apiError.message.includes('404')) {
      throw apiError;
    }
  }

  // 2. Fallback to Supabase if configured
  if (supabase) {
    try {
      const { error } = await supabase.from('contacts').insert([formData]);
      if (error) throw error;
      return { success: true, message: 'Message sent successfully via Supabase!' };
    } catch (dbError) {
      console.error('Supabase submission failed:', dbError);
      throw dbError;
    }
  }

  // 3. Fallback to LocalStorage + Demo Mock for smooth local previewing
  console.log('Using LocalStorage Demo Fallback. Form data:', formData);
  try {
    const existing = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
    existing.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem('contact_submissions', JSON.stringify(existing));
  } catch (storageError) {
    console.warn('Could not save to LocalStorage:', storageError);
  }

  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true, message: 'Message received (Saved in Local Demo Mode)!' };
};
