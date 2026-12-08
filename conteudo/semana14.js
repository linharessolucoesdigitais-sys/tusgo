/* Título USG — resumos da semana 14 (01 a 07/03/2027): Mama 2 — lesões. Autoria: Sofia.
   Base: ACR BI-RADS Atlas 5ª ed.; Berg et al. — cistos complexos (AJR 2003) e ACRIN 6666 (JAMA 2008/2012);
   recomendações CBR/SBM/FEBRASGO de rastreamento (2023); ACR Appropriateness Criteria — derrame papilar, mama na gestação/lactação. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 01/03 ---------- */
  C("2027-03-01", "25 min", `
<h3>Cistos</h3>
<div class="fig"><svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="11"><g><rect x="8" y="2" width="124" height="90" rx="6" fill="#000"/><rect x="12" y="6" width="116" height="82" rx="4" fill="#7a7a7a"/><rect x="35" y="64" width="70" height="22" fill="#c4c4c4" opacity=".7"/><ellipse cx="70" cy="40" rx="45" ry="24" fill="#050505" stroke="#dcdcdc" stroke-width="2"/></g><g><rect x="140" y="2" width="122" height="90" rx="6" fill="#000"/><rect x="144" y="6" width="114" height="82" rx="4" fill="#7a7a7a"/><ellipse cx="200" cy="40" rx="45" ry="24" fill="#4a4a4a" stroke="#dcdcdc" stroke-width="2"/><path d="M158 48 h84 v4 q-42 20 -84 0z" fill="#a8a8a8"/></g><g><rect x="270" y="2" width="118" height="90" rx="6" fill="#000"/><rect x="274" y="6" width="110" height="82" rx="4" fill="#7a7a7a"/><g fill="#050505" stroke="#dcdcdc"><circle cx="315" cy="34" r="8"/><circle cx="332" cy="38" r="7"/><circle cx="322" cy="50" r="7"/><circle cx="340" cy="52" r="6"/></g></g><g><rect x="396" y="2" width="134" height="90" rx="6" fill="#000"/><rect x="400" y="6" width="126" height="82" rx="4" fill="#7a7a7a"/><ellipse cx="460" cy="40" rx="48" ry="26" fill="#050505" stroke="#dcdcdc" stroke-width="5"/><path d="M445 26 q20 -4 22 14 q-12 10 -24 0z" fill="#a8a8a8"/></g><g text-anchor="middle" font-weight="700"><text x="70" y="108">simples (2)</text><text x="200" y="108">complicado (2–3)</text><text x="328" y="108">microcistos (3)</text><text x="460" y="108">complexo (4)</text></g></svg></div>
<table><tr><th>Tipo</th><th>Ultrassom</th><th>BI-RADS</th></tr>
<tr><td><b>Simples</b></td><td>anecoico, circunscrito, parede fina, <b>reforço posterior</b></td><td>2</td></tr>
<tr><td><b>Complicado</b></td><td>ecos internos homogêneos de baixa amplitude ou nível líquido-debris; <b>sem</b> componente sólido, <b>sem</b> parede espessa, <b>sem</b> fluxo</td><td>2 (múltiplos, bilaterais) · 3 (isolado)</td></tr>
<tr><td><b>Microcistos agrupados</b></td><td>cistos &lt; 2–3 mm com septos finos (&lt; 0,5 mm), sem sólido</td><td>3 (2 se metaplasia apócrina típica)</td></tr>
<tr><td><b>Massa complexa cística e sólida</b></td><td><b>parede ou septo espesso (≥ 0,5 mm)</b>, massa intracística, predomínio sólido com áreas císticas</td><td><b>4</b> — biópsia do componente sólido</td></tr></table>
<h3>Fibroadenoma e tumor filoides</h3>
<ul>
<li><b>Fibroadenoma</b>: tumor sólido benigno mais comum em mulheres jovens; <b>oval, paralelo, circunscrito, hipoecoico</b>, às vezes com septos ecogênicos finos; pode calcificar (pipoca) após a menopausa. Juvenil/gigante em adolescentes.</li>
<li><b>Tumor filoides</b>: mulheres ≈ 40–50 anos, <b>crescimento rápido</b>, maior (&gt; 3 cm), lobulado, com <b>fendas/espaços císticos</b> internos → <b>exérese com margem</b> (benigno, borderline ou maligno).</li>
</ul>
<div class="box cuidado"><b class="t">Quando não é BI-RADS 3</b>Massa sólida “de aspecto fibroadenomatoso”, mas palpável e crescendo rapidamente, ou em mulher mais velha sem estabilidade documentada: pesar biópsia.</div>
<div class="box prova"><b class="t">Na prova (2018)</b>“Fibroadenomas são virtualmente sempre hipoecoicos e usualmente nitidamente marginados” — afirmação usada como verdadeira na questão de V/F.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed.; Berg et al., AJR 2003;180:1271-6 (cistos complicados e microcistos).</p>`);

  /* ---------- 02/03 ---------- */
  C("2027-03-02", "25 min", `
<h3>Carcinomas da mama</h3>
<table><tr><th>Tipo</th><th>Aspecto típico</th></tr>
<tr><td><b>Ductal invasivo (tipo não especial)</b> — ≈ 75–80%</td><td>massa <b>irregular, espiculada ou angulada, não paralela</b>, hipoecoica, com <b>sombra</b> e halo ecogênico; calcificações; extensão ductal</td></tr>
<tr><td><b>Lobular invasivo</b> — ≈ 10%</td><td><b>sutil</b>: área de sombra mal definida ou distorção sem massa; frequentemente <b>multicêntrico e bilateral</b>; pode ser oculto à mamografia — RM ajuda no estadiamento</td></tr>
<tr><td>Mucinoso, “medular”, papilífero</td><td>podem parecer <b>circunscritos</b>, com <b>reforço posterior</b> (armadilha)</td></tr>
<tr><td><b>Triplo-negativo</b>/alto grau</td><td>com frequência oval/redondo, margens parcialmente circunscritas, reforço posterior; crescimento rápido (câncer de intervalo)</td></tr>
<tr><td><b>Carcinoma ductal in situ</b></td><td>principal achado na mamografia: <b>microcalcificações</b>; ao ultrassom: ductos dilatados com material, massa hipoecoica com calcificações</td></tr>
<tr><td><b>Carcinoma inflamatório</b></td><td><b>espessamento cutâneo, edema</b>, linfáticos dilatados, mama aumentada; massa pode não ser vista; não melhora com antibiótico → biópsia (inclusive de pele)</td></tr>
<tr><td>Metástases / linfoma</td><td>massas circunscritas, hipoecoicas, múltiplas; contexto clínico</td></tr></table>
<div class="box conta"><b class="t">Por que o “benigno-parecido” engana</b>Tumores de crescimento rápido e muito celulares (alto grau, triplo-negativo, mucinoso) têm pouca desmoplasia: margens mais lisas e reforço. Avaliar <b>toda</b> a margem: um trecho angulado ou microlobulado já leva a 4.</div>
<div class="box cuidado"><b class="t">Mama masculina</b>Câncer no homem é em geral <b>excêntrico ao mamilo</b>, irregular; a ginecomastia é <b>central, retroareolar</b>.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed.; Rumack — mama (carcinomas e armadilhas).</p>`);

  /* ---------- 03/03 ---------- */
  C("2027-03-03", "20 min", `
<h3>Mama densa e rastreamento complementar</h3>
<ul>
<li>Densidade mamográfica (BI-RADS): <b>a</b> adiposa · <b>b</b> fibroglandular esparsa · <b>c</b> heterogeneamente densa · <b>d</b> extremamente densa. As categorias c e d são “mama densa”.</li>
<li>Mama densa: <b>reduz a sensibilidade</b> da mamografia (efeito máscara) e é <b>fator de risco independente</b> (risco ≈ 1,5–2× maior na d que na média).</li>
<li><b>Ultrassom complementar</b>: acrescenta ≈ <b>2–4 cânceres por 1.000</b> exames (ACRIN 6666: ≈ 4/1.000 em alto risco), em geral invasivos, pequenos e com axila negativa — ao custo de mais falso-positivos (biópsias com VPP ≈ 7–10%).</li>
<li><b>RM</b>: método suplementar mais sensível — indicada para <b>alto risco</b> (risco vitalício ≥ 20%, BRCA, radioterapia torácica antes dos 30 anos); cada vez mais considerada para densidade extrema.</li>
<li>Outros: mamografia com contraste, tomossíntese (reduz recall e aumenta detecção), ultrassom automatizado (ABUS).</li>
</ul>
<table><tr><th>Rastreamento no Brasil (CBR/SBM/FEBRASGO 2023)</th><th></th></tr>
<tr><td>Risco habitual</td><td>mamografia <b>anual a partir dos 40 anos</b> (até ≈ 74 anos ou conforme expectativa de vida)</td></tr>
<tr><td>Mama densa</td><td>considerar ultrassom complementar (ou RM, conforme risco e disponibilidade)</td></tr>
<tr><td>Alto risco</td><td>RM anual + mamografia, em geral a partir dos 25–30 anos</td></tr></table>
<div class="box cuidado"><b class="t">Ministério da Saúde × sociedades</b>O SUS historicamente priorizou mamografia bienal de 50 a 69 anos; as sociedades médicas recomendam anual a partir dos 40. Na prova, leia qual referência a questão pede.</div>
<p class="ref muted small">Leitura: Berg et al., ACRIN 6666 (JAMA 2008;299:2151-63; 2012); Urban et al., recomendações CBR/SBM/FEBRASGO (Radiol Bras 2023).</p>`);

  /* ---------- 04/03 ---------- */
  C("2027-03-04", "20 min", `
<h3>Mastite, abscesso e galactocele</h3>
<table><tr><th>Quadro</th><th>Ultrassom e conduta</th></tr>
<tr><td><b>Mastite puerperal</b></td><td>(S. aureus) espessamento e edema do tecido, hiperecogenicidade da gordura, hiperemia; sem coleção → antibiótico, manter amamentação/esvaziamento</td></tr>
<tr><td><b>Abscesso</b></td><td>coleção hipoecoica/complexa com debris, parede espessa e irregular, <b>hiperemia periférica sem fluxo central</b>; conduta: <b>punção aspirativa ou drenagem guiada por ultrassom</b> + antibiótico (cirurgia se refratário)</td></tr>
<tr><td>Mastite periductal / abscesso subareolar</td><td>não puerperal, fumantes; fístula periareolar recorrente (Zuska)</td></tr>
<tr><td><b>Mastite granulomatosa idiopática</b></td><td>mulheres jovens com filhos; múltiplas coleções/trajetos hipoecoicos tubulares, fístulas; <b>imita carcinoma</b> → biópsia para confirmar</td></tr>
<tr><td><b>Galactocele</b></td><td>na lactação ou após; conteúdo variável: cístico, complexo, <b>nível gordura-líquido</b>, ecogênico; punção com material leitoso (diagnóstica e terapêutica)</td></tr></table>
<div class="box cuidado"><b class="t">Mastite que não melhora</b>Quadro “inflamatório” sem resposta a antibiótico em 1–2 semanas, sobretudo fora da lactação: excluir <b>carcinoma inflamatório</b> (biópsia).</div>
<p class="ref muted small">Leitura: ACR Appropriateness Criteria — breast pain / breast imaging of pregnant and lactating women; Rumack — doenças inflamatórias da mama.</p>`);

  /* ---------- 05/03 ---------- */
  C("2027-03-05", "20 min", `
<h3>Gestação e lactação</h3>
<ul>
<li><b>Ultrassom é o primeiro exame</b> para massa palpável na gestante e na lactante (&lt; 30 anos); mamografia pode ser feita com proteção quando necessária (dose fetal desprezível).</li>
<li>Mama gravídica/lactante: parênquima aumentado e hipoecoico, ductos dilatados, hipervascularização.</li>
<li>Massa palpável persistente (&gt; 2–4 semanas) na gestação deve ser investigada — <b>câncer associado à gestação</b> é diagnosticado tardiamente; biópsia é segura.</li>
<li>Lesões próprias: <b>adenoma da lactação</b> (oval, circunscrito, pode crescer rápido), galactocele, fibroadenoma que cresce com hormônios, abscesso puerperal.</li>
</ul>
<h3>Infância e adolescência</h3>
<ul>
<li><b>Botão mamário</b> (telarca): tecido retroareolar hipoecoico em disco/estrela — <b>nunca biopsiar</b> (pode impedir o desenvolvimento da mama).</li>
<li>Recém-nascido: aumento transitório por hormônios maternos. Telarca precoce isolada: ver semana 7.</li>
<li>Massas na adolescente: fibroadenoma (juvenil), cistos; câncer é raríssimo.</li>
</ul>
<h3>Ginecomastia × câncer no homem</h3>
<table><tr><th>Ginecomastia</th><th>Câncer masculino</th></tr>
<tr><td>tecido hipoecoico <b>retroareolar central</b>, em leque/nodular (inicial) ou dendrítico (crônico), muitas vezes bilateral; causas: puberdade, senilidade, fármacos (espironolactona, anabolizantes), hepatopatia, tumores produtores de hormônio</td><td>massa <b>excêntrica ao mamilo</b>, irregular, unilateral; idoso; BRCA2</td></tr></table>
<div class="box conta"><b class="t">Pseudoginecomastia</b>Aumento por gordura (obesidade), sem tecido glandular retroareolar.</div>
<p class="ref muted small">Leitura: ACR Appropriateness Criteria — pregnant and lactating women; evaluation of the symptomatic male breast.</p>`);

  /* ---------- 06/03 ---------- */
  C("2027-03-06", "20 min", `
<h3>Derrame papilar e papiloma</h3>
<table><tr><th>Fisiológico</th><th>Patológico (investigar)</th></tr>
<tr><td>bilateral, <b>múltiplos ductos</b>, à expressão, leitoso/esverdeado/amarelado</td><td><b>espontâneo, unilateral, ducto único</b>, sanguinolento ou seroso (cristalino)</td></tr></table>
<ul>
<li>Causa mais frequente de derrame <b>sanguinolento unilateral</b>: <b>papiloma intraductal</b> (mais que carcinoma).</li>
<li>Ultrassom: ducto dilatado retroareolar com <b>massa intraductal</b> sólida, muitas vezes com <b>pedículo vascular</b> ao Doppler; ou massa intracística.</li>
<li>Investigação: mamografia + ultrassom; se negativos, RM (ou ductografia). Galactorreia bilateral → prolactina/medicamentos.</li>
<li>Papiloma com atipia, múltiplos (papilomatose periférica) ou sintomático → exérese; papiloma sem atipia na core: conduta individualizada.</li>
</ul>
<h3>Lesões de risco (B3 / alto risco)</h3>
<table><tr><th>Lesão</th><th>Comentário</th></tr>
<tr><td>Hiperplasia ductal atípica</td><td>risco de “upgrade” para carcinoma na cirurgia → exérese</td></tr>
<tr><td>Neoplasia lobular (HLA, CLIS)</td><td>marcador de risco bilateral; exérese se discordante ou pleomórfico</td></tr>
<tr><td>Cicatriz radial / lesão esclerosante complexa</td><td>distorção arquitetural com centro radiotransparente — imita carcinoma</td></tr>
<tr><td>Atipia epitelial plana</td><td>associada a calcificações</td></tr>
<tr><td>Papiloma com atipia</td><td>exérese</td></tr></table>
<div class="box conta"><b class="t">Concordância radiopatológica</b>Após toda biópsia: o resultado explica a imagem? Benigno <b>discordante</b> (ex.: “fibrose” numa lesão BI-RADS 5) → nova biópsia ou exérese.</div>
<div class="box prova"><b class="t">Na prova (2018)</b>“Etiologia mais frequente de fluxo papilar sanguinolento unilateral numa paciente de 46 anos” → <b>papiloma intraductal</b>.</div>
<p class="ref muted small">Leitura: ACR Appropriateness Criteria — evaluation of nipple discharge; consenso de lesões B3 (2018).</p>`);

  /* ---------- 07/03 ---------- */
  C("2027-03-07", "15 min", `
<h3>Mapa da semana — mama 2</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>Cisto simples</td><td>anecoico, parede fina, reforço → 2</td></tr>
<tr><td>Complicado</td><td>ecos homogêneos, sem sólido/fluxo → 2 (múltiplos) ou 3 (isolado)</td></tr>
<tr><td>Complexo</td><td>parede/septo ≥ 0,5 mm ou massa intracística → 4</td></tr>
<tr><td>Fibroadenoma</td><td>oval, paralelo, circunscrito, hipoecoico → 3</td></tr>
<tr><td>Filoides</td><td>40–50 anos, grande, rápido, fendas císticas → exérese</td></tr>
<tr><td>Ductal</td><td>irregular, espiculado, não paralelo, sombra</td></tr>
<tr><td>Lobular</td><td>sutil, distorção, multicêntrico, bilateral, RM</td></tr>
<tr><td>Armadilha</td><td>alto grau/mucinoso/triplo-negativo circunscritos com reforço</td></tr>
<tr><td>Mama densa</td><td>c/d; US + 2–4/1.000; RM para alto risco</td></tr>
<tr><td>Abscesso</td><td>coleção com hiperemia periférica → punção/drenagem guiada</td></tr>
<tr><td>Granulomatosa</td><td>jovem, trajetos hipoecoicos, imita câncer → biópsia</td></tr>
<tr><td>Gestação</td><td>US primeiro; massa persistente = investigar</td></tr>
<tr><td>Botão mamário</td><td>nunca biopsiar</td></tr>
<tr><td>Ginecomastia</td><td>central retroareolar × câncer excêntrico</td></tr>
<tr><td>Derrame</td><td>sanguinolento unilateral ducto único → papiloma</td></tr>
<tr><td>B3</td><td>HDA, neoplasia lobular, cicatriz radial, papiloma atípico</td></tr></table>`);
})();
