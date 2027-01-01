# Runbook do inspetor: SVG Que Carrega

Inspetor local e desktop que le o texto de um SVG e aponta carga
escondida em metadados, base64 gigante, script e referencia externa,
sem executar o arquivo e sem enviar nada. Operar e manter o inspetor
confiavel justamente quando o arquivo inspecionado e o suspeito.

## 1. Subir versao nova do inspetor

1. Rodar `npm test`, `npm run lint` e `npm run build` na arvore nova.
2. Conferir os exemplos: SVG limpo sem sinal, SVG com metadado gigante
   reprovando como carga escondida provavel e SVG com script reprovando
   como codigo executavel.
3. Push na main dispara CI e deploy do Pages; so considerar subida com
   os dois verdes e o alerta de code scanning zerado no HEAD.
4. Abrir https://manoelvictord.github.io/svg-que-carrega/ como usuario
   e repetir a inspecao do exemplo grave na tela publicada.

## 2. Saude e frescor das fontes

- Fontes cryraster, metadado e svg-script conferidas em 31/12/2026 e
  validas ate 31/03/2027; `npm run check:frescor` e o workflow diario
  reprovam ao vencer, e fonte vencida nao se prorroga sem reconferencia.
- Uptime do Pages e CI verde no HEAD sao o sinal de disponibilidade;
  nao ha telemetria de uso, por desenho local-first.
- Gate visual com axe, console silencioso e baselines nos 3 viewports;
  divergencia de screenshot se olha antes de aceitar baseline nova.
- Injecao de falha de rede em `scripts/falha-rede-check.py` prova
  latencia, corte e timeout do verificador de links, nao do inspetor,
  que nao faz rede com o arquivo do usuario.

## 3. Diagnostico de incidente

- Alerta novo de code scanning: ler a regra e o local, corrigir a causa
  no codigo e so entao esperar o fechamento no proximo scan; dispensar
  sem correcao nao e procedimento deste repo.
- Exemplo grave parou de reprovar: rodar `tests/produto.test.js` e
  conferir maiorBase64, razaoMetadata e magicSuspeito em
  `src/lib/core.js` antes de qualquer ajuste de limiar.
- Desktop nao abre o build: conferir `electron/main.cjs`, caminho de
  `dist/index.html` e permissoes negadas; o inspetor nao pede camera,
  microfone nem localizacao para ler um arquivo de texto.
- Pagina fora do ar com CI verde: olhar o workflow de deploy do Pages
  antes de tocar no codigo do inspetor.

## 4. Rollback quando o inspetor erra

Versao que deixa passar carga escondida sai do ar primeiro e se corrige
depois: republicar o commit anterior conhecido bom pela API, sem
reescrever historico, repetir os tres exemplos na pagina e registrar o
caso no CHANGELOG. Arquivo suspeito nunca entra no repositorio como
fixture real; exemplo hostil e sintetico e pequeno, sempre.

## 5. Escalacao e contatos

Mantenedor: Manoel Victor Duarte, repositorio
ManoelVictorD/svg-que-carrega. Campanha nova escondendo carga em imagem
entra como issue com fonte, data e sinais observados, sem anexar a
carga; vulnerabilidade desta ferramenta vai pelo canal privado de
`SECURITY.md`. Se um SVG grave ja tiver sido executado na maquina de
alguem, a escalacao e o roteiro do proprio resultado: isolar, bloquear
os pacotes, trocar credenciais expostas e registrar hash, nessa ordem.
