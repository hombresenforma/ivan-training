// Titulo: P3_3D_APFB_INOUT_2_HOME_MULTIESTACION
// Notas: V2: principales indicados con 4 series a 8, 8, 10, 12; circuitos de cinco vueltas.
// Adaptación Raúl 04/12/2026: multiestación con poleas alta y baja, dominadas, multipower, mancuernas y banco reclinable. Separados press militar/laterales y remo unilateral/remo renegado; 90 s entre series. Se mantienen los otros bloques de superserie y sus 90 s. Circuitos finales controlados sin saltos para limitar la acumulación de trabajo de rodilla; se conserva el trabajo de fuerza de pierna. No acumular automáticamente todos los ejercicios de pierna en otra sesión.

const workoutData = {
  "dia1": {
    "name": "Anterior IN-OUT",
    "exercises": [
      {
        "order": 1,
        "name": "Press Banca Inclinado en Multipower",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/3GS7EjN7KSk",
        "imageUrl": "https://i.ytimg.com/vi/3GS7EjN7KSk/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Zancada Trasera Alterna con Mancuernas/KTB",
        "sets": 3,
        "reps": "16",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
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
        "order": 5,
        "name": "Press Banca en Multipower",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Banca en Multipower",
            "subOrder": 1,
            "sets": 3,
            "reps": "15, 12, 10",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/w-5ovE5O5iU",
            "imageUrl": "https://i.ytimg.com/vi/w-5ovE5O5iU/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Fondos de Tríceps con Pies Elevados",
            "subOrder": 2,
            "sets": 3,
            "reps": "15, 12, 10",
            "rest": "90s",
            "videoUrl": "https://youtube.com/shorts/FBttBh-aiVs",
            "imageUrl": "https://i.ytimg.com/vi/FBttBh-aiVs/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/w-5ovE5O5iU",
        "imageUrl": "https://i.ytimg.com/vi/w-5ovE5O5iU/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 5,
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
        "notes": "5 vueltas. Sin saltos ni trabajo explosivo de rodilla.",
        "videoUrl": "https://youtu.be/DQ4wYExQRJo",
        "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "Posterior IN-OUT",
    "exercises": [
      {
        "order": 1,
        "name": "Jalón al Pecho Supino en Polea",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/rimdRzyIJkA",
        "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Peso Muerto Rumano con Mancuernas/KTB",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "90s",
        "notes": "Espalda recta en todo momento",
        "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
        "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg"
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
        "name": "Remo Renegade Alterno con Mancuernas",
        "sets": 3,
        "reps": "16",
        "rest": "90s",
        "videoUrl": "https://www.youtube.com/watch?v=FjwFzYXSK70",
        "imageUrl": "https://i.ytimg.com/vi/FjwFzYXSK70/mqdefault.jpg",
        "notes": "Mantén la cadera sin que se mueva ni rote Realizar todas las series de este ejercicio antes de pasar al siguiente.",
        "order": 4
      },
      {
        "order": 5,
        "name": "Face Pull al Cuello en Polea Alta",
        "isSuperset": true,
        "items": [
          {
            "name": "Face Pull al Cuello en Polea Alta",
            "subOrder": 1,
            "sets": 3,
            "reps": "15, 12, 10",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
            "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
            "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte."
          },
          {
            "name": "Curl Martillo con Cuerda en Polea Baja",
            "subOrder": 2,
            "sets": 3,
            "reps": "15, 12, 10",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/fSTgTQr1WCk",
            "imageUrl": "https://i.ytimg.com/vi/fSTgTQr1WCk/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte.",
        "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
        "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 5,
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
        "notes": "5 vueltas. Sin saltos ni trabajo explosivo de rodilla.",
        "videoUrl": "https://youtu.be/0CteMtiMChQ",
        "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "Fullbody IN-OUT",
    "exercises": [
      {
        "order": 1,
        "name": "Curl con Mancuernas de Pie",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/8STuQuoDMR0",
        "imageUrl": "https://i.ytimg.com/vi/8STuQuoDMR0/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Press Cerrado en Banco Inclinado con Mancuernas",
        "sets": 4,
        "reps": "8, 8, 10, 12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/tdh7LSxUj1s",
        "imageUrl": "https://i.ytimg.com/vi/tdh7LSxUj1s/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Sentadilla Trasera en Multipower",
        "sets": 3,
        "reps": "8",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/la-dqygoIuk",
        "imageUrl": "https://i.ytimg.com/vi/la-dqygoIuk/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Curl Martillo con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Curl Martillo con Mancuernas",
            "subOrder": 1,
            "sets": 3,
            "reps": "15, 12, 10",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/fcFsPoJY9lg",
            "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Extensión Tríceps Trasnuca Unilateral con Mancuerna",
            "subOrder": 2,
            "sets": 3,
            "reps": "15, 12, 10",
            "rest": "90s",
            "videoUrl": "https://youtu.be/jGTquNttoRU",
            "imageUrl": "https://i.ytimg.com/vi/jGTquNttoRU/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/fcFsPoJY9lg",
        "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Circuito final controlado",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 5,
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
            "name": "Cuerpo Libre - Glute Bridge - Normal",
            "subOrder": 2,
            "sets": 1,
            "reps": "30s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/D04hX-R8LsA",
            "imageUrl": "https://i.ytimg.com/vi/D04hX-R8LsA/mqdefault.jpg",
            "notes": "Controlado, sin saltos. En ejercicios alternos reparte el tiempo entre lados."
          }
        ],
        "notes": "5 vueltas. Sin saltos ni trabajo explosivo de rodilla.",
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
  ],
  "Remo Unilat con Mancuerna/KTB (Explicado)": [
    {
      "name": "Remo Gironda en Polea",
      "videoUrl": "https://youtube.com/shorts/11xkWdyYWus",
      "imageUrl": "https://i.ytimg.com/vi/11xkWdyYWus/mqdefault.jpg",
      "notes": ""
    }
  ],
  "Sentadilla Trasera en Multipower": [
    {
      "name": "Sentadilla Goblet con Mancuerna/KTB (ExPLICADO)",
      "videoUrl": "https://www.youtube.com/shorts/tNu9bm3geqY",
      "imageUrl": "https://i.ytimg.com/vi/tNu9bm3geqY/mqdefault.jpg",
      "notes": ""
    }
  ]
};
