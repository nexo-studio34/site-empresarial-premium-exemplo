# Publicação correta no GitHub Pages

Este pacote já está organizado para publicação direta.

## Estrutura obrigatória na raiz do repositório

```text
index.html
empresa.html
solucoes.html
cases.html
insights.html
contato.html
.nojekyll
assets/
  styles.css
  script.js
```

Não envie somente os arquivos HTML. A pasta `assets` precisa aparecer na raiz do repositório exatamente com esse nome, em letras minúsculas.

## Como substituir os arquivos do repositório

1. Abra o repositório `site-empresarial-premium-exemplo` no GitHub.
2. Exclua os arquivos antigos ou substitua todos eles.
3. Extraia este ZIP no computador.
4. Envie **o conteúdo extraído**, não o arquivo ZIP e não uma pasta externa contendo tudo.
5. Confirme que `index.html` e a pasta `assets` aparecem lado a lado na página inicial do repositório.
6. Vá em **Settings → Pages**.
7. Em **Source**, escolha **Deploy from a branch**.
8. Selecione `main` e `/(root)`, depois salve.
9. Aguarde a publicação e abra o site em uma janela anônima ou pressione `Ctrl + F5`.

## Teste direto do CSS

Depois da publicação, abra:

`https://nexo-studio34.github.io/site-empresarial-premium-exemplo/assets/styles.css`

Se aparecer o código CSS, a pasta está correta. Se aparecer erro 404, a pasta `assets` não foi enviada para a raiz ou o nome está diferente.

## Antes de usar comercialmente

Troque o número fictício `5585999999999` no arquivo `assets/script.js` e nos links de WhatsApp de todos os arquivos HTML.
