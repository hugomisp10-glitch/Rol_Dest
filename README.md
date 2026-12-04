# ✈️ Roleta do Destino

Sorteio aleatório do próximo destino de férias (100 destinos, saída de Portugal).
Sorteio puro ou por tipo, com vetos, missões para o grupo e botão de partilha para WhatsApp.

Ficheiros (têm de ficar na mesma pasta):
- `index.html`: página inicial com ícones para todos os menus e o destino do dia
- `roleta.html`: a roleta (com ficha de missão, XP e passaporte)
- `duelo.html`: duelo de dois destinos com votação secreta do grupo
- `quiz.html`: quiz de geografia, individual ou em grupo
- `sugestor.html`: “Pede ao Destino”, descreve a viagem e recebe sugestões
- `sorteio-amigos.html`: modo físico: o telemóvel passa de mão em mão, cada um sugere em segredo e os destinos são eliminados um a um até sobrar o vencedor
- `mapa.html`: o avião parte de Lisboa e sobrevoa o mundo até aterrar no destino sorteado (globo 3D, precisa de internet)
- `historico.html`: histórico de destinos visitados, com patentes de viajante (lá fora e cá dentro) e estatísticas
- `diario.html`: diário de viagem (estrelas, humor, nota, foto e postal por destino carimbado)
- `desejos.html`: lista de desejos (favoritos) e sorteio entre eles
- `orcamento.html`: estimativa de orçamento por pessoa e para o grupo
- `viagem.html`: painel da viagem (destino misterioso com quiz de pistas e ranking, contagem decrescente, checklist da mala, moeda ao ar)
- `missoes.js`: a missão principal de cada destino (usada na ficha de missão)
- `jogo.js`: lógica partilhada de gamificação (passaporte, XP, conquistas)
- `coords.js`: coordenadas dos 480 destinos
- `mural.html`: mural do grupo; os postais viajam dentro de links (sem servidor) e são validados ao chegar
- `convite.html`: convite com link e ficheiro de calendário (.ics) com lembretes
- `proteger.py`: recalcula os hashes da política de segurança; corre-o sempre que editares um script
- `.gitattributes`: mantém os finais de linha (necessário para os hashes baterem certo)
- `colecoes.html`: 14 coleções temáticas (ilhas, escapadinhas, vida selvagem, mergulho, gastronomia, românticos, festa…), com sorteio por coleção
- `tema.css` e `img/`: 10 ilustrações SVG originais (praia, montanha, cidade, deserto, neve, templo, selva, ilha, aurora, barco) usadas nos menus e cabeçalhos
- `inspiracao.html` + `inspira.js`: frases inspiradoras originais (uma para cada destino exótico novo e por tipo para os restantes), frase do dia, sorteio e cartão partilhável
- `contas.html`: acerto de contas do grupo (despesas em cêntimos, mínimo de transferências)
- `bingo.html`: bingo de viagem 5x5 com deteção de linhas
- `tarefas.html`: roleta de tarefas justa (quem fez menos tem mais hipóteses)
- `plano.html`: itinerário dia a dia com a missão do destino, exportável para o calendário (.ics)
- `seguranca.html`: testes de segurança ao vivo no teu navegador
- `seguro.js`: anti-clickjacking, registo de violações da política e bloqueio opcional por PIN
- `autonomizar.py`: descarrega bibliotecas e tipos de letra para `vendor/` e elimina todos os pedidos a terceiros
- `dados.html`: cópia de segurança (exportar/importar com validação), apagar tudo e transparência sobre a rede
- `_headers`: cabeçalhos de segurança para Netlify/Cloudflare Pages (o GitHub Pages ignora-o)
- `gerar-sri.py`: fixa as bibliotecas externas com hashes SRI (corre uma vez, com internet)
- `manifest.json`, `sw.js`, `icon-192.png`, `icon-512.png`: tornam a app instalável no ecrã inicial e utilizável offline
- `destinos.js`: os 480 destinos (nome, país, bandeira, tipo, frase, região)

Para acrescentar um destino, basta uma nova linha em `destinos.js`.

## Publicar no GitHub Pages
1. Cria um repositório e envia os 49 ficheiros para a raiz.
2. Em **Settings → Pages**, escolhe **Deploy from a branch**, ramo `main`, pasta `/ (root)`.
3. Passado um minuto, o site fica em `https://<utilizador>.github.io/<repositorio>/`.
4. Partilha esse link no grupo de WhatsApp.


## Segurança e privacidade
- Não há servidor, contas, cookies, chaves de API nem estatísticas. Tudo fica no `localStorage` do telemóvel.
- Pedidos de rede: Google Fonts (tipos de letra) e jsDelivr (d3, topojson e contornos dos países, só no globo).
- Cada página tem uma Content-Security-Policy (meta) que só permite esses dois domínios, bloqueia o resto e só deixa correr o script inline com o hash exato (`proteger.py`). Se editares um script e esqueceres de o correr, a página deixa de funcionar: é o comportamento esperado.
- Os postais do mural e os convites chegam por link: o conteúdo é validado campo a campo, com limites de tamanho, antes de ser mostrado, e só é guardado depois de o utilizador aceitar.
- Todo o texto escrito pelo utilizador é escapado antes de ir para o HTML; as fotos do diário são reduzidas num canvas (o que apaga os metadados EXIF, incluindo a localização) e validadas como JPEG ao ler.
- Recomendado: corre `python3 gerar-sri.py` uma vez para fixar as bibliotecas com SRI, e ativa a autenticação em dois passos na conta do GitHub (quem controla o repositório controla o código que corre nos telemóveis).
- No GitHub Pages `utilizador.github.io`, todos os repositórios partilham a mesma origem e o mesmo `localStorage`. Se tens outros sites aí, usa um domínio próprio para esta app.

### Segurança reforçada (segunda ronda)
- **Scripts só com o hash exato:** a política já não usa `unsafe-inline` nos scripts. Corre `python3 proteger.py` depois de qualquer edição a um script.
- **Zero terceiros (opcional, recomendado):** `python3 autonomizar.py` guarda d3, topojson, os contornos e os tipos de letra em `vendor/` e passa a política a “só o próprio site”. Depois deixa de haver pedidos ao Google e ao jsDelivr.
- **Cópia cifrada:** em “Os meus dados”, AES-256-GCM com PBKDF2 (250 000 iterações). Um ficheiro adulterado é recusado.
- **PIN:** PBKDF2 (150 000 iterações, sal aleatório), atraso crescente após 5 falhas. Protege contra curiosos, não cifra os dados guardados.
- **Verificação ao vivo:** `seguranca.html` tenta correr um script injetado e contactar um site externo, e mostra se o teu navegador os bloqueou.
- Limites que nenhum ficheiro estático resolve: cabeçalhos HTTP (usa Netlify/Cloudflare com o `_headers`) e proteção do repositório (autenticação em dois passos).
