# ERATA no Safari (não testado)

[English](../../SAFARI.md) · [Română](../ro/SAFARI.md) · [Français](../fr/SAFARI.md) · [Italiano](../it/SAFARI.md) · [Español](../es/SAFARI.md) · **Português** · [Deutsch](../de/SAFARI.md) · [Magyar](../hu/SAFARI.md) · [Українська](../uk/SAFARI.md) · [Türkçe](../tr/SAFARI.md) · [Qırımtatarca](../crh/SAFARI.md) · [Русский](../ru/SAFARI.md) · [Српски](../sr/SAFARI.md) · [Slovenčina](../sk/SAFARI.md) · [Български](../bg/SAFARI.md) · [Hrvatski](../hr/SAFARI.md) · [Ελληνικά](../el/SAFARI.md) · [ייִדיש](../yi/SAFARI.md) · [Čeština](../cs/SAFARI.md) · [Polski](../pl/SAFARI.md) · [Հայերեն](../hy/SAFARI.md) · [Русиньскый](../rue/SAFARI.md) · [Shqip](../sq/SAFARI.md) · [Македонски](../mk/SAFARI.md) · [Romani](../rmy/SAFARI.md) · [Esperanto](../eo/SAFARI.md) · [Latina](../la/SAFARI.md)

Versão: 0.5.0 · Última atualização: 28 de novembro de 2026

**Aviso:** a compilação para o Safari não foi testada pelo autor. Requer macOS e Xcode.

## Compilação
1. Compile a extensão: `npm ci && npm run dicts && npm run build`. O resultado fica em `dist/safari`.
2. Converta-o num projeto Xcode:

```bash
xcrun safari-web-extension-converter dist/safari --project-location build/safari --app-name ERATA --bundle-identifier tf.trom.erata --no-open --no-prompt
```

3. Abra o projeto Xcode gerado e escolha uma equipa de assinatura (uma conta Apple Developer para distribuição; «Sign to Run Locally» para uso pessoal).
4. Execute a aplicação, depois abra Safari → Settings → Extensions (Definições → Extensões), ative o ERATA e conceda-lhe acesso aos sites.
5. Para desenvolvimento: Safari → Develop → «Allow Unsigned Extensions» (Permitir extensões não assinadas).

## Limitações possíveis
- Os atalhos de teclado (`commands`) podem ser ignorados; use antes a janela pop-up.
- As `optional_permissions` da reformulação local (localhost) podem não ser suportadas.
- O service worker ou a página de segundo plano podem ser parados de forma mais agressiva; os dicionários são recarregados quando necessário.
- Não verificados: os sublinhados em `contenteditable` e a importação de dicionários (IndexedDB).
