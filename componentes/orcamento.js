"use client";

import { Info } from "lucide-react";
import { useState } from "react";

export default function Orcamento() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botão */}
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-3 font-semibold text-white transition hover:bg-blue-900"
      >
        <Info size={18} />
        Solicitar Orçamento
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-6xl overflow-hidden rounded-3xl bg-white shadow-2xl max-h-[95vh] overflow-y-auto">

            {/* Cabeçalho */}
            <div className="flex items-center justify-between border-b bg-blue-900 px-8 py-5">
              <div>
                <h2 className="text-2xl font-bold text-white">
                  Solicitar Orçamento
                </h2>

                <p className="text-blue-100">
                  Preencha o formulário para receber uma proposta personalizada.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="text-3xl text-white transition hover:text-red-300"
              >
                ×
              </button>
            </div>

            {/* Corpo */}
            <div className="grid gap-12 p-10 lg:grid-cols-2">

              {/* Informações */}
              <div>
                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                  Solicite um Orçamento
                </span>

                <h2 className="mt-6 text-4xl font-bold leading-tight text-gray-900">
                  Dê o primeiro passo para sua jornada musical.
                </h2>

                <p className="mt-6 text-lg leading-8 text-gray-600">
                  Cada aluno possui objetivos e necessidades diferentes. Por isso,
                  elaboramos um orçamento totalmente personalizado,
                  considerando o instrumento desejado, seu nível de
                  conhecimento, a modalidade das aulas e a frequência ideal para
                  o seu aprendizado.
                </p>

                <p className="mt-4 text-lg leading-8 text-gray-600">
                  Seja para aprender um novo instrumento, desenvolver sua
                  técnica, aperfeiçoar sua performance ou realizar o sonho de
                  tocar música, teremos o maior prazer em acompanhar sua
                  evolução.
                </p>

                <div className="mt-10 space-y-5">

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Aulas presenciais ou online.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Planos personalizados conforme seus objetivos.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Atendimento rápido e orçamento sem compromisso.
                    </p>
                  </div>

                </div>
              </div>

              {/* Formulário */}
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 shadow-lg">

                <h3 className="mb-6 text-2xl font-bold text-gray-900">
                  Solicitar Orçamento
                </h3>

                <form className="space-y-5">

                  <input
                    type="text"
                    placeholder="Nome completo"
                    className="w-full rounded-xl border border-gray-600 px-4 py-3 text-black placeholder:text-black outline-none transition focus:ring-2 focus:ring-blue-800"
                  />

                  <input
                    type="email"
                    placeholder="E-mail"
                    className="w-full rounded-xl border border-gray-600 px-4 py-3 text-black placeholder:text-black outline-none transition focus:ring-2 focus:ring-blue-800"
                  />

                  <input
                    type="tel"
                    placeholder="WhatsApp"
                    className="w-full rounded-xl border border-gray-600 px-4 py-3 text-black placeholder:text-black outline-none transition focus:ring-2 focus:ring-blue-800"
                  />

                  <select className="w-full rounded-xl border text-black border-gray-600 px-4 py-3 outline-none transition focus:ring-2 focus:ring-blue-800">
                    <option>Instrumento desejado</option>
                    <option>Violão</option>
                    <option>Guitarra</option>
                    <option>Teclado</option>
                    <option>Piano</option>
                    <option>Contrabaixo</option>
                    <option>Bateria</option>
                    <option>Canto</option>
                  </select>

                  <select className="w-full rounded-xl border text-black border-gray-600 px-4 py-3 outline-none transition focus:ring-2 focus:ring-blue-800">
                    <option>Nível de conhecimento</option>
                    <option>Iniciante</option>
                    <option>Intermediário</option>
                    <option>Avançado</option>
                  </select>

                  <textarea
                    rows={5}
                    placeholder="Conte um pouco sobre seus objetivos..."
                    className="w-full resize-none rounded-xl border border-gray-600 px-4 py-3 text-black placeholder:text-black outline-none transition focus:ring-2 focus:ring-blue-800"
                  />

                  <button
                    type="submit"
                    className="w-full rounded-xl bg-blue-800 py-4 font-semibold text-white transition hover:bg-blue-900"
                  >
                    Solicitar Orçamento
                  </button>

                </form>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}