import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { ProductDetailPage } from './pages/ProductDetailPage/ProductDetailPage';
import { ProductListingPage } from './pages/ProductListingPage/ProductListingPage';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<ProductListingPage />} />
          <Route path="/product/:id" element={<ProductDetailPage />} />
        </Routes>
      </main>
      <CartDrawer />
    </>
  );
}
