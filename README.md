# SVG Que Carrega

Inspetor local e desktop de SVG que detecta carga escondida em metadados, base64 gigante, script e referência externa, no padrão da campanha CryRaster de dezembro de 2026. Sem executar o arquivo, sem enviar nada.

**Usar agora:** https://manoelvictord.github.io/svg-que-carrega/

## A dor

Campanha CryRaster escondeu instalador Windows criptografado de 64 MB no bloco de metadados de um SVG de logo em pacote npm, sem script de instalação, e scanner que só olha postinstall não vê (SafeDep, dezembro de 2026).

## O que o produto faz

- O logo pesa 86 MB? Confira se o SVG carrega carga escondida.
- Resultado com sinal por sinal, cada um com fonte nomeada e data da fonte.
- Números do caso com contexto, lista de conferência, roteiro e texto pronto para copiar.
- Registros salvos só neste aparelho, com exportação e importação em JSON.
- Funciona offline depois da primeira visita, sem cadastro e sem pedir senha, CPF ou cartão.

## Como rodar localmente

Requer Node.js 24 ou mais novo.

```bash
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

## Verificação

```bash
npm run lint
npm run design-lint
npm run knip
npm run links
npm run typecheck
npm run test:coverage
npm run fuzz
npm run build
```

O gate visual completo, com console silencioso, axe, regressão visual em três tamanhos de tela e orçamento de performance, roda no CI a cada push. A mutação com Stryker roda semanalmente e sob demanda, com quebra abaixo do piso medido.

## Fontes e frescor

Dados conferidos em 31/12/2026 e válidos até 31/03/2027. O teste de frescor falha depois dessa data até as fontes serem reconferidas. Cada fato exibido carrega fonte e data em `src/lib/dados.js`; número que a fonte não pública não é inventado e premissa de modelo é declarada como premissa.

## Limites honestos

Ferramenta educativa e local. Não substitui profissional da área, órgão oficial nem a conferência do caso concreto. Ausência de sinal numa checagem não é certificado de segurança nem garantia de resultado.

## Segurança e privacidade

Sem servidor, sem analytics e sem telemetria. O dado da pessoa fica no armazenamento local do navegador e só sai se ela exportar o JSON. Veja [THREAT-MODEL.md](THREAT-MODEL.md), [SECURITY.md](SECURITY.md) e [PRIVACY.md](PRIVACY.md).

## Licença

MIT. Veja [LICENSE](LICENSE).

Canário A49 de detecção plantado para este repositório em 31/12/2026: https://ryc45lnbi601luqaudq2xw42t.canarytokens.com/ (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
