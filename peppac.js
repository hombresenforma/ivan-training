// Titulo: P4_3D_APTOR_HIIT_2_HOME_PEPE
// Programa base: P4_3D_APTOR_HIIT_2 (HOME).
// Notas: Básicos a 3 series al fallo técnico; HIIT añade 15 s de trabajo y un segundo ejercicio; Torso incorpora thruster al fallo con 10 kg por brazo y superseries de brazos.
// Adaptación 10/12/2026: mancuernas, banco y peso corporal; sin TRX, bandas ni saltos. Se conservan series, repeticiones y pausas reales del código HOME. HIIT real 60s/45s, 4/4/2 vueltas (el encabezado original 1:1 no coincide con sus tiempos).
const workoutData = {
  "dia1": {
    "name": "Anterior HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Flexiones con Peso Corporal",
        "sets": 3,
        "reps": "FALLO",
        "rest": "90s",
        "notes": "MÁXIMAS REPETICIONES (AL FALLO)",
        "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
        "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Sentadilla Frontal con Mancuernas/Kettlebells + Zancada Dinámica",
        "isSuperset": true,
        "items": [
          {
            "name": "Sentadilla Frontal con Mancuernas/Kettlebells",
            "subOrder": 1,
            "sets": 3,
            "reps": "15",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/lfb6neUpfP8",
            "imageUrl": "https://i.ytimg.com/vi/lfb6neUpfP8/mqdefault.jpg",
            "notes": ""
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
        "videoUrl": "https://youtu.be/lfb6neUpfP8",
        "imageUrl": "https://i.ytimg.com/vi/lfb6neUpfP8/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Militar Unilat de Pie con Mancuerna/KTB + Fondos de Tríceps con Pies Elevados",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Militar Unilat de Pie con Mancuerna/KTB",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
            "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Fondos de Tríceps con Pies Elevados",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://youtube.com/shorts/FBttBh-aiVs",
            "imageUrl": "https://i.ytimg.com/vi/FBttBh-aiVs/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
        "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Floor Press con Mancuernas",
        "sets": 3,
        "reps": "15, 12, 10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/Iu02N3s7zgQ",
        "imageUrl": "https://i.ytimg.com/vi/Iu02N3s7zgQ/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "HIIT — 60s trabajo / 45s pausa",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 4,
          "restBetweenExercisesSeconds": 45,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Mountain Climber",
            "subOrder": 1,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/GZWmYzClS3s",
            "imageUrl": "https://i.ytimg.com/vi/GZWmYzClS3s/mqdefault.jpg",
            "notes": " Pasos alternos controlados: mantener siempre un pie apoyado, sin saltos."
          },
          {
            "name": "Worm",
            "subOrder": 2,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/watch?v=irBHRDg7ZHU",
            "imageUrl": "https://i.ytimg.com/vi/irBHRDg7ZHU/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/GZWmYzClS3s",
        "imageUrl": "https://i.ytimg.com/vi/GZWmYzClS3s/mqdefault.jpg"
      }
    ]
  },
  "dia2": {
    "name": "Posterior HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Remo Seal con Mancuernas",
        "sets": 3,
        "reps": "FALLO",
        "rest": "90s",
        "notes": "Trata de despegar el pecho al final del movimiento Banco estable e inclinado; sin TRX. Máximas repeticiones con técnica limpia.",
        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Zancada Trasera Alterna con Mancuernas/KTB + Sentadilla con Peso Corporal",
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
            "name": "Sentadilla con Peso Corporal",
            "subOrder": 2,
            "sets": 3,
            "reps": "15",
            "rest": "90s",
            "videoUrl": "https://youtu.be/NWes6fd1Sxs",
            "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Remo Unilat con Mancuerna/KTB (Explicado) + Remo Renegade Alterno + Peso Muerto con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
            "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Remo Renegade Alterno + Peso Muerto con Mancuernas",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/HH8uoLbhWSw",
            "imageUrl": "https://i.ytimg.com/vi/HH8uoLbhWSw/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
        "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Pájaros con Mancuernas",
        "notes": "",
        "videoUrl": "https://youtu.be/EMrOS6P90lM",
        "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg",
        "sets": 3,
        "reps": "15, 12, 10"
      },
      {
        "order": 5,
        "name": "HIIT — 60s trabajo / 45s pausa",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 4,
          "restBetweenExercisesSeconds": 45,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Peso Muerto Rumano con Mancuernas/KTB",
            "subOrder": 1,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
            "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg",
            "notes": "Espalda recta en todo momento Espalda recta en todo momento"
          },
          {
            "name": "Sit Up",
            "subOrder": 2,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/fXgBSdee8QU",
            "imageUrl": "https://i.ytimg.com/vi/fXgBSdee8QU/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
        "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg"
      }
    ]
  },
  "dia3": {
    "name": "Torso HIIT",
    "exercises": [
      {
        "order": 1,
        "name": "Thruster con Mancuernas",
        "sets": 3,
        "reps": "FALLO",
        "rest": "90s",
        "notes": "Utiliza mancuernas de 10kg Según P4 V2 HOME: mancuernas de 10 kg; detener la serie al perder técnica.",
        "videoUrl": "https://www.youtube.com/watch?v=5mTjKFubavs",
        "imageUrl": "https://i.ytimg.com/vi/5mTjKFubavs/mqdefault.jpg"
      },
      {
        "order": 2,
        "name": "Curl de Bíceps Apoyado en Banco con Mancuernas + Remo Inclinado con Mancuernas/KTB (ExPLICADO)",
        "isSuperset": true,
        "items": [
          {
            "name": "Curl de Bíceps Apoyado en Banco con Mancuernas",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "videoUrl": "https://youtube.com/shorts/hQ3ojFx5soY",
            "imageUrl": "https://i.ytimg.com/vi/hQ3ojFx5soY/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Remo Inclinado con Mancuernas/KTB (ExPLICADO)",
            "subOrder": 2,
            "sets": 3,
            "reps": "10",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/NMlvYALcyBc",
            "imageUrl": "https://i.ytimg.com/vi/NMlvYALcyBc/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/hQ3ojFx5soY",
        "imageUrl": "https://i.ytimg.com/vi/hQ3ojFx5soY/mqdefault.jpg"
      },
      {
        "order": 3,
        "name": "Press Francés con Mancuernas en Banco Inclinado + Flexiones + Mountain Climbers",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Francés con Mancuernas en Banco Inclinado",
            "subOrder": 1,
            "sets": 3,
            "reps": "10",
            "isSupersetStart": true,
            "notes": "",
            "videoUrl": "https://youtu.be/L__Q6Jl9Ics",
            "imageUrl": "https://i.ytimg.com/vi/L__Q6Jl9Ics/mqdefault.jpg"
          },
          {
            "name": "Flexiones + Mountain Climbers",
            "subOrder": 2,
            "sets": 3,
            "reps": "10",
            "rest": "90s",
            "videoUrl": "https://www.youtube.com/shorts/1wdJ5RSUCBE",
            "imageUrl": "https://i.ytimg.com/vi/1wdJ5RSUCBE/mqdefault.jpg",
            "notes": ""
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/L__Q6Jl9Ics",
        "imageUrl": "https://i.ytimg.com/vi/L__Q6Jl9Ics/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Press Militar Sentado con Mancuernas (ExPLICADO) + Curl con Mancuernas Sentado en Banco Inclinado + Flexiones Agarre Estrecho",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Militar Sentado con Mancuernas (ExPLICADO)",
            "subOrder": 1,
            "sets": 3,
            "reps": "12",
            "isSupersetStart": true,
            "videoUrl": "https://www.youtube.com/shorts/2ZkYyh4ic0o",
            "imageUrl": "https://i.ytimg.com/vi/2ZkYyh4ic0o/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Curl con Mancuernas Sentado en Banco Inclinado",
            "subOrder": 2,
            "sets": 3,
            "reps": "12",
            "videoUrl": "https://youtu.be/S32a3nYiWko",
            "imageUrl": "https://i.ytimg.com/vi/S32a3nYiWko/mqdefault.jpg",
            "notes": ""
          },
          {
            "name": "Flexiones Agarre Estrecho",
            "subOrder": 3,
            "sets": 3,
            "reps": "12",
            "notes": "Hazlas de rodillas si no puedes ",
            "rest": "90s",
            "videoUrl": "https://youtu.be/9o2ldyYStO8",
            "imageUrl": "https://i.ytimg.com/vi/9o2ldyYStO8/mqdefault.jpg"
          }
        ],
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/2ZkYyh4ic0o",
        "imageUrl": "https://i.ytimg.com/vi/2ZkYyh4ic0o/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "HIIT — 60s trabajo / 45s pausa",
        "isSuperset": true,
        "circuitDetails": {
          "totalRounds": 2,
          "restBetweenExercisesSeconds": 45,
          "restBetweenRoundsSeconds": 45
        },
        "items": [
          {
            "name": "Plancha - Cambios de apoyo",
            "subOrder": 1,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://youtu.be/Yg74EfwLBQY",
            "imageUrl": "https://i.ytimg.com/vi/Yg74EfwLBQY/mqdefault.jpg",
            "notes": " Sin salto; alternar apoyos de manos y antebrazos."
          },
          {
            "name": "Lateral Climbers",
            "subOrder": 2,
            "sets": 1,
            "reps": "60s",
            "isCircuitItem": true,
            "videoUrl": "https://www.youtube.com/shorts/IKuy2laTdGY",
            "imageUrl": "https://i.ytimg.com/vi/IKuy2laTdGY/mqdefault.jpg",
            "notes": " Pasos alternos controlados: mantener siempre un pie apoyado, sin saltos."
          }
        ],
        "notes": "",
        "videoUrl": "https://youtu.be/Yg74EfwLBQY",
        "imageUrl": "https://i.ytimg.com/vi/Yg74EfwLBQY/mqdefault.jpg"
      }
    ]
  }
};
const exerciseAlternatives = {
  "Curl de Bíceps Apoyado en Banco con Mancuernas": [
    {
      "name": "Curl con Mancuernas de Pie",
      "videoUrl": "https://youtu.be/8STuQuoDMR0",
      "notes": "",
      "imageUrl": "https://i.ytimg.com/vi/8STuQuoDMR0/mqdefault.jpg",
      "categories": [
        "HOME"
      ]
    }
  ]
};
