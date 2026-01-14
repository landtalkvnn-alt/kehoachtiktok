
import React from 'react';

const ImplementationPlan: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row gap-16">
        <div className="md:w-1/2">
          <h2 className="text-3xl font-extrabold mb-2 uppercase tracking-tight text-white">Lịch đăng & Triển khai</h2>
          <div className="w-20 h-1.5 bg-red-600 mb-12 rounded-full"></div>
          
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center text-2xl font-bold flex-shrink-0">3-4</div>
              <div>
                <h3 className="text-xl font-bold uppercase mb-2">Số lượng Video / Tuần</h3>
                <p className="text-gray-400">Duy trì tần suất đều đặn để thuật toán TikTok nhận diện kênh chuyên gia. Đăng vào khung giờ vàng (11:30 hoặc 19:30).</p>
              </div>
            </div>
            
            <div className="border-l-2 border-red-600 pl-8 ml-8 space-y-6">
              <div className="relative">
                <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-red-600"></div>
                <h4 className="font-bold text-red-500 uppercase text-sm">Thứ 2 - Thứ 4 - Thứ 6</h4>
                <p className="text-gray-300">Nội dung kiến thức (Giải thích lỗi, So sánh).</p>
              </div>
              <div className="relative">
                <div className="absolute -left-10 top-0 w-4 h-4 rounded-full bg-red-600"></div>
                <h4 className="font-bold text-red-500 uppercase text-sm">Chủ Nhật</h4>
                <p className="text-gray-300">Hậu trường hoặc Case thực tế thú vị.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-sm">
          <h3 className="text-2xl font-bold uppercase mb-8 flex items-center gap-3">
            <span className="p-2 bg-red-600 rounded-lg">⚙️</span> Phân công nhân sự
          </h3>
          
          <div className="space-y-6">
            <div className="flex items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold">KTV</div>
              <div>
                <h4 className="font-bold">Kỹ thuật viên chuyên môn</h4>
                <p className="text-sm text-gray-400">Người trực tiếp đứng hình, chia sẻ kiến thức.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center font-bold">MKT</div>
              <div>
                <h4 className="font-bold">Nhân sự quay & dựng</h4>
                <p className="text-sm text-gray-400">Quay bằng điện thoại, edit đơn giản bằng Capcut.</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 p-4 rounded-xl bg-white/5 border border-white/10">
              <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center font-bold">OP</div>
              <div>
                <h4 className="font-bold">Quản lý kênh</h4>
                <p className="text-sm text-gray-400">Đăng video, trả lời comment & chốt hẹn qua Inbox.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImplementationPlan;
