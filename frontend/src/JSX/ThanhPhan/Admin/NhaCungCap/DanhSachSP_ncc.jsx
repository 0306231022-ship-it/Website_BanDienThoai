import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import * as API from '../../../../JS/API/API';
import * as fun from '../../../../JS/FUNCTONS/function';

function DanhSachPhieuNhapNCC() {
    const navigate = useNavigate();
    const { id } = useParams();

    const [nhaCungCap, setNhaCungCap] = useState(null);
    const [danhSachPhieu, setDanhSachPhieu] = useState([]);
    const [page, setPage] = useState(1);
    const [phanTrang, setPhanTrang] = useState({ Tong: 0, BatDau: 0, KetThuc: 0 });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [tuKhoa, setTuKhoa] = useState("");
    const [tuKhoaTimKiem, setTuKhoaTimKiem] = useState("");
    const [locTrangThai, setLocTrangThai] = useState("all"); // all | 0 | 1 | 2

    const limit = 10;
    const totalPages = Math.max(1, Math.ceil((phanTrang.Tong || 0) / limit));


    // Debounce tìm kiếm 400ms
    useEffect(() => {
        const timer = setTimeout(() => {
            setTuKhoaTimKiem(tuKhoa.trim());
            setPage(1);
        }, 400);
        return () => clearTimeout(timer);
    }, [tuKhoa]);

    // Gọi API lấy danh sách phiếu nhập theo nhà cung cấp
    useEffect(() => {
        if (!id) return;
        const layDanhSachPhieuNhap = async () => {
            setLoading(true);
            setError(null);
            try {
                const params = new URLSearchParams({
                    id,
                    page,
                    limit
                });
                if (tuKhoaTimKiem) params.append("search", tuKhoaTimKiem);
                if (locTrangThai !== "all") params.append("TrangThai", locTrangThai);

                const ketqua = await API.CallAPI(undefined, {
                    url: `/admin/PhieuNhap_nhacungcap?${params.toString()}`,
                    PhuongThuc: 2
                });
                if (ketqua?.ThanhCong) {
                    setDanhSachPhieu(ketqua.dulieu || []);
                    setPhanTrang(ketqua.PhanTrang || { Tong: 0, BatDau: 0, KetThuc: 0 });
                    if (ketqua.NhaCungCap) setNhaCungCap(ketqua.NhaCungCap);
                } else {
                    setDanhSachPhieu([]);
                    setPhanTrang({ Tong: 0, BatDau: 0, KetThuc: 0 });
                    setError(ketqua?.message || "Không thể tải danh sách phiếu nhập.");
                }
            } catch (err) {
                console.error("Lỗi layphieunhap_ncc:", err);
                setError("Không thể kết nối đến máy chủ!");
            } finally {
                setLoading(false);
            }
        };
        layDanhSachPhieuNhap();
    }, [id, page, tuKhoaTimKiem, locTrangThai]);

    const handleXoaLoc = () => {
        setTuKhoa("");
        setTuKhoaTimKiem("");
        setLocTrangThai("all");
        setPage(1);
    };

    const renderTrangThaiPhieu = (trangThai, deleteAt) => {
        const status = Number(trangThai);
        if (status === 0) {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                    Bản nháp
                </span>
            );
        }
        if (status === 1) {
            return (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Bản chính thức
                </span>
            );
        }
        return (
            <div className="inline-flex flex-col items-center gap-0.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-red-50 text-red-600 border border-red-200 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                    Đã xóa
                </span>
                {deleteAt && (
                    <span className="text-[10px] text-slate-400 font-mono whitespace-nowrap">
                        {fun.formatDate(deleteAt)}
                    </span>
                )}
            </div>
        );
    };

    const soBanNhap = danhSachPhieu.filter((p) => Number(p.TRANGTHAI) === 0).length;
    const soChinhThuc = danhSachPhieu.filter((p) => Number(p.TRANGTHAI) === 1).length;
    const soDaXoa = danhSachPhieu.filter((p) => Number(p.TRANGTHAI) === 2).length;

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-10 text-slate-800">
            {/* Header sticky */}
            <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-8 py-4 sticky top-0 z-20 shadow-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5 min-w-0">
                        <button
                            onClick={() => navigate(-1)}
                            title="Quay lại"
                            className="group w-10 h-10 shrink-0 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all cursor-pointer"
                        >
                            <i className="fa-solid fa-arrow-left text-sm group-hover:-translate-x-0.5 transition-transform"></i>
                        </button>
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                                <span>Nhà cung cấp #{id}</span>
                                <i className="fa-solid fa-chevron-right text-[8px]"></i>
                                <span className="text-blue-600">Danh sách phiếu nhập</span>
                            </div>
                            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight truncate mt-0.5">
                                {nhaCungCap?.TENNCC || "Phiếu nhập thuộc nhà cung cấp"}
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <Link
                            to={`/admin/PhieuNhapHang/themPhieuNhap/${id}`}
                            className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold rounded-xl shadow-md shadow-blue-200/70 hover:from-blue-700 hover:to-indigo-700 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                        >
                            <i className="fa-solid fa-plus text-xs"></i>
                            <span>Tạo phiếu nhập</span>
                        </Link>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-4 sm:px-8 mt-6 space-y-6">
                {/* Thẻ thống kê nhanh */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                            <i className="fa-solid fa-file-invoice text-xl"></i>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tổng phiếu</p>
                            <p className="text-2xl font-extrabold text-slate-800 mt-0.5">{phanTrang.Tong ?? 0}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                            <i className="fa-solid fa-circle-check text-xl"></i>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Chính thức</p>
                            <p className="text-2xl font-extrabold text-emerald-600 mt-0.5">{soChinhThuc}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                            <i className="fa-solid fa-file-pen text-xl"></i>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Bản nháp</p>
                            <p className="text-2xl font-extrabold text-amber-600 mt-0.5">{soBanNhap}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-sm flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                            <i className="fa-solid fa-trash-can text-xl"></i>
                        </div>
                        <div>
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Đã xóa</p>
                            <p className="text-2xl font-extrabold text-red-500 mt-0.5">{soDaXoa}</p>
                        </div>
                    </div>
                </div>

                {/* Khối chính: Thanh công cụ + Danh sách */}
                <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
                    {/* Thanh tìm kiếm & bộ lọc trạng thái */}
                    <div className="p-4 sm:p-6 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="relative w-full lg:max-w-md">
                            <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none"></i>
                            <input
                                type="text"
                                value={tuKhoa}
                                onChange={(e) => setTuKhoa(e.target.value)}
                                placeholder="Tìm theo mã phiếu, người lập, ghi chú..."
                                className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-700 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                            />
                            {tuKhoa && (
                                <button
                                    type="button"
                                    onClick={() => setTuKhoa("")}
                                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-slate-200/80 text-slate-500 hover:bg-red-100 hover:text-red-500 flex items-center justify-center transition-all cursor-pointer"
                                >
                                    <i className="fa-solid fa-times text-[10px]"></i>
                                </button>
                            )}
                        </div>

                        <div className="flex items-center flex-wrap gap-2">
                            {[
                                { value: "all", label: "Tất cả" },
                                { value: "1", label: "Bản chính thức" },
                                { value: "0", label: "Bản nháp" },
                                { value: "2", label: "Đã xóa" }
                            ].map((tab) => (
                                <button
                                    key={tab.value}
                                    onClick={() => {
                                        setLocTrangThai(tab.value);
                                        setPage(1);
                                    }}
                                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                        locTrangThai === tab.value
                                            ? "bg-blue-600 text-white shadow-sm"
                                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                                    }`}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Nội dung */}
                    {loading ? (
                        <div className="flex flex-col items-center justify-center py-20 gap-3">
                            <i className="fa-solid fa-circle-notch text-4xl text-blue-600 animate-spin"></i>
                            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                                Đang tải danh sách phiếu nhập...
                            </p>
                        </div>
                    ) : error ? (
                        <div className="p-8 sm:p-12 text-center">
                            <div className="inline-flex flex-col items-center bg-red-50 border border-red-100 rounded-2xl p-8 max-w-md">
                                <i className="fa-solid fa-triangle-exclamation text-4xl text-red-500 mb-3"></i>
                                <p className="text-sm font-bold text-red-600 mb-4">{error}</p>
                                <button
                                    onClick={() => setPage(1)}
                                    className="px-5 py-2 bg-red-500 text-white rounded-xl text-xs font-bold hover:bg-red-600 transition-all cursor-pointer"
                                >
                                    Thử lại
                                </button>
                            </div>
                        </div>
                    ) : danhSachPhieu.length === 0 ? (
                        <div className="p-12 sm:p-16 text-center">
                            <div className="w-16 h-16 mx-auto rounded-2xl bg-slate-100 text-slate-300 flex items-center justify-center mb-4">
                                <i
                                    className={`fa-solid ${
                                        tuKhoaTimKiem || locTrangThai !== "all"
                                            ? "fa-magnifying-glass"
                                            : "fa-file-invoice"
                                    } text-3xl`}
                                ></i>
                            </div>
                            <h3 className="text-base font-bold text-slate-700">
                                {tuKhoaTimKiem || locTrangThai !== "all"
                                    ? "Không tìm thấy phiếu nhập phù hợp"
                                    : "Nhà cung cấp này chưa có phiếu nhập nào"}
                            </h3>
                            <p className="text-xs text-slate-400 mt-1">
                                {tuKhoaTimKiem || locTrangThai !== "all"
                                    ? "Thử thay đổi từ khóa hoặc xóa bộ lọc để xem toàn bộ danh sách."
                                    : "Hãy bấm Tạo phiếu nhập để bắt đầu nhập hàng từ nhà cung cấp này."}
                            </p>
                            {(tuKhoaTimKiem || locTrangThai !== "all") && (
                                <button
                                    onClick={handleXoaLoc}
                                    className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 transition-all cursor-pointer"
                                >
                                    <i className="fa-solid fa-rotate-left"></i>
                                    Xóa bộ lọc
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Bảng Desktop */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="w-full text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-50/80 border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                                            <th className="py-3.5 px-6">Mã phiếu nhập</th>
                                            <th className="py-3.5 px-4">Ngày nhập / tạo</th>
                                            <th className="py-3.5 px-4">Người lập</th>
                                            <th className="py-3.5 px-4 text-right">Tổng tiền</th>
                                            <th className="py-3.5 px-4 text-center">Trạng thái</th>
                                            <th className="py-3.5 px-6 text-right">Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {danhSachPhieu.map((phieu) => {
                                            const daXoa = Number(phieu.TRANGTHAI) === 2;
                                            const banNhap = Number(phieu.TRANGTHAI) === 0;
                                            const idPhieu = phieu.IDPHIEUNHAP ?? phieu.id;

                                            return (
                                                <tr
                                                    key={idPhieu}
                                                    className={`transition-colors group ${
                                                        daXoa ? "bg-red-50/20 hover:bg-red-50/40" : "hover:bg-blue-50/30"
                                                    }`}
                                                >
                                                    <td className="py-4 px-6">
                                                        <div className="flex items-center gap-3">
                                                            <div
                                                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                                                    daXoa
                                                                        ? "bg-red-50 text-red-500"
                                                                        : banNhap
                                                                        ? "bg-amber-50 text-amber-600"
                                                                        : "bg-blue-50 text-blue-600"
                                                                }`}
                                                            >
                                                                <i className="fa-solid fa-receipt text-base"></i>
                                                            </div>
                                                            <div className="min-w-0">
                                                                <p
                                                                    className={`text-sm font-extrabold font-mono ${
                                                                        daXoa ? "text-slate-500 line-through" : "text-slate-800 group-hover:text-blue-600"
                                                                    }`}
                                                                >
                                                                    #{phieu.IDPN || idPhieu}
                                                                </p>
                                                                {phieu.GHICHU && (
                                                                    <p className="text-[11px] text-slate-400 truncate max-w-xs mt-0.5">
                                                                        { phieu.GHICHU !== "" ? phieu.GHICHU : "Không có ghi chú" }
                                                                    </p>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </td>
                                                    <td className="py-4 px-4 text-xs font-medium text-slate-600 whitespace-nowrap font-mono">
                                                        {fun.formatDate(phieu.NGAYNHAP || phieu.NGAYTAO)}
                                                    </td>
                                                    <td className="py-4 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                                                        {phieu.HOTEN || "—"}
                                                    </td>
                                                    <td className="py-4 px-4 text-right whitespace-nowrap">
                                                        <p
                                                            className={`text-sm font-extrabold ${
                                                                daXoa ? "text-slate-400 line-through" : "text-red-600"
                                                            }`}
                                                        >
                                                            {fun.formatCurrency(phieu.TONGTIEN ?? 0)}
                                                        </p>
                                                    </td>
                                                    <td className="py-4 px-4 text-center">
                                                        {renderTrangThaiPhieu(phieu.TRANGTHAI, phieu.DELETE_AT)}
                                                    </td>
                                                    <td className="py-4 px-6 text-right">
                                                        <div className="inline-flex items-center gap-2">
                                                            {banNhap && (
                                                                <Link
                                                                    to={`/admin/PhieuNhapHang/sua/${idPhieu}`}
                                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold hover:bg-amber-500 hover:text-white transition-all whitespace-nowrap"
                                                                >
                                                                    <i className="fa-regular fa-pen-to-square"></i>
                                                                    <span>Tiếp tục</span>
                                                                </Link>
                                                            )}
                                                            <Link
                                                                to={`/admin/PhieuNhapHang/ChiTiet/${idPhieu}`}
                                                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all whitespace-nowrap"
                                                            >
                                                                <i className="fa-regular fa-eye"></i>
                                                                <span>Chi tiết</span>
                                                            </Link>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* Thẻ Mobile */}
                            <div className="md:hidden divide-y divide-slate-100">
                                {danhSachPhieu.map((phieu) => {
                                    const daXoa = Number(phieu.TRANGTHAI) === 2;
                                    const banNhap = Number(phieu.TRANGTHAI) === 0;
                                    const idPhieu = phieu.IDPHIEUNHAP ?? phieu.id;

                                    return (
                                        <div key={idPhieu} className={`p-4 ${daXoa ? "bg-red-50/20" : ""}`}>
                                            <div className="flex items-start justify-between gap-2">
                                                <div>
                                                    <p
                                                        className={`text-sm font-extrabold font-mono ${
                                                            daXoa ? "text-slate-500 line-through" : "text-slate-800"
                                                        }`}
                                                    >
                                                        #{phieu.IDPN}
                                                    </p>
                                                    <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                                                        {fun.formatDate(phieu.NGAYNHAP || phieu.NGAYTAO)}
                                                    </p>
                                                </div>
                                                {renderTrangThaiPhieu(phieu.TRANGTHAI, phieu.DELETE_AT)}
                                            </div>

                                            <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                                                <span className="text-slate-500">
                                                    Người lập:{" "}
                                                    <strong className="text-slate-700">
                                                        {phieu.TENNGUOITAO || phieu.TENNV || "—"}
                                                    </strong>
                                                </span>
                                                <p
                                                    className={`text-sm font-extrabold ${
                                                        daXoa ? "text-slate-400 line-through" : "text-red-600"
                                                    }`}
                                                >
                                                    {fun.formatCurrency(phieu.TONGTIEN ?? 0)}
                                                </p>
                                            </div>

                                            <div className="mt-3 flex justify-end gap-2">
                                                {banNhap && (
                                                    <Link
                                                        to={`/admin/PhieuNhapHang/sua/${idPhieu}`}
                                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200"
                                                    >
                                                        <i className="fa-regular fa-pen-to-square"></i>
                                                        Tiếp tục
                                                    </Link>
                                                )}
                                                <Link
                                                    to={`/admin/PhieuNhapHang/ChiTiet/${idPhieu}`}
                                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 text-blue-700 text-xs font-bold"
                                                >
                                                    <i className="fa-regular fa-eye"></i>
                                                    Xem chi tiết
                                                </Link>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}

                    {/* Phân trang */}
                    <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                        <p className="text-xs sm:text-sm text-slate-500">
                            Hiển thị{" "}
                            <span className="font-bold text-slate-800">{phanTrang.BatDau ?? 0}</span> -{" "}
                            <span className="font-bold text-slate-800">{phanTrang.KetThuc ?? 0}</span> trong tổng số{" "}
                            <span className="font-bold text-blue-600">{phanTrang.Tong ?? 0}</span> phiếu nhập
                        </p>

                        <nav className="inline-flex items-center gap-1.5" aria-label="Pagination">
                            <button
                                disabled={page <= 1 || loading}
                                onClick={() => setPage((p) => p - 1)}
                                className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                            >
                                <i className="fa-solid fa-chevron-left text-xs"></i>
                            </button>

                            <span className="px-3.5 h-9 rounded-xl bg-blue-600 text-white text-xs font-bold flex items-center justify-center shadow-sm">
                                Trang {page} / {totalPages}
                            </span>

                            <button
                                disabled={page >= totalPages || loading}
                                onClick={() => setPage((p) => p + 1)}
                                className="w-9 h-9 rounded-xl border border-slate-200 bg-white text-slate-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center transition-all cursor-pointer"
                            >
                                <i className="fa-solid fa-chevron-right text-xs"></i>
                            </button>
                        </nav>
                    </div>
                </div>
            </main>
        </div>
    );
}

export default DanhSachPhieuNhapNCC;