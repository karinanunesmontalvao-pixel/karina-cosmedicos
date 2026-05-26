/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { QuizInput, QuizRecommendationResult, Product } from "../types";
import { PRODUCTS } from "../data/products";
import { Sparkles, ArrowRight, RefreshCw, Check, AlertCircle, Calendar, ShieldCheck, ShoppingBag } from "lucide-react";

interface SkincareQuizProps {
  onAddToCart: (product: Product, quantity: number) => void;
  onSelectProduct: (product: Product) => void;
}

export default function SkincareQuiz({ onAddToCart, onSelectProduct }: SkincareQuizProps) {
  // Survey steps setup
  const [step, setStep] = useState<number>(1);
  const [formData, setFormData] = useState<QuizInput>({
    name: "",
    skinType: "Mista",
    concerns: [],
    ageGroup: "25-35",
    climate: "Moderado",
  });

  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<QuizRecommendationResult | null>(null);
  const [addedRoutineSuccess, setAddedRoutineSuccess] = useState<boolean>(false);

  // Available options
  const skinTypes: ("Seca" | "Oleosa" | "Mista" | "Sensível")[] = ["Seca", "Oleosa", "Mista", "Sensível"];
  const skinTypeDescriptions = {
    Seca: "Produz menos óleo natural, descama facilmente ou parece esticada pós-limpeza.",
    Oleosa: "Brilho excessivo constante, poros dilatados e maior tendência a imperfeições.",
    Mista: "Zona T oleosa (testa, nariz, queixo) combinada com bochechas normais ou secas.",
    Sensível: "Apresenta vermelhidão frequente, coceira ou reage negativamente a cosméticos.",
  };

  const concernOptions = [
    "Acne / Poros Dilatados",
    "Manchas / Hiperpigmentação",
    "Linhas Finas / Envelhecimento",
    "Vermelhidão / Sensibilidade",
    "Desidratação / Opacidade",
  ];

  const handleToggleConcern = (concern: string) => {
    setFormData((prev) => {
      const exists = prev.concerns.includes(concern);
      if (exists) {
        return { ...prev, concerns: prev.concerns.filter((c) => c !== concern) };
      } else {
        return { ...prev, concerns: [...prev.concerns, concern] };
      }
    });
  };

  const handleNextStep = () => {
    if (step === 1 && !formData.name.trim()) return;
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  // Safe fallback routine in case API Key is missing or service is offline
  const getDemoFallbackResult = (): QuizRecommendationResult => {
    const isOilyOrMixed = formData.skinType === "Oleosa" || formData.skinType === "Mista";
    
    // Choose appropriate products based on selections
    const morningRoutine = [
      {
        stepNumber: 1,
        timeOfDay: "Manhã" as const,
        productId: isOilyOrMixed ? "tonic-salicylic-purifying" : "serum-ha-active",
        productName: isOilyOrMixed ? "Salicylic Purifying Tonic" : "Sérum HA+ Active",
        action: isOilyOrMixed ? "Tonificar & Controlar" : "Hidratar Profundamente",
        purpose: isOilyOrMixed 
          ? "Desobstrui os poros dilatados e controla o brilho da zona T para as queixas informadas."
          : "Retém a hidratação profunda no ecossistema celular logo pela manhã.",
        clinicalTip: "Aplique suavemente pressionando o produto na pele úmida."
      },
      {
        stepNumber: 2,
        timeOfDay: "Manhã" as const,
        productId: "cream-ceramide-matrix",
        productName: "Ceramide Matrix Cream",
        action: "Blindar & Reparar",
        purpose: "Estrutura as ceramidas e impede a perda de água transepidérmica diária.",
        clinicalTip: "Perfeito se espalhado de dentro para fora no rosto e estendido ao pescoço."
      },
      {
        stepNumber: 3,
        timeOfDay: "Manhã" as const,
        productId: "shield-mineral-spf",
        productName: "Mineral Defence SPF 50",
        action: "Proteger de Amplo Espectro",
        purpose: "Barreira física com zinco não-nano contra radiação solar e radicais livres.",
        clinicalTip: "Obrigatório o uso abundante diário como selador diurno."
      }
    ];

    const nightRoutine = [
      {
        stepNumber: 1,
        timeOfDay: "Noite" as const,
        productId: "serum-retinol-infusion",
        productName: "Retinol Infusion 0.3%",
        action: "Renovação Ativa",
        purpose: "Atua intensamente na síntese de colágeno, refinamento de textura e uniformidade de manchas à noite.",
        clinicalTip: "Pele deve estar 100% seca. Começar usando apenas 2 a 3 noites por semana."
      },
      {
        stepNumber: 2,
        timeOfDay: "Noite" as const,
        productId: formData.skinType === "Seca" ? "oil-squalane-sutil" : "cream-ceramide-matrix",
        productName: formData.skinType === "Seca" ? "Squalane Sutil Face Oil" : "Ceramide Matrix Cream",
        action: "Nutrição e Restauro Noturno",
        purpose: "Sela os ativos da renovação e acelera a regeneração lipídica durante o sono.",
        clinicalTip: "Aqueça levemente as gotas entre as palmas das mãos antes de pressionar o óleo."
      }
    ];

    return {
      analysis: `Prezada ${formData.name}, com base no seu perfil de pele ${formData.skinType} e clima ${formData.climate}, estabelecemos um plano dermatológico molecular focado em resolver as preocupações de ${formData.concerns.join(", ")}. Sua epiderme apresenta necessidade de hidratação controlada e reparação da barreira lipídica estimulando renovação sem agressão.`,
      morningRoutine,
      nightRoutine,
      lifestyleTips: [
        "Ingira pelo menos 35ml de água por quilo corporal corporal para manter a barreira de hidratação transepidérmica.",
        "Evite lavar o rosto com água excessivamente quente durante o banho para manter os lipídios naturais.",
        "Mantenha fronhas de travesseiro de algodão limpas para prevenir oxidação sebo-bacteriana noturna."
      ]
    };
  };

  const handleTriggerAnalysis = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.demoFallback) {
          // Fallback amigável configurado no servidor
          setTimeout(() => {
            setResult(getDemoFallbackResult());
            setIsLoading(false);
          }, 2000);
          return;
        }
        throw new Error(data.error || "Erro ao gerar diagnóstico.");
      }

      setResult(data);
    } catch (err: any) {
      console.warn("Retornando dados em modo de demonstração clínica.", err);
      // Fallback local se a API der erro
      setTimeout(() => {
        setResult(getDemoFallbackResult());
        setIsLoading(false);
      }, 1500);
    } finally {
      if (!result) {
        // Garantir loader coerente
      }
    }
  };

  const handleAddAllItems = () => {
    if (!result) return;
    const allSteps = [...result.morningRoutine, ...result.nightRoutine];
    
    let addedCount = 0;
    allSteps.forEach((step) => {
      const targetProduct = PRODUCTS.find((p) => p.id === step.productId);
      if (targetProduct) {
        onAddToCart(targetProduct, 1);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      setAddedRoutineSuccess(true);
      setTimeout(() => {
        setAddedRoutineSuccess(false);
      }, 2500);
    }
  };

  const handleAddSingleItem = (productId: string) => {
    const targetProduct = PRODUCTS.find((p) => p.id === productId);
    if (targetProduct) {
      onAddToCart(targetProduct, 1);
    }
  };

  const handleResetQuiz = () => {
    setResult(null);
    setStep(1);
    setFormData({
      name: "",
      skinType: "Mista",
      concerns: [],
      ageGroup: "25-35",
      climate: "Moderado",
    });
  };

  return (
    <div className="w-full bg-[#f9f9f9] py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 p-8 sm:p-12 rounded-none">
        
        {/* Loading Phase */}
        {isLoading && (
          <div className="py-20 flex flex-col items-center justify-center text-center space-y-6">
            <RefreshCw className="w-12 h-12 text-black animate-spin duration-1000" />
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-black uppercase tracking-wider">
                Processando Diagnóstico
              </h3>
              <p className="font-sans text-xs uppercase tracking-widest text-gray-400">
                Avaliando interações químicas / Kary Cosméticos Lab
              </p>
            </div>
            <p className="font-sans text-sm text-gray-500 max-w-md">
              Aguarde enquanto nossa inteligência artificial dermatológica avalia as formulações puras ideais para reestruturar sua barreira cutânea.
            </p>
          </div>
        )}

        {/* Input Phase */}
        {!isLoading && !result && (
          <div>
            {/* Header Form */}
            <div className="border-b border-gray-100 pb-6 mb-8 flex items-center justify-between">
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                  Módulo de Consulta Virtual
                </span>
                <h2 className="font-serif text-3xl font-bold text-black tracking-tight">
                  Skincare Diagnóstico por IA
                </h2>
              </div>
              <Sparkles className="w-7 h-7 text-black shrink-0" />
            </div>

            {/* Error messaging */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 p-4 mb-6 text-sm font-sans flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}

            {/* Step 1: Identification & Basic Info */}
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-black">Passo 01 de 03</span>
                  <p className="font-serif text-xl font-bold text-black">Como devemos chamar você e qual seu clima?</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white border border-black p-4 font-sans text-sm text-black focus:outline-none rounded-none"
                      placeholder="Ex: Ana Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      id="quiz-input-name"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
                        Faixa Etária
                      </label>
                      <select
                        className="w-full bg-white border border-black p-4 font-sans text-sm text-black focus:outline-none rounded-none"
                        value={formData.ageGroup}
                        onChange={(e) => setFormData({ ...formData, ageGroup: e.target.value })}
                        id="quiz-select-age"
                      >
                        <option value="Sob 25">Sob 25 anos</option>
                        <option value="25-35">25-35 anos</option>
                        <option value="36-50">36-50 anos</option>
                        <option value="Acima de 50">Acima de 50 anos</option>
                      </select>
                    </div>

                    <div>
                      <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">
                        Clima da sua Região
                      </label>
                      <select
                        className="w-full bg-white border border-black p-4 font-sans text-sm text-black focus:outline-none rounded-none"
                        value={formData.climate}
                        onChange={(e) => setFormData({ ...formData, climate: e.target.value })}
                        id="quiz-select-climate"
                      >
                        <option value="Moderado">Moderado / Temperado</option>
                        <option value="Quente e Úmido">Quente e Úmido / Litoral</option>
                        <option value="Seco e Frio">Seco e Frio / Interior ou Altitude</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button
                    onClick={handleNextStep}
                    disabled={!formData.name.trim()}
                    className="bg-black text-white px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none border border-black hover:bg-white hover:text-black transition-all cursor-pointer disabled:opacity-30 disabled:hover:bg-black disabled:hover:text-white"
                    id="quiz-step1-next"
                  >
                    Próximo Passo
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Skin Type selection */}
            {step === 2 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-black">Passo 02 de 03</span>
                  <p className="font-serif text-xl font-bold text-black">Como você classifica o comportamento da sua pele?</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {skinTypes.map((type) => (
                    <div
                      key={type}
                      onClick={() => setFormData({ ...formData, skinType: type })}
                      className={`p-6 border cursor-pointer transition-all select-none flex flex-col justify-between min-h-[140px] rounded-none ${
                        formData.skinType === type
                          ? "bg-black text-white border-black"
                          : "bg-white text-black border-gray-200 hover:border-black"
                      }`}
                      id={`quiz-skin-option-${type.toLowerCase()}`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="font-serif text-lg font-bold">Pele {type}</span>
                        <div
                          className={`w-4 h-4 border flex items-center justify-center rounded-none ${
                            formData.skinType === type ? "border-white" : "border-black"
                          }`}
                        >
                          {formData.skinType === type && <div className="w-2.5 h-2.5 bg-white"></div>}
                        </div>
                      </div>
                      <p
                        className={`font-sans text-[11px] leading-relaxed mt-4 ${
                          formData.skinType === type ? "text-gray-300" : "text-gray-500"
                        }`}
                      >
                        {skinTypeDescriptions[type]}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="border border-black text-black px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none hover:bg-gray-100 transition-all cursor-pointer"
                    id="quiz-step2-prev"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleNextStep}
                    className="bg-black text-white px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none border border-black hover:bg-white hover:text-black transition-all cursor-pointer"
                    id="quiz-step2-next"
                  >
                    Próximo Passo
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Concerns check boxes */}
            {step === 3 && (
              <div className="space-y-6 animate-in fade-in duration-300">
                <div className="space-y-2">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-black">Passo 03 de 03</span>
                  <p className="font-serif text-xl font-bold text-black">Quais as principais queixas ou metas para o seu rosto?</p>
                  <p className="font-sans text-xs text-gray-500">Selecione todas as opções que se aplicam à sua rotina desejada.</p>
                </div>

                <div className="space-y-3">
                  {concernOptions.map((concern) => {
                    const isChecked = formData.concerns.includes(concern);
                    return (
                      <div
                        key={concern}
                        onClick={() => handleToggleConcern(concern)}
                        className={`p-4 border cursor-pointer transition-all flex items-center justify-between select-none rounded-none ${
                          isChecked
                            ? "bg-black/5 border-black text-black"
                            : "bg-white border-gray-200 text-gray-700 hover:border-black"
                        }`}
                        id={`quiz-concern-option-${concern.replace(/\s+/g, '-').toLowerCase()}`}
                      >
                        <span className="font-sans text-sm font-bold">{concern}</span>
                        <div
                          className={`w-4 h-4 border flex items-center justify-center rounded-none ${
                            isChecked ? "bg-black border-black text-white" : "border-gray-300"
                          }`}
                        >
                          {isChecked && <div className="w-1.5 h-1.5 bg-white"></div>}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    onClick={handlePrevStep}
                    className="border border-black text-black px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none hover:bg-gray-100 transition-all cursor-pointer"
                    id="quiz-step3-prev"
                  >
                    Voltar
                  </button>
                  <button
                    onClick={handleTriggerAnalysis}
                    disabled={formData.concerns.length === 0}
                    className="bg-black text-white px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none border border-black hover:bg-white hover:text-black transition-all cursor-pointer flex items-center gap-2 disabled:opacity-30 disabled:hover:bg-black disabled:hover:text-white"
                    id="quiz-submit-btn"
                  >
                    <span>Gerar Diagnóstico por IA</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Results Analysis & Recommendations Phase */}
        {result && (
          <div className="space-y-12 animate-in fade-in duration-500">
            {/* Upper banner results */}
            <div className="border-b border-gray-200 pb-8">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#000000] block mb-1">
                Laudo Clínico Digital // IA Compilada
              </span>
              <h2 className="font-serif text-3xl font-bold text-black tracking-tight">
                Receita de Skin Care Personalizada
              </h2>
              <p className="font-sans text-xs text-gray-400 mt-1">
                Planejado exclusivamente para {formData.name} • Pele {formData.skinType}
              </p>

              {/* Comprehensive AI paragraph */}
              <div className="mt-6 bg-[#f9f9f9] border border-gray-200 p-6">
                <p className="font-serif text-md text-black/90 italic leading-relaxed">
                  "{result.analysis}"
                </p>
              </div>
            </div>

            {/* Combined Steps Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* MORNING ROUTINE */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 border-b border-black pb-3">
                  <span className="w-2.5 h-2.5 bg-black"></span>
                  <h4 className="font-serif text-xl font-bold uppercase tracking-wide text-black flex items-center gap-2">
                    Rotina da Manhã
                  </h4>
                </div>

                <div className="space-y-6">
                  {result.morningRoutine.map((step) => {
                    // Match step product to our catalog
                    const p = PRODUCTS.find((prod) => prod.id === step.productId);
                    return (
                      <div
                        key={step.stepNumber}
                        className="p-5 border border-gray-100 bg-white relative hover:border-black transition-all"
                      >
                        <span className="absolute top-4 right-4 font-mono text-xs text-black font-semibold border border-black px-2 py-0.5">
                          Passo {step.stepNumber}
                        </span>

                        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                          {step.action}
                        </span>

                        {p ? (
                          <button
                            onClick={() => onSelectProduct(p)}
                            className="font-serif text-md font-bold text-black text-left block hover:underline"
                          >
                            {step.productName}
                          </button>
                        ) : (
                          <span className="font-serif text-md font-bold text-black block">
                            {step.productName}
                          </span>
                        )}

                        <p className="font-sans text-xs text-gray-500 leading-relaxed mt-2">
                          {step.purpose}
                        </p>

                        <div className="border-l border-black pl-3 py-1.5 mt-3 bg-gray-50">
                          <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-black block">
                            Dica Clínica:
                          </span>
                          <span className="font-sans text-xs text-gray-500 italic">
                            {step.clinicalTip}
                          </span>
                        </div>

                        {p && (
                          <button
                            onClick={() => handleAddSingleItem(p.id)}
                            className="w-full mt-4 bg-transparent hover:bg-black text-black hover:text-white border border-black py-2 font-sans text-[10px] font-bold uppercase tracking-widest rounded-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Adicionar à Sacola - R$ {p.price.toFixed(2)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* NIGHT ROUTINE */}
              <div className="space-y-6">
                <div className="flex items-center gap-2 border-b border-black pb-3">
                  <span className="w-2.5 h-2.5 bg-black"></span>
                  <h4 className="font-serif text-xl font-bold uppercase tracking-wide text-black flex items-center gap-2">
                    Rotina da Noite
                  </h4>
                </div>

                <div className="space-y-6">
                  {result.nightRoutine.map((step) => {
                    const p = PRODUCTS.find((prod) => prod.id === step.productId);
                    return (
                      <div
                        key={step.stepNumber}
                        className="p-5 border border-gray-100 bg-white relative hover:border-black transition-all"
                      >
                        <span className="absolute top-4 right-4 font-mono text-xs text-black font-semibold border border-black px-2 py-0.5">
                          Passo {step.stepNumber}
                        </span>

                        <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-1">
                          {step.action}
                        </span>

                        {p ? (
                          <button
                            onClick={() => onSelectProduct(p)}
                            className="font-serif text-md font-bold text-black text-left block hover:underline"
                          >
                            {step.productName}
                          </button>
                        ) : (
                          <span className="font-serif text-md font-bold text-black block">
                            {step.productName}
                          </span>
                        )}

                        <p className="font-sans text-xs text-gray-500 leading-relaxed mt-2">
                          {step.purpose}
                        </p>

                        <div className="border-l border-black pl-3 py-1.5 mt-3 bg-gray-50">
                          <span className="font-sans text-[9px] font-bold uppercase tracking-wider text-black block">
                            Dica Clínica:
                          </span>
                          <span className="font-sans text-xs text-gray-500 italic">
                            {step.clinicalTip}
                          </span>
                        </div>

                        {p && (
                          <button
                            onClick={() => handleAddSingleItem(p.id)}
                            className="w-full mt-4 bg-transparent hover:bg-black text-black hover:text-white border border-black py-2 font-sans text-[10px] font-bold uppercase tracking-widest rounded-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Adicionar à Sacola - R$ {p.price.toFixed(2)}
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* LIFESTYLE MODIFICATIONS */}
            <div className="border-t border-gray-200 pt-8">
              <h4 className="font-serif text-lg font-bold text-black mb-4">Conselhos Clínicos de bem-estar</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {result.lifestyleTips.map((tip, index) => (
                  <div key={index} className="p-4 bg-[#f2f2f2] border border-gray-200">
                    <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-[#000000] block mb-2">
                      Conselho Dermatológico #{index + 1}
                    </span>
                    <p className="font-sans text-xs text-gray-600 leading-relaxed">
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#fcfcfc] p-6 border">
              <div>
                <p className="font-serif text-md font-bold text-black">Pronta para iniciar seu tratamento clínico?</p>
                <p className="font-sans text-xs text-gray-500">Adicione toda a sua rotina recomendada à sacola com um clique.</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <button
                  onClick={handleResetQuiz}
                  className="px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest rounded-none border border-black text-black hover:bg-gray-100 transition-all cursor-pointer text-center"
                >
                  Novo Diagnóstico
                </button>
                <button
                  onClick={handleAddAllItems}
                  className={`px-8 py-3.5 font-sans text-xs font-bold uppercase tracking-widest rounded-none border transition-all cursor-pointer text-center flex items-center justify-center gap-2 ${
                    addedRoutineSuccess
                      ? "bg-black text-white border-black"
                      : "bg-black text-white border-black hover:bg-white hover:text-black"
                  }`}
                >
                  {addedRoutineSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Rotina Adicionada!</span>
                    </>
                  ) : (
                    <>
                      <span>Adicionar Rotina Completa</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
