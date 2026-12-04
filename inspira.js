/* Frases inspiradoras (originais). INS: uma frase própria para cada destino exótico novo; GENI: frases por tipo para os restantes. */
const INS=Object.fromEntries(`Gobi|O silêncio do deserto ensina o que o ruído esconde.
Khövsgöl|Há águas tão limpas que também te limpam a cabeça.
Base do Everest|Os maiores cumes começam com um passo pequeno e teimoso.
Annapurna|Subir devagar também é chegar lá.
Paro|A felicidade está no caminho que escolhes percorrer.
Bumthang|O mundo abranda quando deixas de lhe pedir pressa.
Pamir|Quem vai ao fim da estrada descobre que ela continua.
Issyk-Kul|Nem tudo o que parece frio está fechado ao calor.
Okinawa|Viver bem também se aprende com quem vive devagar.
Yakushima|Há árvores que guardam séculos para te ensinarem a esperar.
Naoshima|A arte aparece quando menos esperas, desde que saias de casa.
Jeju|Há força em quem mergulha de peito aberto.
Ha Giang|A melhor vista está sempre a seguir à próxima curva.
Si Phan Don|Descansar também é uma forma de avançar.
Koh Rong|Há luz até nas noites mais escuras, basta mergulhares.
Wakatobi|O que está debaixo da superfície muda a forma como vês o resto.
Bunaken|Coragem é olhar para o fundo e ainda assim descer.
Sumba|Quem preserva as raízes nunca perde o caminho.
Toraja|Cada cultura é um livro que só se lê a viajar.
Lakshadweep|Às vezes o paraíso é pequeno e só pede que o procures.
Spiti|A altitude ensina a respirar fundo.
Sundarbans|O desconhecido só assusta até o atravessares.
Sarawak|Quem vai de coração aberto volta sempre com mais.
Erg Chebbi|O sol nasce para todos, mas só quem sobe a duna o vê primeiro.
Dakhla|O vento não escolhe lados, só quem sabe usá-lo.
Simien|Há miradouros que só aparecem a quem não desiste de subir.
Bwindi|Olhar nos olhos de outro ser muda quem tu és.
Masai Mara|A vida pede-te coragem para atravessar o que te separa do outro lado.
Ngorongoro|O mundo cabe em lugares que nem imaginavas existir.
Kruger|O silêncio de quem observa ensina mais do que mil palavras.
Chobe|A manada avança unida: ninguém chega longe sozinho.
Etosha|Quem sabe esperar vê o que a pressa perde.
Costa Esqueleto|Há lugares duros que guardam a beleza mais pura.
Nosy Be|Deixa o mundo perfumar-te de coisas novas.
Mafia|Os gigantes mais gentis esperam por quem se atreve.
Santo Antão|Há caminhos que tens de fazer a pé para os sentires.
São Vicente|A saudade também sabe cantar.
Príncipe|O paraíso não faz barulho, só se deixa descobrir.
Rodrigues|Há sossego que só se encontra longe de todos.
Torres del Paine|Cada degrau cansa, e cada vista paga tudo.
Chiloé|Nas ilhas pequenas cabem lendas enormes.
Vale Sagrado|O passado ensina quem tem a humildade de o visitar.
Chapada|Há azuis que só existem para quem se atreve a entrar.
Lençóis|Até o deserto floresce depois da chuva.
Alter do Chão|Mesmo no meio da selva, há praias à tua espera.
Mindo|A beleza está nas coisas pequenas que voam depressa.
Monteverde|Ver o mundo de cima muda o que achas importante.
Tikal|Há civilizações inteiras à espera de quem as visite.
Atitlán|A calma também tem cor, e é azul.
Viñales|Viver devagar é uma arte que se aprende com os outros.
Bonaire|Basta um passo para entrares noutro mundo.
Fakarava|O medo desfaz-se quando o encaras de frente.
Rangiroa|A alegria está nas coisas simples, como nadar ao lado de um golfinho.
Marquesas|Os lugares mais remotos guardam as histórias mais bonitas.
Chuuk|O fundo do mar guarda memórias que merecem respeito.
Pohnpei|Quem procura o desconhecido acaba por se encontrar.
Vavau|Há encontros que mudam a forma como olhas para o mundo.
Espiritu Santo|A natureza tem piscinas que nenhum arquiteto desenhou.
Tanna|Aproximar-te do fogo ensina a respeitar a força do mundo.
Fiordland|Quem caminha cedo recebe o mundo ainda por acordar.
Rotorua|Respeitar a cultura do outro abre portas que o dinheiro não abre.
Kimberley|A imensidão faz-te sentir pequeno e livre ao mesmo tempo.
Daintree|Há florestas mais antigas do que qualquer preocupação tua.
Lofoten|A luz mais bonita surge nos sítios mais frios.
Skye|Perder-se na névoa também faz parte do caminho.
Orkney|A história é uma viagem que podes fazer a pé.
Svaneti|Os cumes mais altos têm sempre uma aldeia à espera.
Kazbegi|Há sítios onde o céu parece ao alcance da mão.
Pamukkale|A natureza também sabe fazer de spa.
Yukon|Há quem encontre em sítios vazios tudo o que lhe faltava.`.split("\n").map(l=>l.split("|")));
const GENI={P:["O mar lava o que o dia deixou.","Pés na areia, cabeça no presente.","Uma maré de cada vez.","O horizonte está sempre à tua espera.","Há sempre um pôr do sol que ainda não viste."],
C:["Cada rua é uma página por ler.","Uma cidade nova é uma versão nova de ti.","Perde-te à vontade: é assim que se encontram os melhores cafés.","O mundo é o maior museu e a entrada é livre.","Quem caminha devagar vê mais."],
N:["A natureza não tem pressa e mesmo assim chega a tudo.","Respira fundo: o ar de lá é diferente.","Os trilhos mais bonitos não têm rede.","Sobe só mais um bocadinho: o miradouro está logo ali.","A calma também é uma paisagem."],
S:["A neve cobre tudo e deixa a descoberto o essencial.","Cair faz parte; levantar é que conta.","Há silêncios brancos que fazem bem.","O frio passa e a história fica.","Cada pista é um recomeço."],
K:["O passado também é um destino.","Cada pedra tem uma história à espera de ouvintes.","Viaja no tempo sem sair do sítio.","A cultura aprende-se a pé.","Entender o outro começa por o visitar."],
E:["O desconhecido só assusta até lhe dares o primeiro passo.","Longe do conforto, perto de ti.","Os melhores relatos nascem onde ninguém foi.","A aventura começa quando saíres da zona de conforto.","Vai agora: o mundo não espera pelo momento perfeito."]};
const inspira=d=>INS[d.n]||GENI[d.t][hs(d.n)%GENI[d.t].length];
