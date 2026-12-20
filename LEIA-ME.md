# FORJA · versão GitHub (PWA)

App de treinos que roda direto no navegador e pode ser instalado no celular.
Endereço depois de publicado: **https://forjatreino.github.io/**

## O que tem nesta pasta

| Arquivo / pasta | Para que serve |
|---|---|
| `index.html` | A página do app |
| `css/app.css` | Visual |
| `js/app.js` | Toda a lógica (treinos, plano, personal, cardio, medidas, alimentação…) |
| `js/storage.js` | Guarda os dados no aparelho e faz o backup |
| `js/imagens.js` | Lista das imagens dos exercícios e número da versão |
| `js/pwa.js` | Liga o modo app/offline e avisa quando há versão nova |
| `sw.js` | Service worker: guarda o app para abrir sem internet |
| `manifest.webmanifest` | Nome, cores e ícones do app instalado |
| `img/ex/` | Imagens dos exercícios (`codigo-a.webp` = início, `codigo-b.webp` = fim) |
| `img/brand/` | Logo, capa, banners e fotos das especializações |
| `img/icons/` | Ícones do app |
| `fonts/` | Fontes Sora e Manrope |

## Publicar pela primeira vez (GitHub Desktop)

1. Descompacte o `forja.zip`. Você terá uma pasta chamada `forja`.
2. No GitHub Desktop: **File → Add local repository…** e escolha a pasta `forja`.
   Ele vai dizer que a pasta não é um repositório: clique em **create a repository**.
   - Name: `forja`
   - Deixe o resto como está e clique em **Create repository**.
3. Em **Summary** (canto inferior esquerdo) escreva `Primeira versão do FORJA` e clique em **Commit to main**.
4. Clique em **Publish repository** (barra de cima).
   - Desmarque **Keep this code private** (o GitHub Pages gratuito precisa de repositório público).
   - Clique em **Publish repository**.
5. No navegador, abra `github.com/forjatreino/forjatreino.github.io` → **Settings** → **Pages** (menu da esquerda).
   - Em **Source**: *Deploy from a branch*.
   - Em **Branch**: `main` e pasta `/ (root)` → **Save**.
6. Espere 1 ou 2 minutos e abra **https://forjatreino.github.io/**.

## Instalar no celular

**Android (Chrome):** abra o endereço, toque no menu ⋮ → **Instalar app** (ou "Adicionar à tela inicial").
**iPhone (Safari):** botão Compartilhar → **Adicionar à Tela de Início**.

Depois, abra o app uma vez com internet e vá em **Perfil → Uso offline → Baixar imagens para usar offline**.

## Trazer seus dados do Claude

1. Abra o FORJA no Claude → **Perfil → Backup dos dados → Baixar arquivo de backup (com fotos)**.
2. Envie o arquivo para o celular (Drive, WhatsApp, cabo…).
3. No app instalado: **Perfil → Importar backup** e escolha o arquivo.

## Backup (importante)

Os dados ficam **só no aparelho**. Trocar de celular, formatar ou limpar os dados do navegador apaga tudo.
Use **Perfil → Exportar backup** toda semana e guarde o arquivo no Google Drive.
O app mostra um lembrete na tela Hoje quando o último backup passa de 7 dias.

## Publicar uma atualização

1. Substitua os arquivos alterados na pasta `forja`.
2. Abra `sw.js` e aumente o número em `const VERSAO = 'forja-v1.0.0';` (ex.: `forja-v1.0.1`).
   Sem isso, o celular continua usando a versão antiga guardada.
3. No GitHub Desktop: escreva o resumo → **Commit to main** → **Push origin**.
4. No celular, ao abrir o app, aparece **"Nova versão do FORJA disponível · Atualizar"**.

## Adicionar imagens de exercícios

1. Coloque `codigo-a.webp` e `codigo-b.webp` em `img/ex/` (o código é o mesmo usado no app, ex.: `rosca`).
2. Em `js/imagens.js`, acrescente `'rosca',` na lista `IMAGENS`.
3. Aumente a versão no `sw.js` e publique.
