// A204 (2027-01-01): ESP-08 guarda de webview no Electron e ESP-14
// cobertura de ramificacoes de validarEntrada e avaliar (ISTQB CTFL
// v4.0). Ramificacoes inventariadas: entrada ausente, sem nome,
// tamanho invalido nas tres formas, conteudo curto, origem fora da
// lista, entrada valida; veredito grave, atencao e ok; base64 nas
// faixas gigante, longo e ausente; metadado dominante, presente e
// ausente; origem npm e origem comum.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { avaliar, validarEntrada } from "../src/lib/core.js";

const LIMPO = "<svg xmlns='http://www.w3.org/2000/svg'><rect width='10' height='10'/></svg>";
const base = { nomeArquivo: "logo.svg", tamanhoKb: 2, conteudo: LIMPO, origem: "site" };

describe("A204 ESP-08 guarda de webview", () => {
  const main = readFileSync(join(process.cwd(), "electron/main.cjs"), "utf8");
  it("webviewTag desligado e will-attach-webview recusando", () => {
    expect(main).toContain("webviewTag: false");
    expect(main).toContain("will-attach-webview");
    expect(main).toContain("delete webPreferences.preload");
    expect(main).toContain("web-contents-created");
  });
});

describe("A204 ESP-14 ramificacoes de validarEntrada", () => {
  it("entrada ausente ou nao objeto", () => {
    expect(validarEntrada(null)).toHaveLength(1);
    expect(validarEntrada("x")).toHaveLength(1);
  });
  it("cada campo invalido soma um erro", () => {
    expect(validarEntrada({ ...base, nomeArquivo: "" })).toHaveLength(1);
    expect(validarEntrada({ ...base, tamanhoKb: 0 })).toHaveLength(1);
    expect(validarEntrada({ ...base, tamanhoKb: 500001 })).toHaveLength(1);
    expect(validarEntrada({ ...base, tamanhoKb: Number.NaN })).toHaveLength(1);
    expect(validarEntrada({ ...base, conteudo: "<svg/>" })).toHaveLength(1);
    expect(validarEntrada({ ...base, origem: "pen-drive" })).toHaveLength(1);
    expect(validarEntrada(base)).toEqual([]);
  });
});

describe("A204 ESP-14 ramificacoes de avaliar", () => {
  it("entrada invalida devolve erros sem veredito", () => {
    const r = avaliar({ ...base, nomeArquivo: "" }, "2027-01-01");
    expect(r.ok).toBe(false); expect(r.erros.length).toBeGreaterThan(0);
  });
  it("svg limpo cai na faixa ok sem base64 nem metadado", () => {
    const r = avaliar(base, "2027-01-01");
    expect(r.veredito).toBe("ok");
    expect(r.sinais.some((s) => s.titulo.includes("Sem base64"))).toBe(true);
    expect(r.sinais.some((s) => s.titulo.includes("Sem bloco"))).toBe(true);
  });
  it("base64 longo e metadado presente geram atencao", () => {
    const conteudo = "<svg><metadata>" + "A".repeat(9000) + "</metadata><rect/></svg>";
    const r = avaliar({ ...base, tamanhoKb: 40, conteudo }, "2027-01-01");
    expect(["atencao", "grave"]).toContain(r.veredito);
    expect(r.sinais.some((s) => s.nivel === "atencao")).toBe(true);
  });
  it("metadado dominante com base64 gigante e origem npm e grave", () => {
    const conteudo = "<svg><metadata>" + "B".repeat(12000) + "</metadata></svg>";
    const r = avaliar({ ...base, tamanhoKb: 12, conteudo, origem: "npm" }, "2027-01-01");
    expect(r.veredito).toBe("grave");
    expect(r.sinais.some((s) => s.titulo.includes("pacote npm"))).toBe(true);
  });
});
