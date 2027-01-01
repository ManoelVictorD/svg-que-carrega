# Modelo de ameaças do SVG Que Carrega

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/svg-que-carrega. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.


## Catalogo A57 a A64 neste inspetor de SVG

| Item | Aplicacao neste produto | Evidencia |
|---|---|---|
| A57 | Matriz viva recortada para carga escondida em imagem: metadado gigante, base64 longo, script, foreignObject e referencia externa no padrao CryRaster | Sinais nomeados em `src/lib/core.js` com fonte e data |
| A58 | ASVS nivel 1 na pagina e no desktop; o arquivo colado e entrada hostil e nunca e executado nem renderizado com script | Analise so de texto em `analisarSvg`, sem rede |
| A59 | Sem LLM ou agente no produto; instrucao escondida em metadado e tratada como dado suspeito, nao como ordem para a ferramenta | Entropia e razao de metadados medidos trecho a trecho |
| A60 | KEV cruzado com o lockfile; alerta de code scanning aberto reprova a passada ate correcao na causa | Dependabot, Trivy e CodeQL no CI |
| A61 | Release com SBOM e atestacao conferida; desktop sem instalador distribuido declarado como limite honesto | `scripts/verificar-atestacao.sh` e `docs/DESKTOP.md` |
| A62 | Superficie desktop Electron e web estatica; sem cloud propria, Kubernetes ou IoT | `electron/main.cjs` com sandbox e navegacao bloqueada |
| A63 | Humano: logo vindo de pacote novo ou autor desconhecido nao ganha confianca pelo nome; a ferramenta manda pedir o arquivo original limpo | Sinal de origem npm e lista de conferencia |
| A64 | Deteccao e resposta: arquivo grave tem roteiro de isolamento, bloqueio de pacote e rotacao de credencial se algo executou | `docs/RUNBOOK.md` e roteiro do resultado |

Matriz A65: as camadas de teste deste inspetor, com evidencia ou superficie inexistente nomeada, estao em `docs/MATRIZ-TESTES.md`.

Canário A49 de detecção plantado para este repositório em 31/12/2026: https://ryc45lnbi601luqaudq2xw42t.canarytokens.com/ (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
