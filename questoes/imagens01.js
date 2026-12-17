/* Título USG — questões com imagem, lote 1 (60 questões): dias de imagens (15 e 16/04/2027) e de casos (26 a 29/04/2027).
   Esquemas desenhados pela Sofia em SVG, no estilo de tela de ultrassom (não são imagens reais de pacientes).
   Imagens reais anonimizadas podem entrar depois com img: "imagens/arquivo.jpg".
   Este arquivo também define os roteiros de leitura (CONTEUDO) dos 6 dias. */
(function () {
  /* ---------- desenho ---------- */
  const DEF = `<defs><marker id="sa" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0 0 L9 4.5 L0 9z" fill="#ffd400"/></marker></defs>`;
  const abre = `<svg viewBox="0 0 420 280" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="13">${DEF}<rect width="420" height="280" fill="#000"/>`;
  const { setor, txt, vasos, UT } = window.USG;   // base comum (svg-us.js)
  const linear = i => `${abre}<rect x="18" y="6" width="384" height="268" fill="#1e1e1e"/>${i}</svg>`;
  const preto = i => `${abre}${i}</svg>`;
  const seta = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1), L = 11, W = 0.42, p = g => (x2 - L * Math.cos(g)).toFixed(1) + " " + (y2 - L * Math.sin(g)).toFixed(1); return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 8 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 8 * Math.sin(a)).toFixed(1)}" stroke="#ffd400" stroke-width="2.5"/><path d="M${x2} ${y2} L${p(a - W)} L${p(a + W)}Z" fill="#ffd400"/>`; };
  const num = (x, y, n) => `<circle cx="${x}" cy="${y}" r="10" fill="#ffd400"/><text x="${x}" y="${y + 4.5}" text-anchor="middle" font-size="12" font-weight="700" fill="#000">${n}</text>`;
  const mais = (x, y) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10" stroke="#7fd3ff" stroke-width="2"/>`;
  const cal = (x1, y1, x2, y2, rot) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#7fd3ff" stroke-width="1.5" stroke-dasharray="3 3"/>${mais(x1, y1)}${mais(x2, y2)}${rot ? txt((x1 + x2) / 2 + 8, (y1 + y2) / 2 - 6, rot) : ""}`;
  // útero sagital (TV) e ovário
  const ENDO = `<path d="M85 142 Q200 124 315 142 Q200 158 85 142Z" fill="#c4c4c4"/>`;
  // mama (transdutor linear)
  const MAMA = `<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="55" fill="#3a3a3a"/><path d="M18 72 Q120 62 210 72 T402 70 V200 H18Z" fill="#8a8a8a"/><rect x="18" y="200" width="384" height="22" fill="#3a3a3a"/><rect x="18" y="222" width="384" height="52" fill="#565656"/><g stroke="#6a6a6a" stroke-width="2"><line x1="18" y1="240" x2="402" y2="236"/><line x1="18" y1="256" x2="402" y2="252"/></g><g stroke="#bdbdbd" stroke-width="1.5"><path d="M60 20 Q70 45 66 72"/><path d="M180 20 Q190 45 186 70"/><path d="M330 20 Q320 45 326 72"/></g>`;
  const AXILA = `<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="200" fill="#4a4a4a"/><rect x="18" y="217" width="384" height="57" fill="#585858"/>`;
  // cabeça fetal axial
  const CRANIO = `<ellipse cx="210" cy="140" rx="160" ry="112" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/>`;
  const FOICE = `<line x1="52" y1="140" x2="368" y2="140" stroke="#bdbdbd" stroke-width="2"/>`;
  // Doppler espectral: f(t) em cm/s, t de 0 a 1 em cada ciclo
  const g = (t, m, s) => Math.exp(-((t - m) ** 2) / (2 * s * s));
  function espectro(f, o = {}) {
    const lim = o.lim || 100, base = 150, k = 110 / lim, x0 = 40, x1 = 380, n = o.ciclos || 3, pts = [];
    for (let x = x0; x <= x1; x += 3) pts.push([x, f(((x - x0) / (x1 - x0) * n) % 1)]);
    const Y = v => (base - Math.max(-lim, Math.min(lim, v)) * k).toFixed(1);
    const caminho = sinal => `M${x0} ${base} ` + pts.map(([x, v]) => `L${x} ${Y(sinal * v)}`).join(" ") + ` L${x1} ${base}Z`;
    let s = `<path d="${caminho(1)}" fill="#e6e6e6" opacity=".92"/>`;
    if (o.espelho) s += `<path d="${caminho(-1)}" fill="#e6e6e6" opacity=".45"/>`;
    if (o.alias) {   // o que passa do limite reaparece a partir da borda de baixo
      let run = [];
      const fecha = () => { if (run.length > 1) s += `<path d="M${run[0][0]} ${Y(-lim)} ` + run.map(([x, v]) => `L${x} ${Y(v - 2 * lim)}`).join(" ") + ` L${run[run.length - 1][0]} ${Y(-lim)}Z" fill="#e6e6e6" opacity=".92"/>`; run = []; };
      pts.forEach(p => { if (p[1] > lim) run.push(p); else fecha(); }); fecha();
    }
    s += `<line x1="${x0}" y1="${base}" x2="${x1 + 6}" y2="${base}" stroke="#7fd3ff" stroke-width="1.2"/>`;
    s += txt(392, 44, "+" + lim) + txt(392, 154, "0") + txt(392, 264, "−" + lim) + txt(392, 278, "cm/s");
    if (o.rotulo) s += txt(44, 24, o.rotulo);
    return preto(`<rect x="36" y="38" width="350" height="228" fill="#080808" stroke="#333"/>${s}`);
  }
  const umb = d => t => t < 0.12 ? d + (90 - d) * (t / 0.12) : d + (90 - d) * Math.pow(1 - (t - 0.12) / 0.88, 1.8);
  const dv = a => t => 30 + 50 * g(t, .2, .07) + 35 * g(t, .55, .08) - (30 - a) * g(t, .88, .05);

  /* ---------- questões ---------- */
  const P18 = { prova: "CBR 2018 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2018/11/Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia_prova_maio_2018.pdf" };
  const P19 = { prova: "CBR 2019 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2019/09/Prova-2019-1_Ultrassonografia-em-Ginecologia-e-Obstetr%C3%ADcia.pdf" };
  const P22 = { prova: "CBR 2022 (USG em GO)", url: "https://cbr.org.br/wp-content/uploads/2022/07/EXAME_CBR_ULTRASSONOGRAFIA-EM-GINECOLOGIA-E-OBSTETRICIA-2022_Gabarito.pdf" };
  const I1 = "2027-04-15", I2 = "2027-04-16", CG = "2027-04-26", CO = "2027-04-27", CM = "2027-04-28", CD = "2027-04-29";
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  let n = 0;
  const q = (dia, area, tema, img, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado) =>
    window.QUESTOES.push({ id: "img-" + String(++n).padStart(3, "0"), dia, area, tema, img, enunciado, alternativas, correta, explicacoes, comentario, ref, cobrado });

  /* ===== 15/04 — imagens (ginecologia e obstetrícia) ===== */
  q(I1, "gine", TG, setor(UT + `<path d="M85 142 Q150 130 180 150 Q220 168 258 150 Q290 132 315 142 Q200 160 85 142Z" fill="#c4c4c4"/><circle cx="220" cy="118" r="36" fill="#4a4a4a"/><path d="M186 128 L178 214M254 128 L262 214" stroke="#000" stroke-width="5" opacity=".7"/>` + seta(300, 60, 252, 100)),
    "Ultrassonografia transvaginal, corte sagital. O nódulo (seta) deforma a cavidade, mas menos da metade do seu volume projeta-se para ela. Pela FIGO, ele é tipo:",
    ["0", "1", "2", "3", "5"],
    2,
    ["Pediculado intracavitário.", "Submucoso com < 50% intramural.", "Correta: submucoso com ≥ 50% intramural.", "Toca o endométrio sem deformar a cavidade.", "Subseroso."],
    "Sombras de borda e limites nítidos favorecem mioma.", "FIGO — Munro 2011/2018", P22);

  q(I1, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="110" ry="80" fill="#707070"/><ellipse cx="210" cy="140" rx="70" ry="50" fill="#5a5a5a" stroke="#a0a0a0" stroke-width="2"/>` + txt(28, 30, "Color score 1") + seta(330, 60, 268, 108)),
    "Mulher de 32 anos com dismenorreia. Cisto ovariano unilocular (seta), de conteúdo homogêneo com ecos de baixa amplitude (“vidro fosco”), sem fluxo. Diagnóstico mais provável:",
    ["Cisto hemorrágico", "Endometrioma", "Dermoide", "Cistoadenoma seroso", "Folículo"],
    1,
    ["Teria padrão reticular e coágulo retrátil.", "Correta.", "Teria componente hiperecogênico com sombra.", "Anecoico.", "Anecoico e pequeno."],
    "Endometrioma típico < 10 cm = O-RADS 2.", "IOTA — descritores fáceis; O-RADS US 2022", P19);

  q(I1, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="115" ry="82" fill="#707070"/><ellipse cx="210" cy="140" rx="80" ry="58" fill="#3c3c3c"/><circle cx="190" cy="120" r="24" fill="#dcdcdc"/><rect x="168" y="140" width="44" height="80" fill="#000" opacity=".85"/><g stroke="#cfcfcf" stroke-width="2"><line x1="230" y1="110" x2="262" y2="104"/><line x1="236" y1="134" x2="270" y2="130"/><line x1="232" y1="158" x2="258" y2="162"/></g>` + vasos([[250, 120, 2], [262, 146, 2], [240, 170, 2], [224, 126, 2]], "#cfcfcf") + seta(110, 50, 172, 108)),
    "Mulher de 24 anos. Massa cística com nódulo hiperecogênico com sombra acústica (seta), linhas e pontos ecogênicos, sem fluxo ao Doppler. Diagnóstico e O-RADS:",
    ["Endometrioma — O-RADS 3", "Teratoma cístico maduro (dermoide) — O-RADS 2", "Tumor sólido — O-RADS 5", "Cisto hemorrágico — O-RADS 1", "Hidrossalpinge — O-RADS 4"],
    1,
    ["Vidro fosco, sem sombra.", "Correta (tubérculo de Rokitansky; < 10 cm).", "Não há sólido vascularizado.", "Não.", "Não."],
    "Mesmo ponto da questão de 2022.", "O-RADS US 2022", P22);

  q(I1, "gine", TG, setor(`<path d="M80 150 Q90 100 150 110 Q200 70 260 105 Q320 90 340 140 Q330 190 270 180 Q220 210 160 185 Q100 200 80 150Z" fill="#050505" stroke="#9a9a9a" stroke-width="3"/><g stroke="#9a9a9a" stroke-width="3"><line x1="150" y1="110" x2="160" y2="140"/><line x1="260" y1="105" x2="250" y2="132"/><line x1="220" y1="198" x2="215" y2="172"/></g>` + seta(360, 60, 300, 110)),
    "Mulher de 65 anos, achado ocasional. Imagem anexial tubular, anecoica, com septos incompletos (seta), separada do ovário, sem componente sólido vascularizado:",
    ["Cistoadenoma mucinoso", "Hidrossalpinge", "Tumor ovariano borderline", "Cisto paraovariano simples", "Endometrioma"],
    1,
    ["Multilocular, septos completos.", "Correta (O-RADS 2).", "Teria papilas vascularizadas.", "Unilocular arredondado.", "Vidro fosco."],
    "Gabarito de 2022: hidrossalpinge típica → O-RADS 2.", "O-RADS US 2022", P22);

  q(I1, "gine", TG, preto(`<path d="M120 40 Q210 20 300 40 Q360 120 300 230 Q210 250 120 230 Q60 120 120 40Z" fill="#6f6f6f"/><path d="M140 70 L280 70 L232 180 Q210 200 188 180 Z" fill="#c4c4c4"/><path d="M194 70 L226 70 L210 144 Z" fill="#6f6f6f"/>` + cal(250, 70, 250, 144, "18 mm") + `<line x1="210" y1="144" x2="250" y2="144" stroke="#7fd3ff" stroke-width="1" stroke-dasharray="2 3"/>` + txt(18, 22, "3D coronal") + txt(18, 250, "contorno fúndico externo convexo") + txt(18, 266, "indentação interna 18 mm · ângulo do septo 70°")),
    "Reconstrução coronal 3D do útero de mulher com abortamentos de repetição. Contorno externo do fundo convexo; indentação interna de 18 mm com ângulo agudo. Pelo ASRM (2021), o diagnóstico é:",
    ["Útero arqueado", "Útero septado", "Útero bicorno", "Útero didelfo", "Normal"],
    1,
    ["Indentação < 1 cm e ângulo > 90°.", "Correta (indentação ≥ 1 cm e ângulo < 90° com fundo externo normal).", "Fenda externa ≥ 1 cm.", "Dois colos.", "Não."],
    "Imagens de 3D coronal caíram em 2018 e 2022.", "ASRM Müllerian Anomalies Classification 2021", P18);

  q(I1, "obst", TO, setor(`<circle cx="210" cy="140" r="90" fill="#5a5a5a"/><circle cx="210" cy="140" r="72" fill="#060606" stroke="#d0d0d0" stroke-width="3"/><circle cx="200" cy="150" r="38" fill="none" stroke="#bdbdbd" stroke-width="1.5"/><path d="M188 150 q12 -18 26 -4 q-6 12 -26 4z" fill="#9a9a9a"/><circle cx="252" cy="110" r="10" fill="none" stroke="#e6e6e6" stroke-width="3"/>` + num(290, 82, 1) + seta(282, 90, 262, 104) + num(150, 200, 2) + seta(158, 192, 172, 176) + num(140, 100, 3) + seta(148, 104, 166, 118)),
    "Ultrassonografia transvaginal de gestação de 8–9 semanas. As estruturas 1, 2 e 3 correspondem, respectivamente, a:",
    ["Vesícula vitelina, membrana amniótica e cavidade celômica", "Polo cefálico, córion e placenta", "Intestino, âmnio e cavidade amniótica", "Vesícula vitelina, córion e placenta", "Polo cefálico, córion e cavidade amniótica"],
    0,
    ["Correta: a vesícula fica fora do âmnio, na cavidade celômica.", "Não.", "Não.", "Não.", "Não."],
    "Mesmo tipo de imagem de 2019.", "Rumack — 1º trimestre", P19);

  q(I1, "obst", TO, setor(`<rect x="60" y="40" width="300" height="34" fill="#9a9a9a"/><ellipse cx="135" cy="160" rx="78" ry="80" fill="#060606"/><ellipse cx="285" cy="160" rx="78" ry="80" fill="#060606"/><path d="M190 74 L230 74 L214 120 L214 240 L206 240 L206 120Z" fill="#9a9a9a"/>` + seta(290, 30, 222, 92) + txt(24, 22, "12 semanas")),
    "Gestação gemelar de 12 semanas. A membrana interfetal se espessa na base, formando uma projeção triangular de tecido placentário (seta). Classificação:",
    ["Monocoriônica diamniótica", "Dicoriônica diamniótica", "Monocoriônica monoamniótica", "Dicoriônica monoamniótica", "Indeterminada"],
    1,
    ["Teria sinal do T.", "Correta (lambda).", "Sem membrana.", "Não existe.", "Determinada pelo lambda."],
    "Lambda = dicoriônica (2018, 2019).", "ISUOG — twin pregnancy", P18);

  q(I1, "obst", TO, setor(CRANIO + FOICE + `<rect x="105" y="128" width="26" height="24" fill="#080808"/><path d="M250 92 Q300 78 330 110 Q300 128 255 118Z" fill="#080808"/><path d="M262 98 Q290 92 312 108 Q290 114 266 110Z" fill="#d6d6d6"/>` + cal(276, 88, 286, 124, "13 mm") + txt(24, 22, "22 semanas · plano transventricular")),
    "Morfológico de 22 semanas, plano transventricular. A medida do átrio do ventrículo lateral (13 mm) indica:",
    ["Normal", "Ventriculomegalia (faixa moderada, 13–15 mm)", "Hidranencefalia", "Holoprosencefalia", "Megacisterna magna"],
    1,
    ["Normal < 10 mm.", "Correta — investigar (neurossonografia, infecções, cariótipo).", "Não há parênquima substituído.", "Foice presente.", "Fossa posterior."],
    "Ventriculomegalia = átrio ≥ 10 mm; grave > 15 mm.", "ISUOG — CNS (2020)", P19);

  q(I1, "obst", TO, setor(`<path d="M100 72 Q118 100 82 140 Q118 180 100 208 Q165 252 250 248 Q362 232 364 140 Q362 48 250 32 Q165 28 100 72Z" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/>` + FOICE + `<path d="M248 100 Q296 140 248 180" stroke="#a8a8a8" stroke-width="20" fill="none" stroke-linecap="round"/>` + seta(60, 40, 94, 86) + seta(330, 260, 262, 178) + txt(24, 22, "22 semanas · transcerebelar")),
    "Morfológico de 22 semanas. Note o formato do frontal (seta superior) e do cerebelo (seta inferior), sem cisterna magna visível. Os achados indicam:",
    ["Dandy-Walker", "Espinha bífida aberta (Chiari II)", "Megacisterna magna", "Normal", "Holoprosencefalia"],
    1,
    ["Fossa posterior aumentada.", "Correta: sinais do limão e da banana.", "Cisterna aumentada.", "Não.", "Não."],
    "Gabarito de 2022. Procurar o defeito na coluna.", "ISUOG — CNS (2020)", P22);

  q(I1, "obst", TO, setor(`<circle cx="190" cy="140" r="78" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><circle cx="168" cy="216" r="7" fill="#e6e6e6"/><circle cx="180" cy="220" r="5" fill="#e6e6e6"/>` + [[214, 224], [232, 214], [228, 236], [248, 226], [246, 246], [264, 236], [262, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#7a7a7a" stroke="#e0e0e0" stroke-width="2.5"/>`).join("") + seta(330, 200, 274, 230) + txt(24, 22, "abdome fetal · 20 semanas")),
    "Mãe de 19 anos. Corte axial do abdome fetal: alças intestinais livres no líquido (seta), à direita da inserção do cordão, sem membrana. Diagnóstico e associação:",
    ["Onfalocele — alto risco de aneuploidia", "Gastrosquise — sem associação relevante com aneuploidia", "Body stalk — letal", "Hérnia umbilical fisiológica", "Extrofia vesical"],
    1,
    ["Teria membrana e cordão no saco.", "Correta.", "Defeito extenso, cordão curto.", "Só até ≈ 12 semanas.", "Infraumbilical, sem alças."],
    "Tema cobrado em 2018, 2019 e 2022.", "ISUOG — mid-trimester (2022)", P22);

  /* ===== 16/04 — imagens (obstetrícia, mama, Doppler) ===== */
  q(I2, "obst", TO, setor(`<rect x="60" y="40" width="300" height="34" fill="#9a9a9a"/><ellipse cx="135" cy="160" rx="78" ry="80" fill="#060606"/><ellipse cx="285" cy="160" rx="78" ry="80" fill="#060606"/><line x1="210" y1="74" x2="210" y2="240" stroke="#c8c8c8" stroke-width="2"/>` + seta(290, 30, 214, 80) + txt(24, 22, "12 semanas")),
    "Gemelar de 12 semanas com placenta única. A membrana interfetal é fina e encontra a placenta em ângulo reto (seta). Classificação:",
    ["Dicoriônica diamniótica", "Monocoriônica diamniótica", "Monocoriônica monoamniótica", "Gêmeos unidos", "Dicoriônica monoamniótica"],
    1,
    ["Teria lambda.", "Correta (sinal do T).", "Não haveria membrana.", "Fetos separados.", "Não existe."],
    "Seguimento a cada 2 semanas a partir de 16 semanas.", "ISUOG — twin pregnancy", P19);

  q(I2, "obst", TO, setor(CRANIO + `<line x1="52" y1="140" x2="160" y2="140" stroke="#bdbdbd" stroke-width="2"/><rect x="104" y="128" width="24" height="24" fill="#080808"/><ellipse cx="172" cy="128" rx="20" ry="12" fill="#5c5c5c"/><ellipse cx="172" cy="152" rx="20" ry="12" fill="#5c5c5c"/><circle cx="262" cy="106" r="26" fill="#9a9a9a"/><circle cx="262" cy="174" r="26" fill="#9a9a9a"/><rect x="250" y="112" width="24" height="56" fill="#b0b0b0"/><path d="M300 92 Q338 140 300 188 Q318 140 300 92Z" fill="#050505"/>` + num(116, 100, 1) + num(172, 92, 2) + num(262, 62, 3) + num(346, 140, 4)),
    "Polo cefálico de feto de 20–24 semanas. As estruturas numeradas 1 a 4 correspondem a:",
    ["3º ventrículo, hipotálamo, ponte, 4º ventrículo", "Cavum do septo pelúcido, tálamos, cerebelo, cisterna magna", "3º ventrículo, tálamos, cerebelo, cisterna magna", "Cavum do septo pelúcido, bulbo, cerebelo, cisterna magna", "Corno anterior, tálamos, vérmis, átrio"],
    1,
    ["Não.", "Correta (plano transcerebelar).", "1 é o CSP.", "2 são os tálamos.", "Não."],
    "Mesmo tipo de imagem de 2019.", "ISUOG — CNS (2020)", P19);

  q(I2, "obst", TO, setor(`<path d="M30 200 Q210 120 400 200" stroke="#8a8a8a" stroke-width="40" fill="none"/><path d="M60 214 L380 214" stroke="#d0d0d0" stroke-width="3"/><path d="M90 168 Q200 128 330 168 L330 196 Q200 160 90 196Z" fill="#b8b8b8"/><circle cx="210" cy="214" r="5" fill="#ffd400"/>` + txt(204, 240, "OI", "middle") + txt(24, 22, "transvaginal · 33 semanas") + seta(330, 80, 260, 160)),
    "Gestante de 33 semanas, sem cesárea anterior, ultrassom transvaginal. A placenta (seta) recobre o orifício interno (OI). Diagnóstico:",
    ["Placenta de inserção baixa", "Placenta prévia", "Vasa prévia", "Descolamento marginal", "Normal"],
    1,
    ["A inserção baixa não cobre o OI (borda a < 20 mm).", "Correta.", "Vasos, não placenta.", "Não.", "Não."],
    "Programar cesárea; termos marginal/total foram abandonados.", "RCOG Green-top 27a (2018)", P18);

  q(I2, "obst", TO, setor(`<path d="M50 150 Q210 90 380 150 L380 200 Q210 150 50 200Z" fill="#7a7a7a"/><path d="M80 172 Q210 128 350 172" stroke="#e0e0e0" stroke-width="3" fill="none"/>` + cal(160, 150, 268, 150, "18 mm") + txt(24, 22, "20 semanas · transvaginal · bexiga vazia")),
    "Gestante de 20 semanas sem antecedentes, cervicometria transvaginal: 18 mm (menor de três medidas). Conduta habitual:",
    ["Nada", "Progesterona vaginal", "Cerclagem obrigatória", "Repouso absoluto", "Repetir só com 32 semanas"],
    1,
    ["Colo curto.", "Correta.", "Considerada se houver parto pré-termo prévio.", "Sem evidência.", "Não."],
    "Colo curto ≤ 25 mm (≤ 20 mm em muitos protocolos de progesterona).", "ISUOG — preterm birth (2022)", P22);

  q(I2, "mama", TM, linear(MAMA + `<ellipse cx="210" cy="130" rx="56" ry="26" fill="#2a2a2a"/><rect x="160" y="156" width="100" height="40" fill="#a5a5a5" opacity=".55"/>` + seta(320, 60, 262, 116) + txt(24, 270, "mulher de 27 anos · 2,1 × 1,0 cm")),
    "Massa (seta) em mulher de 27 anos: oval, paralela à pele, circunscrita, hipoecoica, com discreto reforço posterior. Categoria BI-RADS:",
    ["2", "3", "4A", "5", "0"],
    1,
    ["Sem estabilidade documentada.", "Correta (provável fibroadenoma) — controle em 6 meses.", "Sem descritor suspeito.", "Não.", "Não."],
    "Mesmo raciocínio da questão de 2018.", "ACR BI-RADS 5ª ed.", P18);

  q(I2, "mama", TM, linear(MAMA + `<path d="M190 90 L205 108 L230 96 L224 120 L250 128 L226 140 L236 162 L212 152 L200 176 L190 152 L166 162 L176 140 L152 130 L178 120 L170 96Z" fill="#202020"/><g stroke="#202020" stroke-width="2.5"><line x1="205" y1="108" x2="214" y2="80"/><line x1="250" y1="128" x2="276" y2="124"/><line x1="152" y1="130" x2="128" y2="134"/><line x1="200" y1="176" x2="196" y2="196"/></g><rect x="160" y="168" width="84" height="54" fill="#0a0a0a" opacity=".8"/>` + seta(330, 60, 254, 110)),
    "Massa (seta) em mulher de 58 anos: irregular, não paralela, margens espiculadas, com sombra acústica posterior. Categoria e conduta:",
    ["BI-RADS 3 — controle", "BI-RADS 5 — biópsia percutânea", "BI-RADS 2 — rotina", "BI-RADS 6 — cirurgia direta", "BI-RADS 0 — mamografia e nada mais"],
    1,
    ["Não.", "Correta.", "Não.", "Ainda sem biópsia.", "Não."],
    "Espiculação é o descritor de maior valor preditivo.", "ACR BI-RADS 5ª ed.");

  q(I2, "mama", TM, linear(MAMA + `<ellipse cx="210" cy="125" rx="48" ry="30" fill="#000"/><rect x="164" y="155" width="92" height="44" fill="#c8c8c8" opacity=".6"/><path d="M162 132 L156 200M258 132 L264 200" stroke="#000" stroke-width="3"/>` + seta(320, 60, 252, 106)),
    "Lesão (seta): anecoica, circunscrita, parede fina, reforço posterior e sombras de borda. Categoria:",
    ["BI-RADS 1", "BI-RADS 2", "BI-RADS 3", "BI-RADS 4A", "BI-RADS 0"],
    1,
    ["Há achado.", "Correta (cisto simples).", "Não.", "Não.", "Não."],
    "Sombras de borda são artefato de refração.", "ACR BI-RADS 5ª ed.");

  q(I2, "obst", TD, espectro(umb(0), { rotulo: "artéria umbilical · 31 semanas" }),
    "Doppler da artéria umbilical, feto de 31 semanas com PFE no P2 e ducto venoso normal. O achado e a conduta sugerida são:",
    ["Normal — rotina", "Diástole zero — corticoide e parto programado em torno de 32–34 semanas", "Diástole reversa — parto imediato a qualquer custo", "Aliasing — ajustar escala", "Anemia — cordocentese"],
    1,
    ["Não.", "Correta.", "Não há fluxo reverso.", "Não.", "Não."],
    "RCF precoce (diástole zero é critério isolado).", "ISUOG — SGA/FGR (2020)");

  q(I2, "fis", TD, espectro(t => 10 + 110 * g(t, .12, .05) + 14 * g(t, .35, .1), { lim: 70, alias: true, rotulo: "escala ±70 cm/s" }),
    "No traçado, os picos sistólicos “somem” no topo e reaparecem a partir da parte de baixo da escala. O artefato e a correção são:",
    ["Espelho — reduzir ganho", "Aliasing — aumentar a escala (PRF) e/ou baixar a linha de base", "Reverberação — mudar o ângulo", "Sombra — usar harmônica", "Filtro alto — reduzir filtro"],
    1,
    ["Espelho é simétrico.", "Correta (velocidade > limite de Nyquist = PRF/2).", "Modo B.", "Modo B.", "Não."],
    "Outras correções: menor frequência, menor profundidade, Doppler contínuo.", "Kremkau — física");

  q(I2, "fis", TD, setor(`<rect x="60" y="80" width="300" height="6" fill="#f0f0f0"/>` + [104, 122, 140, 158, 176].map((y, k) => `<rect x="60" y="${y}" width="300" height="4" fill="#f0f0f0" opacity="${0.75 - k * 0.13}"/>`).join("") + seta(390, 40, 366, 82) + seta(390, 200, 366, 150)),
    "Abaixo de uma interface muito refletora (seta superior), surgem linhas paralelas equidistantes que perdem intensidade com a profundidade (seta inferior). O artefato é:",
    ["Sombra acústica", "Reforço acústico", "Reverberação", "Lobo lateral", "Espelho"],
    2,
    ["Faixa escura.", "Faixa clara atrás de líquido.", "Correta (ecos repetidos entre duas superfícies; cauda de cometa é uma forma).", "Ecos laterais em estrutura anecoica.", "Duplicação além de interface curva."],
    "", "Kremkau — artefatos");

  /* ===== 26/04 — casos de ginecologia ===== */
  q(CG, "gine", TG, setor(UT + ENDO + `<line x1="316" y1="128" x2="352" y2="94" stroke="#5a5a5a" stroke-width="7"/><circle cx="366" cy="78" r="28" fill="#4a4a4a"/>` + seta(300, 40, 348, 64)),
    "Nódulo (seta) ligado à superfície serosa do útero por um pedículo. Classificação FIGO:",
    ["4", "5", "6", "7", "8"],
    3,
    ["Intramural.", "Subseroso ≥ 50% intramural.", "Subseroso < 50% intramural.", "Correta (subseroso pediculado).", "Cervical/parasita."],
    "Diferencial com massa anexial sólida: procurar o pedículo e a vascularização a partir do útero.", "FIGO — Munro 2011/2018");

  q(CG, "gine", TG, setor(`<ellipse cx="200" cy="140" rx="115" ry="92" fill="#6f6f6f"/><path d="M95 116 Q200 100 305 116 Q200 132 95 116Z" fill="#c4c4c4"/>` + [[160, 170], [210, 180], [250, 165], [190, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#050505"/>`).join("") + `<g stroke="#9a9a9a" stroke-width="2"><line x1="150" y1="128" x2="140" y2="150"/><line x1="230" y1="128" x2="236" y2="150"/></g><g stroke="#111" stroke-width="5" opacity=".6"><line x1="170" y1="180" x2="150" y2="236"/><line x1="210" y1="190" x2="210" y2="244"/><line x1="245" y1="176" x2="268" y2="232"/></g>` + seta(330, 230, 252, 178)),
    "Mulher de 42 anos com dismenorreia e menorragia. Útero globoso, parede posterior espessada com pequenos cistos e estrias ecogênicas subendometriais e sombras em leque (seta). Diagnóstico:",
    ["Mioma intramural", "Adenomiose", "Sarcoma", "Pólipo endometrial", "Útero normal"],
    1,
    ["Mioma é bem definido, com fluxo circunferencial.", "Correta (sinais diretos: cistos e estrias).", "Não.", "Intracavitário.", "Não."],
    "Achados mais associados à adenomiose: estrias e cistos (2018).", "MUSA 2015/2022", P18);

  q(CG, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="110" ry="82" fill="#707070"/><ellipse cx="210" cy="140" rx="76" ry="56" fill="#121212"/><g stroke="#8a8a8a" stroke-width="1.2" fill="none"><path d="M150 110 Q180 140 150 170"/><path d="M170 100 Q210 140 170 185"/><path d="M200 95 Q240 140 205 188"/><path d="M140 130 Q210 120 280 135"/><path d="M145 155 Q210 145 275 160"/></g><path d="M236 150 Q262 120 278 152 Q262 176 236 150Z" fill="#6a6a6a"/>` + txt(24, 22, "sem fluxo interno") + seta(340, 220, 272, 164)),
    "Mulher de 29 anos, dor no meio do ciclo. Cisto com padrão reticular fino (“rendado”) e área ecogênica de bordas côncavas (seta), sem fluxo interno. Diagnóstico:",
    ["Endometrioma", "Cisto hemorrágico", "Tumor ovariano sólido", "Dermoide", "Abscesso tubo-ovariano"],
    1,
    ["Vidro fosco homogêneo.", "Correta (coágulo retrátil; reavaliar em 6–12 semanas se necessário).", "Sem fluxo.", "Sem sombra.", "Sem quadro infeccioso."],
    "Gabarito de 2022: cisto hemorrágico tem Doppler típico (sem fluxo interno).", "O-RADS US 2022", P22);

  q(CG, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="112" ry="80" fill="#8a8a8a"/>` + Array.from({ length: 22 }, (_, k) => { const a = k / 22 * Math.PI * 2; return `<circle cx="${(210 + 92 * Math.cos(a)).toFixed(0)}" cy="${(140 + 62 * Math.sin(a)).toFixed(0)}" r="7" fill="#050505"/>`; }).join("") + txt(24, 22, "volume 13 cm³ · ≥ 20 folículos de 2–9 mm")),
    "Mulher de 23 anos com ciclos irregulares. O aspecto ovariano (imagem) corresponde a:",
    ["Ovário normal", "Morfologia ovariana policística (≥ 20 folículos por ovário ao TV ou volume ≥ 10 cm³)", "Cisto funcional", "Hiperestímulo ovariano", "Torção ovariana"],
    1,
    ["Não.", "Correta — o diagnóstico de SOP exige 2 de 3 critérios.", "Não.", "Ovários muito grandes com cistos grandes.", "Edema e dor."],
    "Em adolescentes (< 8 anos de menarca), a morfologia não é usada para diagnóstico (2022 cobrou ovários polifoliculares).", "Diretriz internacional de SOP 2023", P22);

  q(CG, "gine", TG, setor(`<path d="M30 200 Q60 120 120 100 L330 100 Q380 140 390 220 L390 262 L30 262Z" fill="#050505"/><path d="M140 110 Q180 70 240 95 Q300 80 300 150 Q320 210 240 205 Q190 230 150 200 Q110 160 140 110Z" fill="#6e6e6e"/>` + vasos([[180, 130], [220, 120], [250, 160], [200, 170], [230, 190, 3], [170, 175, 3], [260, 130, 3]]) + vasos([[200, 145, 3], [240, 140, 3]], "#2f6fdb") + seta(360, 60, 300, 120) + txt(24, 22, "líquido livre abundante")),
    "Mulher de 61 anos. Massa anexial sólida de contornos irregulares, muito vascularizada (seta), com ascite. Classificação:",
    ["IOTA benigno / O-RADS 2", "IOTA maligno / O-RADS 5", "IOTA inconclusivo / O-RADS 3", "Fisiológico / O-RADS 1", "Incompleto / O-RADS 0"],
    1,
    ["Não.", "Correta (M1 + M2 + M5; sólido irregular e ascite).", "Só M, nenhum B.", "Não.", "Não."],
    "Encaminhar à oncologia ginecológica.", "IOTA simple rules; O-RADS US 2022", P19);

  q(CG, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="100" ry="76" fill="#050505" stroke="#9a9a9a" stroke-width="3"/>` + [[150, 100], [250, 96], [290, 160], [170, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13" fill="#7a7a7a"/>`).join("") + vasos([[150, 100, 3], [250, 96, 3], [290, 160, 3]]) + seta(360, 60, 262, 94)),
    "Mulher de 55 anos. Cisto unilocular com quatro projeções papilares (seta), algumas vascularizadas. O-RADS:",
    ["2", "3", "4", "5", "1"],
    3,
    ["Não.", "Não.", "Seria com 1–3 papilas.", "Correta (≥ 4 papilas).", "Não."],
    "IOTA: M3 (≥ 4 estruturas papilares).", "O-RADS US 2022");

  q(CG, "gine", TG, setor(UT + `<path d="M85 142 Q200 116 315 142 Q200 168 85 142Z" fill="#a8a8a8"/><ellipse cx="200" cy="141" rx="34" ry="16" fill="#e2e2e2"/><path d="M200 157 Q206 176 212 196" stroke="#e0362c" stroke-width="3" fill="none"/>` + seta(300, 230, 216, 158) + txt(24, 22, "Doppler colorido")),
    "Mulher de 47 anos com sangramento intermenstrual. Lesão endometrial focal hiperecogênica com um único vaso nutridor (pedículo) ao Doppler (seta). Diagnóstico mais provável:",
    ["Hiperplasia difusa", "Pólipo endometrial", "Carcinoma de endométrio", "Mioma FIGO 4", "Adenomiose"],
    1,
    ["Difusa.", "Correta (vaso dominante único — IETA).", "Vasos múltiplos multifocais, junção irregular.", "Intramural.", "Não."],
    "", "IETA — Leone 2010");

  q(CG, "gine", TG, preto(`<path d="M110 40 Q160 70 210 96 Q260 70 310 40 Q370 120 310 232 Q210 250 110 232 Q50 120 110 40Z" fill="#6f6f6f"/><path d="M140 70 Q170 120 196 150 L224 150 Q250 120 280 70 L262 172 Q210 196 158 172Z" fill="#c4c4c4"/><path d="M210 96 L210 150" stroke="#6f6f6f" stroke-width="22"/>` + cal(210, 52, 210, 96, "fenda externa 16 mm") + txt(18, 22, "3D coronal")),
    "Reconstrução coronal 3D: fenda no contorno externo do fundo de 16 mm, com duas cavidades que se unem acima do colo. Diagnóstico:",
    ["Útero septado", "Útero bicorno", "Útero arqueado", "Útero unicorno", "Normal"],
    1,
    ["Fundo externo convexo.", "Correta (indentação externa ≥ 1 cm).", "Não.", "Uma só cavidade lateralizada.", "Não."],
    "A avaliação do contorno externo é o que separa septado de bicorno.", "ASRM 2021 / ESHRE-ESGE");

  q(CG, "gine", TG, linear(`<rect x="18" y="80" width="384" height="14" fill="#d0d0d0"/><rect x="18" y="94" width="384" height="26" fill="#3a3a3a"/><rect x="18" y="120" width="384" height="10" fill="#cfcfcf"/><path d="M130 120 Q210 70 300 120 L300 130 Q210 150 130 130Z" fill="#262626"/><path d="M150 112 L136 96M200 96 L198 76M260 104 L276 88" stroke="#262626" stroke-width="4"/>` + seta(330, 40, 262, 96) + txt(24, 22, "parede do retossigmoide · TV") + txt(24, 270, "mucosa preservada")),
    "Mulher de 34 anos com dispareunia profunda e disquezia. Espessamento hipoecoico da camada muscular da parede do retossigmoide, em forma de “cocar” (seta), com mucosa preservada. Diagnóstico:",
    ["Adenocarcinoma de reto", "Endometriose profunda intestinal", "Doença de Crohn", "Retocolite ulcerativa", "Diverticulite"],
    1,
    ["Começa na mucosa.", "Correta.", "Transmural, outro contexto.", "Mucosa.", "Outro aspecto."],
    "Casos semelhantes em 2018, 2019 e 2022.", "IDEA — Guerriero 2016", P19);

  q(CG, "gine", TG, setor(`<ellipse cx="210" cy="140" rx="120" ry="92" fill="#9a9a9a"/>` + Array.from({ length: 14 }, (_, k) => { const a = k / 14 * Math.PI * 2; return `<circle cx="${(210 + 104 * Math.cos(a)).toFixed(0)}" cy="${(140 + 78 * Math.sin(a)).toFixed(0)}" r="9" fill="#060606"/>`; }).join("") + `<path d="M40 240 Q120 220 200 250" stroke="#000" stroke-width="16" fill="none"/>` + txt(24, 22, "ovário direito 9 × 7 cm · contralateral 3 cm")),
    "Menina de 14 anos com dor súbita em fossa ilíaca direita e vômitos. Ovário muito aumentado, com estroma central edemaciado e folículos deslocados para a periferia, pouco líquido livre. Hipótese:",
    ["Cisto hemorrágico roto", "Torção ovariana", "SOP", "Teratoma", "Apendicite com ovário normal"],
    1,
    ["Não explica o ovário inteiro aumentado.", "Correta — Doppler normal não exclui; conduta cirúrgica de urgência.", "Bilateral, sem dor.", "Teria sombra/gordura.", "Ovário alterado."],
    "O achado mais comum na torção é o aumento do volume ovariano.", "Literatura de torção (semana 4)", P18);

  /* ===== 27/04 — casos de obstetrícia ===== */
  q(CO, "obst", TO, espectro(dv(-15), { lim: 100, rotulo: "ducto venoso · 12+5 semanas" }),
    "Rastreamento de 12+5 semanas, CCN 64 mm, TN 2,1 mm. Doppler do ducto venoso como na imagem (feto quieto, amostra adequada). Interpretação:",
    ["Normal", "Onda a reversa — aumenta o risco de aneuploidia e cardiopatia", "Aliasing", "É a veia umbilical", "É a artéria umbilical"],
    1,
    ["A onda a deveria ser positiva.", "Correta.", "Não.", "Fluxo contínuo.", "Pulsátil arterial, diástole única."],
    "Imagens de DV caíram em 2019 (técnica e interpretação).", "ISUOG — 11–14 (2023); FMF", P19);

  q(CO, "obst", TO, setor(CRANIO + `<line x1="52" y1="140" x2="160" y2="140" stroke="#bdbdbd" stroke-width="2"/><rect x="104" y="128" width="24" height="24" fill="#080808"/><ellipse cx="172" cy="128" rx="20" ry="12" fill="#5c5c5c"/><ellipse cx="172" cy="152" rx="20" ry="12" fill="#5c5c5c"/><circle cx="252" cy="108" r="24" fill="#9a9a9a"/><circle cx="252" cy="172" r="24" fill="#9a9a9a"/><rect x="242" y="114" width="20" height="52" fill="#b0b0b0"/><path d="M282 76 Q372 140 282 204 Q300 140 282 76Z" fill="#050505"/>` + cal(282, 140, 334, 140, "13 mm") + txt(24, 22, "21 semanas · vérmis normal")),
    "Morfológico de 21 semanas: cisterna magna de 13 mm, vérmis de tamanho e posição normais, 4º ventrículo normal. Diagnóstico:",
    ["Dandy-Walker", "Megacisterna magna", "Cisto da bolsa de Blake", "Espinha bífida", "Normal"],
    1,
    ["Exige vérmis anormal.", "Correta (> 10 mm com vérmis normal).", "Vérmis rodado.", "Cisterna estaria obliterada.", "Cisterna > 10 mm."],
    "Imagens de fossa posterior caíram em 2018.", "ISUOG — CNS (2020)", P18);

  q(CO, "obst", TO, setor(`<circle cx="210" cy="140" r="110" fill="#4a4a4a" stroke="#cfcfcf" stroke-width="3"/><path d="M210 60 L280 100 L270 190 L150 190 L140 100Z" fill="#8a8a8a"/><ellipse cx="180" cy="120" rx="30" ry="28" fill="#0a0a0a"/><ellipse cx="240" cy="120" rx="30" ry="28" fill="#0a0a0a"/><ellipse cx="180" cy="165" rx="28" ry="22" fill="#0a0a0a"/><ellipse cx="240" cy="165" rx="28" ry="22" fill="#0a0a0a"/><rect x="186" y="128" width="48" height="34" fill="#0a0a0a"/><line x1="150" y1="146" x2="270" y2="146" stroke="#d6d6d6" stroke-width="3"/>` + seta(330, 230, 236, 150) + txt(24, 22, "4 câmaras · 20 semanas")),
    "Corte de 4 câmaras: defeito central (seta) unindo septos atrial e ventricular, com valva atrioventricular única (sem o desnível normal entre mitral e tricúspide). Diagnóstico e associação:",
    ["CIV muscular — isolada", "Defeito do septo atrioventricular — trissomia do 21", "Ebstein — lítio", "Transposição — 22q11", "Normal"],
    1,
    ["Defeito pequeno muscular.", "Correta.", "Tricúspide baixa, AD enorme.", "4C normal.", "Não."],
    "Gabarito de 2019: canal AV é a cardiopatia mais associada à T21.", "ISUOG — heart (2023)", P19);

  q(CO, "obst", TO, setor(`<circle cx="160" cy="140" r="22" fill="#2f6fdb"/><circle cx="215" cy="130" r="17" fill="#e0362c"/><circle cx="262" cy="122" r="11" fill="#2f6fdb"/><circle cx="215" cy="185" r="12" fill="none" stroke="#e6e6e6" stroke-width="4"/><path d="M165 150 Q185 205 210 205 Q245 205 252 165 Q250 140 228 140" stroke="#e0362c" stroke-width="9" fill="none"/>` + seta(330, 230, 246, 192) + txt(24, 22, "3 vasos e traqueia · color") + txt(206, 216, "T", "middle")),
    "Corte dos 3 vasos e traqueia (T): os arcos ductal e aórtico formam um “U” em volta da traqueia (seta). Diagnóstico:",
    ["Normal", "Arco aórtico à direita com ducto à esquerda (anel vascular)", "Transposição", "Coarctação", "Truncus"],
    1,
    ["Normal = V à esquerda da traqueia.", "Correta — avaliar 22q11 e outras anomalias.", "Vasos paralelos.", "Istmo estreito.", "Vaso único."],
    "", "ISUOG — heart (2023)");

  q(CO, "obst", TO, setor(`<circle cx="210" cy="140" r="96" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><circle cx="182" cy="128" r="32" fill="#050505"/><circle cx="242" cy="148" r="22" fill="#050505"/><rect x="196" y="132" width="36" height="14" fill="#050505"/><circle cx="210" cy="222" r="10" fill="#e6e6e6"/>` + num(150, 70, 1) + num(290, 210, 2) + txt(24, 22, "abdome fetal · 28 semanas · poli-hidrâmnio")),
    "Feto de 28 semanas com poli-hidrâmnio. Duas imagens anecoicas comunicantes no abdome superior (1 e 2). Diagnóstico e associação:",
    ["Atresia de esôfago — T18", "Atresia duodenal (dupla bolha) — T21 em ≈ 30%", "Atresia de cólon", "Cisto de colédoco isolado", "Normal"],
    1,
    ["Estômago pequeno/ausente.", "Correta.", "Dupla bolha não é cólon (2019).", "Não comunica com o estômago.", "Não."],
    "", "Callen — trato gastrointestinal fetal", P19);

  q(CO, "obst", TO, setor(`<circle cx="190" cy="140" r="82" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><path d="M250 92 Q330 100 330 140 Q330 182 250 190" fill="#6a6a6a" stroke="#e6e6e6" stroke-width="3"/><path d="M330 140 Q356 140 376 120" stroke="#e6e6e6" stroke-width="8" fill="none"/>` + seta(300, 40, 300, 92) + txt(24, 22, "abdome fetal · 14 semanas")),
    "Feto de 14 semanas: defeito na linha média com saco coberto por membrana contendo fígado, com o cordão inserido no ápice do saco. Diagnóstico e conduta:",
    ["Gastrosquise — sem investigação genética", "Onfalocele — oferecer investigação genética (T18/T13) e ecocardiograma", "Herniação fisiológica — normal", "Body stalk", "Extrofia vesical"],
    1,
    ["Sem membrana, à direita.", "Correta.", "Já passou de 12 semanas e contém fígado.", "Defeito extenso, cordão curto.", "Infraumbilical."],
    "", "ISUOG — mid-trimester (2022)", P19);

  q(CO, "obst", TO, setor(`<ellipse cx="210" cy="140" rx="70" ry="52" fill="#6a6a6a" stroke="#cfcfcf" stroke-width="2"/><ellipse cx="216" cy="140" rx="30" ry="12" fill="#050505"/>` + cal(216, 126, 216, 154, "DAP 9 mm") + txt(24, 22, "rim fetal · corte transverso · 22 semanas")),
    "Feto de 22 semanas com DAP da pelve renal de 9 mm, sem dilatação calicial periférica, ureter normal, LA normal. Pela classificação UTD:",
    ["Normal", "UTD A2–3 (≥ 7 mm antes de 28 semanas) — seguimento pré-natal e pós-natal", "Agenesia renal", "Displasia multicística", "Válvula de uretra"],
    1,
    ["Normal < 4 mm.", "Correta.", "Rim presente.", "Cistos não comunicantes.", "Megabexiga."],
    "Antes de 28 semanas: 4 a < 7 mm = A1.", "UTD — Nguyen 2014");

  q(CO, "obst", TO, setor(`<path d="M60 40 L360 40 L360 80 L60 80Z" fill="#050505"/><path d="M60 80 L360 80 L360 86 L60 86Z" fill="#7a7a7a"/><path d="M60 86 L360 86 L360 210 L60 210Z" fill="#9a9a9a"/>` + [[110, 130, 22, 14], [170, 160, 26, 16], [240, 120, 20, 18], [300, 170, 24, 12], [200, 190, 16, 10]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#060606"/>`).join("") + `<g stroke="#e0362c" stroke-width="3"><line x1="140" y1="86" x2="146" y2="66"/><line x1="230" y1="86" x2="226" y2="62"/><line x1="290" y1="86" x2="296" y2="66"/></g>` + txt(24, 22, "bexiga") + txt(24, 270, "29 semanas · 2 cesáreas · placenta prévia anterior")),
    "Gestante com duas cesáreas e placenta prévia anterior. Imagem: lacunas placentárias irregulares, perda da zona hipoecogênica retroplacentária, miométrio muito fino e vasos atravessando até a parede vesical. Diagnóstico:",
    ["Placenta normal", "Espectro do acretismo placentário (suspeita de percreta)", "Descolamento", "Corioangioma", "Placenta circunvalada"],
    1,
    ["Não.", "Correta — parto planejado em centro de referência.", "Não.", "Massa vascular única.", "Não."],
    "Gabarito de 2019: os sinais podem aparecer antes do 3º trimestre.", "FIGO PAS; EW-AIP", P19);

  q(CO, "obst", TO, setor(`<path d="M30 180 L390 180" stroke="#8a8a8a" stroke-width="44"/><path d="M90 180 L330 180" stroke="#d0d0d0" stroke-width="3"/><path d="M60 158 L200 158 Q210 150 220 158" fill="none"/>` + Array.from({ length: 18 }, (_, k) => `<circle cx="${70 + (k * 37) % 60}" cy="${120 + (k * 23) % 34}" r="2.6" fill="#e6e6e6"/>`).join("") + seta(200, 70, 112, 124) + txt(80, 214, "OI", "middle") + txt(24, 22, "22 semanas · transvaginal")),
    "Gestante de 22 semanas. Material ecogênico particulado flutuando no líquido junto ao orifício interno (seta). Significado:",
    ["Cistos de Naboth", "Sludge — associado a infecção intra-amniótica e parto pré-termo", "Eco glandular endocervical", "Vérnix normal sem significado", "Colo longo"],
    1,
    ["Ficam no estroma do colo.", "Correta.", "Faixa da mucosa.", "Não nessa IG.", "Não."],
    "Imagem de sludge caiu em 2019.", "ISUOG — preterm birth (2022)", P19);

  q(CO, "obst", TO, setor(`<circle cx="210" cy="140" r="100" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/><circle cx="210" cy="215" r="14" fill="#e6e6e6"/><ellipse cx="160" cy="190" rx="26" ry="16" fill="#7a7a7a" stroke="#bdbdbd"/><ellipse cx="260" cy="190" rx="26" ry="16" fill="#7a7a7a" stroke="#bdbdbd"/>` + seta(340, 240, 280, 198) + txt(24, 22, "corte para circunferência abdominal")),
    "Imagem obtida para medir a circunferência abdominal: aparecem a coluna e os dois rins (seta), sem estômago nem veia umbilical. O correto é:",
    ["Medir assim mesmo", "Subir o plano até o estômago e a veia umbilical no seio portal, sem os rins", "Medir na inserção do cordão", "Medir no diafragma", "Qualquer plano serve"],
    1,
    ["Plano baixo demais.", "Correta.", "Mais baixo ainda.", "Alto demais.", "Não."],
    "Gabarito de 2019 (seio portal e estômago).", "ISUOG — biometria (2019)", P19);

  /* ===== 28/04 — casos de mama ===== */
  q(CM, "mama", TM, linear(MAMA + `<ellipse cx="210" cy="128" rx="50" ry="30" fill="#000"/><path d="M160 136 Q210 150 260 136 L258 150 Q210 160 162 150Z" fill="#7a7a7a"/>` + seta(320, 60, 256, 112) + txt(24, 270, "mudou de forma com o decúbito · sem fluxo")),
    "Lesão (seta) com conteúdo anecoico e nível líquido-debris que se move com o decúbito, sem fluxo e sem componente sólido, isolada:",
    ["BI-RADS 5", "Cisto complicado — BI-RADS 3 (2 se múltiplos e bilaterais)", "Massa complexa — BI-RADS 4", "Cisto simples — BI-RADS 1", "BI-RADS 6"],
    1,
    ["Não.", "Correta.", "Não há sólido nem parede espessa.", "Não é simples (tem debris).", "Não."],
    "", "ACR BI-RADS 5ª ed.; Berg 2003");

  q(CM, "mama", TM, linear(MAMA + `<ellipse cx="210" cy="128" rx="54" ry="34" fill="#000" stroke="#a5a5a5" stroke-width="6"/><path d="M196 160 Q210 128 230 158Z" fill="#7a7a7a"/>` + vasos([[210, 146, 3], [218, 154, 3]]) + seta(330, 60, 230, 140)),
    "Massa cística de parede espessa com nódulo mural sólido vascularizado (seta), em mulher de 63 anos:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 — core biopsy do componente sólido", "BI-RADS 1", "BI-RADS 0"],
    2,
    ["Não.", "Não.", "Correta (papiloma × carcinoma papilífero).", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(CM, "mama", TM, linear(AXILA + `<ellipse cx="210" cy="120" rx="62" ry="30" fill="#262626"/><ellipse cx="214" cy="120" rx="44" ry="17" fill="#c8c8c8"/>` + vasos([[214, 120, 3], [230, 120, 2.5]]) + seta(330, 50, 268, 108) + txt(24, 270, "axila · fluxo hilar")),
    "Linfonodo axilar (seta): oval, córtex fino e uniforme, hilo gorduroso ecogênico central, fluxo hilar. Interpretação:",
    ["Suspeito de metástase", "Normal", "Siliconoma", "Linfoma certo", "Cisto"],
    1,
    ["Sem sinal suspeito.", "Correta.", "Teria tempestade de neve.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(CM, "mama", TM, linear(AXILA + `<ellipse cx="210" cy="120" rx="62" ry="32" fill="#262626"/><ellipse cx="174" cy="114" rx="22" ry="10" fill="#c8c8c8"/>` + cal(212, 92, 212, 150, "córtex 6 mm") + vasos([[250, 104, 3], [258, 136, 3]]) + seta(340, 50, 272, 104)),
    "Linfonodo axilar em paciente com massa BI-RADS 5: córtex excêntrico de 6 mm, hilo deslocado e fluxo periférico. Conduta:",
    ["Nada", "PAAF ou core guiada (e clipe se positivo, antes de neoadjuvância)", "Esvaziamento axilar direto", "Controle em 1 ano", "Mamografia apenas"],
    1,
    ["Suspeito.", "Correta.", "Não sem confirmação.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  q(CM, "mama", TM, linear(MAMA.replace(/<rect x="18" y="200"[\s\S]*$/, "") + `<path d="M18 130 Q210 110 402 130 V274 H18Z" fill="#050505"/>` + [150, 172, 194, 216].map(y => `<path d="M60 ${y} Q210 ${y - 14} 360 ${y}" stroke="#d6d6d6" stroke-width="2.5" fill="none"/>`).join("") + seta(390, 90, 330, 170) + txt(24, 270, "implante de silicone")),
    "Implante de silicone com múltiplas linhas ecogênicas paralelas no seu interior (seta). Diagnóstico:",
    ["Implante íntegro com dobras radiais", "Rotura intracapsular (degrau de escada)", "Rotura extracapsular", "Seroma", "Contratura capsular"],
    1,
    ["Dobras vão até a periferia, não são paralelas empilhadas.", "Correta (equivale ao linguine da RM).", "Tempestade de neve fora da cápsula.", "Líquido periprotético.", "Clínica."],
    "Confirmar com RM sem contraste.", "ACR BI-RADS — implantes");

  q(CM, "mama", TM, linear(MAMA + `<ellipse cx="210" cy="110" rx="46" ry="24" fill="#f2f2f2"/><path d="M170 120 L160 222 L260 222 L250 120Z" fill="#6a6a6a" opacity=".75"/>` + seta(330, 50, 256, 100) + txt(24, 270, "implante prévio")),
    "Paciente com implante: área hiperecogênica no parênquima com sombra posterior “suja” e borrada (seta), padrão de “tempestade de neve”. Diagnóstico:",
    ["Carcinoma", "Silicone livre (rotura extracapsular / siliconoma)", "Cisto oleoso", "Fibroadenoma calcificado", "Abscesso"],
    1,
    ["Não.", "Correta.", "Outro aspecto.", "Sombra limpa e densa.", "Não."],
    "Também em linfonodos axilares.", "ACR BI-RADS — implantes");

  q(CM, "mama", TM, linear(MAMA + `<path d="M150 40 Q190 46 240 60 Q300 70 380 64" stroke="#050505" stroke-width="16" fill="none"/><ellipse cx="250" cy="62" rx="16" ry="9" fill="#7a7a7a"/><path d="M250 71 L256 90" stroke="#e0362c" stroke-width="3"/>` + seta(320, 140, 258, 72) + txt(24, 270, "derrame papilar sanguinolento, ducto único")),
    "Mulher de 46 anos com derrame papilar sanguinolento espontâneo, unilateral, de ducto único. Ducto retroareolar dilatado com nódulo intraluminal vascularizado (seta). Hipótese principal:",
    ["Carcinoma ductal invasivo", "Papiloma intraductal", "Galactocele", "Ectasia ductal simples", "Fibroadenoma"],
    1,
    ["Menos frequente.", "Correta — biópsia.", "Lactação.", "Sem nódulo.", "Não intraductal."],
    "Gabarito de 2018: papiloma é a causa mais comum.", "ACR Appropriateness Criteria — derrame papilar", P18);

  q(CM, "mama", TM, linear(MAMA + `<path d="M150 100 Q180 80 230 92 Q280 96 270 136 Q262 170 214 166 Q160 170 150 136Z" fill="#3c3c3c" stroke="#9a9a9a" stroke-width="5"/>` + Array.from({ length: 14 }, (_, k) => `<circle cx="${172 + (k * 29) % 84}" cy="${110 + (k * 17) % 48}" r="2.5" fill="#bdbdbd"/>`).join("") + vasos([[146, 120, 3], [278, 120, 3], [220, 84, 3], [214, 174, 3]]) + seta(340, 50, 268, 104) + txt(24, 270, "puérpera · febre · dor")),
    "Puérpera com febre e dor. Coleção com debris, parede espessa e hiperemia periférica (seta), sem fluxo central. Conduta:",
    ["Biópsia por agulha grossa", "Punção aspirativa/drenagem guiada por ultrassom + antibiótico", "Mastectomia", "Suspender amamentação para sempre", "Controle em 6 meses"],
    1,
    ["Não.", "Correta (abscesso).", "Não.", "Não necessário.", "Não."],
    "", "ACR Appropriateness Criteria — lactação");

  q(CM, "mama", TM, linear(`<rect x="18" y="12" width="384" height="5" fill="#d8d8d8"/><rect x="18" y="17" width="384" height="70" fill="#3a3a3a"/><path d="M150 17 L270 17 L240 84 L180 84Z" fill="#222"/><rect x="18" y="87" width="384" height="187" fill="#565656"/><rect x="190" y="6" width="40" height="11" fill="#7a7a7a"/>` + seta(330, 140, 248, 56) + txt(24, 270, "homem de 17 anos · bilateral")),
    "Adolescente do sexo masculino com aumento mamário bilateral. Tecido hipoecoico em leque, centrado atrás do mamilo (seta). Diagnóstico:",
    ["Carcinoma", "Ginecomastia (puberal)", "Pseudoginecomastia", "Lipoma", "Abscesso"],
    1,
    ["Excêntrico, irregular.", "Correta.", "Só gordura.", "Não.", "Não."],
    "", "ACR Appropriateness Criteria — mama masculina");

  q(CM, "mama", TM, linear(MAMA + `<path d="M196 70 L222 76 L234 108 L226 150 L214 176 L198 150 L188 110Z" fill="#1c1c1c"/>` + seta(330, 60, 238, 110) + txt(24, 270, "1,1 × 1,8 cm (larg × alt)")),
    "Massa (seta) hipoecoica, não paralela (“mais alta que larga”), com margens anguladas, sem sombra. Categoria:",
    ["BI-RADS 2", "BI-RADS 3", "BI-RADS 4 (biópsia)", "BI-RADS 1", "BI-RADS 0"],
    2,
    ["Não.", "Tem descritores suspeitos.", "Correta.", "Não.", "Não."],
    "", "ACR BI-RADS 5ª ed.");

  /* ===== 29/04 — casos de Doppler e física ===== */
  q(CD, "obst", TD, espectro(umb(-22), { rotulo: "artéria umbilical · 29 semanas" }),
    "Feto de 29 semanas com PFE no P1. Doppler da artéria umbilical como na imagem; ducto venoso com onda a positiva. Conduta:",
    ["Repetir em 2 semanas", "Corticoide e parto em torno de 30–32 semanas", "Alta", "Esperar 37 semanas", "AAS"],
    1,
    ["Arriscado.", "Correta (diástole reversa).", "Não.", "Não.", "Não trata."],
    "Se o DV tivesse onda a reversa, o parto seria após o corticoide.", "ISUOG — SGA/FGR (2020); TRUFFLE");

  q(CD, "fis", TD, espectro(t => 0.3 * (10 + 88 * g(t, .12, .05) + 30 * Math.pow(1 - t, 1.2)), { lim: 150, rotulo: "escala ±150 cm/s" }),
    "O traçado espectral ficou muito baixo na tela. A melhor medida para aumentar a altura da onda é:",
    ["Aumentar o ganho", "Aumentar o filtro", "Aumentar o gate", "Reduzir o dynamic range", "Reduzir a escala"],
    4,
    ["Clareia, não aumenta.", "Corta baixas velocidades.", "Não.", "Não.", "Correta."],
    "Gabarito de 2022.", "Kremkau — Doppler", P22);

  q(CD, "fis", TD, espectro(t => 10 + 80 * g(t, .12, .05) + 25 * Math.pow(1 - t, 1.2), { espelho: true, rotulo: "ganho alto · ângulo ≈ 90°" }),
    "O sinal aparece simétrico acima e abaixo da linha de base. Trata-se de:",
    ["Aliasing", "Artefato de espelho espectral (crosstalk)", "Fluxo bidirecional verdadeiro", "Reverberação", "Filtro alto"],
    1,
    ["Aliasing corta o pico.", "Correta — reduzir ganho e melhorar o ângulo.", "Não simétrico assim.", "Modo B.", "Não."],
    "Tema cobrado em 2019.", "Kremkau — Doppler", P19);

  q(CD, "fis", TD, setor(`<rect x="40" y="60" width="340" height="190" fill="#4c4c4c"/><ellipse cx="140" cy="110" rx="40" ry="26" fill="#000"/><rect x="100" y="136" width="80" height="114" fill="#8a8a8a" opacity=".7"/><path d="M250 100 Q280 84 310 100" stroke="#f0f0f0" stroke-width="7" fill="none"/><rect x="250" y="106" width="60" height="144" fill="#000" opacity=".85"/>` + num(140, 196, 1) + num(280, 196, 2)),
    "Os achados posteriores 1 e 2 correspondem, respectivamente, a:",
    ["Sombra e reforço", "Reforço acústico (atrás de líquido) e sombra acústica (atrás de calcificação)", "Reverberação e espelho", "Lobo lateral e refração", "Ambos reforço"],
    1,
    ["Invertido.", "Correta.", "Não.", "Não.", "Não."],
    "Achados posteriores fazem parte do léxico BI-RADS e do IOTA (sombra = B3).", "Kremkau — artefatos");

  q(CD, "obst", TD, espectro(t => 8 + 67 * g(t, .1, .04) + 9 * g(t, .3, .08), { lim: 100, rotulo: "ACM · 26 semanas · ângulo 0°" }),
    "Gestante Rh negativa sensibilizada, 26 semanas. Pico sistólico da ACM ≈ 75 cm/s (mediana para a IG ≈ 33 cm/s). Conduta:",
    ["Repetir em 4 semanas", "Cordocentese com sangue preparado para transfusão intrauterina", "Parto imediato", "Imunoglobulina anti-D", "Nada"],
    1,
    ["Arriscado.", "Correta (> 1,5 MoM — aqui ≈ 2,3 MoM).", "Prematuro extremo.", "Já sensibilizada.", "Não."],
    "Gabarito de 2019: PSV da ACM é a ferramenta para anemia.", "Mari et al., NEJM 2000", P19);

  q(CD, "obst", TD, espectro(t => 12 + 85 * g(t, .1, .035) + 22 * g(t, .32, .07), { lim: 120, rotulo: "artéria uterina · 22 semanas · IP médio 1,9" }),
    "Doppler das artérias uterinas com 22 semanas, IP médio 1,9, com incisura protodiastólica. Interpretação:",
    ["Normal para a IG", "IP médio aumentado (> P95) — risco de PE e RCF precoces; vigilância", "Indica parto", "A incisura isolada fecha diagnóstico de PE", "É a artéria umbilical"],
    1,
    ["P95 com 22 semanas ≈ 1,4–1,6.", "Correta.", "Não.", "Incisura isolada não é critério.", "Não."],
    "Uterinas podem ser estudadas por via abdominal ou transvaginal (2022).", "ISUOG — PE (2019)", P22);

  q(CD, "gine", TD, setor(`<ellipse cx="210" cy="140" rx="110" ry="80" fill="#7a7a7a"/><circle cx="210" cy="140" r="38" fill="#4a4a4a" stroke="#9a9a9a" stroke-width="8"/><circle cx="210" cy="140" r="46" fill="none" stroke="#e0362c" stroke-width="7" stroke-dasharray="18 6"/><circle cx="210" cy="140" r="54" fill="none" stroke="#f08a24" stroke-width="4" stroke-dasharray="10 10"/>` + seta(340, 50, 258, 108) + txt(24, 22, "ovário · 6 semanas · saco gestacional intrauterino")),
    "Gestante de 6 semanas com saco gestacional intrauterino com vesícula. No ovário, estrutura de parede espessa com fluxo periférico intenso (“anel de fogo”, seta). Diagnóstico:",
    ["Gestação ectópica tubária", "Corpo lúteo", "Endometrioma", "Tumor ovariano", "Torção"],
    1,
    ["O anel tubário fica separado do ovário; aqui há gestação tópica.", "Correta.", "Pouco fluxo.", "Não.", "Não."],
    "Corpo lúteo está dentro do ovário e se move com ele.", "Rumack — 1º trimestre");

  q(CD, "obst", TD, espectro(dv(25), { lim: 100, rotulo: "vaso abdominal fetal · 13 semanas" }),
    "Traçado de vaso venoso fetal com onda S, D e onda a positiva, com aliasing na sua entrada ao color. O vaso e a interpretação são:",
    ["Veia umbilical — normal", "Ducto venoso — normal", "Ducto venoso — onda a reversa", "Artéria umbilical — diástole zero", "Veia cava — alterada"],
    1,
    ["Fluxo contínuo, sem pulsação.", "Correta.", "A onda a está positiva.", "Não.", "Não."],
    "Ducto venoso: ângulo < 30°, amostra pequena, feto quieto.", "ISUOG — 11–14 (2023)", P19);

  q(CD, "fis", TD, setor(`<path d="M40 40 L380 40 L380 170 Q210 250 40 170Z" fill="#5a5a5a"/><path d="M40 174 Q210 254 380 174 L380 262 L40 262Z" fill="#454545"/><path d="M40 172 Q210 252 380 172" stroke="#f2f2f2" stroke-width="5" fill="none"/><circle cx="200" cy="150" r="20" fill="#dcdcdc"/><circle cx="200" cy="240" r="16" fill="#b0b0b0" opacity=".75"/>` + num(240, 150, 1) + num(240, 244, 2) + txt(24, 22, "fígado · diafragma (linha clara)")),
    "Abaixo da interface muito refletora e curva (diafragma, linha clara), aparece a estrutura 2, cópia da lesão hepática 1. O artefato é:",
    ["Reverberação", "Imagem em espelho", "Lobo lateral", "Sombra", "Velocidade de propagação"],
    1,
    ["Linhas repetidas equidistantes.", "Correta.", "Ecos em estrutura anecoica.", "Faixa escura.", "Desloca, não duplica."],
    "", "Kremkau — artefatos");

  q(CD, "fis", TD, setor(`<rect x="40" y="60" width="340" height="190" fill="#4c4c4c"/><circle cx="210" cy="120" r="44" fill="#000"/><rect x="166" y="164" width="88" height="86" fill="#8a8a8a" opacity=".6"/><path d="M166 124 L160 250M254 124 L260 250" stroke="#000" stroke-width="4"/>` + seta(110, 230, 160, 200) + seta(320, 230, 260, 200)),
    "Linhas escuras finas que partem das bordas laterais de uma estrutura arredondada (setas). O artefato é:",
    ["Sombra acústica por calcificação", "Sombra de borda (refração)", "Reforço acústico", "Reverberação", "Espelho"],
    1,
    ["Seria central e larga.", "Correta.", "É a faixa clara central.", "Não.", "Não."],
    "Típico de cistos e de miomas (sombras de borda).", "Kremkau — artefatos");

  /* ---------- roteiros de leitura (CONTEUDO) ---------- */
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };
  const fig = s => `<div class="fig">${s}</div>`;
  C(I1, "15 min", `
<h3>Como ler uma imagem na prova</h3>
<ol>
<li><b>Que plano é?</b> (sagital do útero, 3D coronal, transcerebelar, 4 câmaras, sagital do colo…) — metade das questões é reconhecer o plano.</li>
<li><b>Para onde aponta a seta/número?</b> Descreva antes de diagnosticar: forma, contorno, ecogenicidade, conteúdo, achados posteriores, fluxo.</li>
<li><b>Use os dados do enunciado</b>: idade, IG, queixa, medidas escritas na imagem.</li>
<li><b>Aplique o consenso</b>: FIGO, MUSA, IETA, IOTA/O-RADS, ASRM/ESHRE, ISUOG, BI-RADS.</li>
<li><b>Feche com conduta</b> quando a alternativa pedir.</li>
</ol>
<table><tr><th>Ginecologia — pistas visuais</th><th></th></tr>
<tr><td>Mioma</td><td>limites nítidos, sombras de borda, fluxo circunferencial</td></tr>
<tr><td>Adenomiose</td><td>útero globoso, cistos, estrias, sombras em leque, fluxo translesional</td></tr>
<tr><td>Endometrioma</td><td>vidro fosco, unilocular</td></tr>
<tr><td>Hemorrágico</td><td>rendado + coágulo côncavo, sem fluxo</td></tr>
<tr><td>Dermoide</td><td>nódulo brilhante com sombra, linhas e pontos</td></tr>
<tr><td>Hidrossalpinge</td><td>tubular com septos incompletos</td></tr>
<tr><td>3D coronal</td><td>olhe o contorno <b>externo</b> primeiro (convexo = septado/arqueado; fenda ≥ 1 cm = bicorno)</td></tr></table>
<table><tr><th>Obstetrícia — pistas visuais</th><th></th></tr>
<tr><td>Gestação inicial</td><td>vesícula fora do âmnio, no celoma</td></tr>
<tr><td>Gemelar</td><td>lambda (cunha de placenta) × T (membrana fina em ângulo reto)</td></tr>
<tr><td>Cabeça</td><td>átrio &lt; 10 mm; limão + banana; cisterna 2–10 mm</td></tr>
<tr><td>Parede</td><td>gastrosquise à direita sem membrana × onfalocele com membrana e cordão no saco</td></tr></table>`);
  C(I2, "15 min", `
<h3>Imagens de obstetrícia, mama e Doppler — o que procurar</h3>
<table><tr><th>Imagem</th><th>Chave</th></tr>
<tr><td>Transcerebelar</td><td>CSP (frente) · tálamos · cerebelo · cisterna magna (atrás)</td></tr>
<tr><td>Placenta no colo</td><td>cobre o OI = prévia; borda a &lt; 20 mm = inserção baixa</td></tr>
<tr><td>Colo</td><td>OI → OE, mucosa visível, a menor de 3 medidas; ≤ 25 mm curto</td></tr>
<tr><td>Mama</td><td>forma → orientação → margem → eco → posterior; categoria pelo pior descritor</td></tr></table>
<h3>Doppler — os traçados que mais caem</h3>
${fig(espectro(umb(35), { rotulo: "umbilical normal" }))}
${fig(espectro(umb(0), { rotulo: "umbilical — diástole zero" }))}
${fig(espectro(umb(-22), { rotulo: "umbilical — diástole reversa" }))}
<div class="box conta"><b class="t">Artefatos espectrais</b><b>Aliasing</b>: o pico some no topo e volta por baixo → ↑ escala, ↓ linha de base. <b>Espelho</b>: cópia simétrica → ↓ ganho, melhorar ângulo. <b>Onda pequena</b>: ↓ escala.</div>`);
  C(CG, "15 min", `
<h3>Casos de ginecologia — atlas rápido</h3>
<table><tr><th>Se a imagem mostra…</th><th>Pense em…</th></tr>
<tr><td>Nódulo ligado ao útero por pedículo</td><td>mioma FIGO 7 (procure a vascularização vindo do útero)</td></tr>
<tr><td>Útero globoso, cistos e estrias subendometriais</td><td>adenomiose (MUSA)</td></tr>
<tr><td>Rendado + coágulo de bordas côncavas, sem fluxo</td><td>cisto hemorrágico</td></tr>
<tr><td>≥ 20 folículos periféricos ou volume ≥ 10 cm³</td><td>morfologia policística (SOP precisa de 2 de 3 critérios)</td></tr>
<tr><td>Sólido irregular, muito vascularizado + ascite</td><td>IOTA maligno / O-RADS 5</td></tr>
<tr><td>Cisto com ≥ 4 papilas</td><td>O-RADS 5 (1–3 papilas = 4)</td></tr>
<tr><td>Lesão endometrial focal com vaso único</td><td>pólipo (IETA)</td></tr>
<tr><td>Fenda externa ≥ 1 cm no 3D</td><td>bicorno</td></tr>
<tr><td>Espessamento hipoecoico da muscular do reto (“cocar”)</td><td>endometriose profunda</td></tr>
<tr><td>Ovário grande com folículos periféricos + dor súbita</td><td>torção (Doppler normal não exclui)</td></tr></table>`);
  C(CO, "15 min", `
<h3>Casos de obstetrícia — atlas rápido</h3>
${fig(espectro(dv(25), { rotulo: "ducto venoso normal (onda a positiva)" }))}
${fig(espectro(dv(-15), { rotulo: "ducto venoso com onda a reversa" }))}
<table><tr><th>Se a imagem mostra…</th><th>Pense em…</th></tr>
<tr><td>Cisterna &gt; 10 mm com vérmis normal</td><td>megacisterna magna</td></tr>
<tr><td>Defeito central do coração, valva AV única</td><td>DSAV — T21</td></tr>
<tr><td>“U” em volta da traqueia no 3VT</td><td>arco aórtico à direita</td></tr>
<tr><td>Dupla bolha + poli</td><td>atresia duodenal — T21</td></tr>
<tr><td>Saco com membrana, fígado e cordão no ápice</td><td>onfalocele — investigação genética</td></tr>
<tr><td>DAP ≥ 7 mm antes de 28 semanas</td><td>UTD A2–3</td></tr>
<tr><td>Lacunas, perda da zona clara, vasos até a bexiga</td><td>acretismo</td></tr>
<tr><td>Partículas ecogênicas junto ao OI</td><td>sludge</td></tr>
<tr><td>CA com rins e sem estômago</td><td>plano errado (baixo demais)</td></tr></table>`);
  C(CM, "15 min", `
<h3>Casos de mama — atlas rápido</h3>
<table><tr><th>Se a imagem mostra…</th><th>Pense em…</th></tr>
<tr><td>Nível líquido-debris móvel, sem sólido</td><td>cisto complicado (2/3)</td></tr>
<tr><td>Parede espessa + nódulo mural com fluxo</td><td>massa complexa (4)</td></tr>
<tr><td>Hilo gorduroso central, córtex fino</td><td>linfonodo normal</td></tr>
<tr><td>Córtex excêntrico ≥ 3 mm, fluxo periférico</td><td>linfonodo suspeito → PAAF/core</td></tr>
<tr><td>Linhas paralelas dentro do implante</td><td>rotura intracapsular (degrau de escada)</td></tr>
<tr><td>Área brilhante com sombra suja</td><td>silicone livre (tempestade de neve)</td></tr>
<tr><td>Ducto dilatado com nódulo intraluminal</td><td>papiloma</td></tr>
<tr><td>Coleção com debris e hiperemia periférica</td><td>abscesso → punção/drenagem</td></tr>
<tr><td>Leque hipoecoico retroareolar no homem</td><td>ginecomastia</td></tr>
<tr><td>Mais alta que larga, angulada</td><td>BI-RADS 4</td></tr></table>`);
  C(CD, "15 min", `
<h3>Casos de Doppler e física — atlas rápido</h3>
${fig(espectro(t => 12 + 85 * g(t, .1, .035) + 22 * g(t, .32, .07), { lim: 120, rotulo: "uterina de alta resistência com incisura" }))}
<table><tr><th>Traçado / imagem</th><th>Interpretação</th></tr>
<tr><td>Umbilical com diástole reversa</td><td>RCF grave — parto ≈ 30–32 sem após corticoide</td></tr>
<tr><td>Onda pequena</td><td>reduzir a escala</td></tr>
<tr><td>Sinal simétrico</td><td>espelho espectral (crosstalk)</td></tr>
<tr><td>ACM com pico alto</td><td>&gt; 1,5 MoM = anemia moderada/grave</td></tr>
<tr><td>Uterina com IP médio &gt; P95</td><td>risco de PE/RCF</td></tr>
<tr><td>Anel de fogo no ovário</td><td>corpo lúteo (ectópica fica fora do ovário)</td></tr>
<tr><td>Faixa clara atrás de líquido / escura atrás de calcificação</td><td>reforço / sombra</td></tr>
<tr><td>Cópia além de interface curva</td><td>espelho</td></tr>
<tr><td>Linhas escuras nas bordas</td><td>sombra de borda (refração)</td></tr>
<tr><td>Linhas paralelas repetidas</td><td>reverberação</td></tr></table>`);
})();
