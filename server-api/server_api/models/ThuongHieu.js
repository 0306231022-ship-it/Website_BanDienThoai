import {execute , beginTransaction , rollbackTransaction , commitTransaction} from '../config/db.js';
import { TaoID } from '../function.js';
export default class ThuongHieuModel{
  static async ThemThuongHieu(TenThuongHieu, MoTa, HinhAnh) {
    const today = new Date();
    try {
        const [ketqua] = await execute(
            'INSERT INTO thuonghieu (IDTHUONGHIEU, TENTHUONGHIEU, MOTA, LOGO, TRANGTHAI, NGAYTAO) VALUES (?,?,?,?,?,?)',
            [TaoID('TH'), TenThuongHieu, MoTa, HinhAnh, 1, today]
        );
        return ketqua.affectedRows > 0 ? true : false;
    } catch (error) {
        console.error('Lỗi khi thêm thương hiệu:', error);
        return false;
    }
 }
 static async kiemtraid(id){
    try {
        const [idTH] = await execute(`
            SELECT IDTHUONGHIEU
            FROM thuonghieu
            WHERE IDTHUONGHIEU = ?
                `,[id]);
            return idTH.length > 0;
    } catch (error) {
        console.error('Có lỗi sãy ra :' + error);
        return false;
    }
}
    static async LayDanhSachThuongHieu(offset, limit) {
        try {
            const [rows]= await execute(`
                SELECT th.IDTHUONGHIEU, th.TENTHUONGHIEU, th.TRANGTHAI, th.LOGO,
                       COUNT(sp.IDTHUONGHIEU) AS tongSanPham
                FROM thuonghieu th
                LEFT JOIN sanpham sp ON th.IDTHUONGHIEU = sp.IDTHUONGHIEU
                GROUP BY th.IDTHUONGHIEU, th.TENTHUONGHIEU, th.TRANGTHAI, th.LOGO
                ORDER BY th.NGAYTAO DESC
                LIMIT ? OFFSET ?`, [limit, offset])
            const [countRows] = await execute(
                'SELECT COUNT(*) as totalItems FROM thuonghieu'
            );
            const totalItems = countRows[0].totalItems;
            return { thuongHieu: rows, totalItems };
        } catch (error) {
            console.error('Lỗi khi lấy danh sách thương hiệu:', error);
            return { thuongHieu: [], totalItems: 0 };
        }
    }
    static async LayChiTietThuongHieu(id) {
        try {
           const [rows] = await execute(
                `SELECT th.*, 
                    (SELECT COUNT(*) 
                    FROM sanpham sp 
                    WHERE sp.IDTHUONGHIEU = th.IDTHUONGHIEU) AS tongSanPham
                        FROM thuonghieu th
                        WHERE th.IDTHUONGHIEU = ?`,
             [id]
            );
            return rows[0] || null;
        } catch (error) {
            console.error('Lỗi khi lấy chi tiết thương hiệu:', error);
            return null;
        }
    }
    static async CapNhatTenThuongHieu(id, Ten) {
        try {
            const [result] = await execute(
                'UPDATE thuonghieu SET TENTHUONGHIEU = ? WHERE IDTHUONGHIEU = ?',
                [Ten, id]
            );
            return result.affectedRows > 0 ? true :false;
        } catch (error) {
            console.error('Lỗi khi cập nhật tên thương hiệu:', error);
            return false;
        }
    }
    static async CapNhatAnhThuongHieu(id, Logo) {
        try {
            const [result] = await execute(
                'UPDATE thuonghieu SET LOGO = ? WHERE IDTHUONGHIEU = ?',
                [Logo, id]
            );
            return result.affectedRows > 0 ? true : false;
        } catch (error) {
            console.error('Lỗi khi cập nhật ảnh thương hiệu:', error);
            return false;
        }
    }
    static async CapNhatTrangThaiThuongHieu(id, TrangThai) {
        try {
            const [result] = await execute(
                'UPDATE thuonghieu SET TRANGTHAI = ? WHERE IDTHUONGHIEU = ?',
                [TrangThai, id]
            );
            return result.affectedRows > 0 ? true : false;
        } catch (error) {
            console.error('Lỗi khi cập nhật trạng thái thương hiệu:', error);
            return false;
        }   
    }
    static async CapNhatMoTaThuongHieu(id, MoTa) {
        try {
            const [result] = await execute(
                'UPDATE thuonghieu SET MOTA = ? WHERE IDTHUONGHIEU = ?',
                [MoTa, id]
            );
            return result.affectedRows > 0 ? true : false;
        } catch (error) {
            console.error('Lỗi khi cập nhật mô tả thương hiệu:', error);
            return false;
        }
    }
    static async LayDShd(){
        try {
            const [ketqqua]= await execute('SELECT IDTHUONGHIEU , TENTHUONGHIEU FROM thuonghieu WHERE TRANGTHAI=?', [1]);
            return ketqqua || null;
        } catch (error) {
            console.error('Lỗi khi cập nhật mô tả thương hiệu:', error);
            return {
                Status:true
            }
        }
    }
    static async laysp_thuonghieu(offset, limit, id) {
        try {
            const [ketqua] = await execute(
                `
                    SELECT sp.IDSANPHAM, sp.SOLUONG, sp.TENSANPHAM,
                        (SELECT ha.HINHANH
                            FROM hinhanh_sanpham ha
                            WHERE ha.IDSANPHAM = sp.IDSANPHAM
                            LIMIT 1) AS HINHANH
                    FROM sanpham sp
                    WHERE sp.IDTHUONGHIEU = ?
                    LIMIT ? OFFSET ?
                `,
                [id, limit, offset]
            );
            const [countResult] = await execute(`SELECT COUNT(*) AS total FROM sanpham WHERE IDTHUONGHIEU = ?`,[id]);
            const total = countResult[0].total;
            const start = offset + 1;
            const end = Math.min(offset + limit, total);
            return {
                ThanhCong:true,
                DuLieu: ketqua,
                PhanTrang:{
                    BatDau:start,
                    ketThuc:end,
                    Tong:total
                }
            };
    } catch (error) {
        console.error(error);
        return {
            Status:true,
        }
    }
}
    static async laysp_thuonghieu_search(offset, limit, id, search) {
        try {
            const [ketqua] = await execute(
                `
                    SELECT sp.IDSANPHAM, sp.SOLUONG, sp.TENSANPHAM,
                        (SELECT ha.HINHANH
                            FROM hinhanh_sanpham ha
                            WHERE ha.IDSANPHAM = sp.IDSANPHAM
                            LIMIT 1) AS HINHANH
                    FROM sanpham sp
                    WHERE sp.IDTHUONGHIEU = ? AND sp.TENSANPHAM LIKE ?
                    LIMIT ? OFFSET ?
                `,
                [id, `%${search}%`, limit, offset]
            );
            const [countResult] = await execute(`SELECT COUNT(*) AS total FROM sanpham WHERE IDTHUONGHIEU = ? AND TENSANPHAM LIKE ?`, [id, `%${search}%`]);
            const total = countResult[0].total;
            const start = offset + 1;
            const end = Math.min(offset + limit, total);
            return {
                ThanhCong: true,
                DuLieu: ketqua,
                PhanTrang: {
                    BatDau: start,
                    ketThuc: end,
                    Tong: total
                }
            };
        } catch (error) {
            console.error(error);
            return {
                Status: true,
            };
        }
    }
    static async lay_ds_thuonghieu() {
        try {
            const [ketqua] = await execute(`
                SELECT th.IDTHUONGHIEU, th.TENTHUONGHIEU
                FROM thuonghieu th
                LEFT JOIN sanpham sp ON th.IDTHUONGHIEU = sp.IDTHUONGHIEU
                GROUP BY th.IDTHUONGHIEU, th.TENTHUONGHIEU
            `);
            return ketqua || null;
        } catch (error) {
            console.error('Lỗi khi cập nhật mô tả thương hiệu:', error);
            return {
                Status:true
            }
        }
    }
    static async LaySanPhamTheoThuongHieu(offset, limit, id) {
        const transaction = await beginTransaction();
        try {
            const [ketqua] = await transaction.query(`
                SELECT IDTHUONGHIEU , TENTHUONGHIEU , MOTA, LOGO
                FROM thuonghieu
                WHERE IDTHUONGHIEU = ?`, [id]);
                if(ketqua.length === 0){
                    await commitTransaction(transaction);
                    return {
                        status:true,
                        message:'Không tìm thấy thương hiệu!'
                    };
                }
           const [sanpham] = await transaction.query(`
    SELECT sp.IDSANPHAM, sp.TENSANPHAM, sp.SOLUONG,
        (SELECT ha.HINHANH
         FROM hinhanh_sanpham ha
         WHERE ha.IDSANPHAM = sp.IDSANPHAM
         LIMIT 1) AS HINHANH,
        (SELECT GIABAN
         FROM chitiet_phieunhap ctpn
         WHERE ctpn.IDSANPHAM = sp.IDSANPHAM
         LIMIT 1) AS GIABAN,
        (SELECT KHUYENMAI
         FROM chitiet_phieunhap ctpn
         WHERE ctpn.IDSANPHAM = sp.IDSANPHAM
         LIMIT 1) AS KHUYENMAI
    FROM sanpham sp
    WHERE sp.IDTHUONGHIEU = ?
    LIMIT ? OFFSET ?`, [id, limit, offset]);
            const [countResult] = await transaction.query(`SELECT COUNT(*) AS total FROM sanpham WHERE IDTHUONGHIEU = ?`,[id]);
            const total = countResult[0].total;
            const start = offset + 1;
            const end = Math.min(offset + limit, total);
            const ketqua1 = {
                thuonghieu: ketqua[0],
                sanpham: sanpham,
                phantrang:{
                    batdau:start,
                    ketthuc:end,
                    tong:total
                }
            };
            await commitTransaction(transaction);
            return ketqua1;
        } catch (error) {
            await rollbackTransaction(transaction);
            throw error;
        }
        
    }
    //lấy IDTHUONGHIEU,TENTHUONG dựa trên IDSANPHAM 
    static async ThuongHieu_IDSP(idsp){
        try {
           const [ketqua] = await execute(`
                SELECT th.IDTHUONGHIEU, th.TENTHUONGHIEU
                FROM sanpham sp
                INNER JOIN thuonghieu th ON sp.IDTHUONGHIEU=th.IDTHUONGHIEU AND sp.IDSANPHAM=?
            `,[idsp]);
            if(ketqua.length>0){
                return {
                    ThanhCong:true,
                    dulieu: ketqua
                }
            }else{
                return {
                    ThanhCong:false,
                    message:'Không tìm thấy thương hiệu cho sản phẩm này!'
                }
            }
        } catch (error) {
            console.error('Đã có lỗi sãy ra khi truy vấn:' + error);
            return null;
        }
    }
    static async LayAnhThuongHieu(id) {
        try {
            const [rows] = await execute(
                'SELECT LOGO FROM thuonghieu WHERE IDTHUONGHIEU = ?',
                [id]
            );
            return rows[0] ? rows[0].LOGO : null;
        } catch (error) {
            console.error('Lỗi khi lấy ảnh thương hiệu:', error);
            return null;
        }
    }

   

}