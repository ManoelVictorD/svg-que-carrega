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
