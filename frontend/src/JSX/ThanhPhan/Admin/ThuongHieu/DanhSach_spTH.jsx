import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as API from '../../../../JS/API/API';

function DanhSachSanPhamThuongHieu({ DuLieu }) {
    const navigate = useNavigate();
    const { id } = useParams();
    const tenThuongHieu = DuLieu?.TenThuongHieu || "Thương hiệu";

    const [sanPham, setSanPham] = useState([]);
    const [page, setPage] = useState(1);
    const [phanTrang, setPhanTrang] = useState({ Tong: 0, BatDau: 0, KetThuc: 0 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // State tìm kiếm
    const [tuKhoa, setTuKhoa] = useState("");
    const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");

    const limit = 10;
    const totalPages = Math.ceil((phanTrang.Tong || 0) / limit);

    const handleQuayLai = () => {
        navigate(-1);
    };
    useEffect(() => {
        const timer = setTimeout(() => {
            setTuKhoaTimKiem(tuKhoa.trim());
            setPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [tuKhoa]);

    useEffect(() => {
        if (!id) return;
        const laySP = async () => {
            setLoading(true);
            setError(null);
            try {
                const querySearch = tuKhoaTimKiem
                    ? `&search=${encodeURIComponent(tuKhoaTimKiem)}`
                    : "";
                const ketqua = await API.CallAPI(undefined, {
                    url: `/admin/laysp_thuonghieu?id=${id}&page=${page}&TrangThai=${1}${querySearch}`,
                    PhuongThuc: 2
                });
                if (ketqua?.ketqqua?.ThanhCong) {
                    setSanPham(ketqua.ketqqua.DuLieu || []);
                    setPhanTrang(ketqua.ketqqua.PhanTrang || { Tong: 0, BatDau: 0, KetThuc: 0 });
                } else {
                    setSanPham([]);
                    setPhanTrang({ Tong: 0, BatDau: 0, KetThuc: 0 });
                    setError(ketqua?.ketqqua?.message || "Không thể tải danh sách sản phẩm.");
                }
            } catch (err) {
                setError("Không thể kết nối đến máy chủ!");
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        laySP();
    }, [id, page, tuKhoaTimKiem]);

    const handleXoaTimKiem = () => {
        setTuKhoa("");
        setTuKhoaTimKiem("");
        setPage(1);
    };

    return (
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden w-full max-w-4xl mx-auto flex flex-col max-h-[85vh] font-sans">
            {/* Thanh accent trên cùng */}
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-500 shrink-0"></div>

            {/* Header */}
            <div className="px-6 py-5 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white shrink-0">
                <div className="flex items-center gap-3.5 min-w-0">
                    <button
                        onClick={handleQuayLai}
                        title="Quay lại"
                        className="group w-10 h-10 rounded-xl bg-gray-50 border border-gray-200 text-gray-500 hover:bg-teal-600 hover:text-white hover:border-teal-600 flex items-center justify-center transition-all shrink-0 cursor-pointer"
                    >
                        <i className="fas fa-arrow-left text-sm group-hover:-translate-x-0.5 transition-transform"></i>
                    </button>

                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white flex items-center justify-center shadow-md shadow-teal-200/70 shrink-0">
                        <i className="fas fa-box-open text-base"></i>
                    </div>
                    <div className="min-w-0">
                        <h3 className="text-lg font-extrabold text-gray-800 leading-tight truncate">
                            Sản phẩm của {tenThuongHieu}
                        </h3>
                        <p className="text-xs text-gray-400 font-medium mt-0.5 flex items-center gap-2">
                            <span>Mã thương hiệu: <span className="font-mono text-gray-500">#{id}</span></span>
                            <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                            <span>
                                Tổng: <span className="font-bold text-teal-600">{phanTrang.Tong ?? 0}</span> sản phẩm
                            </span>
                        </p>
                    </div>
                </div>

                {/* Ô tìm kiếm sản phẩm */}
                <div className="relative w-full sm:w-72 shrink-0">
                    <i className="fas fa-search absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 text-sm pointer-events-none"></i>
                    <input
                        type="text"
                        value={tuKhoa}
                        onChange={(e) => setTuKhoa(e.target.value)}
                        placeholder="Tìm theo tên hoặc mã SP..."
                        className="w-full pl-10 pr-9 py-2.5 bg-gray-50 border border-gray-200 rounded-2xl text-sm text-gray-700 placeholder-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500 transition-all"
                    />
                    {tuKhoa && (
                        <button
                            type="button"
                            onClick={handleXoaTimKiem}
                            title="Xóa tìm kiếm"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-gray-200/80 text-gray-500 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-all cursor-pointer"
                        >
                            <i className="fas fa-times text-[10px]"></i>
                        </button>
                    )}
                </div>
            </div>

            {/* Nội dung danh sách */}
            <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
                {loading ? (
                    <div className="flex flex-col items-center justify-center py-16 gap-3">
                        <i className="fa-solid fa-circle-notch text-4xl text-teal-600 animate-spin"></i>
                        <p className="text-xs font-bold uppercase tracking-widest text-gray-400">
                            Đang tải sản phẩm...
                        </p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-red-50 border border-red-100 rounded-2xl">
                        <i className="fa-solid fa-triangle-exclamation text-4xl text-red-500 mb-3"></i>
                        <p className="text-sm font-bold text-red-600 mb-4">{error}</p>
                        <button
                            onClick={() => setPage(1)}
                            className="px-4 py-2 bg-red-500 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-all cursor-pointer"
                        >
                            Thử lại
                        </button>
                    </div>
                ) : sanPham.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-white border-2 border-dashed border-gray-200 rounded-2xl">
                        <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-300 mb-3">
                            <i className={`fas ${tuKhoaTimKiem ? "fa-search" : "fa-box"} text-2xl`}></i>
                        </div>
                        <p className="text-sm font-bold text-gray-600">
                            {tuKhoaTimKiem
                                ? `Không tìm thấy sản phẩm khớp với "${tuKhoaTimKiem}"`
                                : "Thương hiệu này chưa có sản phẩm nào"}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                            {tuKhoaTimKiem
                                ? "Hãy thử kiểm tra lại từ khóa hoặc xóa bộ lọc tìm kiếm."
                                : `Các sản phẩm được gán cho ${tenThuongHieu} sẽ hiển thị tại đây.`}
                        </p>
                        {tuKhoaTimKiem && (
                            <button
                                onClick={handleXoaTimKiem}
                                className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-bold hover:bg-teal-700 transition-all cursor-pointer"
                            >
                                <i className="fas fa-rotate-left"></i>
                                Xem tất cả sản phẩm
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="space-y-4">
                        {sanPham.map((product) => (
                            <div
                                key={product.IDSANPHAM}
                                className="group bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5 shadow-sm hover:shadow-md hover:border-teal-100 transition-all duration-200"
                            >
                                {/* Ảnh sản phẩm */}
                                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
                                    <img
                                        src={`http://localhost:3001/${product.HINHANH}`}
                                        alt={product.TENSANPHAM}
                                        className="h-full w-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                    />
                                </div>

                                {/* Thông tin sản phẩm */}
                                <div className="flex-1 min-w-0 w-full">
                                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <h4 className="text-base font-extrabold text-gray-800 truncate group-hover:text-teal-600 transition-colors">
                                                {product.TENSANPHAM}
                                            </h4>
                                            <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gray-100 text-gray-500 font-mono font-semibold">
                                                    #{product.IDSANPHAM}
                                                </span>
                                                <span
                                                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-bold ${
                                                        product.SOLUONG >= 5
                                                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                                                            : 'bg-orange-50 text-orange-600 border border-orange-100'
                                                    }`}
                                                >
                                                    <span
                                                        className={`w-1.5 h-1.5 rounded-full ${
                                                            product.SOLUONG >= 5 ? 'bg-emerald-500' : 'bg-orange-500'
                                                        }`}
                                                    ></span>
                                                    {product.SOLUONG >= 5
                                                        ? `Còn hàng (${product.SOLUONG})`
                                                        : `Sắp hết (${product.SOLUONG})`}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="text-lg font-extrabold text-red-600 whitespace-nowrap shrink-0">
                                            {product.price}
                                        </p>
                                    </div>

                                    <div className="mt-4 flex items-center justify-end">
                                        <Link
                                            to={`/admin/sanpham/ChiTiet/${product.IDSANPHAM}`}
                                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 text-xs font-bold hover:bg-teal-600 hover:text-white hover:border-teal-600 transition-all duration-200 whitespace-nowrap"
                                        >
                                            <i className="fas fa-eye"></i>
                                            <span>Xem chi tiết</span>
                                            <i className="fas fa-arrow-right text-[10px]"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Footer Phân trang */}
            <div className="px-6 py-4 border-t border-gray-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <p className="text-xs sm:text-sm text-gray-500">
                    Hiển thị{" "}
                    <span className="font-bold text-gray-800">{phanTrang.BatDau ?? 0}</span> -{" "}
                    <span className="font-bold text-gray-800">{phanTrang.KetThuc ?? 0}</span> trong tổng số{" "}
                    <span className="font-bold text-teal-600">{phanTrang.Tong ?? 0}</span> sản phẩm
                </p>

                <nav className="inline-flex items-center gap-1.5" aria-label="Pagination">
                    <button
                        disabled={page <= 1 || loading}
                        onClick={() => setPage((p) => p - 1)}
                        className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                    >
                        <i className="fas fa-chevron-left text-xs"></i>
                    </button>

                    <span className="px-3.5 h-9 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 text-white text-xs font-extrabold flex items-center justify-center shadow-sm">
                        Trang {page} {totalPages > 0 ? `/ ${totalPages}` : ""}
                    </span>

                    <button
                        disabled={page >= totalPages || totalPages === 0 || loading}
                        onClick={() => setPage((p) => p + 1)}
                        className="w-9 h-9 rounded-xl border border-gray-200 bg-white text-gray-600 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                    >
                        <i className="fas fa-chevron-right text-xs"></i>
                    </button>
                </nav>
            </div>
        </div>
    );
}

export default DanhSachSanPhamThuongHieu;