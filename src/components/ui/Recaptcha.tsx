"use client";

import { useEffect, useRef } from "react";

type RecaptchaApi = {
  ready: (callback: () => void) => void;
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      size: "normal" | "compact";
      callback: (token: string) => void;
      "expired-callback": () => void;
      "error-callback": () => void;
    },
  ) => number;
};

declare global {
  interface Window {
    grecaptcha?: RecaptchaApi;
  }
}

const SCRIPT_URL = "https://www.google.com/recaptcha/api.js?render=explicit&hl=pt-BR";
const NORMAL_WIDTH = 304;

let scriptPromise: Promise<RecaptchaApi> | undefined;

function loadRecaptcha() {
  scriptPromise ??= new Promise<RecaptchaApi>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () => {
      const api = window.grecaptcha;
      if (api) api.ready(() => resolve(api));
      else reject(new Error("reCAPTCHA indisponível."));
    };
    script.onerror = () => {
      script.remove();
      scriptPromise = undefined;
      reject(new Error("Não foi possível carregar o reCAPTCHA."));
    };
    document.head.append(script);
  });

  return scriptPromise;
}

type RecaptchaProps = {
  siteKey: string;
  onVerify: (isVerified: boolean) => void;
};

export default function Recaptcha({ siteKey, onVerify }: RecaptchaProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let isActive = true;
    const widget = document.createElement("div");
    container.append(widget);

    const setVerified = (isVerified: boolean) => {
      if (isActive) onVerify(isVerified);
    };

    loadRecaptcha()
      .then((api) => {
        if (!isActive) return;

        api.render(widget, {
          sitekey: siteKey,
          size: container.clientWidth < NORMAL_WIDTH ? "compact" : "normal",
          callback: () => setVerified(true),
          "expired-callback": () => setVerified(false),
          "error-callback": () => setVerified(false),
        });
      })
      .catch((error: unknown) => console.error(error));

    return () => {
      isActive = false;
      widget.remove();
    };
  }, [siteKey, onVerify]);

  return <div ref={containerRef} className="min-h-20" />;
}
