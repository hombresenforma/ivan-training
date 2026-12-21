// Titulo: P3_3D_APFB_INOUT_2_HOME_MULTIESTACION
// Notas: Adaptación Raúl 21/12/2026: 3 días de torso empuje/tracción/completo. Material: multiestación de UNA polea alta o baja, dominadas, multipower, mancuernas, banco reclinable. Monopolea: todos los ejercicios de polea individuales, sin ocupar dos estaciones. Principales 120s; más fuerza de torso y variedad. Circuitos 3 vueltas de torso/abdomen. Pierna: solo 2x12 puente de glúteo suave opcional según recuperación; no añadir pliometría, saltos, carrera, sentadillas, zancadas ni rumano a nuestra rutina. Trabajo externo de rodilla lunes/miércoles/viernes; ordenar nuestras sesiones martes/jueves/fin de semana según recuperación.
const workoutData = {
  "dia1": {
    "name": "Torso empuje",
    "exercises": [
      {
        "order": 1,
        "name": "Press Banca Inclinado en Multipower",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "120s",
        "notes": "Progresar carga con técnica y 1–2 reps en recámara.",
        "videoUrl": "https://youtu.be/3GS7EjN7KSk",
        "imageUrl": "https://i.ytimg.com/vi/3GS7EjN7KSk/mqdefault.jpg"
      },
      {
        "name": "Aperturas en Banco Inclinado con Mancuernas",
        "sets": 3,
        "reps": "12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/Lx8d28YlcbQ",
        "imageUrl": "https://i.ytimg.com/vi/Lx8d28YlcbQ/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Press Militar Sentado con Mancuernas",
        "sets": 3,
        "reps": "10",
        "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
        "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg",
        "notes": "Realizar todas las series de este ejercicio antes de pasar al siguiente.",
        "rest": "90s",
        "order": 3
      },
      {
        "name": "Elevaciones Laterales con Mancuernas",
        "sets": 3,
        "reps": "15",
        "rest": "90s",
        "videoUrl": "https://youtu.be/rhmW_fhB4cs",
        "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg",
        "notes": "Realizar todas las series de este ejercicio antes de pasar al siguiente.",
        "order": 4
      },
      {
        "name": "Press Banca en Multipower",
        "sets": 3,
        "reps": "15, 12, 10",
        "videoUrl": "https://youtu.be/w-5ovE5O5iU",
        "imageUrl": "https://i.ytimg.com/vi/w-5ovE5O5iU/mqdefault.jpg",
        "notes": "Termina todas las series antes del siguiente ejercicio.",
        "rest": "90s",
        "order": 5
      },
      {
        "name": "Fondos de Tríceps con Pies Elevados",
        "sets": 3,
        "reps": "15, 12, 10",
        "rest": "90s",
        "videoUrl": "https://youtube.com/shorts/FBttBh-aiVs",
        "imageUrl": "https://i.ytimg.com/vi/FBttBh-aiVs/mqdefault.jpg",
        "notes": "Termina todas las series antes del siguiente ejercicio.",
        "order": 6
      },
      {
        "name": "Extensión de Tríceps en Polea con Cuerda",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/Eqi6CSuPbUQ",
        "imageUrl": "https://i.ytimg.com/vi/Eqi6CSuPbUQ/mqdefault.jpg",
        "order": 7
      },
      {
        "order": 8,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 30,
          "restBetweenRoundsSeconds": 30
        },
        "items": [
          {
            "name": "Plancha - Normal",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/DQ4wYExQRJo",
            "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg",
            "notes": "Mantener espalda recta y glúteo apretado (retroversión de cadera) Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados."
          },
          {
            "name": "Bird Dog",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "notes": "Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados.",
            "videoUrl": "https://youtu.be/KizkN2buzMw",
            "imageUrl": "https://i.ytimg.com/vi/KizkN2buzMw/mqdefault.jpg"
          }
        ],
        "notes": "3 vueltas controladas. Solo torso y abdomen, sin saltos. En la única polea, un ejercicio cada vez.",
        "videoUrl": "https://youtu.be/DQ4wYExQRJo",
        "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "Torso tracción",
    "exercises": [
      {
        "order": 1,
        "name": "Jalón al Pecho Supino en Polea",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "120s",
        "notes": "Progresar carga con técnica y 1–2 reps en recámara.",
        "videoUrl": "https://youtu.be/rimdRzyIJkA",
        "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg"
      },
      {
        "name": "Remo Gironda en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/11xkWdyYWus",
        "imageUrl": "https://i.ytimg.com/vi/11xkWdyYWus/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
        "sets": 3,
        "reps": "10",
        "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
        "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg",
        "notes": "Realizar todas las series de este ejercicio antes de pasar al siguiente.",
        "rest": "90s",
        "order": 3
      },
      {
        "name": "Pull Over en Polea Alta",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/zWGbrVxoUpk",
        "imageUrl": "https://i.ytimg.com/vi/zWGbrVxoUpk/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Face Pull al Cuello en Polea Alta",
        "sets": 3,
        "reps": "15, 12, 10",
        "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
        "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
        "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte. Termina todas las series antes del siguiente ejercicio.",
        "rest": "90s",
        "order": 5
      },
      {
        "name": "Curl Martillo con Cuerda en Polea Baja",
        "sets": 3,
        "reps": "15, 12, 10",
        "rest": "90s",
        "videoUrl": "https://www.youtube.com/shorts/fSTgTQr1WCk",
        "imageUrl": "https://i.ytimg.com/vi/fSTgTQr1WCk/mqdefault.jpg",
        "notes": "Termina todas las series antes del siguiente ejercicio.",
        "order": 6
      },
      {
        "name": "Curl con Mancuernas Sentado en Banco Inclinado",
        "sets": 3,
        "reps": "10",
        "rest": "75s",
        "notes": "",
        "videoUrl": "https://youtu.be/S32a3nYiWko",
        "imageUrl": "https://i.ytimg.com/vi/S32a3nYiWko/mqdefault.jpg",
        "order": 7
      },
      {
        "order": 8,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 30,
          "restBetweenRoundsSeconds": 30
        },
        "items": [
          {
            "name": "Dead Bug",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "notes": "Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados.",
            "videoUrl": "https://youtu.be/0CteMtiMChQ",
            "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg"
          },
          {
            "name": "Pájaros con Mancuernas",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/EMrOS6P90lM",
            "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg",
            "notes": "Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados."
          }
        ],
        "notes": "3 vueltas controladas. Solo torso y abdomen, sin saltos. En la única polea, un ejercicio cada vez.",
        "videoUrl": "https://youtu.be/0CteMtiMChQ",
        "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "Torso completo",
    "exercises": [
      {
        "order": 1,
        "name": "Curl con Mancuernas de Pie",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "120s",
        "notes": "",
        "videoUrl": "https://youtu.be/8STuQuoDMR0",
        "imageUrl": "https://i.ytimg.com/vi/8STuQuoDMR0/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Press Cerrado en Banco Inclinado con Mancuernas",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "120s",
        "notes": "",
        "videoUrl": "https://youtu.be/tdh7LSxUj1s",
        "imageUrl": "https://i.ytimg.com/vi/tdh7LSxUj1s/mqdefault.jpg"
      },
      {
        "name": "Remo Seal con Mancuernas",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "Trata de despegar el pecho al final del movimiento",
        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Curl Martillo con Mancuernas",
        "sets": 3,
        "reps": "15, 12, 10",
        "videoUrl": "https://youtu.be/fcFsPoJY9lg",
        "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg",
        "notes": "Termina todas las series antes del siguiente ejercicio.",
        "rest": "90s",
        "order": 4
      },
      {
        "name": "Extensión Tríceps Trasnuca Unilateral con Mancuerna",
        "sets": 3,
        "reps": "15, 12, 10",
        "rest": "90s",
        "videoUrl": "https://youtu.be/jGTquNttoRU",
        "imageUrl": "https://i.ytimg.com/vi/jGTquNttoRU/mqdefault.jpg",
        "notes": "Termina todas las series antes del siguiente ejercicio.",
        "order": 5
      },
      {
        "name": "Elevaciones Laterales en Polea",
        "sets": 3,
        "reps": "15",
        "rest": "75s",
        "notes": "",
        "videoUrl": "https://youtu.be/UxII1sPTa9U",
        "imageUrl": "https://i.ytimg.com/vi/UxII1sPTa9U/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Cuerpo Libre - Glute Bridge - Normal",
        "sets": 2,
        "reps": "12",
        "rest": "60s",
        "notes": "ACCESORIO OPCIONAL: muy suave, RIR 4 o más. Omitir si la carga externa de rodilla o la recuperación no lo permiten; no sustituye ni modifica la pauta externa.",
        "videoUrl": "https://youtu.be/D04hX-R8LsA",
        "imageUrl": "https://i.ytimg.com/vi/D04hX-R8LsA/mqdefault.jpg",
        "order": 7
      },
      {
        "order": 8,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 3,
          "restBetweenExercisesSeconds": 30,
          "restBetweenRoundsSeconds": 30
        },
        "items": [
          {
            "name": "Plancha - Lateral",
            "subOrder": 1,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "notes": "Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados.",
            "videoUrl": "https://youtu.be/IBlAMf7LYvI",
            "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg"
          },
          {
            "name": "Crunch - V Agrupado",
            "sets": 1,
            "reps": "30s",
            "notes": "Controlado, sin saltos.",
            "videoUrl": "https://youtu.be/bS10OysdlLg",
            "imageUrl": "https://i.ytimg.com/vi/bS10OysdlLg/mqdefault.jpg",
            "subOrder": 2,
            "isCircuitItem": true
          }
        ],
        "notes": "3 vueltas controladas. Solo torso y abdomen, sin saltos. En la única polea, un ejercicio cada vez.",
        "videoUrl": "https://youtu.be/IBlAMf7LYvI",
        "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg"
      }
    ]
  }
};
const exerciseAlternatives = {
  "Press Banca Inclinado en Multipower": [
    {
      "name": "Press Inclinado con Mancuernas",
      "videoUrl": "https://youtu.be/ZE4M73kXB5A",
      "imageUrl": "https://i.ytimg.com/vi/ZE4M73kXB5A/mqdefault.jpg",
      "notes": ""
    }
  ],
  "Jalón al Pecho Supino en Polea": [
    {
      "name": "Jalón al Pecho en Polea",
      "videoUrl": "https://youtu.be/GYIhmy1P4vY",
      "imageUrl": "https://i.ytimg.com/vi/GYIhmy1P4vY/mqdefault.jpg",
      "notes": ""
    }
  ]
};
