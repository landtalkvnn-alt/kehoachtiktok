
import React from 'react';

const VideoStructure: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-2 uppercase tracking-tight">Cấu trúc một Video TikTok chuẩn</h2>
      <div className="w-20 h-1.5 bg-red-600 mx-auto mb-16 rounded-full"></div>

      <div className="grid md:grid-cols-5 gap-4">
        {[
          { step: "Bước 1", title: "Hook (Mỏ neo)", duration: "3-5 giây", desc: "Gây ấn tượng bằng hình ảnh xe lỗi hoặc tiếng kêu bất thường.", color: "bg-red-600" },
          { step: "Bước 2", title: "Vấn đề", duration: "10-15 giây", desc: "Giải thích nguyên nhân cốt lõi gây ra tình trạng xe hiện tại.", color: "bg-gray-800" },
          { step: "Bước 3", title: "Hậu quả", duration: "5-10 giây", desc: "Cảnh báo khách hàng nếu không xử lý kịp thời sẽ tốn kém hơn.", color: "bg-gray-700" },
          { step: "Bước 4", title: "Xử lý", duration: "15-20 giây", desc: "Hướng dẫn cách khắc phục đúng chuẩn chuyên gia HEAD.", color: "bg-gray-600" },
          { step: "Bước 5", title: "CTA (Lời kêu gọi)", duration: "5 giây", desc: "Ghé HEAD Khánh An kiểm tra trước – làm hay không khách tự quyết.", color: "bg-red-500" }
        ].map((item, idx) => (
          <div key={idx} className={`${item.color} text-white p-6 rounded-2xl flex flex-col justify-between shadow-lg relative overflow-hidden group hover:scale-105 transition-transform`}>
            <div className="mb-4">
              <span className="text-xs font-bold uppercase tracking-widest opacity-60">{item.step}</span>
              <h3 className="text-xl font-bold mt-1 uppercase">{item.title}</h3>
              <p className="text-xs font-medium mt-1 inline-block px-2 py-1 bg-white/20 rounded">{item.duration}</p>
            </div>
            <p className="text-sm leading-relaxed opacity-90">{item.desc}</p>
            {idx < 4 && (
              <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-white/10 text-6xl font-black select-none pointer-events-none group-hover:translate-x-4 transition-transform">
                →
              </div>
            )}
          </div>
        ))}
      </div>
      
      <div className="mt-12 inline-block bg-gray-50 border-2 border-red-100 p-8 rounded-3xl max-w-4xl">
        <h4 className="font-black text-red-600 uppercase mb-4 text-xl">Câu khẩu hiệu (CTA) mẫu:</h4>
        <p className="text-2xl text-gray-800 italic font-medium">
          "Anh em mang xe qua HEAD Khánh An, kỹ thuật viên sẽ kiểm tra hoàn toàn miễn phí. Thấy hợp lý mới làm, không thì vẫn vui vẻ về anh em nhé!"
        </p>
      </div>
    </div>
  );
};

export default VideoStructure;
