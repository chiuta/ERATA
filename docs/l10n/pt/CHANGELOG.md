# Registo de alterações

[English](../../../CHANGELOG.md) · [Română](../ro/CHANGELOG.md) · [Français](../fr/CHANGELOG.md) · [Italiano](../it/CHANGELOG.md) · [Español](../es/CHANGELOG.md) · **Português** · [Deutsch](../de/CHANGELOG.md) · [Magyar](../hu/CHANGELOG.md) · [Українська](../uk/CHANGELOG.md) · [Türkçe](../tr/CHANGELOG.md) · [Qırımtatarca](../crh/CHANGELOG.md) · [Русский](../ru/CHANGELOG.md) · [Српски](../sr/CHANGELOG.md) · [Slovenčina](../sk/CHANGELOG.md) · [Български](../bg/CHANGELOG.md) · [Hrvatski](../hr/CHANGELOG.md) · [Ελληνικά](../el/CHANGELOG.md) · [ייִדיש](../yi/CHANGELOG.md) · [Čeština](../cs/CHANGELOG.md) · [Polski](../pl/CHANGELOG.md) · [Հայերեն](../hy/CHANGELOG.md) · [Русиньскый](../rue/CHANGELOG.md) · [Shqip](../sq/CHANGELOG.md) · [Македонски](../mk/CHANGELOG.md) · [Romani](../rmy/CHANGELOG.md) · [Esperanto](../eo/CHANGELOG.md) · [Latina](../la/CHANGELOG.md)

Versão: 0.5.2 · Última atualização: 26 de dezembro de 2026

## 0.5.2 — 2026-12-26
### Adicionado
- Botão **«Procurar nova versão»** no popup, nos 27 idiomas da interface. Apenas quando é premido, pede a `api.github.com` a lista de versões publicadas e indica se existe uma mais recente; nada é descarregado nem instalado. O GitHub vê então o seu endereço IP. A política de segurança de conteúdo passa a permitir também ligações a `api.github.com`, e a nenhum outro endereço externo; nenhuma permissão nova.

## 0.5.1 — 2026-11-28
### Alterado
- **Auditoria de segurança.** A mensagem entre o script da página e o script de segundo plano está restringida; uma política de segurança de conteúdo bloqueia as páginas da extensão (sem scripts, frames ou dados remotos); a reformulação opcional com modelo local só aceita endereços http simples `localhost` / `127.0.0.1`, sem credenciais, e recusa redirecionamentos; a compilação é reproduzível e falha perante qualquer outra chamada de rede, eval ou injeção de HTML; `LICENSE` e `NOTICE` seguem no pacote; as ações de CI estão fixadas em SHA de commit.
- **Licenças dos dicionários.** São fornecidos os avisos de licença de cada dicionário; o búlgaro é agora redistribuído sob GPL-2.0 (a revisão fixada da origem contém apenas esse texto; a licença tripla só consta nos metadados do npm) e passa para a lista «apenas GPL»; para o croata, o README indica que a versão da LGPL não está especificada na origem.

### Corrigido
- **Documentação, traduções e site:** comando de instalação para Safari (`dist/safari`), afirmações desatualizadas ou por verificar nas comparações, tamanhos e versões, uma linha de requisitos, correções de alfabetos misturados e de terminologia na interface e nos README, um texto de privacidade conforme às permissões reais, metaetiquetas do site, disposição da direita para a esquerda e transbordo em ecrãs pequenos.
- Correções diversas das auditorias do motor e da extensão.

## 0.5.0 — 2026-11-28
### Adicionado
- **27 idiomas**: o esperanto e o latim juntam-se aos 25 da 0.4.0 (interface, README, página de apresentação, pacotes de regras, dicionários). As suas traduções são traduções automáticas ainda não revistas por falantes nativos (menor confiança: latim, além de rue, rmy, crh, yi; moderada: hy, sq).
- **Dicionários Hunspell incluídos para os 27 idiomas** (30 ficheiros de dicionário: en-GB, pt-PT e o sérvio em alfabeto latino são variantes). Antes, apenas ro, en, fr, es e pt estavam incluídos. Cada dicionário mantém a sua própria licença, indicada com a versão, a data original e o SHA-256 em `dict/LICENSES.md` e `dict/meta.json`; vários são apenas GPL (de, it, cs, bg, mk, eo, la, sq, yi, crh) e são distribuídos sob a GPL, não sob MIT.
- **Listas de palavras parciais** construídas pelo projeto a partir de fontes livres para o tártaro da Crimeia, o ruteno e o romani (cobertura de cerca de 92–94 % de um texto do mesmo domínio, 44–67 % de um texto técnico). A ortografia com elas está **desativada por predefinição**; uma opção ativa-a e mostra apenas indicações discretas.
- Pacotes de regras próprios para os 27 idiomas (cerca de 270 objetos de regra específicos de cada idioma, mais 12 regras partilhadas e 2 verificações de estilo); os pacotes de alemão e italiano passaram de um punhado de regras para 13 e 11. Registo gerado por `npm run rules`.
- **Importação de dicionários a partir de um ZIP** (`.zip`, `.oxt`, `.xpi`) que contenha exatamente um `.aff` e um `.dic`, além do par de ficheiros; lido por um leitor de ZIP mínimo integrado, nada é escrito no disco.
- Deteção de idioma alargada aos 27 idiomas, com um conjunto de avaliação de fragmentos curtos.
- Documentação atualizada: tabela do README gerada a partir de `dict/meta.json`, `docs/COMPARISON.md` posto em dia, barras de idiomas em cada documento traduzido (`node scripts/doc-bars.mjs`).

