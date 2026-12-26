# ERATA — corretor offline para o navegador

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · **Português** · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Romani](README.rmy.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

Versão: 0.5.2 · Última atualização: 26 de dezembro de 2026

O ERATA é uma extensão de navegador que verifica ortografia, gramática, pontuação e tipografia **inteiramente no seu dispositivo**. Sem conta, sem servidor, sem telemetria: o seu texto nunca sai do seu computador. Foi desenvolvido em regime «clean-room» (ver [CLEANROOM.md](CLEANROOM.md)) e é publicado sob a licença Apache-2.0.

## Funcionalidades
- Funciona em campos `textarea`, `input` e `contenteditable`, incluindo editores de texto rico. Os sublinhados são desenhados numa camada separada e **nunca alteram o DOM da página**.
- **Deteção do idioma por parágrafo**: trechos em língua estrangeira não geram falsos alarmes.
- **Romeno em profundidade**: ș/ț com vírgula em vez de cedilha, «să/sa», «într-un», «între 5 și 10», vírgula antes de «dar/însă», meses em minúscula, pleonasmos, clíticos e mais.
- **Restauro de diacríticos** (ro, fr, es, pt), apenas quando a correção é inequívoca.
- Marcadores acessíveis: os tipos de erro distinguem-se também pela forma do traço (ondulado, contínuo, tracejado, pontilhado), e não apenas pela cor.
- Dicionário pessoal, regras próprias (regex), interruptor por site, importação e exportação de definições, importação de qualquer dicionário Hunspell.
- Página Estúdio de texto, «Corrigir tudo», índice de legibilidade, duas verificações de estilo (frases muito longas, repetições próximas).
- Reformulação opcional através de um modelo **local** (ponto de acesso compatível com OpenAI, apenas em `localhost`), desativada por predefinição.
- Interface em 27 idiomas: os 8 de base (ro, en, fr, it, es, pt, de, hu), os idiomas das minorias nacionais da Roménia e, novidade da 0.5.0, esperanto e latim. O idioma da interface é independente do idioma verificado.

Atalhos: `Alt+Shift+F` corrige tudo no campo ativo, `Alt+Shift+E` ativa ou desativa o ERATA no site atual. Teclado: Alt+Shift+Espaço sugestões · Alt+Shift+M menu · Esc fechar.

## Todas as opções e funções
Tudo o que se pode configurar ou usar, num só lugar.

- **Categorias de verificação.** A ortografia, a gramática, a pontuação, a tipografia e o estilo podem ser ativados ou desativados separadamente.
- **Idiomas.** Deteção automática por parágrafo, ou idioma forçado para um campo (menu do campo, Estúdio de texto); idioma predefinido; variante do inglês: US + GB, só US ou só GB.
- **Interface.** 27 idiomas de interface, independentes do idioma verificado; disposição da direita para a esquerda para o iídiche.
- **Sugestões de estilo.** Limite de «frase longa» (15–120 palavras, 40 por predefinição) e avisos de repetições próximas.
- **Dicionário pessoal e ignorar.** Adicionar uma palavra, ignorar um aviso, desativar uma regra (reativa-se nas definições), desativar o ERATA num site; um interruptor geral.
- **Regras próprias.** Regras regex próprias com padrão, substituição, mensagem e idioma; os padrões inseguros ou demasiado complexos são recusados.
- **Dicionários.** Estado do dicionário de cada um dos 27 idiomas; importar um dicionário Hunspell (.aff + .dic, ou ZIP/.oxt/.xpi) e removê-lo depois; ortografia opcional com listas parciais de palavras.
- **Corrigir tudo e diacríticos.** «Corrigir tudo», restauro de diacríticos (ro, fr, es, pt) e página Estúdio de texto com botão de copiar.
- **Reescrita local.** Desativada por predefinição: nome do modelo e um ponto de acesso apenas em localhost; o navegador pede permissão.
- **No campo.** Distintivo no campo ligado ou não; ocultar o corretor nativo do navegador; os campos marcados `data-erata="off"` são ignorados.
- **Cópia de segurança.** Exportar e importar todas as definições num ficheiro JSON.
- **Atalhos.** Alt+Shift+F corrigir tudo · Alt+Shift+E ativar/desativar neste site · Alt+Shift+Space sugestões · Alt+Shift+M menu · Esc fechar.
- **Acessibilidade.** As marcas distinguem-se pela forma da linha; a interface segue o tema escuro, o contraste elevado, as cores forçadas e a redução de movimento do sistema; utilizável pelo teclado; as correções são anunciadas aos leitores de ecrã.

## Idiomas suportados: o que realmente existe
Desde a 0.5.0, cada um dos 27 idiomas inclui um dicionário, mas a qualidade, a idade e a licença variam muito. A tabela é gerada a partir de `dict/meta.json` (fonte da verdade, com `dict/LICENSES.md`); «Regras» conta os objetos-regra específicos do idioma.

| Idioma | Ortografia | Versão do dicionário | Data original | Licença usada | Qualidade | Regras |
|---|---|---|---|---|---|---|
| English (en) | incluído | en 2020.12.07 / en-GB 2025-03 (3.2.x) | 2021-05-12 / 2025-03-31 | MIT AND BSD / LGPL-3.0 | completo | 5 |
| Română (ro) | incluído | 3.3.10 | 2026-07-27 | MPL-1.1 | completo | 18 |
| Français (fr) | incluído | 7.7 | 2026-07-04 | MPL-2.0 | completo | 5 |
| Italiano (it) | incluído | 5.1.1 | 2022-11-11 | GPL-3.0 | completo | 11 |
| Español (es) | incluído | 2.9 | 2025-02-13 | MPL-1.1 | completo | 3 |
| Português (pt) | incluído | pt 3.2 (2021-11) / pt-PT 2025-10 | 2021-11-12 / 2025-10-23 | MPL-2.0 / MPL-1.1 | completo | 2 |
| Deutsch (de) | incluído | 2017-01-12 + 2024 | 2024-12-09 | GPL-3.0 | completo | 13 |
| Magyar (hu) | incluído | 1.9 | 2025-12-16 | MPL-2.0 | completo | 12 |
| Українська (uk) | incluído | 6.7.5 | 2026-02-25 | MPL-1.1 | completo | 15 |
| Türkçe (tr) | incluído | 1.1.1 | 2023-12-30 | MPL-2.0 | completo | 13 |
| Qırımtatarca (crh) | incluído, desativado por predefinição | build 2026-11-28 | 2026-11-28 | GPL-3.0 (derived from apertium-crh) | lista de palavras | 6 |
| Русский (ru) | incluído | 1.0.9 | 2026-08-19 | MPL-2.0 | completo | 15 |
| Српски (sr) | incluído | 2019-04 | 2019-04-20 | MPL-2.0 | completo | 13 |
| Slovenčina (sk) | incluído | 2.4.8 | 2024-09-13 | MPL-1.1 | completo | 11 |
| Български (bg) | incluído | 4.x | 2018-06-29 | GPL-2.0 | completo | 14 |
| Hrvatski (hr) | incluído | dictionary-hr@2.0.0 | 2023-11-03 | LGPL-2.1 | completo | 12 |
| Ελληνικά (el) | incluído | dictionary-el@4.0.0 | 2019-05-05 | MPL-1.1 | completo | 12 |
| ייִדיש (yi) | incluído | 9f537e5 | 2017-05-11 | GPL-3.0 | completo | 6 |
| Čeština (cs) | incluído | dictionary-cs@4.0.0 | 2022-02-06 | GPL-2.0 | completo | 13 |
| Polski (pl) | incluído | 20260511 | 2026-06-10 | MPL-1.1 | completo | 11 |
| Հայերեն (hy) | incluído | dictionary-hy@2.0.0 | 2022-02-05 | MPL-1.1 | completo | 13 |
| Русиньскый (rue) | incluído, desativado por predefinição | build 2026-11-28 | 2026-11-28 | aggregate (MIT, GPL-2.0+, CC BY-SA, Apache-2.0) | lista de palavras | 6 |
| Shqip (sq) | incluído | 1.26.11 | 2026-11-06 | GPL-3.0 | completo | 9 |
| Македонски (mk) | incluído | dictionary-mk@2.0.0 | 2017-08-08 | GPL-3.0 | completo | 10 |
| Romani (rmy) | incluído, desativado por predefinição | build 2026-11-28 | 2026-11-28 | aggregate (Unicode-DFS-2016, Apache-2.0, CC BY-SA, GPL-2.0+, CC BY 2.0 FR) | lista de palavras | 5 |
| Esperanto (eo) | incluído | 2021-04 | 2021-04-11 | GPL-2.0 | completo | 11 |
| Latina (la) | incluído | dictionary-la@2.0.0 | 2017-08-08 | GPL-2.0 | completo | 5 |

- **Qualidade.** *Completo* é um verdadeiro dicionário Hunspell. *Lista de palavras* (crh, rmy, rue) é uma lista parcial construída por este projeto a partir de fontes livres: cobre cerca de 92–94 % de um texto do mesmo domínio, mas apenas 44–67 % de um texto técnico. A ortografia com estes três está **desativada por predefinição**; se a ativar nas opções, mostra apenas indícios discretos, com mais falsos alarmes.
- **Licenças.** Os dicionários são dados de terceiros com licenças próprias, não Apache-2.0. Vários são apenas GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) e são distribuídos sob a GPL, sem alterações além da conversão para UTF-8; quando há várias licenças à escolha, a coluna mostra a sob a qual o ERATA os redistribui. Detalhes: [dict/LICENSES.md](dict/LICENSES.md). Para o hr, o ficheiro original diz apenas «LGPL/SISSL», pelo que a versão da LGPL (2.1) não está especificada aí.
- **Regras.** Cada idioma recebe ainda 12 regras comuns e 2 verificações de estilo. Os números contam objetos-regra (muitos agrupam vários padrões) e nada dizem sobre a correção; o romeno é o mais aprofundado, enquanto en, es, pt, fr, la e rmy têm apenas algumas.
- Qualquer outro dicionário Hunspell pode ser importado como par `.aff` + `.dic` ou como pacote ZIP/`.oxt`/`.xpi` com um único par; o detetor de idioma só conhece os 27 acima. No máximo quatro dicionários ficam em memória (LRU); o pacote comprimido tem cerca de 37 MB.

