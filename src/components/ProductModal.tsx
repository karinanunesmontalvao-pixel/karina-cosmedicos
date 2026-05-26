/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Product } from "../types";
import { X, Plus, Minus, Check, Shield } from "lucide-react";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"desc" | "benefits" | "formula" | "usage">("desc");
  const [isAdded, setIsAdded] = useState<boolean>(false);

  if (!product) return null;

  const handleMinusQty = () => {
    if (quantity > 1) setQuantity(quantity - 1);
  };

  const handlePlusQty = () => {
    setQuantity(quantity + 1);
  };

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
      {/* Outer Click Close Backdrop Area */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Main Modal Container - Flat architectural canvas, no shadow */}
      <div
        className="relative bg-white w-full max-w-4xl border border-black rounded-none overflow-hidden max-h-[90vh] flex flex-col md:flex-row z-10"
        id="product-detail-modal"
      >
        {/* Close Button Top-Right Corner */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white border border-black hover:bg-black hover:text-white transition-all cursor-pointer"
          aria-label="Fechar modal"
          id="close-modal-btn"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Side: Product Shot */}
        <div className="w-full md:w-5/12 bg-white relative flex items-center justify-center p-8 border-r border-[#eeeeee]">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[320px] md:max-h-[420px] object-contain grayscale-[10%]"
          />
          <span className="absolute bottom-4 left-4 bg-black text-white font-sans text-xs font-bold uppercase tracking-widest px-3 py-1.5">
            {product.volume}
          </span>
        </div>

        {/* Right Side: Detailed Scientific Profile */}
        <div className="w-full md:w-7/12 p-8 overflow-y-auto flex flex-col justify-between max-h-[90vh] md:max-h-[600px]">
          <div>
            {/* Header Identity */}
            <div className="border-b border-gray-100 pb-4 mb-4">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
                Kary Cosméticos // {product.category}
              </span>
              <h2 className="font-serif text-3xl font-bold text-black tracking-tight mt-1">
                {product.name}
              </h2>
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-gray-500 mt-1">
                {product.tagline}
              </p>
              <p className="font-sans text-xl font-bold text-black mt-2">
                R$ {product.price.toFixed(2)}
              </p>
            </div>

            {/* Scientific Navigation Tabs */}
            <div className="flex border-b border-gray-200 mb-6">
              {[
                { id: "desc", label: "Fórmula" },
                { id: "benefits", label: "Resultados / Benefícios" },
                { id: "formula", label: "Composição Química" },
                { id: "usage", label: "Modo de Uso" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex-1 py-2 text-center font-sans text-[10px] font-bold uppercase tracking-widest border-b-2 cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? "border-black text-black font-semibold"
                      : "border-transparent text-gray-400 hover:text-black"
                  }`}
                  id={`tab-trigger-${tab.id}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[160px] pb-6">
              {activeTab === "desc" && (
                <div className="space-y-3">
                  <p className="font-sans text-sm text-gray-600 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="bg-[#fcfcfc] border border-gray-100 p-4 flex gap-3 items-center">
                    <Shield className="w-5 h-5 text-black shrink-0" />
                    <p className="font-sans text-[11px] text-gray-500 leading-relaxed">
                      Livre de fragrâncias sintéticas, ftalatos e corantes. Testado dermatologicamente em ensaios de absorção controlada.
                    </p>
                  </div>
                </div>
              )}

              {activeTab === "benefits" && (
                <ul className="space-y-2">
                  {product.benefits.map((benefit, i) => (
                    <li key={i} className="flex gap-2.5 items-start">
                      <span className="font-sans text-xs font-bold text-black mt-0.5">[{i + 1}]</span>
                      <span className="font-sans text-sm text-gray-600 leading-relaxed">{benefit}</span>
                    </li>
                  ))}
                </ul>
              )}

              {activeTab === "formula" && (
                <div className="space-y-2">
                  <p className="font-sans text-xs font-bold uppercase tracking-widest text-gray-400">Ingredientes Ativos & Solventes</p>
                  <p className="font-mono text-xs text-gray-600 leading-relaxed bg-gray-50 p-4 border border-gray-100">
                    {product.ingredients}
                  </p>
                </div>
              )}

              {activeTab === "usage" && (
                <div className="space-y-4">
                  <p className="font-sans text-sm text-gray-600 leading-relaxed">
                    {product.howToUse}
                  </p>
                  <div className="border-l border-black pl-3 py-1">
                    <p className="font-sans text-[11px] font-bold uppercase tracking-wider text-black">Alergias & Reações</p>
                    <p className="font-sans text-xs text-gray-500">Suspenda o uso se notar irritação crônica e limpe com água abundante.</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Add to Bag and Quantity Controls */}
          <div className="border-t border-gray-200 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div className="flex items-center justify-between sm:justify-start gap-4">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">Quantidade</span>
              <div className="flex items-center border border-black">
                <button
                  onClick={handleMinusQty}
                  className="px-3 py-2 hover:bg-gray-100 text-black cursor-pointer transition-colors"
                  id="modal-qty-minus"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-sans text-sm font-bold text-black px-4 select-none">
                  {quantity}
                </span>
                <button
                  onClick={handlePlusQty}
                  className="px-3 py-2 hover:bg-gray-100 text-black cursor-pointer transition-colors"
                  id="modal-qty-plus"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <button
              onClick={handleAddToCart}
              className={`flex-grow sm:flex-grow-0 sm:px-12 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none border transition-all cursor-pointer flex items-center justify-center gap-2 ${
                isAdded
                  ? "bg-black hover:bg-black text-white border-black"
                  : "bg-black text-white border-black hover:bg-white hover:text-black"
              }`}
              id="modal-add-to-cart-btn"
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Sacola Atualizada</span>
                </>
              ) : (
                <span>Adicionar à Sacola</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
