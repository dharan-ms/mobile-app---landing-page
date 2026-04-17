export default function RadioGroup({ label, name, value, onChange, options, required = false }) {
  return (
    <div className="w-full">
      <p className="text-sm font-medium text-white/90 mb-3">
        {label}{required && <span className="text-[#6C3CF7] ml-1">*</span>}
      </p>
      <div className="flex gap-6">
        {options.map((option) => (
          <label 
            key={option.value} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative">
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
                className="sr-only"
              />
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all
                ${value === option.value 
                  ? 'border-[#6C3CF7] bg-[#6C3CF7]/10' 
                  : 'border-white/20 group-hover:border-white/40'
                }`}
              >
                {value === option.value && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#6C3CF7] shadow-[0_0_10px_rgba(108,60,247,0.5)]" />
                )}
              </div>
            </div>
            <span className="text-sm text-white/70 group-hover:text-white transition-colors">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </div>
  );
}
