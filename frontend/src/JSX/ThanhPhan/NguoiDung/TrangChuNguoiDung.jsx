import { NavLink, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import HoSoCaNhan from './HoSoCaNhan';
import LichSuDonHang from './LichSuDonHang';
import XemDon from "./XemDonHang";
import TheoGioi from "./TheoGioiDon";
import DiaChiCuaToi from "./DiaChiCuaToi";
import ThemDiaChi from './ThemDiaChi';
import SanPhamYeuThich from "./SanPhamYeuThich";
import ChinhSuaThongTin from './ChinhSuaThongTin';
import ChiTietDonHang from "./ChiTietDonHang";
import HoaDon from "./HoaDon";
import TongQuan from "./TongQuan";
import useQuanLiDangNhap from '../../../hook/KiemTraDangNhap';
import { useModalContext } from "../../../CONTEXT/QuanLiModal";
import * as fun from '../../../JS/FUNCTONS/function';

function TrangChuNguoiDung() {
    const [thongTinNguoiDung, setThongTinNguoiDung] = useState(null);
    const { DangXuat,KiemTraDangNhap } = useQuanLiDangNhap();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const { OpenMoDal, CloseAllModals } = useModalContext();

   
    useEffect(() => {
        const fetchAuth = async () => {
            try {
                const loggedIn = await KiemTraDangNhap(0);
                if(loggedIn?.ThanhCong) {
                    const userInfo = Array.isArray(loggedIn?.DuLieu) ? loggedIn?.DuLieu[0] : loggedIn?.DuLieu;
                    setThongTinNguoiDung(userInfo);
                    setIsLoggedIn(true);
                }else {
                    setIsLoggedIn(false);
                }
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

    const menuItems = [
        { path: "/nguoi-dung", icon: "fas fa-th-large", label: "Tổng Quan", end: true },
        { path: "/nguoi-dung/ho-so", icon: "fas fa-user", label: "Hồ Sơ Cá Nhân" },
        { path: "/nguoi-dung/lich-su-mua", icon: "fas fa-shopping-bag", label: "Đơn Hàng" },
        { path: "/nguoi-dung/dia-chi-cua-toi", icon: "fas fa-map-marker-alt", label: "Địa Chỉ" },
        { path: "/nguoi-dung/san-pham-yeu-thich", icon: "fas fa-heart", label: "Yêu Thích" },
    ];
    const tenHienThi = thongTinNguoiDung?.HOTEN || "Người Dùng";

    return (
        <div className="min-h-screen bg-[#F8FAFC] relative">
            {/* Decor Header Background - Chuyển sang dải màu Đen Đỏ đồng bộ với Navbar */}
            <div className="h-64 bg-gradient-to-r from-slate-900 via-red-900 to-red-700 absolute top-0 left-0 w-full z-0 shadow-inner"></div>
            
            <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* SIDEBAR - 3/12 Cột */}
                    <aside className="lg:col-span-3">
                        <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-200/60 p-6 sticky top-24 border border-gray-100">
                            {/* Profile Section */}
                            <div className="flex flex-col items-center text-center pb-8 border-b border-gray-100 mb-6">
                                <div onClick={() => OpenMoDal({ avatar: thongTinNguoiDung?.AVATAR },{TenTrang:'SuaAnhThuongHieu', url:`/NguoiDung/ChinhSuaAnhNguoiDung?TrangThai=${0}`})} className="relative group cursor-pointer w-24 h-24">
                                    <img
                                        src={fun.getImageUrl(thongTinNguoiDung?.AVATAR)}
                                        className="w-24 h-24 rounded-3xl object-cover shadow-lg shadow-red-200/70 group-hover:scale-105 transition-transform duration-300"
                                        alt="Avatar"
                                    />
                                    <div className="absolute inset-0 bg-black/40 rounded-3xl opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 flex flex-col items-center justify-center text-white">
                                        <svg 
                                            xmlns="http://www.w3.org/2000/svg" 
                                            className="w-6 h-6 mb-1" 
                                            fill="none" 
                                            viewBox="0 0 24 24" 
                                            stroke="currentColor" 
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span className="text-[11px] font-medium">Đổi ảnh</span>
                                    </div>
                                    <div className="absolute -bottom-2 -right-2 z-10 bg-white p-1.5 rounded-xl shadow-md border border-gray-100">
                                        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                                    </div>
                                </div>
                                <h3 className="mt-5 font-black text-slate-900 text-xl tracking-tight">{tenHienThi}</h3>
                                <p className="text-xs font-bold text-red-600 uppercase tracking-widest mt-1">Khách hàng Platinum</p>
                            </div>

                            {/* Nav Menu */}
                            <nav className="space-y-2">
                                {menuItems.map((item) => (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        end={item.end}
                                        className={({ isActive }) => `
                                            flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group
                                            ${isActive 
                                                ? "bg-red-600 text-white shadow-lg shadow-red-200 font-bold" 
                                                : "text-gray-600 hover:bg-red-50 hover:text-red-600 font-medium"}
                                        `}
                                    >
                                        <i className={`${item.icon} w-5 text-center transition-transform group-hover:scale-110`}></i>
                                        <span className="text-[15px]">{item.label}</span>
                                        {item.end && <span className="ml-auto w-2 h-2 rounded-full bg-amber-300 group-hover:animate-ping"></span>}
                                    </NavLink>
                                ))}
                                
                                <div className="pt-4 mt-4 border-t border-gray-100">
                                    <button 
                                        onClick={async () => { await DangXuat(0); }}
                                        className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-slate-700 hover:bg-slate-900 hover:text-white transition-all font-bold active:scale-95"
                                    >
                                        <i className="fas fa-sign-out-alt w-5"></i>
                                        <span>Đăng Xuất</span>
                                    </button>
                                </div>
                            </nav>
                        </div>
                    </aside>

                    {/* CONTENT - 9/12 Cột */}
                    <section className="lg:col-span-9 min-h-[700px]">
                        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 p-6 md:p-10 animate-fadeInSlow">
                            {/* Tiêu đề động dựa trên Route */}
                            <header className="mb-10 flex flex-wrap gap-4 justify-between items-center pb-6 border-b border-gray-100">
                                <div>
                                    <h2 className="text-3xl font-black text-slate-900 tracking-tight">Cổng thông tin cá nhân</h2>
                                    <p className="text-gray-500 font-medium mt-1">Quản lý và cập nhật hoạt động của bạn tại PhoneStore</p>
                                </div>
                                <div className="hidden md:block">
                                    <span className="bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-bold border border-red-100 flex items-center gap-2">
                                        <i className="far fa-calendar-alt text-red-600"></i>
                                        Hôm nay, {new Date().toLocaleDateString('vi-VN')}
                                    </span>
                                </div>
                            </header>

                            {/* Main Router View */}
                            <div className="relative">
                                <Routes>
                                    <Route index element={<TongQuan />} />
                                    <Route path="ho-so" element={<HoSoCaNhan />} />
                                    <Route path="ho-so/chinh-sua-thong-tin" element={<ChinhSuaThongTin />} />
                                    <Route path="lich-su-mua" element={<LichSuDonHang />} />
                                    <Route path="lich-su-mua/xem-chi-tiet" element={<XemDon />} />
                                    <Route path="lich-su-mua/hoadon/:id" element={<HoaDon />} />
                                    <Route path="lich-su-mua/theo-gioi" element={<TheoGioi />} />
                                    <Route path="dia-chi-cua-toi" element={<DiaChiCuaToi />} />
                                    <Route path="dia-chi-cua-toi/them-dia-chi" element={<ThemDiaChi />} />
                                    <Route path="san-pham-yeu-thich" element={<SanPhamYeuThich />} />
                                    <Route path="lich-su-mua/chi-tiet/:id" element={<ChiTietDonHang />} />
                                </Routes>
                            </div>
                        </div>
                    </section>
                    
                </div>
            </main>
        </div>
    );
}

export default TrangChuNguoiDung;