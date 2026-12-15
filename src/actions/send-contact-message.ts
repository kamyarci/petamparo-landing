"use server";

import nodemailer from "nodemailer";
import type { ContactResult } from "@/types/contact";

const MAX_LENGTH = { name: 100, email: 254, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TIMEOUT = 8000;

function readField(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

async function isHuman(token: string) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) throw new Error("RECAPTCHA_SECRET_KEY não configurada.");

  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(TIMEOUT),
  });
  const result: { success: boolean } = await response.json();

  return result.success;
}

export async function sendContactMessage(formData: FormData): Promise<ContactResult> {
  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");
  const captchaToken = readField(formData, "g-recaptcha-response");

  const isValid =
    name.length > 0 &&
    name.length <= MAX_LENGTH.name &&
    email.length <= MAX_LENGTH.email &&
    EMAIL_PATTERN.test(email) &&
    message.length > 0 &&
    message.length <= MAX_LENGTH.message;

  if (!isValid) {
    return { status: "error", message: "Confira os campos e tente novamente." };
  }

  if (!captchaToken) {
    return { status: "error", message: "Por favor, confirme que você não é um robô." };
  }

  try {
    if (!(await isHuman(captchaToken))) {
      return { status: "error", message: "Por favor, confirme que você não é um robô." };
    }

    const { SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_PASS, CONTACT_EMAIL } = process.env;
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_EMAIL) {
      throw new Error("Configuração de e-mail (SMTP) incompleta.");
    }

    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: Number(SMTP_PORT ?? 587),
      secure: SMTP_SECURE === "true",
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: TIMEOUT,
      greetingTimeout: TIMEOUT,
      socketTimeout: TIMEOUT,
    });

    await transporter.sendMail({
      from: { name: "PetAmparo", address: SMTP_USER },
      replyTo: { name, address: email },
      to: CONTACT_EMAIL,
      subject: "[PetAmparo] Nova mensagem de contato",
      text: `Nome: ${name}\nE-mail: ${email}\n\n${message}`,
    });

    return { status: "success", message: "Mensagem enviada! Retornaremos em breve." };
  } catch (error) {
    console.error("Erro ao enviar mensagem de contato:", error);
    return { status: "error", message: "Erro ao enviar. Tente novamente." };
  }
}