### Alterado
- Os dicionários são carregados de forma diferida, na primeira utilização de um idioma, e no máximo quatro permanecem em memória (LRU, com proteção para os usados recentemente e um limite rígido), pelo que um documento em vários idiomas não os recarrega a cada parágrafo. O pacote passou de cerca de 3 MB para cerca de 37 MB comprimido.
- Motor Hunspell: as entradas homónimas mantêm as suas próprias marcas, combinações de prefixo mais sufixo, circunfixos, compostos em tempo polinomial, maiúsculas gregas sem tonos, sufixos com apóstrofo das línguas turcas, macrões opcionais em latim, grafias iídiche equivalentes.

### Corrigido
- Uma regra de idioma que propõe uma substituição para o mesmo intervalo prevalece agora sobre o alarme ortográfico genérico; uma alteração apenas de maiúsculas já não é oferecida como correção segura (nunca em alemão, onde as maiúsculas distinguem os substantivos).
- A ortografia verifica apenas as palavras escritas numa escrita do idioma do parágrafo; os compostos com hífen assinalam apenas as partes desconhecidas.
- Regras: falsos positivos e negativos corrigidos em várias regras partilhadas e nas de alemão e italiano.

### Lacunas conhecidas
- Todas as traduções da interface e dos documentos são traduções automáticas por rever; prevalece o texto em inglês.
- Os conjuntos de avaliação são escritos pelo autor; não existe um benchmark independente. Os pacotes de regras são pequenos na maioria dos idiomas.
- O Firefox é analisado com lint, não executado; o Safari não foi testado. As listas de palavras parciais produzem mais falsos alarmes quando ativadas.

## 0.4.1 — 2026-11-28
### Corrigido
- Os sublinhados e o cartão ao passar o cursor apareciam deslocados pelo preenchimento do campo nos elementos `<input>` do Chrome 159, que indica a caixa de conteúdo (e não a caixa de preenchimento) através de `clientLeft`/`clientWidth` nos campos de entrada. A caixa do campo é agora deduzida de uma forma que funciona com ambos os comportamentos. Descoberto ao executar a auditoria do Chromium num navegador mais recente em CI.
- Suite de testes: a suavização subpíxel (LCD) do texto deixava franjas avermelhadas que as verificações de píxeis contavam como sublinhados no executor de CI; a auditoria desativa-a agora e volta a ser bloqueante em CI. Mantêm-se as capturas de ecrã das falhas e os diagnósticos de geometria.

## 0.4.0 — 2026-11-27
### Adicionado
- Interface, README e página de apresentação em **25 idiomas**: os 8 principais mais os idiomas das minorias nacionais da Roménia (uk, tr, crh, ru, sr, sk, bg, hr, el, yi, cs, pl, hy, rue, sq, mk, rmy). Os 17 novos são traduções automáticas ainda não revistas por falantes nativos (menor confiança: rue, rmy, crh, yi; moderada: hy, sq). Metadados de loja (`_locales`) apenas para as localizações aceites pelas lojas dos navegadores. O iídiche é apresentado da direita para a esquerda.
- Acesso por teclado: `Alt+Shift+Space` abre as sugestões no cursor, `Alt+Shift+M` abre o menu do campo; armadilha de foco, Esc, restauro do foco, etiquetas ARIA localizadas.
- `npm run eval`: precisão/abrangência/F1 por idioma e por regra num conjunto etiquetado escrito pelo autor (não independente), falsos alarmes por 1000 palavras em corpora corretos escritos pelo autor, taxa de deteção de idioma.
- A página de apresentação é agora montada a partir de `docs/index.src.html` + `docs/i18n/*.js` (`npm run site`); as cadeias da interface encontram-se em `extension/i18n/*.js`.

