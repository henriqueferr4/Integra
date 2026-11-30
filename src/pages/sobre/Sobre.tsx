import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Archive, Brain, FileText, RefreshCw, UserPlus, Users } from 'lucide-react';
import { CONCEITOS } from '../../lib/conceitos';
import { ETAPAS, SECI } from '../../lib/seci';
import { Cabecalho } from '../../components/ui';
import type { EtapaSeci } from '../../types';

const POSICAO: Record<EtapaSeci, string> = {
  S: 'lg:order-1',
  E: 'lg:order-2',
  C: 'lg:order-4',
  I: 'lg:order-3',
};

const EXEMPLO: Record<EtapaSeci, string> = {
  S: 'Ana acompanha Roberto na vistoria do gate e aprende, observando, como ele classifica uma avaria.',
  E: 'Roberto responde no fórum, por escrito, o passo a passo que antes só existia na cabeça dele.',
  C: 'A resposta aceita vira o documento "Como tratar avaria em contêiner", ligado a outros POPs por tags.',
  I: 'Um novo colega estuda o documento na trilha, faz o quiz e passa a aplicar o procedimento sozinho.',
};

export default function Sobre() {
  const lista = Object.values(CONCEITOS);
  return (
    <>
      <Cabecalho
        titulo="Sobre a Gestão do Conhecimento"
        subtitulo="Os conceitos que fundamentam o Integra, de forma resumida, e onde cada um aparece no sistema. Esta página serve de apoio à apresentação do trabalho."
      />

      {/* Tácito x explícito */}
      <section className="mb-8" aria-labelledby="s-tipos">
        <h2 id="s-tipos" className="mb-3 text-lg font-semibold text-slate-900">
          1. Conhecimento tácito × explícito
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="card p-5">
            <div className="mb-2 flex items-center gap-2">
              <Brain className="h-5 w-5 text-orange-600" aria-hidden />
              <h3 className="font-semibold text-slate-900">Tácito</h3>
            </div>
            <p className="text-sm text-slate-700">
              Está na cabeça das pessoas: experiência, intuição, macetes e julgamento. É difícil de escrever e se transmite principalmente pela convivência, pela
              observação e pela prática.
            </p>
            <p className="mt-3 rounded-lg bg-orange-50 p-3 text-sm text-orange-900">
              <strong>Na Maré:</strong> o olhar do Roberto, que em segundos percebe se um contêiner tem avaria grave.
            </p>
          </div>
          <div className="card p-5">
            <div className="mb-2 flex items-center gap-2">
              <FileText className="h-5 w-5 text-sky-700" aria-hidden />
              <h3 className="font-semibold text-slate-900">Explícito</h3>
            </div>
            <p className="text-sm text-slate-700">
              Foi codificado em palavras, números ou diagramas: manuais, procedimentos, políticas, bases de dados. Pode ser armazenado, pesquisado e distribuído
              facilmente.
            </p>
            <p className="mt-3 rounded-lg bg-sky-50 p-3 text-sm text-sky-900">
              <strong>Na Maré:</strong> o “Procedimento de recebimento de contêiner” na Base de Processos.
            </p>
          </div>
        </div>
      </section>

      {/* SECI */}
      <section className="mb-8" aria-labelledby="s-seci">
        <h2 id="s-seci" className="mb-1 text-lg font-semibold text-slate-900">
          2. O modelo SECI (Nonaka & Takeuchi, 1995)
        </h2>
        <p className="mb-4 max-w-3xl text-sm text-slate-600">
          O conhecimento organizacional é criado numa <strong>espiral</strong> de quatro conversões entre tácito e explícito. A cada volta, o conhecimento passa do
          indivíduo para o grupo e para a organização. Abaixo, onde cada funcionalidade do Integra se encaixa:
        </p>
        <div className="relative grid gap-4 lg:grid-cols-2 lg:gap-8">
          {ETAPAS.map((e, i) => {
            const info = SECI[e];
            const funcs = lista.filter((c) => c.etapas.includes(e) && c.etapas.length < 4);
            return (
              <div key={e} className={`relative ${POSICAO[e]}`}>
                <div className={`h-full rounded-xl border-2 p-5 ${info.classes}`} style={{ borderColor: info.cor }}>
                  <div className="mb-2 flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white" style={{ backgroundColor: info.cor }}>
                      {e}
                    </span>
                    <div>
                      <h3 className="font-bold">{info.nome}</h3>
                      <p className="text-xs font-semibold uppercase tracking-wide opacity-80">{info.conversao}</p>
                    </div>
                  </div>
                  <p className="text-sm">{info.descricao}</p>
                  <p className="mt-2 text-sm italic opacity-90">Ex.: {EXEMPLO[e]}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-wide">No Integra:</p>
                  <ul className="mt-1 flex flex-wrap gap-1.5">
                    {funcs.map((f) => (
                      <li key={f.funcionalidade}>
                        <Link to={f.rota} className="chip border-current bg-white/70 hover:bg-white">
                          {f.funcionalidade}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Setas da espiral: S→E, E↓C, C←I, I↑S */}
                <span className="flex justify-center py-1 text-slate-400 lg:hidden" aria-hidden>
                  {i < 3 ? <ArrowDown className="h-5 w-5" /> : <RefreshCw className="h-5 w-5" />}
                </span>
                {e === 'S' && <ArrowRight className="absolute -right-7 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-slate-500 lg:block" aria-hidden />}
                {e === 'E' && <ArrowDown className="absolute -bottom-7 left-1/2 hidden h-6 w-6 -translate-x-1/2 text-slate-500 lg:block" aria-hidden />}
                {e === 'C' && <ArrowLeft className="absolute -left-7 top-1/2 hidden h-6 w-6 -translate-y-1/2 text-slate-500 lg:block" aria-hidden />}
                {e === 'I' && <ArrowUp className="absolute -top-7 left-1/2 hidden h-6 w-6 -translate-x-1/2 text-slate-500 lg:block" aria-hidden />}
              </div>
            );
          })}
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-28 w-28 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border-4 border-white bg-mare-800 text-center text-white shadow-lg lg:flex">
            <RefreshCw className="h-6 w-6" aria-hidden />
            <span className="mt-1 text-[11px] font-semibold leading-tight">
              Espiral do
              <br />
              conhecimento
            </span>
          </div>
        </div>
      </section>

      {/* Outros conceitos */}
      <section className="mb-8" aria-labelledby="s-outros">
        <h2 id="s-outros" className="mb-3 text-lg font-semibold text-slate-900">
          3. Outros conceitos aplicados
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="card p-5">
            <Archive className="mb-2 h-5 w-5 text-mare-600" aria-hidden />
            <h3 className="font-semibold text-slate-900">Memória organizacional</h3>
            <p className="mt-1 text-sm text-slate-700">
              O conjunto de conhecimentos que a empresa preserva ao longo do tempo, independentemente de quem está nela. No Integra, é a Base de Processos com
              versões, autoria e o vínculo com a discussão de origem.
            </p>
          </div>
          <div className="card p-5">
            <Users className="mb-2 h-5 w-5 text-mare-600" aria-hidden />
            <h3 className="font-semibold text-slate-900">Comunidades de prática</h3>
            <p className="mt-1 text-sm text-slate-700">
              Grupos de pessoas que compartilham um ofício e aprendem umas com as outras ao resolver problemas reais (Wenger). O Fórum de Dúvidas e o mural do Diário
              funcionam como a comunidade de prática da Maré.
            </p>
          </div>
          <div className="card p-5">
            <UserPlus className="mb-2 h-5 w-5 text-mare-600" aria-hidden />
            <h3 className="font-semibold text-slate-900">Onboarding e retenção</h3>
            <p className="mt-1 text-sm text-slate-700">
              Um onboarding estruturado reduz o tempo até a produtividade e a rotatividade. Ao mesmo tempo, quando cada novato pergunta e registra, o conhecimento dos
              veteranos é capturado — reduzindo o risco de perdê-lo quando alguém se aposenta ou sai.
            </p>
          </div>
        </div>
      </section>

      {/* Tabela */}
      <section aria-labelledby="s-tabela">
        <h2 id="s-tabela" className="mb-3 text-lg font-semibold text-slate-900">
          4. Funcionalidade → Conceito de GC
        </h2>
        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <th className="px-4 py-3 font-semibold">Funcionalidade do Integra</th>
                <th className="px-4 py-3 font-semibold">Etapa SECI</th>
                <th className="px-4 py-3 font-semibold">Conceito de GC</th>
                <th className="hidden px-4 py-3 font-semibold md:table-cell">Como se aplica</th>
              </tr>
            </thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.funcionalidade} className="border-b border-slate-100 align-top">
                  <td className="px-4 py-3 font-medium">
                    <Link to={c.rota} className="text-slate-800 hover:text-mare-700">
                      {c.funcionalidade}
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <span className="flex flex-wrap gap-1">
                      {c.etapas.map((e) => (
                        <span key={e} className={`chip ${SECI[e].classes}`}>
                          {SECI[e].nome}
                        </span>
                      ))}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{c.conceito}</td>
                  <td className="hidden px-4 py-3 text-slate-600 md:table-cell">{c.explicacao}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-xs text-slate-500">
          Referências: NONAKA, I.; TAKEUCHI, H. <em>Criação de conhecimento na empresa</em>. Rio de Janeiro: Campus, 1997. · WENGER, E. <em>Communities of practice</em>.
          Cambridge University Press, 1998. · DAVENPORT, T.; PRUSAK, L. <em>Conhecimento empresarial</em>. Rio de Janeiro: Campus, 1998.
        </p>
      </section>
    </>
  );
}
