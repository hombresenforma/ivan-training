// Titulo: P24_4D_TorPier_FUERZA_VOL_2_FEM_V2
// Notas: P24 V2 FEM de vacaciones, dos sesiones Fullbody A y B con prioridad de glúteo y abdomen, sin pectoral directo. La sexta serie de hip thrust y sentadilla es de 20 repeticiones con menos peso. Activación de glúteo en B en lugar de aducción. Mantener el resto y el control técnico.

const workoutData = {
  "dia1": {
    "name": "Fullbody A — glúteo y torso",
    "exercises": [
      {
        "name": "Movilidad - Activación de Cadera",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "videoUrl": "https://youtu.be/ltzWjXiHXao",
        "imageUrl": "https://i.ytimg.com/vi/ltzWjXiHXao/mqdefault.jpg",
        "notes": "Controlar que los pies no se desplacen del sitio. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "isWarmup": true,
        "order": 1
      },
      {
        "name": "Movilidad - Activación de Escápulas",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg",
        "notes": "Buscar control motor. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "isWarmup": true,
        "order": 2
      },
      {
        "order": 3,
        "name": "Hip Thrust en Máquina",
        "sets": 6,
        "reps": "10,10,10,10,10,20",
        "rest": "120s",
        "notes": "Ajusta el apoyo y el cinturón o rodillo de la máquina sobre la cadera. Eleva la cadera con control, contrae el glúteo arriba sin arquear la zona lumbar y baja sin rebotes. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable. En la sexta serie baja la carga para completar 20 repeticiones controladas y deja dos en reserva. Respeta el descanso completo antes de empezar.",
        "videoUrl": "https://www.youtube.com/watch?v=BhoKmsSZNGM",
        "imageUrl": "https://i.ytimg.com/vi/BhoKmsSZNGM/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Jalón al Pecho Supino en Polea",
        "sets": 4,
        "reps": "8",
        "rest": "150s",
        "notes": "Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://youtu.be/rimdRzyIJkA",
        "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg"
      },
      {
        "order": 5,
        "name": "Peso Muerto Rumano con Mancuernas/KTB",
        "sets": 4,
        "reps": "8",
        "rest": "150s",
        "notes": "Espalda recta en todo momento Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
        "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg"
      },
      {
        "order": 6,
        "name": "Press Militar en Multipower",
        "sets": 3,
        "reps": "8",
        "rest": "120s",
        "notes": "Recorrido controlado y RIR 1-2. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://www.youtube.com/watch?v=iATqshmFPnI",
        "imageUrl": "https://i.ytimg.com/vi/iATqshmFPnI/mqdefault.jpg"
      },
      {
        "sets": 3,
        "reps": "30s",
        "rest": "90s",
        "name": "Plancha - Normal",
        "videoUrl": "https://youtu.be/DQ4wYExQRJo",
        "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg",
        "notes": "Mantener espalda recta y glúteo apretado (retroversión de cadera) Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "order": 7
      }
    ]
  },
  "dia2": {
    "name": "Fullbody B — pierna y torso",
    "exercises": [
      {
        "order": 1,
        "name": "Abducción de Glúteo Unilat en el Suelo",
        "sets": 2,
        "reps": "12",
        "rest": "30s",
        "notes": "Activación suave de glúteo antes de la sentadilla. Haz las 12 repeticiones de cada lado sin girar la pelvis.",
        "videoUrl": "https://youtu.be/TY5nZehvOhU?si=c3yMrpjxVKgMh7jG",
        "imageUrl": "https://i.ytimg.com/vi/TY5nZehvOhU/mqdefault.jpg",
        "isWarmup": true
      },
      {
        "name": "Movilidad - Cintura Escapular",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "videoUrl": "https://youtu.be/qFt3RmTDmXI",
        "imageUrl": "https://i.ytimg.com/vi/qFt3RmTDmXI/mqdefault.jpg",
        "notes": "Estabilizando el tronco con mucho control motor. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "isWarmup": true,
        "order": 2
      },
      {
        "order": 3,
        "name": "Sentadilla Trasera en Multipower",
        "sets": 6,
        "reps": "6,8,8,8,8,20",
        "rest": "150s",
        "notes": "Primera serie pesada; reduce un 8-10% para las 4 series back-off. Mantén RIR 1-2. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable. En la sexta serie baja la carga para completar 20 repeticiones controladas y deja dos en reserva. Respeta el descanso completo antes de empezar.",
        "videoUrl": "https://youtu.be/la-dqygoIuk",
        "imageUrl": "https://i.ytimg.com/vi/la-dqygoIuk/mqdefault.jpg"
      },
      {
        "name": "Remo Seal con Mancuernas",
        "sets": 3,
        "reps": "10",
        "notes": "Trata de despegar el pecho al final del movimiento Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
        "rest": "90s",
        "order": 4
      },
      {
        "order": 5,
        "name": "Sentadilla Búlgara en Multipower",
        "sets": 4,
        "reps": "10",
        "rest": "90s",
        "notes": "Apoya el pie trasero en un banco estable y coloca el delantero para bajar con control. Mantén el apoyo del pie delantero y evita impulsarte con la pierna trasera. Realiza las repeticiones con cada pierna. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://www.youtube.com/watch?v=UHoRtCnxuXI",
        "imageUrl": "https://i.ytimg.com/vi/UHoRtCnxuXI/mqdefault.jpg"
      },
      {
        "name": "Elevaciones Laterales con Mancuernas",
        "sets": 3,
        "reps": "15",
        "rest": "90s",
        "notes": "Sin balanceos. Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "videoUrl": "https://youtu.be/rhmW_fhB4cs",
        "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg",
        "order": 6
      },
      {
        "sets": 3,
        "reps": "12",
        "rest": "90s",
        "name": "Dead Bug",
        "videoUrl": "https://youtu.be/0CteMtiMChQ",
        "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg",
        "notes": "Adaptación temporal de Navidad: conservar control y margen; progresar solo si completa todas las series con técnica estable.",
        "order": 7
      }
    ]
  }
};

const exerciseAlternatives = {};
