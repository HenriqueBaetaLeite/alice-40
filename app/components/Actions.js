export default function Actions() {
  return (
    <section className="grid md:grid-cols-3 gap-4 mt-8">
      
      {/* Presentes */}
      <div className="border border-[#e6d3b3] rounded-xl p-4 text-center flex flex-col">
        <h3 className="font-semibold text-[#7a3e3e] mb-2">
          Dicas de Presentes
        </h3>

        <p className="text-sm text-[#6b5b4d] mb-4">
          Sugestões para te inspirar
        </p>

        <div className="mt-auto">
          <button className="w-full bg-[#d4a373] text-white px-4 py-2 rounded-md hover:scale-105 transition">
            Ver dicas
          </button>
        </div>
      </div>

      {/* Presença */}
      <div className="border border-[#e6d3b3] rounded-xl p-4 text-center flex flex-col">
        <h3 className="font-semibold text-[#7a3e3e] mb-2">
          Confirmar Presença
        </h3>

        <p className="text-sm text-[#6b5b4d] mb-4">
          Oba! Que bom que você vai! Confirme nome e idade dos convidados.
        </p>

        <div className="mt-auto">
          <a
            href="https://wa.me/553175115445?text=Oi%20Alice!%20Confirmo%20minha%20presen%C3%A7a%20no%20seu%20anivers%C3%A1rio!"
            target="_blank"
            className="block w-full bg-[#c96b2c] text-white px-4 py-2 rounded-md hover:scale-105 transition text-center"
          >
            Confirmar presença
          </a>
        </div>
      </div>

      {/* Ausência */}
      <div className="border border-[#e6d3b3] rounded-xl p-4 text-center flex flex-col">
        <h3 className="font-semibold text-[#7a3e3e] mb-2">
          Confirmar Ausência
        </h3>

        <p className="text-sm text-[#6b5b4d] mb-4">
          Não poderá ir? Me avise por favor!
        </p>

        <div className="mt-auto">
          <a
            href="https://wa.me/553175115445?text=Oi%20Alice!%20Infelizmente%20n%C3%A3o%20poderei%20comparecer%20..."
            target="_blank"
            className="block w-full bg-gray-300 text-[#5a4a3a] px-4 py-2 rounded-md hover:scale-105 transition text-center"
          >
            Informar ausência
          </a>
        </div>
      </div>

    </section>
  );
}