/* TUSGO — aulas da semana 1 (30/11 a 06/12/2026): física, segurança e Doppler.
   Versão expandida (06/12/2026): explicações completas, significado dos conceitos, exemplos e figuras. Autoria: Sofia. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const A = window.AULA, K = A.cor, U = window.USG;
  const { fig, par, t, rot, seta, cota, circ, elip, ret, tela, caixa, exemplo, pense, resumo, lead } = A;
  const figUS = (svg, legenda) => `<div class="fig">${svg}${legenda ? `<div class="cap">${legenda}</div>` : ""}</div>`;
  const AZ = "#1f5fae", ROXO = "#6b3fa0";

  /* ======================================================================
     30/11 — O que é o ultrassom
     ====================================================================== */
  const F_ONDA = fig(540, 210,
    t(14, 22, "As partículas do meio vibram para a frente e para trás (onda longitudinal):", { tam: 12, neg: true }) +
    Array.from({ length: 63 }, (_, i) => { const x = 20 + i * 8 + 10 * Math.sin(2 * Math.PI * (8 * i) / 128); return `<line x1="${x.toFixed(1)}" y1="36" x2="${x.toFixed(1)}" y2="86" stroke="${K.verde}" stroke-width="2"/>`; }).join("") +
    t(84, 102, "compressão", { tam: 11, cor: K.verde, ali: "middle" }) + t(148, 102, "rarefação", { tam: 11, cor: K.fraco, ali: "middle" }) +
    `<path d="M20 ${(150 - 30 * Math.cos(2 * Math.PI * (-64) / 128)).toFixed(1)} ${Array.from({ length: 101 }, (_, i) => `L${20 + i * 5} ${(150 - 30 * Math.cos(2 * Math.PI * (i * 5 - 64) / 128)).toFixed(1)}`).join(" ")}" stroke="${AZ}" stroke-width="2.5" fill="none"/>` +
    `<line x1="20" y1="150" x2="525" y2="150" stroke="${K.linha}" stroke-dasharray="3 3"/>` +
    cota(84, 192, 212, 192, "") + t(148, 206, "comprimento de onda (λ)", { tam: 11, cor: K.verde, ali: "middle", neg: true }) +
    cota(340, 150, 340, 120, "") + t(340, 113, "amplitude", { tam: 11, cor: K.verde, neg: true, ali: "middle" }) +
    t(14, 113, "pressão:", { tam: 11, cor: K.fraco }),
    "O mesmo fenômeno visto de dois jeitos: as partículas se juntam (compressão) e se afastam (rarefação); o gráfico mostra a pressão subindo e descendo.");
  const F_ESPECTRO = fig(540, 140,
    `<rect x="20" y="50" width="120" height="30" fill="#e6e1d4"/><rect x="140" y="50" width="160" height="30" fill="#f2d9a7"/><rect x="300" y="50" width="220" height="30" fill="#cfe7f5"/><rect x="400" y="50" width="100" height="30" fill="${AZ}" opacity=".55"/>` +
    t(80, 70, "infrassom", { ali: "middle", tam: 12 }) + t(220, 70, "audível", { ali: "middle", tam: 12 }) + t(350, 70, "ultrassom", { ali: "middle", tam: 12 }) + t(450, 70, "diagnóstico", { ali: "middle", tam: 11, cor: "#fff", neg: true }) +
    t(140, 100, "20 Hz", { ali: "middle", tam: 11 }) + t(300, 100, "20 kHz", { ali: "middle", tam: 11, neg: true }) + t(400, 100, "2 MHz", { ali: "middle", tam: 11 }) + t(500, 100, "18 MHz", { ali: "middle", tam: 11 }) +
    t(20, 32, "frequência (ciclos por segundo, em escala logarítmica)", { tam: 11, cor: K.fraco }) + t(20, 128, "1 MHz = 1 milhão de ciclos por segundo. O diagnóstico usa milhões de vibrações por segundo.", { tam: 11, cor: K.fraco }),
    "Ultrassom é som acima de 20 kHz, o limite da audição humana.");
  const F_PULSO = fig(540, 200,
    ret(16, 60, 34, 70, K.verde, 'rx="5"') + t(33, 148, "transdutor", { ali: "middle", tam: 11 }) +
    ret(50, 70, 470, 50, "#f3ece4") + `<line x1="320" y1="60" x2="320" y2="130" stroke="${K.mio2}" stroke-width="5"/>` + t(320, 150, "interface", { ali: "middle", tam: 11 }) +
    seta(60, 84, 300, 84, AZ, 3) + t(180, 76, "pulso vai…", { ali: "middle", tam: 12, cor: AZ, neg: true }) +
    seta(300, 106, 60, 106, K.alerta, 3) + t(180, 124, "…eco volta", { ali: "middle", tam: 12, cor: K.alerta, neg: true }) +
    cota(50, 172, 320, 172, "") + t(185, 190, "profundidade = 1.540 m/s × tempo ÷ 2", { ali: "middle", tam: 12, neg: true, cor: K.verde }) +
    t(60, 30, "O aparelho mede o tempo até o eco voltar (≈ 13 µs de ida e volta para cada 1 cm).", { tam: 12 }),
    "Princípio pulso-eco: a profundidade é calculada pelo tempo, assumindo 1.540 m/s.");
  const F_INTERACOES = fig(540, 200,
    `<g transform="translate(10 20)">` + ret(20, 90, 140, 8, K.txt) + seta(40, 10, 88, 86, AZ, 2.5) + seta(92, 86, 140, 10, K.alerta, 2.5) + t(90, 130, "reflexão especular", { ali: "middle", neg: true, tam: 12 }) + t(90, 146, "superfície grande e lisa", { ali: "middle", tam: 11, cor: K.fraco }) + t(90, 162, "(como um espelho)", { ali: "middle", tam: 11, cor: K.fraco }) + `</g>` +
    `<g transform="translate(190 20)">` + seta(20, 10, 80, 66, AZ, 2.5) + [[90, 74], [70, 86], [104, 92], [84, 100]].map(([x, y]) => circ(x, y, 4, K.txt)).join("") +
    [[-150, 30], [-60, 32], [20, 28], [100, 30], [160, 30]].map(([a, L]) => { const r = a * Math.PI / 180; return seta(90, 84, 90 + L * Math.cos(r), 84 + L * Math.sin(r), K.alerta, 1.6); }).join("") +
    t(90, 130, "espalhamento", { ali: "middle", neg: true, tam: 12 }) + t(90, 146, "partículas pequenas (≤ λ)", { ali: "middle", tam: 11, cor: K.fraco }) + t(90, 162, "ecos em todas as direções", { ali: "middle", tam: 11, cor: K.fraco }) + `</g>` +
    `<g transform="translate(370 20)">` + ret(0, 60, 160, 50, "#e8f2f8") + t(4, 104, "meio 2 (mais lento)", { tam: 10, cor: K.fraco }) + t(150, 52, "meio 1", { ali: "end", tam: 10, cor: K.fraco }) +
    seta(20, 4, 70, 60, AZ, 2.5) + `<line x1="70" y1="60" x2="96" y2="110" stroke="${K.alerta}" stroke-width="2.5"/>` + `<line x1="70" y1="60" x2="120" y2="116" stroke="${AZ}" stroke-width="1.4" stroke-dasharray="4 3"/>` +
    t(80, 130, "refração", { ali: "middle", neg: true, tam: 12 }) + t(80, 146, "o feixe entra oblíquo", { ali: "middle", tam: 11, cor: K.fraco }) + t(80, 162, "e muda de direção", { ali: "middle", tam: 11, cor: K.fraco }) + `</g>`,
    "Três formas de o som interagir com os tecidos (a quarta, absorção, transforma energia em calor).");
  const barra = (y, nome, pct, cor) => t(20, y + 14, nome, { tam: 12 }) + ret(190, y, Math.max(3, pct * 3.2), 20, cor, 'rx="3"') + t(196 + Math.max(3, pct * 3.2), y + 15, pct < 1 ? "< 1%" : pct + "%", { tam: 12, neg: true });
  const F_REFLEXAO = fig(540, 160, t(20, 24, "Quanto do som volta como eco em cada interface (aproximado):", { tam: 12, neg: true }) +
    barra(40, "gordura ↔ músculo", .9, K.verde) + barra(72, "partes moles ↔ osso", 40, K.ouro) + barra(104, "partes moles ↔ ar", 99, K.alerta) +
    t(20, 150, "Pequenas diferenças de impedância formam a imagem; diferenças enormes bloqueiam o som.", { tam: 11, cor: K.fraco }),
    "Por isso usamos gel (tira o ar entre transdutor e pele) e por isso o gás intestinal apaga o que está atrás.");
  const F_ATEN = fig(540, 212,
    `<line x1="60" y1="20" x2="60" y2="170" stroke="${K.linha}"/><line x1="60" y1="170" x2="520" y2="170" stroke="${K.linha}"/>` + t(14, 30, "força", { tam: 11, cor: K.fraco }) + t(14, 44, "do eco", { tam: 11, cor: K.fraco }) + t(290, 206, "profundidade (cm) →", { ali: "middle", tam: 11, cor: K.fraco }) +
    [0, 5, 10, 15, 20].map((d, i) => t(60 + i * 110, 186, d, { ali: "middle", tam: 11, cor: K.fraco })).join("") +
    `<path d="M60 30 ${Array.from({ length: 41 }, (_, i) => `L${60 + i * 11} ${(30 + 140 * (1 - Math.pow(10, -0.5 * 3.5 * 2 * (i / 2) / 10 / 6))).toFixed(1)}`).join(" ")}" stroke="${AZ}" stroke-width="3" fill="none"/>` +
    `<path d="M60 30 ${Array.from({ length: 41 }, (_, i) => `L${60 + i * 11} ${(30 + 140 * (1 - Math.pow(10, -0.5 * 9 * 2 * (i / 2) / 10 / 6))).toFixed(1)}`).join(" ")}" stroke="${K.alerta}" stroke-width="3" fill="none"/>` +
    t(400, 70, "3,5 MHz: chega longe", { tam: 12, cor: AZ, neg: true }) + t(170, 140, "9 MHz: perde força rápido", { tam: 12, cor: K.alerta, neg: true }),
    "Atenuação: o som enfraquece com a profundidade, e mais depressa quanto maior a frequência.");
  const F_ECOGEN = fig(540, 150,
    [["anecoico", "#000", "sem ecos: líquido (bexiga, cisto)"], ["hipoecoico", "#555", "menos ecos que a referência"], ["isoecoico", "#8a8a8a", "igual à referência"], ["hiperecoico", "#e6e6e6", "mais ecos: gordura, fibrose, osso"]].map(([n, c, d], i) =>
      tela(20 + i * 128, 20, 110, 70, ret(0, 0, 110, 70, c, 'rx="6"'), "") + t(75 + i * 128, 110, n, { ali: "middle", neg: true }) + t(75 + i * 128, 128, d.split(":")[0], { ali: "middle", tam: 10.5, cor: K.fraco }) + (d.includes(":") ? t(75 + i * 128, 142, d.split(":")[1].trim(), { ali: "middle", tam: 10.5, cor: K.fraco }) : "")).join(""),
    "A linguagem da ecogenicidade. 'Hipo', 'iso' e 'hiper' são sempre comparações com um tecido de referência.");

  C("2026-11-30", "45 min", `
${lead("Toda imagem de ultrassom nasce de uma ideia simples: o aparelho emite um som, espera o eco voltar e calcula de onde ele veio. Hoje você vai entender o que é esse som, como ele viaja pelo corpo, por que alguns tecidos aparecem brancos e outros pretos, e por que a frequência do transdutor muda tanto a imagem. Física dá medo, mas aqui cada fórmula tem um significado concreto.")}

<h3>1. O que é som</h3>
<p>Som é <b>energia mecânica</b>: uma vibração que passa de partícula em partícula do meio. Imagine uma mola esticada sobre a mesa: se você empurra uma ponta, as espirais se juntam (<b>compressão</b>) e depois se afastam (<b>rarefação</b>), e esse "empurrão" percorre a mola. As espirais não viajam — só a perturbação viaja. O som é assim: uma <b>onda longitudinal</b> de compressões e rarefações.</p>
${F_ONDA}
<p>Por ser mecânico, o som <b>precisa de um meio</b> (ar, água, tecido); não se propaga no vácuo. Isso o diferencia da luz e dos raios X, que são energia <b>eletromagnética</b>.</p>
<h4>As grandezas da onda</h4>
<ul>
<li><b>Frequência (f)</b>: quantas vibrações por segundo, em hertz (Hz). 5 MHz = 5 milhões de vibrações por segundo.</li>
<li><b>Comprimento de onda (λ)</b>: a distância entre duas compressões seguidas.</li>
<li><b>Amplitude</b>: a "força" da vibração (o tamanho da variação de pressão). Ecos fortes aparecem mais brilhantes.</li>
<li><b>Velocidade (c)</b>: quão rápido a onda avança no meio.</li>
</ul>
${F_ESPECTRO}

<h3>2. A primeira fórmula: λ = c / f</h3>
<p>Velocidade = comprimento de onda × frequência. Num mesmo tecido, a velocidade é fixa; então, se a frequência sobe, o comprimento de onda diminui.</p>
${exemplo("Faça a conta", "Em partes moles, c = 1.540 m/s. Com transdutor de 5 MHz: λ = 1.540 ÷ 5.000.000 = <b>0,31 mm</b>. Com 10 MHz: <b>0,15 mm</b>. Comprimento de onda menor permite distinguir estruturas menores — é por isso que frequência alta dá mais detalhe.")}

<h3>3. A velocidade depende do meio</h3>
<table><tr><th>Meio</th><th>Velocidade aproximada</th></tr>
<tr><td>Ar</td><td>330 m/s</td></tr><tr><td>Silicone (implante)</td><td>≈ 1.000 m/s</td></tr><tr><td>Gordura</td><td>1.450 m/s</td></tr>
<tr><td><b>Partes moles (valor que o aparelho usa)</b></td><td><b>1.540 m/s</b></td></tr><tr><td>Osso</td><td>≈ 4.080 m/s</td></tr></table>
<p>O som corre mais em meios <b>rígidos</b> (pouco compressíveis): devagar no gás, rápido no osso. A velocidade <b>não depende da frequência</b> — 3 ou 10 MHz andam igual no mesmo tecido.</p>

<h3>4. Como o aparelho sabe a profundidade: pulso-eco</h3>
<p>O transdutor emite um pulso curtíssimo e passa a maior parte do tempo "ouvindo". Quando um eco volta, o aparelho mede quanto tempo ele levou e calcula a distância:</p>
${F_PULSO}
<p><b>Profundidade = (c × tempo) ÷ 2</b>. Divide-se por 2 porque o som foi <b>e voltou</b>. O aparelho assume sempre c = 1.540 m/s. Se o som atravessar um meio mais lento (silicone, gordura), ele demora mais, e o aparelho coloca a estrutura <b>mais funda</b> do que ela é — é o artefato de velocidade de propagação (aula de 03/12).</p>
${pense("Um eco volta 130 µs depois do pulso. Qual a profundidade?", "1.540 m/s × 0,000130 s = 0,20 m de ida e volta → ÷ 2 = <b>10 cm</b>. (Atalho: ~13 µs por cm.)")}

<h3>5. Por que existem ecos: impedância acústica</h3>
<p>Cada tecido oferece uma "resistência" diferente à passagem do som: a <b>impedância acústica</b>, <b>Z = densidade × velocidade</b>. Quando o som passa de um tecido para outro com impedância diferente, parte dele <b>volta</b> (eco) e parte segue. Quanto <b>maior a diferença</b>, mais forte o eco.</p>
${F_REFLEXAO}
<p>Entre tecidos moles, a diferença é pequena: volta pouco eco e quase todo o som segue adiante — ótimo, porque assim vemos várias camadas. Entre tecido e <b>ar</b>, a diferença é enorme: <b>mais de 99% volta</b>. Por isso: (1) usamos <b>gel</b> para tirar o ar entre o transdutor e a pele; (2) o <b>gás intestinal</b> "apaga" o que está atrás.</p>

<h3>6. O que acontece com o som no caminho</h3>
${F_INTERACOES}
<ul>
<li><b>Reflexão especular</b>: em superfícies grandes e lisas (diafragma, parede da bexiga, cápsulas). Funciona como espelho: o eco é forte quando o feixe bate <b>perpendicular</b>. Se bater inclinado, o eco vai para outro lado e a superfície some.</li>
<li><b>Espalhamento</b>: em estruturas pequenas (do tamanho do comprimento de onda ou menores), o som se espalha em todas as direções. É o que forma a <b>textura</b> dos órgãos (fígado, miométrio, placenta). As <b>hemácias</b> também espalham o som — é a base do Doppler.</li>
<li><b>Refração</b>: quando o feixe passa <b>obliquamente</b> de um meio para outro com velocidade diferente, ele muda de direção (como um canudo que parece "quebrado" num copo d'água). Causa sombra de borda e duplicação de imagens.</li>
<li><b>Absorção</b>: parte da energia vira <b>calor</b>. É o principal componente da perda de intensidade e a base do risco térmico.</li>
</ul>

<h3>7. Atenuação: por que a imagem escurece no fundo</h3>
<p>Somando absorção, reflexão e espalhamento, o som perde força conforme avança: é a <b>atenuação</b>. Em partes moles, ela é de cerca de <b>0,5 dB por cm por MHz</b> — ou seja, cresce com a profundidade <b>e com a frequência</b>.</p>
${F_ATEN}
${exemplo("Faça a conta", "Estrutura a 8 cm com transdutor de 5 MHz: 0,5 × 5 × 8 = 20 dB na ida, mais 20 dB na volta = <b>40 dB</b>. Com 10 MHz seriam 80 dB — o eco praticamente não volta. (Lembre: −3 dB = metade da intensidade; −10 dB = um décimo.)")}
${caixa("dica", "A regra de ouro da física", "<b>Frequência alta</b> = melhor resolução, <b>menor penetração</b>. <b>Frequência baixa</b> = penetra mais, resolve menos. Escolha a maior frequência que ainda alcança a profundidade que você precisa ver.")}
<p>Os líquidos atenuam pouquíssimo. Atrás de um cisto, o som chega com mais força do que ao lado, e aquela região aparece mais clara: é o <b>reforço acústico posterior</b>. Osso, calcificação e gás atenuam muito: atrás deles fica escuro — <b>sombra acústica</b>. Esses dois artefatos ajudam a diagnosticar (aula de 02/12).</p>

<h3>8. A linguagem da imagem: ecogenicidade</h3>
<p>Na tela, ecos fortes viram pontos claros; ausência de eco vira preto. Os termos que você vai usar o curso inteiro:</p>
${F_ECOGEN}
<p>Repare que "hipo", "iso" e "hiper" são <b>comparações</b>. Um mioma "hipoecoico" é mais escuro que o miométrio ao redor; um endométrio "hiperecoico" é mais claro que o miométrio.</p>

<h3>9. O transdutor: o efeito piezoelétrico</h3>
<p>O transdutor funciona ao mesmo tempo como <b>alto-falante e microfone</b>. Seus cristais (cerâmica PZT) têm uma propriedade especial: quando recebem eletricidade, <b>vibram</b> e emitem som (efeito piezoelétrico <b>reverso</b>); quando são atingidos pelo eco, <b>geram eletricidade</b> (efeito <b>direto</b>), que o aparelho transforma em imagem. A frequência em que o cristal vibra depende da sua <b>espessura</b> (cristal mais fino → frequência mais alta).</p>

${caixa("prova", "Na prova (2018)", "Princípios do modo B: o som é energia mecânica acima de 20 kHz; a atenuação aumenta com a frequência; impedância = densidade × velocidade; refração é mudança de direção; o som é mais lento no gás que no sólido.")}
${caixa("cuidado", "Pegadinhas", "“Energia eletromagnética” (errado) · “ultrassom começa em 2 MHz” (errado — começa em 20 kHz; 2 MHz é só o início da faixa diagnóstica) · “impedância = velocidade/densidade” (é o produto) · “menor frequência, maior atenuação” (é o contrário).")}
${pense("Por que, numa paciente obesa, você reduz a frequência do transdutor?", "Porque a estrutura está mais longe e a atenuação cresce com a frequência; uma frequência menor perde menos energia e consegue chegar e voltar, ainda que com menos detalhe.")}
${pense("Por que o gel é indispensável?", "Porque o ar entre o transdutor e a pele refletiria mais de 99% do som (diferença enorme de impedância); o gel elimina esse ar.")}
${resumo([
  "Som = energia mecânica, onda longitudinal; ultrassom > 20 kHz; diagnóstico ≈ 2–18 MHz.",
  "λ = c/f: mais frequência, menor λ, mais detalhe. A velocidade depende do meio (não da frequência); o aparelho assume 1.540 m/s.",
  "Profundidade = c × tempo ÷ 2 (ida e volta).",
  "Eco nasce de diferença de impedância (Z = densidade × velocidade); tecido–ar reflete > 99%.",
  "Interações: reflexão especular, espalhamento (textura e Doppler), refração (mudança de direção), absorção (calor).",
  "Atenuação ≈ 0,5 dB/cm/MHz: frequência alta resolve mais e penetra menos.",
  "Anecoico, hipo, iso e hiperecoico descrevem ecos em comparação com uma referência.",
  "Piezoelétrico: eletricidade ↔ vibração; o transdutor emite e recebe."
])}
<p class="ref muted small">Leitura: Rumack, <i>Tratado de Ultrassonografia Diagnóstica</i>, cap. 1 (física); Athayde & Azeredo, <i>Ultrassonografia Geral</i> (2024), capítulo de física.</p>`);

  /* ======================================================================
     01/12 — O feixe, as resoluções e os transdutores
     ====================================================================== */
  const F_FEIXE = fig(540, 190,
    ret(10, 60, 26, 70, K.verde, 'rx="4"') + t(8, 150, "transdutor", { tam: 11 }) +
    `<path d="M36 60 Q160 72 240 84 Q330 70 525 30 L525 160 Q330 120 240 106 Q160 118 36 130Z" fill="#cfe7f5" stroke="${AZ}"/>` +
    `<line x1="240" y1="20" x2="240" y2="172" stroke="${K.alerta}" stroke-dasharray="5 4"/>` + t(240, 186, "foco (feixe mais estreito)", { ali: "middle", tam: 12, cor: K.alerta, neg: true }) +
    t(138, 34, "campo próximo", { ali: "middle", neg: true, cor: K.verde }) + t(138, 50, "(Fresnel)", { ali: "middle", tam: 11, cor: K.verde }) +
    t(400, 22, "campo distante", { ali: "middle", neg: true, cor: ROXO }) + t(400, 38, "(Fraunhofer): o feixe se abre", { ali: "middle", tam: 11, cor: ROXO }),
    "Fresnel = perto (entre o transdutor e o foco). Fraunhofer = longe (além do foco), onde o feixe diverge.");
  const F_AXIAL = par(
    fig(260, 180, t(130, 20, "pulso CURTO (frequência alta)", { ali: "middle", neg: true, tam: 12, cor: K.verde }) +
      circ(130, 70, 6, K.txt) + circ(130, 104, 6, K.txt) + `<line x1="130" y1="30" x2="130" y2="150" stroke="${K.linha}" stroke-dasharray="3 3"/>` +
      `<path d="M150 58 q6 -6 12 0 q6 6 12 0" stroke="${AZ}" stroke-width="3" fill="none"/>` + t(196, 62, "pulso", { tam: 11, cor: AZ }) +
      t(130, 170, "os dois pontos aparecem separados", { ali: "middle", tam: 11 })),
    fig(260, 180, t(130, 20, "pulso LONGO (frequência baixa)", { ali: "middle", neg: true, tam: 12, cor: K.alerta }) +
      circ(130, 70, 6, K.txt) + circ(130, 104, 6, K.txt) + `<line x1="130" y1="30" x2="130" y2="150" stroke="${K.linha}" stroke-dasharray="3 3"/>` +
      `<path d="M150 50 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0 q6 -6 12 0 q6 6 12 0" stroke="${K.alerta}" stroke-width="3" fill="none"/>` + rect2(126, 64, 8, 46) +
      t(130, 170, "os ecos se sobrepõem: viram um só", { ali: "middle", tam: 11 }))
  );
  function rect2(x, y, w, h) { return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${K.alerta}" opacity=".25"/>`; }
  const F_LATERAL = par(
    fig(260, 170, `<path d="M20 60 Q130 78 240 60 L240 110 Q130 92 20 110Z" fill="#cfe7f5" stroke="${AZ}"/>` + circ(130, 74, 5, K.txt) + circ(130, 96, 5, K.txt) +
      t(130, 140, "no foco (feixe fino): pontos lado a lado", { ali: "middle", tam: 11 }) + t(130, 156, "aparecem separados", { ali: "middle", tam: 11 }) + t(130, 30, "resolução LATERAL boa", { ali: "middle", neg: true, tam: 12, cor: K.verde })),
    fig(260, 170, `<path d="M20 40 Q130 50 240 30 L240 140 Q130 120 20 130Z" fill="#cfe7f5" stroke="${AZ}"/>` + circ(130, 74, 5, K.txt) + circ(130, 96, 5, K.txt) +
      t(130, 152, "fora do foco (feixe largo): viram um borrão", { ali: "middle", tam: 11 }) + t(130, 22, "resolução LATERAL ruim", { ali: "middle", neg: true, tam: 12, cor: K.alerta }))
  );
  const F_ELEV = fig(540, 180,
    `<path d="M40 40 L200 40 L240 140 L80 140Z" fill="#cfe7f5" opacity=".7" stroke="${AZ}"/>` + t(140, 30, "o feixe tem espessura (3º eixo)", { ali: "middle", tam: 12, neg: true }) +
    elip(150, 96, 44, 30, "#9cc6e4", `stroke="${K.vei}"`) + t(150, 100, "cisto", { ali: "middle", tam: 12 }) + `<path d="M196 70 Q226 96 196 124" stroke="${K.mio2}" stroke-width="18" fill="none"/>` + t(232, 100, "tecido vizinho", { tam: 11 }) +
    tela(330, 20, 190, 140, ret(0, 0, 190, 140, "#2a2a2a") + elip(95, 72, 54, 40, "#050505", `stroke="#bbb"`) + `<path d="M50 90 Q95 104 140 90 L136 104 Q95 118 54 104Z" fill="#7a7a7a"/>`, "na tela") + rot(320, 168, 420, 112, "falso sedimento"),
    "Artefato de espessura de corte: ecos do tecido ao lado 'entram' no cisto e imitam debris.");
  const anel = (cx, cy, r1, r2, g) => { const a = g * Math.PI / 180, P = (r, s) => [(cx + s * r * Math.sin(a)).toFixed(1), (cy + r * Math.cos(a)).toFixed(1)];
    const [x1, y1] = P(r1, -1), [x2, y2] = P(r2, -1), [x3, y3] = P(r2, 1), [x4, y4] = P(r1, 1);
    return `M${x1} ${y1} L${x2} ${y2} A${r2} ${r2} 0 0 0 ${x3} ${y3} L${x4} ${y4} A${r1} ${r1} 0 0 1 ${x1} ${y1}Z`; };
  const F_TRANSD = fig(540, 200,
    [["linear", 10, `<rect x="25" y="14" width="80" height="12" rx="3" fill="${K.verde}"/><rect x="25" y="28" width="80" height="104" fill="#2a2a2a"/>`, "alta frequência · mama, vasos"],
     ["convexo", 140, `<path d="${anel(65, -16, 44, 146, 23)}" fill="#2a2a2a"/><path d="M${(65 - 44 * Math.sin(.4)).toFixed(1)} ${(-16 + 44 * Math.cos(.4) - 4).toFixed(1)} A44 44 0 0 0 ${(65 + 44 * Math.sin(.4)).toFixed(1)} ${(-16 + 44 * Math.cos(.4) - 4).toFixed(1)}" stroke="${K.verde}" stroke-width="8" fill="none"/>`, "baixa · abdome, pelve, obstetrícia"],
     ["endocavitário", 270, `<path d="${anel(65, 22, 12, 84, 46)}" fill="#2a2a2a"/><circle cx="65" cy="22" r="10" fill="${K.verde}"/>`, "alta · transvaginal"],
     ["setorial", 400, `<path d="${anel(65, 22, 0.1, 110, 28)}" fill="#2a2a2a"/><rect x="55" y="10" width="20" height="12" rx="3" fill="${K.verde}"/>`, "baixa · janela pequena (coração)"]].map(([n, x, inner, uso]) =>
      `<g transform="translate(${x} 0)">${inner}</g>` + t(x + 65, 156, n, { ali: "middle", neg: true }) + t(x + 65, 174, uso.split(" · ")[0], { ali: "middle", tam: 10.5, cor: K.fraco }) + t(x + 65, 188, uso.split(" · ")[1], { ali: "middle", tam: 10.5, cor: K.fraco })).join(""),
    "Formato da imagem de cada transdutor (em verde, a face que encosta no paciente): retângulo no linear, leque de topo curvo no convexo, leque bem aberto no endocavitário, leque que nasce de um ponto no setorial.");
  const F_CAMADAS = fig(540, 150,
    ret(60, 40, 60, 70, "#bdb7aa") + ret(120, 40, 40, 70, K.ouro) + ret(160, 40, 14, 70, "#9cc6e4") + `<path d="M174 40 Q196 75 174 110Z" fill="#cfe7f5" stroke="${AZ}"/>` +
    rot(40, 24, 90, 60, "amortecimento (backing)") + rot(150, 134, 140, 100, "cristal piezoelétrico") + rot(250, 30, 167, 52, "camada de acoplamento") + rot(250, 120, 184, 90, "lente") +
    t(290, 70, "backing → pulso curto (resolução axial)", { tam: 11.5 }) + t(290, 90, "acoplamento → menos 'degrau' de impedância", { tam: 11.5 }) + t(290, 110, "lente + atraso eletrônico → focalizam", { tam: 11.5 }),
    "Por dentro do transdutor.");

  C("2026-12-01", "45 min", `
${lead("Ontem você viu que o aparelho manda um pulso e escuta o eco. Hoje vamos olhar para o <b>feixe</b>: qual é a forma dele, onde a imagem é mais nítida e o que significa \"resolução\". São estes conceitos que explicam por que ajustar o foco melhora a imagem, por que um cisto às vezes parece ter debris e qual transdutor usar em cada exame.")}

<h3>1. A forma do feixe</h3>
<p>O som não sai do transdutor como um raio fino. O feixe tem uma forma de "ampulheta deitada": vai se estreitando até um ponto — o <b>foco</b> — e depois se abre.</p>
${F_FEIXE}
<ul>
<li><b>Campo próximo (zona de Fresnel)</b>: entre o transdutor e o foco. O feixe vai convergindo.</li>
<li><b>Foco</b>: a região mais estreita, com a <b>melhor resolução lateral</b> e a maior intensidade.</li>
<li><b>Campo distante (zona de Fraunhofer)</b>: além do foco. O feixe diverge e a resolução lateral piora.</li>
</ul>
${caixa("dica", "Na prática", "Coloque o <b>marcador de foco no nível (ou logo abaixo) da estrutura</b> que você quer estudar. Com foco no lugar errado, uma lesão superficial pode parecer borrada.")}

<h3>2. Resolução: a capacidade de separar dois pontos</h3>
<p>Resolução é a <b>menor distância em que dois pontos ainda aparecem como dois</b>. Existem quatro tipos, e cada um depende de uma coisa diferente.</p>
<h4>Resolução axial — ao longo do feixe</h4>
<p>Distingue dois pontos <b>um atrás do outro</b>, na direção do feixe. Depende do <b>comprimento do pulso</b> (comprimento de onda × número de ciclos). Se o pulso é mais longo que a distância entre os pontos, os ecos se sobrepõem.</p>
${F_AXIAL}
<p>Melhora com <b>frequência alta</b> (λ menor) e com o <b>amortecimento</b> do cristal, que faz o pulso ter poucos ciclos. Mnemônico: <b>A</b>xial = <b>A</b>o longo do feixe.</p>
<h4>Resolução lateral — lado a lado</h4>
<p>Distingue dois pontos <b>lado a lado</b>, perpendiculares ao feixe. Depende da <b>largura do feixe</b>: é ótima no foco e piora fora dele.</p>
${F_LATERAL}
<p>Em geral, a resolução axial é melhor que a lateral.</p>
<h4>Resolução de elevação — a espessura do corte</h4>
<p>O feixe também tem uma <b>espessura</b> (o terceiro eixo, perpendicular à tela). A imagem é uma "fatia" com alguns milímetros de espessura, e tudo que está dentro dessa fatia é somado.</p>
${F_ELEV}
<p>É por isso que um cisto pequeno pode parecer ter sedimento: ecos do tecido ao lado "entram" na fatia. Inclinar o transdutor, ajustar o foco e usar harmônica ajudam a tirar a dúvida.</p>
<h4>Resolução temporal — quadros por segundo</h4>
<p>É a capacidade de acompanhar movimento (coração fetal, por exemplo). Cada quadro exige mandar e ouvir todos os pulsos; quanto mais fundo e mais focos, mais tempo por quadro. Melhora com <b>menos profundidade</b>, <b>um foco só</b> e <b>setor mais estreito</b>.</p>
<table><tr><th>Resolução</th><th>Separa</th><th>Depende de</th><th>Como melhorar</th></tr>
<tr><td><b>Axial</b></td><td>pontos ao longo do feixe</td><td>comprimento do pulso</td><td>↑ frequência</td></tr>
<tr><td><b>Lateral</b></td><td>pontos lado a lado</td><td>largura do feixe</td><td>foco na lesão; ↑ frequência</td></tr>
<tr><td><b>Elevação</b></td><td>espessura do corte</td><td>largura no 3º eixo</td><td>foco; transdutores matriciais</td></tr>
<tr><td><b>Temporal</b></td><td>quadros por segundo</td><td>profundidade, focos, largura</td><td>↓ profundidade, 1 foco, setor estreito</td></tr></table>
${pense("A questão diz: “capacidade de diferenciar dois pontos no mesmo eixo do feixe, dependente do comprimento de onda”. Qual resolução?", "<b>Axial</b> (caiu em 2022).")}

<h3>3. Por dentro do transdutor</h3>
${F_CAMADAS}
<ul>
<li><b>Cristal piezoelétrico</b>: emite e recebe.</li>
<li><b>Camada de amortecimento (backing)</b>: atrás do cristal, "freia" a vibração — o pulso fica curto e a resolução axial melhora (e a faixa de frequências fica larga).</li>
<li><b>Camada de acoplamento (matching layer)</b>: na frente, suaviza a diferença de impedância entre cristal e pele, para mais som entrar no corpo.</li>
<li><b>Lente acústica</b> e <b>atraso eletrônico</b> entre os elementos: focalizam o feixe.</li>
</ul>

<h3>4. Tipos de transdutor</h3>
${F_TRANSD}
<table><tr><th>Transdutor</th><th>Frequência</th><th>Uso</th></tr>
<tr><td>Linear</td><td>alta (≈ 5–18 MHz)</td><td>mama, tireoide, vasos superficiais, partes moles — <b>é o de escolha para vasos superficiais</b></td></tr>
<tr><td>Convexo</td><td>baixa/média (≈ 2–6 MHz)</td><td>abdome, pelve e obstetrícia por via abdominal</td></tr>
<tr><td>Endocavitário</td><td>alta (≈ 5–9 MHz)</td><td>transvaginal: endométrio, ovários, 1º trimestre, colo</td></tr>
<tr><td>Setorial</td><td>baixa</td><td>janela pequena (coração, entre costelas)</td></tr></table>
${caixa("prova", "Na prova", "2022: resolução axial (definição acima). 2019: incorreta = “a zona de Fraunhofer fica entre o transdutor e o foco”. 2018: frequências das sondas; alternativa falsa: “transdutores lineares são ruins para avaliação vascular”.")}

<h3>5. Escolhendo a frequência certa</h3>
${exemplo("Dois cenários", "<ul><li><b>Paciente obesa, útero profundo</b>: reduza a frequência, use harmônica e foco profundo; considere a via transvaginal (que encurta a distância).</li><li><b>Nódulo de mama a 1 cm da pele</b>: transdutor linear de alta frequência e foco superficial — você ganha detalhe e não precisa de penetração.</li></ul>O mesmo raciocínio vale para o Doppler: frequência Doppler menor penetra mais e resolve menos.")}
${pense("Por que um nódulo superficial fica borrado quando o foco está em 6 cm?", "Porque ele está no campo próximo, onde o feixe ainda é largo; a resolução lateral só é ótima no foco.")}
${resumo([
  "Feixe: converge até o foco (Fresnel, campo próximo) e depois diverge (Fraunhofer, campo distante).",
  "Foco no nível da estrutura de interesse = melhor resolução lateral.",
  "Axial = ao longo do feixe, depende do pulso (frequência). Lateral = lado a lado, depende da largura do feixe.",
  "Elevação = espessura do corte (pseudo-sedimento em cistos). Temporal = quadros por segundo.",
  "Backing encurta o pulso; matching layer reduz a diferença de impedância; lente focaliza.",
  "Linear (alta) para superfície e vasos; convexo (baixa) para abdome/pelve; endocavitário (alta) para TV."
])}
<p class="ref muted small">Leitura: Rumack, cap. 1; <i>Ultrassonografia Geral</i> (2024), física e instrumentação.</p>`);

  /* ======================================================================
     02/12 — Controles que formam a imagem e artefatos de atenuação/reverberação
     ====================================================================== */
  const F_GANHO = par(
    fig(260, 190, ret(20, 70, 30, 50, K.verde, 'rx="4"') + seta(54, 82, 150, 82, AZ, 2) + seta(150, 108, 54, 108, K.alerta, 2) +
      `<path d="M60 108 L60 108" />` + ret(170, 60, 60, 70, K.mio, 'rx="8"') + t(200, 150, "paciente", { ali: "middle", tam: 11 }) +
      `<rect x="16" y="20" width="110" height="28" rx="6" fill="#fff" stroke="${K.verde}"/>` + t(71, 39, "amplificador ↑", { ali: "middle", tam: 12, neg: true, cor: K.verde }) +
      t(130, 176, "GANHO: amplifica o eco que voltou", { ali: "middle", tam: 11.5, neg: true }), "Não muda a energia que entra no corpo (mas amplifica também o ruído)."),
    fig(260, 190, ret(20, 70, 30, 50, K.verde, 'rx="4"') + seta(54, 78, 150, 78, AZ, 5) + seta(54, 92, 150, 92, AZ, 5) + seta(150, 112, 54, 112, K.alerta, 3) +
      ret(170, 60, 60, 70, K.mio, 'rx="8"') + t(200, 150, "paciente", { ali: "middle", tam: 11 }) +
      t(130, 176, "POTÊNCIA: emite mais energia", { ali: "middle", tam: 11.5, neg: true, cor: K.alerta }), "Aumenta a exposição do paciente — último recurso (ALARA).")
  );
  const faixas = (perfil) => perfil.map((v, i) => `<rect x="0" y="${24 + i * 18}" width="200" height="18" fill="rgb(${v},${v},${v})"/>`).join("");
  const F_TGC = par(
    fig(260, 220, tela(10, 10, 200, 200, faixas([90, 95, 92, 40, 38, 42, 96, 90, 88, 85]), "TGC mal ajustado") +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="222" y1="${44 + i * 18}" x2="252" y2="${44 + i * 18}" stroke="${K.linha}"/>` + circ(i >= 3 && i <= 5 ? 228 : 238, 44 + i * 18, 4, K.verde)).join(""), "Uma faixa escura no meio: controles daquela profundidade baixos."),
    fig(260, 220, tela(10, 10, 200, 200, faixas([92, 92, 91, 90, 90, 90, 90, 89, 88, 88]), "TGC equilibrado") +
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<line x1="222" y1="${44 + i * 18}" x2="252" y2="${44 + i * 18}" stroke="${K.linha}"/>` + circ(226 + i * 2.6, 44 + i * 18, 4, K.verde)).join(""), "Brilho uniforme do topo ao fundo: os controles sobem com a profundidade.")
  );
  const F_HARM = fig(540, 190,
    t(14, 22, "No tecido, a onda se deforma e ganha um componente com o dobro da frequência:", { tam: 12, neg: true }) +
    `<path d="M20 90 ${Array.from({ length: 61 }, (_, i) => `L${20 + i * 3} ${(90 - 26 * Math.sin(i / 60 * 4 * Math.PI)).toFixed(1)}`).join(" ")}" stroke="${AZ}" stroke-width="2.5" fill="none"/>` + t(110, 136, "emitida: f (ex.: 3 MHz)", { ali: "middle", tam: 11.5, cor: AZ }) +
    seta(214, 90, 260, 90, K.verde, 2.5) +
    `<path d="M270 90 ${Array.from({ length: 61 }, (_, i) => `L${270 + i * 3} ${(90 - 26 * Math.sin(i / 60 * 4 * Math.PI) - 8 * Math.sin(i / 60 * 8 * Math.PI)).toFixed(1)}`).join(" ")}" stroke="${ROXO}" stroke-width="2.5" fill="none"/>` + t(360, 136, "eco: f + 2f (6 MHz)", { ali: "middle", tam: 11.5, cor: ROXO }) +
    t(14, 164, "O aparelho usa só o 2f, que nasce no tecido (não na pele/gordura superficial):", { tam: 11.5 }) + t(14, 182, "menos ruído e cistos mais limpos.", { tam: 11.5 }),
    "Harmônica tecidual.");
  const F_SOMBRAS = fig(540, 220,
    tela(12, 12, 160, 180, ret(0, 0, 160, 180, "#4a4a4a") + circ(80, 60, 30, "#050505") + `<rect x="50" y="90" width="60" height="90" fill="#7a7a7a"/>`, "cisto") +
    tela(190, 12, 160, 180, ret(0, 0, 160, 180, "#4a4a4a") + `<path d="M60 54 Q80 40 100 54 Q80 64 60 54Z" fill="#f2f2f2"/>` + `<rect x="62" y="60" width="36" height="120" fill="#000"/>`, "cálculo / osso") +
    tela(368, 12, 160, 180, ret(0, 0, 160, 180, "#4a4a4a") + elip(80, 54, 34, 12, "#f2f2f2") + `<rect x="50" y="62" width="60" height="118" fill="#2a2a2a"/>` + [80, 100, 120, 140, 160].map(y => `<line x1="54" y1="${y}" x2="106" y2="${y}" stroke="#777" stroke-width="2"/>`).join(""), "gás") +
    t(92, 210, "reforço posterior", { ali: "middle", tam: 11.5, neg: true }) + t(270, 210, "sombra 'limpa'", { ali: "middle", tam: 11.5, neg: true }) + t(448, 210, "sombra 'suja'", { ali: "middle", tam: 11.5, neg: true }),
    "Atrás do líquido o som chega mais forte (claro); atrás de osso/cálculo, nada passa (preto); atrás do gás, há reverberações (cinza sujo).");
  const F_REVERB = fig(540, 220,
    ret(20, 30, 40, 20, K.verde, 'rx="4"') + t(40, 22, "transdutor", { ali: "middle", tam: 11 }) +
    `<line x1="10" y1="80" x2="250" y2="80" stroke="${K.txt}" stroke-width="4"/>` + t(254, 84, "interface forte", { tam: 11 }) +
    `<path d="M40 52 L60 78 L80 52 L100 78 L120 52 L140 78 L160 52" stroke="${K.alerta}" stroke-width="2" fill="none"/>` + t(130, 104, "o eco 'pinga' entre transdutor e interface", { ali: "middle", tam: 10.5, cor: K.alerta }) +
    tela(330, 20, 190, 180, A.setor(95, 4, 180, .55) + [40, 70, 100, 130, 160].map((y, i) => `<line x1="${60 - i * 6}" y1="${y}" x2="${130 + i * 6}" y2="${y}" stroke="#ddd" stroke-width="${3 - i * .4}" opacity="${1 - i * .15}"/>`).join(""), "na tela") +
    t(170, 140, "Cada volta extra demora mais →", { ali: "middle", tam: 11.5 }) + t(170, 158, "o aparelho desenha cópias mais fundas,", { ali: "middle", tam: 11.5 }) + t(170, 176, "igualmente espaçadas e mais fracas.", { ali: "middle", tam: 11.5 }),
    "Reverberação: linhas paralelas e equidistantes (parede anterior da bexiga, DIU de cobre).");

  C("2026-12-02", "45 min", `
${lead("Duas pessoas com o mesmo aparelho podem fazer imagens muito diferentes: uma limpa e nítida, outra escura e cheia de ruído. A diferença está nos <b>controles</b>. Hoje você vai entender o que cada botão realmente faz e conhecer os primeiros <b>artefatos</b> — imagens que não correspondem à anatomia, mas que, quando entendidas, ajudam no diagnóstico.")}

<h3>1. Ganho × potência: amplificar não é gritar</h3>
${F_GANHO}
<p>Imagine que você quer ouvir melhor uma pessoa que fala baixo. Você pode <b>aumentar o volume do seu fone</b> (ganho) ou <b>pedir para ela gritar</b> (potência).</p>
<ul>
<li><b>Ganho</b> amplifica os ecos que <b>já voltaram</b>. Não aumenta a energia que entra no paciente, mas amplifica também o ruído (imagem "granulada").</li>
<li><b>Potência (output)</b> aumenta a energia <b>emitida</b>. Melhora o sinal de verdade, mas <b>aumenta a exposição</b> do paciente.</li>
</ul>
${caixa("dica", "Regra ALARA", "Imagem escura? <b>Primeiro o ganho</b>, só depois a potência. (Caiu como questão de imagem: exame de 1º trimestre escuro → aumentar o ganho, não a potência.)")}

<h3>2. TGC: compensar a atenuação</h3>
<p>Você aprendeu que o som perde força com a profundidade. Sem correção, a imagem ficaria clara em cima e escura embaixo. O <b>TGC</b> (<i>time gain compensation</i>) é um conjunto de controles deslizantes, cada um responsável por uma faixa de profundidade: eles aumentam o ganho de forma progressiva para que um mesmo tecido tenha o mesmo brilho no topo e no fundo.</p>
${F_TGC}
<p>Um TGC mal ajustado cria <b>faixas</b> claras ou escuras horizontais que não existem no paciente.</p>

<h3>3. Faixa dinâmica (compressão)</h3>
<p>Define <b>quantos tons de cinza</b> a imagem usa. Faixa estreita = poucos tons, <b>mais contraste</b> (imagem "dura"); faixa larga = muitos tons, imagem mais <b>suave</b>, boa para diferenças sutis de textura.</p>

<h3>4. Harmônica tecidual</h3>
${F_HARM}
<p>Quando a onda atravessa os tecidos, ela se deforma levemente e passa a conter também frequências múltiplas da original (a "segunda harmônica", 2f). O aparelho pode ouvir <b>só o 2f</b>. Como o 2f nasce <b>dentro do tecido</b>, e não na pele ou na gordura superficial, a imagem tem menos ruído e menos artefatos — especialmente <b>dentro de cistos</b>, que ficam "limpos". O preço: um pouco menos de penetração.</p>
${caixa("prova", "Na prova (2019)", "“A maior vantagem da harmônica” = <b>reduzir artefatos em cistos</b>. Ela não diminui aliasing, não “aumenta o brilho” e não substitui o TGC.")}

<h3>5. Imagem composta (compound)</h3>
<p>O aparelho emite feixes em <b>vários ângulos</b> e combina as imagens. Resultado: menos speckle (granulado), contornos mais contínuos. Efeito colateral importante: como mistura ângulos, <b>reduz sombra e reforço posterior</b> — que às vezes são justamente o achado que você queria ver — e diminui a taxa de quadros.</p>

<h3>6. Artefatos de atenuação: sombra e reforço</h3>
${F_SOMBRAS}
<ul>
<li><b>Reforço acústico posterior</b>: atrás de estruturas que <b>atenuam pouco</b> (cisto, bexiga, vesícula), o som chega mais forte que nas laterais, e a região fica mais clara. É um dos critérios de cisto simples. Atenção: lesões sólidas muito homogêneas também podem ter algum reforço.</li>
<li><b>Sombra acústica posterior</b>: atrás de estruturas que refletem ou absorvem quase todo o som. Calcificação e osso produzem sombra <b>"limpa"</b> (preta, nítida); o <b>gás</b> produz sombra <b>"suja"</b> (cinzenta, com reverberações).</li>
<li><b>Sombra de borda (refrativa)</b>: faixas escuras finas nas laterais de estruturas curvas (cistos, miomas, cabeça fetal), causadas por refração. <b>Não significam calcificação.</b></li>
</ul>

<h3>7. Artefatos de múltiplas reflexões</h3>
${F_REVERB}
<ul>
<li><b>Reverberação</b>: quando o som encontra duas interfaces muito refletoras e paralelas, ele "pinga" entre elas várias vezes. Cada volta extra demora mais, e o aparelho desenha cópias cada vez mais profundas, <b>equidistantes</b> e mais fracas. Exemplos: parede anterior da bexiga (falsos ecos dentro dela), DIU de cobre.</li>
<li><b>Cauda de cometa / ring-down</b>: reverberação muito curta e densa, que forma uma faixa brilhante e afilada atrás de metal, pequenos cristais ou bolhas de gás.</li>
</ul>

<h3>8. Onde isso aparece na ginecologia</h3>
<ul>
<li><b>DIU de cobre</b>: muito ecogênico, com reverberação e sombra. <b>DIU hormonal</b>: a haste é pouco ecogênica; reconhece-se pelos braços e pela sombra. A posição é confirmada no 3D coronal.</li>
<li><b>Teratoma (dermoide)</b>: componente muito ecogênico com sombra que esconde o resto da lesão — sinal da "ponta do iceberg".</li>
<li><b>Mioma calcificado</b>: borda brilhante com sombra densa.</li>
</ul>
${caixa("cuidado", "Antes de chamar um cisto de complexo", "Otimize: harmônica, foco no cisto, mude o ângulo. Ecos que somem com o ajuste são artefato (reverberação, espessura de corte, lobo lateral).")}
${exemplo("Caso", "Bexiga com ecos lineares paralelos na parede anterior, que mudam de lugar quando você inclina o transdutor e desaparecem com a harmônica. Diagnóstico: <b>reverberação</b>, não sedimento nem tumor.")}
${pense("Por que a sombra atrás de gás é 'suja' e atrás de um cálculo é 'limpa'?", "No gás, quase todo o som reflete na superfície e reverbera, criando ecos falsos dentro da sombra; no cálculo, o som é absorvido/refletido sem reverberar, e a sombra fica preta e nítida.")}
${pense("A imagem está escura no exame de 1º trimestre. O que ajustar primeiro?", "O <b>ganho</b> (e o TGC), não a potência — princípio ALARA.")}
${resumo([
  "Ganho amplifica o eco recebido (sem aumentar a exposição); potência aumenta a energia emitida.",
  "TGC compensa a atenuação por faixas de profundidade; mal ajustado cria faixas.",
  "Faixa dinâmica: estreita = contraste; larga = mais tons de cinza.",
  "Harmônica: usa o 2f gerado no tecido → menos artefatos, cistos limpos.",
  "Compound: menos speckle, mas apaga sombra e reforço.",
  "Reforço atrás de líquido; sombra limpa (osso/cálculo) × suja (gás); sombra de borda é refração.",
  "Reverberação: linhas paralelas equidistantes; cauda de cometa: faixa curta e densa."
])}
<p class="ref muted small">Leitura: Rumack, cap. 1 (artefatos); Callen, capítulo de física.</p>`);

  /* ======================================================================
     03/12 — Outros artefatos e segurança
     ====================================================================== */
  const F_ESPELHO = fig(540, 230,
    ret(20, 20, 30, 18, K.verde, 'rx="4"') +
    `<path d="M10 130 Q150 100 300 130" stroke="${K.txt}" stroke-width="5" fill="none"/>` + t(306, 134, "diafragma (refletor curvo)", { tam: 11 }) +
    circ(110, 80, 16, K.mioma) + t(136, 76, "lesão real", { tam: 11 }) +
    seta(36, 38, 180, 112, AZ, 2) + seta(180, 112, 120, 92, K.alerta, 2) +
    `<line x1="180" y1="112" x2="250" y2="190" stroke="${AZ}" stroke-width="1.4" stroke-dasharray="5 4"/>` + circ(240, 180, 16, K.mioma, 'opacity=".45"') + t(262, 184, "cópia (no lugar errado)", { tam: 11, cor: K.alerta }) +
    t(20, 206, "O aparelho supõe que o som andou em linha reta: o eco que voltou", { tam: 11.5 }) + t(20, 222, "pela 'tabela' é desenhado além do espelho.", { tam: 11.5 }),
    "Imagem em espelho: uma cópia da estrutura aparece do outro lado de um refletor forte e curvo.");
  const F_LOBO = fig(540, 214,
    ret(240, 14, 60, 18, K.verde, 'rx="4"') + `<path d="M260 32 L240 190 L300 190 L280 32Z" fill="#cfe7f5" stroke="${AZ}"/>` + t(270, 208, "feixe principal", { ali: "middle", tam: 11, cor: AZ }) +
    `<path d="M252 32 L150 150" stroke="${AZ}" stroke-width="2" stroke-dasharray="4 4"/>` + t(120, 100, "lobo lateral", { tam: 11, cor: AZ }) +
    `<rect x="120" y="150" width="60" height="10" fill="${K.txt}"/>` + t(100, 178, "refletor forte ao lado", { tam: 11 }) +
    elip(270, 120, 44, 30, "#9cc6e4", `stroke="${K.vei}"`) + circ(270, 126, 4, K.alerta) + rot(380, 120, 274, 126, "eco falso dentro do cisto", { cor: K.alerta }),
    "Lobos laterais: pequenas porções de energia fora do feixe principal batem num refletor forte e o eco é colocado no centro do feixe.");
  const F_VELOC = fig(540, 208,
    ret(20, 30, 500, 14, "#f3ece4") + t(524, 41, "pele", { ali: "end", tam: 10, cor: K.fraco }) + ret(20, 44, 500, 104, "#fbf3ea") +
    [70, 200, 470].map(x => ret(x - 22, 14, 44, 14, K.verde, 'rx="3"') + seta(x, 30, x, 150, AZ, 1.4)).join("") +
    elip(200, 96, 74, 32, "#e8e2c8", `stroke="#b9ae80"`) + t(200, 92, "silicone", { ali: "middle", tam: 11.5, neg: true }) + t(200, 106, "≈ 1.000 m/s (lento)", { ali: "middle", tam: 10.5 }) +
    t(370, 96, "tecido ≈ 1.540 m/s", { ali: "middle", tam: 10.5, cor: K.fraco }) +
    `<line x1="20" y1="160" x2="126" y2="160" stroke="${K.txt}" stroke-width="5"/><line x1="126" y1="160" x2="274" y2="160" stroke="${K.txt}" stroke-width="2" stroke-dasharray="5 4" opacity=".6"/><line x1="126" y1="176" x2="274" y2="176" stroke="${K.alerta}" stroke-width="5"/><line x1="274" y1="160" x2="520" y2="160" stroke="${K.txt}" stroke-width="5"/>` +
    t(284, 152, "parede (reta na realidade)", { tam: 11 }) + rot(286, 196, 240, 178, "na tela: degrau, parece mais funda", { cor: K.alerta }),
    "Velocidade de propagação: atrás de meio mais lento, as estruturas parecem mais profundas (degrau).");
  const F_EXPO = fig(540, 180,
    t(20, 24, "Exposição crescente:", { neg: true, tam: 12 }) +
    [["modo B (em movimento)", 60, K.verde], ["Doppler colorido", 130, K.ouro], ["Doppler pulsado (ponto fixo)", 240, K.alerta]].map(([n, w, c], i) => ret(20, 40 + i * 36, w, 24, c, 'rx="4"') + t(30 + w, 57 + i * 36, n, { tam: 12 })).join("") +
    t(20, 166, "Aumentam o risco térmico: osso no foco · febre materna · transdutor parado · Doppler pulsado longo.", { tam: 11.5 }),
    "O Doppler pulsado concentra a energia num ponto: é o modo de maior exposição.");

  const F_TELA_TI = U ? figUS(U.setor('<ellipse cx="210" cy="165" rx="120" ry="82" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/><path d="M94 165 H326" stroke="#bdbdbd" stroke-width="2"/><path d="M210 10 L178 150" stroke="#ffd400" stroke-width="1.5" stroke-dasharray="4 4"/><path d="M172 146 h14 M172 156 h14" stroke="#ffd400" stroke-width="2"/>' +
    U.txt(12, 22, "Obstétrico") + U.txt(12, 38, "4 MHz · 14 cm") + U.txt(12, 54, "Ganho 45%") + U.txt(12, 70, "Potência 60%") +
    '<rect x="318" y="8" width="94" height="44" rx="5" fill="none" stroke="#ffd400" stroke-width="2"/>' + U.txt(328, 26, "TIB 0,8") + U.txt(328, 44, "MI 0,9")),
    "Exemplo de tela (esquema), 2º trimestre. No quadro amarelo, os índices: TIB (calor, com osso no trajeto) e MI (mecânico). À esquerda, a potência — é ela que se reduz para baixar o índice.") : "";

  C("2026-12-03", "45 min", `
${lead("Hoje fechamos os artefatos do modo B — espelho, lobo lateral, velocidade de propagação e espessura de corte — e entramos num tema que cai sempre: <b>segurança</b>. O ultrassom é muito seguro, mas transfere energia ao corpo. Saber o que significam os índices que aparecem na tela e aplicar o princípio ALARA é obrigação, sobretudo na gestação.")}

<h3>1. Imagem em espelho</h3>
${F_ESPELHO}
<p>Lembre: o aparelho supõe que o som vai e volta <b>em linha reta</b>. Diante de um refletor muito forte e curvo — o <b>diafragma</b> é o exemplo clássico —, parte do som "bate e volta" como numa tabela de sinuca, atinge uma estrutura e retorna pelo mesmo caminho. Como demorou mais, o aparelho desenha a estrutura <b>do outro lado do espelho</b>, mais profunda. Assim, uma lesão hepática pode "aparecer" acima do diafragma.</p>

<h3>2. Lobos laterais</h3>
${F_LOBO}
<p>O transdutor não emite só o feixe principal: pequenas quantidades de energia saem para os lados (<b>lobos laterais</b>; nos transdutores em matriz, também os <i>grating lobes</i>). Se essa energia lateral bate num refletor forte, o eco volta e o aparelho o coloca <b>no centro do feixe</b> — por exemplo, dentro de um cisto ou da bexiga, imitando debris. Muda ao inclinar o transdutor; a harmônica reduz.</p>

<h3>3. Velocidade de propagação</h3>
${F_VELOC}
<p>O aparelho calcula a profundidade com 1.540 m/s. Num meio <b>mais lento</b> (silicone, gordura), o eco demora mais e as estruturas de trás aparecem <b>mais fundas</b> — a parede torácica atrás de um implante parece "afundar" num degrau. Num meio mais rápido, o contrário.</p>

<h3>4. Espessura de corte e twinkling</h3>
<ul>
<li><b>Espessura de corte</b> (aula de 01/12): ecos do tecido vizinho entram na "fatia" e simulam sedimento em cistos.</li>
<li><b>Twinkling</b>: no Doppler colorido, atrás de uma superfície <b>rugosa e muito refletora</b> (cálculo, calcificação, alguns DIUs), aparece um <b>mosaico de cores</b> que cintila, sem fluxo real. Ajuda a confirmar cálculos.</li>
</ul>
<table><tr><th>Artefato</th><th>Causa</th><th>Aspecto</th></tr>
<tr><td>Espelho</td><td>refletor forte e curvo</td><td>cópia mais profunda</td></tr>
<tr><td>Lobo lateral</td><td>energia fora do feixe principal</td><td>ecos falsos em cistos/bexiga</td></tr>
<tr><td>Velocidade de propagação</td><td>c ≠ 1.540 m/s</td><td>estrutura deslocada em profundidade</td></tr>
<tr><td>Espessura de corte</td><td>feixe tem espessura</td><td>pseudo-sedimento</td></tr>
<tr><td>Twinkling</td><td>superfície rugosa refletora</td><td>mosaico de cor atrás de cálculo</td></tr></table>

<h3>5. Bioefeitos: o que o ultrassom pode fazer ao corpo</h3>
<ul>
<li><b>Efeito térmico</b>: parte da energia é absorvida e vira calor. Importa mais onde há <b>osso</b> (absorve muito), com <b>febre</b>, com o transdutor parado no mesmo ponto e no <b>Doppler pulsado</b>.</li>
<li><b>Efeito mecânico (cavitação)</b>: a variação de pressão pode fazer bolhas de gás vibrarem ou colapsarem. Importa em tecidos com gás e com <b>contraste de microbolhas</b>.</li>
</ul>

<h3>6. Os índices na tela</h3>
<table><tr><th>Índice</th><th>O que estima</th><th>Quando usar</th></tr>
<tr><td><b>TI</b> (térmico)</td><td>aumento de temperatura</td><td>sempre que houver Doppler, exame longo, febre</td></tr>
<tr><td>· <b>TIS</b> (soft tissue)</td><td>partes moles</td><td>gestação até ~10 semanas (antes de o feto ter osso)</td></tr>
<tr><td>· <b>TIB</b> (bone)</td><td>osso no foco</td><td><b>após 10 semanas</b> (2º e 3º trimestres)</td></tr>
<tr><td>· TIC (cranial)</td><td>osso craniano adulto</td><td>transcraniano</td></tr>
<tr><td><b>MI</b> (mecânico)</td><td>risco de cavitação</td><td>contraste, tecidos com gás</td></tr></table>
${caixa("conta", "Números da ISUOG", "No exame obstétrico de rotina, manter <b>TI ≤ 1,0</b>. Doppler pulsado no 1º trimestre <b>não é de rotina</b>; quando indicado (ducto venoso, tricúspide), com TI ≤ 1,0 e pelo menor tempo possível, em geral até 5 a 10 minutos. Antes de 11 semanas, o Doppler não é de rotina: registre os batimentos no <b>modo M</b>.")}

<h3>7. Como ver o índice térmico no aparelho</h3>
${F_TELA_TI}
<p>O valor aparece <b>escrito na tela, com a imagem ao vivo</b>, em geral no canto superior ou na lateral, perto da frequência, da profundidade e do ganho. Procure <b>TIS, TIB ou TIC</b> (em alguns aparelhos, ITp, ITo e ITc). Ao lado costuma estar o <b>MI</b> (ou IM), que não mede calor.</p>
<p><b>Não está aparecendo?</b></p>
<ol><li><b>Descongele</b> a imagem: o valor muda conforme o modo e os ajustes.</li>
<li>Ligue o <b>Doppler pulsado</b>: é quando o índice mais sobe. No modo B ele costuma ser baixo, e há aparelhos que só mostram a partir de 0,4.</li>
<li>Procure no menu de tela ou de exame algo como <i>TI display</i>, <i>Thermal index</i> ou <i>Acoustic output</i>. Ali se escolhe entre TIS, TIB e TIC.</li>
<li>Confira se o preset é o <b>obstétrico</b>: ele limita a potência.</li></ol>
<p><b>Como baixar o valor:</b> reduza a <b>potência</b> (<i>Power</i>, <i>Output</i> ou <i>AO %</i>) e compense com o <b>ganho</b>, que não aumenta a exposição. Desligue o Doppler assim que terminar a medida e congele a imagem enquanto mede ou conversa: congelado, o aparelho não emite.</p>
<table><tr><th>Índice térmico na tela</th><th>Tempo máximo em obstetrícia</th></tr>
<tr><td>até 0,7</td><td>sem limite (mesmo assim, o menor necessário)</td></tr>
<tr><td>acima de 0,7 até 1,0</td><td>menos de 60 min</td></tr>
<tr><td>acima de 1,0 até 1,5</td><td>menos de 30 min</td></tr>
<tr><td>acima de 1,5 até 2,0</td><td>menos de 15 min</td></tr>
<tr><td>acima de 2,0 até 2,5</td><td>menos de 4 min</td></tr>
<tr><td>acima de 2,5 até 3,0</td><td>menos de 1 min</td></tr>
<tr><td><b>acima de 3,0</b></td><td><b>não recomendado</b></td></tr></table>
<p class="small muted">Tempos do AIUM (revisão de novembro de 2026). No Doppler pulsado com osso perto do foco, reduza esses tempos em um terço. Com febre materna, adie o exame até a temperatura normalizar, se for possível.</p>
${pense("Com 8 semanas, a tela mostra TIB. O que fazer?", "Trocar para <b>TIS</b> no menu do aparelho: até 10 semanas (CCN de cerca de 32 mm) ainda se acompanha o índice de partes moles.")}

<h3>8. ALARA</h3>
<p><b>As Low As Reasonably Achievable</b>: usar a <b>menor exposição</b> (potência × tempo) que ainda responda à pergunta clínica.</p>
${F_EXPO}
<ol><li>Ganho antes de potência.</li><li>Congelar a imagem quando não estiver olhando.</li><li>Doppler pulsado só quando indicado, por pouco tempo.</li><li>Cuidado redobrado com febre materna.</li><li>Nada de exames "de lembrança" longos, com Doppler.</li></ol>
${exemplo("Caso", "Doppler da ACM com 30 semanas, osso da calota no trajeto do feixe, TIB 1,8 na tela. Conduta: reduzir a potência e o tempo de exposição — o índice certo nessa idade é o <b>TIB</b> e o ideal é mantê-lo ≤ 1,0.")}
${pense("Por que se usa TIS antes de 10 semanas e TIB depois?", "Porque antes de ~10 semanas o embrião ainda não tem osso ossificado; depois, o osso no foco concentra o aquecimento, e o índice que o estima é o TIB.")}
${pense("Uma lesão do fígado aparece também acima do diafragma. Qual o artefato?", "<b>Imagem em espelho</b>: o diafragma, curvo e muito refletor, funciona como espelho.")}
${resumo([
  "Espelho: cópia além de refletor forte e curvo (diafragma).",
  "Lobo lateral: ecos falsos no centro de cistos/bexiga.",
  "Velocidade de propagação: meio lento → estrutura parece mais funda.",
  "Twinkling: mosaico de cor atrás de cálculo/calcificação.",
  "TI = térmico (TIS até 10 semanas; TIB depois); MI = mecânico (cavitação).",
  "TI ≤ 1,0 no exame obstétrico; Doppler pulsado no 1º trimestre só quando indicado.",
  "O índice fica escrito na tela ao vivo; para baixá-lo, reduza a potência e compense com o ganho. Acima de 3,0, não fazer.",
  "ALARA: ganho antes de potência; Doppler pulsado é o modo de maior exposição."
])}
<p class="ref muted small">Leitura: ISUOG Safety Statement; WFUMB/ISUOG sobre Doppler no 1º trimestre; AIUM, Recommended Maximum Scanning Times for Displayed Thermal Index Values (rev. 11/2026); Rumack, cap. 2 (bioefeitos).</p>`);

  /* ======================================================================
     04/12 — O efeito Doppler, modos e aliasing
     ====================================================================== */
  const F_SIRENE = fig(540, 222,
    [0, 1, 2, 3, 4].map(i => `<circle cx="${236 - i * 16}" cy="94" r="${14 + i * 19}" fill="none" stroke="${AZ}" stroke-width="1.6" opacity="${1 - i * .15}"/>`).join("") +
    `<rect x="222" y="84" width="34" height="20" rx="5" fill="${K.alerta}"/>` + seta(270, 60, 320, 60, K.txt, 2) + t(295, 52, "movimento", { ali: "middle", tam: 11 }) +
    t(420, 90, "na frente: ondas mais juntas", { ali: "middle", tam: 12, neg: true, cor: AZ }) + t(420, 108, "→ frequência MAIOR (agudo)", { ali: "middle", tam: 12 }) +
    t(110, 196, "atrás: ondas mais espaçadas", { ali: "middle", tam: 12, neg: true, cor: AZ }) + t(110, 213, "→ frequência MENOR (grave)", { ali: "middle", tam: 12 }),
    "Efeito Doppler: a sirene que se aproxima soa mais aguda; a que se afasta, mais grave. Com o sangue acontece o mesmo.");
  const F_ANG = fig(540, 220,
    `<rect x="20" y="150" width="500" height="30" rx="15" fill="#f2c2bd"/>` + seta(60, 165, 480, 165, K.alerta, 2.5) + t(270, 200, "vaso (fluxo →)", { ali: "middle", tam: 12 }) +
    [[0, 90, "0°", "cos = 1,00"], [30, 200, "30°", "0,87"], [60, 320, "60°", "0,50"], [90, 450, "90°", "0"]].map(([a, x, n, c]) => {
      const r = a * Math.PI / 180, L = 110, x0 = x - L * Math.cos(r) * (a === 0 ? 0 : 1), y0 = 150 - L * Math.sin(r);
      return a === 0 ? `<line x1="24" y1="143" x2="120" y2="143" stroke="${AZ}" stroke-width="3"/>` + t(28, 104, "0° (paralelo)", { tam: 12, cor: AZ, neg: true }) + t(28, 120, "cos = 1,00", { tam: 11 }) :
        `<line x1="${x0.toFixed(0)}" y1="${y0.toFixed(0)}" x2="${x}" y2="150" stroke="${AZ}" stroke-width="3"/>` + t(x + 6, 120, n, { tam: 12, neg: true, cor: AZ }) + t(x + 6, 136, "cos = " + c, { tam: 11 });
    }).join(""),
    "O desvio Doppler é proporcional ao cosseno do ângulo entre o feixe e o fluxo.");
  const F_ERRO = fig(540, 200,
    `<line x1="60" y1="20" x2="60" y2="170" stroke="${K.linha}"/><line x1="60" y1="170" x2="520" y2="170" stroke="${K.linha}"/>` +
    [0, 15, 30, 45, 60, 75, 90].map((a, i) => t(60 + i * 72, 186, a + "°", { ali: "middle", tam: 11, cor: K.fraco })).join("") + t(16, 28, "erro na", { tam: 11, cor: K.fraco }) + t(16, 42, "velocidade", { tam: 11, cor: K.fraco }) +
    `<path d="M60 170 ${Array.from({ length: 80 }, (_, i) => { const a = i + 1, e = Math.tan(a * Math.PI / 180) * .087 * 100; return `L${(60 + a / 90 * 432).toFixed(1)} ${Math.max(20, 170 - e * 2.2).toFixed(1)}`; }).join(" ")}" stroke="${K.alerta}" stroke-width="3" fill="none"/>` +
    `<line x1="348" y1="20" x2="348" y2="170" stroke="${K.ouro}" stroke-dasharray="5 4"/>` + t(352, 60, "60°", { tam: 12, cor: K.ouro, neg: true }) +
    t(150, 150, "≈ 5% a 30°", { tam: 11.5 }) + t(300, 120, "≈ 15% a 60°", { tam: 11.5 }) + t(420, 40, "explode perto de 90°", { tam: 11.5, cor: K.alerta, neg: true }),
    "Um erro de apenas 5° no ângulo pesa pouco abaixo de 60° e muito acima disso.");
  const F_MODOS = fig(540, 230,
    tela(10, 12, 125, 170, ret(8, 30, 109, 110, "#1e1e1e", 'stroke="#ffd400" stroke-dasharray="3 3"') + `<path d="M8 70 Q60 60 117 80" stroke="#e0362c" stroke-width="12" fill="none"/><path d="M8 112 Q60 122 117 100" stroke="#2f6fdb" stroke-width="12" fill="none"/>` + `<rect x="112" y="34" width="8" height="50" fill="#e0362c"/><rect x="112" y="84" width="8" height="50" fill="#2f6fdb"/>`, "colorido") +
    tela(145, 12, 125, 170, ret(8, 30, 109, 110, "#1e1e1e", 'stroke="#ffd400" stroke-dasharray="3 3"') + `<path d="M8 70 Q60 60 117 80" stroke="#ff9a1f" stroke-width="12" fill="none"/><path d="M8 112 Q60 122 117 100" stroke="#ff9a1f" stroke-width="12" fill="none"/>`, "power") +
    tela(280, 12, 125, 170, `<path d="M8 50 Q60 44 117 56" stroke="#e0362c" stroke-width="10" fill="none"/>` + `<line x1="62" y1="20" x2="60" y2="50" stroke="#ffd400"/><rect x="54" y="44" width="14" height="10" fill="none" stroke="#ffd400" stroke-width="2"/>` + `<line x1="8" y1="140" x2="117" y2="140" stroke="#7fd3ff"/>` + [0, 1, 2].map(k => `<path d="M${12 + k * 36} 140 L${18 + k * 36} 90 L${34 + k * 36} 128 L${44 + k * 36} 140Z" fill="#e6e6e6"/>`).join(""), "pulsado") +
    tela(415, 12, 115, 170, `<rect x="20" y="22" width="30" height="16" fill="#ffd400"/><rect x="62" y="22" width="30" height="16" fill="#7fd3ff"/>` + `<line x1="8" y1="140" x2="107" y2="140" stroke="#7fd3ff"/>` + [0, 1, 2].map(k => `<path d="M${10 + k * 32} 140 L${16 + k * 32} 64 L${30 + k * 32} 128 L${40 + k * 32} 140Z" fill="#e6e6e6"/>`).join(""), "contínuo") +
    t(72, 200, "direção + velocidade média", { ali: "middle", tam: 10.5 }) + t(207, 200, "só 'quanto' fluxo", { ali: "middle", tam: 10.5 }) + t(342, 200, "espectro num ponto", { ali: "middle", tam: 10.5 }) + t(472, 200, "sem aliasing, sem local", { ali: "middle", tam: 10.5 }) +
    t(72, 216, "(BART)", { ali: "middle", tam: 10.5, cor: K.fraco }) + t(207, 216, "sensível, sem direção", { ali: "middle", tam: 10.5, cor: K.fraco }) + t(342, 216, "tem limite de Nyquist", { ali: "middle", tam: 10.5, cor: K.fraco }) + t(472, 216, "(eco cardíaco)", { ali: "middle", tam: 10.5, cor: K.fraco }),
    "Os quatro modos de Doppler.");
  const roda = (cx, ang, rot_) => `<circle cx="${cx}" cy="80" r="40" fill="none" stroke="${K.txt}" stroke-width="2"/>` + `<line x1="${cx}" y1="80" x2="${(cx + 40 * Math.cos(ang)).toFixed(1)}" y2="${(80 + 40 * Math.sin(ang)).toFixed(1)}" stroke="${K.alerta}" stroke-width="4"/>` + circ(cx, 80, 4, K.txt) + t(cx, 140, rot_, { ali: "middle", tam: 11 });
  const F_ESTROBO = fig(540, 200,
    t(14, 22, "Uma roda gira 3/4 de volta entre duas 'fotos' (amostras):", { tam: 12, neg: true }) +
    roda(80, -Math.PI / 2, "foto 1") + roda(200, Math.PI, "foto 2 (girou 270°…)") + roda(320, Math.PI / 2, "foto 3") +
    t(400, 70, "…mas parece ter girado", { tam: 12 }) + t(400, 88, "90° para TRÁS", { tam: 12, neg: true, cor: K.alerta }) +
    t(14, 186, "Amostrar devagar demais faz o movimento rápido parecer invertido. No Doppler, isso é o aliasing.", { tam: 11.5 }),
    "A roda de carroça nos filmes: o mesmo fenômeno do aliasing.");
  const espDobra = (x0, titulo, dobra) => {
    let h = `<g transform="translate(${x0} 20)"><rect width="240" height="150" fill="#080808" stroke="#333"/>` + `<line x1="0" y1="${dobra ? 75 : 120}" x2="240" y2="${dobra ? 75 : 120}" stroke="#7fd3ff"/>`;
    const base = dobra ? 75 : 120, top = 0, lim = dobra ? 75 : 120;
    for (let x = 4; x < 236; x += 3) { const tt = (x / 236 * 3) % 1, v = tt < .12 ? 20 + 90 * tt / .12 : 20 + 90 * Math.pow(1 - (tt - .12) / .88, 1.8);
      if (v <= lim) h += `<line x1="${x}" y1="${base}" x2="${x}" y2="${base - v}" stroke="#e6e6e6" stroke-width="2.2"/>`;
      else h += `<line x1="${x}" y1="${base}" x2="${x}" y2="${top}" stroke="#e6e6e6" stroke-width="2.2"/><line x1="${x}" y1="150" x2="${x}" y2="${150 - (v - lim)}" stroke="#e6e6e6" stroke-width="2.2"/>`; }
    return h + `</g>` + t(x0 + 120, 186, titulo, { ali: "middle", tam: 12, neg: true, cor: dobra ? K.alerta : K.verde });
  };
  const F_ALIAS = fig(540, 200, espDobra(20, "aliasing: o pico 'dá a volta'", true) + espDobra(280, "corrigido (linha de base para baixo)", false),
    "Quando a velocidade passa do limite de Nyquist (PRF/2), o topo da onda aparece do outro lado da linha de base.");
  const F_CORALIAS = par(
    fig(260, 150, `<rect x="20" y="40" width="220" height="40" fill="#e0362c"/><rect x="110" y="40" width="20" height="40" fill="#ffd400"/><rect x="130" y="40" width="20" height="40" fill="#9be0ff"/><rect x="150" y="40" width="90" height="40" fill="#2f6fdb"/>` + t(130, 110, "vermelho → amarelo → azul-claro → azul", { ali: "middle", tam: 11 }) + t(130, 128, "= aliasing (passa pelas cores claras)", { ali: "middle", tam: 11.5, neg: true, cor: K.alerta })),
    fig(260, 150, `<rect x="20" y="40" width="100" height="40" fill="#e0362c"/><rect x="120" y="40" width="20" height="40" fill="#000"/><rect x="140" y="40" width="100" height="40" fill="#2f6fdb"/>` + t(130, 110, "vermelho → preto → azul", { ali: "middle", tam: 11 }) + t(130, 128, "= mudança real de direção", { ali: "middle", tam: 11.5, neg: true, cor: K.verde }))
  );

  C("2026-12-04", "45 min", `
${lead("O Doppler é a parte do ultrassom que enxerga <b>movimento</b> — o sangue correndo nos vasos. É indispensável na obstetrícia (artéria umbilical, cerebral média, ducto venoso) e na ginecologia (vascularização de massas, torção). Hoje você vai entender de onde vem o sinal Doppler, por que o ângulo importa tanto e o que é o famoso aliasing.")}

<h3>1. O efeito Doppler</h3>
${F_SIRENE}
<p>Quando uma fonte de som se move, as ondas ficam mais juntas na frente dela e mais espaçadas atrás — por isso a sirene da ambulância muda de tom ao passar. No ultrassom, quem se move são as <b>hemácias</b>: o som que bate nelas volta com a frequência um pouco alterada. Se o sangue vem em direção ao transdutor, o eco volta com frequência <b>maior</b>; se vai embora, <b>menor</b>. Essa diferença é o <b>desvio Doppler (Δf)</b>.</p>
${caixa("conta", "A equação Doppler", "<b>Δf = 2 · f₀ · v · cos θ / c</b><br>f₀ = frequência emitida · v = velocidade do sangue · θ = ângulo entre o feixe e o fluxo · c = 1.540 m/s.<br>Leia assim: o desvio cresce com a <b>velocidade do sangue</b>, com a <b>frequência do transdutor</b> e com o <b>cosseno do ângulo</b>.")}
<p>O aparelho mede Δf e, conhecendo f₀, c e o ângulo (que você informa ao alinhar o cursor), calcula a <b>velocidade</b>.</p>

<h3>2. O ângulo: o detalhe que muda tudo</h3>
${F_ANG}
<ul>
<li>Com o feixe <b>paralelo</b> ao fluxo (0°), cos = 1: sinal máximo.</li>
<li>Com o feixe <b>perpendicular</b> (90°), cos = 0: <b>não há desvio</b> — o vaso pode parecer sem fluxo no colorido.</li>
<li>Entre um e outro, o sinal cai progressivamente.</li>
</ul>
${F_ERRO}
<p>Para <b>medir velocidade</b> (por exemplo, o pico sistólico da ACM na anemia fetal), o ângulo deve ser o menor possível — na ACM, próximo de 0° — e nunca acima de <b>60°</b>, porque acima disso qualquer pequeno erro de alinhamento gera grande erro na velocidade.</p>
<p>Já os <b>índices</b> (IP, IR, S/D) são <b>razões</b> entre velocidades da mesma onda: o erro de ângulo aparece no numerador e no denominador e praticamente se cancela. Por isso dependem pouco do ângulo.</p>
${pense("Um vaso aparece sem cor num trecho em que corre exatamente perpendicular ao feixe. Há trombose?", "Não necessariamente: a 90°, cos θ = 0 e não há desvio Doppler. Mude o ângulo antes de concluir.")}

<h3>3. Os modos de Doppler</h3>
${F_MODOS}
<ul>
<li><b>Colorido</b>: pinta sobre a imagem a <b>direção</b> e a velocidade média do fluxo. Convenção <b>BART</b>: <i>Blue Away, Red Toward</i> — azul se afastando, vermelho se aproximando (conforme a barra de cor, que pode ser invertida). <b>A cor indica direção, não se é artéria ou veia.</b></li>
<li><b>Power (amplitude)</b>: mostra <b>quanto</b> sinal há, não a direção. É mais sensível a fluxo lento, depende pouco do ângulo e não tem aliasing; em troca, sofre mais com movimento.</li>
<li><b>Pulsado (espectral)</b>: escolhe um ponto (a "janela" ou <i>gate</i>) e mostra o gráfico das velocidades no tempo. Sabe exatamente <b>de onde</b> vem o sinal, mas tem um limite de velocidade (Nyquist).</li>
<li><b>Contínuo</b>: um cristal emite sem parar e outro recebe. Mede velocidades muito altas <b>sem aliasing</b>, mas não sabe a profundidade (soma tudo ao longo do feixe). Usado em cardiologia.</li>
</ul>

<h3>4. PRF, Nyquist e aliasing</h3>
<p>No Doppler pulsado, o aparelho não "ouve" continuamente: ele manda pulsos e escuta entre eles. O número de pulsos por segundo é a <b>PRF</b> (o que você muda no controle de "escala"). É como tirar fotos de um objeto em movimento.</p>
${F_ESTROBO}
<p>Se o movimento é rápido demais para a frequência das "fotos", ele parece andar ao contrário. O limite é o <b>limite de Nyquist = PRF ÷ 2</b>. Quando o desvio Doppler passa desse limite, ocorre <b>aliasing</b>: o topo da onda é cortado e aparece do outro lado da linha de base.</p>
${F_ALIAS}
<p>Quanto mais <b>profundo</b> o vaso, mais tempo o som leva para ir e voltar, e menor é a PRF possível — por isso vasos profundos sofrem mais aliasing.</p>
${caixa("dica", "Como corrigir o aliasing", "↑ a escala (PRF) · baixar a linha de base · ↓ a frequência Doppler do transdutor · aproximar o vaso (menos profundidade) · aumentar o ângulo (aceitando erro na velocidade). <b>Aumentar a frequência piora</b> (aumenta o desvio).")}
<h4>Aliasing no colorido</h4>
${F_CORALIAS}
<p>No colorido, o aliasing aparece como um <b>mosaico</b>: a cor passa do vermelho para o azul através das cores <b>claras</b> (amarelo, azul-claro). Uma mudança <b>real</b> de direção passa pelo <b>preto</b> (velocidade zero).</p>

<h3>5. Crosstalk e janela espectral</h3>
<ul>
<li><b>Crosstalk (espelho espectral)</b>: o espectro aparece <b>simétrico</b> acima e abaixo da linha de base. Causas: ganho muito alto ou ângulo perto de 90°.</li>
<li><b>Janela espectral</b>: no fluxo <b>laminar</b> (as hemácias andam quase na mesma velocidade), sob a curva fica uma área limpa, preta. No fluxo <b>turbulento</b>, a janela se enche (alargamento espectral). Gate grande ou ganho alto também enchem a janela.</li>
</ul>
${caixa("prova", "Na prova (2019)", "“Defina crosstalk”: quatro alternativas descreviam aliasing com palavras diferentes; a certa era o espectro simétrico com sinal alto. Leia todas as alternativas.")}
${pense("Você aumenta a frequência do transdutor para melhorar a imagem e o aliasing piora. Por quê?", "Porque o desvio Doppler é proporcional a f₀: mais frequência, maior desvio, mais fácil ultrapassar o limite de Nyquist.")}
${resumo([
  "Doppler = mudança de frequência causada pelo movimento das hemácias: Δf = 2·f₀·v·cos θ/c.",
  "90° = sem sinal; para medir velocidade, ângulo < 60° (ACM ≈ 0°). Índices quase não dependem do ângulo.",
  "Colorido (direção, BART), power (sensível, sem direção, sem aliasing), pulsado (espectro num ponto), contínuo (sem aliasing, sem profundidade).",
  "Nyquist = PRF/2; acima disso, aliasing. Corrige-se com escala, linha de base, menor frequência, menor profundidade.",
  "No colorido: aliasing passa pelas cores claras; mudança real de direção passa pelo preto.",
  "Crosstalk = espectro simétrico (ganho alto/90°); janela limpa = fluxo laminar."
])}
<p class="ref muted small">Leitura: Rumack, cap. 1 (Doppler); ISUOG Practice Guidelines: use of Doppler velocimetry in obstetrics (2021).</p>`);

  /* ======================================================================
     05/12 — Ajustes do Doppler espectral, índices e técnica
     ====================================================================== */
  const espMini = (x0, w, h, base, amp, opts = {}) => {
    let s = `<g transform="translate(${x0} 26)"><rect width="${w}" height="${h}" fill="#080808" stroke="#333"/><line x1="0" y1="${base}" x2="${w}" y2="${base}" stroke="#7fd3ff"/>`;
    for (let x = 3; x < w - 3; x += 3) { const tt = (x / w * 3) % 1; let v = tt < .12 ? (opts.d ?? .3) + (1 - (opts.d ?? .3)) * tt / .12 : (opts.d ?? .3) + (1 - (opts.d ?? .3)) * Math.pow(1 - (tt - .12) / .88, 1.8);
      if (opts.filtro && v < opts.filtro) v = 0; s += `<line x1="${x}" y1="${base}" x2="${x}" y2="${(base - v * amp).toFixed(1)}" stroke="#e6e6e6" stroke-width="2"/>`; }
    return s + `</g>`;
  };
  const F_ESCALA = par(
    fig(260, 190, espMini(20, 220, 130, 120, 36) + t(130, 176, "escala grande: onda baixinha", { ali: "middle", tam: 12 })),
    fig(260, 190, espMini(20, 220, 130, 120, 96) + t(130, 176, "escala reduzida: onda ocupa a tela", { ali: "middle", tam: 12, neg: true, cor: K.verde }))
  );
  const F_FILTRO = par(
    fig(260, 190, espMini(20, 220, 130, 120, 90, { d: .25 }) + t(130, 176, "filtro baixo: diástole preservada", { ali: "middle", tam: 12, cor: K.verde, neg: true })),
    fig(260, 190, espMini(20, 220, 130, 120, 90, { d: .25, filtro: .3 }) + t(130, 176, "filtro alto: falsa diástole zero", { ali: "middle", tam: 12, cor: K.alerta, neg: true }))
  );
  const F_INDICES = fig(540, 210,
    `<line x1="40" y1="170" x2="520" y2="170" stroke="${K.txt}"/>` +
    `<path d="M50 150 L80 40 L110 110 L170 132 L200 150 L230 40 L260 110 L320 132 L350 150 L380 40 L410 110 L470 132 L500 150" stroke="${K.verde}" stroke-width="3" fill="none"/>` +
    t(80, 32, "S (pico sistólico)", { ali: "middle", neg: true, cor: K.alerta, tam: 12 }) + rot(150, 196, 196, 150, "D (diastólica final)", { cor: AZ }) +
    `<line x1="40" y1="112" x2="520" y2="112" stroke="${ROXO}" stroke-dasharray="5 4"/>` + t(516, 106, "média (TAMx)", { ali: "end", tam: 12, cor: ROXO, neg: true }),
    "Os pontos da onda usados nos índices.");
  const F_DV = U ? figUS(U.espectro(U.dv(10), { lim: 100, rotulo: "ducto venoso normal: S, D e onda a positiva" }).replace("</svg>", U.txt(58, 54, "S") + U.txt(98, 70, "D") + U.txt(136, 132, "a") + "</svg>"), "S = sístole ventricular; D = diástole; a = contração atrial (o 'vale'). Onda a ausente ou reversa é anormal.") : "";

  C("2026-12-05", "45 min", `
${lead("Saber o que é o Doppler não basta: a prova (e a prática) cobram <b>como obter um traçado correto</b> e <b>como calcular e interpretar os índices</b>. Hoje você vai aprender o que cada ajuste do Doppler espectral faz, de onde vêm IP e IR e como se medem os vasos mais importantes da obstetrícia.")}

<h3>1. Os ajustes do Doppler espectral, um por um</h3>
<h4>Escala (PRF)</h4>
<p>Define a <b>faixa de velocidades</b> que cabe na tela. Se a escala é muito grande para o vaso, a onda fica baixinha e difícil de medir. <b>Reduzir a escala aumenta a altura da onda</b> — mas, se reduzir demais, aparece aliasing.</p>
${F_ESCALA}
${caixa("prova", "Na prova (2022)", "“Melhor alternativa para aumentar a altura da onda espectral” = <b>reduzir a escala</b> (não é ganho, filtro, gate nem faixa dinâmica).")}
<h4>Linha de base</h4>
<p>Desloca o zero para cima ou para baixo, dando mais espaço ao lado em que está o fluxo. É a forma mais simples de corrigir aliasing sem mexer na escala.</p>
<h4>Ganho</h4>
<p>Controla o brilho do espectro. Ganho alto gera ruído, espelho (crosstalk) e <b>superestima</b> o pico; ganho baixo apaga partes da onda e <b>subestima</b>.</p>
<h4>Filtro de parede</h4>
<p>As paredes dos vasos se movem devagar e geram sinais de baixa frequência (ruído). O filtro corta essas baixas frequências — mas corta também o <b>fluxo lento verdadeiro</b>, que é justamente a diástole.</p>
${F_FILTRO}
<p>Na obstetrícia, use filtro <b>baixo (≈ 50–60 Hz)</b>. Filtro alto pode criar uma <b>falsa diástole zero</b> na artéria umbilical — e levar a uma conduta errada.</p>
<h4>Volume de amostra (gate)</h4>
<p>O tamanho da "janela" de onde vem o sinal. Deve cobrir o vaso; se for grande demais, capta vasos vizinhos (na umbilical, artéria e veia juntas). No ducto venoso, usa-se gate pequeno, de 0,5–1 mm.</p>
<h4>Velocidade de varredura (sweep)</h4>
<p>Quantas ondas cabem na tela. O ideal são <b>3 a 10 ondas</b> semelhantes. No ducto venoso, varredura mais rápida, para ver bem a onda a.</p>
<h4>Ângulo</h4>
<p>ACM ≈ 0°; ducto venoso e uterinas &lt; 30°. Para velocidade absoluta, nunca acima de 60°.</p>

<h3>2. Os índices: o que medem e como calcular</h3>
${F_INDICES}
<table><tr><th>Índice</th><th>Fórmula</th><th>O que expressa</th></tr>
<tr><td><b>IP</b> (pulsatilidade)</td><td>(S − D) / média</td><td>quanto a onda oscila em relação à média</td></tr>
<tr><td><b>IR</b> (resistência)</td><td>(S − D) / S</td><td>quanto a diástole cai em relação ao pico</td></tr>
<tr><td>S/D</td><td>S ÷ D</td><td>razão simples entre pico e diástole</td></tr></table>
<p>A ideia por trás: um leito vascular de <b>baixa resistência</b> (placenta normal, por exemplo) deixa o sangue continuar correndo na diástole — D alto, índices baixos. Quando a resistência sobe (insuficiência placentária), a diástole cai — D baixo, índices altos.</p>
${exemplo("Faça a conta", "Artéria umbilical com S = 60 cm/s, D = 20 cm/s e média = 35 cm/s.<br>IP = (60 − 20) ÷ 35 = <b>1,14</b> · IR = (60 − 20) ÷ 60 = <b>0,67</b> · S/D = 60 ÷ 20 = <b>3,0</b>.")}
<p>Por que o <b>IP</b> é o índice padrão na obstetrícia? Porque continua funcionando quando a diástole é <b>zero ou reversa</b>: o IR vira 1 (ou mais que 1) e a S/D vira infinito, perdendo informação; o IP continua graduando a gravidade.</p>
${pense("Diástole zero: quanto valem o IR e a S/D?", "IR = (S − 0)/S = 1; S/D = S/0 → infinito. Por isso se usa o IP.")}

<h3>3. Técnica padronizada (ISUOG 2021 / FMF)</h3>
<ul>
<li><b>Artéria umbilical</b>: numa <b>alça livre</b> do cordão, com o feto em repouso e <b>sem movimentos respiratórios</b>, registrando várias ondas iguais. (O IP é maior perto do feto e menor perto da placenta; por isso padroniza-se o local.)</li>
<li><b>Artéria cerebral média (ACM)</b>: corte axial da cabeça no nível do polígono de Willis, segmento <b>proximal</b> (perto da origem), ângulo ≈ 0°, sem comprimir a cabeça fetal. O <b>pico sistólico</b> é usado como velocidade absoluta para rastrear <b>anemia fetal</b>.</li>
<li><b>Ducto venoso (11–14 semanas)</b>: corte sagital do feto, com zoom (tórax e abdome ocupando a tela), gate de 0,5–1 mm, <b>ângulo &lt; 30°</b>, filtro baixo, varredura rápida e sem contaminar com veias vizinhas.</li>
<li><b>Artérias uterinas (1º trimestre, FMF)</b>: sagital do colo, deslizar lateralmente até a uterina no nível do orifício interno, ângulo &lt; 30°, pico &gt; 60 cm/s (garante que não é a arqueada), <b>IP médio dos dois lados</b>.</li>
</ul>
${F_DV}

<h3>4. Doppler colorido para fluxo lento (ginecologia)</h3>
<p>Para ver vasos lentos (ovário, endométrio, massas): escala baixa (PRF 0,3–0,9 kHz), filtro 30–50 Hz, ganho até logo abaixo do ruído e <b>caixa de cor pequena</b> (caixa grande derruba a taxa de quadros). Lembre: <b>presença de fluxo não afasta torção ovariana</b>.</p>
${caixa("prova", "Na prova (2019)", "Ducto venoso no 1º trimestre — incorreta: “o ângulo de insonação deve ser maior que 30°” (o certo é menor que 30°).")}
${pense("A diástole da umbilical 'some' quando você aumenta o filtro e volta quando reduz. Qual é a diástole verdadeira?", "A que aparece com filtro baixo. O filtro alto cortou o fluxo lento e criou uma falsa diástole zero.")}
${resumo([
  "Reduzir a escala aumenta a altura da onda; linha de base corrige aliasing.",
  "Ganho alto superestima e cria espelho; filtro alto apaga a diástole (use ≈ 50–60 Hz).",
  "Gate cobre o vaso (DV 0,5–1 mm); 3–10 ondas iguais na tela.",
  "IP = (S − D)/média; IR = (S − D)/S; S/D = S/D. Resistência alta → diástole baixa → índices altos.",
  "IP é o padrão porque funciona com diástole zero/reversa.",
  "Umbilical em alça livre, em apneia; ACM proximal com ângulo ≈ 0°; DV com ângulo < 30°; uterinas com IP médio."
])}
<p class="ref muted small">Leitura: ISUOG Doppler 2021; ISUOG 11–14 semanas (2023); FMF — Doppler do ducto venoso e das uterinas.</p>`);

  /* ======================================================================
     06/12 — Mapa da semana
     ====================================================================== */
  const passo = (x, y, s) => `<rect x="${x}" y="${y}" width="118" height="46" rx="8" fill="#fff" stroke="${K.verde}" stroke-width="1.6"/>` + s.split("|").map((l, i, a) => t(x + 59, y + 23 + 4 + (i - (a.length - 1) / 2) * 14, l, { ali: "middle", tam: 11.5 })).join("");
  const F_FLUXOIMG = fig(540, 230,
    t(14, 22, "Da vibração à imagem", { neg: true, tam: 12, cor: K.verde }) +
    passo(10, 34, "cristal vibra|(piezoelétrico)") + seta(128, 57, 140, 57) + passo(142, 34, "pulso atravessa|e atenua") + seta(260, 57, 272, 57) + passo(274, 34, "interfaces|refletem (Z)") + seta(392, 57, 404, 57) + passo(406, 34, "tempo → profund.|força → brilho") +
    t(14, 124, "Do movimento ao Doppler", { neg: true, tam: 12, cor: ROXO }) +
    passo(10, 136, "hemácias|em movimento") + seta(128, 159, 140, 159, ROXO) + passo(142, 136, "eco volta com|Δf ∝ v·cos θ") + seta(260, 159, 272, 159, ROXO) + passo(274, 136, "amostragem (PRF)|limite = PRF/2") + seta(392, 159, 404, 159, ROXO) + passo(406, 136, "espectro, cor|e índices"),
    "A semana inteira em duas linhas.");

  C("2026-12-06", "30 min", `
${lead("Fechamento da semana de física. Use o esquema abaixo para recontar a semana inteira com suas palavras; depois revise as frases-chave, resolva o caso e teste-se com as perguntas. Física volta em toda a prova — dentro de questões de obstetrícia, ginecologia e mama.")}
${F_FLUXOIMG}

<h3>Frases para guardar</h3>
<table><tr><th>Tema</th><th>Frase</th></tr>
<tr><td>Definição</td><td>energia mecânica, onda longitudinal, &gt; 20 kHz; diagnóstico 2–18 MHz</td></tr>
<tr><td>Velocidade</td><td>ar 330 &lt; partes moles 1.540 &lt; osso 4.080 m/s; depende do meio, não da frequência</td></tr>
<tr><td>Fórmulas</td><td>λ = c/f · Z = ρ × c · profundidade = c·t/2</td></tr>
<tr><td>Atenuação</td><td>≈ 0,5 dB/cm/MHz: frequência alta resolve mais e penetra menos</td></tr>
<tr><td>Resoluções</td><td>axial = ao longo do feixe (pulso); lateral = largura do feixe (foco); elevação = espessura; temporal = quadros/s</td></tr>
<tr><td>Zonas</td><td>Fresnel perto; Fraunhofer longe</td></tr>
<tr><td>Controles</td><td>ganho antes de potência; TGC compensa atenuação; harmônica limpa cistos; compound apaga sombra/reforço</td></tr>
<tr><td>Artefatos</td><td>reforço (líquido), sombra (osso/gás), borda (refração), reverberação, espelho, lobo lateral, velocidade, espessura, twinkling</td></tr>
<tr><td>Segurança</td><td>TIS até 10 sem; TIB depois; MI = cavitação; TI ≤ 1,0; ALARA</td></tr>
<tr><td>Doppler</td><td>Δf ∝ f₀·v·cos θ; 90° = sem sinal; velocidade com ângulo &lt; 60°</td></tr>
<tr><td>Aliasing</td><td>desvio &gt; PRF/2; escala, linha de base, ↓ frequência, ↓ profundidade</td></tr>
<tr><td>Espectral</td><td>reduzir escala aumenta a onda; filtro baixo; IP = (S − D)/média</td></tr></table>

<h3>Caso integrado</h3>
${exemplo("Doppler da artéria umbilical com 32 semanas", `
<ol>
<li>A onda está pequena no canto da tela → <b>reduzir a escala</b>.</li>
<li>Agora o pico aparece cortado em cima e embaixo da linha → <b>aliasing</b>: baixar a linha de base.</li>
<li>A diástole parece zero → conferir o <b>filtro</b> (estava em 200 Hz; baixar para 50 Hz): a diástole reaparece, positiva.</li>
<li>O feto está fazendo movimentos respiratórios e as ondas variam → esperar a <b>apneia</b> e registrar 3–10 ondas iguais.</li>
<li>Medir: S = 50, D = 18, média = 30 → IP = (50 − 18) ÷ 30 ≈ <b>1,07</b>.</li>
<li>Durante todo o exame: TIB na tela, mínimo tempo de Doppler pulsado (<b>ALARA</b>).</li>
</ol>`)}

<h3>Autoavaliação</h3>
${pense("Por que o gás intestinal 'apaga' a imagem?", "A diferença de impedância tecido–ar é enorme: mais de 99% do som reflete na superfície do gás.")}
${pense("Qual resolução depende da largura do feixe?", "A <b>lateral</b> — melhor no foco.")}
${pense("Ecos dentro da bexiga que somem com a harmônica e mudam ao inclinar o transdutor: o que são?", "Artefato (reverberação, lobo lateral ou espessura de corte), não sedimento.")}
${pense("Qual índice térmico usar no Doppler da ACM com 30 semanas?", "<b>TIB</b> (osso no foco, após 10 semanas).")}
${pense("Cite três formas de corrigir aliasing.", "Aumentar a escala (PRF), baixar a linha de base, reduzir a frequência Doppler (ou reduzir a profundidade).")}

<h3>Checklist para a prova prática</h3>
<ol>
<li>Profundidade adequada → foco na estrutura → ganho e TGC.</li>
<li>Estrutura profunda: ↓ frequência; superficial: ↑ frequência.</li>
<li>Doppler colorido: caixa pequena, escala adequada ao vaso, ganho até o ruído.</li>
<li>Espectral: gate no vaso, ângulo correto, filtro baixo, escala para a onda ocupar ~2/3 da tela, 3–10 ondas.</li>
<li>Saber explicar em 1 minuto: aliasing, índices, ALARA.</li>
</ol>
${caixa("dica", "Hoje", "Questões mistas da semana + as revisões que o programa trouxer. Anote no caderno só o que errou duas vezes.")}`);
})();

