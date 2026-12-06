import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import useQuanLiDangNhap from '../hook/KiemTraDangNhap';

const ProtectedRoutes = () => {
    const [status, setStatus] = useState({ isLoading: true, isAdmin: false });
    const { KiemTraDangNhap } = useQuanLiDangNhap();
    useEffect(() => {
        let isMounted = true;
        const checkAuth = async () => {
            try {
                const res = await KiemTraDangNhap(1);
                if (!isMounted) return;
                const loaind = res?.DuLieu?.LOAIND ?? res?.LOAIND;
                const isAdmin = res?.ThanhCong && loaind === 1;
                setStatus({ isLoading: false, isAdmin: isAdmin });
            } catch (err) {
                if (isMounted) setStatus({ isLoading: false, isAdmin: false });
            }
        };
        checkAuth();
        return () => { isMounted = false; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    if (status.isLoading) return <div className="flex items-center justify-center h-screen"><p className="text-gray-500 font-medium">Đang tải trang...</p></div>;
    if (status.isAdmin) return <Navigate to="/admin" replace />;
    return <Outlet />;
};

export default ProtectedRoutes;