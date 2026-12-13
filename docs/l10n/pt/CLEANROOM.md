# ERATA — Metodologia clean-room

[English](../../../CLEANROOM.md) · [Română](../ro/CLEANROOM.md) · [Français](../fr/CLEANROOM.md) · [Italiano](../it/CLEANROOM.md) · [Español](../es/CLEANROOM.md) · **Português** · [Deutsch](../de/CLEANROOM.md) · [Magyar](../hu/CLEANROOM.md) · [Українська](../uk/CLEANROOM.md) · [Türkçe](../tr/CLEANROOM.md) · [Qırımtatarca](../crh/CLEANROOM.md) · [Русский](../ru/CLEANROOM.md) · [Српски](../sr/CLEANROOM.md) · [Slovenčina](../sk/CLEANROOM.md) · [Български](../bg/CLEANROOM.md) · [Hrvatski](../hr/CLEANROOM.md) · [Ελληνικά](../el/CLEANROOM.md) · [ייִדיש](../yi/CLEANROOM.md) · [Čeština](../cs/CLEANROOM.md) · [Polski](../pl/CLEANROOM.md) · [Հայերեն](../hy/CLEANROOM.md) · [Русиньскый](../rue/CLEANROOM.md) · [Shqip](../sq/CLEANROOM.md) · [Македонски](../mk/CLEANROOM.md) · [Romani](../rmy/CLEANROOM.md) · [Esperanto](../eo/CLEANROOM.md) · [Latina](../la/CLEANROOM.md)

Versão: 0.5.1 · Última atualização: 28 de novembro de 2026

O ERATA foi escrito de raiz. **Não contém nem deriva** do código, das regras (XML/Java), dos dados ou dos textos de mensagens do LanguageTool nem de qualquer outro corretor.

## O que foi feito
- **O motor Hunspell** (`src/core/hunspell.js`) é uma implementação própria do formato `.aff`/`.dic`, escrita a partir da descrição pública do formato (prefixos, sufixos, indicadores de continuação, composição, REP, MAP, KEY, TRY, ICONV e outros).
- **As regras** (`src/core/rules/*.js`) foram escritas de forma original, a partir do conhecimento geral da gramática, da ortografia e da tipografia de cada idioma (gramáticas e ortografias normativas), cada uma como função JavaScript ou como tabela própria.
- **A deteção do idioma** (`src/core/langid.js`) recorre à deteção do sistema de escrita e a listas, elaboradas à mão, de palavras funcionais e de letras distintivas.
- **As sugestões** (distância de Damerau–Levenshtein ponderada, variantes com diacríticos, REP, divisão de palavras) são algoritmos próprios.
- **Os dados de avaliação** em `test/eval/` (corpora corretos, conjuntos de erros etiquetados, fragmentos de deteção) foram escritos pelo próprio projeto.

## O que NÃO foi feito
- Nenhum ficheiro do repositório do LanguageTool foi aberto, copiado ou traduzido.
- Não foram reproduzidos identificadores de regras, formulações de mensagens nem conjuntos de exemplos de outros projetos.
- Não foram usados n-gramas nem modelos do LanguageTool ou de outros corretores.
- A comparação em `docs/COMPARISON.md` baseia-se apenas em páginas públicas de produto, documentação e fichas das lojas de extensões.

## Os dicionários são dados de terceiros
Os dicionários em `dict/` **não** fazem parte do código clean-room e **não** estão sob a licença Apache-2.0 do ERATA. São projetos Hunspell independentes, distribuídos como ficheiros de dados separados sob as suas próprias licenças (GPL, LGPL, MPL, BSD, MIT e outras), e o ERATA lê-os com o seu próprio analisador. `dict/LICENSES.md` indica, para cada ficheiro, a fonte, a versão, a data do projeto de origem e a licença.

Três dicionários não existiam como projetos Hunspell já prontos e foram **construídos por este projeto a partir de fontes livres**, com atribuição: tártaro da Crimeia (formas geradas com o analisador livre Apertium, mais textos livres), rusino e romani (listas de palavras de recursos lexicais livres e de textos livres). Cada entrada provém de uma fonte citada; nenhuma palavra foi inventada. São listas de palavras com cobertura parcial, e os scripts de construção estão em `tools/dict-extra/`.

## Traduções
A interface, o README, a página de apresentação e estes documentos existem em 27 idiomas. Além dos oito idiomas principais, as traduções são traduções automáticas originais dos textos ingleses do projeto e ainda não foram revistas por falantes nativos.

## Regras para contribuições
1. Escreva a regra a partir do seu próprio conhecimento do idioma, e não seguindo outro corretor.
2. Acrescente testes: frases que a regra deve assinalar e frases corretas que não deve assinalar, em `test/`.
3. Se consultou uma gramática ou um dicionário normativo, cite-o na mensagem de commit.
4. Um dicionário novo precisa de uma licença livre clara e de uma fonte documentada.
