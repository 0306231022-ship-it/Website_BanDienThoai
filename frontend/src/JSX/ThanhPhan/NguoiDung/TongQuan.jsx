import useQuanLiDangNhap from '../../../hook/KiemTraDangNhap';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import * as ThongBao from '../../../JS/FUNCTONS/ThongBao';

function TongQuan() {
  const [thongTinNguoiDung, setThongTinNguoiDung] = useState(null);
  const {KiemTraDangNhap } = useQuanLiDangNhap();
  const navgate = useNavigate();
  useEffect(() => {
    const kiemTraDangNhap = async () => {
      try {
        const ketqua = await KiemTraDangNhap(0);
        if(ketqua?.ThanhCong) {
          const userInfo = Array.isArray(ketqua?.DuLieu) ? ketqua?.DuLieu[0] : ketqua?.DuLieu;
          setThongTinNguoiDung(userInfo);
        } else {
          ThongBao.ThongBao_Loi('Bạn chưa đăng nhập. Vui lòng đăng nhập để tiếp tục!');
          navgate('/');
        }
      } catch (error) {
        console.error('Lỗi khi kiểm tra đăng nhập:', error);
        ThongBao.ThongBao_Loi('Đã xảy ra lỗi khi kiểm tra đăng nhập. Vui lòng thử lại!');
        navgate('/');
      }
    };
    kiemTraDangNhap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-8">
      {/* Banner chào mừng - Đồng bộ tông Đỏ PhoneStore & Đen Slate */}
      <div className="relative overflow-hidden bg-gradient-to-br from-red-700 via-red-600 to-rose-600 p-8 md:p-10 rounded-[2.5rem] text-white shadow-xl shadow-red-200/60">
        <div className="relative z-10 max-w-xl">
          <h1 className="text-3xl md:text-4xl font-black mb-3 tracking-tight">
            Chào mừng trở lại,{' '}
            <span className="text-amber-300 uppercase">
              {thongTinNguoiDung?.HOTEN || "Người Dùng"}
            </span>
            ! 👋
          </h1>
          <p className="text-red-50 text-lg font-medium leading-relaxed opacity-95">
            Hôm nay là một ngày tuyệt vời để theo dõi đơn hàng công nghệ mới hoặc cập nhật hồ sơ thành viên PhoneStore của bạn.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-slate-900/30 backdrop-blur-md px-4 py-2 rounded-2xl text-sm font-bold border border-white/20 flex items-center">
              <i className="fas fa-crown mr-2 text-amber-400"></i> Khách hàng Platinum
            </span>
            <span className="bg-white/15 backdrop-blur-md px-4 py-2 rounded-2xl text-sm font-bold border border-white/20 flex items-center">
              <i className="fas fa-shield-check mr-2 text-red-200"></i> Đã xác thực
            </span>
          </div>
        </div>

        {/* Hiệu ứng ánh sáng nền */}
        <div className="absolute top-[-20%] right-[-10%] w-80 h-80 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-15%] right-[10%] w-48 h-48 bg-slate-900 opacity-20 rounded-full blur-2xl"></div>
      </div>

      {/* 4 Thẻ thống kê nhanh */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-red-100/40 hover:-translate-y-1 transition-all duration-300 group">
          <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-red-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <i className="fas fa-box-open text-2xl"></i>
          </div>
          <h4 className="text-gray-500 text-xs font-black uppercase tracking-widest">Đơn hàng</h4>
          <p className="text-3xl font-black text-slate-900 mt-1">12</p>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-rose-100/40 hover:-translate-y-1 transition-all duration-300 group">
          <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-rose-600 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <i className="fas fa-heart text-2xl"></i>
          </div>
          <h4 className="text-gray-500 text-xs font-black uppercase tracking-widest">Yêu thích</h4>
          <p className="text-3xl font-black text-slate-900 mt-1">24</p>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-amber-100/40 hover:-translate-y-1 transition-all duration-300 group">
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <i className="fas fa-coins text-2xl"></i>
          </div>
          <h4 className="text-gray-500 text-xs font-black uppercase tracking-widest">P-Coin tích lũy</h4>
          <p className="text-3xl font-black text-slate-900 mt-1">1.5k</p>
        </div>

        <div className="bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 hover:-translate-y-1 transition-all duration-300 group">
          <div className="w-14 h-14 bg-slate-100 text-slate-700 rounded-2xl flex items-center justify-center mb-5 group-hover:bg-slate-900 group-hover:text-white group-hover:scale-110 transition-all duration-300">
            <i className="fas fa-map-marked-alt text-2xl"></i>
          </div>
          <h4 className="text-gray-500 text-xs font-black uppercase tracking-widest">Địa chỉ</h4>
          <p className="text-3xl font-black text-slate-900 mt-1">03</p>
        </div>
      </div>

      {/* Khu vực Đơn hàng mới nhất & Tiện ích nhanh */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Danh sách đơn hàng */}
        <div className="lg:col-span-2 bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-black text-slate-900 tracking-tight">Đơn hàng mới nhất</h3>
            <button className="text-red-600 font-bold text-sm hover:bg-red-50 px-4 py-2 rounded-xl transition-colors">
              Xem tất cả
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-5 p-5 rounded-3xl bg-gray-50/70 hover:bg-white hover:shadow-lg hover:shadow-red-50 transition-all border border-transparent hover:border-red-100">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 font-black text-red-600 italic">
                #502
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">iPhone 17 Pro Max 256GB - Titan Tự Nhiên</h4>
                <p className="text-sm text-gray-500">
                  Hôm nay, 10:30 AM • <span className="text-amber-600 font-bold">Chờ xác nhận</span>
                </p>
              </div>
              <div className="text-right font-black text-red-600">
                34.990.000đ
              </div>
            </div>

            <div className="flex items-center gap-5 p-5 rounded-3xl bg-gray-50/70 hover:bg-white hover:shadow-lg hover:shadow-red-50 transition-all border border-transparent hover:border-red-100">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-100 font-black text-red-600 italic">
                #498
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">Tai nghe AirPods Pro 2 (USB-C)</h4>
                <p className="text-sm text-gray-500">
                  Hôm qua, 02:15 PM • <span className="text-emerald-600 font-bold">Hoàn thành</span>
                </p>
              </div>
              <div className="text-right font-black text-slate-900">
                5.890.000đ
              </div>
            </div>
          </div>
        </div>

        {/* Tiện ích nhanh */}
        <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
          <h3 className="text-xl font-black text-slate-900 tracking-tight mb-8 text-center">Tiện ích nhanh</h3>
          <div className="grid grid-cols-1 gap-4 text-center">
            <button className="w-full bg-red-50 text-red-700 p-5 rounded-3xl font-bold hover:bg-red-600 hover:text-white transition-all duration-300 flex items-center justify-center gap-3 shadow-sm hover:shadow-md hover:shadow-red-200">
              <i className="fas fa-user-edit"></i> Chỉnh sửa hồ sơ
            </button>
            <button className="w-full bg-slate-100 text-slate-800 p-5 rounded-3xl font-bold hover:bg-slate-900 hover:text-white transition-all duration-300 flex items-center justify-center gap-3">
              <i className="fas fa-shield-alt"></i> Bảo mật tài khoản
            </button>
            <button className="w-full bg-amber-50 text-amber-700 p-5 rounded-3xl font-bold hover:bg-amber-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-3">
              <i className="fas fa-headset"></i> Trung tâm trợ giúp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TongQuan;