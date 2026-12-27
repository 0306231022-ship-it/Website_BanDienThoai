import BangChinh from '../BangChinh';
import ChiTietDon from '../DonHang/ChiTietDon';
import DonHang from '../DonHang/DonHang';
import DanhSachSanPham from '../SanPham/DanhSachSanPham';
import ChiTietSanPham from '../SanPham/ChiTietSP';
import DanhSachThuongHieu from '../ThuongHieu/DanhSachThuongHieu';
import DanhSachSanPhamThuongHieu from '../ThuongHieu/DanhSach_spTH';
import ChiTietThuongHieu from '../ThuongHieu/ChiTietThuongHieu';
import DanhSachKhachHang from '../DanhSachKhachHang';
import BaoCao from '../BaoCao';
import PhiVanChuyen from '../PhiVanChuyen';
import DanhSachMa from '../MaGiamGia/DanhSachMa';
import ChietMaGG from '../MaGiamGia/ChiTietMa';
import HoTroKhachHang from '../HoTroKhachHang';
import BinhLuan from '../DanhSachBinhLuan';
import XemThongTinWebsite from '../CaiDatWebsite/XemCaiDat';
import HoSo from '../ThongTinCaNhan/HoSoAdmin';
import Xem from '../XemBinhLuan';
import NhaCungCap from '../NhaCungCap/DanhSachNhaCC';
import ChiTietNhaCungCap from '../NhaCungCap/ChiTietNhaCungCap';
import DanhSachSanPhamNCC from '../NhaCungCap/DanhSachSP_ncc';
import PhieuNhapHang from '../SanPham/PhieuNhapHang';
import ThemPhieuNhap from '../SanPham/ThemPhieuNhap';
import HoaDonNhapKho from '../SanPham/HoaDonNhapHang';
import ThungRacSanPham from '../SanPham/ThungRacSanPham';

