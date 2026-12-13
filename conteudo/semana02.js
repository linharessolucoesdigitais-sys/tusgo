/* TUSGO — aulas da semana 2 (07 a 13/12/2026): técnica, útero, MUSA, miomas, adenomiose, sarcoma e colo.
   Versão expandida (06/12/2026): explicações completas, significado dos conceitos, exemplos e figuras. Autoria: Sofia. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const A = window.AULA, K = A.cor;
  const { fig, par, t, rot, seta, cota, circ, elip, ret, tela, caixa, exemplo, pense, resumo, lead } = A;

  /* útero em corte sagital (esquema): fundo à direita, colo à esquerda; s = escala */
  const utero = (x, y, s = 1, o = {}) => {
    const p = `M${x} ${y} C${x} ${y - 30 * s} ${x + 60 * s} ${y - 52 * s} ${x + 140 * s} ${y - 50 * s} C${x + 210 * s} ${y - 48 * s} ${x + 240 * s} ${y - 20 * s} ${x + 240 * s} ${y} C${x + 240 * s} ${y + 20 * s} ${x + 210 * s} ${y + 48 * s} ${x + 140 * s} ${y + 50 * s} C${x + 60 * s} ${y + 52 * s} ${x} ${y + 30 * s} ${x} ${y}Z`;
    const colo = `M${x - 70 * s} ${y - 18 * s} L${x + 10 * s} ${y - 26 * s} L${x + 10 * s} ${y + 26 * s} L${x - 70 * s} ${y + 18 * s}Z`;
    const endo = `M${x + 40 * s} ${y} C${x + 90 * s} ${y - 14 * s} ${x + 170 * s} ${y - 16 * s} ${x + 205 * s} ${y} C${x + 170 * s} ${y + 16 * s} ${x + 90 * s} ${y + 14 * s} ${x + 40 * s} ${y}Z`;
    return `<path d="${colo}" fill="${o.colo || K.colo}"/><path d="${p}" fill="${o.mio || K.mio}"/>` + (o.semEndo ? "" : `<path d="${endo}" fill="${K.endo}" stroke="${K.mio2}" stroke-width="1"/><line x1="${x - 66 * s}" y1="${y}" x2="${x + 40 * s}" y2="${y}" stroke="${K.endoL}" stroke-width="${2 * s}"/>`);
  };

  /* útero em tela de USG (cinza recebe o pontilhado): mesmo contorno do esquema */
  const usUtero = (x, y, s = 1, o = {}) => {
    const p = `M${x} ${y} C${x} ${y - 30 * s} ${x + 60 * s} ${y - 52 * s} ${x + 140 * s} ${y - 50 * s} C${x + 210 * s} ${y - 48 * s} ${x + 240 * s} ${y - 20 * s} ${x + 240 * s} ${y} C${x + 240 * s} ${y + 20 * s} ${x + 210 * s} ${y + 48 * s} ${x + 140 * s} ${y + 50 * s} C${x + 60 * s} ${y + 52 * s} ${x} ${y + 30 * s} ${x} ${y}Z`;
    const colo = `M${x - 70 * s} ${y - 18 * s} Q${x - 76 * s} ${y} ${x - 70 * s} ${y + 18 * s} L${x + 10 * s} ${y + 26 * s} L${x + 10 * s} ${y - 26 * s}Z`;
    const endo = `M${x + 40 * s} ${y} C${x + 90 * s} ${y - 12 * s} ${x + 170 * s} ${y - 14 * s} ${x + 205 * s} ${y} C${x + 170 * s} ${y + 14 * s} ${x + 90 * s} ${y + 12 * s} ${x + 40 * s} ${y}Z`;
    return `<path d="${colo}" fill="${o.colo || "#5e5e5e"}"/><path d="${p}" fill="${o.mio || "#686868"}"/>` + (o.semEndo ? "" : `<path d="${endo}" fill="${o.endo || "#c2c2c2"}"/><line x1="${x - 66 * s}" y1="${y}" x2="${x + 40 * s}" y2="${y}" stroke="#b8b8b8" stroke-width="${1.6 * s}"/>`);
  };
  const CALI = "#7fd3ff", AMAR = "#ffd54f";
  const xis = (x, y, c = CALI) => `<path d="M${x - 3.5} ${y - 3.5} L${x + 3.5} ${y + 3.5} M${x - 3.5} ${y + 3.5} L${x + 3.5} ${y - 3.5}" stroke="${c}" stroke-width="1.5"/>`;
  const calip = (x1, y1, x2, y2, s, o = {}) => xis(x1, y1) + xis(x2, y2) + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${CALI}" stroke-width="1" stroke-dasharray="3 2"/>` + (s ? t(o.tx ?? (x1 + x2) / 2 + 5, o.ty ?? (y1 + y2) / 2 - 4, s, { cor: CALI, tam: o.tam || 11, neg: true, ali: o.ali }) : "");

  /* ======================================================================
     07/12 — Técnica do exame pélvico e anatomia do útero
     ====================================================================== */
  const F_JANELA = par(
    fig(300, 220, ret(0, 0, 300, 220, "none") +
      `<path d="M20 200 Q150 230 280 200 L280 215 L20 215Z" fill="${K.osso}"/>` +
      elip(120, 95, 70, 42, K.bex, `stroke="#8fc3e3"`) + t(120, 99, "bexiga cheia", { ali: "middle", tam: 12 }) +
      `<path d="M150 150 C150 135 175 125 205 126 C235 127 250 138 250 152 C250 166 235 176 205 177 C175 178 150 168 150 150Z" fill="${K.mio}"/>` + t(205, 194, "útero", { ali: "middle", tam: 12 }) +
      [[60, 24], [100, 22], [150, 26], [205, 30], [250, 34]].map(([x, y]) => elip(x, y, 18, 9, K.alca)).join("") + t(286, 64, "alças empurradas", { tam: 11, cor: K.fraco, ali: "end" }) +
      `<path d="M120 8 L95 165 M120 8 L145 165 M120 8 L120 165" stroke="${K.ouro}" stroke-width="1.6" opacity=".8"/>` + circ(120, 8, 6, K.verde) +
      t(288, 18, "1 · bexiga cheia", { neg: true, tam: 12, ali: "end" }),
      "A urina não tem gás: o som atravessa a bexiga e chega ao útero."),
    fig(300, 220,
      `<path d="M20 200 Q150 230 280 200 L280 215 L20 215Z" fill="${K.osso}"/>` +
      elip(120, 150, 22, 10, K.bex) +
      `<path d="M150 150 C150 135 175 125 205 126 C235 127 250 138 250 152 C250 166 235 176 205 177 C175 178 150 168 150 150Z" fill="${K.mio}"/>` +
      [[80, 80], [125, 70], [170, 86], [215, 74], [110, 110], [160, 112]].map(([x, y]) => elip(x, y, 22, 12, K.alca) + circ(x, y - 2, 5, "#fff", `stroke="#bbb"`)).join("") +
      `<path d="M120 8 L100 64 M120 8 L140 64 M120 8 L120 60" stroke="${K.ouro}" stroke-width="1.6"/>` + circ(120, 8, 6, K.verde) +
      `<path d="M98 70 L60 200 L180 200 L142 70Z" fill="#000" opacity=".18"/>` + t(118, 190, "sombra do gás", { ali: "middle", tam: 11, cor: K.alerta }) +
      t(288, 50, "2 · bexiga vazia", { neg: true, tam: 12, ali: "end" }),
      "Alças com gás ficam na frente e refletem quase todo o som: o útero some.")
  );
  const F_ORIENT = fig(540, 236,
    tela(14, 16, 270, 204, A.setor(135, 4, 210, .78) +
      elip(70, 58, 30, 15, "#060606") +
      `<g transform="rotate(14 150 104)"><g transform="matrix(-1 0 0 1 320 0)">` + usUtero(118, 100, .55) + `</g></g>` +
      `<path d="M196 150 Q214 160 232 152" stroke="#0a0a0a" stroke-width="7" fill="none"/>`, "TV · sagital") +
    rot(300, 30, 149, 22, "transdutor: topo da tela (perto)") +
    rot(300, 68, 86, 72, "bexiga = anterior (esquerda)") +
    rot(300, 106, 96, 92, "fundo uterino, voltado para a bexiga") +
    rot(300, 144, 236, 138, "colo (vai para trás e para baixo)") +
    rot(300, 182, 226, 168, "Douglas = posterior") +
    t(300, 212, "Baixo da tela = profundo. Confira", { tam: 11.5, cor: K.fraco }) + t(300, 227, "o marcador do transdutor.", { tam: 11.5, cor: K.fraco }),
    "Útero em anteversoflexão visto pela transvaginal, corte sagital, na convenção mais usada (anterior à esquerda).");
  const F_POSICAO = fig(540, 200,
    /* AVF */
    `<g transform="translate(20 30)">` + ret(0, 110, 160, 8, K.linha, 'rx="4"') + t(80, 140, "vagina", { ali: "middle", tam: 11, cor: K.fraco }) +
    `<path d="M40 110 L70 70" stroke="${K.colo}" stroke-width="20" stroke-linecap="round"/>` + `<path d="M70 70 Q90 30 140 30" stroke="${K.mio}" stroke-width="30" stroke-linecap="round" fill="none"/>` + elip(130, 92, 26, 14, K.bex) + t(130, 96, "bexiga", { ali: "middle", tam: 10 }) +
    t(80, 160, "Anteversoflexão (AVF)", { ali: "middle", neg: true, tam: 12 }) + t(80, 0, "corpo dobrado para a frente", { ali: "middle", tam: 11, cor: K.fraco }) + `</g>` +
    /* RVF */
    `<g transform="translate(200 30)">` + ret(0, 110, 160, 8, K.linha, 'rx="4"') +
    `<path d="M40 110 L70 70" stroke="${K.colo}" stroke-width="20" stroke-linecap="round"/>` + `<path d="M70 70 Q60 30 10 30" stroke="${K.mio}" stroke-width="30" stroke-linecap="round" fill="none"/>` + elip(130, 92, 26, 14, K.bex) + t(130, 96, "bexiga", { ali: "middle", tam: 10 }) +
    t(80, 160, "Retroversoflexão (RVF)", { ali: "middle", neg: true, tam: 12 }) + t(80, 0, "corpo para trás (sacro)", { ali: "middle", tam: 11, cor: K.fraco }) + `</g>` +
    /* ângulos */
    `<g transform="translate(380 30)">` + `<path d="M20 120 L70 70 L130 40" stroke="${K.txt}" stroke-width="2" fill="none"/><path d="M20 120 L120 120" stroke="${K.linha}" stroke-width="2" stroke-dasharray="4 3"/>` +
    t(26, 140, "eixo da vagina", { tam: 11, cor: K.fraco }) + t(76, 98, "colo", { tam: 11 }) + t(100, 50, "corpo", { tam: 11 }) +
    `<path d="M48 120 A28 28 0 0 0 40 100" stroke="${K.verde}" stroke-width="2" fill="none"/>` + t(4, 108, "versão", { tam: 11, cor: K.verde, neg: true }) +
    `<path d="M86 62 A20 20 0 0 1 92 78" stroke="${K.ouro}" stroke-width="2" fill="none"/>` + t(96, 76, "flexão", { tam: 11, cor: K.ouro, neg: true }) + `</g>`,
    "Versão = ângulo entre colo e vagina. Flexão = ângulo entre corpo e colo.");
  const F_MEDIDAS = fig(540, 210,
    utero(90, 100, .9) + cota(30, 156, 305, 156, "") + t(150, 176, "comprimento (fundo → orifício externo)", { tam: 12, cor: K.verde, neg: true }) +
    cota(240, 54, 240, 146, "AP") + t(24, 22, "Sagital: comprimento e AP", { neg: true }) +
    `<g transform="translate(360 30)">` + elip(80, 70, 70, 45, K.mio) + elip(80, 70, 24, 10, K.endo) + cota(10, 128, 150, 128, "largura") + t(0, -8, "Transversal: largura", { neg: true }) + `</g>`,
    "As três medidas do útero. O endométrio é medido à parte.");
  const F_MEDUS = fig(540, 222,
    tela(14, 14, 300, 176, A.setor(150, -40, 250, .9) + usUtero(86, 96, .78) +
      calip(32, 96, 271, 96, "C", { tx: 150, ty: 90 }) + calip(206, 58, 206, 135, "AP", { tx: 211, ty: 122 }), "sagital") +
    tela(326, 14, 200, 176, A.setor(100, -40, 230, .9) + elip(100, 98, 76, 50, "#686868") + elip(100, 98, 30, 10, "#c2c2c2") +
      calip(24, 98, 176, 98, "L", { tx: 100, ty: 92 }), "transversal (cornos)") +
    t(164, 208, "comprimento: fundo → orifício externo; AP perpendicular", { ali: "middle", tam: 11, cor: K.fraco }) + t(426, 208, "largura no maior diâmetro", { ali: "middle", tam: 11, cor: K.fraco }),
    "Como fica na tela: calipers no sagital (C e AP, no mesmo corte) e no transversal (L).");
  const F_IDADE = fig(540, 190,
    [[30, "pré-púbere", "colo ≥ corpo · tubular", 26, 22, 44], [210, "adulta (menacme)", "corpo 2–3 × colo · 'pera'", 30, 44, 62], [390, "pós-menopausa", "pequeno, atrófico", 24, 24, 40]].map(([x, nome, obs, cl, cr, cw]) =>
      `<g transform="translate(${x} 10)">` + ret(10, 70 - cl / 2, 44, cl, K.colo, 'rx="8"') + elip(54 + cw, 70, cw, cr, K.mio) + t(32, 70 + cl / 2 + 16, "colo", { ali: "middle", tam: 10, cor: K.fraco }) + t(54 + cw, 75, "corpo", { ali: "middle", tam: 10 }) +
      t(95, 150, nome, { ali: "middle", neg: true, tam: 12 }) + t(95, 168, obs, { ali: "middle", tam: 11, cor: K.fraco }) + `</g>`).join(""),
    "A relação corpo/colo muda com os hormônios: na infância o colo predomina.");
  const F_COMPART = fig(540, 220,
    `<path d="M470 30 Q520 120 470 210" stroke="${K.osso}" stroke-width="22" fill="none"/>` + t(498, 120, "sacro", { tam: 11, cor: K.fraco, ali: "middle" }) +
    `<path d="M60 40 L60 200" stroke="${K.osso}" stroke-width="16"/>` + t(60, 214, "púbis", { tam: 11, cor: K.fraco, ali: "middle" }) +
    elip(130, 150, 50, 36, K.bex) + t(130, 154, "bexiga", { ali: "middle", tam: 12 }) +
    `<path d="M300 185 L268 130" stroke="${K.colo}" stroke-width="22" stroke-linecap="round"/><path d="M268 130 Q250 80 196 86" stroke="${K.mio}" stroke-width="40" stroke-linecap="round" fill="none"/>` + t(250, 62, "útero (AVF)", { ali: "middle", tam: 12 }) +
    `<path d="M420 60 Q440 140 400 205" stroke="${K.alca}" stroke-width="26" fill="none" stroke-linecap="round"/>` + t(452, 200, "reto", { tam: 12 }) +
    `<path d="M318 168 Q345 190 375 166" stroke="${K.agua}" stroke-width="10" fill="none"/>` + rot(250, 210, 345, 182, "fundo de saco (Douglas)") +
    `<line x1="185" y1="30" x2="185" y2="205" stroke="${K.verde}" stroke-dasharray="5 4"/><line x1="380" y1="30" x2="380" y2="205" stroke="${K.verde}" stroke-dasharray="5 4"/>` +
    t(110, 26, "ANTERIOR", { neg: true, cor: K.verde, ali: "middle", tam: 12 }) + t(282, 26, "MÉDIO", { neg: true, cor: K.verde, ali: "middle", tam: 12 }) + t(430, 26, "POSTERIOR", { neg: true, cor: K.verde, ali: "middle", tam: 12 }),
    "Compartimentos da pelve em corte sagital: a bexiga é anterior; útero e anexos, médio; Douglas e reto, posterior.");
  const F_VASOS = fig(540, 240,
    `<path d="M150 60 C150 20 390 20 390 60 L390 150 C390 190 330 200 270 200 C210 200 150 190 150 150Z" fill="${K.mio}"/>` +
    `<path d="M200 70 C200 50 340 50 340 70 L330 140 C320 165 220 165 210 140Z" fill="${K.endo}"/>` +
    `<path d="M30 185 C80 185 110 170 150 165" stroke="${K.art}" stroke-width="5" fill="none"/>` + t(18, 176, "a. uterina", { cor: K.art, neg: true, tam: 12 }) +
    `<path d="M40 215 C90 200 120 190 160 215" stroke="#7aa6d6" stroke-width="7" fill="none"/>` + t(24, 232, "ureter (passa por baixo)", { cor: "#2f5fb3", tam: 12 }) +
    `<path d="M150 165 C152 120 165 70 205 40 M150 165 C190 190 300 200 380 165 C392 120 385 70 340 40" stroke="${K.art}" stroke-width="3" fill="none"/>` +
    [[175, 120], [200, 172], [260, 186], [320, 180], [375, 120], [360, 70], [190, 70]].map(([x, y]) => `<line x1="${x}" y1="${y}" x2="${x + (270 - x) * .22}" y2="${y + (110 - y) * .22}" stroke="${K.art}" stroke-width="2"/>`).join("") +
    [[214, 96], [326, 96], [240, 150], [300, 150]].map(([x, y]) => `<path d="M${x} ${y} q4 -4 0 -8 q-4 -4 0 -8" stroke="${K.art}" stroke-width="1.6" fill="none"/>`).join("") +
    rot(430, 50, 352, 52, "arqueadas", { cor: K.art }) + rot(430, 90, 368, 110, "radiais", { cor: K.art }) + rot(430, 130, 322, 100, "espiraladas", { cor: K.art }),
    "Caminho do sangue: uterina → arqueadas → radiais → basais/espiraladas.");
  const arqUt = extra => elip(82, 84, 72, 52, "#686868") + elip(82, 84, 40, 9, "#c2c2c2") + extra;
  const veias = cor => [[30, 50, 20], [60, 36, -6], [112, 38, 8], [138, 62, 30], [128, 118, -30], [40, 120, 26]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3.2" transform="rotate(${r} ${x} ${y})" fill="${cor}"/>`).join("");
  const F_ARQ = fig(540, 214,
    tela(12, 14, 164, 168, arqUt(veias("#070707")), "modo B") +
    tela(188, 14, 164, 168, arqUt(veias("#070707") + [[30, 50, 20], [60, 36, -6], [112, 38, 8], [138, 62, 30], [128, 118, -30], [40, 120, 26]].map(([x, y, r], k) => `<ellipse cx="${x}" cy="${y}" rx="8" ry="3.2" transform="rotate(${r} ${x} ${y})" fill="${k % 2 ? "#e0362c" : "#2f6fe0"}"/>`).join("")), "Doppler") +
    tela(364, 14, 164, 168, arqUt([[22, 66], [34, 44], [56, 34], [84, 32], [112, 36], [134, 52], [146, 76], [140, 104], [120, 126]].map(([x, y]) => `<path d="M${x - 4} ${y} L${x + 4} ${y}" stroke="#f2f2f2" stroke-width="3"/>`).join("")), "pós-menopausa") +
    t(94, 200, "espaços anecoicos na periferia", { ali: "middle", tam: 11, cor: K.fraco }) + t(270, 200, "enchem de cor: são vasos", { ali: "middle", tam: 11, cor: K.verde, neg: true }) + t(446, 200, "pontos brilhantes: calcificação", { ali: "middle", tam: 11, cor: K.fraco }),
    "Veias arqueadas dilatadas (normal: confirme com Doppler) e artérias arqueadas calcificadas (aterosclerose, sem importância).");
  const F_CORONAL = fig(540, 236,
    tela(14, 14, 270, 206, ret(0, 0, 270, 206, "#141414") +
      `<path d="M40 60 C40 22 230 22 230 60 L222 120 C214 150 168 160 150 164 L150 200 L120 200 L120 164 C102 160 56 150 48 120Z" fill="#6c6c6c"/>` +
      `<path d="M76 52 Q135 64 194 52 L148 140 L122 140Z" fill="#c8c8c8"/>` + `<line x1="135" y1="140" x2="135" y2="200" stroke="#bdbdbd" stroke-width="2"/>`, "3D · coronal") +
    rot(304, 34, 135, 26, "fundo externo convexo") + rot(304, 74, 135, 58, "cavidade triangular") + rot(304, 114, 78, 52, "óstios tubários (cornos)") + rot(304, 154, 135, 140, "orifício interno") + rot(304, 194, 135, 190, "canal cervical") +
    t(304, 226, "Cavidade e fundo no mesmo plano.", { tam: 11.5, cor: K.fraco }),
    "Plano coronal reconstruído pelo 3D: só ele mostra, juntos, o formato da cavidade e o contorno externo do fundo.");

  C("2026-12-07", "40 min", `
${lead("Antes de reconhecer doenças, é preciso saber <b>obter</b> e <b>ler</b> uma boa imagem da pelve. Hoje você vai entender por que existem duas vias de exame, como se orientar na tela, como o útero se posiciona e se mede, e por onde passam os vasos. São conceitos simples, mas que caem em quase toda prova e sustentam o resto do curso.")}

<h3>1. Duas vias de exame: por que uma não basta</h3>
<p>O ultrassom precisa de um caminho livre até o órgão — a <b>janela acústica</b>. Na pelve, o grande inimigo é o <b>gás das alças intestinais</b>: o ar reflete quase todo o som (lembre da semana 1: diferença enorme de impedância), formando sombra e escondendo o que está atrás.</p>
${F_JANELA}
<h4>Via transabdominal (TA)</h4>
<p>Feita com o transdutor convexo sobre o abdome inferior, com a <b>bexiga cheia</b>. A bexiga cheia funciona como uma "janela de água": empurra as alças para cima e, como a urina não tem gás nem estruturas, deixa o som passar quase sem perder energia. Usa <b>baixa frequência (2–6 MHz)</b> porque o útero está longe do transdutor — e frequência baixa penetra mais.</p>
<p><b>Quando é melhor:</b> visão panorâmica, útero grande (miomatoso), massas que sobem para o abdome, crianças e mulheres virgens.</p>
<h4>Via transvaginal (TV)</h4>
<p>O transdutor endocavitário fica a poucos centímetros do útero e dos ovários, com a <b>bexiga vazia</b> (bexiga cheia, aqui, só atrapalha: empurra o útero para longe). Como a distância é curta, dá para usar <b>frequência alta (5–9 MHz)</b> — e frequência alta significa <b>melhor resolução</b>.</p>
<p><b>Quando é melhor:</b> endométrio, ovários, folículos, Doppler, gestação inicial, detalhes finos. <b>Limite:</b> o campo de visão é pequeno — uma massa que sobe ao abdome pode "fugir" do campo.</p>
${exemplo("Exemplo prático", "Mulher com útero miomatoso de 16 cm. Pela TV você vê só um pedaço do útero. Comece pela <b>via abdominal</b> para ver o tamanho e a posição de todos os nódulos; depois use a TV para o endométrio e os ovários. <b>As vias se complementam.</b>")}

<h3>2. Como se orientar na tela</h3>
<p>Na TV, o transdutor fica no <b>topo da imagem</b>: o que está em cima está perto da vagina; o que está embaixo está mais profundo. No corte sagital, a convenção mais usada coloca o lado <b>anterior (bexiga) à esquerda</b> da tela. Sempre confirme pelo marcador do transdutor — e procure a bexiga como referência.</p>
${F_ORIENT}
<p>Faça sempre os <b>dois cortes</b>: o <b>sagital</b> (de colo a fundo, para medir comprimento e AP e ver o endométrio inteiro) e o <b>transversal</b> (girando o transdutor 90°, varrendo de um corno ao outro). No transversal, a convenção coloca a <b>direita da paciente à esquerda da tela</b>.</p>
${pense("Na TV sagital, uma imagem anecoica arredondada aparece no canto superior esquerdo, à frente do útero. O que é, provavelmente?", "A <b>bexiga</b> (mesmo vazia, guarda um pouco de urina). Ela marca o lado anterior.")}

<h3>3. Posição do útero: versão e flexão</h3>
<p>Duas palavras descrevem a posição, e a prova gosta de confundi-las:</p>
<ul>
<li><b>Versão</b>: o ângulo entre o <b>colo e a vagina</b>. "Anteversão" = o colo aponta para a frente.</li>
<li><b>Flexão</b>: o ângulo entre o <b>corpo e o colo</b>. "Anteflexão" = o corpo se dobra para a frente, sobre a bexiga.</li>
</ul>
${F_POSICAO}
<p>A posição mais comum é a <b>anteversoflexão (AVF)</b>. A <b>retroversoflexão (RVF)</b>, com o fundo voltado para o sacro, é uma variação normal em muitas mulheres — mas, se o útero estiver <b>fixo</b> para trás (não se move com o transdutor), pense em aderências por endometriose. Útero "em posição intermediária" fica alinhado com o feixe, e o fundo aparece mais distante e menos nítido.</p>
${pense("Na TV sagital, o fundo uterino aponta para o lado oposto ao da bexiga, em direção ao sacro. Qual é a posição?", "Retroversão (ou retroversoflexão). Na anteversão, o fundo aponta para a bexiga.")}

<h3>4. Como medir o útero (e calcular o volume)</h3>
${F_MEDIDAS}
<ul>
<li><b>Comprimento</b>: no corte sagital, do fundo ao orifício externo do colo (alguns serviços medem corpo e colo separadamente).</li>
<li><b>Diâmetro anteroposterior (AP)</b>: no mesmo corte sagital, perpendicular ao comprimento, na parte mais espessa.</li>
<li><b>Largura (transverso)</b>: no corte transversal, na altura dos cornos.</li>
</ul>
${F_MEDUS}
<p>O <b>volume</b> é estimado como o de uma elipse: <b>C × L × AP × 0,523</b>. O número 0,523 é π/6 — a fração do "paralelepípedo" que uma elipse ocupa.</p>
${exemplo("Faça a conta", "Útero de 8 × 5 × 4 cm → 8 × 5 × 4 = 160 → 160 × 0,523 = <b>≈ 84 cm³</b>. Um útero adulto de nulípara costuma ter algo entre 50 e 90 cm³; multíparas têm úteros maiores.")}
<p>O tamanho normal varia com a <b>idade</b>, a <b>paridade</b> (quem teve filhos tem útero maior) e a fase hormonal. Por isso, comparar com exames anteriores é mais útil que decorar números.</p>

<h3>5. A relação corpo/colo conta a "idade hormonal" do útero</h3>
${F_IDADE}
<p>O corpo uterino cresce com o estrogênio. Antes da puberdade, sem estrogênio, o <b>colo é igual ou maior que o corpo</b> (útero tubular, relação ≈ 1:1). Depois da puberdade, o corpo cresce e fica <b>2 a 3 vezes maior que o colo</b> (formato de pera). Na pós-menopausa, todo o útero atrofia.</p>
<p>Isso tem uso prático: numa menina de 6 anos com corpo uterino maior que o colo e endométrio visível, há estímulo estrogênico — pense em <b>puberdade precoce</b>. Exceção: a recém-nascida, que ainda tem útero estimulado pelos hormônios maternos por algumas semanas.</p>

<h3>6. Compartimentos da pelve</h3>
${F_COMPART}
<p>A pelve feminina é dividida em três compartimentos, e essa divisão volta forte na endometriose (semana 6):</p>
<ul>
<li><b>Anterior</b>: bexiga e espaço vesicouterino.</li>
<li><b>Médio</b>: útero, ovários e tubas.</li>
<li><b>Posterior</b>: fundo de saco de Douglas, ligamentos uterossacros, septo retovaginal, reto e retossigmoide.</li>
</ul>
${caixa("prova", "Na prova (2022)", "Alternativa errada: “útero e bexiga localizam-se no compartimento médio”. A bexiga é <b>anterior</b>. Também caiu que a relação corpo/colo muda com a puberdade.")}

<h3>7. Vascularização: o caminho do sangue</h3>
${F_VASOS}
<p>A <b>artéria uterina</b> nasce da ilíaca interna, chega ao útero na altura do <b>istmo</b> e, no caminho, <b>cruza por cima do ureter</b>, a cerca de 1,5–2 cm do colo. O mnemônico clássico: <i>"a água passa debaixo da ponte"</i> (água = ureter; ponte = artéria). Isso importa na cirurgia (risco de lesar o ureter) e cai na prova.</p>
<p>Dentro do útero, os ramos seguem uma ordem fixa, de fora para dentro:</p>
<ol>
<li><b>Arqueadas</b> — correm em círculo no terço externo do miométrio;</li>
<li><b>Radiais</b> — atravessam o miométrio em direção à cavidade;</li>
<li><b>Basais e espiraladas</b> — irrigam o endométrio (as espiraladas são as que mudam com o ciclo).</li>
</ol>
<p>Duas armadilhas de imagem:</p>
<ul>
<li><b>Veias arqueadas dilatadas</b> no terço externo aparecem como pequenas áreas anecoicas — ao Doppler, há fluxo. Não são cistos nem adenomiose.</li>
<li><b>Artérias arqueadas calcificadas</b> (pontos/linhas brilhantes na periferia) em idosas e diabéticas = aterosclerose, sem importância clínica.</li>
</ul>
${F_ARQ}
${caixa("cuidado", "Não confunda", "Imagem anecoica no <b>terço externo</b> do miométrio: ligue o Doppler antes de chamá-la de cisto. Vasos enchem de cor; cistos de adenomiose ficam no terço <b>interno</b>, perto do endométrio, e não têm fluxo.")}

<h3>8. O 3D coronal</h3>
<p>O útero é visto, na rotina, em cortes sagitais e transversais. O <b>plano coronal</b> (como se olhássemos o útero de frente, cortado ao meio entre parede anterior e posterior) quase nunca é obtido em 2D, mas o ultrassom <b>3D</b> reconstrói esse plano a partir de um volume.</p>
${F_CORONAL}
<p>É o único plano que mostra <b>ao mesmo tempo a cavidade e o contorno externo do fundo</b>. Por isso é essencial para:</p>
<ul>
<li><b>Malformações müllerianas</b>: no septado, o fundo externo é convexo e a cavidade está dividida; no bicorno, o próprio fundo tem uma reentrância (semana 7);</li>
<li><b>Posição do DIU</b>: braços abertos na parte alta da cavidade (semana 6);</li>
<li><b>Miomas que tocam a cavidade</b> (classificação FIGO, aula de 09/12) e a <b>zona juncional</b> na adenomiose (10/12).</li>
</ul>
<p>Na prática, adquire-se um volume no corte sagital e o aparelho reconstrói o coronal. Um útero bem centrado e sem movimento durante a aquisição dá a melhor imagem.</p>

${pense("Por que a via transvaginal mostra melhor o endométrio do que a abdominal?", "Porque o transdutor fica perto do útero, permitindo frequência alta (mais resolução), e não há alças nem parede abdominal no caminho do som.")}
${pense("Útero de 7 × 4 × 3 cm: qual o volume aproximado?", "7 × 4 × 3 = 84; 84 × 0,523 ≈ <b>44 cm³</b>.")}
${resumo([
  "TA: bexiga cheia (janela), baixa frequência, visão panorâmica. TV: bexiga vazia, alta frequência, melhor resolução, campo pequeno.",
  "Versão = colo × vagina; flexão = corpo × colo. AVF é o mais comum; RVF fixa sugere aderências.",
  "Volume = C × L × AP × 0,523.",
  "Corpo/colo: pré-púbere ≈ 1:1; adulta 2–3:1; pós-menopausa: atrofia.",
  "Bexiga = compartimento anterior; útero/anexos = médio; Douglas/reto = posterior.",
  "Uterina cruza por cima do ureter; arqueadas → radiais → espiraladas. Veias arqueadas dilatadas são normais.",
  "3D coronal: cavidade + contorno externo do fundo no mesmo plano."
])}
<p class="ref muted small">Leitura: Rumack, <i>Diagnostic Ultrasound</i> (ginecologia — anatomia e técnica); Ceccato & Brock, <i>Ultrassonografia Ginecológica e Obstétrica</i> (2024).</p>`);

  /* ======================================================================
     08/12 — MUSA: a linguagem do miométrio
     ====================================================================== */
  /* vaso tortuoso curto (cor por cima do cinza pontilhado) */
  const vasoC = (x, y, a, n, cor, w = 2.2) => { let d = `M${x} ${y}`; for (let k = 0; k < n; k++) { a += (k % 2 ? .7 : -.7); x += 5 * Math.cos(a); y += 5 * Math.sin(a); d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; } return `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`; };
  const VERM = "#e0362c", AZUL = "#2f6fe0";
  const quadroCor = (x, n, rot_) => `<g transform="translate(${x} 34)"><rect width="110" height="110" rx="8" fill="#000"/><rect x="4" y="4" width="102" height="102" rx="5" fill="#5c5c5c"/>` + circ(55, 55, 31, "#858585") + circ(55, 55, 29, "#444") +
    [[], [[40, 30, .3, 2, VERM]], [[30, 40, .1, 3, VERM], [80, 46, 2.6, 3, AZUL], [58, 84, -1.4, 2, VERM]],
     [[28, 42, .1, 4, VERM], [82, 40, 2.8, 4, AZUL], [56, 86, -1.5, 4, VERM], [50, 50, .8, 4, AZUL], [64, 62, 3.6, 4, VERM], [40, 66, -.4, 3, AZUL], [70, 30, 1.9, 4, VERM]]][n - 1].map(([a, b, c, d, e]) => vasoC(a, b, c, d, e)).join("") +
    `</g>` + t(x + 55, 166, "escore " + n, { ali: "middle", neg: true }) + t(x + 55, 182, rot_, { ali: "middle", tam: 11, cor: K.fraco });
  const F_ESCORE = fig(520, 200, t(14, 22, "Escore de cor (subjetivo): quanto fluxo a lesão tem", { neg: true, tam: 12 }) +
    quadroCor(14, 1, "sem fluxo") + quadroCor(140, 2, "mínimo") + quadroCor(266, 3, "moderado") + quadroCor(392, 4, "abundante"),
    "O mesmo escore é usado no IOTA/O-RADS para os ovários. É uma impressão visual, com o Doppler ajustado para fluxo lento.");
  const sombra = (x1, x2, y, fim = 170, op = .85) => `<path d="M${x1} ${y} L${x1 - 3} ${fim} L${x2 + 3} ${fim} L${x2} ${y}Z" fill="#000" opacity="${op}"/>`;
  const telaS = (x, titulo, inner) => tela(x, 14, 160, 170, `<rect x="4" y="4" width="152" height="162" rx="4" fill="#5c5c5c"/>` + inner, titulo);
  const F_SOMBRAS = fig(540, 222,
    telaS(14, "sombras de borda", `<path d="M44 76 L41 170 L50 170 L50 76Z M116 76 L119 170 L110 170 L110 76Z" fill="#000" opacity=".85"/>` + circ(80, 70, 36, "#8a8a8a") + circ(80, 70, 34, "#424242") + [9, 17, 25].map((r, k) => `<path d="M${80 - r} 72 a${r} ${r * .9} 0 0 1 ${2 * r} 0" stroke="${k % 2 ? "#2a2a2a" : "#6c6c6c"}" stroke-width="2.5" fill="none"/>`).join("")) +
    telaS(190, "sombras internas", circ(80, 70, 36, "#424242") + `<path d="M60 64 L57 170 L72 170 L70 66Z M88 76 L86 170 L100 170 L98 78Z" fill="#000" opacity=".8"/>` + elip(65, 60, 7, 4, "#efefef") + elip(93, 72, 6, 4, "#efefef")) +
    telaS(366, "sombras em leque", `<path d="M8 30 Q80 18 152 30 L152 42 Q80 32 8 42Z" fill="#b8b8b8"/>` +
      Array.from({ length: 10 }, (_, k) => { const x = 22 + k * 13, b = 80 + (x - 80) * 1.5; return `<path d="M${x - 1.5} 48 L${b - 3} 170 L${b + 3} 170 L${x + 1.5} 48Z" fill="#000" opacity=".8"/>`; }).join("")) +
    t(94, 206, "a cápsula curva desvia o som", { ali: "middle", tam: 11, cor: K.fraco }) + t(270, 206, "calcificação/fibrose interna", { ali: "middle", tam: 11, cor: K.fraco }) + t(446, 206, "faixas finas, sem nódulo", { ali: "middle", tam: 11, cor: K.fraco }),
    "Os três tipos de sombra do MUSA. As duas primeiras nascem de um nódulo (mioma); o leque nasce da parede inteira, sem nódulo (adenomiose).");
  const F_ZJ = par(
    fig(260, 170, `<path d="M20 85 C20 30 240 30 240 85 C240 140 20 140 20 85Z" fill="${K.mio}"/>` + `<path d="M50 85 C50 55 210 55 210 85 C210 115 50 115 50 85Z" fill="#7d5a54" opacity=".55"/>` + `<path d="M62 85 C62 64 198 64 198 85 C198 106 62 106 62 85Z" fill="${K.endo}"/>` +
      rot(150, 22, 130, 38, "miométrio externo") + rot(150, 160, 120, 110, "zona juncional") + rot(40, 160, 110, 90, "endométrio"), "Normal: halo fino, regular e contínuo."),
    fig(260, 170, `<path d="M20 85 C20 30 240 30 240 85 C240 140 20 140 20 85Z" fill="${K.mio}"/>` + `<path d="M50 85 C60 50 90 70 110 54 C140 66 170 46 210 85 C190 110 160 126 130 112 C100 130 70 110 50 85Z" fill="#7d5a54" opacity=".55"/>` + `<path d="M62 85 C62 64 198 64 198 85 C198 106 62 106 62 85Z" fill="${K.endo}"/>` +
      `<path d="M150 64 L150 50" stroke="${K.endo}" stroke-width="6"/>` + rot(150, 24, 150, 52, "interrompida") + rot(30, 160, 90, 112, "espessa e irregular"), "Adenomiose: halo irregular, espesso ou interrompido.")
  );
  const F_MIOxADENO = par(
    fig(260, 190, `<path d="M20 95 C20 30 240 30 240 95 C240 160 20 160 20 95Z" fill="${K.mio}"/>` + circ(130, 95, 44, K.mioma, `stroke="#fff" stroke-width="2.5"`) +
      `<path d="M86 95 a44 44 0 0 1 88 0 M90 112 a44 44 0 0 0 80 0" stroke="${K.art}" stroke-width="3" fill="none"/>` + t(130, 99, "mioma", { ali: "middle", cor: "#fff", neg: true }) +
      t(130, 180, "borda nítida · vasos em volta", { ali: "middle", tam: 12, neg: true }), "Empurra o tecido e cria uma pseudocápsula com vasos ao redor (circunferencial)."),
    fig(260, 190, `<path d="M20 95 C20 30 240 30 240 95 C240 160 20 160 20 95Z" fill="${K.mio}"/>` + `<ellipse cx="130" cy="95" rx="80" ry="46" fill="${K.mio2}" opacity=".7"/>` +
      [70, 105, 140, 175].map(x => `<line x1="${x}" y1="52" x2="${x + 6}" y2="140" stroke="${K.art}" stroke-width="3"/>`).join("") + circ(100, 80, 5, "#3a2a28") + circ(158, 108, 4, "#3a2a28") +
      t(130, 180, "borda mal definida · vasos atravessam", { ali: "middle", tam: 12, neg: true }), "Infiltra o músculo sem cápsula: os vasos normais seguem passando por dentro (translesional).")
  );
  const F_MAUS = fig(540, 236,
    tela(14, 14, 250, 180, A.setor(125, -12, 210, .75) + usUtero(30, 92, .78) +
      `<path d="M124 64 L120 180 L132 180 L132 64Z M176 64 L180 180 L168 180 L168 64Z" fill="#000" opacity=".8"/>` + circ(150, 60, 27, "#8a8a8a") + circ(150, 60, 25, "#424242") +
      [7, 13, 19].map((r, k) => `<path d="M${150 - r} 62 a${r} ${r * .9} 0 0 1 ${2 * r} 0" stroke="${k % 2 ? "#2a2a2a" : "#6c6c6c"}" stroke-width="2.5" fill="none"/>`).join("") +
      `<path d="M122 56 A29 29 0 0 1 172 42" stroke="${VERM}" stroke-width="3" fill="none"/><path d="M179 64 A29 29 0 0 1 154 89" stroke="${AZUL}" stroke-width="3" fill="none"/>`, "mioma") +
    tela(276, 14, 250, 180, A.setor(125, -12, 210, .75) + usUtero(30, 80, .78, { mio: "#666" }) +
      `<path d="M64 98 Q100 92 140 98 Q180 92 214 100 Q206 132 140 134 Q80 134 64 98Z" fill="#484848"/>` +
      [[90, 108, 1], [120, 118], [150, 106, 1], [176, 116], [104, 122], [164, 124, 1], [134, 104]].map(([x, y, c]) => c ? circ(x, y, 3.8, "#060606") : elip(x, y, 4.4, 2.6, "#e4e4e4")).join("") +
      Array.from({ length: 8 }, (_, k) => { const x = 80 + k * 17; return `<path d="M${x - 1} 104 L${x - 3} 180 L${x + 3} 180 L${x + 1} 104Z" fill="#000" opacity=".55"/>`; }).join("") +
      [96, 132, 168].map(x => `<path d="M${x} 84 Q${x + 4} 110 ${x} 138" stroke="${VERM}" stroke-width="2.4" fill="none"/>`).join(""), "adenomiose (parede posterior)") +
    t(139, 210, "bem definido · sombras de borda", { ali: "middle", tam: 11, cor: K.verde, neg: true }) + t(139, 224, "vasos em volta", { ali: "middle", tam: 11, cor: K.verde, neg: true }) +
    t(401, 210, "mal definida · cistos e ilhas · leque", { ali: "middle", tam: 11, cor: K.alerta, neg: true }) + t(401, 224, "vasos atravessam", { ali: "middle", tam: 11, cor: K.alerta, neg: true }),
    "Como fica na tela. Mioma: nódulo redondo com halo, redemoinho interno, sombras nas bordas e vasos contornando. Adenomiose: parede posterior espessa, sem limite nítido, com cistos, ilhas, sombras em leque e vasos que a cruzam.");
  const F_PAREDES = fig(520, 170, utero(150, 85, .9) + cota(276, 40, 276, 78, "") + cota(276, 92, 276, 132, "") + t(286, 62, "anterior 14 mm", { tam: 12, cor: K.verde, neg: true }) + t(286, 116, "posterior 26 mm", { tam: 12, cor: K.alerta, neg: true }) +
    t(20, 22, "Paredes assimétricas: meça anterior e posterior no sagital", { neg: true, tam: 12 }), "Assimetria sem nódulo definido é um sinal indireto de adenomiose.");

  C("2026-12-08", "40 min", `
${lead("Imagine dez ultrassonografistas descrevendo o mesmo útero com palavras diferentes: um diz \"heterogêneo\", outro \"com nódulos\", outro \"aspecto de adenomiose\". Ninguém consegue comparar exames nem fazer pesquisa assim. O <b>MUSA</b> resolveu isso: é um <b>dicionário padronizado</b> para descrever o miométrio. Hoje você aprende o que cada termo significa e por que ele aparece no ultrassom.")}

<h3>1. O que é o MUSA (e o que ele não é)</h3>
<p><b>MUSA</b> = <i>Morphological Uterus Sonographic Assessment</i>, consenso internacional publicado por Van den Bosch e colaboradores (UOG 2015) e revisado para adenomiose em 2022. Ele define <b>termos e definições</b> — não dá diagnóstico automático nem escore de risco. O diagnóstico vem da interpretação dos achados descritos.</p>
${caixa("dica", "Os 4 consensos do edital (guarde a dupla órgão–consenso)", "<b>MUSA</b> = miométrio · <b>IETA</b> = endométrio · <b>IOTA</b> (e O-RADS) = ovários/anexos · <b>IDEA</b> = endometriose profunda.")}

<h3>2. O útero como um todo</h3>
<p>Primeiro descreva o órgão: as <b>três medidas</b>, o <b>contorno</b> (regular ou lobulado) e se as <b>paredes são simétricas</b>. Para isso, meça a espessura da parede anterior e da posterior no corte sagital.</p>
${F_PAREDES}
<p>Por que isso importa? Um mioma deforma o contorno onde ele cresce; a adenomiose, que infiltra difusamente, deixa o útero <b>globoso</b> (arredondado), com uma parede mais grossa que a outra, mas <b>de contorno regular</b>.</p>

<h3>3. Descrevendo uma lesão</h3>
<p>Para cada lesão, o MUSA pede:</p>
<ul>
<li><b>Bem ou mal definida</b> — dá para traçar a borda inteira? Isso separa, logo de saída, a maioria dos miomas (bem definidos) da adenomiose (mal definida).</li>
<li><b>Número e localização</b> (anterior, posterior, fundo, lateral) e <b>sítio FIGO</b> (aula de amanhã).</li>
<li><b>Tamanho</b>: três diâmetros.</li>
<li><b>Ecogenicidade</b>: uniforme (hipo, iso ou hiperecogênica em relação ao miométrio) ou não uniforme (mista, com áreas císticas ou ecogênicas).</li>
<li><b>Sombras</b>, <b>cistos</b>, <b>ilhas hiperecogênicas</b>, <b>linhas e brotos subendometriais</b>.</li>
<li><b>Vascularização</b>: padrão e escore de cor.</li>
</ul>
<p>Duas definições que a prova cobra:</p>
<ul>
<li><b>Bem definida</b>: dá para traçar a borda em toda a volta. Pense num nódulo que "salta" do fundo. <b>Mal definida</b>: a lesão se mistura ao músculo, e duas pessoas traçariam a borda em lugares diferentes.</li>
<li><b>Ecogenicidade</b> é sempre comparada ao miométrio vizinho: hipoecogênica (mais escura), isoecogênica (igual) ou hiperecogênica (mais clara). "Não uniforme" quer dizer que há mais de um tom dentro da lesão, como cistos, calcificações ou áreas mistas.</li>
</ul>
${pense("Um nódulo tem a mesma ecogenicidade do miométrio, mas é cercado por sombras de borda e por um anel de vasos. Ele é bem ou mal definido?", "<b>Bem definido</b>. Mesmo isoecogênico, a borda é marcada pelas sombras e pelos vasos em volta, o que favorece mioma.")}

<h3>4. As sombras: por que aparecem</h3>
${F_SOMBRAS}
<ul>
<li><b>Sombras de borda</b>: o mioma tem uma superfície curva e lisa. Quando o feixe bate tangente a essa curva, ele sofre <b>refração</b> e se desvia — atrás das bordas laterais surge uma faixa escura. É típico de nódulo bem delimitado (mioma).</li>
<li><b>Sombras internas</b>: nascem de <b>calcificações</b> ou fibrose densa dentro da lesão, que refletem e atenuam o som. Comuns em miomas antigos.</li>
<li><b>Sombras em leque</b> (<i>fan-shaped</i>, "persiana"): várias faixas finas, escuras e paralelas, alternadas com faixas claras. Correspondem à mistura de músculo hipertrofiado com focos de endométrio — típicas da <b>adenomiose</b>.</li>
</ul>

<h3>5. A zona juncional</h3>
<p>Entre o endométrio e o miométrio "comum" existe uma camada interna do miométrio, mais compacta, que aparece como um <b>halo hipoecoico</b> fino ao redor do endométrio: é a <b>zona juncional (ZJ)</b>. Ela é a fronteira por onde o endométrio invade o músculo na adenomiose.</p>
${F_ZJ}
<p>Descreve-se a ZJ como <b>regular</b>, <b>irregular</b>, <b>interrompida</b> ou <b>não visível</b>. Ela é vista melhor no <b>3D coronal</b>. ZJ irregular ou interrompida são sinais de adenomiose.</p>

<h3>6. Vascularização: padrão e escore de cor</h3>
<p>Com o Doppler colorido (ou power), descrevemos duas coisas:</p>
<ol>
<li><b>Padrão</b>: <b>circunferencial</b> (vasos contornando a lesão), <b>translesional</b> (vasos atravessando a lesão como se ela não estivesse lá), intralesional ou ausente.</li>
<li><b>Escore de cor</b>, de 1 a 4, uma impressão de <b>quanto</b> fluxo existe:</li>
</ol>
${F_ESCORE}
<p>Para o escore ser confiável, o aparelho precisa estar ajustado para <b>fluxo lento</b> (escala baixa, filtro baixo, ganho logo abaixo do ruído). Um Doppler mal ajustado faz qualquer lesão parecer "sem fluxo".</p>

<h3>7. Mioma × adenomiose: a lógica por trás das diferenças</h3>
<p>Entender a <b>biologia</b> torna desnecessário decorar a tabela:</p>
<ul>
<li>O <b>mioma</b> é um tumor benigno de músculo liso que cresce como uma bola. Ao crescer, <b>empurra</b> o miométrio ao redor, que se comprime e forma uma <b>pseudocápsula</b> por onde correm os vasos. Resultado: borda nítida, sombras de borda e <b>vasos circunferenciais</b>.</li>
<li>A <b>adenomiose</b> é endométrio <b>dentro</b> do músculo. Ele infiltra, sem cápsula, e o músculo ao redor engrossa. Os vasos normais do miométrio continuam passando por ali. Resultado: borda mal definida, sombras em leque, cistos, e <b>vasos translesionais</b>.</li>
</ul>
${F_MIOxADENO}
${F_MAUS}
<table><tr><th></th><th>Mioma</th><th>Adenomiose</th></tr>
<tr><td>Borda</td><td><b>bem definida</b></td><td><b>mal definida</b></td></tr>
<tr><td>Contorno do útero</td><td>pode ficar lobulado</td><td>globoso, mas regular</td></tr>
<tr><td>Sombras</td><td>de borda e internas</td><td>em leque</td></tr>
<tr><td>Vasos</td><td>circunferenciais</td><td>translesionais</td></tr>
<tr><td>Outros</td><td>calcificações, degenerações</td><td>cistos, ilhas hiperecogênicas, linhas/brotos, ZJ irregular</td></tr></table>
${exemplo("Exemplo de descrição pelo MUSA", "“Útero em AVF, 9,2 × 5,8 × 6,1 cm, contorno lobulado, paredes simétricas. Nódulo bem definido na parede anterior, intramural (FIGO 4), 3,2 × 2,9 × 3,0 cm, hipoecogênico uniforme, com sombras de borda, vascularização circunferencial, escore de cor 2. Zona juncional regular.” Repare: cada palavra corresponde a um termo definido.")}
${caixa("prova", "Na prova", "2022: “o padrão vascular do adenomioma é periférico” — <b>errado</b> (periférico/circunferencial é do mioma). 2018: “o diferencial mioma × adenomioma é feito pela localização e ecogenicidade” — <b>errado</b> (é pela borda e pelo padrão vascular).")}
${pense("Um nódulo tem vasos que o atravessam de ponta a ponta e borda difícil de traçar. Mioma ou adenomioma?", "Adenomioma (adenomiose focal): borda mal definida e vascularização translesional.")}
${pense("Por que o Doppler mal ajustado pode levar a erro no escore de cor?", "Com escala (PRF) e filtro altos, fluxos lentos não aparecem; a lesão parece ter menos vasos do que tem e recebe escore baixo indevidamente.")}
${resumo([
  "MUSA é um vocabulário padronizado do miométrio, não um escore de risco.",
  "Descreva útero (medidas, contorno, simetria das paredes), lesões (definição, local, FIGO, tamanho, ecogenicidade, sombras, cistos) e vascularização.",
  "Sombras de borda = refração na cápsula (mioma); internas = calcificação; em leque = adenomiose.",
  "Zona juncional = halo hipoecoico interno; irregular/interrompida sugere adenomiose.",
  "Padrão vascular: circunferencial (mioma) × translesional (adenomiose); escore de cor 1–4.",
])}
<p class="ref muted small">Leitura: Van den Bosch et al., MUSA, UOG 2015;46:284-98 (as figuras do artigo são excelentes); Harmsen et al., UOG 2022;60:118-31.</p>`);

  /* ======================================================================
     09/12 — Miomas: classificação FIGO, degenerações e clínica
     ====================================================================== */
  const nod = (x, y, r, n, o = {}) => circ(x, y, r, o.cor || K.mioma, `stroke="#fff" stroke-width="2"`) + t(x, y + 5, n, { ali: "middle", neg: true, cor: "#fff", tam: o.tam || 13 });
  const F_FIGO = fig(540, 300,
    /* útero em corte coronal: corpo + cavidade triangular + colo */
    `<path d="M120 60 C120 20 420 20 420 60 L410 190 C400 240 330 250 300 250 L300 290 L240 290 L240 250 C210 250 140 240 130 190Z" fill="${K.mio}"/>` +
    `<path d="M190 70 L350 70 L290 200 L250 200Z" fill="${K.endo}" stroke="${K.mio2}"/>` + `<line x1="270" y1="200" x2="270" y2="290" stroke="${K.endoL}" stroke-width="3"/>` +
    /* tipos */
    `<line x1="270" y1="80" x2="270" y2="98" stroke="${K.mioma}" stroke-width="3"/>` + nod(270, 112, 15, "0") +
    nod(222, 96, 18, "1") + nod(328, 118, 18, "2") +
    nod(300, 170, 16, "3") + nod(215, 160, 16, "4") +
    nod(396, 140, 20, "5") + nod(128, 120, 20, "6") +
    `<line x1="230" y1="30" x2="220" y2="12" stroke="${K.mioma}" stroke-width="4"/>` + nod(214, 14, 12, "7", { tam: 11 }) +
    nod(300, 270, 14, "8", { tam: 11 }) +
    circ(372, 66, 24, K.mioma, `stroke="#fff" stroke-width="2"`) + t(372, 70, "2–5", { ali: "middle", neg: true, cor: "#fff", tam: 11 }) +
    /* legenda lateral */
    t(14, 30, "SUBMUCOSOS", { neg: true, cor: K.verde, tam: 11 }) + t(14, 46, "0 pediculado", { tam: 11 }) + t(14, 60, "1 < 50% intramural", { tam: 11 }) + t(14, 74, "2 ≥ 50% intramural", { tam: 11 }) +
    t(14, 100, "OUTROS", { neg: true, cor: K.verde, tam: 11 }) + t(14, 196, "3 toca o endométrio", { tam: 11 }) + t(14, 210, "4 intramural", { tam: 11 }) +
    t(14, 236, "SUBSEROSOS", { neg: true, cor: K.verde, tam: 11 }) + t(14, 250, "5 ≥ 50% intramural", { tam: 11 }) + t(14, 264, "6 < 50% intramural", { tam: 11 }) + t(14, 278, "7 pediculado", { tam: 11 }) +
    t(440, 226, "8 = cervical,", { tam: 11 }) + t(440, 240, "parasita,", { tam: 11 }) + t(440, 254, "lig. largo", { tam: 11 }) + t(440, 40, "2–5 = híbrido:", { tam: 11 }) + t(440, 54, "toca cavidade", { tam: 11 }) + t(440, 68, "e serosa", { tam: 11 }),
    "Classificação FIGO dos miomas (útero em corte coronal).");
  const caixaF = (x, y, w, h, s, cor = K.verde) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="#fff" stroke="${cor}" stroke-width="1.6"/>` + s.split("|").map((l, i, arr) => t(x + w / 2, y + h / 2 + 4 + (i - (arr.length - 1) / 2) * 15, l, { ali: "middle", tam: 12 })).join("");
  const F_FLUXO = fig(540, 300,
    caixaF(170, 12, 200, 40, "O mioma toca o endométrio?") +
    seta(220, 52, 120, 84) + t(150, 70, "sim", { tam: 11, cor: K.verde, neg: true }) + seta(320, 52, 420, 84) + t(378, 70, "não", { tam: 11, cor: K.alerta, neg: true }) +
    caixaF(20, 86, 200, 40, "Quanto dele está DENTRO|da cavidade?") +
    caixaF(320, 86, 200, 40, "Toca a serosa?", K.alerta) +
    caixaF(10, 150, 66, 54, "pediculado|→ 0") + caixaF(84, 150, 66, 54, "> 50%|→ 1") + caixaF(158, 150, 66, 54, "< 50%|→ 2") +
    caixaF(84, 214, 140, 40, "0% (só encosta) → 3") +
    `<path d="M120 126 L43 150 M120 126 L117 150 M120 126 L191 150 M150 126 L154 214" stroke="${K.linha}" stroke-width="1.4"/>` +
    caixaF(300, 150, 70, 40, "não → 4", K.alerta) + `<path d="M420 126 L335 150 M420 126 L455 150" stroke="${K.linha}" stroke-width="1.4"/>` +
    caixaF(400, 150, 130, 40, "sim: quanto FORA?", K.alerta) +
    caixaF(380, 204, 50, 54, "< 50%|→ 5", K.alerta) + caixaF(434, 204, 50, 54, "> 50%|→ 6", K.alerta) + caixaF(488, 204, 46, 54, "pedic.|→ 7", K.alerta) +
    `<path d="M465 190 L405 204 M465 190 L459 204 M465 190 L511 204" stroke="${K.linha}" stroke-width="1.4"/>` +
    t(20, 284, "Fora do corpo uterino (colo, ligamento largo, parasita) → 8.  Toca cavidade E serosa → híbrido (ex.: 2–5).", { tam: 11.5, cor: K.fraco }),
    "Um caminho de perguntas para classificar qualquer mioma.");
  const exFIGO = (x, frac, titulo, tipo) => {
    const r = 30, yb = 95, cy = yb - r + 2 * r * frac; // frac = fração do mioma que fica ACIMA da linha (dentro da cavidade)
    return `<g transform="translate(${x} 20)">` + ret(0, yb, 160, 70, K.mio) + ret(0, 30, 160, yb - 30, K.endo) + `<line x1="0" y1="${yb}" x2="160" y2="${yb}" stroke="${K.mio2}" stroke-width="2"/>` +
      circ(80, yb + r - 2 * r * frac, r, K.mioma, `stroke="#fff" stroke-width="2" opacity=".95"`) +
      t(80, 22, titulo, { ali: "middle", tam: 12, neg: true }) + t(150, 46, "cavidade", { ali: "end", tam: 10, cor: K.fraco }) + t(150, 158, "miométrio", { ali: "end", tam: 10, cor: K.fraco }) +
      t(80, 190, tipo, { ali: "middle", tam: 13, neg: true, cor: K.verde }) + `</g>`;
  };
  const F_EXFIGO = fig(540, 220, exFIGO(15, .7, "70% dentro da cavidade", "30% intramural → tipo 1") + exFIGO(190, .3, "30% dentro da cavidade", "70% intramural → tipo 2") + exFIGO(365, 0, "só encosta no endométrio", "100% intramural → tipo 3"),
    "Treine pelo lado intramural: o que importa é quanto do nódulo está dentro do músculo.");
  const telaMioma = (x, titulo, inner) => tela(x, 16, 124, 150, `<rect x="4" y="4" width="116" height="142" rx="4" fill="#5c5c5c"/>` + inner, titulo);
  const redem = (cx, cy, rs) => rs.map((r, k) => `<path d="M${cx - r} ${cy + 2} a${r} ${r * .9} 0 0 1 ${2 * r} 0" stroke="${k % 2 ? "#2a2a2a" : "#6c6c6c"}" stroke-width="2.2" fill="none"/>`).join("");
  const bordas = (cx, cy, r) => `<path d="M${cx - r - 2} ${cy + 4} L${cx - r - 5} 150 L${cx - r + 5} 150 L${cx - r + 4} ${cy + 4}Z M${cx + r + 2} ${cy + 4} L${cx + r + 5} 150 L${cx + r - 5} 150 L${cx + r - 4} ${cy + 4}Z" fill="#000" opacity=".8"/>`;
  const F_DEGEN = fig(540, 216,
    telaMioma(12, "típico", bordas(62, 74, 32) + circ(62, 74, 34, "#8a8a8a") + circ(62, 74, 32, "#424242") + redem(62, 74, [8, 15, 22, 28])) +
    telaMioma(144, "hialina / cística", bordas(62, 74, 32) + circ(62, 74, 34, "#8a8a8a") + circ(62, 74, 32, "#4e4e4e") + elip(52, 68, 11, 8, "#070707") + elip(74, 86, 8, 6, "#070707") + elip(72, 60, 5, 4, "#070707") + elip(46, 88, 4, 3, "#070707")) +
    telaMioma(276, "vermelha (gestação)", circ(62, 74, 34, "#3a3a3a") + circ(62, 74, 29, "#7a7a7a") + elip(56, 70, 14, 11, "#9a9a9a") + elip(70, 84, 7, 5, "#5a5a5a") + t(62, 138, "sem fluxo central", { ali: "middle", tam: 9, cor: AMAR })) +
    telaMioma(408, "calcificada", `<path d="M28 78 L24 150 L100 150 L96 78Z" fill="#000" opacity=".88"/>` + `<path d="M30 76 A32 32 0 0 1 94 76" stroke="#f2f2f2" stroke-width="6" fill="none"/>`) +
    t(74, 186, "sombras de borda", { ali: "middle", tam: 11, cor: K.fraco }) + t(74, 200, "redemoinho interno", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(206, 186, "espaços anecoicos", { ali: "middle", tam: 11, cor: K.fraco }) + t(206, 200, "de contorno regular", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(338, 186, "halo escuro, centro", { ali: "middle", tam: 11, cor: K.fraco }) + t(338, 200, "heterogêneo; dor local", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(470, 186, "casca brilhante", { ali: "middle", tam: 11, cor: K.fraco }) + t(470, 200, "+ sombra total", { ali: "middle", tam: 11, cor: K.fraco }),
    "Degenerações: o mioma muda de aspecto quando o sangue não acompanha o crescimento. Os espaços da degeneração cística têm contorno regular, ao contrário da necrose do sarcoma.");
  /* FIGO em tela de USG: útero sagital, endométrio claro no meio */
  const figoUS = (x, titulo, inner, tipo) => tela(x, 14, 164, 150, A.setor(82, -20, 180, .8) + `<g transform="matrix(1 0 0 1.3 0 -23.4)">` + usUtero(18, 78, .58) + `</g>` + inner, titulo) + t(x + 82, 186, tipo, { ali: "middle", tam: 12, cor: K.verde, neg: true });
  const nodUS = (cx, cy, r) => circ(cx, cy, r + 2, "#8a8a8a") + circ(cx, cy, r, "#424242") + redem(cx, cy, [r * .35, r * .65].map(v => +v.toFixed(1)));
  const F_FIGOUS = fig(540, 204,
    figoUS(12, "submucoso", `<path d="M56 78 Q90 60 130 78 Q90 96 56 78Z" fill="#c2c2c2"/>` + nodUS(92, 80, 13) + `<path d="M77 92 Q92 100 107 92" stroke="#c2c2c2" stroke-width="2.4" fill="none"/>`, "FIGO 1 ou 2") +
    figoUS(188, "intramural", nodUS(100, 100, 10), "FIGO 4") +
    figoUS(364, "subseroso", nodUS(104, 114, 15), "FIGO 5 ou 6"),
    "Como fica na tela: o nódulo que deforma a cavidade (submucoso), o que fica no meio do músculo sem tocar cavidade nem serosa (4) e o que abaula o contorno externo (subseroso).");
  const F_PONTE = fig(540, 200,
    `<path d="M40 100 C40 40 230 40 230 100 C230 160 40 160 40 100Z" fill="${K.mio}"/>` + elip(135, 100, 50, 14, K.endo) +
    circ(350, 110, 46, K.mioma) + `<path d="M228 92 C260 80 290 86 308 96 M228 110 C262 118 290 120 306 116" stroke="${K.art}" stroke-width="3" fill="none"/>` +
    elip(470, 70, 34, 22, K.ovario) + circ(462, 66, 6, K.foliculo) + circ(478, 74, 5, K.foliculo) +
    rot(250, 40, 266, 88, "ponte vascular útero → massa", { cor: K.art }) + t(350, 116, "mioma 7", { ali: "middle", neg: true, cor: "#fff" }) + t(470, 110, "ovário separado", { ali: "middle", tam: 12 }) + t(135, 170, "útero", { ali: "middle", tam: 12 }),
    "Mioma pediculado (tipo 7) × tumor de ovário: procure os vasos que saem do útero e o ovário normal à parte.");

  C("2026-12-09", "45 min", `
${lead("O mioma é o tumor mais comum da mulher: até 70% das mulheres terão algum até os 50 anos, e a maioria nunca terá sintomas. O que decide se um mioma causa problema não é só o tamanho — é <b>onde</b> ele está. Por isso existe a classificação FIGO, que você vai aprender a aplicar passo a passo. Também veremos por que os miomas mudam de aspecto (degenerações) e o que cada localização provoca.")}

<h3>1. O que é um mioma</h3>
<p>Leiomioma (ou mioma) é um tumor <b>benigno</b> formado por células de músculo liso e muito colágeno. Cresce estimulado pelos hormônios ovarianos — <b>estrogênio e também progesterona</b> — por isso:</p>
<ul>
<li>aparece e cresce durante a vida reprodutiva (menacme);</li>
<li>pode crescer no 1º trimestre da gestação;</li>
<li>tende a <b>regredir na menopausa</b>.</li>
</ul>
<p><b>Fatores de risco</b>: idade (pico entre 40 e 50 anos), mulheres negras (mais cedo, mais numerosos e maiores), nuliparidade, menarca precoce, obesidade e história familiar. A gestação e o uso prolongado de anticoncepcional combinado parecem proteger.</p>
<p>No ultrassom, o mioma típico é um <b>nódulo bem definido</b>, redondo ou oval, hipo ou isoecoico em relação ao miométrio, com <b>sombras de borda</b> e muitas vezes <b>sombras internas</b>, e vasos ao redor (fluxo circunferencial) — os termos MUSA de ontem.</p>

<h3>2. Classificação FIGO: a pergunta é "onde"</h3>
<p>A FIGO (Federação Internacional de Ginecologia e Obstetrícia) numera os miomas de <b>0 a 8</b> conforme a relação com duas superfícies do útero: a <b>cavidade</b> (por dentro) e a <b>serosa</b> (por fora).</p>
${F_FIGO}
<ul>
<li><b>Submucosos (0, 1, 2)</b>: projetam-se para dentro da cavidade. O <b>0</b> é pediculado e fica todo dentro; no <b>1</b>, a maior parte está dentro (menos de 50% no músculo); no <b>2</b>, a maior parte está no músculo (50% ou mais intramural).</li>
<li><b>Intramurais (3, 4)</b>: o <b>3</b> é todo intramural mas <b>encosta</b> no endométrio; o <b>4</b> fica no meio do músculo, sem tocar nem a cavidade nem a serosa.</li>
<li><b>Subserosos (5, 6, 7)</b>: projetam-se para fora. <b>5</b>: a maior parte ainda é intramural (≥ 50%); <b>6</b>: a maior parte está fora (&lt; 50% intramural); <b>7</b>: pediculado, preso por um "cabo".</li>
<li><b>8</b>: fora do corpo uterino — <b>cervical</b>, no ligamento largo ou "parasita" (que se soltou e ganhou irrigação de outro órgão).</li>
<li><b>Híbridos</b>: o mioma que vai da cavidade até a serosa recebe dois números, ligados por hífen. O primeiro descreve a relação com o endométrio; o segundo, com a serosa. Ex.: <b>2–5</b>.</li>
</ul>

<h3>3. Classificando passo a passo</h3>
${F_FLUXO}
<p>O truque é sempre raciocinar pela <b>fração intramural</b> (quanto do nódulo está dentro do músculo):</p>
${F_EXFIGO}
${F_FIGOUS}
${caixa("dica", "Dica de técnica", "Para classificar um submucoso com segurança, a <b>histerossonografia</b> (soro na cavidade) ou o <b>3D coronal</b> mostram exatamente quanto do nódulo se projeta para dentro. Examine na <b>fase proliferativa</b>, quando o endométrio é fino.")}
${exemplo("Três casos", "<ol><li>Nódulo de 2 cm com 80% dentro da cavidade e base larga → 20% intramural → <b>tipo 1</b>.</li><li>Nódulo de 4 cm que abaula a serosa, com 60% fora do contorno uterino → 40% intramural → <b>tipo 6</b>.</li><li>Nódulo de 6 cm que deforma a cavidade e também abaula a serosa → <b>híbrido</b> (por exemplo, 2–5).</li></ol>")}
${pense("Um mioma tem 30% do volume dentro da cavidade. Qual o tipo?", "<b>Tipo 2</b>: 70% está no músculo (≥ 50% intramural).")}

<h3>4. Por que a localização muda tudo</h3>
<table><tr><th>Tipo</th><th>O que costuma causar</th><th>Por quê</th></tr>
<tr><td>0–2 (submucosos)</td><td><b>sangramento aumentado e infertilidade</b></td><td>deformam a cavidade e o endométrio sobre eles; atrapalham a implantação. Tipos 0–1 são retirados por <b>histeroscopia</b>.</td></tr>
<tr><td>3–4 (intramurais)</td><td>sangramento/infertilidade se grandes</td><td>aumentam a cavidade e alteram a contração do músculo</td></tr>
<tr><td>5–7 (subserosos)</td><td>compressão (bexiga, reto), peso, dor</td><td>crescem para fora; o <b>7</b> pode <b>torcer</b> no pedículo</td></tr>
<tr><td>8 (cervical)</td><td>obstrução do canal, dificuldade no parto</td><td>ocupam o colo</td></tr></table>
${exemplo("Na prática", "Mioma subseroso tipo 6 de 4 cm, em mulher assintomática → <b>controle periódico</b> (gabarito de 2019). Mioma tipo 1 de 2 cm em mulher com sangramento e infertilidade → candidato a <b>histeroscopia</b>.")}

<h3>5. Degenerações: quando o sangue não acompanha</h3>
<p>Um mioma que cresce depressa pode ficar maior do que sua irrigação consegue nutrir. As células do centro sofrem e o tecido se transforma — é a <b>degeneração</b>. Ela muda o aspecto no ultrassom:</p>
${F_DEGEN}
<ul>
<li><b>Hialina — a mais comum.</b> O tecido é substituído por material hialino; o nódulo fica heterogêneo e menos ecogênico em algumas áreas.</li>
<li><b>Cística</b> — evolução da hialina: áreas liquefeitas viram espaços anecoicos.</li>
<li><b>Vermelha (rubra)</b> — infarto hemorrágico, típico da <b>gestação</b> (o mioma cresce rápido com os hormônios). A gestante tem <b>dor aguda localizada sobre o mioma</b>, às vezes febre baixa. Trata-se com analgesia.</li>
<li><b>Calcificação</b> — miomas antigos, sobretudo na pós-menopausa: borda ou focos brilhantes com sombra densa.</li>
<li><b>Lipomatosa</b> — rara: área muito ecogênica de gordura.</li>
</ul>
${pense("Mioma de 6 cm com várias áreas anecoicas arredondadas, de contorno liso, borda nítida, sombras de borda e fluxo periférico. Degeneração ou sarcoma?", "<b>Degeneração cística</b>. Os espaços têm contorno regular e o nódulo mantém borda nítida, sombras e fluxo periférico. Na necrose do sarcoma, os espaços são irregulares, sem sombras, com vasos centrais.")}
${caixa("cuidado", "Não confunda", "Degeneração não é malignização. Um mioma degenerado pode ficar heterogêneo e com áreas císticas, mas isso, sozinho, não significa sarcoma (aula de 11/12).")}

<h3>6. Mioma pediculado ou tumor de ovário?</h3>
<p>O mioma tipo 7 fica ao lado do útero e pode parecer uma massa sólida do ovário. Duas pistas resolvem:</p>
${F_PONTE}
<ol><li>O <b>sinal da ponte vascular</b>: ao Doppler, vasos saem do miométrio e entram na massa.</li>
<li>O <b>ovário do mesmo lado é visto separado e normal</b>.</li></ol>
${caixa("prova", "Na prova", "2022: mioma cervical com componente subseroso = <b>FIGO 8</b>; “categorias 4 e 5 têm relação com infertilidade” (errado); “a degeneração lipomatosa é a mais frequente” (errado — é a hialina); “a progesterona inibe o crescimento” (errado). 2019: mioma FIGO 6 de 4 cm, assintomático → controle periódico.")}
${pense("Gestante de 18 semanas com dor intensa sobre um mioma conhecido, que agora está heterogêneo. Qual a hipótese?", "<b>Degeneração vermelha (rubra)</b> — infarto hemorrágico do mioma na gestação. Conduta: analgesia e observação.")}
${resumo([
  "Mioma = tumor benigno de músculo liso, dependente de estrogênio e progesterona; regride na menopausa.",
  "FIGO: 0–2 submucosos; 3–4 intramurais (3 encosta no endométrio); 5–7 subserosos; 8 cervical/parasita/ligamento largo; híbrido = dois números.",
  "Classifique pela fração intramural: 1 = menos de 50% no músculo; 2 = 50% ou mais.",
  "Submucosos → sangramento e infertilidade; subserosos → compressão; 7 pode torcer.",
  "Degeneração hialina é a mais comum; vermelha é a da gestação (dor); calcificação é da pós-menopausa.",
  "Mioma 7 × massa ovariana: ponte vascular e ovário separado."
])}
<p class="ref muted small">Leitura: Munro et al., FIGO, IJGO 2011 e 2018; Van den Bosch et al., MUSA 2015.</p>`);

  /* ======================================================================
     10/12 — Adenomiose
     ====================================================================== */
  const camadas = (x, titulo, extra, yMio = 140) => `<g transform="translate(${x} 30)"><rect width="160" height="150" rx="6" fill="${K.mio}"/>` + ret(0, 0, 160, 30, K.endo) + ret(0, 30, 160, 16, "#7d5a54", 'opacity=".5"') +
    t(80, 18, "endométrio", { ali: "middle", tam: 10 }) + t(80, 42, "zona juncional", { ali: "middle", tam: 9, cor: "#fff" }) + t(80, yMio, "miométrio externo", { ali: "middle", tam: 10, cor: K.fraco }) + extra + `</g>` + t(x + 80, 200, titulo, { ali: "middle", neg: true, tam: 12 });
  const F_OQUE = fig(540, 215,
    camadas(14, "normal", "") +
    camadas(190, "adenomiose interna", [[40, 64], [70, 80], [110, 70], [130, 96], [60, 100]].map(([x, y]) => elip(x, y, 9, 6, K.endo, `stroke="${K.mio2}"`)).join("") + `<path d="M40 46 L42 58 M110 46 L108 62" stroke="${K.endo}" stroke-width="5"/>`) +
    camadas(366, "adenomiose externa", [[60, 96], [90, 88], [120, 100]].map(([x, y]) => elip(x, y, 9, 6, K.endo, `stroke="${K.mio2}"`)).join("") + `<rect x="40" y="114" width="90" height="12" rx="6" fill="#7d5a54"/>` + t(85, 142, "nódulo de endometriose", { ali: "middle", tam: 9, cor: K.alerta }), 72),
    "Interna: o endométrio invade a partir da zona juncional. Externa: parte da serosa, ligada à endometriose profunda.");
  const ladrilho = (x, y, nome, inner, tipo) => `<g transform="translate(${x} ${y})"><rect width="160" height="92" rx="6" fill="#000"/>${inner}</g>` + t(x + 80, y + 108, nome, { ali: "middle", tam: 11.5, neg: true, cor: tipo === "d" ? K.verde : K.txt });
  const FUND = `<rect x="6" y="6" width="148" height="80" rx="4" fill="#5a5a5a"/><path d="M14 46 Q80 30 146 46 Q80 60 14 46Z" fill="#a8a8a8"/>`;
  /* telas dos sinais indiretos: corte sagital com endométrio (claro) e zona juncional (faixa escura) */
  const MIO_US = "#6a6a6a", ZJ_US = "#121212", END_US = "#b4b4b4";
  const meiaEnd = (x, cx, rx, ry) => Math.abs(x - cx) >= rx ? 0 : ry * Math.sqrt(1 - ((x - cx) / rx) ** 2);
  /* faixa em volta do endométrio: espessura por posição (cima e baixo) */
  const faixa = (cx, cy, rx, ry, gCima, gBaixo) => {
    const xs = []; for (let x = cx - rx - 6; x <= cx + rx + 6; x += 3) xs.push(x);
    const cima = xs.map(x => `${x} ${(cy - meiaEnd(x, cx, rx, ry) - gCima(x) * Math.min(1, (rx + 6 - Math.abs(x - cx)) / 8)).toFixed(1)}`);
    const baixo = xs.slice().reverse().map(x => `${x} ${(cy + meiaEnd(x, cx, rx, ry) + gBaixo(x) * Math.min(1, (rx + 6 - Math.abs(x - cx)) / 8)).toFixed(1)}`);
    return `<path d="M${cima.join(" L")} L${baixo.join(" L")}Z" fill="${ZJ_US}"/>`;
  };
  const endo = (cx, cy, rx, ry) => `<path d="M${cx - rx} ${cy} Q${cx} ${cy - 2 * ry} ${cx + rx} ${cy} Q${cx} ${cy + 2 * ry} ${cx - rx} ${cy}Z" fill="${END_US}"/>`;
  const marca = (x, y, cor = "#ffd54f") => `<path d="M${x - 5} ${y - 9} L${x + 5} ${y - 9} L${x} ${y - 1}Z" fill="${cor}"/>`;
  const CAL = "#7fd3ff", calX = (x, y) => `<path d="M${x - 3} ${y - 3} L${x + 3} ${y + 3} M${x - 3} ${y + 3} L${x + 3} ${y - 3}" stroke="${CAL}" stroke-width="1.4"/>`;
  const medida = (x, y1, y2, s) => calX(x, y1) + calX(x, y2) + `<line x1="${x}" y1="${y1 + 4}" x2="${x}" y2="${y2 - 4}" stroke="${CAL}" stroke-width="1" stroke-dasharray="2 2"/>` + t(x + 6, (y1 + y2) / 2 + 4, s, { cor: CAL, tam: 10, neg: true });
  /* paredes assimétricas: anterior fina, posterior espessa; endométrio empurrado para a frente */
  const ASSIM = `<path d="M8 40 Q14 10 80 9 Q146 10 152 40 Q154 86 80 87 Q6 86 8 40Z" fill="${MIO_US}"/>` +
    faixa(80, 33, 62, 4, () => 3, () => 3) + endo(80, 33, 62, 4) +
    medida(36, 11, 25, "A") + medida(36, 41, 84, "P") + t(150, 82, "P ≫ A", { ali: "end", cor: CAL, tam: 10, neg: true });
  /* ZJ irregular: espessura muda o tempo todo, com digitações para dentro do músculo */
  const ZJ_IRREG = `<rect x="6" y="6" width="148" height="80" rx="4" fill="${MIO_US}"/>` +
    faixa(80, 46, 58, 8, x => 3 + 6 * Math.max(0, Math.sin(x * .13)) + 5 * Math.max(0, Math.sin(x * .29 + 1)) + 4 * Math.max(0, Math.sin(x * .53 + 2)), x => 3 + 6 * Math.max(0, Math.sin(x * .17 + 2)) + 5 * Math.max(0, Math.sin(x * .31 + 4)) + 4 * Math.max(0, Math.sin(x * .59))) +
    endo(80, 46, 58, 8) + t(146, 18, "espessura variável", { ali: "end", cor: "#ffd54f", tam: 9.5 });
  /* ZJ interrompida: faixa fina e regular, mas some em dois trechos (o endométrio encosta no músculo) */
  const gap = (x1, x2, ya, yb) => `<rect x="${x1}" y="${ya}" width="${x2 - x1}" height="${yb - ya}" fill="${MIO_US}"/>`;
  const ZJ_INTERR = `<rect x="6" y="6" width="148" height="80" rx="4" fill="${MIO_US}"/>` +
    faixa(80, 46, 58, 8, () => 5, () => 5) + gap(66, 82, 26, 39) + gap(102, 114, 53, 66) + endo(80, 46, 58, 8) +
    `<path d="M73 40 L71 28 M76 40 L78 30" stroke="${END_US}" stroke-width="2"/>` +
    marca(74, 24) + `<path d="M108 70 L103 79 L113 79Z" fill="#ffd54f"/>`;
  const F_SINAIS = fig(540, 390,
    t(14, 22, "SINAIS DIRETOS (o endométrio ectópico é visto)", { neg: true, cor: K.verde, tam: 12 }) +
    ladrilho(14, 30, "cistos miometriais", FUND + circ(50, 68, 7, "#050505") + circ(110, 24, 6, "#050505") + circ(122, 70, 5, "#050505"), "d") +
    ladrilho(190, 30, "ilhas hiperecogênicas", FUND + elip(44, 70, 10, 6, "#dcdcdc") + elip(118, 22, 9, 6, "#dcdcdc"), "d") +
    ladrilho(366, 30, "linhas e brotos subendom.", FUND + [40, 70, 100, 124].map(x => `<line x1="${x}" y1="40" x2="${x + 3}" y2="22" stroke="#efefef" stroke-width="2.5"/>` + circ(x + 4, 20, 3, "#efefef")).join(""), "d") +
    t(14, 162, "SINAIS INDIRETOS (consequências)", { neg: true, tam: 12 }) +
    ladrilho(14, 170, "útero globoso", `<ellipse cx="80" cy="46" rx="56" ry="39" fill="#5a5a5a"/><path d="M34 46 Q80 34 126 46 Q80 58 34 46Z" fill="#a8a8a8"/><ellipse cx="80" cy="46" rx="70" ry="22" fill="none" stroke="#ffd54f" stroke-width="1.2" stroke-dasharray="4 3"/>` + t(152, 82, "--- normal", { ali: "end", cor: "#ffd54f", tam: 9.5 })) +
    ladrilho(190, 170, "paredes assimétricas", ASSIM) +
    ladrilho(366, 170, "sombras em leque", FUND + Array.from({ length: 9 }, (_, k) => { const x = 36 + k * 11, b = 80 + (x - 80) * 1.6; return `<path d="M${x - 1.5} 52 L${b - 3} 86 L${b + 3} 86 L${x + 1.5} 52Z" fill="#000" opacity=".85"/>`; }).join("")) +
    ladrilho(14, 280, "vasos translesionais", FUND + [50, 80, 110].map(x => `<line x1="${x}" y1="10" x2="${x + 4}" y2="84" stroke="#e0362c" stroke-width="3"/>`).join("")) +
    ladrilho(190, 280, "zona juncional irregular", ZJ_IRREG) +
    ladrilho(366, 280, "zona juncional interrompida", ZJ_INTERR),
    "MUSA revisado (2022): 3 sinais diretos e 6 indiretos. Nas três últimas, a faixa escura em volta do endométrio é a zona juncional: normalmente fina e regular.");
  /* borda irregular (sem cápsula) para os focos de adenomiose */
  const mancha = (cx, cy, rx, ry, s, cor) => `<path d="` + Array.from({ length: 28 }, (_, k) => {
    const a = k / 28 * 2 * Math.PI, f = 1 + .13 * Math.sin(5 * a + s) + .07 * Math.sin(9 * a + 2 * s);
    return (k ? "L" : "M") + (cx + rx * f * Math.cos(a)).toFixed(1) + " " + (cy + ry * f * Math.sin(a)).toFixed(1);
  }).join(" ") + `Z" fill="${cor}"/>`;
  const focos = pts => pts.map(([x, y, c], i) => c ? circ(x, y, 2.6, "#7a5048") : elip(x, y, 2.6 + (i % 2), 1.8, K.endoL)).join("");
  const HIPER = "#a46d63";
  const uteroP = `<ellipse cx="80" cy="66" rx="70" ry="50" fill="${K.mio}"/>`, cavid = `<path d="M24 52 Q80 42 136 52 Q80 62 24 52Z" fill="${K.endo}"/>`;
  /* interna × externa: corte sagital, parede posterior embaixo */
  const AMA = "#ffd54f";
  const lesaoUS = (cx, cy, rx, ry, s, pts) => mancha(cx, cy, rx, ry, s, "#4a4a4a") + pts.map(([x, y, c]) => c ? circ(x, y, 3.3, "#050505") : elip(x, y, 4, 2.6, "#e2e2e2")).join("");
  const telaCamada = (x, inner) => `<g transform="translate(${x} 12)"><rect width="250" height="134" rx="6" fill="#000"/><rect x="4" y="4" width="242" height="126" rx="4" fill="#383838"/>${inner}</g>`;
  const F_CAMADA = fig(540, 230,
    telaCamada(14, `<ellipse cx="125" cy="60" rx="112" ry="46" fill="${MIO_US}"/>` +
      lesaoUS(118, 64, 52, 15, 3, [[86, 62, 1], [104, 70], [122, 60, 1], [140, 70], [150, 62, 1], [96, 72, 1]]) +
      faixa(125, 46, 82, 6, () => 3, x => (x > 66 && x < 172 ? 3 + 6 * Math.max(0, Math.sin(x * .2)) : 3)) + endo(125, 46, 82, 6) +
      `<path d="M104 52 L100 62 M134 52 L137 63" stroke="${END_US}" stroke-width="2"/>` +
      t(240, 128, "lesão encostada na ZJ", { ali: "end", cor: AMA, tam: 10 })) +
    telaCamada(276, `<ellipse cx="125" cy="56" rx="112" ry="44" fill="${MIO_US}"/>` +
      faixa(125, 40, 82, 6, () => 3, () => 3) + endo(125, 40, 82, 6) +
      lesaoUS(125, 86, 44, 12, 5, [[100, 86, 1], [116, 92], [132, 84, 1], [148, 90], [124, 94, 1]]) +
      mancha(125, 114, 40, 11, 1, "#161616") +
      `<line x1="200" y1="58" x2="200" y2="48" stroke="${CAL}" stroke-width="1" stroke-dasharray="2 2"/>` + t(205, 57, "ZJ intacta", { cor: CAL, tam: 9.5 }) +
      t(8, 126, "nódulo profundo", { cor: AMA, tam: 10 }) + `<line x1="80" y1="122" x2="92" y2="114" stroke="${AMA}" stroke-width="1.2"/>`) +
    t(139, 168, "INTERNA", { ali: "middle", neg: true }) + t(139, 186, "nasce da zona juncional,", { ali: "middle", tam: 11, cor: K.fraco }) + t(139, 200, "de dentro para fora", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(401, 168, "EXTERNA", { ali: "middle", neg: true }) + t(401, 186, "nasce da serosa, de fora para dentro;", { ali: "middle", tam: 11, cor: K.fraco }) + t(401, 200, "músculo normal a separa da ZJ", { ali: "middle", tam: 11, cor: K.fraco }),
    "Corte sagital, parede posterior embaixo. À direita, a lesão ocupa o miométrio externo posterior e continua com um nódulo de endometriose profunda atrás do útero; a zona juncional está preservada.");
  const F_PADRAO = fig(540, 250,
    [[14, "difusa", "sem músculo normal em volta", "toda a parede, sem limite", uteroP + `<path d="M11 70 Q30 60 50 66 Q66 58 82 66 Q100 58 116 66 Q134 60 149 70 A70 50 0 0 1 11 70Z" fill="${K.mio2}"/>` + cavid +
        focos([[30, 84], [52, 98, 1], [70, 80], [92, 104], [108, 84, 1], [128, 92], [46, 76], [84, 92, 1], [118, 102], [62, 110]])],
     [190, "focal", "músculo normal em volta", "da maior parte da borda", uteroP + cavid + mancha(58, 90, 26, 16, 1, K.mio2) + focos([[48, 86], [62, 96, 1], [70, 86], [50, 98]])],
     [366, "adenomioma", "focal + anel de músculo", "hipertrofiado: parece nódulo", `<ellipse cx="80" cy="62" rx="72" ry="54" fill="${K.mio}"/>` + `<path d="M24 46 Q80 36 136 46 Q80 54 24 46Z" fill="${K.endo}"/>` +
        elip(80, 98, 42, 28, K.mio) + elip(80, 90, 36, 25, HIPER) + elip(80, 90, 29, 19.5, "none", 'stroke="#8d5a51" stroke-width="1" opacity=".6"') + elip(80, 90, 23, 15, "none", 'stroke="#8d5a51" stroke-width="1" opacity=".6"') +
        mancha(80, 90, 16, 11, 4, K.mio2) + focos([[73, 88], [84, 94, 1], [88, 86], [77, 95]])]].map(([x, n, l1, l2, inner]) =>
      `<g transform="translate(${x} 12)"><rect width="160" height="134" rx="8" fill="#fff" stroke="#e4e0d5"/>${inner}</g>` + t(x + 80, 168, n, { ali: "middle", neg: true }) +
      t(x + 80, 186, l1, { ali: "middle", tam: 10.5, cor: K.fraco }) + t(x + 80, 200, l2, { ali: "middle", tam: 10.5, cor: K.fraco })).join("") +
    `<rect x="14" y="214" width="12" height="12" rx="2" fill="${K.mio}"/>` + t(30, 224, "músculo normal", { tam: 10.5 }) +
    `<rect x="130" y="214" width="12" height="12" rx="2" fill="${K.mio2}"/>` + t(146, 224, "área de adenomiose (cistos, ilhas)", { tam: 10.5 }) +
    `<rect x="346" y="214" width="12" height="12" rx="2" fill="${HIPER}"/>` + t(362, 224, "músculo hipertrofiado", { tam: 10.5 }),
    "A pergunta é o que está em volta da lesão: nada de músculo normal (difusa), músculo normal (focal) ou um anel de músculo engrossado que a transforma num falso nódulo (adenomioma).");

  C("2026-12-10", "45 min", `
${lead("Adenomiose é uma das causas mais frequentes de cólica menstrual forte e sangramento aumentado — e uma das mais subdiagnosticadas. Ela tem uma lógica simples: <b>o endométrio está onde não deveria, dentro do músculo</b>. Se você entender isso, todos os sinais de ultrassom passam a fazer sentido, em vez de serem uma lista para decorar.")}

<h3>1. O que é adenomiose</h3>
<p>Normalmente, o endométrio (a "mucosa" que descama na menstruação) fica restrito à superfície da cavidade. Na adenomiose, <b>glândulas e estroma endometriais aparecem no meio do miométrio</b>, e o músculo ao redor reage engrossando (hipertrofia).</p>
${F_OQUE}
<p>Esses focos de endométrio respondem aos hormônios: <b>crescem e sangram a cada ciclo dentro do músculo</b>. Daí vêm os sintomas:</p>
<ul>
<li><b>Dismenorreia</b> (cólica forte) — sangramento e inflamação presos no músculo, com contrações desorganizadas;</li>
<li><b>Sangramento menstrual aumentado</b> — útero maior, cavidade maior e contração ineficiente;</li>
<li><b>Útero aumentado e doloroso</b> ao toque;</li>
<li>associação com <b>infertilidade</b> e com <b>endometriose</b>.</li>
</ul>
<p>Como depende de hormônios, a adenomiose <b>regride na menopausa</b>.</p>

<h3>2. Os sinais de ultrassom (MUSA 2022)</h3>
<p>O consenso MUSA revisado separa os sinais em dois grupos. Entender a diferença ajuda a julgar a força do diagnóstico:</p>
${F_SINAIS}
<h4>Sinais diretos — você "vê" o endométrio fora do lugar</h4>
<ul>
<li><b>Cistos miometriais</b>: glândulas dilatadas com líquido ou sangue — pequenas imagens anecoicas (ou com ecos) dentro do músculo.</li>
<li><b>Ilhas hiperecogênicas</b>: pequenos focos de endométrio, que é mais ecogênico que o músculo.</li>
<li><b>Linhas e brotos ecogênicos subendometriais</b>: endométrio "escorrendo" para dentro do músculo a partir da base, como raízes.</li>
</ul>
<h4>Sinais indiretos — você vê a consequência</h4>
<ul>
<li><b>Útero globoso</b>: arredondado, em vez de alongado (o anteroposterior cresce mais que o comprimento);</li>
<li><b>Paredes assimétricas</b>: a parede mais acometida (em geral a posterior) fica bem mais grossa que a oposta, e o endométrio é empurrado para o lado mais fino. Meça as duas paredes no mesmo corte;</li>
<li><b>Sombras em leque</b>: faixas finas alternadas, pela mistura de músculo hipertrofiado e focos de endométrio;</li>
<li><b>Vascularização translesional</b>: os vasos atravessam a área (não há cápsula para contornar);</li>
<li><b>Zona juncional irregular</b>: a ZJ é a faixa hipoecogênica fina entre o endométrio e o miométrio, normalmente de espessura regular. Na adenomiose ela fica <b>de espessura variável</b>, com reentrâncias que avançam para dentro do músculo;</li>
<li><b>Zona juncional interrompida</b>: a faixa pode até ser fina, mas <b>some em alguns trechos</b>: ali o endométrio encosta direto no músculo, muitas vezes por onde passa uma linha ou broto. Ambas são mais bem vistas no <b>3D coronal</b>.</li>
</ul>
${caixa("dica", "Para guardar", "<b>3 diretos</b> (cistos, ilhas, linhas/brotos) + <b>6 indiretos</b> (globoso, assimetria, leque, translesional, ZJ irregular, ZJ interrompida). Os diretos são mais específicos; um sinal indireto isolado — só o leque, por exemplo — sustenta pouco o diagnóstico.")}
${pense("Por que um útero com adenomiose costuma ter contorno regular, enquanto o miomatoso fica lobulado?", "Porque a adenomiose infiltra o músculo de modo difuso e engrossa a parede por igual (útero globoso), sem formar uma 'bola' que abaula a superfície, como faz o mioma.")}

<h3>3. Como descrever no laudo</h3>
<ul>
<li><b>Localização</b>: parede anterior, posterior, fundo, laterais.</li>
<li><b>Interna ou externa</b> (veja abaixo) e <b>camadas acometidas</b>: zona juncional, miométrio médio, miométrio externo.</li>
<li><b>Padrão</b>: difusa, focal ou adenomioma (veja abaixo).</li>
<li><b>Presença de cistos</b>, <b>camadas acometidas</b> e <b>extensão</b>: leve (&lt; 25% do miométrio), moderada (25–50%) ou grave (&gt; 50%), por estimativa visual.</li>
</ul>
<h4>Interna × externa: de onde a doença parte</h4>
<p>O útero tem duas "portas de entrada" para o endométrio ectópico, e cada uma gera uma forma de adenomiose:</p>
<ul>
<li><b>Adenomiose interna</b> (a clássica): o endométrio da própria cavidade <b>invade o músculo atravessando a zona juncional</b>, de dentro para fora. Por isso vem com ZJ irregular ou interrompida, linhas e brotos subendometriais. Costuma ser difusa e predomina em mulheres mais velhas, multíparas ou com cirurgia uterina prévia (curetagem, cesárea).</li>
<li><b>Adenomiose externa</b>: a doença <b>entra pelo lado de fora</b>. Um foco de <b>endometriose profunda</b> aderido à serosa (no Douglas, na região retrocervical, no reto ou na bexiga) infiltra o útero em direção à cavidade. Por isso a lesão fica no <b>miométrio externo</b>, quase sempre na <b>parede posterior</b>, costuma ser <b>focal</b> e <b>não toca a zona juncional</b>: entre ela e o endométrio sobra músculo normal. É mais comum em mulheres jovens, nulíparas, com dor e infertilidade.</li>
</ul>
${F_CAMADA}
<table><tr><th></th><th>Interna</th><th>Externa</th></tr>
<tr><td>Ponto de partida</td><td>zona juncional</td><td>serosa</td></tr>
<tr><td>Camada</td><td>miométrio interno (pode chegar ao médio)</td><td>miométrio externo</td></tr>
<tr><td>Zona juncional</td><td>irregular ou interrompida</td><td>preservada</td></tr>
<tr><td>Padrão habitual</td><td>difusa</td><td>focal, parede posterior</td></tr>
<tr><td>Associação</td><td>multiparidade, cirurgia uterina</td><td><b>endometriose profunda posterior</b></td></tr></table>
${caixa("dica", "Na prática", "Achou adenomiose externa posterior? Procure endometriose profunda: nódulo retrocervical, do reto ou do retossigmoide, e faça o <b>sliding sign</b>. O caminho inverso também vale: em toda paciente com endometriose profunda, examine o miométrio externo posterior. Na RM, essa forma é chamada de adenomiose focal do miométrio externo (FAOM).")}
${pense("Lesão heterogênea com pequenos cistos no terço externo da parede posterior, separada do endométrio por músculo normal, colada a um nódulo hipoecogênico retrocervical. Interna ou externa? O que mais procurar?", "<b>Adenomiose externa</b>, que nasce da serosa a partir de um foco de endometriose profunda. Procure outros nódulos (retossigmoide, ligamentos uterossacros), endometriomas e o sliding sign, que pode estar negativo pelo bloqueio do Douglas.")}
<h4>Difusa, focal ou adenomioma: olhe o que está em volta da lesão</h4>
<p>A classificação do MUSA não depende do tamanho da lesão, e sim do <b>tecido que a cerca</b>:</p>
${F_PADRAO}
<ul>
<li><b>Difusa</b>: os focos estão espalhados pela parede e se misturam ao músculo sem deixar <b>músculo normal em volta</b>. Não dá para "contornar" a lesão: ela não tem começo nem fim nítidos. Na dúvida entre focal e difusa, <b>laudar como difusa</b>.</li>
<li><b>Focal</b>: a doença ocupa uma região e está cercada de <b>músculo normal</b> em mais de 25% do seu contorno. Parece uma <b>mancha</b>: área heterogênea, com cistos, ilhas ou estrias, de borda imprecisa, que <b>não faz volume</b> — o contorno do útero e o endométrio ficam no lugar.</li>
<li><b>Adenomioma</b>: é um <b>tipo de adenomiose focal</b> em que a lesão está <b>toda envolta por músculo hipertrofiado</b>. Esse anel de músculo engrossado soma volume e forma arredondada, e a lesão passa a <b>parecer um nódulo</b>: pode abaular o contorno, empurrar o endométrio e ter vasos na periferia. Por dentro, continuam os sinais de adenomiose (cistos, ilhas).</li>
<li><b>Mista</b>: focal num lugar e difusa em outro, no mesmo útero.</li>
</ul>
<table><tr><th></th><th>Focal</th><th>Adenomioma</th></tr>
<tr><td>O que cerca a lesão</td><td>músculo normal</td><td>músculo hipertrofiado, em toda a volta</td></tr>
<tr><td>Aspecto</td><td>mancha heterogênea</td><td>"nódulo" arredondado</td></tr>
<tr><td>Efeito de massa</td><td>não</td><td>pode abaular o contorno e deslocar o endométrio</td></tr>
<tr><td>Borda</td><td>imprecisa</td><td>parece mais definida, mas sem cápsula nem sombras de borda</td></tr>
<tr><td>Principal confusão</td><td>área normal heterogênea, contração</td><td>mioma</td></tr></table>
${caixa("dica", "Pergunta-chave", "1) A lesão tem músculo normal em volta? <b>Não</b> → difusa. <b>Sim</b> → focal. 2) Esse músculo em volta está engrossado, formando um nódulo? <b>Sim</b> → adenomioma. Uma variante é o <b>adenomioma cístico</b>: um cisto com conteúdo hemorrágico (ecos finos) cercado por esse anel de músculo, típico de mulheres jovens com dismenorreia intensa.")}
${pense("Uma lesão heterogênea de 2 cm na parede anterior, com cistos, tem músculo de espessura normal em volta e não altera o contorno do útero. É adenomioma?", "Não. É <b>adenomiose focal</b>. Para ser adenomioma, a lesão precisa estar envolta por músculo hipertrofiado, que lhe dá aspecto de nódulo.")}
${exemplo("Caso", "Mulher de 41 anos, cólica que piora a cada ano e menstruação abundante. Útero globoso, parede posterior de 28 mm e anterior de 15 mm, sombras em leque, pequenos cistos e ilhas hiperecogênicas na parede posterior, zona juncional irregular no 3D, vasos que atravessam a área. <b>Conclusão:</b> adenomiose difusa da parede posterior, com sinais diretos e indiretos.")}

<h3>4. Adenomioma × mioma</h3>
<table><tr><th></th><th>Mioma</th><th>Adenomioma</th></tr>
<tr><td>Borda</td><td>nítida, traçável em toda a volta</td><td>imprecisa, sem cápsula</td></tr>
<tr><td>Sombras</td><td>de borda e internas</td><td>em leque (ou nenhuma)</td></tr>
<tr><td>Por dentro</td><td>redemoinho, calcificações</td><td>cistos, ilhas hiperecogênicas</td></tr>
<tr><td>Vasos</td><td>contornam (circunferenciais)</td><td>entram e atravessam</td></tr>
<tr><td>Conduta cirúrgica</td><td>enucleação (há plano de clivagem)</td><td>sem plano: ressecção mais difícil</td></tr></table>
<p>O adenomioma é a armadilha clássica, porque parece um nódulo. As diferenças são as de anteontem: <b>borda mal definida</b>, ausência de sombras de borda, presença de cistos e <b>vasos que atravessam a lesão</b>. No mioma os vasos <b>contornam</b> o nódulo (circunferenciais). Cuidado: o anel de músculo hipertrofiado do adenomioma também pode ter vasos na periferia, então procure os que entram no centro, junto com os cistos e as ilhas.</p>

<h3>5. E a ressonância?</h3>
<p>Na RM, a zona juncional aparece bem. Espessura ≥ <b>12 mm</b> é o critério clássico de adenomiose; &lt; 8 mm torna o diagnóstico improvável. No ultrassom, o <b>3D coronal</b> faz papel parecido, mostrando irregularidade e interrupções da ZJ.</p>
${caixa("cuidado", "Não confunda", "<b>Sliding sign negativo</b> (o útero não desliza sobre o reto) indica obliteração do Douglas por <b>endometriose</b>, não adenomiose. E adenomiose típica deixa o útero <b>de contorno regular</b>, sem deslocar a cavidade como uma massa.")}
${caixa("prova", "Na prova", "2018: “estrias ecogênicas e cistos miometriais são as características mais associadas” (certa). 2022: contorno uterino geralmente regular (certa); padrão vascular periférico, cistos subserosos e “a menopausa não altera” (erradas). 2019: aumento da zona juncional e perda da interface correlacionam-se com sangramento.")}
${pense("Uma paciente tem apenas sombras em leque, sem cistos, ilhas ou alterações da ZJ. O diagnóstico de adenomiose está firme?", "Não. Um sinal indireto isolado é pouco específico. Os sinais diretos (cistos, ilhas, linhas/brotos) é que dão força ao diagnóstico.")}
${resumo([
  "Adenomiose = endométrio dentro do miométrio, com hipertrofia do músculo; sangra a cada ciclo.",
  "Clínica: dismenorreia, sangramento aumentado, útero aumentado e doloroso; regride na menopausa.",
  "Diretos (3): cistos, ilhas hiperecogênicas, linhas/brotos subendometriais.",
  "Indiretos (6): globoso, assimetria, leque, translesional, ZJ irregular, ZJ interrompida.",
  "Interna (a partir da ZJ) × externa (a partir da serosa, com endometriose profunda).",
  "Difusa: sem músculo normal em volta. Focal: músculo normal em volta. Adenomioma: focal envolta por músculo hipertrofiado (falso nódulo).",
  "Adenomioma × mioma: sem cápsula nem sombras de borda, com cistos e vasos que entram na lesão."
])}
<p class="ref muted small">Leitura: Harmsen et al., UOG 2022;60:118-31 (MUSA revisado); Van den Bosch et al., UOG 2015.</p>`);

  /* ======================================================================
     11/12 — Quando pensar em sarcoma
     ====================================================================== */
  /* exemplos em tela de USG (cinza recebe o pontilhado; Doppler em cor fica por cima) */
  const rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(9157);
  const contorno = (cx, cy, r0, r1, n) => { const p = Array.from({ length: n }, (_, k) => { const a = k / n * 2 * Math.PI, r = r0 + (r1 - r0) * rnd(); return [cx + r * Math.cos(a), cy + r * .86 * Math.sin(a)]; });
    const m = (u, v) => ((u[0] + v[0]) / 2).toFixed(1) + " " + ((u[1] + v[1]) / 2).toFixed(1);
    return "M" + m(p[n - 1], p[0]) + p.map((q, k) => " Q" + q[0].toFixed(1) + " " + q[1].toFixed(1) + " " + m(q, p[(k + 1) % n])).join("") + "Z"; };
  const vaso = (x, y, a, passos, cor, w = 2.4) => { let d = `M${x.toFixed(1)} ${y.toFixed(1)}`; for (let k = 0; k < passos; k++) { a += (rnd() - .5) * 1.6; x += 6 * Math.cos(a); y += 6 * Math.sin(a); d += ` L${x.toFixed(1)} ${y.toFixed(1)}`; } return `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`; };
  const fundoUS = A.setor(125, -10, 225, .7) + elip(125, 110, 82, 60, "#5c5c5c");
  const MIOMA_US = fundoUS +
    `<path d="M52 82 Q125 58 198 82" stroke="#a6a6a6" stroke-width="4" fill="none"/>` +
    /* sombras de borda (tangenciais) atrás do nódulo */
    `<path d="M91 116 L84 200 L96 200 L96 116Z M159 116 L166 200 L154 200 L154 116Z" fill="#000" opacity=".85"/>` +
    circ(125, 116, 35, "#8c8c8c") + circ(125, 116, 33, "#343434") +
    [8, 15, 22, 29].map((r, k) => `<path d="M${125 - r} 118 a${r} ${r * .9} 0 0 1 ${2 * r} 0" stroke="${k % 2 ? "#202020" : "#767676"}" stroke-width="2.5" fill="none"/>`).join("") +
    /* sombras em persiana */
    Array.from({ length: 6 }, (_, k) => { const x = 104 + k * 9; return `<path d="M${x} 138 L${x - 1} 200 L${x + 2} 200 L${x + 2} 138Z" fill="#000" opacity=".6"/>`; }).join("") +
    /* calcificação com sombra acústica */
    `<path d="M134 98 q6 -4 12 0" stroke="#f4f4f4" stroke-width="4" fill="none"/><path d="M135 101 L135 200 L146 200 L146 101Z" fill="#000" opacity=".75"/>` +
    /* Doppler: vasos em volta, poucos ramos curtos para dentro */
    `<path d="M89.3 103 A38 38 0 0 1 157.9 97" stroke="#e0362c" stroke-width="3" fill="none"/><path d="M160.7 129 A38 38 0 0 1 118.4 153.4" stroke="#2f6fe0" stroke-width="3" fill="none"/>` +
    [[106, 83.1, 1.05], [160.7, 129, 3.49]].map(([x, y, a]) => `<line x1="${x}" y1="${y}" x2="${(x + 7 * Math.cos(a)).toFixed(1)}" y2="${(y + 7 * Math.sin(a)).toFixed(1)}" stroke="${a > 3 ? "#2f6fe0" : "#e0362c"}" stroke-width="2"/>`).join("") +
    t(242, 52, "calcificação + sombra", { ali: "end", cor: "#ffd54f", tam: 9.5 }) + `<line x1="196" y1="56" x2="148" y2="94" stroke="#ffd54f" stroke-width="1"/>`;
  const SARC_US = A.setor(125, -10, 225, .7) + elip(125, 110, 86, 62, "#3a3a3a") +
    `<path d="M52 76 Q74 66 92 70" stroke="#a6a6a6" stroke-width="4" fill="none"/>` +
    `<path d="${contorno(125, 114, 42, 58, 22)}" fill="#8e8e8e"/>` +
    Array.from({ length: 30 }, () => { const a = rnd() * 6.28, r = rnd() * 40; return elip(125 + r * Math.cos(a), 114 + r * .8 * Math.sin(a), 5 + rnd() * 8, 3 + rnd() * 5, rnd() > .5 ? "#b0b0b0" : "#3c3c3c"); }).join("") +
    `<path d="${contorno(106, 104, 11, 20, 10)}" fill="#080808"/><path d="${contorno(148, 128, 8, 15, 9)}" fill="#080808"/><path d="${contorno(146, 92, 5, 9, 7)}" fill="#080808"/><path d="${contorno(118, 140, 4, 8, 7)}" fill="#080808"/>` +
    [[125, 114, 0], [125, 114, 2.1], [125, 114, 4.2], [118, 122, 1], [132, 106, 5], [110, 124, 3], [138, 118, .3], [128, 98, 3.8]].map(([x, y, a], k) => vaso(x, y, a, 5 + (k % 3), k % 3 ? "#e0362c" : "#2f6fe0", 2)).join("") +
    t(242, 190, "necrose irregular, sem sombras", { ali: "end", cor: "#ffd54f", tam: 9.5 });
  const F_MIOxSARC = fig(540, 250,
    tela(14, 14, 250, 196, MIOMA_US, "mioma típico") + tela(276, 14, 250, 196, SARC_US, "suspeito de sarcoma") +
    t(139, 228, "borda nítida · sombras · calcificação · vasos em volta", { ali: "middle", tam: 11, cor: K.fraco }) + t(401, 228, "irregular · sem sombras · necrose · vasos centrais", { ali: "middle", tam: 11, cor: K.alerta }),
    "Esquerda: nódulo redondo e bem delimitado, com sombras de borda e em persiana, uma calcificação e vasos que o contornam. Direita: massa grande, lobulada e heterogênea, com áreas de necrose de contorno irregular, nenhuma sombra e vasos desorganizados no centro (escore de cor 4).");
  const idX = a => 50 + (a - 20) * 7.5;
  const F_CURVA = fig(540, 236,
    `<line x1="50" y1="190" x2="510" y2="190" stroke="${K.linha}"/><line x1="50" y1="18" x2="50" y2="190" stroke="${K.linha}"/>` +
    [20, 30, 40, 50, 60, 70, 80].map(a => `<line x1="${idX(a)}" y1="190" x2="${idX(a)}" y2="195" stroke="${K.linha}"/>` + t(idX(a), 208, a, { ali: "middle", tam: 10.5, cor: K.fraco })).join("") +
    t(510, 226, "idade (anos)", { ali: "end", tam: 11, cor: K.fraco }) + t(56, 18, "tamanho do nódulo", { tam: 11, cor: K.fraco }) +
    `<rect x="${idX(48)}" y="18" width="${idX(53) - idX(48)}" height="172" fill="${K.ouro}" opacity=".13"/>` + t(idX(50.5), 34, "menopausa", { ali: "middle", tam: 11, cor: K.ouro, neg: true }) +
    `<path d="M${idX(28)} 186 C${idX(30)} 180 ${idX(31)} 166 ${idX(32)} 158 Q${idX(33.5)} 128 ${idX(35)} 150 C${idX(40)} 132 ${idX(45)} 96 ${idX(50)} 88 C${idX(55)} 90 ${idX(62)} 124 ${idX(78)} 154" stroke="${K.verde}" stroke-width="3" fill="none"/>` +
    t(idX(33.5), 122, "gestação", { ali: "middle", tam: 10, cor: K.verde }) + t(idX(63), 178, "mioma sem hormônio: encolhe", { tam: 10.5, cor: K.verde, neg: true }) +
    `<path d="M${idX(50)} 88 C${idX(58)} 86 ${idX(66)} 84 ${idX(78)} 82" stroke="${K.fraco}" stroke-width="2.2" stroke-dasharray="6 4" fill="none"/>` +
    t(idX(67), 100, "com TH ou tamoxifeno:", { tam: 10.5, cor: K.fraco }) + t(idX(67), 113, "estável ou cresce pouco", { tam: 10.5, cor: K.fraco }) +
    `<path d="M${idX(58)} 188 C${idX(61)} 178 ${idX(64)} 120 ${idX(66)} 34" stroke="${K.alerta}" stroke-width="3" fill="none"/>` + circ(idX(58), 188, 4, K.alerta) +
    t(idX(67), 36, "novo ou crescendo,", { tam: 10.5, cor: K.alerta, neg: true }) + t(idX(67), 50, "sem hormônio: investigar", { tam: 10.5, cor: K.alerta, neg: true }),
    "O mioma acompanha os hormônios: cresce no menacme (às vezes rápido na gestação) e encolhe após a menopausa. Na pós-menopausa, só a terapia hormonal ou o tamoxifeno explicam crescimento; sem eles, o crescimento é sinal de alerta.");
  /* mito 2: quantidade de vasos × padrão */
  const telaV = (x, inner, titulo) => tela(x, 12, 250, 176, A.setor(125, -12, 205, .72) + inner, titulo);
  const F_VASC = fig(540, 236,
    telaV(14, elip(125, 98, 84, 60, "#5c5c5c") + circ(125, 102, 38, "#8a8a8a") + circ(125, 102, 36, "#444") +
      `<circle cx="125" cy="102" r="39" stroke="#e0362c" stroke-width="3" fill="none"/>` +
      [[.2, 16, .25], [.9, 22, -.2], [1.6, 12, .3], [2.3, 24, -.3], [3.0, 18, .2], [3.7, 14, -.25], [4.4, 20, .3], [5.1, 26, -.2], [5.7, 15, .25]].map(([a, r, b], k) => {
        const P = (ang, rr) => (125 + rr * Math.cos(ang)).toFixed(1) + " " + (102 + rr * Math.sin(ang)).toFixed(1);
        return `<path d="M${P(a, 38)} Q${P(a + b, (38 + r) / 2)} ${P(a, r)}" stroke="${k % 3 ? "#e0362c" : "#2f6fe0"}" stroke-width="${(2.4 - k % 2 * .6).toFixed(1)}" fill="none" stroke-linecap="round"/>`; }).join("") +
      t(242, 168, "muitos vasos, mas organizados", { ali: "end", cor: "#ffd54f", tam: 9.5 }), "leiomioma celular") +
    telaV(276, elip(125, 98, 86, 60, "#3a3a3a") + `<path d="${contorno(125, 104, 40, 54, 20)}" fill="#8e8e8e"/>` +
      `<path d="${contorno(110, 96, 8, 14, 9)}" fill="#080808"/><path d="${contorno(146, 116, 6, 11, 8)}" fill="#080808"/>` +
      [[100, 88, .3], [150, 86, 2.5], [96, 120, -.4], [154, 124, 3.6], [125, 76, 1.7], [125, 132, 4.6], [112, 104, 1.1], [140, 100, 4.0], [128, 116, 5.5], [118, 92, 2.2]].map(([x, y, a], k) => vaso(x, y, a, 4 + (k % 3), k % 3 ? "#e0362c" : "#2f6fe0", 2)).join("") +
      t(242, 168, "vasos centrais caóticos", { ali: "end", cor: "#ffd54f", tam: 9.5 }), "suspeito de sarcoma") +
    t(139, 208, "benigno: borda nítida, vasos que entram em ordem", { ali: "middle", tam: 11, cor: K.verde, neg: true }) + t(401, 208, "irregular, necrose, vasos desorganizados", { ali: "middle", tam: 11, cor: K.alerta, neg: true }) +
    t(270, 228, "Os dois são muito vascularizados: a diferença está no padrão, não na quantidade.", { ali: "middle", tam: 11, cor: K.fraco }),
    "Leiomioma celular (benigno) tem fluxo abundante, mas o anel periférico e os ramos radiais são organizados. No sarcoma, os vasos se espalham sem ordem pelo centro, entre áreas de necrose.");
  /* mito 3: IR se sobrepõe */
  const F_IR = fig(540, 140,
    `<line x1="60" y1="104" x2="480" y2="104" stroke="${K.linha}" stroke-width="1.5"/>` + t(60, 124, "IR mais baixo", { tam: 11, cor: K.fraco }) + t(480, 124, "IR mais alto", { ali: "end", tam: 11, cor: K.fraco }) +
    `<rect x="150" y="22" width="190" height="74" fill="${K.ouro}" opacity=".16"/>` + t(245, 18, "sobreposição: o IR não decide", { ali: "middle", tam: 11, cor: K.ouro, neg: true }) +
    `<rect x="150" y="38" width="300" height="16" rx="8" fill="${K.verde}" opacity=".85"/>` + t(456, 51, "mioma", { tam: 11.5, cor: K.verde, neg: true }) +
    `<rect x="70" y="66" width="270" height="16" rx="8" fill="${K.alerta}" opacity=".85"/>` + t(346, 79, "sarcoma", { tam: 11.5, cor: K.alerta, neg: true }),
    "Esquema: as faixas de índice de resistência dos dois grupos se cruzam numa área larga. Um valor isolado cai, quase sempre, na zona comum.");
  const telaDop = (escala, n) => tela(10, 10, 240, 136, `<rect x="4" y="4" width="232" height="128" rx="4" fill="#5c5c5c"/>` + circ(110, 70, 42, "#8a8a8a") + circ(110, 70, 40, "#454545") +
      `<rect x="68" y="22" width="84" height="96" fill="none" stroke="#e8e8e8" stroke-width="1" stroke-dasharray="3 3"/>` +
      [[84, 46, .4, 3, VERM], [130, 52, 2.6, 3, AZUL], [100, 92, -.6, 3, VERM], [124, 86, 3.8, 3, AZUL], [92, 66, .9, 3, VERM], [118, 34, 1.9, 3, VERM]].slice(0, n).map(([a, b, c, d, e]) => vasoC(a, b, c, d, e)).join("") +
      `<rect x="214" y="30" width="10" height="38" fill="${VERM}"/><rect x="214" y="70" width="10" height="38" fill="${AZUL}"/>` + t(210, 30, "+" + escala, { ali: "end", tam: 9, cor: "#eee" }) + t(210, 112, "−" + escala, { ali: "end", tam: 9, cor: "#eee" }), "escala ±" + escala + " cm/s");
  const F_DOPAJ = par(
    fig(260, 176, telaDop(60, 0) + t(130, 168, "parece \"sem fluxo\"", { ali: "middle", tam: 12, cor: K.alerta, neg: true })),
    fig(260, 176, telaDop(5, 6) + t(130, 168, "o fluxo lento aparece", { ali: "middle", tam: 12, cor: K.verde, neg: true }))
  );

  C("2026-12-11", "35 min", `
${lead("Quase todo nódulo sólido do útero é mioma. Mas uma pequena fração é <b>sarcoma</b> — um tumor maligno do músculo uterino, agressivo, que pode imitar um mioma. Não dá para operar todo mundo \"por precaução\", nem ignorar sinais de alerta. Hoje você aprende quais achados aumentam a suspeita, quais são mitos e o que fazer.")}

<h3>1. O tamanho do problema</h3>
<p>O sarcoma uterino é <b>raro</b>: entre mulheres operadas por "mioma", algo da ordem de uma em algumas centenas a uma em mil tem, na verdade, um sarcoma. O mais comum é o <b>leiomiossarcoma</b>. Ele é mais frequente na <b>peri e pós-menopausa</b>, e a suspeita pesa mais quando a lesão é <b>solitária e grande</b>.</p>
<p><b>Fatores de risco</b>: idade acima de 50 anos e pós-menopausa, <b>tamoxifeno</b> por longo tempo, <b>radioterapia pélvica</b> prévia e algumas síndromes hereditárias (como o retinoblastoma hereditário). Na maioria das pacientes, porém, não há fator identificável.</p>
${caixa("dica", "Por que isso importa", "Como a doença é rara, o ultrassom não serve para \"descartar\" sarcoma em todo mioma. O objetivo é outro: reconhecer o pequeno grupo de lesões com <b>vários</b> sinais de alerta e encaminhá-lo, sem alarmar as milhares de mulheres com mioma típico.")}

<h3>2. Por que o sarcoma parece diferente</h3>
<p>Cada achado tem uma explicação biológica:</p>
<ul>
<li><b>Contorno irregular</b>: o tumor maligno <b>infiltra</b> o tecido ao redor, em vez de empurrá-lo como o mioma.</li>
<li><b>Sem sombras e sem calcificações</b>: o mioma tem muito colágeno e fibrose, que atenuam o som e calcificam com o tempo; o sarcoma é muito celular, quase sem fibrose.</li>
<li><b>Áreas císticas irregulares</b>: o tumor cresce mais rápido que sua irrigação e o centro <b>necrosa</b> — a necrose forma espaços de contorno irregular (diferente da degeneração cística regular do mioma).</li>
<li><b>Vascularização central, irregular e abundante</b> (escore 4): o tumor cria vasos novos e desorganizados no seu interior.</li>
</ul>
${F_MIOxSARC}
<table><tr><th>Favorece mioma</th><th>Favorece sarcoma</th></tr>
<tr><td>bem definido, oval</td><td>grande, solitário, <b>contorno irregular</b></td></tr>
<tr><td><b>sombras</b> (borda e internas), calcificações</td><td><b>sem sombras</b>, sem calcificações</td></tr>
<tr><td>degeneração cística regular</td><td>áreas císticas <b>irregulares</b> (necrose), ecogenicidade heterogênea</td></tr>
<tr><td>fluxo circunferencial</td><td>vascularização <b>central, irregular e abundante</b></td></tr>
<tr><td>estável ou diminui na menopausa</td><td><b>cresce na pós-menopausa</b> sem hormônio</td></tr></table>

<h3>3. O sinal mais valioso: o comportamento no tempo</h3>
<p>Nenhuma imagem isolada separa com segurança mioma de sarcoma. Por isso, muitas vezes o dado mais útil não está na tela de hoje, e sim na <b>comparação com os exames anteriores</b>.</p>
${F_CURVA}
<h4>Por que o tempo ajuda</h4>
<p>O mioma é <b>dependente de estrogênio e progesterona</b>. Ele segue os hormônios da paciente:</p>
<ul>
<li><b>No menacme</b> pode crescer, às vezes depressa (na gestação, sobretudo no 1º trimestre). Por isso, crescimento rápido antes da menopausa <b>não</b> é bom marcador de sarcoma (veja os mitos abaixo).</li>
<li><b>Com análogo de GnRH</b> (menopausa induzida), encolhe.</li>
<li><b>Após a menopausa</b>, sem hormônio, estabiliza e <b>encolhe</b>, muitas vezes calcificando.</li>
</ul>
<p>O sarcoma não depende desse estímulo: <b>cresce por conta própria</b>, em qualquer fase. Assim, o cenário que mais chama a atenção é o da <b>pós-menopausa</b>: um nódulo que <b>aparece</b> ou que <b>cresce</b> numa mulher sem terapia hormonal.</p>

<h4>Antes de chamar de "crescimento", descarte as explicações benignas</h4>
<ul>
<li><b>Terapia hormonal</b> ou <b>tamoxifeno</b> (efeito estrogênico no útero);</li>
<li><b>Obesidade</b>: o tecido adiposo produz estrogênio na pós-menopausa;</li>
<li><b>Tumor produtor de estrogênio</b> no ovário (células da granulosa), que também espessa o endométrio;</li>
<li><b>Erro de medida</b>: via diferente (abdominal × transvaginal), plano diferente ou lesões de borda mal definida medidas de outro jeito.</li>
</ul>

<h4>Como medir para poder comparar</h4>
<ul>
<li>Meça <b>os três diâmetros</b> do nódulo (e, se quiser, o volume: D1 × D2 × D3 × 0,52), sempre pela mesma via;</li>
<li>Localize cada nódulo no laudo (parede, terço, FIGO), para que o próximo examinador saiba qual é qual;</li>
<li>Peça os <b>exames anteriores</b> e escreva a comparação no laudo: "aumentou de 4,1 para 6,3 cm em 10 meses" vale muito mais que "nódulo de 6,3 cm".</li>
</ul>
${caixa("dica", "Para guardar", "<b>Estável há anos</b> → fala muito a favor de mioma. <b>Novo ou crescendo após a menopausa, sem hormônio</b> → investigar (RM com difusão e encaminhamento a ginecologista oncológico), mesmo que o aspecto pareça de mioma.")}
${exemplo("Caso", "Mulher de 62 anos, menopausa aos 50, sem terapia hormonal. Há dois anos, nódulo intramural de 3,0 cm. Hoje: 5,8 cm, heterogêneo, com áreas císticas irregulares e fluxo central. <b>Raciocínio:</b> um mioma deveria ter encolhido nesse período. O crescimento, somado aos sinais do item 2, torna o caso <b>suspeito</b>: descrever a comparação no laudo e indicar RM e avaliação especializada.")}
${pense("Paciente de 58 anos em uso de tamoxifeno após câncer de mama. Mioma conhecido passou de 3,5 para 4,0 cm em um ano, com aspecto típico. Qual a leitura?", "Crescimento discreto <b>explicado pelo tamoxifeno</b>, que tem efeito estrogênico no útero. Com aspecto típico (borda nítida, sombras, fluxo periférico), cabe acompanhar. Crescimento grande ou aparecimento de sinais suspeitos mudaria a conduta.")}

<h3>4. Mitos que a prova adora</h3>
<p>As bancas gostam de afirmações que <b>parecem</b> lógicas, mas não se sustentam. Em cada uma, entenda o motivo, para reconhecer variações da mesma ideia.</p>
<h4>Mito 1: "crescimento rápido no menacme indica sarcoma"</h4>
<p><b>Falso como regra.</b> Antes da menopausa, o mioma tem estímulo hormonal e pode crescer depressa, por exemplo na gestação. Num estudo clássico com mulheres operadas por mioma de "crescimento rápido", só cerca de 1 em 370 tinha sarcoma, taxa igual à das demais. O crescimento só ganha peso <b>após a menopausa</b> e sem hormônio (item 3).</p>
<h4>Mito 2: "muito vaso = malignidade"</h4>
<p><b>Falso isoladamente.</b> O <b>leiomioma celular</b> (benigno, com muitas células musculares) e o mioma na gestação podem ser muito vascularizados. O que pesa é o <b>padrão</b>: no benigno, um anel periférico e ramos que entram em ordem; no sarcoma, vasos <b>centrais, irregulares e caóticos</b>, junto com os outros sinais (contorno irregular, necrose, ausência de sombras).</p>
${F_VASC}
<h4>Mito 3: "índice de resistência baixo diferencia"</h4>
<p><b>Falso.</b> Os índices (IR, IP, velocidade) dos dois grupos se <b>sobrepõem</b> muito. Um IR baixo aparece em miomas com muitos vasos, e o sarcoma pode ter IR intermediário. Descreva o <b>padrão</b> e o <b>escore de cor</b> e não use IR para decidir.</p>
${F_IR}
<h4>Mito 4: "o mioma antigo vira sarcoma"</h4>
<p><b>Falso na prática.</b> A transformação maligna de um mioma é raríssima: o leiomiossarcoma surge, quase sempre, como tumor <b>novo</b>. Por isso, um mioma estável e típico <b>não</b> precisa ser retirado "para prevenir câncer". O que muda a conduta é um nódulo novo ou que cresce na pós-menopausa, ou com aspecto suspeito.</p>
<h4>Mito 5: "heterogêneo e com cistos = sarcoma"</h4>
<p><b>Falso isoladamente.</b> As <b>degenerações</b> do mioma (hialina, cística, vermelha, edema) deixam o nódulo heterogêneo e com áreas líquidas. A diferença está nos detalhes: na degeneração, os espaços costumam ter <b>contorno regular</b>, o nódulo mantém <b>borda nítida e sombras</b> e o fluxo segue periférico. Na necrose do sarcoma, os espaços são <b>irregulares</b>, sem sombras, com vasos centrais.</p>
<table><tr><th>Afirmação</th><th>Veredito</th><th>O que de fato pesa</th></tr>
<tr><td>Cresceu rápido no menacme</td><td>não define</td><td>crescer <b>após a menopausa</b>, sem hormônio</td></tr>
<tr><td>Muito vascularizado</td><td>não define</td><td>vasos <b>centrais e caóticos</b></td></tr>
<tr><td>IR baixo</td><td>não define</td><td>padrão vascular e escore de cor</td></tr>
<tr><td>Mioma antigo "virou" sarcoma</td><td>raríssimo</td><td>nódulo <b>novo</b> ou que muda de aspecto</td></tr>
<tr><td>Heterogêneo, com cistos</td><td>não define</td><td>cistos <b>irregulares</b>, sem sombras, contorno irregular</td></tr></table>
${pense("Mulher de 34 anos, gestante de 12 semanas, com mioma que passou de 4 para 6 cm desde antes da gravidez e ficou mais vascularizado, com borda nítida e sombras. Há motivo para suspeitar de sarcoma?", "Não. Crescimento e aumento de vasos na gestação são esperados pelo estímulo hormonal. Borda nítida e sombras favorecem mioma. Reavalie após o parto.")}
${caixa("cuidado", "Atenção", "Existe uma zona cinzenta: leiomioma celular e o <b>STUMP</b> (tumor de músculo liso de potencial maligno incerto) se sobrepõem na imagem. O diagnóstico final é sempre <b>histológico</b>.")}

<h3>5. Ajustar o Doppler para fluxo lento</h3>
<p>Para julgar a vascularização de lesões uterinas, o aparelho precisa enxergar fluxos lentos: <b>escala/PRF baixa</b> (≈ 0,3–0,9 kHz), <b>filtro de parede baixo</b> (30–50 Hz), <b>ganho</b> até logo abaixo do ruído e caixa de cor pequena. Com escala alta, os vasos lentos simplesmente não aparecem.</p>
${F_DOPAJ}
<p>Descreva o <b>padrão</b> (circunferencial, translesional, central caótico) e o <b>escore de cor</b>. O padrão ajuda mais que qualquer índice.</p>

<h3>6. O que fazer diante da suspeita</h3>
<ol>
<li>Descrever os achados com os termos MUSA e deixar clara a suspeita no laudo.</li>
<li>Encaminhar para avaliação especializada; <b>RM</b> quando o ultrassom é inconclusivo.</li>
<li><b>Evitar morcelamento não confinado</b> na cirurgia: fragmentar dentro do abdome um sarcoma oculto pode espalhá-lo pela cavidade.</li>
</ol>
<p>Na <b>RM</b>, os achados que reforçam a suspeita são: sinal intermediário a alto em T2 (o mioma típico é escuro), <b>restrição à difusão</b>, áreas de necrose e realce heterogêneo pelo contraste. A RM não dá o diagnóstico final, mas ajuda a separar quem deve ir para cirurgia oncológica.</p>
${caixa("dica", "Para guardar (MYLUNAR)", "Os achados de ultrassom mais associados a sarcoma foram: <b>idade mais alta</b>, <b>lesão grande e solitária</b>, <b>contorno irregular</b>, <b>ausência de sombras</b>, <b>áreas císticas irregulares</b> e <b>vascularização abundante (escore 4)</b>. Quanto mais itens juntos, maior a suspeita.")}
<p>Ao laudar uma lesão suspeita, escreva o que viu com os termos MUSA, a <b>comparação com exames anteriores</b> e uma frase clara, por exemplo: "achados atípicos para leiomioma; sugere-se RM e avaliação especializada".</p>
${exemplo("Caso", "Mulher de 58 anos, sem terapia hormonal. Mioma conhecido de 3 cm que agora mede 7 cm, heterogêneo, com áreas anecoicas irregulares, sem sombras e com vasos centrais abundantes. Conclusão: lesão com características suspeitas de sarcoma — RM e avaliação oncológica; se operar, sem morcelamento.")}
${caixa("prova", "Na prova (2022)", "“A hipervascularização é indicativo de degeneração maligna no menacme e perimenopausa” — <b>errado</b>.")}
${pense("Por que o mioma tem sombras e o sarcoma, em geral, não?", "Porque o mioma tem muito colágeno/fibrose e calcificações, que atenuam o som; o sarcoma é um tecido muito celular, sem esse componente fibroso.")}
${pense("Um mioma muito vascularizado numa mulher de 35 anos, de borda nítida e com sombras. Isso basta para suspeitar de sarcoma?", "Não. Hipervascularização isolada não define malignidade (o leiomioma celular é muito vascularizado). Borda nítida e sombras favorecem mioma.")}
${resumo([
  "Sarcoma é raro, mais comum na peri/pós-menopausa, em lesão grande e solitária.",
  "Suspeita: contorno irregular, sem sombras/calcificações, necrose (cistos irregulares), vasos centrais caóticos, crescimento após a menopausa.",
  "Mitos: crescimento rápido no menacme, muitos vasos, IR baixo e aspecto heterogêneo não definem malignidade; mioma antigo raramente \"vira\" sarcoma.",
  "Doppler para fluxo lento: escala e filtro baixos.",
  "Suspeita → RM/avaliação especializada; evitar morcelamento. Diagnóstico final é histológico."
])}
<p class="ref muted small">Leitura: Ludovisi et al., UOG 2019;54:676-87 (MYLUNAR); Van den Bosch et al., MUSA 2015.</p>`);

  /* ======================================================================
     12/12 — Colo uterino: lesões benignas, câncer e nicho de cesárea
     ====================================================================== */
  const F_COLO = fig(540, 220,
    /* vagina (manga) envolvendo o colo, fórnices */
    `<path d="M20 70 L120 58 Q132 56 132 70 L132 150 Q132 164 120 162 L20 150Z" fill="${K.endo}" opacity=".7"/>` + t(40, 176, "vagina", { tam: 11, cor: K.fraco }) +
    /* corpo e colo */
    `<path d="M300 66 C340 36 470 34 512 70 C530 90 530 130 512 150 C470 186 340 184 300 154Z" fill="${K.mio}"/>` +
    `<path d="M96 84 Q96 70 112 68 L300 62 L300 158 L112 152 Q96 150 96 136Z" fill="${K.colo}"/>` +
    `<path d="M300 110 Q400 96 490 110 Q400 124 300 110Z" fill="${K.endo}"/>` + `<line x1="96" y1="110" x2="300" y2="110" stroke="${K.endoL}" stroke-width="5"/>` +
    [[140, 96], [180, 124], [222, 94], [262, 126], [160, 92], [244, 124]].map(([x, y]) => `<path d="M${x} ${y > 110 ? 112 : 108} L${x + 6} ${y}" stroke="${K.endoL}" stroke-width="2.2"/>`).join("") +
    circ(200, 136, 9, K.agua, `stroke="#8fc3e3"`) + circ(150, 82, 6, K.agua, `stroke="#8fc3e3"`) +
    `<line x1="300" y1="56" x2="300" y2="164" stroke="${K.mio2}" stroke-dasharray="4 3"/>` +
    rot(40, 30, 98, 110, "orifício externo") + rot(300, 30, 300, 110, "orifício interno (istmo)") + rot(96, 202, 170, 111, "canal endocervical") + rot(276, 202, 206, 142, "cisto de Naboth") + rot(160, 30, 222, 96, "glândulas") +
    t(200, 60, "COLO (estroma)", { ali: "middle", tam: 11, cor: K.txt, neg: true }) + t(410, 160, "CORPO", { ali: "middle", tam: 11, cor: K.txt, neg: true }),
    "Colo em corte sagital: o canal liga o orifício externo (na vagina) ao interno (no istmo). Em volta, o estroma com glândulas; o cisto de Naboth é uma glândula obstruída.");
  /* colo ampliado na tela (TV sagital): estroma cinza, mucosa ecogênica em volta do canal */
  const coloUS = (extra, o = {}) => A.setor(85, -30, 230, .85) + `<path d="M4 54 Q85 26 166 48 L166 160 Q85 186 4 150Z" fill="#666"/>` +
    (o.semCanal ? "" : `<path d="M4 102 Q85 ${o.curva || 100} 166 98" stroke="#9c9c9c" stroke-width="12" fill="none"/><path d="M4 102 Q85 ${o.curva || 100} 166 98" stroke="#dadada" stroke-width="2.2" fill="none"/>`) + extra;
  const cisto = (x, y, r) => elip(x, y + r + 10, r * .9, 9, "#9a9a9a", 'opacity=".55"') + circ(x, y, r, "#060606");
  const F_BENIGNAS = fig(540, 262,
    tela(8, 12, 170, 196, coloUS(cisto(46, 66, 11) + cisto(112, 132, 14) + cisto(136, 70, 8) + cisto(70, 140, 6)), "cistos de Naboth") +
    tela(185, 12, 170, 196, coloUS(`<path d="M4 102 Q85 100 166 98" stroke="#9c9c9c" stroke-width="12" fill="none"/>` + elip(78, 101, 56, 17, "#0c0c0c") + elip(70, 101, 36, 12, "#d2d2d2") +
      `<path d="M106 100 Q122 98 136 99" stroke="#bdbdbd" stroke-width="5" fill="none"/>` +
      `<path d="M150 98 Q130 96 108 100 Q86 104 64 98" stroke="${VERM}" stroke-width="2.4" fill="none"/>`, { semCanal: true }) + t(162, 186, "vaso no pedículo", { ali: "end", tam: 9.5, cor: AMAR }), "pólipo endocervical") +
    tela(362, 12, 170, 196, coloUS(`<path d="M48 134 L44 196 L58 196 L58 134Z M120 134 L124 196 L110 196 L110 134Z" fill="#000" opacity=".8"/>` + circ(84, 128, 38, "#8e8e8e") + circ(84, 128, 36, "#424242") + redem(84, 128, [10, 18, 26, 32]), { curva: 66 }), "mioma cervical (FIGO 8)") +
    t(93, 228, "anecoicos, reforço atrás", { ali: "middle", tam: 11, cor: K.fraco }) + t(93, 243, "sem fluxo → nada a fazer", { ali: "middle", tam: 11, cor: K.verde, neg: true }) +
    t(270, 228, "ecogênico no canal", { ali: "middle", tam: 11, cor: K.fraco }) + t(270, 243, "vaso único no pedículo", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(447, 228, "nódulo com sombras", { ali: "middle", tam: 11, cor: K.fraco }) + t(447, 243, "empurra o canal", { ali: "middle", tam: 11, cor: K.fraco }),
    "As três lesões benignas mais comuns do colo, em corte sagital transvaginal ampliado.");
  /* estadiamento: corte coronal esquemático (corpo, colo, vagina, paramétrios, paredes pélvicas, ureteres) */
  const estagio = (x, nome, desc, tumor, o = {}) => `<g transform="translate(${x} 16)">` +
    `<rect x="0" y="0" width="8" height="168" rx="3" fill="${K.osso}"/><rect x="118" y="0" width="8" height="168" rx="3" fill="${K.osso}"/>` +
    `<path d="M44 74 L10 66 L10 116 L46 114Z M82 74 L116 66 L116 116 L80 114Z" fill="${K.gordura}" stroke="#e6d9a8"/>` +
    `<path d="M28 6 Q63 -4 98 6 L90 66 L36 66Z" fill="${K.mio}"/>` + `<path d="M44 66 L82 66 L80 116 L46 116Z" fill="${K.colo}"/>` + `<path d="M46 116 L80 116 L76 168 L50 168Z" fill="${K.endo}"/>` +
    `<path d="M18 0 Q22 60 30 92 Q36 108 50 118" stroke="${o.hidro ? "#6ea8dc" : K.vei}" stroke-width="${o.hidro ? 5 : 2.5}" fill="none"/><path d="M108 0 Q104 60 96 92 Q90 108 76 118" stroke="${K.vei}" stroke-width="2.5" fill="none"/>` +
    tumor + (o.hidro ? `<ellipse cx="22" cy="8" rx="13" ry="9" fill="${K.agua}" stroke="${K.vei}" stroke-width="1.5"/>` + t(40, 12, "hidronefrose", { tam: 9, cor: K.vei, neg: true }) : "") + `</g>` +
    t(x + 63, 204, nome, { ali: "middle", neg: true, tam: 13 }) + t(x + 63, 220, desc, { ali: "middle", tam: 11, cor: K.fraco });
  const TU = d => `<path d="${d}" fill="${K.alerta}" opacity=".8"/>`;
  const F_ESTAGIOS = fig(540, 232,
    estagio(6, "IB", "no colo, já visível", TU("M50 76 Q63 68 76 76 Q80 96 72 110 Q63 114 54 110 Q46 96 50 76Z")) +
    estagio(140, "IIA", "2/3 superiores da vagina", TU("M50 76 Q63 68 76 76 Q80 100 76 116 L74 140 Q63 146 52 140 L50 116 Q46 100 50 76Z")) +
    estagio(274, "IIB", "paramétrio", TU("M50 76 Q63 68 76 76 Q80 96 72 110 Q63 114 54 110 L46 106 L26 100 Q20 92 28 84 L46 82Z")) +
    estagio(408, "IIIB", "parede ou hidronefrose", TU("M50 76 Q63 68 76 76 Q80 96 72 110 Q63 114 54 110 L46 108 L10 106 L10 78 L46 80Z"), { hidro: true }),
    "Estadiamento FIGO 2018 do câncer de colo, em corte coronal esquemático. O tumor cresce para baixo (vagina) ou para os lados (paramétrio); quando chega à parede pélvica ou obstrui o ureter, é IIIB.");
  const telaParam = (inner, tit) => tela(10, 10, 240, 136, A.setor(120, -30, 190, .9) + elip(120, 72, 80, 52, "#555") + elip(120, 72, 62, 40, "#727272") + `<ellipse cx="120" cy="72" rx="64" ry="42" fill="none" stroke="#d4d4d4" stroke-width="4"/>` + inner, tit);
  const F_PARAM = par(
    fig(260, 176, telaParam(`<path d="M92 56 Q122 44 146 60 Q152 84 128 94 Q100 98 92 80Z" fill="#262626"/>` + vasoC(110, 66, .3, 4, VERM, 2) + vasoC(132, 78, 3.6, 3, AZUL, 2), "halo íntegro") + t(130, 168, "tumor restrito ao estroma", { ali: "middle", tam: 12 })),
    fig(260, 176, telaParam(`<path d="M96 54 Q140 38 182 52 Q214 58 222 76 Q206 96 170 92 Q140 102 104 88Z" fill="#262626"/>` + vasoC(120, 66, .2, 5, VERM, 2) + vasoC(168, 74, 3.4, 4, AZUL, 2) + `<path d="M184 56 L196 48 M190 70 L204 70" stroke="${AMAR}" stroke-width="1.6"/>` + t(232, 40, "rompe o halo", { ali: "end", tam: 9.5, cor: AMAR }), "halo rompido") + t(130, 168, "invasão do paramétrio (IIB)", { ali: "middle", tam: 12, cor: K.alerta, neg: true }))
  );
  const F_NICHO = fig(540, 220,
    utero(170, 112, 1) +
    `<path d="M148 113 Q156 102 164 95 Q172 102 180 113Z" fill="#2a1c1a"/>` +
    cota(148, 126, 180, 126, "") + t(146, 144, "largura", { tam: 11, cor: K.verde, neg: true }) +
    cota(192, 95, 192, 111, "") + t(198, 106, "profundidade (≥ 2 mm = nicho)", { tam: 11, cor: K.verde, neg: true }) +
    `<line x1="164" y1="86" x2="164" y2="94" stroke="${K.alerta}" stroke-width="2"/>` + rot(60, 40, 164, 89, "miométrio residual", { cor: K.alerta }) +
    rot(60, 196, 120, 113, "canal cervical") + t(400, 196, "corpo uterino", { tam: 11, cor: K.fraco }) +
    t(20, 24, "Nicho (istmocele) na cicatriz da cesárea — corte sagital, anterior em cima", { neg: true, tam: 12 }),
    "Medidas do nicho: profundidade, largura, comprimento (no transversal) e miométrio residual, que é o que sobra entre o fundo do nicho e a serosa.");
  const F_NICHOUS = fig(540, 214,
    tela(14, 14, 330, 180, A.setor(165, -40, 250, .85) + `<g transform="matrix(1 0 0 1.35 0 -36.4)">` + usUtero(90, 104, .95) + `</g>` +
      `<path d="M104 103 Q110 86 121 71 Q132 86 140 103Z" fill="#060606"/>` + calip(104, 110, 140, 110, "") + calip(150, 71, 150, 102, "") + calip(121, 62, 121, 69, ""), "TV · sagital (anterior em cima)") +
    rot(360, 40, 125, 63, "miométrio residual") + rot(360, 82, 152, 86, "profundidade") + rot(360, 124, 140, 112, "largura") + rot(360, 166, 120, 94, "nicho (anecoico, triangular)") +
    t(360, 200, "Abre para o canal, no istmo.", { tam: 11.5, cor: K.fraco }),
    "Como aparece: falha anecoica triangular na parede anterior do segmento inferior, aberta para a cavidade. O miométrio residual é o que sobra entre o fundo do nicho e a serosa.");

  C("2026-12-12", "45 min", `
${lead("O colo uterino é pequeno, mas concentra temas de prova muito diferentes: cistos que não precisam de nada, pólipos, miomas cervicais, o câncer de colo (onde o ultrassom tem papel crescente no estadiamento) e o nicho de cesárea, cada vez mais comum. Vamos por partes, sempre entendendo o porquê de cada imagem.")}

<h3>1. Anatomia do colo para o ultrassom</h3>
${F_COLO}
<p>O colo tem um <b>canal endocervical</b> (linha ecogênica central) que liga o orifício interno (junto ao corpo) ao externo (na vagina). Em volta, o <b>estroma</b> fibromuscular, cheio de <b>glândulas</b> que produzem muco.</p>

<h3>2. Lesões benignas</h3>
${F_BENIGNAS}
<h4>Cisto de Naboth</h4>
<p>Quando o epitélio da superfície cobre a saída de uma glândula (processo normal, chamado metaplasia), o muco fica preso e a glândula vira um cisto. Resultado: <b>imagem anecoica, de parede fina, sem fluxo, no estroma</b>. É extremamente comum e <b>não precisa de conduta</b>.</p>
<h4>Pólipo endocervical</h4>
<p>Crescimento benigno da mucosa do canal. Aparece como lesão <b>ecogênica dentro do canal</b>; ao Doppler, um <b>vaso único no pedículo</b> confirma que é tecido preso à parede (e não muco ou coágulo). Pode causar sangramento após relação. Conduta: retirada (pinça no exame especular ou histeroscopia).</p>
<h4>Mioma cervical</h4>
<p>Nódulo com as características de mioma (sombras, borda nítida), mas no colo: é <b>FIGO 8</b>. Pode obstruir o canal e atrapalhar o parto.</p>
<h4>Quando os cistos preocupam</h4>
<p>O <b>adenocarcinoma de desvio mínimo</b> ("adenoma maligno") é raro e imita cistos de Naboth. Suspeite se houver <b>muitos cistos profundos</b>, <b>componente sólido vascularizado</b> e <b>corrimento aquoso abundante</b>.</p>
<h4>Hematometra e hematocolpo</h4>
<p>Se o canal se fecha (estenose após conização ou radioterapia, ou tumor), o sangue menstrual fica preso e distende a cavidade: <b>hematometra</b> (conteúdo com ecos finos). Na adolescente com amenorreia primária e dor cíclica, o bloqueio costuma ser mais baixo (hímen imperfurado, septo vaginal) e quem distende é a vagina: <b>hematocolpo</b>.</p>

<h3>3. Câncer de colo: o que o ultrassom acrescenta</h3>
<p>O diagnóstico do câncer de colo é feito pela biópsia. O ultrassom transvaginal, <b>em mãos treinadas</b>, ajuda no <b>estadiamento local</b> com acurácia semelhante à RM: mede o tumor, avalia paramétrios, vagina, bexiga e reto.</p>
<ul>
<li>Aspecto: massa sólida <b>hipo ou isoecoica</b>, mal delimitada, com <b>vascularização abundante e irregular</b> (o Doppler ajuda a ver o limite do tumor).</li>
<li><b>Invasão parametrial</b>: normalmente o estroma cervical é contornado por um anel/halo ecogênico. Quando o tumor <b>rompe esse halo</b> e avança no tecido ao lado do colo, há invasão do paramétrio (estádio IIB).</li>
<li><b>Ponto fraco</b>: linfonodos (avaliados melhor por RM/PET).</li>
<li>Sempre olhar os <b>rins</b> pela via abdominal: <b>hidronefrose = IIIB</b> (o tumor comprimiu o ureter).</li>
</ul>
${F_PARAM}
${F_ESTAGIOS}
<table><tr><th>FIGO 2018</th><th>Definição</th></tr>
<tr><td><b>I</b></td><td>restrito ao colo (a extensão ao corpo uterino não muda o estádio)</td></tr>
<tr><td>IA1 / IA2</td><td>só <b>microscópico</b>: invasão em profundidade &lt; 3 mm / ≥ 3 e &lt; 5 mm. <b>Não aparece no ultrassom</b></td></tr>
<tr><td>IB1 / IB2 / IB3</td><td>invasão ≥ 5 mm (em geral, lesão visível), pelo maior diâmetro: ≤ 2 cm / &gt; 2 e ≤ 4 cm / &gt; 4 cm</td></tr>
<tr><td><b>II</b></td><td>além do colo, sem chegar ao terço inferior da vagina nem à parede pélvica</td></tr>
<tr><td>IIA1 / IIA2</td><td>2/3 superiores da vagina, <b>sem</b> paramétrio: ≤ 4 cm / &gt; 4 cm</td></tr>
<tr><td>IIB</td><td>paramétrio, sem chegar à parede pélvica</td></tr>
<tr><td><b>III</b></td><td>terço inferior da vagina, parede pélvica, rim ou linfonodos</td></tr>
<tr><td>IIIA</td><td>terço inferior da vagina, sem chegar à parede</td></tr>
<tr><td>IIIB</td><td>parede pélvica e/ou <b>hidronefrose</b> ou rim excluso</td></tr>
<tr><td>IIIC1 / IIIC2</td><td>linfonodos pélvicos / para-aórticos (anota-se "r" se por imagem, "p" se por patologia)</td></tr>
<tr><td><b>IV</b></td><td>além da pelve ou mucosa de órgão vizinho</td></tr>
<tr><td>IVA / IVB</td><td><b>mucosa</b> da bexiga ou do reto (edema bolhoso não basta) / metástase a distância</td></tr></table>
${caixa("dica", "Por que a figura começa no IB", "O IA é definido pelo microscópio (profundidade de invasão em mm): a lesão não é vista no exame nem na imagem. Todo tumor que o ultrassom consegue mostrar e medir, ainda restrito ao colo, já é <b>IB</b>, e o tamanho escolhe IB1, IB2 ou IB3. Desde 2018, a imagem (US, RM, TC, PET) pode ser usada para estadiar.")}
${exemplo("Caso", "Mulher de 48 anos com sinusorragia; biópsia: carcinoma escamoso. TV: massa de 3,5 cm no colo, halo ecogênico preservado, vagina e paramétrios livres; rins sem hidronefrose. Estádio provável: <b>IB2</b> (restrito ao colo, &gt; 2 e ≤ 4 cm).")}
${caixa("prova", "Na prova (2022)", "A correta envolvia invasão parametrial (perda do halo ecogênico). Erradas: “útil só acima do estágio 2”, “o Doppler acrescenta pouco”, “alta acurácia para linfonodos”, “o reto é de difícil avaliação”.")}

<h3>4. Nicho de cesárea (istmocele)</h3>
<p>Na cesárea, o útero é aberto no segmento inferior (istmo). Se a cicatrização é incompleta, fica uma <b>falha</b> — uma reentrância na parede anterior que se comunica com a cavidade: o <b>nicho</b>. Sangue menstrual se acumula ali e sai aos poucos depois da menstruação.</p>
${F_NICHO}
${F_NICHOUS}
<ul>
<li><b>Definição</b> (Delphi europeu, Jordans UOG 2019): <b>indentação de pelo menos 2 mm</b> no local da cicatriz.</li>
<li><b>Medir</b>: profundidade, largura e comprimento, e o <b>miométrio residual</b> (espessura que sobra sobre o nicho), nos cortes sagital e transversal. Soro ou gel na cavidade (histerossonografia) delimita melhor.</li>
<li><b>Por que importa</b>: causa sangramento escuro após a menstruação, dor, infertilidade; e, numa próxima gestação, aumenta o risco de <b>gestação na cicatriz</b> e de ruptura.</li>
</ul>
${pense("Imagem anecoica de 6 mm, parede fina, sem fluxo, no estroma do colo, em mulher assintomática. Conduta?", "Nenhuma: cisto de Naboth.")}
${pense("Câncer de colo com hidronefrose à direita e tumor restrito ao colo. Qual o estádio?", "<b>IIIB</b> — a hidronefrose, por si só, coloca o tumor em IIIB.")}
${resumo([
  "Naboth: glândula obstruída, anecoica, sem fluxo → nada.",
  "Pólipo endocervical: ecogênico no canal, pedículo vascular → retirar.",
  "Mioma cervical = FIGO 8. Muitos cistos profundos + sólido vascular + corrimento aquoso → pensar em adenocarcinoma de desvio mínimo.",
  "Câncer de colo: TV boa para tamanho, paramétrio, vagina, bexiga e reto; ruim para linfonodos; hidronefrose = IIIB.",
  "Invasão parametrial = halo ecogênico do estroma rompido (IIB).",
  "Nicho: indentação ≥ 2 mm na cicatriz; medir profundidade, largura, comprimento e miométrio residual."
])}
<p class="ref muted small">Leitura: Fischerova et al. (ultrassom no câncer de colo); Bhatla et al., FIGO 2018; Jordans et al., UOG 2019;53:107-15.</p>`);

  /* ======================================================================
     13/12 — Mapa da semana
     ====================================================================== */
  const F_MAPA = fig(540, 250,
    `<path d="M110 60 C110 20 420 20 420 60 L410 170 C400 220 330 226 300 226 L300 246 L230 246 L230 226 C200 226 130 220 120 170Z" fill="${K.mio}"/>` +
    `<path d="M190 70 L340 70 L285 186 L245 186Z" fill="${K.endo}" stroke="${K.mio2}"/>` +
    circ(380, 100, 26, K.mioma, `stroke="#fff" stroke-width="2"`) + t(380, 104, "mioma", { ali: "middle", tam: 10, cor: "#fff", neg: true }) +
    `<ellipse cx="160" cy="120" rx="30" ry="40" fill="${K.mio2}"/>` + circ(154, 110, 4, K.endo) + circ(166, 134, 3, K.endo) +
    elip(265, 110, 14, 9, "#fff", `stroke="${K.mio2}"`) + `<line x1="265" y1="119" x2="265" y2="130" stroke="${K.art}" stroke-width="2"/>` +
    `<path d="M236 196 L246 210 L256 196Z" fill="#111"/>` + circ(282, 236, 6, K.agua, `stroke="#8fc3e3"`) +
    rot(40, 40, 140, 104, "adenomiose (mal definida)") + rot(440, 50, 398, 86, "mioma") + rot(440, 150, 274, 112, "pólipo") + rot(40, 214, 246, 202, "nicho de cesárea") + rot(440, 236, 286, 236, "Naboth"),
    "Onde cada lesão da semana aparece no útero.");

  C("2026-12-13", "30 min", `
${lead("Hoje é dia de consolidar. Primeiro, um mapa visual de onde fica cada lesão; depois, as frases-chave; em seguida, um caso integrado resolvido passo a passo; por fim, perguntas de autoavaliação. Faça as questões do dia e as revisões pendentes.")}
${F_MAPA}

<h3>Frases para guardar</h3>
<table><tr><th>Tema</th><th>Frase</th></tr>
<tr><td>Técnica</td><td>TA com bexiga cheia (janela); TV com bexiga vazia (resolução); 3D coronal = cavidade + fundo</td></tr>
<tr><td>Medidas</td><td>volume = C × L × AP × 0,523; corpo/colo 1:1 antes da puberdade, 2–3:1 depois</td></tr>
<tr><td>Vasos</td><td>uterina cruza por cima do ureter; arqueadas → radiais → espiraladas</td></tr>
<tr><td>MUSA</td><td>mioma: bem definido, sombras de borda, vasos em volta; adenomiose: mal definida, leque, vasos atravessando</td></tr>
<tr><td>FIGO</td><td>0–2 submucosos; 3–4 intramurais; 5–7 subserosos; 8 cervical/outros; híbrido = dois números</td></tr>
<tr><td>Degeneração</td><td>hialina = mais comum; vermelha = gestação (dor)</td></tr>
<tr><td>Adenomiose</td><td>3 diretos + 6 indiretos; interna (ZJ) × externa (serosa, endometriose profunda); difusa × focal × adenomioma pelo tecido em volta</td></tr>
<tr><td>Sarcoma</td><td>irregular, sem sombras, necrose, vasos centrais, cresce após a menopausa sem hormônio</td></tr>
<tr><td>Mitos</td><td>crescer rápido no menacme, muitos vasos, IR baixo e aspecto heterogêneo não definem sarcoma</td></tr>
<tr><td>Colo</td><td>Naboth = nada; pólipo = pedículo; hidronefrose = IIIB; halo rompido = paramétrio</td></tr>
<tr><td>Nicho</td><td>indentação ≥ 2 mm; medir miométrio residual</td></tr></table>

<h3>Caso integrado, passo a passo</h3>
${exemplo("Mulher de 39 anos, menstruação abundante, cólica forte e dificuldade para engravidar", `
<ol>
<li><b>Técnica</b>: começa pela via abdominal (útero aumentado) e completa com a transvaginal.</li>
<li><b>Útero</b>: 10,5 × 7,0 × 7,8 cm → volume ≈ 10,5 × 7 × 7,8 × 0,523 ≈ <b>300 cm³</b>. Paredes assimétricas (posterior mais espessa).</li>
<li><b>Lesão 1</b>: nódulo bem definido de 2,5 cm, com 60% dentro da cavidade, sombras de borda, vasos circunferenciais → mioma submucoso, <b>FIGO 1</b> (40% intramural) — explica o sangramento e a infertilidade; candidato à histeroscopia.</li>
<li><b>Parede posterior</b>: mal definida, com sombras em leque, pequenos cistos e ilhas hiperecogênicas; vasos translesionais; ZJ irregular → <b>adenomiose</b> (sinais diretos e indiretos) — explica a cólica.</li>
<li><b>Colo</b>: dois cistos anecoicos de 5 mm → Naboth, sem conduta.</li>
</ol>`)}

<h3>Autoavaliação</h3>
${pense("Qual a diferença entre versão e flexão?", "Versão: ângulo entre colo e vagina. Flexão: ângulo entre corpo e colo.")}
${pense("Mioma com 40% fora do contorno uterino e 60% no músculo. Qual o tipo FIGO?", "<b>Tipo 5</b> (subseroso com ≥ 50% intramural).")}
${pense("Cite os 3 sinais diretos de adenomiose.", "Cistos miometriais, ilhas hiperecogênicas, linhas e brotos ecogênicos subendometriais.")}
${pense("Hipervascularização num nódulo uterino é sinal de malignidade?", "Não isoladamente. Importa o padrão (central e caótico) junto com os outros achados.")}
${pense("O que define um nicho de cesárea?", "Indentação de pelo menos 2 mm no local da cicatriz (Delphi 2019).")}
${pense("Imagem anecoica tubular no terço externo do miométrio. O que fazer antes de laudar?", "Ligar o <b>Doppler</b>: se encher de cor, é veia arqueada dilatada (normal).")}
${pense("Lesão focal de adenomiose envolta por músculo hipertrofiado, parecendo um nódulo. Como se chama?", "<b>Adenomioma</b>.")}
${pense("Adenomiose no terço externo da parede posterior, com zona juncional preservada. Que associação procurar?", "<b>Endometriose profunda posterior</b> (adenomiose externa).")}
${pense("Mioma de 5 cm numa mulher de 63 anos, sem hormônio, que media 2,5 cm há 2 anos. Qual a conduta?", "Crescimento após a menopausa sem hormônio é sinal de alerta: descrever a comparação e indicar <b>RM</b> e avaliação especializada.")}
${pense("Tumor de colo que rompe o halo ecogênico do estroma. Que estádio isso sugere?", "<b>IIB</b> — invasão do paramétrio.")}

<h3>Roteiro para a prova prática (útero)</h3>
<ol>
<li>Sagital: comprimento e AP; endométrio à parte.</li>
<li>Transversal: largura; varrer de corno a corno.</li>
<li>Miométrio pelo MUSA: paredes, lesões, zona juncional, vasos com escore de cor (Doppler ajustado para fluxo lento).</li>
<li>Adenomiose: sinais diretos e indiretos, interna × externa, difusa × focal × adenomioma, extensão.</li>
<li>Mioma: número, tamanho, localização, <b>FIGO</b>, relação com a cavidade.</li>
<li>Colo: lesões, canal, Naboth; cicatriz de cesárea (nicho).</li>
</ol>
${caixa("dica", "Próxima semana", "Entra o endométrio (IETA): ele fecha a ponte com os miomas submucosos e os pólipos que vimos aqui.")}`);
})();

