# Integra — Gestão do Conhecimento para novos colaboradores

Trabalho acadêmico da disciplina de **Sistemas Corporativos** (Sistemas de Informação).

O **Integra** é uma plataforma de **onboarding** da empresa fictícia **Maré Logística S.A.**, uma operadora de logística portuária com cerca de 300 funcionários e as áreas Operações, Comercial, TI, RH e Financeiro. Nela, novos colaboradores:

- aprendem os processos da empresa;
- consultam especialistas internos;
- acompanham trilhas de conhecimento;
- registram o que aprendem.

O objetivo é **demonstrar na prática os conceitos de Gestão do Conhecimento (GC)**. O sistema é organizado pelo **modelo SECI (Nonaka & Takeuchi)**. Cada tela mostra um selo colorido com a etapa SECI e o conceito aplicado. Passe o mouse sobre o selo, ou navegue até ele com Tab, para ler a explicação.

---

## Conceitos de GC aplicados

| Funcionalidade do Integra | Etapa SECI | Conceito de GC |
|---|---|---|
| Início e checklist da 1ª semana | Internalização | Onboarding estruturado |
| Trilhas de Conhecimento e quiz | Internalização (explícito → tácito) | Aprender fazendo |
| Base de Processos (busca, tags, versões) | Combinação (explícito → explícito) | Memória organizacional |
| Especialistas — "Quem sabe o quê" | Socialização (tácito → tácito) | Páginas amarelas |
| Pedidos de mentoria | Socialização | Mentoria e aprendizagem pela observação |
| Mapa de conhecimento | Socialização + Combinação | Mapeamento do conhecimento |
| Fórum de Dúvidas | Socialização + Externalização | Comunidade de prática |
| "Transformar em documento" | Externalização + Combinação | Codificação do conhecimento |
| Diário de Aprendizado e mural | Externalização (tácito → explícito) | Reflexão e lições aprendidas |
| Pontos, medalhas e ranking | Todas as etapas | Cultura de compartilhamento |
| Painel de GC (só gestor) | Combinação | Auditoria e métricas do conhecimento |

A página **"Sobre a GC"**, no menu, explica cada conceito e traz o diagrama do modelo SECI. Ela serve de apoio para a apresentação.

### Perfis (login simulado, sem senha)

| Perfil | Personas | O que pode fazer |
|---|---|---|
| **Colaborador novo** | Ana Beatriz Lima, Lucas Ferreira, Juliana Santos | Seguir trilhas, fazer perguntas, aceitar respostas às próprias perguntas, escrever no diário, pedir mentoria |
| **Especialista** | Roberto Almeida, Fernanda Costa, Marcos Oliveira, Patrícia Mendes, Carlos Nogueira | Responder perguntas, criar e editar documentos, transformar respostas em documento, aceitar ou recusar mentorias |
| **Gestor** | Helena Rocha, Ricardo Teixeira | Tudo o que os outros perfis fazem, mais o **Painel de GC** |

O botão laranja **"Trocar perfil"**, no topo da tela, troca de persona a qualquer momento.

---

## Como rodar no seu computador