import ChiTietPhieu from '../SanPham/ChiTietPhieu';
import DanhSachBanner from '../QuanLiBanner/DanhSachBanner';
import ThemBanner from '../QuanLiBanner/ThemBanner';
import ChiTietFlashSale from '../QuanLiBanner/ChiTiet';
import '../../../../CSS/ThanhCuon.css';
import { Routes, Route } from 'react-router-dom';
import { NavLink } from 'react-router-dom';
import { useState } from 'react';
import ThungRacPhieuNhap from '../SanPham/ThungRacPhieuNhap';
function QuanLiTT() {
    const [isPhieuNhapOpen, setIsPhieuNhapOpen] = useState(false);
    const [sanpham,setsanpham] = useState(false);
    return (
        <>
         <aside id="sidebar" className="w-72 fixed custom-scrollbar left-0 h-screen bg-white border-r border-gray-200 p-4 pt-6 overflow-y-auto shadow-md z-10" aria-label="Menu điều hướng">
            <nav className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-6" aria-label="Menu quản trị">
    <div>
        <h3 className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-[2px] mb-3">
            Hệ thống
        </h3>
        <ul className="space-y-1">
            {[
                { to: "/admin", icon: "fa-chart-line", label: "Tổng Quan", end: true },
                { to: "/admin/CaiDat", icon: "fa-cogs", label: "Cài Đặt Hệ Thống" },
                { to: "/admin/banner", icon: "fa-solid fa-bolt", label: "Quản Lý Banner" ,isDropdown:true },
            ].map((item) => (
                <li key={item.to}>
                    <NavLink
                        onClick={() => {
                            if (item.isDropdown) {
                                setIsPhieuNhapOpen(!isPhieuNhapOpen);
                            }

                        }}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) =>
                            `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                                isActive 
                                ? 'bg-teal-600 text-white font-semibold shadow-md shadow-teal-100' 
                                : 'text-gray-500 hover:bg-teal-50 hover:text-teal-700'
                            }`
                        }
                    >
                        <i className={`fas ${item.icon} w-6 text-lg transition-transform group-hover:scale-110`}></i>
                        <span className="ml-2 text-sm">{item.label}</span>
                    </NavLink>
                    {/**Tạo 1 icon để ẩn hiện menu con */}
                   {
                    item.isDropdown && (
                        <ul className="mt-1 ml-9 space-y-1 border-l-2 border-teal-100 pl-2 transition-all animate-in slide-in-from-top-2">
                            <li>
                                <NavLink
                                  
                                    to="/admin/banner"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                                            isActive ? "text-teal-600 bg-teal-50" : "text-gray-500 hover:text-teal-600 hover:bg-gray-50"
                                        }`
                                    }
                                >
                                    <i className="fas fa-eye mr-2 opacity-70"></i> Xem Banner
                                </NavLink>
                            </li>
                            <li>
                                <NavLink
                                    to="/admin/banner/them"
                                    className={({ isActive }) =>
                                        `flex items-center px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                                            isActive ? "text-teal-600 bg-teal-50" : "text-gray-500 hover:text-teal-600 hover:bg-gray-50"
                                        }`
                                    }
                                >
                                    <i className="fas fa-plus mr-2 opacity-70"></i> Thêm Banner
                                </NavLink>
                            </li>
                        </ul>
                    )
                   }
                </li>
            ))}
        </ul>
    </div>
    <div>
        <h3 className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-[2px] mb-3">
            Quản lý bán hàng
        </h3>
        <ul className="space-y-1">
  {[
    { to: "/admin/DonHang", icon: "fa-shopping-cart", label: "Đơn Hàng" },
    { 
      to: "/admin/sanpham", 
      icon: "fa-box", 
      label: "Sản Phẩm",
      isDropdown_sanpham:true
    },
    { to: "/admin/thuonghieu", icon: "fa-tags", label: "Thương hiệu" },
    { to: "/admin/khachhang", icon: "fa-users", label: "Khách Hàng" },
    { to: "/admin/NhaCungCap", icon: "fa-truck-loading", label: "Nhà Cung Cấp" },
    { 
      to: "/admin/PhieuNhapHang", 
      icon: "fa-boxes-packing", 
      label: "Phiếu nhập hàng",
      isDropdown: true 
    },
  ].map((item) => (
    <li key={item.to} className="flex flex-col">
      {/* Menu Chính */}
      <div className="relative flex items-center">
        <NavLink
          to={item.to}
          onClick={(e) => {
            if (item.isDropdown) {
              setIsPhieuNhapOpen(!isPhieuNhapOpen);
            }
            if(item.isDropdown_sanpham){
              setsanpham(!sanpham);
            }
          }}
          className={({ isActive }) =>
            `flex-1 flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
              isActive
                ? "bg-teal-600 text-white font-semibold shadow-md shadow-teal-100"
                : "text-gray-500 hover:bg-teal-50 hover:text-teal-700"
            }`
          }
        >
          <i className={`fas ${item.icon} w-6 text-lg transition-transform group-hover:scale-110`}></i>
          <span className="ml-2 text-sm">{item.label}</span>
          {(item.isDropdown || item.isDropdown_sanpham) && (
             <i className={`fas fa-chevron-down ml-auto text-[10px] transition-transform duration-300 ${
              isPhieuNhapOpen ? 'rotate-180' : ''}
              ${sanpham ? 'rotate-180' : ''}`}></i>
          )}
        </NavLink>
      </div>

     
      {item.isDropdown && isPhieuNhapOpen && (
        <ul className="mt-1 ml-9 space-y-1 border-l-2 border-teal-100 pl-2 transition-all animate-in slide-in-from-top-2">
          <li>
            <NavLink
              to="/admin/PhieuNhapHang/themPhieuNhap"
              className={({ isActive }) =>
                `flex items-center px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive ? "text-teal-600 bg-teal-50" : "text-gray-500 hover:text-teal-600 hover:bg-gray-50"
                }`
              }
            >
              <i className="fas fa-plus mr-2 opacity-70"></i> Thêm Phiếu Nhập
            </NavLink>
          </li>
          
          {/* MỤC KẺ PHÂN CÁCH */}
          <li className="my-1 border-t border-gray-100 mx-2"></li>

          <li>
            <NavLink
              to="/admin/PhieuNhapHang/ThungRac"
              className={({ isActive }) =>
                `flex items-center px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive ? "text-red-600 bg-red-50" : "text-gray-500 hover:text-red-600 hover:bg-red-50"
                }`
              }
            >
              <i className="fas fa-trash-can mr-2 opacity-70"></i> Thùng rác
            </NavLink>
          </li>
        </ul>
      )}
       {item.isDropdown_sanpham && sanpham && (
        <ul className="mt-1 ml-9 space-y-1 border-l-2 border-teal-100 pl-2 transition-all animate-in slide-in-from-top-2">
  
          <li className="my-1 border-t border-gray-100 mx-2"></li>

          <li>
            <NavLink
              to="/admin/sanpham/thungrac"
              className={({ isActive }) =>
                `flex items-center px-4 py-2 rounded-lg text-xs font-medium transition-all ${
                  isActive ? "text-red-600 bg-red-50" : "text-gray-500 hover:text-red-600 hover:bg-red-50"
                }`
              }
            >
              <i className="fas fa-trash-can mr-2 opacity-70"></i> Thùng rác
            </NavLink>
          </li>
        </ul>
      )}
    </li>
  ))}
</ul>
      
    </div>
    <div>
        <h3 className="px-4 text-[10px] font-bold text-gray-400 uppercase tracking-[2px] mb-3">
            Mở rộng
        </h3>
        <ul className="space-y-1">
            {[
                { to: "/admin/phivanchuyen", icon: "fa-shipping-fast", label: "Phí vận chuyển" },
                { to: "/admin/danhsachma", icon: "fa-ticket-alt", label: "Mã giảm giá" },
                { to: "/admin/BinhLuan", icon: "fa-comment-dots", label: "Bình Luận" },
                { to: "/admin/hotro", icon: "fa-headset", label: "Hỗ trợ khách" },
            ].map((item) => (
                <li key={item.to}>
                    <NavLink 
                        to={item.to} 
                        className={({ isActive }) => 
                            `flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
                                isActive 
                                ? 'bg-teal-600 text-white font-semibold shadow-md shadow-teal-100' 
                                : 'text-gray-500 hover:bg-teal-50 hover:text-teal-700'
                            }`
                        }
                    >
                        <i className={`fas ${item.icon} w-6 text-lg transition-transform group-hover:scale-110`}></i>
                        <span className="ml-2 text-sm">{item.label}</span>
                    </NavLink>
                </li>
            ))}
        </ul>
    </div>
</nav>
         </aside>
    
        <main className="flex-grow ml-72 overflow-y-auto min-h-screen py-2" role="main" aria-label="Nội dung quản trị">
  
                <Routes>
                    <Route path="thuonghieu" element={<DanhSachThuongHieu />} />
                    <Route path="thuonghieu/chitiet/:id" element={<ChiTietThuongHieu />} />
                    <Route path="thuonghieu/sanpham/:id" element={<DanhSachSanPhamThuongHieu />} />
                    <Route path="NhaCungCap" element={<NhaCungCap />} />
                    <Route path='NhaCungCap/ChiTiet/:id' element={<ChiTietNhaCungCap/>} />
                    <Route path='NhaCungCap/PhieuNhap/:id' element={<DanhSachSanPhamNCC/>} />
                    {/*Chưa sữa bên dưới*/}
                    <Route path='PhieuNhapHang' element={<PhieuNhapHang/>} />
                    <Route path='PhieuNhapHang/themPhieuNhap' element={<ThemPhieuNhap/>} />
                    <Route path='PhieuNhapHang/themPhieuNhap/:id' element={<ThemPhieuNhap/>} />
                    <Route path='PhieuNhapHang/ChiTiet/:id' element={<ChiTietPhieu/>} />
                    <Route path='PhieuNhapHang/hoadon/:id' element={<HoaDonNhapKho/>} />
                    <Route path="PhieuNhapHang/ThungRac" element={<ThungRacPhieuNhap />} />
                    <Route path="hoso" element={<HoSo />} />
                    <Route path="xemThongTin" element={<XemThongTinWebsite />} />
                    <Route path="banner" element={<DanhSachBanner />} />
                    <Route path="banner/them" element={<ThemBanner />} />
                    <Route path="banner/chitiet/:id" element={<ChiTietFlashSale />} />
                    <Route path="DonHang" element={<DonHang />} />
                    <Route path="DonHang/ChiTiet/:id" element={<ChiTietDon />} />
                    <Route path="danhsachma/chitiet/:id" element={<ChietMaGG />} />
                    <Route path="danhsachma" element={<DanhSachMa />} />
                    <Route path="sanpham" element={<DanhSachSanPham />} />
                    <Route path="sanpham/chitiet/:id" element={<ChiTietSanPham />} />
                    <Route path="sanpham/thungrac" element={<ThungRacSanPham/>} />



                    <Route index element={<BangChinh />} />
                    <Route path="khachhang" element={<DanhSachKhachHang />} />
                    <Route path="baocao" element={<BaoCao />} />
                    <Route path="phivanchuyen" element={<PhiVanChuyen />} />
                    <Route path="hotro" element={<HoTroKhachHang />} />
                    <Route path="BinhLuan" element={<BinhLuan />} />
                    <Route path="BinhLuan/xem" element={< Xem />} />
                    
      
                   
                </Routes>
        </main>
        </>
    );
};
export default QuanLiTT;