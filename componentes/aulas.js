"use client";

import { Info } from "lucide-react";
import { useState } from "react";

export default function Aulas() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Botão */}
      <button
        onClick={() => setOpen(true)}
        className="w-full sm:w-auto rounded-xl border border-zinc-300 bg-white px-8 py-4 font-semibold text-zinc-800 transition hover:border-blue-600 hover:text-blue-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white">
    
        Conheça as Aulas
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="max-h-[95vh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-white shadow-2xl">

            {/* Cabeçalho */}
            <div className="flex items-center justify-between bg-blue-900 px-8 py-6">
              <div>
                <h2 className="text-3xl font-bold text-white">
                  Conheça as Aulas
                </h2>

                <p className="mt-2 text-blue-100">
                  Descubra como funciona nossa metodologia e tudo o que você
                  aprenderá durante as aulas.
                </p>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="text-4xl font-light text-white transition hover:text-red-300"
              >
                ×
              </button>
            </div>

            {/* Conteúdo */}
            <div className="grid gap-12 p-10 lg:grid-cols-2">

              {/* Coluna Esquerda */}
              <div>
                <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-800">
                  Metodologia
                </span>

                <h3 className="mt-6 text-4xl font-bold leading-tight text-gray-900">
                  Aprenda música no seu ritmo.
                </h3>

                <p className="mt-6 text-lg leading-8 text-gray-600">
                  As aulas são planejadas para atender alunos de todas as
                  idades, respeitando o nível de conhecimento, os objetivos e o
                  tempo de aprendizagem de cada pessoa.
                </p>

                <p className="mt-5 text-lg leading-8 text-gray-600">
                  Nosso método combina teoria, prática e repertório,
                  proporcionando uma evolução constante desde a primeira aula.
                </p>

                <div className="mt-10 space-y-5">

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Aulas presenciais e online.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Conteúdo personalizado para cada aluno.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Desenvolvimento técnico e musical.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Repertório baseado no gosto musical do aluno.
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="mt-3 h-2 w-2 rounded-full bg-blue-800" />
                    <p className="text-gray-700">
                      Acompanhamento contínuo da evolução.
                    </p>
                  </div>

                </div>
              </div>

              {/* Coluna Direita */}
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 shadow-lg">

                <h3 className="mb-8 text-2xl font-bold text-gray-900">
                  O que você aprenderá
                </h3>

                <div className="space-y-5">

                  <div className="rounded-2xl border bg-white p-5 transition hover:shadow-md">
                    <h4 className="text-lg font-bold text-blue-800">
                      🎹 Teclado e Piano
                    </h4>

                    <p className="mt-2 text-gray-600">
                      Leitura musical, acordes, escalas, improvisação e
                      repertório.
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-white p-5 transition hover:shadow-md">
                    <h4 className="text-lg font-bold text-blue-800">
                      🎸 Violão e Guitarra
                    </h4>

                    <p className="mt-2 text-gray-600">
                      Ritmos, solos, dedilhados, harmonia e técnicas modernas.
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-white p-5 transition hover:shadow-md">
                    <h4 className="text-lg font-bold text-blue-800">
                      🥁 Bateria e Contrabaixo
                    </h4>

                    <p className="mt-2 text-gray-600">
                      Coordenação motora, groove, ritmo e prática em conjunto.
                    </p>
                  </div>

                  <div className="rounded-2xl border bg-white p-5 transition hover:shadow-md">
                    <h4 className="text-lg font-bold text-blue-800">
                      🎤 Canto
                    </h4>

                    <p className="mt-2 text-gray-600">
                      Respiração, afinação, projeção vocal e interpretação
                      musical.
                    </p>
                  </div>

                </div>

                <button className="mt-8 w-full rounded-xl bg-blue-800 py-4 font-semibold text-white transition hover:bg-blue-900">
                  Agendar uma Aula Experimental
                </button>

              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}