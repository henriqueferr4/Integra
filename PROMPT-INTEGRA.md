# Prompt — Desenvolvimento da plataforma **Integra**

> Cole este texto inteiro no Claude Code, ou salve como `PROMPT.md` na pasta vazia do projeto e diga: "Leia o PROMPT.md e execute".

---

## 1. Contexto

Você vai desenvolver do zero o **Integra — Gestão do Conhecimento para novos colaboradores**, uma aplicação web para um trabalho acadêmico da disciplina de **Sistemas Corporativos** (curso de Sistemas de Informação).

O Integra é um sistema de **onboarding**. Nele, novos funcionários de uma empresa fictícia:
- aprendem os processos da empresa;
- consultam especialistas internos;
- acompanham trilhas de conhecimento;
- registram o que aprendem.

O objetivo acadêmico é **demonstrar na prática os conceitos de Gestão do Conhecimento (GC)**. Cada funcionalidade deve corresponder a um conceito, e essa relação precisa aparecer na própria interface.

Eu não sou desenvolvedor e não vou mexer no código. Por isso, você deve:
- tomar as decisões técnicas sozinho;
- garantir que tudo funcione;
- me entregar o projeto pronto para publicar.

## 2. Restrição principal: hospedagem no Netlify (plano gratuito)

- O site será publicado como **site estático** no Netlify gratuito.
- **Sem backend próprio, sem banco de dados externo, sem Netlify Functions e sem variáveis de ambiente ou chaves de API.**
- Toda a persistência fica no navegador (`localStorage`), a partir de dados de demonstração (seed) incluídos no código.
- O build precisa ser leve e rápido (`npm run build`), e a saída fica em `dist/`.
- Crie um `netlify.toml` com o comando de build, a pasta de publicação e o redirect de SPA (`/* → /index.html 200`), para que recarregar qualquer rota não dê erro 404.

## 3. Stack obrigatória

- **React 18 + Vite + TypeScript**
- **Tailwind CSS** para estilização
- **React Router** para navegação
- **Zustand** com middleware `persist` para estado e persistência em `localStorage`
- **Recharts** para gráficos
- **lucide-react** para ícones
- **Fuse.js** para busca textual
- Não use nenhuma outra dependência pesada sem necessidade clara.

## 4. Empresa fictícia e dados de demonstração

Crie a empresa fictícia **"Maré Logística S.A."**, uma operadora de logística portuária com cerca de 300 funcionários. Ela tem as áreas **Operações, Comercial, TI, RH e Financeiro**.

A plataforma **não pode parecer vazia**. Crie seeds realistas, em português, em `src/data/`:
- **10 colaboradores**: 3 novos (em onboarding), 5 especialistas e 2 gestores. Cada um tem nome, cargo, área, foto (avatar gerado por iniciais), data de admissão e competências.
- **4 trilhas de conhecimento** (por exemplo: "Integração Maré", "Operações Portuárias", "Atendimento Comercial" e "Ferramentas de TI"). Cada trilha tem de 3 a 5 módulos, e cada módulo tem conteúdo em texto (de 2 a 4 parágrafos) e um quiz de 3 perguntas.
- **12 documentos de processo** (POPs/manuais), como "Procedimento de recebimento de contêiner", "Política de reembolso", "Como abrir chamado de TI". Cada documento tem categoria, tags, autor, data de atualização e conteúdo em Markdown.
- **15 perguntas no fórum**, algumas já respondidas, algumas com resposta marcada como aceita e 2 já promovidas a documento.
- **8 registros de diário de aprendizado** dos colaboradores novos.
- **Checklist da primeira semana** com cerca de 8 itens.

## 5. Perfis e login simulado

- Tela inicial com **login simulado**: o usuário escolhe uma persona em cards, sem senha.
- Três perfis com permissões diferentes:
  - **Colaborador novo**: segue trilhas, faz perguntas, escreve no diário e procura especialistas.
  - **Especialista**: responde perguntas, escreve e edita documentos, promove respostas a documento e atende pedidos de mentoria.
  - **Gestor**: tudo o que os outros fazem, mais o painel de indicadores de GC.
