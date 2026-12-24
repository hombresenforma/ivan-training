// Titulo: P26_4D_WEIDER_SUPERSERIES_1_DANI
// Notas: Cuatro días de gimnasio, dos superseries por sesión y calentamiento ligero 2x10. Pecho y bíceps, pierna, espalda y tríceps, hombros y abdomen. Retoma con cargas cómodas, dejando 3 repeticiones en recámara la primera semana y 2 después. Sin dropsets ni rest-pause. Usa las alternativas cuando se ocupe una estación. Separa pierna del fútbol. Prevé 45-60 minutos por sesión.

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
            "notes": "Serie convencional. Termina con margen, sin hacer series extra ni reducir la carga al final.",
            "videoUrl": "https://www.youtube.com/shorts/vll2f1bqDlA",
            "imageUrl": "https://i.ytimg.com/vi/vll2f1bqDlA/mqdefault.jpg",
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
        "name": "Sentadilla Trasera con Barra Talones Elevados",
        "sets": 4,
        "reps": "12, 10, 8, 6",
        "rest": "180s",
        "notes": "Haz 12, 10, 8 y 6 repeticiones en ese orden. Eleva los talones con una base estable. No aumentes el peso si pierdes control. Separa esta sesión del fútbol.",
        "videoUrl": "https://youtube.com/shorts/FYuU4CAAT1I",
        "imageUrl": "https://i.ytimg.com/vi/FYuU4CAAT1I/mqdefault.jpg",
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
            "notes": "Serie convencional. Termina con margen, sin hacer series extra ni reducir la carga al final.",
            "videoUrl": "https://youtu.be/E2n7V0o8B5A",
            "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg",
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
        "name": "Jalón al Pecho Neutro en Polea",
        "sets": 4,
        "reps": "8",
        "rest": "150s",
        "notes": "Aprovecha la misma polea del calentamiento. Mantén el torso estable y controla la subida.",
        "videoUrl": "https://youtu.be/5YzMH2KkMHc",
        "imageUrl": "https://i.ytimg.com/vi/5YzMH2KkMHc/mqdefault.jpg",
        "order": 2
      },
      {
        "name": "Remo Seal con Mancuernas",
        "isSuperset": true,
        "items": [
          {
            "name": "Remo Seal con Mancuernas",
            "sets": 4,
            "reps": "10",
            "notes": "Pecho apoyado en el banco inclinado. Usa el mismo banco para el siguiente ejercicio.",
            "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
            "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
            "subOrder": 1,
            "isSupersetStart": true
          },
          {
            "name": "Press Francés con Mancuernas en Banco Inclinado",
            "sets": 4,
            "reps": "12",
            "rest": "120s",
            "notes": "Mantén el banco inclinado y ajusta la carga a los tríceps. No fuerces el recorrido.",
            "videoUrl": "https://youtu.be/L__Q6Jl9Ics",
            "imageUrl": "https://i.ytimg.com/vi/L__Q6Jl9Ics/mqdefault.jpg",
            "subOrder": 2
          }
        ],
        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg",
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
            "notes": "RIR 2. Usa la misma polea alta que para tríceps, cambiando agarre.",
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
            "notes": "Serie convencional. Termina con margen, sin hacer series extra ni reducir la carga al final.",
            "videoUrl": "https://www.youtube.com/watch?v=mcae9hNQn50",
            "imageUrl": "https://i.ytimg.com/vi/mcae9hNQn50/mqdefault.jpg",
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
        "name": "Pájaros con Mancuernas",
        "sets": 3,
        "reps": "12",
        "rest": "75s",
        "notes": "Eleva con control y sin tomar impulso. Si el hombro molesta, interrumpe el movimiento.",
        "videoUrl": "https://youtu.be/EMrOS6P90lM",
        "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg",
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
            "notes": "Serie convencional. Termina con margen, sin hacer series extra ni reducir la carga al final.",
            "videoUrl": "https://youtu.be/UxII1sPTa9U",
            "imageUrl": "https://i.ytimg.com/vi/UxII1sPTa9U/mqdefault.jpg",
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
  "Sentadilla Trasera con Barra Talones Elevados": [
    {
      "name": "Prensa Inclinada en Máquina de Discos",
      "videoUrl": "https://www.youtube.com/shorts/je1QdJdvAN0",
      "imageUrl": "https://i.ytimg.com/vi/je1QdJdvAN0/mqdefault.jpg",
      "notes": "Si está ocupado, conserva series y repeticiones con una carga que te deje margen."
    }
  ],
  "Jalón al Pecho Neutro en Polea": [
    {
      "name": "Dominadas Supinas",
      "videoUrl": "https://www.youtube.com/shorts/0TwqeC7fH8Y",
      "imageUrl": "https://i.ytimg.com/vi/0TwqeC7fH8Y/mqdefault.jpg",
      "notes": "Si está ocupado, conserva series y repeticiones con una carga que te deje margen."
    }
  ],
  "Pájaros con Mancuernas": [
    {
      "name": "Face Pull al Cuello en Polea Alta",
      "videoUrl": "https://www.youtube.com/shorts/TaTjLum-_qI",
      "imageUrl": "https://i.ytimg.com/vi/TaTjLum-_qI/mqdefault.jpg",
      "notes": "Si está ocupado, conserva series y repeticiones con una carga que te deje margen."
    }
  ]
};
