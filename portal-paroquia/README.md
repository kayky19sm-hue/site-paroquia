# Portal da Paróquia — publicação e edição

## Publicar no Netlify
O projeto é um site estático. No Netlify, use o repositório GitHub conectado, branch `main`, comando de build vazio e diretório de publicação `.`.

## Como editar textos
1. Abra `content.js` no GitHub.
2. Clique no lápis (Edit this file).
3. Altere somente o texto entre aspas depois da chave desejada.
4. Clique em **Commit changes**. O Netlify publicará a atualização automaticamente.

Exemplo:
`missaHorario: "Domingos às 19h"`

## Como trocar fotos
1. Abra a pasta `assets` no repositório GitHub.
2. Clique em **Add file > Upload files** e envie a foto (JPG, PNG ou WebP).
3. Abra `content.js` e informe o caminho no campo correspondente. Exemplo: `imagemMatriz: "assets/matriz.jpg"`.
4. Faça **Commit changes**. O Netlify atualizará o site automaticamente.

Campos de imagem disponíveis: `imagemMatriz`, `imagemComunidade`, `imagemParticipacao`, `imagemNoticia1`, `imagemNoticia2`, `imagemNoticia3`.

Atenção: confirme horários, endereço e contatos com a secretaria antes de publicar informações oficiais.
