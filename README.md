# Spotify Mobile Valentines

Uma página web estilo Spotify mobile, com player de áudio, carrossel de fotos e seção sobre o casal.

## Como personalizar

### 1. Adicionar a música

Coloque seu arquivo `.mp3` na pasta `assets/audio/` com o nome `musica.mp3`:

```
assets/
  audio/
    musica.mp3   ← seu arquivo aqui
```

Se quiser usar outro nome, edite a linha `audioSrc` no arquivo `script.js`:

```js
audioSrc: 'assets/audio/nome-do-arquivo.mp3',
```

---

### 2. Adicionar as fotos do carrossel

Coloque suas fotos na pasta `assets/images/` com os nomes `foto1.jpg`, `foto2.jpg`, etc.:

```
assets/
  images/
    foto1.jpg
    foto2.jpg
    foto3.jpg
    ...
```

Depois, liste os arquivos no array `images` dentro do `script.js`:

```js
images: [
  'assets/images/foto1.jpg',
  'assets/images/foto2.jpg',
  'assets/images/foto3.jpg',
],
```

Você pode adicionar ou remover quantas fotos quiser. Formatos suportados: `.jpg`, `.jpeg`, `.png`, `.webp`.

---

### 3. Personalizar o nome da música e artista

No `script.js`, edite:

```js
songTitle: 'Nome da música',
songArtist: 'Nome do artista',
```

---

### 4. Alterar a data do relacionamento

No `script.js`, edite o ano e mês:

```js
sinceYear: 2023,
sinceMonth: 7,  // julho = 7, janeiro = 1, etc.
```

Os cards de "meses juntos" e "dias de amor" são calculados automaticamente a partir dessa data.

---

### 5. Alterar o texto "Sobre o casal"

Edite o parágrafo na seção `about-description` do arquivo `index.html`:

```html
<div class="about-description">
  <p>
    Seu texto personalizado aqui...
  </p>
</div>
```

---

## Como abrir

Abra o arquivo `index.html` diretamente no navegador **ou** use um servidor local para que o áudio funcione corretamente:

```bash
# Com Python
python -m http.server 8080

# Com Node.js (npx)
npx serve .
```

Depois acesse `http://localhost:8080` no navegador.

> **Nota:** Alguns navegadores bloqueiam o carregamento de arquivos locais por segurança. Se a música não tocar ao abrir direto pelo arquivo, use o servidor local acima.

---

## Estrutura de arquivos

```
spotify-mobile-valentines/
├── index.html          # Página principal
├── styles.css          # Estilos
├── script.js           # Lógica (configurações aqui!)
├── assets/
│   ├── audio/
│   │   └── musica.mp3
│   └── images/
│       ├── foto1.jpg
│       └── ...
└── README.md
```
