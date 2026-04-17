import { useState } from 'react';
import FloatingLabelInput from '../components/FloatingLabelInput';

export default function LoginScreen({ onNavigate, onUpdateUser }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateUser({
      fullName: formData.email.split('@')[0],
      email: formData.email
    });
    onNavigate('settings');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-black/40 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl border border-white/10 mt-10">
          <div className="flex items-start justify-between mb-2">
            <h1 className="text-[32px] font-bold text-white leading-tight">
              Signin to your<br />PopX account
            </h1>
            <span className="w-8 h-8 bg-[#F4A826] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#F4A826]/20">
              2
            </span>
          </div>
          <p className="text-white/60 text-base mb-10 font-light">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <FloatingLabelInput
              label="Email address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            
            <FloatingLabelInput
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
            />
            
            <button
              type="submit"
              className="w-full py-4 mt-4 bg-[#6C3CF7] text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(108,60,247,0.3)]
                hover:bg-[#5b32d6] hover:scale-[1.02] transition-all active:scale-[0.98] text-lg"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
