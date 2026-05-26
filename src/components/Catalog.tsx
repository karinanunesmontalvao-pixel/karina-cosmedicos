/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PRODUCTS } from "../data/products";
import { Product } from "../types";
import { Eye, ArrowRight, Check } from "lucide-react";

interface CatalogProps {
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onGoToDiagnostic: () => void;
}

type CategoryFilter = "Todos" | "Séruns" | "Hidratantes" | "Tônicos" | "Óleos" | "Protetores";
type SkinFilter = "Todos" | "Seca" | "Oleosa" | "Mista" | "Sensível";

export default function Catalog({ onSelectProduct, onAddToCart, onGoToDiagnostic }: CatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("Todos");
  const [selectedSkinType, setSelectedSkinType] = useState<SkinFilter>("Todos");
  const [addedProductId, setAddedProductId] = useState<string | null>(null);

  const categories: CategoryFilter[] = ["Todos", "Séruns", "Hidratantes", "Tônicos", "Óleos", "Protetores"];
  const skinTypes: SkinFilter[] = ["Todos", "Seca", "Oleosa", "Mista", "Sensível"];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
    const matchesSkinType =
      selectedSkinType === "Todos" ||
      product.skinTypes.includes(selectedSkinType as any) ||
      product.skinTypes.includes("Todos");
    return matchesCategory && matchesSkinType;
  });

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onAddToCart(product);
    setAddedProductId(product.id);
    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  return (
    <div className="w-full bg-[#f9f9f9] py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Aesthetic Clinical Hero Banner */}
        <div className="mb-16 border-l-2 border-black pl-8 py-4 max-w-3xl">
          <p className="font-sans text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">
            Alta Performance Dermatológica
          </p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-black font-semibold leading-tight tracking-tight mb-6">
            Rigor Científico.<br />Estética Atemporal.
          </h1>
          <p className="font-sans text-base text-gray-600 leading-relaxed max-w-xl mb-6">
            Desenvolvemos formulações clínicas puras para reestabelecer o ecossistema ideal da sua barreira cutânea. Sem corantes, sem parabenos, sem rodeios.
          </p>

          <button
            onClick={onGoToDiagnostic}
            className="group inline-flex items-center gap-3 bg-black text-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest rounded-none hover:bg-gray-800 transition-all cursor-pointer"
            id="catalog-quiz-banner-btn"
          >
            <span>Descubra Sua Fórmula AI</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* Filter Section - Completely Flat Geometric Layout */}
        <div className="border-t border-b border-gray-200 py-6 mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4">
            {/* Category selection */}
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Categoria
              </span>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 font-sans text-[11px] font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer border ${
                      selectedCategory === cat
                        ? "bg-black border-black text-white"
                        : "bg-white border-gray-200 text-gray-500 hover:border-black hover:text-black"
                    }`}
                    id={`filter-cat-${cat.toLowerCase()}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Skin type selection */}
            <div>
              <span className="font-sans text-[11px] font-bold uppercase tracking-wider text-gray-400 block mb-2">
                Tipo de Pele
              </span>
              <div className="flex flex-wrap gap-2">
                {skinTypes.map((skin) => (
                  <button
                    key={skin}
                    onClick={() => setSelectedSkinType(skin)}
                    className={`px-3 py-1.5 font-sans text-[11px] font-bold uppercase tracking-widest rounded-none transition-all cursor-pointer border ${
                      selectedSkinType === skin
                        ? "bg-black border-black text-white"
                        : "bg-white border-gray-200 text-gray-500 hover:border-black hover:text-black"
                    }`}
                    id={`filter-skin-${skin.toLowerCase()}`}
                  >
                    Pele {skin === "Todos" ? "Qualquer" : skin}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="text-right flex items-end justify-between md:justify-end md:flex-col gap-1">
            <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-gray-400 block">
              Resultados
            </span>
            <span className="font-serif text-xl font-bold text-black block">
              {filteredProducts.length} {filteredProducts.length === 1 ? "Produto" : "Produtos"}
            </span>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 border border-dashed border-gray-200 bg-white">
            <p className="font-serif text-lg text-gray-500 italic mb-4">Nenhum produto atômico encontrado para os filtros selecionados.</p>
            <button
              onClick={() => { setSelectedCategory("Todos"); setSelectedSkinType("Todos"); }}
              className="bg-black text-white px-5 py-2.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none hover:bg-gray-800 transition-all"
            >
              Resetar Filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-16 gap-x-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group flex flex-col justify-between cursor-pointer focus:outline-none"
                id={`product-card-${product.id}`}
              >
                {/* Image Container - Strictly sharp edges, no shadow */}
                <div className="relative aspect-[4/3] bg-white mb-6 overflow-hidden border border-gray-200 flex items-center justify-center p-6">
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="max-w-full max-h-full object-contain grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                  {/* Subtle hover icon indicator */}
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-white text-black text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-none border border-black flex items-center gap-2">
                      <Eye className="w-3.5 h-3.5" />
                      Visualizar
                    </span>
                  </div>

                  {/* Volume Label Badge */}
                  <span className="absolute bottom-3 left-3 bg-white text-black font-sans text-[9px] font-bold uppercase tracking-widest px-2 py-1 border border-black/10">
                    {product.volume}
                  </span>
                </div>

                {/* Info Text - Bottom Aligned */}
                <div className="flex flex-col flex-grow">
                  <div className="flex justify-between items-start gap-2 mb-1">
                    <p className="font-serif text-xl font-bold text-[#000000] tracking-tight group-hover:underline">
                      {product.name}
                    </p>
                    <span className="font-sans text-sm font-bold text-[#000000] whitespace-nowrap">
                      R$ {product.price.toFixed(2)}
                    </span>
                  </div>

                  <p className="font-sans text-[11px] font-bold uppercase tracking-wide text-gray-400 mb-2">
                    {product.tagline}
                  </p>

                  <p className="font-sans text-xs text-gray-500 leading-relaxed line-clamp-2 mb-4">
                    {product.description}
                  </p>

                  {/* Scientific Quick Info Block */}
                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-gray-400">
                      Recomendado para: {product.skinTypes.join(", ")}
                    </span>

                    <button
                      onClick={(e) => handleQuickAdd(e, product)}
                      className={`px-4 py-2 font-sans text-[10px] font-bold uppercase tracking-widest rounded-none border transition-all cursor-pointer ${
                        addedProductId === product.id
                          ? "bg-black text-white border-black flex items-center gap-1"
                          : "bg-white text-black border-black hover:bg-black hover:text-white"
                      }`}
                      id={`quick-add-${product.id}`}
                    >
                      {addedProductId === product.id ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Adicionado</span>
                        </>
                      ) : (
                        "Adicionar"
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