### Corrigido (segunda auditoria adversarial)
- Motor: tempo quadrático em entradas de 1 MB (divisão em frases, consulta das palavras vizinhas, RO_SA): de mais de 120 s para menos de 4 s; orçamento de tempo rígido.
- Hunspell: ciclo infinito com `REP ^`/`$`, compostos exponenciais, sugestões lentas em francês (~1,2 s para ~0,2 s); os dicionários malformados/com BOM/CRLF/UTF-16/em codificação antiga carregam com avisos em vez de lançar uma exceção.
- Regras: falsos positivos/negativos em EN_I, EN_AGREEMENT, EN_COULD_OF, FR_ELISION, FR_MOIS_JOURS, ES_SIGNOS_INVERTIDOS, ES_MESES_DIAS, PT_GRAMATICA, SENTENCE_CAPITAL, RO_PLEONASM; os nomes próprios e as citações estrangeiras já não provocam alarmes ortográficos; três casos de `fixAll` não idempotentes.
- Deteção de idioma em fragmentos curtos (3–50 palavras): de 76,9 % para 97,5 % no conjunto do autor.
- Cache: colisões de assinaturas, resultados obsoletos após a invalidação, envenenamento por um dicionário com falhas; opções saneadas; regras de utilizador inseguras (ReDoS) rejeitadas no motor e na extensão, com uma mensagem localizada.
- Extensão: interface invisível sob `<dialog>` modal/popover/ecrã inteiro (agora na camada superior); sublinhados ausentes sob uma CSP estrita; geometria errada sob transformações CSS, zoom, texto vertical, RTL e contentores com deslocamento cortados; composição IME, anular nativo e seleção protegidos; service worker adormecido/órfão tratado (nova tentativa, emblema de «ligação perdida»).
- Privacidade: um campo de palavra-passe mudado para texto («mostrar palavra-passe») continua excluído; a deteção de campos sensíveis usa `type`/`autocomplete`/`inputmode` em vez de uma expressão regular ampla sobre o nome; o registo de rede mostra 0 pedidos externos da extensão.
- Acessibilidade: paleta de contraste AA, correções do modo de cores forçadas, estado «A verificar…».

### Lacunas conhecidas
- As mensagens do motor (explicações das regras) só estão localizadas no idioma verificado/inglês, não nos 25 idiomas da interface.
- Os conjuntos de avaliação são escritos pelo autor; não existe um benchmark independente. Não há correção ortográfica do húngaro nem de outros idiomas minoritários: traduzir a interface não acrescenta nenhum dicionário.
- O Firefox é analisado com lint, não executado; o Safari não foi testado. Um contenteditable rodado não tem sublinhados; iframes minúsculos cortam o cartão.

## 0.3.0 — 2026-11-18
- Auditoria adversarial do motor, das regras e da extensão.
- Adicionado `docs/COMPARISON.md`: uma comparação adversarial e com fontes com as alternativas (os factos não verificados estão assinalados).
- Interface disponível em 8 idiomas: ro, en, fr, it, es, pt, de, hu.
- Documentação em 8 idiomas (README.md mais README.ro/fr/it/es/pt/de/hu.md); o README indica agora com exatidão que ro, en, fr, es e pt têm pacotes de regras dedicados e de e it, mínimos.
- Húngaro: apenas interface, sem correção ortográfica nem regras por enquanto (dito abertamente na documentação).
- Adicionada uma página de apresentação.
- Linha de licença atualizada para «Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)».

### Corrigido
- Motor: tokenizador quadrático em sequências longas (4,7 s -> 47 ms), retrocesso catastrófico em SENTENCE_CAPITAL e RO_VIRGULA_DAR, resolução de sobreposições em O(n^2), limite de ocorrências por parágrafo, pesquisa binária nos intervalos protegidos.
- Motor: a cache de resultados é agora indexada por todo o dicionário pessoal.
- Extensão: as definições guardadas corrompidas são saneadas; as regras regex de utilizador inseguras/ReDoS são rejeitadas; a importação de dicionários tolera codificações desconhecidas (cp1250, etc.).
- Interface: acrescentados italiano, português, alemão e húngaro (8 idiomas), nome/descrição da extensão localizados (_locales).
- Lacunas conhecidas: navegação apenas por teclado do cartão/painel, IME, reposicionamento em áreas de deslocamento aninhadas, algumas cadeias aria ainda por localizar; o húngaro ainda não tem correção ortográfica.

## 0.2.0 — 2026-11-18
- ro: 11 regras novas (clíticos, iar/i-ar, ia/ea, a/ai/am, niciun, «nu X, ci Y», vocativo, compostos).
- pt: regras; de e it: pacotes de regras (dicionário importado pelo utilizador).
- Alvo de compilação para Safari (não testado) e fluxo de trabalho do macOS.

## 0.1.0 — 2026-11-18
- Motor clean-room: analisador Hunspell próprio, sugestões, deteção de idioma por parágrafo.
- Idiomas: ro, en (US/GB), fr, es, pt (ortografia); regras dedicadas para ro, en, fr, es.
- Restauro de diacríticos (ro/fr/es/pt) e «Corrigir tudo».
- Extensão MV3: textarea, input, contenteditable; popup, definições, Estúdio de texto.
- Dicionário pessoal, regras próprias (regex), importação de dicionários Hunspell, reformulação local opcional.
