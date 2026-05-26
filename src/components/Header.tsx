/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShoppingBag, Sparkles, Contrast } from "lucide-react";

interface HeaderProps {
  currentView: "catalogo" | "diagnostico" | "sobre" | "checkout";
  setView: (view: "catalogo" | "diagnostico" | "sobre" | "checkout") => void;
  cartCount: number;
  openCart: () => void;
  isHighContrast: boolean;
  onToggleHighContrast: () => void;
}

export default function Header({
  currentView,
  setView,
  cartCount,
  openCart,
  isHighContrast,
  onToggleHighContrast,
}: HeaderProps) {
  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40 transition-all duration-300">
      {/* Dynamic Required Gray Logo Brand Anchor Container */}
      <div className="w-full bg-[#f2f2f2] py-4 px-4 border-b border-gray-200 flex justify-center items-center">
        <button
          onClick={() => setView("catalogo")}
          className="text-center font-serif text-3xl font-bold tracking-widest text-[#000000] focus:outline-none cursor-pointer select-none hover:opacity-80 transition-opacity"
          id="brand-logo-anchor"
        >
          KARY COSMÉTICOS
        </button>
      </div>

      {/* Main Navigation Sub-Bar */}
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Left Links in Hanken Grotesk labels-caps style */}
        <nav className="flex items-center space-x-8">
          <button
            onClick={() => setView("catalogo")}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors pb-1 border-b-2 ${
              currentView === "catalogo"
                ? "border-[#000000] text-[#000000]"
                : "border-transparent text-gray-500 hover:text-[#000000]"
            }`}
            id="nav-catalogo-btn"
          >
            Catálogo
          </button>

          <button
            onClick={() => setView("diagnostico")}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1.5 transition-colors pb-1 border-b-2 ${
              currentView === "diagnostico"
                ? "border-[#000000] text-[#000000]"
                : "border-transparent text-gray-500 hover:text-[#000000]"
            }`}
            id="nav-diagnostico-btn"
          >
            <Sparkles className="w-3.5 h-3.5 text-black" />
            Rotina AI
          </button>

          <button
            onClick={() => setView("sobre")}
            className={`font-sans text-xs font-bold uppercase tracking-widest cursor-pointer flex items-center gap-1.5 transition-colors pb-1 border-b-2 ${
              currentView === "sobre"
                ? "border-[#000000] text-[#000000]"
                : "border-transparent text-gray-500 hover:text-[#000000]"
            }`}
            id="nav-sobre-btn"
          >
            Sobre Nós
          </button>
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          <button
            onClick={onToggleHighContrast}
            className="flex items-center gap-1.5 p-2 text-[#000000] hover:opacity-75 transition-opacity focus:outline-none border-0 text-xs font-sans font-bold uppercase tracking-widest cursor-pointer"
            title={isHighContrast ? "Desativar Alto Contraste" : "Ativar Alto Contraste"}
            aria-label="Alternar alto contraste"
            id="contrast-toggle-btn"
          >
            <Contrast className={`w-4 h-4 stroke-[1.8] ${isHighContrast ? "rotate-180" : ""} transition-transform duration-300`} />
            <span className="hidden sm:inline text-[11px]">Contraste</span>
          </button>

          <button
            onClick={openCart}
            className="relative p-2 text-[#000000] hover:opacity-75 transition-opacity focus:outline-none"
            aria-label="Ver sacola"
            id="bag-trigger-btn"
          >
            <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-black text-white text-[9px] font-sans font-bold w-4 h-4 flex items-center justify-center rounded-none border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
