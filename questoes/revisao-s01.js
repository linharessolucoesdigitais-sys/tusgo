/* Título USG — reserva de revisão, semana 1 (30/11 a 06/12/2026): física e Doppler.
   Questões inéditas escritas pela Sofia (autoria própria). NÃO entram no pós-aula nem em simulados/treinos:
   aparecem só na revisão, junto com uma questão errada do mesmo tema (revisao: true).
   Campos: id, dia, area, tema, enunciado, alternativas[5], correta (0–4), explicacoes[5], comentario, ref. */
(function () {
  const D1 = "2026-11-30", D2 = "2026-12-01", D3 = "2026-12-02", D4 = "2026-12-03", D5 = "2026-12-04", D6 = "2026-12-05", D7 = "2026-12-06";
  const FIS = "Física básica", TRA = "Transdutores e resolução", IMG = "Imagem e artefatos", SEG = "Artefatos e segurança", DOP = "Princípios do Doppler", AJU = "Ajustes do Doppler e índices", MIX = "Revisão mista";
  const R_KREMKAU = "Kremkau — Sonography Principles and Instruments, 10ª ed.";
  const R_BMUS = "BMUS — Guidelines for the safe use of diagnostic ultrasound equipment (2009, revisão 2010)";
  const R_ISUOG_DOP = "ISUOG Practice Guidelines — uso do Doppler em obstetrícia (UOG 2013;41:233-9)";
  let n = 0;
  const q = (dia, tema, enunciado, alternativas, correta, explicacoes, comentario, ref) =>
    window.QUESTOES.push({ id: "r01-" + String(++n).padStart(3, "0"), dia, area: "fis", tema, enunciado, alternativas, correta, explicacoes, comentario, ref, extra: true, revisao: true });

  /* ===== 30/11 — física básica ===== */
  q(D1, FIS, "Um eco retorna ao transdutor 26 µs após a emissão do pulso, em tecido mole. A que profundidade está o refletor?",
    ["1 cm", "2 cm", "4 cm", "13 cm", "26 cm"],
    1,
    ["1 cm corresponde a 13 µs (ida e volta).",
     "Correta: regra dos 13 µs por centímetro de profundidade (o som percorre 2 cm, ida e volta, em 13 µs a 1.540 m/s); 26 µs → 2 cm.",
     "4 cm exigiria 52 µs.",
     "Confunde o tempo com a profundidade.",
     "Ignora a velocidade do som e o trajeto de ida e volta."],
    "Equação da distância: profundidade = velocidade × tempo ÷ 2. Em tecido mole, 13 µs por centímetro.",
    R_KREMKAU);

  q(D1, FIS, "Um feixe de 5 MHz atravessa 4 cm de tecido mole (coeficiente de atenuação ≈ 0,5 dB/cm/MHz) até o refletor. Qual a atenuação aproximada só no trajeto de ida?",
    ["2,5 dB", "5 dB", "10 dB", "20 dB", "40 dB"],
    2,
    ["Usa só a metade do coeficiente.",
     "Esquece a profundidade (4 cm).",
     "Correta: 0,5 × 5 MHz × 4 cm = 10 dB (o trajeto de volta somaria mais 10 dB).",
     "Seria o valor de ida e volta.",
     "Multiplica errado (dobra duas vezes)."],
    "Atenuação ≈ 0,5 dB × MHz × cm. Por isso a frequência alta não penetra: dobrar a frequência dobra a perda.",
    R_KREMKAU);

  q(D1, FIS, "Na interface entre tecido mole e ar (alça intestinal com gás), praticamente todo o feixe é refletido. Isso se deve a:",
    ["Diferença pequena de impedância acústica", "Diferença muito grande de impedância acústica", "Refração intensa", "Absorção do feixe pelo ar", "Velocidade do som igual nos dois meios"],
    1,
    ["Diferença pequena reflete pouco (por exemplo, gordura × músculo).",
     "Correta: a impedância do ar é milhares de vezes menor que a do tecido; quanto maior a diferença, maior a fração refletida (≈ 99,9%).",
     "Refração depende de incidência oblíqua e de diferença de velocidade; não explica a reflexão total.",
     "O ar não “absorve” o feixe: ele o reflete.",
     "A velocidade no ar (≈ 330 m/s) é muito menor que no tecido."],
    "Mesma razão do gel: sem ele, a camada de ar entre transdutor e pele reflete quase todo o som.",
    R_KREMKAU);

  q(D1, FIS, "Sobre período e frequência da onda de ultrassom, assinale a CORRETA:",
    ["Período e frequência são diretamente proporcionais.",
     "O período é determinado pelo meio de propagação.",
     "Período é o inverso da frequência; um transdutor de 5 MHz tem período de 0,2 µs.",
     "A frequência muda quando o som passa de um tecido para outro.",
     "O operador ajusta o período pelo controle de ganho."],
    2,
    ["São inversamente proporcionais (T = 1/f).",
     "Período e frequência dependem da fonte (transdutor), não do meio.",
     "Correta: T = 1/f → 1 / 5.000.000 s = 0,2 µs.",
     "A frequência se mantém; o que muda entre os meios é a velocidade e o comprimento de onda.",
     "Ganho amplifica os ecos recebidos e não altera a onda emitida."],
    "Fonte determina frequência e período; meio determina velocidade; os dois juntos determinam o comprimento de onda.",
    R_KREMKAU);

  /* ===== 01/12 — transdutores e resolução ===== */
  q(D2, TRA, "Um pulso tem 3 ciclos e comprimento de onda de 0,3 mm. Qual a resolução axial esperada?",
    ["0,1 mm", "0,3 mm", "0,45 mm", "0,9 mm", "1,8 mm"],
    2,
    ["Divide pelo número de ciclos em vez de multiplicar.",
     "É o comprimento de onda, não a resolução.",
     "Correta: comprimento espacial do pulso = 3 × 0,3 = 0,9 mm; resolução axial = metade = 0,45 mm.",
     "0,9 mm é o comprimento do pulso inteiro; a resolução é a metade dele.",
     "Dobra em vez de dividir."],
    "Resolução axial = comprimento espacial do pulso ÷ 2. Menos ciclos (bom amortecimento) e frequência maior → melhor resolução axial.",
    R_KREMKAU);

  q(D2, TRA, "Ecos falsos “de preenchimento” dentro de um cisto pequeno, vindos do tecido vizinho que está ao lado do plano de corte (na espessura do feixe), devem-se à resolução:",
    ["Axial", "Lateral", "De elevação (espessura do corte)", "Temporal", "De contraste"],
    2,
    ["A axial separa pontos ao longo do feixe.",
     "A lateral separa pontos lado a lado dentro do plano.",
     "Correta: o feixe tem espessura; o que está acima ou abaixo do plano “entra” na imagem (artefato de volume parcial). Transdutores matriciais focam também nessa direção.",
     "Temporal é a capacidade de acompanhar movimento (frame rate).",
     "Resolução de contraste é distinguir tons de cinza parecidos."],
    "Cisto com ecos finos que somem ao centralizar e girar o transdutor: pense em volume parcial (espessura do feixe).",
    R_KREMKAU);

  q(D2, TRA, "Sobre o comprimento da zona próxima (zona de Fresnel) de um feixe não focalizado, é correto afirmar:",
    ["Diminui quando se aumenta a frequência.",
     "Aumenta com maior diâmetro do elemento e com maior frequência.",
     "Não depende do diâmetro do transdutor.",
     "Corresponde à região de maior divergência do feixe.",
     "É igual em todos os transdutores de mesma marca."],
    1,
    ["Frequência maior alonga a zona próxima.",
     "Correta: zona próxima ≈ D² × f / (4 × c); elemento largo e frequência alta → zona próxima longa e menor divergência depois.",
     "Depende do diâmetro ao quadrado.",
     "A divergência ocorre na zona distante (Fraunhofer).",
     "Depende das características físicas de cada transdutor."],
    "Frequência alta: além de melhor resolução axial, o feixe diverge menos na profundidade.",
    R_KREMKAU);

  q(D2, TRA, "A camada de acoplamento (matching layer) na face do transdutor:",
    ["Reduz o número de ciclos do pulso.",
     "Tem impedância intermediária entre o cristal e a pele e espessura de ¼ do comprimento de onda, aumentando a transmissão do som.",
     "Focaliza o feixe na zona focal escolhida.",
     "Gera a voltagem que excita o cristal.",
     "Substitui a necessidade de gel."],
    1,
    ["Quem encurta o pulso é a camada de amortecimento (backing), atrás do cristal.",
     "Correta: a impedância do cristal é muito maior que a da pele; a camada intermediária (λ/4) reduz a reflexão na face do transdutor.",
     "O foco vem da lente acústica e do atraso eletrônico entre elementos.",
     "A voltagem vem do pulsador do aparelho.",
     "O gel continua necessário para eliminar o ar entre transdutor e pele."],
    "Na frente: matching layer (transmissão). Atrás: backing (pulso curto, melhor resolução axial).",
    R_KREMKAU);

  /* ===== 02/12 — imagem e artefatos ===== */
  q(D3, IMG, "Um lipoma volumoso na parede abdominal faz a interface profunda (fáscia) parecer “degrau” mais profundo do que o tecido ao lado. O artefato é de:",
    ["Reverberação", "Velocidade de propagação (o som é mais lento na gordura)", "Lobo lateral", "Imagem em espelho", "Anisotropia"],
    1,
    ["Reverberação gera linhas repetidas e equidistantes.",
     "Correta: na gordura (≈ 1.450 m/s) o eco demora mais; o aparelho assume 1.540 m/s e coloca a interface mais profunda.",
     "Lobo lateral coloca ecos dentro de estruturas anecoicas.",
     "Espelho duplica a estrutura atrás de um refletor forte.",
     "Anisotropia é a variação de brilho de tendões conforme o ângulo."],
    "Som lento (gordura) → estrutura aparece mais profunda; som rápido → mais superficial.",
    R_KREMKAU);

  q(D3, IMG, "Sobre o reforço acústico posterior, assinale a CORRETA:",
    ["Só ocorre atrás de lesões líquidas.",
     "Também pode aparecer atrás de lesões sólidas pouco atenuantes, como fibroadenoma ou linfoma.",
     "É causado por reflexão intensa na parede posterior.",
     "Aumenta quando se desliga o TGC.",
     "Indica malignidade quando presente em lesão sólida."],
    1,
    ["Sólidos homogêneos e pouco atenuantes também o produzem.",
     "Correta: o reforço só indica que a lesão atenua menos que o tecido ao lado; não prova que é líquida.",
     "É menor atenuação, não maior reflexão.",
     "O TGC compensa a atenuação média e não cria o reforço.",
     "Fibroadenomas benignos frequentemente têm reforço."],
    "Para chamar de cisto: anecoico + parede fina + reforço + sem fluxo ao Doppler. Um sinal sozinho não basta.",
    R_KREMKAU);

  q(D3, IMG, "Aumentar a persistência (média de quadros, frame averaging) no modo B:",
    ["Melhora a resolução axial.",
     "Deixa a imagem mais suave e com menos ruído, mas borra estruturas que se movem rápido (coração fetal).",
     "Aumenta a penetração.",
     "Reduz o índice térmico.",
     "Aumenta a taxa de quadros."],
    1,
    ["Persistência não muda o pulso.",
     "Correta: soma quadros sucessivos; bom para órgãos parados, ruim para movimento.",
     "Penetração depende de frequência e potência.",
     "É processamento da imagem; não muda a energia emitida.",
     "A taxa de quadros continua a mesma; a imagem fica “lenta”."],
    "Ecocardiografia fetal: persistência baixa. Pelve e mama: pode subir.",
    R_KREMKAU);

  q(D3, IMG, "Ao aumentar muito a PRF (ou reduzir a profundidade do campo) em paciente com estruturas profundas muito refletoras, ecos de pulsos anteriores chegam depois do novo pulso e aparecem superficialmente. Esse artefato é:",
    ["Ambiguidade de profundidade (range ambiguity)", "Reverberação", "Cauda de cometa", "Sombra de borda", "Volume parcial"],
    0,
    ["Correta: o aparelho atribui o eco tardio ao último pulso e o coloca raso. Reduzir a PRF ou aumentar a profundidade corrige.",
     "Reverberação: ecos repetidos entre duas interfaces fortes.",
     "Cauda de cometa: reverberação muito curta (cristais de colesterol, adenomiomatose).",
     "Sombra de borda nasce nas laterais de estruturas curvas.",
     "Volume parcial vem da espessura do feixe."],
    "Ecos estranhos dentro de cisto que mudam ao alterar a profundidade do campo → pense em ambiguidade de profundidade.",
    R_KREMKAU);

  /* ===== 03/12 — artefatos e segurança ===== */
  q(D4, SEG, "Segundo a BMUS, no exame obstétrico, a partir de qual valor de índice térmico o tempo de exposição deve começar a ser limitado?",
    ["0,3", "0,7", "1,5", "2,5", "3,0"],
    1,
    ["Abaixo de 0,7 não há restrição de tempo.",
     "Correta: TI acima de 0,7 → limitar o tempo (quanto maior o TI, menor o tempo aceitável); acima de 3,0 o exame obstétrico não é recomendado.",
     "1,5 já exige tempo bem curto, mas a restrição começa antes.",
     "2,5 permite só cerca de 1 minuto.",
     "Acima de 3,0 não se recomenda o exame."],
    "Mantra: TI ≤ 0,7 e MI ≤ 0,7 sempre que possível, como ALARA na prática.",
    R_BMUS);

  q(D4, SEG, "Antes de 10 semanas de gestação, qual índice térmico é o mais adequado para acompanhar?",
    ["TIB (osso)", "TIC (osso craniano)", "TIS (tecidos moles)", "MI", "Nenhum, pois o embrião não tem osso"],
    2,
    ["TIB vale quando há osso fetal ossificado no foco (a partir de ~10 semanas).",
     "TIC é para osso próximo da superfície (transcraniano em adulto).",
     "Correta: sem ossificação, o tecido aquecido é mole; usa-se o TIS.",
     "MI é para efeitos mecânicos, não térmicos.",
     "O índice térmico continua importante; só muda qual se acompanha."],
    "Até 10 semanas: TIS. Depois: TIB (osso fetal no feixe).",
    R_BMUS);

  q(D4, SEG, "O índice mecânico (MI) é especialmente relevante quando:",
    ["Há gás no tecido examinado, como agentes de contraste com microbolhas, pulmão ou intestino neonatal.",
     "O exame é feito em modo M.",
     "O transdutor tem frequência alta e o tecido é ósseo.",
     "O exame dura mais de 30 minutos.",
     "Usa-se a imagem harmônica."],
    0,
    ["Correta: o risco mecânico (cavitação) depende de núcleos de gás; com contraste ou tecido aerado, MI baixo é essencial.",
     "O modo M tem pouca energia média; o MI não é maior por isso.",
     "MI cresce com frequência mais baixa (MI = pressão negativa ÷ √f).",
     "MI não depende do tempo; quem acumula com o tempo é o efeito térmico.",
     "A harmônica não é a situação crítica para o MI."],
    "TI = aquecimento (cresce com o tempo). MI = cavitação (cresce com gás e com frequência baixa).",
    R_BMUS);

  q(D4, SEG, "Lobos de grade (grating lobes) diferem dos lobos laterais (side lobes) porque:",
    ["Aparecem só em transdutores de elemento único.",
     "Ocorrem em transdutores de múltiplos elementos (arrays), devido ao espaçamento regular entre os elementos.",
     "Dependem só do ganho.",
     "Produzem sombra acústica.",
     "Sempre surgem atrás de estruturas calcificadas."],
    1,
    ["Os lobos laterais é que existem em elementos únicos.",
     "Correta: arrays geram lobos de grade pelo espaçamento dos elementos; os dois colocam ecos falsos dentro de estruturas anecoicas.",
     "Ganho alto evidencia, mas não causa o artefato.",
     "Geram ecos falsos, não sombra.",
     "Aparecem perto de refletores fortes fora do eixo, em qualquer região."],
    "Ambos: energia fora do feixe principal → ecos em bexiga, cisto e saco gestacional. Mudar o ângulo e usar harmônica ajudam.",
    R_KREMKAU);

  /* ===== 04/12 — princípios do Doppler ===== */
  q(D5, DOP, "O mesmo vaso é estudado com Doppler de 2,5 MHz e depois de 5 MHz, com mesmo ângulo e mesma velocidade de fluxo. O desvio Doppler com 5 MHz será:",
    ["A metade", "Igual", "O dobro", "Quatro vezes maior", "Zero"],
    2,
    ["Frequência maior aumenta o desvio.",
     "O desvio depende diretamente de f₀.",
     "Correta: Δf = 2·f₀·v·cos θ / c; dobrar f₀ dobra Δf.",
     "A relação é linear, não quadrática.",
     "Zero só com ângulo de 90°."],
    "Por isso a frequência alta tem mais aliasing (o desvio cresce e ultrapassa o limite de Nyquist mais cedo).",
    R_KREMKAU);

  q(D5, DOP, "O limite de Nyquist no Doppler pulsado corresponde a:",
    ["O dobro da PRF", "Metade da PRF", "A frequência do transdutor", "A velocidade máxima do sangue", "Metade da frequência do transdutor"],
    1,
    ["Seria o inverso da regra.",
     "Correta: o maior desvio que pode ser medido sem aliasing é PRF/2.",
     "A frequência do transdutor não define o limite.",
     "A velocidade do sangue é o que se quer medir.",
     "Confunde frequência emitida com frequência de repetição."],
    "Desvio > PRF/2 → aliasing. Soluções: subir a escala (PRF), baixar a linha de base, reduzir a frequência, aumentar o ângulo, usar o contínuo.",
    R_KREMKAU);

  q(D5, DOP, "Sobre o que cada modalidade Doppler representa, assinale a CORRETA:",
    ["O Doppler colorido mostra a velocidade de pico de cada pixel.",
     "O Doppler colorido mostra a velocidade média estimada em cada ponto; o espectral mostra todas as velocidades ao longo do tempo, inclusive o pico.",
     "O Doppler de amplitude informa direção e velocidade.",
     "O espectral não permite medir a velocidade de pico.",
     "O colorido não sofre aliasing."],
    1,
    ["O colorido estima a média (autocorrelação), não o pico.",
     "Correta: por isso as medidas de velocidade e índices são sempre feitas no espectral.",
     "O power mostra só a intensidade (quantidade de hemácias), sem direção.",
     "É exatamente o espectral que mede o pico sistólico.",
     "O colorido também sofre aliasing (inversão de cor)."],
    "Colorido: mapa e direção. Espectral: números (pico, IP, IR).",
    R_KREMKAU);

  q(D5, DOP, "O alargamento espectral (preenchimento da janela) pode ser causado por todos os itens abaixo, EXCETO:",
    ["Volume de amostra muito grande, encostando nas paredes do vaso",
     "Turbulência após uma estenose",
     "Ganho Doppler excessivo",
     "Volume de amostra pequeno no centro de um vaso com fluxo laminar",
     "Amostra posicionada junto à parede do vaso"],
    3,
    ["Amostra grande capta velocidades lentas das paredes.",
     "Turbulência mistura velocidades e preenche a janela.",
     "Ganho alto “borra” o traçado.",
     "Correta: é a situação ideal; o fluxo laminar no centro tem velocidades parecidas e a janela fica limpa.",
     "Junto à parede, as velocidades são baixas e variadas."],
    "Janela preenchida nem sempre é doença: confira o tamanho e a posição do volume de amostra e o ganho.",
    R_KREMKAU);

  /* ===== 05/12 — ajustes do Doppler e índices ===== */
  q(D6, AJU, "Na artéria uterina, a velocidade sistólica máxima é 80 cm/s e a diastólica final, 20 cm/s. O índice de resistência (IR) é:",
    ["0,25", "0,50", "0,75", "1,33", "4,00"],
    2,
    ["Divide D por S.",
     "Erro de conta.",
     "Correta: IR = (S − D) / S = (80 − 20) / 80 = 0,75.",
     "Seria S ÷ (S − D): fórmula invertida.",
     "É a relação S/D, outro índice."],
    "IR = (S − D)/S; S/D = S ÷ D; IP = (S − D)/média. Diástole zero: IR = 1 e S/D infinito, mas o IP continua calculável.",
    R_KREMKAU);

  q(D6, AJU, "Quando a diástole está ausente (fluxo diastólico zero) na artéria umbilical, qual índice continua útil para seguimento numérico?",
    ["Relação S/D", "Índice de resistência", "Índice de pulsatilidade", "Velocidade diastólica final", "Nenhum, só o aspecto da onda"],
    2,
    ["S/D vai ao infinito quando D = 0.",
     "IR fica fixo em 1,0, sem nuance.",
     "Correta: o IP usa a velocidade média no denominador e segue variando, por isso é o índice preferido em obstetrícia.",
     "É zero; não diferencia casos.",
     "O IP continua mensurável e útil."],
    "É uma das razões para o IP ser o padrão nas curvas fetais (umbilical, ACM, uterinas, ducto venoso).",
    R_ISUOG_DOP);

  q(D6, AJU, "Segundo a ISUOG, as medidas Doppler fetais devem ser feitas:",
    ["Em uma única onda, a de maior pico",
     "Em pelo menos 3 ondas consecutivas e semelhantes, com o feto sem movimentos respiratórios ou corporais",
     "Durante movimentos respiratórios fetais, para aumentar o sinal",
     "Sempre com ângulo de 60°",
     "Com a escala no máximo para evitar aliasing"],
    1,
    ["Uma onda isolada não é reprodutível.",
     "Correta: ondas uniformes, feto quieto e em apneia; a respiração fetal altera muito os índices.",
     "Os movimentos respiratórios mudam a forma da onda; espere o feto parar.",
     "Para índices, o ângulo deve ser o menor possível (idealmente próximo de 0°).",
     "Escala exagerada achata a onda e piora a precisão."],
    "Checklist do Doppler fetal: feto quieto, ângulo pequeno, amostra adequada, 3 a 5 ondas iguais, escala e velocidade de varredura ajustadas.",
    R_ISUOG_DOP);

  q(D6, AJU, "Qual a forma correta de regular o ganho do Doppler colorido?",
    ["Deixar no mínimo para evitar artefato.",
     "Aumentar até aparecer ruído colorido no tecido parado e, então, reduzir um pouco até sumir.",
     "Sempre no máximo.",
     "Igualar ao ganho do modo B.",
     "Ajustar só a escala; o ganho não interfere."],
    1,
    ["Ganho baixo pode esconder fluxo lento (falso “sem fluxo”).",
     "Correta: é o ponto de maior sensibilidade sem ruído.",
     "Ganho máximo enche a imagem de cor falsa e transborda os vasos.",
     "São controles independentes.",
     "O ganho muda muito a sensibilidade ao fluxo."],
    "Antes de afirmar “ausência de fluxo” (torção, restos, nódulo): ganho no ponto certo, escala baixa, filtro baixo e caixa pequena.",
    R_KREMKAU);

  /* ===== 06/12 — revisão mista ===== */
  q(D7, MIX, "Na imagem harmônica tecidual, o aparelho forma a imagem a partir de:",
    ["Ecos na mesma frequência emitida",
     "Ecos no dobro da frequência emitida, gerados pela propagação não linear no tecido",
     "Ecos na metade da frequência emitida",
     "Sinais de Doppler",
     "Ecos vindos apenas da superfície da pele"],
    1,
    ["É a imagem fundamental (convencional).",
     "Correta: a segunda harmônica (2f₀) nasce no próprio tecido, mais no centro do feixe, por isso reduz lobos laterais, reverberação e ruído.",
     "Sub-harmônicos não são a base da harmônica tecidual.",
     "É técnica de modo B.",
     "A harmônica quase não se forma na superfície, por isso reduz a reverberação das camadas superficiais."],
    "Harmônica: limpa cistos e a bexiga, ajuda em obesas; tende a perder um pouco de penetração.",
    R_KREMKAU);

  q(D7, MIX, "Uma redução de 6 dB na intensidade significa que ela ficou:",
    ["Na metade", "Em um quarto", "Em um décimo", "Em um centésimo", "Igual"],
    1,
    ["3 dB = metade.",
     "Correta: cada 3 dB divide por 2; 6 dB = ½ × ½ = ¼.",
     "10 dB = um décimo.",
     "20 dB = um centésimo.",
     "Qualquer valor em dB diferente de zero muda a intensidade."],
    "Tabela rápida: 3 dB = ½; 6 dB = ¼; 10 dB = 1/10; 20 dB = 1/100.",
    R_KREMKAU);

  q(D7, MIX, "Lesão de 1 cm a 9 cm de profundidade, no abdome de paciente obesa, aparece com bordas laterais borradas. O ajuste que mais melhora a resolução lateral nesse ponto é:",
    ["Aumentar o ganho geral",
     "Posicionar a zona focal na profundidade da lesão",
     "Aumentar a faixa dinâmica",
     "Aumentar a persistência",
     "Usar o zoom de leitura (read zoom)"],
    1,
    ["Ganho clareia, não afina o feixe.",
     "Correta: o feixe é mais estreito no foco; resolução lateral = largura do feixe naquela profundidade.",
     "Faixa dinâmica muda o contraste.",
     "Persistência suaviza o ruído.",
     "O zoom de leitura só amplia pixels já adquiridos."],
    "Resolução lateral = largura do feixe → foco na lesão (ou logo abaixo dela).",
    R_KREMKAU);

  q(D7, MIX, "No Doppler pulsado, para medir velocidade com correção de ângulo, o cursor de ângulo deve ser:",
    ["Perpendicular ao feixe",
     "Paralelo à parede do vaso (direção do fluxo)",
     "Paralelo ao feixe Doppler",
     "Sempre a 0°, independentemente do vaso",
     "Desnecessário quando há aliasing"],
    1,
    ["O cursor se alinha ao vaso, não ao feixe.",
     "Correta: alinhado ao fluxo, com ângulo resultante ≤ 60° para limitar o erro.",
     "Assim o ângulo calculado seria sempre zero, falsamente.",
     "Zero só se o feixe estiver realmente paralelo ao vaso.",
     "O aliasing é corrigido de outra forma; o ângulo continua necessário."],
    "Velocidade absoluta (ACM, por exemplo): cursor alinhado ao vaso e ângulo o menor possível. Índices (IP, IR) não dependem do ângulo.",
    R_KREMKAU);
})();
