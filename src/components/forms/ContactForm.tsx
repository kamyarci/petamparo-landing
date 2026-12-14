export default function ContactForm() {
  return (
    <form className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="name" className="text-sm font-bold">
          Nome
        </label>

        <input
          id="name"
          name="name"
          type="text"
          placeholder="Seu nome"
          autoComplete="name"
          required
          className="w-full rounded-xl border border-brand-violet/60 bg-transparent px-4 py-3"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm font-bold">
          E-mail
        </label>

        <input
          id="email"
          name="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          required
          className="w-full rounded-xl border border-brand-violet/60 bg-transparent px-4 py-3"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="message" className="text-sm font-bold">
          Mensagem
        </label>

        <textarea
          id="message"
          name="message"
          placeholder="Como posso ajudar?"
          rows={4}
          required
          className="w-full resize-none rounded-xl border border-brand-violet/60 bg-transparent px-4 py-3"
        />
      </div>

      <button
        type="submit"
        disabled
        className="w-full rounded-button bg-brand-violet px-6 py-4 font-bold text-brand-ivory"
      >
        Enviar mensagem
      </button>
    </form>
  );
}
