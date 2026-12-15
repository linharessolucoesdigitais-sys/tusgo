/* Título USG — reserva de revisão, semana 2 (07 a 13/12/2026): útero e colo.
   Questões inéditas escritas pela Sofia (autoria própria). Só aparecem na revisão (revisao: true). */
(function () {
  const D1 = "2026-12-07", D2 = "2026-12-08", D3 = "2026-12-09", D4 = "2026-12-10", D5 = "2026-12-11", D6 = "2026-12-12", D7 = "2026-12-13";
  const ANA = "Anatomia e técnica", MUSA = "Miométrio e termos MUSA", MIO = "Miomas e FIGO", ADE = "Adenomiose (MUSA revisado)", SAR = "Mioma × sarcoma e Doppler", COL = "Colo uterino", MIX = "Revisão mista — útero";
  const R_MUSA = "MUSA — Van den Bosch et al., UOG 2015;46:284-98";
  const R_MUSA22 = "MUSA revisado — Harmsen et al., UOG 2022;60:118-31";
  const R_FIGO = "FIGO PALM-COEIN — Munro et al., IJGO 2011 e 2018";
  const R_ESHRE = "ESHRE/ESGE — Grimbizis et al., Hum Reprod 2013;28:2032-44";
  const R_FIGO_COLO = "FIGO 2018 — estadiamento do câncer de colo (Bhatla et al., IJGO 2019)";
  const R_SAR = "Ludovisi et al., UOG 2019;54:676-87 (sarcoma uterino à USG); ACOG 2021 (morcelamento)";
  const R_ANAT = "Callen — Ultrasonography in Obstetrics and Gynecology, 6ª ed.";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref) =>
    window.QUESTOES.push({ id: "r02-" + String(++n).padStart(3, "0"), dia, area: "gine", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, extra: true, revisao: true });

  /* ===== 07/12 — anatomia e técnica ===== */
  q(D1, ANA, "Pela classificação ESHRE/ESGE, útero com contorno externo normal e indentação interna do fundo maior que 50% da espessura da parede uterina é classificado como:",
    ["Útero normal", "Útero arqueado", "Útero septado", "Útero bicorporal (bicorno)", "Útero dismórfico em T"],
    2,
    ["Útero normal não tem indentação interna significativa.",
     "A ESHRE/ESGE não usa mais “arqueado” como classe separada; indentação pequena é considerada normal.",
     "Correta: contorno externo normal (ou indentação externa < 50%) + indentação interna > 50% da espessura da parede = septado.",
     "Bicorporal exige indentação EXTERNA do fundo > 50% da espessura da parede.",
     "Útero em T tem paredes laterais espessas e cavidade estreita, sem septo."],
    "O corte coronal 3D é o padrão: ver o contorno externo do fundo decide entre septado e bicorporal.",
    R_ESHRE);

  q(D1, ANA, "A fossa ovárica (de Waldeyer), onde o ovário costuma ficar na nulípara, é limitada:",
    ["Anteriormente pelos vasos ilíacos externos e posteriormente pelo ureter e pelos vasos ilíacos internos",
     "Anteriormente pela bexiga e posteriormente pelo reto",
     "Pelo ligamento redondo de ambos os lados",
     "Pela veia renal e pela aorta",
     "Pelo colo uterino e pela vagina"],
    0,
    ["Correta: os vasos ilíacos internos servem de referência para achar o ovário; o ureter passa logo atrás.",
     "Bexiga e reto limitam a pelve inteira, não a fossa ovárica.",
     "O ligamento redondo vai ao canal inguinal, à frente.",
     "São estruturas retroperitoneais altas.",
     "Colo e vagina são mediais e inferiores."],
    "Ovário difícil de achar: procure medial aos vasos ilíacos internos; após gestações ele pode mudar de posição.",
    R_ANAT);

  q(D1, ANA, "No exame pélvico por via abdominal, a bexiga muito cheia:",
    ["Melhora sempre a avaliação do endométrio.",
     "Pode comprimir e deslocar o útero, alterar a medida do endométrio e afastar os ovários do campo, além de causar desconforto.",
     "É indispensável para o exame transvaginal.",
     "Não interfere em nada.",
     "Aumenta a atenuação do feixe."],
    1,
    ["Repleção moderada basta; em excesso, distorce.",
     "Correta: o ideal é a bexiga cobrindo o fundo uterino, sem hiperdistensão.",
     "Na via transvaginal, a bexiga deve estar vazia.",
     "Interfere na posição e nas medidas.",
     "A urina atenua pouco e gera reforço posterior (janela acústica)."],
    "Via abdominal: bexiga moderadamente cheia (janela). Via transvaginal: bexiga vazia.",
    R_ANAT);

  q(D1, ANA, "Pequena quantidade de líquido livre no fundo de saco posterior, em mulher de 28 anos no 16º dia do ciclo, assintomática, corresponde mais provavelmente a:",
    ["Hemoperitônio por gravidez ectópica", "Achado fisiológico pós-ovulatório", "Ascite por neoplasia ovariana", "Doença inflamatória pélvica", "Endometriose profunda"],
    1,
    ["Sem atraso menstrual, dor ou líquido espesso/volumoso, ectópica não é a primeira hipótese.",
     "Correta: após a ovulação é comum pequena lâmina anecoica no fundo de saco.",
     "Ascite neoplásica costuma vir com massa e volume maior.",
     "DIP vem com dor, febre e achados tubários.",
     "Endometriose não se diagnostica por líquido livre."],
    "Pequeno e anecoico na fase lútea: fisiológico. Ecogênico, com coágulo ou volume grande: pense em sangue.",
    R_ANAT);

  /* ===== 08/12 — miométrio e termos MUSA ===== */
  q(D2, MUSA, "Pelo MUSA, os cistos miometriais devem ser descritos quanto ao conteúdo como:",
    ["Simples ou complexos, apenas",
     "Anecoicos, de baixa ecogenicidade, em vidro fosco ou mistos, além do tamanho e da localização",
     "Benignos ou malignos",
     "Com ou sem papila",
     "Apenas pelo número"],
    1,
    ["O MUSA detalha mais o conteúdo.",
     "Correta: a ecogenicidade do conteúdo (como em vidro fosco = sangue) ajuda a sugerir adenomiose.",
     "MUSA descreve; não classifica malignidade.",
     "Papila é termo da IOTA (ovário).",
     "Número sozinho não basta."],
    "Cisto miometrial com conteúdo em vidro fosco, subendometrial: fortemente sugestivo de adenomiose.",
    R_MUSA);

  q(D2, MUSA, "Pelo MUSA, a espessura das paredes uterinas anterior e posterior deve ser medida:",
    ["No corte transversal, em qualquer altura",
     "No mesmo corte sagital, perpendicular à cavidade, da serosa até o endométrio, na maior espessura",
     "Incluindo o endométrio",
     "Só quando há mioma",
     "Pela via abdominal obrigatoriamente"],
    1,
    ["O padrão é o sagital, para comparar as duas paredes na mesma imagem.",
     "Correta: comparar as paredes no mesmo corte permite descrever assimetria (sinal indireto de adenomiose).",
     "O endométrio é medido à parte.",
     "A medida faz parte da descrição do miométrio em qualquer exame com suspeita.",
     "A via transvaginal é a preferida."],
    "Assimetria anteroposterior sem mioma que explique → pense em adenomiose.",
    R_MUSA);

  q(D2, MUSA, "Na avaliação da zona juncional pela ultrassonografia 3D (MUSA), registram-se:",
    ["Só a espessura do endométrio",
     "A espessura máxima e mínima da zona juncional e a diferença entre elas, além de interrupções e infiltração",
     "O volume ovariano",
     "O índice de pulsatilidade das uterinas",
     "Apenas se a zona juncional é visível ou não"],
    1,
    ["A zona juncional é miometrial, não endometrial.",
     "Correta: JZmáx, JZmín e JZdif; zona juncional irregular, interrompida ou não visível também é descrita.",
     "Não tem relação com a zona juncional.",
     "Doppler não define a zona juncional.",
     "Além da visibilidade, medidas e regularidade são descritas."],
    "Zona juncional irregular ou interrompida é sinal indireto de adenomiose.",
    R_MUSA);

  q(D2, MUSA, "Na descrição MUSA de uma lesão miometrial, a “borda” (rim) da lesão pode ser:",
    ["Hipoecoica ou hiperecoica", "Papilar ou lisa", "Calcificada apenas", "Sólida ou cística", "Ovoide ou redonda"],
    0,
    ["Correta: o MUSA descreve contorno (regular/irregular) e, separadamente, a borda (rim) hipo ou hiperecoica.",
     "Papila é termo de lesão anexial (IOTA).",
     "Calcificação é uma possibilidade, mas o termo é borda hiper/hipoecoica.",
     "Isso descreve o conteúdo, não a borda.",
     "Forma da lesão é outro item."],
    "Mioma: bem definido, contorno regular, sombras de borda, fluxo circunferencial. Adenomiose: mal definida, cistos, sombras em leque, fluxo translesional.",
    R_MUSA);

  /* ===== 09/12 — miomas e FIGO ===== */
  q(D3, MIO, "Mioma submucoso com menos de 50% do volume intramural (mais da metade dentro da cavidade) é FIGO:",
    ["0", "1", "2", "3", "4"],
    1,
    ["FIGO 0 é pediculado, totalmente intracavitário.",
     "Correta: FIGO 1 = submucoso séssil, < 50% intramural.",
     "FIGO 2 = ≥ 50% intramural.",
     "FIGO 3 = 100% intramural, tocando o endométrio.",
     "FIGO 4 = intramural puro, sem tocar o endométrio nem a serosa."],
    "0 pediculado · 1 < 50% na parede · 2 ≥ 50% na parede · 3 encosta no endométrio · 4 só parede.",
    R_FIGO);

  q(D3, MIO, "Mioma subseroso pediculado (preso ao útero por um pedículo) é FIGO:",
    ["5", "6", "7", "8", "2–5"],
    2,
    ["FIGO 5 = subseroso ≥ 50% intramural.",
     "FIGO 6 = subseroso < 50% intramural.",
     "Correta: FIGO 7 = subseroso pediculado.",
     "FIGO 8 = outros (cervical, parasita, ligamento largo).",
     "2–5 = transmural (toca endométrio e serosa)."],
    "Pediculado no anexo: procure o pedículo vascular ligado ao útero (sinal da ponte vascular) para não confundir com tumor ovariano.",
    R_FIGO);

  q(D3, MIO, "Mulher de 72 anos com nódulo uterino de 3 cm com calcificação grosseira periférica (“em casca de ovo”) e sombra posterior intensa, estável há anos. A interpretação mais provável é:",
    ["Sarcoma uterino", "Mioma calcificado (degeneração com calcificação)", "Adenomiose", "Câncer de endométrio", "Corpo estranho"],
    1,
    ["Calcificação grosseira e estabilidade são sinais tranquilizadores.",
     "Correta: miomas antigos na pós-menopausa calcificam com frequência.",
     "Adenomiose não forma nódulo calcificado.",
     "O endométrio não foi descrito como alterado.",
     "Sem história de procedimento, não é a hipótese."],
    "Calcificação no mioma = evolução crônica e benigna; o que preocupa é crescimento na pós-menopausa.",
    R_FIGO);

  q(D3, MIO, "Mulher com histórico de miomectomia laparoscópica com morcelamento apresenta nódulos sólidos peritoneais com aspecto de mioma, separados do útero. Pela FIGO, esses miomas são:",
    ["FIGO 6", "FIGO 7", "FIGO 8 (parasitas)", "FIGO 2–5", "Não classificáveis"],
    2,
    ["FIGO 6 é ligado ao útero.",
     "FIGO 7 tem pedículo ligado ao útero.",
     "Correta: mioma parasita (sem ligação com o útero) entra no FIGO 8, assim como o cervical e o do ligamento largo.",
     "Transmural é uterino.",
     "O FIGO 8 existe justamente para esses casos."],
    "Lembre que fragmentos morcelados podem implantar no peritônio; em suspeita de sarcoma, morcelamento é evitado.",
    R_FIGO);

  /* ===== 10/12 — adenomiose ===== */
  q(D4, ADE, "Pelo MUSA revisado (2022), para diagnosticar adenomiose à ultrassonografia é necessário:",
    ["Pelo menos um sinal direto",
     "Pelo menos três sinais indiretos",
     "Útero aumentado de volume",
     "Fluxo translesional ao Doppler",
     "Confirmação por ressonância"],
    0,
    ["Correta: sinais diretos (cistos miometriais, ilhas hiperecoicas, linhas e brotos ecogênicos subendometriais) são os que confirmam; os indiretos só sugerem.",
     "Sinais indiretos podem vir de outras causas (miomas, artefato).",
     "Útero globoso é sinal indireto.",
     "Fluxo translesional ajuda, mas é indireto.",
     "A ultrassonografia transvaginal sozinha permite o diagnóstico."],
    "Direto = tecido endometrial no miométrio. Indireto = consequência (útero globoso, assimetria, sombras em leque, zona juncional irregular, fluxo translesional).",
    R_MUSA22);

  q(D4, ADE, "Pelo MUSA revisado, a extensão da adenomiose é descrita pela porcentagem do volume uterino acometido, nas faixas:",
    ["< 10%, 10–20%, > 20%", "< 25%, 25–50%, > 50%", "< 33%, > 33%", "Leve, moderada e grave, sem porcentagem", "Focal ou difusa, apenas"],
    1,
    ["Faixas inventadas.",
     "Correta: estimativa subjetiva do volume acometido em < 25%, 25–50% e > 50%.",
     "Não é a divisão usada.",
     "O MUSA revisado propõe a porcentagem.",
     "Focal/difusa descreve o tipo; a extensão é outro item."],
    "Laudo de adenomiose: localização, tipo (focal/difusa), camada (interna/média/externa), extensão (%) e adenomiomas.",
    R_MUSA22);

  q(D4, ADE, "Adenomiose do miométrio externo (que parte da serosa), na parede posterior, associa-se com frequência a:",
    ["Endometriose profunda posterior (retrocervical, retossigmoide)", "Mioma submucoso", "Pólipo endometrial", "Síndrome dos ovários policísticos", "Hiperplasia endometrial"],
    0,
    ["Correta: a forma externa costuma ser uma extensão da endometriose profunda; procure nódulos no compartimento posterior.",
     "Não há associação específica.",
     "Pólipo é lesão endometrial.",
     "Não tem relação.",
     "Hiperplasia é endometrial."],
    "Adenomiose interna (zona juncional) × externa (serosa, ligada à endometriose profunda): o MUSA revisado separa as duas.",
    R_MUSA22);

  q(D4, ADE, "O “sinal do ponto de interrogação” (útero em retroflexão acentuada, com o fundo voltado para trás e para baixo) sugere:",
    ["Mioma subseroso", "Endometriose profunda posterior com adenomiose", "Útero bicorno", "Gestação ectópica", "Prolapso uterino"],
    1,
    ["O mioma não puxa o fundo para trás dessa forma.",
     "Correta: aderências posteriores fixam o fundo no fundo de saco; frequentemente há adenomiose associada.",
     "Malformação não produz esse formato.",
     "Não tem relação.",
     "No prolapso o útero desce, mas não forma o sinal."],
    "Viu o sinal? Faça o deslizamento (sliding sign) e procure nódulos retrocervicais e no retossigmoide.",
    R_MUSA22);

  /* ===== 11/12 — mioma × sarcoma ===== */
  q(D5, SAR, "Qual achado ultrassonográfico é mais sugestivo de sarcoma do que de mioma?",
    ["Calcificações grosseiras", "Sombras de borda e sombras em leque internas", "Áreas císticas irregulares de necrose dentro de lesão sólida heterogênea, com vascularização interna desorganizada", "Fluxo apenas circunferencial", "Contorno regular e bem definido"],
    2,
    ["Calcificações favorecem mioma.",
     "Sombras em leque são típicas de mioma.",
     "Correta: necrose irregular (áreas anecoicas irregulares) com fluxo interno abundante e desorganizado lembra sarcoma.",
     "Fluxo circunferencial favorece mioma.",
     "Lesão bem definida e regular favorece mioma."],
    "Sarcoma: lesão grande, solitária, heterogênea, mal definida, com necrose e fluxo central irregular, sem sombras.",
    R_SAR);

  q(D5, SAR, "Sobre o tamanho do mioma e o risco de sarcoma, assinale a CORRETA:",
    ["Todo mioma acima de 10 cm deve ser tratado como sarcoma.",
     "O tamanho isolado não define malignidade; pesam mais crescimento na pós-menopausa e aspecto atípico.",
     "Mioma pequeno nunca é sarcoma.",
     "Crescimento na menacme é sinal de malignidade.",
     "Sarcoma só ocorre em mioma prévio."],
    1,
    ["Miomas benignos podem ser muito grandes.",
     "Correta: o contexto (pós-menopausa, crescimento sem TH) e o aspecto importam mais que o tamanho.",
     "É raro, mas qualquer lesão atípica merece atenção.",
     "Na menacme, crescer é comum (estrogênio, gestação).",
     "A maioria dos sarcomas nasce de novo, não de mioma prévio."],
    "Crescimento rápido na menacme quase sempre é benigno; na pós-menopausa, investigar.",
    R_SAR);

  q(D5, SAR, "Diante de lesão miometrial atípica, com suspeita de sarcoma à ultrassonografia, o exame complementar mais indicado é:",
    ["Tomografia sem contraste", "Ressonância magnética com difusão e contraste", "Histerossalpingografia", "Nova ultrassonografia em 1 ano", "Mamografia"],
    1,
    ["A TC tem pouca resolução de contraste para o miométrio.",
     "Correta: a RM com difusão (DWI) e contraste ajuda a diferenciar mioma degenerado de sarcoma.",
     "Avalia tubas e cavidade, não miométrio.",
     "Seguimento longo atrasa um possível diagnóstico de câncer.",
     "Não tem relação."],
    "Mioma degenerado pode imitar sarcoma à USG; a RM é o próximo passo.",
    R_SAR);

  q(D5, SAR, "Por que a suspeita de sarcoma deve constar no laudo antes de uma cirurgia de mioma?",
    ["Porque contraindica qualquer cirurgia.",
     "Porque o morcelamento de um sarcoma não suspeitado pode disseminar o tumor pelo peritônio e piorar o prognóstico.",
     "Porque o sarcoma sempre exige radioterapia antes.",
     "Porque muda apenas o tipo de anestesia.",
     "Não precisa constar; a cirurgia resolve."],
    1,
    ["A cirurgia continua indicada, mas muda a técnica.",
     "Correta: sem suspeita, pode-se fragmentar a peça na cavidade; com suspeita, retira-se inteira.",
     "Não é regra.",
     "O impacto é na técnica cirúrgica.",
     "O laudo orienta a escolha da técnica."],
    "Frase útil no laudo: “lesão com características atípicas; sugere-se complementação com RM antes de conduta cirúrgica”.",
    R_SAR);

  /* ===== 12/12 — colo uterino ===== */
  q(D6, COL, "Pela FIGO 2018, tumor de colo uterino visível, restrito ao colo, com maior dimensão de 3 cm é estádio:",
    ["IA2", "IB1", "IB2", "IB3", "IIA1"],
    2,
    ["IA é microscópico (invasão ≤ 5 mm).",
     "IB1 é ≤ 2 cm.",
     "Correta: IB2 = > 2 cm e ≤ 4 cm.",
     "IB3 = > 4 cm.",
     "IIA exige invasão dos 2/3 superiores da vagina."],
    "IB1 ≤ 2 · IB2 > 2–4 · IB3 > 4 cm. Imagem (USG/RM) pode ser usada para o tamanho na FIGO 2018.",
    R_FIGO_COLO);

  q(D6, COL, "Câncer de colo com linfonodos pélvicos metastáticos, sem outras extensões, é estádio FIGO 2018:",
    ["IB3", "IIB", "IIIB", "IIIC1", "IVB"],
    3,
    ["IB3 não considera linfonodos.",
     "IIB é paramétrio.",
     "IIIB é parede pélvica ou hidronefrose.",
     "Correta: IIIC1 = linfonodos pélvicos; IIIC2 = para-aórticos (com r para imagem e p para patologia).",
     "IVB é metástase a distância."],
    "A FIGO 2018 criou o IIIC: linfonodo positivo sobe o estádio independentemente do tamanho do tumor.",
    R_FIGO_COLO);

  q(D6, COL, "Lesão multicística no colo, com componente sólido vascularizado entre os cistos, que se estende profundamente no estroma, em mulher com corrimento aquoso abundante. A hipótese que NÃO pode ser descartada é:",
    ["Cistos de Naboth simples", "Adenocarcinoma de desvio mínimo (adenoma maligno)", "Pólipo endocervical", "Hematometra", "Estenose cervical"],
    1,
    ["Cistos de Naboth são superficiais, sem componente sólido vascular.",
     "Correta: cistos profundos com componente sólido vascularizado e hidrorreia levantam essa suspeita; indica-se RM e biópsia.",
     "O pólipo é intracanal, alongado, com pedículo.",
     "Hematometra é coleção na cavidade.",
     "A estenose não forma lesão multicística."],
    "Naboth: anecoico, superficial, avascular, assintomático. Componente sólido com fluxo muda tudo.",
    R_FIGO_COLO);

  q(D6, COL, "Invasão do paramétrio no câncer de colo, sem atingir a parede pélvica, define estádio FIGO:",
    ["IIA", "IIB", "IIIA", "IIIB", "IVA"],
    1,
    ["IIA é vagina (2/3 superiores), sem paramétrio.",
     "Correta: IIB = paramétrio, sem parede pélvica.",
     "IIIA = terço inferior da vagina.",
     "IIIB = parede pélvica e/ou hidronefrose.",
     "IVA = mucosa de bexiga ou reto."],
    "Paramétrio muda a conduta: a partir do IIB, geralmente quimiorradiação em vez de cirurgia.",
    R_FIGO_COLO);

  /* ===== 13/12 — revisão mista ===== */
  q(D7, MIX, "Nódulo miometrial bem definido, homogêneo e muito hiperecoico, com atenuação posterior, sem fluxo interno, em mulher de 58 anos. A hipótese mais provável é:",
    ["Sarcoma", "Lipoleiomioma", "Adenomiose focal", "Pólipo endometrial", "Hematoma"],
    1,
    ["Sarcoma é heterogêneo, com necrose e fluxo.",
     "Correta: o componente de gordura deixa o mioma muito ecogênico; costuma aparecer na pós-menopausa.",
     "Adenomiose é mal definida, com cistos e sombras em leque.",
     "O pólipo está na cavidade, não no miométrio.",
     "Hematoma miometrial sem trauma ou cirurgia é improvável."],
    "Lipoleiomioma: nódulo hiperecoico bem definido no miométrio; a RM confirma gordura.",
    R_FIGO);

  q(D7, MIX, "Massa sólida no canal cervical, ligada por um pedículo vascular que vem da cavidade uterina, com colo dilatado, em mulher com sangramento intenso e cólica. O diagnóstico mais provável é:",
    ["Câncer de colo IB3", "Mioma submucoso pediculado em expulsão (“mioma parido”)", "Cisto de Naboth gigante", "Gestação cervical", "Adenomiose"],
    1,
    ["O câncer nasce do colo, sem pedículo vindo da cavidade.",
     "Correta: mioma FIGO 0 que desce pelo canal; o Doppler mostra o pedículo saindo do corpo uterino.",
     "Naboth é cístico.",
     "Sem gestação descrita.",
     "Adenomiose não forma massa pediculada."],
    "Siga o pedículo com o Doppler: de onde ele vem diz a origem da lesão.",
    R_FIGO);

  q(D7, MIX, "Sobre miomas na gestação, é correto afirmar:",
    ["Todos os miomas regridem na gestação.",
     "O crescimento ocorre principalmente no 1º trimestre; a maioria se mantém estável depois.",
     "Miomas nunca causam dor na gestação.",
     "Não precisam ser descritos no laudo obstétrico.",
     "Miomas fúndicos sempre impedem o parto vaginal."],
    1,
    ["Alguns crescem, outros não; regressão total não é a regra.",
     "Correta: o crescimento é mais comum no início da gestação; dor aguda sugere degeneração rubra.",
     "A degeneração rubra é causa clássica de dor.",
     "Devem constar número, tamanho, localização e relação com a placenta e o colo.",
     "O que pode impedir o parto vaginal é mioma prévio (segmento inferior/colo), não fúndico."],
    "Laudo: maior mioma, localização (FIGO), relação com placenta e segmento inferior, sinais de degeneração.",
    R_FIGO);

  q(D7, MIX, "Na pós-menopausa, sem terapia hormonal, espera-se do útero:",
    ["Aumento de volume e endométrio espesso",
     "Redução de volume, relação corpo/colo próxima de 1:1 e endométrio fino",
     "Volume igual ao da menacme",
     "Miomas crescendo",
     "Zona juncional mais espessa"],
    1,
    ["Endométrio espesso sem TH exige investigação.",
     "Correta: o útero atrofia; o corpo diminui e se aproxima do tamanho do colo.",
     "O volume cai com a falta de estrogênio.",
     "Miomas tendem a regredir; crescimento preocupa.",
     "A zona juncional não se espessa com a menopausa."],
    "Na pós-menopausa, o que cresce merece atenção: endométrio, mioma ou ovário.",
    R_ANAT);
})();
