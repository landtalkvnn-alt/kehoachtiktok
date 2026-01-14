
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative min-h-[90vh] flex items-center overflow-hidden bg-gray-900">
      {/* Background Overlay with Image placeholder style */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/moto-workshop/1920/1080" 
          alt="Workshop Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/20 px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
            <span className="text-red-500 font-bold text-sm tracking-widest uppercase">Chiến lược 2024</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-6 uppercase tracking-tight">
            Kế hoạch xây dựng kênh TikTok <br/>
            <span className="text-red-600 italic">Dịch vụ xe máy</span>
          </h1>
          <h2 className="text-xl md:text-2xl font-bold text-gray-300 mb-8 border-l-4 border-red-600 pl-4">
            Xây niềm tin bằng kiến thức thật – Thu hút khách hàng bằng sự minh bạch
          </h2>
          <p className="text-lg text-gray-400 leading-relaxed mb-10 max-w-2xl">
            TikTok là kênh giúp khách hàng hiểu xe, hiểu dịch vụ và tin tưởng HEAD Khánh An 
            trước khi quyết định đến sửa chữa – bảo dưỡng. Đây là cầu nối giữa sự chuyên nghiệp 
            của kỹ thuật viên và nhu cầu thực tế của người dùng.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#objectives" className="bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-all shadow-xl shadow-red-600/30">
              Khám phá mục tiêu
            </a>
            <a href="#ideas" className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/20 transition-all">
              Danh sách nội dung gợi ý
            </a>
          </div>
        </div>
      </div>
      
      {/* Decorative mechanical gear element */}
      <div className="absolute right-[-10%] bottom-[-10%] opacity-10 hidden lg:block">
        <svg width="600" height="600" viewBox="0 0 24 24" fill="white" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9C10.3431 9 9 10.3431 9 12C9 13.6569 10.3431 15 12 15Z" />
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" stroke="white" strokeWidth="2" fill="none" />
        </svg>
      </div>
    </div>
  );
};

export default Hero;
