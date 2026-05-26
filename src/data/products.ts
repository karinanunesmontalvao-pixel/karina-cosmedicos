/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from "../types";

export const PRODUCTS: Product[] = [
  {
    id: "serum-ha-active",
    name: "Sérum HA+ Active",
    tagline: "Ácido Hialurônico Multipeso & Pró-Vitamina B5",
    category: "Séruns",
    price: 189.00,
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=600&auto=format&fit=crop",
    volume: "30ml",
    description: "Um concentrado ultramolecular que penetra nas camadas profundas da epiderme. Combina três pesos moleculares de ácido hialurônico para restaurar instantaneamente a elasticidade, preencher linhas finas e reter a umidificação essencial.",
    benefits: [
      "Hidratação multicamada profunda e imediata",
      "Melhora perceptível na elasticidade e textura da pele",
      "Suavização expressiva de linhas finas de expressão",
      "Fórmula não-comedogênica sem fragrâncias artificiais"
    ],
    ingredients: "Aqua, Sodium Hyaluronate (Low, Medium & High Molecular Weight), Panthenol (Pro-Vitamin B5), Glycerin, Phenoxyethanol, Ethylhexylglycerin, Disodium EDTA.",
    howToUse: "Aplique de 3 a 4 gotas sobre a pele limpa e levemente úmida pela manhã e à noite. Massageie suavemente com movimentos ascendentes até a completa absorção. Siga com o creme hidratante.",
    skinTypes: ["Seca", "Oleosa", "Mista", "Sensível", "Todos"]
  },
  {
    id: "serum-retinol-infusion",
    name: "Retinol Infusion 0.3%",
    tagline: "Retinol Puro Microencapsulado & Escopolamina Vegetal",
    category: "Séruns",
    price: 245.00,
    image: "https://images.unsplash.com/photo-1608248597481-496100c80b36?q=80&w=600&auto=format&fit=crop",
    volume: "30ml",
    description: "Tratamento noturno intensivo de alta eficácia projetado para acelerar a renovação celular celular. Reduz manchas solares, melhora a profundidade de marcas de acne e estimula significativamente a síntese de colágeno natural.",
    benefits: [
      "Acelera radicalmente a renovação celular epidérmica",
      "Minimiza marcas e irregularidades no tom da pele",
      "Reduz e previne rugas expressivas",
      "Contém agentes calmantes para reduzir o potencial irritativo"
    ],
    ingredients: "Squalane, Caprylic/Capric Triglyceride, Retinol (0.3% Pure), Tocopherol (Vitamin E), Bisabolol, Helianthus Annuus Seed Oil.",
    howToUse: "Uso exclusivamente noturno. Aplique de 2 a 3 gotas sobre o rosto limpo e seco. No início, use de 2 a 3 vezes por semana, aumentando gradativamente conforme a tolerância da pele. Use protetor solar indispensavelmente no dia seguinte.",
    skinTypes: ["Seca", "Oleosa", "Mista"]
  },
  {
    id: "cream-ceramide-matrix",
    name: "Ceramide Matrix Cream",
    tagline: "Complexo Triple Ceramide & Fitoesfingosina",
    category: "Hidratantes",
    price: 198.00,
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?q=80&w=600&auto=format&fit=crop",
    volume: "50ml",
    description: "Uma emulsão rica inovadora que mimetiza a barreira lipídica natural da pele. Formulado com Ceramidas AP, NP e EOP em proporção ideal para reparar peles sensibilizadas, reter a hidratação por 48 horas e acalmar irritações.",
    benefits: [
      "Restauração ativa e imediata da barreira cutânea",
      "Conforto prolongado e hidratação inteligente de 48h",
      "Proteção eficaz contra poluentes urbanos e variações de clima",
      "Textura luxuosa ultra-absorvente com acabamento acetinado"
    ],
    ingredients: "Aqua, Ceramide NP, Ceramide AP, Ceramide EOP, Phytosphingosine, Cholesterol, Niacinamide, Sodium Lauroyl Lactylate, Carbomer, Xanthan Gum.",
    howToUse: "Aplique uma pequena quantidade de maneira uniforme sobre o rosto e pescoço limpos. Pode ser aplicado pela manhã e à noite, idealmente após o uso de seus séruns de preferência.",
    skinTypes: ["Seca", "Mista", "Sensível", "Todos"]
  },
  {
    id: "tonic-salicylic-purifying",
    name: "Salicylic Purifying Tonic",
    tagline: "BHA 2% & Extrato Concentrado de Camomila",
    category: "Tônicos",
    price: 135.00,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=600&auto=format&fit=crop",
    volume: "120ml",
    description: "Tônico esfoliante químico purificante que penetra nos poros para desobstruir impurezas, remover o excesso de sebo e combater cravos e espinhas de forma precisa. Promove uma pele visivelmente mais limpa e uniforme.",
    benefits: [
      "Desobstrução seletiva de poros inflamados",
      "Combate ativo ao aparecimento de cravos e acne",
      "Regula e normaliza a produção excessiva de sebo",
      "Ação anti-inflamatória e calmante natural"
    ],
    ingredients: "Aqua, Methylpropanediol, Salicylic Acid (2%), Chamomilla Recutita Flower Extract, Polysorbate 20, Sodium Hydroxide, Tetrasodium EDTA.",
    howToUse: "Após limpar o rosto, umedeça um disco de algodão (ou aplique diretamente com as mãos) e passe suavemente pelo rosto e pescoço. Evite a área dos olhos. Use de preferência na rotina noturna antes dos séruns.",
    skinTypes: ["Oleosa", "Mista"]
  },
  {
    id: "oil-squalane-sutil",
    name: "Squalane Sutil Face Oil",
    tagline: "Fitoesqualano 100% Puro & Antioxidantes",
    category: "Óleos",
    price: 168.00,
    image: "https://images.unsplash.com/photo-1617897903246-719242758050?q=80&w=600&auto=format&fit=crop",
    volume: "30ml",
    description: "Um óleo facial seco molecular de altíssima absorção derivado de fontes vegetais sustentáveis. Apresenta compatibilidade biológica total com a derme, promovendo nutrição, brilho natural e uma maciez sedosa inacreditável.",
    benefits: [
      "Nutrição profunda sem sensação gordurosa ou pesada",
      "Bloqueia a perda de água transepidérmica espontânea",
      "Aumenta sensivelmente a luminosidade natural e viço",
      "Excelente para uso com massageadores faciais ou Gua Sha"
    ],
    ingredients: "100% Plant-Derived Squalane (Fitoesqualano).",
    howToUse: "Esfregue de 2 a 3 gotas nas palmas das mãos para aquecer o óleo e pressione-o levemente sobre o rosto e pescoço. Pode ser usado sozinho, misturado ao creme hidratante ou como último passo de selagem noturna.",
    skinTypes: ["Seca", "Sensível", "Todos"]
  },
  {
    id: "shield-mineral-spf",
    name: "Mineral Defence SPF 50",
    tagline: "Filtro 100% Mineral & Óxido de Zinco Não-Nano",
    category: "Protetores",
    price: 179.00,
    image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?q=80&w=600&auto=format&fit=crop",
    volume: "50ml",
    description: "Protetor solar físico puríssimo com óxido de zinco que protege a pele contra raios UVA/UVB de largo espectro. Sua textura extremamente leve e fluida adapta-se transparentemente a todos os tons de pele, sem deixar resíduos esbranquiçados.",
    benefits: [
      "Proteção de amplo espectro UVA/UVB fotoestável",
      "Filtros físicos ideais para peles hipersensibilizadas e reativas",
      "Acabamento mate aveludado e invisível na pele",
      "Livre de oxibenzona e filtros químicos irritantes"
    ],
    ingredients: "Zinc Oxide (Non-Nano), Titanium Dioxide, Aqua, Caprylic/Capric Triglyceride, Jojoba Esters, Glycerin, Silica, Aloe Barbadensis Leaf Juice.",
    howToUse: "Agite antes de usar. Aplique abundantemente sobre a pele seca como último passo da sua rotina de cuidados diurnos, pelo menos 15 minutos antes da exposição ao sol. Reaplique a cada 2 horas.",
    skinTypes: ["Seca", "Oleosa", "Mista", "Sensível", "Todos"]
  }
];
