import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { RoasteryProvider } from './state/RoasteryContext';
import { Header } from './components/common/Header';
import { BottomNav } from './components/common/BottomNav';
import { ToastHost } from './components/common/ToastHost';
import { HomePage } from './pages/customer/HomePage';
import { CatalogPage } from './pages/customer/CatalogPage';
import { CartPage } from './pages/customer/CartPage';
import { CheckoutPage } from './pages/customer/CheckoutPage';
import { OrderHistoryPage } from './pages/customer/OrderHistoryPage';
import { AccountPage } from './pages/customer/AccountPage';
import { QrMenuPage } from './pages/customer/QrMenuPage';
import { AdminGuard } from './components/admin/AdminGuard';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminAddProductPage } from './pages/admin/AdminAddProductPage';

function CustomerShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF7F4] text-[#3E2723]">
      <Header mode="customer" />
      <main>{children}</main>
      <BottomNav mode="customer" />
    </div>
  );
}

function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAF7F4] text-[#3E2723]">
      <Header mode="admin" />
      <main>
        <AdminGuard>{children}</AdminGuard>
      </main>
      <BottomNav mode="admin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <RoasteryProvider>
        <ToastHost />
        <Routes>
          {/* Customer Routes */}
          <Route
            path="/"
            element={
              <CustomerShell>
                <HomePage />
              </CustomerShell>
            }
          />
          <Route
            path="/katalog"
            element={
              <CustomerShell>
                <CatalogPage />
              </CustomerShell>
            }
          />
          <Route
            path="/keranjang"
            element={
              <CustomerShell>
                <CartPage />
              </CustomerShell>
            }
          />
          <Route
            path="/checkout"
            element={
              <CustomerShell>
                <CheckoutPage />
              </CustomerShell>
            }
          />
          <Route
            path="/riwayat"
            element={
              <CustomerShell>
                <OrderHistoryPage />
              </CustomerShell>
            }
          />
          <Route
            path="/akun"
            element={
              <CustomerShell>
                <AccountPage />
              </CustomerShell>
            }
          />
          <Route path="/menu" element={<QrMenuPage />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route
            path="/admin/pesanan"
            element={
              <AdminShell>
                <AdminOrdersPage />
              </AdminShell>
            }
          />
          <Route
            path="/admin/produk"
            element={
              <AdminShell>
                <AdminProductsPage />
              </AdminShell>
            }
          />
          <Route
            path="/admin/tambah"
            element={
              <AdminShell>
                <AdminAddProductPage />
              </AdminShell>
            }
          />
          <Route path="/admin" element={<Navigate to="/admin/pesanan" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </RoasteryProvider>
    </BrowserRouter>
  );
}
