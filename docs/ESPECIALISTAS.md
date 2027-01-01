# Especialistas e vereditos do SVG Que Carrega

Produto do tipo Desktop, lote de 31/12/2026, row 4002 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Campanha CryRaster escondeu instalador Windows criptografado de 64 MB no bloco de metadados de um SVG de logo em pacote npm, sem script de instalação, e scanner que só olha postinstall não vê (SafeDep, dezembro de 2026).

Inspetor local e desktop de SVG que detecta carga escondida em metadados, base64 gigante, script e referência externa, no padrão da campanha CryRaster de dezembro de 2026. Sem executar o arquivo, sem enviar nada.

## Fatos deste documento

- Campos de entrada: nomeArquivo, tamanhoKb, origem, conteudo.
- Fontes com data: cryraster (2026-12-18); metadado (2026-12-18); svg-script (2026-12-18).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| tauri-apps/tauri (Desktop) | Aplicativo desktop com frontend web e superfície minima: o inspetor roda local, sem rede e sem executar o SVG analisado | electron/main.cjs com contextIsolation, sandbox e navegação bloqueada; docs/DESKTOP.md |
| ActivityWatch/activitywatch (A108, 2026-12-31) | Local-first de verdade: dado sensível fica no aparelho e a análise não depende de servidor | src/lib/core.js analisarSvg puro e local; nenhum fetch no produto; THREAT-MODEL.md |
| fonttools/fonttools (A108, 2026-12-31) | Arquivo de fonte e imagem se le por estrutura, não por extensao: metadados, blocos base64 e entropia medidos trecho a trecho | src/lib/core.js: maiorBase64, razaoMetadata, entropiaMetadata e magicSuspeito com testes em tests/produto.test.js |
| projectdiscovery/nuclei (Cybersecurity) | Varredura por sinais nomeados, cada um com fonte e data, em vez de veredito opaco | sinais com fonte/dataFonte em src/lib/dados.js e relatório sinal por sinal em src/lib/relatorio.js |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos ESP-01 a ESP-21 na correcao de 2026-12-31

Referencia, decisao e evidencia por departamento, amarrados ao HEAD auditado e reverificados nesta passada. N/A somente por superficie inexistente nomeada.

| Departamento | Veredito | Evidencia neste produto |
|---|---|---|
| ESP-01 produto | PASSA | inspetor de SVG com carga escondida no padrao CryRaster de 64 MB em metadado, recorte em `docs/PRODUTO.md` |
| ESP-02 arquitetura | PASSA | nucleo puro `analisarSvg` em `src/lib/core.js`, validadores e armazenamento local separados, sem servidor |
| ESP-03 UX/UI | PASSA | layout inspetor com marca de laboratorio, sinal por sinal com fonte e roteiro de isolamento |
| ESP-04 front-end | PASSA | Vite com DOM por textContent; o conteudo do arquivo nunca vira marcacao nem script |
| ESP-05 back-end/API | N/A | sem servidor nem API; superficie inexistente, a analise roda no aparelho |
| ESP-06 dados/BI | N/A | sem painel de BI; superficie inexistente, as metricas sao do arquivo inspecionado |
| ESP-07 mobile | PASSA | pagina responsiva conferida em viewport de celular no gate visual, alvos de toque de 44px |
| ESP-08 desktop | PASSA | Electron com sandbox, isolamento de contexto, navegacao externa bloqueada e permissoes negadas por padrao em `electron/main.cjs` |
| ESP-09 IoT/embarcado | N/A | sem hardware ou firmware; superficie inexistente nomeada |
| ESP-10 cloud/DevOps/SRE | PASSA | Pages por workflow, uptime, frescor das fontes e runbook de operacao em `docs/` |
| ESP-11 seguranca ofensiva | PASSA | exemplos hostis de metadado e base64 nos testes, fuzz de entrada e assinatura de executavel detectada |
| ESP-12 defensiva/AppSec | PASSA | CSP, frame-buster, SAST, segredos, dependencias e code scanning tratados na causa |
| ESP-13 privacidade/LGPD | PASSA | arquivo colado nao sai do aparelho; sem conta, sem telemetria e sem envio |
| ESP-14 QA/testes | PASSA | matriz A65 em `docs/MATRIZ-TESTES.md`, golden de resultado, mutacao Stryker e gate visual |
| ESP-15 performance | PASSA | orcamento de gzip e budget medido em `scripts/performance-budget.mjs` |
| ESP-16 acessibilidade | PASSA | axe nos 3 viewports, teclado, foco visivel e cores forcadas em `src/styles.css` |
| ESP-17 codigo limpo | PASSA | lint real, knip, format check e nenhum monolito de UI |
| ESP-18 documentacao/DX | PASSA | README com a dor e fontes datadas, desktop e dicionario de dados em `docs/` |
| ESP-19 release/supply chain | PASSA | lockfile, actions por SHA com actions.lock, SBOM e atestacao conferida |
| ESP-20 observabilidade/incidente | PASSA | runbook do inspetor, SLO e resposta a incidente em `docs/` |
| ESP-21 dados/ML/IA | N/A | sem modelo de ML; superficie inexistente, deteccao por sinais deterministicos e entropia |

## Passada ESP-08 a ESP-14 de 2027-01-01 (A204)

HEAD base: 32c9d7dd55976e3b69e1ac5468ef14fbd1339cee. Superficie
conferida no codigo antes de cada veredito.

- ESP-08 Desktop: PASSA. O app Electron nao habilitava webview,
  mas tambem nao recusava anexacao: agora webviewTag fica desligado
  de forma explicita e electron/main.cjs registra
  will-attach-webview em toda janela, inclusive criada depois via
  web-contents-created, removendo preload e preloadURL, forcando
  nodeIntegration falso, contextIsolation e sandbox ligados e
  recusando a anexacao. Prova estatica em
  tests/a204-ramificacoes.test.js.
- ESP-09 IoT/embarcado: N/A. Sem firmware nem aparelho; busca por
  firmware, mqtt e sensor so devolve documentos de matriz.
- ESP-10 Cloud/DevOps/SRE: PASSA. Ensaio DiRT em docs/SLO.md com
  cenarios de pagina fora do ar e release desktop defeituosa.
- ESP-11 Seguranca ofensiva: N/A. Sem conta: a ferramenta e local e
  nao pede senha, como declara o proprio relatorio gerado; nao ha
  mecanismo de bloqueio a testar.
- ESP-12 AppSec: PASSA. Revisao de desenho registrada aqui: a
  decisao de analisar o SVG como texto, sem renderizar nem
  executar, foi conferida contra o requisito de nao rodar script do
  arquivo inspecionado e de nao enviar o arquivo para fora; o
  desenho atende e a guarda de webview desta passada fecha a
  superficie que faltava nomear.
- ESP-13 Privacidade/LGPD: N/A. Sem controlador nem operador
  tratando dado pessoal: o arquivo inspecionado nao sai da maquina
  de quem usa.
- ESP-14 QA: PASSA. Ramificacoes de validarEntrada e avaliar
  exercitadas em tests/a204-ramificacoes.test.js com inventario no
  cabecalho; cobertura nao e prova de correcao.
