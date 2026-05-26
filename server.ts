/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Create the Gemini Client strictly server-side
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
}

const PRODUCTS_METADATA_PROMPT = `
Os produtos disponíveis no catálogo da Kary Cosméticos são:
1. ID: "serum-ha-active" | Nome: "Sérum HA+ Active" | Categoria: "Séruns" | Descrição: Ácido hialurônico multipeso e B5 para hidratação pesada. Bom para todos os tipos (especialmente secas e sensíveis).
2. ID: "serum-retinol-infusion" | Nome: "Retinol Infusion 0.3%" | Categoria: "Séruns" | Descrição: Retinol puro para renovação, manchas e rugas. Usar apenas à NOITE. Evitar pele hiper-sensível.
3. ID: "cream-ceramide-matrix" | Nome: "Ceramide Matrix Cream" | Categoria: "Hidratantes" | Descrição: Creme reparador de barreira com ceramidas triplas. Excelente para acalmar e hidratar todos os tipos de pele.
4. ID: "tonic-salicylic-purifying" | Nome: "Salicylic Purifying Tonic" | Categoria: "Tônicos" | Descrição: Tônico com BHA 2% para desobstruir poros e tratar oleosidade/acne. Excelente para mistas e oleosas.
5. ID: "oil-squalane-sutil" | Nome: "Squalane Sutil Face Oil" | Categoria: "Óleos" | Descrição: Fitoesqualano 100% puro para selagem e viço. Ótimo para peles secas e sensíveis.
6. ID: "shield-mineral-spf" | Nome: "Mineral Defence SPF 50" | Categoria: "Protetores" | Descrição: Protetor solar físico zinco/titânio. Indispensável pela MANHÃ para todos os tipos de pele, especialmente em tratamentos ativos (retinol/ácidos).
`;

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Endpoint: Skin Diagnosis using Gemini API
  app.post("/api/diagnose", async (req, res) => {
    try {
      const { name, skinType, concerns, ageGroup, climate } = req.body;

      if (!name || !skinType || !concerns) {
         res.status(400).json({ error: "Parâmetros obrigatórios ausentes." });
         return;
      }

      if (!ai) {
        // Fallback robusto se o applet estiver rodando localmente sem a chave
        console.warn("GEMINI_API_KEY não configurada na inicialização do servidor.");
        res.status(503).json({
          error: "Serviço de Inteligência Artificial temporariamente indisponível. Por favor, adicione sua chave GEMINI_API_KEY no painel de Secrets.",
          demoFallback: true
        });
        return;
      }

      const prompt = `
Analise o perfil e formule uma recomendação de rotina clínica estruturada para o seguinte cliente da Kary Cosméticos:
- Nome do Cliente: ${name}
- Tipo de Pele: ${skinType}
- Principais Preocupações: ${concerns.join(", ")}
- Faixa Etária: ${ageGroup}
- Clima Local: ${climate}

Regras Cruciais de Formulação Dermatológica:
1. Crie uma análise científica breve, formal e acolhedora em português sobre o perfil de pele e preocupações relatadas.
2. Formule uma Rotina de Manhã (morningRoutine) contendo entre 2 a 4 passos lógicos. 
3. Formule uma Rotina de Noite (nightRoutine) contendo entre 2 a 4 passos lógicos.
4. Você DEVE recomendar apenas produtos do nosso catálogo oficial. Sempre use a ID exata de produto fornecida.
5. Regras de segurança dermatológica:
   - Se recomendar o "Retinol Infusion 0.3%" (serum-retinol-infusion), ele deve ser associado unicamente à NOITE, e obrigatoriamente inclua o protetor "Mineral Defence SPF 50" (shield-mineral-spf) na rotina da MANHÃ.
   - O "Salicylic Purifying Tonic" (tonic-salicylic-purifying) funciona melhor após a limpeza inicial para controle sebáceo.
   - O "Mineral Defence SPF 50" (shield-mineral-spf) deve ser o Passo final da rotina da MANHÃ.
   - O "Squalane Sutil Face Oil" (oil-squalane-sutil) ou "Ceramide Matrix Cream" (cream-ceramide-matrix) servem para selagem e proteção celular.
6. Forneça 3 conselhos de estilo de vida saudáveis específicos e adaptados ao clima e idade da pessoa no campo 'lifestyleTips'.

Informações do Catálogo:
${PRODUCTS_METADATA_PROMPT}
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "Você é um dermatologista sênior clínico de alta performance e consultor oficial da marca luxuosa de skin care Kary Cosméticos. Seu tom é analítico, preciso, sofisticado, autoritativo e empático. Responda em português brasileiro estruturado e formal.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              analysis: {
                type: Type.STRING,
                description: "Análise científica sofisticada e empática da pele do cliente e suas queixas."
              },
              morningRoutine: {
                type: Type.ARRAY,
                description: "Passos da rotina diurna.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepNumber: { type: Type.INTEGER },
                    timeOfDay: { type: Type.STRING },
                    productId: { type: Type.STRING, description: "ID exata do produto da Kary Cosméticos." },
                    productName: { type: Type.STRING, description: "Nome correto do produto." },
                    action: { type: Type.STRING, description: "Instrução de ação do passo (ex: Higienizar, Tonificar, Hidratar, Proteger)." },
                    purpose: { type: Type.STRING, description: "Explicação clínica de por que este produto ajuda nas preocupações relatadas." },
                    clinicalTip: { type: Type.STRING, description: "Observação clínica de aplicação (ex: espalhar no pescoço, usar com pele úmida, etc)." }
                  },
                  required: ["stepNumber", "timeOfDay", "productId", "productName", "action", "purpose", "clinicalTip"]
                }
              },
              nightRoutine: {
                type: Type.ARRAY,
                description: "Passos da rotina noturna.",
                items: {
                  type: Type.OBJECT,
                  properties: {
                    stepNumber: { type: Type.INTEGER },
                    timeOfDay: { type: Type.STRING },
                    productId: { type: Type.STRING, description: "ID exata do produto da Kary Cosméticos." },
                    productName: { type: Type.STRING, description: "Nome correto do produto." },
                    action: { type: Type.STRING, description: "Instrução de ação do passo." },
                    purpose: { type: Type.STRING, description: "Explicação clínica personalizada." },
                    clinicalTip: { type: Type.STRING, description: "Observação clínica de aplicação." }
                  },
                  required: ["stepNumber", "timeOfDay", "productId", "productName", "action", "purpose", "clinicalTip"]
                }
              },
              lifestyleTips: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Conselhos clínicos práticos de comportamento, hábitos ou alimentação condizentes."
              }
            },
            required: ["analysis", "morningRoutine", "nightRoutine", "lifestyleTips"]
          }
        }
      });

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Resposta de conteúdo gerado vazia do Gemini API.");
      }

      const result = JSON.parse(responseText.trim());
      res.json(result);

    } catch (error: any) {
      console.error("Erro na rota de diagnóstico AI:", error);
      res.status(500).json({ error: error.message || "Erro interno processando diagnóstico dermatológico." });
    }
  });

  // Vite development integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[KaryCosmeticos] Servidor ativo na porta ${PORT}`);
  });
}

startServer();
