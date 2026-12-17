/* Título USG — questões com imagem, lote 13 (26 EXTRAS de ginecologia para dias que não tinham imagem). */
(function () {
  const U = window.USG;
  const { setor, preto, seta, num, txt, cal, circ, elip, anel, UT, ENDO } = U;
  const q0 = U.lote("im13-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const vaso = (d, c = "#e0362c", w = 4) => `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none"/>`;
  const sombra = (x, y, w = 14) => `<path d="M${x - w / 2} ${y} L${x - w} 266 L${x + w} 266 L${x + w / 2} ${y}Z" fill="#000" opacity=".5"/>`;
  const SOL = (x, y, r) => circ(x, y, r, "#4a4a4a");
  const cisto = (x, y, rx, ry) => elip(x, y, rx, ry, "#050505", `stroke="#bdbdbd" stroke-width="2"`);

  /* 07/12 — técnica */
  q("2026-12-07", "gine", TG, setor(`<ellipse cx="210" cy="190" rx="130" ry="62" fill="#6f6f6f"/><path d="M95 192 Q210 176 325 192" stroke="#c4c4c4" stroke-width="5" fill="none"/>` + elip(196, 74, 30, 18, "#050505", `stroke="#9a9a9a" stroke-width="1.5"`) + num(150, 70, 1) + num(330, 240, 2) + txt(24, 270, "transvaginal · sagital (lado esquerdo da tela = anterior)")),
    "Corte sagital transvaginal: a bexiga (1) está no alto à esquerda, e o fundo uterino (2) aponta para baixo e para a direita, para longe da bexiga, na direção do sacro. A posição uterina é:",
    ["Anteversoflexão", "Retroversão", "Útero em posição intermediária", "Útero bicorno", "Prolapso"],
    1,
    ["O fundo apontaria para a bexiga.", "Correta — o fundo voltado para trás (sacro).", "Seria horizontal, eixo alinhado ao feixe.", "Não.", "Não."],
    "Retroversão fixa sugere endometriose posterior/aderências.", "Rumack — técnica pélvica");

  /* 10/12 — adenomiose */
  q("2026-12-10", "gine", TG, setor(UT + ENDO + [[130, 128], [170, 122], [240, 124], [280, 130]].map(([x, y]) => `<path d="M${x} ${y} L${x + 4} ${y - 18}" stroke="#e6e6e6" stroke-width="3"/>` + circ(x + 8, y - 22, 4, "#e6e6e6")).join("") + seta(330, 50, 286, 104) + txt(24, 22, "dismenorreia · sagital · junção endometrial")),
    "Ao redor do endométrio, pequenas linhas e brotos ecogênicos que penetram o miométrio e ilhas hiperecogênicas subendometriais (seta). Pelo MUSA, estes achados indicam:",
    ["Calcificações de DIU antigo", "Sinais diretos de adenomiose (endométrio ectópico no miométrio)", "Sinéquias", "Pólipos múltiplos", "Mioma submucoso"],
    1,
    ["Não.", "Correta — sinais diretos: cistos, ilhas hiperecogênicas, linhas e brotos subendometriais.", "Faixas na cavidade.", "Estariam na cavidade.", "Hipoecoico com sombras."],
    "Sinais indiretos: assimetria, sombras em leque, zona juncional irregular, fluxo translesional.", "MUSA (Harmsen 2022)");

  /* 11/12 — sarcoma (2) */
  q("2026-12-11", "gine", TG, setor(UT + elip(230, 140, 70, 54, "#5a5a5a") + `<path d="M200 120 Q220 110 240 130 Q250 150 230 160 Q205 156 200 120Z" fill="#050505"/><path d="M250 120 q10 8 4 18" stroke="#050505" stroke-width="6" fill="none"/>` + vaso("M190 100 Q230 130 210 170") + vaso("M260 96 Q240 140 270 176", "#2f6fdb") + vaso("M232 90 Q226 140 248 186") + txt(24, 22, "54 anos · pós-menopausa · nódulo novo e crescendo")),
    "Mulher de 54 anos, na pós-menopausa, com nódulo uterino novo e crescente: heterogêneo, com áreas anecoicas irregulares centrais e vascularização central abundante e desorganizada. A hipótese que deve ser considerada é:",
    ["Mioma típico — seguimento anual", "Sarcoma uterino (leiomiossarcoma)", "Adenomiose", "Pólipo", "Mioma calcificado"],
    1,
    ["Mioma típico tem sombras de borda e fluxo circunferencial.", "Correta — crescimento após a menopausa é sinal de alerta.", "Mal definida, sem massa.", "Na cavidade.", "Borda ecogênica com sombra."],
    "", "MUSA; Ludovisi et al. (UOG 2019)");

  q("2026-12-11", "gine", TG, setor(UT + elip(210, 140, 80, 60, "#555") + `<path d="M180 120 Q200 100 230 120 Q240 150 220 170 Q190 172 180 120Z" fill="#202020"/>` + txt(24, 22, "suspeita de sarcoma · planejamento cirúrgico")),
    "Diante de massa uterina com suspeita de sarcoma, qual cuidado cirúrgico o laudo deve ajudar a garantir?",
    ["Morcelação laparoscópica não confinada para retirada rápida", "Evitar morcelação não confinada — risco de disseminar a neoplasia", "Embolização como tratamento definitivo", "Miomectomia histeroscópica", "Apenas observar"],
    1,
    ["Pode disseminar sarcoma oculto.", "Correta.", "Não trata sarcoma.", "Não.", "Não."],
    "", "FDA 2014/2020 — morcelação; MUSA");

  /* 12/12 — colo */
  q("2026-12-12", "gine", TG, setor(UT + `<path d="M85 142 Q200 104 315 142 Q200 180 85 142Z" fill="#8a8a8a"/>` + `<path d="M40 140 L80 140" stroke="#f2f2f2" stroke-width="2"/>` + num(200, 100, 1) + txt(24, 22, "conização há 1 ano · amenorreia e dor cíclica")),
    "Um ano após conização, amenorreia com dor cíclica: cavidade uterina distendida por conteúdo com ecos finos homogêneos (1) e canal cervical fino. Diagnóstico:",
    ["Gestação", "Hematometra por estenose cervical", "Piometra por câncer", "Adenomiose", "Pólipo"],
    1,
    ["Sem saco gestacional.", "Correta — dilatação cervical resolve.", "Exigiria febre/idosa e excluir neoplasia.", "Não.", "Não."],
    "", "Rumack — colo");

  /* 13/12 — mapa semana 2 (2) */
  q("2026-12-13", "gine", TG, setor(UT + ENDO + circ(200, 176, 32, "#4a4a4a") + `<path d="M180 160 Q200 150 222 160" stroke="#c4c4c4" stroke-width="3" fill="none"/>` + seta(320, 250, 222, 196) + txt(24, 22, "nódulo intramural tocando o endométrio")),
    "Mioma totalmente intramural que toca a base do endométrio, sem deformar a cavidade (seta). Classificação FIGO:",
    ["2", "3", "4", "5", "6"],
    1,
    ["Parte do mioma está na cavidade.", "Correta — 100% intramural, em contato com o endométrio.", "Sem contato com endométrio nem serosa.", "Subseroso ≥ 50% intramural.", "Subseroso < 50% intramural."],
    "", "FIGO 2011/2018");

  // útero em corte transversal, mioma pediculado ao lado, pedículo com artéria e veia, ovário normal separado
  const V13 = (d, w, cor = "#e0362c") => `<path d="${d}" stroke="${cor}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  q("2026-12-13", "gine", TG, preto(`<path d="M118 14 Q210 34 302 14 L412 240 Q210 296 8 240Z" fill="#2c2c2c"/>` +
      // miométrio + pedículo num só contorno
      `<path d="M72 128 C72 92 108 74 150 75 C188 76 216 92 226 112 C238 120 250 121 264 124 L266 152 C250 148 238 146 226 148 C212 172 186 184 150 183 C106 182 72 164 72 128Z" fill="#7a7a7a"/>` +
      elip(146, 128, 40, 13, "#3c3c3c") + elip(146, 128, 35, 8.5, "#c9c9c9") +
      // mioma: hipoecoico, cápsula, estrias em redemoinho e sombras
      `<path d="M276 184 L268 262 L286 264 L290 188Z M330 182 L352 250 L366 247 L342 172Z" fill="#101010"/>` +
      circ(306, 146, 47, "#b0b0b0") + circ(306, 146, 44.5, "#565656") +
      `<path d="M282 130 Q304 108 330 128 M276 152 Q296 128 322 142 M284 170 Q312 150 336 158 M296 182 Q318 172 336 174" stroke="#7c7c7c" stroke-width="4" fill="none" stroke-linecap="round"/>` +
      // ovário do mesmo lado, normal e separado
      elip(222, 230, 38, 21, "#8a8a8a") + [[202, 226, 6], [220, 238, 5], [224, 221, 5], [242, 230, 6]].map(([x, y, r]) => circ(x, y, r, "#040404")).join("") +
      // caixa de cor e vasos: saem do miométrio, atravessam o pedículo e se abrem na massa
      `<path d="M186 86 L360 86 L372 200 L190 200Z" fill="none" stroke="#6fcf7f" stroke-width="1" stroke-dasharray="4 3"/>` +
      V13("M194 112 Q212 126 234 128 Q252 130 266 134", 4.5) + V13("M266 134 Q278 116 302 108", 3.2) + V13("M302 108 Q322 104 336 118", 2.2) + V13("M266 134 Q286 136 304 130", 2.6) +
      V13("M196 152 Q214 142 234 139 Q252 139 265 144", 4.5, "#2f6fdb") + V13("M265 144 Q270 168 290 182", 3.2, "#2f6fdb") + V13("M290 182 Q310 190 328 180", 2.2, "#2f6fdb") + V13("M265 144 Q288 152 306 152", 2.6, "#2f6fdb") +
      seta(244, 46, 246, 117) + txt(24, 22, "corte transversal") + txt(150, 106, "útero", "middle") + txt(222, 268, "ovário", "middle")),
    "Massa sólida ao lado do útero. Ao color, vasos saem do miométrio e entram na massa (seta); o ovário do mesmo lado é visto separado. Este sinal indica:",
    ["Fibroma ovariano", "Mioma pediculado subseroso (sinal da ponte vascular)", "Carcinoma ovariano", "Torção ovariana", "Hidrossalpinge"],
    1,
    ["Errada: no fibroma a massa nasce do ovário, que não aparece normal e separado, e os vasos vêm do lado do ovário.", "Correta: a ponte vascular mostra que a massa nasce do útero. O ovário do mesmo lado, normal e separado, confirma.", "Errada: no carcinoma os vasos não vêm do miométrio, e o ovário normal não seria visto ao lado.", "Errada: na torção é o ovário que está aumentado, com folículos periféricos e pedículo em redemoinho. Aqui o ovário é normal.", "Errada: hidrossalpinge é tubular e cheia de líquido; esta massa é sólida."],
    "Massa sólida ao lado do útero: siga os vasos e procure o ovário. Vasos do útero + ovário separado = mioma pediculado (FIGO 7).", "Rumack — massas pélvicas");

  /* 14/12 — ciclo */
  q("2026-12-14", "gine", TG, setor(UT + `<path d="M85 142 Q200 136 315 142 Q200 148 85 142Z" fill="#c4c4c4"/>` + elip(180, 142, 30, 4, "#050505") + elip(240, 142, 14, 3, "#9a9a9a") + txt(24, 22, "2º dia do ciclo · endométrio de 3 mm")),
    "Segundo dia do ciclo: endométrio fino e irregular com pequena quantidade de líquido e ecos (sangue) na cavidade. Fase:",
    ["Proliferativa tardia", "Menstrual", "Secretora", "Periovulatória", "Pós-menopausa"],
    1,
    ["Trilaminar, mais espesso.", "Correta.", "Espesso e hiperecoico.", "Trilaminar 8–12 mm.", "Não se aplica."],
    "", "Rumack — endométrio e ciclo");

  /* 18/12 */
  q("2026-12-18", "gine", TG, setor(UT + `<path d="M90 142 Q200 108 310 142 Q200 176 90 142Z" fill="#a8a8a8"/><path d="M90 142 Q200 108 310 142" stroke="#3a3a3a" stroke-width="4" fill="none" stroke-dasharray="20 10"/>` + `<path d="M190 112 L196 92 L214 110Z" fill="#a8a8a8"/>` + seta(320, 50, 210, 100) + txt(24, 22, "60 anos · sangramento · endométrio de 15 mm")),
    "Endométrio de 15 mm, heterogêneo, com a junção endométrio-miométrio irregular e interrompida em um ponto (seta). Esse achado sugere:",
    ["Atrofia", "Carcinoma de endométrio com possível invasão miometrial", "Pólipo simples", "Endométrio proliferativo normal", "Adenomiose isolada"],
    1,
    ["Fino.", "Correta — biópsia e estadiamento.", "Junção regular.", "Não na pós-menopausa.", "Não."],
    "", "IETA — Leone 2010");

  /* 20/12 — mapa semana 3 (2) */
  q("2026-12-20", "gine", TG, setor(UT + `<path d="M85 142 Q200 138 315 142 Q200 146 85 142Z" fill="#c4c4c4"/>` + cal(200, 138, 200, 146, "") + txt(208, 130, "3 mm") + txt(24, 22, "62 anos · 1 episódio de sangramento · sem TRH")),
    "Mulher de 62 anos com um episódio de sangramento pós-menopausa: endométrio fino e regular de 3 mm, bem visualizado. Conduta:",
    ["Histeroscopia obrigatória", "Risco de câncer muito baixo (≤ 4 mm) — pode-se acompanhar; investigar se o sangramento persistir", "Histerectomia", "Repetir só em 5 anos", "TRH"],
    1,
    ["Não é obrigatória com endométrio ≤ 4 mm bem visto.", "Correta.", "Não.", "Sangramento recorrente exige investigação.", "Não."],
    "", "ACOG CO 734 (2018)");

  q("2026-12-20", "gine", TG, setor(UT + `<path d="M85 142 Q200 120 315 142 Q200 164 85 142Z" fill="#9a9a9a"/><path d="M85 142 Q200 114 315 142 Q200 170 85 142Z" fill="none" stroke="#3a3a3a" stroke-width="5"/>` + cal(200, 121, 200, 163, "") + txt(208, 112, "medida correta?") + txt(24, 22, "sagital · halo hipoecoico ao redor")),
    "Como se mede corretamente a espessura endometrial?",
    ["No transverso, uma camada só", "No sagital, na maior espessura, as duas camadas, sem incluir o halo hipoecoico subendometrial", "Incluindo o halo hipoecoico", "No colo", "Somando com o miométrio"],
    1,
    ["Não.", "Correta.", "O halo é miométrio interno.", "Não.", "Não."],
    "", "IETA — Leone 2010");

  /* 27/12 — mapa ovário (2) */
  q("2026-12-27", "gine", TG, setor(elip(210, 140, 120, 86, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M150 70 Q160 140 150 210 M220 56 Q230 140 220 226 M120 140 L300 140" stroke="#cfcfcf" stroke-width="2.5" fill="none"/>` + txt(24, 22, "40 anos · 7 cm · septos finos e lisos · CS 2")),
    "Mulher de 40 anos: cisto multilocular de 7 cm com septos finos e lisos, sem componente sólido, color score 2. O-RADS US:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 1"],
    1,
    ["Multilocular não é 2.", "Correta — multilocular liso, < 10 cm, CS 1–3.", "Seria com CS 4 ou sólido.", "Não.", "Não."],
    "", "O-RADS US 2022");

  q("2026-12-27", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + cisto(210, 140, 64, 52) + `<path d="M164 104 Q178 76 198 100Z" fill="#9a9a9a"/><path d="M222 186 Q240 158 258 184Z" fill="#9a9a9a"/>` + cor(180, 94, 4, 7) + txt(24, 22, "unilocular · 2 projeções papilares")),
    "Cisto unilocular com duas projeções papilares, uma delas com fluxo. O-RADS US:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 0"],
    2,
    ["Não.", "Não.", "Correta — unilocular com 1 a 3 projeções papilares.", "≥ 4 projeções papilares.", "Exame completo."],
    "", "O-RADS US 2022");

  /* 04/01 — IDEA (2) */
  q("2027-01-04", "gine", TG, setor(`<ellipse cx="180" cy="100" rx="110" ry="50" fill="#6f6f6f"/><path d="M90 100 Q180 90 270 100" stroke="#c4c4c4" stroke-width="4" fill="none"/>` + `<path d="M260 140 Q300 170 340 210" stroke="#3a3a3a" stroke-width="16" fill="none"/>` + seta(370, 140, 320, 188) + txt(24, 22, "transvaginal · transverso do colo · lateral direita")),
    "Espessamento hipoecoico linear, irregular e doloroso à pressão, partindo da face posterolateral do colo (seta). Localização da endometriose profunda:",
    ["Bexiga", "Ligamento uterossacro", "Retossigmoide", "Ureter", "Septo retovaginal"],
    1,
    ["Anterior.", "Correta.", "Mais posterior e alto, na parede intestinal.", "Tubular, dilatado acima.", "Abaixo do lábio posterior do colo, entre vagina e reto."],
    "IDEA passo 4: avaliar compartimento posterior (uterossacros, fórnice, septo, intestino).", "IDEA — Guerriero et al. (UOG 2016)");

  q("2027-01-04", "gine", TG, setor(`<rect x="60" y="60" width="300" height="40" fill="#6a6a6a"/>` + `<rect x="60" y="190" width="300" height="40" fill="#6a6a6a"/>` + elip(210, 146, 40, 22, "#3a3a3a") + num(40, 80, 1) + num(40, 210, 2) + seta(300, 150, 254, 148) + txt(24, 22, "sagital · abaixo do lábio posterior do colo")),
    "Nódulo hipoecoico entre a parede vaginal posterior (1) e a parede retal anterior (2), abaixo do nível do lábio posterior do colo (seta). Localização:",
    ["Fórnice vaginal posterior", "Septo retovaginal", "Ligamento uterossacro", "Bexiga", "Ovário"],
    1,
    ["Acima, junto ao colo.", "Correta — lesão isolada do septo é rara; geralmente associada a fórnice/reto.", "Lateral.", "Anterior.", "Não."],
    "", "IDEA (2016)");

  /* 16/03 — revisão IETA (2) */
  q("2027-03-16", "gine", TG, setor(UT + `<path d="M85 142 Q200 116 315 142 Q200 168 85 142Z" fill="#9a9a9a"/>` + elip(200, 142, 34, 16, "#d0d0d0") + vaso("M200 186 Q196 166 200 142", "#e0362c", 5) + seta(330, 230, 206, 172) + txt(24, 22, "Doppler colorido · lesão focal")),
    "Lesão endometrial focal ecogênica com um único vaso que entra pela base (pedículo) (seta). Pela IETA, o padrão sugere:",
    ["Carcinoma", "Pólipo endometrial (vaso pedicular)", "Hiperplasia difusa", "Mioma intramural", "Endométrio normal"],
    1,
    ["Vasos múltiplos multifocais.", "Correta — 'sinal da artéria nutridora'.", "Difusa e sem vaso único.", "Fora da cavidade.", "Não."],
    "", "IETA — Leone 2010");

  q("2027-03-16", "gine", TG, setor(UT + `<path d="M85 142 Q200 112 315 142 Q200 172 85 142Z" fill="#9a9a9a"/>` + elip(210, 134, 46, 16, "#c8c8c8", `stroke="#f8f8f8" stroke-width="3"`) + seta(330, 60, 254, 128) + txt(24, 22, "lesão intracavitária · interface brilhante")),
    "Lesão intracavitária ecogênica contornada por uma linha brilhante (interface entre lesão e endométrio oposto) (seta). Esse sinal é típico de:",
    ["Mioma submucoso", "Pólipo endometrial ('bright edge')", "Carcinoma invasor", "Sinéquia", "DIU"],
    1,
    ["Hipoecoico com sombras.", "Correta.", "Junção irregular.", "Faixa entre paredes.", "Muito ecogênico com sombra."],
    "", "IETA");

  /* 17/03 — revisão IOTA */
  q("2027-03-17", "gine", TG, setor(elip(210, 150, 160, 110, "#4a4a4a") + [[150, 110, 30], [250, 120, 36], [200, 190, 28], [290, 190, 22]].map(([x, y, r]) => cisto(x, y, r, r * .8)).join("") + `<path d="M120 150 Q160 130 190 160 Q170 200 130 190Z" fill="#7a7a7a"/>` + cal(54, 260, 366, 260, "13 cm") + txt(24, 22, "48 anos · massa multilocular-sólida irregular")),
    "Massa multilocular-sólida de contorno interno irregular, com 13 cm. Pelas regras simples da IOTA:",
    ["B4", "M4 — tumor multilocular-sólido irregular ≥ 10 cm", "B2", "M3", "Inconclusiva"],
    1,
    ["B4 é multilocular liso < 10 cm.", "Correta.", "Sólido < 7 mm.", "M3 é ascite.", "Só há características M."],
    "", "IOTA — regras simples");

  /* 18/03 — revisão O-RADS (2) */
  q("2027-03-18", "gine", TG, setor(elip(210, 140, 90, 70, "#5a5a5a") + `<path d="M150 150 L130 266 L290 266 L270 150Z" fill="#000" opacity=".45"/>` + txt(24, 22, "massa sólida · contorno liso · color score 1")),
    "Lesão anexial sólida, de contorno externo liso, sem fluxo ao color (CS 1). O-RADS US:",
    ["O-RADS 2", "O-RADS 3", "O-RADS 4", "O-RADS 5", "O-RADS 1"],
    1,
    ["Não.", "Correta — sólido liso com CS 1.", "CS 2–3.", "CS 4 ou contorno irregular.", "Não."],
    "", "O-RADS US 2022");

  q("2027-03-18", "gine", TG, setor(`<path d="M140 90 Q180 60 230 80 Q290 70 300 120 Q320 170 270 200 Q220 230 170 200 Q120 190 130 140 Q110 110 140 90Z" fill="#5a5a5a"/>` + cor(200, 120, 6, 12) + cor(250, 160, 8, 10) + txt(24, 22, "massa sólida · contorno irregular")),
    "Lesão anexial sólida de contorno irregular. Pelo O-RADS US:",
    ["O-RADS 3", "O-RADS 5", "O-RADS 4", "O-RADS 2", "Depende só do CA-125"],
    1,
    ["Contorno liso com CS 1.", "Correta — sólido irregular = 5, qualquer color score.", "Sólido liso com CS 2–3.", "Não.", "Não."],
    "", "O-RADS US 2022");

  /* 19/03 — revisão IDEA (2) */
  q("2027-03-19", "gine", TG, preto(`<rect x="20" y="30" width="180" height="230" fill="#1e1e1e"/><rect x="220" y="30" width="180" height="230" fill="#1e1e1e"/>` + `<ellipse cx="110" cy="100" rx="70" ry="34" fill="#6f6f6f"/><rect x="40" y="170" width="140" height="24" fill="#5a5a5a"/><ellipse cx="310" cy="102" rx="70" ry="34" fill="#6f6f6f"/><rect x="240" y="168" width="140" height="24" fill="#5a5a5a"/>` + `<path d="M260 136 L320 168" stroke="#3a3a3a" stroke-width="10"/>` + txt(26, 22, "1 · repouso") + txt(226, 22, "2 · com pressão") + txt(26, 274, "útero e reto não deslizam") + txt(226, 274, "movem-se juntos")),
    "Com pressão do transdutor no colo e na parede posterior do útero, o reto não desliza sobre o útero: os dois se movem juntos. Interpretação:",
    ["Sliding sign positivo — normal", "Sliding sign negativo — obliteração do fundo de saco (endometriose profunda posterior)", "Normal em nulíparas", "Indica adenomiose isolada", "Indica gravidez"],
    1,
    ["Positivo = deslizam livremente.", "Correta.", "Não.", "Não.", "Não."],
    "", "IDEA (2016)");

  q("2027-03-19", "gine", TG, setor(`<path d="M50 160 Q210 130 370 160 L370 200 Q210 170 50 200Z" fill="#9a9a9a"/><path d="M50 172 Q210 142 370 172" stroke="#4a4a4a" stroke-width="5" fill="none"/>` + `<path d="M170 150 Q210 110 260 150 L250 170 Q210 160 180 172Z" fill="#3a3a3a"/>` + `<path d="M250 140 L290 120 M252 150 L300 140" stroke="#3a3a3a" stroke-width="3"/>` + cal(170, 120, 262, 120, "28 mm") + seta(330, 70, 250, 132) + txt(24, 22, "parede anterior do retossigmoide")),
    "Espessamento hipoecoico da muscular própria do retossigmoide, com projeções em 'cometa' (seta), de 28 mm. Como deve ser descrito no laudo?",
    ["Só como 'alça espessada'", "Nódulo de endometriose intestinal: medir os 3 diâmetros e a distância até a borda anal (pelo transdutor)", "Câncer de reto", "Diverticulite", "Normal"],
    1,
    ["Laudo incompleto para planejamento.", "Correta — informações que orientam a cirurgia.", "Mucosa íntegra e contexto cíclico.", "Não.", "Não."],
    "", "IDEA (2016)");

  /* 20/03 — revisão SUA (2) */
  q("2027-03-20", "gine", TG, preto(`<rect x="20" y="30" width="180" height="230" fill="#1e1e1e"/><rect x="220" y="30" width="180" height="230" fill="#1e1e1e"/>` + `<ellipse cx="110" cy="145" rx="80" ry="50" fill="#6f6f6f"/><ellipse cx="310" cy="145" rx="80" ry="50" fill="#6f6f6f"/>` + `<path d="M40 145 Q110 120 180 145 Q110 170 40 145Z" fill="#050505"/><path d="M240 145 Q310 120 380 145 Q310 170 240 145Z" fill="#050505"/>` + elip(90, 150, 22, 10, "#9a9a9a") + elip(340, 140, 22, 10, "#9a9a9a") + txt(26, 22, "1 · histerossonografia") + txt(226, 22, "2 · após 2 minutos") + txt(26, 274, "sem fluxo ao color") + txt(226, 274, "mudou de lugar e de forma")),
    "Histerossonografia: imagem ecogênica intracavitária sem fluxo que muda de posição e de forma após alguns minutos e com a injeção de soro. Diagnóstico:",
    ["Pólipo", "Coágulo", "Mioma submucoso", "Sinéquia", "Carcinoma"],
    1,
    ["Fixo, com vaso pedicular.", "Correta.", "Fixo, hipoecoico.", "Faixa fixa.", "Fixo, vascularizado."],
    "", "Literatura de histerossonografia");

  q("2027-03-20", "gine", TG, setor(UT + ENDO + elip(220, 186, 50, 26, "#5a5a5a") + `<path d="M180 180 l-6 70 M200 184 l-4 70 M222 186 l0 70 M244 184 l4 70" stroke="#000" stroke-width="3" opacity=".6"/>` + txt(24, 22, "sangramento menstrual aumentado · 42 anos")),
    "Mulher de 42 anos com sangramento aumentado: parede posterior espessada, mal delimitada, com sombras em leque, sem nódulo encapsulado. No PALM-COEIN:",
    ["L — leiomioma", "A — adenomiose", "P — pólipo", "M — malignidade", "O — ovulatória"],
    1,
    ["Teria nódulo bem definido com pseudocápsula.", "Correta.", "Intracavitário.", "Sem sinal.", "Não é estrutural."],
    "", "FIGO 2018");

  /* 21/03 — mapa revisão gine (2) */
  q("2027-03-21", "gine", TG, preto(`<path d="M80 50 Q210 40 340 50 Q370 120 320 190 Q270 250 210 256 Q150 250 100 190 Q50 120 80 50Z" fill="#6f6f6f"/><path d="M110 72 Q160 70 196 110 L200 196 L180 200 L130 120Z M310 72 Q260 70 224 110 L220 196 L240 200 L290 120Z" fill="#c4c4c4"/><path d="M196 110 L210 70 L224 110" stroke="#6f6f6f" stroke-width="20" fill="none"/>` + txt(18, 22, "3D coronal · contorno externo do fundo reto")),
    "3D coronal: contorno externo do fundo normal (reto) e projeção interna da linha média que divide parcialmente a cavidade, com endentação > 50% da espessura da parede. ESHRE/ESGE:",
    ["U3 — bicorporal", "U2a — septado parcial", "U1 — dismórfico", "U0 — normal", "U4 — hemiútero"],
    1,
    ["Contorno externo seria endentado.", "Correta — septo parcial (não chega ao colo).", "Não.", "Arqueado leve é U0.", "Não."],
    "", "ESHRE/ESGE 2016");

  q("2027-03-21", "gine", TG, setor(elip(210, 140, 100, 76, "#7a7a7a") + cisto(210, 140, 60, 50) + `<path d="M160 120 l100 30 M170 160 l80 -50 M180 110 l50 70 M240 120 l-60 40" stroke="#9a9a9a" stroke-width="1.5"/>` + txt(24, 22, "28 anos · padrão reticular · sem fluxo interno · 4 cm")),
    "Mulher de 28 anos com cisto de 4 cm de padrão reticular fino, sem fluxo interno. Conduta mais adequada:",
    ["Cirurgia", "Cisto hemorrágico típico (O-RADS 2) — com ≤ 5 cm na pré-menopausa, não precisa de seguimento", "Biópsia", "RM obrigatória", "Marcadores tumorais"],
    1,
    ["Não.", "Correta — O-RADS 2.", "Não.", "Só se atípico.", "Não."],
    "O-RADS: hemorrágico ≤ 5 cm na pré-menopausa não precisa de seguimento; > 5 cm, controle.", "O-RADS US 2022");
})();
