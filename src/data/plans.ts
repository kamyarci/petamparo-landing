import type { Plan } from "@/types/plan";

const featureLabels = [
  "Pagamentos pela plataforma",
  "Painel do estabelecimento",
  "Suporte",
  "Listagem na rede de parceiros",
  "Histórico público de atendimentos",
  "Avaliações no perfil",
  "Destaque nas buscas",
  "Selo Parceiro Verificado¹",
  "Indicação pós-adoção",
  "Relatórios detalhados",
];

function withFeatures(includedCount: number) {
  return featureLabels.map((label, index) => ({ label, included: index < includedCount }));
}

export const plans: Plan[] = [
  {
    name: "Gratuito",
    price: 0,
    description: "Para começar a receber pela plataforma.",
    features: withFeatures(3),
    highlighted: false,
  },
  {
    name: "Básico",
    price: 49,
    description: "Para ser encontrado por quem precisa de atendimento.",
    features: withFeatures(6),
    highlighted: false,
  },
  {
    name: "Pro",
    price: 99,
    description: "Para se destacar e ganhar a confiança da rede.",
    features: withFeatures(10),
    highlighted: true,
  },
];

export const planFootnote = "¹ Concedido mediante verificação do estabelecimento.";
