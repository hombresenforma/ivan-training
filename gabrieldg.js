// Titulo: P25_4D_EmpujePiernaTraccionFullBody_CARGAS_2
// Notas: Variante de P25 V2: 4 sesiones base y quinta opcional. PUSH de pecho/hombro/bíceps; PULL de espalda/tríceps. Primer básico de torso 5×6 y segundo en pirámide 10–8–6–6 conservados. Superserie barra Z 3×10 + martillo 3×12 con DROPSET final; superserie face pull 3×15 + tríceps cuerda 3×12 con DROPSET final, seguida de francés con mancuernas 3×12. Fullbody añade curl inclinado + tríceps trasnuca unilateral 3×12 para frecuencia 2 directa de brazos sin depender del día opcional. Plancha lateral pasa del Fullbody al día de pierna. Se conserva el dropset de laterales y el rest-pause femoral existentes. Pierna y rumano mantienen el volumen adaptado por rodilla/fútbol. Opcional solo hombros y abdomen.
// Progresión: básicos con técnica estable y RIR 1–2; subir el mínimo incremento solo al completar el objetivo. Dropset: una sola bajada del 20% hasta fallo técnico, solo donde está marcado. Separar Pull y Fullbody con recuperación suficiente; no añadir más técnicas a pierna.
// Adaptación Gabriel Dongil 14/12/2026; pendiente de nombre de variante para DATABASE.
const workoutData = {
  "dia1": {
    "name": "PUSH — pecho, hombro y bíceps",
    "exercises": [
      {
        "order": 1,
        "name": "Rotación Externa de Hombro Unilat con Polea",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Activación ligera.",
        "videoUrl": "https://youtube.com/shorts/0dw436rzrNU",
        "imageUrl": "https://i.ytimg.com/vi/0dw436rzrNU/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Press Inclinado con Mancuernas",
        "sets": 5,
        "reps": "6",
        "rest": "150s",
        "notes": "Haz 2–3 aproximaciones antes de las series efectivas. Mantén RIR 2 al arrancar el bloque. En esta versión completa 5 series efectivas de 6. Ajusta la carga inicial para conservar 2 repeticiones en recámara.",
        "videoUrl": "https://youtu.be/ZE4M73kXB5A",
        "imageUrl": "https://i.ytimg.com/vi/ZE4M73kXB5A/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Banca en Máquina",
        "sets": 4,
        "reps": "10, 8, 6, 6",
        "rest": "120s",
        "notes": "Mantén el mismo ajuste del asiento al comparar cargas. Aumenta la carga en las tres primeras series. Mantén la de la tercera en la cuarta si puedes completar las 6 repeticiones con 1–2 en recámara. Ajusta si pierdes el recorrido o el margen.",
        "videoUrl": "https://www.youtube.com/watch?v=lw4uUkBl_HE",
        "imageUrl": "https://i.ytimg.com/vi/lw4uUkBl_HE/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Press Militar en Máquina",
        "sets": 3,
        "reps": "8",
        "rest": "90s",
        "notes": "Ajusta el asiento y mantén la espalda apoyada. Empuja por encima de la cabeza con control, sin compensar arqueando la zona lumbar. Pausa breve abajo, sin rebote.",
        "videoUrl": "https://www.youtube.com/shorts/48CmkF61E7M",
        "imageUrl": "https://i.ytimg.com/vi/48CmkF61E7M/mqdefault.jpg"
      },
      {
        "name": "Cruces en Polea Alta",
        "isSuperset": true,
        "items": [
          {
            "name": "Cruces en Polea Alta",
            "sets": 3,
            "reps": "12",
            "notes": "Recorrido estable y excéntrica controlada.",
            "videoUrl": "https://youtu.be/Ht9awbF2fBA",
            "imageUrl": "https://i.ytimg.com/vi/Ht9awbF2fBA/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Elevaciones Laterales en Poleas Cruzadas",
            "sets": 3,
            "reps": "15",
            "notes": "En la última serie reduce la carga un 20–25% y haz una sola bajada con técnica limpia.",
            "videoUrl": "https://youtu.be/MtLsD20-EdE",
            "imageUrl": "https://i.ytimg.com/vi/MtLsD20-EdE/mqdefault.jpg",
            "setTechniques": {
              "3": "DROPSET"
            },
            "subOrder": 2,
            "rest": "90s"
          }
        ],
        "videoUrl": "https://youtu.be/Ht9awbF2fBA",
        "imageUrl": "https://i.ytimg.com/vi/Ht9awbF2fBA/mqdefault.jpg",
        "notes": "Haz los dos ejercicios seguidos. Descansa 90 segundos al terminar la vuelta.",
        "order": 5
      },
      {
        "name": "Bíceps — curl supino de pie + martillo",
        "isSuperset": true,
        "items": [
          {
            "name": "Curl con Mancuernas de Pie",
            "sets": 3,
            "reps": "10",
            "videoUrl": "https://youtu.be/8STuQuoDMR0",
            "imageUrl": "https://i.ytimg.com/vi/8STuQuoDMR0/mqdefault.jpg",
            "notes": "Palmas hacia delante y codos junto al cuerpo. Deja preparado el par para el martillo.",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Curl Martillo con Mancuernas",
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://youtu.be/fcFsPoJY9lg",
            "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg",
            "notes": " Última serie: reduce la carga un 20% y haz una sola continuación hasta el fallo técnico, sin balanceo. No añadas otra bajada.",
            "setTechniques": {
              "3": "DROPSET"
            },
            "subOrder": 2,
            "rest": "90s"
          }
        ],
        "rest": "90s",
        "notes": "Completa ambos ejercicios seguidos; descansa 90s al terminar cada vuelta. Mantén técnica y recorrido.",
        "videoUrl": "https://youtu.be/8STuQuoDMR0",
        "imageUrl": "https://i.ytimg.com/vi/8STuQuoDMR0/mqdefault.jpg",
        "order": 6
      }
    ]
  },
  "dia2": {
    "name": "Pierna · dominante de rodilla",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Rodilla y Tobillo",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Buscar ROM. Calentamiento sin fatiga.",
        "videoUrl": "https://youtu.be/wdOGeCaNKS8",
        "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Sentadilla Anterior en Máquina Jaca",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "Haz 2–3 aproximaciones. Registra carga, profundidad y ajuste de la máquina.",
        "videoUrl": "https://youtube.com/shorts/saLWdiUe5eE",
        "imageUrl": "https://i.ytimg.com/vi/saLWdiUe5eE/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Sentadilla Búlgara en Multipower",
        "sets": 3,
        "reps": "8",
        "rest": "105s",
        "notes": "Apoya el pie trasero en un banco estable y coloca el delantero para bajar con control. Mantén el apoyo del pie delantero y evita impulsarte con la pierna trasera. Realiza las repeticiones con cada pierna. Completa ambos lados antes del descanso.",
        "videoUrl": "https://www.youtube.com/watch?v=UHoRtCnxuXI",
        "imageUrl": "https://i.ytimg.com/vi/UHoRtCnxuXI/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Curl Femoral Sentado en Máquina",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "Controla el estiramiento sin levantar la cadera.",
        "videoUrl": "https://www.youtube.com/shorts/2fXW4I08ov4",
        "imageUrl": "https://i.ytimg.com/vi/2fXW4I08ov4/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Extensión de Cuádriceps en Máquina",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "Mantén el recorrido constante en cada sesión.",
        "videoUrl": "https://www.youtube.com/watch?v=k1Nn0cJOMng",
        "imageUrl": "https://i.ytimg.com/vi/k1Nn0cJOMng/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Crunch - Normal",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "Eleva los hombros sin tirar del cuello y controla la bajada. Deja la esterilla para la plancha lateral.",
        "videoUrl": "https://youtu.be/wNqGgCjBVaE",
        "imageUrl": "https://i.ytimg.com/vi/wNqGgCjBVaE/mqdefault.jpg"
      },
      {
        "order": 7,
        "name": "Plancha - Lateral",
        "sets": 3,
        "reps": "30s",
        "rest": "60s",
        "notes": "Completa ambos lados antes de descansar.",
        "videoUrl": "https://youtu.be/IBlAMf7LYvI",
        "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "PULL — espalda y tríceps",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Activación de Escápulas",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Buscar control motor. Activa sin fatigar.",
        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Remo en Máquina T Agarre Abierto",
        "sets": 5,
        "reps": "6",
        "rest": "150s",
        "notes": "Haz 2–3 aproximaciones. Evita acortar el recorrido al subir carga. En esta versión completa 5 series efectivas de 6. Ajusta la carga inicial para conservar 2 repeticiones en recámara.",
        "videoUrl": "https://youtube.com/shorts/_XOaMY5NumY",
        "imageUrl": "https://i.ytimg.com/vi/_XOaMY5NumY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Jalón al Pecho Supino en Polea",
        "sets": 4,
        "reps": "10, 8, 6, 6",
        "rest": "120s",
        "notes": "Usa el mismo ajuste de musleras y recorrido. Aumenta la carga en las tres primeras series. Mantén la de la tercera en la cuarta si puedes completar las 6 repeticiones con 1–2 en recámara. Ajusta si pierdes el recorrido o el margen.",
        "videoUrl": "https://youtu.be/rimdRzyIJkA",
        "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Remo con Mancuerna Unilateral",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Apoya la mano libre en el banco. Haz 10 por lado, sin girar el tronco. Descansa tras completar ambos lados.",
        "videoUrl": "https://youtu.be/EPXL9QIasLM",
        "imageUrl": "https://i.ytimg.com/vi/EPXL9QIasLM/mqdefault.jpg"
      },
      {
        "name": "Espalda alta + tríceps en polea",
        "isSuperset": true,
        "items": [
          {
            "name": "Face Pull al Cuello en Polea Alta",
            "sets": 3,
            "reps": "15",
            "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte. Mantén el tronco quieto.",
            "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
            "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Extensión de Tríceps en Polea con Cuerda",
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://youtube.com/shorts/Eqi6CSuPbUQ",
            "imageUrl": "https://i.ytimg.com/vi/Eqi6CSuPbUQ/mqdefault.jpg",
            "notes": " Última serie: reduce la carga un 20% y haz una sola continuación hasta el fallo técnico, sin balanceo. No añadas otra bajada.",
            "setTechniques": {
              "3": "DROPSET"
            },
            "subOrder": 2,
            "rest": "90s"
          }
        ],
        "rest": "90s",
        "notes": "Completa ambos ejercicios seguidos; descansa 90s al terminar cada vuelta. Mantén técnica y recorrido.",
        "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
        "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Press Francés con Mancuernas en Banco Inclinado",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "videoUrl": "https://youtu.be/L__Q6Jl9Ics",
        "imageUrl": "https://i.ytimg.com/vi/L__Q6Jl9Ics/mqdefault.jpg",
        "notes": "",
        "order": 6
      }
    ]
  },
  "dia4": {
    "name": "Cuerpo completo · cadena posterior",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Activación de Cadera",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Controlar que los pies no se desplacen del sitio. Prepara la bisagra antes de cargar.",
        "videoUrl": "https://youtu.be/ltzWjXiHXao",
        "imageUrl": "https://i.ytimg.com/vi/ltzWjXiHXao/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Peso Muerto Rumano con Barra",
        "sets": 4,
        "reps": "6",
        "rest": "150s",
        "notes": "Baja lo que te permita tu movilidad de cadera (Espalda completamente recta). Haz 2–3 aproximaciones. Mantén RIR 2 y el mismo recorrido en cada serie.",
        "videoUrl": "https://youtu.be/R7FKam5GyNw",
        "imageUrl": "https://i.ytimg.com/vi/R7FKam5GyNw/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Banca con Barra",
        "sets": 4,
        "reps": "10, 8, 6, 6",
        "rest": "120s",
        "notes": "Referencia de la P25 V1. Aumenta la carga en las tres primeras series. Mantén la de la tercera en la cuarta si puedes completar las 6 repeticiones con 1–2 en recámara. Ajusta si pierdes el recorrido o el margen.",
        "videoUrl": "https://youtu.be/PKpsrFS2uac",
        "imageUrl": "https://i.ytimg.com/vi/PKpsrFS2uac/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Prensa Inclinada en Máquina de Discos",
        "sets": 3,
        "reps": "10",
        "rest": "105s",
        "notes": "Mantén apoyo y profundidad constantes.",
        "videoUrl": "https://www.youtube.com/shorts/je1QdJdvAN0",
        "imageUrl": "https://i.ytimg.com/vi/je1QdJdvAN0/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Jalón al Pecho Neutro en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Referencia de la P24. Trabaja en series rectas.",
        "videoUrl": "https://youtu.be/5YzMH2KkMHc",
        "imageUrl": "https://i.ytimg.com/vi/5YzMH2KkMHc/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Curl Femoral Tumbado en Máquina",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Tras la última serie descansa 15–20 segundos y añade una sola miniserie limpia, sin perder el apoyo de la cadera.",
        "videoUrl": "https://www.youtube.com/shorts/-VfGwgG23OM",
        "imageUrl": "https://i.ytimg.com/vi/-VfGwgG23OM/mqdefault.jpg",
        "setTechniques": {
          "3": "REST-PAUSE"
        }
      },
      {
        "name": "Brazos — segundo estímulo directo",
        "isSuperset": true,
        "items": [
          {
            "name": "Curl Araña con Mancuernas",
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://www.youtube.com/shorts/vll2f1bqDlA",
            "imageUrl": "https://i.ytimg.com/vi/vll2f1bqDlA/mqdefault.jpg",
            "notes": "Pecho apoyado en el banco inclinado y brazos colgando. Mantén los codos quietos. Usa el mismo banco para el tríceps.",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Extensión Tríceps Trasnuca Unilateral con Mancuerna",
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://youtu.be/jGTquNttoRU",
            "imageUrl": "https://i.ytimg.com/vi/jGTquNttoRU/mqdefault.jpg",
            "notes": "",
            "subOrder": 2,
            "rest": "75s"
          }
        ],
        "rest": "75s",
        "notes": "Completa ambos ejercicios seguidos; descansa 75s al terminar cada vuelta. Mantén técnica y recorrido.",
        "videoUrl": "https://www.youtube.com/shorts/vll2f1bqDlA",
        "imageUrl": "https://i.ytimg.com/vi/vll2f1bqDlA/mqdefault.jpg",
        "order": 7
      }
    ]
  },
  "dia5": {
    "name": "Opcional — hombros y abdomen",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Cintura Escapular",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Estabilizando el tronco con mucho control motor. Este día es opcional. Hazlo si estás recuperado y mantén RIR 2–3 en los accesorios. Los brazos ya reciben frecuencia 2 directa en las cuatro sesiones base. Este día no añade más series directas de bíceps ni tríceps.",
        "videoUrl": "https://youtu.be/qFt3RmTDmXI",
        "imageUrl": "https://i.ytimg.com/vi/qFt3RmTDmXI/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Elevaciones Laterales con Mancuernas",
        "sets": 3,
        "reps": "15",
        "rest": "75s",
        "notes": "Haz las repeticiones sin impulso.",
        "videoUrl": "https://youtu.be/rhmW_fhB4cs",
        "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Pájaros con Mancuernas",
        "sets": 3,
        "reps": "15",
        "rest": "75s",
        "notes": "No conviertas la serie en un remo.",
        "videoUrl": "https://youtu.be/EMrOS6P90lM",
        "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Press Pallof Excéntrico Unilat en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "60s",
        "notes": "Completa ambos lados antes del descanso.",
        "videoUrl": "https://youtube.com/shorts/r89c9qr-CB0",
        "imageUrl": "https://i.ytimg.com/vi/r89c9qr-CB0/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Crunch Tuck Up Completo",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "Pausa breve arriba y baja con control.",
        "videoUrl": "https://www.youtube.com/shorts/LJNB5djT4LI",
        "imageUrl": "https://i.ytimg.com/vi/LJNB5djT4LI/mqdefault.jpg"
      }
    ]
  }
};
const exerciseAlternatives = {};
