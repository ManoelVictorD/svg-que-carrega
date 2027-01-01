
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!e.nomeArquivo) erros.push('Informe o nome do arquivo SVG.');
  if (!Number.isFinite(e.tamanhoKb) || e.tamanhoKb <= 0 || e.tamanhoKb > 500000) erros.push('Informe o tamanho do arquivo em KB, entre 1 e 500000.');
  if (!e.conteudo || e.conteudo.length < 20) erros.push('Cole o conteúdo do SVG ou ao menos o trecho inicial com os metadados.');
  if (!['npm', 'site', 'email', 'repositorio', 'outro'].includes(e.origem)) erros.push('Informe de onde o arquivo veio.');
  return erros;
}
function maiorBlocoBase64(texto) {
  let maior = 0; let total = 0;
  for (const m of texto.matchAll(/[A-Za-z0-9+/=]{200,}/g)) {
    maior = Math.max(maior, m[0].length); total += m[0].length;
  }
  return { maior, total };
}
function entropia(texto) {
  if (!texto) return 0;
  const freq = new Map();
  for (const c of texto) freq.set(c, (freq.get(c) || 0) + 1);
  let h = 0;
  for (const n of freq.values()) { const p = n / texto.length; h -= p * Math.log2(p); }
  return arredondar(h, 2);
}
export function analisarSvg(e) {
  const texto = e.conteudo || '';
  const meta = /<metadata[\s>][\s\S]*?<\/metadata>/i.exec(texto);
  const metaTexto = meta ? meta[0] : '';
  const base64 = maiorBlocoBase64(texto);
  const desenho = texto.replace(metaTexto, '');
  const achados = {
    temMetadata: Boolean(meta),
    metadataKb: arredondar(new Blob([metaTexto]).size / 1024, 1),
    maiorBase64: base64.maior,
    totalBase64: base64.total,
    scripts: (texto.match(/<script[\s>]/gi) || []).length,
    foreignObject: (texto.match(/<foreignObject[\s>]/gi) || []).length,
    handlers: (texto.match(/\son[a-z]+\s*=/gi) || []).length,
    refsExternas: (texto.match(/(?:href|src)\s*=\s*["']https?:\/\//gi) || []).length,
    dataUris: (texto.match(/data:[a-z]+\/[a-z0-9.+\-]+;base64,/gi) || []).length,
    comentarios: (texto.match(/<!--/g) || []).length,
    entropiaMetadata: entropia(metaTexto.slice(0, 20000)),
    desenhoKb: arredondar(new Blob([desenho]).size / 1024, 1),
    razaoMetadata: 0,
    magicSuspeito: /UlNWRw|TVqQAAM|TVpQ|UlNWR/.test(texto),
  };
  achados.razaoMetadata = e.tamanhoKb > 0 ? arredondar((achados.metadataKb / e.tamanhoKb) * 100, 1) : 0;
  let pontos = 0;
  if (achados.maiorBase64 >= 100000) pontos += 45; else if (achados.maiorBase64 >= 10000) pontos += 30;
  else if (achados.maiorBase64 >= 1000) pontos += 15;
  if (achados.razaoMetadata >= 90) pontos += 30; else if (achados.razaoMetadata >= 50) pontos += 20;
  else if (achados.razaoMetadata >= 20) pontos += 10;
  if (achados.magicSuspeito) pontos += 25;
  if (achados.scripts > 0) pontos += 20;
  if (achados.handlers > 0) pontos += 12;
  if (achados.foreignObject > 0) pontos += 10;
  if (achados.refsExternas > 0) pontos += 8;
  if (e.tamanhoKb >= 1024 && achados.desenhoKb < 20) pontos += 15;
  achados.pontos = limitar(pontos, 0, 100);
  return achados;
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const a = analisarSvg(e);
  const grave = a.pontos >= 60;
  const suspeito = !grave && a.pontos >= 25;
  const r = resultadoBase(grave ? 'grave' : suspeito ? 'atencao' : 'ok',
    grave ? 'Carga escondida provável' : suspeito ? 'Suspeito, não abra no projeto' : 'Sem sinal de carga',
    grave ? 'CARGA ESCONDIDA: NÃO USE ESTE SVG' : suspeito ? 'SUSPEITO: ISOLAR E CONFERIR' : 'SEM SINAL DE CARGA ESCONDIDA',
    grave
      ? `O arquivo ${e.nomeArquivo} tem ${numero(e.tamanhoKb)} KB, mas o desenho visível ocupa cerca de ${numero(a.desenhoKb, 1)} KB no trecho colado. O bloco de metadados e o tamanho do base64 são o padrão da campanha CryRaster: instalador criptografado escondido em logo SVG, sem script de instalação para o scanner ver.`
      : suspeito
        ? `O arquivo ${e.nomeArquivo} juntou sinais que um logo comum não tem. Não é prova de malware, mas e motivo para isolar, conferir a origem e pedir o SVG original limpo.`
        : `O arquivo ${e.nomeArquivo} não mostrou metadado gigante, base64 longo, script nem referência externa no trecho analisado. Isso não é certificado de seguranca: e ausência de sinal nesta checagem local.`);
  r.metricas = [
    { rotulo: 'Pontuação de risco', valor: `${a.pontos}/100`, contexto: grave ? 'faixa grave' : suspeito ? 'faixa de atenção' : 'faixa baixa' },
    { rotulo: 'Tamanho declarado', valor: `${numero(e.tamanhoKb)} KB`, contexto: `origem: ${e.origem}` },
    { rotulo: 'Metadados no trecho', valor: `${numero(a.metadataKb, 1)} KB`, contexto: `${numero(a.razaoMetadata, 1)}% do arquivo` },
    { rotulo: 'Maior bloco base64', valor: `${numero(a.maiorBase64)} caracteres`, contexto: `entropia dos metadados: ${numero(a.entropiaMetadata, 2)} bits por caractere` },
    { rotulo: 'Scripts e handlers', valor: `${a.scripts} script, ${a.handlers} handler`, contexto: `${a.refsExternas} referência externa, ${a.foreignObject} foreignObject` },
  ];
  if (a.maiorBase64 >= 10000) r.sinais.push(sinal('grave', 'Base64 gigante dentro de imagem', `Maior bloco com ${numero(a.maiorBase64)} caracteres. Logo vetorial comum não carrega isso: na CryRaster eram 86 MB de SVG para um logo de 734 bytes, com instalador de 64 MB criptografado nos metadados.`, 'cryraster'));
  else if (a.maiorBase64 >= 1000) r.sinais.push(sinal('atencao', 'Base64 longo para um logo', `Maior bloco com ${numero(a.maiorBase64)} caracteres. Pode ser fonte ou imagem embutida legítima, mas precisa de explicação do fornecedor.`, 'cryraster'));
  else r.sinais.push(sinal('ok', 'Sem base64 longo', 'Nenhum bloco base64 de 1000 caracteres ou mais no trecho analisado.', 'cryraster'));
  if (a.razaoMetadata >= 50) r.sinais.push(sinal('grave', 'Metadado domina o arquivo', `Os metadados ocupam ${numero(a.razaoMetadata, 1)}% do tamanho declarado. O desenho e a menor parte do arquivo, exatamente o truque de esconder carga em imagem.`, 'cryraster'));
  else if (a.temMetadata) r.sinais.push(sinal('atencao', 'Há bloco de metadados', `Metadados de ${numero(a.metadataKb, 1)} KB no trecho. Metadado legítimo existe, mas deve ser pequeno e legível, não um bloco opaco.`, 'metadado'));
  else r.sinais.push(sinal('ok', 'Sem bloco de metadados', 'Nenhum elemento metadata no trecho colado.', 'metadado'));
  if (a.magicSuspeito) r.sinais.push(sinal('grave', 'Assinatura de executável ou contêiner', 'O base64 contém o início típico de executável Windows ou do contêiner usado na campanha. Trate como malware até prova em contrário, sem executar nada.', 'cryraster'));
  if (a.scripts > 0 || a.handlers > 0) r.sinais.push(sinal('grave', 'SVG com código executável', `${a.scripts} elemento script e ${a.handlers} atributo de evento. SVG de logo não precisa executar código; aberto no navegador, isso roda na origem da pagina.`, 'svg-script'));
  if (a.refsExternas > 0) r.sinais.push(sinal('atencao', 'Referência externa', `${a.refsExternas} referência para fora do arquivo. Imagem que busca recurso externo pode rastrear quem abre e mudar depois da revisao.`, 'svg-script'));
  if (e.origem === 'npm') r.sinais.push(sinal('atencao', 'Veio de pacote npm', 'Confira se o pacote tem script de instalacao, quem pública, há quanto tempo existe e se outro pacote do mesmo autor guarda chave ou decodificador. Na CryRaster o kit vinha dividido em três pacotes e nenhum rodava na instalacao.', 'cryraster'));
  r.listaConferencia = [
    'Não execute, não abra em editor que renderize script e não commite o arquivo.',
    'Compare o tamanho do SVG com o desenho: logo de poucos KB não pode pesar megabytes.',
    'Procure metadata, script, foreignObject, onload e href externo no texto do arquivo.',
    'Confira a origem: autor novo, pacote sem dependentes e versão recem-publicada aumentam o risco.',
    'Peca o arquivo original ao fornecedor ou redesenhe o logo a partir de fonte confiavel.',
    'Se já entrou no projeto, remova, rode o scanner de dependências e trate a máquina que executou o decodificador como comprometida.',
  ];
  r.roteiro = grave
    ? ['Isolar o arquivo fora do repositório e do build.', 'Bloquear os nomes dos pacotes envolvidos no proxy ou no lockfile.', 'Procurar o mesmo base64 em outros arquivos e pacotes do projeto.', 'Trocar credenciais que a máquina exposta podia ler, se algo foi executado.', 'Registrar o achado com hash do arquivo, sem anexar a carga.']
    : ['Guardar este relatório junto da revisao do arquivo.', 'Repetir a checagem a cada atualização do pacote ou do logo.', 'Preferir SVG limpo, sem metadado opaco, vindo da fonte oficial.'];
  r.alertas = ['Esta checagem le texto colado no seu aparelho e não executa o arquivo. Ausência de sinal não prova que o arquivo e seguro.'];
  r.textoPronto = `Revisao do arquivo ${e.nomeArquivo} (${numero(e.tamanhoKb)} KB, origem ${e.origem}): pontuacao de risco ${a.pontos}/100, maior base64 de ${numero(a.maiorBase64)} caracteres, metadados de ${numero(a.metadataKb, 1)} KB. Veredito local: ${r.rotulo}. Não usar até a origem explicar o conteudo.`;
  r.detalhe = a;
  return fechar(r);
}
