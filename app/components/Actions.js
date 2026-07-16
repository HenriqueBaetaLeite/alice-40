export default function Actions() {
  return (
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
    flex
    flex-col
    items-center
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
        
        w-3/4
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
    flex
    flex-col
    items-center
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
        w-3/4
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
  );
}
