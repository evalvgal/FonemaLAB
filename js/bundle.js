(() => {
  // js/models/phonemeModel.js
  var REST_SVG = {
    // 11 punts de control (x, y) per al <path> de la llengua
    tongue: [214, 282, 202, 256, 176, 240, 146, 238, 128, 237, 118, 236, 116, 232, 116, 227, 126, 224, 146, 224, 178, 224, 206, 234, 224, 264],
    jawY: 0,
    // desplaçament vertical de les dents inferiors (0 = tancat, 14 = molt obert)
    lipUpperY: 0,
    // obertura/posició llavi superior
    lipLowerY: 0,
    // obertura/posició llavi inferior
    lipRound: 0,
    // arrodoniment/protrusió dels llavis cap a l'esquerra
    velumDown: 0
    // 0 = paladar tou aixecat (oral), 1 = baixat (nasal)
  };
  var PHONEMES = {
    // ---------- VOCALS ----------
    a: {
      cat: "vocal",
      label: "A",
      ipa: "/a/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Central",
      manner: "Oberta (Vocal)",
      tip: "Obre molt la boca com si badallessis i deixa la llengua plana a sota!",
      speech: "a",
      svg: {
        tongue: [214, 286, 202, 268, 176, 256, 146, 256, 128, 255, 118, 252, 116, 248, 118, 243, 128, 242, 148, 242, 178, 244, 206, 252, 224, 274],
        jawY: 13,
        lipUpperY: -3,
        lipLowerY: 11,
        lipRound: 0,
        velumDown: 0
      }
    },
    e: {
      cat: "vocal",
      label: "E",
      ipa: "/e/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Anterior",
      manner: "Mitjana (Vocal)",
      tip: "Obre la boca una miqueta i estira els llavis com un mig somriure.",
      speech: "e",
      svg: {
        tongue: [214, 282, 200, 254, 174, 234, 146, 226, 126, 228, 116, 232, 114, 228, 118, 220, 130, 214, 152, 212, 180, 220, 206, 242, 224, 272],
        jawY: 7,
        lipUpperY: -2,
        lipLowerY: 5,
        lipRound: -2,
        velumDown: 0
      }
    },
    i: {
      cat: "vocal",
      label: "I",
      ipa: "/i/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Anterior",
      manner: "Tancada (Vocal)",
      tip: "Fes un somriure ben gran! La llengua puja cap al paladar de davant.",
      speech: "i",
      svg: {
        tongue: [214, 282, 198, 244, 170, 218, 144, 206, 126, 214, 118, 222, 116, 218, 120, 206, 134, 196, 158, 195, 186, 210, 208, 238, 224, 272],
        jawY: 2,
        lipUpperY: -2,
        lipLowerY: 1,
        lipRound: -5,
        velumDown: 0
      }
    },
    o: {
      cat: "vocal",
      label: "O",
      ipa: "/o/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Posterior",
      manner: "Mitjana (Vocal)",
      tip: "Fes un cercle rodó amb els llavis i porta la llengua una mica enrere.",
      speech: "o",
      svg: {
        tongue: [214, 282, 204, 244, 188, 218, 166, 222, 144, 236, 128, 242, 122, 238, 124, 230, 138, 222, 164, 210, 190, 208, 212, 230, 224, 272],
        jawY: 7,
        lipUpperY: 0,
        lipLowerY: 5,
        lipRound: 7,
        velumDown: 0
      }
    },
    u: {
      cat: "vocal",
      label: "U",
      ipa: "/u/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Posterior",
      manner: "Tancada (Vocal)",
      tip: "Posa morritos com si fessis un petó! La llengua puja al fons.",
      speech: "u",
      svg: {
        tongue: [214, 282, 208, 236, 194, 204, 174, 206, 150, 224, 132, 236, 126, 232, 128, 222, 142, 212, 170, 196, 196, 196, 214, 224, 224, 272],
        jawY: 3,
        lipUpperY: 1,
        lipLowerY: 1,
        lipRound: 10,
        velumDown: 0
      }
    },
    // ---------- CONSONANTS SIMPLES ----------
    p: {
      cat: "consonant",
      label: "P",
      ipa: "/p/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Bilabial",
      manner: "Oclusiva",
      tip: "Tanca els llavis fort i fes una explosió d’aire: ppp!",
      speech: "p",
      svg: { ...REST_SVG, jawY: 0, lipUpperY: 4, lipLowerY: -4, lipRound: 2 }
    },
    b: {
      cat: "consonant",
      label: "B",
      ipa: "/b/ ~ /β/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Bilabial",
      manner: "Oclusiva / Aproximant",
      tip: "En català, la B i la V sonen pràcticament igual: llavis junts i vibració a la gola!",
      speech: "b",
      svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -4, lipRound: -1 }
    },
    m: {
      cat: "consonant",
      label: "M",
      ipa: "/m/",
      voiced: true,
      nasal: true,
      oralAir: false,
      place: "Bilabial",
      manner: "Nasal",
      tip: "Tanca els llavis com si mengessis una cosa boníssima: mmm! L’aire surt pel nas.",
      speech: "mmm",
      svg: { ...REST_SVG, jawY: 0, lipUpperY: 4, lipLowerY: -4, velumDown: 1 }
    },
    t: {
      cat: "consonant",
      label: "T",
      ipa: "/t/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Dental",
      manner: "Oclusiva",
      tip: "Toca la part de darrere de les dents de dalt amb la punta de la llengua.",
      speech: "t",
      svg: {
        tongue: [214, 282, 198, 256, 170, 236, 138, 224, 118, 216, 107, 214, 106, 210, 112, 208, 128, 212, 152, 218, 180, 228, 206, 244, 224, 272],
        jawY: 4,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    },
    d: {
      cat: "consonant",
      label: "D",
      ipa: "/d/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Dental",
      manner: "Oclusiva",
      tip: "Punta de la llengua sortint una mica entre les dents, fent vibrar la gola!",
      speech: "d",
      svg: {
        tongue: [214, 282, 198, 256, 170, 238, 138, 228, 116, 222, 104, 220, 103, 215, 110, 213, 126, 216, 152, 222, 180, 230, 206, 246, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 4,
        lipRound: 1,
        velumDown: 0
      }
    },
    n: {
      cat: "consonant",
      label: "N",
      ipa: "/n/",
      voiced: true,
      nasal: true,
      oralAir: false,
      place: "Alveolar",
      manner: "Nasal",
      tip: "Puja la punta de la llengua darrere les dents de dalt i fes sortir l’aire pel nas.",
      speech: "nnn",
      svg: {
        tongue: [214, 282, 202, 256, 176, 234, 148, 218, 130, 204, 122, 199, 120, 194, 126, 193, 138, 199, 160, 210, 186, 222, 208, 240, 224, 272],
        jawY: 3,
        lipUpperY: -1,
        lipLowerY: 2,
        lipRound: 0,
        velumDown: 1
      }
    },
    l: {
      cat: "consonant",
      label: "L",
      ipa: "/l/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Lateral",
      tip: "Posa la punta de la llengua a dalt, darrere les dents, i deixa escapar l’aire pels costats.",
      speech: "lll",
      svg: {
        tongue: [214, 282, 202, 256, 176, 236, 148, 222, 130, 206, 123, 198, 121, 193, 127, 192, 138, 198, 160, 214, 186, 226, 208, 242, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    },
    s: {
      cat: "consonant",
      label: "S",
      ipa: "/s/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Fricativa",
      tip: "Ajunta una mica les dents i bufa com una serp: ssss!",
      speech: "sss",
      svg: {
        tongue: [214, 282, 200, 254, 174, 234, 146, 222, 128, 216, 120, 212, 118, 207, 124, 205, 136, 208, 158, 214, 184, 224, 208, 242, 224, 272],
        jawY: 1,
        lipUpperY: -2,
        lipLowerY: 1,
        lipRound: -3,
        velumDown: 0
      }
    },
    f: {
      cat: "consonant",
      label: "F",
      ipa: "/f/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Labiodental",
      manner: "Fricativa",
      tip: "Mossega suaument el llavi de baix amb les dents de dalt i bufa!",
      speech: "fff",
      svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -5, lipRound: -2 }
    },
    c: {
      cat: "consonant",
      label: "C / K",
      ipa: "/k/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Velar",
      manner: "Oclusiva",
      tip: 'Puja la part del darrere de la llengua fins al fons del paladar i fes "k"!',
      speech: "k",
      svg: {
        tongue: [214, 282, 210, 236, 198, 196, 182, 192, 162, 216, 140, 236, 128, 238, 128, 230, 144, 218, 170, 194, 196, 190, 214, 220, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    },
    g: {
      cat: "consonant",
      label: "G",
      ipa: "/g/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Velar",
      manner: "Oclusiva",
      tip: "Igual que la K, al fons de la boca, però fent vibrar la gola!",
      speech: "g",
      svg: {
        tongue: [214, 282, 210, 236, 198, 196, 182, 192, 162, 216, 140, 236, 128, 238, 128, 230, 144, 218, 170, 194, 196, 190, 214, 220, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    },
    r: {
      cat: "consonant",
      label: "R",
      ipa: "/ɾ/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Vibrant simple",
      tip: "Fes un toc ràpid i suau amb la punta de la llengua darrere les dents de dalt!",
      speech: "r",
      svg: {
        tongue: [214, 282, 200, 256, 176, 236, 148, 220, 130, 208, 122, 202, 121, 196, 127, 195, 138, 200, 160, 214, 186, 226, 208, 242, 224, 272],
        jawY: 4,
        lipUpperY: -1,
        lipLowerY: 2,
        lipRound: 0,
        velumDown: 0
      }
    },
    v: {
      cat: "consonant",
      label: "V",
      ipa: "/v/ ~ /b/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Labiodental / Bilabial",
      manner: "Fricativa / Oclusiva",
      tip: "En català central sona com la B (llavis junts). En valencià/balear, dents sobre llavi!",
      speech: "v",
      svg: { ...REST_SVG, jawY: 2, lipUpperY: -2, lipLowerY: -4, lipRound: -1 }
    },
    z: {
      cat: "consonant",
      label: "Z",
      ipa: "/z/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Fricativa",
      tip: "Com una abella! Fes el so de la S però fent pessigolles a la gola: zzz.",
      speech: "zzz",
      svg: {
        tongue: [214, 282, 200, 254, 174, 234, 146, 222, 128, 216, 120, 212, 118, 207, 124, 205, 136, 208, 158, 214, 184, 224, 208, 242, 224, 272],
        jawY: 1,
        lipUpperY: -2,
        lipLowerY: 1,
        lipRound: -3,
        velumDown: 0
      }
    },
    x: {
      cat: "consonant",
      label: "X",
      ipa: "/ʃ/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Palatal",
      manner: "Fricativa",
      tip: "Fes el gest de demanar silenci: xxxxx! Llavis una mica cap endavant.",
      speech: "x",
      svg: {
        tongue: [214, 282, 200, 248, 178, 214, 152, 202, 134, 208, 122, 216, 120, 210, 126, 198, 142, 190, 168, 192, 192, 210, 210, 238, 224, 272],
        jawY: 3,
        lipUpperY: 0,
        lipLowerY: 2,
        lipRound: 5,
        velumDown: 0
      }
    },
    j: {
      cat: "consonant",
      label: "J",
      ipa: "/ʒ/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Palatal",
      manner: "Fricativa",
      tip: "Igual que fer silenci (x), però ara fent vibrar la gola!",
      speech: "j",
      svg: {
        tongue: [214, 282, 200, 248, 178, 214, 152, 202, 134, 208, 122, 216, 120, 210, 126, 198, 142, 190, 168, 192, 192, 210, 210, 238, 224, 272],
        jawY: 3,
        lipUpperY: 0,
        lipLowerY: 2,
        lipRound: 5,
        velumDown: 0
      }
    },
    // ---------- DÍGRAFS CATALANS ----------
    ny: {
      cat: "digraph",
      label: "NY",
      ipa: "/ɲ/",
      voiced: true,
      nasal: true,
      oralAir: false,
      place: "Palatal",
      manner: "Nasal",
      tip: "Enganxa el mig de la llengua ben fort al sostre de la boca i fes sortir l’aire pel nas!",
      speech: "ny",
      svg: {
        tongue: [214, 282, 200, 242, 178, 200, 152, 188, 132, 198, 122, 218, 120, 212, 124, 196, 142, 184, 168, 184, 194, 202, 212, 236, 224, 272],
        jawY: 3,
        lipUpperY: -1,
        lipLowerY: 2,
        lipRound: -2,
        velumDown: 1
      }
    },
    ll: {
      cat: "digraph",
      label: "LL",
      ipa: "/ʎ/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Palatal",
      manner: "Lateral",
      tip: 'Puja tota la part plana de la llengua contra el paladar, com a "lluna"!',
      speech: "ll",
      svg: {
        tongue: [214, 282, 200, 242, 178, 200, 152, 188, 130, 196, 120, 212, 118, 206, 124, 194, 140, 185, 166, 184, 192, 202, 212, 236, 224, 272],
        jawY: 4,
        lipUpperY: -1,
        lipLowerY: 2,
        lipRound: -2,
        velumDown: 0
      }
    },
    rr: {
      cat: "digraph",
      label: "RR",
      ipa: "/r/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Vibrant múltiple",
      tip: "Fes vibrar la punta de la llengua com el motor d’una moto: rrrr!",
      speech: "rrr",
      svg: {
        tongue: [214, 282, 200, 256, 176, 232, 148, 214, 128, 200, 120, 195, 119, 190, 125, 189, 138, 194, 160, 210, 186, 224, 208, 242, 224, 272],
        jawY: 4,
        lipUpperY: -1,
        lipLowerY: 2,
        lipRound: 0,
        velumDown: 0
      }
    },
    ss: {
      cat: "digraph",
      label: "SS",
      ipa: "/s/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Alveolar",
      manner: "Fricativa",
      tip: "Sona com una serp ben llarga i forta: sssss!",
      speech: "sss",
      svg: {
        tongue: [214, 282, 200, 254, 174, 234, 146, 222, 128, 216, 120, 212, 118, 207, 124, 205, 136, 208, 158, 214, 184, 224, 208, 242, 224, 272],
        jawY: 1,
        lipUpperY: -2,
        lipLowerY: 1,
        lipRound: -3,
        velumDown: 0
      }
    },
    tx: {
      cat: "digraph",
      label: "TX",
      ipa: "/tʃ/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Palatal",
      manner: "Africada",
      tip: "Primer toquem el paladar i després deixem sortir aire com un trenet: txu-txu!",
      speech: "tx",
      svg: {
        tongue: [214, 282, 200, 248, 178, 206, 152, 192, 132, 198, 120, 206, 119, 200, 126, 192, 142, 188, 168, 188, 192, 208, 210, 238, 224, 272],
        jawY: 3,
        lipUpperY: 0,
        lipLowerY: 2,
        lipRound: 4,
        velumDown: 0
      }
    },
    ix: {
      cat: "digraph",
      label: "IX",
      ipa: "/ʃ/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Palatal",
      manner: "Fricativa",
      tip: 'Igual que la X de "xocolata"! Fem silenci: xxxxx.',
      speech: "ix",
      svg: {
        tongue: [214, 282, 200, 248, 178, 214, 152, 202, 134, 208, 122, 216, 120, 210, 126, 198, 142, 190, 168, 192, 192, 210, 210, 238, 224, 272],
        jawY: 3,
        lipUpperY: 0,
        lipLowerY: 2,
        lipRound: 5,
        velumDown: 0
      }
    },
    qu: {
      cat: "digraph",
      label: "QU",
      ipa: "/k/",
      voiced: false,
      nasal: false,
      oralAir: true,
      place: "Velar",
      manner: "Oclusiva",
      tip: "La Q i la U van juntes i sonen com la K, al fons del paladar!",
      speech: "k",
      svg: {
        tongue: [214, 282, 210, 236, 198, 196, 182, 192, 162, 216, 140, 236, 128, 238, 128, 230, 144, 218, 170, 194, 196, 190, 214, 220, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    },
    gu: {
      cat: "digraph",
      label: "GU",
      ipa: "/g/",
      voiced: true,
      nasal: false,
      oralAir: true,
      place: "Velar",
      manner: "Oclusiva",
      tip: "La G i la U van juntes i sonen com una G forta amb vibració!",
      speech: "g",
      svg: {
        tongue: [214, 282, 210, 236, 198, 196, 182, 192, 162, 216, 140, 236, 128, 238, 128, 230, 144, 218, 170, 194, 196, 190, 214, 220, 224, 272],
        jawY: 5,
        lipUpperY: -1,
        lipLowerY: 3,
        lipRound: 0,
        velumDown: 0
      }
    }
  };
  var ALIAS_MAP = { k: "c", q: "c", ç: "s", y: "i", à: "a", è: "e", é: "e", í: "i", ï: "i", ò: "o", ó: "o", ú: "u", ü: "u" };
  var CLUSTERS = {
    pl: { seq: ["p", "l"], label: "PL", ipa: "/pl/", tip: "Primer tanquem els llavis (P) i de seguida pugem la punta de la llengua (L)!" },
    bl: { seq: ["b", "l"], label: "BL", ipa: "/bl/", tip: "Llavis junts amb veu (B) i ràpidament la llengua a dalt (L)!" },
    pr: { seq: ["p", "r"], label: "PR", ipa: "/pɾ/", tip: "Explosió amb els llavis (P) seguida d’un toc ràpid de la llengua (R)!" },
    br: { seq: ["b", "r"], label: "BR", ipa: "/bɾ/", tip: "Llavis junts amb veu (B) i toc ràpid de la llengua darrere les dents (R)!" },
    tr: { seq: ["t", "r"], label: "TR", ipa: "/tɾ/", tip: "Dents i llengua (T) i de seguida un petit salt de la llengua (R)!" },
    dr: { seq: ["d", "r"], label: "DR", ipa: "/dɾ/", tip: "Llengua darrere les dents amb veu (D) i toc suau (R)!" },
    cl: { seq: ["c", "l"], label: "CL", ipa: "/kl/", tip: "Del fons del paladar (C) fins a la punta darrere les dents (L)!" },
    gl: { seq: ["g", "l"], label: "GL", ipa: "/gl/", tip: "Fons de la boca amb veu (G) i salt cap endavant (L)!" }
  };
  var EXAMPLE_WORDS = ["LLUNA", "PLUJA", "CASA", "SOL", "POMA", "ARBRE", "MUNTANYA", "CLAU", "BLAU", "XOCOLATA"];
  var DIGRAPH_LIST = ["ny", "ll", "rr", "ss", "tx", "ix", "qu", "gu"];

  // js/models/stateModel.js
  var state = {
    mode: 1,
    // 1 = So/Combinació, 2 = Paraules completes
    audioEnabled: true,
    currentKey: null,
    clusterTimer: null,
    keyBuffer: "",
    // memòria per a combinacions de 2 tecles
    bufferTimer: null,
    wordTokens: [],
    wordIndex: -1,
    wordTimer: null,
    wordSpeed: 950,
    isPlayingWord: false,
    caVoice: null
  };

  // js/services/audioService.js
  var audioCtx = null;
  var noiseBufferCache = null;
  function initVoices(onStatus) {
    if (!("speechSynthesis" in window)) {
      onStatus("unsupported");
      return;
    }
    const load = () => {
      const voices = window.speechSynthesis.getVoices();
      const caVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("ca"));
      const scoreVoice = (v) => {
        const name = (v.name || "").toLowerCase();
        let score = 0;
        if (v.lang.toLowerCase() === "ca-es") score += 20;
        if (name.includes("natural") || name.includes("neural") || name.includes("online")) score += 40;
        if (name.includes("premium") || name.includes("enhanced") || name.includes("siri")) score += 30;
        if (name.includes("google")) score += 18;
        if (!v.localService) score += 10;
        return score;
      };
      caVoices.sort((a, b) => scoreVoice(b) - scoreVoice(a));
      const ca = caVoices[0] || null;
      state.caVoice = ca;
      if (!ca) onStatus("missing");
      else onStatus(/natural|neural|online|premium|enhanced|google/i.test(ca.name || "") ? "natural" : "active");
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }
  function getAudioContext() {
    if (!audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) audioCtx = new AudioCtx();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {
      });
    }
    if (audioCtx) getNoiseBuffer(audioCtx);
    return audioCtx;
  }
  function getNoiseBuffer(ctx) {
    if (noiseBufferCache) return noiseBufferCache;
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * 1.2;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    noiseBufferCache = buffer;
    return buffer;
  }
  function playNaturalVowel(vowelKey, duration = 0.45) {
    const ctx = getAudioContext();
    if (!ctx) return false;
    const now = ctx.currentTime;
    const formants = {
      a: { f1: 720, f2: 1240, f3: 2550, pitch: 196 },
      e: { f1: 520, f2: 1920, f3: 2680, pitch: 208 },
      i: { f1: 310, f2: 2290, f3: 3010, pitch: 220 },
      o: { f1: 480, f2: 920, f3: 2480, pitch: 188 },
      u: { f1: 340, f2: 820, f3: 2380, pitch: 182 }
    };
    const cfg = formants[vowelKey] || formants.a;
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(cfg.pitch * 0.96, now);
    osc1.frequency.exponentialRampToValueAtTime(cfg.pitch * 1.06, now + duration * 0.45);
    osc1.frequency.exponentialRampToValueAtTime(cfg.pitch * 0.89, now + duration);
    osc2.frequency.setValueAtTime(cfg.pitch * 0.965, now);
    osc2.frequency.exponentialRampToValueAtTime(cfg.pitch * 1.065, now + duration * 0.45);
    osc2.frequency.exponentialRampToValueAtTime(cfg.pitch * 0.895, now + duration);
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(5.2, now);
    lfoGain.gain.setValueAtTime(3.2, now);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);
    const makeBand = (freq, q, gain) => {
      const f = ctx.createBiquadFilter();
      f.type = "bandpass";
      f.frequency.setValueAtTime(freq, now);
      f.Q.setValueAtTime(q, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, now);
      f.connect(g);
      return { input: f, output: g };
    };
    const b1 = makeBand(cfg.f1, 4.2, 0.85);
    const b2 = makeBand(cfg.f2, 5.2, 0.42);
    const b3 = makeBand(cfg.f3, 6, 0.14);
    const master = ctx.createGain();
    master.gain.setValueAtTime(1e-3, now);
    master.gain.linearRampToValueAtTime(0.32, now + 0.07);
    master.gain.setValueAtTime(0.26, now + duration - 0.14);
    master.gain.exponentialRampToValueAtTime(1e-3, now + duration);
    [osc1, osc2].forEach((o) => {
      o.connect(b1.input);
      o.connect(b2.input);
      o.connect(b3.input);
    });
    [b1, b2, b3].forEach((b) => b.output.connect(master));
    master.connect(ctx.destination);
    lfo.start(now);
    osc1.start(now);
    osc2.start(now);
    lfo.stop(now + duration + 0.02);
    osc1.stop(now + duration + 0.02);
    osc2.stop(now + duration + 0.02);
    return true;
  }
  function makeNoiseSource(ctx, when, dur) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx);
    src.loop = true;
    src.start(when);
    src.stop(when + dur + 0.05);
    return src;
  }
  function makeVoicedSource(ctx, when, dur, f0, { start = 1.03, end = 0.97 } = {}) {
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = "sawtooth";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(f0 * start, when);
    osc1.frequency.linearRampToValueAtTime(f0 * end, when + dur);
    osc2.frequency.setValueAtTime(f0 * start * 1.004, when);
    osc2.frequency.linearRampToValueAtTime(f0 * end * 1.004, when + dur);
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(5, when);
    lfoGain.gain.setValueAtTime(2.2, when);
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);
    lfoGain.connect(osc2.frequency);
    const out = ctx.createGain();
    out.gain.value = 1;
    osc1.connect(out);
    osc2.connect(out);
    [osc1, osc2, lfo].forEach((o) => {
      o.start(when);
      o.stop(when + dur + 0.05);
    });
    return out;
  }
  function makeFormantBank(ctx, formants, when) {
    const input = ctx.createGain();
    const output = ctx.createGain();
    formants.forEach(([freq, q, gain]) => {
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(freq, when);
      bp.Q.setValueAtTime(q, when);
      const g = ctx.createGain();
      g.gain.setValueAtTime(gain, when);
      input.connect(bp);
      bp.connect(g);
      g.connect(output);
    });
    return { input, output };
  }
  function applyEnvelope(param, when, { peak, attack, hold, release }) {
    param.setValueAtTime(1e-4, when);
    param.linearRampToValueAtTime(peak, when + attack);
    param.setValueAtTime(peak, when + attack + hold);
    param.linearRampToValueAtTime(1e-4, when + attack + hold + release);
  }
  function playNasalSound(ctx, when, cfg) {
    const bank = makeFormantBank(ctx, cfg.formants, when);
    const env = ctx.createGain();
    applyEnvelope(env.gain, when, { peak: cfg.gain, attack: cfg.dur * 0.18, hold: cfg.dur * 0.5, release: cfg.dur * 0.32 });
    const src = makeVoicedSource(ctx, when, cfg.dur, cfg.f0);
    src.connect(bank.input);
    bank.output.connect(env);
    env.connect(ctx.destination);
  }
  function playLateralSound(ctx, when, cfg) {
    const bank = makeFormantBank(ctx, cfg.formants, when);
    const env = ctx.createGain();
    applyEnvelope(env.gain, when, { peak: cfg.gain, attack: 0.05, hold: cfg.dur * 0.45, release: 0.16 });
    const src = makeVoicedSource(ctx, when, cfg.dur, cfg.f0);
    src.connect(bank.input);
    bank.output.connect(env);
    env.connect(ctx.destination);
  }
  function playFricativeSound(ctx, when, cfg) {
    const bank = makeFormantBank(ctx, cfg.formants, when);
    const env = ctx.createGain();
    applyEnvelope(env.gain, when, { peak: cfg.gain, attack: Math.min(0.06, cfg.dur * 0.25), hold: cfg.dur * 0.5, release: cfg.dur * 0.35 });
    const noise = makeNoiseSource(ctx, when, cfg.dur);
    noise.connect(bank.input);
    bank.output.connect(env);
    env.connect(ctx.destination);
    if (cfg.voiced) {
      const vBank = makeFormantBank(ctx, cfg.voiced.formants, when);
      const vEnv = ctx.createGain();
      applyEnvelope(vEnv.gain, when, { peak: cfg.voiced.gain, attack: 0.05, hold: cfg.dur * 0.5, release: cfg.dur * 0.35 });
      const vSrc = makeVoicedSource(ctx, when, cfg.dur, cfg.voiced.f0);
      vSrc.connect(vBank.input);
      vBank.output.connect(vEnv);
      vEnv.connect(ctx.destination);
    }
  }
  function playPlosiveSound(ctx, when, cfg) {
    const closure = cfg.closure || 0.08;
    if (cfg.murmur) {
      const mb = makeFormantBank(ctx, [[300, 4, 1], [900, 6, 0.25]], when);
      const mEnv = ctx.createGain();
      mEnv.gain.setValueAtTime(1e-4, when);
      mEnv.gain.linearRampToValueAtTime(cfg.murmur.gain, when + closure * 0.5);
      mEnv.gain.linearRampToValueAtTime(1e-4, when + closure + 0.01);
      const mSrc = makeVoicedSource(ctx, when, closure, cfg.murmur.f0, { start: 1.02, end: 0.96 });
      mSrc.connect(mb.input);
      mb.output.connect(mEnv);
      mEnv.connect(ctx.destination);
    }
    const t = when + closure;
    const burstDur = 0.012 + cfg.burstDecay;
    const bb = makeFormantBank(ctx, cfg.burstFormants, t);
    const bEnv = ctx.createGain();
    bEnv.gain.setValueAtTime(1e-4, t);
    bEnv.gain.linearRampToValueAtTime(cfg.burstGain, t + 0.012);
    bEnv.gain.exponentialRampToValueAtTime(1e-4, t + burstDur);
    const noise = makeNoiseSource(ctx, t, burstDur);
    noise.connect(bb.input);
    bb.output.connect(bEnv);
    bEnv.connect(ctx.destination);
    if (cfg.aspiration) {
      const at = t + 0.02;
      const ab = makeFormantBank(ctx, cfg.aspiration.formants, at);
      const aEnv = ctx.createGain();
      aEnv.gain.setValueAtTime(1e-4, at);
      aEnv.gain.linearRampToValueAtTime(cfg.aspiration.gain, at + 0.03);
      aEnv.gain.linearRampToValueAtTime(1e-4, at + 0.03 + cfg.aspiration.dur);
      const an = makeNoiseSource(ctx, at, 0.03 + cfg.aspiration.dur);
      an.connect(ab.input);
      ab.output.connect(aEnv);
      aEnv.connect(ctx.destination);
    }
  }
  function playAffricateSound(ctx, when, cfg) {
    playPlosiveSound(ctx, when, {
      closure: 0.05,
      burstFormants: cfg.burstFormants,
      burstGain: cfg.burstGain,
      burstDecay: 0.03
    });
    const fr = cfg.fricative;
    playFricativeSound(ctx, when + 0.06, { ...fr, dur: cfg.dur });
  }
  function playTapSound(ctx, when, cfg) {
    const dur = 0.1;
    const bank = makeFormantBank(ctx, cfg.formants, when);
    const env = ctx.createGain();
    env.gain.setValueAtTime(1e-4, when);
    env.gain.linearRampToValueAtTime(0.22, when + 0.025);
    env.gain.linearRampToValueAtTime(1e-4, when + dur);
    const src = makeVoicedSource(ctx, when, dur, cfg.f0);
    src.connect(bank.input);
    bank.output.connect(env);
    env.connect(ctx.destination);
  }
  function playTrillSound(ctx, when, cfg) {
    const dur = cfg.dur;
    const bank = makeFormantBank(ctx, cfg.formants, when);
    const env = ctx.createGain();
    applyEnvelope(env.gain, when, { peak: 0.26, attack: 0.05, hold: dur * 0.55, release: 0.18 });
    const trem = ctx.createGain();
    trem.gain.value = 0.55;
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(24, when);
    lfoGain.gain.setValueAtTime(0.45, when);
    lfo.connect(lfoGain);
    lfoGain.connect(trem.gain);
    const src = makeVoicedSource(ctx, when, dur, cfg.f0);
    src.connect(bank.input);
    bank.output.connect(trem);
    trem.connect(env);
    env.connect(ctx.destination);
    lfo.start(when);
    lfo.stop(when + dur + 0.05);
  }
  var CONSONANT_SOUNDS = {
    // --- Nasals ---
    m: { kind: "nasal", f0: 150, gain: 0.24, dur: 0.42, formants: [[260, 5, 1], [1e3, 8, 0.12], [2400, 10, 0.04]] },
    n: { kind: "nasal", f0: 164, gain: 0.24, dur: 0.42, formants: [[280, 5, 1], [1700, 8, 0.18], [2900, 10, 0.05]] },
    ny: { kind: "nasal", f0: 178, gain: 0.24, dur: 0.45, formants: [[300, 5, 1], [2150, 8, 0.25], [3300, 10, 0.07]] },
    // --- Laterals ---
    l: { kind: "lateral", f0: 158, gain: 0.26, dur: 0.36, formants: [[360, 6, 1], [1250, 7, 0.3], [2800, 9, 0.12]] },
    ll: { kind: "lateral", f0: 172, gain: 0.26, dur: 0.4, formants: [[380, 6, 1], [2200, 7, 0.35], [3100, 9, 0.14]] },
    // --- Vibrants ---
    r: { kind: "tap", f0: 160, formants: [[420, 6, 1], [1400, 8, 0.4], [2600, 10, 0.15]] },
    rr: { kind: "trill", f0: 155, dur: 0.52, formants: [[400, 6, 1], [1350, 8, 0.4], [2500, 10, 0.14]] },
    // --- Fricatives sordes ---
    f: { kind: "fricative", dur: 0.42, gain: 0.17, formants: [[1600, 0.7, 1], [4200, 1.3, 0.35], [7e3, 1.5, 0.1]] },
    s: { kind: "fricative", dur: 0.44, gain: 0.15, formants: [[6200, 1.8, 1], [4800, 2.2, 0.45], [7600, 2, 0.3]] },
    ss: { kind: "fricative", dur: 0.5, gain: 0.15, formants: [[6200, 1.8, 1], [4800, 2.2, 0.45], [7600, 2, 0.3]] },
    x: { kind: "fricative", dur: 0.46, gain: 0.17, formants: [[2800, 1.2, 1], [5e3, 1.6, 0.3], [1800, 1.5, 0.25]] },
    ix: { kind: "fricative", dur: 0.46, gain: 0.17, formants: [[2800, 1.2, 1], [5e3, 1.6, 0.3], [1800, 1.5, 0.25]] },
    // --- Fricatives sonores (soroll + hum de la gola) ---
    z: {
      kind: "fricative",
      dur: 0.44,
      gain: 0.12,
      formants: [[6e3, 1.8, 1], [4500, 2.2, 0.4]],
      voiced: { f0: 150, gain: 0.13, formants: [[320, 5, 1], [5500, 2, 0.5]] }
    },
    j: {
      kind: "fricative",
      dur: 0.46,
      gain: 0.12,
      formants: [[2600, 1.2, 1], [4500, 1.6, 0.25]],
      voiced: { f0: 150, gain: 0.14, formants: [[340, 5, 1], [2400, 1.6, 0.6]] }
    },
    v: {
      kind: "fricative",
      dur: 0.4,
      gain: 0.08,
      formants: [[1200, 1, 1], [2400, 1.5, 0.3]],
      voiced: { f0: 140, gain: 0.18, formants: [[350, 5, 1], [1100, 7, 0.25]] }
    },
    // --- Oclusives sordes (oclusió + explosió suau + aspiració) ---
    p: {
      kind: "plosive",
      closure: 0.09,
      burstFormants: [[800, 0.9, 1], [1500, 1.5, 0.3]],
      burstGain: 0.09,
      burstDecay: 0.075,
      aspiration: { gain: 0.045, dur: 0.07, formants: [[1e3, 0.7, 1], [2200, 1.2, 0.4]] }
    },
    t: {
      kind: "plosive",
      closure: 0.08,
      burstFormants: [[3600, 1.3, 1], [2200, 1.5, 0.4]],
      burstGain: 0.09,
      burstDecay: 0.065,
      aspiration: { gain: 0.045, dur: 0.06, formants: [[1800, 0.8, 1], [3200, 1.2, 0.4]] }
    },
    c: {
      kind: "plosive",
      closure: 0.1,
      burstFormants: [[1900, 1.1, 1], [2800, 1.5, 0.35]],
      burstGain: 0.1,
      burstDecay: 0.085,
      aspiration: { gain: 0.05, dur: 0.08, formants: [[1500, 0.8, 1], [2400, 1.2, 0.4]] }
    },
    qu: {
      kind: "plosive",
      closure: 0.1,
      burstFormants: [[1900, 1.1, 1], [2800, 1.5, 0.35]],
      burstGain: 0.1,
      burstDecay: 0.085,
      aspiration: { gain: 0.05, dur: 0.08, formants: [[1500, 0.8, 1], [2400, 1.2, 0.4]] }
    },
    // --- Oclusives sonores (murmur durant l'oclusió + explosió molt suau) ---
    b: { kind: "plosive", closure: 0.08, murmur: { f0: 118, gain: 0.11 }, burstFormants: [[700, 1, 1], [1300, 1.5, 0.3]], burstGain: 0.055, burstDecay: 0.055 },
    d: { kind: "plosive", closure: 0.08, murmur: { f0: 128, gain: 0.11 }, burstFormants: [[2800, 1.3, 1], [1800, 1.5, 0.35]], burstGain: 0.06, burstDecay: 0.05 },
    g: { kind: "plosive", closure: 0.09, murmur: { f0: 112, gain: 0.11 }, burstFormants: [[1600, 1.1, 1], [2200, 1.5, 0.3]], burstGain: 0.06, burstDecay: 0.07 },
    gu: { kind: "plosive", closure: 0.09, murmur: { f0: 112, gain: 0.11 }, burstFormants: [[1600, 1.1, 1], [2200, 1.5, 0.3]], burstGain: 0.06, burstDecay: 0.07 },
    // --- Africada ---
    tx: {
      kind: "affricate",
      burstFormants: [[2400, 1.3, 1], [3200, 1.6, 0.4]],
      burstGain: 0.08,
      fricative: { gain: 0.15, formants: [[2700, 1.3, 1], [4800, 1.7, 0.3], [1700, 1.6, 0.3]] },
      dur: 0.36
    }
  };
  function playPureConsonant(key, offset = 0) {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime + offset;
    const cfg = CONSONANT_SOUNDS[key];
    if (!cfg) {
      playFricativeSound(ctx, now, { dur: 0.25, gain: 0.12, formants: [[2400, 1.2, 1], [4200, 1.6, 0.3]] });
      return;
    }
    switch (cfg.kind) {
      case "nasal":
        playNasalSound(ctx, now, cfg);
        break;
      case "lateral":
        playLateralSound(ctx, now, cfg);
        break;
      case "fricative":
        playFricativeSound(ctx, now, cfg);
        break;
      case "plosive":
        playPlosiveSound(ctx, now, cfg);
        break;
      case "affricate":
        playAffricateSound(ctx, now, cfg);
        break;
      case "tap":
        playTapSound(ctx, now, cfg);
        break;
      case "trill":
        playTrillSound(ctx, now, cfg);
        break;
    }
  }
  function speakCatalanWord(word) {
    if (!state.audioEnabled || !("speechSynthesis" in window) || !word) return;
    try {
      window.speechSynthesis.cancel();
      const normalized = word.trim();
      const lower = normalized.toLowerCase();
      const hasCatalanVoice = !!state.caVoice;
      const spokenText = !hasCatalanVoice && lower === "xocolata" ? "xo-co-la-ta" : normalized;
      const utter = new SpeechSynthesisUtterance(spokenText);
      utter.lang = hasCatalanVoice ? state.caVoice.lang : "ca-ES";
      if (state.caVoice) utter.voice = state.caVoice;
      utter.rate = lower === "xocolata" ? 0.86 : 0.92;
      utter.pitch = 1.04;
      window.speechSynthesis.speak(utter);
    } catch (_) {
    }
  }
  function playPhonemeAudio(textOrKey, isWord = false) {
    if (!state.audioEnabled) return;
    if (isWord) {
      speakCatalanWord(textOrKey);
      return;
    }
    if (!isWord && CLUSTERS[textOrKey]) {
      const ctx = getAudioContext();
      const t = ctx ? ctx.currentTime : 0;
      const [c1, c2] = CLUSTERS[textOrKey].seq;
      playPureConsonant(c1, 0);
      playPureConsonant(c2, 0.11);
      return;
    }
    const pureConsonants = [
      "m",
      "n",
      "ny",
      "p",
      "b",
      "t",
      "d",
      "l",
      "s",
      "f",
      "c",
      "g",
      "r",
      "v",
      "z",
      "x",
      "j",
      "ll",
      "rr",
      "ss",
      "tx",
      "ix",
      "qu",
      "gu"
    ];
    if (!isWord && pureConsonants.includes(textOrKey)) {
      playPureConsonant(textOrKey, 0);
      return;
    }
    const hasNaturalCaVoice = !!(state.caVoice && /natural|neural|online|premium|enhanced|google/i.test(state.caVoice.name || ""));
    if (!isWord && PHONEMES[textOrKey]?.cat === "vocal" && !hasNaturalCaVoice) {
      playNaturalVowel(textOrKey, 0.48);
      return;
    }
    if (!("speechSynthesis" in window)) return;
    try {
      const meta = PHONEMES[textOrKey];
      const utter = new SpeechSynthesisUtterance(meta ? meta.speech : textOrKey);
      utter.lang = "ca-ES";
      if (state.caVoice) utter.voice = state.caVoice;
      utter.rate = 0.95;
      utter.pitch = 1.05;
      window.speechSynthesis.speak(utter);
    } catch (_) {
    }
  }

  // js/config/versio.js
  var APP_VERSION = "v1.0.0-Alpha.1";
  var APP_AUTHOR = "Eva Valverde Galcerán";

  // js/views/footerView.js
  function renderAppInfo(version, author) {
    document.getElementById("appInfo").textContent = `${version} · ${author}`;
  }
  function renderResolution() {
    const ratio = window.devicePixelRatio || 1;
    const width = Math.round(window.screen.width * ratio);
    const height = Math.round(window.screen.height * ratio);
    document.getElementById("screenResolution").textContent = `Resolució: ${width} × ${height} px`;
  }

  // js/views/fitView.js
  var app = document.getElementById("app");
  var scale = 1;
  function apply(value) {
    scale = value;
    app.style.width = `${window.innerWidth / value}px`;
    app.style.minHeight = "0";
    app.style.transform = `scale(${value})`;
  }
  function fits() {
    return app.scrollHeight * scale <= window.innerHeight + 0.5 && app.scrollWidth * scale <= window.innerWidth + 0.5;
  }
  function fitToScreen() {
    const designWidth = window.innerWidth >= 1024 ? 1180 : 600;
    let low = 0.1;
    let high = window.innerWidth / designWidth;
    apply(high);
    if (!fits()) {
      for (let i = 0; i < 12; i++) {
        const middle = (low + high) / 2;
        apply(middle);
        if (fits()) low = middle;
        else high = middle;
      }
      apply(low);
    }
    app.style.minHeight = `${window.innerHeight / scale}px`;
  }
  function refitIfOverflowing() {
    if (app.scrollHeight * scale > window.innerHeight + 1) fitToScreen();
  }
  function initFit() {
    fitToScreen();
    window.addEventListener("resize", fitToScreen);
    window.addEventListener("load", fitToScreen);
    document.fonts?.ready.then(fitToScreen);
    const observer = new ResizeObserver(refitIfOverflowing);
    [app, ...app.children].forEach((element) => observer.observe(element));
  }

  // js/views/dom.js
  var els = {
    tonguePath: document.getElementById("tonguePath"),
    lowerJawGroup: document.getElementById("lowerJawGroup"),
    upperLip: document.getElementById("upperLip"),
    lowerLip: document.getElementById("lowerLip"),
    velumPath: document.getElementById("velumPath"),
    nasalPath: document.getElementById("nasalPath"),
    // Vista frontal
    frontMouthInner: document.getElementById("frontMouthInner"),
    frontMouthClipPath: document.getElementById("frontMouthClipPath"),
    frontUpperLip: document.getElementById("frontUpperLip"),
    frontLowerLip: document.getElementById("frontLowerLip"),
    frontTongue: document.getElementById("frontTongue"),
    frontLowerTeeth: document.getElementById("frontLowerTeeth"),
    // Indicadors
    oralAirGroup: document.getElementById("oralAirGroup"),
    nasalAirGroup: document.getElementById("nasalAirGroup"),
    vocalCordsGroup: document.getElementById("vocalCordsGroup"),
    vocalGlowCircle: document.getElementById("vocalGlowCircle"),
    vocalLine1: document.getElementById("vocalLine1"),
    vocalLine2: document.getElementById("vocalLine2"),
    vocalText: document.getElementById("vocalText"),
    displayGlyph: document.getElementById("displayGlyph"),
    displayIPA: document.getElementById("displayIPA"),
    displayModeTag: document.getElementById("displayModeTag"),
    displayShortName: document.getElementById("displayShortName"),
    kidTipText: document.getElementById("kidTipText"),
    metaPlace: document.getElementById("metaPlace"),
    metaManner: document.getElementById("metaManner"),
    metaVoice: document.getElementById("metaVoice"),
    metaResonance: document.getElementById("metaResonance"),
    badgeOral: document.getElementById("badgeOral"),
    badgeNasal: document.getElementById("badgeNasal"),
    badgeVoiced: document.getElementById("badgeVoiced"),
    badgeVoicedText: document.getElementById("badgeVoicedText"),
    bufferToast: document.getElementById("bufferToast"),
    bufferText: document.getElementById("bufferText"),
    tabMode1: document.getElementById("tabMode1"),
    tabMode2: document.getElementById("tabMode2"),
    panelMode1: document.getElementById("panelMode1"),
    panelMode2: document.getElementById("panelMode2"),
    audioToggleBtn: document.getElementById("audioToggleBtn"),
    audioToggleMobile: document.getElementById("audioToggleMobile"),
    audioIcon: document.getElementById("audioIcon"),
    audioLabel: document.getElementById("audioLabel"),
    voiceBadge: document.getElementById("voiceBadge"),
    repeatSoundBtn: document.getElementById("repeatSoundBtn"),
    restBtn: document.getElementById("restBtn"),
    gridVocals: document.getElementById("gridVocals"),
    gridConsonants: document.getElementById("gridConsonants"),
    gridDigraphs: document.getElementById("gridDigraphs"),
    gridClusters: document.getElementById("gridClusters"),
    wordInput: document.getElementById("wordInput"),
    tokenizeBtn: document.getElementById("tokenizeBtn"),
    exampleWords: document.getElementById("exampleWords"),
    phonemeStrip: document.getElementById("phonemeStrip"),
    wordStepCounter: document.getElementById("wordStepCounter"),
    wordTipText: document.getElementById("wordTipText"),
    playWordBtn: document.getElementById("playWordBtn"),
    nextStepBtn: document.getElementById("nextStepBtn"),
    resetWordBtn: document.getElementById("resetWordBtn")
  };

  // js/views/mouth3D.js
  var T = window.THREE;
  var X = (x) => (x - 200) / 50;
  var Y = (y) => (220 - y) / 50;
  var mat = (c, o = {}) => new T.MeshStandardMaterial({ color: c, roughness: 0.6, side: T.DoubleSide, ...o });
  var add = (parent, geo, m, x = 0, y = 0, z = 0) => {
    const mesh = new T.Mesh(geo, m);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  var ball = (p, r, m, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const b = add(p, new T.SphereGeometry(r, 32, 24), m, x, y, z);
    b.scale.set(sx, sy, sz);
    return b;
  };
  var tube = (p, pts, r, m) => add(p, new T.TubeGeometry(
    new T.CatmullRomCurve3(pts.map((a) => new T.Vector3(...a))),
    32,
    r,
    10
  ), m);
  function shape(cmds) {
    const s = new T.Shape();
    cmds.forEach(([c, ...v], i) => {
      const p = v.map((n, j) => j % 2 ? Y(n) : X(n));
      if (!i) s.moveTo(...p);
      else if (c === "C") s.bezierCurveTo(...p);
      else s.lineTo(...p);
    });
    return s;
  }
  var solid = (s, depth) => new T.ExtrudeGeometry(s, {
    depth,
    curveSegments: 20,
    bevelThickness: 0.08,
    bevelSize: 0.04,
    bevelSegments: 4
  });
  function makeView(el, fov, half) {
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio * 1.5, 2.5));
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "width:100%;height:100%;touch-action:none;cursor:grab";
    const scene = new T.Scene(), group = new T.Group(), camera = new T.PerspectiveCamera(fov, 1, 0.1, 100);
    scene.add(group, new T.HemisphereLight(16777215, 10124138, 0.85));
    const sun = new T.DirectionalLight(16777215, 0.45);
    sun.position.set(-3, 4, 6);
    scene.add(sun);
    new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.z = half / Math.tan(fov * Math.PI / 360) / Math.min(1, camera.aspect);
      camera.updateProjectionMatrix();
    }).observe(el);
    let last = null;
    const cv = renderer.domElement, clamp = (v, m) => Math.max(-m, Math.min(m, v));
    cv.onpointerdown = (e) => {
      last = e;
      cv.setPointerCapture(e.pointerId);
    };
    cv.onpointerup = cv.onpointercancel = () => {
      last = null;
    };
    cv.onpointermove = (e) => {
      if (!last) return;
      group.rotation.y = clamp(group.rotation.y + (e.clientX - last.clientX) * 8e-3, 0.8);
      group.rotation.x = clamp(group.rotation.x + (e.clientY - last.clientY) * 5e-3, 0.35);
      last = e;
    };
    cv.ondblclick = () => group.rotation.set(0, 0, 0);
    return { renderer, scene, camera, group };
  }
  function makeSide(el) {
    const v = makeView(el, 28, 3.25), g = new T.Group();
    g.position.set(0.1, -0.65, 0);
    v.group.add(g);
    const skin = mat(16172962), pink = mat(15035256), white = mat(16777215, { roughness: 0.25 });
    const part = (cmds, m, z, depth) => add(g, solid(shape(cmds), depth), m, 0, 0, z);
    part([
      ["M", 210, 36],
      ["C", 285, 32, 340, 86, 335, 165],
      ["C", 332, 208, 310, 242, 292, 265],
      ["L", 292, 340],
      ["L", 185, 340],
      ["L", 185, 295],
      ["C", 140, 295, 118, 282, 114, 262],
      ["C", 110, 244, 102, 228, 96, 216],
      ["C", 88, 200, 72, 190, 68, 180],
      ["C", 64, 169, 78, 154, 96, 138],
      ["C", 102, 102, 128, 42, 210, 36]
    ], skin, -1.1, 0.7);
    part([
      ["M", 108, 116],
      ["C", 106, 62, 156, 28, 228, 32],
      ["C", 294, 35, 344, 82, 338, 152],
      ["C", 334, 186, 322, 216, 300, 238],
      ["C", 295, 212, 288, 184, 268, 162],
      ["C", 250, 142, 232, 126, 232, 96],
      ["C", 232, 62, 144, 98, 108, 116]
    ], mat(7097917), -0.4, 0.15);
    ball(g, 0.16, mat(2963272), X(132), Y(132), -0.3);
    tube(g, [[X(116), Y(118), -0.25], [X(132), Y(110), -0.2], [X(148), Y(117), -0.25]], 0.05, mat(5979950));
    part([["M", 106, 228], ["C", 108, 200, 130, 184, 166, 184], ["C", 205, 184, 242, 196, 248, 236], ["L", 248, 332], ["L", 212, 332], ["L", 212, 268], ["C", 190, 276, 150, 276, 118, 262]], mat(8006458), -0.35, 0.05);
    const nasal = mat(14257280);
    part([["M", 84, 176], ["C", 105, 160, 128, 146, 164, 146], ["C", 196, 146, 228, 158, 242, 184], ["C", 230, 188, 218, 188, 205, 181], ["C", 184, 172, 152, 170, 100, 180]], nasal, -0.33, 0.08);
    part([["M", 112, 194], ["C", 132, 182, 162, 180, 194, 185], ["L", 194, 193], ["C", 162, 188, 134, 190, 114, 202]], mat(16438452), -0.3, 0.6);
    const velum = new T.Group();
    velum.position.set(X(192), Y(188), 0);
    g.add(velum);
    add(velum, solid(shape([["M", 192, 185], ["C", 208, 187, 224, 192, 234, 204], ["C", 237, 208, 232, 213, 227, 209], ["C", 218, 200, 205, 195, 192, 193]]), 0.5), pink, -X(192), -Y(188), -0.25);
    part([["M", 108, 198], ["L", 119, 198], ["L", 119, 214], ["L", 111, 216]], white, -0.15, 0.5);
    const jaw = part([["M", 109, 236], ["L", 120, 236], ["L", 120, 249], ["L", 111, 249]], white, -0.15, 0.5);
    const lip = mat(15757434, { roughness: 0.4 });
    const upper = part([["M", 93, 204], ["C", 98, 200, 106, 198, 112, 202], ["C", 112, 210, 106, 216, 96, 215], ["C", 91, 214, 90, 208, 93, 204]], lip, -0.2, 0.65);
    const lower = part([["M", 93, 222], ["C", 98, 218, 106, 220, 112, 226], ["C", 112, 236, 105, 240, 96, 237], ["C", 91, 235, 90, 226, 93, 222]], lip, -0.2, 0.65);
    const tongue = add(g, new T.BufferGeometry(), mat(16740223, { roughness: 0.45 }), 0, 0, -0.25);
    const cords = mat(9741240);
    [292, 301].forEach((y) => tube(g, [[X(214), Y(y), 0.05], [X(230), Y(y + 3), 0.3], [X(246), Y(y), 0.05]], 0.045, cords));
    const label = (text, x, y) => {
      const c = document.createElement("canvas");
      c.width = 256;
      c.height = 48;
      const k = c.getContext("2d");
      k.font = "bold 28px Nunito, sans-serif";
      k.textAlign = "center";
      k.lineWidth = 7;
      k.strokeStyle = "#fff";
      k.strokeText(text, 128, 34);
      k.fillStyle = "#334155";
      k.fillText(text, 128, 34);
      const s = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), depthTest: false }));
      s.scale.set(1.6, 0.3, 1);
      s.position.set(X(x), Y(y), 0.7);
      g.add(s);
    };
    label("Cavitat nasal", 170, 134);
    label("Paladar", 170, 170);
    label("Llengua", 176, 272);
    label("Cordes vocals", 232, 322);
    const stream = (color) => Array.from({ length: 16 }, () => ball(g, 0.055, mat(color, { emissive: color, emissiveIntensity: 0.4 }), 0, 0, 0));
    return { ...v, g, nasal, velum, jaw, upper, lower, tongue, cords, oral: stream(1357990), nose: stream(3117024), roof: 215 };
  }
  var surf = (x, y) => 1.5 * Math.sqrt(Math.max(0.05, 1 - (x / 1.75) ** 2 - (y / 2.1) ** 2));
  function patch(mesh, w, top, bot, lift, bulge) {
    const geo = new T.PlaneGeometry(2, 2, 40, 10), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const u = p.getX(i), t = (p.getY(i) + 1) / 2, x = u * w, y = bot(u) + (top(u) - bot(u)) * t;
      p.setXYZ(i, x, y, surf(x, y) + lift + bulge * Math.sin(Math.PI * t) * (1 - u ** 4));
    }
    geo.computeVertexNormals();
    mesh.geometry.dispose();
    mesh.geometry = geo;
  }
  function makeFront(el) {
    const v = makeView(el, 28, 2.85), g = v.group;
    const skin = mat(16239526), dark = mat(5979950), white = mat(16777215, { roughness: 0.2 });
    const head = ball(g, 1, skin, 0, 0, 0);
    head.geometry = new T.SphereGeometry(1, 64, 48);
    head.geometry.scale(1.75, 2.1, 1.5);
    head.scale.set(1, 1, 1);
    const base = head.geometry.attributes.position.array.slice();
    add(g, new T.CylinderGeometry(0.7, 0.8, 1.2, 32), skin, 0, -2.1, -0.2);
    const hair = add(g, new T.SphereGeometry(1, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.31), mat(7097917), 0, 0.1, 0);
    hair.scale.set(1.83, 2.18, 1.6);
    const eyes = [-1, 1].map((s) => {
      ball(g, 0.36, skin, s * 1.8, 0.1, -0.1, 0.6, 1.4, 0.8);
      ball(g, 0.18, mat(14721667), s * 1.9, 0.1, 0.1, 0.45, 1.3, 0.6);
      const eye = new T.Group();
      eye.position.set(s * 0.62, 0.42, surf(0.62, 0.42) - 0.08);
      g.add(eye);
      ball(eye, 0.27, white, 0, 0, 0, 1.15, 0.85, 0.6);
      ball(eye, 0.13, mat(7029286), 0, 0, 0.14, 1, 1, 0.4);
      ball(eye, 0.065, mat(1118481), 0, 0, 0.19, 1, 1, 0.4);
      ball(eye, 0.032, mat(16777215, { emissive: 16777215 }), -0.05, 0.05, 0.22);
      tube(g, [0.3, 0.62, 0.98].map((x, i) => {
        const y = [0.82, 0.98, 0.83][i];
        return [s * x, y, surf(x, y) + 0.06];
      }), 0.055, dark);
      return eye;
    });
    tube(g, [[0, 0.4, surf(0, 0.4)], [0, 0.05, 1.62], [0, -0.22, 1.78]], 0.11, skin);
    ball(g, 0.17, skin, 0, -0.24, 1.66);
    [-1, 1].forEach((s) => {
      ball(g, 0.12, skin, s * 0.17, -0.28, 1.55);
      ball(g, 0.045, mat(9062970), s * 0.1, -0.37, 1.64, 1.4, 0.6, 1);
      ball(g, 0.24, mat(16752286, { transparent: true, opacity: 0.35 }), s * 1.05, -0.35, surf(1.05, -0.35) - 0.02, 1, 0.65, 0.25);
    });
    const piece = (color) => add(g, new T.BufferGeometry(), mat(color, { roughness: 0.4 }));
    return {
      ...v,
      head,
      base,
      eyes,
      inner: piece(5641506),
      teethUp: piece(16777215),
      teethLow: piece(15856108),
      tongue: piece(16019582),
      lipUp: piece(14245994),
      lipLow: piece(15035252)
    };
  }
  var side;
  var front;
  var air = { oral: false, nasal: false, voiced: false };
  function render3D(pose) {
    if (!side) return;
    const q = pose.tongue, pts = [["M", q[0], q[1]]];
    for (let i = 2; i < 26; i += 6) pts.push(["C", ...q.slice(i, i + 6)]);
    const s = shape(pts);
    side.tongue.geometry.dispose();
    side.tongue.geometry = solid(s, 0.55);
    side.roof = Math.min(...s.getPoints(12).filter((p2) => p2.x > X(130) && p2.x < X(200)).map((p2) => 220 - p2.y * 50));
    side.jaw.position.y = -pose.jawY / 50;
    side.upper.position.set(-pose.lipRound / 50, -pose.lipUpperY / 50, -0.2);
    side.lower.position.set(-pose.lipRound / 50, -pose.lipLowerY / 50, -0.2);
    side.velum.rotation.z = -pose.velumDown * 0.35;
    side.nasal.color.set(pose.velumDown > 0.4 ? 9424368 : 14257280);
    const f = front, round = pose.lipRound;
    const w = Math.max(13, Math.min(48, 34 - round * 2.5)) * 0.024;
    const open = Math.max(0.5, pose.jawY * 2.25 + (pose.lipLowerY - pose.lipUpperY) * 0.7) * 0.022;
    const cy = -0.92, k = (u) => 1 - u * u;
    const top = (u) => cy + open * 0.2 * k(u), bot = (u) => cy - open * 0.8 * k(u);
    const thick = 0.23 + Math.max(0, round) * 8e-3, out = 0.1 + Math.max(0, round) * 0.022;
    patch(f.inner, w, top, bot, 0.015, 0);
    patch(f.teethUp, w * 0.8, (u) => top(u * 0.8), (u) => Math.max(bot(u * 0.8), top(u * 0.8) - 0.17), 0.035, 0.02);
    patch(f.teethLow, w * 0.7, (u) => Math.min(top(u * 0.7), bot(u * 0.7) + 0.12), (u) => bot(u * 0.7), 0.03, 0.02);
    patch(f.tongue, w * 0.65, (u) => bot(u * 0.65) + open * 0.4 * k(u), (u) => bot(u * 0.65), 0.05, 0.08);
    patch(f.lipUp, w + 0.08, (u) => top(u) + thick * k(u) * (1 - 0.25 * Math.exp(-40 * u * u)) + 0.01, top, 0.04, out);
    patch(f.lipLow, w + 0.08, bot, (u) => bot(u) - thick * 1.25 * k(u) - 0.01, 0.04, out);
    const p = f.head.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = f.base[i * 3 + 1];
      p.setY(i, y - (y < -0.9 ? open * 0.3 * Math.min(1, -0.9 - y) : 0));
    }
    p.needsUpdate = true;
  }
  function setAir(meta) {
    air = { oral: !!meta?.oralAir, nasal: !!meta?.nasal, voiced: !!meta?.voiced };
  }
  function flow(dots, on, pts, time) {
    const curve = new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(X(x), Y(y), 0.5)));
    dots.forEach((d, i) => {
      d.visible = on;
      if (on) d.position.copy(curve.getPoint((i / dots.length + time * 0.35) % 1));
    });
  }
  function loop(ms) {
    const t = ms / 1e3, mid = (190 + Math.max(196, side.roof)) / 2;
    flow(side.oral, air.oral, [[230, 330], [230, 260], [215, (mid + 215) / 2], [170, mid], [125, 218], [95, 219], [30, 220]], t);
    flow(side.nose, air.nasal, [[230, 330], [232, 240], [222, 192], [190, 164], [140, 163], [90, 178], [30, 176]], t);
    side.cords.color.set(air.voiced ? 16734791 : 9741240);
    side.cords.emissive.set(air.voiced ? Math.sin(t * 40) > 0 ? 10035729 : 2228224 : 0);
    const blink = t % 4 > 3.85 ? 0.1 : 1;
    front.eyes.forEach((e) => {
      e.scale.y = blink;
    });
    [side, front].forEach((v) => {
      if (v.renderer.domElement.offsetParent) v.renderer.render(v.scene, v.camera);
    });
    requestAnimationFrame(loop);
  }
  function init3D() {
    const a = document.getElementById("view3dSide"), b = document.getElementById("view3dFront");
    try {
      side = makeSide(a);
      front = makeFront(b);
      requestAnimationFrame(loop);
    } catch (error) {
      side = null;
      a.textContent = "No s’ha pogut carregar la vista 3D. Comprova la connexió i que el navegador tingui WebGL.";
      console.error(error);
    }
  }

  // js/views/mouthView.js
  var anim = { rafId: null, pose: { ...REST_SVG } };
  function buildTonguePath(pts) {
    return `M${pts[0]},${pts[1]} C${pts[2]},${pts[3]} ${pts[4]},${pts[5]} ${pts[6]},${pts[7]} C${pts[8]},${pts[9]} ${pts[10]},${pts[11]} ${pts[12]},${pts[13]} C${pts[14]},${pts[15]} ${pts[16]},${pts[17]} ${pts[18]},${pts[19]} C${pts[20]},${pts[21]} ${pts[22]},${pts[23]} ${pts[24]},${pts[25]} Z`;
  }
  function applySvgPose(pose) {
    render3D(pose);
    els.tonguePath.setAttribute("d", buildTonguePath(pose.tongue));
    els.lowerJawGroup.setAttribute("transform", `translate(0, ${pose.jawY.toFixed(1)})`);
    const round = pose.lipRound;
    els.upperLip.setAttribute("transform", `translate(${-round.toFixed(1)}, ${pose.lipUpperY.toFixed(1)})`);
    els.lowerLip.setAttribute("transform", `translate(${-round.toFixed(1)}, ${pose.lipLowerY.toFixed(1)})`);
    const vd = pose.velumDown;
    els.velumPath.setAttribute("transform", `rotate(${(vd * 20).toFixed(1)}, 192, 185)`);
    els.nasalPath.setAttribute("fill", vd > 0.4 ? "url(#nasalGrad)" : "#F3C5A8");
    els.nasalPath.setAttribute("opacity", (0.65 + vd * 0.3).toFixed(2));
    const cx = 110;
    const cy = 162;
    const halfW = Math.max(13, Math.min(48, 34 - round * 2.5));
    const openH = Math.max(0.5, pose.jawY * 2.25 + (pose.lipLowerY - pose.lipUpperY) * 0.7);
    const topY = cy - openH * 0.38;
    const botY = cy + openH * 0.76;
    const innerPath = `M${(cx - halfW).toFixed(1)},${cy} Q${cx},${topY.toFixed(1)} ${(cx + halfW).toFixed(1)},${cy} Q${cx},${botY.toFixed(1)} ${(cx - halfW).toFixed(1)},${cy} Z`;
    els.frontMouthInner.setAttribute("d", innerPath);
    els.frontMouthClipPath.setAttribute("d", innerPath);
    const lipTopOuter = topY - 7 - (round > 4 ? 2.5 : 0);
    const lipBotOuter = botY + 9 + (round > 4 ? 2.5 : 0);
    els.frontUpperLip.setAttribute(
      "d",
      `M${(cx - halfW - 5).toFixed(1)},${cy} Q${(cx - halfW * 0.4).toFixed(1)},${lipTopOuter.toFixed(1)} ${cx},${(lipTopOuter + 3).toFixed(1)} Q${(cx + halfW * 0.4).toFixed(1)},${lipTopOuter.toFixed(1)} ${(cx + halfW + 5).toFixed(1)},${cy} Q${cx},${topY.toFixed(1)} ${(cx - halfW - 5).toFixed(1)},${cy} Z`
    );
    els.frontLowerLip.setAttribute(
      "d",
      `M${(cx - halfW - 5).toFixed(1)},${cy} Q${cx},${botY.toFixed(1)} ${(cx + halfW + 5).toFixed(1)},${cy} Q${cx},${lipBotOuter.toFixed(1)} ${(cx - halfW - 5).toFixed(1)},${cy} Z`
    );
    els.frontTongue.setAttribute("cy", (cy + openH * 0.5).toFixed(1));
    els.frontLowerTeeth.setAttribute("y", (cy + openH * 0.4 + 4).toFixed(1));
  }
  function animateToPose(targetPose, duration = 260) {
    if (anim.rafId) cancelAnimationFrame(anim.rafId);
    const startPose = {
      ...anim.pose,
      tongue: [...anim.pose.tongue]
    };
    const startTime = performance.now();
    function step(now) {
      const elapsed = now - startTime;
      const t = Math.min(elapsed / duration, 1);
      const e = 1 - Math.pow(1 - t, 3);
      const nextPose = {
        tongue: startPose.tongue.map((v, i) => v + (targetPose.tongue[i] - v) * e),
        jawY: startPose.jawY + (targetPose.jawY - startPose.jawY) * e,
        lipUpperY: startPose.lipUpperY + (targetPose.lipUpperY - startPose.lipUpperY) * e,
        lipLowerY: startPose.lipLowerY + (targetPose.lipLowerY - startPose.lipLowerY) * e,
        lipRound: startPose.lipRound + (targetPose.lipRound - startPose.lipRound) * e,
        velumDown: startPose.velumDown + (targetPose.velumDown - startPose.velumDown) * e
      };
      anim.pose = nextPose;
      applySvgPose(nextPose);
      if (t < 1) {
        anim.rafId = requestAnimationFrame(step);
      } else {
        anim.rafId = null;
      }
    }
    anim.rafId = requestAnimationFrame(step);
  }
  function updateVisualIndicators(meta) {
    setAir(meta);
    if (!meta) {
      els.oralAirGroup.setAttribute("opacity", "0");
      els.nasalAirGroup.setAttribute("opacity", "0");
      els.vocalCordsGroup.setAttribute("opacity", "0.25");
      els.vocalGlowCircle.setAttribute("opacity", "0");
      els.vocalGlowCircle.classList.remove("vocal-pulse");
      els.vocalLine1.setAttribute("stroke", "#94A3B8");
      els.vocalLine2.setAttribute("stroke", "#94A3B8");
      els.vocalText.textContent = "Repòs";
      els.badgeOral.className = "rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all";
      els.badgeNasal.className = "rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all";
      els.badgeVoiced.className = "rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all";
      els.badgeVoicedText.textContent = "Veu / Sord";
      return;
    }
    els.oralAirGroup.setAttribute("opacity", meta.oralAir ? "1" : "0");
    els.badgeOral.className = meta.oralAir ? "rounded-2xl py-2 px-2 bg-teal-50 border-2 border-tealSoft flex items-center justify-center gap-1.5 text-xs font-extrabold text-tealSoft transition-all shadow-sm" : "rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all";
    els.nasalAirGroup.setAttribute("opacity", meta.nasal ? "1" : "0");
    els.badgeNasal.className = meta.nasal ? "rounded-2xl py-2 px-2 bg-sky-50 border-2 border-skySoft flex items-center justify-center gap-1.5 text-xs font-extrabold text-skySoft transition-all shadow-sm" : "rounded-2xl py-2 px-2 bg-slate-50 border border-slate-200 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-400 transition-all";
    els.vocalCordsGroup.setAttribute("opacity", "1");
    if (meta.voiced) {
      els.vocalGlowCircle.setAttribute("opacity", "0.9");
      els.vocalGlowCircle.classList.add("vocal-pulse");
      els.vocalLine1.setAttribute("stroke", "#FF7B6B");
      els.vocalLine2.setAttribute("stroke", "#FF7B6B");
      els.vocalText.textContent = "Sonor";
      els.vocalText.setAttribute("fill", "#E05242");
      els.badgeVoiced.className = "rounded-2xl py-2 px-2 bg-orange-50 border-2 border-coral flex items-center justify-center gap-1.5 text-xs font-extrabold text-coral transition-all shadow-sm";
      els.badgeVoicedText.textContent = "Sonor (vibra)";
    } else {
      els.vocalGlowCircle.setAttribute("opacity", "0");
      els.vocalGlowCircle.classList.remove("vocal-pulse");
      els.vocalLine1.setAttribute("stroke", "#94A3B8");
      els.vocalLine2.setAttribute("stroke", "#94A3B8");
      els.vocalText.textContent = "Sord";
      els.vocalText.setAttribute("fill", "#64748B");
      els.badgeVoiced.className = "rounded-2xl py-2 px-2 bg-slate-100 border border-slate-300 flex items-center justify-center gap-1.5 text-xs font-extrabold text-slate-600 transition-all";
      els.badgeVoicedText.textContent = "Sord (no vibra)";
    }
  }

  // js/views/uiView.js
  function renderMode(modeNum) {
    const isM1 = modeNum === 1;
    els.panelMode1.classList.toggle("hidden", !isM1);
    els.panelMode1.classList.toggle("flex", isM1);
    els.panelMode2.classList.toggle("hidden", isM1);
    els.panelMode2.classList.toggle("flex", !isM1);
    els.tabMode1.setAttribute("aria-selected", String(isM1));
    els.tabMode2.setAttribute("aria-selected", String(!isM1));
    els.tabMode1.className = isM1 ? "flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all bg-white text-tealSoft shadow-sm flex items-center justify-center gap-2" : "flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all text-slate-500 hover:text-ink flex items-center justify-center gap-2";
    els.tabMode2.className = !isM1 ? "flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all bg-white text-tealSoft shadow-sm flex items-center justify-center gap-2" : "flex-1 xl:flex-none px-5 py-2.5 rounded-xl font-extrabold text-sm sm:text-base transition-all text-slate-500 hover:text-ink flex items-center justify-center gap-2";
  }
  function renderAudioState(enabled) {
    const icon = enabled ? "🔊" : "🔇";
    els.audioIcon.textContent = icon;
    els.audioLabel.textContent = enabled ? "So activat" : "So desactivat";
    document.querySelectorAll(".audio-icon").forEach((el) => {
      el.textContent = icon;
    });
  }
  var VOICE_STATUS = {
    natural: ["bg-teal-50 text-tealSoft border-teal-200", "bg-tealSoft", "Veu natural ca-ES"],
    active: ["bg-teal-50 text-tealSoft border-teal-200", "bg-tealSoft", "Veu catalana activa"],
    missing: ["bg-amber-50 text-amber-700 border-amber-200", "bg-amber-400", "Veu sintètica (ca-ES no detectada)"],
    unsupported: ["bg-rose-50 text-rose-700 border-rose-200", "bg-rose-400", "Sense síntesi de veu"]
  };
  function renderVoiceStatus(status) {
    const [badge, dot, text] = VOICE_STATUS[status];
    els.voiceBadge.className = `px-3 py-1.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${badge}`;
    els.voiceBadge.innerHTML = `<span class="w-2 h-2 rounded-full ${dot}"></span><span>${text}</span>`;
  }
  function showBuffer(char) {
    els.bufferText.textContent = char.toUpperCase();
    els.bufferToast.classList.remove("hidden");
  }
  function hideBuffer() {
    els.bufferToast.classList.add("hidden");
  }

  // js/views/phonemeView.js
  var FIELDS = [
    "displayIPA",
    "displayModeTag",
    "displayShortName",
    "kidTipText",
    "metaPlace",
    "metaManner",
    "metaVoice",
    "metaResonance"
  ];
  function fill(data) {
    els.displayGlyph.textContent = data.glyph;
    FIELDS.forEach((id) => {
      els[id].textContent = data[id];
    });
  }
  function renderCluster(data) {
    fill(data);
    els.displayGlyph.className = "min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl bg-sky-50 border-2 border-skySoft flex items-center justify-center font-display font-black text-3xl sm:text-4xl text-skySoft shadow-inner transition-all";
  }
  function renderPhoneme(data, category) {
    fill(data);
    const palette = category === "vocal" ? "bg-orange-50 border-coral text-coral" : category === "digraph" ? "bg-purple-50 border-berry text-berry" : "bg-teal-50 border-tealSoft text-tealSoft";
    els.displayGlyph.className = `min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl ${palette} border-2 flex items-center justify-center font-display font-black text-3xl sm:text-4xl shadow-inner transition-all`;
  }
  function renderRest() {
    fill({
      glyph: "—",
      displayIPA: "[ repòs ]",
      displayModeTag: "Boca relaxada",
      displayShortName: "Prem una tecla o tria un so",
      kidTipText: "Prem una lletra al teclat o toca un botó de sota per veure com es mou la llengua!",
      metaPlace: "—",
      metaManner: "—",
      metaVoice: "—",
      metaResonance: "—"
    });
    els.displayGlyph.className = "min-w-[4.25rem] h-[4.25rem] px-3 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 border-2 border-slate-200 flex items-center justify-center font-display font-black text-3xl sm:text-4xl text-slate-400 shadow-inner transition-all";
  }
  function highlightButton(key) {
    document.querySelectorAll("[data-phoneme-btn]").forEach((btn) => {
      btn.classList.toggle("key-active", btn.dataset.phonemeBtn === key);
    });
    setTimeout(() => {
      document.querySelectorAll("[data-phoneme-btn]").forEach((btn) => btn.classList.remove("key-active"));
    }, 240);
  }
  function makePhonemeButton(key, label, styleClasses, onSelect) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.dataset.phonemeBtn = key;
    btn.className = `tactile-btn py-2.5 px-2 rounded-2xl font-display font-black text-sm sm:text-base border shadow-btn ${styleClasses}`;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      onSelect(key);
    });
    return btn;
  }
  function buildButtons(onSelect) {
    Object.entries(PHONEMES).forEach(([key, meta]) => {
      if (meta.cat === "vocal") {
        els.gridVocals.appendChild(makePhonemeButton(key, meta.label, "bg-orange-50 hover:bg-orange-100 text-coral border-orange-200", onSelect));
      } else if (meta.cat === "consonant") {
        els.gridConsonants.appendChild(makePhonemeButton(key, meta.label, "bg-teal-50 hover:bg-teal-100 text-tealSoft border-teal-200", onSelect));
      } else if (meta.cat === "digraph") {
        els.gridDigraphs.appendChild(makePhonemeButton(key, meta.label, "bg-purple-50 hover:bg-purple-100 text-berry border-purple-200", onSelect));
      }
    });
    Object.entries(CLUSTERS).forEach(([key, cluster]) => {
      els.gridClusters.appendChild(makePhonemeButton(key, cluster.label, "bg-sky-50 hover:bg-sky-100 text-skySoft border-sky-200", onSelect));
    });
  }

  // js/controllers/phonemeController.js
  function clearClusterTimers() {
    if (state.clusterTimer) {
      clearTimeout(state.clusterTimer);
      state.clusterTimer = null;
    }
  }
  function triggerPhoneme(rawKey, { speak = true } = {}) {
    clearClusterTimers();
    const key = ALIAS_MAP[rawKey] && !PHONEMES[rawKey] && !CLUSTERS[rawKey] ? ALIAS_MAP[rawKey] : rawKey;
    if (CLUSTERS[key]) {
      const cluster = CLUSTERS[key];
      const [first, second] = cluster.seq.map((k) => PHONEMES[k]);
      if (!first || !second) return;
      state.currentKey = key;
      highlightButton(key);
      const transition = `${first.place} → ${second.place}`;
      renderCluster({
        glyph: cluster.label,
        displayIPA: cluster.ipa,
        displayModeTag: "Grup encadenat",
        displayShortName: transition,
        kidTipText: cluster.tip,
        metaPlace: transition,
        metaManner: "Transició",
        metaVoice: second.voiced ? "Sonor" : "Sord",
        metaResonance: "Oral"
      });
      animateToPose(first.svg, 130);
      updateVisualIndicators(first);
      if (speak && state.audioEnabled) playPhonemeAudio(key, false);
      state.clusterTimer = setTimeout(() => {
        animateToPose(second.svg, 170);
        updateVisualIndicators(second);
      }, 160);
      return;
    }
    const meta = PHONEMES[key];
    if (!meta) return;
    state.currentKey = key;
    highlightButton(key);
    renderPhoneme({
      glyph: meta.label,
      displayIPA: meta.ipa,
      displayModeTag: meta.cat === "vocal" ? "Vocal" : meta.cat === "digraph" ? "Dígraf" : "Consonant",
      displayShortName: `${meta.manner} · ${meta.place}`,
      kidTipText: meta.tip,
      metaPlace: meta.place,
      metaManner: meta.manner,
      metaVoice: meta.voiced ? "Sonora" : "Sorda",
      metaResonance: meta.nasal ? "Nasal" : "Oral"
    }, meta.cat);
    animateToPose(meta.svg, 220);
    updateVisualIndicators(meta);
    if (speak && state.audioEnabled) playPhonemeAudio(key, false);
  }
  function showRestPose() {
    clearClusterTimers();
    state.currentKey = null;
    renderRest();
    updateVisualIndicators(null);
    animateToPose(REST_SVG, 300);
  }
  function initPhonemeController() {
    buildButtons((key) => {
      getAudioContext();
      triggerPhoneme(key, { speak: true });
    });
  }

  // js/models/tokenizerModel.js
  function tokenizeCatalanWord(raw) {
    const cleaned = (raw || "").toLowerCase().trim();
    const tokens = [];
    let i = 0;
    while (i < cleaned.length) {
      const two = cleaned.slice(i, i + 2);
      const three = cleaned.slice(i, i + 3);
      if (three === "t'x") {
        tokens.push({ text: "tx", key: "tx" });
        i += 3;
        continue;
      }
      if (DIGRAPH_LIST.includes(two) || CLUSTERS[two]) {
        tokens.push({ text: two.toUpperCase(), key: two });
        i += 2;
        continue;
      }
      const ch = cleaned[i];
      if (/[a-zàèéíïòóúüç·'-]/i.test(ch)) {
        if (ch === "·" || ch === "-" || ch === "'") {
          i += 1;
          continue;
        }
        const mapped = PHONEMES[ch] ? ch : ALIAS_MAP[ch] || ch;
        tokens.push({ text: ch.toUpperCase(), key: mapped });
      }
      i += 1;
    }
    return tokens;
  }

  // js/views/wordView.js
  function renderWordStrip(tokens, activeIndex, onSelect) {
    els.phonemeStrip.innerHTML = "";
    tokens.forEach((tok, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      const isActive = idx === activeIndex;
      chip.className = `px-3.5 py-2 rounded-2xl font-display font-black text-lg border-2 transition-all ${isActive ? "bg-coral text-white border-coral scale-105 shadow-md" : "bg-white text-ink border-slate-200 hover:border-tealSoft"}`;
      chip.textContent = tok.text;
      chip.addEventListener("click", () => {
        onSelect(idx);
      });
      els.phonemeStrip.appendChild(chip);
    });
    const total = tokens.length;
    const current = total > 0 && activeIndex >= 0 ? activeIndex + 1 : 0;
    els.wordStepCounter.textContent = `So ${current} / ${total}`;
  }
  function renderExamples(words, onSelect) {
    words.forEach((word) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "px-2.5 py-1 rounded-xl text-xs font-extrabold bg-orange-50 hover:bg-orange-100 text-coral border border-orange-200 transition-colors";
      b.textContent = word;
      b.addEventListener("click", () => onSelect(word));
      els.exampleWords.appendChild(b);
    });
  }
  function highlightSpeed(btn) {
    document.querySelectorAll(".speed-btn").forEach((b) => {
      const active = b === btn;
      b.className = active ? "speed-btn px-3 py-1 rounded-xl text-xs font-extrabold bg-tealSoft text-white border border-tealSoft" : "speed-btn px-3 py-1 rounded-xl text-xs font-extrabold bg-white text-slate-500 border border-slate-200";
    });
  }

  // js/controllers/wordController.js
  function refreshStrip() {
    renderWordStrip(state.wordTokens, state.wordIndex, (idx) => {
      stopWordPlayback();
      stepToWordIndex(idx, true);
    });
  }
  function prepareWord(raw) {
    stopWordPlayback();
    const tokens = tokenizeCatalanWord(raw);
    state.wordTokens = tokens;
    state.wordIndex = -1;
    refreshStrip();
    els.wordTipText.innerHTML = tokens.length ? "Prem <strong>Reproduir tot</strong> o la tecla <strong>Espai</strong> per avançar pas a pas." : "Escriu una paraula en català per començar.";
  }
  function stepToWordIndex(idx, playSound = true) {
    if (!state.wordTokens.length) return;
    state.wordIndex = Math.max(0, Math.min(idx, state.wordTokens.length - 1));
    const tok = state.wordTokens[state.wordIndex];
    refreshStrip();
    triggerPhoneme(tok.key, { speak: false });
    if (playSound && state.audioEnabled) {
      playPhonemeAudio(tok.key, false);
    }
    const info = PHONEMES[tok.key] || CLUSTERS[tok.key];
    if (info) {
      els.wordTipText.textContent = `${tok.text}: ${info.tip}`;
    }
  }
  function stopWordPlayback() {
    state.isPlayingWord = false;
    if (state.wordTimer) {
      clearTimeout(state.wordTimer);
      state.wordTimer = null;
    }
  }
  function playFullWordSequence() {
    if (!state.wordTokens.length) return;
    stopWordPlayback();
    state.isPlayingWord = true;
    const fullWord = (els.wordInput.value || state.wordTokens.map((t) => t.text).join("")).trim();
    if (state.audioEnabled && fullWord) {
      playPhonemeAudio(fullWord, true);
    }
    let i = 0;
    const runStep = () => {
      if (!state.isPlayingWord) return;
      if (i >= state.wordTokens.length) {
        stopWordPlayback();
        return;
      }
      stepToWordIndex(i, false);
      i += 1;
      state.wordTimer = setTimeout(runStep, state.wordSpeed);
    };
    runStep();
  }
  function stepNext() {
    stopWordPlayback();
    const next = state.wordIndex < 0 ? 0 : (state.wordIndex + 1) % Math.max(1, state.wordTokens.length);
    stepToWordIndex(next, true);
  }
  function initWordController() {
    renderExamples(EXAMPLE_WORDS, (word) => {
      els.wordInput.value = word;
      prepareWord(word);
      playFullWordSequence();
    });
    prepareWord(els.wordInput.value);
    const prepare = () => prepareWord(els.wordInput.value);
    els.tokenizeBtn.addEventListener("click", prepare);
    els.resetWordBtn.addEventListener("click", prepare);
    els.playWordBtn.addEventListener("click", () => {
      getAudioContext();
      playFullWordSequence();
    });
    els.nextStepBtn.addEventListener("click", () => {
      getAudioContext();
      stepNext();
    });
    document.querySelectorAll(".speed-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.wordSpeed = Number(btn.dataset.speed) || 950;
        highlightSpeed(btn);
      });
    });
  }

  // js/controllers/keyboardController.js
  function handleGlobalKeydown(e) {
    if (document.activeElement === els.wordInput) {
      if (e.key === "Enter") {
        e.preventDefault();
        prepareWord(els.wordInput.value);
        els.wordInput.blur();
      }
      return;
    }
    if (state.audioEnabled) {
      getAudioContext();
    }
    if (state.mode === 2 && e.code === "Space") {
      e.preventDefault();
      stepNext();
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const ch = (e.key || "").toLowerCase();
    if (!/^[a-zàèéíïòóúüç]$/.test(ch)) return;
    if (state.bufferTimer) {
      clearTimeout(state.bufferTimer);
      state.bufferTimer = null;
    }
    const candidate = state.keyBuffer + ch;
    if (state.keyBuffer && (PHONEMES[candidate] || CLUSTERS[candidate])) {
      state.keyBuffer = "";
      hideBuffer();
      if (state.audioEnabled) playPhonemeAudio(candidate, false);
      triggerPhoneme(candidate, { speak: false });
      return;
    }
    state.keyBuffer = ch;
    const hasComboStart = DIGRAPH_LIST.some((d) => d.startsWith(ch)) || Object.keys(CLUSTERS).some((c) => c.startsWith(ch));
    if (state.audioEnabled) {
      const mapped = ALIAS_MAP[ch] || ch;
      if (PHONEMES[mapped]) playPhonemeAudio(mapped, false);
    }
    if (hasComboStart) {
      showBuffer(ch);
      triggerPhoneme(ch, { speak: false });
      state.bufferTimer = setTimeout(() => {
        state.keyBuffer = "";
        hideBuffer();
      }, 500);
    } else {
      state.keyBuffer = "";
      hideBuffer();
      triggerPhoneme(ch, { speak: false });
    }
  }

  // js/app.js
  function switchMode(mode) {
    state.mode = mode;
    renderMode(mode);
    fitToScreen();
  }
  function toggleAudio() {
    state.audioEnabled = !state.audioEnabled;
    renderAudioState(state.audioEnabled);
    if (state.audioEnabled) getAudioContext();
  }
  function toggleView() {
    const to3D = document.getElementById("view3dSide").classList.contains("hidden");
    ["headSvg", "frontSvg"].forEach((id) => document.getElementById(id).classList.toggle("hidden", to3D));
    ["view3dSide", "view3dFront"].forEach((id) => document.getElementById(id).classList.toggle("hidden", !to3D));
    document.getElementById("viewToggleBtn").textContent = to3D ? "Vista 2D" : "Vista 3D";
    fitToScreen();
  }
  function repeatSound() {
    if (!state.currentKey) return;
    getAudioContext();
    if (state.mode === 2 && state.wordTokens.length) playFullWordSequence();
    else playPhonemeAudio(state.currentKey, false);
  }
  initVoices(renderVoiceStatus);
  getAudioContext();
  init3D();
  initPhonemeController();
  applySvgPose(REST_SVG);
  updateVisualIndicators(null);
  initWordController();
  els.tabMode1.addEventListener("click", () => switchMode(1));
  els.tabMode2.addEventListener("click", () => switchMode(2));
  els.audioToggleBtn.addEventListener("click", toggleAudio);
  els.audioToggleMobile.addEventListener("click", toggleAudio);
  els.restBtn.addEventListener("click", () => {
    stopWordPlayback();
    showRestPose();
  });
  document.getElementById("viewToggleBtn").addEventListener("click", toggleView);
  els.repeatSoundBtn.addEventListener("click", repeatSound);
  document.addEventListener("keydown", handleGlobalKeydown);
  renderAppInfo(APP_VERSION, APP_AUTHOR);
  renderResolution();
  window.addEventListener("resize", renderResolution);
  initFit();
})();
