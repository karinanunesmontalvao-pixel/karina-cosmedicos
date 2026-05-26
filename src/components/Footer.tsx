/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { ShieldAlert, HelpCircle, Truck, PackageCheck } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full bg-[#eeeeee] border-t border-gray-200 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Core clinical features bar banner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-12 mb-12 border-b border-gray-300">
          <div className="flex gap-3 items-start">
            <PackageCheck className="w-5 h-5 text-black shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-black">Envios Seguros</p>
              <p className="font-sans text-xs text-gray-500 mt-1">Garantia de integridade com embalagem de amortecimento térmico.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <Truck className="w-5 h-5 text-black shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-black">Frete Clínico Express</p>
              <p className="font-sans text-xs text-gray-500 mt-1">Grátis para todo o território nacional nas compras superiores a R$ 350.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <ShieldAlert className="w-5 h-5 text-black shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-black">Rigor Antialérgico</p>
              <p className="font-sans text-xs text-gray-500 mt-1">Formulados exclusivamente para reduzir reações de contato em dermes sensíveis.</p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <HelpCircle className="w-5 h-5 text-black shrink-0 mt-0.5" />
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-wider text-black">Suporte Dermatológico</p>
              <p className="font-sans text-xs text-gray-500 mt-1">Dúvidas sobre sinergias de ácidos ou ativos? Contate sac@kary.com.br</p>
            </div>
          </div>
        </div>

        {/* Traditional Footer link structures */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Section Brand Descriptor */}
          <div className="space-y-4 md:col-span-2">
            <span className="font-serif text-xl font-bold tracking-widest text-[#000000]">KARY COSMÉTICOS</span>
            <p className="font-sans text-xs text-gray-500 leading-relaxed max-w-sm">
              Inovação molecular pura projetada sob medida para respeitar a integridade biológica da derme. Rigor dermatológico, formulações limpas e estética conceitual atemporal.
            </p>
          </div>

          {/* Section Links 1 */}
          <div className="space-y-3">
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">Atendimento Clínico</p>
            <ul className="space-y-1.5 font-sans text-xs text-gray-600">
              <li><a href="#catalogo" className="hover:text-black">Catálogo Completo</a></li>
              <li><a href="#diagnostico" className="hover:text-black">Diagnóstico AI de Skincare</a></li>
              <li><a href="#sobre" className="hover:text-[#000000]">Nossa Filosofia Científica</a></li>
              <li><a href="#sac" className="hover:text-black">Fale Conosco (SAC)</a></li>
            </ul>
          </div>

          {/* Section Links 2 */}
          <div className="space-y-3">
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">Canal de Segurança</p>
            <ul className="space-y-1.5 font-sans text-xs text-gray-600">
              <li><span className="cursor-help hover:text-black">Rastrear Pacote</span></li>
              <li><span className="cursor-help hover:text-black">Política de Sensibilizações</span></li>
              <li><span className="cursor-help hover:text-black">Termos de Uso Digital</span></li>
              <li><span className="cursor-help hover:text-black">Privacidade Algorítmica</span></li>
            </ul>
          </div>
        </div>

        {/* Copyright claims */}
        <div className="border-t border-gray-300 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-[10px] uppercase font-bold tracking-widest text-gray-400">
          <span>© {new Date().getFullYear()} KARY COSMÉTICOS LTDA. Todos os direitos reservados.</span>
          <span>Inscrição CRF/SP - 54.210 • CNPJ 12.345.678/0001-90</span>
        </div>

      </div>
    </footer>
  );
}
