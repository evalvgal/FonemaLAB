/** Model: base de dades fonètica i geometria SVG. */
export const REST_SVG = {
  // 11 punts de control (x, y) per al <path> de la llengua
  tongue: [214,282, 202,256, 176,240, 146,238, 128,237, 118,236, 116,232, 116,227, 126,224, 146,224, 178,224, 206,234, 224,264],
  jawY: 0,           // desplaçament vertical de les dents inferiors (0 = tancat, 14 = molt obert)
  lipUpperY: 0,      // obertura/posició llavi superior
  lipLowerY: 0,      // obertura/posició llavi inferior
  lipRound: 0,       // arrodoniment/protrusió dels llavis cap a l'esquerra
  velumDown: 0       // 0 = paladar tou aixecat (oral), 1 = baixat (nasal)
};

export const PHONEMES = {
  // ---------- VOCALS ----------
  a: {
    cat: 'vocal', label: 'A', ipa: '/a/', voiced: true, nasal: false, oralAir: true,
    place: 'Central', manner: 'Oberta (Vocal)',
    tip: 'Obre molt la boca com si badallessis i deixa la llengua plana a sota!',
    speech: 'a',
    svg: {
      tongue: [214,286, 202,268, 176,256, 146,256, 128,255, 118,252, 116,248, 118,243, 128,242, 148,242, 178,244, 206,252, 224,274],
      jawY: 13, lipUpperY: -3, lipLowerY: 11, lipRound: 0, velumDown: 0
    }
  },
  e: {
    cat: 'vocal', label: 'E', ipa: '/e/', voiced: true, nasal: false, oralAir: true,
    place: 'Anterior', manner: 'Mitjana (Vocal)',
    tip: 'Obre la boca una miqueta i estira els llavis com un mig somriure.',
    speech: 'e',
    svg: {
      tongue: [214,282, 200,254, 174,234, 146,226, 126,228, 116,232, 114,228, 118,220, 130,214, 152,212, 180,220, 206,242, 224,272],
      jawY: 7, lipUpperY: -2, lipLowerY: 5, lipRound: -2, velumDown: 0
    }
  },
  i: {
    cat: 'vocal', label: 'I', ipa: '/i/', voiced: true, nasal: false, oralAir: true,
    place: 'Anterior', manner: 'Tancada (Vocal)',
    tip: 'Fes un somriure ben gran! La llengua puja cap al paladar de davant.',
    speech: 'i',
    svg: {
      tongue: [214,282, 198,244, 170,218, 144,206, 126,214, 118,222, 116,218, 120,206, 134,196, 158,195, 186,210, 208,238, 224,272],
      jawY: 2, lipUpperY: -2, lipLowerY: 1, lipRound: -5, velumDown: 0
    }
  },
  o: {
    cat: 'vocal', label: 'O', ipa: '/o/', voiced: true, nasal: false, oralAir: true,
    place: 'Posterior', manner: 'Mitjana (Vocal)',
    tip: 'Fes un cercle rodó amb els llavis i porta la llengua una mica enrere.',
    speech: 'o',
    svg: {
      tongue: [214,282, 204,244, 188,218, 166,222, 144,236, 128,242, 122,238, 124,230, 138,222, 164,210, 190,208, 212,230, 224,272],
      jawY: 7, lipUpperY: 0, lipLowerY: 5, lipRound: 7, velumDown: 0
    }
  },
  u: {
    cat: 'vocal', label: 'U', ipa: '/u/', voiced: true, nasal: false, oralAir: true,
    place: 'Posterior', manner: 'Tancada (Vocal)',
    tip: 'Posa morritos com si fessis un petó! La llengua puja al fons.',
    speech: 'u',
    svg: {
      tongue: [214,282, 208,236, 194,204, 174,206, 150,224, 132,236, 126,232, 128,222, 142,212, 170,196, 196,196, 214,224, 224,272],
      jawY: 3, lipUpperY: 1, lipLowerY: 1, lipRound: 10, velumDown: 0
    }
  },

  // ---------- CONSONANTS SIMPLES ----------
  p: {
    cat: 'consonant', label: 'P', ipa: '/p/', voiced: false, nasal: false, oralAir: true,
    place: 'Bilabial', manner: 'Oclusiva',
    tip: 'Tanca els llavis fort i fes una explosió d’aire: ppp!',
    speech: 'p',
    svg: { ...REST_SVG, jawY: 0, lipUpperY: 4, lipLowerY: -4, lipRound: 2 }
  },
  b: {
    cat: 'consonant', label: 'B', ipa: '/b/ ~ /β/', voiced: true, nasal: false, oralAir: true,
    place: 'Bilabial', manner: 'Oclusiva / Aproximant',
    tip: 'En català, la B i la V sonen pràcticament igual: llavis junts i vibració a la gola!',
    speech: 'b',
    svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -4, lipRound: -1 }
  },
  m: {
    cat: 'consonant', label: 'M', ipa: '/m/', voiced: true, nasal: true, oralAir: false,
    place: 'Bilabial', manner: 'Nasal',
    tip: 'Tanca els llavis com si mengessis una cosa boníssima: mmm! L’aire surt pel nas.',
    speech: 'mmm',
    svg: { ...REST_SVG, jawY: 0, lipUpperY: 4, lipLowerY: -4, velumDown: 1 }
  },
  t: {
    cat: 'consonant', label: 'T', ipa: '/t/', voiced: false, nasal: false, oralAir: true,
    place: 'Dental', manner: 'Oclusiva',
    tip: 'Toca la part de darrere de les dents de dalt amb la punta de la llengua.',
    speech: 't',
    svg: {
      tongue: [214,282, 198,256, 170,236, 138,224, 118,216, 107,214, 106,210, 112,208, 128,212, 152,218, 180,228, 206,244, 224,272],
      jawY: 4, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
  d: {
    cat: 'consonant', label: 'D', ipa: '/d/', voiced: true, nasal: false, oralAir: true,
    place: 'Dental', manner: 'Oclusiva',
    tip: 'Punta de la llengua sortint una mica entre les dents, fent vibrar la gola!',
    speech: 'd',
    svg: {
      tongue: [214,282, 198,256, 170,238, 138,228, 116,222, 104,220, 103,215, 110,213, 126,216, 152,222, 180,230, 206,246, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 4, lipRound: 1, velumDown: 0
    }
  },
  n: {
    cat: 'consonant', label: 'N', ipa: '/n/', voiced: true, nasal: true, oralAir: false,
    place: 'Alveolar', manner: 'Nasal',
    tip: 'Puja la punta de la llengua darrere les dents de dalt i fes sortir l’aire pel nas.',
    speech: 'nnn',
    svg: {
      tongue: [214,282, 202,256, 176,234, 148,218, 130,204, 122,199, 120,194, 126,193, 138,199, 160,210, 186,222, 208,240, 224,272],
      jawY: 3, lipUpperY: -1, lipLowerY: 2, lipRound: 0, velumDown: 1
    }
  },
  l: {
    cat: 'consonant', label: 'L', ipa: '/l/', voiced: true, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Lateral',
    tip: 'Posa la punta de la llengua a dalt, darrere les dents, i deixa escapar l’aire pels costats.',
    speech: 'lll',
    svg: {
      tongue: [214,282, 202,256, 176,236, 148,222, 130,206, 123,198, 121,193, 127,192, 138,198, 160,214, 186,226, 208,242, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
  s: {
    cat: 'consonant', label: 'S', ipa: '/s/', voiced: false, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Fricativa',
    tip: 'Ajunta una mica les dents i bufa com una serp: ssss!',
    speech: 'sss',
    svg: {
      tongue: [214,282, 200,254, 174,234, 146,222, 128,216, 120,212, 118,207, 124,205, 136,208, 158,214, 184,224, 208,242, 224,272],
      jawY: 1, lipUpperY: -2, lipLowerY: 1, lipRound: -3, velumDown: 0
    }
  },
  f: {
    cat: 'consonant', label: 'F', ipa: '/f/', voiced: false, nasal: false, oralAir: true,
    place: 'Labiodental', manner: 'Fricativa',
    tip: 'Mossega suaument el llavi de baix amb les dents de dalt i bufa!',
    speech: 'fff',
    svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -5, lipRound: -2 }
  },
  c: {
    cat: 'consonant', label: 'C / K', ipa: '/k/', voiced: false, nasal: false, oralAir: true,
    place: 'Velar', manner: 'Oclusiva',
    tip: 'Puja la part del darrere de la llengua fins al fons del paladar i fes "k"!',
    speech: 'k',
    svg: {
      tongue: [214,282, 210,236, 198,196, 182,192, 162,216, 140,236, 128,238, 128,230, 144,218, 170,194, 196,190, 214,220, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
  g: {
    cat: 'consonant', label: 'G', ipa: '/g/', voiced: true, nasal: false, oralAir: true,
    place: 'Velar', manner: 'Oclusiva',
    tip: 'Igual que la K, al fons de la boca, però fent vibrar la gola!',
    speech: 'g',
    svg: {
      tongue: [214,282, 210,236, 198,196, 182,192, 162,216, 140,236, 128,238, 128,230, 144,218, 170,194, 196,190, 214,220, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
  r: {
    cat: 'consonant', label: 'R', ipa: '/ɾ/', voiced: true, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Vibrant simple',
    tip: 'Fes un toc ràpid i suau amb la punta de la llengua darrere les dents de dalt!',
    speech: 'r',
    svg: {
      tongue: [214,282, 200,256, 176,236, 148,220, 130,208, 122,202, 121,196, 127,195, 138,200, 160,214, 186,226, 208,242, 224,272],
      jawY: 4, lipUpperY: -1, lipLowerY: 2, lipRound: 0, velumDown: 0
    }
  },
  v: {
    cat: 'consonant', label: 'V', ipa: '/v/ ~ /b/', voiced: true, nasal: false, oralAir: true,
    place: 'Labiodental / Bilabial', manner: 'Fricativa / Oclusiva',
    tip: 'En català central sona com la B (llavis junts). En valencià/balear, dents sobre llavi!',
    speech: 'v',
    svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -4, lipRound: -1 }
  },
  z: {
    cat: 'consonant', label: 'Z', ipa: '/z/', voiced: true, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Fricativa',
    tip: 'Com una abella! Fes el so de la S però fent pessigolles a la gola: zzz.',
    speech: 'zzz',
    svg: {
      tongue: [214,282, 200,254, 174,234, 146,222, 128,216, 120,212, 118,207, 124,205, 136,208, 158,214, 184,224, 208,242, 224,272],
      jawY: 1, lipUpperY: -2, lipLowerY: 1, lipRound: -3, velumDown: 0
    }
  },
  x: {
    cat: 'consonant', label: 'X', ipa: '/ʃ/', voiced: false, nasal: false, oralAir: true,
    place: 'Palatal', manner: 'Fricativa',
    tip: 'Fes el gest de demanar silenci: xxxxx! Llavis una mica cap endavant.',
    speech: 'x',
    svg: {
      tongue: [214,282, 200,248, 178,214, 152,202, 134,208, 122,216, 120,210, 126,198, 142,190, 168,192, 192,210, 210,238, 224,272],
      jawY: 3, lipUpperY: 0, lipLowerY: 2, lipRound: 5, velumDown: 0
    }
  },
  j: {
    cat: 'consonant', label: 'J', ipa: '/ʒ/', voiced: true, nasal: false, oralAir: true,
    place: 'Palatal', manner: 'Fricativa',
    tip: 'Igual que fer silenci (x), però ara fent vibrar la gola!',
    speech: 'j',
    svg: {
      tongue: [214,282, 200,248, 178,214, 152,202, 134,208, 122,216, 120,210, 126,198, 142,190, 168,192, 192,210, 210,238, 224,272],
      jawY: 3, lipUpperY: 0, lipLowerY: 2, lipRound: 5, velumDown: 0
    }
  },

  // ---------- DÍGRAFS CATALANS ----------
  ny: {
    cat: 'digraph', label: 'NY', ipa: '/ɲ/', voiced: true, nasal: true, oralAir: false,
    place: 'Palatal', manner: 'Nasal',
    tip: 'Enganxa el mig de la llengua ben fort al sostre de la boca i fes sortir l’aire pel nas!',
    speech: 'ny',
    svg: {
      tongue: [214,282, 200,242, 178,200, 152,188, 132,198, 122,218, 120,212, 124,196, 142,184, 168,184, 194,202, 212,236, 224,272],
      jawY: 3, lipUpperY: -1, lipLowerY: 2, lipRound: -2, velumDown: 1
    }
  },
  ll: {
    cat: 'digraph', label: 'LL', ipa: '/ʎ/', voiced: true, nasal: false, oralAir: true,
    place: 'Palatal', manner: 'Lateral',
    tip: 'Puja tota la part plana de la llengua contra el paladar, com a "lluna"!',
    speech: 'll',
    svg: {
      tongue: [214,282, 200,242, 178,200, 152,188, 130,196, 120,212, 118,206, 124,194, 140,185, 166,184, 192,202, 212,236, 224,272],
      jawY: 4, lipUpperY: -1, lipLowerY: 2, lipRound: -2, velumDown: 0
    }
  },
  rr: {
    cat: 'digraph', label: 'RR', ipa: '/r/', voiced: true, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Vibrant múltiple',
    tip: 'Fes vibrar la punta de la llengua com el motor d’una moto: rrrr!',
    speech: 'rrr',
    svg: {
      tongue: [214,282, 200,256, 176,232, 148,214, 128,200, 120,195, 119,190, 125,189, 138,194, 160,210, 186,224, 208,242, 224,272],
      jawY: 4, lipUpperY: -1, lipLowerY: 2, lipRound: 0, velumDown: 0
    }
  },
  ss: {
    cat: 'digraph', label: 'SS', ipa: '/s/', voiced: false, nasal: false, oralAir: true,
    place: 'Alveolar', manner: 'Fricativa',
    tip: 'Sona com una serp ben llarga i forta: sssss!',
    speech: 'sss',
    svg: {
      tongue: [214,282, 200,254, 174,234, 146,222, 128,216, 120,212, 118,207, 124,205, 136,208, 158,214, 184,224, 208,242, 224,272],
      jawY: 1, lipUpperY: -2, lipLowerY: 1, lipRound: -3, velumDown: 0
    }
  },
  tx: {
    cat: 'digraph', label: 'TX', ipa: '/tʃ/', voiced: false, nasal: false, oralAir: true,
    place: 'Palatal', manner: 'Africada',
    tip: 'Primer toquem el paladar i després deixem sortir aire com un trenet: txu-txu!',
    speech: 'tx',
    svg: {
      tongue: [214,282, 200,248, 178,206, 152,192, 132,198, 120,206, 119,200, 126,192, 142,188, 168,188, 192,208, 210,238, 224,272],
      jawY: 3, lipUpperY: 0, lipLowerY: 2, lipRound: 4, velumDown: 0
    }
  },
  ix: {
    cat: 'digraph', label: 'IX', ipa: '/ʃ/', voiced: false, nasal: false, oralAir: true,
    place: 'Palatal', manner: 'Fricativa',
    tip: 'Igual que la X de "xocolata"! Fem silenci: xxxxx.',
    speech: 'ix',
    svg: {
      tongue: [214,282, 200,248, 178,214, 152,202, 134,208, 122,216, 120,210, 126,198, 142,190, 168,192, 192,210, 210,238, 224,272],
      jawY: 3, lipUpperY: 0, lipLowerY: 2, lipRound: 5, velumDown: 0
    }
  },
  qu: {
    cat: 'digraph', label: 'QU', ipa: '/k/', voiced: false, nasal: false, oralAir: true,
    place: 'Velar', manner: 'Oclusiva',
    tip: 'La Q i la U van juntes i sonen com la K, al fons del paladar!',
    speech: 'k',
    svg: {
      tongue: [214,282, 210,236, 198,196, 182,192, 162,216, 140,236, 128,238, 128,230, 144,218, 170,194, 196,190, 214,220, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
  gu: {
    cat: 'digraph', label: 'GU', ipa: '/g/', voiced: true, nasal: false, oralAir: true,
    place: 'Velar', manner: 'Oclusiva',
    tip: 'La G i la U van juntes i sonen com una G forta amb vibració!',
    speech: 'g',
    svg: {
      tongue: [214,282, 210,236, 198,196, 182,192, 162,216, 140,236, 128,238, 128,230, 144,218, 170,194, 196,190, 214,220, 224,272],
      jawY: 5, lipUpperY: -1, lipLowerY: 3, lipRound: 0, velumDown: 0
    }
  },
};

// Alias ortogràfics senzills per al teclat i tokenitzador
export const ALIAS_MAP = { k: 'c', q: 'c', ç: 's', y: 'i', à: 'a', è: 'e', é: 'e', í: 'i', ï: 'i', ò: 'o', ó: 'o', ú: 'u', ü: 'u' };

// Grups consonàntics amb animació seqüencial encadenada
export const CLUSTERS = {
  pl: { seq: ['p', 'l'], label: 'PL', ipa: '/pl/', tip: 'Primer tanquem els llavis (P) i de seguida pugem la punta de la llengua (L)!' },
  bl: { seq: ['b', 'l'], label: 'BL', ipa: '/bl/', tip: 'Llavis junts amb veu (B) i ràpidament la llengua a dalt (L)!' },
  pr: { seq: ['p', 'r'], label: 'PR', ipa: '/pɾ/', tip: 'Explosió amb els llavis (P) seguida d’un toc ràpid de la llengua (R)!' },
  br: { seq: ['b', 'r'], label: 'BR', ipa: '/bɾ/', tip: 'Llavis junts amb veu (B) i toc ràpid de la llengua darrere les dents (R)!' },
  tr: { seq: ['t', 'r'], label: 'TR', ipa: '/tɾ/', tip: 'Dents i llengua (T) i de seguida un petit salt de la llengua (R)!' },
  dr: { seq: ['d', 'r'], label: 'DR', ipa: '/dɾ/', tip: 'Llengua darrere les dents amb veu (D) i toc suau (R)!' },
  cl: { seq: ['c', 'l'], label: 'CL', ipa: '/kl/', tip: 'Del fons del paladar (C) fins a la punta darrere les dents (L)!' },
  gl: { seq: ['g', 'l'], label: 'GL', ipa: '/gl/', tip: 'Fons de la boca amb veu (G) i salt cap endavant (L)!' },
};

export const EXAMPLE_WORDS = ['LLUNA', 'PLUJA', 'CASA', 'SOL', 'POMA', 'ARBRE', 'MUNTANYA', 'CLAU', 'BLAU', 'XOCOLATA'];

export const DIGRAPH_LIST = ['ny', 'll', 'rr', 'ss', 'tx', 'ix', 'qu', 'gu'];
