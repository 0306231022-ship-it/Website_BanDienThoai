import React, { useState, useEffect } from 'react';
import { useParams , Link } from "react-router-dom";
import * as API from '../../../../JS/API/API';
import CompanyInfoCard from './compoment/ThongTin';
import StatRow from './compoment/StarRow';
import BankCard from './compoment/NganHang';
import { useModalContext } from '../../../../CONTEXT/QuanLiModal';
function ChiTietNhaCungCap() {

    const { id } = useParams();
    const [dulieu, setdulieu] = useState(null);
    const [err, seterr] = useState('');
    const [loading, setloading] = useState(false);
    const { OpenMoDal } = useModalContext();
    const [TongPhieuNhap,setTongPhieuNhap] = useState(0);
    const[TongThuNhap,setTongThuNhap] = useState(0);
    useEffect(() => {
        const layDL = async () => {
            setloading(true);
            try {
                const ketqua = await API.CallAPI(undefined, { url: `/admin/ChiTietNhaCungCap?id=${id}&TrangThai=${1}`, PhuongThuc: 2 });
                if (ketqua.Status) {
                    seterr(ketqua.message);
                    setloading(false);
                    return;
                };
                if (ketqua.ThanhCong) {
                    setdulieu(ketqua.DuLieu);
                    setTongPhieuNhap(ketqua.TongPhieuNhap?.TotalPhieuNhap);
                    setTongThuNhap(ketqua.TongThuNhap);
                    setloading(false);
                    return;
                }
            } catch (error) {
                console.error('Đã có lỗi xãy ra ! :' + error);
                seterr('Không thể tải thông tin nhà cung cấp. Vui lòng thử lại.')
            } finally {
                setloading(false)
            }
        }
        layDL();
    }, [id]);
   

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] w-full gap-4">
                <div className="relative">
                    <i className="fa-solid fa-circle-notch text-6xl text-teal-600 animate-spin"></i>
                    <div className="absolute inset-0 rounded-full blur-2xl bg-teal-200/50 -z-10 animate-pulse"></div>
                </div>
                <p className="text-gray-500 font-bold tracking-widest animate-pulse text-sm uppercase">Đang tải dữ liệu...</p>
            </div>
        );
    }
    if (err) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] w-full p-6 text-center animate-fadeIn">
                <div className="bg-red-50 p-8 rounded-3xl border border-red-100 shadow-xl max-w-md">
                    <div className="mb-6">
                        <i className="fa-solid fa-triangle-exclamation text-7xl text-red-500"></i>
                    </div>
                    <h3 className="text-xl font-extrabold text-gray-800 mb-2">Đã xảy ra lỗi!</h3>
                    <p className="text-red-600 font-medium mb-6">{err}</p>
                    <div className="flex gap-3 justify-center">
                        <button onClick={() => window.location.reload()} className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-200 hover:bg-red-600 transition-all">Thử lại</button>
                        <button onClick={() => window.history.back()} className="px-6 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all">Quay lại</button>
                    </div>
                </div>
            </div>
        );
    }
    if (!dulieu) return null;
    return (
        <div className="bg-slate-50 min-h-screen pb-10">
          <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-4 sticky top-0 z-20 shadow-sm">
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Bên trái: Nút quay lại & Thông tin nhà cung cấp */}
        <div className="flex items-center gap-3.5 min-w-0">
            <button
                onClick={() => window.history.back()}
                title="Quay lại"
                className="group w-10 h-10 shrink-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all cursor-pointer"
            >
                <i className="fa-solid fa-arrow-left text-sm group-hover:-translate-x-0.5 transition-transform"></i>
            </button>

            <div className="min-w-0">
                <div className="flex items-center flex-wrap gap-2">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Nhà cung cấp
                    </span>
                    {dulieu.TRANGTHAI === 1 ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Đang hợp tác
                        </span>
                    ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-red-50 text-red-700 text-[10px] font-bold uppercase border border-red-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                            Ngưng hợp tác
                        </span>
                    )}
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight truncate mt-0.5">
                    {dulieu.TENNCC}
                </h1>
            </div>
        </div>

        {/* Bên phải: Nhóm nút thao tác */}
        <div className="flex items-center flex-wrap gap-2 sm:gap-2.5">
            {/* Nút xem danh sách sản phẩm */}
            <Link
                to={`/admin/nhacungcap/PhieuNhap/${id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all whitespace-nowrap"
            >
                <i className="fa-solid fa-boxes-stacked text-teal-600"></i>
                <span>Phiếu nhập</span>
            </Link>

            {/* Nút xem danh sách công nợ */}
            <Link
                to={`/admin/nhacungcap/congno/${id}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-slate-50 border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-amber-50 hover:text-amber-700 hover:border-amber-200 transition-all whitespace-nowrap"
            >
                <i className="fa-solid fa-file-invoice-dollar text-amber-600"></i>
                <span>Công nợ</span>
            </Link>

            {/* Đường phân cách (chỉ hiện trên màn hình lớn) */}
            <div className="hidden sm:block h-6 w-px bg-slate-200 mx-0.5"></div>

            {/* Nút sửa */}
            <button
                onClick={() => OpenMoDal({ DuLieu: dulieu }, { TenTrang: 'ThongTinChung' })}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl shadow-2xs hover:bg-slate-50 hover:text-blue-600 hover:border-blue-200 transition-all whitespace-nowrap cursor-pointer"
            >
                <i className="fa-regular fa-pen-to-square"></i>
                <span className="hidden sm:inline">Sửa</span>
            </button>

            {/* Nút chính: Nhập hàng */}
            <Link
                to={`/admin/PhieuNhapHang/themPhieuNhap/${id}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-200/70 hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
                <i className="fa-solid fa-plus text-xs"></i>
                <span>Nhập hàng</span>
            </Link>
        </div>
    </div>
</header>

            {/* --- BODY --- */}
            <main className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <CompanyInfoCard data={{
                        MAVACH: dulieu.MAVACH,
                        TENNCC: dulieu.TENNCC,
                        MST: dulieu.MST,
                        LIENHE_DOITAC: dulieu.LIENHE_DOITAC,
                        SDT: dulieu.SDT,
                        DIACHI: dulieu.DIACHI,
                        EMAIL: dulieu.EMAIL
                    }} />
                    <div className="flex flex-col gap-3 h-full">
                        <StatRow
                            label="Công nợ hiện tại"
                            value={(dulieu.CONGNO)}
                            color={`${dulieu.CONGNO === 0 ? 'green' : 'red'}`}
                            icon="fa-sack-dollar"
                            action="Thanh toán"
                        />
                        <StatRow
                            label="Tổng nhập tháng này"
                            value={TongThuNhap} 
                            color="blue"
                            icon="fa-chart-line"    
                        />
                        <StatRow
                            label="Số đơn hàng"
                            value={TongPhieuNhap} 
                            color="slate"
                            icon="fa-receipt"
                            DonVi={'Đơn'}
                        />
                    </div>
                    <div className="h-1/2">
                        <BankCard
                            bankCode={dulieu.TEN_NGANHANG}
                            accountNumber={dulieu.STK_NGANHANG}
                            accountName={dulieu.LIENHE_DOITAC}
                            brand="visa" />
                    </div>
                </div>

            </main>
        </div>
    );
}
      

export default ChiTietNhaCungCap;