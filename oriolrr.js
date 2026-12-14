// Titulo: P25_4D_EmpujePiernaTraccionFullBody_CARGAS_1
// Notas: Adaptación Oriol 14/12/2026 de P25 V1 a TRACCIÓN / EMPUJE prioritarios y PIERNA opcional. Base original 4+1 días; esta adaptación contiene 3 sesiones. Sin añadir CrossFit al archivo. Sin dropset ni rest-pause, RIR 3. Bíceps en cada sesión de tracción; no exigir fullbody ni quinto día. Cruces de dos poleas sustituidos por aperturas con mancuernas. Press vertical pendiente de confirmar tolerancia, por eso no se programa ahora.
const workoutData = {
  "dia1": {
    "name": "TRACCIÓN — prioridad",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Activación de Escápulas",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Buscar control motor. RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Remo en Máquina T Agarre Abierto",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtube.com/shorts/_XOaMY5NumY",
        "imageUrl": "https://i.ytimg.com/vi/_XOaMY5NumY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Jalón al Pecho Supino en Polea",
        "sets": 4,
        "reps": "8",
        "rest": "105s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/rimdRzyIJkA",
        "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Remo Unilat Sentado en Polea Media",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtube.com/shorts/kjbRoWIl7eI",
        "imageUrl": "https://i.ytimg.com/vi/kjbRoWIl7eI/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Face Pull al Cuello en Polea Alta",
        "sets": 3,
        "reps": "15",
        "rest": "75s",
        "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte. RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana. Solo si cómodo; no sustituye la pauta de rehabilitación.",
        "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
        "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Curl Martillo con Mancuernas",
        "sets": 3,
        "reps": "10",
        "rest": "75s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/fcFsPoJY9lg",
        "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
      },
      {
        "order": 7,
        "name": "Curl Scott con Barra Z",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://www.youtube.com/watch?v=-Rzppjmt6ag",
        "imageUrl": "https://i.ytimg.com/vi/-Rzppjmt6ag/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "EMPUJE — prioridad",
    "exercises": [
      {
        "order": 1,
        "name": "Rotación Externa de Hombro Unilat con Polea",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana. Activación ligera, solo si tolerada. No añadir press vertical hasta confirmar variante cómoda.",
        "videoUrl": "https://youtube.com/shorts/0dw436rzrNU",
        "imageUrl": "https://i.ytimg.com/vi/0dw436rzrNU/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Press Inclinado con Mancuernas",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/ZE4M73kXB5A",
        "imageUrl": "https://i.ytimg.com/vi/ZE4M73kXB5A/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Banca en Máquina",
        "sets": 3,
        "reps": "8",
        "rest": "105s",
        "notes": "Ajusta el asiento para que las empuñaduras queden a la altura del pecho. Mantén la espalda apoyada y las muñecas alineadas; empuja y vuelve con control, sin rebotes. RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://www.youtube.com/watch?v=lw4uUkBl_HE",
        "imageUrl": "https://i.ytimg.com/vi/lw4uUkBl_HE/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Aperturas en Banco Inclinado con Mancuernas",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "Mantener control y RIR 3. Si molesta el hombro, omitir y comunicarlo para revisar la variante.",
        "videoUrl": "https://youtu.be/Lx8d28YlcbQ",
        "imageUrl": "https://i.ytimg.com/vi/Lx8d28YlcbQ/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Elevaciones Laterales con Mancuernas",
        "sets": 3,
        "reps": "15",
        "rest": "75s",
        "notes": "Mantener control y RIR 3. Si molesta el hombro, omitir y comunicarlo para revisar la variante.",
        "videoUrl": "https://youtu.be/rhmW_fhB4cs",
        "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Extensión de Tríceps en Polea con Cuerda",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtube.com/shorts/Eqi6CSuPbUQ",
        "imageUrl": "https://i.ytimg.com/vi/Eqi6CSuPbUQ/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "PIERNA COMPLETA — opcional según CrossFit",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Rodilla y Tobillo",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Buscar ROM. RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/wdOGeCaNKS8",
        "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Sentadilla Anterior en Máquina Jaca",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtube.com/shorts/saLWdiUe5eE",
        "imageUrl": "https://i.ytimg.com/vi/saLWdiUe5eE/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Peso Muerto Rumano con Barra",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "Baja lo que te permita tu movilidad de cadera (Espalda completamente recta). RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtu.be/R7FKam5GyNw",
        "imageUrl": "https://i.ytimg.com/vi/R7FKam5GyNw/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Curl Femoral Sentado en Máquina",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://www.youtube.com/shorts/2fXW4I08ov4",
        "imageUrl": "https://i.ytimg.com/vi/2fXW4I08ov4/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Crunch en Polea Alta",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "RIR 3 y recorrido cómodo; no buscar marcas ni trabajar sobre una molestia. Coordinar con la carga de CrossFit de esa semana.",
        "videoUrl": "https://youtube.com/shorts/H9QSO6XBRkA",
        "imageUrl": "https://i.ytimg.com/vi/H9QSO6XBRkA/mqdefault.jpg"
      }
    ]
  }
};
const exerciseAlternatives = {};
