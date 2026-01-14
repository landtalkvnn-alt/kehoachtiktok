
import React, { useState } from 'react';

const categoryData = [
  {
    id: 'A',
    title: 'Giải thích lỗi & triệu chứng',
    icon: '🔍',
    ideas: [
      'Xe đề khó buổi sáng là do đâu?',
      'Xe chạy rung đầu thường do lỗi gì?',
      'Hao xăng bất thường – dấu hiệu cần kiểm tra',
      'Đèn FI sáng có nguy hiểm không?',
      'Xe chạy yếu dần nhưng không rõ lý do'
    ]
  },
  {
    id: 'B',
    title: 'Minh bạch quy trình',
    icon: '📑',
    ideas: [
      'Kiểm tra định kỳ tại HEAD gồm những bước nào?',
      'Những hạng mục kiểm tra không tính phí',
      'Khách có quyền từ chối dịch vụ nào?',
      'Khi nào HEAD không đề xuất làm dịch vụ?',
      'Vì sao cần báo giá trước khi sửa?'
    ]
  },
  {
    id: 'C',
    title: 'So sánh Đúng – Sai',
    icon: '⚖️',
    ideas: [
      'Thay nhớt đúng hạn khác gì để trễ?',
      'Lọc gió bẩn ảnh hưởng tới xe ra sao?',
      'Thay sớm vs thay đúng lúc',
      'Sửa cho chạy được vs sửa đúng chuẩn',
      'Xe ít chạy có cần bảo dưỡng không?'
    ]
  },
  {
    id: 'D',
    title: 'Con người & Hậu trường',
    icon: '🤝',
    ideas: [
      'Một ngày làm việc tại xưởng dịch vụ',
      'Kỹ thuật viên kiểm tra xe như thế nào?',
      'Vì sao kỹ thuật viên HEAD phải học định kỳ?',
      'Văn hoá phục vụ tại HEAD Khánh An',
      'Không khí xưởng vào giờ cao điểm'
    ]
  },
  {
    id: 'E',
    title: 'Case thực tế khách hàng',
    icon: '🎬',
    ideas: [
      'Xe rung đầu lâu ngày – xử lý ra sao?',
      'Khách tưởng hư nặng nhưng thực tế chỉ cần xử lý nhẹ',
      'Xe hao xăng sau khi thay nhớt ngoài',
      'Trước và sau khi bảo dưỡng định kỳ',
      'Khách quay lại HEAD vì lý do gì?'
    ]
  },
  {
    id: 'F',
    title: 'Dịch vụ cơ bản',
    icon: '🚲',
    ideas: [
      'Vì sao xe chạy bình thường vẫn cần kiểm tra?',
      'Bao lâu nên kiểm tra xe một lần?',
      'Má phanh mòn ảnh hưởng tới an toàn ra sao?',
      'Lọc gió bẩn làm xe hao xăng thế nào?',
      'Kiểm tra sớm giúp tiết kiệm chi phí ra sao?'
    ]
  }
];

const ContentIdeasSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState('A');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-black text-gray-900 mb-4 uppercase tracking-tighter">
          DANH SÁCH NỘI DUNG TIKTOK GỢI Ý <br className="hidden md:block" />
          <span className="text-red-600 underline decoration-4 underline-offset-8">CÓ THỂ TRIỂN KHAI NGAY</span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Kế hoạch nội dung thực chiến, ngắn gọn, dễ quay dành cho đội ngũ KTV và Marketing tại HEAD.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar - Categories */}
        <div className="lg:w-1/3 flex flex-col gap-2">
          {categoryData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-200 border-2 ${
                activeTab === cat.id 
                  ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/30 -translate-r-2' 
                  : 'bg-white text-gray-700 border-transparent hover:border-red-200'
              }`}
            >
              <span className="text-2xl">{cat.icon}</span>
              <span className="font-bold uppercase text-sm tracking-wide">{cat.title}</span>
            </button>
          ))}
        </div>

        {/* Right Content - Idea List */}
        <div className="lg:w-2/3 bg-white rounded-2xl shadow-xl p-8 border border-red-100 min-h-[400px]">
          {categoryData.find(c => c.id === activeTab) && (
            <div className="animate-in fade-in duration-500">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl">
                  {categoryData.find(c => c.id === activeTab)?.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-black text-gray-900 uppercase">
                    {categoryData.find(c => c.id === activeTab)?.title}
                  </h3>
                  <p className="text-gray-500 text-sm">Gợi ý kịch bản quay nhanh tại xưởng</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {categoryData.find(c => c.id === activeTab)?.ideas.map((idea, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-5 bg-gray-50 rounded-xl hover:bg-red-50 group transition-colors cursor-default border border-transparent hover:border-red-200">
                    <span className="w-8 h-8 flex items-center justify-center bg-white border border-gray-200 rounded-full font-bold text-red-600 group-hover:border-red-600 transition-colors">
                      {idx + 1}
                    </span>
                    <span className="text-gray-800 font-semibold text-lg">{idea}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                <p className="text-yellow-800 text-sm flex gap-2">
                  <span className="font-bold">💡 Lưu ý:</span> 
                  Dùng ngôn ngữ dân dã, tránh các thuật ngữ kỹ thuật khó hiểu để khách hàng đại chúng dễ nắm bắt.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContentIdeasSection;
