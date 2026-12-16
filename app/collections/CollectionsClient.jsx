'use client';

import React, { useState } from 'react';
import Header from '../../src/components/Header';
import Catalog from '../../src/components/Catalog';
import Footer from '../../src/components/Footer';
import CartDrawer from '../../src/components/CartDrawer';
import SizeFabricGuideModal from '../../src/components/SizeFabricGuideModal';
import AnnouncementBar from '../../src/components/AnnouncementBar';
import { useCart } from '../../src/lib/cartStore';

export default function CollectionsClient({ initialPage = null, initialDepartment = 'all' }) {
  const [department, setDepartment] = useState(initialDepartment);
  const { cartItems, cartCount, cartTotal, isCartOpen, addItem, removeItem, clearCart, openCart, closeCart } = useCart();
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const handleCustomizeProduct = (product) => {
    window.location.href = `/customize?product=${encodeURIComponent(product.id)}`;
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: 'var(--lilac)' }}>
      <AnnouncementBar />
      <Header
        cartCount={cartCount}
        cartTotal={cartTotal}
        onOpenCart={openCart}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
        scrollToCustomizer={() => { window.location.href = '/customize'; }}
      />

      <main style={{ flex: 1 }}>
        <div style={{ background: 'linear-gradient(135deg, #182232 0%, #26354D 100%)', color: '#FFFFFF', padding: '56px 24px', textAlign: 'center' }}>
          <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <span className="badge-au" style={{ marginBottom: '14px' }}>
              COZY CUBS AUSTRALIA
            </span>
            <h1 style={{ fontSize: 'clamp(2.1rem, 4vw, 3.1rem)', fontWeight: 700, marginBottom: '14px', letterSpacing: '-0.02em', color: '#FFFFFF' }}>
              {department === 'bedding' ? 'Personalised doona cover sets' : 'Shop Cozy Cubs collections'}
            </h1>
            <p style={{ color: '#D5DCE8', fontSize: '1.05rem', lineHeight: 1.6 }}>
              {department === 'bedding' ? 'Choose a design, add a name and preview your set. Made to order in 3–4 weeks.' : 'Explore personalised bedding, gifts and everyday home essentials.'}
            </p>
          </div>
        </div>

        <Catalog
          externalDepartment={department}
          onDepartmentChange={setDepartment}
          onCustomizePattern={handleCustomizeProduct}
          onAddToCart={(item) => addItem(item, { openDrawer: true })}
          initialPage={initialPage}
        />
      </main>

      <Footer
        scrollToCustomizer={() => { window.location.href = '/customize'; }}
        onOpenSizeGuide={() => setSizeGuideOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={closeCart}
        cartItems={cartItems}
        onClearCart={clearCart}
        onRemoveItem={removeItem}
      />

      <SizeFabricGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
