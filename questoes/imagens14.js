/* Título USG — questões com imagem, lote 14 (22 EXTRAS de obstetrícia para dias que não tinham imagem). */
(function () {
  const U = window.USG;
  const { setor, preto, seta, num, txt, cal, circ, elip, UT, CRANIO, FOICE, TORAX, ABD, espectro, umb, acm, dv, g } = U;
  const q0 = U.lote("im14-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TO = "Imagem — obstetrícia";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const grafico = (pts, titulo, rodape) => preto(`<rect x="40" y="30" width="350" height="220" fill="#0e0e0e" stroke="#333"/>` + [0.2, 0.5, 0.8].map((k, i) => `<path d="M50 ${230 - k * 60} Q220 ${160 - k * 90} 380 ${110 - k * 80}" stroke="#7fd3ff" stroke-width="1.5" fill="none" ${i === 1 ? "" : 'stroke-dasharray="4 4"'}/>`).join("") + pts.map(([x, y]) => circ(x, y, 5, "#ffd400")).join("") + txt(342, 136, "P50") + txt(342, 98, "P90") + txt(342, 176, "P10") + txt(48, 24, titulo) + txt(48, 266, rodape));
  const PLAC = `<path d="M40 70 Q210 40 380 70 L380 120 Q210 92 40 120Z" fill="#9a9a9a"/>`;

  q("2027-02-02", "obst", TO, grafico([[120, 186], [190, 166], [260, 152], [330, 146]], "peso fetal estimado × idade gestacional", "P5 estável · Doppler umbilical, ACM e uterinas normais · LA normal"),
    "PFE estável no P5 em exames seriados (pontos amarelos), crescendo em paralelo à curva, com Doppler e líquido normais. Classificação mais provável:",
    ["RCF precoce", "Pequeno para a idade gestacional (PIG) constitucional — seguimento", "RCF tardia", "Macrossomia", "Erro de datação certamente"],
    1,
    ["Não preenche critérios (sem < P3, sem Doppler alterado).", "Correta — P3–P10 com Doppler normal e crescimento mantido.", "Exigiria < P3 ou critérios contributivos.", "Não.", "Datação pelo 1º trimestre presume-se correta."],
    "", "Gordijn et al. (UOG 2016); ISUOG 2020");

  q("2027-02-04", "obst", TO, espectro(t => 28 + 44 * g(t, .1, .05) + 10 * g(t, .3, .1), { lim: 80, rotulo: "ACM · 36 semanas · PFE P2 · IP 1,1 (< P5)" }),
    "Feto de 36 semanas com PFE no P2: o IP da ACM está abaixo do P5 (diástole aumentada). O achado representa:",
    ["Anemia fetal", "Vasodilatação cerebral (centralização) — sinal de hipoxemia na RCF tardia", "Normal no termo", "Erro de ângulo", "Policitemia"],
    1,
    ["Anemia avalia-se pelo pico sistólico.", "Correta — RCP baixa reforça o diagnóstico e orienta parto ≥ 37 semanas.", "Não.", "O IP independe do ângulo.", "Não."],
    "", "ISUOG — RCF (2020)");

  q("2027-02-04", "obst", TO, espectro(t => umb(0)(t) - 22 * g(t, .7, .14), { lim: 100, rotulo: "artéria umbilical · 30+2 semanas · RCF precoce" }),
    "RCF precoce com 30+2 semanas: artéria umbilical com diástole reversa, ducto venoso ainda normal, corticoide já feito. Conduta segundo ISUOG/TRUFFLE:",
    ["Aguardar até 37 semanas", "Parto (≥ 30 semanas com diástole reversa)", "Repetir Doppler em 2 semanas", "Aspirina", "Cordocentese"],
    1,
    ["Risco alto de óbito.", "Correta — com diástole ausente, o limite é ~32–34 semanas.", "Intervalo longo demais.", "Não trata.", "Não."],
    "", "ISUOG — RCF (2020)");

  q("2027-02-05", "obst", TO, setor(`<path d="M120 80 Q210 60 300 80 L300 200 Q210 220 120 200Z" fill="#6a6a6a"/>` + `<path d="M196 70 L196 230" stroke="#c4c4c4" stroke-width="4"/>` + `<path d="M250 230 Q260 160 240 110" stroke="#e0362c" stroke-width="8" fill="none"/>` + `<rect x="232" y="150" width="20" height="12" fill="none" stroke="#ffd400" stroke-width="2"/>` + num(196, 250, 1) + txt(24, 22, "12+4 semanas · via abdominal · sagital")),
    "Doppler da artéria uterina no rastreamento de pré-eclâmpsia com 12 semanas (via abdominal). Técnica correta:",
    ["Medir no fundo uterino", "Corte sagital do canal cervical (1), deslizar lateralmente e medir a uterina ao nível do orifício interno, ângulo < 30°", "Medir a artéria arqueada", "Medir a ilíaca externa", "Medir só de um lado"],
    1,
    ["Não.", "Correta — registrar IP médio dos dois lados.", "Ramos menores, IP mais baixo.", "Não.", "Usa-se a média dos dois lados."],
    "", "FMF; ISUOG — Doppler (2021)");

  q("2027-02-06", "obst", TO, preto(TORAX + `<path d="M210 70 L320 150 L210 230 L100 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/>` + txt(18, 22, "4 câmaras · 30 semanas · área cardíaca / torácica = 0,52")),
    "Feto de 30 semanas: a relação entre a área cardíaca e a área torácica é 0,52. Interpretação:",
    ["Normal", "Cardiomegalia (normal ≈ 1/3 da área) — pensar em anemia, insuficiência cardíaca, shunts", "Hipoplasia cardíaca", "Hérnia diafragmática", "Não se avalia"],
    1,
    ["Não.", "Correta.", "Não.", "Coração desviado, não aumentado.", "Avalia-se sim."],
    "Relação de circunferências normal ≈ 0,5.", "Callen — coração fetal");

  q("2027-02-06", "obst", TO, preto(ABD + `<path d="M120 160 Q210 200 300 160 L300 186 Q210 230 120 186Z" fill="#050505"/>` + `<path d="M110 140 L60 140" stroke="#ffd400" stroke-width="0"/>` + `<rect x="10" y="40" width="80" height="30" fill="#111" stroke="#333"/>` + txt(14, 60, "PSV 1,7 MoM") + txt(18, 270, "22 semanas · ascite · parvovírus IgM+")),
    "Gestante com infecção recente por parvovírus B19: feto de 22 semanas com ascite e pico sistólico da ACM de 1,7 MoM. Conduta:",
    ["Observar até o termo", "Anemia fetal grave provável — cordocentese com transfusão intrauterina em centro de referência", "Antiviral", "Parto imediato", "Corticoide"],
    1,
    ["Risco de óbito.", "Correta — o parvovírus causa aplasia eritroide e miocardite.", "Não há.", "Muito prematuro.", "Não."],
    "", "ISUOG — infecções (2020)");

  q("2027-02-07", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="150" ry="84" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/>` + circ(330, 140, 12, "#e6e6e6") + elip(170, 120, 18, 12, "#050505") + txt(18, 22, "circunferência abdominal · corte ovalado (oblíquo)")),
    "Imagem para circunferência abdominal com corte muito ovalado (oblíquo). Efeito sobre a medida:",
    ["Nenhum", "Superestima a CA (e o peso estimado) — o corte correto é transversal, o mais redondo possível", "Subestima sempre", "Só altera o fêmur", "Melhora a precisão"],
    1,
    ["Não.", "Correta — referências: estômago e veia umbilical (seio portal), sem rins.", "Corte oblíquo alonga o contorno.", "Não.", "Não."],
    "", "ISUOG — biometria (2019)");

  q("2027-02-07", "obst", TO, espectro((() => { let c = 0, ult = 1; return t => { if (t < ult) c++; ult = t; return umb(30)(t) * [1, .7, 1.15, .8, 1.2, .72][c % 6]; }; })(), { lim: 100, ciclos: 6, rotulo: "artéria umbilical · traçado durante movimentos respiratórios fetais" }),
    "Doppler da artéria umbilical com picos de altura variável ciclo a ciclo, registrado enquanto o feto fazia movimentos respiratórios. Conduta técnica:",
    ["Laudar o IP médio desse traçado", "Repetir o registro em apneia fetal, com 3–10 ondas uniformes", "Aumentar o filtro", "Medir na veia", "Usar só o pico sistólico"],
    1,
    ["Valores não confiáveis.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — Doppler (2021)");

  q("2027-02-08", "obst", TO, setor(PLAC + [[100, 80], [160, 72], [220, 70], [280, 74], [340, 82]].map(([x, y]) => `<path d="M${x} ${y} L${x + 10} ${y + 40}" stroke="#f2f2f2" stroke-width="4"/>`).join("") + txt(24, 22, "38 semanas · placenta com calcificações e septos")),
    "Placenta de 38 semanas com calcificações e septos ecogênicos chegando à placa basal ('grau III de Grannum'), em gestação sem intercorrências. Interpretação:",
    ["Insuficiência placentária — interromper", "Achado comum no termo, sem valor preditivo isolado", "Acretismo", "Descolamento", "Infecção"],
    1,
    ["Graduação de Grannum não deve guiar conduta.", "Correta — avaliar crescimento, Doppler e líquido.", "Não.", "Não.", "Não."],
    "", "ISUOG — 3º trimestre (2024)");

  q("2027-02-09", "obst", TO, setor(`<path d="M60 150 Q150 110 250 150 L250 190 Q150 160 60 190Z" fill="#9a9a9a"/>` + `<path d="M180 210 L300 210" stroke="#cfcfcf" stroke-width="4"/>` + num(310, 214, 1) + `<path d="M160 160 Q210 170 260 200" stroke="#9a9a9a" stroke-width="30" fill="none"/>` + txt(24, 22, "transvaginal · 32 semanas · placenta cobre o orifício interno (1)")),
    "Ultrassom transvaginal com 32 semanas: a placenta recobre o orifício interno. Conduta recomendada:",
    ["Parto vaginal", "Placenta prévia — cesárea programada por volta de 36–37 semanas (antes se sangramento)", "Repetir com 40 semanas", "Toque vaginal semanal", "Aguardar migração até o termo"],
    1,
    ["Contraindicado.", "Correta — rastrear acretismo se houver cesárea prévia.", "Não.", "Contraindicado.", "Com 32 semanas cobrindo o OI, a migração é improvável."],
    "", "RCOG GTG 27a (2018)");

  q("2027-02-12", "obst", TO, preto(`<rect x="20" y="30" width="180" height="230" fill="#1e1e1e"/><rect x="220" y="30" width="180" height="230" fill="#1e1e1e"/>` + `<path d="M40 140 Q110 100 180 140 L180 180 Q110 210 40 180Z" fill="#6f6f6f"/><path d="M60 160 L170 160" stroke="#cfcfcf" stroke-width="3"/>` + elip(90, 120, 30, 16, "#8a8a8a") + `<path d="M240 140 Q310 120 380 140 L380 180 Q310 196 240 180Z" fill="#6f6f6f"/><path d="M290 160 L370 160" stroke="#cfcfcf" stroke-width="3"/>` + txt(26, 22, "1 · 48 mm (contração presente)") + txt(226, 22, "2 · após 5 minutos: 28 mm")),
    "Cervicometria: na imagem 1, uma contração do segmento inferior simula colo longo (48 mm); 5 minutos depois, o colo mede 28 mm. Qual vale?",
    ["48 mm", "28 mm — a contração alonga falsamente; esperar e repetir", "A média", "Nenhuma", "Medir com bexiga cheia"],
    1,
    ["Superestimado pela contração.", "Correta.", "Não.", "Não.", "Pioraria."],
    "", "ISUOG — colo (2022)");

  q("2027-02-14", "obst", TO, setor(`<path d="M40 60 Q210 30 380 60 L380 150 Q210 120 40 150Z" fill="#9a9a9a"/>` + [[120, 100], [200, 90], [280, 104]].map(([x, y]) => elip(x, y, 22, 12, "#050505")).join("") + `<path d="M150 150 Q190 120 240 150" stroke="#9a9a9a" stroke-width="16" fill="none"/>` + `<path d="M40 170 Q210 150 380 170" stroke="#bdbdbd" stroke-width="3" stroke-dasharray="6 4"/>` + seta(330, 230, 222, 142) + txt(24, 22, "2 cesáreas · placenta anterior prévia · 30 semanas")),
    "Gestante com duas cesáreas e placenta prévia anterior: lacunas placentárias, perda da zona hipoecoica retroplacentária e abaulamento da placenta em direção à bexiga (seta). Diagnóstico:",
    ["Placenta normal", "Espectro da placenta acreta", "Descolamento", "Corioangioma", "Mioma"],
    1,
    ["Não.", "Correta — planejar parto em centro de referência.", "Não.", "Não.", "Não."],
    "", "FIGO — espectro da placenta acreta (2018)");

  q("2027-02-14", "obst", TO, setor(circ(210, 110, 56, "#4a4a4a", `stroke="#d6d6d6" stroke-width="4"`) + `<path d="M150 210 L270 210" stroke="#cfcfcf" stroke-width="3"/>` + `<path d="M170 186 q20 -14 40 0 q20 14 40 0" stroke="#e0362c" stroke-width="7" fill="none"/><path d="M174 196 q20 -12 36 0 q20 12 36 0" stroke="#2f6fdb" stroke-width="6" fill="none"/>` + seta(340, 250, 254, 196) + txt(24, 22, "transvaginal · 39 semanas · bolsa íntegra")),
    "Com 39 semanas e bolsa íntegra, o color mostra alças de cordão entre a cabeça fetal e o orifício interno (seta). Diagnóstico e implicação:",
    ["Vasa prévia", "Apresentação funicular (procúbito de cordão) — risco de prolapso com a rotura da bolsa", "Circular de cordão", "Inserção velamentosa", "Normal"],
    1,
    ["Vasos fetais nas membranas, sem geleia; não é alça livre de cordão.", "Correta — discutir via de parto.", "Ao redor do pescoço.", "Inserção nas membranas.", "Não."],
    "", "Callen — cordão umbilical");

  q("2027-02-15", "obst", TO, setor(UT + circ(150, 140, 40, "#050505", `stroke="#d6d6d6" stroke-width="3"`) + circ(260, 140, 40, "#050505", `stroke="#d6d6d6" stroke-width="3"`) + elip(150, 150, 24, 8, "#bdbdbd") + elip(260, 150, 20, 7, "#bdbdbd") + txt(110, 210, "CCN 62 mm") + txt(226, 210, "CCN 56 mm") + txt(24, 22, "gemelar dicoriônica · datação")),
    "Gemelar dicoriônica, concepção espontânea: CCN de 62 e 56 mm. Como datar a gestação?",
    ["Pelo menor CCN", "Pelo maior CCN", "Pela média dos dois", "Pela DUM sempre", "Esperar o 2º trimestre"],
    1,
    ["Pode atribuir RCF ao maior.", "Correta — recomendação ISUOG (FIV: pela data da transferência).", "Não.", "Ultrassom do 1º trimestre é mais preciso.", "Não."],
    "", "ISUOG — gemelar (2025)");

  q("2027-02-21", "obst", TO, setor(`<path d="M30 70 Q210 40 390 70 L390 104 Q210 76 30 104Z" fill="#9a9a9a"/>` + elip(130, 170, 60, 50, "#5a5a5a") + elip(300, 170, 60, 50, "#5a5a5a") + `<path d="M210 100 L210 120" stroke="#f2f2f2" stroke-width="3"/><path d="M210 120 L210 266" stroke="#f2f2f2" stroke-width="1.5"/>` + seta(330, 40, 216, 106) + txt(24, 22, "13 semanas · placenta única · membrana fina")),
    "Gemelar de 13 semanas com placenta única e membrana interfetal fina que encontra a placenta em ângulo reto ('sinal do T') (seta). Classificação e seguimento:",
    ["Dicoriônica — ultrassom mensal", "Monocoriônica diamniótica — ultrassom a cada 2 semanas a partir de 16 semanas (STFF, TAPS, RCFs)", "Monoamniótica", "Dicoriônica com placentas fundidas", "Não se define"],
    1,
    ["Teria lambda.", "Correta.", "Não haveria membrana.", "Lambda.", "Define-se melhor no 1º trimestre."],
    "", "ISUOG — gemelar (2025)");

  q("2027-02-21", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="170" ry="110" fill="#4f4f4f" stroke="#cfcfcf" stroke-width="3"/>` + `<path d="M60 150 Q120 230 210 240 Q300 230 360 150 L360 180 Q300 250 210 252 Q120 250 60 180Z" fill="#050505"/>` + `<path d="M120 60 Q210 40 300 60 L300 80 Q210 62 120 80Z" fill="#050505"/>` + num(380, 70, 1) + num(380, 200, 2) + txt(18, 22, "corte sagital do tronco fetal · 24 semanas")),
    "Feto de 24 semanas com derrame pleural (1) e ascite (2), sem edema de pele. Isso já é hidropsia?",
    ["Não — exige três cavidades", "Sim — hidropsia = líquido em pelo menos duas cavidades serosas (ou uma + edema de pele)", "Só com polidrâmnio", "Só se houver anemia", "Só no 3º trimestre"],
    1,
    ["Não.", "Correta — investigar causa imune e não imune.", "Não.", "Não.", "Não."],
    "", "SMFM Clinical Guideline #7 (2015)");

  q("2027-03-24", "obst", TO, grafico([[120, 150], [190, 112], [260, 84], [330, 64]], "circunferência abdominal × idade gestacional", "diabetes gestacional · MBV 9 cm · 34 semanas"),
    "Gestante com diabetes gestacional: circunferência abdominal acima do P90 e acelerando (pontos), com polidrâmnio leve. Interpretação:",
    ["Normal", "Crescimento fetal excessivo (risco de macrossomia) — sinal de mau controle glicêmico", "RCF", "Erro de medida", "Hidropsia"],
    1,
    ["Não.", "Correta — revisar controle; risco de distocia de ombro.", "É o oposto.", "Mesmo padrão em exames seriados.", "Sem coleções."],
    "", "ISUOG — 3º trimestre (2024)");

  q("2027-03-24", "obst", TO, grafico([[120, 200], [190, 196], [260, 198]], "peso fetal estimado × idade gestacional", "28 semanas · PFE < P1 · Doppler umbilical normal · LA aumentado"),
    "Feto de 28 semanas com PFE muito abaixo do P1, Doppler umbilical normal e líquido aumentado. O que a combinação sugere?",
    ["RCF placentária clássica", "Causa fetal (aneuploidia, síndrome genética, infecção) — oferecer investigação", "PIG constitucional", "Normal", "Diabetes"],
    1,
    ["A insuficiência placentária costuma ter Doppler alterado e oligo-hidrâmnio.", "Correta — RCF precoce grave com Doppler normal e poli: pensar em T18, triploidia, CMV.", "Muito grave para isso.", "Não.", "Não."],
    "", "ISUOG — RCF (2020)");

  q("2027-03-25", "obst", TO, setor(`<path d="M60 70 Q210 40 360 70 L360 140 Q210 120 60 140Z" fill="#9a9a9a"/>` + `<path d="M72 120 Q90 160 120 200 Q160 250 220 266" stroke="#bdbdbd" stroke-width="16" fill="none"/>` + cal(60, 112, 78, 118, "") + txt(84, 160, "inserção a 1 cm da borda") + seta(40, 220, 90, 152) + txt(24, 22, "placenta posterior · 22 semanas")),
    "O cordão insere-se a 1 cm da borda placentária (seta). Classificação:",
    ["Inserção central", "Inserção marginal (< 2 cm da borda)", "Inserção velamentosa", "Vasa prévia", "Normal sem importância nenhuma"],
    1,
    ["Não.", "Correta — associa-se a RCF; acompanhar crescimento.", "Nas membranas, fora da placenta.", "Vasos sobre o OI.", "Merece registro."],
    "", "Callen — cordão umbilical");

  q("2027-03-25", "obst", TO, setor(`<path d="M120 150 Q210 120 300 150 L300 200 Q210 220 120 200Z" fill="#6f6f6f"/><path d="M140 175 L290 175" stroke="#cfcfcf" stroke-width="3"/>` + circ(220, 158, 4, "#fff") + circ(220, 192, 4, "#fff") + `<path d="M216 162 L210 230 L230 230 L224 162Z" fill="#000" opacity=".5"/>` + cal(220, 168, 290, 168, "") + txt(240, 140, "porção fechada acima do ponto") + txt(24, 22, "cerclagem · 22 semanas")),
    "Colo após cerclagem: focos ecogênicos com sombra (fios) no estroma. O que medir no seguimento?",
    ["Nada — a cerclagem resolve", "Comprimento do colo fechado e a porção fechada acima do ponto, observando afunilamento", "Só o diâmetro do colo", "A espessura do fio", "O orifício externo"],
    1,
    ["Não.", "Correta.", "Não.", "Não.", "Não."],
    "", "ISUOG — colo (2022)");

  q("2027-03-26", "obst", TO, setor(`<path d="M30 70 Q210 40 390 70 L390 100 Q210 72 30 100Z" fill="#9a9a9a"/>` + elip(130, 180, 50, 40, "#5a5a5a") + elip(300, 170, 64, 54, "#5a5a5a") + circ(300, 190, 18, "#050505") + `<path d="M210 96 L210 266" stroke="#f2f2f2" stroke-width="1.5"/>` + txt(250, 250, "receptor: onda a reversa") + txt(60, 250, "doador · bexiga ausente") + txt(24, 22, "monocoriônica · 21 semanas · oligo/poli")),
    "STFF com 21 semanas: bexiga do doador não visível, MBV 1,5 cm/9 cm, e o ducto venoso do receptor com onda a reversa. Estágio de Quintero:",
    ["I", "II", "III", "IV", "V"],
    2,
    ["Bexiga do doador ainda visível.", "Seria sem Doppler crítico.", "Correta — Doppler crítico em qualquer feto.", "Hidropsia.", "Óbito."],
    "", "Quintero 1999; ISUOG gemelar");

  q("2027-03-26", "obst", TO, setor(`<path d="M30 70 Q120 40 200 70 L200 110 Q120 86 30 110Z" fill="#9a9a9a"/><path d="M220 70 Q300 40 390 70 L390 110 Q300 86 220 110Z" fill="#9a9a9a"/>` + `<path d="M190 90 L210 140 L230 90Z" fill="#9a9a9a"/><path d="M210 140 L210 266" stroke="#f2f2f2" stroke-width="5"/>` + seta(330, 200, 216, 136) + txt(24, 22, "gemelar · 12 semanas")),
    "Gemelar de 12 semanas: tecido placentário em cunha que penetra na base de uma membrana espessa (seta). Classificação:",
    ["Monocoriônica diamniótica", "Dicoriônica diamniótica (sinal do lambda)", "Monoamniótica", "Gêmeos unidos", "Acárdico"],
    1,
    ["Sinal do T.", "Correta — risco bem menor de complicações.", "Sem membrana.", "Não.", "Não."],
    "", "ISUOG — gemelar (2025)");
})();
