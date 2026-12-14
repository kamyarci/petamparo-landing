import type { Plan } from "@/types/plan";

export const plans: Plan[] = [
  {
    name: "Gratuito",
    price: 0,
    features: ["Pagamentos pela plataforma", "Painel do estabelecimento", "Suporte"],
    buttonLabel: "Escolher Gratuito",
    highlighted: false,
  },
  {
    name: "Básico",
    price: 49,
    features: [
      "Tudo do Gratuito",
      "Listagem de parceiros",
      "Histórico público de atendimentos",
      "Avaliações",
    ],
    buttonLabel: "Contratar Básico",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 99,
    features: [
      "Tudo do Básico",
      "Destaque nas buscas",
      "Selo Parceiro Verificado, mediante verificação",
      "Indicação pós-adoção",
      "Relatórios detalhados",
    ],
    buttonLabel: "Contratar Pro",
    highlighted: true,
  },
];
