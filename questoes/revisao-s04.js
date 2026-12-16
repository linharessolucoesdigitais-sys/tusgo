/* Título USG — reserva de revisão, semana 4 (21 a 27/12/2026): ovário e massas anexiais.
   Questões inéditas escritas pela Sofia (autoria própria). Só aparecem na revisão (revisao: true). */
(function () {
  const D1 = "2026-12-21", D2 = "2026-12-22", D3 = "2026-12-23", D4 = "2026-12-24", D5 = "2026-12-25", D6 = "2026-12-26", D7 = "2026-12-27";
  const NOR = "Ovário normal e SOP", CLA = "Lesões anexiais clássicas", REG = "IOTA: termos e regras simples", ADN = "ADNEX e descritores", ORA = "O-RADS US", TUM = "Neoplasias ovarianas e torção", MIX = "Revisão mista — anexos";
  const R_IOTA = "IOTA — Timmerman et al., UOG 2000 (termos) e 2008 (regras simples)";
  const R_DESC = "Descritores simples — Ameye et al., UOG 2012";
  const R_ADNEX = "ADNEX — Van Calster et al., BMJ 2014;349:g5920";
  const R_ORADS = "O-RADS US — Andreotti et al., Radiology 2020; ACR v2022";
  const R_SOP = "Diretriz internacional de SOP 2023 — Teede et al.";
  const R_CALLEN = "Callen — Ultrasonography in Obstetrics and Gynecology, 6ª ed.";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref) =>
    window.QUESTOES.push({ id: "r04-" + String(++n).padStart(3, "0"), dia, area: "gine", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, extra: true, revisao: true });

  /* ===== 21/12 — ovário normal e SOP ===== */
  q(D1, NOR, "Ovário medindo 4,0 × 2,0 × 3,0 cm, sem folículo dominante nem corpo lúteo, em mulher de 27 anos. O volume e sua interpretação são:",
    ["24 mL; acima do critério de volume", "9,0 mL; abaixo do critério de volume", "12,6 mL; preenche o critério de volume da morfologia policística", "12,6 mL; confirma a síndrome dos ovários policísticos", "6,3 mL; ovário normal"],
    2,
    ["24 é o produto das três medidas, sem o fator 0,523.",
     "É a soma das três medidas, não o volume.",
     "Correta: 4 × 2 × 3 × 0,523 = 12,6 mL; o critério é volume ≥ 10 mL em pelo menos um ovário.",
     "O volume está certo, mas a imagem sozinha não confirma a síndrome: são necessários 2 de 3 critérios.",
     "É a metade do valor correto."],
    "Elipsoide: L × AP × T × 0,523. No laudo, escreva “morfologia ovariana policística”, não “SOP”.",
    R_SOP);

  q(D1, NOR, "Mulher com β-hCG positivo e cavidade uterina vazia apresenta, no anexo direito, anel vascular intenso ao Doppler. O que melhor diferencia corpo lúteo de anel tubário?",
    ["A intensidade do fluxo no anel", "O índice de resistência do anel", "O diâmetro do anel", "A posição: o corpo lúteo fica dentro do ovário; o anel tubário fica fora e se move separado dele", "A presença de líquido no centro"],
    3,
    ["Os dois podem ter fluxo intenso (“anel de fogo”).",
     "Os índices se sobrepõem muito.",
     "Os tamanhos se sobrepõem.",
     "Correta: procure estroma ovariano em volta da imagem e empurre com o transdutor para ver se ela desliza separada do ovário.",
     "Os dois podem ter centro anecoico."],
    "“Anel de fogo” não é diagnóstico. A pergunta é: está dentro ou fora do ovário?",
    R_CALLEN);

  q(D1, NOR, "Em monitorização da ovulação, o folículo dominante mede 14 mm no 10º dia do ciclo. Mantido o crescimento habitual, no 13º dia ele deve medir cerca de:",
    ["20 mm", "15 mm", "17 mm", "28 mm", "32 mm"],
    0,
    ["Correta: o folículo dominante cresce cerca de 2 mm por dia; em 3 dias, 14 + 6 = 20 mm, dentro da faixa pré-ovulatória (18–25 mm).",
     "Crescimento de 1 mm em 3 dias seria lento demais.",
     "Supõe 1 mm por dia.",
     "Supõe mais de 4 mm por dia.",
     "Supõe 6 mm por dia."],
    "Dominante: cerca de 2 mm/dia, rompe com 18–25 mm. Isso é folículo, não “cisto”.",
    R_CALLEN);

  q(D1, NOR, "Sobre o hormônio antimülleriano (AMH) na diretriz internacional de SOP de 2023, é correto afirmar:",
    ["Substitui os critérios clínicos e, isolado, faz o diagnóstico.", "No adulto, pode ser usado como alternativa à ultrassonografia para definir a morfologia ovariana policística.", "É o exame preferido para o diagnóstico em adolescentes.", "Está reduzido na SOP.", "Deve ser sempre dosado junto com a ultrassonografia."],
    1,
    ["O diagnóstico continua exigindo 2 de 3 critérios.",
     "Correta: no adulto, AMH elevado ou ultrassonografia preenchem o critério morfológico.",
     "Nem AMH nem ultrassonografia são recomendados para diagnosticar SOP em adolescentes.",
     "Costuma estar elevado, porque há mais folículos pequenos.",
     "Usa-se um ou outro; pedir os dois favorece o excesso de diagnóstico."],
    "Adolescente: irregularidade menstrual + hiperandrogenismo, sem ultrassonografia e sem AMH.",
    R_SOP);

  /* ===== 22/12 — lesões anexiais clássicas ===== */
  q(D2, CLA, "Cisto ovariano de 4 cm, em mulher de 29 anos, com área ecogênica encostada na parede. Que conjunto de achados indica coágulo, e não componente sólido?",
    ["Bordas convexas e vaso central", "Altura maior que 3 mm e fluxo moderado", "Contorno irregular e fluxo intenso", "Sombra acústica densa e nível gordura-líquido", "Bordas côncavas, ausência de fluxo e movimento gelatinoso à compressão"],
    4,
    ["Vaso interno indica tecido.",
     "Altura ≥ 3 mm com fluxo descreve papila.",
     "É um conjunto suspeito de malignidade.",
     "São sinais de teratoma maduro.",
     "Correta: o coágulo se retrai (bordas côncavas), não tem vasos e balança com a pressão do transdutor."],
    "Na dúvida, repita em 6–12 semanas: o cisto hemorrágico regride ou muda de aspecto.",
    R_CALLEN);

  q(D2, CLA, "Mulher de 52 anos com endometrioma conhecido há 10 anos. No controle, surgiu componente sólido vascularizado que cresceu. A principal preocupação é:",
    ["Decidualização", "Carcinoma de células claras ou endometrioide", "Transformação em teratoma", "Coágulo recente", "Carcinoma seroso de alto grau, o tipo clássico ligado à endometriose"],
    1,
    ["A decidualização ocorre na gestação.",
     "Correta: são os tipos associados à endometriose; sólido com fluxo que cresce, nessa idade, é o sinal de alerta.",
     "O teratoma tem origem germinativa; não surge de endometrioma.",
     "Coágulo não tem fluxo.",
     "O seroso de alto grau não é o tipo associado à endometriose."],
    "Sólido com fluxo em endometrioma: na gestante, lembre da decidualização; fora dela, investigue neoplasia.",
    R_CALLEN);

  q(D2, CLA, "Mulher de 63 anos, menopausada há 12 anos, com cisto ovariano de padrão reticular, típico de cisto hemorrágico. A interpretação correta é:",
    ["Achado esperado, sem necessidade de seguimento", "O-RADS 1", "Cisto hemorrágico não é esperado sem ovulação; a lesão precisa ser avaliada", "Corpo lúteo da pós-menopausa", "Indicação de punção para citologia"],
    2,
    ["Seria adequado para caso típico na menacme.",
     "O-RADS 1 é ovário normal.",
     "Correta: o cisto hemorrágico vem de folículo ou corpo lúteo; depois de 5 anos de menopausa esse padrão não deve ser aceito como funcional, e a lesão é reclassificada pelos outros descritores.",
     "Sem ovulação não se forma corpo lúteo.",
     "Punção não é recomendada: tem baixa acurácia e risco de disseminação."],
    "O cisto hemorrágico típico < 10 cm é O-RADS 2 na pré-menopausa e, com confirmação, até 5 anos após a menopausa. Depois disso, não é esperado.",
    R_ORADS);

  q(D2, CLA, "Na tuba dilatada, os sinais das “contas de rosário” e da “roda dentada” correspondem, respectivamente, a:",
    ["Doença crônica (pregas achatadas) e doença aguda (pregas espessadas)", "Doença aguda e doença crônica", "Câncer de tuba e hidrossalpinge", "Gestação tubária e piossalpinge", "Endometriose e torção de tuba"],
    0,
    ["Correta: na hidrossalpinge crônica as pregas viram pequenos nódulos na parede fina; na salpingite aguda, pregas grossas e parede espessa formam a roda dentada.",
     "Está invertido.",
     "Nenhum dos dois é sinal de câncer.",
     "As contas de rosário não indicam gestação.",
     "Não são os sinais dessas doenças."],
    "As “contas” são pregas, sem fluxo. Não as chame de papilas.",
    R_CALLEN);

  /* ===== 23/12 — IOTA ===== */
  q(D3, REG, "Tumor multilocular-sólido irregular de 80 mm, componente sólido de 20 mm, 2 papilas, escore de cor 3, sem sombra e sem ascite. Pelas regras simples:",
    ["Maligno, por M4", "Maligno, por M3", "Benigno, por B4", "Inconclusivo: nenhuma regra B ou M se aplica", "Maligno, por M5"],
    3,
    ["M4 exige diâmetro ≥ 100 mm.",
     "M3 exige pelo menos 4 papilas.",
     "B4 é multilocular liso, sem componente sólido, < 100 mm.",
     "Correta: não há nenhuma característica B nem M. Encaminhar a examinador experiente, ADNEX ou RM.",
     "M5 exige escore 4."],
    "Inconclusivo não quer dizer benigno: este tumor tem aspecto suspeito e precisa do próximo passo.",
    R_IOTA);

  q(D3, REG, "Cisto com um único lóculo e saliência da parede interna de 2 mm de altura, sem outros achados. Pela IOTA, descreve-se como:",
    ["Unilocular-sólido com uma papila", "Unilocular com parede interna irregular", "Multilocular", "Multilocular-sólido", "Unilocular de parede lisa"],
    1,
    ["Papila exige altura ≥ 3 mm.",
     "Correta: abaixo de 3 mm é irregularidade da parede, e o cisto continua unilocular.",
     "Não há septo completo.",
     "Não há septo completo nem componente sólido.",
     "A saliência torna a parede irregular; isso deve ser descrito."],
    "O limite de 3 mm separa irregularidade de papila. Meça a altura e escreva a medida.",
    R_IOTA);

  q(D3, REG, "Qual dos achados abaixo conta como componente sólido pela IOTA?",
    ["Coágulo retraído, sem fluxo", "Tampão dermoide ecogênico com sombra", "Septo fino e completo", "Muco espesso no interior de um lóculo", "Projeção da parede com 6 mm de altura e vaso no interior"],
    4,
    ["Coágulo não é tecido.",
     "O conteúdo ecogênico do dermoide não é considerado componente sólido.",
     "Septo é descrito à parte.",
     "Muco é conteúdo.",
     "Correta: projeção ≥ 3 mm é papila, e toda papila é componente sólido; o vaso confirma que é tecido."],
    "Na dúvida entre sólido e conteúdo: procure fluxo e movimento à compressão.",
    R_IOTA);

  q(D3, REG, "Sobre o escore de cor da IOTA, é correto afirmar:",
    ["É uma avaliação subjetiva, de 1 a 4, da quantidade de fluxo na lesão.", "É calculado a partir do índice de resistência.", "Vai de 0 a 10.", "Avalia só o fluxo dos septos.", "O escore 1 indica fluxo mínimo."],
    0,
    ["Correta: 1 sem fluxo, 2 mínimo, 3 moderado, 4 muito intenso, considerando a lesão como um todo.",
     "Não usa índices (IR ou IP).",
     "São quatro níveis.",
     "Considera parede, septos e componente sólido.",
     "Escore 1 é ausência de fluxo; mínimo é o 2."],
    "Nas regras simples só os extremos contam: escore 1 é B5 e escore 4 é M5.",
    R_IOTA);

  /* ===== 24/12 — ADNEX e descritores ===== */
  q(D4, ADN, "Mulher de 58 anos com massa anexial e CA-125 de 240 U/mL. Pelos descritores simples da IOTA:",
    ["Nenhum descritor se aplica", "Aplica-se um descritor de benignidade", "Aplica-se um descritor de malignidade: idade > 50 anos e CA-125 > 100 U/mL", "Só se classifica com o índice de resistência", "Só se classifica após ressonância"],
    2,
    ["Há um descritor baseado só em idade e CA-125.",
     "Os de benignidade descrevem lesões uniloculares específicas.",
     "Correta: é o segundo descritor de malignidade; o primeiro é ascite com fluxo ao menos moderado na pós-menopausa.",
     "O índice de resistência não entra nos descritores.",
     "Os descritores são aplicados com ultrassonografia, idade e CA-125."],
    "Malignos: (1) pós-menopausa + ascite + fluxo ao menos moderado; (2) > 50 anos + CA-125 > 100.",
    R_DESC);

  q(D4, ADN, "O serviço não dispõe da dosagem de CA-125. Sobre o uso do ADNEX, é correto afirmar:",
    ["O modelo não pode ser usado.", "Deve-se digitar o valor zero.", "Usa-se o índice de pulsatilidade no lugar.", "O modelo pode ser calculado sem o CA-125, com alguma perda na distinção entre os tipos de malignidade.", "O resultado passa a ser só benigno ou maligno."],
    3,
    ["O CA-125 é opcional.",
     "Inventar um valor altera o risco; existe a opção sem CA-125.",
     "O ADNEX não usa Doppler.",
     "Correta: benigno × maligno muda pouco; o CA-125 ajuda mais a separar estádios avançados das outras malignidades.",
     "Os subtipos continuam sendo estimados."],
    "ADNEX: idade, CA-125 (opcional) e tipo de centro + 6 variáveis do ultrassom.",
    R_ADNEX);

  q(D4, ADN, "Mulher de 28 anos, nuligesta, com cisto com papilas; o ADNEX mostra risco predominante de tumor borderline. A utilidade prática dessa informação é:",
    ["Dispensar a cirurgia", "Ajudar a planejar com a oncologia ginecológica uma cirurgia que preserve a fertilidade", "Indicar punção para citologia", "Fechar o diagnóstico histológico", "Indicar quimioterapia antes da cirurgia"],
    1,
    ["O risco aumentado não dispensa o tratamento.",
     "Correta: saber o tipo provável ajuda a decidir onde operar e com que extensão.",
     "Punção não é recomendada nessa situação.",
     "O modelo dá probabilidade; o diagnóstico é histológico.",
     "Não é a conduta para suspeita de borderline."],
    "O ADNEX separa benigno, borderline, estádio I, estádios II–IV e metástase.",
    R_ADNEX);

  q(D4, ADN, "Qual conjunto reúne apenas variáveis ultrassonográficas do ADNEX?",
    ["Escore de cor, índice de resistência e ascite", "Idade, ascite e sombra", "Volume uterino, ascite e número de papilas", "Escore de cor, bilateralidade e diâmetro da lesão", "Diâmetro da lesão, proporção de tecido sólido, mais de 10 lóculos, número de papilas, sombra e ascite"],
    4,
    ["O ADNEX não usa Doppler.",
     "Idade é variável clínica.",
     "O volume uterino não entra.",
     "Escore de cor e bilateralidade não entram.",
     "Correta: são as seis variáveis do ultrassom."],
    "Seis do ultrassom: tamanho, sólido, > 10 lóculos, papilas, sombra e ascite.",
    R_ADNEX);

  /* ===== 25/12 — O-RADS ===== */
  q(D5, ORA, "Cisto com um único septo completo, liso, de 6 cm, sem componente sólido e com escore de cor 2. Pelo O-RADS US v2022, a categoria é:",
    ["2", "1", "3", "4", "5"],
    0,
    ["Correta: a versão de 2022 separou o cisto bilocular liso < 10 cm, sem componente sólido, e o colocou na categoria 2, qualquer que seja o escore de cor.",
     "Categoria 1 é ovário normal.",
     "É a categoria do multilocular liso (3 lóculos ou mais) < 10 cm; na versão de 2020 o bilocular também ficava aqui.",
     "Exigiria parede ou septo irregular, ou componente sólido. Se fosse liso com ≥ 10 cm, seria 3.",
     "Não há achado de alto risco."],
    "Bilocular é um termo do O-RADS 2022. Na IOTA, um septo completo já faz a lesão ser multilocular.",
    R_ORADS);

  q(D5, ORA, "Massa anexial sólida de contorno liso, com sombra acústica e escore de cor 2. Pelo O-RADS US v2022, a categoria é:",
    ["1", "2", "3", "4", "5"],
    2,
    ["Não é achado normal.",
     "Lesão sólida não entra na categoria 2 por esse critério.",
     "Correta: na versão de 2022, a sombra em sólido liso com escore 2–3 reduz a categoria de 4 para 3; é o aspecto típico do fibroma.",
     "Seria 4 se não houvesse sombra.",
     "Seria 5 com contorno irregular ou escore 4."],
    "A sombra só ajuda o sólido LISO. Sólido irregular é O-RADS 5, com ou sem sombra.",
    R_ORADS);

  q(D5, ORA, "Cisto multilocular (6 lóculos) de 12 cm, septos e paredes lisos, sem componente sólido, escore de cor 2. A categoria O-RADS US é:",
    ["1", "2", "3", "4", "5"],
    3,
    ["Não é achado normal.",
     "Multilocular liso não entra na categoria 2.",
     "Seria 3 se medisse menos de 10 cm.",
     "Correta: multilocular liso ≥ 10 cm, com escore 1–3, é categoria 4.",
     "Não há componente sólido nem ascite."],
    "No multilocular liso, o tamanho decide: < 10 cm é 3; ≥ 10 cm é 4. Com escore 4, é 4 em qualquer tamanho.",
    R_ORADS);

  q(D5, ORA, "Duas massas multiloculares com componente sólido, sem ascite: a primeira com escore de cor 2 e a segunda com escore 3. As categorias O-RADS US são, respectivamente:",
    ["3 e 4", "4 e 5", "4 e 4", "5 e 5", "3 e 5"],
    1,
    ["Multilocular com sólido começa em 4.",
     "Correta: multilocular com sólido é 4 com escore 1–2 e 5 com escore 3–4.",
     "A segunda sobe para 5 pelo fluxo.",
     "A primeira fica em 4.",
     "A primeira não é de baixo risco."],
    "Unilocular com sólido: contam as papilas (≥ 4 é 5). Multilocular com sólido: conta o fluxo (3–4 é 5).",
    R_ORADS);

  /* ===== 26/12 — neoplasias e torção ===== */
  q(D6, TUM, "Adolescente de 17 anos com massa ovariana sólida, lobulada, unilateral, com septos fibrovasculares. O marcador mais associado à principal hipótese é:",
    ["CA 19-9", "Alfafetoproteína", "Inibina", "CEA", "Desidrogenase láctica (LDH)"],
    4,
    ["Associa-se mais a tumores mucinosos e do trato digestivo.",
     "É o marcador do tumor do seio endodérmico.",
     "É marcador do tumor de células da granulosa.",
     "Associa-se a tumores mucinosos e metástases do cólon.",
     "Correta: a principal hipótese é disgerminoma, e o LDH é o marcador clássico."],
    "Germinativos: disgerminoma → LDH; seio endodérmico → AFP; coriocarcinoma → β-hCG.",
    R_CALLEN);

  q(D6, TUM, "Mulher de 25 anos com amenorreia, engrossamento da voz e hirsutismo de início rápido; nódulo ovariano sólido de 3 cm, vascularizado. A hipótese mais provável entre as abaixo é:",
    ["Tumor de Sertoli-Leydig", "Cistadenoma seroso", "Teratoma cístico maduro", "Fibroma", "Cistadenoma mucinoso"],
    0,
    ["Correta: tumor do cordão sexual-estroma, sólido, da mulher jovem, que pode produzir androgênio e causar virilização.",
     "É cístico e não costuma produzir hormônio.",
     "Tem gordura, cabelos e sombra; não causa esse quadro.",
     "É sólido, mas em geral não funcionante e com sombras.",
     "É multilocular e não costuma virilizar."],
    "Virilização rápida não é SOP até prova em contrário. Granulosa → estrogênio; Sertoli-Leydig → androgênio.",
    R_CALLEN);

  q(D6, TUM, "Na torção anexial, o ovário aumenta e fica edemaciado principalmente porque:",
    ["A artéria é ocluída antes da veia.", "Há ruptura da cápsula ovariana.", "A veia e os linfáticos são comprimidos antes da artéria: o sangue entra e não sai.", "Há hiperestímulo pelo β-hCG.", "Há infecção associada."],
    2,
    ["A artéria, de parede mais espessa e pressão maior, resiste mais tempo.",
     "A cápsula costuma estar íntegra.",
     "Correta: a drenagem falha primeiro, o ovário incha e os folículos são empurrados para a periferia.",
     "O hiperestímulo predispõe à torção, mas não explica o edema da torção.",
     "Não é um processo infeccioso."],
    "Por isso ainda pode haver fluxo arterial no começo: Doppler com fluxo não afasta torção.",
    R_CALLEN);

  q(D6, TUM, "Mulher de 31 anos com febre, corrimento purulento e dor pélvica. Massa anexial complexa, de paredes espessas e hiperêmicas, com debris, sem separação entre tuba e ovário. O diagnóstico mais provável é:",
    ["Endometrioma", "Abscesso tubo-ovariano", "Teratoma maduro roto", "Cisto paraovariano", "Torção anexial"],
    1,
    ["Dá ecos finos e homogêneos, sem quadro infeccioso agudo.",
     "Correta: complicação da doença inflamatória pélvica; a fusão da tuba com o ovário é o ponto-chave.",
     "Teria gordura e sombra.",
     "É simples e separado do ovário.",
     "Causa dor aguda com ovário aumentado, sem corrimento purulento."],
    "Se o ovário ainda é reconhecido junto à tuba inflamada, fala-se em complexo tubo-ovariano.",
    R_CALLEN);

  /* ===== 27/12 — revisão mista ===== */
  q(D7, MIX, "Massa sólida hipoecoica com sombras em faixas, ao lado do útero. O achado que mais favorece fibroma ovariano, e não mioma subseroso pediculado, é:",
    ["Vasos em ponte entre o útero e a massa", "Dois ovários normais, separados da massa", "Presença de sombras", "Ovário desse lado não separável da massa, com estroma e folículos ao redor dela", "Ecogenicidade semelhante à do miométrio"],
    3,
    ["A ponte vascular favorece mioma.",
     "Ver os dois ovários normais favorece origem uterina.",
     "As sombras ocorrem nos dois.",
     "Correta: tecido ovariano em continuidade com a massa indica origem no ovário.",
     "Não diferencia os dois."],
    "Diante de massa sólida ao lado do útero: ache os dois ovários e procure o pedículo com Doppler.",
    R_CALLEN);

  q(D7, MIX, "Mulher em indução de ovulação, 6 dias após a captação de óvulos, com distensão abdominal e falta de ar. Ovários de 11 cm com múltiplos cistos e ascite. O diagnóstico mais provável é:",
    ["Carcinoma seroso bilateral", "Síndrome de Meigs", "Síndrome de hiperestímulo ovariano", "Abscesso tubo-ovariano bilateral", "Síndrome dos ovários policísticos"],
    2,
    ["O contexto de estimulação e o aspecto de múltiplos folículos apontam outra causa.",
     "Meigs tem tumor sólido (fibroma), ascite e derrame pleural.",
     "Correta: ovários grandes com muitos cistos, ascite e possível derrame pleural após estimulação.",
     "Não há febre nem massa inflamatória.",
     "A SOP aumenta o risco de hiperestímulo, mas não causa esse quadro."],
    "Informe o tamanho dos ovários e a quantidade de ascite; atenção à torção, mais comum nesses ovários.",
    R_CALLEN);

  q(D7, MIX, "Mulher de 36 anos com contagem de folículos antrais de 4 (soma dos dois ovários). A interpretação correta é:",
    ["Sugere reserva reduzida e prevê resposta fraca à estimulação ovariana", "Indica menopausa instalada", "Indica que não pode engravidar espontaneamente", "Indica má qualidade dos óvulos", "É o esperado para a idade"],
    0,
    ["Correta: abaixo de 5–7 sugere reserva reduzida e resposta fraca na reprodução assistida.",
     "Menopausa é diagnóstico clínico (12 meses de amenorreia).",
     "A contagem não prevê a chance de gestação espontânea.",
     "Avalia quantidade, não qualidade; a qualidade depende mais da idade.",
     "Aos 36 anos se espera um número maior."],
    "Contagem de folículos antrais: 2–10 mm, dois ovários, via transvaginal, dias 2–5 do ciclo.",
    R_CALLEN);

  q(D7, MIX, "Massa anexial sólido-cística irregular, com fluxo, em mulher de 66 anos. Para completar o exame, o mais importante é:",
    ["Medir o índice de resistência das artérias uterinas", "Contar folículos antrais", "Puncionar a lesão para citologia", "Repetir o exame em 1 ano", "Avaliar líquido livre, peritônio, omento, fígado e rins no mesmo exame"],
    4,
    ["Não muda a classificação nem a conduta.",
     "Não se aplica na pós-menopausa.",
     "Punção tem baixa acurácia e risco de disseminação.",
     "A suspeita exige encaminhamento, não espera.",
     "Correta: ascite ou nódulos peritoneais levam a O-RADS 5 e, com hidronefrose e lesões hepáticas, mudam o planejamento."],
    "Massa suspeita: suba o transdutor. A pelve sozinha não mostra a extensão da doença.",
    R_ORADS);
})();