- Botão visível para **trocar de perfil** a qualquer momento, o que facilita a apresentação.
- Nas configurações, um botão **"Restaurar dados de demonstração"** que reseta o `localStorage` para o seed.

## 6. Funcionalidades e conceitos de GC

O sistema deve ser organizado pelo **modelo SECI (Nonaka & Takeuchi)**. Cada módulo exibe um pequeno selo indicando a etapa SECI e o conceito que aplica, com tooltip explicativo.

### 6.1 Início (dashboard do colaborador)
- Saudação, progresso geral do onboarding (%), próxima etapa recomendada e checklist da primeira semana com itens marcáveis.
- Resumo: trilhas em andamento, perguntas abertas e mentor designado.

### 6.2 Trilhas de Conhecimento — **Internalização** (explícito → tácito)
- Lista de trilhas com barra de progresso e filtro por área.
- Página do módulo: conteúdo, botão "Concluir módulo" e quiz no final (resultado imediato, mínimo de 2/3 para aprovar).
- Ao concluir um módulo, o sistema pergunta: **"O que você aprendeu e como vai aplicar?"**. A resposta vai para o Diário.
- Certificado simples na tela ao concluir uma trilha.

### 6.3 Base de Processos — **Combinação** (explícito → explícito)
- Repositório de documentos com **busca (Fuse.js)**, filtro por categoria e tags.
- Página do documento: conteúdo em Markdown, autor, versão e data, "documentos relacionados" (por tags) e avaliação "Este documento foi útil? 👍/👎".
- Especialistas e gestores podem criar e editar documentos. Mantenha um histórico simples de versões.

### 6.4 Especialistas ("Quem sabe o quê") — **Socialização** (tácito → tácito)
- Diretório de pessoas com busca por competência (por exemplo, "despacho aduaneiro", "SAP", "negociação").
- Perfil com competências, área, tempo de casa, documentos escritos e perguntas respondidas.
- Botão **"Solicitar mentoria"**, que abre um formulário com tema, mensagem e horário sugerido. O pedido aparece para o especialista, que pode aceitar ou recusar.
- Visualização em **mapa de conhecimento**: rede ou grade ligando áreas, competências e pessoas. Pode ser em SVG simples.

### 6.5 Fórum de Dúvidas — **Socialização + Externalização** (tácito → explícito)
- Perguntas com título, descrição, tags e área. Respostas, votos e marcação de "resposta aceita".
- Funcionalidade central do trabalho: botão **"Transformar em documento"** em respostas aceitas (visível para especialista e gestor). Ele cria um documento na Base de Processos com o conteúdo pré-preenchido e um link de volta para a discussão de origem.
- Selo "Virou documento" nas perguntas já promovidas.

### 6.6 Diário de Aprendizado — **Externalização**
- Cada colaborador registra o que aprendeu: texto, data, trilha ou módulo relacionado e tags.
- Opção de marcar um registro como **"Compartilhar com a equipe"**. Registros compartilhados aparecem em um mural público e podem ser sugeridos como documento.

### 6.7 Painel de GC (somente gestor)
- **Funil SECI**: gráfico com quantidade de itens em cada etapa (interações e mentorias → respostas e diários → documentos → módulos concluídos).
- Indicadores: % de onboarding concluído por colaborador, documentos criados no mês, perguntas sem resposta, tempo médio até a primeira resposta e documentos mais úteis.
- **Lacunas de conhecimento**: tags com muitas perguntas e poucos documentos, apresentadas como "temas que precisam ser documentados".
- **Risco de perda de conhecimento**: competências que só um especialista domina.
- Gráficos com Recharts, todos calculados a partir dos dados reais do estado (nada fixo no código).

