/* Título USG — resumos da semana 12 (15 a 21/02/2027): gemelar, infecções e procedimentos. Autoria: Sofia.
   Base: ISUOG — role of ultrasound in twin pregnancy (2016; atualização 2025); Quintero 1999; Gratacós 2007 (RCF seletiva);
   Khalil et al. — Delphi sFGR (UOG 2019); Tollenaar 2019 (TAPS); ISUOG — congenital infection (Khalil, UOG 2020);
   ISUOG — invasive procedures (Ghi, UOG 2016); SMFM — hidropsia não imune (2015). */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 15/02 ---------- */
  C("2027-02-15", "25 min", `
<h3>Gemelar — corionicidade, datação e nomenclatura (ISUOG)</h3>
<div class="fig"><svg viewBox="0 0 540 140" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="14" y="6" width="242" height="100" rx="6" fill="#000"/><rect x="14" y="6" width="242" height="20" fill="#9a9a9a"/><path d="M110 26 l25 32 l25 -32z" fill="#bdbdbd"/><line x1="135" y1="56" x2="135" y2="106" stroke="#e0e0e0" stroke-width="4"/></g><text x="135" y="122" text-anchor="middle" font-weight="700">Lambda (pico)</text><text x="135" y="136" text-anchor="middle">dicoriônica</text><g><rect x="284" y="6" width="242" height="100" rx="6" fill="#000"/><rect x="284" y="6" width="242" height="20" fill="#9a9a9a"/><line x1="405" y1="26" x2="405" y2="106" stroke="#e0e0e0" stroke-width="1.6"/></g><text x="405" y="122" text-anchor="middle" font-weight="700">Sinal do T</text><text x="405" y="136" text-anchor="middle">monocoriônica diamniótica</text></svg></div>
<ul>
<li><b>Corionicidade</b> deve ser definida <b>antes de 14 semanas</b> (lambda × T; número de massas placentárias; espessura da membrana). Se não houver certeza → tratar como <b>monocoriônica</b>.</li>
<li><b>Zigosidade ≠ corionicidade.</b> Dizigóticos são sempre dicoriônicos; monozigóticos dependem do dia da divisão:</li>
</ul>
<table><tr><th>Divisão (após fecundação)</th><th>Resultado</th></tr>
<tr><td>0–3 dias</td><td>dicoriônica diamniótica (≈ 1/3 dos monozigóticos)</td></tr>
<tr><td><b>4–8 dias</b></td><td><b>monocoriônica diamniótica</b> (a maioria)</td></tr>
<tr><td>8–12 dias</td><td>monocoriônica monoamniótica</td></tr>
<tr><td>&gt; 13 dias</td><td>gêmeos <b>unidos</b> (coligados)</td></tr></table>
<ul>
<li>Duas vesículas vitelinas <b>não</b> definem dicoriônica; duas placentas separadas definem dicoriônica, mas <b>não</b> dizigótica.</li>
<li><b>Datação:</b> espontânea → pelo <b>maior CCN</b>; FIV → pela data da transferência.</li>
<li><b>Nomenclatura:</b> rotular cada feto (A/B; direita/esquerda; superior/inferior) e descrever a posição e a placenta de cada um, mantendo o mesmo rótulo nos exames seguintes.</li>
<li><b>Seguimento:</b> dicoriônica — a cada 4 semanas a partir de 20 sem; <b>monocoriônica — a cada 2 semanas a partir de 16 sem</b> (MBV de cada saco, bexigas, Doppler umbilical; PSV da ACM a partir de 20 sem para TAPS).</li>
<li>Discordância de peso ≥ <b>25%</b> → encaminhar para centro de medicina fetal. Colo: medir com 18–24 semanas (&lt; 25 mm = risco).</li>
</ul>
<div class="box prova"><b class="t">Na prova</b>2018: “lambda/pico são patognomônicos de dicoriônica”; “duas vesículas = dicoriônica” e “duas placentas = dizigótica” (erradas). 2019: divisão entre 4 e 8 dias → MCDA (correta); “lambda define monocoriônica” (errada); complicações exclusivas da monocoriônica, <b>exceto banda amniótica</b>. 2022: maior CCN; colo em gemelar com 18–24 semanas.</div>
<p class="ref muted small">Leitura: ISUOG Practice Guidelines: role of ultrasound in twin pregnancy (UOG 2016; atualização 2025).</p>`);

  /* ---------- 16/02 ---------- */
  C("2027-02-16", "25 min", `
<h3>Síndrome de transfusão feto-fetal (STFF)</h3>
<ul>
<li>≈ 10–15% das monocoriônicas diamnióticas; anastomoses arteriovenosas desequilibradas na placenta única.</li>
<li><b>Diagnóstico:</b> sequência <b>oligo-poli</b> — receptor com <b>MBV ≥ 8 cm</b> (≥ 10 cm após 20 sem em parte da Europa) e doador com <b>MBV ≤ 2 cm</b> (“stuck twin”, preso à parede).</li>
</ul>
<table><tr><th>Estágio de Quintero</th><th>Achado</th></tr>
<tr><td>I</td><td>oligo-poli; bexiga do doador ainda visível</td></tr>
<tr><td>II</td><td><b>bexiga do doador não visível</b></td></tr>
<tr><td>III</td><td>Doppler crítico em qualquer feto: umbilical com diástole zero/reversa, DV com onda a reversa, veia umbilical pulsátil</td></tr>
<tr><td>IV</td><td>hidropsia</td></tr>
<tr><td>V</td><td>óbito de um ou ambos</td></tr></table>
<div class="box conta"><b class="t">Tratamento</b><b>Laser fetoscópico</b> das anastomoses (técnica de Solomon) entre ≈ 16 e 26 semanas, a partir do estágio II (estágio I: individualizar). Amniodrenagem é paliativa.</div>
<div class="box cuidado"><b class="t">Sinal precoce</b>Discordância grande da TN ou dobra da membrana (folding) no 1º/início do 2º trimestre pode antecipar a STFF (2019).</div>
<h3>Sequência anemia-policitemia (TAPS)</h3>
<ul>
<li>Anastomoses <b>minúsculas</b> → passagem lenta de sangue, <b>sem</b> discordância de líquido.</li>
<li>Espontânea em ≈ 3–5% das MCDA; pós-laser em até ≈ 15%.</li>
<li>Diagnóstico pelo <b>PSV da ACM</b>: doador (anêmico) &gt; 1,5 MoM e receptor (policitêmico) &lt; 1,0 MoM — critério mais novo: <b>diferença ≥ 0,5 MoM</b> entre os dois (Tollenaar 2019).</li>
<li>Placenta do anêmico espessa e hiperecogênica; fígado em “céu estrelado” no policitêmico.</li>
</ul>
<table><tr><th></th><th>STFF</th><th>TAPS</th></tr>
<tr><td>Líquido</td><td><b>oligo × poli</b></td><td>normal nos dois</td></tr>
<tr><td>Hemoglobina</td><td>em geral semelhante</td><td><b>muito discordante</b></td></tr>
<tr><td>Chave</td><td>MBV e bexiga</td><td>PSV da ACM</td></tr></table>
<p class="ref muted small">Leitura: Quintero et al., J Perinatol 1999; Tollenaar et al., UOG 2019; ISUOG — twin pregnancy.</p>`);

  /* ---------- 17/02 ---------- */
  C("2027-02-17", "20 min", `
<h3>RCF seletiva (monocoriônica)</h3>
<ul>
<li>Delphi (2019), MC: PFE de um feto &lt; P3 <b>ou</b> ≥ 2 de: PFE de um feto &lt; P10 · discordância de peso ≥ 25% · IP da umbilical do menor &gt; P95.</li>
<li>Discordância = (maior − menor) ÷ maior × 100.</li>
</ul>
<table><tr><th>Gratacós</th><th>Umbilical do menor</th><th>Prognóstico</th></tr>
<tr><td>Tipo I</td><td>diástole positiva</td><td>bom</td></tr>
<tr><td>Tipo II</td><td>diástole zero/reversa <b>persistente</b></td><td>deterioração previsível; parto ≈ 30–32 sem</td></tr>
<tr><td>Tipo III</td><td>diástole zero/reversa <b>intermitente</b> (anastomose arterioarterial grande)</td><td>risco de <b>óbito súbito</b> e lesão cerebral do co-gêmeo</td></tr></table>
<h3>TRAP (perfusão arterial reversa)</h3>
<ul>
<li>Feto <b>acárdico</b> (sem coração funcional, tronco/membros inferiores mal formados) perfundido pelo <b>gêmeo bomba</b> via anastomose arterioarterial.</li>
<li>Doppler: fluxo <b>reverso</b> na artéria umbilical do acárdico (entra no feto em vez de sair). Bomba em risco de insuficiência cardíaca (poli, cardiomegalia, hidropsia).</li>
<li>Tratamento: oclusão do cordão/ablação por <b>radiofrequência ou laser</b> (≈ 14–16 sem), sobretudo se o acárdico for grande (&gt; 50–70% do bomba) ou houver sinais no bomba.</li>
</ul>
<h3>Monoamnióticos e outras</h3>
<ul>
<li><b>MCMA:</b> sem membrana; <b>entrelaçamento de cordões</b> quase sempre (Doppler com duas frequências cardíacas na mesma amostra); parto por cesárea ≈ 32–34 semanas.</li>
<li><b>Gêmeos unidos:</b> divisão &gt; 13 dias; toracópagos os mais comuns; suspeitar se os fetos não se separam e mantêm a mesma posição.</li>
<li><b>Óbito de um gêmeo:</b> na <b>monocoriônica</b> o sobrevivente tem risco de óbito (≈ 15%) e de lesão neurológica (≈ 25%) por exsanguinação aguda para o feto morto; na dicoriônica o risco é bem menor. Parto imediato <b>não</b> previne a lesão (ela ocorre no momento do óbito).</li>
</ul>
<div class="box prova"><b class="t">Na prova (2019)</b>Exclusivas da monocoriônica: gêmeos unidos, STFF, TAPS, TRAP — a <b>banda amniótica</b> não é.</div>
<p class="ref muted small">Leitura: Gratacós et al., UOG 2007; Khalil et al., Delphi sFGR (UOG 2019); Hillman et al., UOG 2011.</p>`);

  /* ---------- 18/02 ---------- */
  C("2027-02-18", "25 min", `
<h3>Infecções congênitas — ISUOG 2020</h3>
<table><tr><th>Agente</th><th>Achados mais típicos</th></tr>
<tr><td><b>CMV</b> (a mais comum)</td><td>ventriculomegalia, <b>calcificações/ecogenicidade periventriculares</b>, pseudocistos periventriculares, microcefalia, hipoplasia cerebelar, polimicrogiria, vasculopatia lenticuloestriada; fora do SNC: <b>intestino ecogênico</b>, hepatomegalia, calcificações hepáticas, <b>RCF</b>, ascite, placentomegalia, hidropsia</td></tr>
<tr><td><b>Toxoplasmose</b></td><td>ventriculomegalia (estenose do aqueduto), <b>calcificações difusas</b> (córtex, núcleos da base), calcificações hepáticas, hepatomegalia, ascite, placenta espessa</td></tr>
<tr><td><b>Zika</b></td><td><b>microcefalia grave</b>, calcificações na junção córtico-subcortical, ventriculomegalia, malformações corticais, colapso do crânio com sobreposição de suturas, artrogripose</td></tr>
<tr><td><b>Parvovírus B19</b></td><td><b>anemia</b> (PSV da ACM ↑), miocardite, <b>hidropsia</b>; risco maior antes de 20 sem</td></tr>
<tr><td>Rubéola</td><td>catarata, cardiopatia (canal arterial, estenose pulmonar), microcefalia, RCF</td></tr>
<tr><td>Varicela</td><td>(&lt; 20 sem) hipoplasia de membros, cicatrizes, calcificações, microcefalia</td></tr>
<tr><td>Sífilis</td><td>hepatomegalia, placentomegalia, ascite, hidropsia, anemia</td></tr></table>
<div class="box conta"><b class="t">Transmissão × gravidade</b>Toxoplasmose: a transmissão <b>aumenta</b> com a IG (≈ 15% no 1º tri, 30% no 2º, 60% no 3º), mas a <b>gravidade</b> é maior quanto mais cedo. CMV: transmissão também cresce com a IG; sequelas graves concentram-se na infecção do 1º trimestre.</div>
<ul>
<li><b>Diagnóstico fetal:</b> PCR no líquido por <b>amniocentese após 20–21 semanas</b> e ≥ 6–8 semanas após a infecção materna (antes disso, falso-negativo).</li>
<li>Ultrassom normal <b>não exclui</b> infecção; seguimento a cada 2–4 semanas; neurossonografia/RM no 3º tri.</li>
<li>CMV primária no 1º tri: <b>valaciclovir</b> em dose alta reduz a transmissão. Toxo: espiramicina (prevenção) e pirimetamina-sulfadiazina (feto infectado). Parvovírus: PSV da ACM semanal por 8–12 semanas; transfusão intrauterina se anemia.</li>
</ul>
<div class="box cuidado"><b class="t">Calcificação hepática isolada</b>Grosseira e isolada costuma ser de origem vascular/benigna e tem baixa associação com infecção — diferente de múltiplas calcificações com hepatomegalia e outros achados.</div>
<div class="box prova"><b class="t">Na prova (2018)</b>Calcificações das infecções são mais frequentemente <b>periventriculares</b> (padrão do CMV); “transmissão de toxo maior no 1º tri” (errada); “CMV raramente dá RCF” (errada); “hidropsia só por lesão cardíaca” (errada — anemia, hepatite, hipoproteinemia).</div>
<p class="ref muted small">Leitura: Khalil et al., ISUOG Practice Guidelines: role of ultrasound in congenital infection, UOG 2020;56:128-51.</p>`);

  /* ---------- 19/02 ---------- */
  C("2027-02-19", "20 min", `
<h3>Procedimentos invasivos — ISUOG 2016</h3>
<table><tr><th></th><th>Biópsia de vilo corial</th><th>Amniocentese</th><th>Cordocentese</th></tr>
<tr><td>Quando</td><td><b>a partir de 11 semanas</b> (antes de 10: defeitos de redução de membros)</td><td><b>a partir de 15 semanas</b> (precoce &lt; 14: mais perdas e pé torto)</td><td>a partir de ≈ 18–20 semanas</td></tr>
<tr><td>Acesso</td><td>transabdominal (mais usado) ou transcervical</td><td>agulha 20–22 G, guiada, evitando placenta quando possível</td><td>inserção placentária do cordão ou veia intra-hepática</td></tr>
<tr><td>Risco de perda atribuível</td><td>≈ 0,2%</td><td>≈ 0,1–0,3%</td><td>≈ 1–2%</td></tr>
<tr><td>Particularidade</td><td><b>mosaicismo confinado à placenta</b> (≈ 1%) → pode exigir amniocentese</td><td>PCR para infecção; cariótipo/microarray</td><td>Hb fetal e <b>transfusão intrauterina</b>; plaquetas</td></tr></table>
<ul>
<li>Antes: aconselhamento e <b>termo de consentimento</b>; tipagem — <b>imunoglobulina anti-D</b> para Rh negativa não sensibilizada.</li>
<li>Infecções maternas (HIV, hepatites B e C): avaliar carga viral; evitar atravessar a placenta.</li>
<li>Gemelar: mapear e rotular cada saco/placenta; técnica de uma ou duas punções.</li>
<li>Após o procedimento: confirmar BCF; orientar sinais de alarme.</li>
</ul>
<div class="box prova"><b class="t">Na prova (2019, incorreta)</b>“Biópsia de vilo pode ser feita em qualquer IG do 1º trimestre” — errado (só a partir de ≈ 11 semanas). Corretas: amniocentese após a 16ª semana (prática tradicional; hoje ≥ 15), anti-D em Rh negativa, perda de ≈ 0,2–1%, consentimento informado.</div>
<p class="ref muted small">Leitura: Ghi et al., ISUOG Practice Guidelines: invasive procedures for prenatal diagnosis, UOG 2016;48:256-68.</p>`);

  /* ---------- 20/02 ---------- */
  C("2027-02-20", "20 min", `
<h3>Hidropsia fetal</h3>
<ul>
<li><b>Definição:</b> líquido em ≥ <b>2 compartimentos</b> — ascite, derrame pleural, derrame pericárdico, <b>edema de pele ≥ 5 mm</b> — ou 1 compartimento + poli-hidrâmnio/placentomegalia.</li>
<li><b>Imune</b> (aloimunização, hoje rara) × <b>não imune</b> (≈ 90%).</li>
</ul>
<table><tr><th>Causas não imunes</th><th>Exemplos</th></tr>
<tr><td>Cardiovasculares (≈ 20%)</td><td>cardiopatias estruturais, arritmias (taquicardia supraventricular, BAV total)</td></tr>
<tr><td>Cromossômicas (≈ 10–15%)</td><td>Turner (higroma), T21, T18</td></tr>
<tr><td>Hematológicas</td><td><b>anemia</b>: parvovírus, alfa-talassemia, hemorragia feto-materna</td></tr>
<tr><td>Infecções</td><td>parvovírus, CMV, sífilis, toxoplasmose</td></tr>
<tr><td>Torácicas</td><td>MAC, quilotórax, hérnia diafragmática</td></tr>
<tr><td>Gemelar</td><td>STFF (receptor), TRAP (bomba)</td></tr>
<tr><td>Outras</td><td>displasias esqueléticas, metabólicas, linfáticas, tumores (teratoma sacrococcígeo, corioangioma); idiopática</td></tr></table>
<div class="box conta"><b class="t">Investigação inicial</b>PSV da ACM · ecocardiograma (estrutura e ritmo) · cariótipo/microarray · sorologias/PCR (parvovírus, CMV, toxo, sífilis) · Coombs indireto · Kleihauer · eletroforese/alfa-talassemia conforme origem.</div>
<div class="box cuidado"><b class="t">Síndrome do espelho (Ballantyne)</b>A mãe “espelha” o feto hidrópico: edema, ganho de peso, hipertensão e proteinúria (simula pré-eclâmpsia).</div>
<h3>Óbito fetal — sinais ao ultrassom</h3>
<ul>
<li><b>Ausência de atividade cardíaca</b> (confirmar com color e observação por alguns minutos) e de movimentos.</li>
<li>Sinais tardios: <b>Spalding</b> (cavalgamento dos ossos do crânio, após alguns dias), <b>halo de Deuel</b> (edema do couro cabeludo), <b>Robert</b> (gás nos grandes vasos), maceração, perda da anatomia, oligo.</li>
</ul>
<p class="ref muted small">Leitura: SMFM Clinical Guideline #7 — nonimmune hydrops fetalis (2015); Callen — hidropsia.</p>`);

  /* ---------- 21/02 ---------- */
  C("2027-02-21", "15 min", `
<h3>Mapa da semana — gemelar, infecções e procedimentos</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>Corionicidade</td><td>&lt; 14 sem; lambda = DC; T = MC; dúvida → tratar como MC</td></tr>
<tr><td>Divisão</td><td>0–3 DCDA · 4–8 MCDA · 8–12 MCMA · &gt; 13 unidos</td></tr>
<tr><td>Datação</td><td>maior CCN; FIV pela transferência</td></tr>
<tr><td>Seguimento</td><td>MC a cada 2 sem desde 16; DC a cada 4 sem desde 20</td></tr>
<tr><td>STFF</td><td>MBV ≥ 8 × ≤ 2; Quintero I–V; laser 16–26 sem</td></tr>
<tr><td>TAPS</td><td>LA normal; PSV ACM &gt; 1,5 × &lt; 1,0 MoM (ou Δ ≥ 0,5)</td></tr>
<tr><td>RCF seletiva</td><td>Gratacós I/II/III; III = intermitente = óbito súbito</td></tr>
<tr><td>TRAP</td><td>acárdico com fluxo reverso na umbilical; ablação</td></tr>
<tr><td>Óbito de um MC</td><td>sobrevivente: ≈ 15% óbito, ≈ 25% lesão neurológica</td></tr>
<tr><td>CMV</td><td>periventricular, intestino ecogênico, RCF; PCR após 20–21 sem</td></tr>
<tr><td>Toxo</td><td>calcificações difusas; transmissão ↑ com IG, gravidade ↓</td></tr>
<tr><td>Zika</td><td>microcefalia grave, córtico-subcortical, colapso do crânio</td></tr>
<tr><td>Parvovírus</td><td>anemia, hidropsia; ACM semanal</td></tr>
<tr><td>Procedimentos</td><td>vilo ≥ 11 · amnio ≥ 15 · cordo ≥ 18–20; anti-D; consentimento</td></tr>
<tr><td>Hidropsia</td><td>≥ 2 compartimentos; 90% não imune; pele ≥ 5 mm</td></tr>
<tr><td>Óbito</td><td>Spalding, Deuel, Robert</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Imagem de gemelar inicial: dizer corionicidade e amnionicidade (lambda × T; uma ou duas cavidades amnióticas).</div>`);
})();
