import { Link, useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import * as API from '../../../../JS/API/API';
import { useModalContext } from "../../../../CONTEXT/QuanLiModal";

function ChiTietThuongHieu() {
    const { id } = useParams();
    const [thuongHieu, setThuongHieu] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const { OpenMoDal } = useModalContext();

    useEffect(() => {
        const fetchThuongHieu = async () => {
            setLoading(true);
            try {
                const ketqua = await API.CallAPI(undefined, {
                    PhuongThuc: 2,
                    url: `/admin/ChiTietThuongHieu?id=${id}&TrangThai=${1}`
                });
                if (ketqua.Status) {
                    setError(ketqua.message);
                    return;
                }
                setThuongHieu(ketqua.thuongHieu);
            } catch (error) {
                console.error("Lỗi khi lấy chi tiết thương hiệu:", error);
                setError("Không thể tải thông tin thương hiệu. Vui lòng thử lại.");
            } finally {
                setLoading(false);
            }
        };
        fetchThuongHieu();
    }, [id]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] w-full gap-4">
                <div className="relative">
                    <i className="fa-solid fa-circle-notch text-6xl text-teal-600 animate-spin"></i>
                    <div className="absolute inset-0 rounded-full blur-xl bg-teal-200/50 -z-10 animate-pulse"></div>
                </div>
                <p className="text-gray-500 font-bold tracking-widest animate-pulse text-sm uppercase">
                    Đang tải dữ liệu...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] w-full p-6 text-center animate-fadeIn">
                <div className="bg-red-50 p-8 rounded-3xl border border-red-100 shadow-xl max-w-md">
                    <div className="mb-6">
                        <i className="fa-solid fa-triangle-exclamation text-7xl text-red-500"></i>
                    </div>
                    <h3 className="text-xl font-extrabold text-gray-800 mb-2">Đã xảy ra lỗi!</h3>
                    <p className="text-red-600 font-medium mb-6">{error}</p>
                    <div className="flex gap-3 justify-center">
                        <button
                            onClick={() => window.location.reload()}
                            className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-red-200 hover:bg-red-600 transition-all"
                        >
                            Thử lại
                        </button>
                        <button
                            onClick={() => window.history.back()}
                            className="px-6 py-2.5 bg-white text-gray-600 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-all"
                        >
                            Quay lại
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (!thuongHieu) return null;

    return (
        <section className="p-4 md:p-8 bg-gray-50 min-h-screen animate-fadeIn font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
                <div className="flex items-center gap-5">
                    <Link
                        to="/admin/thuonghieu"
                        className="group w-12 h-12 flex items-center justify-center rounded-2xl bg-white shadow-sm border border-gray-200 text-gray-500 hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-300"
                    >
                        <i className="fas fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
                    </Link>
                    <div>
                        <nav className="flex mb-1" aria-label="Breadcrumb">
                            <ol className="flex items-center space-x-2 text-xs text-gray-400 font-bold uppercase tracking-wider">
                                <li>Thương hiệu</li>
                                <li><i className="fas fa-chevron-right text-[8px]"></i></li>
                                <li className="text-teal-600">Chi tiết</li>
                            </ol>
                        </nav>
                        <h2 className="text-3xl font-black text-gray-800 tracking-tight">
                            {thuongHieu.TENTHUONGHIEU}{" "}
                            <span className="text-teal-500 text-2xl font-medium">#{thuongHieu.IDTHUONGHIEU}</span>
                        </h2>
                    </div>
                </div>
                <button className="flex items-center px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 transition-all shadow-sm cursor-pointer">
                    <i className="fas fa-file-export mr-2 text-teal-500"></i> Xuất báo cáo
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Cột trái: Thông tin cơ bản */}
                <div className="lg:col-span-1">
                <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden relative group hover:shadow-md transition-all duration-300">
    {/* Nút chỉnh sửa dạng kính mờ (luôn thấy rõ, nổi hơn khi hover) */}
    <button
        onClick={() => {
            OpenMoDal(
                {
                    Ten: thuongHieu.TENTHUONGHIEU,
                    LoGo: thuongHieu.LOGO,
                    TrangThai: thuongHieu.TRANGTHAI,
                    id: thuongHieu.IDTHUONGHIEU
                },
                { TenTrang: 'ThongTinCoBan' }
            );
        }}
        title="Chỉnh sửa thông tin cơ bản"
        className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/20 backdrop-blur-md border border-white/30 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-white hover:text-teal-700 transition-all duration-200 cursor-pointer"
    >
        <i className="fas fa-pen text-[11px]"></i>
        <span>Sửa</span>
    </button>

    {/* Banner gradient có hiệu ứng ánh sáng */}
    <div className="bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-600 h-32 w-full relative overflow-hidden">
        <div className="absolute -top-8 -left-8 w-32 h-32 rounded-full bg-white/10 blur-xl"></div>
        <div className="absolute -bottom-10 -right-6 w-36 h-36 rounded-full bg-emerald-300/20 blur-2xl"></div>
        <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/15 backdrop-blur-sm text-white/95 text-[11px] font-mono font-semibold">
                <i className="fas fa-hashtag text-[9px] opacity-80"></i>
                {thuongHieu.IDTHUONGHIEU}
            </span>
        </div>
    </div>

    {/* Nội dung chính */}
    <div className="px-6 pb-6 -mt-16 relative z-10 text-center">
        {/* Logo */}
        <div className="inline-block p-1.5 bg-white rounded-3xl shadow-lg shadow-teal-900/10 ring-1 ring-gray-100 mb-4">
            <div className="w-28 h-28 bg-gray-50/80 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100">
                <img
                    src={`http://localhost:3001/${thuongHieu.LOGO}`}
                    className="w-full h-full object-contain p-2.5 group-hover:scale-105 transition-transform duration-300"
                    alt={thuongHieu.TENTHUONGHIEU}
                />
            </div>
        </div>

        {/* Tên & badge đối tác */}
        <h3 className="text-2xl font-extrabold text-gray-900 tracking-tight leading-snug">
            {thuongHieu.TENTHUONGHIEU}
        </h3>
        <div className="mt-2 flex justify-center">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 text-teal-700 border border-teal-100 text-[11px] font-bold uppercase tracking-wider">
                <i className="fas fa-circle-check text-teal-500"></i>
                Đối tác chính thức
            </span>
        </div>

        {/* Ô thống kê */}
        <div className="grid grid-cols-2 gap-3 mt-7">
            <div className="p-3.5 bg-gray-50/90 border border-gray-100 rounded-2xl text-left">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">
                    Trạng thái
                </p>
                <div
                    className={`flex items-center gap-2 text-sm font-extrabold whitespace-nowrap ${
                        thuongHieu.TRANGTHAI !== 0 ? 'text-emerald-600' : 'text-red-500'
                    }`}
                >
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                        {thuongHieu.TRANGTHAI !== 0 && (
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        )}
                        <span
                            className={`relative inline-flex rounded-full h-2.5 w-2.5 ${
                                thuongHieu.TRANGTHAI !== 0 ? 'bg-emerald-500' : 'bg-red-500'
                            }`}
                        ></span>
                    </span>
                    {thuongHieu.TRANGTHAI !== 0 ? 'Hoạt động' : 'Tạm dừng'}
                </div>
            </div>

            <div className="p-3.5 bg-gray-50/90 border border-gray-100 rounded-2xl text-left">
                <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider mb-1.5">
                    Sản phẩm
                </p>
                <p className="text-sm font-extrabold text-gray-800 whitespace-nowrap flex items-center gap-1.5">
                    <i className="fas fa-box text-teal-500 text-xs"></i>
                    <span>{thuongHieu.tongSanPham ?? 0}</span>
                    <span className="text-gray-400 text-xs font-medium">SP</span>
                </p>
            </div>
        </div>

        {/* Ngày tham gia */}
        <div className="mt-4 flex items-center justify-between px-4 py-3 bg-gradient-to-r from-gray-50 to-teal-50/40 border border-gray-100 rounded-2xl text-sm">
            <span className="text-gray-500 font-medium inline-flex items-center gap-2">
                <i className="far fa-calendar-check text-teal-500"></i>
                Ngày tham gia
            </span>
            <span className="font-bold text-gray-700 font-mono text-xs bg-white px-2.5 py-1 rounded-lg border border-gray-100 shadow-2xs">
                {new Date(thuongHieu.NGAYTAO).toLocaleDateString('vi-VN')}
            </span>
        </div>
    </div>
</div>
                </div>

                {/* Cột phải: Giới thiệu + Nút xem danh sách sản phẩm */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Giới thiệu */}
              {/* Giới thiệu thương hiệu */}
<div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300">
    {/* Thanh accent màu trên cùng */}
    <div className="h-1.5 w-full bg-gradient-to-r from-teal-400 via-teal-600 to-emerald-500"></div>

    <div className="p-6 md:p-8 relative">
        {/* Dấu ngoặc kép trang trí mờ */}
        <i className="fas fa-quote-right absolute bottom-4 right-6 text-teal-50 text-[110px] leading-none pointer-events-none select-none"></i>

        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-6 border-b border-gray-100 relative z-10">
            <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-200/70">
                    <i className="fas fa-book-open text-base"></i>
                </div>
                <div>
                    <h3 className="text-lg font-extrabold text-gray-800 leading-tight">
                        Giới thiệu thương hiệu
                    </h3>
                    <p className="text-xs text-gray-400 font-medium mt-0.5">
                        Câu chuyện & thông tin mô tả hiển thị cho khách hàng
                    </p>
                </div>
            </div>

            <button
                onClick={() => {
                    OpenMoDal(
                        {
                            DuLieu: thuongHieu.MOTA,
                            id: thuongHieu.IDTHUONGHIEU
                        },
                        {
                            TenTrang: 'SuaMoTa',
                            url: '/admin/SuaMoTathuongHieu'
                        }
                    );
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 text-teal-700 border border-teal-100 rounded-xl text-sm font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-200 cursor-pointer"
            >
                <i className="fas fa-pen-to-square"></i>
                <span>Chỉnh sửa</span>
            </button>
        </div>

        {/* Nội dung mô tả */}
        <div className="relative z-10">
            {thuongHieu.MOTA ? (
                <div className="bg-gradient-to-br from-teal-50/50 via-white to-gray-50/60 border-l-4 border-teal-500 rounded-2xl p-5 md:p-6">
                    <p className="text-gray-700 text-[15px] leading-relaxed whitespace-pre-line font-normal">
                        {thuongHieu.MOTA}
                    </p>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center py-10 px-6 bg-gray-50/70 border-2 border-dashed border-gray-200 rounded-2xl">
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-300 mb-3">
                        <i className="fas fa-feather-pointed text-2xl"></i>
                    </div>
                    <p className="text-sm font-bold text-gray-600">
                        Chưa có mô tả cho thương hiệu này
                    </p>
                    <p className="text-xs text-gray-400 mt-1 max-w-sm">
                        Thêm đôi dòng giới thiệu giúp khách hàng hiểu rõ hơn về giá trị và sản phẩm của{" "}
                        <span className="font-semibold text-gray-500">{thuongHieu.TENTHUONGHIEU}</span>.
                    </p>
                    <button
                        onClick={() => {
                            OpenMoDal(
                                {
                                    DuLieu: thuongHieu.MOTA,
                                    id: thuongHieu.IDTHUONGHIEU
                                },
                                {
                                    TenTrang: 'SuaMoTa',
                                    url: '/admin/SuaMoTathuongHieu'
                                }
                            );
                        }}
                        className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold shadow-sm hover:bg-teal-700 transition-all cursor-pointer"
                    >
                        <i className="fas fa-plus"></i> Thêm mô tả ngay
                    </button>
                </div>
            )}
        </div>

        {/* Footer nhỏ */}
        {thuongHieu.MOTA && (
            <div className="mt-5 pt-4 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400 relative z-10">
                <span className="inline-flex items-center gap-1.5">
                    <i className="fas fa-align-left text-teal-500"></i>
                    {thuongHieu.MOTA.trim().length} ký tự
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-600 font-semibold">
                    <i className="fas fa-circle-check"></i>
                    Đang hiển thị công khai
                </span>
            </div>
        )}
    </div>
</div>

{/* Nút mở xem danh sách sản phẩm */}
<div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 group">
    <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-500"></div>

    <div className="p-6 md:p-7 flex flex-col xl:flex-row xl:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-50 to-emerald-50 border border-teal-100 text-teal-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-300">
                <i className="fas fa-box-open text-xl"></i>
            </div>
            <div className="min-w-0">
                <h3 className="text-lg font-extrabold text-gray-800 leading-snug whitespace-nowrap truncate">
                    Sản phẩm thuộc thương hiệu
                </h3>
                <p className="text-sm text-gray-500 mt-0.5 whitespace-nowrap">
                    Hiện có{" "}
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-extrabold bg-teal-50 text-teal-700 border border-teal-100">
                        {thuongHieu.tongSanPham ?? 0}
                    </span>{" "}
                    sản phẩm
                </p>
            </div>
        </div>

        <Link
            to={`/admin/thuonghieu/sanpham/${thuongHieu.IDTHUONGHIEU}`}
            className="w-full xl:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-teal-600 to-emerald-600 text-white rounded-2xl text-sm font-bold shadow-md shadow-teal-200/80 hover:from-teal-700 hover:to-emerald-700 hover:-translate-y-0.5 transition-all duration-200 whitespace-nowrap cursor-pointer"
        >
            <i className="fas fa-list-ul"></i>
            <span>Xem danh sách</span>
            <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
        </Link>
    </div>
</div>
                </div>
            </div>
        </section>
    );
}

export default ChiTietThuongHieu;