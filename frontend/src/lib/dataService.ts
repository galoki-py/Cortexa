import { supabase } from "./supabaseClient";

export const fetchUserApplications = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false });

  if (error) {
    console.error("Fetch error:", error.message);
    return [];
  }
  return data;
};