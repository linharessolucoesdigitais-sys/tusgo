/* TUSGO — aulas da semana 3 (14 a 20/12/2026): endométrio, IETA, sangramento uterino anormal, pós-menopausa,
   pólipo/hiperplasia/câncer e histerossonografia/3D.
   Versão expandida (07/12/2026): explicações completas, significado dos conceitos, exemplos e figuras. Autoria: Sofia.
   Base: IETA (Leone, UOG 2010), FIGO PALM-COEIN (Munro 2011/2018), ACOG CO 734 (2018), OMS 2020, FIGO 2023, ESHRE/ESGE 2016. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const A = window.AULA, K = A.cor, U = window.USG;
  const { fig, par, t, rot, seta, cota, circ, elip, ret, tela, caixa, exemplo, pense, resumo, lead } = A;

  /* ---------- desenhos comuns da semana ---------- */
  // lente (forma do endométrio no corte sagital): de cx-L a cx+L, meia-espessura E no centro
  const lente = (cx, cy, L, E, f, extra = "") => `<path d="M${cx - L} ${cy} Q${cx} ${cy - 2 * E} ${cx + L} ${cy} Q${cx} ${cy + 2 * E} ${cx - L} ${cy}Z" fill="${f}" ${extra}/>`;
  // painel de ultrassom com útero sagital e o endométrio no padrão pedido (coordenadas locais do painel)
  // tipo: fino | menst | tri | peri | sec | liq | atrof | hiper | cancer ; o = { E: meia-espessura }
  const utUS = (w, h, tipo, o = {}) => {
    const cx = w / 2, cy = h * 0.56, rx = w * 0.40, ry = h * 0.26, L = rx * 0.8, E = o.E || 8;
    let s = A.setor(cx, 6, h - 10, .62) + elip(cx, cy, rx, ry, "#6f6f6f");
    if (tipo === "fino" || tipo === "atrof") s += lente(cx, cy, L, tipo === "atrof" ? 1.6 : 2.4, "#e0e0e0");
    if (tipo === "menst") s += lente(cx, cy, L, 3.5, "#8a8a8a") + circ(cx - 14, cy, 2.5, "#151515") + circ(cx + 12, cy + 1, 2, "#151515") + `<line x1="${cx - L}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="#bdbdbd" stroke-width="1"/>`;
    if (tipo === "tri" || tipo === "peri") s += lente(cx, cy, L + 3, E + 2.5, "#4a4a4a") + lente(cx, cy, L, E, "#2e2e2e", `stroke="#e6e6e6" stroke-width="2"`) + `<line x1="${cx - L + 6}" y1="${cy}" x2="${cx + L - 6}" y2="${cy}" stroke="#ededed" stroke-width="2"/>`;
    if (tipo === "sec" || tipo === "hiper") s += lente(cx, cy, L + 3, E + 2.5, "#4a4a4a") + lente(cx, cy, L, E, tipo === "hiper" ? "#bdbdbd" : "#cfcfcf") + (tipo === "hiper" ? [-20, -6, 10, 22].map((d, i) => circ(cx + d, cy + (i % 2 ? 3 : -3), 2.6, "#262626")).join("") : "");
    if (tipo === "liq") s += lente(cx, cy, L, E + 6, "#d8d8d8") + lente(cx, cy, L - 12, E - 2, "#050505");
    if (tipo === "cancer") s += `<path d="M${cx - L} ${cy} Q${cx - 20} ${cy - 2 * E - 6} ${cx + 4} ${cy - E - 10} Q${cx + 22} ${cy - 2 * E} ${cx + L} ${cy} Q${cx + 16} ${cy + 2 * E + 8} ${cx - 6} ${cy + E + 4} Q${cx - 26} ${cy + 2 * E} ${cx - L} ${cy}Z" fill="#8f8f8f"/>` + circ(cx - 8, cy - 4, 4, "#bdbdbd") + circ(cx + 12, cy + 5, 3.5, "#4a4a4a") + circ(cx - 22, cy + 6, 3, "#c4c4c4");
    return s;
  };
  const vasoV = (x1, y1, x2, y2, w = 2.4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e0362c" stroke-width="${w}" stroke-linecap="round"/>`;
  const vasoA = (x1, y1, x2, y2, w = 2.4) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#2f6fdb" stroke-width="${w}" stroke-linecap="round"/>`;
  // útero sagital esquemático claro (fundo à direita, colo à esquerda)
  const uteroEsq = (x, y, s = 1, o = {}) => {
    const p = `M${x} ${y} C${x} ${y - 30 * s} ${x + 60 * s} ${y - 52 * s} ${x + 140 * s} ${y - 50 * s} C${x + 210 * s} ${y - 48 * s} ${x + 240 * s} ${y - 20 * s} ${x + 240 * s} ${y} C${x + 240 * s} ${y + 20 * s} ${x + 210 * s} ${y + 48 * s} ${x + 140 * s} ${y + 50 * s} C${x + 60 * s} ${y + 52 * s} ${x} ${y + 30 * s} ${x} ${y}Z`;
    const colo = `M${x - 70 * s} ${y - 18 * s} L${x + 10 * s} ${y - 26 * s} L${x + 10 * s} ${y + 26 * s} L${x - 70 * s} ${y + 18 * s}Z`;
    const E = (o.E || 14) * s;
    return `<path d="${colo}" fill="${K.colo}"/><path d="${p}" fill="${K.mio}"/>` + lente(x + 122 * s, y, 82 * s, E / 2, o.endo || K.endo, `stroke="${K.mio2}" stroke-width="1"`) + `<line x1="${x - 66 * s}" y1="${y}" x2="${x + 40 * s}" y2="${y}" stroke="${K.endoL}" stroke-width="${2 * s}"/>`;
  };

  /* ======================================================================
     14/12 — O endométrio ao longo do ciclo e como medir
     ====================================================================== */
  const F_CAMADAS = fig(540, 230,
    ret(30, 30, 480, 46, K.mio) + t(40, 58, "miométrio", { tam: 12, neg: true }) +
    `<path d="M30 76 H510 V92 H30Z" fill="${K.mio2}" opacity=".55"/>` +
    `<path d="M30 92 H510 V132 Q440 140 380 132 Q300 124 220 132 Q140 140 30 132Z" fill="${K.endo}"/>` +
    [60, 120, 180, 240, 300, 360, 420, 480].map(x => `<path d="M${x} 92 Q${x + 6} 110 ${x} 128" stroke="${K.mio2}" stroke-width="2" fill="none"/>`).join("") +
    `<line x1="30" y1="140" x2="510" y2="140" stroke="${K.txt}" stroke-width="2.5"/>` +
    `<path d="M30 148 Q140 156 220 148 Q300 140 380 148 Q440 156 510 148 V188 H30Z" fill="${K.endo}"/>` +
    [90, 150, 210, 270, 330, 390, 450].map(x => `<path d="M${x} 152 Q${x - 6} 170 ${x} 186" stroke="${K.mio2}" stroke-width="2" fill="none"/>`).join("") +
    `<path d="M30 188 H510 V204 H30Z" fill="${K.mio2}" opacity=".55"/>` + ret(30, 204, 480, 20, K.mio) +
    rot(390, 22, 350, 84, "camada basal (fica)", { tam: 11 }) + rot(150, 22, 160, 112, "camada funcional (cresce e descama)", { tam: 11 }) +
    rot(400, 172, 470, 141, "linha média = encontro das duas faces", { tam: 11, ali: "end", cor: K.verde }) +
    t(40, 118, "glândulas", { tam: 10, cor: K.fraco }),
    "Parede anterior em cima, posterior embaixo. O ultrassom mede as duas camadas funcionais + basais juntas (“camada dupla”).");

  const panel4 = (x, nome, faixa, tipo, E) => tela(x, 8, 124, 104, utUS(124, 104, tipo, { E }), "") + t(x + 62, 130, nome, { ali: "middle", neg: true, tam: 12 }) + t(x + 62, 146, faixa, { ali: "middle", tam: 11, cor: K.fraco });
  const F_CICLO = fig(540, 300,
    panel4(6, "menstrual", "1–4 mm, irregular", "menst") + panel4(140, "proliferativo", "5–7 mm, trilaminar", "tri", 5) +
    panel4(274, "periovulatório", "até ~11 mm, trilaminar", "peri", 8.5) + panel4(408, "secretor", "7–16 mm, ecogênico", "sec", 10) +
    // curvas hormonais
    ret(20, 166, 500, 110, "#fff", `stroke="#e4e0d5"`) +
    `<path d="M30 260 C80 258 110 240 160 205 C185 188 200 186 214 200 C232 220 260 232 300 226 C340 220 380 214 420 230 C460 248 490 258 510 260" stroke="${K.ouro}" stroke-width="3" fill="none"/>` +
    `<path d="M30 262 L200 262 C240 260 280 200 330 184 C380 176 420 196 460 240 C480 256 500 262 510 262" stroke="${K.verde}" stroke-width="3" fill="none"/>` +
    t(36, 228, "estrogênio", { cor: K.ouro, neg: true, tam: 12 }) + t(360, 178, "progesterona", { cor: K.verde, neg: true, tam: 12 }) +
    `<line x1="214" y1="170" x2="214" y2="272" stroke="${K.alerta}" stroke-dasharray="4 3"/>` + t(218, 182, "ovulação (~14º dia)", { tam: 11, cor: K.alerta }) +
    t(30, 290, "dia 1", { tam: 11, cor: K.fraco }) + t(500, 290, "dia 28", { tam: 11, cor: K.fraco, ali: "end" }),
    "O estrogênio faz o endométrio crescer (trilaminar); a progesterona o transforma em secretor (ecogênico).");

  const F_MEDIDA = par(
    fig(270, 210, tela(10, 10, 250, 170, utUS(250, 170, "sec", { E: 13 }) +
      `<line x1="125" y1="69" x2="125" y2="121" stroke="#7fd3ff" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M120 69h10M125 64v10M120 121h10M125 116v10" stroke="#7fd3ff" stroke-width="2"/>` +
      `<text x="134" y="62" fill="#7fd3ff" font-size="12" font-weight="700">11 mm</text>`, "sagital mediano") +
      t(135, 200, "maior espessura, interface a interface", { ali: "middle", tam: 11 })),
    fig(270, 210, tela(10, 10, 250, 170, utUS(250, 170, "liq", { E: 10 }) +
      U.cal(125, 79, 125, 87, "") + U.cal(125, 103, 125, 111, "") +
      `<text x="108" y="78" fill="#7fd3ff" font-size="12" font-weight="700">a</text><text x="134" y="122" fill="#7fd3ff" font-size="12" font-weight="700">b</text>` +
      `<text x="160" y="96" fill="#e8e8e8" font-size="11">líquido</text>`, "com líquido na cavidade") +
      t(135, 200, "espessura = a + b (o líquido não entra)", { ali: "middle", tam: 11, cor: K.alerta, neg: true }))
  );

  const F_ERROS = fig(540, 200,
    uteroEsq(90, 100, .8, { E: 18 }) +
    `<line x1="200" y1="78" x2="200" y2="122" stroke="${K.verde}" stroke-width="2.5"/>` + t(196, 70, "certo: perpendicular", { tam: 11, cor: K.verde, neg: true, ali: "middle" }) +
    `<line x1="160" y1="74" x2="236" y2="128" stroke="${K.alerta}" stroke-width="2.5"/>` + t(130, 168, "errado: oblíquo (superestima)", { tam: 11, cor: K.alerta, neg: true }) +
    ret(320, 30, 200, 140, "#fff", `stroke="#e4e0d5" rx="8"`) +
    t(334, 54, "Erros que mais acontecem", { neg: true, tam: 12 }) +
    t(334, 78, "• medir no transversal", { tam: 11.5 }) + t(334, 98, "• régua oblíqua ao eixo", { tam: 11.5 }) +
    t(334, 118, "• incluir o halo hipoecoico", { tam: 11.5 }) + t(334, 138, "• somar o líquido da cavidade", { tam: 11.5 }) + t(334, 158, "• corte fora do plano mediano", { tam: 11.5 }),
    "A régua cruza o endométrio em ângulo reto com a linha média, na parte mais espessa.");

  C("2026-12-14", "40 min", `
${lead("O endométrio é a única camada do corpo que nasce, cresce, se transforma e é descartada todo mês. Por isso a mesma espessura pode ser normal num dia e anormal em outro. Hoje você vai entender <b>o que</b> o ultrassom está vendo em cada fase, <b>por que</b> a imagem muda e <b>como</b> medir do jeito que a prova (e a IETA) pede.")}

<h3>1. O que é o endométrio, na imagem</h3>
${F_CAMADAS}
<p>O endométrio forra a cavidade uterina e tem duas partes:</p>
<ul>
<li><b>Camada basal</b>: fina, junto ao miométrio; não descama. É a "raiz" que regenera tudo depois da menstruação.</li>
<li><b>Camada funcional</b>: a parte que cresce com os hormônios e descama na menstruação. É ela que muda de espessura e de aspecto.</li>
</ul>
<p>A cavidade uterina é <b>virtual</b>: as faces anterior e posterior ficam encostadas. O encontro das duas faces aparece como uma <b>linha ecogênica central</b> — a <b>linha média</b>. Quando medimos o endométrio no sagital, a régua atravessa as <b>duas faces juntas</b>; por isso se fala em <b>"camada dupla"</b>.</p>
${caixa("dica", "Tradução dos termos", "<b>Ecogênico/hiperecoico</b> = devolve muito eco = claro. <b>Hipoecoico</b> = devolve pouco = escuro. Quem gera eco são as <b>interfaces</b> (limites entre tecidos diferentes). Guarde isso: explica todos os padrões do ciclo.")}

<h3>2. Por que a imagem muda ao longo do ciclo</h3>
${F_CICLO}
<h4>Menstruação (dias 1–4)</h4>
<p>A camada funcional está descamando. O endométrio fica <b>fino (1–4 mm)</b>, às vezes irregular, com pontos de sangue e coágulos. Bom momento para olhar o miométrio, mas ruim para procurar lesões da cavidade: coágulo simula pólipo.</p>
<h4>Fase proliferativa (folicular) — o padrão trilaminar</h4>
<p>O estrogênio produzido pelos folículos faz a camada funcional crescer: glândulas retas, estroma com muito <b>edema</b> (água). Água tem poucas interfaces → a camada funcional fica <b>hipoecoica</b>. Já a basal e a linha média continuam <b>ecogênicas</b>. Resultado: <b>linha clara – faixa escura – linha clara central – faixa escura – linha clara</b>. É o <b>padrão trilaminar</b> (também chamado "em grão de café" ou "em três linhas").</p>
<p>Espessura típica: 5–7 mm no início, chegando a ~10–11 mm perto da ovulação. Perto da ovulação também é normal ver <b>muco no canal cervical</b> e <b>pequena quantidade de líquido livre</b> no fundo de saco.</p>
<h4>Fase secretora (lútea) — o endométrio ecogênico</h4>
<p>Depois da ovulação, a progesterona do corpo lúteo transforma o endométrio: as glândulas ficam <b>tortuosas e cheias de secreção</b>. Cada glândula dilatada cria muitas interfaces → o endométrio todo fica <b>hiperecogênico e homogêneo</b>, e o padrão trilaminar desaparece. Pense numa <b>esponja encharcada</b>: cheia de paredinhas que refletem o som. Espessura típica: <b>7–16 mm</b>.</p>
<table><tr><th>Fase</th><th>Hormônio</th><th>Aspecto</th><th>Espessura (camada dupla)</th></tr>
<tr><td>Menstrual</td><td>queda de ambos</td><td>fino, irregular</td><td>1–4 mm</td></tr>
<tr><td>Proliferativa inicial</td><td>estrogênio subindo</td><td>trilaminar fino</td><td>5–7 mm</td></tr>
<tr><td>Periovulatória</td><td>pico de estrogênio</td><td>trilaminar espesso, muco cervical</td><td>até ~11 mm</td></tr>
<tr><td>Secretora</td><td>progesterona</td><td>hiperecogênico homogêneo</td><td>7–16 mm</td></tr>
<tr><td>Pós-menopausa</td><td>sem estímulo</td><td>fino, linear</td><td>≤ 4–5 mm</td></tr></table>
${caixa("cuidado", "A consequência prática", "Na mulher que menstrua <b>não existe um corte único</b> de espessura: 14 mm é normal no 23º dia e suspeito no 6º. Por isso o laudo deve trazer a <b>DUM</b> (data da última menstruação) ou o dia do ciclo.")}
${exemplo("Exemplo", "Mulher de 30 anos, ciclos regulares, DUM há 22 dias. Endométrio de 13 mm, hiperecogênico e homogêneo. Leitura: <b>endométrio secretor, normal para a fase</b>. A mesma imagem no 7º dia do ciclo já mereceria atenção.")}

<h4>Quando o hormônio vem de fora</h4>
<p>Tudo o que dá <b>progestagênio contínuo</b> impede o crescimento e deixa o endométrio <b>fino e homogêneo</b> (em geral 2–5 mm), sem o padrão trilaminar: contraceptivo combinado, pílula só de progestagênio, implante, injetável trimestral e DIU com levonorgestrel. Ou seja, “endométrio fino” numa usuária de DIU hormonal é o esperado, não atrofia patológica.</p>
<p>Na <b>gestação inicial</b> a progesterona do corpo lúteo transforma o endométrio em <b>decídua</b>: espesso, muito ecogênico, às vezes com pequeno líquido central. Antes de chamar de “espessado”, confira a DUM e, na dúvida, o β-hCG.</p>
${caixa("dica", "Técnica que melhora a imagem", "Bexiga <b>vazia</b> · transdutor transvaginal de alta frequência · <b>zoom</b> até o útero ocupar 2/3 da tela · foco na altura do endométrio · ganho que não “queime” a linha média · sagital <b>e</b> transversal (no transversal você confere se a lesão é central ou de uma parede). Paciente sem atividade sexual: via abdominal com bexiga cheia ou via transretal.")}
<h3>3. Qual fase é melhor para procurar pólipo?</h3>
<p>O pólipo é <b>ecogênico</b>. Na fase proliferativa ele aparece como uma <b>mancha clara sobre um fundo escuro</b> (trilaminar): contraste alto. Na fase secretora o endométrio inteiro fica claro e o pólipo "some" no meio dele — é como procurar uma bola branca na neve.</p>
${caixa("prova", "Na prova (2022)", "“O pólipo é melhor identificado na segunda fase do ciclo” foi alternativa <b>errada</b>. A melhor fase é a <b>proliferativa (primeira fase)</b>, logo após o fim da menstruação.")}

<h3>4. Como medir (padrão IETA)</h3>
${F_MEDIDA}
<ol>
<li><b>Corte sagital mediano</b>: mostrar o endométrio inteiro, do fundo até o canal cervical, com a linha média visível.</li>
<li>Escolher o <b>ponto de maior espessura</b>.</li>
<li>Colocar a régua <b>perpendicular à linha média</b>, de interface ecogênica a interface ecogênica (a borda entre endométrio e miométrio), atravessando <b>as duas camadas</b>.</li>
<li><b>Não incluir o halo hipoecoico</b> que contorna o endométrio: ele é o <b>miométrio interno (zona juncional)</b>, o mesmo que você estudou no MUSA.</li>
<li><b>Com líquido na cavidade</b>: medir a parede anterior e a posterior <b>separadamente</b> e <b>somar</b>. O líquido não é endométrio.</li>
<li>Se houver <b>lesão focal</b> (pólipo, mioma), medir e descrever a lesão à parte.</li>
</ol>
${exemplo("Conta", "Cavidade com 5 mm de líquido anecoico. Parede anterior: 3 mm; posterior: 4 mm. Espessura endometrial = 3 + 4 = <b>7 mm</b>. Errado seria medir de ponta a ponta (12 mm) e chamar de espessado.")}
${F_ERROS}
${caixa("prova", "Na prova (2019)", "Com líquido na cavidade, a correta era “deve ser medida a espessura das paredes anterior e posterior separadamente”. Erradas: incluir o líquido, calcular o volume do conteúdo, dispensar a descrição do conteúdo, exigir RM.")}
${caixa("cuidado", "Fino não é sinônimo de normal", "Endométrio fino ou trilaminar <b>não exclui lesão focal</b>. Se a linha média está deformada ou há uma área ecogênica localizada, descreva — e considere histerossonografia.")}

${pense("Por que o endométrio secretor é claro, se tem tanta secreção (líquido)?", "Porque o líquido está distribuído em milhares de glândulas pequenas e tortuosas: cada parede de glândula é uma interface que reflete o som. Muitas interfaces = imagem clara. Uma coleção grande de líquido (sem paredes dentro) é que seria escura.")}
${pense("Halo escuro de 2 mm em volta do endométrio de 9 mm. A medida é 9 ou 13 mm?", "<b>9 mm</b>. O halo é miométrio interno (zona juncional) e fica de fora.")}
${pense("Mulher de 26 anos no 10º dia do ciclo com endométrio trilaminar de 8 mm. Precisa investigar?", "Não. É endométrio proliferativo tardio normal. Não transforme fisiologia em doença.")}
${resumo([
  "Linha média = encontro das duas faces; a medida é da camada dupla.",
  "Menstrual fino (1–4 mm) · proliferativo trilaminar (estrogênio) · secretor hiperecogênico (progesterona, 7–16 mm).",
  "Na menacme não há corte único: interpretar com a DUM.",
  "Pólipo se vê melhor na fase proliferativa (contraste).",
  "Medir: sagital mediano, maior espessura, perpendicular, sem o halo; com líquido, somar as paredes.",
  "Muco cervical e pouco líquido livre perto da ovulação são fisiológicos."
])}
<p class="ref muted small">Leitura: Leone et al. IETA, UOG 2010;35:103-12; capítulos de endométrio do Rumack.</p>`);

  /* ======================================================================
     15/12 — Termos IETA
     ====================================================================== */
  const mini = (x, y, tit, inner) => tela(x, y, 120, 84, A.setor(60, 4, 78, .62) + elip(60, 48, 50, 22, "#585858") + inner, "") + t(x + 60, y + 100, tit, { ali: "middle", tam: 11 });
  const F_ECO = fig(540, 268,
    t(12, 18, "Uniforme", { neg: true, tam: 12, cor: K.verde }) +
    mini(12, 26, "hiperecogênico", lente(60, 48, 38, 8, "#d4d4d4")) +
    mini(142, 26, "isoecogênico", lente(60, 48, 38, 8, "#787878", `stroke="#a0a0a0"`)) +
    mini(272, 26, "hipoecogênico", lente(60, 48, 38, 8, "#383838")) +
    mini(402, 26, "trilaminar", lente(60, 48, 38, 8, "#2e2e2e", `stroke="#e6e6e6" stroke-width="2"`) + `<line x1="26" y1="48" x2="94" y2="48" stroke="#ededed" stroke-width="2"/>`) +
    t(12, 148, "Não uniforme", { neg: true, tam: 12, cor: K.alerta }) +
    mini(12, 156, "heterogêneo", lente(60, 48, 38, 9, "#8f8f8f") + circ(50, 46, 5, "#c8c8c8") + circ(70, 50, 4, "#4a4a4a") + circ(40, 50, 3, "#bdbdbd")) +
    mini(142, 156, "cistos regulares", lente(60, 48, 38, 9, "#c8c8c8") + circ(48, 47, 3, "#151515") + circ(62, 50, 3, "#151515") + circ(76, 46, 3, "#151515")) +
    mini(272, 156, "cistos irregulares", lente(60, 48, 38, 9, "#a8a8a8") + `<path d="M44 44 l6 -2 l3 5 l-4 4 l-6 -1z M66 46 l8 1 l-1 6 l-7 -2z" fill="#151515"/>`) +
    t(470, 196, "uniforme: favorece", { ali: "middle", tam: 11, cor: K.verde }) + t(470, 212, "benigno", { ali: "middle", tam: 11, cor: K.verde }) +
    t(470, 232, "não uniforme: atenção", { ali: "middle", tam: 11, cor: K.alerta }),
    "Ecogenicidade do endométrio pela IETA.");

  // painéis maiores (o grão do speckle apagaria detalhes finos num painel pequeno)
  const grande = (x, y, tit, inner) => tela(x, y, 255, 118, A.setor(127, 4, 112, 1.0) + elip(127, 62, 110, 44, "#555") + inner, "") + t(x + 127, y + 136, tit, { ali: "middle", tam: 12, neg: true });
  const F_LINHA = fig(540, 310,
    grande(10, 8, "linear", lente(127, 62, 86, 17, "#8a8a8a") + `<line x1="50" y1="62" x2="204" y2="62" stroke="#fff" stroke-width="4"/>`) +
    grande(275, 8, "não linear (ondulada)", lente(127, 62, 86, 17, "#8a8a8a") + `<path d="M50 62 Q88 44 127 62 T204 62" stroke="#fff" stroke-width="4" fill="none"/>`) +
    grande(10, 160, "irregular", lente(127, 62, 86, 17, "#8a8a8a") + `<path d="M50 62 L70 54 L82 70 L102 50 L118 74 L140 52 L160 70 L180 56 L204 62" stroke="#fff" stroke-width="4" fill="none"/>`) +
    grande(275, 160, "não definida", lente(127, 62, 86, 17, "#8a8a8a")),
    "Linha média: linear sugere cavidade sem lesão que a desloque; ondulada ou irregular, procurar lesão.");

  const F_JUNCAO = fig(540, 310,
    grande(10, 8, "regular", lente(127, 62, 88, 18, "#c8c8c8")) +
    grande(275, 8, "irregular", `<path d="M40 62 Q48 46 62 48 Q72 34 86 42 Q100 30 114 40 Q128 30 142 40 Q156 32 168 44 Q184 42 192 52 Q206 56 214 62 Q204 72 190 74 Q178 88 164 80 Q148 92 134 82 Q118 94 104 82 Q88 92 76 80 Q58 84 50 74Z" fill="#c8c8c8"/>`) +
    grande(10, 160, "interrompida", lente(127, 62, 88, 18, "#c8c8c8") + `<path d="M106 54 Q110 34 118 22 Q128 10 140 16 Q150 24 146 38 Q144 48 150 54Z" fill="#cfcfcf"/>`) +
    grande(275, 160, "não definida", lente(127, 62, 88, 18, "#7a7a7a")),
    "Junção endométrio-miométrio. “Interrompida” = o tecido do endométrio atravessa a borda e entra no miométrio: alerta de invasão.");

  const vaso = (inner) => tela(0, 0, 120, 84, A.setor(60, 4, 78, .62) + elip(60, 48, 50, 22, "#6f6f6f") + lente(60, 48, 40, 11, "#c8c8c8") + inner, "");
  const gv = (x, y, tit, sub, inner) => `<g transform="translate(${x} ${y})">${vaso(inner)}</g>` + t(x + 60, y + 100, tit, { ali: "middle", tam: 11, neg: true }) + t(x + 60, y + 115, sub, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_VASOS = fig(540, 270,
    gv(12, 8, "vaso dominante único", "pedículo → pólipo", vasoV(60, 72, 60, 50) + vasoV(60, 54, 52, 44, 1.6) + vasoV(60, 54, 68, 44, 1.6)) +
    gv(142, 8, "múltiplos, origem focal", "de um só ponto", vasoV(60, 70, 50, 46, 1.8) + vasoV(60, 70, 60, 42, 1.8) + vasoV(60, 70, 70, 46, 1.8)) +
    gv(272, 8, "múltiplos, multifocais", "vários pontos → câncer", vasoV(34, 66, 38, 46, 1.8) + vasoV(52, 70, 54, 44, 1.8) + vasoA(70, 70, 68, 46, 1.8) + vasoV(86, 64, 82, 46, 1.8)) +
    gv(402, 8, "dispersos", "→ inespecífico", circ(40, 46, 2, "#e0362c") + circ(58, 52, 2, "#2f6fdb") + circ(76, 44, 2, "#e0362c") + circ(84, 52, 2, "#e0362c")) +
    gv(142, 140, "fluxo circular", "anel em volta → mioma submucoso", `<circle cx="60" cy="48" r="13" fill="#9a9a9a"/><circle cx="60" cy="48" r="14" fill="none" stroke="#e0362c" stroke-width="2.4" stroke-dasharray="7 4"/>`) +
    `<g transform="translate(300 150)">` + ret(0, 0, 220, 96, "#fff", `stroke="#e4e0d5" rx="8"`) + t(12, 22, "Escore de cor (subjetivo)", { neg: true, tam: 12 }) +
    [["1", "sem fluxo"], ["2", "fluxo mínimo"], ["3", "moderado"], ["4", "abundante"]].map(([n, d], i) => circ(22, 40 + i * 15, 5, ["#d9d9d9", "#f3b3ad", "#e46a5f", "#c0281c"][i]) + t(34, 44 + i * 15, `${n} — ${d}`, { tam: 11 })).join("") + `</g>`,
    "Padrões vasculares da IETA (Doppler colorido ou power).");

  const F_HSN_TERMOS = fig(540, 200,
    tela(10, 10, 160, 140, A.setor(80, 4, 134, .62) + elip(80, 80, 66, 40, "#6f6f6f") + lente(80, 80, 52, 14, "#050505") + `<path d="M40 80 Q80 92 120 80" stroke="#d8d8d8" stroke-width="3" fill="none"/>` + `<path d="M40 80 Q80 68 120 80" stroke="#d8d8d8" stroke-width="3" fill="none" transform="translate(0 -10)"/>` + elip(84, 78, 13, 9, "#cfcfcf") + `<line x1="84" y1="87" x2="84" y2="94" stroke="#cfcfcf" stroke-width="3"/>`, "pediculada") +
    tela(190, 10, 160, 140, A.setor(80, 4, 134, .62) + elip(80, 80, 66, 40, "#6f6f6f") + lente(80, 80, 52, 14, "#050505") + `<path d="M40 70 Q80 58 120 70" stroke="#d8d8d8" stroke-width="3" fill="none"/>` + `<path d="M40 90 Q60 92 66 90 Q80 74 96 90 Q110 92 120 90" stroke="#d8d8d8" stroke-width="3" fill="#cfcfcf"/>`, "séssil") +
    tela(370, 10, 160, 140, A.setor(80, 4, 134, .62) + elip(80, 80, 66, 40, "#6f6f6f") + lente(80, 80, 52, 14, "#050505") + `<path d="M34 80 Q46 66 58 70 Q70 62 84 68 Q98 62 112 70 Q122 74 126 80 Q110 84 96 82 Q80 84 64 82 Q48 84 34 80Z" fill="#cfcfcf"/>`, "extensa (≥ 25%)") +
    t(90, 170, "base estreita (haste)", { ali: "middle", tam: 11 }) + t(270, 170, "base larga", { ali: "middle", tam: 11 }) + t(450, 170, "ocupa ≥ 25% da superfície", { ali: "middle", tam: 11 }) +
    t(270, 192, "Com soro na cavidade, mede-se cada parede separadamente.", { ali: "middle", tam: 11, cor: K.fraco }),
    "Descritores IETA na histerossonografia.");

  C("2026-12-15", "40 min", `
${lead("Imagine dois médicos olhando o mesmo endométrio: um escreve “espessado e irregular”, o outro “heterogêneo com linha média borrada”. Estão falando da mesma coisa? Ninguém sabe. A <b>IETA</b> resolveu isso criando um <b>dicionário</b>: termos com definição precisa para descrever o endométrio. Hoje você vai aprender cada termo, o que ele significa fisicamente e o que costuma sugerir.")}

<h3>1. O que é a IETA</h3>
<p><b>International Endometrial Tumor Analysis</b> (Leone et al., <i>Ultrasound Obstet Gynecol</i>, 2010). É um consenso de especialistas que define termos, definições e medidas para descrever o endométrio e as lesões da cavidade em três situações: <b>escala de cinza</b>, <b>Doppler</b> e <b>histerossonografia</b>.</p>
<ul>
<li>É o equivalente do <b>MUSA</b> (miométrio, semana 2) e do <b>IOTA</b> (anexos, semana 4) para o endométrio.</li>
<li>O objetivo é <b>padronizar a descrição</b>. Estudos posteriores do grupo mostraram quais termos se associam a pólipo, hiperplasia ou câncer — mas o diagnóstico final continua sendo histológico.</li>
</ul>
${caixa("dica", "Como usar na prática", "Descreva em ordem: <b>espessura → ecogenicidade → linha média → junção endométrio-miométrio → líquido → Doppler (escore e padrão)</b>. Se fizer sempre nessa sequência, não esquece nada — nem no laudo, nem na prova prática.")}

<h3>2. Espessura</h3>
<p>Já vista ontem: <b>camada dupla</b> no sagital mediano, sem o halo; com líquido, <b>soma das paredes</b>. Lesão focal é medida em três diâmetros.</p>

<h3>3. Ecogenicidade</h3>
${F_ECO}
<p>A IETA divide em dois grandes grupos:</p>
<ul>
<li><b>Uniforme</b>: o endométrio tem o mesmo aspecto em toda a extensão — <b>hiperecogênico, isoecogênico</b> (igual ao miométrio), <b>hipoecogênico</b> ou <b>trilaminar</b>. As três camadas do trilaminar contam como padrão uniforme porque são simétricas e regulares.</li>
<li><b>Não uniforme</b>: <b>heterogêneo</b> (áreas de ecogenicidades diferentes), endométrio com <b>cistos regulares</b> (redondos, de paredes lisas) ou com <b>cistos irregulares</b>.</li>
</ul>
<p><b>Significado:</b> a uniformidade reflete um tecido organizado. Endométrio heterogêneo, com cistos irregulares, sugere tecido desorganizado — mais associado a câncer. Cistos regulares pequenos aparecem em pólipos, hiperplasia sem atipia, atrofia cística e no endométrio do tamoxifeno.</p>

<h3>4. Linha média</h3>
${F_LINHA}
<p>A linha média é a interface entre as duas faces da cavidade. Ela pode ser <b>linear</b>, <b>não linear</b> (ondulada), <b>irregular</b> ou <b>não definida</b>.</p>
<p><b>Por que importa:</b> uma lesão focal (pólipo, mioma submucoso) <b>empurra</b> a linha média e a deixa ondulada ou desviada — muitas vezes a pista mais precoce do pólipo é justamente uma linha média que "faz uma curva". Uma linha média que desaparece em endométrio espesso e heterogêneo sugere tecido que ocupa toda a cavidade.</p>

<h3>5. Junção endométrio-miométrio</h3>
${F_JUNCAO}
<p>É a borda entre o endométrio e o miométrio (o halo hipoecoico fica do lado de fora dela). Termos: <b>regular</b>, <b>irregular</b>, <b>interrompida</b> ou <b>não definida</b>.</p>
<ul>
<li><b>Regular</b>: o endométrio está "contido". Em espessamento com junção regular e preservada, pense primeiro em pólipo ou hiperplasia.</li>
<li><b>Interrompida</b>: o tecido endometrial atravessa a borda e entra no miométrio. É o termo que mais sugere <b>invasão miometrial por câncer</b>.</li>
<li><b>Irregular</b>: borda serrilhada; aparece também na adenomiose (semana 2).</li>
</ul>
${caixa("prova", "Na prova (2019)", "Os casos falavam em “interface endométrio-miométrio bem definida” e “pedículo vascular” para concluir <b>pólipo</b>. É a linguagem IETA aplicada.")}

<h3>6. Líquido intracavitário</h3>
<p>Quando há líquido separando as faces, descreva o aspecto: <b>anecoico</b> (preto, líquido "limpo"), <b>ecos de baixo nível</b> (pontinhos finos: muco, pus, sangue antigo), <b>vidro fosco</b> (cinza homogêneo, típico de <b>sangue</b> — hematometra) ou <b>misto</b>.</p>
<p>O líquido funciona como uma <b>histerossonografia natural</b>: separa as paredes e ajuda a ver lesões. E lembre: ele <b>não entra</b> na espessura.</p>

<h3>7. Doppler: escore de cor e padrão vascular</h3>
${F_VASOS}
<p>O <b>escore de cor</b> é uma impressão subjetiva da quantidade de fluxo no endométrio: <b>1</b> sem fluxo, <b>2</b> mínimo, <b>3</b> moderado, <b>4</b> abundante.</p>
<p>O <b>padrão vascular</b> diz mais que a quantidade, porque reflete a <b>arquitetura</b> da lesão:</p>
<ul>
<li><b>Vaso dominante único</b> (com ou sem ramos), que entra pela base: é o <b>eixo vascular do pólipo</b> (o pedículo). Imagine uma cereja presa ao cabo.</li>
<li><b>Múltiplos vasos de origem focal</b>: vários vasos que saem de um mesmo ponto da junção.</li>
<li><b>Múltiplos vasos de origem multifocal</b>: vasos entrando por vários pontos da junção, desorganizados — padrão associado ao <b>câncer</b>, que recruta vasos de todo lado.</li>
<li><b>Vasos dispersos</b>: pontinhos isolados, sem origem definida — inespecífico.</li>
<li><b>Fluxo circular</b>: anel de vasos em volta da lesão — vasos da pseudocápsula do <b>mioma submucoso</b>.</li>
</ul>
${caixa("conta", "Ajuste do Doppler (IETA)", "PRF/escala <b>0,3–0,9 kHz</b> · filtro de parede <b>30–50 Hz</b> · ganho reduzido até sumirem os artefatos · caixa de cor cobrindo o endométrio e um pouco do miométrio. Com escala alta, os vasos lentos do endométrio simplesmente não aparecem.")}

<h3>8. Na histerossonografia</h3>
${F_HSN_TERMOS}
<ul>
<li><b>Localizada</b> (&lt; 25% da superfície da cavidade) × <b>extensa</b> (≥ 25%).</li>
<li><b>Pediculada</b> (base estreita, com haste) × <b>séssil</b> (base larga).</li>
<li>Superfície: <b>lisa, ondulada, polipoide ou irregular</b>.</li>
<li>Medir <b>cada parede</b> sem o soro.</li>
</ul>

<h3>Termo IETA e o que costuma sugerir</h3>
<table><tr><th>Achado</th><th>Costuma sugerir</th></tr>
<tr><td>Focal, hiperecoico, borda brilhante, vaso único, junção regular</td><td>pólipo</td></tr>
<tr><td>Difuso, uniforme, cistos regulares, junção regular</td><td>hiperplasia sem atipia, endométrio do tamoxifeno, atrofia cística</td></tr>
<tr><td>Heterogêneo, linha média não definida, junção interrompida, vasos multifocais</td><td>câncer</td></tr>
<tr><td>Hipoecoico, sombras, fluxo circular, coberto pelo endométrio</td><td>mioma submucoso</td></tr>
<tr><td>Líquido em vidro fosco distendendo a cavidade</td><td>hematometra</td></tr></table>
<p>São <b>associações</b>, não diagnósticos: o objetivo do laudo é descrever bem e dizer quando a histologia é necessária.</p>
${caixa("cuidado", "Erros comuns", "<b>1.</b> Confundir o halo (zona juncional) com junção “irregular”. <b>2.</b> Chamar o endométrio secretor normal de “heterogêneo”: ele é hiperecogênico <b>uniforme</b>. <b>3.</b> Doppler com escala alta, que apaga os vasos lentos e faz um câncer parecer “sem fluxo”. <b>4.</b> Esquecer de dizer o dia do ciclo, o uso de hormônio ou de tamoxifeno.")}
<h3>9. Montando o laudo com a IETA</h3>
${exemplo("Exemplo de descrição", "“Endométrio com 12 mm (camada dupla), ecogenicidade não uniforme por imagem focal hiperecogênica de 10 × 7 mm na parede posterior, com cistos regulares; linha média ondulada; junção endométrio-miométrio regular. Ao Doppler, escore de cor 2 com vaso dominante único. Aspecto sugestivo de pólipo endometrial.”")}
${pense("Endométrio espesso, heterogêneo, linha média não definida, junção interrompida e vasos multifocais. O que sugere?", "Câncer de endométrio, com possível invasão miometrial. Indica amostragem histológica.")}
${pense("Lesão intracavitária com anel de vasos em volta e sombras posteriores. Pólipo ou mioma?", "Mioma submucoso: fluxo circular (pseudocápsula) e sombras. O pólipo tem vaso único central e não faz sombra.")}
${resumo([
  "IETA = dicionário do endométrio (Leone, 2010): escala de cinza, Doppler e histerossonografia.",
  "Ordem: espessura · ecogenicidade · linha média · junção · líquido · Doppler.",
  "Uniforme (hiper, iso, hipo, trilaminar) × não uniforme (heterogêneo, cistos regulares/irregulares).",
  "Junção: regular, irregular, interrompida (alerta de invasão), não definida.",
  "Líquido: anecoico, baixo nível, vidro fosco (sangue), misto.",
  "Vasos: único = pólipo · multifocal = câncer · circular = mioma submucoso. Escore 1 a 4.",
  "Histerossonografia: localizada &lt; 25% × extensa ≥ 25%; pediculada × séssil."
])}
<p class="ref muted small">Leitura: Leone et al., UOG 2010;35:103-12 (as figuras do artigo resumem todos os termos).</p>`);

  /* ======================================================================
     16/12 — Sangramento uterino anormal (PALM-COEIN)
     ====================================================================== */
  const letra = (x, y, L, nome, dica, cor) => circ(x, y, 15, cor) + t(x, y + 6, L, { ali: "middle", cor: "#fff", neg: true, tam: 16 }) + t(x + 24, y - 1, nome, { neg: true, tam: 12.5 }) + t(x + 24, y + 14, dica, { tam: 10.5, cor: K.fraco });
  const F_PALM = fig(540, 300,
    ret(10, 10, 255, 280, "#f3ece9", `rx="10"`) + ret(275, 10, 255, 280, "#eef3ef", `rx="10"`) +
    t(137, 34, "PALM — estruturais", { ali: "middle", neg: true, tam: 13, cor: K.alerta }) + t(137, 50, "a imagem pode mostrar", { ali: "middle", tam: 11, cor: K.fraco }) +
    t(402, 34, "COEIN — não estruturais", { ali: "middle", neg: true, tam: 13, cor: K.verde }) + t(402, 50, "a imagem costuma ser normal", { ali: "middle", tam: 11, cor: K.fraco }) +
    letra(34, 82, "P", "Pólipo", "focal, ecogênico, vaso único", K.alerta) +
    letra(34, 132, "A", "Adenomiose", "MUSA: assimetria, cistos, estrias", K.alerta) +
    letra(34, 182, "L", "Leiomioma", "SM (submucoso) × O (outros)", K.alerta) +
    letra(34, 232, "M", "Malignidade e hiperplasia", "espessamento, junção, vasos", K.alerta) +
    letra(299, 76, "C", "Coagulopatia", "ex.: doença de von Willebrand", K.verde) +
    letra(299, 120, "O", "Ovulatória (disfunção)", "SOP, tireoide, extremos de idade", K.verde) +
    letra(299, 164, "E", "Endometrial", "falha local da hemostasia", K.verde) +
    letra(299, 208, "I", "Iatrogênica", "DIU, anticoagulante, hormônios", K.verde) +
    letra(299, 252, "N", "Não classificada", "nicho de cesárea, MAV…", K.verde),
    "PALM-COEIN (FIGO): o ultrassom procura as causas PALM; se não acha, o raciocínio vai para COEIN.");

  const caixaF = (x, y, w, h, txt, cor = K.verde, sub) => ret(x, y, w, h, "#fff", `stroke="${cor}" stroke-width="2" rx="8"`) + t(x + w / 2, y + (sub ? h / 2 - 2 : h / 2 + 4), txt, { ali: "middle", neg: true, tam: 12, cor }) + (sub ? t(x + w / 2, y + h / 2 + 13, sub, { ali: "middle", tam: 10.5, cor: K.fraco }) : "");
  const F_FLUXO = fig(540, 300,
    caixaF(170, 10, 200, 40, "Sangramento uterino anormal", K.txt) +
    seta(270, 50, 270, 70, K.txt) + caixaF(170, 72, 200, 40, "β-hCG", K.alerta, "na mulher que pode engravidar") +
    seta(370, 92, 420, 92, K.alerta) + t(426, 86, "positivo →", { tam: 11, cor: K.alerta }) + t(426, 100, "gestação (aborto,", { tam: 11, cor: K.alerta }) + t(426, 114, "ectópica, mola)", { tam: 11, cor: K.alerta }) +
    seta(270, 112, 270, 134, K.txt) + t(278, 128, "negativo", { tam: 11, cor: K.fraco }) +
    caixaF(150, 136, 240, 40, "Ultrassom transvaginal", K.verde, "exame de imagem de 1ª linha") +
    seta(220, 176, 120, 210, K.alerta) + seta(320, 176, 420, 210, K.verde) +
    caixaF(20, 212, 210, 50, "Achado estrutural (PALM)", K.alerta, "pólipo, adenomiose, mioma, espessamento") +
    caixaF(310, 212, 210, 50, "Exame normal", K.verde, "pensar em COEIN (clínica e laboratório)") +
    t(125, 284, "→ histerossonografia / histeroscopia / biópsia", { ali: "middle", tam: 10.5, cor: K.fraco }) +
    t(415, 284, "→ coagulograma, TSH, ovulação, medicações", { ali: "middle", tam: 10.5, cor: K.fraco }),
    "Raciocínio no sangramento uterino anormal.");

  C("2026-12-16", "35 min", `
${lead("Sangramento uterino anormal é uma das queixas mais comuns do consultório e uma das indicações mais frequentes de ultrassom transvaginal. A FIGO organizou as causas num acrônimo — <b>PALM-COEIN</b> — que divide o problema em duas perguntas: <b>existe uma lesão que a imagem mostra?</b> Se não, <b>qual é o distúrbio funcional?</b> Entender essa lógica resolve as questões de prova que parecem “pegadinha”.")}

<h3>1. O que é sangramento uterino anormal (SUA)</h3>
<p>É qualquer sangramento do corpo uterino <b>fora do padrão normal</b> em <b>frequência, duração, regularidade ou volume</b>, ou que ocorre entre as menstruações. Pelos parâmetros da FIGO (2018), a menstruação normal tem:</p>
<table><tr><th>Parâmetro</th><th>Normal</th><th>Anormal</th></tr>
<tr><td>Frequência</td><td>a cada 24–38 dias</td><td>&lt; 24 dias (frequente) ou &gt; 38 dias (infrequente) ou ausente</td></tr>
<tr><td>Duração</td><td>até 8 dias</td><td>&gt; 8 dias (prolongada)</td></tr>
<tr><td>Regularidade</td><td>variação de até 7–9 dias entre ciclos</td><td>irregular</td></tr>
<tr><td>Volume</td><td>o que a paciente considera normal</td><td>intenso, que atrapalha a vida</td></tr></table>
<p>Termos antigos como “menorragia”, “metrorragia” e “sangramento disfuncional” foram abandonados pela FIGO, mas <b>a prova ainda usa “disfuncional”</b>: leia como <b>sangramento sem causa estrutural</b> (o “COEIN”).</p>

<h3>2. PALM-COEIN, letra por letra</h3>
${F_PALM}
<h4>PALM — causas estruturais</h4>
<ul>
<li><b>P — Pólipo</b>: lesão focal ecogênica, com vaso único (aula de quinta-feira). Clássico: sangramento <b>intermenstrual</b>.</li>
<li><b>A — Adenomiose</b>: útero globoso, paredes assimétricas, cistos e estrias (MUSA, semana 2). Clássico: menstruação intensa e dolorosa.</li>
<li><b>L — Leiomioma</b>: subdividido em <b>SM</b> (submucoso, FIGO 0–2, o que mais sangra porque deforma a cavidade) e <b>O</b> (outros).</li>
<li><b>M — Malignidade e hiperplasia</b>: espessamento endometrial, junção interrompida, vasos multifocais.</li>
</ul>
<h4>COEIN — causas não estruturais</h4>
<ul>
<li><b>C — Coagulopatia</b>: a mais comum é a <b>doença de von Willebrand</b>. Pense nela na adolescente com sangramento intenso <b>desde a menarca</b>.</li>
<li><b>O — Ovulatória</b>: sem ovulação não há progesterona; o endométrio cresce sem parar e descama de forma irregular. Causas: SOP, extremos da vida reprodutiva (adolescência e perimenopausa), hipotireoidismo, hiperprolactinemia, perda de peso e exercício intenso.</li>
<li><b>E — Endometrial</b>: ciclos ovulatórios e regulares, mas falha na hemostasia local do endométrio. É diagnóstico de exclusão.</li>
<li><b>I — Iatrogênica</b>: <b>DIU de cobre</b>, anticoagulantes, hormônios (contraceptivos, terapia hormonal), tamoxifeno.</li>
<li><b>N — Não classificada</b>: causas raras ou mal definidas, como <b>nicho de cesárea</b> (istmocele) e <b>malformação arteriovenosa</b>.</li>
</ul>
${caixa("dica", "Uma frase para lembrar", "<b>PALM é o que a imagem vê; COEIN é o que a imagem não vê.</b> Por isso, na jovem com sangramento “disfuncional”, o ultrassom mais provável é <b>normal</b>.")}
${caixa("cuidado", "Podem coexistir", "Uma mulher pode ter mioma subseroso (L-O) <b>e</b> sangramento por anovulação (O). O achado de imagem não é automaticamente a causa: o mioma subseroso não deforma a cavidade e raramente explica sangramento.")}

<h3>3. O raciocínio passo a passo</h3>
${F_FLUXO}
<ol>
<li><b>β-hCG primeiro</b> em toda mulher que pode engravidar. Sangramento pode ser abortamento, gestação ectópica ou mola — e isso muda tudo.</li>
<li><b>Ultrassom transvaginal</b> é o exame de imagem de <b>primeira linha</b>: barato, disponível e procura as causas PALM. Ressonância fica para casos selecionados (útero grande, adenomiose × mioma duvidoso, planejamento cirúrgico).</li>
<li><b>Achou lesão focal ou o endométrio está mal visto?</b> → histerossonografia (confirma e localiza) ou histeroscopia (confirma e trata).</li>
<li><b>Espessamento difuso com fatores de risco</b> (idade, obesidade, anovulação) → amostragem endometrial.</li>
<li><b>Exame normal</b> → causas COEIN: coagulograma, TSH, prolactina, avaliação da ovulação, revisão das medicações.</li>
</ol>

${caixa("dica", "Checklist do transvaginal no SUA", "<b>Útero:</b> medidas e contorno · <b>miomas</b> com localização FIGO (0–8; os tipos 0–2 = L-SM são os que mais sangram) · <b>adenomiose</b> pelos termos MUSA · <b>endométrio</b> pela IETA, com dia do ciclo · <b>cavidade</b> (lesão focal? líquido?) · <b>DIU</b> (posição) · <b>nicho</b> de cesárea · <b>ovários</b>: aspecto policístico (anovulação) e massas — um tumor produtor de estrogênio (células da granulosa) pode espessar o endométrio e causar sangramento.")}
<h3>4. O que muda com a idade</h3>
<table><tr><th>Fase</th><th>Causas mais comuns</th><th>O que o ultrassom procura</th></tr>
<tr><td>Adolescente</td><td>anovulação (eixo imaturo), coagulopatia</td><td>geralmente normal; excluir malformação obstrutiva</td></tr>
<tr><td>Menacme</td><td>gestação (β-hCG!), pólipo, mioma, adenomiose, anovulação, DIU</td><td>lesões PALM, saco gestacional, posição do DIU</td></tr>
<tr><td>Perimenopausa</td><td>anovulação, pólipo, mioma, hiperplasia</td><td>espessamento, lesões focais</td></tr>
<tr><td>Pós-menopausa</td><td><b>atrofia</b> (a mais comum); pólipo, hiperplasia; câncer em ~10%</td><td>espessura (≤ 4 mm?), lesão focal</td></tr></table>

${exemplo("Caso 1", "Mulher de 25 anos, sem contracepção hormonal, sangramento abundante de início súbito. β-hCG negativo. Ultrassom: útero e ovários normais, endométrio de 4,9 mm. Conclusão: <b>sem causa estrutural → sangramento “disfuncional” (COEIN: ovulatória/endometrial)</b>. Esse caso caiu na prova de 2018.")}
${exemplo("Caso 2", "Mulher de 45 anos com sangramento entre as menstruações. Ultrassom: lesão focal ecogênica na cavidade com vaso único no pedículo. Conclusão: <b>pólipo (P)</b>; conduta: <b>histeroscopia</b>, que diagnostica e trata. Curetagem às cegas pode deixar a lesão para trás.")}
${caixa("prova", "Na prova", "2018: jovem com sangramento súbito e ultrassom normal (endométrio 4,9 mm) → <b>sangramento uterino disfuncional</b>. 2019: jovem com sangramento disfuncional → aspecto ecográfico mais provável = <b>exame normal</b>.")}
${pense("Usuária de DIU de cobre com fluxo aumentado e útero normal. Em que letra ela se encaixa?", "<b>I — iatrogênica</b>. Mesmo assim, confira a posição do DIU (o plano coronal 3D é o melhor).")}
${pense("Adolescente de 14 anos com menstruações muito intensas desde a menarca e ultrassom normal. Qual hipótese não pode ser esquecida?", "Coagulopatia, sobretudo doença de von Willebrand — além da anovulação própria da idade.")}
${resumo([
  "SUA = alteração de frequência, duração, regularidade ou volume; “disfuncional” na prova = sem causa estrutural.",
  "PALM (estruturais): pólipo, adenomiose, leiomioma (SM/O), malignidade e hiperplasia.",
  "COEIN (não estruturais): coagulopatia, ovulatória, endometrial, iatrogênica, não classificada.",
  "β-hCG antes de tudo; ultrassom transvaginal é a 1ª linha de imagem.",
  "Lesão focal → histerossonografia/histeroscopia; exame normal → investigar COEIN.",
  "Pós-menopausa: atrofia é a causa mais comum; câncer (~10%) é o que não se pode perder."
])}
<p class="ref muted small">Leitura: Munro et al., FIGO PALM-COEIN, IJGO 2011;113:3-13 e 2018;143:393-408.</p>`);

  /* ======================================================================
     17/12 — Pós-menopausa: espessura, terapia hormonal e tamoxifeno
     ====================================================================== */
  const F_4MM = par(
    fig(270, 220, tela(10, 10, 250, 170, utUS(250, 170, "atrof") + U.cal(125, 91, 125, 99, "") + `<text x="134" y="86" fill="#7fd3ff" font-size="12" font-weight="700">3 mm</text>`, "fino, bem visto") +
      t(135, 200, "≤ 4 mm: risco de câncer muito baixo", { ali: "middle", tam: 11.5, cor: K.verde, neg: true })),
    fig(270, 220, tela(10, 10, 250, 170, utUS(250, 170, "hiper", { E: 9 }) + U.cal(125, 86, 125, 104, "") + `<text x="134" y="82" fill="#7fd3ff" font-size="12" font-weight="700">9 mm</text>`, "espessado") +
      t(135, 200, "&gt; 4 mm: investigar", { ali: "middle", tam: 11.5, cor: K.alerta, neg: true }))
  );
  const F_ALGO = fig(540, 320,
    caixaF(150, 8, 240, 40, "Sangramento na pós-menopausa", K.txt) + seta(270, 48, 270, 66, K.txt) +
    caixaF(150, 68, 240, 40, "Ultrassom transvaginal", K.verde, "endométrio bem visto?") +
    seta(200, 108, 100, 140, K.verde) + seta(340, 108, 440, 140, K.alerta) +
    caixaF(10, 142, 190, 54, "≤ 4 mm, bem visto,", K.verde, "sem lesão focal") +
    caixaF(330, 142, 200, 54, "&gt; 4 mm, mal visto", K.alerta, "ou lesão focal") +
    seta(105, 196, 105, 218, K.verde) + seta(430, 196, 430, 218, K.alerta) +
    caixaF(10, 220, 190, 50, "Conduta expectante", K.verde, "(atrofia provável)") +
    caixaF(330, 220, 200, 50, "Amostragem / histeroscopia", K.alerta, "ou histerossonografia") +
    seta(200, 250, 326, 250, K.alerta) + t(263, 240, "sangrou de novo?", { ali: "middle", tam: 10.5, cor: K.alerta, neg: true }) +
    t(270, 300, "Sangramento persistente ou recorrente = investigar, mesmo com endométrio fino.", { ali: "middle", tam: 11.5, neg: true }),
    "Algoritmo do ACOG (Committee Opinion 734, 2018), simplificado.");

  const F_VPN = fig(540, 170,
    Array.from({ length: 100 }, (_, i) => { const x = 30 + (i % 20) * 13, y = 30 + Math.floor(i / 20) * 18; return `<rect x="${x}" y="${y}" width="10" height="14" rx="2" fill="${i < 10 ? K.alerta : "#c9d3cf"}"/>`; }).join("") +
    t(160, 140, "100 mulheres com sangramento pós-menopausa", { ali: "middle", tam: 11.5, neg: true }) + t(160, 156, "≈ 10 têm câncer (vermelho); a maioria tem atrofia", { ali: "middle", tam: 11, cor: K.fraco }) +
    ret(310, 30, 220, 110, "#fff", `stroke="#e4e0d5" rx="8"`) +
    t(322, 52, "Se o endométrio tem ≤ 4 mm:", { neg: true, tam: 12 }) +
    t(322, 74, "quase nenhuma das 10 com câncer", { tam: 11.5 }) + t(322, 92, "fica nesse grupo.", { tam: 11.5 }) +
    t(322, 116, "VPN &gt; 99%: o “negativo” é confiável.", { tam: 11.5, cor: K.verde, neg: true }),
    "Valor preditivo negativo: entre as mulheres com endométrio fino, a chance de câncer é muito pequena.");

  const F_TAMOX = par(
    fig(270, 220, tela(10, 10, 250, 170, utUS(250, 170, "sec", { E: 14 }) + [[-30, -6], [-10, 8], [14, -8], [32, 6], [0, 0]].map(([dx, dy]) => circ(125 + dx, 95 + dy, 4, "#0c0c0c")).join(""), "tamoxifeno: TV") +
      t(135, 200, "“espessamento” heterogêneo com cistos", { ali: "middle", tam: 11 })),
    fig(270, 220, tela(10, 10, 250, 170, A.setor(125, 6, 160, .62) + elip(125, 95, 100, 44, "#6f6f6f") + lente(125, 95, 80, 14, "#050505") +
      `<path d="M45 89 Q125 72 205 89" stroke="#e0e0e0" stroke-width="2" fill="none"/><path d="M45 101 Q125 118 205 101" stroke="#e0e0e0" stroke-width="2" fill="none"/>` +
      [[-40, -26], [-10, -28], [24, -27], [-26, 27], [8, 28], [40, 26]].map(([dx, dy]) => circ(125 + dx, 95 + dy, 4, "#0c0c0c")).join(""), "com soro (HSN)") +
      t(135, 200, "endométrio fino; os cistos estão no miométrio", { ali: "middle", tam: 11, cor: K.verde, neg: true }))
  );

  C("2026-12-17", "45 min", `
${lead("Na pós-menopausa a lógica muda: sem estrogênio, o endométrio deveria ficar fino e parado. Por isso aqui existe <b>um número que decide condutas</b> — 4 mm — e é o assunto mais cobrado do endométrio. Hoje você vai entender de onde ele vem, quando ele vale, quando <b>não</b> vale, e o que muda com a terapia hormonal e o tamoxifeno.")}

<h3>1. O endométrio sem hormônio</h3>
<p>Depois da menopausa os ovários param de produzir estrogênio. Sem estímulo, a camada funcional não cresce: o endométrio fica <b>atrófico</b> — <b>fino, linear e regular</b>, em geral ≤ 4–5 mm. Às vezes há <b>pequenos cistos</b> com junção íntegra (<b>atrofia cística</b>: glândulas que ficaram fechadas e dilatadas).</p>
<p><b>Por que o endométrio atrófico sangra?</b> Porque fica tão fino que os pequenos vasos da superfície ficam expostos e frágeis. Por isso a <b>atrofia é a causa mais comum</b> de sangramento na pós-menopausa — mas cerca de <b>1 em cada 10</b> mulheres com sangramento tem câncer de endométrio, e é por elas que se investiga.</p>

<h3>2. O limiar de 4 mm</h3>
${F_4MM}
${caixa("conta", "A regra (ACOG, Committee Opinion 734, 2018)", "Mulher com sangramento pós-menopausa e endométrio <b>≤ 4 mm</b>, medido em camada dupla e <b>bem visualizado</b>: risco de câncer muito baixo — <b>valor preditivo negativo &gt; 99%</b>. Pode-se acompanhar sem biópsia. Endométrio <b>&gt; 4 mm</b>, <b>mal visualizado</b> ou com <b>lesão focal</b> → investigar (amostragem endometrial, histeroscopia ou histerossonografia).")}
${F_VPN}
<p><b>O que é valor preditivo negativo?</b> É a chance de a pessoa realmente <b>não ter</b> a doença quando o teste dá “negativo”. Aqui, “negativo” = endométrio ≤ 4 mm. Como o câncer quase sempre espessa o endométrio, as mulheres com endométrio fino quase nunca têm câncer: VPN acima de 99%.</p>
${caixa("cuidado", "Quando o 4 mm NÃO protege", "<ul><li><b>Sangramento persistente ou recorrente</b>: investigar mesmo com endométrio fino (alguns tumores, sobretudo os não endometrioides, não espessam muito).</li><li><b>Endométrio mal visualizado</b>: útero retrovertido, miomas, adenomiose, obesidade, eixo desfavorável. Se não deu para ver bem, o número não vale.</li><li><b>Lesão focal</b> (mesmo em endométrio fino).</li></ul>")}
${F_ALGO}
${exemplo("Caso (formato da prova de 2019)", "Mulher de 55 anos, menopausada há 7 anos, sangramento indolor de 2 dias que cessou. Endométrio de 3,9 mm, cavidade bem avaliada, interface íntegra. → <b>Endométrio atrófico; controle periódico</b>. Se o sangramento voltar → investigar.")}
${exemplo("Caso", "Mulher de 62 anos com sangramento; endométrio de 7 mm. → &gt; 4 mm: <b>investigar</b> (amostragem ou histeroscopia). Não importa que “7 mm pareça pouco” — na pós-menopausa com sangramento, o corte é 4.")}

<h3>3. E a mulher que não sangra?</h3>
<ul>
<li><b>Não há indicação de ultrassom de rotina para rastrear câncer de endométrio</b> na população geral: não reduz mortalidade e gera biópsias desnecessárias. (Na prova de 2018, “indicado como rastreamento” era alternativa <b>errada</b>.)</li>
<li><b>Achado incidental</b> de endométrio espesso em assintomática: o limiar de 4 mm <b>não se aplica</b> (foi estudado em quem sangra). Muitos serviços usam <b>~11 mm</b> como ponto a partir do qual se investiga, ponderando fatores de risco. Lesão focal ou aspecto suspeito → investigar.</li>
</ul>
${exemplo("Caso (formato da prova de 2019)", "Mulher de 60 anos, assintomática, endométrio de 12 mm com interface endométrio-miométrio bem definida. Hipótese mais provável: <b>pólipo</b>. Conduta: controle ou prosseguir com histerossonografia/histeroscopia.")}

${caixa("prova", "4 mm ou 5 mm?", "O ACOG (2018) usa <b>≤ 4 mm</b>; alguns estudos e consensos antigos usaram ≤ 5 mm. Na prova brasileira, o número esperado é quase sempre <b>4 mm</b>. Em qualquer um deles, a condição é a mesma: endométrio <b>bem visto</b>, camada dupla, sem lesão focal.")}
${exemplo("Como escrever no laudo", "“Endométrio com 3 mm (camada dupla), linear e homogêneo, bem visualizado em toda a extensão, sem lesões focais. Aspecto compatível com atrofia.” Se não deu para ver bem, escreva isso: “endométrio parcialmente visualizado devido a miomas; medida não confiável”. Essa frase muda a conduta.")}
<p>Endométrio espesso na pós-menopausa sem uso de hormônio? Olhe os <b>ovários</b>: um tumor de células da granulosa (ou da teca) produz estrogênio e pode ser a causa do espessamento e do sangramento.</p>
<h3>4. Fatores de risco: a lógica do “estrogênio sem oposição”</h3>
<p>O estrogênio manda o endométrio crescer; a progesterona manda parar e amadurecer. Tudo que deixa o endométrio exposto a estrogênio <b>sem progesterona</b> aumenta o risco de hiperplasia e câncer:</p>
<ul>
<li><b>Obesidade</b> (o tecido adiposo converte androgênios em estrogênio — aromatização periférica).</li>
<li><b>Anovulação crônica / SOP</b> (sem ovulação, sem progesterona).</li>
<li><b>Estrogênio isolado</b> em mulher com útero.</li>
<li>Tamoxifeno, diabetes, nuliparidade, menopausa tardia e <b>síndrome de Lynch</b> (genética).</li>
</ul>
<p><b>Protegem</b>: contraceptivo oral combinado e DIU com levonorgestrel (têm progestagênio).</p>

<h3>5. Terapia hormonal (TH)</h3>
<ul>
<li>Com TH o endométrio é, em média, <b>mais espesso</b> que sem TH.</li>
<li><b>Esquema sequencial</b> (progestagênio só parte do mês, com sangramento de privação): o endométrio cresce e descama como num ciclo artificial. Meça <b>logo após o sangramento de privação</b>, quando está mais fino.</li>
<li><b>Esquema contínuo combinado</b> (estrogênio + progestagênio todo dia): espera-se endométrio <b>fino</b> e amenorreia. Sangramento irregular é comum nos primeiros meses; depois disso, merece avaliação.</li>
<li><b>Estrogênio sem progestagênio</b> em mulher com útero → risco de hiperplasia.</li>
</ul>

<h3>6. Tamoxifeno</h3>
<p>O tamoxifeno é usado no câncer de mama. É um <b>modulador seletivo do receptor de estrogênio</b>: bloqueia o estrogênio na mama, mas age como <b>estrogênio fraco no útero</b>. Por isso <b>aumenta o risco de pólipos, hiperplasia e câncer de endométrio</b>.</p>
${F_TAMOX}
<ul>
<li>Aspecto típico: “espessamento” <b>heterogêneo</b> com <b>pequenos cistos</b>. Boa parte dessas alterações está na <b>região subendometrial (miométrio interno)</b>, e não no endométrio propriamente dito — um <b>pseudo-espessamento</b>.</li>
<li>A <b>histerossonografia</b> esclarece: com soro na cavidade, o endométrio verdadeiro aparece fino, e os cistos ficam do lado de fora.</li>
<li><b>Assintomática</b>: não se recomenda ultrassom de rotina. <b>Sangrou = investigar</b>.</li>
</ul>
${caixa("prova", "Na prova", "2018: “o tamoxifeno aumenta o risco de hiperplasia e pólipos endometriais” = <b>correta</b>; “a principal causa de sangramento na menopausa é o pólipo” = errada (é a atrofia); “ultrassom de rotina para rastreamento” = errada. 2019: sangramento único, endométrio 3,9 mm → atrofia, controle.")}
${pense("Sangramento pós-menopausa que voltou três vezes em 6 meses; endométrio de 3 mm bem visto. Pode acompanhar?", "Não. Sangramento recorrente exige amostragem/histeroscopia mesmo com endométrio fino. O limiar de 4 mm vale para o episódio isolado.")}
${pense("Por que o contraceptivo combinado protege o endométrio, se tem estrogênio?", "Porque tem progestagênio todos os dias: o endométrio nunca fica exposto a estrogênio sem oposição.")}
${resumo([
  "Pós-menopausa: endométrio atrófico, fino e linear; atrofia é a causa mais comum de sangramento; câncer ≈ 10%.",
  "Sangramento + endométrio ≤ 4 mm bem visto → VPN &gt; 99%, conduta expectante.",
  "&gt; 4 mm, mal visto, lesão focal ou sangramento recorrente → investigar.",
  "Assintomática: não rastrear com ultrassom; achado incidental — 4 mm não se aplica (~11 mm é limiar usado).",
  "Risco = estrogênio sem oposição (obesidade, SOP, estrogênio isolado, tamoxifeno, Lynch).",
  "TH sequencial: medir após o sangramento de privação; contínua: espera-se endométrio fino.",
  "Tamoxifeno: ↑ pólipo, hiperplasia e câncer; cistos subendometriais (pseudo-espessamento); sangrou = investigar."
])}
<p class="ref muted small">Leitura: ACOG Committee Opinion 734 (2018); Smith-Bindman et al., UOG 2004 (achado incidental); Rumack, capítulo de útero.</p>`);

  /* ======================================================================
     18/12 — Pólipo, hiperplasia e câncer de endométrio
     ====================================================================== */
  const F_POLIPO = fig(540, 230,
    tela(10, 10, 300, 200, A.setor(150, 6, 190, .62) + elip(150, 112, 120, 56, "#6f6f6f") + lente(150, 112, 96, 9, "#4a4a4a") + lente(150, 112, 92, 7, "#2e2e2e", `stroke="#d8d8d8" stroke-width="1.5"`) +
      `<path d="M66 112 Q100 112 118 106 M182 106 Q205 112 236 112" stroke="#ededed" stroke-width="2" fill="none"/>` +
      elip(150, 104, 30, 16, "#cfcfcf", `stroke="#f4f4f4" stroke-width="2.5"`) + circ(142, 102, 2.5, "#1a1a1a") + circ(158, 107, 2.2, "#1a1a1a") +
      vasoV(150, 136, 150, 118, 3) + vasoV(150, 112, 142, 98, 1.6) + vasoV(150, 112, 160, 98, 1.6), "TV, fase proliferativa") +
    rot(330, 40, 170, 90, "borda brilhante (bright edge)", { tam: 11.5 }) + rot(330, 80, 158, 106, "cistos regulares", { tam: 11.5 }) +
    rot(330, 120, 151, 128, "vaso dominante único (pedículo)", { tam: 11.5, cor: K.alerta }) + rot(330, 160, 220, 120, "linha média desviada", { tam: 11.5 }) +
    t(330, 200, "Junção E-M preservada.", { tam: 11.5, cor: K.verde, neg: true }),
    "Pólipo endometrial: lesão focal ecogênica sobre o fundo trilaminar, com vaso nutridor único.");

  const F_POL_MIO = par(
    fig(270, 210, tela(10, 10, 250, 160, A.setor(125, 6, 150, .62) + elip(125, 90, 100, 46, "#6f6f6f") + lente(125, 90, 80, 7, "#9c9c9c") + `<line x1="50" y1="90" x2="200" y2="90" stroke="#d8d8d8" stroke-width="1.6"/>` +
      elip(125, 88, 28, 16, "#e2e2e2", `stroke="#ffffff" stroke-width="2.4"`) + circ(116, 86, 3, "#1a1a1a") + circ(134, 91, 2.4, "#1a1a1a") + vasoV(125, 108, 125, 92, 2.6) + vasoV(125, 96, 118, 82, 1.4) + vasoV(125, 96, 133, 82, 1.4), "pólipo") +
      t(135, 190, "hiperecoico, borda brilhante · vaso único", { ali: "middle", tam: 11 })),
    fig(270, 210, tela(10, 10, 250, 160, A.setor(125, 6, 150, .62) + elip(125, 90, 100, 46, "#6f6f6f") + lente(125, 90, 80, 8, "#c4c4c4") +
      circ(125, 92, 22, "#4f4f4f") + `<path d="M110 112 L104 160 L114 160 L117 113Z M140 112 L146 160 L136 160 L133 113Z" fill="#000" opacity=".7"/>` +
      `<circle cx="125" cy="92" r="24" fill="none" stroke="#e0362c" stroke-width="2.4" stroke-dasharray="8 5"/>`, "mioma submucoso") +
      t(135, 190, "hipo/isoecoico · anel vascular · sombras", { ali: "middle", tam: 11 }))
  );

  const F_INVASAO = fig(540, 240,
    tela(10, 10, 300, 210, A.setor(150, 6, 200, .62) + elip(150, 118, 126, 70, "#555") + `<path d="M50 112 Q150 98 250 112 Q150 126 50 112Z" fill="#3a3a3a"/>` +
      `<path d="M66 118 Q90 92 128 98 Q150 56 172 98 Q206 92 234 118 Q204 146 170 140 Q150 156 126 142 Q92 146 66 118Z" fill="#b0b0b0"/>` +
      circ(140, 110, 6, "#c4c4c4") + circ(176, 124, 5, "#4a4a4a") + circ(110, 126, 4, "#bdbdbd") +
      vasoV(96, 150, 104, 128, 1.8) + vasoV(150, 168, 148, 140, 1.8) + vasoA(196, 150, 188, 128, 1.8) + vasoV(128, 74, 132, 96, 1.8) +
      `<line x1="150" y1="104" x2="150" y2="48" stroke="#7fd3ff" stroke-width="1.5" stroke-dasharray="3 3"/>` + `<path d="M145 104h10M145 48h10" stroke="#7fd3ff" stroke-width="2"/>` +
      `<line x1="164" y1="72" x2="164" y2="48" stroke="#ffd400" stroke-width="1.5" stroke-dasharray="3 3"/>` + `<path d="M159 72h10M159 48h10" stroke="#ffd400" stroke-width="2"/>` +
      `<text x="60" y="44" fill="#7fd3ff" font-size="11" font-weight="700">parede = 15 mm</text><text x="172" y="64" fill="#ffd400" font-size="11" font-weight="700">livre = 6 mm</text>`, "câncer: corte sagital") +
    ret(326, 20, 204, 200, "#fff", `stroke="#e4e0d5" rx="8"`) + t(338, 44, "Invasão miometrial", { neg: true, tam: 12.5 }) +
    t(338, 68, "invadido = 15 − 6 = 9 mm", { tam: 11.5 }) + t(338, 88, "9 ÷ 15 = 60%", { tam: 11.5, neg: true }) +
    t(338, 112, "≥ 50% → estádio IB", { tam: 11.5, cor: K.alerta, neg: true }) + t(338, 136, "&lt; 50% → estádio IA", { tam: 11.5, cor: K.verde, neg: true }) +
    t(338, 166, "Também avaliar:", { tam: 11.5, neg: true }) + t(338, 186, "estroma cervical (estádio II)", { tam: 11 }) + t(338, 204, "serosa e anexos", { tam: 11 }),
    "Profundidade de invasão: compara-se o miométrio invadido com a espessura total da parede.");

  const F_RESTOS = par(
    fig(270, 200, tela(10, 10, 250, 150, utUS(250, 150, "fino") + `<path d="M85 84 Q110 70 140 76 Q168 82 170 90 Q150 102 118 100 Q94 98 85 84Z" fill="#c4c4c4"/>` + vasoV(130, 112, 128, 94, 2.6) + vasoV(146, 110, 142, 94, 2), "restos ovulares") +
      t(135, 182, "material ecogênico COM fluxo junto ao miométrio", { ali: "middle", tam: 10.5, cor: K.alerta, neg: true })),
    fig(270, 200, tela(10, 10, 250, 150, utUS(250, 150, "liq", { E: 12 }) + `<path d="M98 84 Q114 76 134 80 Q150 84 148 90 Q138 98 116 96 Q100 94 98 84Z" fill="#a8a8a8"/>` + circ(112, 86, 3, "#d4d4d4") + circ(130, 89, 2.5, "#6a6a6a") + `<path d="M100 92 Q124 100 146 92" stroke="#cfcfcf" stroke-width="1.4" fill="none"/>`, "coágulo") +
      t(135, 182, "sem fluxo; muda de forma/posição", { ali: "middle", tam: 10.5, cor: K.verde, neg: true }))
  );

  C("2026-12-18", "45 min", `
${lead("Pólipo, hiperplasia e câncer podem “engrossar” o endométrio. O ultrassom não faz o diagnóstico histológico, mas descreve <b>como</b> o endométrio engrossou — focal ou difuso, organizado ou caótico, contido ou invadindo — e isso decide se a próxima etapa é uma histeroscopia tranquila ou uma investigação oncológica. Hoje você vai aprender a ler esses sinais.")}

<h3>1. Pólipo endometrial</h3>
<p><b>O que é:</b> um crescimento <b>localizado</b> do endométrio — glândulas e estroma — com um <b>eixo vascular</b> próprio, preso à parede por uma base estreita (pedículo) ou larga (séssil). É muito comum e quase sempre benigno.</p>
${F_POLIPO}
<ul>
<li><b>Focal e hiperecoico</b>, oval, sobre o fundo do endométrio.</li>
<li><b>Borda brilhante</b> (“bright edge”): a interface entre o pólipo e o endométrio ou a cavidade forma um contorno claro.</li>
<li>Pode ter <b>cistos regulares</b> (glândulas dilatadas).</li>
<li><b>Vaso dominante único</b> entrando pela base — o pedículo vascular.</li>
<li><b>Linha média desviada</b> ou ondulada; <b>junção endométrio-miométrio preservada</b>.</li>
</ul>
<p><b>Quando se vê melhor:</b> fase proliferativa (contraste com o trilaminar) ou com histerossonografia. <b>Sintoma clássico:</b> sangramento intermenstrual. <b>Conduta:</b> histeroscopia, que diagnostica e retira. O risco de malignidade é baixo, maior na pós-menopausa com sangramento.</p>
<h4>Pólipo × mioma submucoso</h4>
${F_POL_MIO}
<table><tr><th></th><th>Pólipo</th><th>Mioma submucoso</th></tr>
<tr><td>Origem</td><td>endométrio</td><td>miométrio (empurra o endométrio)</td></tr>
<tr><td>Ecogenicidade</td><td>hiperecoico, borda brilhante</td><td>hipo/isoecoico, às vezes heterogêneo</td></tr>
<tr><td>Sombras</td><td>não</td><td>sim, em leque</td></tr>
<tr><td>Endométrio</td><td>a lesão <b>é</b> endométrio</td><td>o endométrio passa <b>por cima</b> da lesão</td></tr>
<tr><td>Doppler</td><td>vaso único (pedículo)</td><td>fluxo circular (pseudocápsula)</td></tr></table>

${caixa("cuidado", "Quando o pólipo preocupa mais", "O risco de malignidade é baixo no geral, mas maior em: <b>pós-menopausa</b>, <b>sangramento</b>, pólipos <b>maiores</b> e uso de tamoxifeno. Nessas situações a indicação de retirada é mais forte. Na jovem assintomática com pólipo pequeno, conduta expectante é aceitável (muitos regridem).")}
<h3>2. Hiperplasia endometrial</h3>
<p><b>O que é:</b> proliferação excessiva das glândulas do endométrio, quase sempre por <b>estrogênio sem oposição</b> (anovulação, obesidade, estrogênio isolado, tamoxifeno).</p>
<ul>
<li><b>Ultrassom:</b> espessamento <b>difuso</b>, geralmente <b>uniforme</b> e hiperecogênico, às vezes com <b>pequenos cistos regulares</b>; <b>junção regular</b>. Pode haver vasos dispersos.</li>
<li>O ultrassom <b>sugere</b>; só a <b>histologia diagnostica</b>.</li>
</ul>
<table><tr><th>OMS 2020</th><th>Significado</th></tr>
<tr><td><b>Hiperplasia sem atipia</b></td><td>resposta ao estrogênio; risco baixo de progressão; trata-se com progestagênio e correção da causa</td></tr>
<tr><td><b>Hiperplasia atípica / neoplasia intraepitelial endometrial (EIN)</b></td><td>lesão precursora; risco alto — câncer coexistente é frequente</td></tr></table>
<p>A classificação antiga (simples/complexa, com/sem atipia, 4 categorias) foi substituída por essas <b>duas categorias</b>.</p>
${exemplo("Caso", "Mulher de 50 anos, obesa, ciclos irregulares. Endométrio de 18 mm, hiperecogênico e uniforme, com pequenos cistos regulares, junção regular. Hipótese principal: <b>hiperplasia endometrial</b> → amostragem histológica.")}

<h3>3. Câncer de endométrio</h3>
<p>É o câncer ginecológico mais comum nos países de alta renda. O tipo mais frequente é o <b>endometrioide</b>, ligado ao estrogênio e à obesidade, em geral de bom prognóstico. Os tipos <b>não endometrioides</b> (seroso, células claras, carcinossarcoma) são menos comuns e mais agressivos. A <b>FIGO 2023</b> passou a incorporar a <b>classificação molecular</b> (POLE, deficiência de reparo [MMRd], p53 anormal, sem perfil específico) no estadiamento.</p>
<h4>O que o ultrassom mostra</h4>
<ul>
<li>Endométrio <b>espessado e heterogêneo</b> (não uniforme).</li>
<li><b>Linha média</b> não definida; <b>junção endométrio-miométrio irregular ou interrompida</b>.</li>
<li><b>Múltiplos vasos de origem multifocal</b>, escore de cor alto.</li>
</ul>
<h4>Invasão miometrial e estroma cervical</h4>
${F_INVASAO}
<p>Por examinador experiente, o ultrassom transvaginal estima a <b>profundidade de invasão</b> (&lt; ou ≥ 50% do miométrio) e a <b>invasão do estroma cervical</b> com acurácia próxima à da ressonância. Isso importa porque muda o estádio e o planejamento cirúrgico:</p>
<ul>
<li><b>IA</b>: invasão &lt; 50% do miométrio. <b>IB</b>: ≥ 50%.</li>
<li><b>II</b>: invasão do <b>estroma cervical</b>.</li>
</ul>
${exemplo("Conta", "A parede mede 15 mm no ponto de maior invasão; sobram 6 mm de miométrio livre até a serosa. Invadido = 9 mm. 9 ÷ 15 = <b>60% → ≥ 50% (IB)</b>.")}
${caixa("prova", "Na prova", "2018: “fluxo ao Doppler e interface preservada são as principais características da hiperplasia” — <b>errado</b> (são achados de pólipo). 2019: “interface definida e pedículo vascular = pólipo” — <b>correto</b>. 2022: “pólipo melhor identificado na 2ª fase” — <b>errado</b>.")}

${caixa("dica", "Roteiro do laudo na suspeita de câncer", "Espessura e aspecto (IETA) · <b>invasão miometrial</b> &lt; ou ≥ 50% (indicar onde é maior) · <b>estroma cervical</b> invadido ou não · <b>serosa</b> íntegra? · <b>anexos</b> (metástase ou tumor sincrônico) · <b>líquido livre</b> · linfonodos ilíacos aumentados, se vistos. O ultrassom não faz o diagnóstico, mas ajuda a planejar a cirurgia.")}
<h3>4. Outros achados da cavidade</h3>
${F_RESTOS}
<ul>
<li><b>Restos ovulares/placentários</b>: material ecogênico na cavidade após aborto ou parto, <b>com fluxo</b> em contato com o miométrio. O <b>coágulo</b> não tem fluxo e muda com o tempo. Diferencial: <b>malformação arteriovenosa</b> (fluxo muito intenso e turbulento <b>no miométrio</b>).</li>
<li><b>Hematometra / piometra</b>: cavidade distendida por sangue (vidro fosco) ou pus (ecos). Em idosa, pense em <b>estenose cervical</b> — inclusive por câncer de colo ou endométrio.</li>
<li><b>Atrofia cística</b>: endométrio fino com pequenos cistos e junção íntegra.</li>
<li><b>Sinéquias</b>: aderências após curetagem/infecção — bandas que cruzam a cavidade, melhor vistas na histerossonografia (não são “espessamento focal sem fluxo”).</li>
</ul>
${pense("Endométrio de 12 mm na pós-menopausa, focal, hiperecoico, com vaso único e junção preservada. Qual o diagnóstico mais provável?", "Pólipo endometrial — conduta: histerossonografia/histeroscopia.")}
${pense("Material ecogênico na cavidade 3 semanas após aborto, sem nenhum fluxo e que mudou de forma em 2 dias. Restos ou coágulo?", "Coágulo: sem fluxo e mutável. Restos ovulares têm fluxo em contato com o miométrio.")}
${resumo([
  "Pólipo: focal, hiperecoico, borda brilhante, cistos regulares, vaso único, junção preservada → histeroscopia.",
  "Mioma submucoso: hipoecoico, sombras, fluxo circular, coberto pelo endométrio.",
  "Hiperplasia: espessamento difuso uniforme (estrogênio sem oposição); OMS 2020 = sem atipia × atípica/EIN.",
  "Câncer: heterogêneo, junção interrompida, vasos multifocais; endometrioide é o mais comum.",
  "Invasão: &lt; 50% = IA; ≥ 50% = IB; estroma cervical = II. TV experiente ≈ RM.",
  "Restos ovulares têm fluxo; coágulo não."
])}
<p class="ref muted small">Leitura: IETA 2010; OMS 2020 (tumores do trato genital feminino); Berek et al., FIGO 2023 (endométrio).</p>`);

  /* ======================================================================
     19/12 — Histerossonografia e ultrassonografia 3D
     ====================================================================== */
  const F_HSN = par(
    fig(270, 210, tela(10, 10, 250, 160, utUS(250, 160, "sec", { E: 12 }), "TV sem soro") +
      t(135, 190, "endométrio “espesso”: difuso ou focal?", { ali: "middle", tam: 11 })),
    fig(270, 210, tela(10, 10, 250, 160, A.setor(125, 6, 150, .62) + elip(125, 90, 100, 46, "#6f6f6f") + lente(125, 90, 80, 16, "#050505") +
      `<path d="M45 84 Q125 64 205 84" stroke="#e0e0e0" stroke-width="2.4" fill="none"/><path d="M45 96 Q125 116 205 96" stroke="#e0e0e0" stroke-width="2.4" fill="none"/>` +
      elip(130, 92, 18, 11, "#d0d0d0", `stroke="#f2f2f2" stroke-width="2"`) + `<line x1="130" y1="103" x2="130" y2="107" stroke="#d0d0d0" stroke-width="3"/>`, "com soro (HSN)") +
      t(135, 190, "pólipo pediculado contornado pelo soro", { ali: "middle", tam: 11, cor: K.verde, neg: true }))
  );
  const F_TECNICA = fig(540, 230,
    `<path d="M116 86 C128 40 220 18 300 30 C356 40 370 96 356 142 C342 190 262 200 200 186 C148 174 120 146 116 128Z" fill="${K.mio}"/>` +
    `<path d="M150 108 C168 78 232 62 294 72 C328 80 336 110 326 134 C306 156 232 154 182 138 C160 130 150 118 150 108Z" fill="${K.agua}" stroke="${K.mio2}" stroke-width="2"/>` +
    `<path d="M40 94 L124 88 L124 128 L40 122Z" fill="${K.colo}"/>` + `<path d="M0 84 L40 92 L40 124 L0 132Z" fill="${K.endo}"/>` +
    `<line x1="0" y1="108" x2="170" y2="108" stroke="${K.txt}" stroke-width="3"/>` + elip(128, 108, 10, 7, "#f2b8b0", `stroke="${K.alerta}" stroke-width="1.5"`) +
    seta(186, 108, 230, 108, "#2f8fd8") + seta(186, 108, 224, 86, "#2f8fd8") + seta(186, 108, 224, 130, "#2f8fd8") +
    rot(30, 30, 128, 102, "balão (1–2 mL) no istmo/colo", { tam: 11.5 }) + rot(30, 200, 60, 110, "cateter fino", { tam: 11.5 }) +
    rot(380, 60, 290, 90, "soro distende a cavidade", { tam: 11.5 }) +
    ret(370, 100, 160, 110, "#fff", `stroke="#e4e0d5" rx="8"`) + t(380, 122, "Passo a passo", { neg: true, tam: 12 }) +
    t(380, 142, "1. TV basal", { tam: 11 }) + t(380, 158, "2. espéculo + cateter", { tam: 11 }) + t(380, 174, "3. 5–20 mL de SF, devagar", { tam: 11 }) + t(380, 190, "4. sagital, transversal, 3D", { tam: 11 }) + t(380, 206, "5. esvaziar balão: istmo", { tam: 11 }),
    "Histerossonografia: o soro é um contraste “negativo” (preto) que contorna o que está na cavidade.");
  const cor3 = (x, nome, sub, fundo, cav) => `<g transform="translate(${x} 10)">` + tela(0, 0, 160, 140, fundo + cav, "") + `</g>` + t(x + 80, 168, nome, { ali: "middle", neg: true, tam: 12 }) + t(x + 80, 184, sub, { ali: "middle", tam: 10.5, cor: K.fraco });
  const F_3D = fig(540, 200,
    cor3(10, "normal", "fundo convexo, cavidade triangular", `<path d="M20 30 Q80 14 140 30 L118 128 L42 128Z" fill="#6f6f6f"/>`, `<path d="M38 40 Q80 34 122 40 L88 110 L72 110Z" fill="#cfcfcf"/>`) +
    cor3(190, "septado", "fundo externo plano; septo interno", `<path d="M20 30 Q80 22 140 30 L118 128 L42 128Z" fill="#6f6f6f"/>`, `<path d="M36 40 L74 42 L78 108 L70 108Z M124 40 L86 42 L82 108 L90 108Z" fill="#cfcfcf"/>`) +
    cor3(370, "bicorno", "fundo externo com fenda (&gt; 50%)", `<path d="M14 30 Q44 16 70 32 L80 66 L90 32 Q116 16 146 30 L118 128 L42 128Z" fill="#6f6f6f"/>`, `<path d="M32 40 Q48 34 62 42 L74 106 L68 108Z M128 40 Q112 34 98 42 L86 106 L92 108Z" fill="#cfcfcf"/>`),
    "Plano coronal 3D: o contorno <b>externo</b> do fundo separa septado de bicorno (ESHRE/ESGE 2016).");
  const F_DIU = fig(540, 180,
    `<g transform="translate(20 10)">` + tela(0, 0, 160, 130, `<path d="M20 26 Q80 12 140 26 L118 122 L42 122Z" fill="#6f6f6f"/><path d="M38 36 Q80 30 122 36 L88 104 L72 104Z" fill="#9a9a9a"/><path d="M80 40 L80 100 M50 42 Q66 36 80 40 Q94 36 110 42" stroke="#f4f4f4" stroke-width="4" fill="none"/>`, "") + `</g>` + t(100, 160, "DIU bem posicionado", { ali: "middle", neg: true, tam: 12, cor: K.verde }) +
    `<g transform="translate(200 10)">` + tela(0, 0, 160, 130, `<path d="M20 26 Q80 12 140 26 L118 122 L42 122Z" fill="#6f6f6f"/><path d="M38 36 Q80 30 122 36 L88 104 L72 104Z" fill="#9a9a9a"/><path d="M76 60 L80 116 M46 66 Q62 56 76 60 Q90 56 100 52 L128 40" stroke="#f4f4f4" stroke-width="4" fill="none"/>`, "") + `</g>` + t(280, 160, "braço no miométrio, haste baixa", { ali: "middle", neg: true, tam: 12, cor: K.alerta }) +
    ret(380, 20, 150, 120, "#fff", `stroke="#e4e0d5" rx="8"`) + t(392, 44, "No plano coronal:", { neg: true, tam: 12 }) + t(392, 66, "braços no fundo", { tam: 11 }) + t(392, 84, "haste no eixo da cavidade", { tam: 11 }) + t(392, 102, "nada no miométrio", { tam: 11 }) + t(392, 120, "nem no canal cervical", { tam: 11 }),
    "Posição do DIU: o plano coronal mostra haste e braços ao mesmo tempo.");

  C("2026-12-19", "40 min", `
${lead("Às vezes o transvaginal mostra um endométrio “espesso” e não dá para saber se é uma lesão focal (que se tira por histeroscopia) ou um espessamento difuso (que pede biópsia). A <b>histerossonografia</b> resolve: um pouco de soro dentro da cavidade separa as paredes e contorna o que estiver lá dentro. E o <b>3D</b> traz um plano que o 2D não consegue: o <b>coronal</b>, que mostra a cavidade e o contorno do útero de uma vez.")}

<h3>1. O que é a histerossonografia (HSN)</h3>
<p>É um ultrassom transvaginal feito enquanto se injeta <b>soro fisiológico</b> na cavidade por um cateter fino. O soro é <b>anecoico</b> (preto): funciona como um <b>contraste negativo</b> que desenha as paredes e o contorno de qualquer lesão.</p>
${F_HSN}
<p><b>O que ela responde:</b> a lesão é <b>focal ou difusa</b>? Pediculada ou séssil? De onde sai? O mioma submucoso entra quanto na cavidade (FIGO 0, 1 ou 2)? Há sinéquias? Qual o tamanho do nicho de cesárea?</p>

<h3>2. Indicações, contraindicações e momento</h3>
<table><tr><th>Item</th><th>O que saber</th><th>Por quê</th></tr>
<tr><td>Indicações</td><td>SUA com endométrio espesso ou mal visto; suspeita de pólipo ou mioma submucoso; infertilidade; sinéquias; malformações; nicho</td><td>diferenciar focal × difuso e localizar a lesão</td></tr>
<tr><td>Contraindicações</td><td><b>gestação</b>; <b>infecção pélvica ativa</b></td><td>risco à gestação; levar a infecção às tubas</td></tr>
<tr><td>Momento</td><td><b>fase folicular</b>: depois do fim do sangramento e antes da ovulação (≈ 5º–10º dia)</td><td>endométrio fino (não esconde lesões), sem coágulos e sem risco de gestação inicial</td></tr>
<tr><td>Pós-menopausa</td><td>qualquer dia</td><td>não há ciclo</td></tr></table>

<h3>3. Como se faz</h3>
${F_TECNICA}
<ol>
<li>Transvaginal basal (útero, endométrio, ovários).</li>
<li>Espéculo, antissepsia do colo e passagem do <b>cateter</b> (ex.: Foley nº 8 de silicone ou cateter próprio); balão com <b>1–2 mL</b>.</li>
<li>Retira-se o espéculo e reintroduz-se o transdutor; injetam-se <b>5–20 mL de soro morno, devagar</b>.</li>
<li>Varredura <b>sagital</b> (de corno a corno) e <b>transversal</b> (do fundo ao istmo); se possível, volume 3D.</li>
<li>No fim, <b>esvaziar o balão</b> e injetar enquanto o cateter recua: só assim se vê o <b>istmo e o canal</b> (nicho de cesárea, pólipo endocervical), que o balão escondia.</li>
</ol>
${caixa("dica", "Medida", "Com soro na cavidade, mede-se <b>cada parede separadamente</b> — mesmo princípio do líquido espontâneo.")}
<ul>
<li><b>Antibiótico</b>: não é rotina; considerar se há antecedente de doença inflamatória pélvica ou hidrossalpinge.</li>
<li><b>Complicações</b>: a mais comum é <b>dor/cólica</b> e <b>reflexo vasovagal</b> (palidez, suor, bradicardia): parar, deitar com as pernas elevadas; atropina se a bradicardia persistir. Infecção e perfuração são raras.</li>
<li><b>HyFoSy</b>: variação com <b>espuma</b> ecogênica para avaliar a permeabilidade das tubas (infertilidade).</li>
</ul>
<h4>Interpretação (termos IETA)</h4>
<ul>
<li>Lesão <b>localizada</b> (&lt; 25% da superfície) × <b>extensa</b> (≥ 25%); <b>pediculada</b> × <b>séssil</b>.</li>
<li><b>Pólipo</b>: ecogênico, contornado pelo soro, base estreita, vaso único.</li>
<li><b>Mioma submucoso</b>: hipoecoico, coberto pelo endométrio; mede-se quanto está dentro da cavidade (FIGO 0 = pediculado, 1 = &gt; 50% dentro, 2 = &lt; 50% dentro).</li>
<li><b>Sinéquias</b>: bandas ecogênicas que cruzam a cavidade distendida e não se movem.</li>
<li><b>Espessamento difuso</b> que continua difuso com o soro → amostragem endometrial.</li>
</ul>

${caixa("cuidado", "Armadilhas da histerossonografia", "<b>Bolhas de ar</b>: pontos muito brilhantes, com reverberação, que se movem e sobem para a parede anterior — não são pólipo (retire o ar do equipo antes de injetar). <b>Balão no corpo uterino</b>: esconde lesões baixas e distorce a cavidade — posicione no colo/istmo. <b>Distensão insuficiente</b>: paredes ainda encostadas simulam espessamento. <b>Coágulo</b>: móvel, sem fluxo, muda com a injeção.")}
<h3>4. Ultrassonografia 3D</h3>
<p>O transdutor 3D adquire um <b>volume</b> (um bloco de imagens) e o aparelho reconstrói qualquer plano. O mais útil em ginecologia é o <b>plano coronal</b>, que no 2D é impossível de obter porque exigiria o transdutor “olhando” o útero de cima.</p>
${F_3D}
<ul>
<li><b>Malformações müllerianas</b>: o contorno <b>externo</b> do fundo diferencia <b>septado</b> (externo plano ou com indentação pequena; septo dentro) de <b>bicorno</b> (fenda externa profunda, &gt; 50% da espessura da parede). Isso muda a conduta: o septo se resseca por histeroscopia; o bicorno não. Detalhes na semana 7.</li>
<li><b>Posição do DIU</b>: haste e braços no mesmo plano.</li>
<li><b>Miomas</b> que tocam a cavidade (classificação FIGO), <b>adenomiose</b> (zona juncional), <b>nicho</b>.</li>
<li>Pode ser combinado com a histerossonografia (cavidade distendida).</li>
</ul>
${F_DIU}
${caixa("prova", "Na prova", "2018 trouxe imagem de corte coronal 3D do útero. 2019 cita “histerossonografia ou histeroscopia” como conduta diante de pólipo. 2018: sinéquias como “espessamento focal sem fluxo” — <b>errado</b>.")}
${pense("Por que não fazer a histerossonografia na fase lútea?", "Endométrio secretor espesso esconde lesões e pode simular pólipo; além disso, a paciente pode estar no início de uma gestação.")}
${pense("Útero com septo visto no 2D. Qual plano e qual detalhe decidem entre septado e bicorno?", "Plano coronal (3D): o contorno externo do fundo. Plano ou pouco indentado = septado; fenda profunda = bicorno.")}
${resumo([
  "HSN = TV + soro na cavidade (contraste negativo): focal × difuso, pólipo × mioma, sinéquias, nicho.",
  "Fase folicular (≈ 5º–10º dia); contraindicada na gestação e na infecção pélvica ativa.",
  "Balão com 1–2 mL, 5–20 mL de soro; esvaziar o balão no fim para ver istmo e canal.",
  "Mede-se cada parede sem o soro. Complicação mais comum: dor e reflexo vasovagal. Antibiótico não é rotina.",
  "3D: plano coronal — septado × bicorno (contorno externo), posição do DIU, miomas, nicho."
])}
<p class="ref muted small">Leitura: parâmetro ACR–ACOG–AIUM–SRU para sono-histerografia; Grimbizis et al., ESHRE/ESGE 2016; seu guia prático de histerossonografia (pasta Estudo/Histerossonografia).</p>`);

  /* ======================================================================
     20/12 — Revisão da semana
     ====================================================================== */
  const F_MAPA = fig(540, 280,
    tela(10, 10, 120, 96, utUS(120, 96, "tri", { E: 6 }), "") + t(70, 122, "trilaminar = estrogênio", { ali: "middle", tam: 10.5 }) +
    tela(145, 10, 120, 96, utUS(120, 96, "sec", { E: 8 }), "") + t(205, 122, "ecogênico = progesterona", { ali: "middle", tam: 10.5 }) +
    tela(280, 10, 120, 96, utUS(120, 96, "atrof"), "") + t(340, 122, "fino ≤ 4 mm = atrofia", { ali: "middle", tam: 10.5 }) +
    tela(415, 10, 120, 96, utUS(120, 96, "liq", { E: 6 }), "") + t(475, 122, "líquido: somar paredes", { ali: "middle", tam: 10.5 }) +
    `<g transform="translate(10 140)">` + tela(0, 0, 120, 96, A.setor(60, 4, 90, .62) + elip(60, 54, 48, 24, "#6f6f6f") + lente(60, 54, 38, 5, "#3a3a3a") + elip(60, 50, 14, 8, "#d6d6d6", `stroke="#f2f2f2" stroke-width="1.6"`) + vasoV(60, 66, 60, 56, 2.2), "") + `</g>` + t(70, 254, "pólipo: vaso único", { ali: "middle", tam: 10.5 }) +
    `<g transform="translate(145 140)">` + tela(0, 0, 120, 96, A.setor(60, 4, 90, .62) + elip(60, 54, 48, 24, "#6f6f6f") + lente(60, 54, 38, 5, "#bdbdbd") + circ(60, 54, 11, "#4f4f4f") + `<circle cx="60" cy="54" r="12" fill="none" stroke="#e0362c" stroke-width="2" stroke-dasharray="5 3"/>`, "") + `</g>` + t(205, 254, "mioma: fluxo circular", { ali: "middle", tam: 10.5 }) +
    `<g transform="translate(280 140)">` + tela(0, 0, 120, 96, A.setor(60, 4, 90, .62) + elip(60, 54, 48, 24, "#6f6f6f") + lente(60, 54, 36, 11, "#bdbdbd") + [-14, -4, 6, 14].map((d, i) => circ(60 + d, 54 + (i % 2 ? 3 : -3), 2.2, "#262626")).join(""), "") + `</g>` + t(340, 254, "hiperplasia: difuso uniforme", { ali: "middle", tam: 10.5 }) +
    `<g transform="translate(415 140)">` + tela(0, 0, 120, 96, A.setor(60, 4, 90, .62) + elip(60, 54, 48, 24, "#6f6f6f") + `<path d="M26 54 Q40 36 56 42 Q70 30 94 54 Q74 72 58 66 Q42 74 26 54Z" fill="#b4b4b4"/>` + vasoV(40, 70, 42, 56, 1.6) + vasoV(60, 76, 58, 62, 1.6) + vasoA(78, 70, 74, 58, 1.6), "") + `</g>` + t(475, 254, "câncer: vasos multifocais", { ali: "middle", tam: 10.5 }),
    "A semana em oito imagens.");

  C("2026-12-20", "30 min", `
${lead("Dia de amarrar tudo. Primeiro, o mapa visual da semana; depois, as frases que mais caem; por fim, casos curtos para testar o raciocínio. Leia em voz alta as frases da tabela: na prova prática, saber dizer a técnica conta ponto.")}

<h3>1. A semana em imagens</h3>
${F_MAPA}

<h3>2. Frases para guardar</h3>
<table><tr><th>Tema</th><th>Frase</th></tr>
<tr><td>Ciclo</td><td>menstrual fino · proliferativo trilaminar (estrogênio) · secretor ecogênico (progesterona)</td></tr>
<tr><td>Medida</td><td>sagital mediano, maior espessura, perpendicular, camada dupla, sem o halo; com líquido, soma das paredes</td></tr>
<tr><td>Menacme</td><td>não há corte único: interpretar com a DUM</td></tr>
<tr><td>Pólipo</td><td>melhor na fase proliferativa; borda brilhante, cistos regulares, vaso único, junção preservada</td></tr>
<tr><td>IETA</td><td>espessura · ecogenicidade · linha média · junção · líquido · Doppler (escore 1–4 e padrão)</td></tr>
<tr><td>Padrão vascular</td><td>único = pólipo · multifocal = câncer · circular = mioma submucoso</td></tr>
<tr><td>PALM-COEIN</td><td>PALM = a imagem vê · COEIN = imagem normal; “disfuncional” = sem causa estrutural</td></tr>
<tr><td>Antes de tudo</td><td>β-hCG; ultrassom transvaginal é a 1ª linha</td></tr>
<tr><td>Pós-menopausa com sangramento</td><td>≤ 4 mm bem visto = VPN &gt; 99% · &gt; 4 mm, mal visto, focal ou recorrente = investigar</td></tr>
<tr><td>Causa mais comum</td><td>atrofia (câncer ≈ 10%)</td></tr>
<tr><td>Assintomática</td><td>não rastrear com ultrassom; incidental: 4 mm não se aplica</td></tr>
<tr><td>Tamoxifeno</td><td>↑ pólipo, hiperplasia e câncer; cistos subendometriais; sangrou = investigar</td></tr>
<tr><td>Hiperplasia (OMS 2020)</td><td>sem atipia × atípica/EIN</td></tr>
<tr><td>Hormônio externo</td><td>contraceptivo, implante, DIU-LNG → endométrio fino; gestação → decídua espessa (β-hCG)</td></tr>
<tr><td>Pós-menopausa espessa sem TH</td><td>olhar os ovários (tumor produtor de estrogênio)</td></tr>
<tr><td>Armadilha da HSN</td><td>bolha de ar: brilhante, reverbera, móvel, sobe para a parede anterior</td></tr>
<tr><td>Câncer</td><td>endometrioide é o mais comum; invasão &lt; 50% = IA, ≥ 50% = IB, estroma cervical = II</td></tr>
<tr><td>Restos × coágulo</td><td>restos têm fluxo; coágulo não</td></tr>
<tr><td>Histerossonografia</td><td>fase folicular; contraindicada na gestação e infecção ativa; esvaziar o balão no fim</td></tr>
<tr><td>3D coronal</td><td>septado × bicorno (contorno externo); posição do DIU</td></tr></table>

<h3>3. Casos rápidos</h3>
${pense("Mulher de 30 anos, DUM há 23 dias, endométrio de 14 mm hiperecogênico e homogêneo.", "Endométrio secretor normal. Não é espessamento.")}
${pense("Líquido anecoico de 4 mm na cavidade; paredes de 2 e 3 mm. Qual a espessura endometrial?", "5 mm (2 + 3). O líquido não entra.")}
${pense("Mulher de 38 anos com sangramento intermenstrual; exame na fase secretora mostra endométrio espesso e homogêneo, sem lesão evidente. E agora?", "Repetir na fase proliferativa precoce ou fazer histerossonografia: o endométrio secretor pode esconder um pólipo.")}
${pense("Adolescente com sangramento intenso desde a menarca, ultrassom normal.", "COEIN: anovulação ou coagulopatia (von Willebrand).")}
${pense("Mulher de 66 anos, sangramento único, endométrio de 3 mm bem visto. E se fosse 6 mm? E se o útero estivesse tão miomatoso que não deu para ver o endométrio?", "3 mm bem visto: acompanhar. 6 mm: investigar. Mal visto: investigar (histerossonografia, histeroscopia ou amostragem).")}
${pense("Usuária de tamoxifeno, assintomática, “espessamento” de 10 mm com cistos.", "Sem rastreamento de rotina; o aspecto costuma ser pseudo-espessamento subendometrial. Se houver dúvida, histerossonografia. Se sangrar, investigar.")}
${pense("Endométrio espesso e heterogêneo, junção interrompida em grande extensão, vasos multifocais; o tumor ocupa 70% da parede.", "Suspeita de câncer de endométrio com invasão ≥ 50% (IB, se restrito ao corpo). Confirmação histológica.")}
${pense("Bandas ecogênicas cruzando a cavidade distendida por soro em mulher com curetagens prévias.", "Sinéquias (síndrome de Asherman).")}

${pense("Na histerossonografia aparece um ponto muito brilhante, com reverberação atrás, que se desloca para a parede anterior quando se injeta mais soro. Pólipo?", "Não: <b>bolha de ar</b>. Pólipo é fixo à parede, tem vaso e não reverbera.")}
${pense("Mulher de 63 anos, sem terapia hormonal, endométrio de 11 mm e massa sólida no ovário direito. Qual a ligação?", "Tumor ovariano <b>produtor de estrogênio</b> (células da granulosa) estimulando o endométrio. Investigar as duas coisas.")}
${pense("Usuária de DIU com levonorgestrel há 2 anos, endométrio de 3 mm sem padrão trilaminar. É atrofia patológica?", "Não. O progestagênio contínuo deixa o endométrio <b>fino</b> — é o efeito esperado do DIU. Confira a posição do DIU.")}
${caixa("dica", "Prova prática — roteiro em voz alta", "<b>Medir:</b> “sagital mediano, maior espessura, perpendicular à linha média, camada dupla, sem o halo”. <b>Descrever (IETA):</b> espessura, ecogenicidade, linha média, junção, líquido, Doppler. <b>Concluir:</b> fisiológico para a fase? lesão focal? espessamento difuso? sinais de alerta?")}
${resumo([
  "Fisiologia primeiro: muita “alteração” é só a fase do ciclo.",
  "Técnica de medida e o limiar de 4 mm são os pontos mais cobrados.",
  "IETA descreve; o padrão vascular resume: único, multifocal, circular.",
  "PALM-COEIN: imagem normal no sangramento “disfuncional”.",
  "Lesão focal → histerossonografia/histeroscopia; difuso de risco → biópsia."
])}`);
})();
