// Titulo: P4_3D_APTOR_HIIT_2
// Notas: P4 V2: tres días de gimnasio y dos extras de peso corporal de 30 min opcionales. Dos accesorios en superserie antes del HIIT, intervalos 1:1 de 30 s fuerte y 30 s suave durante 6 vueltas. Torso: 4 series en los dos básicos de brazos. Sin saltos ni carrera, conserva el ritmo controlado y evita molestias lumbares o de pierna.

const workoutData = {
  "dia1": {
    "name": "Anterior HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Flexiones con Peso Corporal",
        "sets": 2,
        "reps": "100",
        "rest": "120s",
        "notes": "Haz el máximo de repeticiones limpias y detente en cuanto pierdas técnica. El 100 es el marcador de máximas repeticiones del programa.",
        "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
        "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Sentadilla Trasera con Barra",
        "isSuperset": true,
        "items": [
          {
            "name": "Sentadilla Trasera con Barra",
            "subOrder": 1,
            "sets": 3,
            "reps": "15",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/FK5XU_gaxAE",
            "imageUrl": "https://i.ytimg.com/vi/FK5XU_gaxAE/mqdefault.jpg"
          },
          {
            "name": "Zancada Dinámica",
            "subOrder": 2,
            "sets": 3,
            "reps": "24",
            "notes": "12 por lado.",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/watch?v=eSAN1E5usJI",
            "imageUrl": "https://i.ytimg.com/vi/eSAN1E5usJI/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/FK5XU_gaxAE",
        "imageUrl": "https://i.ytimg.com/vi/FK5XU_gaxAE/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Militar en Multipower",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Militar en Multipower",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=iATqshmFPnI",
            "imageUrl": "https://i.ytimg.com/vi/iATqshmFPnI/mqdefault.jpg"
          },
          {
            "name": "Fondos de Tríceps con Pies en el Suelo",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://youtube.com/shorts/7mpEJQC_gRk",
            "imageUrl": "https://i.ytimg.com/vi/7mpEJQC_gRk/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=iATqshmFPnI",
        "imageUrl": "https://i.ytimg.com/vi/iATqshmFPnI/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Extensión de Cuádriceps en Máquina",
        "isSuperset": true,
        "items": [
          {
            "name": "Extensión de Cuádriceps en Máquina",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=k1Nn0cJOMng",
            "imageUrl": "https://i.ytimg.com/vi/k1Nn0cJOMng/mqdefault.jpg"
          },
          {
            "name": "Elevaciones Laterales con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://youtu.be/rhmW_fhB4cs",
            "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=k1Nn0cJOMng",
        "imageUrl": "https://i.ytimg.com/vi/k1Nn0cJOMng/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "HIIT 1:1",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 6,
          "restBetweenExercisesSeconds": 0,
          "restBetweenRoundsSeconds": 0
        },
        "items": [
          {
            "name": "CARDIO - Bicicleta (Ritmo Fuerte)",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=T4xdxoA4UzY",
            "imageUrl": "https://i.ytimg.com/vi/T4xdxoA4UzY/mqdefault.jpg",
            "notes": "Pedalea sentado, con esfuerzo alto y controlado."
          },
          {
            "name": "CARDIO - Bicicleta (Ritmo Suave)",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=r6iTJGOftHY",
            "imageUrl": "https://i.ytimg.com/vi/r6iTJGOftHY/mqdefault.jpg",
            "notes": "Recupera pedaleando en la misma bici."
          }
        ],
        "notes": "6 vueltas. Haz 30 s de trabajo y 30 s suaves, sin descanso adicional. Usa la misma bicicleta en los dos tramos.",
        "videoUrl": "https://www.youtube.com/watch?v=T4xdxoA4UzY",
        "imageUrl": "https://i.ytimg.com/vi/T4xdxoA4UzY/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "Posterior HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Dominadas Asistidas en Máquina",
        "sets": 2,
        "reps": "100",
        "rest": "120s",
        "notes": "Haz el máximo de repeticiones limpias y detente en cuanto pierdas técnica. El 100 es el marcador de máximas repeticiones del programa.",
        "videoUrl": "https://www.youtube.com/shorts/5OGBlINLP6w",
        "imageUrl": "https://i.ytimg.com/vi/5OGBlINLP6w/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Zancada Trasera Alterna con Mancuernas/KTB",
        "isSuperset": true,
        "items": [
          {
            "name": "Zancada Trasera Alterna con Mancuernas/KTB",
            "subOrder": 1,
            "sets": 3,
            "reps": "16",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
            "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
          },
          {
            "name": "Sentadilla Goblet con Mancuerna/KTB (ExPLICADO)",
            "subOrder": 2,
            "sets": 3,
            "reps": "15",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/tNu9bm3geqY",
            "imageUrl": "https://i.ytimg.com/vi/tNu9bm3geqY/mqdefault.jpg",
            "notes": "Sin saltar. Mantén el tronco estable y utiliza un recorrido que controles sin molestias."
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
            "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg"
          },
          {
            "name": "Remo Renegade Alterno + Peso Muerto con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/HH8uoLbhWSw",
            "imageUrl": "https://i.ytimg.com/vi/HH8uoLbhWSw/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
        "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Curl Femoral Tumbado en Máquina",
        "isSuperset": true,
        "items": [
          {
            "name": "Curl Femoral Tumbado en Máquina",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/-VfGwgG23OM",
            "imageUrl": "https://i.ytimg.com/vi/-VfGwgG23OM/mqdefault.jpg"
          },
          {
            "name": "Curl Martillo con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://youtu.be/fcFsPoJY9lg",
            "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/-VfGwgG23OM",
        "imageUrl": "https://i.ytimg.com/vi/-VfGwgG23OM/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "HIIT 1:1",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 6,
          "restBetweenExercisesSeconds": 0,
          "restBetweenRoundsSeconds": 0
        },
        "items": [
          {
            "name": "CARDIO - Bicicleta (Ritmo Fuerte)",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=T4xdxoA4UzY",
            "imageUrl": "https://i.ytimg.com/vi/T4xdxoA4UzY/mqdefault.jpg",
            "notes": "Liberación."
          },
          {
            "name": "CARDIO - Bicicleta (Ritmo Suave)",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=r6iTJGOftHY",
            "imageUrl": "https://i.ytimg.com/vi/r6iTJGOftHY/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "6 vueltas. Haz 30 s de trabajo y 30 s suaves, sin descanso adicional. Usa la misma bicicleta en los dos tramos.",
        "videoUrl": "https://www.youtube.com/watch?v=T4xdxoA4UzY",
        "imageUrl": "https://i.ytimg.com/vi/T4xdxoA4UzY/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "Torso HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Curl Scott con Barra Z",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=-Rzppjmt6ag",
        "imageUrl": "https://i.ytimg.com/vi/-Rzppjmt6ag/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Fondos en Paralelas con Peso Corporal",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "Utiliza la máquina asistida o banda elástica si lo necesitas. ",
        "videoUrl": "https://youtube.com/shorts/om9U8WY5HoY",
        "imageUrl": "https://i.ytimg.com/vi/om9U8WY5HoY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Militar Sentado con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Militar Sentado con Mancuernas",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
            "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Curl con Mancuernas Sentado en Banco Inclinado",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://youtu.be/S32a3nYiWko",
            "imageUrl": "https://i.ytimg.com/vi/S32a3nYiWko/mqdefault.jpg"
          },
          {
            "name": "Flexiones Agarre Estrecho",
            "subOrder": 3,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://youtu.be/9o2ldyYStO8",
            "imageUrl": "https://i.ytimg.com/vi/9o2ldyYStO8/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
        "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Remo Contralat Unilat con Mancuerna",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo Contralat Unilat con Mancuerna",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://youtube.com/shorts/O7PAUd4ZMB4",
            "imageUrl": "https://i.ytimg.com/vi/O7PAUd4ZMB4/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Peso Muerto Rumano con Mancuernas/KTB",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
            "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg",
            "notes": "Espalda recta en todo momento"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/O7PAUd4ZMB4",
        "imageUrl": "https://i.ytimg.com/vi/O7PAUd4ZMB4/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "HIIT 1:1",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 6,
          "restBetweenExercisesSeconds": 0,
          "restBetweenRoundsSeconds": 0
        },
        "items": [
          {
            "name": "Cardio - Remo en Máquina",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=kX7ccUa7Nwc",
            "imageUrl": "https://i.ytimg.com/vi/kX7ccUa7Nwc/mqdefault.jpg"
          },
          {
            "name": "Assault Bike",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=AqDZi0p7kN4",
            "imageUrl": "https://i.ytimg.com/vi/AqDZi0p7kN4/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "6 vueltas. Haz 30 s de trabajo y 30 s suaves, sin descanso adicional. Usa el remo en el tramo fuerte con espalda estable y la bicicleta a ritmo suave. Si no están juntas, haz ambos ritmos en bici.",
        "videoUrl": "https://www.youtube.com/watch?v=kX7ccUa7Nwc",
        "imageUrl": "https://i.ytimg.com/vi/kX7ccUa7Nwc/mqdefault.jpg"
      }
    ]
  },
  "dia4": {
    "name": "EXTRA · Peso corporal A · 30 min",
    "exercises": [
      {
        "order": 1,
        "name": "Calentamiento · 2 vueltas",
        "isSuperset": true,
        "isWarmup": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 20
        },
        "items": [
          {
            "name": "Movilidad - Activación de Cadera",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/ltzWjXiHXao",
            "imageUrl": "https://i.ytimg.com/vi/ltzWjXiHXao/mqdefault.jpg",
            "notes": "Controlar que los pies no se desplacen del sitio."
          },
          {
            "name": "Movilidad - Cintura Escapular",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/qFt3RmTDmXI",
            "imageUrl": "https://i.ytimg.com/vi/qFt3RmTDmXI/mqdefault.jpg",
            "notes": "Estabilizando el tronco con mucho control motor."
          },
          {
            "name": "Movilidad - Rodilla y Tobillo",
            "subOrder": 3,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/wdOGeCaNKS8",
            "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
            "notes": "Buscar ROM."
          }
        ],
        "notes": "2 vueltas: 30 s por ejercicio, 10 s entre ejercicios y 20 s entre vueltas. Movimiento suave y controlado. Sesión extra opcional para días sin gimnasio; no obliga a entrenar cinco días. Intensidad moderada y sin dolor. Al terminar los dos circuitos, camina suave y recupera la respiración 120 s. Duración estimada: 29-31 min.",
        "videoUrl": "https://youtu.be/ltzWjXiHXao",
        "imageUrl": "https://i.ytimg.com/vi/ltzWjXiHXao/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Circuito A · 3 vueltas",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Sentadilla con Peso Corporal",
            "subOrder": 1,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/NWes6fd1Sxs",
            "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Flexiones con Peso Corporal",
            "subOrder": 2,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
            "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg",
            "notes": "Alternativa disponible: flexiones con rodillas."
          },
          {
            "name": "Cuerpo Libre - Glute Bridge - Normal",
            "subOrder": 3,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/D04hX-R8LsA",
            "imageUrl": "https://i.ytimg.com/vi/D04hX-R8LsA/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Bird Dog",
            "subOrder": 4,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/KizkN2buzMw",
            "imageUrl": "https://i.ytimg.com/vi/KizkN2buzMw/mqdefault.jpg",
            "notes": "Alterna lados sin girar la cadera."
          }
        ],
        "notes": "3 vueltas: 40 s de trabajo, 10 s entre ejercicios y 45 s entre vueltas. Tras el último ejercicio se aplica solo el descanso entre vueltas. Deja margen, no busques el fallo; puedes parar dentro del intervalo para conservar la técnica. Sin saltos y recorrido sin molestias. Descansa 60 s antes del segundo circuito.",
        "videoUrl": "https://youtu.be/NWes6fd1Sxs",
        "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Circuito B · 3 vueltas",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Sentadilla Sumo con Peso Corporal",
            "subOrder": 1,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/gJRjDiTSPYk",
            "imageUrl": "https://i.ytimg.com/vi/gJRjDiTSPYk/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Shoulder Taps",
            "subOrder": 2,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/viyHk_K7I48",
            "imageUrl": "https://i.ytimg.com/vi/viyHk_K7I48/mqdefault.jpg",
            "notes": "Alterna las manos lentamente y evita rotar el tronco."
          },
          {
            "name": "Dead Bug",
            "subOrder": 3,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/0CteMtiMChQ",
            "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Mountain Climber",
            "subOrder": 4,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/GZWmYzClS3s",
            "imageUrl": "https://i.ytimg.com/vi/GZWmYzClS3s/mqdefault.jpg",
            "notes": "Apoya cada pie sin salto; ritmo controlado."
          }
        ],
        "notes": "3 vueltas: 40 s de trabajo, 10 s entre ejercicios y 45 s entre vueltas. Tras el último ejercicio se aplica solo el descanso entre vueltas. Deja margen, no busques el fallo; puedes parar dentro del intervalo para conservar la técnica. Sin saltos y recorrido sin molestias.",
        "videoUrl": "https://youtu.be/gJRjDiTSPYk",
        "imageUrl": "https://i.ytimg.com/vi/gJRjDiTSPYk/mqdefault.jpg"
      }
    ]
  },
  "dia5": {
    "name": "EXTRA · Peso corporal B · 30 min",
    "exercises": [
      {
        "order": 1,
        "name": "Calentamiento · 2 vueltas",
        "isSuperset": true,
        "isWarmup": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 20
        },
        "items": [
          {
            "name": "Movilidad - Cintura Pélvica",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/zoEdWDF5EiA",
            "imageUrl": "https://i.ytimg.com/vi/zoEdWDF5EiA/mqdefault.jpg",
            "notes": "Buscar control motor."
          },
          {
            "name": "Movilidad - Muñecas",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/LchMtqRxkUw",
            "imageUrl": "https://i.ytimg.com/vi/LchMtqRxkUw/mqdefault.jpg",
            "notes": "Cuidado con los apoyos."
          },
          {
            "name": "Movilidad - Activación de Escápulas",
            "subOrder": 3,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
            "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg",
            "notes": "Buscar control motor."
          }
        ],
        "notes": "2 vueltas: 30 s por ejercicio, 10 s entre ejercicios y 20 s entre vueltas. Movimiento suave y controlado. Sesión extra opcional para días sin gimnasio; no obliga a entrenar cinco días. Intensidad moderada y sin dolor. Al terminar los dos circuitos, camina suave y recupera la respiración 120 s. Duración estimada: 29-31 min.",
        "videoUrl": "https://youtu.be/zoEdWDF5EiA",
        "imageUrl": "https://i.ytimg.com/vi/zoEdWDF5EiA/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Circuito A · 3 vueltas",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Split con Peso Corporal",
            "subOrder": 1,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/BvEvluBs5ZY",
            "imageUrl": "https://i.ytimg.com/vi/BvEvluBs5ZY/mqdefault.jpg",
            "notes": "Alterna los lados de manera controlada. Acorta el recorrido si lo necesitas."
          },
          {
            "name": "Flexiones Agarre Estrecho de Rodillas",
            "subOrder": 2,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/xlYUV9xY-lg",
            "imageUrl": "https://i.ytimg.com/vi/xlYUV9xY-lg/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Abducción de Glúteo Unilat en el Suelo",
            "subOrder": 3,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/TY5nZehvOhU?si=c3yMrpjxVKgMh7jG",
            "imageUrl": "https://i.ytimg.com/vi/TY5nZehvOhU/mqdefault.jpg",
            "notes": "Cambia de lado al llegar a 20 segundos."
          },
          {
            "name": "Plancha - Lateral de Rodillas",
            "subOrder": 4,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/pIf682Ral3A",
            "imageUrl": "https://i.ytimg.com/vi/pIf682Ral3A/mqdefault.jpg",
            "notes": "Cambia de lado al llegar a 20 segundos. Puedes hacer pausas breves dentro del intervalo."
          }
        ],
        "notes": "3 vueltas: 40 s de trabajo, 10 s entre ejercicios y 45 s entre vueltas. Tras el último ejercicio se aplica solo el descanso entre vueltas. Deja margen, no busques el fallo; puedes parar dentro del intervalo para conservar la técnica. Sin saltos y recorrido sin molestias. Descansa 60 s antes del segundo circuito.",
        "videoUrl": "https://youtu.be/BvEvluBs5ZY",
        "imageUrl": "https://i.ytimg.com/vi/BvEvluBs5ZY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Circuito B · 3 vueltas",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 10,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Sentadilla Lateral",
            "subOrder": 1,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/RkmdE5WBOy4",
            "imageUrl": "https://i.ytimg.com/vi/RkmdE5WBOy4/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Cuerpo Libre - Glute Bridge - Frog Pump",
            "subOrder": 2,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/7F_EW3QM_Zo",
            "imageUrl": "https://i.ytimg.com/vi/7F_EW3QM_Zo/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Crunch - Modificado McGuill",
            "subOrder": 3,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/-SCPkGTv6Cg",
            "imageUrl": "https://i.ytimg.com/vi/-SCPkGTv6Cg/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Shoulder Tap (Hold)",
            "subOrder": 4,
            "sets": 1,
            "reps": "40s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/XbpPZNgcvxE",
            "imageUrl": "https://i.ytimg.com/vi/XbpPZNgcvxE/mqdefault.jpg",
            "notes": "Alterna los apoyos a mitad del intervalo; conserva el tronco estable."
          }
        ],
        "notes": "3 vueltas: 40 s de trabajo, 10 s entre ejercicios y 45 s entre vueltas. Tras el último ejercicio se aplica solo el descanso entre vueltas. Deja margen, no busques el fallo; puedes parar dentro del intervalo para conservar la técnica. Sin saltos y recorrido sin molestias.",
        "videoUrl": "https://youtu.be/RkmdE5WBOy4",
        "imageUrl": "https://i.ytimg.com/vi/RkmdE5WBOy4/mqdefault.jpg"
      }
    ]
  }
};

const exerciseAlternatives = {
  "Press Militar en Multipower": [
    {
      "name": "Press Militar en Máquina",
      "videoUrl": "https://www.youtube.com/shorts/48CmkF61E7M",
      "imageUrl": "https://i.ytimg.com/vi/48CmkF61E7M/mqdefault.jpg",
      "notes": "Ajusta el asiento y mantén la espalda apoyada. Empuja por encima de la cabeza con control, sin compensar arqueando la zona lumbar."
    }
  ],
  "Curl Femoral Tumbado en Máquina": [
    {
      "name": "Curl Femoral Sentado en Máquina",
      "videoUrl": "https://www.youtube.com/shorts/2fXW4I08ov4",
      "imageUrl": "https://i.ytimg.com/vi/2fXW4I08ov4/mqdefault.jpg",
      "notes": ""
    }
  ],
  "Curl Scott con Barra Z": [
    {
      "name": "Curl Araña con Barra Z",
      "videoUrl": "https://www.youtube.com/shorts/ZGa2E8bi9Eg",
      "imageUrl": "https://i.ytimg.com/vi/ZGa2E8bi9Eg/mqdefault.jpg",
      "notes": ""
    }
  ]
};
