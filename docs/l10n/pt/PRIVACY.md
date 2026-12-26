# ERATA — Privacidade

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · **Português** · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versão: 0.5.2 · Última atualização: 26 de dezembro de 2026

**O seu texto nunca sai do seu dispositivo.** O ERATA não tem servidor, nem conta, nem telemetria, nem análises.

## O que a extensão faz com o seu texto
- Todas as verificações (ortografia, gramática, pontuação, tipografia, deteção do idioma) são executadas **localmente**, dentro da extensão. O texto do campo em que escreve é lido nas páginas onde a extensão é executada e é entregue apenas ao script de segundo plano da própria extensão, através da mensagem de extensões do navegador; nunca é enviado pela rede.
- Os dicionários de todos os idiomas suportados são ficheiros incluídos na extensão. São carregados a partir do pacote da extensão quando um idioma é usado pela primeira vez; nada é transferido da rede.
- A extensão não pede **nenhuma permissão de rede ou de anfitrião** na instalação; a única permissão com acesso à rede é a opcional, apenas para localhost, descrita abaixo. As suas páginas são bloqueadas por uma política de segurança de conteúdo que não permite scripts, frames nem dados remotos, exceto a lista de versões de `api.github.com` (ver abaixo). Uma auditoria automática do registo de rede no Chromium não registou nenhum pedido externo da extensão, e a compilação falha se o código contiver qualquer outra chamada de rede, eval ou injeção de HTML.
- Permissões: `storage` e `activeTab`, mais um script de conteúdo em cada página e moldura (`<all_urls>`); os navegadores descrevem isto como acesso aos seus dados em todos os sites. O script só reage aos campos de texto editáveis e passa o seu texto ao processo em segundo plano da extensão, nunca a um site nem a um servidor remoto (ver a exceção abaixo).

## A única exceção, opcional
- A «reformulação com um modelo local» está **desativada por predefinição**. Se a ativar, uma frase escolhida por si pode ser enviada para um endpoint em `localhost` / `127.0.0.1` que é configurado por si. A permissão só é pedida quando ativa a funcionalidade, e nenhum outro anfitrião é permitido: só são aceites endereços http simples em `localhost` / `127.0.0.1`, sem credenciais no endereço, e qualquer redirecionamento para outro endereço é recusado.

## A verificação de versão iniciada por si
- O popup tem um botão «Procurar nova versão». Apenas quando o prime, a extensão pede a `api.github.com` a lista pública de versões do ERATA (ou de etiquetas, se não houver nenhuma versão publicada). O GitHub vê então o seu endereço IP e os cabeçalhos habituais do pedido do navegador; não são enviados texto, definições, dicionários nem cookies, nada é descarregado nem instalado e a resposta não é guardada.

## O que é armazenado, e onde
- As definições, o seu dicionário pessoal, as suas próprias regras e os dicionários que importar são guardados no `storage.local` do navegador e na IndexedDB, apenas neste dispositivo.
- Nada é sincronizado com uma conta e nada é partilhado com o autor.

## Campos que nunca são verificados
- Os campos de palavra-passe, e-mail, cartão de pagamento, código de utilização única, morada e outros campos de identidade semelhantes (reconhecidos pelo tipo, pelas sugestões de preenchimento automático e por nomes de palavra inteira), bem como qualquer campo marcado com `data-erata="off"`, são ignorados.
- Um campo que alguma vez tenha sido do tipo `password` continua excluído, mesmo depois de se usar um botão «mostrar palavra-passe».

## Alterações entre versões
- 0.5.2 (2026-12-26): botão «Procurar nova versão» no popup; só contacta `api.github.com` quando o prime.
- 0.5.0 (2026-11-28): os dicionários dos 27 idiomas vêm incluídos no pacote; são ficheiros locais e não acrescentam nenhuma recolha de dados.
- 0.4.0 (2026-11-27): auditoria ao registo de rede; tratamento mais rigoroso dos campos de palavra-passe.
- 0.3.0 (2026-11-18): sem alterações no tratamento dos dados.

## Contacto
Perguntas e relatórios: https://github.com/chiuta/ERATA/issues