## Traduções
A interface, este README e a página de apresentação existem em 27 idiomas. Oito deles (ro, en, fr, it, es, pt, de, hu) são os idiomas de base do projeto; dezassete foram acrescentados na 0.4.0 e dois (esperanto e latim) na 0.5.0. **Tradução automática, ainda não revista por um falante nativo. As correções são bem-vindas: https://github.com/chiuta/ERATA/issues** Menor confiança: rusino, romani, tártaro da Crimeia, iídiche e latim; média: arménio e albanês. Os documentos de `docs/l10n/` também são traduções automáticas, e prevalece o texto em inglês. Traduzir a interface não acrescenta verificação ortográfica: veja a tabela acima para o que é realmente verificado.

## Privacidade
Toda a verificação acontece dentro da extensão. Não existe servidor ERATA, conta, telemetria nem análises, e a extensão não pede permissões de rede. A única exceção é a reformulação local, opcional e desativada por predefinição, que pode enviar uma frase para um ponto de acesso `localhost`/`127.0.0.1` à sua escolha. As definições, o dicionário pessoal e os dicionários importados ficam em `storage.local` e IndexedDB, no seu dispositivo. Os campos de palavra-passe, e-mail e cartão, bem como os marcados com `data-erata="off"`, são ignorados. À parte, o botão «Procurar nova versão» do popup pede a `api.github.com` a lista de versões publicadas, apenas quando o prime: o GitHub vê então o seu endereço IP e nenhum texto seu é enviado. Detalhes: [PRIVACY.md](PRIVACY.md).

