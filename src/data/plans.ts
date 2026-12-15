import type { Plan } from "@/types/plan";

const featureLabels = [
  "Recebe pagamentos via plataforma",
  "Acesso ao painel do estabelecimento",
  "Suporte via plataforma",
  "Aparece na listagem de parceiros",
  "Histórico de atendimentos público",
  "Avaliações de resgatadores e adotantes",
  "Destaque na busca por avaliação e região",
  "Selo Parceiro Verificado¹",
  "Indicação ao tutor após adoção",
  "Relatórios detalhados de atendimentos",
];

function withFeatures(includedCount: number) {
  return featureLabels.map((label, index) => ({ label, included: index < includedCount }));
}

export const plans: Plan[] = [
  {
    name: "Gratuito",
    price: 0,
    description: "Sem custo.",
    features: withFeatures(3),
    highlighted: false,
  },
  {
    name: "Básico",
    price: 49,
    description: "Cobrado mensalmente.",
    features: withFeatures(6),
    highlighted: false,
  },
  {
    name: "Pro",
    price: 99,
    description: "Cobrado mensalmente.",
    features: withFeatures(10),
    highlighted: true,
  },
];

export const planFootnote = "¹ Concedido mediante verificação do estabelecimento.";
