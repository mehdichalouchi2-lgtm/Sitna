import React, { useState } from 'react';
import { models } from './data/models';
import { WebsiteModel, CategoryId } from './types';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CategoryNav } from './components/CategoryNav';
import { ModelGrid } from './components/ModelGrid';
import { LiveModelPreviewModal } from './components/LiveModelPreviewModal';
import { AIAdvisorModal } from './components/AIAdvisorModal';
import { PricingCalculator } from './components/PricingCalculator';
import { Testimonials } from './components/Testimonials';
import { OrderModal } from './components/OrderModal';
import { Footer } from './components/Footer';

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<CategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modals state
  const [previewModel, setPreviewModel] = useState<WebsiteModel | null>(null);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [orderModel, setOrderModel] = useState<WebsiteModel | null>(null);
  const [aiAdvisorOpen, setAiAdvisorOpen] = useState(false);

  const handleSelectCategory = (catId: CategoryId | 'all') => {
    setSelectedCategoryId(catId);
    const el = document.getElementById('models-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = (query: string, categoryId?: CategoryId) => {
    setSearchQuery(query);
    if (categoryId) {
      setSelectedCategoryId(categoryId);
    }
  };

  const handleOpenOrder = (model?: WebsiteModel | null) => {
    if (model) {
      setOrderModel(model);
    } else {
      setOrderModel(null);
    }
    setOrderModalOpen(true);
  };

  const handleNavigateToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 antialiased selection:bg-purple-600 selection:text-white dir-rtl" dir="rtl">
      
      {/* Top Header */}
      <Header
        onOpenOrderModal={() => handleOpenOrder(null)}
        onOpenAIAdvisor={() => setAiAdvisorOpen(true)}
        onNavigateToSection={handleNavigateToSection}
      />

      {/* Hero Section */}
      <Hero
        onSearch={handleSearch}
        onOpenOrderModal={() => handleOpenOrder(null)}
        onOpenAIAdvisor={() => setAiAdvisorOpen(true)}
        onSelectCategory={handleSelectCategory}
      />

      {/* Category Navigation Bar */}
      <CategoryNav
        selectedCategoryId={selectedCategoryId}
        onSelectCategory={handleSelectCategory}
      />

      {/* Main Website Models Grid Showcase (25 Models) */}
      <ModelGrid
        models={models}
        selectedCategoryId={selectedCategoryId}
        searchQuery={searchQuery}
        onSelectCategory={handleSelectCategory}
        onSearchChange={setSearchQuery}
        onPreviewModel={(m) => setPreviewModel(m)}
        onOrderModel={(m) => handleOpenOrder(m)}
        onOpenAIAdvisor={() => setAiAdvisorOpen(true)}
      />

      {/* Interactive Pricing & Cost Calculator */}
      <PricingCalculator
        onOpenOrderModal={() => handleOpenOrder(null)}
      />

      {/* Client Testimonials */}
      <Testimonials />

      {/* Footer */}
      <Footer
        onNavigateToSection={handleNavigateToSection}
        onOpenOrderModal={() => handleOpenOrder(null)}
      />

      {/* Modals & Overlays */}
      <LiveModelPreviewModal
        model={previewModel}
        onClose={() => setPreviewModel(null)}
        onOrder={(m) => {
          setPreviewModel(null);
          handleOpenOrder(m);
        }}
      />

      <AIAdvisorModal
        isOpen={aiAdvisorOpen}
        models={models}
        onClose={() => setAiAdvisorOpen(false)}
        onSelectModel={(m) => {
          setPreviewModel(m);
        }}
      />

      <OrderModal
        isOpen={orderModalOpen}
        selectedModel={orderModel}
        models={models}
        onClose={() => setOrderModalOpen(false)}
      />

    </div>
  );
}
