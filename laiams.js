// Titulo: P23_4D_PostAntTorPier_VOLUMEN_1_FEM
// Notas: Adaptación Laia de P23: exactamente TRES sesiones, en orden Torso mantenimiento / Pierna foco cuádriceps / Pierna foco glúteo. Se concentra todo el volumen de fuerza de los tres días de pierna previos en dos, conservando las 28 series semanales de pierna y todas las series de torso y abdomen. Unipodal con mancuerna/KTB sustituye al rumano unilateral en landmine con vídeo externo ya existente autorizado expresamente por Iván. Box Glute Step Up sustituye al step-up genérico y pasa al día de glúteo. No queda cuarto día. Distribución orientativa: lunes torso, miércoles cuádriceps, sábado glúteo. Dejar 1-2 repeticiones en recámara en básicos y aumentar carga solo cuando se completen los objetivos con buena técnica. Duración estimada por series, descansos, aproximaciones y cambios de material: torso 45-55 min, cuádriceps 60-70 min y glúteo 55-65 min.

const workoutData = {
  "dia1": {
    "name": "Torso · Mantenimiento y abdomen",
    "exercises": [
      {
        "name": "Movilidad - Activación de Escápulas",
        "sets": 2,
        "reps": "10",
        "rest": "30s",
        "notes": "Buscar control motor.",
        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg",
        "isWarmup": true,
        "order": 1
      },
      {
        "name": "Jalón al Pecho Neutro en Polea",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/5YzMH2KkMHc",
        "imageUrl": "https://i.ytimg.com/vi/5YzMH2KkMHc/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Remo Seal con Mancuernas",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Trata de despegar el pecho al final del movimiento",
        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Press Militar Sentado con Mancuernas",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
        "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Elevación Lateral Unilat en Polea Alta",
        "sets": 2,
        "reps": "15",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/8h_6GaA47HA",
        "imageUrl": "https://i.ytimg.com/vi/8h_6GaA47HA/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Curl con Mancuernas Sentado en Banco Inclinado",
        "sets": 2,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtu.be/S32a3nYiWko",
        "imageUrl": "https://i.ytimg.com/vi/S32a3nYiWko/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Extensión Tríceps Trasnuca Unilateral con Mancuerna",
        "sets": 2,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtu.be/jGTquNttoRU",
        "imageUrl": "https://i.ytimg.com/vi/jGTquNttoRU/mqdefault.jpg",
        "order": 7
      },
      {
        "name": "Dead Bug",
        "sets": 3,
        "reps": "10",
        "rest": "45s",
        "notes": "",
        "videoUrl": "https://youtu.be/0CteMtiMChQ",
        "imageUrl": "https://i.ytimg.com/vi/0CteMtiMChQ/mqdefault.jpg",
        "order": 8
      },
      {
        "name": "Plancha Lateral Dinámica sobre Antebrazo",
        "sets": 3,
        "reps": "10",
        "rest": "45s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/watch?v=fhCo3uoboAU",
        "imageUrl": "https://i.ytimg.com/vi/fhCo3uoboAU/mqdefault.jpg",
        "order": 9
      }
    ]
  },
  "dia2": {
    "name": "Pierna · Foco cuádriceps",
    "exercises": [
      {
        "name": "Movilidad - Rodilla y Tobillo",
        "sets": 2,
        "reps": "8",
        "rest": "30s",
        "notes": "Buscar ROM.",
        "videoUrl": "https://youtu.be/wdOGeCaNKS8",
        "imageUrl": "https://i.ytimg.com/vi/wdOGeCaNKS8/mqdefault.jpg",
        "isWarmup": true,
        "order": 1
      },
      {
        "name": "Sentadilla Posterior en Máquina Jaca",
        "sets": 4,
        "reps": "8",
        "rest": "150s",
        "notes": "Haz 2 aproximaciones progresivas antes. Termina con 2 repeticiones en recámara; aumenta carga solo al completar las cuatro series con técnica estable.",
        "videoUrl": "https://youtube.com/shorts/KII1KHKgr8o",
        "imageUrl": "https://i.ytimg.com/vi/KII1KHKgr8o/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Sentadilla Goblet con Mancuerna/KTB y Pies Elevados",
        "sets": 2,
        "reps": "12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://youtu.be/E2n7V0o8B5A",
        "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Zancada Lateral Unilateral con Barra",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Completa ambos lados con carga que permita controlar la pelvis.",
        "videoUrl": "https://youtu.be/xGsr_RInxoQ",
        "imageUrl": "https://i.ytimg.com/vi/xGsr_RInxoQ/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Peso Muerto Sumo con Barra",
        "sets": 3,
        "reps": "8",
        "rest": "150s",
        "notes": "Carga progresiva con 2 repeticiones en recámara; no buscar repeticiones máximas.",
        "videoUrl": "https://youtu.be/Fw2IpVd8m-Q",
        "imageUrl": "https://i.ytimg.com/vi/Fw2IpVd8m-Q/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Curl Femoral Tumbado en Máquina",
        "sets": 3,
        "reps": "12",
        "rest": "90s",
        "notes": "",
        "videoUrl": "https://www.youtube.com/shorts/-VfGwgG23OM",
        "imageUrl": "https://i.ytimg.com/vi/-VfGwgG23OM/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Crunch en Polea Alta",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/H9QSO6XBRkA",
        "imageUrl": "https://i.ytimg.com/vi/H9QSO6XBRkA/mqdefault.jpg",
        "order": 7
      },
      {
        "name": "Press Pallof Excéntrico Unilat en Polea",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtube.com/shorts/r89c9qr-CB0",
        "imageUrl": "https://i.ytimg.com/vi/r89c9qr-CB0/mqdefault.jpg",
        "order": 8
      }
    ]
  },
  "dia3": {
    "name": "Pierna · Foco glúteo",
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
        "name": "Hip Thrust en Máquina",
        "sets": 4,
        "reps": "8",
        "rest": "120s",
        "notes": "Ajusta el apoyo y el cinturón o rodillo de la máquina sobre la cadera. Eleva la cadera con control, contrae el glúteo arriba sin arquear la zona lumbar y baja sin rebotes. Haz aproximaciones. Pausa breve arriba sin hiperextender la espalda; 2 repeticiones en recámara.",
        "videoUrl": "https://www.youtube.com/watch?v=BhoKmsSZNGM",
        "imageUrl": "https://i.ytimg.com/vi/BhoKmsSZNGM/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Peso Muerto Unipodal con Mancuerna/KTB",
        "sets": 3,
        "reps": "10",
        "rest": "120s",
        "notes": "Mantén una rodilla ligeramente flexionada y lleva la cadera atrás, con pelvis estable. Completa las repeticiones con cada pierna y después descansa. Vídeo externo de Central Athlete recuperado por petición expresa de Iván; sustituye al rumano unilateral en landmine.",
        "videoUrl": "https://www.youtube.com/watch?v=1bAi304kd7s",
        "imageUrl": "https://i.ytimg.com/vi/1bAi304kd7s/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Box Glute Step Up Unilat con Mancuerna/KTB",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Variante específica de glúteo. Mantén una ligera inclinación del tronco, sube empujando con la pierna apoyada y evita impulsarte con la pierna de atrás. Completa las repeticiones con cada pierna antes de descansar.",
        "videoUrl": "https://youtube.com/shorts/h73RCZp007M",
        "imageUrl": "https://i.ytimg.com/vi/h73RCZp007M/mqdefault.jpg",
        "order": 4
      },
      {
        "name": "Patada de Glúteo en Polea",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "Usa un disco o step para elevar el otro pie",
        "videoUrl": "https://www.youtube.com/watch?v=3KdH7vkEW6s",
        "imageUrl": "https://i.ytimg.com/vi/3KdH7vkEW6s/mqdefault.jpg",
        "order": 5
      },
      {
        "name": "Plancha - Lateral",
        "sets": 3,
        "reps": "30s",
        "rest": "45s",
        "notes": "Completa ambos lados antes de descansar.",
        "videoUrl": "https://youtu.be/IBlAMf7LYvI",
        "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg",
        "order": 6
      },
      {
        "name": "Crunch Abdominal Piernas Extendidas",
        "sets": 3,
        "reps": "12",
        "rest": "60s",
        "notes": "",
        "videoUrl": "https://youtu.be/TYNp3OsGKL0",
        "imageUrl": "https://i.ytimg.com/vi/TYNp3OsGKL0/mqdefault.jpg",
        "order": 7
      }
    ]
  }
};

const exerciseAlternatives = {};
