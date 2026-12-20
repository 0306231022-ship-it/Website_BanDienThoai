import { useEffect, useState } from "react";
import useQuanLiDangNhap from '../../../hook/KiemTraDangNhap';
import { website} from '../../../hook/ThongTinHienThi_Website';
import { useModalContext } from "../../../CONTEXT/QuanLiModal";
import * as fun from '../../../JS/FUNCTONS/function';
function HoSoCaNhan() {
    const [thongTinNguoiDung, setThongTinNguoiDung] = useState(null);
    const { KiemTraDangNhap } = useQuanLiDangNhap();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const { OpenMoDal, CloseAllModals } = useModalContext();
    const [TTwebsite,setWebsite]=useState([])
    useEffect(() => {
        const fetchAuth = async () => {
            try {
                const [websiteData, loggedIn] = await Promise.all([website(), KiemTraDangNhap(0)]);
                if(loggedIn?.ThanhCong) {
                    const userInfo = Array.isArray(loggedIn?.DuLieu) ? loggedIn?.DuLieu[0] : loggedIn?.DuLieu;
                    setThongTinNguoiDung(userInfo);
                    setIsLoggedIn(true);
                }else {
                    setIsLoggedIn(false);  
                }
                 if (websiteData?.DuLieu)setWebsite(websiteData.DuLieu);

            } catch (error) {
                console.error("Auth Error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAuth();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
     const ChuyenTab = (ten, tieuDe) => {
        CloseAllModals();
        OpenMoDal(null, { TenTrang: ten, TieuDe: tieuDe });
    };

    if (loading) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-white">
                <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }
 if (!isLoggedIn) {
        return (
            <div className="w-full min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
                <div className="text-center p-12 bg-white rounded-[2.5rem] shadow-xl border border-gray-100 max-w-md w-full animate-fadeIn">
                    <div className="w-20 h-20 bg-red-50 text-red-600 rounded-3xl mb-6 mx-auto flex items-center justify-center">
                        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-black mb-3 text-slate-900 uppercase">Quyền truy cập hạn chế</h2>
                    <p className="text-gray-500 mb-8 font-medium">Bạn cần đăng nhập để truy cập trang này.</p>
                    <div className="space-y-3">
                        <button onClick={() => ChuyenTab('DangNhap', 'Đăng Nhập')} className="w-full bg-red-600 text-white py-4 rounded-2xl font-bold hover:bg-red-700 transition-all active:scale-95 shadow-lg shadow-red-200">
                            Đăng Nhập Ngay
                        </button>
                        <button onClick={() => window.history.back()} className="w-full bg-slate-100 text-slate-700 py-4 rounded-2xl font-bold hover:bg-slate-200 transition-all">
                            Quay Lại
                        </button>
                    </div>
                </div>
            </div>
        );
    }
    return (
        <>
 <main className="bg-white p-6 rounded-xl shadow-md mt-6 border border-gray-100">
                    <button 
                        onClick={() => OpenMoDal({ avatar: thongTinNguoiDung?.AVATAR, TEN: thongTinNguoiDung?.HOTEN, TrangThai: 0 },{TenTrang:'logo'})}
                        className="flex items-center justify-between w-full py-3 px-3 rounded-xl hover:bg-indigo-50 cursor-pointer transition duration-200 ease-in-out group"
                    >
                        <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-full bg-indigo-100 overflow-hidden flex-shrink-0 border-2 border-indigo-300">
                                <img 
                                    src={fun.getImageUrl(thongTinNguoiDung?.AVATAR)} 
                                    alt="Avatar"
                                    className="w-full h-full object-cover" 
                                    loading="lazy" 
                                />
                            </div>

                            <div className='text-left'>
                                <p className="font-bold text-gray-900 text-lg group-hover:text-indigo-800">{thongTinNguoiDung?.HOTEN}</p>
                                <div className="text-sm text-gray-500 flex items-center mt-1 gap-2">
                                    <img src={fun.getImageUrl(TTwebsite?.LoGo)} alt="Logo" className="w-6 h-6 rounded-full border shadow-sm"/>  
                                    <span>{TTwebsite?.TenWebsite}</span>
                                </div>
                            </div>
                        </div>
                        <i className="fa-solid fa-chevron-right w-4 h-4 text-gray-400 group-hover:text-indigo-600"></i>
                    </button>
                </main>

                {/* 3. THÔNG TIN CÁ NHÂN */}
              <main className="bg-white p-6 rounded-xl shadow-md mt-6 border border-gray-100">
  <h3 className="text-xl font-bold text-gray-800 border-b pb-3 mb-3">🔑 Thông tin cá nhân</h3>

  {/* 1. THÔNG TIN LIÊN HỆ */}
  <button 
    onClick={() => OpenMoDal({ email: thongTinNguoiDung?.EMAIL, sdt: thongTinNguoiDung?.SDT, TrangThai: 0 }, { TenTrang: 'EmailVaSdt' })} 
    className="flex justify-between items-center w-full py-4 px-3 rounded-xl hover:bg-gray-50 transition group border-b border-gray-100"
  >
    <div className="flex flex-col items-start text-left">
      <p className="font-semibold text-gray-800 group-hover:text-indigo-600">
        <i className="fa-solid fa-phone-volume text-indigo-500 w-5 mr-3"></i> Thông tin liên hệ
      </p>
      <p className="text-sm text-gray-500 mt-1 pl-8">
        {thongTinNguoiDung?.EMAIL}, {thongTinNguoiDung?.SDT}
      </p>
    </div>
    <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-indigo-500"></i>
  </button>

  {/* 2. THAY ĐỔI MẬT KHẨU */}
  <button 
    onClick={() => OpenMoDal({ TrangThai: 0 }, { TenTrang: 'DoiMatKhau', TieuDe:'Đổi mật khẩu', icon:'fa-solid fa-shield-halved text-indigo-500' })} 
    className="flex justify-between items-center w-full py-4 px-3 rounded-xl hover:bg-gray-50 transition group border-b border-gray-100"
  >
    <div className="flex flex-col items-start text-left">
      <p className="font-semibold text-gray-800 group-hover:text-indigo-600">
        <i className="fa-solid fa-lock text-indigo-500 w-5 mr-3"></i> Thay đổi mật khẩu
      </p>
      <p className="text-sm text-gray-500 mt-1 pl-8">
        Cập nhật mật khẩu mới để tăng cường bảo mật tài khoản
      </p>
    </div>
    <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-indigo-500"></i>
  </button>

  {/* 3. QUÊN MẬT KHẨU */}
  <button 
    onClick={() => OpenMoDal({ email: thongTinNguoiDung?.EMAIL }, { TenTrang: 'QuenMatKhau', TieuDe:' Quên mật khẩu' , icon:'fa-solid fa-key text-indigo-500' })} 
    className="flex justify-between items-center w-full py-4 px-3 rounded-xl hover:bg-gray-50 transition group"
  >
    <div className="flex flex-col items-start text-left">
      <p className="font-semibold text-gray-800 group-hover:text-indigo-600">
        <i className="fa-solid fa-key text-indigo-500 w-5 mr-3"></i> Quên mật khẩu
      </p>
      <p className="text-sm text-gray-500 mt-1 pl-8">
        Khôi phục lại mật khẩu thông qua Email đăng ký
      </p>
    </div>
    <i className="fa-solid fa-chevron-right text-gray-300 group-hover:text-indigo-500"></i>
  </button>
</main>
        </>
    );
}
export default HoSoCaNhan;
