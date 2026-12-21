/* Título USG — questões com imagem, lote 9 (30 EXTRAS ligadas aos temas). Esquemas próprios. */
(function () {
  const U = window.USG;
  const { setor, linear, preto, seta, num, txt, cal, vasos, circ, elip, anel, pontos, UT, ENDO, MAMA, AXILA, CRANIO, FOICE, TORAX, ABD, umb } = U;
  const q0 = U.lote("im9-");
  const q = (...a) => { q0(...a); window.QUESTOES[window.QUESTOES.length - 1].extra = true; };
  const TG = "Imagem — ginecologia", TO = "Imagem — obstetrícia", TM = "Imagem — mama", TD = "Imagem — Doppler e física";
  const cor = (x, y, rx, ry, c = "#e0362c", o = .85) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" opacity="${o}"/>`;
  const mosaico = (x, y, w, h, n) => Array.from({ length: n }, (_, k) => `<rect x="${(x + (k * 29.3) % w).toFixed(0)}" y="${(y + (k * 17.9) % h).toFixed(0)}" width="9" height="7" fill="${["#e0362c", "#2f6fdb", "#ffd400", "#7fd3ff", "#ff8a00"][k % 5]}"/>`).join("");

  /* espectro em colunas, com dobra (aliasing) quando passa do limite superior */
  const painel = (x0, base, s, lim, f, rot) => {
    let h = `<rect x="${x0}" y="40" width="170" height="220" fill="#080808" stroke="#333"/>`;
    const sobe = (base - 40) / s, desce = (260 - base) / s;
    for (let x = x0 + 4; x < x0 + 166; x += 3) {
      const v = f(((x - x0) / 166 * 3) % 1);
      if (v <= sobe) h += `<line x1="${x}" y1="${base}" x2="${x}" y2="${(base - v * s).toFixed(1)}" stroke="#e6e6e6" stroke-width="2.4"/>`;
      else { const v2 = v - (sobe + desce); h += `<line x1="${x}" y1="${base}" x2="${x}" y2="40" stroke="#e6e6e6" stroke-width="2.4"/><line x1="${x}" y1="260" x2="${x}" y2="${(base - v2 * s).toFixed(1)}" stroke="#e6e6e6" stroke-width="2.4"/>`; }
    }
    return h + `<line x1="${x0}" y1="${base}" x2="${x0 + 170}" y2="${base}" stroke="#7fd3ff" stroke-width="1.5"/>` + txt(x0 + 4, 32, rot) + txt(x0 + 174, base + 4, "0");
  };

  /* ===================== FÍSICA ===================== */
  const fundo = (x, op) => `<rect x="${x}" y="30" width="180" height="240" fill="#262626"/>` + `<rect x="${x + 20}" y="60" width="140" height="14" fill="#9a9a9a"/>` + circ(x + 90, 120, 22, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<rect x="${x}" y="${op}" width="180" height="${270 - op}" fill="#000" opacity=".9"/>` + circ(x + 90, 215, 20, "#7a7a7a");
  q("2026-12-01", "fis", TD, preto(fundo(20, 262) + fundo(220, 150) + txt(26, 22, "1 · 3,5 MHz") + txt(226, 22, "2 · 9 MHz") + txt(226, 268, "nódulo profundo não aparece")),
    "Mesma região examinada com dois transdutores: com 9 MHz (2), a imagem superficial fica mais nítida, mas o nódulo profundo desaparece. A explicação física é:",
    ["Frequência alta tem menos resolução axial", "Frequência alta sofre maior atenuação — ganha resolução, perde penetração", "O TGC estava desligado na imagem 2", "Frequência alta reflete menos nas interfaces", "Artefato de lobo lateral"],
    1,
    ["É o contrário: melhora a resolução axial.", "Correta — a atenuação cresce com a frequência (≈ 0,5 dB/cm/MHz).", "Não explica a troca de transdutor.", "A reflexão depende da impedância, não da frequência.", "Não."],
    "Escolher a maior frequência que ainda alcança a profundidade desejada.", "Kremkau — atenuação");

  q("2026-12-05", "fis", TD, preto(painel(28, 150, 110 / 60, 60, umb(30), "1 · escala ±60 (antes)") + painel(222, 240, 110 / 60, 60, umb(30), "2 · após o ajuste")),
    "Doppler da artéria umbilical: em 1, os picos sistólicos são cortados no alto e reaparecem na parte de baixo da tela. Sem trocar transdutor nem escala, obteve-se 2. Qual foi o ajuste?",
    ["Aumento do filtro de parede", "Deslocamento da linha de base para baixo", "Aumento do ganho do Doppler", "Redução do volume de amostra", "Correção angular para 60°"],
    1,
    ["Remove baixas velocidades; não resolve aliasing.", "Correta — dá mais espaço para as velocidades positivas; a outra saída é aumentar a escala (PRF).", "Só clareia o traçado.", "Não muda o limite de Nyquist.", "Alteraria os valores medidos, não a dobra."],
    "Aliasing: subir a escala (PRF), baixar a linha de base, reduzir a profundidade ou usar menor frequência Doppler.", "Kremkau — aliasing");

  q("2027-03-13", "fis", TD, setor(UT + ENDO + `<path d="M210 6 L22 266 A290 290 0 0 0 398 266 Z" fill="#000" opacity=".55"/>` + txt(24, 22, "1º trimestre · imagem escura") + txt(300, 22, "MI 0,3 · TIS 0,2") + txt(300, 38, "ganho 30%")),
    "Exame transvaginal de 1º trimestre com a imagem toda escura. Pelo princípio ALARA, o primeiro ajuste deve ser:",
    ["Aumentar a potência acústica de saída", "Aumentar o ganho do receptor antes de mexer na potência", "Ligar o Doppler pulsado para encontrar o embrião", "Trocar para via abdominal com potência máxima", "Aumentar a frequência"],
    1,
    ["Aumenta a exposição do embrião.", "Correta — o ganho amplifica os ecos recebidos sem aumentar a energia emitida.", "O Doppler pulsado é o modo de maior energia; evitar no 1º trimestre.", "Não.", "Pioraria a penetração."],
    "ALARA: menor potência e menor tempo; ganho primeiro.", "ISUOG — segurança (2022)");

  /* ===================== GINECOLOGIA ===================== */
  q("2026-12-16", "gine", TG, setor(UT + ENDO + `<path d="M94 142 Q110 141 128 142 L114 104 Q111 101 108 104 Z" fill="#050505"/>` + cal(111, 102, 111, 93, "") + txt(126, 50, "miométrio residual 2,1 mm") + `<line x1="150" y1="55" x2="116" y2="94" stroke="#ffffff" stroke-width="1" opacity=".7"/>` + seta(40, 236, 104, 134) + txt(24, 22, "sagital · 2 cesáreas · escape menstrual por 8 dias")),
    "Mulher com duas cesáreas e sangramento em borra de café após a menstruação. Falha triangular anecoica na parede anterior do istmo (seta), com miométrio residual fino. Diagnóstico:",
    ["Cisto de Naboth", "Istmocele (nicho de cesárea)", "Adenomiose focal", "Pólipo ístmico", "Gestação em cicatriz"],
    1,
    ["Fica no estroma do colo, sem defeito miometrial.", "Correta — nicho = reentrância ≥ 2 mm no local da histerotomia (Delphi 2019); medir profundidade, base e miométrio residual.", "Não.", "Seria ecogênico.", "β-hCG negativo e sem saco."],
    "Causa sangramento pós-menstrual, infertilidade e dor; é risco em gestação futura.", "Jordans et al. — Delphi do nicho (UOG 2019)");

  q("2027-01-14", "gine", TG, setor(`<ellipse cx="210" cy="78" rx="66" ry="40" fill="#6f6f6f"/><path d="M160 80 Q210 72 260 80" stroke="#c4c4c4" stroke-width="4" fill="none"/>` + elip(210, 178, 74, 68, "#6a6a6a") + pontos(150, 130, 120, 100, 50, 2, "#9a9a9a") + `<path d="M150 250 Q210 268 270 250" stroke="#d0d0d0" stroke-width="3" fill="none"/>` + num(300, 80, 1) + num(310, 180, 2) + txt(24, 22, "13 anos · amenorreia primária · dor cíclica · mamas Tanner IV")),
    "Adolescente de 13 anos com dor pélvica cíclica e amenorreia primária. O útero (1) está normal e há grande coleção com ecos finos homogêneos abaixo dele, distendendo a vagina (2). Diagnóstico mais provável:",
    ["Síndrome de Rokitansky (MRKH)", "Hematocolpo por hímen imperfurado (ou septo vaginal transverso)", "Cisto de Gartner", "Cisto ovariano hemorrágico", "Insensibilidade androgênica"],
    1,
    ["Não há útero nem vagina distensível.", "Correta — confirmar no exame físico (hímen abaulado e azulado).", "Pequeno e lateral, sem sintoma cíclico.", "Fica no ovário.", "Sem útero."],
    "Se o útero também estiver distendido: hematometrocolpo.", "Rumack — pelve pediátrica");

  q("2026-12-12", "gine", TG, setor(`<path d="M120 120 Q210 90 300 120 L300 175 Q210 200 120 175Z" fill="#6f6f6f"/><path d="M130 148 L300 148" stroke="#c4c4c4" stroke-width="3"/>` + circ(170, 130, 9, "#050505") + circ(228, 168, 12, "#050505") + circ(262, 128, 7, "#050505") + circ(196, 172, 6, "#050505") + seta(330, 60, 266, 122) + txt(24, 22, "colo uterino · sagital · assintomática")),
    "Achado ocasional: pequenos cistos anecoicos de paredes finas no estroma do colo uterino (seta), sem fluxo e sem componente sólido. Conduta:",
    ["Biópsia", "Nenhuma — cistos de Naboth são benignos", "Ressonância", "Conização", "Repetir em 3 meses"],
    1,
    ["Desnecessária.", "Correta — retenção de muco glandular.", "Só se houver componente sólido ou cistos atípicos (adenoma maligno é raro).", "Não.", "Não há necessidade."],
    "", "Rumack — colo uterino");

  q("2026-12-16", "gine", TG, setor(UT + ENDO + mosaico(150, 150, 110, 40, 26) + txt(24, 22, "6 semanas após aborto · sangramento intenso") + txt(24, 270, "PSV 82 cm/s · IR 0,32")),
    "Seis semanas após um aborto, sangramento abundante. Ao color, área miometrial de mosaico intenso (aliasing), com velocidades altas e baixa resistência; endométrio fino. Qual é a hipótese e o cuidado principal?",
    ["Mioma degenerado — miomectomia", "Malformação arteriovenosa / realce vascular miometrial (FIGO: N) — evitar curetagem às cegas", "Restos ovulares — curetagem imediata", "Adenomiose — progestagênio", "Pólipo — histeroscopia"],
    1,
    ["Não.", "Correta — curetagem pode causar hemorragia grave; muitos regridem; embolização se necessário.", "Endométrio fino e o fluxo está no miométrio.", "Não.", "Não."],
    "PALM-COEIN: MAV fica em N (não classificado).", "FIGO 2018; Timmerman — EMV");

  q("2027-01-05", "gine", TG, setor(`<ellipse cx="210" cy="90" rx="110" ry="46" fill="#6f6f6f"/>` + elip(180, 190, 52, 40, "#6a6a6a") + elip(240, 190, 52, 40, "#6a6a6a") + circ(176, 192, 22, "#5a5a5a") + circ(246, 190, 24, "#5a5a5a") + seta(210, 262, 210, 222) + txt(24, 22, "transvaginal · fundo de saco posterior · ovários fixos")),
    "Os dois ovários, com endometriomas, estão colados um ao outro atrás do útero, na linha média, e não se separam com a pressão do transdutor (seta). Este sinal indica:",
    ["Variação normal", "“Kissing ovaries” — endometriose grave com aderências (risco de doença intestinal e tubária)", "Torção bilateral", "Síndrome dos ovários policísticos", "Teratoma bilateral"],
    1,
    ["Ovários móveis se separam.", "Correta.", "Haveria dor aguda e edema.", "Não.", "Não."],
    "IDEA: anotar mobilidade dos ovários (passo 2).", "IDEA — Guerriero et al. (UOG 2016)");

  q("2027-01-06", "gine", TG, setor(`<rect x="90" y="140" width="250" height="34" rx="17" fill="#4a4a4a" stroke="#c8c8c8" stroke-width="3"/>` + `<rect x="100" y="146" width="200" height="22" rx="11" fill="#8a8a8a"/>` + seta(330, 80, 260, 142) + txt(24, 22, "8º dia pós-cesárea · febre persistente apesar de antibiótico") + txt(24, 270, "Doppler: sem fluxo no segmento")),
    "Puérpera com febre que não cede a antibióticos e dor em flanco direito. Estrutura tubular ao lado do ovário direito, subindo em direção à cava, com material ecogênico e sem fluxo (seta). Diagnóstico:",
    ["Apendicite", "Trombose da veia ovariana", "Hidrossalpinge", "Hematoma de parede", "Ureter dilatado"],
    1,
    ["Teria apêndice não compressível em FID, sem trajeto até a cava.", "Correta — mais comum à direita; trata-se com anticoagulação.", "Não segue até a cava.", "Fica na parede.", "Não tem trombo; acompanhar até o rim."],
    "TC confirma se o ultrassom for duvidoso.", "Rumack — complicações puerperais");

  q("2026-12-22", "gine", TG, setor(elip(210, 150, 110, 80, "#6a6a6a") + `<path d="M140 110 Q210 80 280 110 L300 266 L120 266Z" fill="#000" opacity=".85"/><path d="M140 110 Q210 80 280 110" stroke="#f2f2f2" stroke-width="10" fill="none"/>` + seta(340, 60, 270, 100) + txt(24, 22, "28 anos · massa anexial de 7 cm (pela palpação)")),
    "Massa anexial que mostra só uma superfície muito ecogênica (seta) com sombra acústica densa, que esconde toda a parede posterior; o tamanho real fica subestimado. Este é o sinal:",
    ["Do anel de fogo", "Da ponta do iceberg — teratoma maduro (dermoide)", "Do vidro fosco — endometrioma", "Do colar de pérolas", "Do crescente ovariano"],
    1,
    ["Corpo lúteo.", "Correta.", "Ecos homogêneos sem sombra densa.", "Ovário policístico.", "Tecido ovariano normal ao redor de massa."],
    "Outros sinais do dermoide: nível gordura-líquido, linhas e pontos (dermoid mesh), bola de Rokitansky.", "IOTA — lesões clássicas");

  q("2027-01-08", "gine", TG, setor(`<ellipse cx="150" cy="120" rx="80" ry="50" fill="#6f6f6f"/><path d="M90 120 Q150 108 210 120" stroke="#f2f2f2" stroke-width="5" fill="none"/>` + `<path d="M220 120 Q260 100 290 130" stroke="#f2f2f2" stroke-width="6" fill="none"/>` + elip(320, 170, 44, 32, "#6a6a6a") + pontos(282, 132, 90, 80, 34, 2.6, "#f2f2f2") + txt(24, 22, "histerossalpingossonografia com espuma · tuba direita")),
    "Histerossalpingossonografia com espuma: o contraste ecogênico percorre a tuba e se espalha ao redor do ovário direito. Interpretação:",
    ["Tuba obstruída na porção distal", "Tuba pérvia (extravasamento peritoneal visível)", "Hidrossalpinge", "Refluxo venoso — exame inválido", "Pólipo cornual"],
    1,
    ["Haveria parada do contraste e dilatação.", "Correta.", "Haveria tuba dilatada sem passagem.", "Não.", "Não."],
    "HyCoSy/HyFoSy: alternativa à histerossalpingografia sem radiação.", "Ludwin et al. (UOG 2020)");

  q("2027-01-11", "gine", TG, setor(`<path d="M120 140 Q150 108 230 112 Q290 120 300 140 Q290 160 230 168 Q150 172 120 140Z" fill="#6f6f6f"/><path d="M200 140 L290 140" stroke="#f2f2f2" stroke-width="3"/>` + cal(120, 190, 300, 190, "3,6 cm") + num(260, 96, 1) + num(150, 96, 2) + txt(24, 22, "recém-nascida de 4 dias · sagital pela bexiga")),
    "Recém-nascida de 4 dias: útero de 3,6 cm, com o corpo/fundo (1) mais espesso que o colo (2) e eco endometrial fino visível. Interpretação:",
    ["Puberdade precoce", "Normal — efeito dos hormônios maternos; o útero regride a forma tubular em semanas/meses", "Hematometra", "Tumor produtor de estrogênio", "Útero bicorno"],
    1,
    ["Puberdade precoce não se diagnostica no neonato por este aspecto.", "Correta.", "A cavidade não está distendida.", "Não.", "Não."],
    "Pré-púbere: tubular, colo ≥ corpo; puberal: corpo > colo (pera).", "Rumack — pelve pediátrica");

  /* ===================== OBSTETRÍCIA ===================== */
  q("2027-01-19", "obst", TO, setor(UT + `<path d="M85 142 Q200 118 315 142 Q200 166 85 142Z" fill="#c4c4c4"/>` + elip(190, 142, 38, 18, "#e6e6e6") + cor(194, 136, 18, 9) + cor(176, 148, 10, 6, "#2f6fdb") + seta(320, 60, 210, 132) + txt(24, 22, "3 semanas após aborto · sangramento persistente")),
    "Três semanas após aborto espontâneo, sangramento persistente. Massa endometrial ecogênica de 22 mm, com fluxo ao color que chega do miométrio (seta). Diagnóstico mais provável:",
    ["Coágulo", "Restos ovulares retidos", "Mioma submucoso", "Endometrite sem restos", "Normal"],
    1,
    ["Coágulo não tem fluxo.", "Correta — massa ecogênica + vascularização é o achado de maior valor.", "Hipoecoico com sombras.", "Não forma massa.", "Não."],
    "Diferencial: MAV/realce vascular (fluxo no miométrio, endométrio fino).", "Rumack — complicações pós-gestação");

  q("2027-01-20", "obst", TO, setor(UT + ENDO + circ(312, 106, 22, "#050505", `stroke="#d6d6d6" stroke-width="5"`) + `<path d="M292 128 Q300 126 304 120" stroke="#3a3a3a" stroke-width="1"/>` + `<path d="M210 135 Q270 120 296 112" stroke="#f2f2f2" stroke-width="3" stroke-dasharray="5 3"/>` + cal(334, 100, 340, 104, "") + txt(250, 70, "manto miometrial 3 mm") + txt(24, 22, "β-hCG 4.500 · 3D/transvaginal")),
    "Saco gestacional excêntrico no corno direito, com manto miometrial de 3 mm, separado da cavidade, e uma linha ecogênica que vai do endométrio até o saco (tracejada). Diagnóstico:",
    ["Gestação tópica normal", "Gestação intersticial", "Gestação angular (dentro da cavidade)", "Gestação tubária ampular", "Gestação em cicatriz"],
    1,
    ["O saco não está centrado na cavidade.", "Correta — critérios: saco excêntrico, manto < 5 mm e sinal da linha intersticial.", "A angular fica medial à junção, com manto preservado.", "Fica fora do útero.", "Seria no istmo anterior."],
    "Ruptura tardia e hemorragia grave.", "ESHRE — gestação ectópica (2020)");

  q("2027-01-20", "obst", TO, setor(UT + ENDO + circ(170, 140, 26, "#050505", `stroke="#d6d6d6" stroke-width="4"`) + elip(170, 150, 14, 5, "#cfcfcf") + circ(332, 214, 22, "#3a3a3a", `stroke="#d6d6d6" stroke-width="5"`) + circ(332, 214, 6, "none", `stroke="#e6e6e6" stroke-width="2"`) + num(150, 104, 1) + num(370, 214, 2) + txt(24, 22, "FIV · dor em FIE · 7 semanas")),
    "Paciente de FIV com 7 semanas: saco intrauterino com embrião vivo (1) e, no anexo esquerdo, anel tubário com vesícula vitelínica (2), separado do ovário. Diagnóstico:",
    ["Gemelar intrauterina", "Gestação heterotópica", "Corpo lúteo com vesícula", "Pseudossaco", "Hidrossalpinge"],
    1,
    ["O 2 está fora do útero.", "Correta — rara espontaneamente, bem mais comum após reprodução assistida.", "Corpo lúteo não contém vesícula vitelínica.", "Há embrião intrauterino.", "Não."],
    "Uma gestação intrauterina não exclui ectópica em FIV.", "ESHRE — gestação ectópica (2020)");

  q("2027-01-21", "obst", TO, setor(elip(120, 150, 80, 70, "#6a6a6a") + elip(300, 150, 80, 70, "#6a6a6a") + anel(120, 150, 48, 40, 8, 18, "#050505") + circ(120, 150, 16, "#050505") + anel(300, 150, 48, 40, 8, 18, "#050505") + circ(300, 150, 16, "#050505") + txt(24, 22, "mola completa · β-hCG 320.000") + txt(24, 270, "ovários de 9 e 10 cm")),
    "Paciente com mola completa e β-hCG muito alto: os dois ovários estão aumentados, com múltiplos cistos de paredes finas. Diagnóstico e conduta:",
    ["Cistoadenoma mucinoso — cirurgia", "Cistos teca-luteínicos — regridem após o esvaziamento e queda do β-hCG", "SOP — anticoncepcional", "Metástase de coriocarcinoma", "Torção — cirurgia imediata"],
    1,
    ["Bilateralidade e contexto sugerem outra causa.", "Correta — cirurgia só se torção ou ruptura.", "Não.", "Não.", "Só se houver dor e Doppler alterado."],
    "Também aparecem em gemelar, hidropsia e hiperestímulo.", "Rumack — DTG");

  q("2027-01-22", "obst", TO, setor(elip(210, 150, 130, 62, "#555") + circ(110, 140, 46, "#5a5a5a", `stroke="#cfcfcf" stroke-width="3"`) + circ(244, 156, 34, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + cal(212, 156, 276, 156, "18 mm") + txt(24, 22, "12+4 semanas · CCN 62 mm · sagital")),
    "Feto de 12+4 semanas com bexiga de diâmetro longitudinal de 18 mm (megabexiga). Interpretação:",
    ["Variação normal — bexiga cheia", "Megabexiga > 15 mm: forte associação com uropatia obstrutiva progressiva", "Megabexiga só se > 30 mm", "Achado sem relação com cromossomopatia em nenhuma faixa", "Agenesia renal"],
    1,
    ["Limite no 1º trimestre: ≥ 7 mm.", "Correta — entre 7 e 15 mm, muitos casos regridem, mas o risco de aneuploidia é maior (oferecer cariótipo).", "Não.", "Na faixa 7–15 mm o risco cromossômico é relevante.", "Haveria bexiga vazia."],
    "", "Liao/Nicolaides — megabexiga no 1º trimestre");

  q("2027-01-26", "obst", TO, preto(`<ellipse cx="210" cy="140" rx="160" ry="112" fill="#2a2a2a" stroke="#e6e6e6" stroke-width="7"/>` + `<line x1="52" y1="140" x2="168" y2="140" stroke="#bdbdbd" stroke-width="2"/>` + elip(210, 150, 40, 22, "#e0362c") + mosaico(178, 136, 60, 26, 10) + `<path d="M248 152 Q300 160 340 190" stroke="#e0362c" stroke-width="12" fill="none"/>` + seta(210, 60, 210, 124) + txt(18, 22, "32 semanas · color · linha média posterior") + txt(18, 270, "cardiomegalia associada")),
    "Feto de 32 semanas com cardiomegalia: estrutura anecoica tubular na linha média, atrás do 3º ventrículo, totalmente preenchida por fluxo turbulento ao color e drenando para um seio dilatado (seta). Diagnóstico:",
    ["Cisto aracnoide", "Malformação aneurismática da veia de Galeno", "Cavum do véu interposto", "Cisto do plexo coroide", "Holoprosencefalia"],
    1,
    ["Não tem fluxo.", "Correta — o shunt arteriovenoso causa insuficiência cardíaca de alto débito.", "Sem fluxo interno.", "Lateral e sem fluxo.", "Não."],
    "Avaliar lesão cerebral e sinais de insuficiência cardíaca.", "ISUOG — SNC (2021)");

  q("2027-01-27", "obst", TO, preto(`<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/><line x1="210" y1="40" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/><line x1="80" y1="150" x2="340" y2="150" stroke="#cfcfcf" stroke-width="3"/>` + circ(172, 178, 20, "#d8d8d8") + circ(258, 200, 16, "#d8d8d8") + circ(232, 172, 10, "#d8d8d8") + seta(80, 250, 158, 192) + txt(18, 22, "4 câmaras · 28 semanas")),
    "Corte de 4 câmaras com 28 semanas: múltiplos nódulos ecogênicos homogêneos nos ventrículos e no septo (seta). O diagnóstico e a associação a investigar são:",
    ["Fibroelastose — infecção", "Rabdomiomas — esclerose tuberosa", "Foco ecogênico — trissomia 21", "Teratoma — síndrome de Turner", "Trombo — trombofilia"],
    1,
    ["Endocárdio brilhante difuso, não nódulos.", "Correta — o tumor cardíaco fetal mais comum; procurar túberes corticais (RM fetal).", "Foco único pequeno nos músculos papilares.", "Pericárdico e heterogêneo.", "Não."],
    "Tendem a regredir após o nascimento; risco de arritmia e obstrução.", "ISUOG — coração (2023)");

  q("2027-01-27", "obst", TO, preto(`<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/>` + elip(165, 110, 28, 22, "#050505") + elip(255, 110, 30, 22, "#050505") + elip(178, 190, 16, 26, "#050505") + elip(258, 186, 46, 40, "#050505") + `<line x1="210" y1="40" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/>` + num(150, 196, 1) + num(318, 186, 2) + txt(18, 22, "4 câmaras · 32 semanas · VD : VE ≈ 1,8") + txt(18, 270, "3 vasos: istmo aórtico fino")),
    "Feto de 32 semanas: ventrículo esquerdo (1) bem menor que o direito (2) e, no corte dos 3 vasos e traqueia, istmo aórtico estreito. A hipótese principal é:",
    ["Variação normal do 3º trimestre", "Coarctação da aorta", "Comunicação interventricular", "Tetralogia de Fallot", "Transposição"],
    1,
    ["Leve predomínio direito é normal no fim da gestação, mas não esta desproporção com arco fino.", "Correta — desproporção ventricular é o sinal de alerta; diagnóstico pré-natal tem falsos positivos.", "Ventrículos proporcionais.", "Aorta cavalgando e dilatada.", "Vasos paralelos."],
    "Encaminhar ao nascimento para centro com cardiologia (canal arterial).", "ISUOG — coração (2023)");

  q("2027-01-28", "obst", TO, preto(`<path d="M110 80 Q170 30 250 60 Q290 80 296 110 L300 130 Q310 140 300 148 Q306 160 296 166 Q292 176 282 180 Q270 190 262 200 Q240 220 200 230 Q140 230 110 180Z" fill="#6a6a6a" stroke="#d0d0d0" stroke-width="3"/>` + seta(340, 240, 268, 204) + txt(18, 22, "perfil · 22 semanas · poli-hidrâmnio")),
    "Perfil fetal com 22 semanas: mento muito recuado (seta) em relação ao lábio superior, com poli-hidrâmnio. O achado e a principal preocupação são:",
    ["Fenda labial — cirurgia ao nascimento", "Micrognatia — associação com trissomia 18 e síndromes; risco de obstrução de via aérea ao nascer", "Variação normal", "Macroglossia", "Hipertelorismo"],
    1,
    ["Vista no coronal de lábios.", "Correta — planejar parto com equipe de via aérea.", "O mento recuado com poli-hidrâmnio não é normal.", "Língua protrusa.", "Visto no axial das órbitas."],
    "Pierre Robin, Treacher Collins e T18 são associações clássicas.", "ISUOG — face (morfológico)");

  q("2027-01-29", "obst", TO, setor(`<ellipse cx="160" cy="110" rx="60" ry="80" fill="#6a6a6a"/>` + circ(160, 70, 26, "#050505") + circ(160, 140, 12, "#3a3a3a") + `<path d="M180 92 Q250 140 260 210" stroke="#050505" stroke-width="12" fill="none"/>` + circ(290, 230, 34, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + circ(280, 232, 12, "#050505", `stroke="#f2f2f2" stroke-width="2"`) + num(126, 60, 1) + num(330, 200, 2) + txt(24, 22, "26 semanas · rim e bexiga")),
    "Rim com polo superior muito dilatado (1) e polo inferior normal, ureter tortuoso, e uma estrutura cística de parede fina dentro da bexiga (2). Diagnóstico:",
    ["Estenose da JUP", "Duplicidade pieloureteral com ureterocele do polo superior", "Válvula de uretra posterior", "Rim multicístico", "Divertículo vesical"],
    1,
    ["Não explica o polo inferior normal e a ureterocele.", "Correta — o polo superior obstrui (ureterocele, inserção ectópica); o inferior tende a refluir (Weigert-Meyer).", "Bexiga espessa e uretra dilatada.", "Cistos sem pelve.", "Fora da bexiga."],
    "", "Rumack — trato urinário fetal");

  q("2027-01-30", "obst", TO, preto(`<path d="M210 40 L340 150 L210 250 L80 150Z" fill="#3a3a3a" stroke="#cfcfcf" stroke-width="3"/><line x1="210" y1="40" x2="210" y2="250" stroke="#cfcfcf" stroke-width="5"/><line x1="80" y1="150" x2="340" y2="150" stroke="#cfcfcf" stroke-width="3"/>` + circ(150, 196, 6, "#f8f8f8") + seta(80, 250, 144, 202) + txt(18, 22, "4 câmaras · 20 semanas") + txt(18, 270, "NIPT de baixo risco · demais estruturas normais")),
    "Morfológico de 20 semanas, NIPT de baixo risco: foco ecogênico isolado no ventrículo esquerdo (seta), sem outros achados. Conduta:",
    ["Ecocardiograma fetal obrigatório", "Nenhuma conduta adicional — achado sem significado nesse contexto", "Amniocentese", "Repetir o NIPT", "Ecografia seriada mensal"],
    1,
    ["Não é cardiopatia.", "Correta — marcador isolado em baixo risco é variante normal (SMFM).", "Não indicada.", "Não.", "Não."],
    "Não precisa constar como 'anormal' no laudo.", "SMFM Consult #57 (2021)");

  q("2027-01-25", "obst", TO, preto(`<path d="M100 60 L220 60 L230 150 L210 150 Q200 120 180 140 L160 150 L120 150 Z" fill="#6a6a6a" stroke="#cfcfcf" stroke-width="3"/>` + `<path d="M120 150 L130 230 L160 230 L160 150" fill="#6a6a6a" stroke="#cfcfcf" stroke-width="3"/>` + `<path d="M210 150 L214 186" stroke="#cfcfcf" stroke-width="3"/><path d="M200 186 Q212 176 226 186" stroke="#cfcfcf" stroke-width="3" fill="none"/>` + `<path d="M226 120 Q300 90 380 140 Q320 170 260 210" stroke="#f2f2f2" stroke-width="2" fill="none"/>` + seta(300, 250, 220, 192) + txt(100, 52, "coxa") + txt(110, 248, "perna D: coto") + txt(300, 110, "bridas") + txt(18, 22, "membros inferiores · 21 semanas")),
    "Feto de 21 semanas: perna direita com amputação abaixo do joelho (seta) e faixas lineares ecogênicas flutuando no líquido, presas à parte fetal. Diagnóstico:",
    ["Focomelia (talidomida)", "Sequência de bridas amnióticas", "Displasia esquelética", "Sinéquia uterina", "Membrana interfetal"],
    1,
    ["Simétrica e sem bridas.", "Correta — defeitos assimétricos, anéis de constrição e fendas atípicas.", "Encurtamento generalizado.", "A sinéquia não adere ao feto.", "Gestação única."],
    "Sinéquias (amniotic sheets) não causam defeitos.", "Callen — bridas amnióticas");

  /* ===================== MAMA ===================== */
  q("2027-03-01", "mama", TM, linear(MAMA + circ(220, 130, 44, "#050505", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M196 160 Q205 130 230 128 Q248 140 240 166 Q220 174 196 160Z" fill="#8a8a8a"/>` + cor(222, 146, 6, 10) + cor(232, 140, 4, 6) + seta(340, 60, 248, 132) + txt(24, 270, "57 anos · nódulo palpável")),
    "Massa com componente cístico e nódulo sólido mural vascularizado (seta). Pelo BI-RADS:",
    ["Cisto complicado — BI-RADS 3", "Massa complexa cística e sólida — BI-RADS 4, biópsia do componente sólido", "Cisto simples — BI-RADS 2", "BI-RADS 0", "Galactocele — BI-RADS 2"],
    1,
    ["Cisto complicado tem só ecos/debris, sem sólido vascular.", "Correta — papiloma intracístico × carcinoma.", "Não.", "O ultrassom já caracteriza.", "Sem contexto de lactação."],
    "", "ACR BI-RADS 2013");

  q("2027-03-11", "mama", TM, linear(`<rect x="18" y="12" width="384" height="8" fill="#d8d8d8"/><rect x="18" y="20" width="384" height="80" fill="#3a3a3a"/>` + `<rect x="18" y="100" width="384" height="174" fill="#7a7a7a"/>` + elip(210, 60, 40, 28, "#5a5a5a", `stroke="#bdbdbd" stroke-width="2"`) + `<path d="M206 32 L206 16" stroke="#9a9a9a" stroke-width="4"/>` + seta(300, 40, 212, 22) + txt(24, 270, "nódulo endurecido na pele da mama")),
    "Nódulo oval na derme/subcutâneo, com um trajeto fino que chega à superfície da pele (seta). Diagnóstico e categoria:",
    ["Carcinoma — BI-RADS 5", "Cisto de inclusão epidérmica/sebáceo — achado de pele, BI-RADS 2", "Fibroadenoma — BI-RADS 3", "Linfonodo intramamário", "Lipoma"],
    1,
    ["Não.", "Correta — a origem na pele ('garra' ou trajeto) define a natureza benigna.", "Fica no parênquima.", "Tem hilo.", "Isoecoico, sem trajeto."],
    "Pode inflamar e romper (aspecto heterogêneo).", "Stavros; BI-RADS");

  q("2027-03-02", "mama", TM, linear(MAMA + elip(220, 140, 52, 40, "#9a9a9a", `stroke="#d0d0d0" stroke-width="1.5"`) + `<rect x="170" y="182" width="100" height="30" fill="#bdbdbd" opacity=".35"/>` + seta(340, 60, 260, 120) + txt(24, 270, "76 anos · massa palpável de crescimento lento")),
    "Mulher de 76 anos: massa oval, circunscrita, isoecoica a levemente hiperecoica, com reforço acústico posterior (seta). A conduta correta é:",
    ["BI-RADS 3 — controle em 6 meses", "BI-RADS 4 — biópsia; carcinoma mucinoso pode parecer benigno", "BI-RADS 2 — fibroadenoma", "Nenhuma", "Mamografia apenas"],
    1,
    ["Massa nova palpável em idosa não é provavelmente benigna.", "Correta.", "Fibroadenoma novo aos 76 anos não se presume.", "Não.", "Não exclui."],
    "Mucinoso, medular e triplo-negativo podem ser circunscritos.", "Stavros — carcinomas circunscritos");

  q("2027-03-09", "mama", TM, linear(MAMA + `<path d="M40 40 Q120 30 160 44 Q220 60 280 42 Q340 30 390 48" stroke="#050505" stroke-width="10" fill="none"/>` + `<path d="M40 40 Q120 30 160 44 Q220 60 280 42 Q340 30 390 48" stroke="#9a9a9a" stroke-width="4" fill="none" stroke-dasharray="14 8"/>` + seta(200, 120, 220, 58) + txt(24, 270, "cordão doloroso no quadrante superior · sem fluxo ao color")),
    "Cordão subcutâneo doloroso e palpável: estrutura tubular superficial com conteúdo ecogênico, segmentada como contas, sem fluxo ao Doppler (seta). Diagnóstico:",
    ["Ducto ectasiado", "Doença de Mondor (tromboflebite superficial)", "Carcinoma inflamatório", "Abscesso", "Linfangite"],
    1,
    ["Retroareolar e com fluxo ausente por natureza.", "Correta — benigna e autolimitada; associar a trauma/cirurgia.", "Pele espessada e edema difuso.", "Coleção.", "Não forma tubo trombosado."],
    "Raramente associada a câncer subjacente; examinar a mama.", "Stavros — emergências");

  q("2027-03-10", "mama", TM, linear(MAMA + elip(240, 130, 36, 24, "#2a2a2a") + `<line x1="40" y1="128" x2="300" y2="132" stroke="#f2f2f2" stroke-width="3"/>` + num(320, 120, 1) + txt(24, 270, "core biopsy · imagem pós-disparo")),
    "Core biopsy guiada por ultrassom: imagem documentada após o disparo, com a agulha (1) atravessando a lesão, paralela à parede torácica. Isso é importante porque:",
    ["Substitui o exame histológico", "Comprova a amostragem da lesão e minimiza o risco de pneumotórax", "Permite dispensar a correlação radiopatológica", "Reduz o número de fragmentos para 1", "É exigido só para lesões BI-RADS 3"],
    1,
    ["Não.", "Correta — documentar pré e pós-disparo.", "A correlação é obrigatória.", "Em geral 3–5 fragmentos com 14G.", "Não."],
    "Discordância imagem-histologia → nova biópsia ou excisão.", "ACR — procedimentos guiados");

  q("2027-03-08", "mama", TM, linear(AXILA + elip(210, 120, 70, 40, "#5a5a5a", `stroke="#9a9a9a" stroke-width="2"`) + `<path d="M150 120 Q210 70 270 120 L310 266 L110 266Z" fill="#cfcfcf" opacity=".55"/><path d="M150 120 Q210 70 270 120" stroke="#f2f2f2" stroke-width="8" fill="none"/>` + seta(340, 60, 262, 104) + txt(24, 270, "axila · implante de silicone há 15 anos")),
    "Mulher com implante de silicone: linfonodo axilar com padrão “tempestade de neve” (ecogenicidade intensa com sombra suja difusa) (seta). Diagnóstico:",
    ["Metástase", "Silicone no linfonodo (siliconoma) — extravasamento do gel", "Linfoma", "Calcificação tuberculosa", "Reação à vacina"],
    1,
    ["Córtex espessado hipoecoico.", "Correta — avaliar rotura do implante (RM).", "Hipoecoico, sem sombra.", "Sombra limpa grosseira.", "Córtex espesso."],
    "Gel bleed pode ocorrer mesmo com implante íntegro.", "Stavros — implantes");
})();
