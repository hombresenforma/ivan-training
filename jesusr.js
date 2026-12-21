// Titulo: P26_4D_WEIDER_SUPERSERIES_1
// Notas: Programa avanzado nuevo: 4 días Weider (pecho-bíceps, pierna completa, espalda-tríceps, hombros-abdomen) + quinto opcional de glúteo y recordatorio de torso. Dos superseries por sesión; pirámide de carga 12-10-8-6 en banca multipower y sentadilla frontal. Rest-pause en la última serie del curl araña; dropset final en tríceps barra, goblet con talones elevados y laterales en polea. Básicos con RIR 2 y accesorios RIR 1-2. Primera semana sin extensiones avanzadas; desde la segunda, una sola descarga o miniserie por ejercicio señalado. Quinto día sin técnicas intensivas y RIR 3. Calentamientos de pre-fatiga ligera 2x10: flexiones, goblet, pull over, press militar unilateral y aducción en máquina. Alternativa publicada en todos los bloques individuales, incluidos calentamientos; conservar series/reps y adaptar la carga. Descansos completos para conservar rendimiento: básicos 120-180 s y superseries 60-120 s. Duración estimada con calentamiento: base 45-60 min; opcional 40-50 min por su menor exigencia.
const workoutData = {
  "dia1": {
    "name": "Pecho + bíceps",
    "exercises": [
      {
        "order": 1,
        "name": "Flexiones con Peso Corporal",
        "isWarmup": true,
        "sets": 2,
        "reps": "10",
        "rest": "45s",
        "notes": "Calentamiento de pre-fatiga ligera: carga baja, sin fallo y con al menos 4 repeticiones en recámara. Completa ambos lados si es unilateral. Después realiza las aproximaciones del básico; no sustituyen estas 2 series.",
        "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
        "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg"
      },
      {
        "name": "Press Banca en Multipower",
        "sets": 4,
        "reps": "12, 10, 8, 6",
        "rest": "150s",
        "notes": "Pirámide: aumenta carga al bajar repeticiones, manteniendo RIR 2. Usa topes y registra el mismo ajuste.",
        "videoUrl": "https://youtu.be/w-5ovE5O5iU",
        "imageUrl": "https://i.ytimg.com/vi/w-5ovE5O5iU/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Aperturas en Banco con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Aperturas en Banco con Mancuernas",
            "sets": 4,
            "reps": "12",
            "notes": "RIR 2. Comparte banco plano y mancuernas con el martillo.",
            "videoUrl": "https://www.youtube.com/watch?v=dfmq1UOuUXo",
            "imageUrl": "https://i.ytimg.com/vi/dfmq1UOuUXo/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Curl Martillo Alterno Sentado con Mancuernas",
            "sets": 4,
            "reps": "10",
            "rest": "120s",
            "notes": "Diez repeticiones con cada brazo; sin balanceo.",
            "videoUrl": "https://www.youtube.com/shorts/1cRT5C0klJc",
            "imageUrl": "https://i.ytimg.com/vi/1cRT5C0klJc/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://www.youtube.com/watch?v=dfmq1UOuUXo",
        "imageUrl": "https://i.ytimg.com/vi/dfmq1UOuUXo/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos, 15–20 segundos para colocarte; 120 segundos tras la vuelta para conservar rendimiento con 4 rondas.",
        "order": 3
      },
      {
        "name": "Press Banca con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Press Banca con Mancuernas",
            "sets": 4,
            "reps": "10",
            "notes": "RIR 2. Banco plano; después inclina el mismo banco para el curl.",
            "videoUrl": "https://youtu.be/hXCJC2Apcdg",
            "imageUrl": "https://i.ytimg.com/vi/hXCJC2Apcdg/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Curl Araña con Mancuernas",
            "sets": 4,
            "reps": "12",
            "rest": "120s",
            "notes": "Prepara el banco inclinado para apoyar el pecho. Última serie: tras las 12 repeticiones descansa 20 segundos y completa una miniserie de 4 repeticiones con el mismo peso. No repetir pausas ni forzar una repetición fallida.",
            "videoUrl": "https://www.youtube.com/shorts/vll2f1bqDlA",
            "imageUrl": "https://i.ytimg.com/vi/vll2f1bqDlA/mqdefault.jpg",
            "setTechniques": {
              "4": "REST-PAUSE"
            },
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/hXCJC2Apcdg",
        "imageUrl": "https://i.ytimg.com/vi/hXCJC2Apcdg/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos, 15–20 segundos para colocarte; 120 segundos tras la vuelta para conservar rendimiento con 4 rondas.",
        "order": 4
      }
    ]
  },
  "dia2": {
    "name": "Pierna completa",
    "exercises": [
      {
        "order": 1,
        "name": "Sentadilla Goblet con Mancuerna/KTB (ExPLICADO)",
        "isWarmup": true,
        "sets": 2,
        "reps": "10",
        "rest": "45s",
        "notes": "Calentamiento de pre-fatiga ligera: carga baja, sin fallo y con al menos 4 repeticiones en recámara. Completa ambos lados si es unilateral. Después realiza las aproximaciones del básico; no sustituyen estas 2 series.",
        "videoUrl": "https://www.youtube.com/shorts/tNu9bm3geqY",
        "imageUrl": "https://i.ytimg.com/vi/tNu9bm3geqY/mqdefault.jpg"
      },
      {
        "name": "Sentadilla Frontal con Barra",
        "sets": 4,
        "reps": "12, 10, 8, 6",
        "rest": "180s",
        "notes": "Pirámide ascendente de carga; RIR 2. Profundidad y técnica constantes, sin fallo.",
        "videoUrl": "https://youtu.be/ErXO1WKVlPI",
        "imageUrl": "https://i.ytimg.com/vi/ErXO1WKVlPI/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Peso Muerto Rumano con Mancuernas/KTB",
        "sets": 3,
        "reps": "10",
        "rest": "120s",
        "notes": "Espalda recta en todo momento RIR 2, descenso controlado; sin técnicas intensivas.",
        "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
        "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Sentadilla Goblet con Mancuerna/KTB y Pies Elevados",
        "isSuperset": true,
        "items": [
          {
            "name": "Sentadilla Goblet con Mancuerna/KTB y Pies Elevados",
            "sets": 3,
            "reps": "12",
            "notes": "Elevación firme para talones. Prepara una segunda mancuerna antes de la última serie. Última serie: tras las 12 repeticiones reduce un 20% la carga y completa 6 repeticiones adicionales con control, sin otra bajada. Si pierdes técnica, termina antes. Esta extensión forma parte de la misma serie.",
            "videoUrl": "https://youtu.be/E2n7V0o8B5A",
            "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg",
            "setTechniques": {
              "3": "DROPSET"
            },
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Curl Femoral desde Puente (Con Sliders / Toalla)",
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "notes": "Zona de suelo cercana. Sliders o toalla sobre superficie que deslice; extensión solo mientras mantienes control de cadera.",
            "videoUrl": "https://www.youtube.com/watch?v=HI3Bb1SAru8",
            "imageUrl": "https://i.ytimg.com/vi/HI3Bb1SAru8/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/E2n7V0o8B5A",
        "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 4
      },
      {
        "name": "Abducción de Glúteo Unilat en el Suelo",
        "isSuperset": true,
        "items": [
          {
            "name": "Abducción de Glúteo Unilat en el Suelo",
            "sets": 2,
            "reps": "15",
            "notes": "Completa ambos lados. RIR 2.",
            "videoUrl": "https://youtu.be/TY5nZehvOhU?si=c3yMrpjxVKgMh7jG",
            "imageUrl": "https://i.ytimg.com/vi/TY5nZehvOhU/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Crunch - Normal",
            "sets": 2,
            "reps": "15",
            "rest": "90s",
            "notes": "Mantén la Lumbar pegada al suelo Sin tirar del cuello.",
            "videoUrl": "https://youtu.be/wNqGgCjBVaE",
            "imageUrl": "https://i.ytimg.com/vi/wNqGgCjBVaE/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/TY5nZehvOhU?si=c3yMrpjxVKgMh7jG",
        "imageUrl": "https://i.ytimg.com/vi/TY5nZehvOhU/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 5
      }
    ]
  },
  "dia3": {
    "name": "Espalda + tríceps",
    "exercises": [
      {
        "order": 1,
        "name": "Pull Over en Polea Alta",
        "isWarmup": true,
        "sets": 2,
        "reps": "10",
        "rest": "45s",
        "notes": "Calentamiento de pre-fatiga ligera: carga baja, sin fallo y con al menos 4 repeticiones en recámara. Completa ambos lados si es unilateral. Después realiza las aproximaciones del básico; no sustituyen estas 2 series.",
        "videoUrl": "https://www.youtube.com/shorts/zWGbrVxoUpk",
        "imageUrl": "https://i.ytimg.com/vi/zWGbrVxoUpk/mqdefault.jpg"
      },
      {
        "name": "Dominadas Supinas",
        "sets": 4,
        "reps": "8",
        "rest": "150s",
        "notes": "Ajusta lastre para completar 8 limpias; sin lastre si no procede. RIR 2, sin fallo.",
        "videoUrl": "https://www.youtube.com/shorts/0TwqeC7fH8Y",
        "imageUrl": "https://i.ytimg.com/vi/0TwqeC7fH8Y/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Remo con Barra",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo con Barra",
            "sets": 4,
            "reps": "10",
            "notes": "RIR 2, torso estable. Zona de peso libre con barra recta y barra Z.",
            "videoUrl": "https://youtu.be/MjnZ52mZgT0",
            "imageUrl": "https://i.ytimg.com/vi/MjnZ52mZgT0/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Extensión Tríceps Trasnuca con Barra Z",
            "sets": 4,
            "reps": "12",
            "rest": "120s",
            "notes": "Sin arquear la espalda; RIR 2.",
            "videoUrl": "https://youtu.be/O5wMBydqDHY",
            "imageUrl": "https://i.ytimg.com/vi/O5wMBydqDHY/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/MjnZ52mZgT0",
        "imageUrl": "https://i.ytimg.com/vi/MjnZ52mZgT0/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos, 15–20 segundos para colocarte; 120 segundos tras la vuelta para conservar rendimiento con 4 rondas.",
        "order": 3
      },
      {
        "name": "Remo Dante en Polea",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo Dante en Polea",
            "sets": 4,
            "reps": "12",
            "notes": "RIR 1–2. Usa la misma polea alta que para tríceps, cambiando agarre.",
            "videoUrl": "https://youtube.com/shorts/11xkWdyYWus",
            "imageUrl": "https://i.ytimg.com/vi/11xkWdyYWus/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Extensión de Tríceps en Polea con Barra",
            "sets": 4,
            "reps": "12",
            "rest": "120s",
            "notes": "Sujeta la barra de la polea alta en pronación. Extiende los codos llevando la barra hacia abajo, manteniendo los brazos junto al torso y sin balancearte. Controla la vuelta. Última serie: tras las 12 repeticiones reduce un 20% la carga y completa 6 repeticiones adicionales con control, sin otra bajada. Si pierdes técnica, termina antes. Esta extensión forma parte de la misma serie.",
            "videoUrl": "https://www.youtube.com/watch?v=mcae9hNQn50",
            "imageUrl": "https://i.ytimg.com/vi/mcae9hNQn50/mqdefault.jpg",
            "setTechniques": {
              "4": "DROPSET"
            },
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtube.com/shorts/11xkWdyYWus",
        "imageUrl": "https://i.ytimg.com/vi/11xkWdyYWus/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos, 15–20 segundos para colocarte; 120 segundos tras la vuelta para conservar rendimiento con 4 rondas.",
        "order": 4
      }
    ]
  },
  "dia4": {
    "name": "Hombros + abdomen",
    "exercises": [
      {
        "order": 1,
        "name": "Press Militar Unilat de Pie con Mancuerna/KTB",
        "isWarmup": true,
        "sets": 2,
        "reps": "10",
        "rest": "45s",
        "notes": "Calentamiento de pre-fatiga ligera: carga baja, sin fallo y con al menos 4 repeticiones en recámara. Completa ambos lados si es unilateral. Después realiza las aproximaciones del básico; no sustituyen estas 2 series.",
        "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
        "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg"
      },
      {
        "name": "Press Militar en Máquina",
        "sets": 5,
        "reps": "8",
        "rest": "150s",
        "notes": "Ajusta el asiento y mantén la espalda apoyada. Empuja por encima de la cabeza con control, sin compensar arqueando la zona lumbar. RIR 2; asiento y recorrido constantes. No usar rest-pause en este básico.",
        "videoUrl": "https://www.youtube.com/shorts/48CmkF61E7M",
        "imageUrl": "https://i.ytimg.com/vi/48CmkF61E7M/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Remo al Cuello con Barra Z",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "Recorrido cómodo sin forzar altura de codos; RIR 2.",
        "videoUrl": "https://youtu.be/C8SYabStU8c",
        "imageUrl": "https://i.ytimg.com/vi/C8SYabStU8c/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Elevaciones Laterales en Polea",
        "isSuperset": true,
        "items": [
          {
            "name": "Elevaciones Laterales en Polea",
            "sets": 3,
            "reps": "15",
            "notes": "Completa ambos lados. Última serie: reduce 20% la carga y añade 8 repeticiones; una sola bajada, sin impulso.",
            "videoUrl": "https://youtu.be/UxII1sPTa9U",
            "imageUrl": "https://i.ytimg.com/vi/UxII1sPTa9U/mqdefault.jpg",
            "setTechniques": {
              "3": "DROPSET"
            },
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Remo Diagonal Unilat en Polea Alta",
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "notes": "Completa ambos lados, codo abierto con control para espalda alta/deltoides posterior. Misma estación de polea, sin ocupar dos máquinas.",
            "videoUrl": "https://youtube.com/shorts/ikKQhcynKmg",
            "imageUrl": "https://i.ytimg.com/vi/ikKQhcynKmg/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/UxII1sPTa9U",
        "imageUrl": "https://i.ytimg.com/vi/UxII1sPTa9U/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 4
      },
      {
        "name": "Crunch Abdominal Piernas Extendidas",
        "isSuperset": true,
        "items": [
          {
            "name": "Crunch Abdominal Piernas Extendidas",
            "sets": 3,
            "reps": "15",
            "notes": "Flexión abdominal controlada.",
            "videoUrl": "https://youtu.be/TYNp3OsGKL0",
            "imageUrl": "https://i.ytimg.com/vi/TYNp3OsGKL0/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Plancha - Lateral elevando Pierna",
            "sets": 3,
            "reps": "20s",
            "rest": "90s",
            "notes": "Veinte segundos en cada lado; descansa tras completar ambos.",
            "videoUrl": "https://youtu.be/-3PDE3ztwzU",
            "imageUrl": "https://i.ytimg.com/vi/-3PDE3ztwzU/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/TYNp3OsGKL0",
        "imageUrl": "https://i.ytimg.com/vi/TYNp3OsGKL0/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 5
      }
    ]
  },
  "dia5": {
    "name": "Opcional · glúteo + recordatorio de torso",
    "exercises": [
      {
        "order": 1,
        "name": "Aducción de Piernas en Máquina",
        "isWarmup": true,
        "sets": 2,
        "reps": "10",
        "rest": "45s",
        "notes": "Calentamiento de pre-fatiga ligera: carga baja, sin fallo y con al menos 4 repeticiones en recámara. Completa ambos lados si es unilateral. Después realiza las aproximaciones del básico; no sustituyen estas 2 series.",
        "videoUrl": "https://www.youtube.com/shorts/7TPklhKZRrc",
        "imageUrl": "https://i.ytimg.com/vi/7TPklhKZRrc/mqdefault.jpg"
      },
      {
        "name": "Hip Thrust en Máquina",
        "sets": 4,
        "reps": "10",
        "rest": "120s",
        "notes": "Ajusta el apoyo y el cinturón o rodillo de la máquina sobre la cadera. Eleva la cadera con control, contrae el glúteo arriba sin arquear la zona lumbar y baja sin rebotes. Día opcional: RIR 3, sin dropset/rest-pause; no sacrificar recuperación de los cuatro días base.",
        "videoUrl": "https://www.youtube.com/watch?v=BhoKmsSZNGM",
        "imageUrl": "https://i.ytimg.com/vi/BhoKmsSZNGM/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Zancada Unilateral en Multipower",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "notes": "Completa ambos lados antes del descanso. RIR 3.",
        "videoUrl": "https://youtu.be/yfNWlh9rp6o",
        "imageUrl": "https://i.ytimg.com/vi/yfNWlh9rp6o/mqdefault.jpg",
        "order": 3
      },
      {
        "name": "Aperturas en Banco Inclinado con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Aperturas en Banco Inclinado con Mancuernas",
            "sets": 3,
            "reps": "12",
            "notes": "RIR 3; usa el mismo banco inclinado y mancuernas que para el remo.",
            "videoUrl": "https://youtu.be/Lx8d28YlcbQ",
            "imageUrl": "https://i.ytimg.com/vi/Lx8d28YlcbQ/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Remo con Mancuerna Unilateral",
            "sets": 3,
            "reps": "12",
            "rest": "90s",
            "notes": "RIR 3, apoyo estable en el mismo banco; completa ambos lados.",
            "videoUrl": "https://youtu.be/EPXL9QIasLM",
            "imageUrl": "https://i.ytimg.com/vi/EPXL9QIasLM/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://youtu.be/Lx8d28YlcbQ",
        "imageUrl": "https://i.ytimg.com/vi/Lx8d28YlcbQ/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 4
      },
      {
        "name": "Hollow Abdominal Encogido",
        "isSuperset": true,
        "items": [
          {
            "name": "Hollow Abdominal Encogido",
            "sets": 3,
            "reps": "25s",
            "notes": "Mantén lumbar controlada.",
            "videoUrl": "https://www.youtube.com/shorts/DUYZEFKjYxs",
            "imageUrl": "https://i.ytimg.com/vi/DUYZEFKjYxs/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Plancha - Normal",
            "sets": 3,
            "reps": "25s",
            "rest": "90s",
            "notes": "Mantener espalda recta y glúteo apretado (retroversión de cadera) Sin perder la posición de pelvis.",
            "videoUrl": "https://youtu.be/DQ4wYExQRJo",
            "imageUrl": "https://i.ytimg.com/vi/DQ4wYExQRJo/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://www.youtube.com/shorts/DUYZEFKjYxs",
        "imageUrl": "https://i.ytimg.com/vi/DUYZEFKjYxs/mqdefault.jpg",
        "notes": "Dos ejercicios seguidos; transición de 15 segundos para colocarte, sin buscar velocidad. Descansa 90 segundos tras el segundo.",
        "order": 5
      }
    ]
  }
};

const exerciseAlternatives = {
  "Flexiones con Peso Corporal": [
    {
      "name": "Flexiones con Rodillas",
      "videoUrl": "https://www.youtube.com/shorts/bmKPWM_b85Y",
      "imageUrl": "https://i.ytimg.com/vi/bmKPWM_b85Y/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Press Banca en Multipower": [
    {
      "name": "Press Banca con Barra",
      "videoUrl": "https://youtu.be/PKpsrFS2uac",
      "imageUrl": "https://i.ytimg.com/vi/PKpsrFS2uac/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Sentadilla Goblet con Mancuerna/KTB (ExPLICADO)": [
    {
      "name": "Sentadilla con Peso Corporal",
      "videoUrl": "https://youtu.be/NWes6fd1Sxs",
      "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Sentadilla Frontal con Barra": [
    {
      "name": "Sentadilla Trasera con Barra",
      "videoUrl": "https://youtu.be/FK5XU_gaxAE",
      "imageUrl": "https://i.ytimg.com/vi/FK5XU_gaxAE/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Peso Muerto Rumano con Mancuernas/KTB": [
    {
      "name": "Peso Muerto Rumano con Barra",
      "videoUrl": "https://youtu.be/R7FKam5GyNw",
      "imageUrl": "https://i.ytimg.com/vi/R7FKam5GyNw/mqdefault.jpg",
      "notes": "Baja lo que te permita tu movilidad de cadera (Espalda completamente recta). Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Pull Over en Polea Alta": [
    {
      "name": "Pull Over Unilateral en Polea Alta",
      "videoUrl": "https://www.youtube.com/watch?v=6pNhinjtZvs",
      "imageUrl": "https://i.ytimg.com/vi/6pNhinjtZvs/mqdefault.jpg",
      "notes": "Mantén el tronco estable y el codo ligeramente flexionado. Lleva el brazo hacia la cadera sin balancearte y controla la vuelta. Completa las repeticiones con cada brazo. Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Dominadas Supinas": [
    {
      "name": "Jalón al Pecho Supino en Polea",
      "videoUrl": "https://youtu.be/rimdRzyIJkA",
      "imageUrl": "https://i.ytimg.com/vi/rimdRzyIJkA/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Press Militar Unilat de Pie con Mancuerna/KTB": [
    {
      "name": "Press Militar Unilateral en Landmine",
      "videoUrl": "https://www.youtube.com/watch?v=p2OLvWOo9l0",
      "imageUrl": "https://i.ytimg.com/vi/p2OLvWOo9l0/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Press Militar en Máquina": [
    {
      "name": "Press Militar Sentado con Mancuernas",
      "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
      "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Remo al Cuello con Barra Z": [
    {
      "name": "Elevaciones Laterales con Mancuernas",
      "videoUrl": "https://youtu.be/rhmW_fhB4cs",
      "imageUrl": "https://i.ytimg.com/vi/rhmW_fhB4cs/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Aducción de Piernas en Máquina": [
    {
      "name": "Sentadilla Sumo con Peso Corporal",
      "videoUrl": "https://youtu.be/gJRjDiTSPYk",
      "imageUrl": "https://i.ytimg.com/vi/gJRjDiTSPYk/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Hip Thrust en Máquina": [
    {
      "name": "Hip Thrust con Barra (ExPLICADO)",
      "videoUrl": "https://www.youtube.com/shorts/eIZUNV9Xj7Y",
      "imageUrl": "https://i.ytimg.com/vi/eIZUNV9Xj7Y/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ],
  "Zancada Unilateral en Multipower": [
    {
      "name": "Zancada Trasera Alterna con Mancuernas/KTB",
      "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
      "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg",
      "notes": "Solo si el principal está ocupado: conserva las series y objetivos, ajustando la carga al ejercicio alternativo. Completa ambos lados en unilaterales."
    }
  ]
};