## Instalação
Por agora, o ERATA compila-se a partir do código-fonte.
```bash
npm i && npm run dicts && npm run build
```
- **Requisitos:** navegadores baseados em Chromium (Chrome, Edge, Opera) versão 120 ou posterior; Firefox 142 ou posterior; Safari 17 ou posterior (não testado).
- **Chrome / Edge / Opera:** abra `chrome://extensions`, ative o modo de programador, escolha «Carregar sem compactação» e selecione `dist/chrome`.
- **Firefox:** abra `about:debugging`, escolha «Carregar extensão temporária» e selecione `dist/firefox/manifest.json`.
- **Safari (com o Xcode, apenas macOS):** `xcrun safari-web-extension-converter dist/safari`, depois compile e execute o projeto Xcode gerado. A versão para Safari **não foi testada** pelo autor; ver [docs/SAFARI.md](docs/SAFARI.md).

## Clean-room
O ERATA não contém nem deriva nada do código, das regras (XML/Java), dos dados ou das mensagens do LanguageTool ou de qualquer outro corretor. O analisador Hunspell, as regras, o detetor de idioma e os algoritmos de sugestões foram escritos de raiz, a partir de descrições públicas do formato e de conhecimentos gerais de gramática e tipografia. Os dicionários incluídos são projetos Hunspell independentes, com licenças próprias ([dict/LICENSES.md](dict/LICENSES.md)). Método completo: [CLEANROOM.md](CLEANROOM.md).