### 6.8 Gamificação leve — **cultura de compartilhamento**
- Pontos por ações: responder (+10), resposta aceita (+20), criar documento (+30), concluir módulo (+15), registrar no diário (+5).
- Medalhas simples (por exemplo, "Primeira contribuição", "Mentor", "Documentador") e ranking por área.

### 6.9 Página "Sobre a Gestão do Conhecimento"
Página didática, acessível pelo menu, explicando de forma clara e curta:
- conhecimento tácito vs. explícito;
- o modelo SECI, com um diagrama das 4 etapas indicando onde cada funcionalidade do Integra se encaixa;
- memória organizacional, comunidades de prática e o papel do onboarding na retenção de conhecimento;
- uma tabela **"Funcionalidade → Conceito de GC"**.

Esta página serve de apoio para a apresentação do trabalho.

## 7. Interface e identidade visual

- Toda a interface em **português do Brasil**.
- Visual de produto corporativo moderno e limpo: barra lateral com navegação, cabeçalho com perfil atual e conteúdo em cards.
- Paleta sugerida: azul-petróleo como cor principal (tema "Maré"), neutros em cinza e um tom de destaque para ações. Cada etapa SECI tem uma cor própria e consistente em todo o sistema.
- Logo simples do Integra em SVG.
- **Responsivo**: funciona bem no celular, com menu recolhível.
- Estados vazios amigáveis, feedback visual (toasts) ao salvar e confirmação antes de excluir.
- Acessibilidade básica: contraste adequado, `alt` em imagens e navegação por teclado nos formulários.

## 8. Organização do código

```
src/
  components/    # componentes reutilizáveis (Card, Badge SECI, Modal, etc.)
  pages/         # uma pasta por módulo
  store/         # stores Zustand (com persist)
  data/          # seeds de demonstração
  lib/           # utilitários (busca, cálculo de indicadores, pontuação)
  types/         # tipos TypeScript
```

Mantenha o código simples e legível, sem abstrações desnecessárias.

## 9. Ordem de execução

Trabalhe em etapas. Ao final de cada uma, rode `npm run build` e corrija qualquer erro antes de seguir:

1. Setup do projeto (Vite, TS, Tailwind, Router, Zustand), layout base, `netlify.toml`.
2. Tipos, seeds e stores com persistência; login simulado e troca de perfil.
3. Trilhas de conhecimento, quiz e diário.
4. Base de processos com busca e versões.
5. Fórum, com "Transformar em documento".
6. Especialistas, mentoria e mapa de conhecimento.
7. Gamificação e painel de GC.
8. Página "Sobre a GC", revisão visual, responsividade e polimento.
9. README e verificação final.

## 10. Critérios de aceite

- `npm install` e `npm run build` funcionam sem erros nem avisos de TypeScript.
- `npm run preview` abre o site e todas as rotas funcionam, inclusive ao recarregar a página.
- O fluxo completo de demonstração funciona:
  1. o colaborador novo faz uma pergunta;
  2. o especialista responde;
  3. a resposta é aceita e transformada em documento;
  4. o documento aparece na busca;
  5. o painel do gestor reflete a mudança.
- Os dados persistem após recarregar a página, e o botão de restaurar demonstração funciona.
- Nenhuma chamada a API externa.

## 11. Entregáveis finais

1. Projeto completo e funcionando.
2. **README.md** em português, com:
   - descrição do Integra e dos conceitos de GC aplicados (tabela funcionalidade → conceito);
   - como rodar localmente;
   - **passo a passo para publicar no Netlify gratuito**, de duas formas: (a) arrastando a pasta `dist/` em app.netlify.com/drop; (b) conectando um repositório do GitHub (build: `npm run build`, publish: `dist`);
   - **roteiro de demonstração** de 5 minutos para a apresentação, indicando qual perfil usar em cada passo.
3. Ao terminar, me mostre um resumo do que foi feito e os comandos que devo rodar.

Se surgir alguma dúvida de implementação, escolha a opção mais simples que atenda aos critérios acima e siga em frente, sem parar para perguntar.
