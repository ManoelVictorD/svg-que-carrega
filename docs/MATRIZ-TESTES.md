# Matriz de testes do SVG Que Carrega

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

| Camada | Cobertura neste produto | Evidência |
|---|---|---|
| Unidade | Regras puras, validadores, armazenamento, relatório e interface | Vitest com coverage e piso medido |
| Integração | Formulário, resultado, salvos, exportação e importação | Testes de interface e gate visual no CI |
| Ponta a ponta | Exemplo determinístico nos três tamanhos de tela | Console silencioso, axe e regressão visual |
| Fuzz | Entradas aleatórias com semente fixa | `scripts/fuzz.mjs`, 4000 iterações |
| Mutação | Núcleo puro com Stryker e quebra no piso | Workflow semanal de mutação |
| Segurança | SAST, segredos, dependências e cabeçalhos | Semgrep, CodeQL, Gitleaks, TruffleHog, Trivy e ZAP agendado |
| Performance | Orçamento de tamanho, carregamento e deslocamento de layout | `scripts/performance-budget.mjs` |
| Acessibilidade | Teclado, foco visível, contraste e axe | `scripts/teclado-check.mjs` e `scripts/axe-check.mjs` |
| Hardware | Não se aplica quando não há aparelho físico neste recorte, salvo firmware documentado no tipo IoT | Roteiro de bancada no repositório quando couber |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Matriz A65 deste inspetor

Unidade das regras e dos sinais em `tests/produto.test.js`, golden do
resultado em `tests/golden.test.js` com snapshot versionado, frescor das
fontes em `tests/frescor.test.js`, fuzz de entrada hostil em
`scripts/fuzz.mjs`, coverage com piso medido, mutacao Stryker agendada,
console silencioso, axe, regressao visual nos 3 viewports, performance
com orcamento de gzip, teclado, injecao de falha de rede do verificador
de links, segredos, SAST, code scanning e dependencias no CI. Sem
superficie: firmware e HIL, porque nao ha hardware; banco de dados em
servidor, porque nao ha servidor; contrato de API, porque nao ha API.
