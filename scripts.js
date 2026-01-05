const movies = [
    {
        title: "O Massacre da Serra Elétrica",
        image: "Images/massacre.jpg",
        description: "Um grupo de jovens acaba se tornando vítima de uma família de canibais liderada pelo aterrorizante Leatherface, em uma casa isolada no Texas.",
        duration: "1h 23m",
        year: 1974,
        rating: "100%",
        date: "16/01/2025"
    },
    {
        title: "A Escolha",
        image: "Images/escolha.jpg",
        description: "Um homem marcado por perdas se apaixona por sua nova vizinha, mas o relacionamento é colocado à prova quando uma tragédia inesperada muda suas vidas para sempre.",
        duration: "1h 51m",
        year: 2016,
        rating: "100%",
        date: "17/01/2025"
    },
    {
        title: "Sob o Mesmo Céu",
        image: "Images/ceu.jpg",
        description: "Um consultor militar retorna ao Havaí para supervisionar um projeto espacial e acaba revivendo sentimentos do passado enquanto se envolve em um novo romance.",
        duration: "1h 45m",
        year: 2015,
        rating: "65%",
        date: "18/01/2025"
    },
    {
        title: "Nosferatu",
        description: "Um vampiro misterioso espalha terror ao se apaixonar obsessivamente por uma jovem mulher, trazendo morte e loucura por onde passa.",
        duration: "1h 34m",
        year: 1922,
        date: "19/01/2025",
        rating: "90%",
        image: "Images/nos.jpg"
    },
    {
        title: "Até a Próxima Vez",
        description: "Dois jovens de mundos completamente diferentes se conhecem por acaso e vivem um romance intenso, marcado por encontros, despedidas e a incerteza do futuro.",
        duration: "1h 36m",
        year: 2022,
        date: "20/01/2025",
        rating: "65%",
        image: "Images/ate.jpg",
    },
    {
        title: "O Senhor dos Anéis: A Sociedade do Anel",
        description: "Um jovem hobbit parte em uma jornada épica para destruir um anel poderoso que ameaça mergulhar o mundo nas trevas.",
        duration: "2h 58m",
        duration: "2h 58m",
        year: 2001,
        date: "22/01/2025",
        rating: "94%",
        image: "Images/senhor.jpg"
    },
    {
        title: "Uma Parede Entre Nós",
        description: "Dois jovens que vivem em países diferentes acabam se conectando de forma inesperada. Mesmo separados por uma parede física e cultural, eles descobrem que sentimentos podem atravessar qualquer barreira.",
        duration: "1h 38m",
        year: 2024,
        date: "22/01/2025",
        rating: "95%",
        image: "Images/parede.jpg"
    },
    {
        title: "Mergulhando no Amor",
        description: "Uma jovem aceita um novo trabalho e acaba se envolvendo com um homem reservado, descobrindo um romance que surge de forma inesperada.",
        duration: "1h 39m",
        year: 2022,
        date: "23/01/2025",
        rating: "68%",
        image: "Images/mergulhando.jpg"
    },
    {
        title: "Fomos Canções",
        description: "Uma jovem enfrenta recomeços, amizades e um antigo amor que reaparece, obrigando-a a lidar com sentimentos mal resolvidos.",
        duration: "1h 50m",
        year: 2021,
        date: "27/01/2025",
        rating: "60%",
        image: "Images/fomos.jpg"
    },
    {
        title: "Pulp Fiction",
        description: "Histórias entrelaçadas de criminosos, um boxeador e um casal improvável se cruzam em Los Angeles, misturando violência, humor ácido e diálogos marcantes.",
        duration: "2h 34m",
        year: 1994,
        date: "28/01/2025",
        rating: "100%",
        image: "Images/pulp.jpg"
    },
    {
        title: "Perfume de Mulher",
        description: "Um estudante aceita acompanhar um oficial aposentado e cego durante um fim de semana intenso, que acaba se transformando em uma jornada de amizade, aprendizado e redenção.",
        duration: "2h 36m",
        year: 1992,
        date: "26/01/2025",
        rating: "100%",
        image: "Images/perfume.jpg"
    },
    {
        title: "À Procura da Felicidade",
        description: "Um pai enfrenta dificuldades extremas enquanto luta para criar o filho e conquistar uma chance de mudar de vida, guiado pela perseverança e esperança.",
        duration: "1h 57m",
        year: 2006,
        date: "29/01/2025",
        rating: "100%",
        image: "Images/felicidade.jpg"
    },
    {
        title: "O Farol",
        description: "Dois homens isolados em um farol passam a enfrentar paranoia, conflitos e delírios enquanto a sanidade de ambos é colocada à prova.",
        duration: "1h 49m",
        year: 2019,
        date: "20/01/2025",
        rating: "100%",
        image: "Images/farol.jpg"
    },
    {
        title: "Drive",
        description: "Um motorista habilidoso que trabalha para criminosos se envolve em uma situação perigosa ao tentar proteger uma mulher e seu filho.",
        duration: "1h 40m",
        year: 2011,
        date: "31/01/2025",
        rating: "85%",
        image: "Images/drive.jpg"
    },
    {
        title: "O Lugar Onde Tudo Termina",
        description: "Um jovem retorna à sua cidade natal e se envolve em um triângulo amoroso marcado por segredos, conflitos familiares e escolhas difíceis.",
        duration: "1h 56m",
        year: 2012,
        date: "02/02/2025",
        rating: "100%",
        image: "Images/termina.jpg"
    },
    {
        title: "Forrest Gump",
        description: "Um homem simples relata momentos marcantes de sua vida enquanto participa, sem perceber, de acontecimentos importantes da história dos Estados Unidos.",
        duration: "2h 22m",
        year: 1994,
        date: "03/02/2025",
        rating: "100%",
        image: "Images/gump.jpg"
    },
    {
        title: "Amor ao Primeiro Beijo",
        description: "Uma jovem que perde a memória todos os dias vive um romance desafiador com um homem que tenta fazê-la se apaixonar repetidamente.",
        duration: "1h 39m",
        year: 2004,
        date: "11/02/2025",
        rating: "74%",
        image: "Images/beijo.jpg"
    },
    {
        title: "O Pianista",
        description: "Um talentoso pianista judeu luta para sobreviver durante a ocupação nazista em meio à destruição e ao horror da Segunda Guerra Mundial.",
        duration: "2h 30m",
        year: 2002,
        date: "18/02/2025",
        rating: "100%",
        image: "Images/pianista.jpg"
    },
    {
        title: "Maxinne",
        description: "Uma jovem ambiciosa busca fama a qualquer custo enquanto enfrenta consequências violentas em um mundo marcado por excessos e obsessão.",
        duration: "1h 44m",
        year: 2024,
        date: "19/02/2025",
        rating: "70%",
        image: "Images/maxinne.jpg"
    },
    {
        title: "O Diário de uma Paixão",
        description: "Um casal de origens diferentes vive um romance intenso que desafia o tempo, as escolhas e as barreiras impostas pela vida.",
        duration: "2h 03m",
        year: 2004,
        date: "19/02/2025",
        rating: "100%",
        image: "Images/paixao.jpg"
    },
    {
        title: "O Quiosque",
        description: "Um jovem se envolve em uma relação intensa e problemática que o leva a enfrentar decisões perigosas e consequências inesperadas.",
        duration: "1h 45m",
        year: 2024,
        date: "23/02/2025",
        rating: "60%",
        image: "Images/quiosque.jpg"
    },
    {
        title: "A Última Carta de Amor",
        description: "Uma jornalista descobre cartas antigas que revelam um romance intenso do passado, conectando duas histórias de amor separadas pelo tempo.",
        duration: "1h 50m",
        year: 2021,
        date: "28/02/2025",
        rating: "100%",
        image: "Images/carta.jpg"
    },
    {
        title: "Agente Oculto",
        description: "Um agente da CIA se torna alvo de uma caçada mortal após descobrir segredos comprometedores dentro da própria agência.",
        duration: "2h 02m",
        year: 2022,
        date: "05/03/2025",
        rating: "100%",
        image: "Images/agente.jpg"
    },
    {
        title: "Loucura de Amor",
        description: "Uma jovem se envolve em um relacionamento intenso que rapidamente se transforma em obsessão e decisões perigosas.",
        duration: "1h 36m",
        year: 2021,
        date: "06/03/2025",
        rating: "75%",
        image: "Images/loucura.jpg"
    },
    {
        title: "Missão Impossível",
        description: "Um agente secreto recebe uma missão extremamente perigosa que coloca sua lealdade à prova e pode mudar o destino de muitas vidas.",
        duration: "1h 50m",
        year: 1996,
        date: "07/03/2025",
        rating: "80%",
        image: "Images/missao.jpg"
    },
    {
        title: "Amor a Toda Prova",
        description: "Um homem tenta reconquistar a esposa com a ajuda de um amigo inesperado, aprendendo novas formas de lidar com amor e relacionamentos.",
        duration: "1h 58m",
        year: 2011,
        date: "17/03/2025",
        rating: "80%",
        image: "Images/prova.jpg"
    },
    {
        title: "E Se Fosse Verdade",
        description: "Um homem passa a dividir seu apartamento com o espírito de uma mulher que tenta descobrir o que realmente aconteceu com ela.",
        duration: "1h 53m",
        year: 2005,
        date: "20/04/2025",
        rating: "75%",
        image: "Images/verdade.jpg"
    },
    {
        title: "Lagoa Azul",
        description: "Dois jovens acabam isolados em uma ilha paradisíaca e crescem juntos, descobrindo o amor enquanto aprendem a sobreviver.",
        duration: "1h 44m",
        year: 1980,
        date: "20/04/2025",
        rating: "95%",
        image: "Images/lagoa.jpg"
    },
    {
        title: "O Melhor de Mim",
        description: "Dois antigos namorados se reencontram após muitos anos e precisam lidar com sentimentos não resolvidos e escolhas do passado.",
        duration: "1h 58m",
        year: 2014,
        date: "21/04/2025",
        rating: "100%",
        image: "Images/melhor.jpg"
    },
    {
        title: "A Lista da Minha Vida",
        description: "Uma jovem revisita sonhos e desejos antigos ao tentar cumprir uma lista que pode mudar completamente sua forma de ver a vida.",
        duration: "1h 57m",
        year: 2022,
        date: "25/04/2025",
        rating: "70%",
        image: "Images/lista.jpg"
    },
    {
        title: "Não Fale o Mal",
        description: "Uma família aceita um convite aparentemente inocente que aos poucos se transforma em uma experiência perturbadora e assustadora.",
        duration: "1h 37m",
        year: 2022,
        date: "26/04/2025",
        rating: "70%",
        image: "Images/mal.jpg"
    },
    {
        title: "Eu Queria Ter Sua Vida",
        description: "Dois amigos trocam de corpos inesperadamente e precisam lidar com as consequências de viver a vida um do outro.",
        duration: "1h 52m",
        year: 2011,
        date: "29/04/2025",
        rating: "70%",
        image: "Images/vida.jpg"
    },
    {
        title: "Meia-Noite em Paris",
        description: "Um escritor viaja a Paris e passa a viver experiências mágicas que o conectam com artistas e épocas do passado.",
        duration: "1h 34m",
        year: 2011,
        date: "04/05/2025",
        rating: "100%",
        image: "Images/paris.jpg"
    },
    {
        title: "O Show de Truman",
        description: "Um homem descobre que sua vida inteira é parte de um programa de televisão e começa a questionar a própria realidade.",
        duration: "1h 43m",
        year: 1998,
        date: "09/05/2025",
        rating: "100%",
        image: "Images/truman.jpg"
    },
    {
        title: "Barbie",
        description: "Uma boneca que vive em um mundo perfeito passa a questionar sua existência ao entrar em contato com a realidade humana.",
        duration: "1h 54m",
        year: 2023,
        date: "10/05/2025",
        rating: "100%",
        image: "Images/barbie.jpg"
    },
    {
        title: "O Máskara",
        description: "Um homem tímido encontra uma máscara misteriosa que libera uma personalidade caótica e cheia de poderes inesperados.",
        duration: "1h 41m",
        year: 1994,
        date: "11/05/2025",
        rating: "100%",
        image: "Images/maskara.jpg"
    },
    {
        title: "Psicopata Americano",
        description: "Um executivo de Wall Street leva uma vida dupla enquanto mergulha em uma espiral de violência, obsessão e vazio emocional.",
        duration: "1h 42m",
        year: 2000,
        date: "11/05/2025",
        rating: "100%",
        image: "Images/americano.jpg"
    },
    {
        title: "Fome de Poder",
        description: "Um vendedor ambicioso enxerga uma oportunidade única e constrói um império ao transformar uma pequena lanchonete em uma grande rede.",
        duration: "1h 55m",
        year: 2016,
        date: "20/05/2025",
        rating: "100%",
        image: "Images/fome.jpg"
    },
    {
        title: "De Olhos Bem Fechados",
        description: "Um médico se envolve em uma jornada psicológica intensa após um evento inesperado abalar seu casamento e suas certezas.",
        duration: "2h 39m",
        year: 1999,
        date: "21/05/2025",
        rating: "100%",
        image: "Images/fechados.jpg"
    },
    {
        title: "Dois Caras Legais",
        description: "Dois detetives improvisados se envolvem em uma investigação caótica enquanto tentam resolver um crime em meio a situações absurdas.",
        duration: "1h 56m",
        year: 2016,
        date: "25/05/2025",
        rating: "85%",
        image: "Images/legais.jpg"
    },
    {
        title: "Amor e Outras Drogas",
        description: "Um vendedor mulherengo se envolve com uma mulher independente e descobre que o amor pode ser mais complexo do que imaginava.",
        duration: "1h 52m",
        year: 2010,
        date: "30/05/2025",
        rating: "100%",
        image: "Images/drogas.jpg"
    },
    {
        title: "Como Se Fosse a Primeira Vez",
        description: "Um homem se apaixona por uma mulher que perde a memória diariamente e decide conquistá-la todas as manhãs.",
        duration: "1h 39m",
        year: 2004,
        date: "01/06/2025",
        rating: "100%",
        image: "Images/primeira.jpg"
    },
    {
        title: "Herege",
        description: "Duas jovens missionárias se veem presas em um jogo psicológico perigoso ao enfrentar um homem que desafia suas crenças e limites.",
        duration: "1h 51m",
        year: 2024,
        date: "01/06/2025",
        rating: "100%",
        image: "Images/herege.jpg"
    },
    {
        title: "9½ Semanas de Amor",
        description: "Uma mulher se envolve em um relacionamento intenso e provocador que mistura desejo, controle e limites emocionais.",
        duration: "1h 57m",
        year: 1986,
        date: "02/06/2025",
        rating: "100%",
        image: "Images/semanas.jpg"
    },
    {
        title: "O Homem que Copiava",
        description: "Um jovem tímido se envolve em um plano inesperado para conquistar a mulher que ama, enfrentando escolhas arriscadas.",
        duration: "2h 03m",
        year: 2003,
        date: "05/06/2025",
        rating: "100%",
        image: "Images/copiava.jpg"
    },
    {
        title: "Um Lugar Bem Longe Daqui",
        description: "Uma jovem cresce isolada em uma região selvagem enquanto se torna suspeita de um crime que muda sua vida.",
        duration: "2h 05m",
        year: 2022,
        date: "06/06/2025",
        rating: "100%",
        image: "Images/daqui.jpg"
    },
    {
        title: "Scarface",
        description: "Um imigrante ambicioso constrói um império do crime movido por poder, dinheiro e uma ascensão marcada pela violência.",
        duration: "2h 50m",
        year: 1983,
        date: "16/06/2025",
        rating: "100%",
        image: "Images/scarface.jpg"
    },
    {
        title: "Show de Vizinha",
        description: "Um adolescente certinho se apaixona pela nova vizinha e acaba se envolvendo em situações inesperadas e fora de controle.",
        duration: "1h 49m",
        year: 2004,
        date: "19/06/2025",
        rating: "75%",
        image: "Images/vizinha.jpg"
    },
    {
        title: "Interestelar",
        description: "Um grupo de astronautas parte em uma missão espacial arriscada para garantir a sobrevivência da humanidade.",
        duration: "2h 49m",
        year: 2014,
        date: "25/06/2025",
        rating: "100%",
        image: "Images/interestelar.jpg"
    },
    {
        title: "Questão de Tempo",
        description: "Um jovem descobre que pode voltar no tempo e usa essa habilidade para tentar melhorar sua vida e seus relacionamentos.",
        duration: "2h 03m",
        year: 2013,
        date: "26/06/2025",
        rating: "100%",
        image: "Images/tempo.jpg"
    },
    {
        title: "Lilo e Stitch",
        description: "Uma garota solitária cria laços inesperados ao adotar uma criatura alienígena que muda sua vida e sua família.",
        duration: "1h 25m",
        year: 2002,
        date: "29/06/2025",
        rating: "100%",
        image: "Images/lilo.jpg"
    },
    {
        title: "Antes do Adeus",
        description: "Um jovem rebelde se apaixona por uma garota doce e reservada, descobrindo o amor enquanto enfrenta perdas e amadurecimento.",
        duration: "1h 41m",
        year: 2002,
        date: "29/06/2025",
        rating: "90%",
        image: "Images/adeus.jpg"
    },
    {
        title: "Antes do Amanhecer",
        description: "Dois jovens se conhecem durante uma viagem e passam uma noite conversando, criando uma conexão intensa e passageira.",
        duration: "1h 41m",
        year: 1995,
        date: "03/07/2025",
        rating: "100%",
        image: "Images/amanhecer.jpg"
    },
    {
        title: "Um Príncipe em Nova York",
        description: "Um príncipe africano viaja aos Estados Unidos em busca de amor verdadeiro, vivendo situações inesperadas longe da realeza.",
        duration: "1h 56m",
        year: 1988,
        date: "07/07/2025",
        rating: "100%",
        image: "Images/york.jpg"
    },
    {
        title: "Antes Só do Que Mal Casado",
        description: "Um homem prestes a se casar entra em pânico após conhecer uma mulher que o faz questionar suas escolhas e o amor.",
        duration: "1h 56m",
        year: 2007,
        date: "07/07/2025",
        rating: "90%",
        image: "Images/casado.jpg"
    },
    {
        title: "Fique Rico ou Morra Tentando",
        description: "Um jovem tenta escapar da criminalidade ao transformar sua realidade através da música e da ambição.",
        duration: "1h 57m",
        year: 2005,
        date: "16/07/2025",
        rating: "96%",
        image: "Images/tentando.jpg"
    },
    {
        title: "Separados pelas Estrelas",
        description: "Dois jovens lidam com uma relação marcada por amor intenso, perdas e a força dos sentimentos diante do destino.",
        duration: "1h 48m",
        year: 2023,
        date: "31/07/2025",
        rating: "100%",
        image: "Images/estrelas.jpg"
    },
    {
        title: "Yesterday",
        description: "Um músico acorda em um mundo onde ninguém conhece os Beatles e vê sua vida mudar ao usar essas canções para alcançar o sucesso.",
        duration: "1h 56m",
        year: 2019,
        date: "08/08/2025",
        rating: "100%",
        image: "Images/yesterday.jpg"
    },
    {
        title: "Demolidor",
        description: "Um advogado cego usa sentidos aguçados para combater o crime à noite enquanto enfrenta seu passado e inimigos perigosos.",
        duration: "1h 43m",
        year: 2003,
        date: "10/08/2025",
        rating: "100%",
        image: "Images/demolidor.jpg"
    },
    {
        title: "Singles",
        description: "Um grupo de jovens adultos vive romances, amizades e incertezas enquanto tenta encontrar sentido na vida e no amor.",
        duration: "1h 39m",
        year: 1992,
        date: "10/08/2025",
        rating: "100%",
        image: "Images/singles.jpg"
    },
    {
        title: "Imaculada",
        description: "Uma jovem religiosa é acolhida em um convento isolado e passa a enfrentar acontecimentos perturbadores ligados à fé e ao medo.",
        duration: "1h 29m",
        year: 2024,
        date: "17/08/2025",
        rating: "70%",
        image: "Images/imaculada.jpg"
    },
    {
        title: "Nothing hill",
        description: "Um homem simples vê sua vida mudar ao se apaixonar por uma famosa atriz, enfrentando diferenças entre fama e vida comum.",
        duration: "2h 04m",
        year: 1999,
        date: "17/08/2025",
        rating: "100%",
        image: "Images/hill.jpg"
    },
    {
        title: "Como Não Perder Essa Mulher",
        description: "Um homem imaturo tenta manter seu relacionamento enquanto aprende, da pior forma, o que significa compromisso.",
        duration: "1h 56m",
        year: 2014,
        date: "20/08/2025",
        rating: "69%",
        image: "Images/perder.jpg"
    },
    {
        title: "O Abutre",
        description: "Um homem ambicioso mergulha no jornalismo sensacionalista, ultrapassando limites éticos para alcançar sucesso e reconhecimento.",
        duration: "1h 57m",
        year: 2014,
        date: "23/08/2025",
        rating: "100%",
        image: "Images/abutre.jpg"
    },
    {
        title: "Clube da Luta",
        description: "Um homem insatisfeito com a própria vida cria um clube secreto que evolui para algo muito mais perigoso e fora de controle.",
        duration: "2h 19m",
        year: 1999,
        date: "25/08/2025",
        rating: "100%",
        image: "Images/luta.jpg"
    },
    {
        title: "A Vida Secreta de Walter Mitty",
        description: "Um homem tímido decide sair da rotina e embarca em uma aventura real que transforma sua forma de enxergar a vida.",
        duration: "1h 54m",
        year: 2013,
        date: "31/08/2025",
        rating: "100%",
        image: "Images/mitty.jpg"
    },
    {
        title: "Sr e sra smith",
        description: "Um casal aparentemente comum descobre que ambos são assassinos profissionais trabalhando para organizações rivais.",
        duration: "2h 00m",
        year: 2005,
        date: "01/09/2025",
        rating: "100%",
        image: "Images/smith.jpg"
    },
    {
        title: "The Dirt",
        description: "A história da banda Mötley Crüe mostra ascensão, excessos e conflitos em meio ao sucesso no cenário do rock.",
        duration: "1h 48m",
        year: 2019,
        date: "21/09/2025",
        rating: "100%",
        image: "Images/dirt.jpg"
    },
    {
        title: "Menina dos olhos",
        description: "Um homem lida com o luto após a morte da esposa enquanto tenta criar sozinho a filha, enfrentando dores, memórias e recomeços.",
        duration: "1h 35m",
        year: 2023,
        date: "29/09/2025",
        rating: "100%",
        image: "Images/olhos.jpg"
    },
    {
        title: "A Garota de Miller",
        description: "Uma jovem estudante se envolve em uma relação intensa e perigosa com seu professor, marcada por limites confusos.",
        duration: "1h 33m",
        year: 2024,
        date: "09/10/2025",
        rating: "100%",
        image: "Images/miller.jpg"
    },
    {
        title: "O Regresso",
        description: "Um explorador luta para sobreviver em condições extremas enquanto busca vingança após uma traição brutal.",
        duration: "2h 36m",
        year: 2015,
        date: "12/10/2025",
        rating: "100%",
        image: "Images/regresso.jpg"
    },
    {
        title: "Apocalypto",
        description: "Um jovem tenta salvar sua família enquanto foge de um império violento em meio ao colapso de uma civilização.",
        duration: "2h 19m",
        year: 2006,
        date: "12/10/2025",
        rating: "100%",
        image: "Images/apocalypto.jpg"
    },
    {
        title: "Onde os Fracos Não Têm Vez",
        description: "Um homem comum se envolve em uma caçada mortal após encontrar dinheiro ligado a um negócio de drogas que deu errado.",
        duration: "2h 02m",
        year: 2007,
        date: "23/10/2025",
        rating: "100%",
        image: "Images/fracos.jpg"
    },
    {
        title: "Kill Bill Vol. 1",
        description: "Uma assassina busca vingança contra antigos aliados, enfrentando combates intensos em sua jornada sangrenta.",
        duration: "1h 51m",
        year: 2003,
        date: "19/11/2025",
        rating: "100%",
        image: "Images/kill.jpg"
    },
    {
        title: "V de Vingança",
        description: "Um vigilante mascarado luta contra um governo totalitário enquanto inspira uma revolução em uma sociedade oprimida.",
        duration: "2h 12m",
        year: 2005,
        date: "20/11/2025",
        rating: "100%",
        image: "Images/v.jpg"
    },
    {
        title: "Dias Perfeitos",
        description: "Um homem leva uma vida simples e repetitiva enquanto encontra beleza nos pequenos momentos do cotidiano em Tóquio.",
        duration: "2h 03m",
        year: 2023,
        date: "24/11/2025",
        rating: "100%",
        image: "Images/perfeitos.jpg"
    },
    {
        title: "Transformers",
        description: "Humanos se veem envolvidos em uma guerra entre robôs alienígenas que podem decidir o destino da Terra.",
        duration: "2h 24m",
        year: 2007,
        date: "29/11/2025",
        rating: "100%",
        image: "Images/trans.jpg"
    },
    {
        title: "Steve",
        description: "Um homem comum tenta manter a rotina e o controle da própria vida enquanto enfrenta conflitos internos e pressões silenciosas do cotidiano.",
        duration: "2h 02m",
        year: 2015,
        date: "03/12/2025",
        rating: "100%",
        image: "Images/steve.jpg"
    },
    {
        title: "O Pior Vizinho do Mundo",
        description: "Um homem amargo e solitário tem sua rotina transformada ao criar laços inesperados com novos vizinhos.",
        duration: "2h 06m",
        year: 2022,
        date: "16/12/2025",
        rating: "100%",
        image: "Images/vizinho.jpg"
    },
    {
        title: "Quatro Casamentos e um Funeral",
        description: "Um grupo de amigos vive encontros e desencontros amorosos ao longo de casamentos e eventos marcantes.",
        duration: "1h 57m",
        year: 1994,
        date: "17/12/2025",
        rating: "100%",
        image: "Images/casamentos.jpg"
    },
    {
        title: "Piratas do Caribe",
        description: "Um pirata excêntrico se envolve em uma aventura cheia de perigos, traições e disputas pelos mares.",
        duration: "2h 23m",
        year: 2003,
        date: "23/12/2025",
        rating: "100%",
        image: "Images/piratas.jpg"
    },
    {
        title: "O Exterminador do Futuro",
        description: "Um assassino vindo do futuro é enviado para eliminar uma mulher cujo filho pode mudar o destino da humanidade.",
        duration: "1h 47m",
        year: 1984,
        date: "26/12/2025",
        rating: "100%",
        image: "Images/futuro.jpg"
    },
    {
        title: "A Bruxa de Blair",
        description: "Três estudantes se perdem em uma floresta enquanto investigam uma lenda local que se torna assustadoramente real.",
        duration: "1h 21m",
        year: 1999,
        date: "27/12/2025",
        rating: "74%",
        image: "Images/blair.jpg"
    },
    {
        title: "Batman: O Cavaleiro das Trevas",
        description: "Batman enfrenta seu maior inimigo ao tentar conter o caos provocado por um criminoso imprevisível em Gotham.",
        duration: "2h 32m",
        year: 2008,
        date: "27/12/2025",
        rating: "100%",
        image: "Images/trevas.jpg"
    },
    {
        title: "Tusk",
        description: "Um podcaster se envolve em uma situação perturbadora ao aceitar uma entrevista que esconde intenções macabras.",
        duration: "1h 42m",
        year: 2014,
        date: "30/12/2025",
        rating: "100%",
        image: "Images/tusk.jpg"
    },
    {
        title: "Matrix",
        description: "Um programador descobre que a realidade é uma simulação e se une a rebeldes para libertar a humanidade.",
        duration: "2h 16m",
        year: 1999,
        date: "30/12/2025",
        rating: "100%",
        image: "Images/matrix.jpg"
    },
    {
        title: "Laranja Mecânica",
        description: "Um jovem violento é submetido a um experimento que tenta controlar seu comportamento por meio da repressão psicológica.",
        duration: "2h 16m",
        year: 1971,
        date: "31/12/2025",
        rating: "100%",
        image: "Images/mecanica.jpg"
    },
];

const container = document.getElementById("movies-container");

movies.forEach(movie => {
    const card = document.createElement("div");
    card.classList.add("movie-card");

    card.style.backgroundImage = `url(${movie.image})`;

    card.innerHTML = `

    <h2 class="movie-title">${movie.title}</h2>

    <p class="movie-description">
      ${movie.description}
    </p>

    <div class="movie-info">
      <span>⏱ ${movie.duration}</span>
      <span>🎥 ${movie.year}</span>
      <span>📅 ${movie.date}</span>
      <span>❤️ ${movie.rating}</span>
    </div>
  `;

    container.appendChild(card);
});