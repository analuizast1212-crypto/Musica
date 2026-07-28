import Orçamento from "@/componentes/orcamento";
import Aulas from "@/componentes/aulas";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
        {/* Efeito de fundo */}
        <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 py-16 lg:py-24 lg:grid-cols-2">

          {/* Conteúdo */}
          <div>
            <span className="inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
              Professor de Música • Isaac Vinicius
            </span>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-zinc-900 dark:text-white">
              Transforme sua paixão pela música em{" "}
              <span className="text-blue-800">
                conhecimento e performance.
              </span>
            </h1>

            <p className="mt-8 max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-zinc-600 dark:text-zinc-300">
              Aulas de teclado, violão, guitarra, bateria, contrabaixo e teoria
              musical para crianças, jovens e adultos. Uma metodologia moderna,
              personalizada e focada na evolução de cada aluno.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
              <Orçamento></Orçamento>
              <Aulas></Aulas>
            </div>

          </div>

          {/* Imagem */}
          <div className="flex justify-center py-6 lg:py-0">
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl bg-blue-800/20 blur-2xl"></div>

              <img
                src="/isaac3.png"
                alt="Professor Isaac Vinicius"
                className="relative w-full max-w-[420px] h-auto rounded-3xl object-cover shadow-2xl lg:h-[550px] lg:w-[420px]"
              />
            </div>
          </div>

        </div>
      </section>

      {/* Sobre */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-3xl font-bold text-zinc-900 dark:text-white">
              Sobre <span className="text-blue-800">Isaac Vinicius</span>
            </h2>

            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Minha trajetória na música começou ainda na infância, aos seis anos, quando tive meu primeiro contato com o violão. A partir desse momento, desenvolvi minha habilidade de forma totalmente autodidata, aprendendo por observação, prática constante e dedicação. Com o tempo, ampliei meu domínio para outros instrumentos, como guitarra, contrabaixo, bateria e teclado, construindo uma formação musical baseada na experiência e no aperfeiçoamento contínuo.
            </p>

            <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Aos oito anos, iniciei minha atuação como músico em igrejas, ambiente que contribuiu significativamente para o desenvolvimento da minha técnica, sensibilidade musical e experiência em apresentações ao vivo. Ao longo da minha trajetória, tive a oportunidade de atuar em diferentes igrejas, casamentos, bandas, gravações em estúdio e diversos eventos, recebendo convites para projetos em diferentes contextos. Hoje, levo para cada trabalho o compromisso com a excelência, a versatilidade e a dedicação, buscando sempre oferecer uma experiência musical de alta qualidade.
            </p>
          </div>

          <div className="rounded-2xl bg-blue-800 p-8 text-white shadow-2xl">
            <h3 className="text-3xl font-bold">
              Por que estudar conosco?
            </h3>

            <p className="mt-3 text-blue-100 leading-7">
              Nossa metodologia une teoria e prática para proporcionar um aprendizado
              eficiente, dinâmico e adaptado aos objetivos de cada aluno.
            </p>

            <ul className="mt-8 space-y-6">
              <li className="flex gap-4">
                <span className="text-2xl">🎯</span>
                <div>
                  <h4 className="font-semibold text-lg">Ensino Personalizado</h4>
                  <p className="text-blue-100">
                    Plano de estudos desenvolvido de acordo com seu nível, ritmo de
                    aprendizagem e objetivos musicais.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">🎼</span>
                <div>
                  <h4 className="font-semibold text-lg">Metodologia Moderna</h4>
                  <p className="text-blue-100">
                    Aulas que combinam teoria, prática e repertório para tornar o
                    aprendizado mais leve e eficiente.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">🎵</span>
                <div>
                  <h4 className="font-semibold text-lg">Flexibilidade de Horários</h4>
                  <p className="text-blue-100">
                    Opções de aulas presenciais e online com horários adaptados à sua
                    rotina.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">🏆</span>
                <div>
                  <h4 className="font-semibold text-lg">Evolução Contínua</h4>
                  <p className="text-blue-100">
                    Acompanhamento constante do desempenho para garantir resultados
                    consistentes e motivadores.
                  </p>
                </div>
              </li>

              <li className="flex gap-4">
                <span className="text-2xl">🎹</span>
                <div>
                  <h4 className="font-semibold text-lg">Para Todas as Idades</h4>
                  <p className="text-blue-100">
                    Aulas destinadas a crianças, jovens e adultos, do nível iniciante ao
                    avançado.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Modalidades */}
      <section className="bg-white py-24 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
              Nossos Cursos
            </span>

            <h2 className="mt-5 text-4xl font-bold text-zinc-900 dark:text-white">
              Modalidades de Aula
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg text-zinc-600 dark:text-zinc-300">
              Desenvolva seu talento com aulas práticas e personalizadas para todas
              as idades, do nível iniciante ao avançado.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">

            {/* Teclado */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🎹
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Teclado
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Aprenda teoria musical, leitura de partituras, técnica e execução de
                repertórios variados com acompanhamento personalizado.
              </p>
            </div>

            {/* Violão */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🎸
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Violão
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Desenvolva acordes, ritmos, dedilhados e técnicas de acompanhamento
                para tocar suas músicas favoritas com confiança.
              </p>
            </div>

            {/* Guitarra */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🎸
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Guitarra
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Aprenda técnicas de solo, improvisação, escalas, riffs e repertórios
                dos mais diversos estilos musicais.
              </p>
            </div>

            {/* Bateria */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🥁
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Bateria
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Desenvolva coordenação motora, percepção rítmica e técnicas para
                executar diferentes estilos com segurança.
              </p>
            </div>

            {/* Contrabaixo */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🎼
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Contrabaixo
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Aprenda técnicas de groove, harmonia, improvisação e linhas de baixo
                que dão sustentação à música.
              </p>
            </div>

            {/* Canto */}
            <div className="group flex flex-col rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-800">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                🎤
              </div>

              <h3 className="text-2xl font-bold text-zinc-900 dark:text-white">
                Canto
              </h3>

              <p className="mt-4 flex-1 leading-7 text-zinc-600 dark:text-zinc-300">
                Aprimore respiração, afinação, projeção vocal e interpretação para
                cantar com técnica e segurança.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Tipos de Aula */}
      <section className="bg-zinc-50 py-24 dark:bg-zinc-950">
        <div className="mx-auto max-w-7xl px-6">

          <div className="text-center">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-600 dark:bg-blue-900/30 dark:text-blue-300">
              Modalidades
            </span>

            <h2 className="mt-5 text-4xl font-bold text-zinc-900 dark:text-white">
              Escolha a modalidade ideal para você
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Oferecemos diferentes formatos de ensino para atender às suas
              necessidades, proporcionando uma experiência de aprendizado dinâmica,
              personalizada e eficiente.
            </p>
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">

            {/* Aula Individual */}
            <div className="group rounded-3xl border border-zinc-200 bg-white p-10 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-800 hover:shadow-2xl dark:border-zinc-700 dark:bg-zinc-900">

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-3xl">
                  👤
                </div>

                <div>
                  <h3 className="text-3xl font-bold text-zinc-900 dark:text-white">
                    Aulas Individuais
                  </h3>

                  <p className="text-zinc-500 dark:text-zinc-400">
                    Atenção exclusiva para acelerar sua evolução.
                  </p>
                </div>
              </div>

              <p className="mt-8 leading-8 text-zinc-600 dark:text-zinc-300">
                Ideal para alunos que desejam um acompanhamento totalmente
                personalizado, com conteúdos adaptados ao seu nível de conhecimento,
                objetivos e ritmo de aprendizagem.
              </p>

              <ul className="mt-8 space-y-4">
                <li>✔ Plano de estudos personalizado.</li>
                <li>✔ Evolução mais rápida.</li>
                <li>✔ Horários flexíveis.</li>
                <li>✔ Acompanhamento individual.</li>
                <li>✔ Repertório escolhido pelo aluno.</li>
              </ul>

              <button className="mt-10 w-full rounded-xl bg-blue-800 py-4 font-semibold text-white transition hover:bg-blue-900">
                Solicitar Orçamento
              </button>
            </div>

            {/* Aula em Grupo */}
            <div className="group rounded-3xl bg-gradient-to-br from-blue-800 to-blue-900 p-10 text-white shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 text-3xl">
                  👥
                </div>

                <div>
                  <h3 className="text-3xl font-bold">
                    Aulas em Grupo
                  </h3>

                  <p className="text-blue-100">
                    Aprenda junto com outros músicos.
                  </p>
                </div>
              </div>

              <p className="mt-8 leading-8 text-blue-100">
                Uma experiência colaborativa que estimula o trabalho em equipe, a
                prática musical em conjunto e o desenvolvimento da comunicação e da
                percepção sonora.
              </p>

              <ul className="mt-8 space-y-4 text-blue-50">
                <li>✔ Interação entre os alunos.</li>
                <li>✔ Desenvolvimento do trabalho em equipe.</li>
                <li>✔ Prática de repertórios coletivos.</li>
                <li>✔ Ambiente motivador e colaborativo.</li>
                <li>✔ Excelente custo-benefício.</li>
              </ul>

              <button className="mt-10 w-full rounded-xl bg-white py-4 font-semibold text-blue-600 transition hover:bg-zinc-100">
                Agendar uma Aula
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-zinc-100 py-16 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center lg:flex-row lg:text-left">

          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-wider text-blue-600">
              Agende uma aula
            </span>

            <h2 className="mt-2 text-3xl font-bold text-zinc-900 dark:text-white">
              Comece sua jornada musical hoje mesmo.
            </h2>

            <p className="mt-4 text-zinc-600 dark:text-zinc-300">
              Entre em contato para conhecer nossa metodologia, tirar dúvidas e
              solicitar um orçamento sem compromisso.
            </p>
          </div>

          <Orçamento></Orçamento>

        </div>
      </section>
      <footer className="bg-blue-900 text-zinc-300">
        <div className="mx-auto max-w-7xl px-6 py-16">

          <div className="grid gap-12 md:grid-cols-3">

            {/* Sobre */}
            <div>
              <h3 className="text-2xl font-bold text-white">
                Studio Music
              </h3>

              <p className="mt-4 leading-7 text-zinc-400">
                Ensino musical de qualidade para crianças, jovens e adultos.
                Desenvolva seu talento com aulas personalizadas e professores
                qualificados.
              </p>
            </div>

            {/* Contato */}
            <div>
              <h4 className="text-lg font-semibold text-white">
                Contato
              </h4>

              <ul className="mt-4 space-y-3">
                <li>📞 (35) 9 9862-6289</li>
                <li>✉️ contato@studiomusic.com</li>
                <li>📍 Lavras - MG</li>
              </ul>
            </div>

            {/* Horário */}
            <div>
              <h4 className="text-lg font-semibold text-white">
                Horário de Atendimento
              </h4>

              <ul className="mt-4 space-y-3">
                <li>Segunda a Sexta</li>
                <li>08:00 às 18:00</li>
              </ul>
            </div>

          </div>

          <div className="mt-12 border-t border-zinc-800 pt-6 text-center text-sm text-black">
            © {new Date().getFullYear()} Ana Luiza Souza - Todos os direitos reservados.
          </div>

        </div>
      </footer>
    </main>
  );
}