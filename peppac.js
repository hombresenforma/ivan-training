// Titulo: P5_3D_TPFB_1_HOME_PEPE
// Descripción: Tres días de torso, pierna y fullbody con mancuernas, banco y peso corporal. Calentamientos sin impacto y bloques agrupados por material.

const workoutData = {
    "dia1": {
        "name": "Tren superior",
        "exercises": [
            {
                "order": 1,
                "name": "Movilidad - Activación de Escápulas",
                "isWarmup": true,
                "isSuperset": true,
                "items": [
                    {
                        "name": "Movilidad - Activación de Escápulas",
                        "subOrder": 1,
                        "sets": 1,
                        "reps": "10",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
                        "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg"
                    },
                    {
                        "name": "Flexiones con Peso Corporal",
                        "subOrder": 2,
                        "sets": 1,
                        "reps": "15",
                        "rest": "30s",
                        "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
                        "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg"
                    }
                ],
                "notes": "Activación de escápulas y flexiones en el mismo sitio, sin material.",
                "videoUrl": "https://youtu.be/6Kj_rg_7tYQ",
                "imageUrl": "https://i.ytimg.com/vi/6Kj_rg_7tYQ/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
                "sets": 3,
                "reps": "10",
                "rest": "60s",
                "notes": "-Mantener retracción escapular, extensión completa de los codos",
                "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
                "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg"
            },
            {
                "order": 3,
                "name": "Remo Inclinado con Mancuernas/KTB (ExPLICADO)",
                "sets": 3,
                "reps": "10",
                "rest": "60s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/NMlvYALcyBc",
                "imageUrl": "https://i.ytimg.com/vi/NMlvYALcyBc/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Press Banca con Mancuernas",
                "sets": 3,
                "reps": "12",
                "rest": "60s",
                "notes": "",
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
                        "imageUrl": "https://i.ytimg.com/vi/1wdJ5RSUCBE/mqdefault.jpg"
                    }
                ],
                "notes": "En los mountain climbers, alterna apoyando un pie cada vez, sin saltar.",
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
                        "name": "Curl Martillo con Mancuernas",
                        "subOrder": 1,
                        "sets": 1,
                        "reps": "15",
                        "isEMOMItem": true,
                        "videoUrl": "https://youtu.be/fcFsPoJY9lg",
                        "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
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
                "notes": "",
                "videoUrl": "https://youtu.be/fcFsPoJY9lg",
                "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
            }
        ]
    },
    "dia2": {
        "name": "Tren inferior",
        "exercises": [
            {
                "order": 1,
                "name": "Sentadilla Lateral",
                "isWarmup": true,
                "isSuperset": true,
                "items": [
                    {
                        "name": "Sentadilla Lateral",
                        "subOrder": 1,
                        "sets": 2,
                        "reps": "15",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/RkmdE5WBOy4",
                        "imageUrl": "https://i.ytimg.com/vi/RkmdE5WBOy4/mqdefault.jpg"
                    },
                    {
                        "name": "Sentadilla con Peso Corporal",
                        "subOrder": 2,
                        "sets": 2,
                        "reps": "15",
                        "rest": "30s",
                        "videoUrl": "https://youtu.be/NWes6fd1Sxs",
                        "imageUrl": "https://i.ytimg.com/vi/NWes6fd1Sxs/mqdefault.jpg"
                    }
                ],
                "notes": "Calentamiento con peso corporal, sin saltos.",
                "videoUrl": "https://youtu.be/RkmdE5WBOy4",
                "imageUrl": "https://i.ytimg.com/vi/RkmdE5WBOy4/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Sentadilla Búlgara con Mancuerna o KTB",
                "sets": 3,
                "reps": "10",
                "rest": "60s",
                "notes": "",
                "videoUrl": "https://youtu.be/kA6bHiDdTO4",
                "imageUrl": "https://i.ytimg.com/vi/kA6bHiDdTO4/mqdefault.jpg"
            },
            {
                "order": 3,
                "name": "Zancadas Caminando con Mancuernas/KTB",
                "sets": 3,
                "reps": "20",
                "rest": "60s",
                "notes": "Zancadas cortas como en el vídeo para priorizar trabajo de cuádriceps. Talón del pie delantero a la altura de la rodilla trasera.",
                "videoUrl": "https://youtu.be/7tRy9X0ibnk",
                "imageUrl": "https://i.ytimg.com/vi/7tRy9X0ibnk/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Sentadilla Sumo con Mancuerna/Kettlebell",
                "sets": 3,
                "reps": "12",
                "rest": "60s",
                "notes": "",
                "videoUrl": "https://youtu.be/ifBHyfgLe8k",
                "imageUrl": "https://i.ytimg.com/vi/ifBHyfgLe8k/mqdefault.jpg"
            },
            {
                "order": 5,
                "name": "EMOM",
                "isSuperset": true,
                "isEMOM": true,
                "emomDetails": {
                    "totalIntervals": 3,
                    "workIntervalSeconds": 60
                },
                "items": [
                    {
                        "name": "Sentadilla Goblet con Mancuerna/KTB y Pies Elevados",
                        "subOrder": 1,
                        "sets": 1,
                        "reps": "15",
                        "isEMOMItem": true,
                        "videoUrl": "https://youtu.be/E2n7V0o8B5A",
                        "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg"
                    },
                    {
                        "name": "Crunch Bicicleta Alterno",
                        "subOrder": 2,
                        "sets": 1,
                        "reps": "20",
                        "isEMOMItem": true,
                        "videoUrl": "https://www.youtube.com/shorts/nUIfDzuMR00",
                        "imageUrl": "https://i.ytimg.com/vi/nUIfDzuMR00/mqdefault.jpg"
                    },
                    {
                        "name": "Plancha - Cambios de apoyo",
                        "subOrder": 3,
                        "sets": 1,
                        "reps": "10",
                        "isEMOMItem": true,
                        "videoUrl": "https://youtu.be/Yg74EfwLBQY",
                        "imageUrl": "https://i.ytimg.com/vi/Yg74EfwLBQY/mqdefault.jpg"
                    }
                ],
                "notes": "Ten la mancuerna junto a la zona de suelo antes de comenzar el EMOM.",
                "videoUrl": "https://youtu.be/E2n7V0o8B5A",
                "imageUrl": "https://i.ytimg.com/vi/E2n7V0o8B5A/mqdefault.jpg"
            }
        ]
    },
    "dia3": {
        "name": "Fullbody",
        "exercises": [
            {
                "order": 1,
                "name": "Worm",
                "isWarmup": true,
                "isSuperset": true,
                "items": [
                    {
                        "name": "Worm",
                        "subOrder": 1,
                        "sets": 2,
                        "reps": "5",
                        "isSupersetStart": true,
                        "videoUrl": "https://www.youtube.com/watch?v=irBHRDg7ZHU",
                        "imageUrl": "https://i.ytimg.com/vi/irBHRDg7ZHU/mqdefault.jpg"
                    },
                    {
                        "name": "Pájaros con Mancuernas",
                        "subOrder": 2,
                        "sets": 2,
                        "reps": "10",
                        "rest": "30s",
                        "videoUrl": "https://youtu.be/EMrOS6P90lM",
                        "imageUrl": "https://i.ytimg.com/vi/EMrOS6P90lM/mqdefault.jpg"
                    }
                ],
                "notes": "",
                "videoUrl": "https://www.youtube.com/watch?v=irBHRDg7ZHU",
                "imageUrl": "https://i.ytimg.com/vi/irBHRDg7ZHU/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Thruster con Mancuernas",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Thruster con Mancuernas",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "6",
                        "isSupersetStart": true,
                        "videoUrl": "https://www.youtube.com/watch?v=5mTjKFubavs",
                        "imageUrl": "https://i.ytimg.com/vi/5mTjKFubavs/mqdefault.jpg"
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
                "notes": "Haz el thruster sin despegar los pies y deja las mancuernas junto a la zona de flexiones.",
                "videoUrl": "https://www.youtube.com/watch?v=5mTjKFubavs",
                "imageUrl": "https://i.ytimg.com/vi/5mTjKFubavs/mqdefault.jpg"
            },
            {
                "order": 3,
                "name": "Remo Renegade Alterno + Peso Muerto con Mancuernas",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Remo Renegade Alterno + Peso Muerto con Mancuernas",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "8",
                        "isSupersetStart": true,
                        "videoUrl": "https://www.youtube.com/shorts/HH8uoLbhWSw",
                        "imageUrl": "https://i.ytimg.com/vi/HH8uoLbhWSw/mqdefault.jpg"
                    },
                    {
                        "name": "Plancha - Lateral",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "20s",
                        "videoUrl": "https://youtu.be/IBlAMf7LYvI",
                        "imageUrl": "https://i.ytimg.com/vi/IBlAMf7LYvI/mqdefault.jpg"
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
                "videoUrl": "https://www.youtube.com/shorts/HH8uoLbhWSw",
                "imageUrl": "https://i.ytimg.com/vi/HH8uoLbhWSw/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Remo Seal con Mancuernas",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Remo Seal con Mancuernas",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "12",
                        "isSupersetStart": true,
                        "notes": "Mantén una inclinación paralela al suelo.",
                        "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
                        "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg"
                    },
                    {
                        "name": "Curl con Mancuernas de Pie Alterno",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "12",
                        "notes": "En caso de no tener el banco cerca lo puedes hacer de pie",
                        "rest": "90s",
                        "videoUrl": "https://youtu.be/85KCpAw9CE4",
                        "imageUrl": "https://i.ytimg.com/vi/85KCpAw9CE4/mqdefault.jpg"
                    }
                ],
                "notes": "Usa el banco para el remo y el mismo par de mancuernas para el curl. Elige el peso por el curl.",
                "videoUrl": "https://www.youtube.com/shorts/6tLfn99dO8o",
                "imageUrl": "https://i.ytimg.com/vi/6tLfn99dO8o/mqdefault.jpg"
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
                        "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
                    },
                    {
                        "name": "Plancha sobre Manos con Toque a Rodilla Alterno",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "10",
                        "rest": "90s",
                        "videoUrl": "https://www.youtube.com/shorts/JCKLasfj4Dc",
                        "imageUrl": "https://i.ytimg.com/vi/JCKLasfj4Dc/mqdefault.jpg"
                    }
                ],
                "notes": "Haz la plancha junto al sitio de las zancadas, con apoyos controlados y sin saltar.",
                "videoUrl": "https://www.youtube.com/watch?v=Kzv73cEkTq4",
                "imageUrl": "https://i.ytimg.com/vi/Kzv73cEkTq4/mqdefault.jpg"
            }
        ]
    }
};

const exerciseAlternatives = {
    "Press Banca con Mancuernas": [
        {
            "name": "Floor Press con Mancuernas",
            "videoUrl": "https://www.youtube.com/shorts/Iu02N3s7zgQ",
            "imageUrl": "https://i.ytimg.com/vi/Iu02N3s7zgQ/mqdefault.jpg",
            "notes": ""
        }
    ]
};
