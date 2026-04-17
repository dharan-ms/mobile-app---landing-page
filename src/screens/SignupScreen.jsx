import { useState } from 'react';
import FloatingLabelInput from '../components/FloatingLabelInput';
import RadioGroup from '../components/RadioGroup';

export default function SignupScreen({ onNavigate, onUpdateUser }) {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    isAgency: 'yes',
    bio: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateUser({
      fullName: formData.fullName,
      email: formData.email,
      bio: formData.bio
    });
    onNavigate('settings');
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-1 overflow-y-auto p-4 pb-28">
        <div className="bg-black/40 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl border border-white/10 mt-6">
          <div className="flex items-start justify-between mb-8">
            <h1 className="text-[32px] font-bold text-white leading-tight">
              Create your<br />PopX account
            </h1>
            <span className="w-8 h-8 bg-[#F4A826] rounded-full flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-[#F4A826]/20">
              1
            </span>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <FloatingLabelInput
              label="Full Name"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
            
            <FloatingLabelInput
              label="Phone number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
            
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
            
            <FloatingLabelInput
              label="Company name"
              name="company"
              value={formData.company}
              onChange={handleChange}
            />
            
            <RadioGroup
              label="Are you an Agency?"
              name="isAgency"
              value={formData.isAgency}
              onChange={handleChange}
              options={[
                { value: 'yes', label: 'Yes' },
                { value: 'no', label: 'No' }
              ]}
              required
            />
            
            <div className="relative w-full">
              <label
                className={`absolute left-3 transition-all duration-200 pointer-events-none z-10
                  ${formData.bio 
                    ? '-top-2.5 text-xs text-[#CBC1FF] font-medium' 
                    : 'top-4 text-base text-white/40'
                  }`}
              >
                Bio
              </label>
              <textarea
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-4 border border-white/10 rounded-xl text-base text-white 
                  focus:outline-none focus:border-[#6C3CF7] bg-white/5 backdrop-blur-sm transition-all resize-none
                  placeholder-transparent"
              />
            </div>
          </form>
        </div>
      </div>
      
      <div className="fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent pt-10">
        <div className="max-w-[375px] mx-auto">
          <button
            onClick={handleSubmit}
            className="w-full py-4.5 bg-[#6C3CF7] text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(108,60,247,0.3)]
              hover:bg-[#5b32d6] hover:scale-[1.02] transition-all active:scale-[0.98] text-lg"
          >
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
