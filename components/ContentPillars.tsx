
import React from 'react';

const pillars = [
  {
    title: "Giải thích lỗi & triệu chứng",
    goal: "Giúp khách nhận biết bệnh của xe qua tiếng động, cảm giác lái.",
    value: "Tiết kiệm thời gian chẩn đoán, khách yên tâm khi biết xe bị gì.",
    icon: "🔍"
  },
  {
    title: "Minh bạch dịch vụ & quy trình",
    goal: "Show quy trình làm việc chuyên nghiệp của HEAD.",
    value: "Khách biết rõ mình đang trả tiền cho cái gì, yên tâm về chất lượng.",
    icon: "📑"
  },
  {
    title: "So sánh đúng – sai",
    goal: "Chỉ ra những sai lầm thường gặp khi sửa xe bên ngoài.",
    value: "Xây dựng tư duy sửa xe chuẩn Honda, bảo vệ tuổi thọ xe.",
    icon: "⚖️"
  },
  {
    title: "Con người & hậu trường",
    goal: "Khoe sự tận tâm, tinh thần học hỏi của đội ngũ KTV.",
    value: "Gắn kết tình cảm, khách thấy yên tâm khi giao xe cho những người thợ giỏi.",
    icon: "🤝"
  },
  {
    title: "Case thực tế khách hàng",
    goal: "Kể chuyện sửa những ca khó hoặc những sự cố hi hữu.",
    value: "Chứng minh năng lực thực tế, tăng độ uy tín qua người thật việc thật.",
    icon: "🎬"
  },
  {
    title: "Dịch vụ cơ bản",
    goal: "Giáo dục về thay nhớt, lọc gió, má phanh đúng hạn.",
    value: "Phòng bệnh hơn chữa bệnh, tiết kiệm chi phí lâu dài cho khách.",
    icon: "🚲"
  }
];

const ContentPillars: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 className="text-3xl font-extrabold text-gray-900 mb-2 uppercase tracking-tight">6 Tuyến nội dung chính</h2>
      <div className="w-20 h-1.5 bg-red-600 mx-auto mb-16 rounded-full"></div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
        {pillars.map((pillar, idx) => (
          <div key={idx} className="group p-8 border border-gray-100 rounded-2xl hover:border-red-600 transition-all hover:shadow-2xl hover:-translate-y-1 bg-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-red-50 rounded-bl-full -z-1 group-hover:bg-red-600 transition-colors duration-500"></div>
            <div className="text-4xl mb-6 relative z-10">{pillar.icon}</div>
            <h3 className="text-xl font-extrabold text-gray-900 mb-4 group-hover:text-red-600 transition-colors uppercase relative z-10">{pillar.title}</h3>
            <div className="space-y-4 relative z-10">
              <div>
                <p className="text-xs font-bold text-red-600 uppercase mb-1">Mục tiêu:</p>
                <p className="text-gray-600 text-sm leading-relaxed">{pillar.goal}</p>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs font-bold text-blue-600 uppercase mb-1">Giá trị khách hàng:</p>
                <p className="text-gray-600 text-sm leading-relaxed italic">{pillar.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContentPillars;
