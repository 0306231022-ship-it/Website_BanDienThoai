import React from 'react';
import { Routes, Route } from 'react-router-dom';
import '../../CSS/TrangChuWeb.css';
import Menu from '../ThanhPhan/Website/Menu';
import Footer from '../ThanhPhan/Website/Footer';
import AI_CONGNGHE from '../ThanhPhan/Website/AI_CONGNGHE';
import SanPhamTrangChu from '../ThanhPhan/Website/SanPhamTrangChu';
import SanPham from '../ThanhPhan/Website/SanPham';
import BenVung from '../ThanhPhan/Website/BenVung';
import HoTro from '../ThanhPhan/Website/HoTro';
import GioHang from '../ThanhPhan/Website/GioHang';
import Trang404 from './err/404';
import TrangChuNguoiDung from '../ThanhPhan/NguoiDung/TrangChuNguoiDung';
import SanPhamThuongHieu from '../ThanhPhan/Website/SanPhem_ThuongHieu';
import ChiTietSanPhamUser from '../ThanhPhan/Website/ChiTietSP';
import TatCaSanPhamMoi from '../ThanhPhan/Website/TatCaSanPhamMoi';
import TatCaThuongHieu from '../ThanhPhan/Website/TatCaThuongHieu';
import ProtectedRoutes from '../../middware/kiemtra_dangnhap';
function TrangChuWeb() {
    return (
        <div className="font-sans text-gray-800">
            <Menu />
            <main className="pt-40 p-5 mt-5">
                <Routes>
                     <Route path="/"  element={<SanPhamTrangChu />} />
                    <Route path="/san-pham" element={<SanPham />} />
                    <Route path="/ai-cong-nghe" element={<AI_CONGNGHE />} />
                    <Route path="/ben-vung" element={<BenVung />} />
                    <Route path="/ho-tro" element={<HoTro />} />
                    <Route path="/gio-hang" element={<GioHang />} />
                    <Route element={<ProtectedRoutes />}> <Route path="/nguoi-dung/*" element={<TrangChuNguoiDung />} /></Route>
                    <Route path="/san-pham/:id/:name" element={<SanPhamThuongHieu />} />
                    <Route path="/san-pham-moi" element={<TatCaSanPhamMoi />} />
                    <Route path="/chi-tiet-san-pham/:id" element={<ChiTietSanPhamUser />} />
                    <Route path='/thuong-hieu' element={<TatCaThuongHieu/>} />
                    <Route path="*" element={<Trang404 />} />
                </Routes>
            </main>
            <footer className="bg-[#0a0a0a] text-gray-400 py-16 border-t border-white/5">
                <Footer />
            </footer>
        </div>
    );
}

export default TrangChuWeb;
