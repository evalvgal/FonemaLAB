# 🗣️ FonemaLAB

FonemaLAB és una eina web interactiva destinada al treball de la **consciència fonològica i de l'articulació en català** a l'Educació Infantil. Presenta de manera visual la posició de la llengua, dels llavis i de la mandíbula en la producció de cada so, acompanyada de la reproducció d'àudio corresponent.

## 📑 Índex

- [✨ Funcionalitats](#-funcionalitats)
- [📱 Disseny adaptable](#-disseny-adaptable)
- [🔖 Versió](#-versió)
- [👩‍💻 Autoria](#-autoria)
- [🛠️ Tecnologies](#-tecnologies)
- [🚀 Execució en local](#-execució-en-local)
- [🏗️ Arquitectura (MVC)](#-arquitectura-mvc)
- [➕ Ampliació de continguts](#-ampliació-de-continguts)
- [🩺 Solució de problemes: la veu catalana no es reprodueix](#-solució-de-problemes-la-veu-catalana-no-es-reprodueix)
  - [🔍 Pas 1. Comprovacions bàsiques](#-pas-1-comprovacions-bàsiques)
  - [💾 Pas 2. Descàrrega i instal·lació de la veu ca-ES](#-pas-2-descàrrega-i-instal·lació-de-la-veu-ca-es)
  - [🔄 Pas 3. Reinici](#-pas-3-reinici)
  - [🆘 Pas 4. Si el problema persisteix](#-pas-4-si-el-problema-persisteix)
- [🔧 Altres problemes](#-altres-problemes)
- [⚠️ Avís](#-avís)
- [📄 Llicència](#-llicència)

## ✨ Funcionalitats

- **So i combinacions:** reproducció de vocals, consonants, dígrafs i grups consonàntics, mitjançant botons o teclat, incloses les combinacions de dues tecles.
- **Paraules:** descomposició de les paraules en els seus sons, amb reproducció completa o progressiva (barra espaiadora) i velocitat ajustable.
- **Visualització articulatòria:** representació en vistes de perfil i frontal, en 2D (SVG) i 3D (Three.js), amb indicadors d'aire oral, d'aire nasal i de sonoritat.
- **Àudio:** síntesi de veu en català (`ca-ES`) i generació de sons mitjançant la Web Audio API.

## 📱 Disseny adaptable

L'aplicació s'ajusta automàticament a les dimensions de la pantalla, sense necessitat de barres de desplaçament. En pantalles estretes adopta una disposició d'una sola columna compacta. Atès que en dispositius mòbils el text resulta de dimensions reduïdes, se'n recomana l'ús en tauleta, ordinador o pissarra digital.

## 🔖 Versió

La versió i l'autoria de l'aplicació es defineixen exclusivament al fitxer `js/config/versio.js` i es mostren automàticament al peu de pàgina. A la dreta d'aquest peu s'hi indica la resolució de pantalla detectada.

La darrera versió publicada es mostra a continuació mitjançant una insígnia dinàmica, que s'actualitza sola a partir de les etiquetes del repositori:

![Versió](https://img.shields.io/github/v/release/evalvgal/FonemaLAB?label=versi%C3%B3&sort=semver&display_name=tag)

La publicació d'una etiqueta amb el format `v*` (per exemple, `v1.0.0`) activa un flux de treball de GitHub Actions que genera automàticament un *Release* amb l'aplicació empaquetada, fet que manté la insígnia al dia.

## 👩‍💻 Autoria

Eva Valverde Galcerán

## 🛠️ Tecnologies

El projecte està desenvolupat amb HTML5, CSS3, JavaScript (mòduls ES), SVG, Three.js i Tailwind CSS (Three.js i Tailwind es carreguen des de CDN). No requereix cap procés de compilació ni la instal·lació de dependències.

## 🚀 Execució en local

Requisits: Python 3, un navegador web actualitzat i connexió a internet (Tailwind i les tipografies es carreguen des de CDN).

```bash
git clone https://github.com/evalvgal/FonemaLAB.git
cd FonemaLAB
python -m http.server 8000
```

Obriu <http://localhost:8000> al navegador. Per aturar el servidor, premeu `Ctrl+C`.

> **Nota:** en alguns sistemes la comanda és `python3`. No es recomana obrir `index.html` directament amb doble clic: els mòduls JavaScript requereixen un servidor HTTP per funcionar correctament.

## 🏗️ Arquitectura (MVC)

```
FonemaLAB/
├── index.html              # Estructura de la interfície
├── css/styles.css          # Estils i animacions
└── js/
    ├── app.js              # Punt d'entrada
    ├── config/             # Configuració de Tailwind i versió
    ├── models/             # Dades fonètiques, estat i tokenitzador
    ├── views/              # Renderitzat i manipulació del DOM
    ├── controllers/        # Fonemes, paraules i teclat
    └── services/           # Àudio i síntesi de veu
```

| Capa | Responsabilitat |
|---|---|
| Model | Dades i estat. No accedeix al DOM. |
| Vista | Dibuixa la interfície i comunica les accions mitjançant funcions de retorn. |
| Controlador | Respon a les accions de l'usuari, actualitza el model i sol·licita a les vistes que es redibuixin. |
| Servei | Encapsula les API d'àudio del navegador. |

## ➕ Ampliació de continguts

- **Nou so:** afegir una entrada a l'objecte `PHONEMES`, al fitxer `js/models/phonemeModel.js`.
- **Nou grup consonàntic:** afegir-lo a la constant `CLUSTERS`, al mateix fitxer.
- **Noves paraules d'exemple:** editar la constant `EXAMPLE_WORDS`, al mateix fitxer.

## 🩺 Solució de problemes: la veu catalana no es reprodueix

L'aplicació utilitza les veus instal·lades al dispositiu o al navegador. En cas que la veu catalana no es reprodueixi, seguiu aquests passos en ordre.

### 🔍 Pas 1. Comprovacions bàsiques

1. Verifiqueu que el volum del dispositiu i de la pissarra digital no estigui silenciat.
2. Verifiqueu que el botó de so de l'aplicació indiqui **So activat**.
3. Realitzeu un clic o premeu una tecla: els navegadors bloquegen la reproducció d'àudio fins que l'usuari hi interactua.
4. En pantalles amples, consulteu l'indicador de la capçalera:

| Indicador | Significat |
|---|---|
| Veu natural ca-ES / Veu catalana activa | Hi ha una veu catalana disponible. |
| Veu sintètica (ca-ES no detectada) | Cal instal·lar la veu (pas 2). |
| Sense síntesi de veu | El navegador no és compatible; utilitzeu Edge, Chrome o Safari actualitzats. |

### 💾 Pas 2. Descàrrega i instal·lació de la veu ca-ES

Cal connexió a internet. La denominació dels menús pot variar segons la versió del sistema operatiu.

#### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows11/windows11-original.svg" height="24" alt="Windows" /> Windows 11

1. Obriu **Configuració** (`Windows + I`).
2. Dirigiu-vos a **Hora i idioma > Veu**.
3. A **Administra les veus**, premeu **Afegeix veus**.
4. Cerqueu **Català**, seleccioneu-lo i premeu **Afegeix**.
5. Espereu que finalitzi la descàrrega (la veu s'anomena *Herena*).

Si no hi apareix, dirigiu-vos a **Hora i idioma > Idioma i regió > Afegeix un idioma**, trieu **Català** i inclou-hi la característica **Text a veu**.

#### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows11/windows11-original.svg" height="24" alt="Windows" /> Windows 10

1. Obriu **Configuració > Hora i idioma > Veu**.
2. A **Administra les veus**, premeu **Afegeix veus**, trieu **Català** i instal·leu-la.

#### <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apple/apple-original.svg" height="24" alt="Apple" /> macOS

1. Obriu **Configuració del Sistema > Accessibilitat**.
2. Accediu a **Contingut llegit** (en versions recents, **Llegir i dir**).
3. Al costat de **Veu del sistema**, obriu la gestió de veus.
4. Cerqueu **Català** i descarregueu una veu (per exemple, *Montse*).

#### 🤖 Android (pissarres digitals i tauletes)

1. Instal·leu o actualitzeu **Serveis de veu de Google** des de Google Play.
2. Obriu **Configuració > Accessibilitat > Sortida de text a veu**.
3. Seleccioneu el motor de Google i obriu-ne la configuració.
4. Premeu **Instal·la les dades de veu**, trieu **Català** i descarregueu una veu.

En algunes pissarres digitals aquest menú està restringit: sol·liciteu assistència al personal responsable d'informàtica del centre.

#### 📱 iPhone i iPad

1. Obriu **Configuració > Accessibilitat**.
2. Accediu a **Contingut llegit** (en versions recents, **Llegir i dir**).
3. Premeu **Veus > Català** i descarregueu una veu.

### 🔄 Pas 3. Reinici

1. Tanqueu **totes** les finestres del navegador (o reinicieu el dispositiu).
2. Torneu a iniciar el servidor amb `python -m http.server 8000`.
3. Obriu <http://localhost:8000> i proveu una paraula al mode **Paraules completes**.

### 🆘 Pas 4. Si el problema persisteix

1. Proveu **Microsoft Edge**, que habitualment ofereix veus catalanes naturals en línia.
2. Obriu les eines de desenvolupament (`F12`), accediu a la pestanya **Consola** i executeu:

   ```js
   speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith('ca'))
   ```

   Si el resultat és una llista buida, torneu-ho a provar al cap d'uns segons. Si continua buida, el navegador no detecta cap veu catalana.
3. Actualitzeu el navegador i el sistema operatiu.

> **Nota:** alguns sons consonàntics es generen amb la Web Audio API i no depenen de la veu instal·lada.

## 🔧 Altres problemes

- **La pàgina no respon a Windows:** si la consola del navegador indica un tipus MIME incorrecte per als fitxers `.js`, cal revisar l'associació de l'extensió `.js` al registre del sistema.

## ⚠️ Avís

Les representacions articulatòries tenen caràcter esquemàtic i orientatiu. No substitueixen el criteri d'un professional de la logopèdia.

## 📄 Llicència

Aquest projecte es distribueix sota els termes de la **Llicència Apache, versió 2.0** ([Apache License 2.0](LICENSE)). El text complet de la llicència és disponible al fitxer [`LICENSE`](LICENSE) del repositori.

Copyright © Eva Valverde Galcerán

En resum, la llicència Apache 2.0 permet l'ús, la modificació i la redistribució del codi, tant amb finalitats comercials com no comercials, sempre que es respectin els termes de la llicència i es conservin els avisos de copyright i de llicència originals. El projecte es proporciona «tal com és», sense cap mena de garantia, tal com queda establert al text de la llicència.

[![Llicència: Apache 2.0](https://img.shields.io/badge/lic%C3%A8ncia-Apache_2.0-blue.svg)](LICENSE)
