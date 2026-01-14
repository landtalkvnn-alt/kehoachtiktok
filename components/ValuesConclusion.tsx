
import React from 'react';

const ValuesConclusion: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
        <div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-6 uppercase tracking-tight italic">
            Giá trị thực tế cho <br/> HEAD Khánh An
          </h2>
          <div className="space-y-4">
            {[
              "Khách hàng hiểu xe hơn -> tin tưởng lựa chọn HEAD hơn.",
              "Kỹ thuật viên dễ tư vấn dịch vụ vì khách đã có kiến thức nền.",
              "Gia tăng tỷ lệ khách quay lại nhờ dịch vụ minh bạch.",
              "Xây dựng thương hiệu dịch vụ dài hạn, bền vững."
            ].map((text, idx) => (
              <div key={idx} className="flex gap-4 items-start bg-gray-50 p-4 rounded-xl">
                <div className="text-red-600 font-black">✔</div>
                <p className="text-gray-700 font-medium">{text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <img src="https://picsum.photos/seed/trust/600/400" alt="Customer trust" className="rounded-3xl shadow-2xl" />
          <div className="absolute -bottom-6 -right-6 bg-red-600 text-white p-8 rounded-2xl shadow-xl max-w-xs">
            <p className="text-lg font-bold leading-tight uppercase">Khách hàng tin vào những gì họ thấy, không phải những gì chúng ta nói.</p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-12 text-center text-white shadow-2xl shadow-red-600/40">
        <h2 className="text-4xl font-black mb-6 uppercase">Lời Kết</h2>
        <p className="text-xl max-w-3xl mx-auto leading-relaxed opacity-90 mb-8 font-medium">
          TikTok không phải là kênh bán hàng ngắn hạn, mà là <strong>kênh giáo dục và xây dựng niềm tin</strong>. 
          Bằng việc kiên trì chia sẻ kiến thức thật, HEAD Khánh An sẽ trở thành điểm đến ưu tiên số 1 
          mỗi khi xe khách hàng gặp vấn đề.
        </p>
        <button 
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          className="bg-white text-red-600 px-10 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition-colors uppercase tracking-wider"
        >
          Sẵn sàng triển khai ngay 🚀
        </button>
      </div>
    </div>
  );
};

export default ValuesConclusion;
