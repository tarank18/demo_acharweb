import { useState } from 'react';
import type { Product } from './data/products';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SectionDivider } from './components/BrandGraphics';
import { BrandIntroSection } from './components/BrandIntroSection';
import { ProductCollectionSection } from './components/ProductCollectionSection';
import { OurStorySection } from './components/OurStorySection';
import { SocialGallerySection } from './components/SocialGallerySection';
import { Footer } from './components/Footer';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { ProductDetailModal } from './components/ProductDetailModal';

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen flex flex-col bg-[#F2E8D5] text-[#173D2D]">
      <Navbar />

      <main className="flex-1">
        <HeroSection />
        <SectionDivider variant="light-to-dark" />
        <BrandIntroSection />
        <SectionDivider variant="dark-to-light" />
        <ProductCollectionSection onSelectProduct={setSelectedProduct} />
        <OurStorySection />
        <SocialGallerySection onSelectProduct={setSelectedProduct} />
      </main>

      <Footer />
      <FloatingWhatsAppButton />

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}