## Comparação com as alternativas (breve e honesta)
Versão completa, com fontes e ressalvas: [docs/COMPARISON.md](docs/COMPARISON.md). Os dados sobre a concorrência vêm de páginas públicas consultadas em 2026-11-18; o que ali está assinalado como *não verificado* não está confirmado.

- **LanguageTool, Grammarly, Microsoft Editor:** cobertura gramatical muito maior nas línguas principais (o LanguageTool publica números de regras da ordem dos milhares para inglês, francês, alemão, espanhol e português), além de funções de clareza e reescrita, Google Docs e telemóvel. Por predefinição enviam o texto para os servidores do fornecedor. O ERATA não.
- **Harper:** também totalmente local e muito ativo, mas apenas para inglês.
- **Corretor ortográfico nativo do navegador:** local no modo básico, só ortografia, sem gramática.
- **Vale e LTeX+:** ferramentas para programadores (editores, linha de comandos), não extensões de navegador.
- **Onde o ERATA é útil:** uma extensão local que combina ortografia e regras dirigidas para romeno, francês, espanhol, português e inglês, com restauro de diacríticos, regras próprias e dicionários importados. Quanto ao romeno, as fontes encontradas sugerem que as soluções estabelecidas são relativamente fracas (Microsoft Editor: só ortografia; a página do projeto LanguageTool não mostra alterações recentes de regras para o romeno); trata-se de declarações públicas, não de um teste comparativo.
- **Onde perde:** o ERATA tem cerca de 270 objetos-regra específicos dos idiomas, repartidos por 27 idiomas, mais 12 regras comuns e 2 verificações de estilo (contagem aproximada de objetos, não auditada), contra os milhares de regras por idioma principal do LanguageTool; a maioria dos idiomas acrescentados desde a 0.4.0 tem entre 5 e 15 regras e depende sobretudo da ortografia do dicionário. Não existe medição de precisão/abrangência num corpus independente: os conjuntos de avaliação foram escritos pelo autor.

## Limites conhecidos
- Muito menos regras gramaticais do que os corretores consolidados; não há camada estatística para erros com palavras existentes.
- Só são verificados os primeiros 80 000 carateres do texto de um campo; o resto fica por verificar.
- Sem Google Docs (editor em canvas), sem telemóvel, sem integração de ambiente de trabalho nem com processadores de texto.
- Os testes automáticos correm apenas no Chromium. O Firefox passa o `web-ext lint`, mas aqui não foi executado num navegador. O Safari não foi testado.
- O tártaro da Crimeia, o rusino e o romani só têm listas de palavras parciais: a ortografia está desativada por predefinição e produz mais falsos alarmes quando ativada. Os outros dicionários diferem em idade e qualidade (vários datam de 2017–2019).
- Os dicionários GPL incluídos são distribuídos sob as suas próprias licenças, não Apache-2.0. O pacote tem cerca de 37 MB comprimido (cerca de 150 MB descomprimido) porque inclui 30 dicionários.
- As traduções da interface e dos documentos são traduções automáticas não revistas, e os conjuntos de avaliação foram escritos pelo autor, pelo que não são uma referência independente.
- Sem auditoria de acessibilidade independente.
- O projeto é recente (primeiras versões de 18 de novembro de 2026): ainda não tem utilizadores nem historial.

## Desenvolvimento
Requer Node.js >= 24.
```bash
npm i            # instala as dependências
npm run dicts    # copia os dicionários Hunspell para dict/
npm test         # testes unitários
npm run build    # gera dist/chrome, dist/firefox, dist/safari
```
`npm run pack` cria também arquivos `.zip`.

## Dicionários incluídos e GPL

Os dicionários são dados de terceiros com licenças próprias (não Apache-2.0); vários são apenas GPL. Se redistribuir o pacote, tem de cumprir essas licenças. Explicação completa e de referência (em inglês): [README.md](README.md#bundled-dictionaries-and-the-gpl).

## Licença
Apache-2.0 — Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Ver [LICENSE](LICENSE). Os dicionários incluídos mantêm as suas próprias licenças ([dict/LICENSES.md](dict/LICENSES.md)).

## Apoio
Se o ERATA lhe for útil, pode apoiar o seu desenvolvimento: [Buy Me a Coffee](https://buymeacoffee.com/echo.of.the.strings).

## Qualidade e segurança

Comunicação de vulnerabilidades: [SECURITY.md](SECURITY.md). Atualização de dependências: Dependabot. Notas sobre o estado dos testes (em inglês): [README.md](README.md#quality-and-security).
