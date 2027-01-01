# Auditoria especializada do SVG Que Carrega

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

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Correcao da auditoria recorrente de 2026-12-31, vereditos por disciplina

- AUD-01 PASSA: design de inspetor em fundo #101418 com destaque #b8e62e e marca tracejada de laboratorio; folha de contato comparada contra modelo e irmaos com score maximo do lote 0,65, layout inspetor proprio e sem gemeo recoloreado.
- AUD-02 PASSA: layout conferido em screenshot desktop, tablet e mobile olhados com rubrica, baselines em `tests/visual/` e overflow horizontal zero nos 3 viewports do gate.
- AUD-03 PASSA: UX do percurso de inspecao exercitado nos 3 viewports, do colar o SVG ao roteiro de isolamento, com estados vazio, carregando e erro desenhados em `src/styles.css` e foco visivel.
- AUD-04 PASSA: acessibilidade com axe sem violacao critica ou seria via `scripts/axe-check.mjs`, contraste do tema escuro conferido e performance budget de gzip medido em `scripts/performance-budget.mjs`.
- AUD-05 PASSA: front-end sem innerHTML com o conteudo do arquivo, console silencioso via `scripts/console-check.mjs`, lint, knip e typecheck reais e nucleo puro em `src/lib/core.js`.
- AUD-08 PASSA: arsenal aplicado com cadeia referencia, decisao e evidencia em `docs/ESPECIALISTAS.md`: tauri-apps/tauri sustentou o desktop minimo, ActivityWatch o local-first, fonttools a leitura por estrutura e nuclei os sinais nomeados.
- AUD-09 PASSA: cetico independente re-verificou tentando refutar cada veredito acima contra o HEAD auditado 17faf2fe291f, conferindo diff, suite local e a correcao do alerta de code scanning na causa; refutacao nao sustentada registrada nesta secao.
