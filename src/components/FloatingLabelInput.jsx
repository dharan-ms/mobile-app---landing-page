import { useState } from 'react';

export default function FloatingLabelInput({ 
  label, 
  type = 'text', 
  value, 
  onChange, 
  required = false,
  name 
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value && value.length > 0;
  const isActive = focused || hasValue;

  return (
    <div className="relative w-full">
      <label
        className={`absolute left-3 transition-all duration-200 pointer-events-none z-10
          ${isActive 
            ? '-top-2.5 text-xs text-[#CBC1FF] font-medium' 
            : 'top-4 text-base text-white/40'
          }`}
      >
        {label}{required && <span className="text-[#6C3CF7] ml-1">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 py-4 border border-white/10 rounded-xl text-base text-white 
          focus:outline-none focus:border-[#6C3CF7] bg-white/5 backdrop-blur-sm transition-all
          placeholder-transparent"
      />
    </div>
  );
}