Pré-requisito: ter o **Node.js 18 ou mais recente** instalado (baixe em https://nodejs.org).

Abra um terminal na pasta do projeto e rode:

```bash
npm install        # instala as dependências (só na primeira vez)
npm run dev        # abre o modo de desenvolvimento em http://localhost:5173
```

Para testar a versão final, igual à que vai para o Netlify:

```bash
npm run build      # gera a pasta dist/
npm run preview    # abre o site em http://localhost:4173
```

> Todos os dados ficam salvos **no próprio navegador** (`localStorage`). Para voltar ao estado inicial, use **Configurações → Restaurar dados de demonstração**.

---

## Como publicar no Netlify (plano gratuito)

O site é 100% estático: não tem backend, banco de dados, chaves de API nem variáveis de ambiente. O arquivo `netlify.toml` já configura o comando de build, a pasta publicada e o redirecionamento de rotas. Com isso, recarregar qualquer página funciona sem erro 404.

### Opção A — Arrastar a pasta `dist/` (a mais rápida)

1. No terminal, dentro da pasta do projeto, rode `npm install` e depois `npm run build`.
2. Acesse **https://app.netlify.com/drop** e faça login (ou crie uma conta grátis).
3. Arraste a pasta **`dist`** (não a pasta do projeto inteira) para a área indicada na página.
4. Em alguns segundos, o Netlify mostra o endereço do site, algo como `https://nome-aleatorio.netlify.app`.
5. (Opcional) Em **Site configuration → Change site name**, troque o nome, por exemplo para `integra-mare`.

> Na opção A, o redirecionamento de rotas vem do arquivo `public/_redirects`, que é copiado para dentro de `dist/` no build.

### Opção B — Conectar um repositório do GitHub (atualiza sozinho a cada alteração)

1. Crie um repositório no GitHub e envie a pasta do projeto. **Não** envie `node_modules` nem `dist`; o arquivo `.gitignore` já cuida disso.
2. Em **https://app.netlify.com**, clique em **Add new site → Import an existing project → GitHub** e autorize o acesso.
3. Escolha o repositório. Confira as configurações, que o Netlify já preenche a partir do `netlify.toml`:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Clique em **Deploy**. Em cerca de 1 minuto o site estará no ar.
5. A partir daí, cada envio (`git push`) ao GitHub publica uma nova versão automaticamente.

---

## Roteiro de demonstração (5 minutos)

> Antes de começar, abra **Configurações → Restaurar dados de demonstração** para partir dos dados originais. Na tela de login, as três personas do roteiro têm o selo **"Roteiro da demo"**.

| Tempo | Perfil | O que mostrar |
|---|---|---|
| 0:00 | — | **Tela de login**: apresente a Maré Logística e os 3 perfis. Explique que a navegação segue o modelo SECI (as letras S, E, C e I aparecem no menu). |
| 0:30 | **Ana Beatriz Lima** (novo) | **Início**: % de onboarding, próxima etapa recomendada, checklist (marque um item) e mentor designado. Passe o mouse no selo **"Internalização"**. |
| 1:00 | Ana | **Trilhas → Integração Maré → "Como as áreas se conectam"**: responda o quiz (respostas certas: 2ª opção nas três perguntas), clique em **Concluir módulo**, responda **"O que você aprendeu e como vai aplicar?"** e mostre que o texto foi para o **Diário**. *(Internalização → Externalização)* |
| 1:45 | Ana | **Fórum → Fazer pergunta**. Exemplo: "Como solicitar a pesagem VGM de um contêiner?", área Operações, tags `vgm, pesagem`. *(Socialização)* |
| 2:15 | **Roberto Almeida** (especialista) | Trocar perfil → Início mostra a pergunta em **"Perguntas aguardando um especialista"**. Abra a pergunta e **responda**. *(Externalização: o tácito vira texto)* |
| 2:45 | Ana | Trocar perfil → abra a pergunta e clique em **Aceitar resposta**. Mostre que o colaborador novo **não** vê o botão de transformar em documento (permissões). |
| 3:05 | Roberto | Trocar perfil → na resposta aceita, clique em **Transformar em documento**. O conteúdo já vem pré-preenchido. Publique. Mostre o aviso "nasceu da discussão…" com o link de volta e o selo **"Virou documento"** no fórum. *(Combinação)* |
| 3:40 | Roberto | **Base de Processos**: busque "pesagem" e mostre que o documento novo aparece. Abra um documento antigo (ex.: *Procedimento de recebimento de contêiner*) e mostre o **histórico de versões**, os **documentos relacionados** e o 👍/👎. |
| 4:05 | **Helena Rocha** (gestora) | **Painel de GC**: funil SECI (Combinação subiu para 13), documentos no mês, perguntas sem resposta, tempo médio de 1ª resposta, **lacunas de conhecimento** (ex.: #faturamento) e **risco de perda de conhecimento**. |
| 4:35 | Helena | **Especialistas → Mapa de conhecimento**: passe o mouse sobre uma pessoa (ex.: Fernanda Costa) e mostre as competências que só ela domina (em vermelho). Feche em **Sobre a GC** com o diagrama SECI e a tabela de conceitos. |

---

## Tecnologias

React 18, Vite, TypeScript, Tailwind CSS, React Router, Zustand (com `persist`), Recharts, lucide-react e Fuse.js. O site não faz chamadas a APIs externas.

## Estrutura do código

```
src/
  components/    componentes reutilizáveis (Layout, Selo SECI, Modal, Avatar, Logo…)
  pages/         uma pasta por módulo (inicio, trilhas, processos, forum, diario…)
  store/         stores Zustand: dados (persistidos), sessão e avisos (toasts)
  data/          dados de demonstração (colaboradores, trilhas, documentos, fórum…)
  lib/           busca (Fuse.js), indicadores do painel, pontuação, markdown, SECI
  types/         tipos TypeScript
```

Todos os indicadores e pontos são **calculados a partir dos dados do estado**. Nada fica fixo no código, então qualquer ação feita durante a apresentação aparece no painel na hora.
