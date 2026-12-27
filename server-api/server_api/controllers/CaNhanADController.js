import pkg from 'bcrypt';
const { hash, compare } = pkg;
import adminModel from '../models/adminModel.js';
import { generateToken } from '../function.js';
import { body, validationResult } from 'express-validator';
import jwt from 'jsonwebtoken';
import { xoaFileCu } from '../function.js';
import XacThucModel from '../models/XacThucOTP.js';
export default class CanhanADController{
    static async DangKy_NguoiDung(req, res) {
        try {
            const dulieu = req.body;
        await Promise.all([
            body('email')
                .notEmpty()
                .withMessage('Email không được bỏ trống!')
                .isEmail()
                .withMessage('Email không hợp lệ!')
                .isLength({ max: 255 })
                .withMessage('Vượt quá kí tự quy định!')
                .replace(/\s+/g, '') // Loại bỏ khoảng trắng
                .run(req),
            body('otp')
                .notEmpty()
                .withMessage('Mã OTP không được bỏ trống!')
                .isLength({ max: 6 })
                .withMessage('Mã OTP vượt quá ký tự cho phép!')
                .custom(async (value) => {
                    const email = req.body.email;
                    const kiemtra = await XacThucModel.kiemtra_email(email);
                    if(!kiemtra){
                        throw new Error('Không tồn tại mã otp trên hệ thống!');
                    }
                    const SO_LAN_SAI = parseInt(kiemtra.SO_LAN_SAI);
                    if(SO_LAN_SAI >= 5){
                        const huyotp = await XacThucModel.Huy_otp(email);
                        if(!huyotp){
                            throw new Error('Lỗi hệ thống!');
                        }
                    }
                    const SoSanh_MatKhau = await compare(value, kiemtra.MA_OTP);
                    if(!SoSanh_MatKhau){
                        const tang = await XacThucModel.Tang_sai(email);
                        if(!tang){
                            throw new Error('Lỗi hệ thống, Vui lòng thực hiện sau!');
                        }
                        throw new Error('Mã otp sai, Vui lòng nhập lại!');
                    }   
                    return true;
                })
                .run(req),
        ]).then(() => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.json({
                    Validate: true,
                    errors: errors.array()
                });
            }
        })
        const hashpassword = await hash(dulieu.password, 10);
        const newUser = {
            name: dulieu.name,
            email: dulieu.email,
            phone: dulieu.phone,
            password: hashpassword
        };
        const them = await adminModel.DangKy_NguoiDung(newUser);
        if (them) {
            const huyotp = await XacThucModel.Huy_otp(dulieu.email);
            if(!huyotp){
                return res.json({
                    ThanhCong: false,
                    message: 'Lỗi hệ thống khi hủy mã OTP đã thực hiện'
                })
            }
            return res.json({
                ThanhCong: true,
                message: 'Bạn đã đăng ký thành công! Vui lòng đăng nhập để tiếp tục'
            })
        }
        }catch (error) {
            console.error('Lỗi trong quá trình đăng ký người dùng:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        }
       
    }
    static async DangNhap_NguoiDung(req, res) {
        Promise.all([
            body('email')
                .notEmpty()
                .withMessage('Email không được bỏ trống!')
                .isEmail()
                .withMessage('Email không hợp lệ!')
                .isLength({ max: 255 })
                .withMessage('Vượt quá kí tự quy định!')
                .run(req),
            body('password')
                .notEmpty()
                .withMessage('Mật khẩu không được bỏ trống!')
                .isLength({ max: 255 })
                .withMessage('Mật khẩu vượt quá ký tự cho phép!')
                .run(req)
        ]).then(() => {
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.json({
                    validation: true,
                    errors: errors.array() 
                });
            }
            const dulieu = req.body;
            if (!dulieu) {
                return res.json({ 
                    ThanhCong: false, 
                    message: 'Vui lòng kiểm tra lại dữ liệu!' 
                });
            }
            adminModel.login(dulieu.email).then(DangNhap => {
                if(!DangNhap){
                    return res.json({
                        ThanhCong: false,
                        message:'Không thể kết nối đến hệ thống, Vui lòng thử lại sau!'
                    })
                }
                if(DangNhap){
                    compare(dulieu.password, DangNhap.MATKHAU).then(isMatch => {
                        if (isMatch) {
                            if (DangNhap.TRANGTHAI !== 1) {
                                return res.json({
                                    ThanhCong: false,
                                    message:'Tài khoản đã ngùng hoạt động!'
                                })
                            }
                             const token =  generateToken(DangNhap);
                             if(DangNhap.LOAIND === 1){
                                res.cookie('token_admin', token, {
                                    maxAge: 24 * 60 * 60 * 1000, // 1 ngày
                                    httpOnly: true,             // chống XSS
                                    secure: false,              // true nếu dùng https
                                    sameSite: 'lax',
                                    path: '/'
                                });
                            }else{
                                res.cookie('token_nguoidung', token, {
                                    maxAge: 24 * 60 * 60 * 1000, // 1 ngày
                                    httpOnly: true,             // chống XSS
                                    secure: false,              // true nếu dùng https
                                    sameSite: 'lax',
                                    path: '/'
                                });
                            }
                                const { MATKHAU, ...KetQua } = DangNhap;
                                return res.json({
                                    ThanhCong: true,
                                    message: 'Bạn đã đăng nhập thành công!',
                                    DuLieu: KetQua
                                });
                       
                        } else {
                            return res.json({
                                ThanhCong: false,
                                message:'Email hoặc hoặc mật khẩu sai!'
                            });
                        }
                    }).catch(err => {
                        console.error('Lỗi trong quá trình so sánh mật khẩu:', err);
                        return res.json({
                            ThanhCong: false,
                            message:'Không thể kết nối đến hệ thống, Vui lòng thử lại sau!'
                        });
                    });
                }
            }).catch(err => {
                console.error('Lỗi trong quá trình đăng nhập:', err);
                return res.json({
                    ThanhCong: false,
                    message:'Không thể kết nối đến hệ thống, Vui lòng thử lại sau!'
                });
            });
        }).catch(err => {
            console.error('Lỗi trong quá trình xác thực:', err);
            return res.json({
                ThanhCong: false,
                message:'Không thể kết nối đến hệ thống, Vui lòng thử lại sau!'
            });
        });
    }
     static async DangXuat(req, res) {
         const userId = req.user.id;
         const trangthai = parseInt(req.query.TrangThai);
        if (!userId) {
            return res.json({
                ThanhCong: false,
                message: 'Bạn chưa đăng nhập!'
            });
        }
        try {
            const kiemtra_id = await adminModel.kiemtraid(userId);
            if (!kiemtra_id) {
                return res.json({
                    ThanhCong: false,
                    message: 'Người dùng không tồn tại!'
                });
            }
            if(trangthai === 1){
                res.clearCookie('token_admin', {
                    httpOnly: true,
                    sameSite: 'lax',
                    secure: false,
                    path: '/'
                });
            }else{
                res.clearCookie('token_nguoidung', {
                    httpOnly: true,
                    sameSite: 'lax',
                    secure: false,
                    path: '/'
                });
            }
            return res.json({
                ThanhCong: true,
                message: 'Bạn đã đăng xuất thành công!'
            });
        } catch (error) {
            console.error('Lỗi trong quá trình kiểm tra đăng nhập:', error);
            return res.json({
                ThanhCong: false,
                message: 'Token không hợp lệ!'
            });
        }
          
    }
    static async KiemTraDangNhap_NguoiDung(req, res) {
       const userId = req.user.id; 
        if (!userId) {
            return res.json({
                ThanhCong: false,
                message: 'Bạn chưa đăng nhập!'
            });
        }
        try {
            const kiemtra_id = await adminModel.kiemtraid(userId);
            if (!kiemtra_id) {
                return res.json({
                    ThanhCong: false,
                    message: 'Người dùng không tồn tại!'
                });
            }
            const user = await adminModel.LayTT_ID(userId);
            return res.json({
                ThanhCong: true,
                DuLieu: user
            });

        } catch (error) {
            console.error('Lỗi trong quá trình kiểm tra đăng nhập:', error);
            return res.json({
                ThanhCong: false,
                message: 'Token không hợp lệ!'
            });
        }
    }
    static async ChinhSuaAnhNguoiDung(req, res) {
        const userId = req.user.id;
        const files = req.files;
        if (!userId) {
            return res.json({
                ThanhCong: false,
                message: 'Bạn chưa đăng nhập!'
            });
        }
        try {
            const kiemtra_id = await adminModel.kiemtraid(userId);
            if (!kiemtra_id) {
                return res.json({
                    ThanhCong: false,
                    message: 'Người dùng không tồn tại!'
                });
            }
            const layAnhCu = await adminModel.LayTT_ID(userId);
            if (!layAnhCu) {
                return res.json({
                    ThanhCong: false,
                    message: 'Không tìm thấy ảnh đại diện người dùng!'
                });
            }
            layAnhCu.AVATAR!== process.env.ANH_MACDINH && await xoaFileCu(layAnhCu.AVATAR);
            let pathFile = files[0].filename;
            let DuongDan = 'uploads/AnhDaiDien/' + pathFile;
            if (!pathFile) {
                return res.json({
                    ThanhCong: false,
                    message: 'Lỗi tải ảnh!'
                })
            };
            const ketqua = await adminModel.ChinhSuaAnhNguoiDung(DuongDan, userId);
            if (ketqua) {
                return res.json({
                    ThanhCong: true,
                    message: 'Cập nhật ảnh đại diện thành công!'
                });
            } else {
                return res.json({
                    ThanhCong: false,
                    message: 'Cập nhật ảnh đại diện thất bại, vui lòng thử lại sau!'
                });
            }
        } catch (error) {
            console.error('Lỗi trong quá trình cập nhật ảnh đại diện:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        }
    }
    static async ChinhSuaTen_NguoiDung(req, res) {
        const userId = req.user.id;
        const { Ten } = req.body;
        if (!userId) {
            return res.json({
                ThanhCong: false,
                message: 'Bạn chưa đăng nhập!'
            });
        }
        try {
            const kiemtra_id = await adminModel.kiemtraid(userId);
            if (!kiemtra_id) {
                return res.json({
                    ThanhCong: false,
                    message: 'Người dùng không tồn tại!'
                });
            }
            const ketqua = await adminModel.ChinhSuaTen_NguoiDung(Ten, userId);
            if (ketqua) {
                return res.json({
                    ThanhCong: true,
                    message: 'Cập nhật tên người dùng thành công!'
                });
            } else {
                return res.json({
                    ThanhCong: false,
                    message: 'Cập nhật tên người dùng thất bại, vui lòng thử lại sau!'
                });
            }
        } catch (error) {
            console.error('Lỗi trong quá trình cập nhật tên người dùng:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        }
    }
    static async ChinhSuaEmailNguoiDung(req,res){
         const userId = req.user.id;        
        try {
            const DuLieu = req.body;
              await Promise.all([
                 body('Email')
                    .notEmpty()
                    .withMessage('Email không được bỏ trống!')
                    .isEmail()
                    .withMessage('Email không hợp lệ!')
                    .isLength({ max: 255 })
                    .withMessage('Vượt quá kí tự quy định!')
                    .run(req),
                body('Otp')
                    .notEmpty()
                    .withMessage('mã otp không được bỏ trống!')
                    .isLength({ max: 6 })
                    .withMessage('Vượt quá kí tự quy định!')
                    .custom(async (value) => {
                        const email = req.body.Email;
                        const kiemtra = await XacThucModel.kiemtra_email(email);
                        if(!kiemtra){
                            throw new Error('Không tồn tại mã otp trên hệ thống!');
                        }
                        const SO_LAN_SAI = parseInt(kiemtra.SO_LAN_SAI);
                        if(SO_LAN_SAI >= 5){
                            const huyotp = await XacThucModel.Huy_otp(email);
                             if(!huyotp){
                                throw new Error('Lỗi hệ thống!');
                            }
                        }
                        const SoSanh_MatKhau = await compare(value, kiemtra.MA_OTP);
                        if(!SoSanh_MatKhau){
                            const tang = await XacThucModel.Tang_sai(email);
                            if(!tang){
                                 throw new Error('Lỗi hệ thống, Vui lòng thực hiện sau!');
                            }
                             throw new Error('Mã otp sai, Vui lòng nhập lại!');
                        }   
                    })
                    .run(req),
              ]);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.json({
                Validate: true,                
                errors: errors.array() 
            });
        }
        const update = await adminModel.update_email(DuLieu.Email,userId);
        if(!update){
            return res.json({
                ThanhCong:false,
                message:'Lỗi hệ thống, Vui lòng thử lại sau'
            })
        }
        const HUY_OTP = await XacThucModel.Huy_otp(DuLieu.Email);
        if(!HUY_OTP){
            return res.json({
                ThanhCong:false,
                message:'Lỗi hệ thống khi hủy mã OTP đã thực hiện'
            })
        }
        const user = await adminModel.LayTT_ID(userId);
        const trangthai = user.LOAIND;
          if(trangthai === 1){
                res.clearCookie('token_admin', {
                    httpOnly: true,
                    sameSite: 'lax',
                    secure: false,
                    path: '/'
                });
            }else{
                res.clearCookie('token_nguoidung', {
                    httpOnly: true,
                    sameSite: 'lax',
                    secure: false,
                    path: '/'
                });
            }
        const token = generateToken(user);
        if(trangthai === 1){
            res.cookie('token_admin', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 24 * 60 * 60 * 1000 // 24 hours
            });
        }else{
            res.cookie('token_nguoidung', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 24 * 60 * 60 * 1000 // 24 hours
            });
        }
        return res.json({
            ThanhCong:true,
            message:'Cập nhật email thành công!'
        })
        } catch (error) {
            console.error('Lỗi trong quá trình cập nhật email người dùng:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        }
    }
    static async ChinhSuaSdtNguoiDung(req,res){
          const userId = req.user.id;
          const DuLieu = req.body;
          try {
              await Promise.all([
                body('Sdt')
                    .notEmpty()
                    .withMessage('SĐT không được bỏ trống!')
                    .isMobilePhone('vi-VN').withMessage('Số điện thoại không đúng định dạng Việt Nam')
                    .run(req),
              ]);
               const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.json({
                Validate: true,                
                errors: errors.array() 
            });
        }
        const update = await adminModel.update_sdt(DuLieu.Sdt,userId);
        if(!update){
            return res.json({
                ThanhCong:false,
                message:'Không thể cập nhật dữ liệu!'
            })
        }
        return res.json({
            ThanhCong: true,
            message:'Cập nhật dữ liệu thành công!'
        })
          
          } catch (error) {
              console.error('Lỗi trong quá trình cập nhật sdt người dùng:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        
          }
    }
    static async DoiMatKhau_NguoiDung(req,res){
        try {
            const userId = req.user.id;
            const {MatKhauMoi} = req.body;
            await Promise.all([
                body('MatKhauCu')
                    .notEmpty()
                    .withMessage('Mật khẩu cũ không được bỏ trống!')
                    .isLength({ max: 255 })
                    .withMessage('Mật khẩu cũ vượt quá ký tự cho phép!')
                    .custom(async (value, { req }) => {
                        const kiemtra = await adminModel.LayTT_ID(userId);
                        const SoSanh_MatKhau = await compare(value, kiemtra.MATKHAU);
                        if (!SoSanh_MatKhau) {
                            throw new Error('Mật khẩu cũ không đúng!');
                        }
                        return true;
                    })
                    .run(req),
                body('MatKhauMoi')
                    .notEmpty()
                    .withMessage('Mật khẩu mới không được bỏ trống!')
                    .isLength({ max: 255 })
                    .withMessage('Mật khẩu mới vượt quá ký tự cho phép!')
                    .run(req),
                body('XacNhanMatKhau')
                    .notEmpty()
                    .withMessage('Xác nhận mật khẩu không được bỏ trống!')
                    .isLength({ max: 255 })
                    .withMessage('Xác nhận mật khẩu vượt quá ký tự cho phép!')
                    .custom((value, { req }) => {
                        if (value !== req.body.MatKhauMoi) {
                            throw new Error('Xác nhận mật khẩu không trùng khớp!');
                        }
                        return true;
                    })
                    .run(req)
            ]);
            const errors = validationResult(req);
            if (!errors.isEmpty()) {
                return res.json({
                    Validate: true,
                    errors: errors.array()
                });
            }
            const hashedPassword = await hash(MatKhauMoi, 10);
            const ketqua = await adminModel.DoiMatKhau_NguoiDung(userId, hashedPassword);
            if (!ketqua) {
                return res.json({
                    ThanhCong: false,
                    message: 'Cập nhật mật khẩu thất bại, vui lòng thử lại sau!'
                });
            }
            return res.json({
                ThanhCong: true,
                message: 'Cập nhật mật khẩu thành công!'
            });
        } catch (error) {
            console.error('Lỗi trong quá trình đổi mật khẩu người dùng:', error);
            return res.json({
                ThanhCong: false,
                message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
            });
        }
    }
  static async DatLaiMatKhau_NguoiDung(req, res) {
    try {
        const emailInput = req.body.Email || req.body.email;
        const matKhauMoiInput = req.body.MatKhauMoi || req.body.matKhauMoi;
        await Promise.all([
            body('Email')
                .trim()
                .notEmpty().withMessage('Email không được bỏ trống!')
                .isEmail().withMessage('Email không đúng định dạng!')
                .isLength({ max: 255 }).withMessage('Email vượt quá ký tự quy định!')
                .custom(async (value) => {
                    const kiemtra = await adminModel.kiemtra_email(value);
                    if (!kiemtra) {
                        throw new Error('Email không tồn tại!');
                    }
                    return true;
                })
                .run(req),
            body('MatKhauMoi')
                .trim()
                .notEmpty().withMessage('Mật khẩu mới không được bỏ trống!')
                .isLength({ min: 6, max: 255 }).withMessage('Mật khẩu mới phải từ 6 đến 255 ký tự!')
                .run(req),
            body('Otp')
                .trim()
                .notEmpty().withMessage('Mã OTP không được bỏ trống!')
                .isLength({ min: 6, max: 6 }).withMessage('Mã OTP phải đúng 6 ký tự!')
                .custom(async (value, { req }) => {
                    const email = req.body.Email || req.body.email;
                    if (!email) {
                        throw new Error('Không tìm thấy thông tin Email!');
                    }
                    const kiemtra = await XacThucModel.kiemtra_email(email);
                    if (!kiemtra || !kiemtra.MA_OTP) {
                        throw new Error('Mã OTP không tồn tại hoặc đã hết hạn!');
                    }
                    const SO_LAN_SAI = parseInt(kiemtra.SO_LAN_SAI || 0);
                    if (SO_LAN_SAI >= 5) {
                        await XacThucModel.Huy_otp(email);
                        throw new Error('Mã OTP đã bị hủy do nhập sai quá 5 lần. Vui lòng lấy mã mới!');
                    }
                    const SoSanh_MatKhau = await compare(value, kiemtra.MA_OTP);
                    if (!SoSanh_MatKhau) {
                        await XacThucModel.Tang_sai(email);
                        throw new Error(`Mã OTP không chính xác! (Bấm sai ${SO_LAN_SAI + 1}/5 lần)`);
                    }
                    return true; 
                })
                .run(req)
        ]);
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.json({
                Validate: true,
                errors: errors.array()
            });
        }
        const hashedPassword = await hash(matKhauMoiInput, 10);
        const ketqua = await adminModel.DatLaiMatKhau_NguoiDung(emailInput, hashedPassword); 
        if (!ketqua) {
            return res.json({
                ThanhCong: false,
                message: 'Cập nhật mật khẩu thất bại, vui lòng thử lại sau!'
            });
        }
        await XacThucModel.Huy_otp(emailInput);
        return res.json({
            ThanhCong: true,
            message: 'Đặt lại mật khẩu thành công!'
        });

    } catch (error) {
        console.error('Lỗi trong quá trình đặt lại mật khẩu người dùng:', error);
        return res.json({
            ThanhCong: false,
            message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
        });
    }
}
      // đã sữa bên trên 20/12/2026
    static async ThongTin_NguoiDung(req,res){
        const token = req.cookies.token_nguoidung;
        if (!token) {
            return res.json({
                ThanhCong: false,
                message: 'Bạn chưa đăng nhập!'
            });
        }
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const userId = decoded.id;
            const user = await adminModel.LayTT_ID(userId);
            if(user){
                const { MATKHAU, ...KetQua } = user;
                return res.json({
                    ThanhCong: true,
                    DuLieu: KetQua
                });
            }else{
                return res.json({
                    ThanhCong: false,
                    message: 'Không tìm thấy thông tin người dùng!'
                });
            }
        } catch (error) {
            return res.json({
                ThanhCong: false,
                message: 'Token không hợp lệ!'
            });
        }
    }
            static async kiemtra(req, res) {
                 const adminId = req.user.id;
                 if(adminId){
                    return res.json({
                        ThanhCong:true,
                    })
                 }else{
                    return res.json({
                        Status:true
                    })
                 }
             }
             static async GetTTusers(req,res){
                 const adminId = req.user.id;
                 if(!adminId){
                    res.json({
                        Status:true,
                        message:'Lỗi lấy thông tin người dùng, vui lòng thử lại sau!'
                    })
                 };
                 const ketqqua = await adminModel.LayTT_ID(adminId);
                 if(ketqqua){
                   return res.json({
                        ThanhCong:true,
                        DuLieu:ketqqua
                    })
                 }else{
                    return res.json({
                        Status:true,
                        message:'Dữ liệu bị lỗi, vui lòng thử lại sau!'
                    })
                 }
             }
            
            static async CapNhatTen(req,res){
                 const { Ten } = req.body;
                 if (!Ten) {
                    return res.json({ 
                        Status:true, 
                        message: 'Vui lòng kiểm tra lại dữ liệu!' 
                    });
                } 
                const errors = validationResult(req);
                if (!errors.isEmpty()) {
                    return res.json({
                        validation: true,
                        errors: errors.array() 
                    });
                }
                
            }
  
            static async DiaChi_NguoiDung(req,res){
                const IDND = req.query.IDND;
                if(!IDND){
                    return res.json({
                        ThanhCong: false,
                        message: 'Vui lòng kiểm tra lại dữ liệu!'
                    });
                }
                const kiemtra = await adminModel.LayTT_ID(IDND);
                if(!kiemtra){
                    return res.json({
                        ThanhCong: false,
                        message: 'Không tìm thấy thông tin người dùng!'
                    });
                }
                try {
                    const ketqua = await adminModel.LayDiaChiMacDinh(IDND);
                    if(ketqua.ThanhCong){
                        return res.json({
                            ThanhCong: true,
                            DuLieu: ketqua.DuLieu
                        });
                    }else{
                        return res.json({
                            ThanhCong: false,
                            message: ketqua.message
                        });
                    }
                } catch (error) {
                    return res.json({
                        ThanhCong: false,
                        message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
                    });
                }
            }
            static async ChinhSuaDiaChi_NguoiDung(req,res){
                const { DiaChi, IDND } = req.body;
                Promise.all([
                    body('DiaChi')
                        .notEmpty()
                        .withMessage('Địa chỉ không được bỏ trống!')
                        .isLength({ max: 255 })
                        .withMessage('Địa chỉ vượt quá ký tự cho phép!')
                        .run(req),
                    body('IDND')
                        .notEmpty()
                        .withMessage('ID người dùng không được bỏ trống!')
                        .isLength({ max: 255 })
                        .withMessage('ID người dùng vượt quá ký tự cho phép!')
                        .run(req)
                ]).then(() => {
                    const errors = validationResult(req);
                    if (!errors.isEmpty()) {
                        return res.json({
                            validation: true,
                            errors: errors.array() 
                        });
                    }
                }).catch(err => {
                    console.error('Lỗi trong quá trình xác thực:', err);
                    return res.json({
                        ThanhCong: false,
                        message:'Không thể kết nối đến hệ thống, Vui lòng thử lại sau!'
                    });
                }
                );
                if (!DiaChi || !IDND) {
                    return res.json({ 
                        ThanhCong: false, 
                        message: 'Vui lòng kiểm tra lại dữ liệu!' 
                    });
                }
                const kiemtra = await adminModel.LayTT_ID(IDND);
                if(!kiemtra){
                    return res.json({
                        ThanhCong: false,
                        message: 'Không tìm thấy thông tin người dùng!'
                    });
                }
                try {
                    const ketqua = await adminModel.ChinhSuaDiaChi_NguoiDung(DiaChi, IDND);
                    if(ketqua){
                        return res.json({
                            ThanhCong: true,
                            message: 'Cập nhật địa chỉ thành công!'
                        });
                    }else{
                        return res.json({
                            ThanhCong: false,
                            message: 'Cập nhật địa chỉ thất bại, vui lòng thử lại sau!'
                        });
                    }
                } catch (error) {
                    return res.json({
                        ThanhCong: false,
                        message: 'Có lỗi xảy ra, vui lòng thử lại sau!'
                    });
                }
            }
}