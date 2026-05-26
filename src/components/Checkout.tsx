/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { CartItem } from "../types";
import { CreditCard, Check, ArrowLeft, ShieldCheck, Ticket, Landmark, Calendar } from "lucide-react";

interface CheckoutProps {
  cartItems: CartItem[];
  onClearCart: () => void;
  onGoBack: () => void;
}

export default function Checkout({ cartItems, onClearCart, onGoBack }: CheckoutProps) {
  const [step, setStep] = useState<number>(1);
  const [shippingForm, setShippingForm] = useState({
    name: "",
    email: "",
    cpf: "",
    phone: "",
    cep: "",
    rua: "",
    numero: "",
    bairro: "",
    cidade: "",
    estado: "SP",
  });
  const [paymentMethod, setPaymentMethod] = useState<"card" | "pix">("card");
  const [cardForm, setCardForm] = useState({
    number: "",
    holder: "",
    expiry: "",
    cvv: "",
  });
  const [orderNumber, setOrderNumber] = useState<string>("");

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = subtotal >= 350.00 ? 0 : 15.00;
  const total = subtotal + shippingCost;

  const handleNextStep = () => {
    // Basic validation
    if (step === 1 && cartItems.length === 0) return;
    if (step === 2) {
      if (!shippingForm.name || !shippingForm.email || !shippingForm.cidade || !shippingForm.cep) {
        alert("Por favor, preencha todos os campos obrigatórios de endereço.");
        return;
      }
    }
    setStep(step + 1);
  };

  const handlePrevStep = () => {
    setStep(step - 1);
  };

  const handlePlaceOrder = () => {
    // Generate order number
    const num = "KARY-" + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(num);
    setStep(4);
  };

  const handleSuccessFinish = () => {
    onClearCart();
    onGoBack(); // Goes back to catalog
  };

  return (
    <div className="w-full bg-[#f9f9f9] py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white border border-gray-200 p-8 sm:p-12 rounded-none">
        
        {/* Progress header bars */}
        {step < 4 && (
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <button
                onClick={handlePrevStep}
                disabled={step === 1}
                className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-[#000000] hover:opacity-75 disabled:opacity-20 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </button>
              <span className="font-sans text-[11px] font-bold uppercase tracking-widest text-gray-400">
                Checkout // Passo {step} de 3
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className={`h-1.5 ${step >= 1 ? "bg-black" : "bg-gray-100"}`}></div>
              <div className={`h-1.5 ${step >= 2 ? "bg-black" : "bg-gray-100"}`}></div>
              <div className={`h-1.5 ${step >= 3 ? "bg-black" : "bg-gray-100"}`}></div>
            </div>
          </div>
        )}

        {/* STEP 1: REVIEW SACCOLA */}
        {step === 1 && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h3 className="font-serif text-2xl font-bold text-black tracking-tight">Revisão de Pedido</h3>
              <p className="font-sans text-xs text-gray-500">Avalie os ativos clínicos selecionados antes das informações de entrega.</p>
            </div>

            {cartItems.length === 0 ? (
              <div className="py-12 text-center border border-dashed border-gray-200">
                <p className="font-serif text-md text-gray-400 italic">Sua sacola está vazia para checkout.</p>
                <button
                  onClick={onGoBack}
                  className="mt-4 bg-black text-white px-6 py-3 font-sans text-xs font-bold uppercase tracking-widest rounded-none"
                >
                  Ir para Catálogo
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="border border-gray-200 divide-y divide-gray-100 rounded-none bg-white">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white border border-gray-200 shrink-0 overflow-hidden flex items-center justify-center p-1">
                          <img src={item.product.image} className="max-w-full max-h-full object-contain" alt="" referrerPolicy="no-referrer" />
                        </div>
                        <div>
                          <p className="font-serif text-sm font-bold text-black">{item.product.name}</p>
                          <p className="font-sans text-[10px] text-gray-400 uppercase tracking-widest">Qtd: {item.quantity} • Vol: {item.product.volume}</p>
                        </div>
                      </div>
                      <span className="font-sans text-xs font-bold text-black">R$ {(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Costs Recap list */}
                <div className="p-6 bg-gray-50 border border-gray-200 space-y-3">
                  <div className="flex justify-between font-sans text-xs text-gray-500">
                    <span>Subtotal das Fórmulas</span>
                    <span>R$ {subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-sans text-xs text-gray-500">
                    <span>Frete de Entrega Clínica</span>
                    <span>{shippingCost === 0 ? "Grátis" : `R$ ${shippingCost.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between font-sans text-sm font-bold text-black border-t border-gray-200 pt-3">
                    <span className="uppercase tracking-widest">Total Geral</span>
                    <span>R$ {total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    onClick={handleNextStep}
                    className="bg-black text-white px-10 py-4 font-sans text-xs font-bold uppercase tracking-widest border border-black hover:bg-white hover:text-black transition-all cursor-pointer"
                    id="checkout-step1-next"
                  >
                    Dados de Envio
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* STEP 2: SHIPPING DATA */}
        {step === 2 && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h3 className="font-serif text-2xl font-bold text-black tracking-tight">Informações de Entrega</h3>
              <p className="font-sans text-xs text-gray-500">Insira as coordenadas para o despacho do seu pacote clínico.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Nome do Destinatário *</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.name}
                    onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                    id="shipping-input-name"
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">E-mail para Rastreio *</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.email}
                    onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                    id="shipping-input-email"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">CPF (Nota Fiscal) *</label>
                  <input
                    type="text"
                    required
                    placeholder="000.000.000-00"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.cpf}
                    onChange={(e) => setShippingForm({ ...shippingForm, cpf: e.target.value })}
                    id="shipping-input-cpf"
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Telefone com WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    placeholder="(11) 99999-9999"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.phone}
                    onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                    id="shipping-input-phone"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">CEP *</label>
                  <input
                    type="text"
                    required
                    placeholder="04538-132"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.cep}
                    onChange={(e) => setShippingForm({ ...shippingForm, cep: e.target.value })}
                    id="shipping-input-cep"
                  />
                </div>
                <div className="col-span-2">
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Logradouro / Avenida / Rua *</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.rua}
                    onChange={(e) => setShippingForm({ ...shippingForm, rua: e.target.value })}
                    id="shipping-input-rua"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Número / Bloco</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.numero}
                    onChange={(e) => setShippingForm({ ...shippingForm, numero: e.target.value })}
                    id="shipping-input-num"
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Bairro</label>
                  <input
                    type="text"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.bairro}
                    onChange={(e) => setShippingForm({ ...shippingForm, bairro: e.target.value })}
                    id="shipping-input-bairro"
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Cidade *</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={shippingForm.cidade}
                    onChange={(e) => setShippingForm({ ...shippingForm, cidade: e.target.value })}
                    id="shipping-input-city"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={handleNextStep}
                className="bg-black text-white px-10 py-4 font-sans text-xs font-bold uppercase tracking-widest border border-black hover:bg-white hover:text-black transition-all cursor-pointer"
                id="checkout-step2-next"
              >
                Seguir para Pagamento
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: TRANSACTION PAYMENTS */}
        {step === 3 && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div>
              <h3 className="font-serif text-2xl font-bold text-black tracking-tight">Formas de Transação</h3>
              <p className="font-sans text-xs text-gray-500">Conclua o faturamento utilizando transação 100% encriptada.</p>
            </div>

            {/* Selector methods */}
            <div className="flex border border-black rounded-none overflow-hidden">
              <button
                onClick={() => setPaymentMethod("card")}
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors ${
                  paymentMethod === "card" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-50"
                }`}
                id="pm-card-trigger"
              >
                <CreditCard className="w-4 h-4" />
                <span>Cartão de Crédito</span>
              </button>
              <button
                onClick={() => setPaymentMethod("pix")}
                className={`flex-1 py-4 flex items-center justify-center gap-2 font-sans text-xs font-bold uppercase tracking-widest cursor-pointer transition-colors ${
                  paymentMethod === "pix" ? "bg-black text-white" : "bg-white text-black hover:bg-gray-50"
                }`}
                id="pm-pix-trigger"
              >
                <Landmark className="w-4 h-4" />
                <span>PIX Instantâneo</span>
              </button>
            </div>

            {paymentMethod === "card" ? (
              <div className="space-y-4 pt-4">
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Número do Cartão de Crédito</label>
                  <input
                    type="text"
                    required
                    placeholder="4444 4444 4444 4444"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={cardForm.number}
                    onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                  />
                </div>
                <div>
                  <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Nome Impresso no Cartão</label>
                  <input
                    type="text"
                    required
                    placeholder="NOME COMPLETO"
                    className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                    value={cardForm.holder}
                    onChange={(e) => setCardForm({ ...cardForm, holder: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Expiração (MM/AA)</label>
                    <input
                      type="text"
                      required
                      placeholder="12/30"
                      className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                      value={cardForm.expiry}
                      onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block mb-2">Código CVV</label>
                    <input
                      type="text"
                      required
                      placeholder="000"
                      className="w-full bg-white border border-gray-300 p-4 font-sans text-sm text-black focus:outline-none focus:border-black rounded-none"
                      value={cardForm.cvv}
                      onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 bg-gray-50 border border-gray-200 text-center space-y-4 pt-8">
                <div className="w-40 h-40 bg-white border border-black mx-auto p-4 flex items-center justify-center">
                  {/* Styled Mock QR Code */}
                  <div className="w-full h-full bg-gray-100 flex flex-col items-center justify-center border-2 border-dashed border-black/25">
                    <span className="font-mono text-[9px] text-gray-400 uppercase tracking-widest">Kary QR Code</span>
                    <span className="font-mono text-xs font-bold text-black uppercase mt-1">PIX_INSTANT_KEY</span>
                  </div>
                </div>
                <div className="max-w-md mx-auto">
                  <p className="font-sans text-xs text-gray-500">Unimos a velocidade do PIX com a entrega direta. Copie e cole o código de chave ou escaneie o código acima via aplicativo de pagamentos bancários.</p>
                  <code className="bg-white border text-[10px] border-gray-300 block p-3.5 mt-3 select-all font-mono text-gray-700 truncate">
                    00020126580014BR.GOV.BCB.PIX01140000000KARYCOSMETICOS5303986540510.005802BR5913Kary_Clinics62070503***
                  </code>
                </div>
              </div>
            )}

            {/* Final checkout cost block */}
            <div className="bg-gray-50 p-6 border border-gray-200 flex justify-between items-center">
              <div>
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Total a ser debitado</span>
                <span className="font-serif text-2xl font-bold text-black">R$ {total.toFixed(2)}</span>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 font-sans text-xs">
                <ShieldCheck className="w-4 h-4 text-black" />
                <span>Ambiente Seguro</span>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={handlePlaceOrder}
                className="w-full bg-black text-white py-4 font-sans text-xs font-bold uppercase tracking-widest border border-black hover:bg-white hover:text-black transition-all cursor-pointer"
                id="place-order-final-btn"
              >
                Confirmar e Finalizar Compra
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: TRANSACTION SUCCESS */}
        {step === 4 && (
          <div className="py-12 text-center space-y-8 animate-in zoom-in-95 duration-500">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center mx-auto rounded-none border-2 border-black">
              <Check className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400 block">Faturamento Concluído</span>
              <h3 className="font-serif text-3xl font-bold text-black tracking-tight">Pedido Recebido com Sucesso!</h3>
              <p className="font-sans text-sm text-gray-500">Obrigado por escolher as formulações científicas da Kary Cosméticos.</p>
            </div>

            {/* Stark Detailed Receipt Layout */}
            <div className="max-w-md mx-auto border border-black bg-[#fcfcfc] divide-y divide-gray-200 text-left rounded-none">
              <div className="p-5">
                <div className="flex justify-between items-center text-xs font-sans">
                  <span className="text-gray-400 uppercase tracking-widest font-bold">Registro de Pedido</span>
                  <span className="font-mono font-bold text-black">{orderNumber}</span>
                </div>
                <div className="flex justify-between items-center text-xs font-sans mt-2">
                  <span className="text-gray-400 uppercase tracking-widest font-bold">Destinatário</span>
                  <span className="text-black font-semibold">{shippingForm.name}</span>
                </div>
              </div>

              <div className="p-5 space-y-2 text-xs font-sans">
                <div className="flex justify-between">
                  <span className="text-gray-500">Envio para</span>
                  <span className="text-black font-semibold">{shippingForm.rua}, {shippingForm.numero}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">CEP de trânsito</span>
                  <span className="text-black font-semibold">{shippingForm.cep}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Cidade / Estado</span>
                  <span className="text-black font-semibold">{shippingForm.cidade} / {shippingForm.estado}</span>
                </div>
              </div>

              <div className="p-5 flex justify-between items-center">
                <span className="font-sans text-xs uppercase tracking-widest font-bold text-black">Faturamento Total</span>
                <span className="font-serif text-lg font-bold text-black">R$ {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="max-w-md mx-auto bg-gray-50 border border-gray-100 p-4 flex gap-3 text-left">
              <Calendar className="w-5 h-5 text-black shrink-0" />
              <p className="font-sans text-[11px] text-gray-600 leading-relaxed md:text-xs">
                Seu ciclo de preparo laboratorial iniciará imediatamente. A estimativa de disponibilização para entrega expressa em <span className="font-bold text-black">{shippingForm.cidade}</span> é de <span className="font-bold text-black">2 a 4 dias úteis</span>. O código de rastreabilidade foi enviado para o e-mail <span className="font-bold text-black">{shippingForm.email}</span>.
              </p>
            </div>

            <div className="pt-6">
              <button
                onClick={handleSuccessFinish}
                className="bg-black text-white px-10 py-4 font-sans text-xs font-bold uppercase tracking-widest border border-black hover:bg-white hover:text-black transition-all cursor-pointer"
                id="checkout-finish-btn"
              >
                Concluir e Voltar ao Início
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
