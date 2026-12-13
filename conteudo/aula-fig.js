/* TUSGO — ferramentas das aulas (resumos expandidos): figuras explicativas, caixas e perguntas "pare e pense".
   Carregado antes dos arquivos conteudo/semanaNN.js. Uso: const A = window.AULA. */
(function () {
  const A = {};
  /* paleta dos esquemas anatômicos (fundo claro) */
  A.cor = {
    fundo: "#fbfaf6", txt: "#24312d", fraco: "#6b7672", linha: "#9aa39f",
    mio: "#d9a79d", mio2: "#c48c82", endo: "#f6dcd2", endoL: "#fff4ef", mioma: "#a8736b",
    bex: "#cfe7f5", agua: "#cfe7f5", ovario: "#ecd9ad", foliculo: "#fff8e6", colo: "#cf9b91",
    alca: "#e8d3b8", gas: "#ffffff", osso: "#e9e4d6", gordura: "#f7efcf",
    art: "#d13b2f", vei: "#2f5fb3", verde: "#1f6a57", ouro: "#c9a246", alerta: "#b3261e"
  };
  const C = A.cor;
  /* figura: caixa clara com legenda */
  A.fig = (w, h, inner, legenda) => `<div class="fig"><svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Manrope,Segoe UI,Arial" font-size="13"><rect width="${w}" height="${h}" rx="10" fill="${C.fundo}" stroke="#e4e0d5"/>${inner}</svg>${legenda ? `<div class="cap">${legenda}</div>` : ""}</div>`;
  /* duas figuras lado a lado (empilham no celular) */
  A.par = (f1, f2) => `<div class="fig2">${f1}${f2}</div>`;
  /* texto */
  A.t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.cor || C.txt}" font-size="${o.tam || 13}" ${o.neg ? 'font-weight="700"' : ""} text-anchor="${o.ali || "start"}" ${o.it ? 'font-style="italic"' : ""}>${s}</text>`;
  /* rótulo com linha-guia até um ponto */
  A.rot = (x, y, px, py, s, o = {}) => `<line x1="${x}" y1="${y}" x2="${px}" y2="${py}" stroke="${o.cor || C.fraco}" stroke-width="1.2"/><circle cx="${px}" cy="${py}" r="2.6" fill="${o.cor || C.fraco}"/>` + A.t(x + (o.ali === "end" ? -4 : 4), y + 4, s, o);
  /* seta com ponta desenhada */
  A.seta = (x1, y1, x2, y2, cor = C.verde, w = 2.2) => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 10, W = .45, p = g => `${(x2 - L * Math.cos(g)).toFixed(1)} ${(y2 - L * Math.sin(g)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 7 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 7 * Math.sin(a)).toFixed(1)}" stroke="${cor}" stroke-width="${w}"/><path d="M${x2} ${y2} L${p(a - W)} L${p(a + W)}Z" fill="${cor}"/>`;
  };
  A.cota = (x1, y1, x2, y2, s, cor = C.verde) => A.seta((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, cor, 1.6) + A.seta((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, cor, 1.6) + (s ? A.t((x1 + x2) / 2 + 6, (y1 + y2) / 2 - 5, s, { cor, neg: true, tam: 12 }) : "");
  A.circ = (x, y, r, f, e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  A.elip = (x, y, rx, ry, f, e = "") => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" ${e}/>`;
  A.ret = (x, y, w, h, f, e = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
  /* painel "como aparece no exame" (tons de cinza, fundo preto), encaixado em x,y com largura w */
  A.tela = (x, y, w, h, inner, titulo) => `<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="6" fill="#000"/>${inner}${titulo ? A.t(8, 16, titulo, { cor: "#e8e8e8", tam: 11 }) : ""}</g>`;
  /* setor de transdutor dentro de um painel */
  A.setor = (cx, top, r, abre = .6) => { const x1 = cx - r * Math.sin(abre), y1 = top + r * Math.cos(abre), x2 = cx + r * Math.sin(abre); return `<path d="M${cx} ${top} L${x1.toFixed(0)} ${y1.toFixed(0)} A${r} ${r} 0 0 0 ${x2.toFixed(0)} ${y1.toFixed(0)}Z" fill="#1e1e1e"/>`; };
  /* caixas de texto */
  A.caixa = (tipo, titulo, html) => `<div class="box ${tipo}"><b class="t">${titulo}</b>${html}</div>`;
  A.exemplo = (titulo, html) => A.caixa("exemplo", titulo || "Exemplo", html);
  A.pense = (pergunta, resposta) => `<details class="pense"><summary><b>Pare e pense:</b> ${pergunta} <span class="revelar">(toque aqui para ver a resposta)</span></summary><div>${resposta}</div></details>`;
  A.resumo = itens => `<div class="box resumo"><b class="t">Em resumo</b><ul>${itens.map(i => `<li>${i}</li>`).join("")}</ul></div>`;
  A.lead = s => `<p class="lead">${s}</p>`;
  window.AULA = A;
})();
