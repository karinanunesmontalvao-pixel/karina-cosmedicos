/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Check, Shield, Award, Droplet } from "lucide-react";

export default function About() {
  return (
    <div className="w-full bg-[#f9f9f9] py-16 px-6">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Section 1: Split banner */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Narrative */}
          <div className="space-y-6">
            <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-gray-400 block">
              Manifesto // Kary Cosméticos
            </span>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold text-black tracking-tight leading-tight">
              A ciência que respeita o ecossistema da sua pele.
            </h2>
            <p className="font-sans text-base text-gray-600 leading-relaxed">
              Fundada sob a premissa de que a beleza atemporal não necessita de complexidade vazia, a Kary Cosméticos une a pureza biológica do fitoesqualano e a biotecnologia dos peptídeos na sua mais alta concentração eficaz.
            </p>
            <p className="font-sans text-sm text-gray-500 leading-relaxed">
              Nossas fórmulas são concebidas em laboratórios de vanguarda sob rígidos padrões dermatológicos de absorção transepidérmica. Desenvolvemos produtos com embalagens em vidro âmbar reciclável e 100% livres de toxinas, parabenos, silicones insolúveis e fragrâncias artificiais.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="border-l border-black pl-4">
                <span className="font-serif text-2xl font-bold text-black">100%</span>
                <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-gray-400">Fórmulas Veganas</p>
              </div>
              <div className="border-l border-black pl-4">
                <span className="font-serif text-2xl font-bold text-black">0%</span>
                <p className="font-sans text-[10px] uppercase font-bold tracking-widest text-gray-400">Fragrância Sintética</p>
              </div>
            </div>
          </div>

          {/* Graphic Side */}
          <div className="aspect-[4/3] bg-gray-100 overflow-hidden border border-gray-200">
            <img
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=600&auto=format&fit=crop"
              alt="Aesthetic skincare clinical setup Kary Cosméticos"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover grayscale-[15%] hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </div>

        {/* Section 2: Core Values Grid */}
        <div className="border-t border-gray-200 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block">
              Inovação Transparente
            </span>
            <h3 className="font-serif text-3xl font-bold text-black">
              Nossos Pilares de Desenvolvimento
            </h3>
            <p className="font-sans text-sm text-gray-600">
              Desenvolvemos produtos com embasamento científico, focando apenas no essencial para atingir regeneração celular perceptível.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="bg-white border border-gray-200 p-8 rounded-none flex flex-col justify-between min-h-[220px]">
              <Droplet className="w-8 h-8 text-black" />
              <div className="mt-8 space-y-2">
                <h4 className="font-serif text-lg font-bold text-black">Alta Afinidade Celular</h4>
                <p className="font-sans text-xs text-gray-500 leading-relaxed">
                  Utilizamos bases vegetais biocompatíveis como o Fitoesqualano, que mimetizam os lipídios naturais da derme, facilitando absorção sem pesar.
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="bg-white border border-gray-200 p-8 rounded-none flex flex-col justify-between min-h-[220px]">
              <Shield className="w-8 h-8 text-black" />
              <div className="mt-8 space-y-2">
                <h4 className="font-serif text-lg font-bold text-black">Preservação da Barreira</h4>
                <p className="font-sans text-xs text-gray-500 leading-relaxed">
                  Nossos tratamentos ativos (como retinol e tônico BHA) são sempre balanceados com ceramidas e pantenol para evitar reações irritativas e efeito rebote.
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="bg-white border border-gray-200 p-8 rounded-none flex flex-col justify-between min-h-[220px]">
              <Award className="w-8 h-8 text-black" />
              <div className="mt-8 space-y-2">
                <h4 className="font-serif text-lg font-bold text-black font-semibold">Consumo Consciente</h4>
                <p className="font-sans text-xs text-gray-500 leading-relaxed">
                  Evitamos o consumismo cosmético desordenado. Poucos produtos altamente eficazes entregam melhores resultados do que rotinas extensas e saturantes.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Clean scientific checklist */}
        <div className="bg-black text-white p-8 sm:p-12 gap-8 grid grid-cols-1 md:grid-cols-2 rounded-none">
          <div className="space-y-4">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
              Compromisso Puro
            </span>
            <h4 className="font-serif text-2xl font-bold">Banimos mais de 1.400 ingredientes suspeitos.</h4>
            <p className="font-sans text-xs text-gray-300 leading-relaxed">
              Alinhados à regulamentação europeia de vigilância dermatológica, excluímos de nosso catálogo qualquer insumo que apresente potenciais de alergia de contato ou disfunção biológica.
            </p>
          </div>

          <div className="space-y-3 flex flex-col justify-center">
            {[
              "Livre de parabenos e fenoxietanol agressivo",
              "Sem corantes e fragrâncias artificiais mascaradas",
              "Frascos de vidro âmbar de alta resiliência UV",
              "Ingredientes clinicamente validados em proporções reais"
            ].map((item, index) => (
              <div key={index} className="flex gap-2.5 items-center font-sans text-xs">
                <div className="w-4 h-4 rounded-none bg-white text-black flex items-center justify-center font-bold text-[10px]">
                  ✓
                </div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
