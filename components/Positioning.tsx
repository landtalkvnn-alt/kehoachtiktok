
import React from 'react';

const Positioning: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row">
        <div className="md:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
          <h2 className="text-3xl font-bold text-white mb-6 uppercase tracking-tight">Định vị kênh & Phong cách</h2>
          <div className="bg-red-600 inline-block px-4 py-2 rounded text-white font-black text-lg mb-8 italic">
            "NÓI THẬT – LÀM THẬT – SỬA CÓ TÂM"
          </div>
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            Chúng ta không diễn xuất, chúng ta chia sẻ giá trị. 
            Mọi video đều dựa trên thực tế tại xưởng dịch vụ HEAD Khánh An.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-white">
              <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 font-bold">✓</div>
              <span>Chính hãng & Chuyên nghiệp</span>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 font-bold">✓</div>
              <span>Gần gũi & Dễ hiểu</span>
            </div>
            <div className="flex items-center gap-4 text-white">
              <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center text-red-500 font-bold">✓</div>
              <span>Minh bạch & Tin cậy</span>
            </div>
          </div>
        </div>
        <div className="md:w-1/2 bg-gray-800 p-8 grid grid-cols-2 gap-4">
          <div className="bg-gray-700/50 rounded-2xl p-6 flex flex-col items-center text-center justify-center hover:bg-red-600/20 transition-colors cursor-default">
            <div className="text-4xl mb-3">🛠️</div>
            <h4 className="text-white font-bold mb-1 uppercase text-sm">Xưởng Thật</h4>
            <p className="text-gray-400 text-xs">Quay trực tiếp tại trạm dịch vụ Khánh An</p>
          </div>
          <div className="bg-gray-700/50 rounded-2xl p-6 flex flex-col items-center text-center justify-center hover:bg-red-600/20 transition-colors cursor-default">
            <div className="text-4xl mb-3">👨‍🔧</div>
            <h4 className="text-white font-bold mb-1 uppercase text-sm">Kỹ thuật viên Thật</h4>
            <p className="text-gray-400 text-xs">Những gương mặt trực tiếp sửa xe cho khách</p>
          </div>
          <div className="bg-gray-700/50 rounded-2xl p-6 flex flex-col items-center text-center justify-center hover:bg-red-600/20 transition-colors cursor-default">
            <div className="text-4xl mb-3">⏱️</div>
            <h4 className="text-white font-bold mb-1 uppercase text-sm">Nội dung ngắn</h4>
            <p className="text-gray-400 text-xs">Tập trung vào vấn đề, giải quyết nhanh</p>
          </div>
          <div className="bg-gray-700/50 rounded-2xl p-6 flex flex-col items-center text-center justify-center hover:bg-red-600/20 transition-colors cursor-default">
            <div className="text-4xl mb-3">💡</div>
            <h4 className="text-white font-bold mb-1 uppercase text-sm">Dễ hiểu</h4>
            <p className="text-gray-400 text-xs">Không dùng từ chuyên môn quá phức tạp</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Positioning;
