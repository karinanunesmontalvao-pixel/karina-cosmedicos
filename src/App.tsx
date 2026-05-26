/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Catalog from "./components/Catalog";
import ProductModal from "./components/ProductModal";
import Cart from "./components/Cart";
import SkincareQuiz from "./components/SkincareQuiz";
import Checkout from "./components/Checkout";
import About from "./components/About";
import Footer from "./components/Footer";
import { Product, CartItem } from "./types";

export default function App() {
  const [currentView, setView] = useState<"catalogo" | "diagnostico" | "sobre" | "checkout">("catalogo");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("high-contrast") === "true";
    }
    return false;
  });

  useEffect(() => {
    if (isHighContrast) {
      document.body.classList.add("high-contrast");
    } else {
      document.body.classList.remove("high-contrast");
    }
    localStorage.setItem("high-contrast", String(isHighContrast));
  }, [isHighContrast]);

  // Cart Management
  const handleAddToCart = (product: Product, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex((item) => item.product.id === product.id);
      if (existingIndex > -1) {
        const nextItems = [...prevItems];
        nextItems[existingIndex] = {
          ...nextItems[existingIndex],
          quantity: nextItems[existingIndex].quantity + quantity,
        };
        return nextItems;
      } else {
        return [...prevItems, { product, quantity }];
      }
    });
  };

  const handleUpdateQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#f9f9f9] flex flex-col justify-between selection:bg-black selection:text-white" id="kary-app-root">
      <div>
        {/* Core Header Navigation */}
        <Header
          currentView={currentView}
          setView={(v) => {
            setView(v);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          cartCount={totalCartCount}
          openCart={() => setIsCartOpen(true)}
          isHighContrast={isHighContrast}
          onToggleHighContrast={() => setIsHighContrast((prev) => !prev)}
        />

        {/* Dynamic Views Switcher */}
        <main className="w-full">
          {currentView === "catalogo" && (
            <Catalog
              onSelectProduct={setSelectedProduct}
              onAddToCart={handleAddToCart}
              onGoToDiagnostic={() => {
                setView("diagnostico");
                window.scrollTo({ top: 0 });
              }}
            />
          )}

          {currentView === "diagnostico" && (
            <SkincareQuiz
              onAddToCart={handleAddToCart}
              onSelectProduct={setSelectedProduct}
            />
          )}

          {currentView === "sobre" && <About />}

          {currentView === "checkout" && (
            <Checkout
              cartItems={cartItems}
              onClearCart={handleClearCart}
              onGoBack={() => {
                setView("catalogo");
                window.scrollTo({ top: 0 });
              }}
            />
          )}
        </main>
      </div>

      {/* Persistent Beautiful Clinical Footer */}
      <Footer />

      {/* Side Slide-out Shopping Bag Drawer overlay */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onGoToCheckout={() => setView("checkout")}
      />

      {/* Double Column Product Detail Specification view Overlay */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
}
