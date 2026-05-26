/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: "Séruns" | "Hidratantes" | "Tônicos" | "Óleos" | "Protetores";
  price: number;
  image: string;
  volume: string;
  description: string;
  benefits: string[];
  ingredients: string;
  howToUse: string;
  skinTypes: ("Seca" | "Oleosa" | "Mista" | "Sensível" | "Todos")[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface QuizInput {
  name: string;
  skinType: "Seca" | "Oleosa" | "Mista" | "Sensível";
  concerns: string[]; // e.g. ["Acne / Poros", "Manchas / Tom Irregular", "Linhas Finas / Rugas", "Sensibilidade / Vermelhidão", "Desidratação"]
  ageGroup: string; // e.g. "Sob 25", "25-35", "36-50", "Acima de 50"
  climate: string; // e.g. "Seco e Frio", "Quente e Úmido", "Moderado"
}

export interface SkincareStep {
  stepNumber: number;
  timeOfDay: "Manhã" | "Noite";
  productId: string;
  productName: string;
  action: string;
  purpose: string;
  clinicalTip: string;
}

export interface QuizRecommendationResult {
  analysis: string;
  morningRoutine: SkincareStep[];
  nightRoutine: SkincareStep[];
  lifestyleTips: string[];
}
