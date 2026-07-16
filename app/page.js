import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EDDDC9]  py-4 px-2">
      <div className="max-w-[850px] mx-auto">
        {/* Convite */}
        <div
          className="
          relative
          w-full
          max-w-[850px]
          aspect-2/3
          min-h-[90vh]
        "
        >
          {/* Moldura */}
          <Image
            src="/floral.png"
            alt="Moldura Floral"
            fill
            priority
            className="
            object-contain
            pointer-events-none
            select-none
          "
          />

          {/* Conteúdo */}
          <div
            className="
            absolute
            inset-0
            z-10
            flex
            flex-col
            items-center
            justify-center
            text-center
            px-[12%]
            py-[15%]
          "
          >
            {/* Frase */}
            <p
              className="
              font-cormorant
              italic
              text-[#7D5439]
              text-[0.95rem]
              md:text-xl
              leading-relaxed
              max-w-lg
            "
            >
              “O segredo, querida, é rodear-se <br /> de pessoas que te façam
              sorrir o coração”
            </p>

            {/* Ornamento */}
            <div className="my-5 flex items-center gap-3">
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
              <span className="text-[#AD5953]">♥</span>
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
            </div>

            {/* Nome */}
            <h1
              className="
              font-script
              text-[#AD5953]
              text-[4rem]
              sm:text-[5rem]
              md:text-[8rem]
              leading-[0.8]
            "
            >
              Alice
            </h1>

            {/* Idade */}
            <h2
              className="
              font-cormorant
              font-semibold
              uppercase
              tracking-[0.35em]
              text-[#7D5439]
              text-lg
              md:text-3xl
              mt-2
            "
            >
              40 ANOS
            </h2>

            {/* Ornamento */}
            <div className="my-5 flex items-center gap-3">
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
              <span className="text-[#AD5953]">✿</span>
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
            </div>

            {/* Data */}
            <div className="mt-2">
              <p
                className="
                font-cormorant
                text-[#AD5953]
                tracking-[0.12em]
                text-base
                md:text-2xl
              "
              >
                29 DE AGOSTO DE 2026
              </p>

              <p
                className="
                font-cormorant
                text-[#7D5439]
                text-base
                md:text-xl
                mt-1
              "
              >
                ÀS 13H30
              </p>
            </div>

            {/* Ornamento */}
            <div className="my-5 flex items-center gap-3">
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
              <span className="text-[#AD5953]">♥</span>
              <span className="w-10 md:w-16 h-px bg-[#C1886E]" />
            </div>

            {/* Endereço */}
            <div>
              <p
                className="
                font-cormorant
                text-[#7D5439]
                text-lg
                md:text-2xl
              "
              >
                Rua Piauí, 1571
              </p>

              <p
                className="
                font-cormorant
                text-[#7D5439]
                tracking-[0.2em]
                text-base
                md:text-xl
                mt-1
              "
              >
                FUNCIONÁRIOS
              </p>
            </div>

            {/* Assinatura */}
            <div className="mt-8">
              <p
                className="
                font-cormorant
                text-[#7D5439]
                text-sm
                md:text-lg
              "
              >
                Com carinho,
              </p>

              <p
                className="
                font-script
                text-[#AD5953]
                text-4xl
                md:text-6xl
                mt-2
              "
              >
                Alice
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ações */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Presença */}
        <div
          className="
      bg-white/40
      border border-[#C1886E]/40
      rounded-2xl
      p-5
      text-center
      backdrop-blur-sm
    "
        >
          <h3
            className="
        font-cormorant
        text-xl
        font-semibold
        text-[#AD5953]
        mb-2
      "
          >
            Confirmar Presença
          </h3>

          <p
            className="
        font-cormorant
        text-[#7D5439]
        text-sm
        mb-4
      "
          >
            Oba! Que bom que você vai!
            <br />
            Confirme nome e idade dos convidados.
          </p>

          <a
            href="https://wa.me/553175115445?text=Oi%20Alice!%20Confirmo%20minha%20presen%C3%A7a%20no%20seu%20anivers%C3%A1rio!"
            target="_blank"
            rel="noopener noreferrer"
            className="
        block
        w-full
        rounded-xl
        bg-[#AD5953]
        text-white
        py-3
        transition
        hover:opacity-90
      "
          >
            Confirmar presença
          </a>
        </div>

        {/* Ausência */}
        <div
          className="
      bg-white/40
      border border-[#C1886E]/40
      rounded-2xl
      p-5
      text-center
      backdrop-blur-sm
    "
        >
          <h3
            className="
        font-cormorant
        text-xl
        font-semibold
        text-[#7D5439]
        mb-2
      "
          >
            Confirmar Ausência
          </h3>

          <p
            className="
        font-cormorant
        text-[#7D5439]
        text-sm
        mb-4
      "
          >
            Não poderá ir?
            <br />
            Me avise por favor.
          </p>

          <a
            href="https://wa.me/553175115445?text=Oi%20Alice!%20Infelizmente%20n%C3%A3o%20poderei%20comparecer."
            target="_blank"
            rel="noopener noreferrer"
            className="
        block
        w-full
        rounded-xl
        bg-[#9A7A52]
        text-white
        py-3
        transition
        hover:opacity-90
      "
          >
            Informar ausência
          </a>
        </div>
      </div>
    </main>
  );
}
