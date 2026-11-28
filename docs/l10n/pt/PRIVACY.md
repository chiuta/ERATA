# ERATA — Privacidade

[English](../../../PRIVACY.md) · [Română](../ro/PRIVACY.md) · [Français](../fr/PRIVACY.md) · [Italiano](../it/PRIVACY.md) · [Español](../es/PRIVACY.md) · **Português** · [Deutsch](../de/PRIVACY.md) · [Magyar](../hu/PRIVACY.md) · [Українська](../uk/PRIVACY.md) · [Türkçe](../tr/PRIVACY.md) · [Qırımtatarca](../crh/PRIVACY.md) · [Русский](../ru/PRIVACY.md) · [Српски](../sr/PRIVACY.md) · [Slovenčina](../sk/PRIVACY.md) · [Български](../bg/PRIVACY.md) · [Hrvatski](../hr/PRIVACY.md) · [Ελληνικά](../el/PRIVACY.md) · [ייִדיש](../yi/PRIVACY.md) · [Čeština](../cs/PRIVACY.md) · [Polski](../pl/PRIVACY.md) · [Հայերեն](../hy/PRIVACY.md) · [Русиньскый](../rue/PRIVACY.md) · [Shqip](../sq/PRIVACY.md) · [Македонски](../mk/PRIVACY.md) · [Romani](../rmy/PRIVACY.md) · [Esperanto](../eo/PRIVACY.md) · [Latina](../la/PRIVACY.md)

Versão: 0.5.0 · Última atualização: 28 de novembro de 2026

**O seu texto nunca sai do seu dispositivo.** O ERATA não tem servidor, nem conta, nem telemetria, nem análises.

## O que a extensão faz com o seu texto
- Todas as verificações (ortografia, gramática, pontuação, tipografia, deteção do idioma) são executadas **localmente**, dentro da extensão.
- Os dicionários de todos os idiomas suportados são ficheiros incluídos na extensão. São carregados a partir do pacote da extensão quando um idioma é usado pela primeira vez; nada é transferido da rede.
- A extensão não pede **nenhuma permissão de rede**. Uma auditoria ao registo de rede no Chromium não registou nenhum pedido externo proveniente da extensão.

## A única exceção, opcional
- A «reformulação com um modelo local» está **desativada por predefinição**. Se a ativar, uma frase escolhida por si pode ser enviada para um endpoint em `localhost` / `127.0.0.1` que é configurado por si. A permissão só é pedida quando ativa a funcionalidade, e nenhum outro anfitrião é permitido.

## O que é armazenado, e onde
- As definições, o seu dicionário pessoal, as suas próprias regras e os dicionários que importar são guardados no `storage.local` do navegador e na IndexedDB, apenas neste dispositivo.
- Nada é sincronizado com uma conta e nada é partilhado com o autor.

## Campos que nunca são verificados
- Os campos de palavra-passe, de e-mail e de cartão de pagamento, bem como qualquer campo marcado com `data-erata="off"`, são ignorados.
- Um campo que alguma vez tenha sido do tipo `password` continua excluído, mesmo depois de se usar um botão «mostrar palavra-passe».

## Alterações entre versões
- 0.5.0 (2026-11-28): os dicionários dos 27 idiomas vêm incluídos no pacote; são ficheiros locais e não acrescentam nenhuma recolha de dados.
- 0.4.0 (2026-11-27): auditoria ao registo de rede; tratamento mais rigoroso dos campos de palavra-passe.
- 0.3.0 (2026-11-18): sem alterações no tratamento dos dados.

## Contacto
Perguntas e relatórios: https://github.com/chiuta/ERATA/issues
