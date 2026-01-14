
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h3 className="text-gray-900 font-black text-xl tracking-tighter uppercase">HEAD Khánh An</h3>
          <p className="text-gray-500 text-sm">Dịch vụ xe máy chính hãng - Chiến lược TikTok 2024</p>
        </div>
        <div className="flex gap-8">
          <span className="text-gray-400 text-sm italic">Tài liệu lưu hành nội bộ</span>
          <span className="text-gray-400 text-sm italic">© 2024 Marketing Team</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
