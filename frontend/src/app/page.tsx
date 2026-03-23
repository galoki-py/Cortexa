"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // Updated the type to React.FormEvent<HTMLFormElement> to resolve deprecation
  const handleAuth = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        // If login is successful, redirect
        router.push("/dashboard");
      } else {
        // --- REGISTER LOGIC ---
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });
        
        if (error) throw error;

        // Create a profile record in your 'profiles' table
        // Note: If 'Confirm Email' is ON in Supabase, this might fail 
        // due to RLS policies until the user clicks the email link.
        if (data?.user) {
          const { error: profileError } = await supabase.from("profiles").insert([
            { 
              id: data.user.id, 
              email: email, 
              full_name: email.split('@')[0] 
            }
          ]);
          
          if (profileError) {
            console.warn("Profile creation deferred or failed:", profileError.message);
          }
        }
        
        alert("Check your email for the confirmation link!");
        // Optional: Reset form or switch to login mode
        setIsLogin(true);
      }
    } catch (error: any) {
      alert(error.message || "An error occurred during authentication");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      {/* Logo Section */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold tracking-tighter mb-2 italic text-foreground">
          CORTEXA
        </h1>
        <p className="text-accent text-[10px] tracking-[0.3em] uppercase">
          Persistent Career Intelligence
        </p>
      </div>

      {/* Login Card */}
      <div className="w-full max-w-100 space-y-8">
        <form onSubmit={handleAuth} className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-widest ml-1 text-accent">
              {isLogin ? "Member Login" : "Create Account"}
            </label>
            
            <input
              required
              type="email"
              placeholder="name@cortexa.ai"
              className="w-full p-4 bg-secondary border border-tertiary rounded-xl focus:outline-none focus:border-foreground transition-all placeholder:text-accent text-sm text-foreground disabled:opacity-50"
              value={email}
              disabled={loading}
              onChange={(e) => setEmail(e.target.value)}
            />
            
            <input
              required
              type="password"
              placeholder="Password"
              className="w-full p-4 bg-secondary border border-tertiary rounded-xl focus:outline-none focus:border-foreground transition-all placeholder:text-accent text-sm text-foreground disabled:opacity-50"
              value={password}
              disabled={loading}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-foreground text-background p-4 rounded-xl font-medium hover:opacity-90 active:scale-[0.98] transition-all disabled:opacity-50 flex justify-center items-center"
          >
            {loading ? (
              <span className="animate-pulse">Processing...</span>
            ) : (
              isLogin ? "Continue" : "Register"
            )}
          </button>
        </form>

        {/* Action Toggle */}
        <div className="pt-8 border-t border-secondary text-center">
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)}
            className="text-[10px] text-accent uppercase tracking-widest hover:text-foreground transition-colors"
          >
            {isLogin ? "New to the platform? Sign up" : "Already have an account? Log in"}
          </button>
        </div>
      </div>

      <footer className="fixed bottom-8 text-[11px] text-accent uppercase tracking-[0.2em]">
        Hindsight Learning Enabled
      </footer>
    </main>
  );
}