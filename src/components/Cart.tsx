/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { CartItem } from "../types";
import { X, Plus, Minus, Trash2, ArrowRight, ShoppingBag } from "lucide-react";

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onGoToCheckout: () => void;
}

export default function Cart({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onGoToCheckout,
}: CartProps) {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 350.00;
  const missingForFreeShipping = freeShippingThreshold - subtotal;
  const progressPercent = Math.min((subtotal / freeShippingThreshold) * 100, 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop Area with dark low opaque background */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xs" onClick={onClose}></div>

      {/* Slide-out Sidebar - Completely flat geometric design, no rounded corners */}
      <div
        className="relative bg-white w-full max-w-md h-full flex flex-col justify-between shadow-none border-l border-black z-10 animate-in slide-in-from-right duration-300"
        id="shopping-cart-drawer"
      >
        {/* Header Drawer */}
        <div className="px-6 py-5 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-black" />
            <h3 className="font-serif text-2xl font-bold text-black">Sua Sacola</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 border border-black hover:bg-black hover:text-white transition-all cursor-pointer"
            id="close-cart-btn"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Shipping Progress Indicator */}
        {cartItems.length > 0 && (
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            {missingForFreeShipping > 0 ? (
              <p className="font-sans text-xs text-gray-600 mb-2">
                Adicione mais <span className="font-bold text-black">R$ {missingForFreeShipping.toFixed(2)}</span> para ter <span className="font-bold text-black">frete grátis clínico</span>.
              </p>
            ) : (
              <p className="font-sans text-xs text-black font-semibold flex items-center gap-1.5 mb-2">
                ✓ Parabéns! Sua entrega clínica expressa será <span className="underline">gratuita</span>.
              </p>
            )}
            <div className="w-full bg-gray-200 h-1.5 rounded-none overflow-hidden">
              <div
                className="bg-black h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Scrollable Cart items list */}
        <div className="flex-grow p-6 overflow-y-auto space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-4">
              <span className="text-gray-300 text-5xl font-serif">ø</span>
              <p className="font-serif text-lg text-gray-400 italic">Sua sacola está vazia.</p>
              <button
                onClick={onClose}
                className="bg-black text-white px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none hover:bg-gray-800 transition-all cursor-pointer"
              >
                Explorar Catálogo
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="flex items-start gap-4 pb-6 border-b border-gray-100"
                id={`cart-item-${item.product.id}`}
              >
                {/* Product Shot */}
                <div className="w-20 h-20 bg-white border border-gray-200 shrink-0 overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full object-contain grayscale-[10%]"
                  />
                </div>

                {/* Meta details */}
                <div className="flex-grow flex flex-col">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-serif text-md font-bold text-black leading-tight">
                      {item.product.name}
                    </h4>
                    <span className="font-sans text-xs font-bold text-black shrink-0">
                      R$ {(item.product.price * item.quantity).toFixed(2)}
                    </span>
                  </div>

                  <p className="font-sans text-[10px] uppercase tracking-wider text-gray-400 mt-1">
                    {item.product.tagline} ({item.product.volume})
                  </p>

                  {/* Quantity and removal block */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-black h-7">
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                        className="px-2 hover:bg-gray-100 text-black cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-sans text-xs font-bold text-black px-2 select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                        className="px-2 hover:bg-gray-100 text-black cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="text-gray-400 hover:text-black transition-colors"
                      title="Excluir item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer drawer with subtotal details */}
        {cartItems.length > 0 && (
          <div className="p-6 bg-[#fcfcfc] border-t border-gray-200">
            {/* Breakdowns */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between items-center text-gray-500 font-sans text-xs">
                <span>Subtotal</span>
                <span>R$ {subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 font-sans text-xs">
                <span>Frete Estimado</span>
                <span className={subtotal >= freeShippingThreshold ? "text-black underline font-bold" : ""}>
                  {subtotal >= freeShippingThreshold ? "Grátis" : "R$ 15,00"}
                </span>
              </div>
              <div className="flex justify-between items-center text-black font-sans text-sm font-bold border-t border-gray-100 pt-2 mt-2">
                <span className="uppercase tracking-wider">Total Estimado</span>
                <span>R$ {(subtotal + (subtotal >= freeShippingThreshold ? 0 : 15.00)).toFixed(2)}</span>
              </div>
            </div>

            {/* Stark CTA */}
            <button
              onClick={() => {
                onClose();
                onGoToCheckout();
              }}
              className="w-full bg-black text-white py-4 font-sans text-xs font-bold uppercase tracking-widest rounded-none border border-black hover:bg-white hover:text-black transition-all flex items-center justify-center gap-2 cursor-pointer"
              id="goto-checkout-drawer-btn"
            >
              <span>Proceder para Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
