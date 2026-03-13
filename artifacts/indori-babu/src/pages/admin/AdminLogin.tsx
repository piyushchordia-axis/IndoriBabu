import { useState } from "react";
import { useAdminLogin } from "@workspace/api-client-react";
import { useLocation } from "wouter";
import { Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const login = useAdminLogin({
    mutation: {
      onSuccess: () => {
        toast({ title: "Login Successful", description: "Welcome to Admin Panel" });
        setLocation("/admin");
      },
      onError: () => toast({ variant: "destructive", title: "Login Failed", description: "Invalid credentials" })
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login.mutate({ data: { username, password } });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] border border-gray-100 p-8 text-center">
        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-[28px] mx-auto flex items-center justify-center shadow-lg shadow-orange-500/30 mb-6 rotate-3">
          <Shield size={36} color="white" className="-rotate-3" />
        </div>
        <h1 className="font-black text-3xl text-gray-900 mb-2">Admin Portal</h1>
        <p className="text-gray-500 font-medium mb-8">Sign in to manage Indori Babu operations.</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-left">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Username</label>
            <input 
              required value={username} onChange={e=>setUsername(e.target.value)}
              className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl p-4 font-bold text-gray-900 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 ml-1">Password</label>
            <input 
              required type="password" value={password} onChange={e=>setPassword(e.target.value)}
              className="w-full bg-gray-50 border-2 border-transparent focus:border-orange-500 focus:bg-white rounded-2xl p-4 font-bold text-gray-900 outline-none transition-all"
            />
          </div>
          <button 
            disabled={login.isPending}
            className="w-full py-4 mt-4 bg-gray-900 hover:bg-black text-white rounded-2xl font-black text-lg shadow-xl shadow-gray-900/20 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {login.isPending ? "Authenticating..." : "Sign In"}
          </button>
        </form>
      </div>
      <div className="mt-8 text-sm font-bold text-gray-400 cursor-pointer hover:text-gray-600" onClick={() => setLocation('/')}>
        ← Back to Website
      </div>
    </div>
  );
}
