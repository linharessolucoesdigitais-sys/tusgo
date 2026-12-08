/* Título USG — resumos da semana 11 (08 a 14/02/2027): 3º trimestre, placenta e colo. Autoria: Sofia.
   Base: ISUOG — third-trimester scan (Khalil, UOG 2024); RCOG Green-top 27a (placenta prévia e acretismo, 2018);
   FIGO/EW-AIP — descrição ultrassonográfica do acretismo (Collins 2016; Jauniaux 2019); SMFM — vasa prévia (2015/2023);
   SMFM/ACOG — líquido amniótico; ISUOG — colo e parto pré-termo (Coutinho, UOG 2022); ISUOG — intraparto (Ghi, UOG 2018);
   Manning (perfil biofísico, 1980). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 08/02 ---------- */
  C("2027-02-08", "20 min", `
<h3>Ultrassom do 3º trimestre — ISUOG 2024</h3>
<ul>
<li><b>Objetivo principal:</b> detectar alterações do <b>crescimento</b> (PIG/RCF e GIG), da <b>apresentação</b>, do <b>líquido</b> e da <b>placenta</b>; rever a anatomia quando possível (algumas anomalias só aparecem tarde).</li>
<li><b>Quando:</b> em geral entre <b>32 e 36 semanas</b> (mais tarde detecta melhor PIG a termo; mais cedo dá tempo para conduta).</li>
<li>Não substitui o morfológico do 2º trimestre — é complemento.</li>
</ul>
<table><tr><th>Componente</th><th>O que registrar</th></tr>
<tr><td>Geral</td><td>número, BCF, <b>apresentação</b> (e situação/dorso)</td></tr>
<tr><td>Biometria</td><td>CC, CA, CF, PFE e percentis na curva adotada; comparar com exames anteriores</td></tr>
<tr><td>Líquido</td><td>maior bolsão vertical (MBV) ou ILA</td></tr>
<tr><td>Placenta</td><td>localização; se baixa no 2º tri → confirmar por TV; sinais de acretismo se houver fator de risco</td></tr>
<tr><td>Doppler</td><td>umbilical ± ACM/RCP quando indicado (PIG, RCF, alto risco)</td></tr>
<tr><td>Anatomia</td><td>revisão do que for possível: ventrículos, coração, rins/pelve, estômago e bexiga</td></tr></table>
<div class="box cuidado"><b class="t">Anomalias de aparecimento tardio</b>Ventriculomegalia, microcefalia, alterações de migração cortical, obstruções intestinais, hidronefrose, acondroplasia (encurtamento após 22–26 sem), tumores e cistos — por isso vale rever a anatomia no 3º trimestre.</div>
<h3>Perfil biofísico fetal (Manning, 1980)</h3>
<table><tr><th>Variável (30 min)</th><th>Normal = 2 pontos</th></tr>
<tr><td>Cardiotocografia basal (não é ultrassonográfica)</td><td>reativa</td></tr>
<tr><td>Movimentos respiratórios</td><td>≥ 1 episódio de ≥ 30 s</td></tr>
<tr><td>Movimentos corporais</td><td><b>≥ 3</b> movimentos de corpo/membros</td></tr>
<tr><td>Tônus</td><td>≥ 1 episódio de extensão com retorno à flexão (ou abrir e fechar a mão)</td></tr>
<tr><td>Líquido amniótico</td><td>≥ 1 bolsão ≥ 2 cm em dois planos perpendiculares</td></tr></table>
<p>Cada variável vale 2 ou 0. <b>8–10</b> = normal · <b>6</b> = duvidoso · <b>≤ 4</b> = anormal. Os marcadores agudos (CTG, respiração, movimento, tônus) somem na ordem inversa do seu aparecimento embriológico; o <b>líquido</b> reflete hipóxia <b>crônica</b>.</p>
<div class="box prova"><b class="t">Na prova (2019)</b>“Parâmetros ultrassonográficos do PBF, exceto” → <b>frequência cardíaca fetal</b> (vem da cardiotocografia). Outra questão pediu a caracterização errada das variáveis (critério do líquido e número de movimentos).</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines: performance of third-trimester obstetric ultrasound scan, UOG 2024; Manning et al., AJOG 1980.</p>`);

  /* ---------- 09/02 ---------- */
  C("2027-02-09", "25 min", `
<h3>Placenta prévia e inserção baixa</h3>
<div class="fig"><svg viewBox="0 0 540 152" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="10" y="4" width="160" height="128" rx="6" fill="#000"/><path d="M20 20 h140 v70 q-70 30 -140 0z" fill="#050505" stroke="#7a7a7a" stroke-width="8"/><rect x="80" y="92" width="20" height="36" fill="#8a8a8a"/><path d="M40 70 q50 30 100 0 l0 14 q-50 30 -100 0z" fill="#bdbdbd"/><text x="90" y="17" fill="#e8e8e8" text-anchor="middle" font-size="10">cobre o OI</text></g><text x="90" y="148" text-anchor="middle" font-weight="700">Prévia</text><g><rect x="190" y="4" width="160" height="128" rx="6" fill="#000"/><path d="M200 20 h140 v70 q-70 30 -140 0z" fill="#050505" stroke="#7a7a7a" stroke-width="8"/><rect x="260" y="92" width="20" height="36" fill="#8a8a8a"/><path d="M290 82 q30 -6 46 -24 l4 12 q-18 22 -48 26z" fill="#bdbdbd"/><line x1="272" y1="100" x2="292" y2="90" stroke="#7fd3ff" stroke-width="2"/><text x="270" y="17" fill="#e8e8e8" text-anchor="middle" font-size="10">borda a &lt; 20 mm do OI</text></g><text x="270" y="148" text-anchor="middle" font-weight="700">Inserção baixa</text><g><rect x="370" y="4" width="160" height="128" rx="6" fill="#000"/><path d="M380 20 h140 v70 q-70 30 -140 0z" fill="#050505" stroke="#7a7a7a" stroke-width="8"/><rect x="440" y="92" width="20" height="36" fill="#8a8a8a"/><path d="M390 28 q60 -8 120 0 l0 14 q-60 -8 -120 0z" fill="#bdbdbd"/><text x="450" y="60" fill="#e8e8e8" text-anchor="middle" font-size="10">≥ 20 mm do OI</text></g><text x="450" y="148" text-anchor="middle" font-weight="700">Normal</text></svg></div>
<ul>
<li>Terminologia atual (após 16 semanas, <b>via transvaginal</b>): <b>placenta prévia</b> = cobre o orifício interno; <b>inserção baixa</b> = borda a &lt; 20 mm do OI. Os termos antigos (marginal, parcial, total) foram abandonados.</li>
<li>A TV é <b>segura</b> na placenta prévia e mais precisa que a TA.</li>
<li>Placenta baixa ou prévia no morfológico → <b>repetir por TV com ≈ 32 semanas</b>; se persistir e assintomática, reavaliar com ≈ 36 semanas para decidir o parto. A maioria “migra” (crescimento do segmento inferior) — o diagnóstico definitivo não se faz no 1º trimestre.</li>
<li>Prévia + cesárea anterior → procurar <b>acretismo</b>.</li>
</ul>
<h3>Vasa prévia</h3>
<ul>
<li>Vasos <b>fetais</b> (umbilicais) correndo nas membranas, sem proteção de placenta ou cordão, <b>sobre ou a &lt; 20 mm do orifício interno</b>. Ruptura → hemorragia <b>fetal</b>, óbito em minutos.</li>
<li>Tipo I: inserção <b>velamentosa</b> do cordão; tipo II: vasos entre lobos (placenta <b>bilobada/succenturiada</b>); fatores: placenta baixa no 2º tri, FIV, gemelar.</li>
<li>Diagnóstico: TV com <b>color e Doppler pulsado</b> mostrando onda <b>arterial fetal</b> (frequência fetal) no vaso sobre o OI — não basta ver “vasos abaixo do polo fetal”.</li>
<li>Conduta: internação/vigilância conforme protocolo e cesárea eletiva ≈ 34–37 semanas.</li>
</ul>
<h3>Placenta e cordão — variantes</h3>
<table><tr><th>Achado</th><th>Definição</th></tr>
<tr><td>Succenturiada</td><td>lobo acessório <b>menor</b> separado do corpo principal (vasos nas membranas — risco de vasa prévia e retenção)</td></tr>
<tr><td>Bilobada</td><td>dois lobos de tamanho semelhante</td></tr>
<tr><td>Circunvalada</td><td>membranas se dobram na borda em direção ao centro (anel elevado); associa-se a sangramento, descolamento, RCF</td></tr>
<tr><td>Inserção marginal / velamentosa</td><td>cordão na borda / nas membranas</td></tr>
<tr><td>Artéria umbilical única</td><td>ver semana 9</td></tr>
<tr><td>Varicosidade/cisto de cordão</td><td>varicosidade intra-abdominal da veia umbilical (Doppler confirma); cisto de cordão no 1º tri muitas vezes transitório</td></tr></table>
<div class="box cuidado"><b class="t">Decíduas</b>A <b>decídua basal</b> é onde a placenta se implanta; a capsular cobre o saco; a parietal reveste o restante da cavidade (2019 cobrou “decídua capsular é o local de implantação” como errado).</div>
<div class="box prova"><b class="t">Na prova</b>2018: “prévia pode ser diagnosticada a partir de 10 semanas” (errado); “vasa prévia = vasos abaixo do polo fetal” (incompleto); placenta de 22 semanas em paciente com cesárea anterior (imagem — prévia × acretismo). 2019: vasa prévia, circunvalada, succenturiada e decídua basal.</div>
<p class="ref muted small">Leitura: RCOG Green-top 27a (2018); SMFM Consult Series — vasa prévia; Jauniaux et al. (terminologia de placenta baixa).</p>`);

  /* ---------- 10/02 ---------- */
  C("2027-02-10", "25 min", `
<h3>Acretismo placentário (espectro da placenta acreta)</h3>
<ul>
<li>Vilosidades aderidas ou invadindo o miométrio por defeito da decídua: <b>acreta</b> (aderida), <b>increta</b> (no miométrio), <b>percreta</b> (atravessa a serosa, pode invadir bexiga).</li>
<li><b>Principal fator de risco: cesárea anterior</b> — sobretudo com <b>placenta prévia</b> anterior sobre a cicatriz. Risco com prévia: ≈ 3% (1 cesárea), 11% (2), 40% (3), 61% (4), 67% (≥ 5) — Silver 2006.</li>
<li>Outros: curetagens, miomectomia, ablação, FIV, idade, gestação em cicatriz de cesárea (precursora).</li>
<li>Os sinais podem aparecer <b>já no 1º e 2º trimestres</b> (não só no 3º — 2019 cobrou como errado).</li>
</ul>
<table><tr><th>Sinais ultrassonográficos (EW-AIP/FIGO)</th><th></th></tr>
<tr><td>Escala de cinza</td><td><b>perda da zona hipoecogênica retroplacentária</b> (clear zone) · <b>lacunas placentárias</b> numerosas e irregulares (“queijo suíço”) · afinamento do miométrio (&lt; 1 mm) · <b>interrupção da parede vesical</b> · abaulamento placentário · massa exofítica</td></tr>
<tr><td>Color</td><td><b>hipervascularização uterovesical</b> · hipervascularização subplacentária · <b>vasos em ponte</b> (placenta → miométrio → bexiga) · vasos nutridores das lacunas</td></tr></table>
<div class="box conta"><b class="t">Técnica</b>Bexiga com ≈ 200–300 mL; TA + TV; color com escala baixa; avaliar a parede vesical. RM é complementar (posterior, lateral, extensão parametrial), não substitui o ultrassom feito por examinador experiente.</div>
<div class="box prova"><b class="t">Na prova</b>2018: “principal fator de risco para acretismo é a <b>cicatriz de cesárea</b>” (correta) e “pouca associação com placenta prévia” (errado). 2019 (incorreta): “sinais só no 3º trimestre”. Corretas: prévia é fator, prévia + cesárea é fator, perda da interface hipoecogênica, lacunas e alterações da interface miométrio-bexiga.</div>
<div class="box cuidado"><b class="t">Conduta</b>Parto planejado em centro de referência, ≈ 34–35+6 semanas, com equipe multidisciplinar, reserva de sangue; em geral cesárea-histerectomia com placenta in situ.</div>
<p class="ref muted small">Leitura: Jauniaux et al., FIGO consensus guidelines on PAS (IJGO 2018/2019); Collins et al., EW-AIP (UOG 2016); Silver et al., Obstet Gynecol 2006.</p>`);

  /* ---------- 11/02 ---------- */
  C("2027-02-11", "25 min", `
<h3>Descolamento prematuro da placenta (DPP)</h3>
<ul>
<li>Diagnóstico <b>clínico</b> (dor, hipertonia, sangramento, sofrimento fetal). O ultrassom tem <b>baixa sensibilidade</b> (≈ 25–50%): <b>não ver hematoma não exclui</b> DPP (2018: “só pode ser firmado após detectar hematoma” é errado).</li>
<li>Hematoma: agudo é <b>iso/hiperecogênico</b> (pode imitar placenta espessa); fica hipo/anecoico em 1–2 semanas. Locais: retroplacentário, marginal (subcoriônico), pré-placentário.</li>
<li>O papel do ultrassom é excluir prévia, avaliar vitalidade e acompanhar hematomas em casos estáveis.</li>
<li>Graus de Grannum (maturidade placentária) <b>não</b> avaliam maturidade pulmonar (2018); calcificação precoce (grau III antes de 32–34 sem) pode associar-se a insuficiência placentária.</li>
</ul>
<h3>Líquido amniótico</h3>
<table><tr><th>Método</th><th>Técnica</th><th>Oligo</th><th>Poli</th></tr>
<tr><td><b>MBV</b> (maior bolsão vertical)</td><td>maior bolsão livre de cordão e partes fetais, transdutor perpendicular ao chão</td><td><b>&lt; 2 cm</b></td><td><b>≥ 8 cm</b> (8–11 leve · 12–15 moderado · ≥ 16 grave)</td></tr>
<tr><td><b>ILA</b></td><td>soma do maior bolsão de cada quadrante (útero dividido pela linha nigra e cicatriz umbilical)</td><td><b>≤ 5 cm</b></td><td><b>≥ 25 cm</b> (25–29,9 leve · 30–34,9 moderado · ≥ 35 grave)</td></tr></table>
<div class="box conta"><b class="t">Qual usar?</b>Para diagnosticar <b>oligo</b>, o <b>MBV</b> é preferido (SMFM/ACOG): o ILA rotula mais oligo e gera mais induções sem melhorar desfechos. Gemelares: MBV em cada saco. Percentil por IG pode ser descrito, mas os cortes fixos são os usados na decisão.</div>
<table><tr><th>Oligo-hidrâmnio — causas</th><th>Poli-hidrâmnio — causas</th></tr>
<tr><td><b>Rotura de membranas</b>; insuficiência placentária/RCF; <b>malformações urinárias</b> (agenesia, obstrução, displasia); pós-datismo; medicamentos (IECA, AINE)</td><td><b>idiopático</b> (≈ 50–60%); <b>diabetes</b>; obstrução digestiva alta (esôfago, duodeno); SNC/neuromuscular (não deglute); hidropsia, anemia, infecção; STFF (receptor); tumores (corioangioma, teratoma)</td></tr></table>
<ul>
<li>A partir de ≈ 16 semanas a <b>urina fetal</b> é o principal componente do líquido; a deglutição é a principal via de remoção.</li>
<li>Defeitos <b>abertos</b> do SNC associam-se a poli (não oligo); renais associam-se a oligo (não poli) — 2018.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2018: urina fetal é o principal componente do LA no 2º trimestre (correta); oligo com 17 semanas (ILA 3,6; MBV 2,0) → investigar <b>trato urinário</b>; imagem de placenta de 34 semanas (descolamento × normal × circunvalada). 2019: poli com 20–24 semanas → <b>atresia de esôfago</b>.</div>
<p class="ref muted small">Leitura: SMFM — líquido amniótico (2018); ACOG — oligo-hidrâmnio; Rumack/Callen — placenta.</p>`);

  /* ---------- 12/02 ---------- */
  C("2027-02-12", "25 min", `
<h3>Colo uterino e parto pré-termo — ISUOG 2022</h3>
<div class="fig"><svg viewBox="0 0 540 142" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="40" y="6" width="460" height="104" rx="6" fill="#000"/><path d="M60 30 q220 -20 420 20 l0 40 q-200 30 -420 10z" fill="#8a8a8a"/><line x1="90" y1="62" x2="440" y2="68" stroke="#e0e0e0" stroke-width="4"/><path d="M84 62h12M90 56v12M434 68h12M440 62v12" stroke="#7fd3ff" stroke-width="2.5"/><text x="90" y="22" fill="#e8e8e8" text-anchor="middle" font-weight="700">OI</text><text x="440" y="28" fill="#e8e8e8" text-anchor="middle" font-weight="700">OE</text></g><text x="265" y="132" text-anchor="middle">canal endocervical com mucosa visível; medir em linha reta OI → OE; 3 medidas, registrar a menor</text></svg></div>
<table><tr><th>Técnica (transvaginal)</th><th></th></tr>
<tr><td>Preparo</td><td><b>bexiga vazia</b></td></tr>
<tr><td>Imagem</td><td>sagital do colo inteiro, <b>mucosa endocervical visível</b>, colo ocupando ≈ 50–75% da tela, <b>paredes anterior e posterior com espessura semelhante</b></td></tr>
<tr><td>Pressão</td><td>recuar até a imagem borrar e reaplicar o mínimo (pressão excessiva alonga o colo)</td></tr>
<tr><td>Medida</td><td>OI a OE ao longo do canal; <b>3 medidas em 3–5 minutos</b>, registrar a <b>menor</b> tecnicamente adequada</td></tr>
<tr><td>Época</td><td>rastreamento universal em gestação única: <b>18–24 semanas</b> (junto ao morfológico)</td></tr></table>
<div class="box conta"><b class="t">Colo curto</b>Gestação única: <b>≤ 25 mm</b> antes de 24 semanas = colo curto (muitos protocolos usam <b>≤ 20 mm</b> para progesterona vaginal). Com parto pré-termo prévio e colo &lt; 25 mm antes de 24 sem → considerar <b>cerclagem</b>. Gemelares: colo &lt; 25 mm com 18–24 semanas associa-se a parto pré-termo.</div>
<ul>
<li><b>Afunilamento</b> (funneling): dilatação do OI com protrusão de membranas — não acrescenta muito ao comprimento residual (medir o colo fechado).</li>
<li><b>Sludge</b>: material ecogênico flutuante junto ao OI — associado a <b>infecção intra-amniótica</b> e a parto pré-termo.</li>
<li>Via TA não serve para rastreamento (bexiga cheia alonga o colo; fetal partes atrapalham); transperineal é alternativa quando a TV não é possível.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2022: cervicometria → <b>transvaginal, três medidas, considerar a menor, entre 18 e 24 semanas</b>; em gemelares (ISUOG) → colo medido com 18–24 semanas, &gt; 25 mm. 2019: imagens de <b>sludge</b> e de colo (longo × curto, OI fechado/entreaberto, afunilamento).</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines: role of ultrasound in the prediction of spontaneous preterm birth, UOG 2022;60:435-56; FMF — colo uterino.</p>`);

  /* ---------- 13/02 ---------- */
  C("2027-02-13", "20 min", `
<h3>Ultrassom intraparto — ISUOG 2018</h3>
<ul>
<li>Não substitui o exame clínico, mas é <b>mais objetivo e reprodutível</b> que o toque para posição e altura da cabeça.</li>
<li>Indicações: parada/demora da dilatação ou do expulsivo; antes de parto instrumental (confirmar posição); apresentação incerta.</li>
</ul>
<table><tr><th>Parâmetro</th><th>Como</th><th>Interpretação</th></tr>
<tr><td><b>Posição do occipital</b></td><td>TA, transverso suprapúbico: órbitas (anterior/posterior), linha média do cérebro, coluna</td><td>OP (occipitoposterior) associa-se a parto prolongado e instrumental; erro do toque em até ≈ 20–60%</td></tr>
<tr><td><b>Ângulo de progressão (AoP)</b></td><td>transperineal sagital: ângulo entre o eixo longo da sínfise púbica e a tangente da sínfise ao crânio</td><td>maior = cabeça mais baixa; <b>≥ 120°</b> associa-se a alta probabilidade de parto vaginal espontâneo</td></tr>
<tr><td><b>Distância cabeça-períneo</b></td><td>transperineal transverso, transdutor entre os grandes lábios comprimindo partes moles: pele até o osso do crânio</td><td>menor = mais baixa; <b>&lt; ≈ 35–36 mm</b> favorece parto vaginal</td></tr>
<tr><td>Direção da cabeça</td><td>ângulo do eixo da cabeça com a sínfise</td><td>“cabeça para cima” = progredindo</td></tr></table>
<div class="box cuidado"><b class="t">Bossa e moldagem</b>A bossa serossanguínea engana o toque (parece mais baixa) — o ultrassom mede o osso.</div>
<h3>Outros pontos de 3º trimestre que aparecem em casos</h3>
<ul>
<li><b>Apresentação</b>: pélvica a termo → oferecer versão cefálica externa (≈ 36–37 sem) se não houver contraindicação.</li>
<li><b>Rotura de membranas</b>: oligo sugere, mas LA normal não exclui; diagnóstico é clínico/laboratorial.</li>
<li><b>Pós-datismo</b>: vigilância a partir de 41 sem com CTG e MBV.</li>
<li><b>Banda amniótica × septo amniótico × sinéquia</b>: a sinéquia uterina (feixe de tecido coberto por âmnio e córion) não prende o feto e em geral não tem consequência; a banda amniótica adere ao feto e causa amputações.</li>
</ul>
<p class="ref muted small">Leitura: Ghi et al., ISUOG Practice Guidelines: intrapartum ultrasound, UOG 2018;52:128-39; Barbera et al. (AoP), UOG 2009.</p>`);

  /* ---------- 14/02 ---------- */
  C("2027-02-14", "15 min", `
<h3>Mapa da semana — 3º trimestre, placenta e colo</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>3º tri</td><td>32–36 sem; crescimento, apresentação, LA, placenta, ± Doppler, revisão da anatomia</td></tr>
<tr><td>PBF</td><td>5 variáveis × 2; FCF é da CTG; ≥ 3 movimentos; respiração ≥ 30 s; bolsão ≥ 2 cm; LA = crônico</td></tr>
<tr><td>Prévia</td><td>cobre o OI; inserção baixa &lt; 20 mm; TV; repetir com 32 sem</td></tr>
<tr><td>Vasa prévia</td><td>vasos fetais nas membranas sobre/perto do OI; velamentosa/bilobada; Doppler com onda fetal</td></tr>
<tr><td>Variantes</td><td>succenturiada = lobo acessório menor; circunvalada = membranas dobradas para o centro; decídua basal = implantação</td></tr>
<tr><td>Acretismo</td><td>cesárea + prévia; perda da zona hipoecogênica, lacunas, bexiga, vasos em ponte; sinais desde o 1º tri</td></tr>
<tr><td>DPP</td><td>clínico; ultrassom não exclui; hematoma agudo iso/hiperecogênico</td></tr>
<tr><td>LA</td><td>MBV &lt; 2 / ≥ 8; ILA ≤ 5 / ≥ 25; MBV para oligo; urina = principal componente</td></tr>
<tr><td>Colo</td><td>TV, bexiga vazia, mucosa visível, 3 medidas, a menor, 18–24 sem; curto ≤ 25 mm</td></tr>
<tr><td>Sludge</td><td>material ecogênico no OI → infecção, parto pré-termo</td></tr>
<tr><td>Intraparto</td><td>posição pelas órbitas/coluna; AoP ≥ 120°; distância cabeça-períneo &lt; 35–36 mm</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Medir o colo em voz alta (técnica completa), descrever uma placenta prévia com ou sem sinais de acretismo e medir o MBV e o ILA.</div>`);
})();
