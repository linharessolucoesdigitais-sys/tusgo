/* Título USG — reserva de revisão, semana 3 (14 a 20/12/2026): endométrio e sangramento.
   Questões inéditas escritas pela Sofia (autoria própria). Só aparecem na revisão (revisao: true). */
(function () {
  const D1 = "2026-12-14", D2 = "2026-12-15", D3 = "2026-12-16", D4 = "2026-12-17", D5 = "2026-12-18", D6 = "2026-12-19", D7 = "2026-12-20";
  const CIC = "Endométrio no ciclo e medida", IETA = "Termos IETA", SUA = "Sangramento uterino anormal", POS = "Pós-menopausa, TH e tamoxifeno", LES = "Pólipo, hiperplasia e câncer", HSN = "Histerossonografia e 3D", MIX = "Revisão mista — endométrio";
  const R_IETA = "IETA — Leone et al., UOG 2010;35:103-12";
  const R_FIGO = "FIGO PALM-COEIN — Munro et al., IJGO 2011 e 2018";
  const R_ACOG = "ACOG Committee Opinion 734 (2018) — sangramento pós-menopausa";
  const R_FIGO_END = "FIGO 2009/2023 — estadiamento do câncer de endométrio; OMS 2020 (tumores genitais femininos)";
  const R_HSN = "AIUM/ACR/ACOG/SRU — Practice Parameter for Sonohysterography (2020)";
  const R_CALLEN = "Callen — Ultrasonography in Obstetrics and Gynecology, 6ª ed.";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref) =>
    window.QUESTOES.push({ id: "r03-" + String(++n).padStart(3, "0"), dia, area: "gine", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, extra: true, revisao: true });

  /* ===== 14/12 — endométrio no ciclo e medida ===== */
  q(D1, CIC, "Na fase secretora (lútea) de uma mulher com ciclos regulares, a espessura endometrial (camada dupla) costuma ficar entre:",
    ["1 e 4 mm", "4 e 6 mm", "7 e 16 mm", "18 e 25 mm", "Acima de 25 mm"],
    2,
    ["É a faixa menstrual/pós-menstrual.",
     "É a fase proliferativa inicial.",
     "Correta: na fase secretora o endométrio é o mais espesso do ciclo, geralmente 7–16 mm, hiperecogênico.",
     "Valores acima de ~16–18 mm na menacme pedem correlação (pólipo, hiperplasia, gestação).",
     "Muito acima do fisiológico."],
    "Na menacme não existe ponto de corte único: interprete pela fase do ciclo.",
    R_CALLEN);

  q(D1, CIC, "Usuária de implante de etonogestrel há 1 ano, assintomática, com endométrio linear de 3 mm. A interpretação correta é:",
    ["Atrofia patológica, investigar", "Efeito esperado do progestagênio", "Sinequia uterina", "Falha do método", "Gestação inicial"],
    1,
    ["Na usuária de progestagênio, endométrio fino é o esperado.",
     "Correta: implante, DIU com levonorgestrel, pílula contínua e injetável deixam o endométrio fino.",
     "Sinequia exige história de curetagem e alterações na cavidade.",
     "Endométrio fino não indica falha; ao contrário.",
     "Sem atraso nem β-hCG positivo."],
    "Antes de chamar de anormal, pergunte sobre hormônios.",
    R_CALLEN);

  q(D1, CIC, "Mulher de 29 anos com atraso menstrual de 10 dias e β-hCG positivo; à ultrassonografia transvaginal, endométrio espesso e ecogênico (decidualizado), sem saco gestacional, e anexos normais. A conduta adequada é:",
    ["Diagnosticar gravidez ectópica e indicar cirurgia",
     "Diagnosticar abortamento completo",
     "Descrever como gestação de localização desconhecida e correlacionar com β-hCG seriado e nova ultrassonografia",
     "Indicar curetagem imediata",
     "Diagnosticar hiperplasia endometrial"],
    2,
    ["Sem massa anexial nem hemoperitônio, não há como afirmar ectópica.",
     "Sem saber se houve saco antes, não se pode afirmar.",
     "Correta: pode ser gestação tópica muito inicial, abortamento ou ectópica; o seguimento define.",
     "Curetagem sem diagnóstico pode interromper uma gestação viável.",
     "Endométrio decidualizado com β positivo é reação gestacional."],
    "Endométrio espesso + β-hCG positivo + sem saco: “gestação de localização desconhecida”.",
    R_CALLEN);

  q(D1, CIC, "Ao medir o endométrio com uma lesão intracavitária (pólipo, por exemplo), pela IETA:",
    ["A lesão é excluída da medida.",
     "A lesão é incluída na medida da espessura endometrial.",
     "Mede-se só a parede anterior.",
     "Não se mede o endométrio quando há lesão.",
     "Mede-se apenas a lesão."],
    1,
    ["A IETA inclui a lesão.",
     "Correta: lesões intracavitárias entram na medida; só o líquido é excluído (medem-se as duas camadas e somam-se).",
     "A medida é da camada dupla.",
     "Mede-se e descreve-se a lesão à parte também.",
     "A espessura total e a lesão são descritas."],
    "Líquido: excluir e somar as camadas. Lesão: incluir na medida e descrevê-la à parte.",
    R_IETA);

  /* ===== 15/12 — termos IETA ===== */
  q(D2, IETA, "O “sinal da borda brilhante” (bright edge) em uma lesão intracavitária sugere:",
    ["Mioma submucoso", "Pólipo endometrial", "Câncer de endométrio", "Coágulo", "Sinequia"],
    1,
    ["Mioma é hipoecoico com sombras.",
     "Correta: interface ecogênica entre a lesão e o endométrio ao redor, típica de pólipo.",
     "Câncer costuma ter interface irregular e vasos múltiplos.",
     "Coágulo não tem borda definida nem vaso.",
     "Sinequia é uma banda que atravessa a cavidade."],
    "Pólipo: hiperecoico + borda brilhante + vaso único (pedículo).",
    R_IETA);

  q(D2, IETA, "No escore de cor da IETA, o escore 4 significa:",
    ["Sem fluxo", "Fluxo mínimo", "Fluxo moderado", "Fluxo abundante", "Fluxo apenas no miométrio"],
    3,
    ["Escore 1.",
     "Escore 2.",
     "Escore 3.",
     "Correta: escore 4 = fluxo abundante (o mesmo escore usado no MUSA e na IOTA).",
     "O escore avalia o endométrio, não o miométrio."],
    "1 nenhum · 2 mínimo · 3 moderado · 4 abundante.",
    R_IETA);

  q(D2, IETA, "Endométrio heterogêneo com cistos de forma e tamanho irregulares (cistos irregulares, IETA) é padrão mais associado a:",
    ["Fase secretora normal", "Hiperplasia com atipia ou câncer", "Endométrio atrófico", "Efeito de DIU de cobre", "Endométrio menstrual"],
    1,
    ["A fase secretora é uniforme e hiperecogênica.",
     "Correta: ecogenicidade não uniforme com cistos irregulares é sinal de alerta; cistos regulares são mais vistos em pólipo, hiperplasia sem atipia e tamoxifeno.",
     "Atrofia é fina e uniforme.",
     "DIU de cobre não gera esse padrão.",
     "Menstrual: fino, heterogêneo por sangue, sem cistos."],
    "IETA separa cistos regulares (menos suspeitos) de irregulares (mais suspeitos).",
    R_IETA);

  q(D2, IETA, "Pela IETA, a ecogenicidade “não uniforme” inclui os padrões:",
    ["Trilaminar, hiperecoico e hipoecoico",
     "Heterogêneo sem cistos, heterogêneo com cistos regulares, heterogêneo com cistos irregulares e homogêneo com cistos",
     "Somente com e sem fluxo",
     "Linear e não linear",
     "Fino e espesso"],
    1,
    ["Esses são os padrões uniformes (incluindo o isoecoico).",
     "Correta: são os padrões não uniformes descritos pela IETA.",
     "Fluxo é descrito à parte (escore de cor e padrão vascular).",
     "Descreve a linha média, não a ecogenicidade.",
     "Espessura é medida, não padrão."],
    "Uniforme: trilaminar, hiper, hipo, isoecoico. Não uniforme: heterogêneo (com ou sem cistos) ou homogêneo com cistos.",
    R_IETA);

  /* ===== 16/12 — sangramento uterino anormal ===== */
  q(D3, SUA, "Mulher de 26 anos com ciclos irregulares, hirsutismo e ovários com muitos folículos, sem lesão estrutural. Na PALM-COEIN, o sangramento é classificado como:",
    ["P (pólipo)", "C (coagulopatia)", "O (disfunção ovulatória)", "E (endometrial)", "N (não classificado)"],
    2,
    ["Sem lesão estrutural.",
     "Sem história de sangramentos nem doença da coagulação.",
     "Correta: SOP leva à anovulação → disfunção ovulatória.",
     "E é distúrbio primário do endométrio, com ciclos ovulatórios.",
     "N reúne causas raras (MAV, nicho, endometrite crônica)."],
    "PALM (estruturais, vistos na imagem) × COEIN (não estruturais).",
    R_FIGO);

  q(D3, SUA, "Na PALM-COEIN revisada (2018), o sangramento associado a nicho de cesárea (istmocele) ou a malformação arteriovenosa é classificado como:",
    ["A", "L", "I", "N", "E"],
    3,
    ["A = adenomiose.",
     "L = leiomioma.",
     "I = iatrogênico (medicações, DIU).",
     "Correta: N (não classificado) inclui nicho, MAV, endometrite crônica e hipertrofia miometrial.",
     "E = endometrial primário."],
    "Na revisão de 2018, anticoagulantes passaram de C para I; nicho e MAV ficam no N.",
    R_FIGO);

  q(D3, SUA, "Mulher de 48 anos em uso de rivaroxabana com aumento do fluxo menstrual e ultrassonografia normal. Pela PALM-COEIN de 2018, a causa é classificada como:",
    ["I (iatrogênica)", "C (coagulopatia)", "O (ovulatória)", "E (endometrial)", "N (não classificada)"],
    0,
    ["Correta: na revisão de 2018, o sangramento por anticoagulante passou de C para I, junto com os demais medicamentos e o DIU.",
     "Era assim em 2011. Hoje o C fica para as doenças da coagulação, como a de von Willebrand.",
     "Não há anovulação descrita.",
     "Não há distúrbio endometrial primário.",
     "A causa é conhecida."],
    "Pegadinha de prova: anticoagulante = I desde 2018 (em 2011 era C).",
    R_FIGO);

  q(D3, SUA, "Mulher de 64 anos com sangramento pós-menopausa e endométrio de 9 mm, sem terapia hormonal. Ao fazer o exame, o que mais deve ser avaliado além do útero?",
    ["Os rins, para hidronefrose", "Os ovários, buscando tumor produtor de estrogênio (por exemplo, tumor da granulosa)", "O fígado", "A tireoide", "Nada além do útero"],
    1,
    ["Não é prioridade neste contexto.",
     "Correta: endométrio estimulado sem fonte externa de estrogênio pode vir de tumor ovariano funcionante.",
     "Não tem relação direta.",
     "Não se avalia nesse exame.",
     "Os anexos fazem parte do exame no SUA."],
    "Endométrio espesso sem hormônio: olhe os ovários (granulosa, tecoma).",
    R_FIGO);

  /* ===== 17/12 — pós-menopausa, TH e tamoxifeno ===== */
  q(D4, POS, "Na usuária de tamoxifeno, os pequenos cistos vistos na região do “endométrio espessado” frequentemente estão localizados:",
    ["Dentro de um câncer de endométrio", "No miométrio subendometrial (alterações tipo adenomiose)", "No canal cervical", "Nos ovários", "Na bexiga"],
    1,
    ["A maioria dos casos é benigna.",
     "Correta: o tamoxifeno causa alterações subendometriais císticas; a histerossonografia mostra o endométrio verdadeiro fino.",
     "Não estão no canal cervical.",
     "Não são ovarianos.",
     "Não é a bexiga."],
    "Usuária de tamoxifeno assintomática: não rastrear de rotina; com sangramento, investigar.",
    R_ACOG);

  q(D4, POS, "Mulher com síndrome de Lynch tem risco aumentado principalmente de:",
    ["Câncer de endométrio (e colorretal)", "Mioma uterino", "Adenomiose", "Pólipo cervical", "Cisto de Naboth"],
    0,
    ["Correta: o câncer de endométrio é a neoplasia ginecológica mais associada a Lynch; o ovário também tem risco aumentado.",
     "Não há associação.",
     "Não há associação.",
     "Não há associação.",
     "Não há associação."],
    "Lynch: vigilância endometrial individualizada e cirurgia redutora de risco após a prole.",
    R_FIGO_END);

  q(D4, POS, "Por que o endométrio ≤ 4 mm, bem visualizado, é tranquilizador no sangramento pós-menopausa?",
    ["Porque exclui pólipo em 100% dos casos.",
     "Porque o valor preditivo negativo para câncer é muito alto (~99%).",
     "Porque o câncer nunca ocorre em endométrio fino.",
     "Porque dispensa seguimento mesmo com sangramento persistente.",
     "Porque substitui o exame especular."],
    1,
    ["Pólipos pequenos podem passar.",
     "Correta: o risco de câncer fica muito baixo; por isso o corte de 4 mm (ACOG).",
     "Existem cânceres em endométrio fino, principalmente o seroso.",
     "Sangramento persistente ou recorrente exige biópsia.",
     "O exame especular continua necessário."],
    "Regra: ≤ 4 mm bem visto → baixo risco; > 4 mm, mal visto ou sangramento persistente → investigar.",
    R_ACOG);

  q(D4, POS, "Mulher de 78 anos, assintomática, com pequena quantidade de líquido anecoico na cavidade uterina e endométrio fino (≤ 3 mm em cada camada). A interpretação mais provável é:",
    ["Câncer de endométrio", "Estenose cervical com pequeno acúmulo de líquido, geralmente benigno", "Hematometra por gestação", "Pólipo", "Piometra obrigatoriamente"],
    1,
    ["Endométrio fino ao redor do líquido é tranquilizador.",
     "Correta: comum na idosa; avalie as camadas ao redor do líquido; se finas e regulares, é benigno.",
     "Sem gestação na idade.",
     "Não há lesão descrita.",
     "Sem febre ou conteúdo espesso."],
    "Líquido na cavidade da idosa: meça as camadas separadas; o que importa é a espessura ao redor.",
    R_ACOG);

  /* ===== 18/12 — pólipo, hiperplasia e câncer ===== */
  q(D5, LES, "No câncer de endométrio, invasão de 50% ou mais da espessura miometrial, sem outras extensões, corresponde ao estádio FIGO 2009:",
    ["IA", "IB", "II", "IIIA", "IVA"],
    1,
    ["IA = < 50% do miométrio.",
     "Correta: IB = ≥ 50% do miométrio.",
     "II = invasão do estroma cervical.",
     "IIIA = serosa ou anexos.",
     "IVA = mucosa de bexiga ou intestino."],
    "Na FIGO 2023 o tipo histológico e o perfil molecular também entram; a invasão miometrial continua central.",
    R_FIGO_END);

  q(D5, LES, "Câncer de endométrio que invade o estroma cervical, sem atingir serosa nem anexos, é estádio FIGO:",
    ["IA", "IB", "II", "IIIB", "IVB"],
    2,
    ["Restrito ao corpo, < 50%.",
     "Restrito ao corpo, ≥ 50%.",
     "Correta: II = estroma cervical (glândulas endocervicais apenas não contam).",
     "IIIB = vagina ou paramétrio.",
     "IVB = metástase a distância."],
    "No laudo: invasão miometrial (< ou ≥ 50%), estroma cervical, serosa, anexos, líquido e linfonodos.",
    R_FIGO_END);

  q(D5, LES, "Pela OMS 2020, a hiperplasia com atipia (neoplasia intraepitelial endometrial, EIN) tem importância porque:",
    ["Regride sempre espontaneamente.",
     "Tem risco elevado de câncer coexistente ou de progressão; em geral indica-se histerectomia.",
     "É sempre causada por tamoxifeno.",
     "Não altera a conduta.",
     "É diagnosticada só pela ultrassonografia."],
    1,
    ["Sem tratamento, pode progredir.",
     "Correta: hiperplasia sem atipia × com atipia (EIN) é a divisão que muda a conduta.",
     "Tem várias causas (anovulação, obesidade, estrogênio sem progestagênio).",
     "Muda totalmente a conduta.",
     "O diagnóstico é histológico."],
    "A USG sugere; quem classifica a hiperplasia é a biópsia.",
    R_FIGO_END);

  q(D5, LES, "Mulher de 74 anos, magra, com sangramento pós-menopausa e endométrio irregular com pequeno espessamento focal em fundo atrófico. O tipo histológico que costuma aparecer nesse perfil, mais agressivo, é:",
    ["Endometrioide de baixo grau", "Seroso", "Pólipo benigno", "Leiomioma", "Hiperplasia sem atipia"],
    1,
    ["O endometrioide se associa a estrogênio, obesidade e hiperplasia.",
     "Correta: o seroso surge em endométrio atrófico de mulheres mais velhas e pode ocorrer mesmo com espessura pequena.",
     "Pólipo não é tipo histológico de câncer.",
     "Leiomioma é miometrial.",
     "Hiperplasia não é câncer."],
    "Por isso sangramento persistente exige biópsia, mesmo com endométrio fino.",
    R_FIGO_END);

  /* ===== 19/12 — histerossonografia e 3D ===== */
  q(D6, HSN, "Durante a histerossonografia, focos muito ecogênicos com reverberação posterior, que se movem para a parte mais alta (não dependente) da cavidade ao mudar a posição, correspondem a:",
    ["Pólipos", "Bolhas de ar", "Calcificações", "Restos ovulares", "Sinequias"],
    1,
    ["Pólipos não se movem livremente.",
     "Correta: bolhas sobem, brilham e reverberam; encha o cateter com soro antes de introduzir.",
     "Calcificação é fixa e dá sombra.",
     "Restos são fixos, com fluxo ou não.",
     "Sinequia é uma banda fixa."],
    "Prevenção: preencher cateter e seringa com soro, sem ar.",
    R_HSN);

  q(D6, HSN, "Na histerossonografia, como diferenciar pólipo de mioma submucoso?",
    ["Pólipo: hipoecoico com sombras; mioma: hiperecoico.",
     "Pólipo: ecogênico, recoberto pelo endométrio e sem interrupção da interface; mioma: hipoecoico, com base miometrial e camada endometrial recobrindo-o.",
     "Não há diferença à histerossonografia.",
     "O mioma desaparece com o soro.",
     "Pólipo sempre tem base larga."],
    1,
    ["Está invertido.",
     "Correta: o pólipo nasce do endométrio; o mioma vem do miométrio e empurra o endométrio, que o recobre.",
     "A distensão justamente ajuda a diferenciar.",
     "Lesões sólidas não desaparecem.",
     "Pólipos costumam ter base estreita (pedículo)."],
    "Mioma submucoso: avalie quanto está na parede (FIGO 0, 1 ou 2) e a distância até a serosa.",
    R_HSN);

  q(D6, HSN, "Na mulher pós-menopausa sem terapia hormonal, a histerossonografia pode ser feita:",
    ["Só no 1º dia de sangramento", "Em qualquer dia", "Só após 3 meses de estrogênio", "Apenas com anestesia geral", "Nunca"],
    1,
    ["Sem ciclo, não há fase a escolher.",
     "Correta: na menacme faz-se na fase proliferativa inicial; na pós-menopausa sem TH, em qualquer dia (com TH sequencial, após o sangramento).",
     "Não precisa preparo hormonal.",
     "É exame ambulatorial.",
     "É muito útil na investigação do sangramento pós-menopausa."],
    "Menacme: após a menstruação, antes da ovulação, com gravidez excluída.",
    R_HSN);

  q(D6, HSN, "A histerossalpingossonografia com espuma (HyFoSy) é usada principalmente para:",
    ["Avaliar a patência tubária", "Medir a espessura endometrial", "Estadiar câncer de colo", "Avaliar o feto", "Substituir a mamografia"],
    0,
    ["Correta: a espuma ecogênica percorre as tubas; a passagem para o peritônio mostra a patência.",
     "A espessura é medida sem contraste.",
     "Não é o objetivo.",
     "Não se faz em gestante.",
     "Sem relação."],
    "Alternativa sem radiação e sem iodo à histerossalpingografia, útil na investigação de infertilidade.",
    R_HSN);

  /* ===== 20/12 — revisão mista ===== */
  q(D7, MIX, "Mulher de 32 anos com hipomenorreia e infertilidade após curetagens repetidas; endométrio fino, irregular, com áreas de interrupção da linha endometrial. A hipótese principal é:",
    ["Síndrome de Asherman (sinequias intrauterinas)", "Hiperplasia endometrial", "Pólipo endometrial", "Adenomiose", "Gestação inicial"],
    0,
    ["Correta: curetagem + hipomenorreia/amenorreia + endométrio fino e interrompido; histerossonografia ou 3D mostram as bandas.",
     "Hiperplasia é espessa.",
     "Pólipo é lesão focal ecogênica.",
     "Adenomiose é miometrial.",
     "Sem dados de gestação."],
    "Sinequias: bandas que cruzam a cavidade distendida; a histeroscopia trata.",
    R_CALLEN);

  q(D7, MIX, "Mulher de 35 anos com SOP, anovulação crônica há anos, obesa, com endométrio de 18 mm e sangramento irregular. A preocupação principal é:",
    ["Gestação ectópica", "Hiperplasia endometrial ou câncer, pela exposição estrogênica sem oposição", "Mioma submucoso", "Atrofia", "Nenhuma: é fisiológico"],
    1,
    ["Não há dados de gestação.",
     "Correta: anovulação = sem progesterona; o endométrio cresce sem oposição; indica-se avaliação histológica.",
     "Não foi descrito nódulo.",
     "Endométrio espesso não é atrófico.",
     "18 mm com sangramento irregular nessa paciente não deve ser ignorado."],
    "Fatores de risco: obesidade, anovulação, nuliparidade, diabetes, tamoxifeno, Lynch.",
    R_FIGO_END);

  q(D7, MIX, "Usuária de DIU de cobre bem posicionado, com sangramento aumentado e endométrio normal. Pela PALM-COEIN, a classificação é:",
    ["P", "L", "I (iatrogênico)", "C", "N"],
    2,
    ["Sem pólipo.",
     "Sem mioma.",
     "Correta: o DIU (de cobre ou hormonal) causando sangramento é iatrogênico.",
     "Sem coagulopatia nem anticoagulante.",
     "A causa é conhecida."],
    "Sempre descreva a posição do DIU (fundo, distância ao fundo, haste no canal ou não).",
    R_FIGO);

  q(D7, MIX, "Mulher de 70 anos com dor pélvica e febre; cavidade uterina distendida por conteúdo ecogênico com focos de gás. A hipótese principal e o que lembrar no laudo são:",
    ["Hematometra benigna; nada a acrescentar",
     "Piometra; associação com estenose cervical e, às vezes, câncer de endométrio ou de colo",
     "Pólipo gigante; acompanhar",
     "Adenomiose; tratar com progestagênio",
     "Gestação; dosar β-hCG"],
    1,
    ["Febre e gás sugerem infecção.",
     "Correta: após drenar, é preciso investigar a causa da obstrução (inclusive neoplasia).",
     "Pólipo não causa febre nem gás.",
     "Adenomiose não causa esse quadro.",
     "Improvável aos 70 anos."],
    "Coleção na cavidade da idosa: hematometra, hidrometra ou piometra; sempre pense no que obstrui o colo.",
    R_CALLEN);
})();
