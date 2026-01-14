
import React from 'react';

const Objectives: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-2 uppercase tracking-tight">Mục tiêu triển khai kênh</h2>
      <div className="w-20 h-1.5 bg-red-600 mx-auto mb-12 rounded-full"></div>

      <div className="grid md:grid-cols-2 gap-12 text-left">
        <div className="space-y-8">
          <h3 className="text-xl font-bold text-red-600 uppercase flex items-center gap-2">
            <span className="p-2 bg-red-50 rounded-lg">🚀</span> Mục tiêu chính
          </h3>
          <ul className="space-y-6">
            <li className="flex gap-4 items-start p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="bg-red-600 text-white p-2 rounded-lg font-bold">01</div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Gia tăng niềm tin khách hàng</h4>
                <p className="text-gray-600 mt-1">Xóa bỏ rào cản lo lắng về việc sửa xe không đúng chuẩn hoặc thiếu trung thực.</p>
              </div>
            </li>
            <li className="flex gap-4 items-start p-6 bg-gray-50 rounded-xl hover:shadow-md transition-shadow">
              <div className="bg-red-600 text-white p-2 rounded-lg font-bold">02</div>
              <div>
                <h4 className="font-bold text-gray-900 text-lg">Thúc đẩy khách hàng chủ động</h4>
                <p className="text-gray-600 mt-1">Khách tự giác mang xe đến HEAD Khánh An kiểm tra khi nhận thấy các dấu hiệu được cảnh báo trên TikTok.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="space-y-8">
          <h3 className="text-xl font-bold text-red-600 uppercase flex items-center gap-2">
            <span className="p-2 bg-red-50 rounded-lg">🎯</span> Mục tiêu phụ & KPI
          </h3>
          <div className="grid grid-cols-1 gap-6">
            <div className="border border-dashed border-gray-300 rounded-xl p-6">
              <h4 className="font-bold text-gray-900 mb-3 underline decoration-red-600 decoration-2">Giá trị bổ trợ:</h4>
              <ul className="space-y-2 list-disc list-inside text-gray-600">
                <li>Giảm tâm lý sợ "bị vẽ bệnh" của khách hàng mới.</li>
                <li>Chuẩn hoá cách tư vấn dịch vụ của đội ngũ KTV thông qua nội dung chuẩn.</li>
              </ul>
            </div>
            <div className="bg-gray-900 text-white rounded-xl p-6 shadow-xl">
              <h4 className="font-bold text-red-500 mb-4 tracking-wider uppercase text-sm">KPI định hướng:</h4>
              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-gray-300">Tương tác trực tiếp</span>
                  <span className="font-bold text-xl">Comment hỏi xe</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Chuyển đổi thực tế</span>
                  <span className="font-bold text-xl">Đến trực tiếp từ TikTok</span>
                </div>
                <p className="text-xs text-gray-500 italic mt-2">"Tôi đã xem TikTok của HEAD Khánh An và đến đây..."</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Objectives;
