import { useRef } from 'react';
import { Camera, User } from 'lucide-react';

export default function SettingsScreen({ userData, onUpdateUser }) {
  const fileInputRef = useRef(null);

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateUser({ profileImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex flex-col h-full bg-transparent">
      <header className="sticky top-0 bg-black/40 backdrop-blur-xl px-8 py-6 border-b border-white/10 z-10">
        <h1 className="text-xl font-bold text-white tracking-tight">Account Settings</h1>
      </header>
      
      <div className="p-6">
        <div className="bg-black/40 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl border border-white/10">
          <div className="flex flex-col items-center mb-8">
            <div className="relative mb-4">
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
              />
              <div 
                onClick={handleImageClick}
                className="w-24 h-24 rounded-full overflow-hidden bg-white/5 border-2 border-white/10 cursor-pointer 
                  hover:scale-105 transition-all duration-300 shadow-xl group"
              >
                {userData.profileImage ? (
                  <img
                    src={userData.profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover group-hover:opacity-80 transition-opacity"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-white/5">
                    <User className="w-12 h-12 text-white/30" />
                  </div>
                )}
              </div>
              <div 
                onClick={handleImageClick}
                className="absolute bottom-0 right-0 w-8 h-8 bg-[#6C3CF7] rounded-full 
                  flex items-center justify-center border-2 border-[#1D2226] shadow-lg cursor-pointer
                  hover:bg-[#5b32d6] hover:scale-110 transition-all"
              >
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
            
            <div className="text-center">
              <h2 className="text-2xl font-bold text-white mb-1">
                {userData.fullName || 'PopX User'}
              </h2>
              <p className="text-sm text-white/50 font-medium">
                {userData.email || 'user@popx.com'}
              </p>
            </div>
          </div>
          
          <div className="relative pt-8 mt-4">
            <div className="absolute top-0 left-0 right-0 border-t border-dashed border-white/20" />
            <h3 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-4">About Me</h3>
            <p className="text-white/80 text-base leading-relaxed font-light italic">
              " {userData.bio || 'No bio added yet. Tell us something about yourself!'} "
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
