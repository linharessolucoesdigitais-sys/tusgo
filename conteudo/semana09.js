/* Título USG — resumos da semana 9 (25 a 31/01/2027): morfológico do 2º trimestre. Autoria: Sofia.
   Base: ISUOG Practice Guidelines (updated) — routine mid-trimester scan (UOG 2022); ISUOG — CNS Part 1 (UOG 2020);
   ISUOG — fetal cardiac screening (UOG 2023); UTD classification (Nguyen 2014); Agathokleous et al. (UOG 2013, marcadores);
   SMFM Consult #57 (2021, marcadores com cfDNA de baixo risco); Callen/Rumack. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 25/01 ---------- */
  C("2027-01-25", "20 min", `
<h3>Morfológico do 2º trimestre — ISUOG 2022</h3>
<ul>
<li><b>Quando:</b> 18+0 a 22+6 semanas (equilíbrio entre ver bem a anatomia e ainda ter tempo para propedêutica e decisões).</li>
<li><b>Objetivo:</b> exame de <b>rastreamento</b> com protocolo mínimo; o achado alterado leva a exame especializado (neurossonografia, ecocardiograma fetal).</li>
<li>O laudo deve registrar o que foi visto e o que <b>não</b> foi possível avaliar (posição, obesidade, cicatrizes) — e oferecer reavaliação.</li>
</ul>
<table><tr><th>Região</th><th>O mínimo a ver/medir</th></tr>
<tr><td>Geral</td><td>BCF, número de fetos, corionicidade (gemelar), apresentação</td></tr>
<tr><td>Biometria</td><td>DBP, CC, CA, CF (± peso estimado)</td></tr>
<tr><td>Cabeça</td><td>forma da calota, 3 planos axiais: <b>transventricular, transtalâmico, transcerebelar</b>; cavum do septo pelúcido, átrio, cerebelo, cisterna magna</td></tr>
<tr><td>Face</td><td>órbitas, <b>lábio superior</b> (coronal), perfil mediano (recomendado)</td></tr>
<tr><td>Pescoço/tórax</td><td>sem massas; pulmões homogêneos; diafragma; sem derrame</td></tr>
<tr><td>Coração</td><td>situs, 4 câmaras, <b>vias de saída esquerda e direita</b>, 3 vasos e traqueia (3VT)</td></tr>
<tr><td>Abdome</td><td>estômago à esquerda, intestino, rins, bexiga, inserção do cordão, nº de vasos do cordão</td></tr>
<tr><td>Esqueleto</td><td>coluna (longitudinal + axial), os 3 segmentos dos 4 membros, presença de mãos e pés (não é obrigatório contar dedos)</td></tr>
<tr><td>Placenta/LA</td><td>localização e relação com o orifício interno; volume de líquido amniótico</td></tr>
<tr><td>Opcionais</td><td>genitália, colo materno (TV), artérias uterinas — conforme política local</td></tr></table>
<div class="box conta"><b class="t">Os 3 planos axiais da cabeça</b><b>Transventricular</b>: cornos anteriores, CSP, átrios com plexo coroide (medida do átrio).<br><b>Transtalâmico</b>: CSP + tálamos, sem cerebelo → DBP e CC.<br><b>Transcerebelar</b>: CSP, tálamos, <b>cerebelo e cisterna magna</b> (± prega nucal).</div>
<div class="box prova"><b class="t">Na prova (2019)</b>Imagem do polo cefálico entre 20 e 24 semanas pedindo as estruturas numeradas do plano transcerebelar: cavum do septo pelúcido, tálamos, cerebelo, cisterna magna e sutura. Saber reconhecer os planos é ponto fácil.</div>
<h3>Biometria (detalhe na semana 10)</h3>
<ul>
<li><b>CA</b>: plano transverso com <b>estômago e veia umbilical no seio portal</b>; rins <b>não</b> devem aparecer; contorno redondo (2019 cobrou).</li>
<li><b>CF</b>: maior eixo da diáfise ossificada, ângulo &lt; 45°, sem incluir epífise.</li>
<li>No 2º trimestre, sem exame de 1º trimestre, a <b>CC</b> é o melhor parâmetro isolado para datar — não o fêmur (2018 cobrou como alternativa errada).</li>
</ul>
<div class="box dica"><b class="t">Prova prática</b>Treinar um “roteiro falado”: cabeça (3 planos) → face → coluna → tórax/coração (4C, VSVE, VSVD, 3VT) → abdome → rins/bexiga → cordão → membros → placenta/LA → biometria.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines (updated): performance of the routine mid-trimester fetal ultrasound scan, UOG 2022;59:840-56.</p>`);

  /* ---------- 26/01 ---------- */
  C("2027-01-26", "25 min", `
<h3>Sistema nervoso central — ISUOG 2020 (rastreamento)</h3>
<div class="fig"><svg viewBox="0 0 540 172" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="5" y="4" width="170" height="140" rx="6" fill="#000"/><ellipse cx="90" cy="76" rx="72" ry="58" fill="#6e6e6e" stroke="#dcdcdc" stroke-width="4"/><line x1="18" y1="76" x2="162" y2="76" stroke="#e0e0e0" stroke-width="2"/><rect x="72" y="66" width="16" height="9" fill="#050505"/><path d="M110 88 q22 -2 30 18 q-14 6 -30 -4z" fill="#050505"/><path d="M114 94 q12 0 18 10" stroke="#e8e8e8" stroke-width="5" fill="none"/></g><text x="90" y="158" text-anchor="middle" font-weight="700">Transventricular</text><text x="90" y="170" text-anchor="middle">átrio &lt; 10 mm</text><g><rect x="185" y="4" width="170" height="140" rx="6" fill="#000"/><ellipse cx="270" cy="76" rx="72" ry="58" fill="#6e6e6e" stroke="#dcdcdc" stroke-width="4"/><line x1="198" y1="76" x2="342" y2="76" stroke="#e0e0e0" stroke-width="2"/><rect x="232" y="66" width="16" height="9" fill="#050505"/><ellipse cx="275" cy="69" rx="14" ry="9" fill="#3a3a3a"/><ellipse cx="275" cy="84" rx="14" ry="9" fill="#3a3a3a"/></g><text x="270" y="158" text-anchor="middle" font-weight="700">Transtalâmico</text><text x="270" y="170" text-anchor="middle">DBP e CC</text><g><rect x="365" y="4" width="170" height="140" rx="6" fill="#000"/><ellipse cx="450" cy="76" rx="72" ry="58" fill="#6e6e6e" stroke="#dcdcdc" stroke-width="4"/><rect x="408" y="66" width="16" height="9" fill="#050505"/><ellipse cx="446" cy="76" rx="10" ry="12" fill="#3a3a3a"/><path d="M478 54 q22 22 0 44 q-10 -22 0 -44z" fill="#cfcfcf"/><path d="M490 52 q30 24 0 48 l8 0 q24 -24 0 -48z" fill="#050505"/></g><text x="450" y="158" text-anchor="middle" font-weight="700">Transcerebelar</text><text x="450" y="170" text-anchor="middle">cerebelo + cisterna 2–10 mm</text></svg></div>
<table><tr><th>Medida</th><th>Normal</th><th>Alterado</th></tr>
<tr><td>Átrio do ventrículo lateral</td><td>&lt; 10 mm (estável de 15 sem ao termo)</td><td><b>≥ 10 mm = ventriculomegalia</b>; &gt; 15 mm = grave</td></tr>
<tr><td>Cisterna magna</td><td>2–10 mm</td><td>&lt; 2 mm (obliterada): espinha bífida aberta · &gt; 10 mm: megacisterna / Dandy-Walker</td></tr>
<tr><td>Prega nucal (18–22 sem)</td><td>&lt; 6 mm</td><td>≥ 6 mm: marcador de T21</td></tr>
<tr><td>Cavum do septo pelúcido</td><td>visível de ≈ 18 a 37 semanas</td><td>ausente: agenesia do corpo caloso, holoprosencefalia, displasia septo-óptica</td></tr></table>
<div class="box conta"><b class="t">Como medir o átrio</b>No plano transventricular, na altura do <b>glomo do plexo coroide</b>, perpendicular ao eixo do ventrículo, com os calipers <b>por dentro</b> das paredes (interno-interno).</div>
<h3>As malformações que mais caem</h3>
<table><tr><th>Entidade</th><th>Ultrassom</th></tr>
<tr><td><b>Espinha bífida aberta</b> (mielomeningocele)</td><td>sinal do <b>limão</b> (frontal achatado) e da <b>banana</b> (cerebelo — Chiari II), cisterna obliterada, ventriculomegalia, DBP pequeno; defeito na coluna</td></tr>
<tr><td><b>Dandy-Walker</b></td><td>agenesia/hipoplasia do vérmis com rotação, <b>4º ventrículo dilatado</b> comunicando com cisterna magna aumentada, fossa posterior aumentada; hidrocefalia frequente (nem sempre presente no 2º tri)</td></tr>
<tr><td>Cisto da bolsa de Blake</td><td>vérmis normal em tamanho, só rodado; fossa posterior normal; bom prognóstico</td></tr>
<tr><td>Megacisterna magna</td><td>cisterna &gt; 10 mm com vérmis normal</td></tr>
<tr><td><b>Holoprosencefalia alobar</b></td><td><b>ventrículo único</b>, <b>tálamos fundidos</b>, sem foice e sem CSP; face: ciclopia, probóscide, <b>hipotelorismo</b>, fenda mediana; <b>T13</b></td></tr>
<tr><td><b>Agenesia do corpo caloso</b></td><td>sem CSP, cornos paralelos, átrios em “gota” (colpocefalia), 3º ventrículo elevado; artéria pericalosa ausente/anômala; associa-se a cromossomopatias e síndromes</td></tr>
<tr><td>Anencefalia / acrania</td><td>sem calota acima das órbitas; diagnóstico já no 1º trimestre; poli-hidrâmnio no fim</td></tr>
<tr><td>Hidranencefalia</td><td>hemisférios substituídos por líquor; tálamos e fossa posterior presentes; foice presente</td></tr>
<tr><td>Esquizencefalia × porencefalia</td><td>fenda revestida por córtex comunicando ventrículo com subaracnoide × cavidade destrutiva (sem córtex)</td></tr>
<tr><td>Cisto de plexo coroide</td><td>em geral benigno e transitório; isolado não muda conduta; com outros achados, pensar em <b>T18</b></td></tr></table>
<div class="box cuidado"><b class="t">Rombencéfalo</b>Com 7–9 semanas, a cavidade cística na parte posterior do crânio do embrião é o <b>rombencéfalo</b> (normal) — não é Dandy-Walker nem hidrocefalia (2018).</div>
<div class="box prova"><b class="t">Na prova</b>2022: <b>limão + banana = mielomeningocele</b>. 2019: “ventriculomegalia é aumento do 3º ventrículo” é <b>errado</b> (é do átrio do ventrículo lateral); “agenesia do corpo caloso não tem associação cromossômica” é <b>errado</b>. 2018: holoprosencefalia alobar = <b>ventrículo único e fusão dos tálamos</b>; imagens de fossa posterior (megacisterna × Blake × Dandy-Walker) e da artéria pericalosa.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines (updated): sonographic examination of the fetal CNS. Part 1, UOG 2020;56:476-84.</p>`);

  /* ---------- 27/01 ---------- */
  C("2027-01-27", "25 min", `
<h3>Coração no rastreamento — ISUOG 2023</h3>
<div class="fig"><svg viewBox="0 0 540 172" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="45" y="4" width="150" height="150" rx="6" fill="#000"/><circle cx="120" cy="80" r="70" fill="#6a6a6a"/><path d="M120 30 l40 30 l-10 50 l-60 0 l-10 -50z" fill="#050505"/><line x1="120" y1="32" x2="120" y2="110" stroke="#bdbdbd" stroke-width="4"/><line x1="90" y1="72" x2="150" y2="72" stroke="#bdbdbd" stroke-width="3"/><text x="100" y="58" fill="#e8e8e8" font-size="10">VD</text><text x="128" y="58" fill="#e8e8e8" font-size="10">VE</text><text x="98" y="98" fill="#e8e8e8" font-size="10">AD</text><text x="128" y="98" fill="#e8e8e8" font-size="10">AE</text><line x1="120" y1="80" x2="170" y2="30" stroke="#ff6b5e" stroke-width="2" stroke-dasharray="4 3"/></g><text x="120" y="168" text-anchor="middle" font-weight="700">4 câmaras — eixo 45° ± 20°</text><g><rect x="300" y="14" width="220" height="132" rx="6" fill="#000"/><rect x="306" y="20" width="208" height="120" rx="10" fill="#6a6a6a"/><circle cx="350" cy="66" r="16" fill="#050505"/><circle cx="395" cy="72" r="12" fill="#050505"/><circle cx="432" cy="76" r="8" fill="#050505"/><circle cx="410" cy="110" r="8" fill="#050505" stroke="#cfcfcf" stroke-width="3"/><text x="350" y="100" fill="#e8e8e8" text-anchor="middle" font-size="10">AP</text><text x="395" y="98" fill="#e8e8e8" text-anchor="middle" font-size="10">Ao</text><text x="442" y="96" fill="#e8e8e8" font-size="10">VCS</text><text x="410" y="133" fill="#e8e8e8" text-anchor="middle" font-size="10">traqueia</text></g><text x="410" y="168" text-anchor="middle" font-weight="700">3VT: AP &gt; Ao &gt; VCS (esq. → dir.)</text></svg></div>
<table><tr><th>Plano</th><th>O que conferir</th></tr>
<tr><td>Situs</td><td>estômago e ápice cardíaco à <b>esquerda</b></td></tr>
<tr><td><b>4 câmaras</b></td><td>coração ≈ 1/3 da área do tórax; eixo 45° ± 20°; átrios e ventrículos simétricos; banda moderadora no VD; forame oval abrindo para o AE; <b>tricúspide um pouco mais apical que a mitral</b>; cruz íntegra; veias pulmonares no AE; ritmo regular</td></tr>
<tr><td>Via de saída esquerda</td><td>aorta saindo do VE; septo contínuo com a parede anterior da aorta</td></tr>
<tr><td>Via de saída direita</td><td>pulmonar saindo do VD, <b>cruzando</b> a aorta, bifurcando</td></tr>
<tr><td><b>3VT</b></td><td>AP, aorta e VCS em linha, calibre decrescente; arcos ductal e aórtico em “V” à <b>esquerda</b> da traqueia</td></tr></table>
<h3>Qual plano “pega” qual cardiopatia</h3>
<table><tr><th>4 câmaras ANORMAL</th><th>4C NORMAL, vias de saída/3VT ANORMAIS</th></tr>
<tr><td><b>Defeito do septo atrioventricular</b> (T21), hipoplasia do coração esquerdo, atresia tricúspide, <b>Ebstein</b> (tricúspide muito baixa, AD enorme), CIV grande, coarctação (assimetria VD &gt; VE)</td><td><b>Transposição das grandes artérias</b> (vasos paralelos, sem cruzamento), <b>tetralogia de Fallot</b> (aorta cavalgando), dupla via de saída do VD, truncus, arco aórtico à direita (sinal do “U”), coarctação</td></tr></table>
<div class="box conta"><b class="t">Eixo cardiográfico</b>Desvio do eixo (&gt; 65° ou &lt; 25°) associa-se a cardiopatias conotruncais e a massas torácicas (hérnia diafragmática) — vale olhar o resto com atenção.</div>
<div class="box cuidado"><b class="t">Foco ecogênico intracardíaco</b>Marcador “fraco” (razão de verossimilhança ≈ 1). Isolado, com rastreamento de 1º trimestre de baixo risco, não muda conduta.</div>
<div class="box prova"><b class="t">Na prova</b>2022: anomalia com <b>4 câmaras normal e 3 vasos anormal</b> → <b>transposição das grandes artérias</b>. 2019: cardiopatia mais associada à <b>T21</b> → <b>canal atrioventricular</b>.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines (updated): fetal cardiac screening, UOG 2023;61:788-803.</p>`);

  /* ---------- 28/01 ---------- */
  C("2027-01-28", "25 min", `
<h3>Face</h3>
<ul>
<li><b>Coronal de nariz e lábios</b>: continuidade do lábio superior (fenda). <b>Sagital mediano</b>: perfil, micrognatia, osso nasal, fronte. <b>Axial das órbitas</b>: distâncias interorbitárias.</li>
<li>Fenda labial ± palatina: mais comum <b>lateral, unilateral, à esquerda</b>. Fenda <b>mediana</b> → pensar em <b>holoprosencefalia</b>.</li>
<li><b>Hipotelorismo</b> (DIO &lt; P5) → holoprosencefalia, fenda mediana, Meckel-Gruber; aneuploidia típica: <b>T13</b> (2022). Hipertelorismo → encefalocele frontal, displasias craniofaciais.</li>
<li>Micrognatia → T18, síndromes (Pierre Robin), risco de via aérea ao nascer; poli-hidrâmnio.</li>
</ul>
<h3>Tórax</h3>
<table><tr><th>Lesão</th><th>Ultrassom e pontos de prova</th></tr>
<tr><td><b>Hérnia diafragmática</b></td><td>≈ 85% <b>à esquerda</b>; estômago/alças no tórax, coração desviado para a direita; associa-se a outras anomalias/cromossomopatias em até ≈ 40%; <b>poli-hidrâmnio</b> (não oligo); prognóstico pela <b>LHR observada/esperada</b> e pela <b>herniação do fígado</b> (pior)</td></tr>
<tr><td>Malformação congênita das vias aéreas (MAC/CPAM)</td><td>massa ecogênica (microcística) ou com cistos (macrocística); irrigação pela artéria pulmonar; CVR &gt; 1,6 → risco de hidropsia; muitas regridem</td></tr>
<tr><td>Sequestro broncopulmonar</td><td>massa ecogênica triangular, em geral basal esquerda, com <b>artéria nutridora vinda da aorta</b> ao Doppler</td></tr>
<tr><td>Derrame pleural</td><td>isolado ou parte de hidropsia; quilotórax; investigar aneuploidia/infecção</td></tr></table>
<h3>Parede abdominal</h3>
<div class="fig"><svg viewBox="0 0 540 158" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="62" y="8" width="190" height="124" rx="6" fill="#000"/><circle cx="120" cy="70" r="48" fill="#7a7a7a"/><path d="M168 70 q36 -30 44 0 q-8 30 -44 0z" fill="#bdbdbd" stroke="#e0e0e0" stroke-width="3"/><path d="M212 70 q20 0 30 -16" stroke="#9a9a9a" stroke-width="5" fill="none"/></g><text x="150" y="146" text-anchor="middle" font-weight="700">Onfalocele</text><text x="150" y="157" text-anchor="middle" font-size="11">linha média, com membrana; cordão no saco</text><g><rect x="332" y="8" width="150" height="124" rx="6" fill="#000"/><circle cx="390" cy="70" r="48" fill="#7a7a7a"/><path d="M438 70 q20 0 30 -16" stroke="#9a9a9a" stroke-width="5" fill="none"/><g fill="#bdbdbd" stroke="#4a4a4a"><circle cx="440" cy="96" r="9"/><circle cx="456" cy="106" r="8"/><circle cx="446" cy="116" r="8"/><circle cx="462" cy="122" r="7"/></g></g><text x="410" y="146" text-anchor="middle" font-weight="700">Gastrosquise</text><text x="410" y="157" text-anchor="middle" font-size="11">à direita do cordão, alças livres sem membrana</text></svg></div>
<table><tr><th></th><th>Onfalocele</th><th>Gastrosquise</th></tr>
<tr><td>Local</td><td>linha média, na base do cordão</td><td>paraumbilical, quase sempre <b>à direita</b></td></tr>
<tr><td>Membrana</td><td><b>sim</b> (peritônio + âmnio); cordão insere-se no saco</td><td><b>não</b>; alças flutuam no líquido</td></tr>
<tr><td>Associações</td><td><b>cromossomopatias</b> (T18, T13), cardiopatias, Beckwith-Wiedemann, Cantrell. Onfalocele <b>pequena (só alças)</b> tem <b>maior</b> risco de aneuploidia que a grande com fígado</td><td>mães jovens; <b>sem associação</b> relevante com cromossomopatias; complicações intestinais (dilatação, atresia), RCF</td></tr>
<tr><td>Diagnóstico</td><td colspan="2">possível a partir de ≈ 12 semanas (até 11–12 semanas a herniação intestinal é <b>fisiológica</b>, CCN &lt; 45 mm)</td></tr></table>
<ul>
<li><b>Body stalk</b> (limb-body wall): defeito extenso, cordão curto/ausente, escoliose, parte do feto no celoma; letal; diagnóstico no 1º trimestre; <b>não</b> é cromossômica.</li>
<li><b>Extrofia vesical</b>: bexiga nunca vista, cordão de inserção baixa, massa infraumbilical; rins e LA normais.</li>
<li><b>Banda amniótica</b>: amputações e defeitos assimétricos (parede, crânio, face) com faixas aderidas.</li>
</ul>
<h3>Trato digestório</h3>
<ul>
<li><b>Atresia de esôfago</b>: estômago pequeno/ausente + poli-hidrâmnio (a forma mais comum, com fístula distal, pode encher o estômago); sinal da bolsa cervical.</li>
<li><b>Dupla bolha = atresia duodenal</b> (≈ 30% T21) — não é atresia de cólon (2019). Poli-hidrâmnio no fim do 2º trimestre (não oligo; 2022).</li>
<li>Intestino hiperecogênico (ecogenicidade de osso): T21, fibrose cística, CMV, sangue deglutido, RCF.</li>
<li>Peritonite meconial: calcificações + ascite ± dilatação de alças.</li>
<li>Vesícula biliar: à <b>direita</b> da linha média, <b>abaixo da veia umbilical</b> (2022).</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2018, 2019 e 2022 cobraram parede abdominal todos os anos: gastrosquise à direita, sem membrana e sem cromossomopatia; onfalocele com membrana e com cromossomopatia; body stalk como diferencial; diagnóstico após 12 semanas. 2022: hipotelorismo → holoprosencefalia/T13. 2018: hérnia diafragmática (associações, prognóstico pela LHR).</div>
<p class="ref muted small">Leitura: ISUOG mid-trimester scan (2022); Callen — tórax, parede e trato gastrointestinal fetal.</p>`);

  /* ---------- 29/01 ---------- */
  C("2027-01-29", "25 min", `
<h3>Rins e vias urinárias</h3>
<ul>
<li>Rins visíveis desde ≈ 12–13 semanas; a <b>urina fetal é o principal componente do líquido amniótico a partir de ≈ 16 semanas</b>.</li>
<li>Oligo/anidrâmnio no 2º trimestre com feto bem → procurar <b>malformação urinária</b>; poli-hidrâmnio → pensar em trato digestório alto, SNC, neuromuscular, diabetes.</li>
</ul>
<table><tr><th>Dilatação (DAP da pelve, corte transverso)</th><th>16–27 semanas</th><th>≥ 28 semanas</th></tr>
<tr><td>Normal</td><td>&lt; 4 mm</td><td>&lt; 7 mm</td></tr>
<tr><td>UTD A1 (baixo risco)</td><td>4 a &lt; 7 mm, sem outros achados</td><td>7 a &lt; 10 mm</td></tr>
<tr><td>UTD A2–3 (risco aumentado)</td><td>≥ 7 mm ou calices periféricos, parênquima anormal, ureter dilatado, bexiga anormal, oligo</td><td>≥ 10 mm ou os mesmos achados</td></tr></table>
<table><tr><th>Doença</th><th>Ultrassom</th></tr>
<tr><td><b>Agenesia renal bilateral</b></td><td><b>anidrâmnio</b> após 16 sem, bexiga não vista, <b>artérias renais ausentes</b> ao Doppler, <b>suprarrenal “deitada”</b> na loja renal; letal (hipoplasia pulmonar — sequência de Potter)</td></tr>
<tr><td><b>Policística AR</b> (Potter I)</td><td>rins <b>muito aumentados e hiperecogênicos</b>, sem cistos visíveis (cistos microscópicos), <b>oligo</b> progressivo</td></tr>
<tr><td>Policística AD</td><td>rins aumentados/ecogênicos com diferenciação corticomedular acentuada; LA <b>normal</b>; história familiar</td></tr>
<tr><td><b>Displasia multicística</b> (Potter II)</td><td><b>cistos de tamanhos variados que não se comunicam</b>, sem parênquima normal; em geral <b>unilateral</b> (bilateral = letal); rim contralateral anormal em ≈ 30%</td></tr>
<tr><td>Estenose da JUP</td><td>causa mais comum de hidronefrose; pelve dilatada, ureter normal</td></tr>
<tr><td><b>Válvula de uretra posterior</b></td><td>menino, <b>megabexiga</b> com sinal do “buraco de fechadura”, hidroureteronefrose bilateral, oligo</td></tr>
<tr><td>Megabexiga no 1º tri</td><td>diâmetro longitudinal ≥ 7 mm com 11–13 semanas (pode ser vista no 1º trimestre — 2019)</td></tr>
<tr><td>Meckel-Gruber</td><td><b>encefalocele + rins policísticos grandes + polidactilia</b>; oligo; AR</td></tr></table>
<h3>Esqueleto — displasias</h3>
<ul>
<li>Ossos longos &lt; P5 (ou &lt; −2 DP) já no 2º trimestre → pensar em displasia; <b>sinais de letalidade</b>: <b>CF/CA &lt; 0,16</b>, tórax estreito (CT/CA &lt; 0,6), encurtamento grave e precoce.</li>
<li>Avaliar: encurtamento (rizo, meso, acromelia), curvatura, fraturas, <b>mineralização</b> (crânio compressível?), tórax, mãos e pés.</li>
</ul>
<table><tr><th>Displasia</th><th>Pistas</th></tr>
<tr><td><b>Tanatofórica tipo I</b></td><td>fêmur curvo em “<b>fone de telefone</b>”, macrocrania, tórax estreito, micromelia grave; letal</td></tr>
<tr><td><b>Tanatofórica tipo II</b></td><td>fêmures <b>retos</b> + <b>crânio em trevo</b> (cloverleaf)</td></tr>
<tr><td>Acondroplasia heterozigótica</td><td>rizomelia que aparece <b>tarde</b> (após 22–26 sem), bossa frontal, mão em tridente; não letal</td></tr>
<tr><td>Osteogênese imperfeita tipo II</td><td>fraturas múltiplas, ossos curtos e angulados, <b>hipomineralização</b> (crânio deformável)</td></tr>
<tr><td>Acondrogênese</td><td>micromelia extrema, ausência de ossificação vertebral</td></tr>
<tr><td>Camptomélica</td><td>fêmur e tíbia <b>arqueados</b>, escápula hipoplásica; reversão sexual (SOX9)</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2022: <b>suprarrenal deitada → agenesia renal bilateral</b>; policística AR → rins grandes ecogênicos sem cistos e oligo; crânio em trevo → <b>tanatofórica II</b>; fêmur em fone de telefone → <b>tanatofórica I</b>. 2019: classificação de Potter e “megabexiga só no 2º tri” (errado). 2018: rins de feto de 16 semanas com diagnóstico de Meckel-Gruber; oligo com 17 semanas → investigar trato urinário.</div>
<p class="ref muted small">Leitura: Nguyen et al., UTD classification (J Pediatr Urol 2014); ISUOG mid-trimester scan (2022); Callen — displasias esqueléticas.</p>`);

  /* ---------- 30/01 ---------- */
  C("2027-01-30", "20 min", `
<h3>Marcadores menores (“soft markers”)</h3>
<p>Achados que, isolados, são frequentes em fetos normais, mas alteram a probabilidade de aneuploidia (sobretudo T21). Interpretar <b>junto com o risco prévio</b> (rastreamento do 1º trimestre ou DNA fetal).</p>
<table><tr><th>Marcador isolado</th><th>RV aproximada para T21</th><th>Observação</th></tr>
<tr><td>Osso nasal ausente/hipoplásico</td><td>≈ 6,6</td><td>o mais forte</td></tr>
<tr><td>Úmero curto</td><td>≈ 4,8</td><td></td></tr>
<tr><td>Artéria subclávia direita aberrante</td><td>≈ 3,9</td><td>vista no 3VT</td></tr>
<tr><td>Ventriculomegalia leve</td><td>≈ 3,8</td><td>também investigar infecção</td></tr>
<tr><td>Prega nucal ≥ 6 mm</td><td>≈ 3,8</td><td>plano transcerebelar</td></tr>
<tr><td>Intestino hiperecogênico</td><td>≈ 1,7</td><td>+ CMV, fibrose cística</td></tr>
<tr><td>Fêmur curto</td><td>≈ 1,5</td><td>+ seguimento de crescimento</td></tr>
<tr><td>Pielectasia leve</td><td>≈ 1,1</td><td>+ controle no 3º tri</td></tr>
<tr><td>Foco ecogênico intracardíaco</td><td>≈ 1,0</td><td>praticamente neutro</td></tr></table>
<div class="box conta"><b class="t">Como usar</b>Risco posterior = risco prévio × RV dos achados. Um morfológico <b>sem nenhum marcador</b> reduz o risco (RV ≈ 0,1–0,4). Com DNA fetal de baixo risco, marcadores isolados <b>não</b> indicam novo teste genético (SMFM 2021) — mas pedem a investigação específica de cada um (CMV no intestino ecogênico, crescimento no fêmur curto, rim no 3º tri).</div>
<div class="box cuidado"><b class="t">Artéria umbilical única</b>Isolada: a maioria dos fetos é normal; procurar outras malformações (cardíacas e renais) e acompanhar o crescimento.</div>
<h3>Fenótipos ultrassonográficos</h3>
<table><tr><th>Síndrome</th><th>Achados típicos</th></tr>
<tr><td><b>T21</b></td><td>prega nucal ↑, osso nasal ausente, <b>DSAV</b>, <b>atresia duodenal</b>, ventriculomegalia leve, intestino ecogênico, pielectasia, úmero/fêmur curtos, clinodactilia, sandal gap</td></tr>
<tr><td><b>T18</b></td><td><b>RCF precoce</b>, <b>mãos fechadas com dedos sobrepostos</b>, pés em mata-borrão, cistos de plexo coroide, onfalocele, CIV, crânio em morango, artéria umbilical única, micrognatia, poli</td></tr>
<tr><td><b>T13</b></td><td><b>holoprosencefalia</b>, fenda mediana, hipotelorismo/ciclopia, <b>polidactilia pós-axial</b>, rins ecogênicos aumentados, cardiopatia, onfalocele</td></tr>
<tr><td>Turner (45,X)</td><td><b>higroma cístico</b> septado, hidropsia, coarctação da aorta, rim em ferradura</td></tr>
<tr><td>Triploidia</td><td>RCF precoce assimétrica; placenta molar (diândrica) ou pequena (digínica); sindactilia 3–4</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2018: “artéria umbilical única isolada é marcador menor e a maioria dos fetos é normal”; imagem de 21 semanas pedindo se era marcador maior ou exame normal (medida no limite). 2019: canal AV na T21. 2022: hipotelorismo/T13.</div>
<p class="ref muted small">Leitura: Agathokleous et al., UOG 2013;41:247-61; SMFM Consult Series #57 (2021); FMF — 2º trimestre.</p>`);

  /* ---------- 31/01 ---------- */
  C("2027-01-31", "15 min", `
<h3>Mapa da semana — morfológico</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>Morfológico</td><td>18–22+6 sem; 3 planos da cabeça; 4C + vias de saída + 3VT; lábio; rins, bexiga, cordão; placenta e LA</td></tr>
<tr><td>CA</td><td>estômago + veia umbilical no seio portal, sem rins</td></tr>
<tr><td>Átrio</td><td>&lt; 10 mm; ventriculomegalia ≥ 10; grave &gt; 15</td></tr>
<tr><td>Cisterna</td><td>2–10 mm; obliterada → espinha bífida; limão + banana</td></tr>
<tr><td>Dandy-Walker</td><td>vérmis agenésico/hipoplásico + 4º ventrículo dilatado + fossa posterior grande</td></tr>
<tr><td>Holoprosencefalia</td><td>ventrículo único, tálamos fundidos, hipotelorismo, T13</td></tr>
<tr><td>Corpo caloso</td><td>sem CSP, gota, associação cromossômica</td></tr>
<tr><td>Coração</td><td>4C normal + 3VT anormal → TGA/Fallot; DSAV → T21</td></tr>
<tr><td>Hérnia diafragmática</td><td>esquerda, poli, LHR o/e, fígado no tórax = pior</td></tr>
<tr><td>Parede</td><td>gastrosquise: direita, sem membrana, sem aneuploidia; onfalocele: membrana, aneuploidia</td></tr>
<tr><td>Digestório</td><td>dupla bolha = duodeno (T21); estômago ausente + poli = esôfago</td></tr>
<tr><td>Rins</td><td>agenesia: anidrâmnio + suprarrenal deitada; ARPKD: grandes ecogênicos sem cistos + oligo; multicística: cistos que não se comunicam</td></tr>
<tr><td>Pielectasia</td><td>≥ 4 mm (&lt; 28 sem), ≥ 7 mm (≥ 28 sem)</td></tr>
<tr><td>Esqueleto</td><td>TD I fone de telefone; TD II trevo; CF/CA &lt; 0,16 letal</td></tr>
<tr><td>Marcadores</td><td>osso nasal o mais forte; foco ecogênico neutro; usar com o risco prévio</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>As imagens de morfológico mais prováveis: planos da cabeça, fossa posterior, limão/banana, parede abdominal, dupla bolha, rins, 4C × 3VT. Treine dizer “o que vejo” → “o que significa” → “o que faço”.</div>`);
})();
