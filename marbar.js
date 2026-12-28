// Titulo: p2_3d_fbcardio_1_home

// Contenido de app_datos.js

// =================================================================================
// DATOS DE LA RUTINA (3 DÍAS)
// =================================================================================

const workoutData = {
    "dia1": {
        "name": "Fullbody Anterior",
        "exercises": [
            {
                "order": 1,
                "name": "Press Militar Sentado con Mancuernas",
                "sets": 3,
                "reps": "10",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/watch?v=_IMpMCr87Cg",
                "imageUrl": "https://i.ytimg.com/vi/_IMpMCr87Cg/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Sentadilla Frontal con Mancuernas/Kettlebells",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Sentadilla Frontal con Mancuernas/Kettlebells",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "12",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/lfb6neUpfP8",
                        "imageUrl": "https://i.ytimg.com/vi/lfb6neUpfP8/mqdefault.jpg"
                    },
                    {
                        "name": "Zancada Dinámica",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "90s",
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
                "name": "Flexiones con Peso Corporal",
                "sets": 3,
                "reps": "12",
                "rest": "60s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/jqnnetMI-4s",
                "imageUrl": "https://i.ytimg.com/vi/jqnnetMI-4s/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Snatch + Thruster Unilat Alterno con Mancuerna",
                "sets": 3,
                "reps": "16, 12, 10",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/jNbG4xt8zCs",
                "imageUrl": "https://i.ytimg.com/vi/jNbG4xt8zCs/mqdefault.jpg"
            },
            {
                "order": 5,
                "name": "Zancadas Caminando con Mancuernas/KTB",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Zancadas Caminando con Mancuernas/KTB",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "16",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/7tRy9X0ibnk",
                        "imageUrl": "https://i.ytimg.com/vi/7tRy9X0ibnk/mqdefault.jpg",
                        "notes": "Zancadas cortas como en el vídeo para priorizar trabajo de cuádriceps. Talón del pie delantero a la altura de la rodilla trasera."
                    },
                    {
                        "name": "Fondos de Tríceps con Pies en el Suelo",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "10",
                        "rest": "90s",
                        "videoUrl": "https://youtube.com/shorts/7mpEJQC_gRk",
                        "imageUrl": "https://i.ytimg.com/vi/7mpEJQC_gRk/mqdefault.jpg",
                        "notes": ""
                    }
                ],
                "notes": "",
                "videoUrl": "https://youtu.be/7tRy9X0ibnk",
                "imageUrl": "https://i.ytimg.com/vi/7tRy9X0ibnk/mqdefault.jpg"
            }
        ]
    },
    "dia2": {
        "name": "Fullbody Posterior",
        "exercises": [
            {
                "order": 1,
                "name": "Remo Unilat con Mancuerna/KTB (Explicado)",
                "sets": 3,
                "reps": "10",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://youtu.be/uH9Hg4nWOG8",
                "imageUrl": "https://i.ytimg.com/vi/uH9Hg4nWOG8/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Sentadilla Búlgara con Mancuerna o KTB",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Sentadilla Búlgara con Mancuerna o KTB",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "12",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/kA6bHiDdTO4",
                        "imageUrl": "https://i.ytimg.com/vi/kA6bHiDdTO4/mqdefault.jpg",
                        "notes": ""
                    },
                    {
                        "name": "Burpee sin Flexión",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "90s",
                        "rest": "90s",
                        "videoUrl": "https://youtu.be/_liq4fAscDU",
                        "imageUrl": "https://i.ytimg.com/vi/_liq4fAscDU/mqdefault.jpg",
                        "notes": ""
                    }
                ],
                "notes": "",
                "videoUrl": "https://youtu.be/kA6bHiDdTO4",
                "imageUrl": "https://i.ytimg.com/vi/kA6bHiDdTO4/mqdefault.jpg"
            },
            {
                "order": 3,
                "name": "Remo Contralat Unilat con Mancuerna",
                "sets": 3,
                "reps": "10",
                "rest": "60s",
                "notes": "",
                "videoUrl": "https://youtube.com/shorts/O7PAUd4ZMB4",
                "imageUrl": "https://i.ytimg.com/vi/O7PAUd4ZMB4/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Curl Martillo con Mancuernas",
                "sets": 3,
                "reps": "12, 10, 8",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://youtu.be/fcFsPoJY9lg",
                "imageUrl": "https://i.ytimg.com/vi/fcFsPoJY9lg/mqdefault.jpg"
            },
            {
                "order": 5,
                "name": "Dominadas Australianas en TRX",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Dominadas Australianas en TRX",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "10",
                        "isSupersetStart": true,
                        "videoUrl": "https://www.youtube.com/shorts/f2-aezhuOoQ",
                        "imageUrl": "https://i.ytimg.com/vi/f2-aezhuOoQ/mqdefault.jpg"
                    },
                    {
                        "name": "Shoulder Taps con Salto Adelante",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "10",
                        "rest": "90s",
                        "videoUrl": "https://www.youtube.com/shorts/xWUxD4rzmfQ",
                        "imageUrl": "https://i.ytimg.com/vi/xWUxD4rzmfQ/mqdefault.jpg",
                        "notes": ""
                    }
                ],
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/f2-aezhuOoQ",
                "imageUrl": "https://i.ytimg.com/vi/f2-aezhuOoQ/mqdefault.jpg"
            }
        ]
    },
    "dia3": {
        "name": "Torso Completo",
        "exercises": [
            {
                "order": 1,
                "name": "Floor Press con Mancuernas",
                "sets": 3,
                "reps": "10",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/Iu02N3s7zgQ",
                "imageUrl": "https://i.ytimg.com/vi/Iu02N3s7zgQ/mqdefault.jpg"
            },
            {
                "order": 2,
                "name": "Remo Unilateral con Banda Elástica",
                "sets": 3,
                "reps": "10",
                "rest": "90s",
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/90NfKSOGEVI",
                "imageUrl": "https://i.ytimg.com/vi/90NfKSOGEVI/mqdefault.jpg"
            },
            {
                "order": 3,
                "name": "Gorilla Row con Kettlebells/Mancuernas",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Gorilla Row con Kettlebells/Mancuernas",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "16",
                        "isSupersetStart": true,
                        "videoUrl": "https://youtu.be/4hKPsdWsXl8",
                        "imageUrl": "https://i.ytimg.com/vi/4hKPsdWsXl8/mqdefault.jpg"
                    },
                    {
                        "name": "Sentadilla con Salto",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "90s",
                        "rest": "90s",
                        "videoUrl": "https://www.youtube.com/watch?v=l6zEYjjJ4dE",
                        "imageUrl": "https://i.ytimg.com/vi/l6zEYjjJ4dE/mqdefault.jpg",
                        "notes": ""
                    }
                ],
                "notes": "",
                "videoUrl": "https://youtu.be/4hKPsdWsXl8",
                "imageUrl": "https://i.ytimg.com/vi/4hKPsdWsXl8/mqdefault.jpg"
            },
            {
                "order": 4,
                "name": "Press Militar Unilat de Pie con Mancuerna/KTB",
                "isSuperset": true,
                "items": [
                    {
                        "name": "Press Militar Unilat de Pie con Mancuerna/KTB",
                        "subOrder": 1,
                        "sets": 3,
                        "reps": "12, 10, 8",
                        "isSupersetStart": true,
                        "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
                        "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg"
                    },
                    {
                        "name": "Flexiones Agarre Estrecho",
                        "subOrder": 2,
                        "sets": 3,
                        "reps": "12, 10, 8",
                        "videoUrl": "https://youtu.be/9o2ldyYStO8",
                        "imageUrl": "https://i.ytimg.com/vi/9o2ldyYStO8/mqdefault.jpg",
                        "notes": ""
                    },
                    {
                        "name": "Curl de Biceps con TRX",
                        "subOrder": 3,
                        "sets": 3,
                        "reps": "12, 10, 8",
                        "rest": "90s",
                        "videoUrl": "https://www.youtube.com/shorts/W1C5ABPg_Ak",
                        "imageUrl": "https://i.ytimg.com/vi/W1C5ABPg_Ak/mqdefault.jpg"
                    }
                ],
                "notes": "",
                "videoUrl": "https://www.youtube.com/shorts/vIK0qkXP_f0",
                "imageUrl": "https://i.ytimg.com/vi/vIK0qkXP_f0/mqdefault.jpg"
            }
        ]
    }
};

const exerciseAlternatives = {
    "Press Militar Sentado con Mancuernas": [
        {
            "name": "Kettlebell - Press Militar",
            "videoUrl": "https://youtube.com/shorts/CCgU8PLMcdI",
            "imageUrl": "https://i.ytimg.com/vi/CCgU8PLMcdI/mqdefault.jpg",
            "notes": ""
        }
    ],
    "Remo Unilat con Mancuerna/KTB (Explicado)": [
        {
            "name": "Remo Unilat en TRX",
            "videoUrl": "https://www.youtube.com/watch?v=sIM4_aMGdlk",
            "imageUrl": "https://i.ytimg.com/vi/sIM4_aMGdlk/mqdefault.jpg",
            "notes": "Controla el Torso que no se gire."
        }
    ]
};
