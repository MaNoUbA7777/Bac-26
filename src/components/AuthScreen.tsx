import { useState, useRef } from 'react';
import { ArrowRight, Lock, User, Mail, Image as ImageIcon, Upload } from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export default function AuthScreen({ onAuthenticated }: { onAuthenticated: (user: any) => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [pictureUrl, setPictureUrl] = useState('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('Image must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPictureUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const storedStr = localStorage.getItem(`bac2026_user_${email}`);
      if (!storedStr) {
        setError('Account not found. Please sign up.');
        return;
      }
      const storedUser = JSON.parse(storedStr);
      if (storedUser.password !== password) {
        setError('Incorrect password.');
        return;
      }
      localStorage.setItem("bac2026_current_user", email);
      onAuthenticated(storedUser);
    } else {
      if (!name || !email || !password) {
        setError('Please fill in all required fields.');
        return;
      }
      // "Confirm from email if u can or do ur best"
      // Since we don't have a backend, we just save it directly for now and simulate successful auth
      const newUser = {
        name,
        email,
        password, // stored locally only
        pictureUrl: pictureUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=E2FF3B&color=000`
      };
      
      localStorage.setItem(`bac2026_user_${email}`, JSON.stringify(newUser));
      localStorage.setItem("bac2026_current_user", email);
      
      onAuthenticated(newUser);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] font-sans flex items-center justify-center p-4 selection:bg-[#E2FF3B] selection:text-black">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-[#0D0D0D] border border-[#333] p-8 shadow-2xl relative"
      >
        <div className="mb-8">
          <span className="text-[#E2FF3B] text-[10px] font-mono tracking-widest uppercase mb-2 block">Secure Platform</span>
          <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">BAC 26</h1>
          <p className="text-[#666] font-mono text-[11px] uppercase tracking-wider">
            {isLogin ? "Sign in to continue your progress." : "Create a local account to save progress."}
          </p>
        </div>

        {error && (
          <div className="mb-6 p-3 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-mono uppercase tracking-widest rounded-none">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666] group-focus-within:text-[#E2FF3B]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="FULL NAME"
                  className="w-full pl-12 pr-4 py-4 bg-[#1A1A1A] border border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] outline-none text-white font-mono text-sm tracking-wider uppercase placeholder:text-[#444] transition-all"
                  autoFocus={!isLogin}
                />
              </div>
              <div className="flex items-center gap-4">
                <div 
                  className="relative group w-16 h-16 shrink-0 rounded-full border border-[#333] flex items-center justify-center overflow-hidden bg-[#1A1A1A] cursor-pointer"
                  onClick={() => fileInputRef.current?.click()}
                >
                  {pictureUrl ? (
                    <img src={pictureUrl} alt="Profile preview" className="w-full h-full object-cover" />
                  ) : (
                    <Upload className="w-5 h-5 text-[#666] group-hover:text-[#E2FF3B]" />
                  )}
                  <div className="absolute inset-0 bg-black/50 hidden group-hover:flex items-center justify-center">
                    <Upload className="w-4 h-4 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#999] mb-1">Profile Picture (Optional)</p>
                  <p className="text-[10px] text-[#666] font-mono">Max 2MB. Click circle to upload.</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                />
              </div>
            </>
          )}

          <div className="relative group">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666] group-focus-within:text-[#E2FF3B]" />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL ADDRESS"
              className="w-full pl-12 pr-4 py-4 bg-[#1A1A1A] border border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] outline-none text-white font-mono text-sm tracking-wider uppercase placeholder:text-[#444] transition-all"
              autoFocus={isLogin}
            />
          </div>

          <div className="relative group">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666] group-focus-within:text-[#E2FF3B]" />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="PASSWORD"
              className="w-full pl-12 pr-4 py-4 bg-[#1A1A1A] border border-[#333] focus:border-[#E2FF3B] focus:ring-1 focus:ring-[#E2FF3B] outline-none text-white font-mono text-sm tracking-wider placeholder:text-[#444] transition-all"
            />
          </div>

          <button 
            type="submit"
            className="w-full mt-6 py-4 bg-[#E2FF3B] hover:bg-white text-black font-black uppercase text-sm tracking-tighter transition-colors flex items-center justify-between px-6 group"
          >
            <span>{isLogin ? "Sign In" : "Create Account"}</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <div className="mt-8 text-center border-t border-[#333] pt-6">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError('');
            }}
            className="text-[10px] font-mono uppercase tracking-widest text-[#666] hover:text-white transition-colors"
          >
            {isLogin ? "Need an account? Sign up" : "Already have an account? Sign in"}
          </button>
        </div>
        
        {!isLogin && (
          <p className="mt-4 text-[9px] uppercase tracking-widest font-mono text-[#444] text-center leading-relaxed">
            Note: Without a cloud server, your data is saved locally on this browser. Email verification is simulated.
          </p>
        )}
      </motion.div>
    </div>
  );
}
