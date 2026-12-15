import type { LegalSection } from "@/types/legal";

export const privacyUpdatedAt = "15 de dezembro de 2026";

export const privacySections: LegalSection[] = [
  {
    title: "O que a gente coleta",
    paragraphs: [
      "Só o que você escreve no formulário de contato: seu nome, seu e-mail e sua mensagem.",
    ],
  },
  {
    title: "Pra que a gente usa",
    paragraphs: [
      "Para ler sua mensagem e te responder. Não usamos seus dados para propaganda e não vendemos para ninguém.",
    ],
  },
  {
    title: "Com quem a gente compartilha",
    paragraphs: [
      "As mensagens chegam até nós pelo Gmail, que é um serviço do Google.",
      "O formulário também usa o reCAPTCHA, do Google, para saber se quem está enviando é uma pessoa. Para isso, ele pode usar cookies e coletar informações do seu navegador, conforme a política de privacidade do próprio Google.",
    ],
  },
  {
    title: "Por quanto tempo a gente guarda",
    paragraphs: [
      "Guardamos sua mensagem só pelo tempo necessário para te responder e resolver o assunto. Depois disso, ela é apagada.",
    ],
  },
  {
    title: "Seus direitos",
    paragraphs: [
      "Os dados são seus. Pela Lei Geral de Proteção de Dados (LGPD), você pode pedir para ver, corrigir ou apagar suas informações quando quiser.",
      "É só mandar uma mensagem pelo nosso formulário de contato.",
    ],
  },
];
