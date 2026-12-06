import * as API from '../JS/API/API';
import * as ThongBao from '../JS/FUNCTONS/ThongBao';
import * as fun from '../JS/FUNCTONS/function';
import { useNavigate } from 'react-router-dom';
import { useModalContext } from "../CONTEXT/QuanLiModal";
export default function useQuanLiDangNhap() {
    const navigate = useNavigate();
    const { CloseAllModals } = useModalContext();
    async function DangXuat(trangthai) {
        const XacNhan = await ThongBao.ThongBao_XacNhanTT('Bạn có chắc muốn đăng xuất không?');
        if (!XacNhan) return false;
        try {
            const ketqua = await API.CallAPI(undefined, { 
                url: `/NguoiDung/dangxuat_nguoidung?TrangThai=${trangthai}`, 
                PhuongThuc: 1 
            });
            if (ketqua.ThanhCong) {
                ThongBao.ThongBao_ThanhCong(ketqua.message);
                return true;
            } else {
                ThongBao.ThongBao_Loi(ketqua.message);
                return false;
            }
        } catch (error) {
            console.error('Lỗi khi gọi API đăng xuất:', error);
            ThongBao.ThongBao_Loi('Đã xảy ra lỗi khi đăng xuất!');
            return false;
        }
    }
    async function DangNhap_func(formData) {
        const err = {}
        const kiemtra = fun.KiemTraRong(formData);
        if (kiemtra.Status === false) {
            kiemtra.ErrorKeys.forEach(key => {
                err(prev => ({ ...prev, [key]: 'Không được để trống!' }));
            });
        }
        const kiemtra_email = fun.validateEmail(formData.email);
        if (!kiemtra_email) {
            err(prev => ({ ...prev, email: 'Email không hợp lệ!' }));
        }
        if(err.length>0){
            return {
                loading: false,
                err: err
            }
        }
        try {
            const formdata_send = fun.objectToFormData(formData);
            const ketqua = await API.CallAPI(formdata_send, { url: '/NguoiDung/dangnhap', PhuongThuc: 1 });
            if (ketqua.validate) {
                const newErr = {};
                ketqua.errors.forEach(error => {
                    newErr[error.path] = error.msg;
                });
                return {
                    loading: false,
                    err: newErr
                }
            }
            if (ketqua.ThanhCong) {
                ThongBao.ThongBao_ThanhCong(ketqua.message);
                const userData = ketqua.DuLieu;
                userData.LOAIND === 1 ? navigate('/admin') : window.location.reload();
                CloseAllModals();
            } else {
                ThongBao.ThongBao_Loi(ketqua.message);
            }
        } catch (error) {
            console.error('Lỗi khi gọi API:', error);
            ThongBao.ThongBao_CanhBao('Có lỗi sảy ra, Vui lòng kiểm tra lại!');
            
        } finally {
            return {
                loading: false,
            }
        }
    };
    async function KiemTraDangNhap(trangthai) {
        try {
             const res = await API.CallAPI(undefined, { url: `/NguoiDung/kiemtra?TrangThai=${trangthai}`, PhuongThuc: 2 });
           return res;
        } catch (error) {
            console.error('Lỗi khi lấy thông tin cá nhân:', error);
            return null;
        }
    }
    return { DangXuat, DangNhap_func, KiemTraDangNhap };
}