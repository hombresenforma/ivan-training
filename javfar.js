// Titulo: P4_3D_APTOR_HIIT_1
// Notas de catálogo: Estructura con pocos ejercicios y un HIIT 1:2 al final.
// Adaptación Javi 07/12/2026: militar en máquina y remo T como dos sustituciones por máquinas; mantiene pesos libres. Sin TRX, saltos ni carrera; split estático y remo Seal con apoyo. Conserva series, descansos y bloques de P4 V1. Los rangos 8–10 se muestran como 10 según norma.
// Si aparece dolor o el brazo obliga a compensar, reduce carga y avisa al coach. Haz cinco minutos de calentamiento general y aproximaciones antes del primer bloque cargado.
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
        "notes": "MÁXIMAS REPETICIONES (AL FALLO)",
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
            "name": "Split Unilateral con Mancuernas/KTB",
            "subOrder": 2,
            "sets": 3,
            "reps": "24",
            "notes": "Sin desplazamiento. Completa ambos lados con el objetivo total de la plantilla.",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/o8-Oc19pGn8",
            "imageUrl": "https://i.ytimg.com/vi/o8-Oc19pGn8/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/FK5XU_gaxAE",
        "imageUrl": "https://i.ytimg.com/vi/FK5XU_gaxAE/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Militar en Máquina",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Militar en Máquina",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/48CmkF61E7M",
            "imageUrl": "https://i.ytimg.com/vi/48CmkF61E7M/mqdefault.jpg",
            "notes": "Ajusta el asiento y mantén la espalda apoyada. Empuja por encima de la cabeza con control, sin compensar arqueando la zona lumbar. Usa una carga que permita empujar sin compensar con un brazo."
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
        "videoUrl": "https://www.youtube.com/shorts/48CmkF61E7M",
        "imageUrl": "https://i.ytimg.com/vi/48CmkF61E7M/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "HIIT 1:2",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 60,
          "restBetweenRoundsSeconds": 60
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
            "notes": "Liberación. Sin impacto. Conserva los intervalos de P4."
          },
          {
            "name": "CARDIO - Bicicleta (Ritmo Suave)",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=r6iTJGOftHY",
            "imageUrl": "https://i.ytimg.com/vi/r6iTJGOftHY/mqdefault.jpg",
            "notes": "Recuperación suave y sin impacto."
          }
        ],
        "notes": "Haz el descanso a ritmo suave, pero no pares.",
        "videoUrl": "https://youtu.be/KKvRtNn904g",
        "imageUrl": "https://i.ytimg.com/vi/KKvRtNn904g/mqdefault.jpg"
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
        "notes": "Pon el 50% de tu peso corporal y haz las máximas repeticiones.",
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
            "name": "Sentadilla con Peso Corporal",
            "subOrder": 2,
            "sets": 3,
            "reps": "15",
            "rest": "90s",
            "videoUrl": "https://youtu.be/NWes6fd1Sxs",
            "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg",
            "notes": "Sin salto, con recorrido cómodo para la rodilla."
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Remo en Máquina T Agarre Estrecho",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo en Máquina T Agarre Estrecho",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://youtube.com/shorts/_XOaMY5NumY",
            "imageUrl": "https://i.ytimg.com/vi/_XOaMY5NumY/mqdefault.jpg",
            "notes": "Conserva apoyo y recorrido; no tires con un lado antes que el otro."
          },
          {
            "name": "Remo Seal con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
            "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
            "notes": "Trata de despegar el pecho al final del movimiento Pecho apoyado; evita la carga en plancha sobre los brazos."
          }
        ],
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/_XOaMY5NumY",
        "imageUrl": "https://i.ytimg.com/vi/_XOaMY5NumY/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "HIIT 1:2",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 60,
          "restBetweenRoundsSeconds": 60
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
        "notes": "Haz el descanso a ritmo suave, pero no pares.",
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
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=-Rzppjmt6ag",
        "imageUrl": "https://i.ytimg.com/vi/-Rzppjmt6ag/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Fondos en Paralelas con Peso Corporal",
        "sets": 3,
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
        "name": "HIIT 1:2",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 60,
          "restBetweenRoundsSeconds": 60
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
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=kX7ccUa7Nwc",
        "imageUrl": "https://i.ytimg.com/vi/kX7ccUa7Nwc/mqdefault.jpg"
      }
    ]
  }
};

const exerciseAlternatives = {
  "Curl Scott con Barra Z": [
    {
      "name": "Curl Araña con Barra Z",
      "videoUrl": "https://www.youtube.com/shorts/ZGa2E8bi9Eg",
      "imageUrl": "https://i.ytimg.com/vi/ZGa2E8bi9Eg/mqdefault.jpg",
      "notes": ""
    }
  ],
  "Press Militar en Máquina": [
    {
      "name": "Press Militar Sentado con Mancuernas",
      "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
      "notes": "",
      "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg",
      "categories": [
        "HOME"
      ]
    }
  ]
};
