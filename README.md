# FonemaLAB

Eina web interactiva per treballar la **consciència fonològica i l'articulació en català** a l'Educació Infantil. Mostra com es col·loquen la llengua, els llavis i la mandíbula en produir cada so, i l'acompanya d'àudio.

## Funcionalitats

- **So i combinació:** vocals, consonants, dígrafs i grups consonàntics, amb botons o teclat (incloses combinacions de dues tecles).
- **Paraules:** descomposició en sons, reproducció completa o pas a pas (barra espaiadora) i velocitat ajustable.
- **Visualització articulatòria:** vistes de perfil i frontal en 2D (SVG) i 3D (Three.js), amb indicadors d'aire oral, aire nasal i sonoritat.
- **Àudio:** síntesi de veu `ca-ES` i sons generats amb la Web Audio API.

## Disseny adaptable

L'aplicació s'escala automàticament per ocupar la pantalla sense barres de desplaçament. En pantalles estretes passa a una sola columna compacta; en mòbils el text es veu petit, i es recomana fer-la servir en tauleta, ordinador o pissarra digital.

## Versió

La versió i el nom de l'autora es canvien només a `js/config/versio.js` i es mostren al peu de pàgina. A la dreta s'indica la resolució de pantalla detectada.

## Autora

Eva Valverde Galcerán

## Tecnologies

HTML5, CSS3, JavaScript (mòduls ES), SVG i Tailwind CSS (CDN). No cal compilar ni instal·lar dependències.

## Execució en local

Requisits: Python 3, un navegador modern i connexió a internet (Tailwind i les tipografies es carreguen des de CDN).

```bash
git clone https://github.com/<el-teu-usuari>/FonemaLAB.git
cd FonemaLAB
python -m http.server 8000
```

Obre <http://localhost:8000> al navegador. Per aturar el servidor, prem `Ctrl+C`.

> En alguns sistemes l'ordre és `python3`. No obris `index.html` amb doble clic: els mòduls JavaScript necessiten un servidor HTTP.

## Arquitectura (MVC)

```
FonemaLAB/
├── index.html              # Estructura de la interfície
├── css/styles.css          # Estils i animacions
└── js/
    ├── app.js              # Punt d'entrada
    ├── config/             # Configuració de Tailwind
    ├── models/             # Dades fonètiques, estat i tokenitzador
    ├── views/              # Renderitzat i manipulació del DOM
    ├── controllers/        # Fonemes, paraules i teclat
    └── services/           # Àudio i síntesi de veu
```

| Capa | Responsabilitat |
|---|---|
| Model | Dades i estat. No accedeix al DOM. |
| Vista | Pinta la interfície i comunica les accions mitjançant funcions de retorn. |
| Controlador | Respon a l'usuari, actualitza el model i demana a les vistes que es redibuixin. |
| Servei | Encapsula les API d'àudio del navegador. |

## Com ampliar-lo

- **Nou so:** afegeix una entrada a `PHONEMES`, a `js/models/phonemeModel.js`.
- **Nou grup consonàntic:** afegeix-lo a `CLUSTERS`.
- **Noves paraules d'exemple:** edita `EXAMPLE_WORDS`.

## Solució de problemes: no sona la veu en català

L'aplicació fa servir les veus instal·lades al dispositiu o al navegador. Segueix aquests passos en ordre.

### Pas 1. Comprovacions bàsiques

1. Comprova que el volum del dispositiu i de la pissarra digital no estigui silenciat.
2. Comprova que el botó de l'aplicació indiqui **So activat**.
3. Fes un clic o prem una tecla: els navegadors bloquegen l'àudio fins que hi ha interacció.
4. En pantalles amples, mira l'indicador de la capçalera:

| Indicador | Significat |
|---|---|
| Veu natural ca-ES / Veu catalana activa | Hi ha una veu catalana disponible. |
| Veu sintètica (ca-ES no detectada) | Cal instal·lar la veu (pas 2). |
| Sense síntesi de veu | El navegador no és compatible; fes servir Edge, Chrome o Safari actualitzats. |

### Pas 2. Descarregar i instal·lar la veu ca-ES

Cal connexió a internet. Els noms dels menús poden variar segons la versió del sistema.

#### Windows 11

1. Obre **Configuració** (`Windows + I`).
2. Ves a **Hora i idioma > Veu**.
3. A **Administra les veus**, prem **Afegeix veus**.
4. Cerca **Català**, selecciona'l i prem **Afegeix**.
5. Espera que acabi la descàrrega (la veu s'anomena *Herena*).

Si no apareix, ves a **Hora i idioma > Idioma i regió > Afegeix un idioma**, tria **Català** i inclou-hi la característica **Text a veu**.

#### Windows 10

1. Obre **Configuració > Hora i idioma > Veu**.
2. A **Administra les veus**, prem **Afegeix veus**, tria **Català** i instal·la-la.

#### macOS

1. Obre **Configuració del Sistema > Accessibilitat**.
2. Entra a **Contingut llegit** (en versions recents, **Llegir i dir**).
3. Al costat de **Veu del sistema**, obre la gestió de veus.
4. Cerca **Català** i descarrega una veu (per exemple, *Montse*).

#### Android (pissarres digitals i tauletes)

1. Instal·la o actualitza **Serveis de veu de Google** des de Google Play.
2. Obre **Configuració > Accessibilitat > Sortida de text a veu**.
3. Tria el motor de Google i obre'n la configuració.
4. Prem **Instal·la les dades de veu**, tria **Català** i descarrega una veu.

En algunes pissarres digitals aquest menú està blocat: demana ajuda a la persona responsable d'informàtica del centre.

#### iPhone i iPad

1. Obre **Configuració > Accessibilitat**.
2. Entra a **Contingut llegit** (en versions recents, **Llegir i dir**).
3. Prem **Veus > Català** i descarrega una veu.

### Pas 3. Reiniciar

1. Tanca **totes** les finestres del navegador (o reinicia el dispositiu).
2. Torna a engegar el servidor amb `python -m http.server 8000`.
3. Obre <http://localhost:8000> i prova una paraula al mode **Paraules completes**.

### Pas 4. Si encara no funciona

1. Prova **Microsoft Edge**, que sol oferir veus catalanes naturals en línia.
2. Obre les eines de desenvolupador (`F12`), ves a **Consola** i executa:

   ```js
   speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith('ca'))
   ```

   Si el resultat és una llista buida, prova-ho de nou al cap d'uns segons. Si continua buida, el navegador no veu cap veu catalana.
3. Actualitza el navegador i el sistema operatiu.

> Alguns sons consonàntics es generen amb la Web Audio API i no depenen de la veu instal·lada.

## Altres problemes

- **La pàgina no respon a Windows:** si la consola indica un tipus MIME incorrecte per als fitxers `.js`, cal revisar l'associació de `.js` al registre del sistema.

## Avís

Les representacions articulatòries són esquemàtiques i orientatives. No substitueixen el criteri d'un professional de la logopèdia.

## Llicència

Pendent de definir.
