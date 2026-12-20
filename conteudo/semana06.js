/* TUSGO — aulas da semana 6 (04 a 10/01/2027): endometriose (IDEA), dor pélvica aguda e crônica, infertilidade, DIU e hiperestímulo.
   Versão expandida (20/12/2026): explicações completas, figuras e exemplos. Autoria: Sofia.
   Base: IDEA (Guerriero, UOG 2016; adendos de 2024, paramétrio, e 2025, superficial), ESHRE 2022, Timor-Tritsch (UOG 1998), CDC (DIP 2021; SPR 2024),
   RCOG Green-top 5 (2016), ASRM (2020 e 2026), FOAM (Hum Reprod 2022). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const A = window.AULA, K = A.cor, U = window.USG;
  const { fig, par, t, rot, seta, cota, circ, elip, ret, tela, caixa, exemplo, pense, resumo, lead } = A;

  /* ---------- desenhos comuns da semana ---------- */
  const R = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const BR = "#d6d6d6", AZL = "#7fd3ff", AMAR = "#ffd54f", TEC = "#333", PRETO = "#050505";
  const n1 = v => (+v).toFixed(1);
  // painel com o leque transvaginal já preenchido de tecido (coordenadas locais) e título embaixo
  const leque = (w, h, f = TEC) => `<path d="M${n1(w * .3)} 3 Q${w / 2} ${n1(h * .09)} ${n1(w * .7)} 3 L${w - 3} ${n1(h * .36)} L${w - 3} ${n1(h * .84)} Q${w / 2} ${n1(h * 1.12)} 3 ${n1(h * .84)} L3 ${n1(h * .36)}Z" fill="${f}"/>`;
  const P = (x, y, w, h, inner, tit, sub, f) => tela(x, y, w, h, leque(w, h, f) + inner, "") +
    (tit ? t(x + w / 2, y + h + 16, tit, { ali: "middle", tam: 12, neg: true }) : "") + (sub ? t(x + w / 2, y + h + 31, sub, { ali: "middle", tam: 10.5, cor: K.fraco }) : "");
  const G = (x, y, inner, tit, sub, f) => P(x, y, 255, 140, inner, tit, sub, f);
  const r8 = (x, y, s, o = {}) => t(x, y, s, Object.assign({ cor: AMAR, tam: 11, neg: true }, o)); // rótulo dentro da tela
  const st = (a, b, c, d, cor = AMAR, w = 2) => seta(a, b, c, d, cor, w);
  // útero sagital (colo à esquerda, fundo à direita), como sai no transvaginal
  const ut = (x, y, s = 1, o = {}) => `<path d="M${x - 70 * s} ${y - 18 * s} Q${x - 76 * s} ${y} ${x - 70 * s} ${y + 18 * s} L${x + 10 * s} ${y + 26 * s} L${x + 10 * s} ${y - 26 * s}Z" fill="#686868"/><path d="M${x} ${y} C${x} ${y - 30 * s} ${x + 60 * s} ${y - 52 * s} ${x + 140 * s} ${y - 50 * s} C${x + 210 * s} ${y - 48 * s} ${x + 240 * s} ${y - 20 * s} ${x + 240 * s} ${y} C${x + 240 * s} ${y + 20 * s} ${x + 210 * s} ${y + 48 * s} ${x + 140 * s} ${y + 50 * s} C${x + 60 * s} ${y + 52 * s} ${x} ${y + 30 * s} ${x} ${y}Z" fill="${o.mio || "#747474"}"/>` +
    (o.semEndo ? "" : `<path d="M${x + 40 * s} ${y} C${x + 90 * s} ${y - 12 * s} ${x + 170 * s} ${y - 14 * s} ${x + 205 * s} ${y} C${x + 170 * s} ${y + 14 * s} ${x + 90 * s} ${y + 12 * s} ${x + 40 * s} ${y}Z" fill="#c2c2c2"/><line x1="${x - 66 * s}" y1="${y}" x2="${x + 40 * s}" y2="${y}" stroke="#b8b8b8" stroke-width="${1.6 * s}"/>`);
  // alça (reto): de cima para baixo serosa, muscular (escura), submucosa (clara), mucosa, luz com gás. c = linha central (x => y)
  const alca = (x0, x1, c, e = 1) => {
    const L = (dy) => "M" + Array.from({ length: 21 }, (_, i) => { const x = x0 + (x1 - x0) * i / 20; return `${n1(x)} ${n1(c(x) + dy * e)}`; }).join(" L");
    const l = (dy, cor, w) => `<path d="${L(dy)}" stroke="${cor}" stroke-width="${w * e}" fill="none"/>`;
    return l(16, "#0d0d0d", 20) + l(0, "#e0e0e0", 1.6) + l(4.5, "#141414", 7) + l(10, "#b0b0b0", 4.5) + l(14, "#5c5c5c", 4) + l(17.5, "#f0f0f0", 2);
  };
  const ov = (cx, cy, rx, ry, fol = [], cor = "#8c8c8c") => elip(cx, cy, rx, ry, cor) + fol.map(([a, b, r]) => circ(cx + a, cy + b, r, PRETO)).join("");
  const FOL = [[-.55, -.1, 4], [-.2, .42, 3.5], [.1, -.42, 4], [.5, .2, 4], [.1, .1, 3]];
  const ovn = (cx, cy, rx, ry, k = 1) => ov(cx, cy, rx, ry, FOL.map(([a, b, r]) => [a * rx, b * ry, r * k]));
  const endoma = (cx, cy, r) => circ(cx, cy, r, "#4c4c4c", `stroke="#ececec" stroke-width="2.4"`);
  const curva = (cx, cy, rx, ry, fs) => { const n = fs.length, p = fs.map((f, i) => { const a = i / n * 6.2832; return [cx + rx * f * Math.cos(a), cy + ry * f * Math.sin(a)]; }), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s = q => q.map(n1).join(" "); return `M${s(m(p[n - 1], p[0]))} ` + p.map((q, i) => `Q${s(q)} ${s(m(q, p[(i + 1) % n]))}`).join(" ") + "Z"; };
  const IRR = [1.05, .78, 1.16, .84, 1.02, .74, 1.14, .86, 1.12, .76, .98, .86, 1.18, .8];
  const nod = (cx, cy, rx, ry, f = "#0e0e0e") => `<path d="${curva(cx, cy, rx, ry, IRR)}" fill="${f}"/>`;
  const verm = (d, w = 2.6) => `<path d="${d}" stroke="#e0362c" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const azul = (d, w = 2.6) => `<path d="${d}" stroke="#2f6fdb" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const cal = (x1, y1, x2, y2) => [[x1, y1], [x2, y2]].map(([x, y]) => `<path d="M${x - 4} ${y}h8M${x} ${y - 4}v8" stroke="${AZL}" stroke-width="1.8"/>`).join("") + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${AZL}" stroke-width="1.2" stroke-dasharray="3 3"/>`;
  const caixaF = (x, y, w, h, txt, cor = K.verde, sub) => ret(x, y, w, h, "#fff", `stroke="${cor}" stroke-width="2" rx="8"`) + t(x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 4), txt, { ali: "middle", neg: true, tam: 12, cor }) + (sub ? t(x + w / 2, y + h / 2 + 13, sub, { ali: "middle", tam: 10.5, cor: K.fraco }) : "");
  const bola = (x, y, n, cor = K.alerta) => circ(x, y, 10, cor) + t(x, y + 4, String(n), { ali: "middle", tam: 11.5, neg: true, cor: "#fff" });

  // pelve em corte sagital (esquema claro): frente à esquerda, atrás à direita
  const pelve = (dx = 0) => `<g transform="translate(${dx} 0)">` +
    `<path d="M300 22 Q352 60 344 120 Q336 168 326 258 L352 258 Q366 176 378 122 Q390 60 350 16Z" fill="${K.alca}" stroke="#c9a77c" stroke-width="1.4"/>` + // reto
    `<path d="M112 148 Q108 96 158 98 Q196 102 204 138 Q196 170 158 172 Q120 172 112 148Z" fill="${K.bex}" stroke="#8fb7cc" stroke-width="3"/>` + // bexiga
    `<path d="M150 172 Q160 210 168 258" stroke="#8fb7cc" stroke-width="5" fill="none"/>` + // uretra
    `<path d="M238 160 Q218 136 190 106 Q156 72 176 46 Q204 22 244 52 Q272 78 280 128 Q286 162 268 172 Q250 176 238 160Z" fill="${K.mio}"/>` + // útero
    `<path d="M258 156 Q244 120 206 70" stroke="${K.endo}" stroke-width="9" fill="none" stroke-linecap="round"/>` +
    `<path d="M236 166 Q224 210 216 258 M286 154 Q276 212 250 258" stroke="#c48c82" stroke-width="4" fill="none"/></g>`; // vagina

  /* ======================================================================
     04/01 — IDEA, passos 1 e 2
     ====================================================================== */
  const F_ONDE = fig(540, 276, pelve(-70) +
    [[96, 100, 1], [122, 112, 2], [213, 112, 3], [219, 152, 4], [203, 206, 5], [281, 104, 6], [152, 40, 7]].map(([x, y, n]) => bola(x, y, n)).join("") +
    ["1  bexiga", "2  espaço vesicouterino", "3  torus e uterossacros", "4  fórnice vaginal posterior", "5  septo retovaginal", "6  reto e retossigmoide", "7  útero (adenomiose)"].map((s, i) => t(344, 52 + i * 24, s, { tam: 12.5, neg: i < 2 || i === 6 ? false : true })).join("") +
    t(344, 228, "negrito = compartimento posterior,", { tam: 11, cor: K.fraco }) + t(344, 243, "onde fica a maioria das lesões", { tam: 11, cor: K.fraco }) +
    t(60, 30, "frente", { tam: 11, cor: K.fraco }) + t(312, 30, "trás", { tam: 11, cor: K.fraco }),
    "Corte sagital da pelve. Os pontos onde a endometriose profunda costuma se instalar.");

  const F_PASSOS = fig(540, 160,
    [["1", "útero e anexos", "adenomiose,", "endometrioma"], ["2", "sinais suaves", "dor no ponto,", "ovário fixo"], ["3", "deslizamento", "o reto desliza", "sobre o útero?"], ["4", "nódulos", "na frente", "e atrás"]].map(([n, a, b, c], i) => { const x = 10 + i * 133; return ret(x, 34, 120, 96, "#fff", `stroke="${K.verde}" stroke-width="2" rx="10"`) + bola(x + 60, 34, n, K.verde) + t(x + 60, 70, a, { ali: "middle", neg: true, tam: 13, cor: K.verde }) + t(x + 60, 93, b, { ali: "middle", tam: 11.5 }) + t(x + 60, 109, c, { ali: "middle", tam: 11.5 }) + (i < 3 ? seta(x + 121, 82, x + 132, 82) : ""); }).join(""),
    "IDEA: quatro passos. Do que todo exame já vê (1) ao que exige treino (4). A ordem pode mudar; pular um passo, não.");

  const F_KISS = fig(540, 196,
    G(10, 8, elip(127, 46, 52, 27, "#747474") + elip(127, 46, 26, 7, "#c2c2c2") + ovn(44, 74, 30, 19) + ovn(210, 74, 30, 19) + r8(127, 118, "fundo de saco livre", { ali: "middle", cor: "#e8e8e8" }),
      "normal", "cada ovário no seu lado, e se move") +
    G(275, 8, elip(127, 40, 52, 24, "#747474") + elip(127, 40, 26, 6, "#c2c2c2") + ov(90, 90, 38, 27) + ov(164, 90, 38, 27) + endoma(88, 91, 19) + endoma(166, 90, 20) + st(127, 128, 127, 106),
      "“kissing ovaries”", "colados um no outro, atrás do útero"),
    "Corte transversal. Dois endometriomas que se tocam na linha média: aderências extensas. Procure doença no reto e nas tubas.");

  const F_MOB = fig(540, 196,
    G(10, 8, ut(66, 54, .6) + ovn(206, 100, 28, 18) + `<path d="M126 92 Q150 98 174 100" stroke="${PRETO}" stroke-width="3" fill="none"/>` + st(176, 122, 152, 122, AZL) + st(200, 122, 226, 122, AZL),
      "ovário móvel", "desliza quando você empurra") +
    G(275, 8, ut(66, 54, .6) + ov(146, 96, 34, 22) + endoma(146, 97, 15) + `<path d="M118 82 L126 76 M134 76 L138 70 M152 75 L154 68" stroke="#d0d0d0" stroke-width="2"/>` + r8(190, 120, "não solta"),
      "ovário fixo", "útero e ovário se movem juntos"),
    "Empurre com o transdutor e, com a outra mão, o abdome. Se nada separa os dois, há aderência.");

  const F_ADENO = fig(540, 196,
    G(10, 8, ut(70, 62, .7) + `<path d="${curva(176, 88, 42, 15, IRR)}" fill="#3c3c3c"/>` + [[160, 86], [178, 92], [194, 84]].map(([x, y]) => circ(x, y, 2.6, PRETO)).join("") + nod(150, 108, 24, 8) + st(112, 126, 136, 112),
      "adenomiose externa", "a lesão entra por fora, pela parede de trás") +
    G(275, 8, ov(127, 76, 74, 44) + endoma(122, 76, 33) + circ(98, 58, 3.4, "#fff") + circ(146, 94, 3.4, "#fff"),
      "endometrioma", "vidro fosco, um só lóculo"),
    "Os dois achados do passo 1 que avisam: há grande chance de doença profunda.");

  C("2027-01-04", "35 min", `
${lead("A endometriose é tecido parecido com o endométrio crescendo fora do útero. Durante anos o ultrassom só procurava o cisto do ovário, e o resto ficava para a cirurgia. Hoje um exame bem feito mostra quase toda a doença profunda. O roteiro se chama <b>IDEA</b> e tem quatro passos. Hoje você aprende os dois primeiros, que qualquer exame de rotina já permite fazer.")}

<h3>1. Os três tipos de endometriose</h3>
<table><tr><th>Tipo</th><th>O que é</th><th>O ultrassom vê?</th></tr>
<tr><td><b>Ovariana</b></td><td>endometrioma, o “cisto de chocolate”</td><td>muito bem</td></tr>
<tr><td><b>Profunda</b></td><td>nódulos de fibrose e músculo que penetram ligamentos, vagina, bexiga, intestino e ureter</td><td>muito bem, com treino</td></tr>
<tr><td><b>Superficial</b></td><td>implantes de 1 a 5 mm na superfície do peritônio</td><td>pouco; às vezes, com técnica dedicada</td></tr></table>
${F_ONDE}
<p>A profunda gosta de um lugar: <b>atrás do útero</b>. O fundo de saco é o ponto mais baixo da pelve, e é ali que o sangue menstrual que volta pelas tubas se deposita. Por isso os uterossacros, o torus e o reto são os campeões.</p>
${caixa("dica", "A cirurgia deixou de ser o primeiro exame", "Pela diretriz da <b>ESHRE (2022)</b>, a laparoscopia não é mais o padrão-ouro obrigatório para diagnosticar. Ela fica para quem tem <b>imagem negativa</b> ou não melhora com o tratamento. Seu laudo passou a ter muito mais peso.")}

<h3>2. O roteiro IDEA</h3>
${F_PASSOS}
<p><b>IDEA</b> vem de <i>International Deep Endometriosis Analysis</i> (Guerriero, 2016). É o consenso que padronizou <b>onde olhar</b>, <b>que nome usar</b> e <b>como medir</b>. Guarde a dupla: MUSA = miométrio, IETA = endométrio, IOTA = ovário, <b>IDEA = endometriose</b>.</p>
<p><b>Preparo:</b></p>
<ul><li>O <b>preparo intestinal não é obrigatório</b>. Alguns serviços usam, para tirar gás e fezes do reto.</li>
<li>Deixe <b>um pouco de urina</b> na bexiga: sem ela, o nódulo da parede vesical some entre as dobras.</li>
<li>Antes de começar, pergunte: cólica? dor na relação? dor para evacuar ou urinar na menstruação? sangue nas fezes? Isso diz onde procurar.</li></ul>

<h3>3. Passo 1: útero e anexos</h3>
${F_ADENO}
<p><b>Útero:</b> descreva a posição, a mobilidade e os sinais de <b>adenomiose</b> com os termos do MUSA. A adenomiose da parede <b>posterior e externa</b> costuma estar encostada num nódulo profundo: é a mesma doença entrando por fora.</p>
<p><b>Ovários:</b> conte e meça os <b>endometriomas</b> em três diâmetros. O típico é unilocular, em vidro fosco e quase sem fluxo.</p>
${caixa("prova", "Na prova (2022)", "“O envolvimento intestinal é raro em quem tem endometrioma” estava <b>errada</b>. O endometrioma é um <b>marcador</b> de doença mais extensa. Achou um? Faça os quatro passos.")}
<p><b>Tubas:</b> procure hidrossalpinge. As aderências fecham a ponta da tuba e o líquido se acumula.</p>

<h3>4. Passo 2: os sinais suaves</h3>
<p>São chamados “suaves” (<i>soft markers</i>) porque não mostram a lesão. Mostram que ela <b>provavelmente está por perto</b>. São dois:</p>
<p><b>Dor no ponto.</b> Toque cada região com o transdutor, devagar, e peça uma nota para a dor. Dor forte num lugar específico marca o lugar para examinar com calma no passo 4.</p>
<p><b>Mobilidade do ovário.</b> Empurre o ovário com o transdutor e com a mão no abdome.</p>
${F_MOB}
<p>O ovário normal escorrega ao lado do útero e da parede. O <b>fixo</b> não se separa: ou está preso ao útero, ou à parede lateral, ou ao uterossacro.</p>
${F_KISS}
<p><b>Ovários que se beijam</b> (<i>kissing ovaries</i>): as aderências puxam os dois para trás do útero até se encostarem. É sinal de doença <b>avançada</b>, com mais chance de lesão no intestino e nas tubas.</p>
${caixa("cuidado", "Ovário fixo não é só endometriose", "Cirurgia anterior e infecção pélvica também colam o ovário. O sinal diz “há aderência”; a causa vem do restante do exame e da história.")}
${exemplo("Modelo de laudo", "“Ovário esquerdo medindo 4,8 × 3,6 × 3,9 cm, com formação cística unilocular de conteúdo em vidro fosco de 3,4 × 3,0 × 3,1 cm, sem fluxo interno (<b>endometrioma</b>). Ovário <b>fixo</b> à parede posterior do útero, com dor à mobilização. Ver avaliação dos compartimentos a seguir.”")}
${pense("Mulher de 30 anos com cólica forte. Útero normal, ovário esquerdo fixo e dor intensa ao tocar o fórnice posterior à esquerda. Não há endometrioma. O exame terminou?", "Não. Dor no ponto e ovário fixo são <b>sinais suaves</b>: aumentam a chance de doença profunda à esquerda. Siga para o deslizamento e procure nódulo no uterossacro esquerdo.")}
${pense("Por que deixar um pouco de urina na bexiga?", "Com a bexiga vazia, a parede se dobra e esconde o nódulo. Com pouca urina, a parede estica e a lesão aparece como um espessamento escuro.")}
${resumo([
  "Três tipos: ovariana, profunda (nódulo sólido) e superficial (implantes de 1–5 mm).",
  "IDEA: 1 útero e anexos · 2 sinais suaves · 3 deslizamento · 4 nódulos.",
  "Sinais suaves: dor no ponto e mobilidade dos ovários.",
  "Endometrioma é marcador de doença profunda; kissing ovaries = aderências extensas.",
  "Preparo intestinal não é obrigatório; deixe um pouco de urina na bexiga.",
  "Laparoscopia não é mais o padrão-ouro obrigatório (ESHRE 2022)."
])}
<p class="ref muted small">Leitura: Guerriero et al., IDEA, UOG 2016;48:318-32; ESHRE Endometriosis Guideline, 2022.</p>`);

  /* ======================================================================
     05/01 — IDEA, passos 3 e 4
     ====================================================================== */
  const retoY = x => 112, retoP = x => 104 - 18 * Math.exp(-((x - 120) ** 2) / 2600);
  const F_SLIDE = fig(540, 216,
    P(10, 8, 255, 160, ut(66, 60, .72) + `<path d="M40 88 Q110 104 224 98 L224 106 Q110 112 40 98Z" fill="${PRETO}"/>` + alca(12, 243, x => 110) + st(120, 146, 84, 146, AZL, 2.4) + st(134, 146, 170, 146, AZL, 2.4),
      "positivo = desliza", "o reto passa livre atrás do útero") +
    P(275, 8, 255, 160, ut(66, 60, .72) + alca(12, 243, retoP) + nod(120, 88, 34, 10) + st(120, 150, 120, 118) + r8(134, 150, "preso"),
      "negativo = não desliza", "reto puxado e colado: Douglas fechado"),
    "Sinal do deslizamento (sliding sign), em tempo real. Um vídeo curto no laudo vale mais que a foto.");

  const mini = (x, retro) => `<g transform="translate(${x} 0)">` +
    `<path d="M196 26 Q238 70 226 130 Q220 160 216 196 L240 196 Q250 150 256 122 Q264 60 226 20Z" fill="${K.alca}" stroke="#c9a77c" stroke-width="1.2"/>` +
    (retro ? `<path d="M118 152 Q104 130 118 112 Q136 92 168 74 Q200 60 208 84 Q210 112 184 128 Q160 142 142 160 Q128 164 118 152Z" fill="${K.mio}"/><path d="M130 142 Q150 116 184 94" stroke="${K.endo}" stroke-width="7" fill="none" stroke-linecap="round"/>` :
      `<path d="M134 150 Q116 130 92 100 Q66 68 84 50 Q108 34 140 58 Q166 80 172 126 Q176 152 160 160 Q144 164 134 150Z" fill="${K.mio}"/><path d="M154 148 Q142 112 106 72" stroke="${K.endo}" stroke-width="7" fill="none" stroke-linecap="round"/>`) + `</g>`;
  const F_DOIS = fig(540, 246, mini(0, false) + mini(270, true) +
    bola(188, 138, 1, K.verde) + bola(178, 74, 2, K.verde) + bola(428, 138 + 14, 1, K.verde) + bola(492, 98, 2, K.verde) +
    t(130, 218, "útero em anteversão", { ali: "middle", neg: true, tam: 12 }) + t(400, 218, "útero em retroversão", { ali: "middle", neg: true, tam: 12 }) +
    t(130, 234, "1 atrás do colo · 2 atrás do corpo e fundo", { ali: "middle", tam: 10.5, cor: K.fraco }) + t(400, 234, "1 atrás do colo · 2 fundo contra o reto", { ali: "middle", tam: 10.5, cor: K.fraco }),
    "O deslizamento se testa em DOIS pontos. Só é positivo se os dois deslizam.");

  const F_CAM = fig(540, 236,
    P(10, 8, 300, 190, [[40, "#e0e0e0", 3], [52, "#141414", 18], [64, "#8a8a8a", 1.6], [75, "#141414", 18], [93, "#b4b4b4", 16], [111, "#5c5c5c", 16], [124, "#f2f2f2", 4]].map(([y, c, w]) => `<path d="M8 ${y} Q150 ${y + 8} 292 ${y}" stroke="${c}" stroke-width="${w}" fill="none"/>`).join("") +
      nod(176, 66, 56, 22) + st(176, 22, 176, 42), "", "") +
    [["serosa", 56], ["muscular: duas faixas escuras", 84], ["submucosa: clara", 110], ["mucosa: cinza", 127], ["luz: linha branca do gás", 143]].map(([s, y]) => `<line x1="304" y1="${y - 4}" x2="322" y2="${y - 4}" stroke="${K.fraco}" stroke-width="1.2"/>` + t(328, y, s, { tam: 12 })).join("") +
    t(328, 30, "nódulo: engrossa a muscular", { tam: 12, neg: true, cor: K.alerta }) + t(328, 174, "a mucosa é quase sempre poupada:", { tam: 11.5 }) + t(328, 190, "a colonoscopia costuma ser normal", { tam: 11.5 }) +
    t(160, 218, "parede da frente do reto, ampliada", { ali: "middle", tam: 12, neg: true }),
    "Cada camada do intestino tem um brilho. A endometriose entra pela serosa e se instala na muscular.");

  const F_RETO = fig(540, 216,
    P(10, 8, 255, 160, ut(66, 48, .62) + alca(12, 243, x => 104) + `<path d="M74 108 Q120 70 172 100 L230 109 Q170 116 120 114 Q90 114 74 108Z" fill="#0e0e0e"/>` + cal(76, 108, 172, 104),
      "nódulo em “cometa”", "uma ponta afinada segue a muscular") +
    P(275, 8, 255, 160, ut(66, 48, .62) + alca(12, 243, x => 108) + `<path d="M66 112 Q90 76 130 78 Q170 76 194 112 Q130 120 66 112Z" fill="#0e0e0e"/>` + [[92, 116], [114, 118], [138, 118], [162, 116]].map(([x, y]) => `<path d="M${x} ${y - 8} l${x < 128 ? -7 : 7} 22" stroke="#0e0e0e" stroke-width="5" stroke-linecap="round"/>`).join("") + st(130, 150, 130, 126),
      "“cocar” (ou chifre de alce)", "faixas escuras entram na submucosa"),
    "Nódulos na parede anterior do reto: sólidos, escuros, presos à muscular.");

  const F_USL = fig(540, 216,
    P(10, 8, 255, 160, elip(127, 52, 46, 26, "#747474") + circ(127, 52, 4, "#c2c2c2") + `<path d="M84 62 Q52 76 26 104 M170 62 Q202 76 228 104" stroke="#a4a4a4" stroke-width="2.4" fill="none"/>` + r8(127, 124, "uterossacros finos", { ali: "middle", cor: "#e8e8e8" }),
      "normal", "quase não se distingue da gordura") +
    P(275, 8, 255, 160, elip(127, 52, 46, 26, "#747474") + circ(127, 52, 4, "#c2c2c2") + `<path d="M170 62 Q202 76 228 104" stroke="#a4a4a4" stroke-width="2.4" fill="none"/><path d="M90 68 Q60 78 30 108" stroke="#0e0e0e" stroke-width="13" fill="none" stroke-linecap="round"/>` + nod(112, 86, 34, 13) + st(40, 138, 56, 102) + r8(130, 124, "torus", {}) + st(142, 112, 126, 98),
      "uterossacro e torus doentes", "faixa escura e grossa, com dor"),
    "Corte transversal do colo. O torus é o ponto, na linha média, onde os dois uterossacros se encontram.");

  const F_SEPTO = fig(540, 250, pelve(-70) + `<line x1="150" y1="172" x2="300" y2="172" stroke="${K.alerta}" stroke-width="1.8" stroke-dasharray="6 4"/>` +
    elip(219, 152, 8, 13, "#5b2a24") + elip(207, 208, 7, 15, "#5b2a24") +
    rot(330, 120, 224, 148, "acima: fórnice vaginal posterior", { tam: 12 }) + t(334, 176, "linha: borda de baixo do lábio", { tam: 12, cor: K.alerta, neg: true }) + t(334, 191, "posterior do colo", { tam: 12, cor: K.alerta, neg: true }) +
    rot(330, 224, 212, 212, "abaixo: septo retovaginal", { tam: 12 }),
    "Uma linha decide o nome. Lesão só no septo é rara; em geral ela desce do fórnice ou do reto.");

  const F_BEX = fig(540, 230,
    `<path d="M26 112 Q22 46 100 44 Q178 46 182 112 Q176 160 104 164 Q32 160 26 112Z" fill="${K.bex}" stroke="#8fb7cc" stroke-width="7"/>` +
    `<path d="M176 92 Q214 30 250 60 Q262 110 214 150 Q190 156 184 130Z" fill="${K.mio}"/>` +
    bola(86, 160, 1) + bola(160, 148, 2) + bola(150, 56, 3) + bola(40, 70, 4) +
    ["1 trígono: perto da uretra", "2 base: encosta no colo e vagina", "3 cúpula: acima, junto ao útero", "4 extra-abdominal"].map((s, i) => t(14, 184 + i * 0, "", {})).join("") +
    t(14, 190, "1 trígono · 2 base · 3 cúpula · 4 extra-abdominal", { tam: 11, neg: true }) + t(14, 207, "base e cúpula são as mais atingidas", { tam: 11, cor: K.fraco }) +
    P(275, 8, 255, 160, elip(92, 62, 70, 36, PRETO, `stroke="#b4b4b4" stroke-width="5"`) + ut(120, 106, .5) + `<path d="${curva(130, 84, 32, 17, IRR)}" fill="#3a3a3a" stroke="#8a8a8a" stroke-width="1"/>` + st(206, 46, 164, 76) + r8(58, 62, "urina", { cor: "#e8e8e8" }),
      "nódulo na bexiga", "escuro, dentro da parede, perto do útero"),
    "As quatro zonas da bexiga e o aspecto do nódulo.");

  const F_URET = fig(540, 216,
    P(10, 8, 255, 160, `<path d="${curva(127, 78, 88, 50, [1, 1.02, .98, 1, 1, 1.02, .98, 1])}" fill="#5e5e5e"/>` + elip(127, 78, 46, 20, "#d0d0d0"),
      "rim normal", "centro claro, sem líquido", "#2b2b2b") +
    P(275, 8, 255, 160, `<path d="${curva(127, 72, 92, 52, [1, 1.02, .98, 1, 1, 1.02, .98, 1])}" fill="#5e5e5e"/>` + `<path d="M74 70 Q90 42 112 58 Q128 38 144 58 Q168 44 180 70 Q170 98 138 94 Q146 118 158 150 L146 152 Q132 122 126 96 Q88 98 74 70Z" fill="${PRETO}"/>` + r8(172, 138, "ureter") + st(170, 132, 156, 130),
      "hidronefrose", "pelve, cálices e ureter cheios", "#2b2b2b"),
    "A doença aperta o ureter em silêncio. Olhe os dois rins em toda suspeita de endometriose profunda.");

  const sup = (x, s1, s2, inner) => P(x, 8, 100, 92, `<path d="M4 54 Q50 48 96 54 L96 78 Q50 96 4 78Z" fill="#6a6a6a"/><path d="M4 54 Q50 48 96 54" stroke="#e4e4e4" stroke-width="2" fill="none"/>` + inner, "", "", "#080808") + t(x + 50, 116, s1, { ali: "middle", tam: 11, neg: true }) + t(x + 50, 130, s2, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_SUPERF = fig(540, 142,
    sup(6, "tecido escuro", "placa na superfície", `<path d="M34 54 Q50 36 68 53 Q52 62 34 54Z" fill="#2a2a2a" stroke="#9a9a9a" stroke-width="1"/>`) +
    sup(113, "cisto com brilho", "foco claro dentro", circ(50, 46, 9, "#080808", `stroke="#cfcfcf" stroke-width="1.6"`) + circ(48, 48, 3, "#fff")) +
    sup(220, "bolsa", "peritônio afundado", `<path d="M34 53 Q40 78 52 78 Q64 78 68 53" fill="#080808" stroke="#e4e4e4" stroke-width="2"/>` + circ(52, 70, 4, "#333", `stroke="#cfcfcf" stroke-width="1.2"`)) +
    sup(327, "cisto único", "uma vesícula", circ(52, 45, 7, "#080808", `stroke="#cfcfcf" stroke-width="1.6"`)) +
    sup(434, "cistos em grupo", "“favo de mel”", [[36, 47], [46, 44], [56, 44], [66, 47], [51, 35], [61, 35]].map(([x, y]) => circ(x, y, 5, "#080808", `stroke="#cfcfcf" stroke-width="1.4"`)).join("")),
    "Endometriose superficial: os cinco achados do adendo IDEA de 2025. Só aparecem com líquido em volta, frequência alta e zoom.");

  const F_BORDA = fig(540, 190,
    `<path d="M40 150 L84 150 Q120 150 150 120 Q190 80 250 84 Q340 92 400 60 Q440 40 500 44" stroke="${K.alca}" stroke-width="32" fill="none" stroke-linecap="round"/><path d="M40 150 L84 150 Q120 150 150 120 Q190 80 250 84 Q340 92 400 60 Q440 40 500 44" stroke="#fff" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    elip(258, 69, 34, 9, "#5b2a24") + t(258, 46, "nódulo", { ali: "middle", neg: true, tam: 12 }) + `<line x1="28" y1="130" x2="28" y2="170" stroke="${K.alerta}" stroke-width="3"/>` + t(20, 184, "borda anal", { tam: 11.5, cor: K.alerta, neg: true }) +
    `<path d="M34 128 Q110 126 138 98 Q170 64 222 62" stroke="${K.verde}" stroke-width="2" stroke-dasharray="5 4" fill="none"/>` + t(28, 70, "distância da borda anal", { tam: 12, cor: K.verde, neg: true }) + t(28, 86, "até o nódulo", { tam: 12, cor: K.verde, neg: true }) +
    t(300, 130, "abaixo dos uterossacros: reto inferior", { tam: 11.5 }) + t(300, 147, "até o fundo uterino: reto superior", { tam: 11.5 }) + t(300, 164, "na altura do fundo: junção retossigmoide", { tam: 11.5 }) + t(300, 181, "acima do fundo: sigmoide", { tam: 11.5 }),
    "O que o cirurgião precisa saber: onde está, quanto mede e a que distância da borda anal.");

  C("2027-01-05", "45 min", `
${lead("Ontem você procurou pistas. Hoje procura a lesão. O passo 3 responde se o espaço atrás do útero está <b>aberto ou colado</b>. O passo 4 encontra, mede e dá nome aos <b>nódulos</b>. É a parte que mais muda a cirurgia, e a que mais caiu nas provas.")}

<h3>1. Passo 3: o sinal do deslizamento</h3>
${F_SLIDE}
<p>O reto e o útero são dois órgãos lisos separados pelo peritônio. No normal, um <b>escorrega</b> sobre o outro. Com a endometriose, o espaço se cola: eles se movem juntos, como uma peça só.</p>
<p><b>Como fazer:</b></p>
<ol><li>Corte sagital, transdutor no fórnice posterior. Bexiga quase vazia.</li>
<li><b>Atrás do colo:</b> empurre o colo com o transdutor, com delicadeza, e olhe a parede da frente do reto.</li>
<li><b>Atrás do corpo e do fundo:</b> ponha a outra mão no abdome e balance o útero entre a mão e o transdutor. Olhe se a alça passa atrás do fundo.</li>
<li>Grave um <b>vídeo</b>. Foto parada não mostra movimento.</li></ol>
${F_DOIS}
${caixa("conta", "Como interpretar", "<b>Positivo</b> = desliza nos dois pontos = Douglas livre. <b>Negativo</b> = não desliza em pelo menos um = Douglas <b>obliterado</b>. Cuidado com a armadilha do nome: aqui, “positivo” é a notícia boa.")}
${caixa("prova", "Na prova (2018)", "“Perda do deslizamento é sinal de adenomiose” estava <b>errada</b>. É sinal de <b>obliteração do fundo de saco</b>.")}
<p>O mesmo teste vale na frente: a bexiga deve escorregar sobre o útero. Depois de cesárea ela pode estar presa sem ter endometriose.</p>

<h3>2. Passo 4: a cara do nódulo profundo</h3>
<p>O nódulo profundo é feito de glândulas, muita <b>fibrose</b> e músculo. Isso explica tudo o que você vê: ele é <b>sólido</b>, <b>escuro</b>, de borda irregular, com <b>pouco fluxo</b> e <b>dói</b> quando tocado. Pode ter pontinhos císticos, mas não é um cisto.</p>
${caixa("prova", "Na prova (2022)", "“Lesões do compartimento posterior com componente cístico predominante” estava <b>errada</b>. Cisto é o endometrioma, no ovário.")}

<h3>3. Compartimento posterior</h3>
<p><b>Uterossacros e torus.</b> São os locais mais comuns.</p>
${F_USL}
<p>No corte transversal do colo, vá para o lado. O uterossacro normal quase não aparece. O doente é uma <b>faixa escura e grossa</b>. O nódulo na linha média, onde os dois se juntam, é no <b>torus</b>.</p>
<p><b>Fórnice e septo retovaginal.</b> Ficam um acima do outro, e o limite é uma linha.</p>
${F_SEPTO}
<p>Passe uma linha pela <b>borda inferior do lábio posterior do colo</b>. Acima dela é fórnice vaginal; abaixo é septo. Um pouco de gel dentro da vagina ajuda a ver as paredes.</p>
<p><b>Reto e retossigmoide.</b> É o local intestinal <b>mais comum</b>. Primeiro, conheça a parede normal:</p>
${F_CAM}
${F_RETO}
<p>Siga a muscular, aquela faixa escura e lisa, de baixo para cima. O nódulo é um <b>espessamento</b> dela. Quando a ponta afina e continua na faixa, parece um <b>cometa</b>. Quando solta riscos para a submucosa, parece um <b>cocar</b> ou <b>chifre de alce</b>.</p>
${F_BORDA}
${caixa("dica", "O que vai no laudo do intestino", "<b>1.</b> Três diâmetros de cada nódulo. <b>2.</b> Segmento. <b>3.</b> Distância da <b>borda inferior do nódulo até a borda anal</b>. <b>4.</b> Camada mais funda atingida. <b>5.</b> Quanto da circunferência. <b>6.</b> Quantos nódulos: se houver um, procure o segundo.")}
<p>Esses dados decidem entre <b>raspar</b>, retirar um <b>disco</b> ou um <b>segmento</b> do intestino. A obstrução intestinal é <b>rara</b>.</p>

<h3>4. Compartimento anterior</h3>
${F_BEX}
<p>A bexiga tem quatro zonas. A endometriose prefere a <b>base</b> e a <b>cúpula</b>, coladas no útero. O <b>trígono</b> é pouco atingido. O nódulo é um espessamento escuro <b>dentro da parede</b>. Se ele cresce só para dentro da urina, com muito fluxo, pense em tumor da bexiga.</p>

<h3>5. Ureter e rins: o passo que salva um rim</h3>
${F_URET}
<p>O ureter passa rente ao uterossacro, antes de entrar na bexiga. Um nódulo ali pode apertá-lo <b>sem dor nenhuma</b>, e a paciente perde o rim sem perceber. Por isso:</p>
<ul><li>olhe os <b>dois rins</b> em todo exame com suspeita de doença profunda;</li>
<li>no transvaginal, siga o ureter ao lado do colo. Dilatado, ele parece um tubo escuro sem cor no Doppler;</li>
<li>a obstrução vem mais da doença <b>posterior e lateral</b> (uterossacro, paramétrio) que da bexiga.</li></ul>
${caixa("dica", "Paramétrio", "Um adendo do IDEA de 2024 padronizou a busca no <b>paramétrio</b>, o tecido ao lado do colo, por onde passam ureter, artéria uterina e nervos. Nódulo ali pede equipe com urologia.")}

<h3>6. E a endometriose superficial?</h3>
${F_SUPERF}
<p>Até pouco tempo se dizia que ela era invisível. O adendo do IDEA de <b>2025</b> descreveu cinco achados, vistos quando há <b>líquido</b> no fundo de saco, com frequência alta, zoom e <b>sem apertar</b> o transdutor. O melhor lugar para procurar é o Douglas.</p>
${caixa("cuidado", "Exame normal não exclui", "Quando o achado está presente, ele ajuda: a especificidade chega a 96–100%. Mas a sensibilidade fica em 50–65%. Escreva <b>“sem sinais ecográficos de endometriose profunda ou ovariana; o exame não exclui doença superficial”</b>.")}
${exemplo("Caso (formato da prova de 2018)", "Mulher de 40 anos com dor para evacuar, dor na relação e <b>sangue nas fezes só na menstruação</b>. No exame, o colo está colado ao reto. Sintoma que segue o ciclo + aderência = <b>endometriose profunda com envolvimento intestinal</b>. O câncer de reto sangra fora do ciclo.")}
${exemplo("Modelo de laudo", "“Nódulo sólido hipoecoico na parede anterior do reto superior, medindo 2,8 × 0,9 × 1,6 cm, com infiltração da muscular própria, sem acometer a submucosa, a 11 cm da borda anal. <b>Deslizamento ausente</b> atrás do colo e do corpo uterino (obliteração do fundo de saco). Uterossacro esquerdo espessado, com nódulo de 1,2 × 0,8 × 0,9 cm. Rins sem dilatação.”")}
${pense("O reto desliza atrás do colo, mas não atrás do fundo. O sinal é positivo ou negativo?", "<b>Negativo</b>. Basta um ponto preso. Descreva onde: “deslizamento presente atrás do colo e ausente atrás do fundo”.")}
${pense("Colonoscopia normal exclui endometriose do reto?", "Não. A doença fica na <b>muscular</b> e quase sempre poupa a mucosa, que é o que a colonoscopia vê.")}
${resumo([
  "Deslizamento positivo = livre; negativo = Douglas obliterado (não é sinal de adenomiose). Testar atrás do colo e do fundo.",
  "Nódulo profundo: sólido, hipoecoico, irregular, pouco fluxo, doloroso.",
  "Posterior: uterossacros e torus (mais comuns), fórnice, septo, reto e retossigmoide (intestino mais comum).",
  "Septo retovaginal = abaixo da linha da borda inferior do lábio posterior do colo.",
  "Intestino: espessamento da muscular, “cometa” ou “cocar”; medir 3 eixos e a distância da borda anal.",
  "Bexiga: base e cúpula. Ureter: doença posterior e lateral. Sempre olhar os rins.",
  "Superficial: cinco achados (IDEA 2025), com líquido; exame normal não exclui."
])}
<p class="ref muted small">Leitura: IDEA, UOG 2016;48:318-32; adendos: paramétrio, UOG 2024;64:275-80, e superficial, UOG 2025;66:541-7.</p>`);

  /* ======================================================================
     06/01 — Dor pélvica aguda e DIP
     ====================================================================== */
  const F_BHCG = fig(540, 236,
    caixaF(180, 10, 180, 40, "dor pélvica aguda: β-hCG", K.verde) + seta(220, 52, 140, 78) + seta(320, 52, 400, 78) +
    caixaF(30, 80, 220, 34, "positivo", K.alerta) + caixaF(290, 80, 220, 34, "negativo", K.vei) +
    ["gestação ectópica: pense primeiro", "abortamento", "corpo lúteo que sangrou", "torção (também na gestação)"].map((s, i) => t(40, 138 + i * 21, "• " + s, { tam: 12, neg: i === 0 })).join("") +
    ["torção do ovário", "cisto hemorrágico roto", "DIP e abscesso tubo-ovariano", "mioma em degeneração", "apêndice, cálculo, alça"].map((s, i) => t(300, 138 + i * 21, "• " + s, { tam: 12, neg: i < 3 })).join(""),
    "O mesmo líquido na pelve muda de significado conforme o β-hCG.");

  const F_ROTO = fig(540, 216,
    P(10, 8, 255, 160, ut(58, 52, .56) + `<path d="M20 104 Q80 92 120 106 Q170 96 238 78 L246 118 Q127 158 14 120Z" fill="#1d1d1d"/>` + `<path d="${curva(120, 120, 40, 13, IRR)}" fill="#9a9a9a"/>` + ov(206, 92, 30, 20) + `<path d="${curva(204, 92, 15, 10, [1, .7, 1.1, .75, 1, .7, 1.1, .8])}" fill="#141414" stroke="#d0d0d0" stroke-width="2"/>` + r8(30, 152, "coágulo", {}) + st(78, 146, 98, 128),
      "cisto hemorrágico roto", "cisto murcho, sangue e coágulo ao lado") +
    P(275, 8, 255, 160, `<path d="M8 50 Q60 20 150 18 Q220 24 244 58 L240 84 Q150 70 40 112 L8 100Z" fill="#7a7a7a"/><path d="${curva(162, 112, 66, 28, [1, 1, 1, 1, 1, 1, 1, 1])}" fill="#5a5a5a"/>` + elip(162, 112, 34, 10, "#cfcfcf") + `<path d="M62 106 Q120 76 226 88 L228 94 Q130 86 74 116Z" fill="${PRETO}"/>` + r8(60, 46, "fígado", { cor: "#e8e8e8" }) + r8(146, 136, "rim", { cor: "#e8e8e8" }) + st(50, 138, 84, 106),
      "sangue no espaço de Morison", "faixa escura entre o fígado e o rim"),
    "Olhou a pelve e viu sangue? Suba até o fígado. Sangue ali significa muito volume.");

  // tuba em corte transversal
  const roda = (cx, cy) => circ(cx, cy, 44, "#9a9a9a") + circ(cx, cy, 27, "#1e1e1e") + Array.from({ length: 8 }, (_, i) => { const a = i / 8 * 6.283; return `<ellipse cx="${n1(cx + 22 * Math.cos(a))}" cy="${n1(cy + 22 * Math.sin(a))}" rx="9" ry="5.6" fill="#9a9a9a" transform="rotate(${n1(a * 57.3)} ${n1(cx + 22 * Math.cos(a))} ${n1(cy + 22 * Math.sin(a))})"/>`; }).join("");
  const contas = (cx, cy) => circ(cx, cy, 44, PRETO, `stroke="${BR}" stroke-width="2.4"`) + Array.from({ length: 11 }, (_, i) => { const a = i / 11 * 6.283; return circ(n1(cx + 40.5 * Math.cos(a)), n1(cy + 40.5 * Math.sin(a)), 3.2, "#dcdcdc"); }).join("");
  const tubo = (f, w, cor) => `<path d="M26 92 Q44 40 92 54 Q126 68 150 44 Q190 16 226 54 Q240 88 206 104 Q170 118 146 94 Q122 82 98 106 Q52 128 26 92Z" fill="${f}" stroke="${cor}" stroke-width="${w}"/>`;
  const F_TUBA = fig(540, 392,
    G(10, 8, roda(127, 72) + verm("M76 60 Q80 36 100 26", 3) + verm("M176 92 Q166 112 146 120", 3) + azul("M166 36 Q178 50 178 66", 3),
      "AGUDA: “roda dentada”", "parede grossa, dobras inchadas, muito fluxo") +
    G(275, 8, contas(127, 72), "CRÔNICA: “contas de rosário”", "parede fina, dobras viram pontinhos") +
    G(10, 200, tubo("#5c5c5c", 9, "#9a9a9a") + `<path d="M98 54 L106 76 M150 94 L146 70" stroke="#a4a4a4" stroke-width="6" stroke-linecap="round"/>`,
      "piossalpinge", "tubo cheio de pus: conteúdo com ecos") +
    G(275, 200, tubo(PRETO, 2.4, BR) + `<path d="M98 55 L106 78 M150 94 L146 70" stroke="${BR}" stroke-width="2"/>`,
      "hidrossalpinge", "tubo com líquido limpo; septos incompletos"),
    "Em cima, a tuba cortada de través; embaixo, ao comprido. À esquerda, infecção ativa; à direita, sequela.");

  const F_ATO = fig(540, 196,
    G(10, 8, ovn(88, 74, 38, 26) + `<path d="M120 60 Q150 30 196 50 Q224 76 196 102 Q154 116 122 92Z" fill="#4a4a4a" stroke="#9a9a9a" stroke-width="7"/>` + r8(60, 124, "ovário", { cor: "#e8e8e8" }) + r8(160, 130, "tuba", { cor: "#e8e8e8" }),
      "complexo tubo-ovariano", "colados, mas você ainda reconhece os dois") +
    G(275, 8, `<path d="${curva(127, 74, 92, 52, IRR.map(v => .5 + v / 2))}" fill="#8c8c8c"/><path d="${curva(92, 66, 34, 28, IRR)}" fill="#2c2c2c"/><path d="${curva(156, 84, 40, 24, IRR)}" fill="#1c1c1c"/>` + circ(158, 50, 10, "#333") + verm("M44 50 Q52 30 76 24", 3) + azul("M206 94 Q196 114 172 122", 3) + verm("M122 100 q6 12 -2 20", 3),
      "abscesso tubo-ovariano", "massa única: não se separa tuba de ovário"),
    "A diferença muda a conduta: o abscesso interna, trata na veia e muitas vezes drena.");

  const F_DIF = fig(540, 196,
    G(10, 8, elip(116, 70, 78, 46, "#8c8c8c") + elip(116, 70, 44, 24, "#a6a6a6") + Array.from({ length: 12 }, (_, i) => { const a = i / 12 * 6.283; return circ(n1(116 + 66 * Math.cos(a)), n1(70 + 37 * Math.sin(a)), 5, PRETO); }).join("") + circ(214, 92, 17, "#6a6a6a") + verm("M202 92 Q204 78 216 78 Q228 82 226 94 Q220 104 212 100", 2.6) + azul("M208 90 Q212 84 218 88 Q220 94 214 95", 2.6),
      "torção", "ovário grande, folículos na borda, redemoinho") +
    G(275, 8, `<path d="M40 100 Q90 44 170 58 Q206 64 204 82 Q200 98 164 88 Q110 78 66 120Z" fill="#8a8a8a"/><path d="M54 108 Q98 60 166 70 Q190 74 190 80 Q180 86 162 78 Q106 70 62 112Z" fill="#141414"/><path d="M30 44 Q130 14 226 44" stroke="#d8d8d8" stroke-width="9" fill="none" opacity=".75"/>` + cal(116, 50, 122, 92) + r8(140, 124, "> 6 mm, não comprime", { ali: "middle" }),
      "apendicite", "tubo cego que não amassa, gordura clara em volta"),
    "Duas armadilhas da dor aguda com β-hCG negativo.");

  C("2027-01-06", "40 min", `
${lead("Dor pélvica de repente é um dos exames mais frequentes do plantão, e um dos que mais cobram decisão rápida. A imagem sozinha engana: líquido na pelve pode ser uma ovulação ou uma tuba rompida. Hoje você aprende a ordem certa de pensar, e a reconhecer a infecção das tubas em cada fase.")}

<h3>1. Antes do transdutor: o β-hCG</h3>
${F_BHCG}
<p>É a pergunta que divide o caminho. Com β-hCG <b>positivo</b>, pense em <b>ectópica</b> até provar o contrário. Com β-hCG <b>negativo</b>, a ectópica sai da lista e entram torção, cisto roto e infecção.</p>
${caixa("dica", "Quatro olhares em 5 minutos", "<b>1.</b> Útero: há saco gestacional? <b>2.</b> Ovários e anexos: massa, tamanho, dor no ponto. <b>3.</b> Fundo de saco: líquido limpo ou com ecos? <b>4.</b> Se há sangue, suba até o <b>espaço de Morison</b>.")}

<h3>2. Cisto hemorrágico roto</h3>
${F_ROTO}
<p>O corpo lúteo é frágil e cheio de vasos. Ele rompe na segunda metade do ciclo, muitas vezes <b>depois da relação ou de esforço</b>. Você vê o cisto <b>murcho</b>, líquido <b>com ecos</b> (sangue) e um <b>coágulo</b> claro e sem fluxo ao lado do ovário. O coágulo mostra de onde sangrou.</p>
<p><b>Quanto sangrou?</b> Sangue só no fundo de saco é pouco. Sangue entre o fígado e o rim, no <b>espaço de Morison</b>, é um volume grande. Paciente estável costuma só observar; instável opera.</p>
${caixa("cuidado", "Líquido nem sempre é sangue", "Pouco líquido <b>anecoico</b> no fundo de saco é normal, sobretudo depois da ovulação. O que alarma é líquido <b>com ecos</b>, coágulo ou grande quantidade.")}

<h3>3. Doença inflamatória pélvica (DIP)</h3>
<p>É a infecção que sobe do colo para o útero, as tubas e o ovário, em geral por <b>clamídia</b>, gonococo e bactérias da vagina. O diagnóstico é <b>clínico</b>: dor pélvica em mulher jovem mais dor ao mobilizar o colo, o útero ou o anexo. <b>No começo o ultrassom pode ser normal</b>, e isso não adia o antibiótico.</p>
${F_TUBA}
<p><b>Por que a imagem muda com o tempo?</b> Na fase <b>aguda</b>, as dobras da tuba incham e a parede engrossa (≥ 5 mm). Cortada de través, parece uma <b>roda dentada</b>. Meses depois, a inflamação passou. O líquido preso esticou a tuba, a parede ficou <b>fina</b> (&lt; 5 mm) e das dobras restaram pontinhos: as <b>contas de rosário</b>.</p>
<p>O <b>septo incompleto</b>, aquela dobra que entra e não chega ao outro lado, aparece nas duas fases. No estudo clássico estava em <b>92%</b> dos casos. É ele que diz “isto é uma tuba, não um cisto”.</p>
<table><tr><th>Fase</th><th>O que se vê</th></tr>
<tr><td>Inicial</td><td>exame normal, ou líquido livre e líquido no endométrio</td></tr>
<tr><td>Salpingite aguda</td><td>parede grossa, <b>roda dentada</b>, muito fluxo, dor ao toque</td></tr>
<tr><td><b>Piossalpinge</b></td><td>tuba distendida com conteúdo <b>com ecos</b> (pus), às vezes com nível</td></tr>
<tr><td><b>Complexo tubo-ovariano</b></td><td>tuba e ovário colados, mas <b>ainda reconhecíveis</b></td></tr>
<tr><td><b>Abscesso tubo-ovariano</b></td><td>massa única, de paredes grossas, com septos e pus; <b>não dá para separar</b> tuba de ovário</td></tr>
<tr><td>Sequela</td><td><b>hidrossalpinge</b>: parede fina, líquido limpo, <b>contas de rosário</b></td></tr></table>
${F_ATO}
${caixa("prova", "Na prova (2018)", "Pediam o <b>achado de DIP</b>: a resposta era <b>abscesso tubo-ovariano</b>. “Tuba dilatada com conteúdo anecoico e parede fina” descreve a hidrossalpinge, que é sequela, e não infecção ativa. O tema voltou em 2022.")}
<p><b>Conduta:</b> o abscesso interna por pelo menos 24 horas, com antibiótico na veia. Se é grande ou não melhora, <b>drena-se guiado por ultrassom</b>.</p>
${caixa("dica", "DIP em quem usa DIU", "O DIU <b>não precisa ser retirado</b> de imediato. Trata-se e reavalia-se em <b>48 a 72 horas</b>. Sem melhora, aí se discute retirar.")}
${caixa("cuidado", "Dor do lado direito, embaixo da costela", "A infecção pode subir e inflamar a cápsula do fígado: é a síndrome de <b>Fitz-Hugh-Curtis</b>. Parece vesícula, mas a vesícula é normal.")}

<h3>4. O que não pode passar</h3>
${F_DIF}
<p><b>Torção</b> (aula de 26/12): ovário <b>grande</b>, folículos empurrados para a borda, <b>redemoinho</b> no pedículo. <b>Fluxo presente não exclui</b>. É cirurgia de urgência.</p>
<p><b>Apendicite:</b> tubo que termina em fundo cego, com mais de 6 mm, que não amassa com a pressão. Dói no ponto.</p>
${caixa("cuidado", "Puérpera com febre que não cede", "Lembre da <b>trombose da veia ovariana</b>: estrutura tubular larga, sem fluxo, quase sempre à <b>direita</b>, subindo em direção à cava.")}
${exemplo("Caso", "Mulher de 22 anos, febre de 38,5 °C, corrimento e dor à mobilização do colo. β-hCG negativo. À direita, massa de 6 cm com paredes grossas, septos, conteúdo com ecos e muito fluxo na borda; não se identifica o ovário. <b>Abscesso tubo-ovariano</b>. Comunique na hora: ela precisa internar.")}
${pense("Duas tubas dilatadas. Uma tem parede de 7 mm e dobras grossas; a outra, parede de 2 mm e pontinhos. Qual está infectada agora?", "A primeira: parede grossa e <b>roda dentada</b> = aguda. A segunda é <b>hidrossalpinge</b>, sequela de infecção antiga.")}
${pense("Dor aguda, β-hCG negativo, muito líquido com ecos na pelve e faixa escura entre o fígado e o rim. O que o laudo precisa dizer primeiro?", "Que há <b>hemoperitônio volumoso</b>. Ligue para a equipe antes de terminar o laudo.")}
${resumo([
  "β-hCG primeiro: positivo = ectópica até prova em contrário; negativo = torção, cisto roto, DIP.",
  "Cisto roto: cisto murcho, líquido com ecos e coágulo. Sangue no Morison = volume grande.",
  "DIP é diagnóstico clínico; exame normal não exclui.",
  "Aguda: parede ≥ 5 mm, roda dentada. Crônica: parede fina, contas de rosário. Septo incompleto = tuba.",
  "Complexo: ainda se separa tuba de ovário. Abscesso: não se separa.",
  "DIU na DIP: não retirar de imediato; reavaliar em 48–72 h.",
  "Torção: fluxo presente não exclui."
])}
<p class="ref muted small">Leitura: Timor-Tritsch et al., UOG 1998;12:56-66; CDC, STI Treatment Guidelines 2021 (DIP); GLOWM, Fallopian tube abnormalities on ultrasound, 2026.</p>`);

  /* ======================================================================
     07/01 — Dor pélvica crônica
     ====================================================================== */
  const veia = (d, w, cor = PRETO) => `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const V1 = "M158 40 Q180 30 192 46 Q200 62 218 54 Q236 48 240 66", V2 = "M154 70 Q172 60 182 76 Q192 92 210 82 Q226 74 238 90", V3 = "M158 100 Q178 92 190 104 Q204 116 224 106";
  const F_VEIAS = fig(540, 196,
    G(10, 8, elip(82, 74, 70, 44, "#747474") + elip(82, 74, 34, 7, "#c2c2c2") + veia(V1, 14) + veia(V2, 13) + veia(V3, 11) + cal(188, 70, 178, 80),
      "modo B", "tubos escuros e tortuosos ao lado do útero") +
    G(275, 8, elip(82, 74, 70, 44, "#747474") + elip(82, 74, 34, 7, "#c2c2c2") + veia(V1, 13, "#2f6fdb") + veia(V2, 12, "#2f6fdb") + veia(V3, 10, "#e0362c") + veia("M26 56 Q60 44 100 52 Q130 58 154 50", 5, "#2f6fdb"),
      "Doppler, escala baixa", "enchem de cor; uma veia cruza o miométrio"),
    "Varizes pélvicas. Com escala de cor alta, o fluxo lento some e parecem cistos.");

  const F_REFL = fig(540, 206,
    tela(10, 8, 520, 150, ret(0, 0, 520, 150, "#000") + `<line x1="20" y1="76" x2="500" y2="76" stroke="${AZL}" stroke-width="1.2"/>` +
      `<path d="M24 76 L24 62 Q80 55 130 61 Q180 66 226 60 L226 76Z" fill="#dcdcdc"/><path d="M226 76 Q240 122 262 128 Q312 124 352 112 L360 76Z" fill="#dcdcdc"/><path d="M372 76 L374 58 Q420 52 498 60 L498 76Z" fill="#dcdcdc"/>` +
      `<line x1="226" y1="20" x2="226" y2="140" stroke="${AMAR}" stroke-dasharray="4 3" stroke-width="1.6"/><line x1="360" y1="20" x2="360" y2="140" stroke="${AMAR}" stroke-dasharray="4 3" stroke-width="1.6"/>` +
      r8(293, 24, "Valsalva", { ali: "middle" }) + r8(124, 44, "sobe, lento", { ali: "middle", cor: "#e8e8e8" }) + r8(293, 146, "", {}) + r8(440, 44, "volta ao normal", { ali: "middle", cor: "#e8e8e8" }), "") +
    t(270, 178, "ao fazer força, o fluxo inverte e desce: refluxo", { ali: "middle", neg: true, tam: 12 }) + t(270, 194, "acima da linha = sobe para o coração; abaixo = volta para a pelve", { ali: "middle", tam: 10.5, cor: K.fraco }),
    "Doppler da veia ovariana antes, durante e depois da manobra de Valsalva.");

  const F_COMPR = fig(540, 262,
    `<path d="M150 20 L150 150 Q150 170 120 240" stroke="${K.vei}" stroke-width="20" fill="none"/><path d="M150 150 Q170 176 226 240" stroke="${K.vei}" stroke-width="16" fill="none"/>` + // cava e ilíacas
        `<path d="M190 20 L190 140 Q186 160 128 238" stroke="${K.art}" stroke-width="16" fill="none"/><path d="M190 140 Q206 168 258 236" stroke="${K.art}" stroke-width="12" fill="none"/>` + // aorta e ilíacas
    `<path d="M150 70 Q200 62 262 78" stroke="${K.vei}" stroke-width="12" fill="none"/>` + // veia renal E: passa na frente da aorta
    `<path d="M192 34 Q214 66 216 112" stroke="${K.art}" stroke-width="8" fill="none"/>` + // AMS
    `<path d="M246 82 Q262 150 284 226" stroke="${K.vei}" stroke-width="10" fill="none"/>` + // ovariana E
    `<path d="M144 96 Q96 150 62 226" stroke="${K.vei}" stroke-width="6" fill="none"/>` +
    elip(292, 72, 26, 34, "#b98a7c") + bola(184, 67, 1) + bola(172, 172, 2) +
    rot(344, 70, 318, 74, "rim esquerdo", { tam: 12 }) + rot(344, 186, 272, 184, "veia ovariana esquerda, larga", { tam: 12 }) +
    t(326, 112, "1  quebra-nozes: veia renal esquerda", { tam: 11.5, neg: true, cor: K.alerta }) + t(340, 127, "entre a aorta e a mesentérica", { tam: 11.5 }) +
    t(326, 150, "2  May-Thurner: veia ilíaca esquerda", { tam: 11.5, neg: true, cor: K.alerta }) + t(340, 165, "sob a artéria ilíaca direita", { tam: 11.5 }) +
    t(344, 226, "a ovariana esquerda sobe até a renal;", { tam: 11.5, cor: K.fraco }) + t(344, 241, "a direita, direto à cava", { tam: 11.5, cor: K.fraco }),
    "Por que a esquerda sofre mais: coluna de sangue mais longa e dois pontos de aperto.");

  const F_ADER = fig(540, 196,
    G(10, 8, `<path d="M30 60 Q62 24 116 36 Q170 18 222 48 Q236 84 202 108 Q150 124 108 114 Q56 120 34 94 Q20 76 30 60Z" fill="${PRETO}"/><path d="M64 38 Q84 70 66 112 M166 30 Q156 68 184 110 M116 36 Q124 48 120 58" stroke="#bdbdbd" stroke-width="1.6" fill="none"/>` + ovn(120, 80, 28, 18),
      "cisto de inclusão peritoneal", "o ovário normal preso “na teia”") +
    G(275, 8, `<path d="M3 48 Q127 40 252 48 L252 78 Q127 72 3 78Z" fill="#5a5a5a"/><path d="M3 80 Q127 74 252 80" stroke="#e0e0e0" stroke-width="2.4" fill="none"/><path d="M3 48 Q127 40 252 48" stroke="#e0e0e0" stroke-width="2" fill="none"/>` + `<path d="M127 12 L122 44" stroke="#9a9a9a" stroke-width="5"/>` + nod(124, 54, 36, 20) + st(196, 112, 154, 70),
      "endometriose da cicatriz", "nódulo com pontas, dói na menstruação"),
    "Duas causas que se acham quando se conhece a história cirúrgica.");

  C("2027-01-07", "35 min", `
${lead("Dor pélvica crônica é a que dura <b>seis meses ou mais</b>. Muitas dessas mulheres já fizeram vários ultrassons “normais”. Em parte deles, a causa estava na tela e ninguém procurou. Hoje você monta um roteiro de busca e aprende a achar as varizes pélvicas, que só aparecem quando o aparelho está ajustado para elas.")}

<h3>1. O roteiro: cinco perguntas</h3>
<table><tr><th>Pergunta</th><th>O que procurar</th></tr>
<tr><td>A dor segue o ciclo?</td><td><b>endometriose</b> (4 passos do IDEA) e <b>adenomiose</b> (MUSA): as causas ginecológicas mais comuns</td></tr>
<tr><td>Teve infecção pélvica?</td><td><b>hidrossalpinge</b> e aderências</td></tr>
<tr><td>Já operou?</td><td>aderências, <b>cisto de inclusão peritoneal</b>, nódulo na <b>cicatriz</b></td></tr>
<tr><td>Piora em pé e no fim do dia?</td><td><b>varizes pélvicas</b></td></tr>
<tr><td>Há sintoma urinário ou intestinal?</td><td>bexiga, ureter, reto; causas fora da ginecologia</td></tr></table>
${caixa("cuidado", "Exame normal não é “não tem nada”", "A endometriose <b>superficial</b> costuma escapar ao ultrassom. Também não aparecem dor muscular e cistite intersticial. Escreva o que foi avaliado e que o exame não exclui doença superficial.")}

<h3>2. Aderências e cicatriz</h3>
${F_ADER}
<p>Aderência não se vê: <b>se testa</b>. Empurre e veja se os órgãos escorregam um no outro. É o mesmo raciocínio do sinal do deslizamento.</p>
<p><b>Cisto de inclusão peritoneal:</b> depois de cirurgia, o líquido que o ovário produz fica preso entre as aderências. Ele não tem parede própria: <b>toma a forma da pelve</b>, com o ovário normal no meio. Operar costuma criar mais aderência, e ele volta.</p>
<p><b>Endometriose da cicatriz:</b> células do endométrio implantadas no corte da cesárea. Nódulo escuro, com pontas, que <b>incha e dói na menstruação</b>. Meça e diga se atinge a aponeurose e o músculo.</p>

<h3>3. Varizes pélvicas (congestão pélvica)</h3>
<p>As veias da pelve têm válvulas que fazem o sangue subir. Nas gestações elas se dilatam muito, as válvulas falham e o sangue <b>volta e fica parado</b>. Daí a história típica: mulher que já teve filhos, dor em <b>peso</b>, pior <b>em pé, no fim do dia e depois da relação</b>, melhor deitada.</p>
${F_VEIAS}
<table><tr><th>Achado</th><th>Valores usados na literatura</th></tr>
<tr><td>Veias parauterinas largas e <b>tortuosas</b></td><td>≥ 5 a 8 mm, conforme o estudo</td></tr>
<tr><td>Veia <b>ovariana</b> larga</td><td>&gt; 6 mm</td></tr>
<tr><td>Fluxo <b>lento</b></td><td>&lt; 3 cm/s</td></tr>
<tr><td><b>Refluxo</b> ou mudança do fluxo na Valsalva</td><td>sustentado, &gt; 0,7 s</td></tr>
<tr><td>Veias que <b>cruzam o miométrio</b></td><td>ligam um lado ao outro; presentes em cerca de 3 em cada 4</td></tr></table>
${caixa("cuidado", "Não existe um corte único", "Os números variam porque não há critério universal. Veia larga sozinha é comum em quem teve filhos e não sente nada. O diagnóstico junta <b>sintoma + veia larga + refluxo</b>. A confirmação é pela venografia.")}

<h3>4. Como examinar</h3>
${F_REFL}
<ol><li><b>Ajuste o Doppler:</b> escala baixa, filtro baixo. Com escala alta, veia lenta parece cisto.</li>
<li>Corte transversal do útero, ao lado do colo. Meça a veia mais larga.</li>
<li>Peça para <b>fazer força</b> (Valsalva). Veja se a veia engrossa e se o fluxo <b>inverte</b>.</li>
<li>Se puder, examine com o <b>tronco elevado</b>: deitada, a veia esvazia e o exame parece normal.</li>
<li>Por via abdominal, siga a veia ovariana <b>esquerda</b> até a veia renal.</li></ol>
${F_COMPR}
<p>A esquerda é a mais atingida porque desemboca na <b>veia renal</b>, num trajeto mais longo. Às vezes a causa é um aperto acima:</p>
<ul><li><b>Quebra-nozes:</b> a veia renal esquerda é espremida entre a <b>aorta</b> e a <b>artéria mesentérica superior</b>. Pode dar sangue na urina.</li>
<li><b>May-Thurner:</b> a veia ilíaca comum <b>esquerda</b> é apertada pela artéria ilíaca comum <b>direita</b>. Risco de trombose na perna esquerda.</li></ul>
${caixa("dica", "Varizes × malformação arteriovenosa", "As duas são tubos cheios de cor. O Doppler pulsado separa: na variz o fluxo é <b>venoso e lento</b>; na malformação é <b>arterial, rápido e de baixa resistência</b>, dentro do miométrio.")}
${exemplo("Caso", "Mulher de 38 anos, três filhos, dor em peso ao fim do dia e após a relação. Transvaginal: veias parauterinas de 8 mm à esquerda, tortuosas, com fluxo que inverte na Valsalva, e veia cruzando o miométrio. Laudo: <b>“varizes pélvicas com refluxo; correlacionar com a clínica de congestão pélvica”</b>. Sugira estudo da veia ovariana e da renal esquerda.")}
${pense("Imagens anecoicas tubulares ao lado do útero, sem cor, com escala de ±40 cm/s. São cistos?", "Ainda não dá para saber. Baixe a escala para 3 a 6 cm/s e o filtro. Se encherem de cor, são veias.")}
${pense("Nódulo de 2 cm na cicatriz da cesárea que dói todo mês. O que muda a cirurgia?", "Se ele atinge a <b>aponeurose e o músculo</b>. Nesse caso o cirurgião precisa retirar com margem e talvez usar tela.")}
${resumo([
  "Crônica = 6 meses ou mais. Endometriose e adenomiose são as causas ginecológicas mais comuns.",
  "Aderência se testa pelo deslizamento. Inclusão peritoneal: molda-se à pelve, ovário no centro.",
  "Varizes: veias tortuosas, fluxo lento, refluxo na Valsalva, veias cruzando o miométrio; dor em pé e após a relação.",
  "Sem corte único de diâmetro: some sintoma, calibre e refluxo.",
  "Escala de cor baixa, Valsalva e tronco elevado.",
  "Quebra-nozes = veia renal esquerda; May-Thurner = veia ilíaca comum esquerda.",
  "Exame normal não exclui endometriose superficial."
])}
<p class="ref muted small">Leitura: Valero et al., Tomography 2022;8:89-99 (congestão pélvica no transvaginal); ESHRE 2022; Rumack (Doppler pélvico).</p>`);

  /* ======================================================================
     08/01 — Infertilidade
     ====================================================================== */
  const F_ROTEIRO = fig(540, 250,
    `<path d="M206 84 Q212 52 270 52 Q328 52 334 84 Q336 130 312 164 L304 212 L236 212 L228 164 Q204 130 206 84Z" fill="${K.mio}"/><path d="M234 84 Q270 72 306 84 Q298 126 276 162 L264 162 Q242 126 234 84Z" fill="${K.endo}"/>` +
    `<path d="M212 76 Q166 48 116 64 Q86 78 78 108 M328 76 Q374 48 424 64 Q454 78 462 108" stroke="${K.mio2}" stroke-width="8" fill="none" stroke-linecap="round"/>` +
    elip(136, 138, 34, 22, K.ovario, `stroke="#c9b27e"`) + elip(404, 138, 34, 22, K.ovario, `stroke="#c9b27e"`) + [[-14, -4, 5], [4, 6, 5], [14, -8, 4]].map(([a, b, r]) => circ(136 + a, 138 + b, r, K.foliculo, `stroke="#c9b27e"`) + circ(404 + a, 138 + b, r, K.foliculo, `stroke="#c9b27e"`)).join("") +
    bola(136, 138, 1, K.verde) + bola(270, 106, 2, K.verde) + bola(424, 64, 3, K.verde) + bola(196, 196, 4, K.verde) +
    t(60, 184, "1 ovário: reserva,", { tam: 11.5, neg: true }) + t(60, 199, "ovulação", { tam: 11.5 }) + t(270, 34, "2 cavidade: pólipo, mioma, septo, sinéquia", { ali: "middle", tam: 11.5, neg: true }) +
    t(420, 42, "3 tubas: abertas?", { tam: 11.5, neg: true }) + t(60, 236, "4 peritônio: endometriose e aderências", { tam: 11.5, neg: true }),
    "As quatro perguntas do ultrassom na infertilidade. A quinta, o fator masculino, se responde com o espermograma.");

  const cfa = (x, tit, sub, n, cor) => P(x, 8, 168, 118, elip(84, 62, 62, 38, "#8c8c8c") + (() => { const g = R(n * 7 + 3), q = []; let k = 0; while (q.length < n && k++ < 4000) { const a = g() * 6.283, d = Math.sqrt(g()), p = [84 + 52 * d * Math.cos(a), 62 + 29 * d * Math.sin(a)], rr = n > 12 ? 5 : 6; if (q.every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > 2 * rr + 1.5)) q.push(p); } return q.map(p => circ(n1(p[0]), n1(p[1]), n > 12 ? 4.6 : 6, PRETO)).join(""); })(), "", "") + t(x + 84, 144, tit, { ali: "middle", neg: true, tam: 12, cor }) + t(x + 84, 160, sub, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_CFA = fig(540, 170, cfa(8, "baixa", "soma < 5–7: pouca resposta", 2, K.alerta) + cfa(186, "habitual", "resposta esperada", 7, K.verde) + cfa(364, "alta", "soma ≥ 24: risco de hiperestímulo", 17, K.alerta),
    "Um ovário de cada exemplo. A contagem vale pela soma dos DOIS ovários, no início do ciclo.");

  const F_CURVA = fig(540, 232,
    `<line x1="56" y1="184" x2="510" y2="184" stroke="${K.txt}" stroke-width="1.4"/><line x1="56" y1="20" x2="56" y2="184" stroke="${K.txt}" stroke-width="1.4"/>` +
    ret(56, 26.7, 454, 28.6, "#dcebe5") + t(502, 45, "maduro: 18–22 mm", { ali: "end", tam: 11.5, neg: true, cor: K.verde }) +
    [[0, 184], [10, 112], [20, 41]].map(([v, y]) => t(48, y + 4, v + "", { ali: "end", tam: 11 })).join("") + t(14, 16, "mm", { tam: 11, cor: K.fraco }) +
    [8, 9, 10, 11, 12, 13, 14, 15].map((d, i) => t(86 + i * 46, 200, d + "º", { ali: "middle", tam: 11 })).join("") + t(500, 218, "dia do ciclo", { ali: "end", tam: 11, cor: K.fraco }) +
    `<path d="M86 ${184 - 10 * 7.15} L132 ${184 - 12 * 7.15} L178 ${184 - 13.5 * 7.15} L224 ${184 - 15.5 * 7.15} L270 ${184 - 17.5 * 7.15} L316 ${184 - 19.5 * 7.15} L362 ${184 - 21 * 7.15}" stroke="${K.verde}" stroke-width="2.6" fill="none"/>` +
    [[86, 10], [132, 12], [178, 13.5], [224, 15.5], [270, 17.5], [316, 19.5], [362, 21]].map(([x, v]) => circ(x, 184 - v * 7.15, 4, K.verde)).join("") +
    `<path d="M362 ${184 - 21 * 7.15} L384 130" stroke="${K.alerta}" stroke-width="2.6" stroke-dasharray="5 4" fill="none"/>` + circ(386, 134, 5, K.alerta) + t(396, 132, "murchou: ovulou", { tam: 12, neg: true, cor: K.alerta }) + t(176, 150, "cresce cerca de 2 mm por dia", { tam: 12 }),
    "Monitorização: exames seriados até o folículo amadurecer e romper.");

  const F_OVUL = fig(540, 196,
    G(10, 8, ov(104, 74, 72, 42, [[-52, -6, 5], [-48, 14, 4], [52, 10, 4]]) + circ(106, 72, 28, PRETO, `stroke="#c8c8c8" stroke-width="1.2"`) + cal(78, 72, 134, 72) + r8(160, 130, "20 mm", { cor: AZL }),
      "antes", "folículo redondo, liso, cheio") +
    G(275, 8, ov(104, 66, 72, 40, [[-52, -6, 5], [-48, 14, 4], [52, 10, 4]]) + `<path d="${curva(106, 66, 22, 16, [1.1, .7, 1.1, .7, 1.1, .75, 1.1, .7, 1, .7])}" fill="#1c1c1c" stroke="#c2c2c2" stroke-width="7"/>` + `<path d="M30 112 Q110 100 206 112 Q124 136 30 112Z" fill="${PRETO}"/>` + r8(160, 94, "líquido") + st(168, 98, 150, 110),
      "depois", "murcho, parede enrugada, líquido atrás"),
    "Sinais de que a ovulação aconteceu. O endométrio, antes em três linhas, fica claro por inteiro.");

  const cav = (x, tit, sub, inner) => P(x, 8, 168, 130, `<path d="M30 40 Q84 18 138 40 Q146 74 112 106 L104 126 L64 126 L56 106 Q22 74 30 40Z" fill="#747474"/><path d="M46 46 Q84 38 122 46 Q108 78 90 104 L78 104 Q60 78 46 46Z" fill="#c8c8c8"/>` + inner, "", "") + t(x + 84, 156, tit, { ali: "middle", neg: true, tam: 12 }) + t(x + 84, 172, sub, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_CAV = fig(540, 182,
    cav(8, "pólipo", "claro, com um vaso", `<path d="M46 46 Q84 38 122 46 Q108 78 90 104 L78 104 Q60 78 46 46Z" fill="${PRETO}"/>` + elip(96, 62, 13, 11, "#dedede") + verm("M110 52 Q104 56 98 62", 2.4)) +
    cav(186, "mioma submucoso", "escuro, empurra a cavidade", `<path d="M46 46 Q84 38 122 46 Q108 78 90 104 L78 104 Q60 78 46 46Z" fill="${PRETO}"/>` + circ(112, 66, 19, "#3e3e3e", `stroke="#8a8a8a" stroke-width="1.5"`)) +
    cav(364, "septo", "por fora, liso; por dentro, dividido", `<path d="M70 40 Q84 38 98 40 L87 88 L81 88Z" fill="#747474"/>`),
    "Corte coronal (3D). Os três se tratam por histeroscopia. Nos dois primeiros há soro na cavidade.");

  const F_HYF = fig(540, 196,
    G(10, 8, elip(58, 74, 48, 36, "#747474") + elip(62, 74, 22, 6, "#f4f4f4") + `<path d="M84 70 Q112 36 146 46 Q176 56 186 78" stroke="#f4f4f4" stroke-width="5" fill="none" stroke-linecap="round"/>` + ovn(208, 98, 26, 17) + [[178, 84], [184, 92], [180, 104], [188, 112], [204, 78], [222, 80], [234, 92], [196, 80], [214, 118], [236, 106]].map(([x, y]) => circ(x, y, 3.4, "#f4f4f4")).join(""),
      "tuba aberta", "a espuma sai e abraça o ovário") +
    G(275, 8, elip(58, 74, 48, 36, "#747474") + elip(62, 74, 22, 6, "#f4f4f4") + `<path d="M84 70 Q104 44 128 44" stroke="#f4f4f4" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M128 44 Q160 48 184 76" stroke="#5c5c5c" stroke-width="5" fill="none"/>` + ovn(208, 98, 26, 17) + st(146, 18, 132, 38) + r8(152, 20, "para aqui"),
      "não passou", "obstrução ou espasmo: espere e repita"),
    "HyFoSy: espuma injetada pelo colo e seguida pelo transvaginal, sem raio X.");

  C("2027-01-08", "40 min", `
${lead("Um casal tenta engravidar e não consegue. O ultrassom é o primeiro exame da mulher, e ele responde a quatro perguntas: <b>o ovário tem folículos? ela ovula? o embrião tem onde se fixar? o caminho está aberto?</b> Um laudo organizado por essas perguntas vale muito mais que uma lista de medidas.")}

<h3>1. Quando investigar</h3>
<ul><li>Menos de 35 anos: após <b>12 meses</b> de tentativa.</li><li>35 anos ou mais: após <b>6 meses</b>.</li><li>Mais de 40 anos, ciclo irregular, endometriose ou infecção prévia: <b>já</b>.</li></ul>
${F_ROTEIRO}

<h3>2. Ovário: quantos folículos há</h3>
<p>A <b>contagem de folículos antrais (CFA)</b> estima a <b>reserva</b>: quantos folículos estão prontos para responder a um estímulo.</p>
${F_CFA}
<p><b>Como contar:</b> via transvaginal, entre o <b>2º e o 5º dia</b> do ciclo, todos os folículos de <b>2 a 10 mm</b>, <b>somando os dois ovários</b>. Varra o ovário inteiro, de uma ponta à outra.</p>
<table><tr><th>A CFA prevê</th><th>A CFA não prevê</th></tr>
<tr><td>resposta à estimulação e número de óvulos</td><td>chance de engravidar naturalmente</td></tr>
<tr><td>risco de cancelar o ciclo (CFA baixa)</td><td>qualidade do óvulo; quem manda nisso é a <b>idade</b></td></tr>
<tr><td>risco de hiperestímulo (CFA alta)</td><td>se vale ou não tentar: não se nega tratamento por CFA baixa</td></tr></table>
${caixa("prova", "Na prova (2022)", "Certa: a CFA avalia a reserva, prevê a resposta e ajuda a selecionar para FIV. Erradas: contar no <b>10º dia</b>; “5 a 8 folículos = reserva normal”; progesterona de <b>1 ng/mL</b> confirma ovulação (o corte é <b>acima de 3</b>); mioma como marcador de má resposta do ovário.")}

<h3>3. Ela ovula?</h3>
${F_CURVA}
<p>Na monitorização, o folículo dominante cresce cerca de <b>2 mm por dia</b> e está maduro com <b>18 a 22 mm</b>. É quando se marca a relação, a inseminação ou a injeção que dispara a ovulação.</p>
${F_OVUL}
<p>Ovulou quando o folículo <b>some ou murcha</b>, aparece <b>líquido</b> no fundo de saco e surge o <b>corpo lúteo</b>. Na segunda metade do ciclo, o endométrio fica todo claro. Se o folículo passa de 25–30 mm e continua redondo, ele não rompeu.</p>
<p><b>Endométrio:</b> antes da transferência do embrião, o alvo habitual é <b>7 mm ou mais</b>, com três linhas. Com menos, a chance cai, mas não é zero.</p>

<h3>4. A cavidade</h3>
${F_CAV}
<p>O embrião se fixa no endométrio. O que deforma a cavidade atrapalha:</p>
<ul><li><b>Pólipo</b>: é o achado mais comum, em cerca de 13% das investigadas.</li>
<li><b>Mioma FIGO 0, 1 e 2</b>: prejudica. Mioma subseroso pequeno não interfere.</li>
<li><b>Septo</b>: ligado a perdas; a prova de 2022 citou a septação como causa de infertilidade.</li>
<li><b>Sinéquias</b>: aderências depois de curetagem ou infecção.</li>
<li><b>Adenomiose</b>: também reduz a implantação.</li></ul>
${caixa("dica", "Melhor exame da cavidade", "A <b>histerossonografia</b> acerta mais de 90% das lesões. A histerossalpingografia falha muito aqui: vê metade dos pólipos e não separa útero septado de bicorno. Para o formato, use o <b>3D coronal</b>.")}

<h3>5. As tubas</h3>
${F_HYF}
<p>Tuba normal não aparece no ultrassom comum. Para saber se está aberta, injeta-se algo que se veja passar. Na <b>HyFoSy</b> é uma espuma; na <b>histerossalpingografia (HSG)</b>, contraste com raio X.</p>
${caixa("conta", "O que mostrou o estudo FOAM (2022)", "1.026 mulheres. Nascidos vivos: <b>46% com HyFoSy × 47% com HSG</b>. Dor: <b>3,1 × 5,4</b> (de 1 a 10). Resultado parecido, com menos dor, sem radiação e sem iodo. O estudo não chegou a provar, pela regra estatística que adotou, que uma não é inferior à outra.")}
<p><b>Espuma que não passa nem sempre é obstrução.</b> A tuba pode estar em espasmo. Espere, mude a posição e repita.</p>
<p><b>Hidrossalpinge:</b> procure e descreva sempre. O líquido dela escorre para a cavidade e prejudica o embrião. Antes da FIV, recomenda-se <b>retirar ou ocluir</b> a tuba visível ao ultrassom.</p>

<h3>6. O peritônio</h3>
<p>Endometriose e aderências atrapalham a captura do óvulo. Faça os quatro passos do IDEA. Descreva o endometrioma e pense antes de sugerir cirurgia: operar o ovário <b>reduz a reserva</b>.</p>
${exemplo("Modelo de laudo", "“3º dia do ciclo. <b>CFA total: 14</b> (8 à direita, 6 à esquerda). Endométrio de 4 mm, regular. Cavidade de formato habitual no 3D, sem pólipos, miomas submucosos ou septo. <b>Hidrossalpinge à esquerda</b>, com 5,2 cm de extensão. Ovários móveis, sem endometriomas; deslizamento presente.”")}
${pense("Mulher de 31 anos, CFA de 4. Ela pergunta se não pode engravidar. O que você responde?", "Que a contagem indica <b>poucos folículos</b>, e por isso ela deve responder pouco a remédios de estimulação. Não mede a chance de engravidar naturalmente: aos 31 anos a <b>idade</b> ainda ajuda. Vale procurar logo um especialista.")}
${pense("Por que não contar folículos no 10º dia?", "Nessa altura já há um folículo dominante e os pequenos estão regredindo. A contagem sai menor do que é.")}
${resumo([
  "Investigar após 12 meses (< 35 anos) ou 6 meses (≥ 35 anos).",
  "CFA: 2–10 mm, dois ovários, 2º–5º dia. Prevê resposta à estimulação, não a fertilidade natural.",
  "Folículo maduro 18–22 mm; ovulou = murchou, líquido livre, corpo lúteo. Progesterona > 3 ng/mL.",
  "Cavidade: pólipo, mioma FIGO 0–2, septo e sinéquia. Melhor exame: histerossonografia + 3D.",
  "HyFoSy × HSG: resultado parecido, menos dor, sem radiação.",
  "Hidrossalpinge reduz o sucesso da FIV: retirar ou ocluir antes."
])}
<p class="ref muted small">Leitura: ASRM, reserva ovariana, 2020, e avaliação da mulher infértil, 2026; FOAM, Hum Reprod 2022;37:969-79.</p>`);

  /* ======================================================================
     09/01 — DIU e hiperestímulo
     ====================================================================== */
  const F_TIPOS = fig(540, 196,
    G(10, 8, ut(66, 66, .7) + `<path d="M108 74 L216 74 L232 136 L96 136Z" fill="#050505" opacity=".55"/><line x1="108" y1="66" x2="214" y2="66" stroke="#ffffff" stroke-width="5"/>` + [74, 81, 88].map((y, i) => `<line x1="112" y1="${y}" x2="212" y2="${y}" stroke="#e0e0e0" stroke-width="1.6" opacity="${.7 - i * .2}"/>`).join(""),
      "cobre", "linha muito branca, com repetições embaixo") +
    G(275, 8, ut(66, 66, .7) + `<path d="M108 66 L216 66 L232 137 L96 137Z" fill="#020202" opacity=".9"/><line x1="110" y1="64" x2="214" y2="64" stroke="#a8a8a8" stroke-width="2"/>` + circ(110, 64, 6, "#fff") + circ(214, 64, 6, "#fff"),
      "hormonal (levonorgestrel)", "haste apagada: procure a sombra e as pontas"),
    "Corte sagital. O cobre reflete muito; o plástico do hormonal quase não aparece, mas faz sombra.");

  const cor3 = (x, tit, sub, inner) => P(x, 8, 126, 120, `<path d="M14 36 Q63 12 112 36 Q118 66 88 92 L80 114 L46 114 L38 92 Q8 66 14 36Z" fill="#4c4c4c"/><path d="M27 41 Q63 33 99 41 Q86 70 69 92 L57 92 Q40 70 27 41Z" fill="#7c7c7c"/>` + inner, "", "") + t(x + 63, 146, tit, { ali: "middle", neg: true, tam: 12 }) + t(x + 63, 161, sub, { ali: "middle", tam: 10.5, cor: K.fraco });
  const T = (x, y, g = 0, s = 1) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${s})"><path d="M-25 2 Q0 -4 25 2 M0 0 L0 42" stroke="#080808" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-25 2 Q0 -4 25 2 M0 0 L0 42" stroke="#fff" stroke-width="5.5" fill="none" stroke-linecap="round"/></g>`;
  const F_3D = fig(540, 172,
    cor3(6, "no lugar", "braços abertos no fundo", T(63, 45)) + cor3(138, "baixo", "haste no canal do colo", T(63, 72, 0, .78)) + cor3(270, "rodado", "virado na cavidade", T(82, 54, 62, .95)) + cor3(402, "encravado", "braço dentro do músculo", T(80, 43, -26, 1) + st(120, 14, 110, 27)),
    "Corte coronal pelo 3D: o único plano que mostra haste e braços juntos.");

  const F_FIOS = fig(540, 236,
    caixaF(170, 8, 200, 36, "fios não visíveis no exame", K.verde) + seta(270, 46, 270, 66) + caixaF(170, 68, 200, 36, "ultrassom transvaginal", K.verde) + seta(210, 106, 140, 130) + seta(330, 106, 400, 130) +
    caixaF(20, 132, 230, 40, "DIU no útero", K.verde, "diga a posição exata") + caixaF(290, 132, 230, 40, "útero vazio", K.alerta, "expulsou ou perfurou?") + seta(405, 174, 405, 192) + caixaF(290, 194, 230, 34, "raio X de abdome e pelve", K.alerta),
    "DIU que não aparece no útero não é “expulsão” até o raio X mostrar que ele não está no abdome.");

  const F_SHO = fig(540, 196,
    G(10, 8, `<path d="M3 50 L70 3 L178 3 L252 50 L252 118 Q127 157 3 118Z" fill="#101010"/>` + elip(70, 74, 58, 48, "#6e6e6e") + elip(186, 74, 58, 48, "#6e6e6e") + [[46, 52, 17], [84, 50, 15], [60, 88, 19], [98, 84, 15], [34, 80, 9], [162, 52, 16], [200, 48, 17], [176, 90, 18], [216, 84, 17], [148, 78, 8]].map(([x, y, r]) => circ(x, y, r, PRETO, `stroke="#a8a8a8" stroke-width="1.2"`)).join(""),
      "ovários enormes", "muitos cistos, quase se encostando na linha média") +
    G(275, 8, `<path d="M3 50 L70 3 L178 3 L252 50 L252 118 Q127 157 3 118Z" fill="${PRETO}"/>` + `<path d="M3 46 Q60 20 140 26 Q166 50 132 84 Q70 108 3 104Z" fill="#7a7a7a"/>` + [[180, 62, 15], [214, 78, 14], [186, 96, 13]].map(([x, y, r]) => circ(x, y, r, "#8a8a8a") + circ(x, y, r * .45, "#d8d8d8")).join("") + r8(40, 68, "fígado", { cor: "#e8e8e8" }) + r8(150, 126, "ascite", {}),
      "ascite", "alças boiando no líquido"),
    "Hiperestímulo: os vasos ficam permeáveis e o líquido vaza para o abdome e o tórax.");

  const F_GRAU = fig(540, 150,
    [["leve", "< 8 cm", "#dcebe5", "dor e distensão"], ["moderada", "8–12 cm", "#f5e7c0", "+ ascite no ultrassom"], ["grave", "> 12 cm", "#f2c9bd", "+ ascite clínica"], ["crítica", "qualquer", "#e0a097", "+ trombose, rins,"]].map(([a, b, c, d], i) => { const x = 10 + i * 132; return ret(x, 22, 124, 112, c, 'rx="10"') + t(x + 62, 46, a, { ali: "middle", neg: true, tam: 14 }) + t(x + 62, 68, "ovário " + b, { ali: "middle", tam: 11.5 }) + t(x + 62, 96, d, { ali: "middle", tam: 11 }) + t(x + 62, 112, ["", "e vômitos", "± derrame pleural", "pulmão"][i], { ali: "middle", tam: 11 }); }).join(""),
    "Gravidade pelo RCOG. O tamanho do ovário orienta; quem manda são a clínica e o laboratório.");

  C("2027-01-09", "35 min", `
${lead("Dois temas práticos. O <b>DIU</b> é dos pedidos mais comuns do consultório, e a pergunta é sempre “está no lugar?”. O <b>hiperestímulo ovariano</b> é raro, mas pode ser grave: é você quem mede o ovário e acha o líquido.")}

<h3>1. DIU: reconhecer cada tipo</h3>
${F_TIPOS}
<p>O de <b>cobre</b> é metal: linha <b>muito branca</b>, com repetições logo abaixo. O <b>hormonal</b> é plástico: a haste fica apagada e o que chama atenção é a <b>sombra</b> e os dois pontos claros nas pontas. Quem procura uma linha branca acha que o hormonal “sumiu”.</p>

<h3>2. DIU: está no lugar?</h3>
${F_3D}
<p><b>No lugar:</b> haste no meio da cavidade, inteira acima do colo, e <b>braços abertos junto ao fundo</b>. O corte sagital mostra a haste; os braços só aparecem bem no <b>coronal 3D</b>.</p>
<table><tr><th>Posição</th><th>O que se vê</th><th>E agora?</th></tr>
<tr><td><b>Baixo</b></td><td>haste no segmento inferior ou no canal do colo</td><td>depende do tipo e do sintoma (abaixo)</td></tr>
<tr><td><b>Rodado</b></td><td>haste atravessada ou de ponta-cabeça</td><td>dor e sangramento: discutir troca</td></tr>
<tr><td><b>Encravado</b></td><td>braço ou haste <b>dentro do músculo</b>, sem passar da serosa</td><td>retirar se houver dor ou sangramento</td></tr>
<tr><td><b>Perfurado</b></td><td>passa da serosa; pode estar solto no abdome</td><td>laparoscopia</td></tr>
<tr><td><b>Expulso</b></td><td>parte ou todo fora do colo</td><td>raio X se ninguém o viu sair</td></tr></table>
${caixa("cuidado", "DIU um pouco baixo e sem sintomas", "Não existe regra de milímetros. A definição antiga, mais de <b>3 mm</b> do fundo, chamava de “deslocado” muito DIU normal, e vários deles <b>sobem sozinhos</b> nos primeiros meses. O de <b>cobre</b> baixo protege menos; o <b>hormonal</b> baixo, mas dentro da cavidade, continua eficaz. Retirar sem pôr outro método no lugar aumenta a chance de gravidez. Se a haste está <b>no canal do colo</b>, aí sim se retira.")}
${F_FIOS}

<h3>3. Engravidou com DIU</h3>
<p>Duas perguntas, nesta ordem:</p>
<ol><li><b>Onde está a gestação?</b> O DIU evita tão bem a gravidez no útero que, das poucas que acontecem, uma <b>parte maior é ectópica</b>: 21 de 118 (cerca de 1 em 6) num grande estudo europeu. O risco absoluto continua <b>menor</b> do que sem método nenhum.</li>
<li><b>Onde está o DIU em relação ao saco?</b> Se a gestação é tópica e os <b>fios estão visíveis</b>, retira-se <b>o quanto antes</b>. Deixar aumenta o risco de aborto, infecção e parto prematuro; retirar diminui, mas não zera.</li></ol>

<h3>4. Síndrome do hiperestímulo ovariano</h3>
${F_SHO}
<p><b>O que acontece:</b> o ovário muito estimulado recebe <b>hCG</b> e libera uma substância (VEGF) que deixa os vasos <b>furados como peneira</b>. O líquido sai do sangue e vai para o abdome e o tórax. O sangue que sobra fica <b>grosso</b>: por isso há pouca urina e risco de <b>trombose</b>.</p>
<p><b>Quando aparece:</b> a <b>precoce</b>, 4 a 7 dias depois da injeção de hCG. A <b>tardia</b>, a partir do 9º dia, é causada pelo hCG da própria <b>gravidez</b>, e costuma ser mais grave e longa.</p>
${F_GRAU}
<table><tr><th>RCOG</th><th>Critérios</th></tr>
<tr><td><b>Leve</b></td><td>distensão, dor leve; ovários em geral &lt; 8 cm</td></tr>
<tr><td><b>Moderada</b></td><td>dor moderada, náusea ± vômito, <b>ascite ao ultrassom</b>; 8–12 cm</td></tr>
<tr><td><b>Grave</b></td><td><b>ascite clínica ± derrame pleural</b>, pouca urina, hematócrito <b>&gt; 45%</b>, sódio e albumina baixos; &gt; 12 cm</td></tr>
<tr><td><b>Crítica</b></td><td>ascite tensa ou <b>grande</b> derrame, hematócrito <b>&gt; 55%</b>, leucócitos &gt; 25 mil, sem urina, trombose, insuficiência respiratória</td></tr></table>
${caixa("cuidado", "Derrame pleural não é só da forma crítica", "Derrame com ascite clínica já é <b>grave</b>. Vira crítica quando é <b>grande</b> ou há falência de órgão.")}
<p><b>Quem tem mais risco:</b> ovários policísticos, mulher jovem, episódio anterior, <b>CFA alta</b> (com 24 ou mais, 8,6% tiveram a forma moderada ou grave, contra 2,2% abaixo disso) e <b>AMH alto</b>.</p>
<p><b>Como se evita:</b> protocolo com <b>antagonista</b>, disparar a ovulação com <b>agonista de GnRH</b> no lugar do hCG e <b>congelar todos os embriões</b>.</p>
${caixa("dica", "O que medir", "Os dois ovários em três eixos; líquido na pelve, no <b>Morison</b> e ao lado do baço; os dois <b>seios costofrênicos</b>. Não aperte: o ovário é frágil e pode romper. Não se puncionam os cistos. A <b>ascite</b> tensa, sim, guiada por ultrassom.")}
${caixa("cuidado", "Dor de um lado, de repente", "Ovário grande e pesado <b>torce</b>. Dor súbita e vômito em paciente com hiperestímulo: pense em torção, mesmo com fluxo ao Doppler.")}
${exemplo("Caso", "Seis dias após o hCG: náuseas, distensão, ovários de 10 cm com muitos cistos e líquido até o Morison. A paciente urina bem e o hematócrito é de 40%. <b>Moderada</b>: ascite vista só ao ultrassom, sem sinais de gravidade. Reavaliar em 48 horas, ou antes se parar de urinar.")}
${pense("Transvaginal em usuária de DIU hormonal: “não vejo o DIU”. O que fazer antes do raio X?", "Procure a <b>sombra</b> na cavidade no corte transversal e os dois <b>pontos claros</b> das pontas. Faça o 3D coronal. Só depois diga que o útero está vazio.")}
${pense("Ovários de 9 cm e ascite clínica, com pouca urina. Moderada, pelo tamanho?", "Não: <b>grave</b>. Ascite clínica e pouca urina valem mais que o tamanho do ovário.")}
${resumo([
  "Cobre = linha branca com repetições; hormonal = sombra e pontas claras.",
  "Posição: melhor no coronal 3D. Braços abertos no fundo, nada no músculo.",
  "Não achou no útero? Raio X antes de dizer que foi expulso.",
  "Gestação com DIU: excluir ectópica; fios visíveis = retirar cedo.",
  "Hiperestímulo: < 8 / 8–12 / > 12 cm; ascite no ultrassom = moderada; ascite clínica ± derrame = grave.",
  "Risco: SOP, CFA e AMH altos, hCG, gravidez. Prevenção: antagonista, gatilho com agonista, congelar tudo.",
  "Ovário hiperestimulado pode torcer."
])}
<p class="ref muted small">Leitura: Nowitzki et al., Ultrasonography 2015;34:183-94 (DIU); CDC, SPR 2024; RCOG Green-top 5 (2016); Leathersich et al., Front Endocrinol 2025.</p>`);

  /* ======================================================================
     10/01 — Revisão
     ====================================================================== */
  const F_QUATRO = fig(540, 392,
    G(10, 8, roda(127, 72), "1", "?") + G(275, 8, contas(127, 72), "2", "?") +
    G(10, 200, ut(62, 46, .58) + alca(12, 243, x => 96 - 16 * Math.exp(-((x - 120) ** 2) / 2600), .8) + nod(120, 78, 32, 9) + r8(160, 128, "não desliza"), "3", "?") +
    G(275, 200, elip(127, 40, 52, 24, "#747474") + elip(127, 40, 26, 6, "#c2c2c2") + ov(90, 90, 38, 27) + ov(164, 90, 38, 27) + endoma(88, 91, 19) + endoma(166, 90, 20), "4", "?"),
    "Diga o nome e o significado de cada um antes de abrir a resposta.");

  const F_ARV = fig(540, 246,
    caixaF(170, 8, 200, 36, "dor pélvica", K.verde) + seta(220, 46, 130, 68) + seta(320, 46, 410, 68) + caixaF(20, 70, 230, 34, "de repente", K.alerta) + caixaF(290, 70, 230, 34, "há 6 meses ou mais", K.vei) +
    ["β-hCG positivo → ectópica", "febre + massa → abscesso", "ovário grande → torção", "líquido com ecos → cisto roto"].map((s, i) => t(30, 130 + i * 24, "• " + s, { tam: 12.5 })).join("") +
    ["segue o ciclo → endometriose", "pior em pé → varizes pélvicas", "já operou → aderência, cicatriz", "teve infecção → hidrossalpinge"].map((s, i) => t(300, 130 + i * 24, "• " + s, { tam: 12.5 })).join(""),
    "A semana inteira numa página: o tempo da dor abre o caminho.");

  C("2027-01-10", "25 min", `
${lead("Fim da semana mais clínica do curso. Hoje não há assunto novo: é hora de testar se você <b>reconhece</b> sem ajuda. Tente responder antes de abrir cada resposta.")}

<h3>1. Quatro sinais com nome</h3>
${F_QUATRO}
${pense("Quais são os quatro sinais?", "<b>1.</b> Roda dentada: salpingite <b>aguda</b>. <b>2.</b> Contas de rosário: hidrossalpinge <b>crônica</b>. <b>3.</b> Deslizamento negativo: Douglas <b>obliterado</b>. <b>4.</b> Kissing ovaries: aderências e endometriose <b>avançada</b>.")}

<h3>2. Que caminho seguir</h3>
${F_ARV}

<h3>3. Pares que confundem</h3>
<table><tr><th>Não confunda</th><th>Com</th><th>O que separa</th></tr>
<tr><td>Deslizamento negativo</td><td>adenomiose</td><td>um é aderência <b>fora</b> do útero; a outra é doença <b>dentro</b> do miométrio</td></tr>
<tr><td>Septo retovaginal</td><td>fórnice posterior</td><td>a linha da borda inferior do lábio posterior do colo</td></tr>
<tr><td>Complexo</td><td>abscesso tubo-ovariano</td><td>no complexo ainda se separa a tuba do ovário</td></tr>
<tr><td>Piossalpinge</td><td>hidrossalpinge</td><td>pus com ecos e parede grossa × líquido limpo e parede fina</td></tr>
<tr><td>Variz pélvica</td><td>malformação arteriovenosa</td><td>fluxo venoso lento × arterial rápido</td></tr>
<tr><td>Quebra-nozes</td><td>May-Thurner</td><td>veia <b>renal</b> × veia <b>ilíaca</b>, ambas à esquerda</td></tr>
<tr><td>DIU de cobre</td><td>DIU hormonal</td><td>linha branca × sombra</td></tr>
<tr><td>Encravado</td><td>perfurado</td><td>a serosa: dentro × passou</td></tr></table>

<h3>4. Frases para guardar</h3>
<table><tr><th>Tema</th><th>Frase</th></tr>
<tr><td>IDEA</td><td>1 útero e anexos · 2 sinais suaves · 3 deslizamento · 4 nódulos</td></tr>
<tr><td>Endometrioma</td><td>é marcador: achou um, procure a doença profunda</td></tr>
<tr><td>Nódulo</td><td>sólido, escuro, doloroso; 3 medidas; no reto, distância da borda anal</td></tr>
<tr><td>Bexiga</td><td>base e cúpula; trígono, pouco</td></tr>
<tr><td>Rins</td><td>olhar sempre: o ureter obstrui sem dor</td></tr>
<tr><td>Dor aguda</td><td>β-hCG antes de interpretar a imagem</td></tr>
<tr><td>Reserva</td><td>CFA do 2º ao 5º dia; prevê resposta, não fertilidade natural</td></tr>
<tr><td>Ovulação</td><td>maduro 18–22 mm; progesterona &gt; 3 ng/mL</td></tr>
<tr><td>Tuba</td><td>hidrossalpinge visível: tratar antes da FIV</td></tr>
<tr><td>Hiperestímulo</td><td>ascite no ultrassom = moderada; ascite clínica = grave</td></tr></table>

<h3>5. Três casos rápidos</h3>
${pense("Mulher de 34 anos, infértil, com cólica forte. Endometrioma de 4 cm à direita, ovário fixo, deslizamento ausente atrás do colo. O que falta no exame?", "O <b>passo 4</b>: nódulos nos uterossacros, fórnice, septo, reto e bexiga. E os <b>rins</b>. Como é infértil, acrescente a <b>CFA</b> e procure hidrossalpinge.")}
${pense("Mulher de 25 anos com DIU de cobre, febre e dor. Massa anexial de paredes grossas, sem ovário identificável. Precisa tirar o DIU hoje?", "Não de imediato. É um <b>abscesso tubo-ovariano</b>: interna e trata na veia. Reavalia em 48–72 horas; sem melhora, discute-se drenar e retirar o DIU.")}
${pense("Doze dias após FIV com transferência, β-hCG positivo, ovários de 13 cm, ascite clínica e hematócrito de 47%.", "Hiperestímulo <b>tardio</b> (pelo hCG da gravidez) e <b>grave</b>: ascite clínica e hematócrito acima de 45%. Precisa de internação e prevenção de trombose.")}
${caixa("dica", "Prova prática", "Treine em voz alta: “vou avaliar o deslizamento atrás do colo… agora atrás do fundo”. Saiba medir um nódulo em três eixos, contar folículos e apontar as camadas do reto.")}
<p class="ref muted small">Base: aulas de 04 a 09/01.</p>`);
})();
