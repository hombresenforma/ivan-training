// Titulo: P5_3D_TPFB_1
// Notas de catálogo: Trabajo equilibrado con circuitos. Tres días: torso, pierna y fullbody. Gimnasio completo.
// Adaptación Javi 21/12/2026: sin TRX y sin saltos; australianas con pies en suelo, movilidad de rodilla/tobillo y sentadilla sin salto. Devil press y mountain climbers por pasos, sin fase de salto. Series, descansos, circuitos e intervalos originales conservados; rangos convertidos a su límite superior según norma de objetivos. Alternativas estables para press con mancuernas y martillo sentado; identificar todavía el ejercicio de las caídas, sin darlo por resuelto.
const workoutData = {
  "dia1": {
    "name": "Tren superior",
    "exercises": [
      {
        "order": 1,
        "name": "Dominadas Australianas con Pies en el Suelo",
        "isSuperset": true,
        "items": [
          {
            "name": "Dominadas Australianas con Pies en el Suelo",
            "subOrder": 1,
            "sets": 1,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=-GFyrw9BJVk",
            "imageUrl": "https://i.ytimg.com/vi/-GFyrw9BJVk/mqdefault.jpg",
            "notes": "Intenta que la espalda esté lo más vertical posible (Sin avanzar la cadera)."
          },
          {
            "name": "Flexiones con Peso Corporal",
            "subOrder": 2,
            "sets": 1,
            "reps": "15",
            "rest": "30s",
            "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
            "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=-GFyrw9BJVk",
        "imageUrl": "https://i.ytimg.com/vi/-GFyrw9BJVk/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Dominadas Supinas Asistidas en Máquina",
        "sets": 3,
        "reps": "10",
        "rest": "60s",
        "notes": "-Mantener retracción escapular, extensión completa de los codos",
        "videoUrl": "https://www.youtube.com/shorts/E9DT2pv7Rp0",
        "imageUrl": "https://i.ytimg.com/vi/E9DT2pv7Rp0/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Remo Gironda en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/11xkWdyYWus",
        "imageUrl": "https://i.ytimg.com/vi/11xkWdyYWus/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Press Banca con Mancuernas",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": " Banco estable y pies bien apoyados. Si es el ejercicio de las caídas o no te sientes seguro, no lo repitas: usa la alternativa sin ese apoyo y avisa al coach.",
        "videoUrl": "https://youtu.be/hXCJC2Apcdg",
        "imageUrl": "https://i.ytimg.com/vi/hXCJC2Apcdg/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Press Militar Unilat de Pie con Mancuerna/KTB",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
        "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Ejercicio por tiempo",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 0,
          "restBetweenRoundsSeconds": 60
        },
        "items": [
          {
            "name": "Flexiones + Mountain Climbers",
            "subOrder": 1,
            "sets": 1,
            "reps": "45s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/1wdJ5RSUCBE",
            "imageUrl": "https://i.ytimg.com/vi/1wdJ5RSUCBE/mqdefault.jpg",
            "notes": " Pies por pasos, sin saltar; controla los apoyos y evita buscar velocidad."
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/1wdJ5RSUCBE",
        "imageUrl": "https://i.ytimg.com/vi/1wdJ5RSUCBE/mqdefault.jpg"
      },
      {
        "order": 7,
        "name": "EMOM",
        "isSuperset": true,
        "isEMOM": true,
        "emomDetails": {
          "totalIntervals": 3,
          "workIntervalSeconds": 60
        },
        "items": [
          {
            "name": "Curl con Barra Recta",
            "subOrder": 1,
            "sets": 1,
            "reps": "15",
            "isEMOMItem": true,
            "videoUrl": "https://youtu.be/0TjnWWqQfUw",
            "imageUrl": "https://i.ytimg.com/vi/0TjnWWqQfUw/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Crunch - Normal",
            "subOrder": 2,
            "sets": 1,
            "reps": "15",
            "isEMOMItem": true,
            "videoUrl": "https://youtu.be/wNqGgCjBVaE",
            "imageUrl": "https://i.ytimg.com/vi/wNqGgCjBVaE/mqdefault.jpg",
            "notes": "Mantén la Lumbar pegada al suelo"
          }
        ],
        "notes": " EMOM de 3 intervalos de 60 segundos: alterna los dos ejercicios al inicio de cada minuto (primero, segundo, primero). Duración total 180s; no son tres vueltas completas.",
        "videoUrl": "https://youtu.be/0TjnWWqQfUw",
        "imageUrl": "https://i.ytimg.com/vi/0TjnWWqQfUw/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "Tren inferior",
    "exercises": [
      {
        "order": 1,
        "name": "Movilidad - Rodilla y Tobillo",
        "isSuperset": true,
        "items": [
          {
            "name": "Movilidad - Rodilla y Tobillo",
            "subOrder": 1,
            "sets": 2,
            "reps": "15",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/wdOGeCaNKS8",
            "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
            "notes": "Buscar ROM."
          },
          {
            "name": "Sentadilla con Peso Corporal",
            "subOrder": 2,
            "sets": 2,
            "reps": "15",
            "rest": "30s",
            "videoUrl": "https://youtu.be/NWes6fd1Sxs",
            "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/wdOGeCaNKS8",
        "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Prensa Inclinada en Máquina de Discos",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/je1QdJdvAN0",
        "imageUrl": "https://i.ytimg.com/vi/je1QdJdvAN0/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Kettlebell - Swing con Sentadilla",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/MUJ2UiP5gjc",
        "imageUrl": "https://i.ytimg.com/vi/MUJ2UiP5gjc/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Zancadas Caminando con Mancuernas/KTB",
        "sets": 3,
        "reps": "20",
        "rest": "60s",
        "notes": "Zancadas cortas como en el vídeo para priorizar trabajo de cuádriceps. Talón del pie delantero a la altura de la rodilla trasera.",
        "videoUrl": "https://youtu.be/7tRy9X0ibnk",
        "imageUrl": "https://i.ytimg.com/vi/7tRy9X0ibnk/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Curl Femoral Sentado en Máquina",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/2fXW4I08ov4",
        "imageUrl": "https://i.ytimg.com/vi/2fXW4I08ov4/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "EMOM",
        "isSuperset": true,
        "isEMOM": true,
        "emomDetails": {
          "totalIntervals": 3,
          "workIntervalSeconds": 60
        },
        "items": [
          {
            "name": "Hip Thrust con Banda Elástica",
            "subOrder": 1,
            "sets": 1,
            "reps": "15",
            "isEMOMItem": true,
            "videoUrl": "https://www.youtube.com/shorts/ewSrH2uFits",
            "imageUrl": "https://i.ytimg.com/vi/ewSrH2uFits/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Crunch Bicicleta Alterno",
            "subOrder": 2,
            "sets": 1,
            "reps": "20",
            "isEMOMItem": true,
            "videoUrl": "https://www.youtube.com/shorts/nUIfDzuMR00",
            "imageUrl": "https://i.ytimg.com/vi/nUIfDzuMR00/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": " EMOM de 3 intervalos de 60 segundos: alterna los dos ejercicios al inicio de cada minuto (primero, segundo, primero). Duración total 180s; no son tres vueltas completas.",
        "videoUrl": "https://www.youtube.com/shorts/ewSrH2uFits",
        "imageUrl": "https://i.ytimg.com/vi/ewSrH2uFits/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "Fullbody",
    "exercises": [
      {
        "order": 1,
        "name": "Worm",
        "isSuperset": true,
        "items": [
          {
            "name": "Worm",
            "subOrder": 1,
            "sets": 2,
            "reps": "5",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/watch?v=irBHRDg7ZHU",
            "imageUrl": "https://i.ytimg.com/vi/irBHRDg7ZHU/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Face Pull con KTB",
            "subOrder": 2,
            "sets": 2,
            "reps": "10",
            "rest": "30s",
            "videoUrl": "https://www.youtube.com/shorts/RIS2s-UkKOk",
            "imageUrl": "https://i.ytimg.com/vi/RIS2s-UkKOk/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=irBHRDg7ZHU",
        "imageUrl": "https://i.ytimg.com/vi/irBHRDg7ZHU/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Devil Press + Thruster con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Devil Press + Thruster con Mancuernas",
            "subOrder": 1,
            "sets": 3,
            "reps": "6",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/njS9V-rVeTY",
            "imageUrl": "https://i.ytimg.com/vi/njS9V-rVeTY/mqdefault.jpg",
            "notes": " Sin salto: lleva los pies atrás y adelante mediante pasos, con mancuernas ligeras y apoyo estable."
          },
          {
            "name": "Flexiones Tempo 1:1",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "notes": "En caso de no llegar a las repeticiones pautadas, se pueden hacer con rodilla",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/-9Md7Htla-o",
            "imageUrl": "https://i.ytimg.com/vi/-9Md7Htla-o/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/njS9V-rVeTY",
        "imageUrl": "https://i.ytimg.com/vi/njS9V-rVeTY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Kettlebell - Soft Swing",
        "isSuperset": true,
        "items": [
          {
            "name": "Kettlebell - Soft Swing",
            "subOrder": 1,
            "sets": 3,
            "reps": "15",
            "isSupersetStart": true,
            "videoUrl": "https://youtube.com/shorts/-i4ReGBb26g",
            "imageUrl": "https://i.ytimg.com/vi/-i4ReGBb26g/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Plancha - Lateral",
            "subOrder": 2,
            "sets": 3,
            "reps": "20s",
            "videoUrl": "https://youtu.be/IBlAMf7LYvI",
            "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Plancha - Normal",
            "subOrder": 3,
            "sets": 3,
            "reps": "20s",
            "rest": "90s",
            "videoUrl": "https://youtu.be/DQ4wYExQRJo",
            "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg",
            "notes": "Mantener espalda recta y glúteo apretado (retroversión de cadera)"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/-i4ReGBb26g",
        "imageUrl": "https://i.ytimg.com/vi/-i4ReGBb26g/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Remo con Barra",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo con Barra",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/MjnZ52mZgT0",
            "imageUrl": "https://i.ytimg.com/vi/MjnZ52mZgT0/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Curl Martillo Alterno Sentado con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "notes": "En caso de no tener el banco cerca lo puedes hacer de pie Banco estable y pies bien apoyados. Si es el ejercicio de las caídas o no te sientes seguro, no lo repitas: usa la alternativa sin ese apoyo y avisa al coach.",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/1cRT5C0klJc",
            "imageUrl": "https://i.ytimg.com/vi/1cRT5C0klJc/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/MjnZ52mZgT0",
        "imageUrl": "https://i.ytimg.com/vi/MjnZ52mZgT0/mqdefault.jpg"
      },
      {
        "order": 5,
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
            "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Plancha - Cambios de apoyo",
            "subOrder": 2,
            "sets": 3,
            "reps": "10",
            "rest": "90s",
            "videoUrl": "https://youtu.be/Yg74EfwLBQY",
            "imageUrl": "https://i.ytimg.com/vi/Yg74EfwLBQY/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
      }
    ]
  }
};

const exerciseAlternatives = {
  "Dominadas Supinas Asistidas en Máquina": [
    {
      "name": "Jalón al Pecho Supino en Polea",
      "videoUrl": "https://youtu.be/rimdRzyIJkA",
      "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg",
      "notes": ""
    }
  ],
  "Press Banca con Mancuernas": [
    {
      "name": "Press Banca en Máquina",
      "videoUrl": "https://www.youtube.com/watch?v=lw4uUkBl_HE",
      "imageUrl": "https://i.ytimg.com/vi/lw4uUkBl_HE/mqdefault.jpg",
      "notes": "Ajusta el asiento para que las empuñaduras queden a la altura del pecho. Mantén la espalda apoyada y las muñecas alineadas; empuja y vuelve con control, sin rebotes. Alternativa estable si el ejercicio principal es el que produjo las caídas; conserva series y objetivo y ajusta la carga."
    }
  ],
  "Curl Martillo Alterno Sentado con Mancuernas": [
    {
      "name": "Curl Martillo con Cuerda en Polea Baja",
      "videoUrl": "https://www.youtube.com/shorts/fSTgTQr1WCk",
      "imageUrl": "https://i.ytimg.com/vi/fSTgTQr1WCk/mqdefault.jpg",
      "notes": "Alternativa estable si el ejercicio principal es el que produjo las caídas; conserva series y objetivo y ajusta la carga."
    }
  ]
};
