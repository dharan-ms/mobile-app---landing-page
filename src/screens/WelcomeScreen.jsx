export default function WelcomeScreen({ onNavigate }) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex-1" />
      
      <div className="p-8 pb-12">
        <h1 className="text-[32px] font-bold text-white leading-tight mb-3 drop-shadow-2xl">
          Welcome to PopX
        </h1>
        <p className="text-white/80 text-lg leading-relaxed mb-10 drop-shadow-xl font-light">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        </p>
        
        <div className="flex flex-col gap-4">
          <button
            onClick={() => onNavigate('signup')}
            className="w-full py-4.5 bg-[#6C3CF7] text-white font-bold rounded-xl shadow-[0_8px_20px_rgba(108,60,247,0.3)]
              hover:bg-[#5b32d6] hover:scale-[1.02] transition-all active:scale-[0.98] text-lg"
          >
            Create Account
          </button>
          
          <button
            onClick={() => onNavigate('login')}
            className="w-full py-4.5 bg-white/10 backdrop-blur-md text-white font-semibold rounded-xl border border-white/20
              hover:bg-white/20 transition-all active:scale-[0.98] text-lg"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
}
