/* TUSGO — aulas da semana 4 (21 a 27/12/2026): ovário normal e SOP, lesões clássicas, IOTA (termos e regras simples),
   ADNEX e descritores simples, O-RADS US, neoplasias, torção e revisão.
   Versão expandida (07/12/2026): explicações completas, significado dos conceitos, exemplos e figuras. Autoria: Sofia.
   Base: IOTA (Timmerman, UOG 2000 e 2008; Ameye, UOG 2012; Van Calster/ADNEX, BMJ 2014), O-RADS US (Andreotti, Radiology 2020;
   ACR O-RADS US v2022), Diretriz internacional de SOP (Teede, 2023). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const A = window.AULA, K = A.cor, U = window.USG;
  const { fig, par, t, rot, seta, cota, circ, elip, ret, tela, caixa, exemplo, pense, resumo, lead } = A;

  /* ---------- desenhos comuns da semana ---------- */
  // gerador pseudoaleatório fixo (a figura sai sempre igual)
  const R = seed => { let s = seed; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
  const BR = "#d6d6d6"; // parede/interface brilhante
  // painel de ultrassom com setor (coordenadas locais), título embaixo
  const painel = (x, y, w, h, inner, tit, sub) => tela(x, y, w, h, A.setor(w / 2, 4, h - 8, w > 200 ? 1.0 : .8) + inner, "") +
    (tit ? t(x + w / 2, y + h + 16, tit, { ali: "middle", tam: 12, neg: true }) : "") + (sub ? t(x + w / 2, y + h + 31, sub, { ali: "middle", tam: 10.5, cor: K.fraco }) : "");
  // ovário em cinza com folículos [dx, dy, r]
  const ovario = (cx, cy, rx, ry, fol = [], cor = "#6a6a6a") => elip(cx, cy, rx, ry, cor) + fol.map(([dx, dy, r]) => circ(cx + dx, cy + dy, r, "#050505")).join("");
  // cisto: interior + parede brilhante
  const cisto = (cx, cy, r, f = "#050505", w = 1.6) => circ(cx, cy, r, f, `stroke="${BR}" stroke-width="${w}"`);
  // padrão reticular (rendado) do cisto hemorrágico: traços finos que NÃO cruzam o cisto
  const rede = (cx, cy, r, seed = 3) => { const g = R(seed), P = []; let k = 0; while (P.length < 34 && k++ < 900) { const a = g() * 6.28, d = Math.sqrt(g()) * r * .86, q = [cx + d * Math.cos(a), cy + d * Math.sin(a)]; if (P.every(z => Math.hypot(z[0] - q[0], z[1] - q[1]) > r * .2)) P.push(q); } let s = ""; P.forEach((q, i) => P.map((z, j) => [Math.hypot(z[0] - q[0], z[1] - q[1]), j]).filter(z => z[1] !== i).sort((a, b) => a[0] - b[0]).slice(0, 3).forEach(([, j]) => { if (g() > .15) s += `<line x1="${q[0].toFixed(1)}" y1="${q[1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="#a6a6a6" stroke-width="1.1"/>`; })); return s; };
  // contorno fechado e suave: lista de fatores do raio em volta do centro (crenado, lobulado ou irregular)
  const curva = (cx, cy, rx, ry, fs) => { const n = fs.length, p = fs.map((f, i) => { const a = i / n * 6.2832; return [cx + rx * f * Math.cos(a), cy + ry * f * Math.sin(a)]; }), m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], s = q => q.map(v => v.toFixed(1)).join(" "); return `M${s(m(p[n - 1], p[0]))} ` + p.map((q, i) => `Q${s(q)} ${s(m(q, p[(i + 1) % n]))}`).join(" ") + "Z"; };
  const crenado = (n, amp) => Array.from({ length: n * 2 }, (_, i) => i % 2 ? 1 - amp : 1 + amp);
  const IRREG = [1.05, .7, 1.2, .78, 1.02, .66, 1.18, .8, 1.15, .68, .98, .8, 1.22, .74];
  // septos completos curvos: 1 (bilocular) ou 2 (três lóculos)
  const septos = (cx, cy, r, n = 2, w = 1.8) => { const P = g => [cx + r * Math.cos(g * Math.PI / 180), cy + r * Math.sin(g * Math.PI / 180)], f = q => q.map(v => v.toFixed(1)).join(" "), a = P(-100), b = P(75), c = [cx + r * .5, cy], m = [0, 1].map(i => .25 * a[i] + .5 * c[i] + .25 * b[i]), d = P(168); return `<path d="M${f(a)} Q${f(c)} ${f(b)}${n > 1 ? ` M${f(d)} Q${f([cx - r * .25, cy - r * .3])} ${f(m)}` : ""}" stroke="${BR}" stroke-width="${w}" fill="none"/>`; };
  // corpo lúteo: parede espessa e crenada
  const corpoLuteo = (cx, cy, r) => `<path d="${curva(cx, cy, r, r, crenado(7, .1))}" fill="#c2c2c2"/><path d="${curva(cx, cy, r * .6, r * .6, crenado(7, .2))}" fill="#161616"/>`;
  // folículos periféricos ("colar de pérolas")
  const colar = (cx, cy, rx, ry, n, r) => Array.from({ length: n }, (_, i) => { const a = i / n * 6.28; return circ((cx + (rx - r - 1) * Math.cos(a)).toFixed(1), (cy + (ry - r - 1) * Math.sin(a)).toFixed(1), r, "#050505"); }).join("");
  // papilas (projeções) na parede interna: lista de ângulos (graus)
  const papilas = (cx, cy, r, angs, h = 6, f = "#a0a0a0") => angs.map(g => { const a = g * Math.PI / 180, x = cx + (r - h * .7) * Math.cos(a), y = cy + (r - h * .7) * Math.sin(a); return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(h * .9).toFixed(1)}" ry="${h}" fill="${f}" transform="rotate(${g + 90} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; }).join("");
  const vermelho = (d, w = 2.4) => `<path d="${d}" stroke="#e0362c" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const azul = (d, w = 2.4) => `<path d="${d}" stroke="#2f6fdb" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
  const rotT = (x, y, s, o = {}) => t(x, y, s, Object.assign({ cor: "#e8e8e8", tam: 11 }, o)); // texto dentro da tela
  const caixaF = (x, y, w, h, txt, cor = K.verde, sub) => ret(x, y, w, h, "#fff", `stroke="${cor}" stroke-width="2" rx="8"`) + t(x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 4), txt, { ali: "middle", neg: true, tam: 12, cor }) + (sub ? t(x + w / 2, y + h / 2 + 13, sub, { ali: "middle", tam: 10.5, cor: K.fraco }) : "");

  /* ======================================================================
     21/12 — O ovário normal, o ciclo, a contagem de folículos e a SOP
     ====================================================================== */
  const F_ANAT = fig(540, 262,
    // vasos ilíacos (parede lateral, atrás do ovário)
    `<path d="M500 36 Q478 126 500 250" stroke="${K.art}" stroke-width="7" fill="none" opacity=".75"/><path d="M516 36 Q496 126 516 250" stroke="${K.vei}" stroke-width="9" fill="none" opacity=".65"/>` +
    `<path d="M40 36 Q62 126 40 250" stroke="${K.art}" stroke-width="7" fill="none" opacity=".75"/><path d="M24 36 Q44 126 24 250" stroke="${K.vei}" stroke-width="9" fill="none" opacity=".65"/>` +
    // útero
    `<path d="M226 92 Q232 62 270 62 Q308 62 314 92 Q316 136 296 172 L290 218 L250 218 L244 172 Q224 136 226 92Z" fill="${K.mio}"/>` +
    `<path d="M248 92 Q270 82 292 92 Q288 132 274 164 L266 164 Q252 132 248 92Z" fill="${K.endo}"/>` +
    // tubas e fímbrias
    `<path d="M230 84 Q186 62 142 74 Q112 84 100 112 M310 84 Q354 62 398 74 Q428 84 440 112" stroke="${K.mio2}" stroke-width="7" fill="none" stroke-linecap="round"/>` +
    `<path d="M100 112 l-11 6 M100 112 l-4 13 M100 112 l6 12 M440 112 l11 6 M440 112 l4 13 M440 112 l-6 12" stroke="${K.mio2}" stroke-width="3" stroke-linecap="round"/>` +
    // ligamentos: infundíbulo-pélvico (com os vasos ovarianos) e útero-ovárico
    `<path d="M124 146 Q84 130 58 92 M416 146 Q456 130 482 92" stroke="${K.linha}" stroke-width="5" fill="none" stroke-linecap="round"/>` + vermelho("M124 146 Q84 130 58 92", 1.8) + vermelho("M416 146 Q456 130 482 92", 1.8) +
    `<line x1="186" y1="142" x2="232" y2="122" stroke="${K.linha}" stroke-width="4"/><line x1="354" y1="142" x2="308" y2="122" stroke="${K.linha}" stroke-width="4"/>` +
    // ovários
    elip(156, 148, 34, 22, K.ovario, `stroke="#c9b27e"`) + elip(384, 148, 34, 22, K.ovario, `stroke="#c9b27e"`) +
    [[-14, -4, 6], [6, 6, 5], [14, -8, 4], [-4, 10, 4]].map(([a, b, r]) => circ(156 + a, 148 + b, r, K.foliculo, `stroke="#c9b27e" stroke-width=".8"`) + circ(384 - a, 148 + b, r, K.foliculo, `stroke="#c9b27e" stroke-width=".8"`)).join("") +
    rot(196, 34, 170, 66, "tuba uterina", { tam: 11.5 }) +
    rot(322, 238, 286, 206, "colo", { tam: 11.5 }) +
    `<line x1="112" y1="206" x2="146" y2="166" stroke="${K.fraco}" stroke-width="1.2"/>` + circ(146, 166, 2.6, K.fraco) + t(62, 220, "ovário", { tam: 11.5, neg: true }) + t(62, 235, "(folículos = marca registrada)", { tam: 10.5, cor: K.fraco }) +
    rot(330, 190, 332, 132, "lig. útero-ovárico", { tam: 11.5 }) +
    `<line x1="430" y1="216" x2="458" y2="127" stroke="${K.fraco}" stroke-width="1.2"/>` + circ(458, 127, 2.6, K.fraco) + t(474, 230, "lig. infundíbulo-pélvico", { tam: 11.5, ali: "end" }) + t(474, 245, "(traz os vasos ovarianos)", { tam: 10.5, cor: K.fraco, ali: "end" }) +
    rot(462, 24, 497, 48, "vasos ilíacos internos (referência)", { tam: 11.5, ali: "end" }),
    "Vista coronal. O ovário fica na fossa ovariana, junto aos vasos ilíacos internos, preso ao útero e à parede pélvica.");

  const panelOv = (x, nome, faixa, inner) => painel(x, 8, 124, 104, inner) + t(x + 62, 130, nome, { ali: "middle", neg: true, tam: 12 }) + t(x + 62, 146, faixa, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_CICLO = fig(540, 160,
    panelOv(6, "folicular inicial", "folículos de 2–9 mm", ovario(62, 58, 40, 26, [[-20, -4, 5], [-6, 8, 4], [8, -8, 5], [20, 4, 4], [-14, 12, 3], [6, 12, 3]])) +
    panelOv(140, "folículo dominante", "18–25 mm", ovario(62, 58, 44, 30, [[4, 0, 19], [-30, -6, 4], [-28, 10, 3]])) +
    panelOv(274, "corpo lúteo", "“anel de fogo”", ovario(62, 58, 44, 30, [[-32, 4, 3], [34, -2, 3]]) + corpoLuteo(62, 58, 19) +
      vermelho("M43 52 Q48 36 64 36", 2.6) + vermelho("M84 56 Q84 72 70 79", 2.6) + azul("M70 37 Q80 41 83 50", 2.6) + azul("M41 60 Q44 76 60 80", 2.6)) +
    panelOv(408, "pós-menopausa", "pequeno, sem folículos", ovario(62, 58, 26, 15, [], "#7a7a7a")),
    "O ovário muda ao longo do ciclo. Folículo e corpo lúteo até 3 cm são fisiológicos (O-RADS 1).");

  // dentro × fora do ovário: corpo lúteo e anel tubário
  const F_ANEL = fig(540, 190,
    painel(10, 8, 255, 130, ovario(127, 72, 88, 48, [[-62, -6, 6], [-48, 18, 5], [58, 14, 6], [50, -16, 5]]) + corpoLuteo(127, 70, 27) +
      vermelho("M98 66 Q102 42 124 40", 3) + vermelho("M157 70 Q156 92 138 100", 3) + azul("M132 40 Q150 44 156 62", 3) + azul("M98 76 Q104 96 128 101", 3), "corpo lúteo", "estroma ovariano em toda a volta") +
    painel(275, 8, 255, 130, ovario(84, 66, 58, 36, [[-34, -2, 6], [-14, 14, 5], [8, -14, 6], [28, 8, 5]]) + circ(192, 76, 26, "#c2c2c2") + circ(192, 76, 14, "#0a0a0a") +
      vermelho("M163 72 Q168 48 190 46", 3) + vermelho("M221 78 Q219 98 202 105", 3) + azul("M198 46 Q216 52 220 70", 3) + azul("M163 82 Q168 100 192 106", 3) +
      A.seta(148, 118, 126, 118, "#7fd3ff", 1.6) + A.seta(162, 118, 184, 118, "#7fd3ff", 1.6), "anel tubário (ectópica)", "fora do ovário; um desliza separado do outro"),
    "O mesmo “anel de fogo” em dois lugares. O que diferencia é a posição, não o Doppler.");

  const F_MEDIDA = par(
    fig(270, 210, painel(10, 10, 250, 160, ovario(125, 92, 84, 46, [[-50, -12, 8], [-24, 22, 7], [-10, -22, 8], [34, 20, 7], [60, 8, 5]]) +
      U.cal(41, 92, 209, 92, "") + U.cal(125, 46, 125, 138, "") +
      `<text x="150" y="86" fill="#7fd3ff" font-size="12" font-weight="700">L 3,5 cm</text><text x="132" y="152" fill="#7fd3ff" font-size="12" font-weight="700">AP 2,0 cm</text>`) +
      t(135, 196, "longitudinal: comprimento e AP", { ali: "middle", tam: 11 })),
    fig(270, 210, painel(10, 10, 250, 160, ovario(125, 92, 62, 48, [[-30, -8, 8], [-8, 22, 7], [16, -20, 7], [34, 12, 7], [0, 0, 5]]) +
      U.cal(63, 92, 187, 92, "") + `<text x="140" y="84" fill="#7fd3ff" font-size="12" font-weight="700">T 2,5 cm</text>`) +
      t(135, 196, "transversal: largura", { ali: "middle", tam: 11 }))
  );

  const F_SOP = par(
    fig(270, 214, painel(10, 10, 250, 150, ovario(125, 90, 62, 38, [[-40, -4, 6], [-12, 18, 5], [12, -18, 6], [40, 6, 5], [-28, 18, 4], [-16, -16, 5], [22, 18, 4]])) +
      t(135, 182, "ovário normal", { ali: "middle", tam: 12, neg: true }) + t(135, 198, "≈ 6–10 folículos, volume < 10 mL", { ali: "middle", tam: 10.5, cor: K.fraco })),
    fig(270, 214, painel(10, 10, 250, 150, elip(125, 90, 86, 50, "#6a6a6a") + elip(125, 90, 50, 26, "#9c9c9c") + colar(125, 90, 86, 50, 22, 6.5) + circ(110, 86, 4, "#050505") + circ(142, 96, 4, "#050505")) +
      t(135, 182, "morfologia ovariana policística", { ali: "middle", tam: 12, neg: true, cor: K.alerta }) + t(135, 198, "≥ 20 folículos e/ou ≥ 10 mL; estroma central claro", { ali: "middle", tam: 10.5, cor: K.fraco }))
  );

  C("2026-12-21", "40 min", `
${lead("Antes de reconhecer qualquer doença do ovário, é preciso reconhecer o ovário <b>normal</b> — e ele muda toda semana. Hoje você vai aprender onde encontrá-lo, o que é cada estrutura do ciclo (folículo, folículo dominante, corpo lúteo), como medir o volume, como contar folículos antrais e como a diretriz de 2023 define a <b>morfologia ovariana policística</b>. É o dia que mais evita <b>patologizar o fisiológico</b>.")}

<h3>1. Onde está o ovário e como encontrá-lo</h3>
${F_ANAT}
<p>O ovário é uma estrutura ovalada de cerca de 3 × 2 × 1,5 cm na menacme, localizada na <b>fossa ovariana</b>, na parede lateral da pelve. Ele se prende ao útero pelo <b>ligamento útero-ovárico</b> e à parede pélvica pelo <b>ligamento infundíbulo-pélvico</b> (suspensor do ovário), por onde chegam a artéria e a veia ovarianas.</p>
<ul>
<li><b>Marca registrada:</b> os <b>folículos</b> (pequenos círculos anecoicos). Achou folículos, achou o ovário.</li>
<li><b>Ponto de referência:</b> os <b>vasos ilíacos internos</b>, que ficam logo atrás (posterolaterais) do ovário.</li>
<li><b>Truque prático:</b> com a outra mão, pressione o abdome inferior em direção ao transdutor — o ovário se aproxima e "desliza" separado do útero e das alças.</li>
</ul>
<p>A posição varia muito: após gestações, com útero aumentado ou com aderências, o ovário pode estar alto, atrás do útero ou no fundo de saco.</p>
${caixa("dica", "Não achei o ovário. E agora?", "<b>1.</b> Siga o ligamento útero-ovárico a partir do corno uterino. <b>2.</b> Ache os vasos ilíacos internos e varra à frente deles. <b>3.</b> Pressione o abdome com a outra mão. <b>4.</b> Tente a via abdominal, que alcança o ovário alto. Se ainda assim não aparecer, escreva <b>“ovário não visualizado”</b>, nunca “ausente”. Na pós-menopausa isso é comum; se a região anexial está livre de massas, diga isso também.")}
${caixa("dica", "Ovário tem dupla irrigação", "Ele recebe sangue da <b>artéria ovariana</b> (ramo da aorta) e de ramos ovarianos da <b>artéria uterina</b>. Guarde isso: explica por que, na torção, o Doppler ainda pode mostrar fluxo (dia 26/12).")}

<h3>2. O ovário ao longo do ciclo</h3>
${F_CICLO}
<p><b>Fase folicular inicial (dias 2–5):</b> vários folículos pequenos (2–9 mm) — é a "safra" do mês. Cada folículo é um saquinho de líquido em volta do óvulo, por isso é anecoico.</p>
<p><b>Folículo dominante:</b> por volta do 7º–8º dia um folículo passa a crescer mais que os outros (cerca de 2 mm/dia) e chega a <b>18–25 mm</b> antes de romper. Um folículo de 22 mm no 13º dia é <b>esperado</b>, não um "cisto".</p>
<p><b>Corpo lúteo:</b> depois da ovulação, o folículo colapsa e suas paredes se enchem de células e vasos. Na imagem: estrutura de <b>parede espessa e crenada</b> (pregueada), conteúdo variável (anecoico, ecos finos ou coágulo) e um <b>anel vascular periférico intenso</b> ao Doppler — o <b>"anel de fogo"</b>. Esse fluxo intenso é normal: o corpo lúteo produz progesterona e precisa de muito sangue.</p>
${caixa("cuidado", "“Anel de fogo” não é diagnóstico", "O mesmo anel aparece na <b>gestação ectópica</b> (anel tubário). A diferença é a localização: o corpo lúteo está <b>dentro</b> do ovário (há estroma ovariano em volta); o anel tubário fica <b>fora</b> do ovário e se move separado dele. Quando houver β-hCG positivo sem gestação intrauterina, procure os dois.")}
${F_ANEL}
<p><b>Quando vira "cisto funcional"?</b> Por convenção, folículo e corpo lúteo até <b>3 cm</b> são fisiológicos. Acima disso fala-se em <b>cisto folicular</b> (anecoico, paredes finas) ou <b>cisto de corpo lúteo</b>. Ambos dependem da ovulação: são da <b>menacme</b> (raros após a menopausa) e <b>regridem</b> em 1–2 ciclos. Por isso o contraceptivo hormonal combinado, que bloqueia a ovulação, <b>reduz</b> sua formação. Quando sangram por dentro, viram o <b>cisto hemorrágico</b> (aula de amanhã).</p>
<p><b>Cistos tecaluteínicos:</b> estímulo excessivo de <b>β-hCG</b> (mola hidatiforme, gestação múltipla, hiperestímulo ovariano) produz ovários aumentados com <b>muitos cistos bilaterais</b>. Regridem quando o β-hCG cai.</p>
${exemplo("Exemplo", "Mulher de 29 anos, 13º dia do ciclo, folículo de 22 mm no ovário direito e pouco líquido livre. Laudo: <b>folículo dominante</b> (fisiológico, O-RADS 1). Não escreva “cisto ovariano” — isso gera ansiedade, exames e às vezes cirurgia desnecessária.")}

<h3>3. Medir o ovário e contar folículos</h3>
${F_MEDIDA}
<p><b>Volume:</b> mede-se o maior comprimento e a espessura (AP) no corte longitudinal e a largura no transversal. O volume é calculado pela fórmula do <b>elipsoide</b>: <b>L × AP × T × 0,523</b>.</p>
${exemplo("Conta", "3,5 × 2,0 × 2,5 cm = 17,5 → × 0,523 = <b>9,2 mL</b>. Abaixo de 10 mL — não preenche o critério de volume da morfologia policística.")}
<p><b>Contagem de folículos antrais (CFA):</b> soma dos folículos de <b>2–10 mm</b> dos <b>dois</b> ovários, por via transvaginal, no <b>início da fase folicular</b> (dias 2–5). Ela estima a <b>reserva ovariana</b>: quantos folículos o ovário tem disponíveis para recrutar.</p>
<ul>
<li><b>CFA baixa</b> (em geral &lt; 5–7): reserva reduzida — previsão de resposta fraca à estimulação ovariana.</li>
<li><b>CFA alta</b>: boa reserva, mas também risco de hiperestímulo e associação com morfologia policística.</li>
</ul>
${caixa("cuidado", "O que a CFA não diz", "A CFA prevê a <b>resposta à estimulação</b> (reprodução assistida), não a chance de engravidar espontaneamente nem a qualidade dos óvulos.")}

<h3>4. Síndrome dos ovários policísticos (SOP)</h3>
<p>A SOP é um diagnóstico <b>clínico-laboratorial</b>; o ultrassom é só uma das peças. Pelos critérios de <b>Rotterdam</b>, mantidos na diretriz internacional de 2023, são necessários <b>2 de 3</b>:</p>
<ol>
<li><b>Oligo/anovulação</b> (ciclos irregulares);</li>
<li><b>Hiperandrogenismo</b> clínico (hirsutismo, acne) ou laboratorial;</li>
<li><b>Morfologia ovariana policística</b> (ultrassom) — ou AMH elevado, que a diretriz de 2023 aceita como alternativa no adulto.</li>
</ol>
<p>…sempre <b>excluindo outras causas</b>: hiperprolactinemia, doença da tireoide, hiperplasia adrenal congênita não clássica e tumores produtores de androgênio.</p>
${F_SOP}
<p><b>O critério de ultrassom mudou.</b> Com transdutores modernos (≥ 8 MHz) enxergamos mais folículos, e o número antigo ficou baixo demais:</p>
<table><tr><th></th><th>Rotterdam 2003 (antigo)</th><th>Diretriz 2023 (atual)</th></tr>
<tr><td>Folículos (2–9 mm) por ovário</td><td>≥ 12</td><td><b>≥ 20</b></td></tr>
<tr><td>Volume ovariano</td><td>≥ 10 mL</td><td><b>≥ 10 mL</b> (e/ou)</td></tr>
<tr><td>Basta um ovário?</td><td>sim</td><td><b>sim</b></td></tr></table>
<p>O número de 20 folículos vale para <b>transvaginal de boa resolução</b>. Se o aparelho é antigo ou o exame é por <b>via abdominal</b>, não dá para contar todos: use o <b>volume ≥ 10 mL</b> ou <b>≥ 10 folículos em um único corte</b> do ovário. É a saída para a paciente sem atividade sexual.</p>
<p>Regras de técnica: contar no transvaginal; não medir com <b>folículo dominante (&gt; 10 mm) ou corpo lúteo</b> — eles aumentam o volume falsamente; nesse caso, repetir no ciclo seguinte. O aspecto típico é de folículos na <b>periferia</b> ("colar de pérolas") com <b>estroma central aumentado e mais ecogênico</b> — mas o estroma é só descritivo, não critério.</p>
${caixa("cuidado", "Adolescentes: não use o ultrassom", "Nos <b>primeiros 8 anos após a menarca</b>, ovários multifoliculares são <b>fisiológicos</b>. A diretriz de 2023 recomenda <b>não</b> usar ultrassom para diagnosticar SOP nessa fase: o diagnóstico é clínico (irregularidade menstrual + hiperandrogenismo).")}
${caixa("dica", "Como escrever no laudo", "Escreva <b>“morfologia ovariana policística”</b>, nunca “SOP”. Uma mulher com ciclos regulares e sem hiperandrogenismo pode ter ovários com 25 folículos e não ter a síndrome (falta o 2º critério).")}
${exemplo("Modelo de laudo", "“Ovário direito medindo 4,1 × 2,2 × 3,0 cm (volume 14,2 mL), com cerca de 24 folículos de 2 a 9 mm, de distribuição periférica. Ovário esquerdo com 11,5 mL e cerca de 22 folículos. Ausência de folículo dominante ou corpo lúteo. <b>Morfologia ovariana policística</b>; correlacionar com dados clínicos e laboratoriais.”")}
${caixa("prova", "Na prova (2022)", "Alternativa <b>errada</b>: “volume ovariano acima de 12 cc é diagnóstico de SOP” — o corte é <b>10 mL</b> e o ultrassom sozinho não diagnostica. Também erradas: cistos funcionais “mais frequentes na pós-menopausa” e “contracepção hormonal aumenta os cistos” (ela <b>reduz</b>).")}

<h3>5. Nos extremos da vida</h3>
<p><b>Pós-menopausa:</b> sem ovulação, o ovário fica <b>pequeno, homogêneo e com poucos ou nenhum folículo</b>; às vezes é difícil de ver. Um ovário pós-menopausa "grande para a idade" ou com componente sólido merece atenção. Pequenos <b>cistos simples</b>, porém, são comuns e quase sempre benignos (dia 24/12).</p>
<p><b>Recém-nascida:</b> os hormônios maternos e placentários estimulam o ovário fetal; <b>cistos foliculares simples</b> são frequentes e <b>regridem</b> nos primeiros meses. Cistos grandes (&gt; 4–5 cm) têm mais risco de torção e merecem seguimento próximo.</p>

${pense("Ovário com 25 folículos de 3–8 mm e volume de 12 mL em mulher de 26 anos com ciclos regulares e sem hirsutismo. É SOP?", "Não. Há <b>morfologia ovariana policística</b>, mas falta o segundo critério. O laudo descreve a morfologia; o diagnóstico de SOP é clínico.")}
${pense("Você mediu o ovário: 4 × 2,5 × 3 cm com um folículo de 16 mm dentro. Pode usar esse volume para a morfologia policística?", "Não. O folículo dominante aumenta o volume. Repita no início do próximo ciclo (dias 2–5).")}
${pense("Estrutura de 2,4 cm com parede espessa e anel vascular intenso no ovário de mulher de 32 anos, 22º dia do ciclo, β-hCG negativo.", "Corpo lúteo — fisiológico (O-RADS 1). Fluxo intenso aqui não é sinal de malignidade.")}
${resumo([
  "Ovário: fossa ovariana, junto aos vasos ilíacos internos; folículos o identificam; dupla irrigação (ovariana + uterina).",
  "Folículo dominante 18–25 mm e corpo lúteo (“anel de fogo”) até 3 cm = O-RADS 1.",
  "Cistos funcionais: menacme, regridem, diminuem com contraceptivo combinado. Tecaluteínicos: β-hCG alto.",
  "Volume = L × AP × T × 0,523. CFA = folículos 2–10 mm dos dois ovários nos dias 2–5 (prevê resposta à estimulação).",
  "SOP = 2 de 3 (Rotterdam). Morfologia 2023: ≥ 20 folículos e/ou ≥ 10 mL em um ovário; não usar ultrassom até 8 anos após a menarca.",
  "Laudo: “morfologia ovariana policística”, nunca “SOP”."
])}
<p class="ref muted small">Leitura: Teede et al. International evidence-based guideline for PCOS, 2023; capítulos de ovário do Rumack e do Callen.</p>`);

  /* ======================================================================
     22/12 — As lesões clássicas (reconhecimento de padrão)
     ====================================================================== */
  const G = (x, y, inner, tit, sub) => painel(x, y, 255, 130, inner, tit, sub); // painel grande
  const F_HEMO = fig(540, 190,
    G(10, 8, elip(127, 72, 96, 50, "#6a6a6a") + cisto(122, 72, 42, "#121212") + rede(122, 72, 42, 5) + vasoArco(122, 72, 46),
      "padrão reticular (rendado)", "traços finos que não cruzam o cisto") +
    G(275, 8, elip(127, 72, 96, 50, "#6a6a6a") + cisto(122, 72, 42, "#0a0a0a") +
      `<path d="M104 72 Q112 60 124 64 Q140 58 146 72 Q138 80 142 92 Q126 88 116 96 Q112 84 104 72Z" fill="#9a9a9a"/>` + vasoArco(122, 72, 46),
      "coágulo retraído", "bordas côncavas, sem fluxo dentro"),
    "Cisto hemorrágico: o sangue coagula e se retrai. Fluxo só na parede (como no corpo lúteo), nunca no conteúdo.");
  function vasoArco(cx, cy, r) { return vermelho(`M${cx - r * .7} ${cy - r * .72} A${r} ${r} 0 0 1 ${cx + r * .7} ${cy - r * .72}`, 2.2) + azul(`M${cx + r * .9} ${cy + r * .4} A${r} ${r} 0 0 1 ${cx + r * .3} ${cy + r * .95}`, 2.2); }

  const endometrioma = `${elip(127, 70, 100, 54, "#7a7a7a")}${[[40, 62, 6], [48, 88, 5], [206, 58, 6], [210, 82, 5], [194, 100, 4]].map(([a, b, r]) => circ(a, b, r, "#050505")).join("")}` + circ(124, 70, 45, "#474747", `stroke="#f2f2f2" stroke-width="3.2"`);
  const F_ENDO = fig(540, 190,
    G(10, 8, endometrioma + circ(93, 45, 5, "#fff") + circ(160, 91, 5, "#fff") + circ(120, 112, 4.5, "#fff"),
      "endometrioma", "vidro fosco uniforme; focos brilhantes na parede") +
    G(275, 8, endometrioma + papilas(124, 70, 45, [195, 238, 318, 40], 13, "#d8d8d8") +
      vermelho("M84 56 q6 -2 8 4", 2.4) + vermelho("M104 34 q6 0 7 6", 2.4) + azul("M152 42 q-2 6 4 8", 2.4) + vermelho("M152 92 q0 6 -6 6", 2.4),
      "endometrioma decidualizado (gestação)", "projeções com fluxo: simula câncer"),
    "O “sangue velho” do endometrioma dá ecos finos e uniformes. Na gestação, a decidualização cria projeções com fluxo.");

  const F_DERM = fig(540, 190,
    G(10, 8, elip(127, 64, 96, 44, "#6a6a6a") + cisto(124, 64, 38, "#2a2a2a") +
      `<path d="M104 54 L144 54 L170 126 L80 126Z" fill="#000" opacity=".9"/>` + `<path d="M100 54 Q124 34 148 54 Q124 62 100 54Z" fill="#e6e6e6"/>`,
      "tampão de Rokitansky + sombra", "“ponta do iceberg”: só a frente aparece") +
    G(275, 8, elip(127, 64, 96, 44, "#6a6a6a") + cisto(124, 64, 40, "#1c1c1c") +
      `<line x1="92" y1="64" x2="156" y2="64" stroke="#cfcfcf" stroke-width="1.5"/>` + `<path d="M86 64 A40 40 0 0 1 162 64Z" fill="#bdbdbd" opacity=".55"/>` +
      [[100, 78, 112, 80], [118, 86, 134, 84], [104, 92, 116, 96], [136, 94, 148, 90]].map(([a, b, c, d]) => `<line x1="${a}" y1="${b}" x2="${c}" y2="${d}" stroke="#d8d8d8" stroke-width="1.8"/>`).join("") +
      [[126, 78], [112, 88], [142, 82]].map(([a, b]) => circ(a, b, 1.8, "#e0e0e0")).join("") + circ(134, 48, 7, "#dedede") + circ(116, 50, 5, "#dedede"),
      "linhas e pontos, esferas, nível", "cabelos (linhas/pontos), bolas de sebo, gordura em cima"),
    "Teratoma cístico maduro (dermoide): gordura, cabelos e calcificações produzem ecos fortes e sombra.");

  const F_HIDRO = fig(540, 190,
    G(10, 8, `<path d="M40 82 Q60 40 104 54 Q132 64 150 46 Q180 24 210 50 Q224 70 206 92 Q180 112 150 96 Q128 86 104 98 Q64 116 40 82Z" fill="#050505" stroke="${BR}" stroke-width="2"/>` +
      `<line x1="104" y1="56" x2="110" y2="76" stroke="${BR}" stroke-width="2"/><line x1="150" y1="94" x2="146" y2="74" stroke="${BR}" stroke-width="2"/>`,
      "longitudinal: tubo tortuoso", "septos incompletos (dobras da tuba)") +
    G(275, 8, cisto(127, 70, 38, "#050505", 2.4) + papilas(127, 70, 38, [0, 36, 72, 108, 144, 180, 216, 252, 288, 324], 3.4, "#cfcfcf"),
      "transversal: “contas de rosário”", "nódulos pequenos regulares na parede, sem fluxo"),
    "Hidrossalpinge: líquido dentro da tuba obstruída. Forma tubular + septos incompletos = diagnóstico.");

  const F_PARA = fig(540, 190,
    G(10, 8, cisto(100, 64, 40) + ovario(186, 84, 34, 22, [[-8, -2, 5], [10, 4, 4], [0, 10, 3]]) +
      `<path d="M150 100 q10 10 20 0" stroke="#7fd3ff" stroke-width="1.6" fill="none"/>` + rotT(132, 122, "o ovário desliza à parte", { cor: "#7fd3ff" }),
      "cisto paraovariano", "simples, no ligamento largo, separado do ovário") +
    G(275, 8, `<path d="M40 60 Q70 26 120 38 Q170 22 214 50 Q226 84 196 104 Q150 120 110 110 Q60 116 44 92 Q30 76 40 60Z" fill="#050505" stroke="#5a5a5a" stroke-width="1"/>` +
      `<path d="M70 42 Q90 70 72 106 M160 34 Q150 70 176 108 M120 38 Q128 50 122 60" stroke="#bdbdbd" stroke-width="1.4" fill="none"/>` +
      ovario(124, 80, 26, 16, [[-6, 0, 4], [8, -2, 3]]),
      "cisto de inclusão peritoneal", "molda-se à pelve; ovário no centro (“aranha na teia”)"),
    "Lesões extraovarianas. A pista é ver o ovário separado (paraovariano) ou preso dentro do líquido (inclusão peritoneal).");

  C("2026-12-22", "40 min", `
${lead("Cerca de 9 em cada 10 massas anexiais na menacme são benignas, e a maioria delas tem uma <b>“cara”</b> própria. O examinador experiente reconhece essas lesões clássicas de primeira — é o chamado <b>reconhecimento de padrão</b>, o método mais acurado que existe. Hoje você vai aprender o que é cada lesão, <b>por que</b> ela tem aquela aparência e como fazer o laudo sem errar.")}

<h3>1. Cisto hemorrágico</h3>
${F_HEMO}
<p><b>O que é:</b> um cisto funcional (folículo ou corpo lúteo) que sangrou por dentro. É da menacme e pode causar dor aguda se romper.</p>
<p><b>Por que tem essa aparência:</b> o sangue coagula formando uma rede de fibrina — os <b>traços finos e entrelaçados</b> (padrão <b>reticular</b> ou "rendado") que não chegam a formar septos completos. Com os dias, o coágulo se <b>retrai</b> e vira uma massa de bordas <b>côncavas</b> ou anguladas, encostada na parede.</p>
<ul>
<li><b>Doppler:</b> fluxo só na parede (anel), <b>nunca dentro</b> do conteúdo. O coágulo pode parecer "sólido", mas não tem vasos.</li>
<li><b>Evolução:</b> muda de aspecto e <b>regride em 6–12 semanas</b>.</li>
</ul>
${caixa("dica", "Truque para o coágulo", "Pressione levemente com o transdutor: o coágulo <b>balança</b> como gelatina (“jiggle”) e o Doppler continua sem sinal. Componente sólido verdadeiro não faz isso e costuma ter vasos.")}
${caixa("conta", "Conduta", "Típico na menacme: <b>até 5 cm, nenhuma</b>; <b>maior que 5 cm</b> (e &lt; 10 cm), ou se houver dúvida, <b>controle em 2–3 meses</b> — deve sumir ou mudar. Se não regredir, repense: endometrioma? neoplasia? Punção e cirurgia imediata não fazem sentido.")}
${caixa("cuidado", "“Hemorrágico” depois da menopausa", "Cisto hemorrágico precisa de ovulação. Nos <b>primeiros 5 anos</b> após a menopausa ainda pode haver uma ovulação perdida: aceita-se o diagnóstico, mas <b>confirma-se</b> (ultrassom em 2–3 meses, especialista ou RM). <b>Depois de 5 anos ele não deve existir</b>: esqueça o rótulo e classifique a lesão pelos outros descritores.")}

<h3>2. Endometrioma</h3>
${F_ENDO}
<p><b>O que é:</b> um cisto de endometriose no ovário, cheio de sangue antigo acumulado ciclo após ciclo (o "cisto de chocolate").</p>
<p><b>Por que tem essa aparência:</b> o sangue velho tem partículas pequenas e uniformes → <b>ecos finos e homogêneos</b>, o aspecto em <b>"vidro fosco"</b>. Costuma ser unilocular ou ter poucos lóculos (a IOTA aceita até 4; para o O-RADS, o típico tem <b>até 3</b>). Às vezes há <b>focos ecogênicos puntiformes na parede</b> (depósitos de colesterol/hemossiderina), que reforçam o diagnóstico. Fluxo escasso, só na parede.</p>
<ul>
<li>Frequentemente <b>bilateral</b> e aderido (ovários "beijando-se" atrás do útero, o kissing ovaries).</li>
<li>Associa-se a dor pélvica, dismenorreia e infertilidade; procure endometriose profunda e adenomiose.</li>
</ul>
${caixa("cuidado", "Endometrioma na gestação", "Na gravidez, o tecido endometriótico pode <b>decidualizar</b>: surgem <b>projeções sólidas com fluxo</b> na parede, imitando um tumor borderline ou câncer. Saber que havia endometrioma antes da gestação evita cirurgia desnecessária; seguimento e RM ajudam. Raramente o endometrioma se transforma em câncer (carcinoma de células claras ou endometrioide), em geral em mulheres mais velhas e com componente sólido que cresce. O risco sobe <b>após a menopausa</b> e nos endometriomas com <b>mais de 10 anos</b>.")}
${caixa("dica", "Hemorrágico ou endometrioma?", "Os dois têm sangue, mas de idades diferentes. <b>Hemorrágico:</b> sangue novo, em rede ou coágulo, dor recente, some em semanas. <b>Endometrioma:</b> sangue velho, ecos finos e iguais, cólica crônica, continua igual no controle. Quando a imagem não decide, o <b>tempo</b> decide: repita em 2–3 meses.")}

<h3>3. Teratoma cístico maduro (dermoide)</h3>
${F_DERM}
<p><b>O que é:</b> tumor benigno de células germinativas que forma tecidos dos três folhetos: pele, <b>gordura/sebo</b>, <b>cabelos</b>, dentes e osso. É a <b>neoplasia ovariana benigna mais comum na mulher jovem</b>.</p>
<p><b>Por que tem essa aparência:</b> cada componente dá um sinal típico:</p>
<ul>
<li><b>Tampão de Rokitansky</b> (nódulo dermoide): área muito ecogênica com <b>sombra acústica</b> (gordura densa, cabelos, dentes).</li>
<li><b>"Ponta do iceberg":</b> a frente da lesão é tão ecogênica que bloqueia o som — só se vê a superfície anterior, o resto fica escondido na sombra. Por isso o dermoide pode ser <b>subestimado ou confundido com alças</b>.</li>
<li><b>Linhas e pontos</b> ("dot-dash"): cabelos cortados longitudinal e transversalmente.</li>
<li><b>Nível gordura-líquido:</b> o sebo (gordura, mais claro) flutua por cima do líquido.</li>
<li><b>Esferas flutuantes:</b> bolas de sebo e cabelo.</li>
</ul>
<p>Não tem fluxo interno relevante. Risco principal: <b>torção</b> (é móvel e pesado). Transformação maligna é rara (&lt; 2%, em mulheres mais velhas, com componente sólido vascularizado).</p>
${caixa("prova", "Na prova (2018 e 2022)", "2018: “o teratoma não possui calcificações nem gordura” foi a alternativa <b>incorreta</b> — tem os dois. 2022: cisto de 5,6 cm com linhas hiperecogênicas e esferas flutuantes, sem fluxo, em mulher de 28 anos = <b>dermoide</b> → O-RADS <b>2</b>.")}

<h3>4. Hidrossalpinge</h3>
${F_HIDRO}
<p><b>O que é:</b> a tuba uterina obstruída (em geral por sequela de infecção — doença inflamatória pélvica —, endometriose ou cirurgia) se enche de líquido. A tuba normal não é vista ao ultrassom; dilatada, aparece.</p>
<p><b>Por que tem essa aparência:</b></p>
<ul>
<li><b>Forma tubular</b>, alongada e tortuosa, em "C" ou "S", <b>separada do ovário</b>.</li>
<li><b>Septos incompletos:</b> são as dobras da tuba sobre si mesma — não dividem o líquido em compartimentos.</li>
<li><b>"Contas de rosário":</b> no corte transversal, nódulos pequenos (2–3 mm), regulares e sem fluxo na parede = pregas da mucosa tubária achatadas (doença crônica).</li>
<li><b>Sinal da cintura:</b> indentações em lados opostos da parede.</li>
</ul>
<p>Na infecção aguda (<b>piossalpinge</b>), a parede fica espessa, o conteúdo ecogênico e as pregas grossas dão a imagem de <b>"roda dentada"</b>.</p>
${caixa("prova", "Na prova (2022)", "Mulher de <b>65 anos</b>, imagem cística junto ao ovário direito com septos incompletos e pequenas projeções circulares sem fluxo: hidrossalpinge típica → O-RADS <b>2</b> em qualquer idade. As projeções são pregas, não papilas.")}

<h3>5. Cisto paraovariano e cisto de inclusão peritoneal</h3>
${F_PARA}
<p><b>Cisto paraovariano/paratubário:</b> remanescente embrionário no <b>ligamento largo</b>. É <b>simples</b>, arredondado, pode ficar <b>muito grande</b> (15 cm ou mais) e está <b>separado do ovário</b>. O teste é dinâmico: ao empurrar com o transdutor, o ovário (reconhecido pelos folículos) <b>desliza à parte</b>, independente do cisto.</p>
<p><b>Cisto de inclusão peritoneal</b> (pseudocisto): em mulher com <b>aderências</b> (cirurgias, endometriose, infecção), o líquido que o ovário produz normalmente fica <b>aprisionado</b> entre as aderências. Não tem parede própria: <b>molda-se</b> aos espaços da pelve, tem septos finos e o <b>ovário fica no meio ou na borda</b> — o aspecto de "aranha na teia".</p>
${caixa("prova", "Na prova (2018)", "Cisto <b>simples</b> de <b>15 cm</b> no <b>ligamento largo</b>, separado do ovário = <b>paraovariano</b>. Luteínico, folicular e cistadenoma seriam ovarianos; adenocarcinoma seria complexo.")}

<h3>6. Quadro comparativo</h3>
<table><tr><th>Lesão</th><th>Assinatura</th><th>Doppler</th><th>Armadilha</th></tr>
<tr><td>Hemorrágico</td><td>reticular ou coágulo retraído (bordas côncavas)</td><td>só na parede</td><td>coágulo parece sólido</td></tr>
<tr><td>Endometrioma</td><td>vidro fosco, uni/pauciloculado, focos na parede</td><td>escasso, parede</td><td>decidualização na gestação</td></tr>
<tr><td>Dermoide</td><td>tampão com sombra, linhas e pontos, nível gordura-líquido</td><td>sem fluxo interno</td><td>“ponta do iceberg” (subestima/escondido entre alças)</td></tr>
<tr><td>Hidrossalpinge</td><td>tubular, septos incompletos, contas de rosário</td><td>sem fluxo nas projeções</td><td>confundir com cisto multilocular</td></tr>
<tr><td>Paraovariano</td><td>simples, separado do ovário</td><td>—</td><td>chamar de cisto ovariano</td></tr>
<tr><td>Inclusão peritoneal</td><td>molda-se, septos, ovário dentro</td><td>septos podem ter fluxo</td><td>confundir com neoplasia multilocular</td></tr></table>

<h3>7. O que fazer com cada uma (O-RADS US v2022)</h3>
<table><tr><th>Lesão típica</th><th>Seguimento por imagem</th></tr>
<tr><td>Hemorrágico</td><td>pré-menopausa: ≤ 5 cm nada; &gt; 5 cm, 2–3 meses<br>até 5 anos de menopausa: confirmar em 2–3 meses, com especialista ou RM<br>depois disso: reclassificar</td></tr>
<tr><td>Dermoide</td><td>≤ 3 cm: pode-se controlar em 12 meses<br>&gt; 3 cm: 12 meses, se não operar</td></tr>
<tr><td>Endometrioma</td><td>pré-menopausa: 12 meses, se não operar<br>pós-menopausa: confirmar na 1ª vez (2–3 meses, especialista ou RM); depois, 12 meses</td></tr>
<tr><td>Hidrossalpinge, paraovariano, inclusão peritoneal</td><td>nenhum, em qualquer tamanho</td></tr></table>
<p>São recomendações, não obrigações: sintomas, desejo de gestação e história familiar mudam a conduta.</p>
${caixa("cuidado", "Só é “típica” se não tiver nada atípico", "Papila, fluxo <b>dentro</b> da lesão ou dermoide/endometrioma com mais de 3 lóculos tiram a lesão da lista das clássicas. Aí se descreve e se classifica como qualquer massa (aulas de 23 a 25/12).")}
${exemplo("Modelo de laudo", "“Ovário esquerdo com cisto unilocular de 4,2 × 3,8 × 3,6 cm, com ecos internos finos e homogêneos em ‘vidro fosco’ e focos ecogênicos puntiformes na parede, sem componente sólido e sem fluxo interno ao Doppler (escore de cor 1). Aspecto típico de <b>endometrioma (O-RADS 2)</b>.”")}

${pense("Cisto de 4 cm com traços finos entrelaçados, sem fluxo interno, em mulher de 30 anos assintomática. Conduta?", "Cisto hemorrágico típico (O-RADS 2), com menos de 5 cm: nenhuma conduta, ou controle em 2–3 meses se houver dúvida. Se persistir igual, repensar o diagnóstico.")}
${pense("O mesmo aspecto reticular, agora em mulher de 64 anos, menopausada há 13.", "Não aceite “cisto hemorrágico”: sem ovulação ele não deve existir. Reclassifique pelos descritores e investigue.")}
${pense("Massa ecogênica com sombra posterior intensa, “escondida” atrás de uma interface brilhante, em mulher de 25 anos. O que pensar e o que cuidar?", "Dermoide (“ponta do iceberg”). A sombra esconde o tamanho real — e a lesão pode ser confundida com alça intestinal com gás.")}
${pense("Coleção septada que se molda ao fundo de saco e envolve o ovário, em mulher com três cesáreas e histerectomia subtotal.", "Cisto de inclusão peritoneal: líquido ovariano preso por aderências. O-RADS 2.")}
${resumo([
  "Reconhecimento de padrão resolve a maioria das massas da menacme.",
  "Hemorrágico: reticular/coágulo retraído, fluxo só na parede, regride em 6–12 semanas.",
  "Endometrioma: vidro fosco; decidualização na gestação imita malignidade.",
  "Dermoide: tampão com sombra, linhas e pontos, nível gordura-líquido; “ponta do iceberg”; causa de torção.",
  "Hidrossalpinge: tubular, septos incompletos, contas de rosário (sem fluxo).",
  "Paraovariano: simples, separado do ovário (desliza). Inclusão peritoneal: molda-se, ovário dentro.",
  "Ovarianas típicas &lt; 10 cm = O-RADS 2; extraovarianas típicas = O-RADS 2 em qualquer tamanho.",
  "Hemorrágico: &gt; 5 cm controla em 2–3 meses; após 5 anos de menopausa, não existe — reclassificar."
])}
<p class="ref muted small">Leitura: capítulos de massas anexiais do Rumack e do Callen; Andreotti et al., O-RADS US, Radiology 2020.</p>`);

  /* ======================================================================
     23/12 — IOTA: a linguagem e as regras simples
     ====================================================================== */
  const T5 = (x, y, tit, sub, inner) => painel(x, y, 166, 108, inner) + t(x + 83, y + 124, tit, { ali: "middle", tam: 11.5, neg: true }) + t(x + 83, y + 138, sub, { ali: "middle", tam: 10, cor: K.fraco });
  const lin = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${BR}" stroke-width="1.8"/>`;
  const F_TIPOS = fig(540, 312,
    T5(8, 8, "unilocular", "um lóculo, sem sólido", cisto(83, 58, 38)) +
    T5(187, 8, "unilocular-sólido", "um lóculo + sólido", cisto(83, 58, 38) + papilas(83, 58, 38, [215], 12, "#a0a0a0")) +
    T5(366, 8, "multilocular", "≥ 1 septo completo, sem sólido", cisto(83, 58, 38) + septos(83, 58, 38)) +
    T5(97, 162, "multilocular-sólido", "septos + sólido", cisto(83, 58, 38) + septos(83, 58, 38) + papilas(83, 58, 38, [35, 130], 12, "#a0a0a0")) +
    T5(276, 162, "sólido", "≥ 80% sólido na maior secção", `<path d="${curva(83, 60, 42, 36, [1, .95, 1.05, .98, 1.04, .94, 1.02, 1])}" fill="#8c8c8c"/>` + circ(72, 54, 6, "#101010") + circ(98, 72, 4.5, "#101010")),
    "Os cinco tipos de tumor da IOTA. O tipo é a primeira palavra da descrição.");

  const F_TERMOS = fig(540, 200,
    // septo completo x incompleto
    circ(70, 80, 46, "#fff", `stroke="${K.txt}" stroke-width="2"`) + `<line x1="70" y1="34" x2="70" y2="126" stroke="${K.txt}" stroke-width="2"/>` +
    t(70, 150, "septo completo", { ali: "middle", tam: 11.5, neg: true }) + t(70, 165, "de parede a parede", { ali: "middle", tam: 10, cor: K.fraco }) +
    circ(190, 80, 46, "#fff", `stroke="${K.txt}" stroke-width="2"`) + `<line x1="190" y1="34" x2="190" y2="88" stroke="${K.txt}" stroke-width="2"/>` +
    t(190, 150, "septo incompleto", { ali: "middle", tam: 11.5, neg: true }) + t(190, 165, "não fecha → unilocular", { ali: "middle", tam: 10, cor: K.fraco }) +
    // papila
    `<path d="M262 120 H382" stroke="${K.txt}" stroke-width="2"/><path d="M300 120 Q306 90 322 88 Q338 90 344 120Z" fill="${K.ouro}" opacity=".8"/>` +
    cota(356, 120, 356, 88, "≥ 3 mm", K.verde) + t(322, 150, "projeção papilar", { ali: "middle", tam: 11.5, neg: true }) + t(322, 165, "sólido saindo da parede", { ali: "middle", tam: 10, cor: K.fraco }) +
    // sólido maior diâmetro
    `<path d="M410 120 H530" stroke="${K.txt}" stroke-width="2"/><path d="M430 120 Q436 70 468 66 Q506 70 512 120Z" fill="${K.ouro}" opacity=".8"/>` +
    cota(430, 128, 512, 128, "", K.alerta) + t(470, 144, "maior diâmetro do sólido", { ali: "middle", tam: 10.5, cor: K.alerta, neg: true }) +
    t(470, 165, "(B2 se < 7 mm)", { ali: "middle", tam: 10, cor: K.fraco }),
    "Definições que caem na prova. Irregularidade da parede com menos de 3 mm não é papila.");

  const COR = (x, n, inner) => painel(x, 8, 124, 100, cisto(62, 56, 30, "#050505") + `<path d="M48 56 Q56 40 70 46 Q80 54 74 68 Q60 76 50 68Z" fill="#9a9a9a"/>` + inner) +
    t(x + 62, 126, `escore ${n}`, { ali: "middle", neg: true, tam: 12 });
  const F_COR = fig(540, 166,
    COR(6, 1, "") + COR(140, 2, vermelho("M56 50 l4 -2", 2.4)) +
    COR(274, 3, vermelho("M52 50 q6 -6 14 -2", 2.4) + azul("M60 66 q6 2 10 -4", 2.4) + vermelho("M36 40 q6 -8 14 -10", 2)) +
    COR(408, 4, vermelho("M50 50 q8 -10 18 -2 q6 6 2 14", 2.6) + azul("M52 68 q8 4 16 -4", 2.6) + vermelho("M56 58 q6 -4 10 2", 2.2) + azul("M34 44 q4 -12 18 -16", 2.4) + vermelho("M88 48 q4 10 -4 20", 2.4)) +
    t(73, 152, "sem fluxo (B5)", { ali: "middle", tam: 10.5, cor: K.verde }) + t(208, 152, "mínimo", { ali: "middle", tam: 10.5, cor: K.fraco }) +
    t(340, 152, "moderado", { ali: "middle", tam: 10.5, cor: K.fraco }) + t(470, 152, "muito intenso (M5)", { ali: "middle", tam: 10.5, cor: K.alerta }),
    "Escore de cor da IOTA: impressão subjetiva da quantidade de fluxo na lesão (parede, septos e sólido).");

  // as 10 regras desenhadas: B em cima, M embaixo
  const MINI = (x, y, n, cor, l1, l2, inner) => painel(x, y, 100, 80, inner) + ret(x + 4, y + 4, 25, 16, cor, `rx="4"`) + t(x + 16.5, y + 16, n, { ali: "middle", neg: true, tam: 11, cor: "#fff" }) +
    t(x + 50, y + 95, l1, { ali: "middle", tam: 11, neg: true }) + t(x + 50, y + 108, l2, { ali: "middle", tam: 10, cor: K.fraco });
  const VD = "#3f8f5f", VM = "#b3261e";
  const F_BM = fig(540, 252,
    MINI(8, 8, "B1", VD, "unilocular", "um lóculo só", cisto(54, 44, 25)) +
    MINI(114, 8, "B2", VD, "sólido < 7 mm", "maior diâmetro", cisto(54, 44, 25) + papilas(54, 44, 25, [140], 5, "#b4b4b4")) +
    MINI(220, 8, "B3", VD, "sombra acústica", "fibroma, dermoide", circ(54, 36, 22, "#8c8c8c") + `<path d="M36 46 L72 46 L84 80 L24 80Z" fill="#000"/>` + `<path d="M34 38 Q54 24 74 38 Q54 50 34 38Z" fill="#e2e2e2"/>`) +
    MINI(326, 8, "B4", VD, "multilocular liso", "< 100 mm", cisto(54, 44, 25) + septos(54, 44, 25, 2, 1.5)) +
    MINI(432, 8, "B5", VD, "sem fluxo", "escore de cor 1", cisto(54, 44, 25) + papilas(54, 44, 25, [40], 9, "#b4b4b4")) +
    MINI(8, 130, "M1", VM, "sólido irregular", "contorno anguloso", `<path d="${curva(56, 44, 28, 25, IRREG)}" fill="#9a9a9a"/>`) +
    MINI(114, 130, "M2", VM, "ascite", "fora do Douglas", elip(50, 46, 48, 34, "#6a6a6a") + `<path d="${curva(52, 46, 38, 25, [1, .95, 1.02, .9, 1, .96, 1.04, .92])}" fill="#020202"/>` + circ(60, 48, 13, "#9a9a9a") + elip(32, 48, 8, 6, "#8a8a8a")) +
    MINI(220, 130, "M3", VM, "≥ 4 papilas", "cada uma ≥ 3 mm", cisto(54, 44, 27) + papilas(54, 44, 27, [20, 80, 140, 200, 320], 7, "#b4b4b4")) +
    MINI(326, 130, "M4", VM, "multiloc.-sólido", "irregular, ≥ 100 mm", `<path d="${curva(54, 45, 36, 31, [1, .86, 1.08, .88, 1.04, .84, 1.06, .9, 1.02, .88])}" fill="#050505" stroke="${BR}" stroke-width="1.8"/>` + septos(54, 45, 29, 2, 1.8) + elip(76, 56, 11, 9, "#a8a8a8") + elip(34, 58, 8, 7, "#a8a8a8")) +
    MINI(432, 130, "M5", VM, "fluxo muito intenso", "escore de cor 4", circ(54, 44, 24, "#8c8c8c") + vermelho("M36 40 q8 -12 18 -4 q8 6 16 -6", 2.6) + azul("M38 52 q10 8 18 0 q8 -6 16 2", 2.6) + vermelho("M46 62 q8 4 16 -2", 2.4) + azul("M46 30 q8 -6 14 0", 2.2)),
    "As 10 regras simples desenhadas. Em cima, as benignas; embaixo, as malignas.");

  const F_REGRAS = fig(540, 236,
    caixaF(170, 10, 200, 40, "Aplicar as 10 regras", K.txt) +
    seta(220, 50, 90, 96, K.verde) + seta(270, 50, 270, 96, K.alerta) + seta(320, 50, 450, 96, K.ouro) +
    caixaF(10, 98, 160, 54, "Só B", K.verde, "→ BENIGNA") + caixaF(190, 98, 160, 54, "Só M", K.alerta, "→ MALIGNA") +
    caixaF(370, 98, 160, 54, "B + M, ou nenhuma", K.ouro, "→ INCONCLUSIVA") +
    seta(450, 152, 450, 176, K.ouro) +
    t(450, 194, "examinador experiente,", { ali: "middle", tam: 11, cor: K.txt }) + t(450, 210, "ADNEX ou RM", { ali: "middle", tam: 11, cor: K.txt }) +
    `<path d="M14 162 v8 H346 v-8" stroke="${K.linha}" stroke-width="1.4" fill="none"/>` + t(180, 188, "≈ 75–80% das massas se classificam aqui", { ali: "middle", tam: 11, cor: K.fraco }),
    "Regras simples: não somam pontos — é tudo ou nada. Basta uma regra do lado oposto para a massa ficar inconclusiva.");

  C("2026-12-23", "45 min", `
${lead("A IOTA (International Ovarian Tumor Analysis) fez com as massas anexiais o que a IETA fez com o endométrio: criou <b>termos com definição exata</b> e, a partir deles, <b>regras</b> que qualquer examinador treinado consegue aplicar. Hoje é dia de vocabulário e das <b>10 regras simples</b> — o assunto que a prova mais gosta de transformar em pegadinha.")}

<h3>1. Por que um “idioma” comum?</h3>
<p>Quando a lesão não é uma das clássicas da aula de ontem, o examinador precisa descrevê-la de forma que outra pessoa entenda exatamente o que ele viu — e de forma que um modelo matemático possa calcular o risco. Sem definições, “septação grossa” ou “área sólida” significam coisas diferentes para cada um.</p>

<h3>2. Os cinco tipos de tumor</h3>
${F_TIPOS}
<ul>
<li><b>Unilocular:</b> um único lóculo, sem componente sólido (pode ter conteúdo anecoico ou com ecos).</li>
<li><b>Unilocular-sólido:</b> um lóculo com componente sólido (ou papilas).</li>
<li><b>Multilocular:</b> pelo menos <b>um septo completo</b>, sem componente sólido.</li>
<li><b>Multilocular-sólido:</b> septos completos + componente sólido.</li>
<li><b>Sólido:</b> componente sólido ocupa <b>≥ 80%</b> da lesão na maior secção.</li>
</ul>
${caixa("dica", "Duas perguntas resolvem o tipo", "<b>1. Quantos lóculos?</b> Conte só os septos completos. <b>2. Tem componente sólido?</b> Combine as respostas: um lóculo sem sólido = unilocular; um lóculo com sólido = unilocular-sólido; e assim por diante. Se o sólido ocupa quase tudo (≥ 80%), é tumor <b>sólido</b>, mesmo com cistos dentro.")}
<p>Na prática, o risco de malignidade sobe nessa ordem: unilocular (muito baixo) → multilocular → unilocular-sólido → multilocular-sólido → sólido (o mais alto).</p>

<h3>3. As definições que importam</h3>
${F_TERMOS}
<ul>
<li><b>Septo:</b> fina faixa de tecido que atravessa o cisto. <b>Completo</b> vai de uma parede à outra; <b>incompleto</b> não fecha em pelo menos um plano. Cisto com septo incompleto continua <b>unilocular</b> (a marca da hidrossalpinge).</li>
<li><b>Componente sólido:</b> tecido com ecogenicidade de tecido (não é coágulo, muco ou gordura). O coágulo e o tampão do dermoide <b>não contam</b> como sólido. Mede-se pelo <b>maior diâmetro</b>.</li>
<li><b>Projeção papilar:</b> componente sólido que se projeta da parede para dentro do cisto com <b>altura ≥ 3 mm</b>. Menos de 3 mm é só <b>parede irregular</b>.</li>
<li><b>Conteúdo:</b> anecoico, ecos de baixo nível (vidro fosco), hemorrágico, misto (dermoide).</li>
<li><b>Sombra acústica:</b> perda de eco atrás de uma estrutura muito refletora (calcificação, gordura densa, tecido fibroso).</li>
<li><b>Ascite:</b> líquido fora do fundo de saco de Douglas (pouco líquido só no Douglas é fisiológico).</li>
</ul>
${F_COR}
<p><b>Escore de cor:</b> impressão do examinador sobre a quantidade de fluxo ao Doppler colorido ou de amplitude: <b>1</b> sem fluxo · <b>2</b> mínimo · <b>3</b> moderado · <b>4</b> muito intenso. Não usa índices (IP, IR) — a IOTA mostrou que eles acrescentam pouco.</p>

${caixa("cuidado", "Papila ou coágulo? Papila ou prega?", "<b>Papila:</b> borda <b>convexa</b>, fixa na parede, costuma ter vaso. <b>Coágulo:</b> borda <b>côncava</b>, balança à compressão, sem vaso. <b>Prega da tuba:</b> várias, pequenas e iguais, sem vaso, em estrutura tubular. Na dúvida, abaixe a escala do Doppler para fluxo lento antes de dizer “sem fluxo”.")}

<h3>4. As regras simples</h3>
<table><tr><th>Benignas (B)</th><th>Malignas (M)</th></tr>
<tr><td><b>B1</b> cisto unilocular</td><td><b>M1</b> tumor sólido irregular</td></tr>
<tr><td><b>B2</b> componente sólido presente, maior diâmetro &lt; 7 mm</td><td><b>M2</b> ascite</td></tr>
<tr><td><b>B3</b> sombra acústica</td><td><b>M3</b> ≥ 4 projeções papilares</td></tr>
<tr><td><b>B4</b> multilocular de paredes lisas, &lt; 100 mm</td><td><b>M4</b> multilocular-sólido irregular, ≥ 100 mm</td></tr>
<tr><td><b>B5</b> sem fluxo (escore 1)</td><td><b>M5</b> fluxo muito intenso (escore 4)</td></tr></table>
${F_BM}
<p>Repare que as regras <b>formam pares espelhados</b>: B1 × M1 (o tipo), B2 × M3 (o sólido), B4 × M4 (multilocular pequeno e liso × grande e irregular), B5 × M5 (o fluxo). Só B3 (sombra) e M2 (ascite) não têm par. Lembrar dos pares facilita decorar.</p>
${F_REGRAS}
${caixa("cuidado", "As pegadinhas da prova", "<b>1.</b> Multilocular liso de <b>140 mm</b>: B4 exige &lt; 100 mm → sem B e sem M → <b>inconclusivo</b>, não benigno. <b>2.</b> Unilocular de 8 cm com <b>ascite</b>: B1 + M2 → <b>inconclusivo</b>, não maligno. <b>3.</b> Componente sólido de <b>7 mm ou mais</b> não é B2. <b>4.</b> Sombra acústica é <b>B3</b> (benigna), mesmo em conteúdo misto.")}
${caixa("prova", "Na prova (2019)", "Correta: “tumor sólido irregular é maligno” (M1). Erradas: multilocular regular de 140 mm “benigno”; conteúdo misto com sombra “maligno”; multilocular com sólido &gt; 7 mm “benigno”; unilocular de 8 cm com ascite “maligno”.")}
<p><b>Desempenho:</b> as regras classificam cerca de <b>75–80%</b> das massas com sensibilidade e especificidade em torno de 90%. As inconclusivas (≈ 20–25%) vão para um <b>examinador experiente</b>, para o <b>ADNEX</b> ou para a <b>RM</b>. Há também um modelo de risco das regras simples (2016), que transforma a combinação de regras em probabilidade.</p>

${exemplo("Aplicando — quatro massas", "<b>a)</b> Unilocular anecoico de 6 cm, liso, sem fluxo → B1 + B5 → <b>benigno</b>.<br><b>b)</b> Cisto misto de 5 cm com sombra, em mulher de 25 anos → B3 → <b>benigno</b> (dermoide).<br><b>c)</b> Multilocular-sólido irregular de 12 cm → M4 → <b>maligno</b>.<br><b>d)</b> Unilocular com 5 papilas e fluxo moderado → nenhuma B (com papilas, o tipo é unilocular-<b>sólido</b>, não B1) + M3 → <b>maligno</b>.")}
${caixa("cuidado", "Erros que custam a questão", "<b>1.</b> Dar B1 a cisto <b>com papila</b>: B1 é só o unilocular sem sólido. <b>2.</b> Somar pontos (“tem três B e uma M, então é benigna”): uma M já basta para ficar inconclusiva. <b>3.</b> Ler “inconclusiva” como “provavelmente benigna”: nesse grupo há mais câncer que na média das massas. <b>4.</b> Contar septo incompleto como lóculo.")}
${exemplo("Como descrever no laudo", "“Massa anexial direita <b>multilocular-sólida</b>, de 8,4 × 7,0 × 6,5 cm, com paredes internas irregulares, conteúdo de baixa ecogenicidade, componente sólido de 2,1 cm, duas projeções papilares (a maior com 6 mm), <b>sem sombra acústica, escore de cor 3, sem ascite</b>.” Quem lê essa frase aplica qualquer regra ou modelo sem ver a imagem.")}
${pense("Massa multilocular lisa de 6 cm com componente sólido de 9 mm. Benigna?", "Não pelas regras: B4 só vale sem sólido (multilocular, não multilocular-sólido) e o sólido de 9 mm não é B2. Sem B e sem M → <b>inconclusiva</b>.")}
${pense("Cisto com um septo que não chega à parede oposta. Qual o tipo IOTA?", "<b>Unilocular</b>: o septo incompleto não divide o cisto. Se for tubular, pense em hidrossalpinge.")}
${pense("Uma massa tem B1 e M5 (fluxo muito intenso). E agora?", "Inconclusiva — encaminhar ao examinador experiente, usar ADNEX ou RM.")}
${resumo([
  "Tipos IOTA: unilocular, unilocular-sólido, multilocular (septo completo), multilocular-sólido, sólido (≥ 80%).",
  "Papila = sólido da parede com altura ≥ 3 mm. Septo incompleto não faz multilocular.",
  "Escore de cor 1–4 (subjetivo).",
  "B: unilocular · sólido &lt; 7 mm · sombra · multilocular liso &lt; 100 mm · sem fluxo.",
  "M: sólido irregular · ascite · ≥ 4 papilas · multilocular-sólido irregular ≥ 100 mm · fluxo muito intenso.",
  "Só B = benigna; só M = maligna; ambas ou nenhuma = inconclusiva (≈ 20–25%)."
])}
<p class="ref muted small">Leitura: Timmerman et al. IOTA terms, UOG 2000;16:500-5; Timmerman et al. Simple rules, UOG 2008;31:681-90.</p>`);

  /* ======================================================================
     24/12 — ADNEX, descritores simples e o cisto da pós-menopausa
     ====================================================================== */
  const barra = (y, nome, v, cor) => t(318, y + 12, nome, { tam: 11 }) + ret(420, y, 100, 16, "#efece4", `rx="3"`) + ret(420, y, v, 16, cor, `rx="3"`) + t(424 + Math.max(v, 22), y + 12, v + "%", { tam: 10.5, neg: true });
  const F_ADNEX = fig(540, 268,
    ret(10, 10, 280, 92, "#fff", `stroke="${K.ouro}" stroke-width="2" rx="8"`) + t(20, 30, "3 variáveis clínicas", { neg: true, tam: 12, cor: K.ouro }) +
    t(20, 50, "• idade", { tam: 11.5 }) + t(20, 68, "• CA-125 (opcional)", { tam: 11.5 }) + t(20, 86, "• tipo de centro (oncológico ou não)", { tam: 11.5 }) +
    ret(10, 112, 280, 146, "#fff", `stroke="${K.verde}" stroke-width="2" rx="8"`) + t(20, 132, "6 variáveis do ultrassom", { neg: true, tam: 12, cor: K.verde }) +
    ["• maior diâmetro da lesão", "• maior diâmetro do maior sólido", "• mais de 10 lóculos", "• número de papilas (0, 1, 2, 3, > 3)", "• sombra acústica", "• ascite"].map((s, i) => t(20, 152 + i * 18, s, { tam: 11.5 })).join("") +
    seta(292, 134, 312, 134, K.txt) +
    t(318, 30, "Saída: probabilidades", { neg: true, tam: 12 }) + t(318, 46, "(exemplo de um caso)", { tam: 10.5, cor: K.fraco }) +
    barra(60, "benigno", 62, K.verde) + barra(86, "borderline", 14, K.ouro) + barra(112, "câncer estádio I", 12, K.alerta) +
    barra(138, "estádios II–IV", 8, K.alerta) + barra(164, "metástase", 4, K.alerta) +
    t(318, 210, "risco de malignidade = 38%", { neg: true, tam: 12, cor: K.alerta }) + t(318, 228, "corte usual: ≥ 10% →", { tam: 11 }) + t(318, 244, "centro oncológico", { tam: 11 }),
    "O ADNEX não usa o Doppler. Além de benigno × maligno, diz que tipo de malignidade é mais provável.");

  const F_POS = fig(540, 200,
    painel(10, 10, 250, 150, elip(125, 88, 62, 40, "#7a7a7a") + cisto(122, 86, 36) + U.cal(86, 86, 158, 86, "") + `<text x="132" y="78" fill="#7fd3ff" font-size="12" font-weight="700">8 cm</text>`) +
    t(135, 180, "cisto simples, pós-menopausa", { ali: "middle", tam: 12, neg: true }) +
    caixaF(290, 14, 236, 40, "Unilocular, anecoico, liso", K.verde, "sem sólido, sem fluxo, sem ascite") + seta(408, 54, 408, 74, K.verde) +
    caixaF(290, 76, 236, 40, "Risco de câncer < 1%", K.verde, "O-RADS 2 (se < 10 cm)") + seta(408, 116, 408, 136, K.verde) +
    caixaF(290, 138, 236, 46, "> 3 cm: ultrassom em 12 meses", K.verde, "até 3 cm: nada · nunca punção"),
    "Cisto simples após a menopausa: achado comum (≈ 15–20% das mulheres) e quase sempre benigno.");

  C("2026-12-24", "35 min", `
${lead("As regras simples deixam de fora 1 em cada 4 massas. Para essas — e para planejar a cirurgia —, a IOTA criou o <b>ADNEX</b>, um modelo que calcula a probabilidade de cada tipo de tumor. Hoje você também vai aprender os <b>descritores simples</b> (o atalho para as lesões óbvias) e a conduta diante do achado mais comum na pós-menopausa: o <b>cisto simples</b>.")}

<h3>1. Ordem de raciocínio da IOTA</h3>
<ol>
<li><b>Descritores simples:</b> a lesão é obviamente benigna ou obviamente maligna? (resolve cerca de 40–45% das massas, de bate-pronto)</li>
<li><b>Regras simples:</b> aplicar B e M (aula de ontem).</li>
<li><b>ADNEX</b> ou <b>examinador experiente</b> (ou RM) para as inconclusivas.</li>
</ol>

${caixa("dica", "A versão mais curta: duas etapas", "Hoje a própria IOTA propõe um caminho de <b>duas etapas</b>: primeiro os descritores <b>benignos</b>; se nenhum servir, vai direto ao <b>ADNEX</b>. As regras simples continuam valendo e continuam caindo em prova.")}

<h3>2. Descritores simples</h3>
<p>São seis "fotografias" de lesões que quase sempre têm o mesmo diagnóstico:</p>
<table><tr><th>Descritor</th><th>Achado</th><th>Diagnóstico provável</th></tr>
<tr><td>Benigno 1</td><td>Unilocular, conteúdo em <b>vidro fosco</b>, &lt; 10 cm, pré-menopausa</td><td>endometrioma</td></tr>
<tr><td>Benigno 2</td><td>Unilocular, conteúdo <b>misto com sombra</b>, &lt; 10 cm, pré-menopausa</td><td>dermoide</td></tr>
<tr><td>Benigno 3</td><td>Unilocular <b>anecoico</b>, paredes lisas, &lt; 10 cm</td><td>cisto simples / cistadenoma</td></tr>
<tr><td>Benigno 4</td><td>Demais uniloculares de paredes lisas</td><td>benigno</td></tr>
<tr><td>Maligno 1</td><td>Pós-menopausa + <b>ascite</b> + fluxo ao menos moderado</td><td>maligno</td></tr>
<tr><td>Maligno 2</td><td>Idade &gt; 50 anos + <b>CA-125 &gt; 100</b> U/mL</td><td>maligno</td></tr></table>

<h3>3. ADNEX</h3>
${F_ADNEX}
<p>O <b>ADNEX</b> (Assessment of Different NEoplasias in the adneXa) usa <b>9 variáveis</b>: 3 clínicas (idade, CA-125 — opcional — e se o exame é feito em centro oncológico de referência) e 6 do ultrassom. Não usa o Doppler. Está disponível em calculadoras e aplicativos gratuitos.</p>
<p><b>O que ele entrega:</b> o risco de malignidade e a divisão desse risco em <b>borderline</b>, <b>câncer estádio I</b>, <b>estádios II–IV</b> e <b>metástase ovariana</b>. Isso ajuda a decidir <b>onde e como operar</b>: um provável borderline em mulher jovem pode ter cirurgia conservadora; um provável estádio avançado vai para o oncologista ginecológico.</p>
<p><b>Corte usual:</b> risco <b>≥ 10%</b> → encaminhar a centro de oncologia ginecológica (corresponde, grosso modo, à fronteira entre O-RADS 3 e 4).</p>

${exemplo("Lendo o resultado", "Na figura: 62% benigno, 38% maligno. <b>Passo 1:</b> 38% está acima de 10% → encaminhar. <b>Passo 2:</b> qual malignidade pesa mais? Borderline (14%) e estádio I (12%) juntos são a maior parte → doença inicial é mais provável que doença avançada. Numa mulher de 29 anos, isso abre espaço para discutir <b>preservar a fertilidade</b>.")}
${caixa("cuidado", "O ADNEX só é tão bom quanto a descrição", "Medir errado o sólido, chamar coágulo de papila ou esquecer a sombra muda o risco. E o modelo não serve para lesão <b>fisiológica</b> nem para gestante: foi feito com mulheres não grávidas que iam operar a massa.")}

<h3>4. CA-125: o que ele vale</h3>
<p>O CA-125 é uma glicoproteína produzida pelo epitélio celômico. <b>Não é específico</b>: sobe na endometriose, gravidez, menstruação, DIP, miomas e em qualquer irritação peritoneal (cirrose, insuficiência cardíaca). E pode ser <b>normal em cerca de metade dos cânceres estádio I</b>. Por isso é mais útil na <b>pós-menopausa</b> e como parte de um modelo, nunca sozinho. O melhor teste isolado para massa anexial continua sendo o <b>ultrassom feito por examinador experiente</b>.</p>

<h3>5. O cisto simples na pós-menopausa</h3>
${F_POS}
<p>Pequenos cistos simples aparecem em cerca de <b>15–20%</b> das mulheres na pós-menopausa. Muitos são <b>cistos de inclusão</b> (invaginações do epitélio de superfície) ou cistadenomas serosos; o risco de câncer em um cisto <b>realmente simples</b> (unilocular, anecoico, parede lisa, sem sólido, sem fluxo) é <b>praticamente nulo</b> — menos de 1%.</p>
<ul>
<li><b>Conduta:</b> acompanhamento clínico e ultrassonográfico conforme o tamanho (tabela abaixo); muitos regridem.</li>
<li><b>Não fazer:</b> punção para citologia (baixa acurácia; se for neoplasia, risco de disseminação) nem cirurgia "para ver a histologia" se o cisto é simples e a paciente assintomática.</li>
<li>Terapia hormonal não muda esse raciocínio.</li>
</ul>
<table><tr><th>Cisto simples</th><th>Pré-menopausa</th><th>Pós-menopausa</th></tr>
<tr><td>≤ 3 cm</td><td>é folículo</td><td>nada</td></tr>
<tr><td>&gt; 3 a 5 cm</td><td>nada</td><td>ultrassom em 12 meses</td></tr>
<tr><td>&gt; 5 e &lt; 10 cm</td><td>ultrassom em 12 meses</td><td>ultrassom em 12 meses</td></tr>
<tr><td>≥ 10 cm (O-RADS 3)</td><td colspan="2">ginecologista; se não operar, ultrassom em até 6 meses</td></tr></table>
<p class="small muted">O-RADS US v2022. No controle, compare a <b>média dos três diâmetros</b>: se diminuiu 10–15% ou mais, encerra; se ficou igual, repete aos 24 meses do primeiro exame; se cresceu, segue e encaminha ao ginecologista.</p>
${caixa("prova", "Na prova (2019, duas questões)", "Pós-menopausa com cisto simples de <b>7 cm</b> e de <b>8 cm</b>: diagnóstico <b>cisto de inclusão / benigno</b> e conduta <b>acompanhamento periódico</b>. Toda alternativa com “punção para citologia” é errada.")}
${caixa("cuidado", "O que tira o cisto do “simples”", "Qualquer <b>componente sólido</b>, papila, septo espesso, fluxo interno, parede irregular ou ascite. A partir daí, aplique regras simples/O-RADS como em qualquer massa — e na pós-menopausa o risco basal é maior.")}

${pense("Lesão unilocular com conteúdo em vidro fosco de 5 cm em mulher de 34 anos. Precisa de ADNEX?", "Não: descritor benigno 1 → endometrioma. Os descritores resolvem sem calculadora.")}
${pense("Mulher de 62 anos com ascite, massa sólido-cística e fluxo moderado. Descritor?", "Maligno 1 (pós-menopausa + ascite + fluxo ao menos moderado).")}
${pense("Por que o ADNEX pergunta se o exame é feito em centro oncológico?", "Porque a prevalência de câncer é muito maior nesses centros — e o risco calculado depende da probabilidade pré-teste.")}
${resumo([
  "Ordem: descritores simples → regras simples → ADNEX/experiente/RM.",
  "Descritores: vidro fosco = endometrioma; misto com sombra = dermoide; anecoico liso &lt; 10 cm = benigno; pós-menopausa + ascite + fluxo, ou &gt; 50 anos + CA-125 &gt; 100 = maligno.",
  "ADNEX: 3 clínicas (idade, CA-125 opcional, tipo de centro) + 6 do ultrassom; sem Doppler; dá benigno, borderline, estádio I, II–IV e metástase. Corte 10%.",
  "CA-125: inespecífico, normal em ~ metade do estádio I; mais útil na pós-menopausa.",
  "Cisto simples na pós-menopausa: comum, risco &lt; 1%, acompanhar; nunca punção."
])}
<p class="ref muted small">Leitura: Ameye et al. Simple descriptors, UOG 2012; Van Calster et al. ADNEX, BMJ 2014;349:g5920.</p>`);

  /* ======================================================================
     25/12 — O-RADS US
     ====================================================================== */
  const cat = (x, n, nome, risco, cor) => ret(x, 30, 84, 70, cor, `rx="8"`) + t(x + 42, 62, n, { ali: "middle", neg: true, tam: 22, cor: "#fff" }) + t(x + 42, 86, nome, { ali: "middle", tam: 10, cor: "#fff", neg: true }) + t(x + 42, 120, risco, { ali: "middle", tam: 11.5, neg: true });
  const F_ORADS = fig(540, 196,
    t(270, 20, "O-RADS US — categoria = risco de malignidade", { ali: "middle", neg: true, tam: 12.5 }) +
    cat(6, "0", "incompleto", "—", "#8c8c8c") + cat(95, "1", "normal", "0%", "#3f8f5f") + cat(184, "2", "quase benigno", "< 1%", "#62a35a") +
    cat(273, "3", "baixo risco", "1 a < 10%", "#c9a246") + cat(362, "4", "intermediário", "10 a < 50%", "#d9772b") + cat(451, "5", "alto risco", "≥ 50%", "#b3261e") +
    t(270, 148, "Decore as fronteiras: 1 · 10 · 50", { ali: "middle", neg: true, tam: 13, cor: K.verde }) +
    t(270, 170, "3 → ginecologista, US em 6 meses · 4 → especialista ou RM + oncologia · 5 → oncologia ginecológica", { ali: "middle", tam: 10.5, cor: K.fraco }),
    "Sistema do ACR (2020; atualizado em 2022) que junta o léxico da IOTA a categorias de risco e conduta, como o BI-RADS.");

  const EXO = (x, y, n, cor, tit, inner) => painel(x, y, 166, 108, inner) + circ(x + 150, y + 16, 12, cor) + t(x + 150, y + 21, n, { ali: "middle", neg: true, tam: 13, cor: "#fff" }) + t(x + 83, y + 124, tit, { ali: "middle", tam: 11, neg: true });
  const F_ORADS_EX = fig(540, 434,
    EXO(8, 8, "2", "#62a35a", "dermoide típico de 5,6 cm", elip(83, 58, 62, 34, "#6a6a6a") + cisto(80, 58, 28, "#262626") + `<path d="M64 52 Q80 38 96 52 Q80 58 64 52Z" fill="#e6e6e6"/><path d="M68 54 L92 54 L112 104 L48 104Z" fill="#000" opacity=".85"/>`) +
    EXO(187, 8, "2", "#62a35a", "hidrossalpinge (65 anos)", `<path d="M30 70 Q44 34 80 46 Q104 54 118 38 Q140 26 148 54 Q148 78 118 80 Q98 80 80 86 Q46 100 30 70Z" fill="#050505" stroke="${BR}" stroke-width="2"/>` + lin(80, 48, 84, 66) + lin(118, 80, 114, 62)) +
    EXO(366, 8, "2", "#62a35a", "bilocular liso de 6 cm", cisto(80, 60, 36) + septos(80, 60, 36, 1)) +
    EXO(8, 152, "3", "#c9a246", "cisto simples de 11 cm", cisto(78, 60, 44) + U.cal(34, 60, 122, 60, "") + `<text x="62" y="54" fill="#7fd3ff" font-size="11" font-weight="700">11 cm</text>`) +
    EXO(187, 152, "3", "#c9a246", "multilocular liso de 6 cm", cisto(80, 60, 36) + septos(80, 60, 36) + vermelho("M99 50 q3 5 1 10", 2.2)) +
    EXO(366, 152, "3", "#c9a246", "sólido liso com sombra, escore 2", circ(80, 44, 32, "#8a8a8a") + [56, 72, 88, 104].map(x => `<path d="M${x - 4} 58 L${x - 8 + (x - 80) * .25} 108 L${x + 6 + (x - 80) * .25} 108 L${x + 4} 58Z" fill="#000" opacity=".9"/>`).join("") + vermelho("M66 36 q6 -5 11 0", 2.2)) +
    EXO(8, 296, "4", "#d9772b", "unilocular + sólido de 12 mm", cisto(80, 60, 38) + papilas(80, 60, 38, [220], 12, "#a8a8a8") + vermelho("M53 40 q4 -5 9 0", 2.2)) +
    EXO(187, 296, "4", "#d9772b", "multilocular liso de 12 cm", cisto(78, 60, 46) + septos(78, 60, 46) + U.cal(32, 60, 124, 60, "") + `<text x="46" y="74" fill="#7fd3ff" font-size="11" font-weight="700">12 cm</text>`) +
    EXO(366, 296, "5", "#b3261e", "sólido de contorno irregular", `<path d="${curva(80, 60, 44, 38, IRREG)}" fill="#8c8c8c"/>` + vermelho("M66 48 q8 -8 16 0", 2.2) + azul("M84 70 q6 6 14 0", 2.2) + vermelho("M56 72 q6 -4 10 2", 2)),
    "Nove casos lado a lado, pelo O-RADS US v2022. Lesão clássica típica é 2, mesmo na mulher de 65 anos.");

  C("2026-12-25", "40 min", `
${lead("O <b>O-RADS US</b> (Ovarian-Adnexal Reporting and Data System) é o “BI-RADS do ovário”: usa as palavras da IOTA para colocar cada lesão numa <b>categoria de risco</b>, cada uma com uma <b>conduta</b>. A prova cobra de dois jeitos: pedindo a categoria de um caso (2022 teve duas questões assim) e pedindo as faixas de risco. Hoje você vai aprender a lógica da classificação, não só a tabela.")}

<h3>1. As categorias</h3>
${F_ORADS}
<p>A pergunta que o O-RADS faz é sempre a mesma: <b>quanto tecido sólido</b> e <b>quanta vascularização</b> esta lesão tem, e qual o seu <b>tamanho</b>? Quanto mais sólido, mais irregular e mais vascularizado, maior a categoria.</p>

<h3>2. O-RADS 1 e 2 — normal e quase certamente benigno</h3>
<table><tr><th>Categoria</th><th>O que entra</th></tr>
<tr><td><b>1 — normal</b><br>(pré-menopausa)</td><td>folículo ≤ 3 cm; corpo lúteo ≤ 3 cm</td></tr>
<tr><td><b>2 — &lt; 1%</b></td><td>• cisto simples &lt; 10 cm (na pré-menopausa, &gt; 3 cm; abaixo disso é folículo)<br>• cisto unilocular não simples (ecos internos ou septo incompleto), de parede lisa, &lt; 10 cm<br>• <b>cisto bilocular liso &lt; 10 cm</b>, qualquer escore de cor <b>(novo em 2022)</b><br>• <b>lesões ovarianas clássicas típicas &lt; 10 cm</b>: cisto hemorrágico, dermoide, endometrioma<br>• lesões extraovarianas típicas, de <b>qualquer tamanho</b>: cisto paraovariano, cisto de inclusão peritoneal, <b>hidrossalpinge</b></td></tr></table>
${caixa("cuidado", "O que mudou em 2022", "<b>1. Bilocular</b> virou um tipo próprio: <b>um</b> septo completo, dois lóculos. Liso e &lt; 10 cm, desceu de 3 para <b>2</b>. <b>Multilocular</b> passou a ser só <b>3 lóculos ou mais</b>.<br><b>2. Sombra acústica</b> em sólido de <b>contorno liso</b>: com escore 2–3, desceu de 4 para <b>3</b>. Só vale sombra larga ou difusa, não a sombra fina de borda.<br><b>3.</b> Menos controle para cistos simples e clássicos.<br><b>Atenção:</b> na <b>IOTA</b> nada mudou. Um septo completo já é <b>multilocular</b>. Veja qual sistema a questão cita.")}
<p><b>Por que as lesões clássicas são O-RADS 2 em qualquer idade?</b> Porque o diagnóstico é feito pelo padrão — e o padrão típico tem risco de malignidade muito baixo. A exceção lógica é o <b>cisto hemorrágico na pós-menopausa</b>: até 5 anos ele ainda é aceito, com confirmação; <b>depois de 5 anos</b> não é esperado, e a lesão é reclassificada pelos outros descritores.</p>
${caixa("prova", "Na prova (2022)", "Dermoide típico de 5,6 cm em mulher de 28 anos → <b>O-RADS 2</b>. Hidrossalpinge típica em mulher de <b>65 anos</b> → <b>O-RADS 2</b>. As duas tinham alternativas 3, 4 e 5 para quem se assusta com a idade ou com as “projeções”.")}

<h3>3. O-RADS 3 — baixo risco (1 a &lt; 10%)</h3>
<ul>
<li>Cisto unilocular (simples ou não) ou <b>bilocular liso</b>, <b>≥ 10 cm</b>.</li>
<li>Lesão <b>ovariana</b> clássica típica <b>≥ 10 cm</b>.</li>
<li>Unilocular com <b>parede interna irregular</b> (irregularidades &lt; 3 mm — não chegam a ser papilas).</li>
<li><b>Multilocular</b> (≥ 3 lóculos) de paredes lisas, <b>&lt; 10 cm</b>, escore de cor 1–3.</li>
<li><b>Sólido de contorno liso</b>: escore de cor <b>1</b>, com ou sem sombra; ou escore <b>2–3 com sombra acústica</b>.</li>
</ul>

<h3>4. O-RADS 4 — risco intermediário (10 a &lt; 50%)</h3>
<ul>
<li>Multilocular <b>sem sólido</b>: liso ≥ 10 cm (escore 1–3); liso de qualquer tamanho com escore 4; ou com parede interna/septo <b>irregular</b>.</li>
<li><b>Bilocular irregular</b>, qualquer tamanho e escore.</li>
<li><b>Unilocular com componente sólido</b>, com <b>0 a 3 papilas</b>, qualquer escore.</li>
<li>Bilocular ou multilocular <b>com sólido</b>, escore 1–2.</li>
<li>Sólido de contorno liso, <b>sem sombra</b>, escore <b>2–3</b>.</li>
</ul>

<h3>5. O-RADS 5 — alto risco (≥ 50%)</h3>
<ul>
<li>Unilocular com <b>≥ 4 papilas</b> (= M3).</li>
<li>Bilocular ou multilocular com sólido, escore <b>3–4</b>.</li>
<li><b>Sólido de contorno irregular</b>, qualquer escore (= M1).</li>
<li>Sólido liso com escore <b>4</b>.</li>
<li><b>Ascite</b> (não fisiológica) e/ou <b>nódulos peritoneais</b>, qualquer que seja a massa.</li>
</ul>
${caixa("dica", "O sólido de contorno liso segue o Doppler", "Escore <b>1 → 3</b> · escore <b>2–3 → 4</b> (ou <b>3, se tiver sombra</b>) · escore <b>4 → 5</b>. Já o sólido <b>irregular</b> é 5 sempre: nem o Doppler nem a sombra importam.")}
${F_ORADS_EX}
<h4>Cinco perguntas, nesta ordem</h4>
<ol>
<li><b>Tem ascite ou nódulo peritoneal</b> sem outra causa? → <b>5</b>.</li>
<li><b>É folículo ou corpo lúteo</b> (≤ 3 cm)? → <b>1</b>. <b>É lesão clássica típica?</b> → <b>2</b> (ovariana ≥ 10 cm → 3).</li>
<li><b>É sólida</b> (≥ 80%)? Irregular → <b>5</b>. Lisa → siga o Doppler e a sombra.</li>
<li><b>É cística com componente sólido?</b> Um lóculo: conte as <b>papilas</b> (≥ 4 → 5; menos → 4). Dois lóculos ou mais: veja o <b>fluxo</b> (3–4 → 5; 1–2 → 4).</li>
<li><b>É cística sem sólido?</b> Conte os <b>lóculos</b>, veja se a parede é <b>lisa</b> e se mede <b>10 cm</b>.</li>
</ol>
<table><tr><th>Cística sem sólido</th><th>Lisa &lt; 10 cm</th><th>Lisa ≥ 10 cm</th><th>Irregular</th></tr>
<tr><td>Unilocular</td><td><b>2</b></td><td><b>3</b></td><td><b>3</b></td></tr>
<tr><td>Bilocular</td><td><b>2</b></td><td><b>3</b></td><td><b>4</b></td></tr>
<tr><td>Multilocular (≥ 3)</td><td><b>3</b> (escore 4 → <b>4</b>)</td><td><b>4</b></td><td><b>4</b></td></tr></table>
${caixa("dica", "Na dúvida, suba", "Lisa ou irregular? Escore 2 ou 3? O próprio O-RADS manda usar a opção de <b>maior risco</b> quando você não tem certeza. Se há mais de uma lesão, classifique cada uma; a <b>mais alta</b> comanda a conduta.")}

<h3>6. Conduta por categoria</h3>
<table><tr><th>Categoria</th><th>Conduta (resumo)</th></tr>
<tr><td>1</td><td>nenhuma</td></tr>
<tr><td>2</td><td>em geral nenhuma ou controle ultrassonográfico, conforme lesão, tamanho e menopausa</td></tr>
<tr><td>3</td><td>ginecologista; se não operar, ultrassom em até <b>6 meses</b>; se for <b>sólida</b>, considerar especialista ou RM</td></tr>
<tr><td>4</td><td>ultrassom por especialista ou RM (O-RADS RM); ginecologista com apoio da oncologia ginecológica, ou oncologista</td></tr>
<tr><td>5</td><td><b>oncologia ginecológica</b></td></tr></table>
${caixa("cuidado", "Equivalências úteis", "O-RADS 5 inclui o M1 (sólido irregular), o M2 (ascite) e o M3 (≥ 4 papilas) das regras simples. E o limite de <b>10 cm</b> aparece em vários degraus — é o “tamanho que preocupa” no O-RADS (no IOTA, o limite é 100 mm nas regras B4/M4).")}

${pense("Cisto simples de 11 cm em mulher de 45 anos. Categoria?", "<b>O-RADS 3</b> — unilocular ≥ 10 cm. O mesmo cisto com 9 cm seria O-RADS 2.")}
${pense("Massa sólida de contorno liso com fluxo muito intenso (escore 4).", "<b>O-RADS 5</b>. Com escore 1 seria 3; com escore 2–3, 4 (ou 3, se tivesse sombra acústica).")}
${pense("Cisto com um único septo completo, liso, de 7 cm, sem sólido. Qual o tipo pela IOTA e qual a categoria O-RADS 2022?", "IOTA: <b>multilocular</b> (B4, &lt; 100 mm). O-RADS 2022: <b>bilocular liso &lt; 10 cm → 2</b>.")}
${pense("Massa sólida de contorno irregular com sombra acústica e escore 1. A sombra ajuda?", "Não no O-RADS: sólido irregular é <b>5</b> sempre. Nas regras simples, M1 + B3 + B5 → <b>inconclusiva</b>.")}
${pense("Endometrioma típico de 4 cm em mulher de 35 anos.", "<b>O-RADS 2</b> — lesão clássica &lt; 10 cm.")}
${resumo([
  "Riscos: 2 &lt; 1% · 3 de 1 a &lt; 10% · 4 de 10 a &lt; 50% · 5 ≥ 50%.",
  "1 = fisiológico ≤ 3 cm. 2 = simples e <b>bilocular liso</b> &lt; 10 cm, ovarianas clássicas &lt; 10 cm, extraovarianas típicas de qualquer tamanho e idade (hidrossalpinge).",
  "3 = uni ou bilocular liso ≥ 10 cm, unilocular irregular, multilocular liso &lt; 10 cm, sólido liso escore 1 (ou 2–3 <b>com sombra</b>).",
  "4 = unilocular com sólido (&lt; 4 papilas), bilocular irregular, multilocular ≥ 10 cm ou irregular, multilocular com sólido escore 1–2, sólido liso sem sombra escore 2–3.",
  "5 = ≥ 4 papilas, sólido irregular, multilocular com sólido escore 3–4, sólido liso escore 4, ascite/nódulos peritoneais.",
  "5 → oncologia ginecológica."
])}
<p class="ref muted small">Leitura: Andreotti et al. O-RADS US risk stratification and management system, Radiology 2020;294:168-85; Strachowski et al. O-RADS US v2022, Radiology 2023;308(3).</p>`);

  /* ======================================================================
     26/12 — Neoplasias, torção e outras urgências
     ====================================================================== */
  const NEO = (x, y, tit, sub, inner) => painel(x, y, 166, 108, inner) + t(x + 83, y + 124, tit, { ali: "middle", tam: 11.5, neg: true }) + t(x + 83, y + 138, sub, { ali: "middle", tam: 10, cor: K.fraco });
  // “vitral”: lóculos irregulares encostados (células de Voronoi recortadas na elipse), cada um com um tom
  const vitral = (cx, cy, rx, ry) => { const S = [[-.55, -.35, "#0a0a0a"], [-.05, -.62, "#6a6a6a"], [.5, -.4, "#2e2e2e"], [-.72, .28, "#7c7c7c"], [-.12, .02, "#1a1a1a"], [.3, .12, "#8e8e8e"], [.78, .2, "#060606"], [-.28, .62, "#505050"], [.3, .7, "#101010"]];
    const borda = Array.from({ length: 60 }, (_, i) => [Math.cos(i / 60 * 6.2832), Math.sin(i / 60 * 6.2832)]);
    return S.map((s, i) => { let P = borda; S.forEach((z, j) => { if (i === j) return; const f = p => Math.hypot(p[0] - z[0], p[1] - z[1]) ** 2 - Math.hypot(p[0] - s[0], p[1] - s[1]) ** 2, N = []; P.forEach((a, k) => { const b = P[(k + 1) % P.length], fa = f(a), fb = f(b); if (fa >= 0) N.push(a); if (fa * fb < 0) { const u = fa / (fa - fb); N.push([a[0] + u * (b[0] - a[0]), a[1] + u * (b[1] - a[1])]); } }); P = N; });
      return `<path d="M${P.map(p => (cx + rx * p[0]).toFixed(1) + " " + (cy + ry * p[1]).toFixed(1)).join(" L")}Z" fill="${s[2]}" stroke="${BR}" stroke-width="2" stroke-linejoin="round"/>`; }).join(""); };
  const F_NEO = fig(540, 312,
    NEO(8, 8, "cistadenoma seroso", "unilocular anecoico, liso", cisto(83, 60, 40)) +
    NEO(187, 8, "tumor seroso borderline", "unilocular com papilas", cisto(83, 60, 38) + papilas(83, 60, 38, [190, 220, 250, 290, 330], 7, "#a0a0a0") + vermelho("M58 36 q3 -3 6 0", 2)) +
    NEO(366, 8, "cistadenoma mucinoso", "multilocular, lóculos de tons diferentes", vitral(83, 59, 64, 46)) +
    NEO(8, 162, "carcinoma seroso de alto grau", "sólido-cístico irregular + ascite", elip(83, 58, 80, 52, "#585858") + `<path d="${curva(83, 58, 72, 44, [1, .97, 1.02, .95, 1, .96, 1.03, .95, 1, .97])}" fill="#030303"/>` +
      elip(24, 74, 9, 7, "#8c8c8c") + elip(140, 80, 8, 6, "#8c8c8c") +
      `<path d="${curva(84, 56, 44, 34, IRREG)}" fill="#969696"/>` + `<path d="${curva(72, 48, 11, 8, [1, .7, 1.1, .8, 1, .7])}" fill="#050505"/><path d="${curva(98, 64, 9, 7, [1, .8, 1.2, .7, 1, .9])}" fill="#050505"/>` + circ(96, 42, 5, "#050505") +
      vermelho("M62 68 q8 -6 16 0", 2.2) + azul("M100 52 q6 4 12 -2", 2.2) + vermelho("M80 76 q6 4 12 -1", 2.2)) +
    NEO(187, 162, "fibroma / tecoma", "sólido homogêneo, sombras em faixas", circ(83, 46, 34, "#6e6e6e") +
      [60, 76, 92, 106].map(x => `<path d="M${x - 3} 64 L${x - 9} 106 L${x + 5} 106 L${x + 3} 64Z" fill="#000" opacity=".85"/>`).join("")) +
    NEO(366, 162, "tumor da granulosa", "multilocular-sólido (“esponja”)", circ(83, 60, 42, "#7a7a7a") + [[66, 46, 7], [90, 40, 6], [104, 60, 8], [72, 70, 6], [92, 78, 7], [58, 60, 4], [82, 58, 5]].map(([a, b, r]) => circ(a, b, r, "#050505")).join("") + vermelho("M60 86 q8 4 14 -2", 2)),
    "Cada tipo histológico tende a uma “cara”. Mesmo assim, a regra é descrever (IOTA) e classificar (O-RADS).");

  const espiral = (cx, cy, r1, r2, voltas, fase, cor, w) => { const N = 70; return `<path d="${Array.from({ length: N + 1 }, (_, i) => { const a = fase + i / N * voltas * 6.2832, r = r1 + (r2 - r1) * i / N; return (i ? "L" : "M") + (cx + r * Math.cos(a)).toFixed(1) + " " + (cy + r * Math.sin(a)).toFixed(1); }).join(" ")}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`; };
  const F_TORC = par(
    fig(270, 214, painel(10, 10, 250, 150, elip(125, 72, 76, 48, "#8a8a8a") + elip(125, 72, 42, 24, "#a8a8a8") + colar(125, 72, 76, 48, 18, 6.5) +
      `<path d="M140 136 Q160 120 184 138Z" fill="#050505"/>` + rotT(188, 140, "líquido", { tam: 10 })) +
      t(135, 182, "ovário aumentado e edemaciado", { ali: "middle", tam: 12, neg: true }) + t(135, 198, "estroma central claro, folículos na periferia", { ali: "middle", tam: 10.5, cor: K.fraco })),
    fig(270, 214, painel(10, 10, 250, 150, elip(184, 74, 54, 42, "#8a8a8a") + elip(184, 74, 30, 22, "#a8a8a8") + colar(184, 74, 54, 42, 13, 5) +
      circ(72, 84, 42, "#7c7c7c") + espiral(72, 84, 5, 39, 2.75, 1.6, "#262626", 5) + espiral(72, 84, 5, 37, 2.6, 0, "#e0362c", 3) + espiral(72, 84, 5, 37, 2.6, 3.14, "#2f6fdb", 3)) +
      t(135, 182, "sinal do redemoinho (whirlpool)", { ali: "middle", tam: 12, neg: true }) + t(135, 198, "pedículo em corte transversal, ao lado do ovário", { ali: "middle", tam: 10.5, cor: K.fraco }))
  );

  const F_URG = par(
    fig(270, 214, painel(10, 10, 250, 150, elip(125, 80, 96, 60, "#5a5a5a") + [[-50, -18, 18], [-14, -26, 20], [24, -20, 17], [58, -2, 18], [-46, 22, 18], [-6, 18, 21], [34, 26, 16], [70, 30, 10]].map(([a, b, r]) => cisto(125 + a, 80 + b, r, "#050505", 1.2)).join("")) +
      t(135, 182, "cistos tecaluteínicos", { ali: "middle", tam: 12, neg: true }) + t(135, 198, "bilaterais, β-hCG alto (mola, gemelar, hiperestímulo)", { ali: "middle", tam: 10.5, cor: K.fraco })),
    fig(270, 214, painel(10, 10, 250, 150, `<path d="M50 70 Q60 30 110 36 Q160 30 186 60 Q206 96 170 120 Q130 136 90 124 Q48 112 50 70Z" fill="#3a3a3a" stroke="#bdbdbd" stroke-width="6"/>` +
      `<path d="M70 76 Q100 60 130 80 M110 40 Q118 80 102 122" stroke="#9a9a9a" stroke-width="3" fill="none"/>` + `<path d="M120 100 H180" stroke="#cfcfcf" stroke-width="1.5"/><path d="M122 101 Q150 112 178 101Z" fill="#6a6a6a"/>` +
      vermelho("M56 60 q10 -24 40 -26", 2.6) + vermelho("M186 64 q16 30 -10 52", 2.6) + azul("M88 128 q30 8 60 -4", 2.4)) +
      t(135, 182, "abscesso tubo-ovariano", { ali: "middle", tam: 12, neg: true }) + t(135, 198, "parede espessa e hiperêmica, debris, nível", { ali: "middle", tam: 10.5, cor: K.fraco }))
  );

  C("2026-12-26", "45 min", `
${lead("Hoje juntamos os temas que a prova trata como “fatos”: <b>de onde vêm</b> os tumores ovarianos, a <b>cara típica</b> de cada um, os tumores que <b>produzem hormônio</b> (e mudam o útero) — e as urgências anexiais, com destaque para a <b>torção</b>, em que o erro clássico é confiar no Doppler.")}

<h3>1. De onde vêm os tumores do ovário</h3>
<table><tr><th>Origem</th><th>Frequência</th><th>Exemplos</th></tr>
<tr><td><b>Epitelial</b> (superfície)</td><td>≈ 60–70%</td><td>serosos, mucinosos, endometrioides, células claras, Brenner — benignos, borderline e malignos</td></tr>
<tr><td><b>Células germinativas</b></td><td>≈ 20–25%</td><td>teratoma maduro (dermoide), disgerminoma, seio endodérmico (saco vitelino), teratoma imaturo</td></tr>
<tr><td><b>Cordão sexual-estroma</b></td><td>≈ 5–10%</td><td>fibroma/tecoma, granulosa, Sertoli-Leydig</td></tr>
<tr><td><b>Metástases</b></td><td>≈ 5%</td><td>estômago e cólon (Krukenberg), mama, apêndice</td></tr></table>
<p>Duas consequências: a <b>maioria</b> dos tumores ovarianos é <b>epitelial e cística</b>; e a <b>neoplasia benigna mais comum da mulher jovem</b> é o <b>teratoma maduro</b> (germinativo), não o fibroma.</p>
${F_NEO}

<h3>2. Tumores epiteliais</h3>
<ul>
<li><b>Cistadenoma seroso:</b> unilocular, anecoico, paredes finas — parece um cisto simples.</li>
<li><b>Seroso borderline:</b> cisto com <b>papilas</b> (às vezes muitas, pequenas). Mulher mais jovem; cirurgia muitas vezes conservadora.</li>
<li><b>Cistadenoma mucinoso:</b> <b>multilocular</b>, muitas vezes <b>volumoso</b> (pode passar de 20 cm), com lóculos de ecogenicidades diferentes — o aspecto em <b>"vitral"</b> (cada lóculo com muco de densidade diferente).</li>
<li><b>Carcinoma seroso de alto grau</b> (o câncer de ovário mais comum e mais letal): massa <b>sólido-cística irregular</b>, muitas vezes <b>bilateral</b>, com fluxo, <b>ascite</b> e <b>carcinomatose</b> peritoneal (nódulos e "bolo" omental).</li>
<li><b>Endometrioide e células claras:</b> associados à endometriose; o de células claras pode surgir como um cisto com sólido papilar dentro de um endometrioma.</li>
</ul>
${caixa("dica", "No caso suspeito, olhe além do ovário", "Na mesma ultrassonografia: líquido no abdome superior, peritônio e omento (espessado, nodular), fígado, hidronefrose. Isso muda a categoria (ascite/nódulos = O-RADS 5) e o planejamento.")}

<h3>3. Tumores do cordão sexual-estroma: os que mexem com hormônio</h3>
<ul>
<li><b>Fibroma/tecoma:</b> massa <b>sólida, homogênea, hipoecoica</b>, com <b>sombras em faixas</b> (o tecido fibroso atenua o som). O tecoma pode produzir estrogênio. Diagnóstico diferencial principal: <b>mioma subseroso pediculado</b> — veja a tabela abaixo.</li>
<li><b>Síndrome de Meigs:</b> fibroma/tecoma + <b>ascite</b> + <b>derrame pleural</b>, que <b>regridem após retirar o tumor</b>. Importa porque ascite aqui não significa câncer.</li>
<li><b>Tumor de células da granulosa:</b> multilocular-sólido ("esponja" ou "queijo suíço"), produz <b>estrogênio</b> → <b>endométrio espessado</b>, hiperplasia, sangramento na pós-menopausa (ou puberdade precoce na criança).</li>
<li><b>Sertoli-Leydig:</b> sólido, mulher jovem, produz <b>androgênio</b> → virilização.</li>
</ul>
<table><tr><th></th><th>Fibroma ovariano</th><th>Mioma subseroso pediculado</th></tr>
<tr><td>Ovário do mesmo lado</td><td>não aparece separado, ou forma uma “meia-lua” em volta da massa</td><td><b>normal e separado</b></td></tr>
<tr><td>Pedículo ao Doppler</td><td>vem do lado do ovário</td><td><b>vem do útero</b> (ponte vascular)</td></tr>
<tr><td>À pressão com o transdutor</td><td>move-se com o ovário</td><td>move-se com o útero</td></tr>
<tr><td>Sombras</td><td>sim</td><td>sim (não diferenciam)</td></tr></table>
${caixa("cuidado", "Massa sólida + endométrio espesso", "Na pós-menopausa, massa anexial sólida ou multilocular-sólida com <b>endométrio espessado e sangramento</b> = pense em <b>tumor da granulosa</b>. Procure sempre o efeito hormonal no útero.")}

<h3>4. Germinativos malignos e metástases</h3>
<ul>
<li><b>Disgerminoma:</b> o germinativo maligno mais comum; adolescente e mulher jovem; massa <b>sólida, lobulada, com septos fibrovasculares</b> bem vascularizados; geralmente <b>unilateral</b>. Marcador: <b>LDH</b>.</li>
<li><b>Tumor do seio endodérmico:</b> jovem, cresce rápido; marcador <b>AFP</b>. Coriocarcinoma: <b>β-hCG</b>.</li>
<li><b>Krukenberg:</b> metástase (estômago, cólon) — massas <b>sólidas, bilaterais</b>. As metástases ovarianas são relativamente frequentes e <b>frequentemente bilaterais</b>.</li>
</ul>
${caixa("prova", "Na prova (2018)", "Correta: “a maioria dos tumores ovarianos é de origem epitelial e tem aspecto cístico”. Erradas: fibroma como benigno mais comum da jovem (é o teratoma); disgerminoma “bilateral e cístico”; metástases “pouco frequentes e unilaterais”; cisto &gt; 5 cm na menopausa “sempre exige histologia”.")}

<h4>Idade + hormônio + marcador: a tabela que a prova cobra</h4>
<table><tr><th>Pista</th><th>Pense em</th></tr>
<tr><td>Jovem, sólido lobulado, LDH alto</td><td>disgerminoma</td></tr>
<tr><td>Jovem, cresce rápido, AFP alta</td><td>seio endodérmico (saco vitelino)</td></tr>
<tr><td>Virilização rápida</td><td>Sertoli-Leydig</td></tr>
<tr><td>Endométrio espesso, sangramento, inibina alta</td><td>células da granulosa</td></tr>
<tr><td>Sólido com sombras + ascite + derrame pleural</td><td>fibroma (Meigs)</td></tr>
<tr><td>Sólido bilateral, câncer digestivo conhecido</td><td>Krukenberg</td></tr>
<tr><td>Endometrioma antigo com sólido vascularizado</td><td>células claras ou endometrioide</td></tr></table>

<h3>5. Torção anexial</h3>
${F_TORC}
<p><b>O que é:</b> o ovário (às vezes com a tuba) gira sobre o seu pedículo vascular. Primeiro é comprimida a <b>veia</b> (parede fina, baixa pressão), depois a <b>artéria</b>. O sangue entra e não sai → o ovário <b>incha</b> (edema) e, se nada for feito, infarta.</p>
<p><b>Quem torce:</b> mais em <b>crianças e mulheres jovens</b>, e mais do lado direito. A massa que mais causa torção é o <b>dermoide</b> (móvel, pesado, benigno); massas malignas e endometriomas, por aderirem, torcem menos. Ovário normal também torce, sobretudo na infância, e ovários estimulados (reprodução assistida) e na gestação.</p>
<p><b>Sinais no ultrassom:</b></p>
<ul>
<li><b>Ovário aumentado</b> (o achado mais constante), muitas vezes deslocado para a linha média ou à frente do útero.</li>
<li><b>Estroma central edemaciado</b> com <b>folículos empurrados para a periferia</b> — os folículos periféricos são <b>sinal de torção</b>, não argumento contra.</li>
<li><b>Sinal do redemoinho</b> (whirlpool): o pedículo torcido aparece como estrutura em espiral; com o color, os vasos giram — um dos sinais mais específicos.</li>
<li>Líquido livre; massa associada (dermoide).</li>
<li><b>Doppler:</b> pode mostrar fluxo! Pela <b>dupla irrigação</b> e porque a torção pode ser parcial ou intermitente, o fluxo arterial (e às vezes o venoso) persiste em boa parte dos casos.</li>
</ul>
${caixa("cuidado", "Fluxo presente NÃO afasta torção", "Esse é o erro clássico. Se a clínica (dor aguda, náuseas) e a morfologia (ovário aumentado e edemaciado) são compatíveis, <b>mantenha a suspeita</b> e discuta laparoscopia. <b>Tempo é ovário</b>: RM eletiva ou controle tardio atrasam o tratamento. Na cirurgia, o ovário costuma ser destorcido e preservado, mesmo escuro.")}
${caixa("dica", "O truque: compare os dois ovários", "Meça <b>os dois</b> com a mesma técnica. O ovário torcido é claramente <b>maior que o outro</b> e costuma doer quando o transdutor o toca. Depois siga o espaço entre ovário e útero, girando o transdutor devagar com o color ligado: é ali que aparece o <b>redemoinho</b>.")}
${exemplo("Modelo de laudo", "“Ovário direito aumentado (6,8 × 5,0 × 4,9 cm; volume 87 mL; contralateral com 7 mL), deslocado para a linha média, com estroma ecogênico e folículos periféricos. Pedículo vascular em espiral. Fluxo arterial presente. <b>Achados suspeitos de torção anexial; a presença de fluxo não a afasta.</b>” E <b>telefone</b> para quem pediu o exame: o laudo escrito não basta.")}
${caixa("prova", "Na prova (2018 e 2019)", "2018: jovem com dor e ovário aumentado com folículos periféricos — correta: “a presença de fluxo ao Doppler não afasta torção”. Erradas: fluxo ausente obrigatório, torção rara em jovens, ovário de tamanho normal, folículos periféricos descartam. 2019: torção inicial com <b>fluxo presente</b>.")}

<h3>6. Outras situações</h3>
${F_URG}
<ul>
<li><b>Cistos tecaluteínicos:</b> ovários aumentados com múltiplos cistos bilaterais (aspecto em "roda de carroça") por <b>β-hCG elevado</b>: mola hidatiforme, gestação múltipla, hiperestímulo ovariano. Regridem com a queda do β-hCG; podem torcer.</li>
<li><b>Síndrome de hiperestímulo ovariano:</b> após indução da ovulação — ovários grandes com muitos cistos, ascite, às vezes derrame pleural.</li>
<li><b>Abscesso tubo-ovariano:</b> complicação da doença inflamatória pélvica. Massa complexa, multilocular, de <b>paredes espessas e hiperêmicas</b>, conteúdo com debris e níveis, febre e dor; tuba e ovário não se separam. A piossalpinge mostra a tuba de parede espessa com conteúdo ecogênico ("roda dentada").</li>
<li><b>Gestação ectópica:</b> sempre no diferencial de massa anexial com β-hCG positivo (anel tubário fora do ovário).</li>
</ul>

${caixa("cuidado", "Onde o O-RADS não se aplica", "O O-RADS estima risco de <b>câncer</b> em lesão de ovário e tuba. Não use categoria em <b>doença inflamatória pélvica, gestação ectópica, torção de ovário normal</b> e mioma. Nesses casos, dê o diagnóstico, não um número.")}

${pense("Massa sólida de 6 cm com sombras, ao lado do útero. Os dois ovários são vistos, normais, e um vaso sai do útero para a massa.", "<b>Mioma subseroso pediculado</b>: ovários separados + ponte vascular. Classifica-se pela FIGO (tipo 7), não pelo O-RADS.")}
${pense("Mulher de 19 anos com massa sólida, lobulada, com septos vascularizados, unilateral. Marcador mais útil?", "Disgerminoma → <b>LDH</b>.")}
${pense("Massa ovariana sólida homogênea com sombras em faixas, ascite e derrame pleural que somem após a cirurgia.", "Síndrome de Meigs (fibroma/tecoma).")}
${pense("Dor aguda à direita, ovário de 6 cm com folículos periféricos e Doppler mostrando fluxo arterial. Pode dar alta?", "Não. Fluxo não afasta torção — com clínica e morfologia compatíveis, discutir laparoscopia imediatamente.")}
${resumo([
  "Maioria dos tumores: epitelial e cística. Benigno mais comum na jovem: teratoma maduro.",
  "Seroso: unilocular (borderline com papilas; alto grau sólido-cístico, bilateral, ascite). Mucinoso: multilocular volumoso, “vitral”.",
  "Fibroma/tecoma: sólido com sombras em faixas; Meigs (ascite + derrame que regridem). Granulosa: estrogênio → endométrio espesso.",
  "Disgerminoma: jovem, sólido lobulado, LDH. Krukenberg: sólido bilateral (estômago, cólon).",
  "Torção: ovário aumentado, estroma edemaciado, folículos periféricos, redemoinho; fluxo presente não afasta; dermoide é a massa mais associada.",
  "Tecaluteínicos: β-hCG alto. Abscesso tubo-ovariano: parede espessa hiperêmica, debris, febre."
])}
<p class="ref muted small">Leitura: capítulos de massas anexiais do Rumack e do Callen; Timmerman et al., IOTA.</p>`);

  /* ======================================================================
     27/12 — Revisão
     ====================================================================== */
  const F_MAPA = fig(540, 330,
    caixaF(170, 8, 200, 38, "Massa anexial", K.txt) + seta(270, 46, 270, 62, K.txt) +
    caixaF(130, 64, 280, 40, "É fisiológico (≤ 3 cm)?", K.verde, "folículo, corpo lúteo → O-RADS 1") + seta(270, 104, 270, 120, K.txt) +
    caixaF(130, 122, 280, 40, "É lesão clássica típica?", K.verde, "reconhecimento de padrão → O-RADS 2 (< 10 cm)") + seta(270, 162, 270, 178, K.txt) +
    caixaF(130, 180, 280, 40, "Descrever pela IOTA", K.ouro, "tipo, tamanho, sólido, papilas, sombra, cor, ascite") + seta(200, 220, 120, 244, K.txt) + seta(340, 220, 420, 244, K.txt) +
    caixaF(20, 246, 200, 40, "Regras simples", K.ouro, "B / M / inconclusiva") + caixaF(320, 246, 200, 40, "O-RADS", K.alerta, "categoria + conduta") +
    seta(120, 286, 120, 302, K.txt) + t(120, 318, "inconclusiva → experiente, ADNEX, RM", { ali: "middle", tam: 11 }) +
    seta(420, 286, 420, 302, K.txt) + t(420, 318, "5 → oncologia ginecológica", { ali: "middle", tam: 11, cor: K.alerta }),
    "O caminho completo diante de qualquer massa anexial.");

  C("2026-12-27", "40 min", `
${lead("Revisão da semana: um mapa de raciocínio, as frases que valem ponto e casos rápidos misturando tudo. Se você conseguir explicar cada linha da tabela abaixo em voz alta, está pronto para as massas anexiais.")}

<h3>1. O mapa</h3>
${F_MAPA}

<h3>2. Frases para guardar</h3>
<table><tr><th>Tema</th><th>Frase</th></tr>
<tr><td>Fisiológico</td><td>folículo dominante 18–25 mm e corpo lúteo (“anel de fogo”) ≤ 3 cm = O-RADS 1</td></tr>
<tr><td>Cistos funcionais</td><td>menacme; regridem; contraceptivo combinado reduz</td></tr>
<tr><td>Volume e CFA</td><td>L × AP × T × 0,523 · CFA = 2–10 mm, dois ovários, dias 2–5</td></tr>
<tr><td>SOP</td><td>2 de 3 (Rotterdam); morfologia 2023: ≥ 20 folículos e/ou ≥ 10 mL; não usar US até 8 anos após a menarca; laudo “morfologia ovariana policística”</td></tr>
<tr><td>Hemorrágico</td><td>reticular / coágulo retraído, sem fluxo interno; regride em 6–12 semanas; após 5 anos de menopausa, não aceitar</td></tr>
<tr><td>Endometrioma</td><td>vidro fosco; decidualiza na gestação; sólido com fluxo fora da gestação = células claras/endometrioide</td></tr>
<tr><td>Dermoide</td><td>tampão com sombra, linhas e pontos, nível gordura-líquido; ponta do iceberg; torção</td></tr>
<tr><td>Hidrossalpinge</td><td>tubular, septos incompletos, contas de rosário; O-RADS 2 em qualquer idade</td></tr>
<tr><td>Paraovariano / inclusão</td><td>separado do ovário (desliza) / molda-se com o ovário dentro</td></tr>
<tr><td>IOTA</td><td>papila ≥ 3 mm · sólido ≥ 80% · septo completo = multilocular · escore de cor 1–4</td></tr>
<tr><td>Regras simples</td><td>só B benigna, só M maligna, ambas/nenhuma inconclusiva; B4 &lt; 100 mm, M4 ≥ 100 mm; B2 sólido &lt; 7 mm</td></tr>
<tr><td>ADNEX</td><td>idade, CA-125 (opcional), tipo de centro + 6 do US; sem Doppler; corte 10%</td></tr>
<tr><td>Pós-menopausa</td><td>cisto simples: comum, &lt; 1%, acompanhar; nunca punção</td></tr>
<tr><td>O-RADS</td><td>&lt; 1% · 1–&lt; 10% · 10–&lt; 50% · ≥ 50%; 10 cm é o tamanho-limite</td></tr>
<tr><td>O-RADS 2022</td><td>bilocular liso &lt; 10 cm = 2 · sólido liso com sombra, escore 2–3 = 3 · na IOTA, um septo completo continua sendo multilocular</td></tr>
<tr><td>Tumores</td><td>maioria epitelial e cística; teratoma é o benigno mais comum na jovem</td></tr>
<tr><td>Hormonais</td><td>granulosa (estrogênio, endométrio espesso) · Sertoli-Leydig (androgênio, virilização) · Meigs (fibroma + ascite + derrame)</td></tr>
<tr><td>Marcadores</td><td>disgerminoma LDH · seio endodérmico AFP · coriocarcinoma β-hCG · granulosa inibina</td></tr>
<tr><td>Torção</td><td>ovário grande, folículos periféricos, redemoinho; fluxo presente não afasta</td></tr></table>

<h4>IOTA e O-RADS lado a lado</h4>
<table><tr><th>Massa</th><th>Regras simples</th><th>O-RADS US 2022</th></tr>
<tr><td>Unilocular liso, 6 cm, sem fluxo</td><td>B1 + B5 → benigna</td><td>2</td></tr>
<tr><td>Um septo completo, lisa, 7 cm, escore 2</td><td>B4 → benigna</td><td>2 (bilocular)</td></tr>
<tr><td>Quatro lóculos, lisa, 7 cm, escore 2</td><td>B4 → benigna</td><td>3</td></tr>
<tr><td>Quatro lóculos, lisa, 14 cm, escore 2</td><td>nenhuma → inconclusiva</td><td>4</td></tr>
<tr><td>Unilocular com 2 papilas, escore 2</td><td>nenhuma → inconclusiva</td><td>4</td></tr>
<tr><td>Sólida lisa, com sombra, escore 2</td><td>B3 → benigna</td><td>3</td></tr>
<tr><td>Sólida irregular, escore 2</td><td>M1 → maligna</td><td>5</td></tr></table>
<p class="small muted">Papilas com maior diâmetro ≥ 7 mm. Tape as duas colunas da direita e tente preencher de cabeça.</p>

<h3>3. Casos rápidos</h3>
${pense("Correlacione: vidro fosco · reticular sem fluxo · tampão com sombra · septos incompletos tubulares.", "Endometrioma · hemorrágico · dermoide · hidrossalpinge.")}
${pense("Massa multilocular-sólida de 12 cm com contorno irregular. Regra simples?", "<b>M4</b> (multilocular-sólido irregular ≥ 100 mm) → maligna.")}
${pense("Neonata de 15 dias com cisto ovariano simples de 4,1 cm.", "Cisto folicular funcional por estímulo hormonal materno — tende a regredir; seguir (risco de torção nos grandes).")}
${pense("Mulher na pós-menopausa com massa sólido-cística irregular bilateral, ascite e CA-125 elevado.", "O-RADS 5 (descritor maligno 1) → oncologia ginecológica; avaliar omento, peritônio e fígado no mesmo exame.")}
${pense("Gestante de 14 semanas com endometrioma conhecido, agora com projeções vascularizadas na parede.", "Provável decidualização. Seguimento e RM antes de pensar em cirurgia.")}
${pense("Cisto simples de 15 cm no ligamento largo; o ovário aparece separado.", "Cisto paraovariano. Por ser extraovariano típico, é <b>O-RADS 2 mesmo com 15 cm</b>; se fosse ovariano, seria 3.")}
${pense("Mulher de 23 anos com dor súbita e vômitos. Ovário esquerdo com 70 mL, direito com 8 mL; folículos periféricos; há fluxo ao Doppler.", "<b>Torção anexial</b> até prova em contrário. O fluxo não afasta. Avisar o médico por telefone na hora.")}
${pense("β-hCG positivo, útero vazio e anel com fluxo intenso, que se move separado do ovário.", "<b>Gestação ectópica</b> tubária. O corpo lúteo ficaria dentro do ovário. Não se usa O-RADS aqui.")}
${pense("Mulher de 44 anos, cisto em vidro fosco de 5 cm, mas com sólido de 12 mm com vaso. É endometrioma típico?", "Não. Componente sólido com fluxo tira a lesão das clássicas: unilocular com sólido → <b>O-RADS 4</b>. Pensar em células claras ou endometrioide (e em decidualização, se gestante).")}

${caixa("dica", "Prova prática — roteiro em voz alta", "Descreva a massa: <b>lado e origem</b> (ovário? tuba? separada?), <b>três diâmetros</b>, <b>tipo IOTA</b>, conteúdo, <b>componente sólido</b> (medida e contorno), <b>papilas</b>, <b>sombra</b>, <b>escore de cor</b>, <b>ascite</b> → regras simples → <b>O-RADS</b> e conduta.")}
${resumo([
  "Primeiro descartar o fisiológico; depois reconhecer as lesões clássicas.",
  "O que não é óbvio: descrever pela IOTA e aplicar regras simples/O-RADS.",
  "O-RADS 2022: bilocular liso &lt; 10 cm = 2; sólido liso com sombra e escore 2–3 = 3.",
  "Na pós-menopausa, cisto simples é benigno — acompanhar, nunca puncionar.",
  "Torção: clínica + morfologia mandam; Doppler pode enganar."
])}`);
})();
