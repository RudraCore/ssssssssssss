import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://jgxfwpnuefniqoxsgwjk.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpneGZ3cG51ZWZuaXFveHNnd2prIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5OTI5NjQsImV4cCI6MjA3MjU2ODk2NH0.LKjHvMJ_scViuzQc5VUYANxNlL4BJEKLbschCOSs6CA';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Email subscription function
export const subscribeEmail = async (email: string) => {
  const { data, error } = await supabase
    .from('email_subscriptions')
    .insert([{ email, subscribed_at: new Date().toISOString() }]);
  
  if (error) throw error;
  return data;
};

// User authentication helper functions
export const signUpUser = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
};

export const signInUser = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  
  if (error) throw error;
  return data;
};

export const signOutUser = async () => {
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
};