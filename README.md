<p align="center"><img src="assets/logo.svg" width="850" alt="WMK Genesis Crazy Labs — Mutação digital"></p>

# WMK GENESIS — CRAZY LABS

**v0.5.1 — Alien Genome Expansion** | Licença MIT

A ciência deu errado. A diversão deu certo.

Laboratório de vida artificial: combine três matrizes, descubra uma espécie, observe seu nascimento e registre-a para novos cruzamentos.

## Como jogar

Baixe pelo botão Code → Download ZIP, extraia e execute INICIAR.bat ou abra index.html no navegador. Não precisa instalar bibliotecas. Opcionalmente, use `python -m http.server 8768` na pasta.

## Recursos

- 40 matrizes originais, 59.280 receitas ordenadas.
- Chaos Forge gratuita com três roletas e travas.
- Nascimento em cinco fases, partículas, feixes, anéis de energia e sons procedurais.
- Registro de espécie com nome, categoria, descrição e genealogia.
- Categorias personalizadas reutilizáveis no Banco Genético e nas roletas.
- Prévia gratuita; 40 W$ somente ao confirmar o registro; modo debug.
- Arena de cristais: W/S, A/D, Espaço. Mouse para orbitar e zoom.
- Exportação JSON de genoma e coleção.

## Documentação

- [Guia e matemática das combinações](docs/index.html)
- [Nascimento, áudio e classificação](docs/nascimento.html)

## Arquitetura

genetics.js calcula atributos e anatomias; game.js renderiza e controla o jogo; life.js coordena o nascimento, áudio e classificação. O banco utiliza localStorage. Exportação JSON ainda não possui importador. O gerador conserva oito topologias corporais, não um DNA estrutural completo. Não há integração LLM ou SQLite nesta versão.

## Créditos

**Walney Moreira Klein — walneyk@hotmail.com**

[Licença MIT](LICENSE).

## v0.4.0 — DNA estrutural experimental

15 genes anatômicos por matriz; recombinação de valores contínuos e seleção parental de genes discretos, mutações auditáveis e superfície paramétrica. Botão Analisar DNA / herança mostra os três pais e o resultado. Criações antigas mantêm os modelos anteriores; quando utilizadas como matrizes, seus genes estruturais são aproximados. Ainda não é uma simulação física completa.

[Documentação do DNA estrutural](docs/dna.html)

## v0.5.0 — DNA por partes

Oito módulos (tronco, cabeça, sensores, boca, membros, asas/propulsão, cauda, revestimento), perfis explícitos para as 40 matrizes e auditoria por módulo. Novas criaturas reutilizam seus módulos reais em cruzamentos. [Manual técnico e roteiro de testes](docs/dna-modular.html). Os modelos anteriores permanecem intactos.

## v0.5.1 — Alien Genome Expansion

52 matrizes iniciais: 40 anteriores e 12 híbridos fictícios pré-projetados com assistência de IA. [Catálogo e documentação](docs/alien-genomes.html). Novos perfis usam os oito módulos existentes. Não há IA generativa em tempo de execução.

## v0.6.0 — Morfogênese experimental

Novos genes de musculatura, pescoço, crânio, volume e simetria. [Manual técnico](docs/morphogenesis.html). Preserva as criações antigas; passada, crista e postura ainda não têm expressão visual completa.

## Estudos e roadmap — 27/11/2026

- [Genetic Chaos Engine: seeds, herança e mutações](docs/genetic-chaos.html)
- [Prof. Sigma: metodologia e diversidade](docs/sigma-lab.html)
- [Roadmap de desenvolvimento](docs/roadmap.html)

Estudos e propostas; motor permanece v0.6.0.

## Pesquisa científica — Vida artificial

[Estudo de vida artificial, Karl Sims e evolução de criaturas virtuais](docs/vida-artificial.html): referências originais, grafos genéticos, metodologia e demonstrador de algoritmo evolutivo.

## Laboratório independente TGRE

- [Abrir laboratório HTML](labs/WMK-TGRE-Lab.html)
- [Estudo e roteiro do bingo genético](docs/tgre.html)

Experimento separado do motor principal; recombinação ternária sem reposição e ponderada.

## Animal DNA Lab 2D

[Laboratório drag-and-drop](labs/WMK-Animal-DNA-Lab.html): três matrizes, bingo por grupos de genes, seed, galeria e exportação. Vetores próprios; PNGs Kenney podem ser importados como referências, não são recortados automaticamente. Referência [Animal Pack CC0](https://kenney.nl/assets/animal-pack).

## Full Body Forge v0.2.0 — curso e testes

- [Laboratório de corpo inteiro](labs/WMK-Animal-DNA-Lab.html)
- [Curso de genética procedural, matemática, código e exercícios](docs/full-body-forge.html)
- [Roadmap Exotic Creature Studio](docs/full-body-roadmap.html)
- `node tests/full-body.test.cjs` — 2.400 experimentos principais + 1.000 verificações de grafos adicionais.

27 matrizes, 12 topologias e 18 atributos. SVG 2D; diversidade perceptiva e testes de navegador ainda pendentes.
