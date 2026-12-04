// Titulo: Tracción
// Descripción: Una sesión de fuerza de tracción. Prioridad a dominadas y remo con barra, bisagra de cadera con rumano con mancuernas, complemento unilateral de espalda, bíceps y deltoides posterior. Series convencionales, sin EMOM ni circuitos.
// Material: mancuernas, rack con posibilidad de dominadas, barra con discos y poleas alta y baja. Sin necesidad de TRX ni banco.
// Duración estimada: 45-55 minutos, incluyendo calentamiento, aproximaciones, descansos y cambios de ejercicio.
// Sustituye íntegramente la rutina anterior de Eneko; no se conservan días ocultos.

const workoutData = {
  "dia1": {
    "name": "Tracción",
    "exercises": [
      {
        "order": 1,
        "name": "Pull Over en Polea Alta",
        "sets": 2,
        "reps": "12",
        "rest": "30s",
        "videoUrl": "https://www.youtube.com/shorts/zWGbrVxoUpk",
        "notes": "Carga ligera; activar dorsales sin fatigar. Antes de los básicos, realizar las aproximaciones necesarias con poca carga.",
        "imageUrl": "https://i.ytimg.com/vi/zWGbrVxoUpk/mqdefault.jpg",
        "categories": [
          "GYM"
        ],
        "isWarmup": true
      },
      {
        "order": 2,
        "name": "Dominadas con Peso Corporal",
        "sets": 4,
        "reps": "9, 8, 7, 6",
        "rest": "150s",
        "videoUrl": "https://www.youtube.com/shorts/pb-14sP_R4M",
        "notes": "Repeticiones limpias, sin balanceo. Dejar 1-2 repeticiones en reserva; no forzar repeticiones incompletas ni llegar al fallo. Si una serie no sale, ampliar el descanso antes de la siguiente.",
        "imageUrl": "https://i.ytimg.com/vi/pb-14sP_R4M/mqdefault.jpg",
        "categories": [
          "OPENBOX"
        ]
      },
      {
        "order": 3,
        "name": "Remo con Barra",
        "sets": 4,
        "reps": "6",
        "rest": "120s",
        "videoUrl": "https://youtu.be/MjnZ52mZgT0",
        "notes": "Tronco firme y sin tirones. Carga exigente manteniendo 2 repeticiones en reserva; no levantar el torso para completar la repetición.",
        "imageUrl": "https://i.ytimg.com/vi/MjnZ52mZgT0/mqdefault.jpg"
      },
      {
        "order": 4,
        "name": "Peso Muerto Rumano con Mancuernas/KTB",
        "sets": 3,
        "reps": "8",
        "rest": "120s",
        "videoUrl": "https://www.youtube.com/shorts/SMll4DOYvEs",
        "notes": "Espalda recta en todo momento Utilizar mancuernas. Bisagra de cadera y bajada controlada; detener el recorrido antes de perder la posición lumbar. Realizar 2 aproximaciones ligeras antes de las series efectivas.",
        "imageUrl": "https://i.ytimg.com/vi/SMll4DOYvEs/mqdefault.jpg",
        "categories": [
          "HOME",
          "KTB"
        ]
      },
      {
        "order": 5,
        "name": "Remo Diagonal Unilat en Polea Alta",
        "sets": 3,
        "reps": "10",
        "rest": "90s",
        "videoUrl": "https://youtube.com/shorts/ikKQhcynKmg",
        "notes": "Completar ambos brazos antes del descanso. Mantener el torso estable y evitar rotaciones.",
        "imageUrl": "https://i.ytimg.com/vi/ikKQhcynKmg/mqdefault.jpg",
        "categories": [
          "GYM"
        ]
      },
      {
        "order": 6,
        "name": "Curl con Barra Recta",
        "sets": 3,
        "reps": "8",
        "rest": "90s",
        "videoUrl": "https://youtu.be/0TjnWWqQfUw",
        "notes": "Sin impulso de cadera; dejar 1-2 repeticiones en reserva.",
        "imageUrl": "https://i.ytimg.com/vi/0TjnWWqQfUw/mqdefault.jpg"
      },
      {
        "order": 7,
        "name": "Pájaros con Mancuernas",
        "sets": 2,
        "reps": "15",
        "rest": "60s",
        "videoUrl": "https://youtu.be/EMrOS6P90lM",
        "notes": "Carga moderada, recorrido controlado y sin balanceos.",
        "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg",
        "categories": [
          "HOME"
        ]
      }
    ]
  }
};

const exerciseAlternatives = {};
