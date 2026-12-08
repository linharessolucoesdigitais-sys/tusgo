/* Título USG — resumos da semana 8 (18 a 24/01/2027): primeiro trimestre. Autoria: Sofia.
   Base: SRU — Doubilet et al., NEJM 2013 (falha precoce); ACOG CO 700 (2017, datação); ISUOG 11–14 semanas (2023);
   ISUOG gemelar (2016; atualização 2025); FMF (Nicolaides); ESHRE/literatura de ectópica e PUL. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 18/01 ---------- */
  C("2027-01-18", "20 min", `
<h3>A sequência normal (via transvaginal)</h3>
<div class="fig"><svg viewBox="0 0 540 132" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="8" y="4" width="124" height="98" rx="6" fill="#000"/><ellipse cx="70" cy="55" rx="55" ry="40" fill="#7a7a7a"/><circle cx="70" cy="55" r="10" fill="#050505" stroke="#dcdcdc" stroke-width="3"/></g><text x="70" y="116" text-anchor="middle" font-weight="700">≈ 5 sem</text><text x="70" y="130" text-anchor="middle">saco gestacional</text><g><rect x="138" y="4" width="124" height="98" rx="6" fill="#000"/><ellipse cx="200" cy="55" rx="55" ry="40" fill="#7a7a7a"/><circle cx="200" cy="55" r="18" fill="#050505" stroke="#dcdcdc" stroke-width="3"/><circle cx="194" cy="52" r="5" fill="none" stroke="#f0f0f0" stroke-width="2"/></g><text x="200" y="116" text-anchor="middle" font-weight="700">≈ 5,5 sem</text><text x="200" y="130" text-anchor="middle">vesícula vitelina</text><g><rect x="268" y="4" width="124" height="98" rx="6" fill="#000"/><ellipse cx="330" cy="55" rx="55" ry="40" fill="#7a7a7a"/><circle cx="330" cy="55" r="24" fill="#050505" stroke="#dcdcdc" stroke-width="3"/><circle cx="320" cy="48" r="5" fill="none" stroke="#f0f0f0" stroke-width="2"/><rect x="330" y="55" width="12" height="5" rx="2" fill="#f0f0f0"/></g><text x="330" y="116" text-anchor="middle" font-weight="700">≈ 6 sem</text><text x="330" y="130" text-anchor="middle">embrião com BCF</text><g><rect x="400" y="4" width="130" height="98" rx="6" fill="#000"/><ellipse cx="465" cy="55" rx="60" ry="42" fill="#7a7a7a"/><circle cx="465" cy="55" r="32" fill="#050505" stroke="#dcdcdc" stroke-width="3"/><path d="M445 60 q20 -22 40 -4 q-8 14 -40 4z" fill="#f0f0f0"/><circle cx="452" cy="40" r="4" fill="none" stroke="#f0f0f0" stroke-width="2"/></g><text x="465" y="116" text-anchor="middle" font-weight="700">7–8 sem</text><text x="465" y="130" text-anchor="middle">CCN, âmnio</text></svg></div>
<ul>
<li><b>Saco gestacional intrauterino</b>: excêntrico na decídua (sinal intradecidual) e/ou sinal do <b>duplo anel decidual</b>; o “pseudossaco” da ectópica é central e sem anel duplo.</li>
<li>A <b>vesícula vitelina</b> é a primeira estrutura que confirma gestação intrauterina; fica <b>fora do âmnio, na cavidade celômica</b>.</li>
<li>Medir o saco: <b>diâmetro médio (DMSG)</b> = média dos 3 diâmetros internos.</li>
<li>BCF: usar <b>modo M</b> (evitar Doppler pulsado no embrião, ALARA).</li>
</ul>

<h3>Datação</h3>
<div class="box conta"><b class="t">Regra (ACOG CO 700)</b>A datação mais precisa é pelo <b>CCN no 1º trimestre</b> (até 84 mm / 13+6). Mudar a DPP da DUM se a diferença for <b>&gt; 5 dias até 8+6 semanas</b> ou <b>&gt; 7 dias entre 9+0 e 13+6</b>. Depois de datada pelo 1º trimestre, a IG não se muda mais.</div>
<ul>
<li>CCN: corte sagital mediano, embrião em posição neutra (sem flexão nem hiperextensão), do vértice ao fim do tronco, sem incluir o saco vitelino nem membros.</li>
<li><b>Gemelares espontâneos</b>: datar pelo <b>maior CCN</b> (ISUOG). Gestação por FIV: pela data da transferência.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2019: “diferença ≥ 7 dias entre DUM e ultrassom deve alterar a IG entre 10 e 14 semanas” e “considerar o CCN do maior feto nos gemelares”. 2022: gemelar espontâneo → <b>maior CCN</b> (ISUOG). 2019: “vesícula vitelina, âmnio e cavidade celômica” na imagem de gestação inicial.</div>
<p class="ref muted small">Leitura: ACOG Committee Opinion 700 (2017); ISUOG — gestação gemelar; Rumack (1º trimestre).</p>`);

  /* ---------- 19/01 ---------- */
  C("2027-01-19", "20 min", `
<h3>Critérios de falha da gestação (SRU — Doubilet, NEJM 2013)</h3>
<table><tr><th>DIAGNÓSTICOS de falha</th><th>SUSPEITOS (repetir em 7–10 dias)</th></tr>
<tr><td><ul>
<li><b>CCN ≥ 7 mm sem BCF</b></li>
<li><b>DMSG ≥ 25 mm sem embrião</b> (com ou sem vesícula)</li>
<li>Ausência de embrião com BCF <b>≥ 2 semanas</b> após exame com saco <b>sem</b> vesícula</li>
<li>Ausência de embrião com BCF <b>≥ 11 dias</b> após exame com saco <b>com</b> vesícula</li></ul></td>
<td><ul>
<li>CCN &lt; 7 mm sem BCF</li>
<li>DMSG 16–24 mm sem embrião</li>
<li>Sem embrião com BCF 7–13 dias após saco sem vesícula, ou 7–10 dias após saco com vesícula</li>
<li>Sem embrião ≥ 6 semanas após a DUM</li>
<li><b>Âmnio vazio</b> (âmnio visível sem embrião)</li>
<li><b>Vesícula vitelina aumentada (&gt; 7 mm)</b></li>
<li>Saco pequeno para o embrião (DMSG − CCN &lt; 5 mm)</li></ul></td></tr></table>
<div class="box prova"><b class="t">Na prova (2022)</b>Correta: <b>DMSG ≥ 25 mm sem embrião, com ou sem vesícula vitelina</b>. Erradas: 18 mm; CCN de 5 mm sem BCF; 6 dias após saco com vesícula; ausência de vesícula isolada.</div>
<div class="box cuidado"><b class="t">Por que critérios tão rígidos?</b>Para <b>nunca</b> interromper uma gestação viável desejada. Na dúvida: repetir o exame.</div>

<h3>Sangramento no 1º trimestre</h3>
<table><tr><th>Quadro</th><th>Ultrassom</th></tr>
<tr><td>Ameaça de abortamento</td><td>embrião vivo, colo fechado; pode haver hematoma</td></tr>
<tr><td><b>Hematoma subcoriônico</b></td><td>coleção em crescente, hipo/anecoica ou heterogênea, entre córion e decídua; pior prognóstico se grande</td></tr>
<tr><td>Abortamento em curso</td><td>saco baixo, no canal cervical, deformado, sem BCF</td></tr>
<tr><td>Abortamento incompleto / restos</td><td>material ecogênico heterogêneo na cavidade, <b>com fluxo</b> em contato com o miométrio</td></tr>
<tr><td>Abortamento completo</td><td>cavidade vazia, endométrio fino — confirmar com histórico de saco intrauterino prévio (senão, é PUL)</td></tr></table>
<div class="box prova"><b class="t">Na prova (2018)</b>Atraso de 7 dias, sangramento, β-hCG de 850, útero vazio com endométrio de 12 mm e pouco líquido livre: com β-hCG baixo, <b>não se fecha o diagnóstico</b> — é <b>gestação de localização desconhecida</b>: controle clínico, laboratorial e ultrassonográfico seriado.</div>
<p class="ref muted small">Leitura: Doubilet et al., NEJM 2013;369:1443-51.</p>`);

  /* ---------- 20/01 ---------- */
  C("2027-01-20", "20 min", `
<h3>Gestação de localização desconhecida (PUL)</h3>
<p>β-hCG positivo sem gestação vista dentro ou fora do útero. Pode ser: gestação intrauterina muito inicial, abortamento completo ou ectópica não visualizada.</p>
<ul>
<li>β-hCG seriado em 48 h: aumento adequado (≈ ≥ 35–50%) sugere gestação evolutiva; queda importante sugere falha; platô/aumento lento sugere ectópica.</li>
<li><b>Zona discriminatória</b> (≈ 1.500–3.500 mUI/mL): acima dela, a gestação intrauterina costuma ser vista; usar com cautela (gemelares, miomas).</li>
</ul>

<h3>Gestação ectópica</h3>
<table><tr><th>Local</th><th>Pistas</th></tr>
<tr><td><b>Tubária (≈ 95%)</b> — mais comum na <b>ampola</b></td><td><b>massa anexial separada do ovário</b> (anel tubário/“bagel”), saco com vesícula/embrião em 10–20%, hemoperitônio; útero vazio ± pseudossaco central</td></tr>
<tr><td>Intersticial (cornual)</td><td>saco excêntrico na porção intramural, <b>manto miométrio fino (&lt; 5 mm)</b>, <b>sinal da linha intersticial</b>; rotura tardia e grave</td></tr>
<tr><td>Cervical</td><td>saco no colo com trofoblasto vascularizado, orifício interno fechado; não “desliza” com a pressão (no abortamento em curso, o saco desliza)</td></tr>
<tr><td><b>Cicatriz de cesárea</b></td><td>saco na parede anterior do istmo, sobre a cicatriz; <b>cavidade e canal vazios</b>; miométrio fino entre saco e bexiga; risco de rotura e acretismo</td></tr>
<tr><td>Ovariana</td><td>dentro do ovário (difícil diferenciar de corpo lúteo)</td></tr>
<tr><td>Heterotópica</td><td>tópica + ectópica simultâneas; mais em <b>reprodução assistida</b></td></tr></table>
<div class="fig"><svg viewBox="0 0 520 112" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="50" y="4" width="440" height="86" rx="6" fill="#000"/><ellipse cx="130" cy="48" rx="60" ry="36" fill="#7a7a7a"/><rect x="95" y="45" width="70" height="6" fill="#d6d6d6"/><ellipse cx="300" cy="52" rx="40" ry="26" fill="#9a9a9a"/><circle cx="292" cy="50" r="12" fill="#5a5a5a"/><circle cx="430" cy="46" r="18" fill="#6a6a6a"/><circle cx="430" cy="46" r="7" fill="#050505"/><circle cx="430" cy="46" r="19" fill="none" stroke="#e5322d" stroke-width="4"/></g><text x="130" y="106" text-anchor="middle">útero vazio</text><text x="295" y="106" text-anchor="middle">ovário + corpo lúteo</text><text x="440" y="106" text-anchor="middle" fill="#b3261e" font-weight="700">anel tubário separado</text></svg></div>
<div class="box prova"><b class="t">Na prova (2018)</b>“Prenhez ectópica está localizada preferencialmente na” → <b>porção ampular da tuba</b>.</div>
<div class="box cuidado"><b class="t">Corpo lúteo × anel tubário</b>Ambos podem ter “anel de fogo”. O corpo lúteo está <b>dentro</b> do ovário e se move com ele; o anel tubário está <b>separado</b> do ovário (pressione e veja se deslizam separados).</div>
<p class="ref muted small">Leitura: ESHRE — terminologia de gestação inicial; Rumack (ectópica); literatura de gestação em cicatriz de cesárea.</p>`);

  /* ---------- 21/01 ---------- */
  C("2027-01-21", "15 min", `
<h3>Doença trofoblástica gestacional</h3>
<table><tr><th></th><th>Mola completa</th><th>Mola parcial</th></tr>
<tr><td>Cariótipo</td><td>46,XX (ou XY), <b>só paterno</b> (androgenético)</td><td><b>triploide</b> (69,XXY/XXX)</td></tr>
<tr><td>Feto</td><td><b>ausente</b></td><td>presente, geralmente com anomalias/RCF</td></tr>
<tr><td>Ultrassom</td><td>massa ecogênica com múltiplos cistos (“flocos de neve”, “cacho de uva”), sem embrião; no 1º trimestre inicial pode parecer só massa polipoide/“aborto retido”</td><td>placenta espessa com espaços císticos focais; saco deformado</td></tr>
<tr><td>β-hCG</td><td><b>muito elevado</b></td><td>normal ou pouco elevado</td></tr>
<tr><td>Ovários</td><td><b>cistos tecaluteínicos</b> bilaterais</td><td>raros</td></tr>
<tr><td>Risco de neoplasia</td><td>maior (≈ 15–20%)</td><td>menor (≈ 1–5%)</td></tr></table>
<ul>
<li><b>Neoplasia trofoblástica</b> (mola invasiva, coriocarcinoma): lesão miometrial heterogênea, <b>muito vascularizada</b>, com β-hCG que não cai ou volta a subir após esvaziamento.</li>
<li>Diferencial pós-abortamento com sangramento: <b>restos ovulares</b> (β-hCG baixo e caindo) × mola invasiva × malformação arteriovenosa.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2022)</b>Imagem de rotina com padrão de mola (pedia mola parcial × completa) e caso de sangramento 30 dias após abortamento com β-hCG de 230 (diferencial restos × mola invasiva × fístula AV). Confira o gabarito oficial.</div>

<h3>Corionicidade no 1º trimestre (base para a semana 12)</h3>
<ul>
<li>Melhor momento: <b>até 13+6 semanas</b>.</li>
<li><b>Sinal do lambda (twin peak)</b> = <b>dicoriônica</b>. <b>Sinal do T</b> = <b>monocoriônica</b>.</li>
<li>Antes de 10 semanas: <b>dois sacos</b> = dicoriônica; um saco com dois embriões = monocoriônica (contar âmnios e vesículas).</li>
<li>Divisão do zigoto: até 3 dias → DC/DA; <b>4–8 dias → MC/DA</b>; 8–12 dias → MC/MA; &gt; 12 dias → siameses.</li>
</ul>
<div class="box cuidado"><b class="t">Na prova (2018 e 2019)</b>Lambda define <b>dicoriônica</b> — dizer que define monocoriônica é erro clássico.</div>
<p class="ref muted small">Leitura: FIGO/literatura de doença trofoblástica; ISUOG — gestação gemelar (2016; atualização 2025).</p>`);

  /* ---------- 22/01 ---------- */
  C("2027-01-22", "25 min", `
<h3>Exame de 11–14 semanas (ISUOG 2023)</h3>
<p>Janela: <b>CCN 45–84 mm</b> (≈ 11+0 a 13+6). Objetivos: confirmar vitalidade, datar, número de fetos e corionicidade, <b>anatomia precoce</b>, marcadores de aneuploidia e rastreamento de pré-eclâmpsia.</p>

<h3>Translucência nucal (TN) — técnica FMF/ISUOG</h3>
<ol>
<li>Corte <b>sagital mediano</b> (ponta do nariz, palato retangular, diencéfalo; sem o processo zigomático).</li>
<li>Feto em <b>posição neutra</b> (nem flexão nem extensão).</li>
<li>Ampliar: <b>só a cabeça e a parte superior do tórax</b> na tela (não o corpo inteiro).</li>
<li>Distinguir a pele fetal do <b>âmnio</b>.</li>
<li>Cursores <b>na borda interna</b> das linhas (on-to-on), na <b>maior espessura</b>; várias medidas, registrar a maior.</li>
<li>Cordão ao redor do pescoço: medir acima e abaixo e usar a média.</li>
</ol>
<div class="box conta"><b class="t">TN ≥ 3,5 mm</b>(≈ percentil 99): oferecer diagnóstico invasivo/genético e <b>ecocardiograma fetal</b>, independentemente do risco calculado — associa-se a aneuploidias, cardiopatias, síndromes genéticas.</div>
<div class="box prova"><b class="t">Na prova (2019)</b>TN — incorreta: “todo o corpo fetal deve estar visível na tela”. Corretas: CCN 45–84 mm, posição neutra, linha média e “discrepância acentuada de TN em MC/DA pode indicar transfusão feto-fetal”.</div>

<h3>Marcadores adicionais</h3>
<table><tr><th>Marcador</th><th>Técnica</th><th>Alterado</th></tr>
<tr><td><b>Osso nasal</b></td><td>sagital mediano, transdutor paralelo ao nariz; 3 linhas: pele, ponta do nariz e osso (mais ecogênico que a pele)</td><td>ausente ou hipoplásico</td></tr>
<tr><td><b>Ducto venoso</b></td><td>sagital, zoom, gate 0,5–1 mm, ângulo &lt; 30°, filtro baixo, varredura rápida</td><td><b>onda a reversa</b> (ou IP aumentado)</td></tr>
<tr><td><b>Regurgitação tricúspide</b></td><td>4 câmaras apical, gate na valva, ângulo &lt; 30°</td><td>jato &gt; 60 cm/s por ≥ metade da sístole</td></tr>
<tr><td>Frequência cardíaca</td><td>modo M</td><td>T13: taquicardia; T18/triploidia: bradicardia</td></tr></table>

<h3>Anatomia no 1º trimestre</h3>
<ul>
<li>Calota ossificada (acrania/anencefalia), plexos coroides, <b>translucência intracraniana</b> (4º ventrículo — ausente na espinha bífida aberta).</li>
<li>Coração (4 câmaras com color), estômago, bexiga (<b>megabexiga ≥ 7 mm</b>), parede abdominal (herniação fisiológica resolve até ≈ 12 semanas/CCN 45 mm), membros e mãos.</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2019: imagem de DV com onda a — avaliar se o vaso é mesmo o DV e se está alterado; 2018: perfil fetal de 13+3 semanas com TN 2,3 mm (osso nasal e fossa posterior).</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines (updated): performance of 11–14-week ultrasound scan, UOG 2023;61:127-43; FMF — curso de 11–13 semanas.</p>`);

  /* ---------- 23/01 ---------- */
  C("2027-01-23", "20 min", `
<h3>Rastreamento combinado (FMF)</h3>
<p>Risco a priori (<b>idade materna</b> e IG) × razões de verossimilhança de <b>TN</b> + <b>β-hCG livre</b> + <b>PAPP-A</b> (± osso nasal, DV, tricúspide).</p>
<table><tr><th>Aneuploidia</th><th>β-hCG livre</th><th>PAPP-A</th><th>Outros achados</th></tr>
<tr><td><b>T21</b></td><td>↑ (≈ 2 MoM)</td><td>↓ (≈ 0,5 MoM)</td><td>TN ↑, osso nasal ausente, DV onda a reversa, RT</td></tr>
<tr><td><b>T18</b></td><td>↓↓</td><td>↓↓</td><td>TN ↑, RCF precoce, bradicardia, onfalocele, mão fechada</td></tr>
<tr><td><b>T13</b></td><td>↓</td><td>↓↓</td><td>holoprosencefalia, megabexiga, taquicardia, onfalocele</td></tr>
<tr><td>Turner (45,X)</td><td>normal</td><td>↓</td><td>higroma cístico/TN muito aumentada, hidropsia</td></tr></table>
<div class="box conta"><b class="t">Desempenho aproximado</b>Teste combinado: detecção de <b>≈ 90% da T21</b> com 5% de falso-positivo; com osso nasal, DV e tricúspide, ≈ 93–96% com ≈ 2,5–3%.</div>

<h3>DNA fetal livre (cfDNA / NIPT)</h3>
<ul>
<li>Detecção da T21 ≈ <b>99%</b> com falso-positivo ≈ <b>0,1%</b>; um pouco menor para T18 e T13.</li>
<li>É <b>rastreamento</b>, não diagnóstico: resultado de alto risco deve ser confirmado por <b>biópsia de vilo (≥ 11 sem) ou amniocentese (≥ 15 sem)</b>.</li>
<li>Pode falhar (fração fetal baixa — obesidade, idade gestacional precoce) e não substitui o ultrassom de 11–14 semanas (anomalias estruturais, TN ≥ 3,5 mm).</li>
</ul>
<h3>Estratégia contingencial (FMF)</h3>
<table><tr><th>Risco combinado</th><th>Conduta</th></tr>
<tr><td>≥ 1:100</td><td>oferecer diagnóstico invasivo (ou cfDNA)</td></tr>
<tr><td>1:101 a 1:2.500</td><td>oferecer cfDNA</td></tr>
<tr><td>&lt; 1:2.500</td><td>baixo risco, sem testes adicionais</td></tr></table>
<div class="box prova"><b class="t">Na prova</b>2019: cardiopatia mais associada à T21 = <b>defeito do septo atrioventricular (canal AV)</b>. 2019: caso com TN 1,1 mm, osso nasal presente e DV com onda a — interpretar o traçado (vaso certo? onda a reversa?). 2022: síndrome de Meckel-Gruber (encefalocele, rins policísticos, polidactilia) × T13.</div>
<p class="ref muted small">Leitura: FMF (fetalmedicine.org) — rastreamento de aneuploidias; ISUOG 2023; Nicolaides, UOG 2011 (“Turning the pyramid”).</p>`);

  /* ---------- 24/01 ---------- */
  C("2027-01-24", "15 min", `
<h3>Mapa de revisão da semana</h3>
<table><tr><th>Tema</th><th>Frase para guardar</th></tr>
<tr><td>Sequência</td><td>saco ≈ 5 sem · vesícula ≈ 5,5 · embrião com BCF ≈ 6</td></tr>
<tr><td>Vesícula vitelina</td><td>1ª prova de gestação intrauterina; fora do âmnio (celoma)</td></tr>
<tr><td>Datação</td><td>CCN; mudar se &gt; 5 dias (≤ 8+6) ou &gt; 7 dias (9–13+6); gemelar = maior CCN</td></tr>
<tr><td>Falha (diagnóstico)</td><td>CCN ≥ 7 mm sem BCF · DMSG ≥ 25 mm sem embrião · prazos de 2 sem / 11 dias</td></tr>
<tr><td>Suspeita</td><td>âmnio vazio, vesícula &gt; 7 mm, DMSG 16–24 sem embrião</td></tr>
<tr><td>PUL</td><td>β-hCG seriado; não fechar diagnóstico com β-hCG baixo</td></tr>
<tr><td>Ectópica</td><td>ampola; massa anexial separada do ovário; cicatriz de cesárea = istmo anterior, cavidade e canal vazios</td></tr>
<tr><td>Mola</td><td>completa: sem feto, β-hCG muito alto, tecaluteínicos; parcial: triploide, feto presente</td></tr>
<tr><td>Corionicidade</td><td>lambda = DC; T = MC; até 13+6</td></tr>
<tr><td>TN</td><td>CCN 45–84 mm, sagital, neutro, cabeça e tórax superior, on-to-on; ≥ 3,5 mm = invasivo + eco</td></tr>
<tr><td>Marcadores</td><td>osso nasal ausente; DV onda a reversa; RT &gt; 60 cm/s</td></tr>
<tr><td>Bioquímica</td><td>T21: β-hCG ↑ PAPP-A ↓; T18/T13: ambos ↓</td></tr>
<tr><td>cfDNA</td><td>≈ 99% / 0,1%; rastreamento; confirmar com invasivo</td></tr>
<tr><td>Contingente</td><td>≥ 1:100 invasivo · 1:101–1:2.500 cfDNA · &lt; 1:2.500 nada</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Obter e medir a TN em voz alta (os 6 passos), mostrar o osso nasal e explicar o ajuste do Doppler do DV.</div>`);
})();
