// Titulo: P25_4D_EmpujePiernaTraccionFullBody_CARGAS_1
// Notas: Adaptación individual de P25 V1 para Oriol: dos sesiones Fullbody de gimnasio; el CrossFit se realiza fuera de este plan y solo se tiene en cuenta para repartir la carga semanal. Fullbody A combina empuje, remo, pierna unilateral, femoral y abdomen; Fullbody B combina bisagra, jalón, prensa, press militar con barra, face pull y abdomen. Sin quinto día ni dropsets o rest-pause.
// Descripción original P25 V1: cuatro sesiones base y una quinta opcional, progresión de cargas en series rectas, empuje/pierna/tracción/fullbody posterior. Esta adaptación sustituye esa distribución por dos días de gimnasio.
// Progresión adaptada: RIR 2–3; sube el mínimo incremento cuando completes todas las series con técnica estable y buena tolerancia. En press militar con barra, RIR 3 y recorrido sin dolor.
// Organización: separa las sesiones de gimnasio y coordínalas con las sesiones externas; evita dos días seguidos exigentes del mismo patrón. No se añaden sesiones de CrossFit a workoutData. Duración orientativa A 45–50 min, B 45–55 min, incluyendo activación, aproximaciones y transiciones.

const workoutData = {
  "dia1": {
    "name": "Fullbody A · empuje, tracción y unilateral",
    "exercises": [
      {
        "name": "Rotación Externa de Hombro Unilat con Polea",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Activación ligera, sin fatigar.",
        "videoUrl": "https://youtube.com/shorts/0dw436rzrNU",
        "imageUrl": "https://i.ytimg.com/vi/0dw436rzrNU/mqdefault.jpg",
        "isWarmup": true,
        "order": 1
      },
      {
        "name": "Movilidad - Rodilla y Tobillo",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Buscar ROM.",
        "videoUrl": "https://youtu.be/wdOGeCaNKS8",
        "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
        "isWarmup": true,
        "order": 2
      },
      {
        "name": "Press Inclinado con Mancuernas",
        "sets": 3,
        "reps": "8",
        "rest": "120s",
        "notes": "Realiza 2 series de aproximación antes de las efectivas. Mantén RIR 2–3, sin buscar el fallo.",
        "videoUrl": "https://youtu.be/ZE4M73kXB5A",
        "imageUrl": "https://i.ytimg.com/vi/ZE4M73kXB5A/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Remo en Máquina T Agarre Abierto",
        "sets": 3,
        "reps": "8",
        "rest": "120s",
        "notes": "Pecho apoyado y recorrido controlado. RIR 2–3.",
        "videoUrl": "https://youtube.com/shorts/_XOaMY5NumY",
        "imageUrl": "https://i.ytimg.com/vi/_XOaMY5NumY/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Sentadilla Búlgara en Multipower",
        "sets": 3,
        "reps": "8",
        "rest": "90s",
        "notes": "Apoya el pie trasero en un banco estable y coloca el delantero para bajar con control. Mantén el apoyo del pie delantero y evita impulsarte con la pierna trasera. Realiza las repeticiones con cada pierna. Trabajo controlado; mantén 2–3 repeticiones en reserva. Evita forzar si aparecen molestias de rodilla.",
        "videoUrl": "https://www.youtube.com/watch?v=UHoRtCnxuXI",
        "imageUrl": "https://i.ytimg.com/vi/UHoRtCnxuXI/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Curl Femoral Sentado en Máquina",
        "sets": 3,
        "reps": "10",
        "rest": "75s",
        "notes": "Sin técnicas al fallo.",
        "videoUrl": "https://www.youtube.com/shorts/2fXW4I08ov4",
        "imageUrl": "https://i.ytimg.com/vi/2fXW4I08ov4/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Plancha - Normal",
        "sets": 3,
        "reps": "30s",
        "rest": "45s",
        "notes": "Mantener espalda recta y glúteo apretado (retroversión de cadera) Mantén pelvis estable.",
        "videoUrl": "https://youtu.be/DQ4wYExQRJo",
        "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg",
        "order": 7
      }
    ]
  },
  "dia2": {
    "name": "Fullbody B · cadena posterior y torso",
    "exercises": [
      {
        "name": "Movilidad - Activación de Cadera",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Controlar que los pies no se desplacen del sitio.",
        "videoUrl": "https://youtu.be/ltzWjXiHXao",
        "imageUrl": "https://i.ytimg.com/vi/ltzWjXiHXao/mqdefault.jpg",
        "isWarmup": true,
        "order": 1
      },
      {
        "name": "Movilidad - Activación de Escápulas",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Buscar control motor.",
        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg",
        "isWarmup": true,
        "order": 2
      },
      {
        "name": "Peso Muerto Rumano con Barra",
        "sets": 3,
        "reps": "8",
        "rest": "120s",
        "notes": "Baja lo que te permita tu movilidad de cadera (Espalda completamente recta). Realiza 2 series de aproximación. Mantén RIR 2–3 y no busques marcas máximas.",
        "videoUrl": "https://youtu.be/R7FKam5GyNw",
        "imageUrl": "https://i.ytimg.com/vi/R7FKam5GyNw/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Jalón al Pecho Neutro en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Recorrido controlado. RIR 2–3.",
        "videoUrl": "https://youtu.be/5YzMH2KkMHc",
        "imageUrl": "https://i.ytimg.com/vi/5YzMH2KkMHc/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Prensa Inclinada en Máquina de Discos",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "No bloquees rodillas; mantén un recorrido cómodo.",
        "videoUrl": "https://www.youtube.com/shorts/je1QdJdvAN0",
        "imageUrl": "https://i.ytimg.com/vi/je1QdJdvAN0/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Press Militar con Barra de Pie",
        "sets": 2,
        "reps": "10",
        "rest": "90s",
        "notes": "Cambio a barra indicado por Iván. Carga moderada, RIR 3, recorrido sin dolor. No fuerces ni continúes si aparece dolor de hombro.",
        "videoUrl": "https://www.youtube.com/watch?v=idnuMZx6mS0",
        "imageUrl": "https://i.ytimg.com/vi/idnuMZx6mS0/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Face Pull al Cuello en Polea Alta",
        "sets": 3,
        "reps": "15",
        "rest": "60s",
        "notes": "Usa cuerda y lleva las manos hacia el cuello o la cara, separando los extremos. Mantén el tronco estable y controla la vuelta sin balancearte. Sin balanceo ni técnicas al fallo.",
        "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
        "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
        "order": 7
      },
      {
        "name": "Plancha - Lateral",
        "sets": 3,
        "reps": "30s",
        "rest": "45s",
        "notes": "Completa el tiempo a cada lado antes del descanso.",
        "videoUrl": "https://youtu.be/IBlAMf7LYvI",
        "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg",
        "order": 8
      }
    ]
  }
};

const exerciseAlternatives = {};
