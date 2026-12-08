/* Título USG — resumos da semana 13 (22 a 28/02/2027): Mama 1 — técnica e BI-RADS. Autoria: Sofia.
   Base: ACR BI-RADS Atlas 5ª ed. (2013) — léxico de ultrassom; ACR Practice Parameter — breast US; Stavros et al. (Radiology 1995);
   WFUMB — elastografia da mama (2015); Colégio Brasileiro de Radiologia/FEBRASGO — recomendações de rastreamento. */
(function () {
  const C = (data, tempo, html) => { window.CONTEUDO[data] = { tempo, html }; };

  /* ---------- 22/02 ---------- */
  C("2027-02-22", "20 min", `
<h3>Anatomia ultrassonográfica da mama</h3>
<div class="fig"><svg viewBox="0 0 540 170" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="14" y="6" width="342" height="156" rx="6" fill="#000"/><rect x="20" y="10" width="330" height="14" fill="#d6d6d6"/><rect x="20" y="24" width="330" height="36" fill="#4a4a4a"/><path d="M20 60 q40 -14 80 0 q40 -14 80 0 q40 -14 80 0 q40 -14 90 0 v50 h-330z" fill="#bdbdbd"/><g stroke="#f0f0f0" stroke-width="2"><line x1="60" y1="30" x2="70" y2="62"/><line x1="150" y1="30" x2="160" y2="62"/><line x1="240" y1="30" x2="250" y2="62"/></g><rect x="20" y="110" width="330" height="20" fill="#4a4a4a"/><rect x="20" y="130" width="330" height="26" fill="#7a7a7a"/><g stroke="#9a9a9a" stroke-width="1.5"><line x1="20" y1="138" x2="350" y2="140"/><line x1="20" y1="148" x2="350" y2="150"/></g></g><text x="364" y="22">pele (≤ 2 mm)</text><text x="364" y="46">gordura subcutânea (hipoecoica)</text><text x="364" y="62" font-size="11">ligamentos de Cooper</text><text x="364" y="88">parênquima fibroglandular</text><text x="364" y="102" font-size="11">(ecogênico)</text><text x="364" y="124">gordura retromamária</text><text x="364" y="148">músculo peitoral maior</text></svg></div>
<ul>
<li>A <b>gordura é menos ecogênica</b> (hipoecoica) que o parênquima fibroglandular (ecogênico) — referência para descrever a ecogenicidade das lesões (2018).</li>
<li>A <b>UDTL</b> (unidade ductolobular terminal) é a origem da maioria dos carcinomas e dos fibroadenomas.</li>
<li>Composição do fundo ao ultrassom: homogêneo-adiposo, homogêneo-fibroglandular ou heterogêneo.</li>
<li>Drenagem linfática: ≈ 75% para a <b>axila</b>; níveis I, II e III em relação ao músculo peitoral menor.</li>
</ul>
<h3>Técnica</h3>
<table><tr><th>Item</th><th>Recomendação</th></tr>
<tr><td>Transdutor</td><td><b>linear de alta frequência</b> (frequência central ≥ 10 MHz; ideal ≥ 12–15 MHz)</td></tr>
<tr><td>Posição</td><td>decúbito dorsal (oblíquo para os quadrantes laterais), braço elevado — mama “espalhada” sobre o tórax</td></tr>
<tr><td>Varredura</td><td>sistemática, com sobreposição; planos <b>radial e antirradial</b> (seguem os ductos) ou sagital/transverso</td></tr>
<tr><td>Ajustes</td><td>foco na lesão, profundidade até o peitoral, ganho que deixe a gordura cinza-média; harmônica e compound ajudam</td></tr>
<tr><td>Rotulagem</td><td>lado, <b>posição em horas</b>, <b>distância do mamilo</b> (cm), plano do transdutor; medir em <b>3 dimensões</b> em dois planos ortogonais</td></tr></table>
<div class="box dica"><b class="t">Indicações principais</b>Avaliar achado mamográfico ou palpável; mulher &lt; 30–35 anos, gestante e lactante (1º exame); mama densa como complemento; guiar procedimentos; implantes; axila.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas, 5ª ed. — Ultrasound; ACR Practice Parameter for breast ultrasound.</p>`);

  /* ---------- 23/02 ---------- */
  C("2027-02-23", "25 min", `
<h3>Léxico BI-RADS (US) — massa: forma, orientação, margem</h3>
<table><tr><th>Descritor</th><th>Opções</th><th>Sugere benigno</th><th>Sugere maligno</th></tr>
<tr><td><b>Forma</b></td><td>oval (inclui até 2–3 lobulações suaves) · redonda · irregular</td><td>oval</td><td><b>irregular</b></td></tr>
<tr><td><b>Orientação</b></td><td>paralela (maior eixo paralelo à pele) · não paralela (“mais alta que larga”)</td><td>paralela</td><td><b>não paralela</b></td></tr>
<tr><td><b>Margem</b></td><td><b>circunscrita</b> · não circunscrita: <b>indistinta, angulada, microlobulada, espiculada</b></td><td>circunscrita</td><td>qualquer não circunscrita (espiculada é a pior)</td></tr></table>
<div class="fig"><svg viewBox="0 0 540 110" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="11"><g><rect x="6" y="4" width="118" height="82" rx="6" fill="#000"/><rect x="10" y="8" width="110" height="74" rx="4" fill="#7a7a7a"/><ellipse cx="62" cy="45" rx="45" ry="22" fill="#262626"/></g><g><rect x="136" y="4" width="128" height="82" rx="6" fill="#000"/><rect x="140" y="8" width="120" height="74" rx="4" fill="#7a7a7a"/><path d="M190 18 l12 18 l20 -6 l-6 20 l18 12 l-20 6 l2 18 l-18 -10 l-14 12 l-6 -18 l-20 -2 l14 -14 l-10 -18 l20 2z" fill="#262626"/></g><g><rect x="272" y="4" width="128" height="82" rx="6" fill="#000"/><rect x="276" y="8" width="120" height="74" rx="4" fill="#7a7a7a"/><path d="M330 20 l6 14 l14 -8 l-2 16 l16 2 l-12 10 l10 12 l-16 0 l-2 16 l-12 -10 l-12 10 l-2 -16 l-16 0 l10 -12 l-12 -10 l16 -2 l-2 -16 l14 8z" fill="#262626"/></g><g><rect x="412" y="4" width="118" height="82" rx="6" fill="#000"/><rect x="416" y="8" width="110" height="74" rx="4" fill="#7a7a7a"/><ellipse cx="470" cy="45" rx="20" ry="33" fill="#262626"/></g><g text-anchor="middle"><text x="64" y="102">oval, circunscrita</text><text x="200" y="102">irregular, angulada</text><text x="336" y="102">espiculada</text><text x="470" y="102">não paralela</text></g></svg></div>
<div class="box conta"><b class="t">Características benignas de Stavros</b>Hiperecogenicidade acentuada · forma elíptica (oval) · 2–3 lobulações suaves · <b>cápsula fina ecogênica</b>. Malignas: espiculação, não paralela, margens anguladas, microlobulação, hipoecogenicidade acentuada, sombra, calcificações, extensão ductal, padrão ramificado.</div>
<div class="box prova"><b class="t">Na prova (2019)</b>Achado mais relacionado a nódulo <b>benigno</b>: <b>formato elíptico com cápsula fina e ecogênica</b>. Microlobulações, halo ecogênico espesso, hipoecogenicidade acentuada e forma redonda multilobulada são suspeitos.</div>
<div class="box cuidado"><b class="t">Halo ecogênico espesso</b>É uma margem <b>indistinta</b> (infiltração do tecido ao redor) — sinal de malignidade, não confundir com a cápsula fina dos benignos.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed.; Stavros et al., Radiology 1995;196:123-34.</p>`);

  /* ---------- 24/02 ---------- */
  C("2027-02-24", "25 min", `
<h3>Léxico BI-RADS — padrão de eco, achados posteriores, calcificações e associados</h3>
<table><tr><th>Descritor</th><th>Opções (em relação à gordura)</th></tr>
<tr><td><b>Padrão de eco</b></td><td>anecoico · hiperecoico · <b>complexo cístico e sólido</b> · hipoecoico · isoecoico · heterogêneo</td></tr>
<tr><td><b>Achados posteriores</b></td><td>nenhum · <b>reforço</b> · <b>sombra</b> · combinado</td></tr>
<tr><td><b>Calcificações</b></td><td>em massa · fora de massa · intraductais (o ultrassom vê mal microcalcificações fora de massa)</td></tr>
<tr><td><b>Associados</b></td><td>distorção arquitetural · alteração ductal · espessamento (&gt; 2 mm) ou retração da pele · edema · vascularização (ausente, interna, periférica) · elasticidade (mole, intermediária, dura)</td></tr></table>
<ul>
<li><b>Reforço posterior não garante benignidade:</b> carcinomas de alto grau, medulares, mucinosos e papilares podem ter reforço e parecer circunscritos.</li>
<li><b>Sombra</b>: carcinoma (sobretudo com reação desmoplásica, lobular), mas também cicatriz, necrose gordurosa, fibroadenoma calcificado.</li>
<li>Hiperecogenicidade homogênea acentuada (mais ecogênica que o parênquima) é muito sugestiva de benignidade (lipoma, hamartoma, necrose gordurosa).</li>
<li>Ecos internos de baixa amplitude <b>não</b> são a única característica que diferencia cisto de sólido (2018): o Doppler (fluxo), a mobilidade dos ecos e a ausência de reforço também ajudam.</li>
</ul>
<h3>Casos especiais do léxico</h3>
<p>Cisto simples · microcistos agrupados · cisto complicado · massa na pele/em pele · corpo estranho (implante) · <b>linfonodo intramamário</b> · malformação arteriovenosa · doença de Mondor (trombose venosa superficial) · coleção pós-cirúrgica · necrose gordurosa.</p>
<div class="box cuidado"><b class="t">Cisto oleoso</b>É <b>típico na mamografia</b> (radiotransparente, às vezes com calcificação em casca de ovo); ao ultrassom pode ser variável. A afirmação de que ele “não é típico à mamografia” é falsa (2018).</div>
<div class="box prova"><b class="t">Na prova (2018)</b>Questão de V/F sobre ultrassom de mama: gordura menos ecogênica que o parênquima, ultrassom diferencia benigno de maligno, fibroadenoma em geral hipoecoico e circunscrito, cisto oleoso e o critério cisto × sólido.</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed. — Ultrasound lexicon.</p>`);

  /* ---------- 25/02 ---------- */
  C("2027-02-25", "25 min", `
<h3>Categorias BI-RADS e conduta</h3>
<table><tr><th>Categoria</th><th>Significado</th><th>Probab. de câncer</th><th>Conduta</th></tr>
<tr><td><b>0</b></td><td>incompleto</td><td>—</td><td>exames adicionais (comparação, mamografia, RM)</td></tr>
<tr><td><b>1</b></td><td>negativo</td><td>≈ 0%</td><td>rotina</td></tr>
<tr><td><b>2</b></td><td>achado benigno</td><td>≈ 0%</td><td>rotina</td></tr>
<tr><td><b>3</b></td><td>provavelmente benigno</td><td><b>≤ 2%</b></td><td><b>controle em 6 meses</b>, depois 6 e 12 (2–3 anos de estabilidade)</td></tr>
<tr><td><b>4A</b></td><td>baixa suspeita</td><td>&gt; 2–10%</td><td rowspan="3"><b>biópsia</b> (core guiada por US)</td></tr>
<tr><td><b>4B</b></td><td>suspeita moderada</td><td>&gt; 10–50%</td></tr>
<tr><td><b>4C</b></td><td>suspeita alta</td><td>&gt; 50–&lt; 95%</td></tr>
<tr><td><b>5</b></td><td>altamente sugestivo</td><td><b>≥ 95%</b></td><td>biópsia</td></tr>
<tr><td><b>6</b></td><td><b>malignidade comprovada por biópsia</b>, antes do tratamento definitivo</td><td>—</td><td>tratamento</td></tr></table>
<table><tr><th>Exemplos típicos ao ultrassom</th><th>Categoria</th></tr>
<tr><td>Cisto simples; linfonodo intramamário; implante íntegro; fibroadenoma estável há anos com biópsia prévia</td><td>2</td></tr>
<tr><td><b>Massa sólida oval, circunscrita, paralela, hipoecoica</b> (provável fibroadenoma); cisto complicado isolado; microcistos agrupados</td><td><b>3</b></td></tr>
<tr><td>Massa com algum descritor suspeito (margem indistinta, microlobulada) ou crescimento</td><td>4</td></tr>
<tr><td>Irregular, espiculada, não paralela, com sombra</td><td>5</td></tr></table>
<div class="box conta"><b class="t">Uma regra de ouro</b>A categoria é dada pelo <b>descritor mais suspeito</b>. Um único achado suspeito tira a lesão da categoria 3.</div>
<div class="box prova"><b class="t">Na prova (2018)</b>“BI-RADS 6 significa que” → <b>já houve biópsia e foi positiva</b>. “Nódulo palpável, circunscrito, hipoecoico, com reforço e sem calcificações” → categoria provavelmente benigna (confira o gabarito oficial; a palpabilidade não muda a categoria se os descritores são benignos, mas pesa na decisão clínica).</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed. — assessment categories.</p>`);

  /* ---------- 26/02 ---------- */
  C("2027-02-26", "20 min", `
<h3>Linfonodos axilares</h3>
<div class="fig"><svg viewBox="0 0 540 124" xmlns="http://www.w3.org/2000/svg" font-family="Segoe UI,Arial" font-size="12"><g><rect x="14" y="20" width="152" height="72" rx="6" fill="#000"/><rect x="18" y="24" width="144" height="64" rx="4" fill="#7a7a7a"/><ellipse cx="90" cy="56" rx="66" ry="28" fill="#2e2e2e"/><ellipse cx="96" cy="56" rx="46" ry="16" fill="#c4c4c4"/></g><text x="90" y="112" text-anchor="middle" font-weight="700">Normal</text><text x="90" y="14" text-anchor="middle" font-size="11">oval, córtex fino, hilo gorduroso</text><g><rect x="194" y="20" width="152" height="72" rx="6" fill="#000"/><rect x="198" y="24" width="144" height="64" rx="4" fill="#7a7a7a"/><ellipse cx="270" cy="56" rx="66" ry="28" fill="#2e2e2e"/><ellipse cx="298" cy="56" rx="24" ry="11" fill="#c4c4c4"/></g><text x="270" y="112" text-anchor="middle" font-weight="700">Córtex excêntrico</text><text x="270" y="14" text-anchor="middle" font-size="11">espessamento focal ≥ 3 mm</text><g><rect x="400" y="20" width="100" height="72" rx="6" fill="#000"/><rect x="404" y="24" width="92" height="64" rx="4" fill="#7a7a7a"/><circle cx="450" cy="56" r="30" fill="#2e2e2e"/></g><text x="450" y="112" text-anchor="middle" font-weight="700">Suspeito</text><text x="450" y="14" text-anchor="middle" font-size="11">redondo, sem hilo</text></svg></div>
<table><tr><th>Normal</th><th>Suspeito</th></tr>
<tr><td>oval/reniforme · córtex hipoecoico fino e uniforme (&lt; 3 mm) · <b>hilo gorduroso ecogênico</b> · fluxo <b>hilar</b></td><td><b>espessamento cortical ≥ 3 mm</b> (focal/excêntrico é mais suspeito) · <b>perda do hilo</b> · forma <b>redonda</b> · fluxo <b>periférico/não hilar</b> · margens irregulares (extensão extranodal)</td></tr></table>
<ul>
<li>Níveis: <b>I</b> lateral ao peitoral menor · <b>II</b> posterior a ele · <b>III</b> medial (infraclavicular).</li>
<li>Linfonodo suspeito em paciente com câncer → <b>PAAF ou core</b> guiada; marcar com clipe antes de quimioterapia neoadjuvante.</li>
<li>Linfonodomegalia bilateral reacional: infecções, vacina (inclusive COVID-19, no lado vacinado), doenças autoimunes; linfoma; silicone (implante roto — “tempestade de neve”).</li>
<li>Linfonodo intramamário: comum no quadrante superolateral, mesmas características do axilar → BI-RADS 2.</li>
</ul>
<div class="box cuidado"><b class="t">Limite do ultrassom</b>Ultrassom normal da axila não exclui micrometástase — o estadiamento definitivo é cirúrgico (linfonodo sentinela).</div>
<p class="ref muted small">Leitura: ACR BI-RADS Atlas 5ª ed.; Ecanow et al., Radiographics 2013 (linfonodos axilares).</p>`);

  /* ---------- 27/02 ---------- */
  C("2027-02-27", "20 min", `
<h3>Doppler na mama</h3>
<ul>
<li>Vascularização é descritor <b>associado</b>: ausente · interna · periférica (rim). Não define a categoria sozinha.</li>
<li>Sugere malignidade: vasos <b>penetrantes</b>, ramificados e desordenados, hipervascularização interna. Mas carcinomas podem ser avasculares e fibroadenomas jovens, vascularizados.</li>
<li>Útil para: diferenciar <b>cisto complicado</b> (sem fluxo) de nódulo sólido; ver componente sólido vascularizado em massa complexa; papiloma (pedículo vascular); abscesso × tumor.</li>
<li>Técnica: escala baixa, <b>pouca compressão</b> (a compressão “apaga” vasos lentos).</li>
</ul>
<h3>Elastografia</h3>
<table><tr><th>Tipo</th><th>Como</th><th>Leitura</th></tr>
<tr><td><b>Strain</b> (compressão)</td><td>compressão manual leve; mapa de cores relativo</td><td>escore de Tsukuba 1–5 (1 mole … 5 duro, inclusive o entorno); relação de strain lesão/gordura</td></tr>
<tr><td><b>Shear wave</b> (onda de cisalhamento)</td><td>pulso acústico gera onda transversal; velocidade medida</td><td>quantitativo em <b>kPa ou m/s</b>; lesões malignas costumam ser mais duras (≈ &gt; 80 kPa / &gt; 5 m/s, conforme equipamento)</td></tr></table>
<ul>
<li>Usada como <b>complemento</b> do BI-RADS: pode ajudar a rebaixar lesões 4A muito moles para 3, ou elevar lesões 3 muito duras para 4 — sem substituir os descritores.</li>
<li>Cistos têm artefato típico (padrão “BGR” — azul-verde-vermelho em camadas) no strain de alguns equipamentos.</li>
<li>Armadilhas: pré-compressão, lesões profundas, lesões muito pequenas, carcinomas mucinosos/medulares (moles), fibroadenomas calcificados (duros).</li>
</ul>
<div class="box prova"><b class="t">Física em mama</b>Harmônica tecidual <b>reduz artefatos em cistos</b> (limpa o conteúdo) e melhora contraste e margens (2019 cobrou a vantagem da harmônica).</div>
<p class="ref muted small">Leitura: WFUMB guidelines — breast elastography (UMB 2015); Berg et al., BE1 study (Radiology 2012).</p>`);

  /* ---------- 28/02 ---------- */
  C("2027-02-28", "15 min", `
<h3>Mapa da semana — mama 1</h3>
<table><tr><th>Tema</th><th>O que levar para a prova</th></tr>
<tr><td>Técnica</td><td>linear ≥ 10–12 MHz; radial/antirradial; horas + distância do mamilo; 2 planos</td></tr>
<tr><td>Anatomia</td><td>gordura hipoecoica; parênquima ecogênico; pele ≤ 2 mm; UDTL</td></tr>
<tr><td>Forma</td><td>oval · redonda · irregular</td></tr>
<tr><td>Orientação</td><td>paralela × não paralela</td></tr>
<tr><td>Margem</td><td>circunscrita × indistinta/angulada/microlobulada/espiculada</td></tr>
<tr><td>Posterior</td><td>reforço não garante benignidade; sombra suspeita</td></tr>
<tr><td>Stavros benigno</td><td>hiperecogênico, elíptico, 2–3 lobulações, cápsula fina</td></tr>
<tr><td>BI-RADS 3</td><td>≤ 2%; oval circunscrita paralela; cisto complicado; microcistos; controle em 6 meses</td></tr>
<tr><td>BI-RADS 4/5</td><td>4A 2–10 · 4B 10–50 · 4C 50–95 · 5 ≥ 95 → biópsia</td></tr>
<tr><td>BI-RADS 6</td><td>câncer já comprovado por biópsia</td></tr>
<tr><td>Linfonodo</td><td>córtex ≥ 3 mm, perda do hilo, redondo, fluxo periférico</td></tr>
<tr><td>Doppler/elasto</td><td>complementos; não substituem descritores</td></tr></table>
<div class="box dica"><b class="t">Prova prática</b>Descrever uma massa em voz alta na ordem do léxico: forma → orientação → margem → eco → posterior → calcificações → associados → categoria → conduta.</div>`);
})();
