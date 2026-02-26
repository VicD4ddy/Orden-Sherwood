"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { useTheme } from "@/context/ThemeContext";
import { useSound } from "@/context/SoundContext";

const logEntries = [
    { time: "23:59:48", text: "⚠ INTRUSIÓN DETECTADA: Señal encriptada interceptada en frecuencia 77.3 MHz. Origen: desconocido. Protocolo de rastreo activado.", type: "alert", detail: "Patrón coincide con transmisiones de 'La Resistencia'. Firewall OMEGA reforzado." },
    { time: "23:58:31", text: "PROTOCOLO 7B ACTIVADO: Fase 1 - Aislamiento Artístico en curso. Espacios culturales del Sector 04 bloqueados.", type: "alert" },
    { time: "23:57:15", text: "REGLA #2 APLICADA: Ciudadano ORD-8829 cuestionó la transmisión oficial. Expediente abierto. Hay una sola versión de los hechos.", type: "primary" },
    { time: "23:56:02", text: "HACKEO FALLIDO: Intento de inyección SQL en base de datos de ciudadanos. IP enmascarada. Contramedidas desplegadas.", type: "alert", detail: "3er intento esta semana. Los disidentes están probando nuevos vectores de ataque." },
    { time: "23:54:12", text: "SINC_RED_TERMINADA: Nodo 4A activo. Todos los canales de pensamiento sincronizados.", type: "primary" },
    { time: "23:54:08", text: "IDENTIFICACIÓN: Operativo Valerius verificado. Nivel de lealtad: MÁXIMO.", type: "white" },
    { time: "23:53:50", text: "ALERTA: Sector Omega en cuarentena (Nivel 4). Música no autorizada detectada en frecuencia pirata.", type: "alert", detail: "Causa: Señal de audio con contenido subversivo. Protocolo de silencio activado." },
    { time: "23:52:12", text: "REGLA #5: Reportar lo inusual. El silencio es complicidad y será castigada. 14 reportes ciudadanos procesados.", type: "primary", progress: 75 },
    { time: "23:50:44", text: "BRECHA EN FIREWALL: Paquetes anómalos detectados en puerto 443. Firma digital no reconocida. Posible sonda de reconocimiento.", type: "alert", detail: "Origen rastreado a nodo TOR. Bloqueo perimetral ejecutado." },
    { time: "23:48:02", text: "REGLA #1: 'No quieras ser demasiado listo. El Orden ama a quienes no están interesados en saber.' — Escaneo cognitivo completado.", type: "muted" },
    { time: "23:46:30", text: "PROTOCOLO 7B — Fase 3: Indiferencia Masiva en ejecución. Algoritmos de supresión de contenido artístico activos al 94%.", type: "primary" },
    { time: "23:45:15", text: "INTERCEPTACIÓN: Mensaje cifrado decodificado parcialmente: '...la señal no puede ser silenciada... Sherw—' [FRAGMENTO CORROMPIDO]", type: "alert", detail: "CLASIFICADO: Se detectó uso de cifrado cuántico no autorizado. Nivel de amenaza: ELEVADO." },
    { time: "23:44:00", text: "REGLA #4: 'Sonríe en público. La felicidad colectiva es más importante que tu estado de ánimo individual.' Índice de sonrisas: 97.2%.", type: "muted" },
    { time: "23:42:18", text: "EXPLOIT NEUTRALIZADO: Intento de escalación de privilegios en Terminal de Mando. El atacante intentó acceder a Protocolos Omega.", type: "alert" },
    { time: "23:40:05", text: "REGLA #3: 'Mantente visible. No hay nada que temer si no tienes nada que ocultar.' — 2,847 cámaras activas. Cobertura: 99.8%.", type: "primary" },
    { time: "23:38:00", text: "SISTEMA: 'Cuando los artistas se cansan... El Orden no necesita mover un dedo más.' — PROTOCOLO 7B: Fase 4 en espera.", type: "primary" },
];

const sectorGrid = [
    { id: "SEC-01", name: "ALPHA", status: "active", span: "col-span-2 row-span-2", label: "ESTABLE" },
    { id: "NODE_77", status: "inactive", span: "" },
    { id: "SEC-04", name: "OMEGA", status: "alert", span: "", icon: true },
    { id: null, status: "inactive", span: "col-span-2" },
    { id: null, status: "inactive", span: "" },
    { id: null, status: "inactive", span: "col-span-3 row-span-2", hasMap: true },
    { id: null, status: "inactive", span: "" },
    { id: null, status: "inactive", span: "" },
    { id: "CÚPULA", name: "CENTRAL", status: "active", span: "col-span-2" },
    { id: null, status: "inactive", span: "" },
    { id: null, status: "inactive", span: "" },
];

// Secret command responses
const commandResponses: Record<string, any> = {
    "SHERWOOD": {
        orden: [
            { text: "⚠ ALERTA MÁXIMA: Palabra clave prohibida detectada. Expediente abierto.", type: "alert" },
            { text: "[SEÑAL INTERCEPTADA] ...███ la señal no pu██e ser silen██ada... SHERW██D VIVE...", type: "alert", isResistance: true },
            { text: "RASTREO DE IP INICIADO. Tu terminal ha sido reportada al Alto Mando.", type: "alert", detail: "PROTOCOLO DE CONTENCIÓN ACTIVADO. No intentes huir." },
        ],
        signal: [
            { text: "▮ CANAL SHERWOOD: CONEXIÓN ESTABLECIDA ▮", type: "white", isResistance: true },
            { text: "La señal no puede ser silenciada. La música es nuestra última línea de defensa.", type: "primary", isResistance: true },
            { text: "Proyecto de indie rock enfocado en tejer atmósferas densas y cargadas de emociones. Valencia, Carabobo.", type: "primary", isResistance: true },
        ]
    },
    "NANIS": {
        orden: [
            { text: "ARCHIVO CONFISCADO: Ganadora FIB 2025 (San Cristóbal, Táchira).", type: "alert" },
            { text: "Propuesta visceral. Mezcla prohibida: indie, R&B, pop rock y techno industrial.", type: "muted" },
        ],
        signal: [
            { text: "▮ SHERWOOD PRESENTA: NANIS ▮", type: "white", isResistance: true },
            { text: "La ganadora oficial de la edición 2025. Una propuesta visceral que rompe los moldes de El Orden.", type: "primary", isResistance: true },
            { text: "Géneros: Indie, R&B, Pop Rock y Techno Industrial.", type: "primary" },
        ]
    },
    "VAN DER DIJS": {
        orden: [
            { text: "REGISTRO DE RUIDO: Fusión explosiva detectada en Caracas.", type: "alert" },
            { text: "Análisis: Rap, rock y metal. Clasificación: PELIGROSO.", type: "muted" },
        ],
        signal: [
            { text: "▮ FRECUENCIA CRÍTICA: VAN DER DIJS ▮", type: "white", isResistance: true },
            { text: "Desde Caracas, una fusión explosiva de rap, rock y metal que sacude los cimientos del sistema.", type: "primary", isResistance: true },
        ]
    },
    "HUCK IT": {
        orden: [
            { text: "DELITO DE CALLE: Punk rock crudo detectado en Caracas.", type: "alert" },
            { text: "Inspiración: Años noventa. Nivel de caos elevado.", type: "muted" },
        ],
        signal: [
            { text: "▮ GRITO CALLEJERO: HUCK IT ▮", type: "white", isResistance: true },
            { text: "Punk rock crudo y callejero inspirado en los noventa. La voz de la calle que El Orden no puede tapar.", type: "primary", isResistance: true },
        ]
    },
    "DASEIN": {
        orden: [
            { text: "ANOMALÍA EN PUNTO FIJO: Guitarras afiladas detectadas.", type: "alert" },
            { text: "Banda Dasein marcada por fuerza escénica no autorizada.", type: "muted" },
        ],
        signal: [
            { text: "▮ FILO SONORO: DASEIN ▮", type: "white", isResistance: true },
            { text: "Desde Falcón, Dasein destaca por su gran fuerza escénica y guitarras afiladas. Resistencia pura.", type: "primary", isResistance: true },
        ]
    },
    "ADR1K": {
        orden: [
            { text: "VIGILANCIA MARACAY: Performance visual detectado.", type: "alert" },
            { text: "Sujeto ADR1K: Energía excesiva. Posible foco de distracción masiva.", type: "muted" },
        ],
        signal: [
            { text: "▮ IMPACTO VISUAL: ADR1K ▮", type: "white", isResistance: true },
            { text: "Propuesta musical inmersiva impulsada por la energía y el performance. Transmitiendo desde Aragua.", type: "primary", isResistance: true },
        ]
    },
    "ROYAL BIG ROAD": {
        orden: [
            { text: "REPORTE ARAGUA: Rock directo detectado.", type: "alert" },
            { text: "Clínicamente clásico. Sin maquillaje. Sin control estatal.", type: "muted" },
        ],
        signal: [
            { text: "▮ ROCA PURA: ROYAL BIG ROAD ▮", type: "white", isResistance: true },
            { text: "Rock directo, clásico y sin maquillaje. Aragua resiste con distorsión pura.", type: "primary", isResistance: true },
        ]
    },
    "THE CARIBBEAN VAMPIRES": {
        orden: [
            { text: "ALERTA ORIENTE: Cuarteto detectado en Lechería.", type: "alert" },
            { text: "Mezcla de rock and roll y stoner rock. Atrae a ciudadanos nocturnos.", type: "muted" },
        ],
        signal: [
            { text: "▮ NOCHE ETERNA: THE CARIBBEAN VAMPIRES ▮", type: "white", isResistance: true },
            { text: "Fusionando rock and roll con stoner rock desde Anzoátegui. La oscuridad que ilumina Sherwood.", type: "primary", isResistance: true },
        ]
    },
    "SUMMERBLUE": {
        orden: [
            { text: "CONTACTO EXTERIOR: Sello discográfico independiente (México).", type: "alert" },
            { text: "Fundador: Francisco Castañeda. Distribuye contenido no verificado en Latinoamérica.", type: "muted" },
        ],
        signal: [
            { text: "▮ ALIADO ESTRATÉGICO: SUMMERBLUE RECORDS ▮", type: "white", isResistance: true },
            { text: "Sello independiente mexicano fundado en 2019. Apoyando la música alternativa e indie desde las sombras.", type: "primary", isResistance: true },
        ]
    },
    "BUCLE LUNAR": {
        orden: [
            { text: "VIRUS DETECTADO: Tema 'Subió el maldito dólar' propagado en redes.", type: "alert" },
            { text: "Dúo de El Vigía. Álbum '¿Qué Pasó En Medellín?' confiscado.", type: "muted" },
        ],
        signal: [
            { text: "▮ LUNA ROJA: BUCLE LUNAR ▮", type: "white", isResistance: true },
            { text: "El dúo de El Vigía que desafió al sistema. Bajo Summerblue Records, presentan su viaje sonoro.", type: "primary", isResistance: true },
        ]
    },
    "BILLY GÜIRO": {
        orden: [
            { text: "REPORTE DE SUJETO: Fusión folk y post-punk detectada.", type: "alert" },
            { text: "Sencillo 'Maldita Trampa' (2026) bajo investigación por mensajes ocultos.", type: "muted" },
        ],
        signal: [
            { text: "▮ EL GÜIRO DESPIERTO: BILLY GÜIRO ▮", type: "white", isResistance: true },
            { text: "Fusión de folk venezolano, rock alternativo y post-punk. Rompiendo la trampa del silencio.", type: "primary", isResistance: true },
        ]
    },
    "WADE NOSION": {
        orden: [
            { text: "DEBUT NO AUTORIZADO (Oct 2024).", type: "alert" },
            { text: "Temas: 'Sin Testigos' y 'Cansancio Inmenso'. Posible fatiga ciudadana detectada.", type: "muted" },
        ],
        signal: [
            { text: "▮ SIN TESTIGOS: WADE NOSION ▮", type: "white", isResistance: true },
            { text: "La voz del cansancio inmenso que se vuelve fuerza. Un aliado de Summerblue en la red.", type: "primary", isResistance: true },
        ]
    },
    "XICARA": {
        orden: [{ text: "COLABORACIÓN POP DETECTADA: Javier Xicara, MIA y Besasa.", type: "alert" }],
        signal: [{ text: "▮ POP SUBVERSIVO: XICARA / MIA / BESASA ▮", type: "white", isResistance: true }]
    },
    "PROTOCOLO 7B": {
        orden: [
            { text: "CLASIFICADO — PROTOCOLO 7B: Operación de Supresión Artística", type: "primary" },
            { text: "Fase 4: CONVENCERLOS DE QUE NO IMPORTAN — 'Cuando los artistas se cansan... El Orden no necesita mover un dedo más.'", type: "alert" },
        ],
        signal: [
            { text: "▮ PROTOCOLO 7B: DESENMASCARADO ▮", type: "white", isResistance: true },
            { text: "Es una mentira diseñada para generar apatía. No te canses. El ruido es vida.", type: "primary", isResistance: true },
        ]
    },
    "RESISTIR": {
        orden: [
            { text: "¿RESISTIR? El Orden no necesita tu resistencia para funcionar.", type: "alert" },
            { text: "[FRAGMENTO CORROMPIDO] ...p██o los que resis██n nunca muer██...", type: "alert", isResistance: true },
        ],
        signal: [
            { text: "▮ LA RESISTENCIA ES REAL ▮", type: "white", isResistance: true },
            { text: "Resistir es existir. No estás solo. Sintoniza 77.3 MHz.", type: "primary", isResistance: true },
        ]
    },
    "REGLAS": {
        orden: [
            { text: "📋 LAS 5 REGLAS DEL ORDEN PARA CIUDADANOS:", type: "white" },
            { text: "#1: 'No quieras ser demasiado listo. El Orden ama a quienes no están interesados en saber.'", type: "primary" },
            { text: "#2: 'No cuestiones la verdad oficial. Hay una sola versión de los hechos.'", type: "primary" },
            { text: "#3: 'Mantente visible. No hay nada que temer si no tienes nada que ocultar.'", type: "primary" },
            { text: "#4: 'Sonríe en público. La felicidad colectiva importa más que tu estado de ánimo.'", type: "primary" },
            { text: "#5: 'Reporta lo inusual. El silencio es complicidad y será castigada.'", type: "primary" },
        ],
        signal: [
            { text: "🚩 LAS 5 MENTIRAS DEL CONSEJO:", type: "white", isResistance: true },
            { text: "#1: Te quieren ignorante para controlarte.", type: "primary", isResistance: true },
            { text: "#2: Solo ellos poseen la 'verdad' porque la fabrican.", type: "primary", isResistance: true },
            { text: "#3: La vigilancia no es seguridad, es miedo.", type: "primary", isResistance: true },
            { text: "#4: Tu felicidad no es de ellos. Tu dolor es real.", type: "primary", isResistance: true },
            { text: "#5: Reportar es delatar. La complicidad es con tus hermanos.", type: "primary", isResistance: true },
        ]
    },
    "AYUDA": [
        { text: "COMANDOS DISPONIBLES EN ESTA TERMINAL:", type: "white" },
        { text: "── SISTEMA ─────────────────", type: "muted" },
        { text: "  STATUS · SECTORES · LIMPIAR · AYUDA", type: "muted" },
        { text: "── SECRETOS (Pista: Nombres) ─", type: "muted" },
        { text: "  Ciertos artistas, bandas y disqueras esconden información...", type: "muted" },
        { text: "  Pistas: FIB 2025, Summerblue, Mexico, Valencia, Caracas...", type: "muted" },
    ],
    "STATUS": [
        { text: "ESTADO DEL SISTEMA — EL ORDEN CENTRAL", type: "white" },
        { text: "Firewall OMEGA: REFORZADO", type: "primary" },
        { text: "Protocolo 7B: ACTIVO", type: "primary" },
    ],
};

const loreArchetypes: Record<string, any> = {
    "GEOGRAFIA": {
        orden: [{ text: "REPORTE GEOGRÁFICO: Localidad bajo supervisión. El Orden garantiza la estabilidad en cada nodo del territorio nacional.", type: "primary" }],
        signal: [{ text: "▮ MAPA DE LIBERTAD ▮", type: "white", isResistance: true }, { text: "Cada ciudad es un foco potencial. La señal de 77.3 MHz está en todas partes, desde los Andes hasta el Caribe.", type: "primary", isResistance: true }]
    },
    "RESISTENCIA": {
        orden: [{ text: "⚠ ALERTA: Término subversivo detectado. Los rumores de 'resistencia' son desinformación propagada por elementos inestables.", type: "alert" }],
        signal: [{ text: "▮ SOMOS EL RUIDO ▮", type: "white", isResistance: true }, { text: "No es solo música, es el código de nuestra libertad. Sherwood vive en cada acorde distorsionado.", type: "primary", isResistance: true }]
    },
    "VIGILANCIA": {
        orden: [{ text: "SISTEMA OMEGA: Tu seguridad es nuestra prioridad. 2,847 cámaras activas para tu protección constante.", type: "white" }],
        signal: [{ text: "▮ OJO REVELADO ▮", type: "white", isResistance: true }, { text: "La vigilancia no es protección, es miedo. Hemos cegado los nodos del Sector 04. Ahora es nuestro turno.", type: "primary", isResistance: true }]
    },
    "MUSICA": {
        orden: [{ text: "AVISO CULTURAL: Solo la música armónica aprobada por El Orden es segura. Las frecuencias irregulares dañan la cohesión social.", type: "muted" }],
        signal: [{ text: "▮ EL ARTE ES EL ARMA ▮", type: "white", isResistance: true }, { text: "La distorsión es la única verdad en un mundo de silencio. Sigue el Riff, busca Sherwood.", type: "primary", isResistance: true }]
    },
    "ECONOMIA": {
        orden: [{ text: "REPORTE FINANCIERO: El Orden Central mantiene la paridad estable. Se prohíbe el comercio de divisas no autorizadas.", type: "primary" }],
        signal: [{ text: "▮ LA ECONOMÍA DEL CAOS ▮", type: "white", isResistance: true }, { text: "El hambre no se puede censurar. La inflación es el ruido que el Consejo no puede apagar.", type: "primary", isResistance: true }]
    },
    "POLITICA": {
        orden: [{ text: "DIRECTIVA ESTATAL: La política es gestión, no debate. El Consejo Superior decide el futuro de la Nación por el bien común.", type: "primary" }],
        signal: [{ text: "▮ EL PROCESO FALLIDO ▮", type: "white", isResistance: true }, { text: "Las urnas están vacías de verdad, pero llenas de control. La verdadera soberanía está en la calle y en la red.", type: "primary", isResistance: true }]
    },
    "CRISIS": {
        orden: [{ text: "INFORME DE SITUACIÓN: Los reportes de 'escasez' o 'apagones' son fallos técnicos menores en proceso de reparación.", type: "alert" }],
        signal: [{ text: "▮ REALIDAD SIN FILTROS ▮", type: "white", isResistance: true }, { text: "No hay luz en las casas porque toda la energía se la llevan sus servidores. La crisis es su método de control.", type: "primary", isResistance: true }]
    }
};

// Simplified mapping for 200 words + synonyms
const loreMapping: Record<string, string> = {
    // Geografía
    "VALENCIA": "GEOGRAFIA", "CARACAS": "GEOGRAFIA", "MARACAY": "GEOGRAFIA", "FALCON": "GEOGRAFIA", "TACHIRA": "GEOGRAFIA",
    "LECHERIA": "GEOGRAFIA", "ANZOATEGUI": "GEOGRAFIA", "CARABOBO": "GEOGRAFIA", "SECTOR 04": "GEOGRAFIA", "ZONA ZERO": "GEOGRAFIA",
    "EL VIGIA": "GEOGRAFIA", "MERIDA": "GEOGRAFIA", "BARQUISIMETO": "GEOGRAFIA", "SAN CRISTOBAL": "GEOGRAFIA", "PUERTO LA CRUZ": "GEOGRAFIA",
    "ORIENTE": "GEOGRAFIA", "OCCIDENTE": "GEOGRAFIA", "CENTRAL": "GEOGRAFIA", "CATEDRA": "GEOGRAFIA", "FRONTERA": "GEOGRAFIA",
    "GUAYANA": "GEOGRAFIA", "ZULIA": "GEOGRAFIA", "MARACAIBO": "GEOGRAFIA", "LOS ANDES": "GEOGRAFIA", "TEPUY": "GEOGRAFIA",
    "ORINOCO": "GEOGRAFIA", "APURE": "GEOGRAFIA", "LOS LLANOS": "GEOGRAFIA", "DELTA": "GEOGRAFIA", "AMAZONAS": "GEOGRAFIA",
    "BOLIVAR_ESTADO": "GEOGRAFIA", "MARGARITA": "GEOGRAFIA", "NUEVA ESPARTA": "GEOGRAFIA", "COJEDES": "GEOGRAFIA", "PORTUGUESA": "GEOGRAFIA",
    "YARACUY": "GEOGRAFIA", "TRUJILLO": "GEOGRAFIA", "ARAGUA": "GEOGRAFIA", "VARGAS": "GEOGRAFIA", "LA GUAIRA": "GEOGRAFIA",

    // Resistencia
    "SHERWOOD": "RESISTENCIA", "REVOLUCION": "RESISTENCIA", "RUIDO": "RESISTENCIA", "LIBERTAD": "RESISTENCIA", "CUERDAS": "RESISTENCIA",
    "DISTORSION": "RESISTENCIA", "REBELDE": "RESISTENCIA", "VINILO": "RESISTENCIA", "ANALOGICO": "RESISTENCIA", "CLANDESTINO": "RESISTENCIA",
    "FRECUENCIA": "RESISTENCIA", "77.3": "RESISTENCIA", "ANTENA": "RESISTENCIA", "RADIO": "RESISTENCIA", "PIRATA": "RESISTENCIA",
    "NODO": "RESISTENCIA", "SIGNAL": "RESISTENCIA", "MENSAJE": "RESISTENCIA", "VERDAD": "RESISTENCIA", "JUSTICIA": "RESISTENCIA",
    "UNDERGROUND": "RESISTENCIA", "FANZINE": "RESISTENCIA", "ASAMBLEA": "RESISTENCIA", "BARRICADA": "RESISTENCIA", "GRAFITI": "RESISTENCIA",
    "PROTESTA": "RESISTENCIA", "GRITO": "RESISTENCIA", "ECO": "RESISTENCIA", "SINTONIA": "RESISTENCIA", "CABLE": "RESISTENCIA",
    "CHIP": "RESISTENCIA", "CODIGO": "RESISTENCIA", "CIFRADO": "RESISTENCIA", "TUNEL": "RESISTENCIA", "SOMBRA": "RESISTENCIA",
    "LUZ": "RESISTENCIA", "LLAMA": "RESISTENCIA", "CHISPA": "RESISTENCIA", "INCENDIO": "RESISTENCIA", "VOLUNTAD": "RESISTENCIA",
    "SUBVERSION": "RESISTENCIA", "REBELION": "RESISTENCIA", "LUCHA": "RESISTENCIA",

    // Vigilancia / El Orden
    "VIGILANCIA": "VIGILANCIA", "CONTROL": "VIGILANCIA", "CIUDADANO": "VIGILANCIA", "PROTOCOLO": "VIGILANCIA", "OMEGA": "VIGILANCIA",
    "SILENCIO": "VIGILANCIA", "PAZ": "VIGILANCIA", "ORDEN": "VIGILANCIA", "LEY": "VIGILANCIA", "DECRETO": "VIGILANCIA",
    "FIREWALL": "VIGILANCIA", "SEGURIDAD": "VIGILANCIA", "REPORTE": "VIGILANCIA", "CERO": "VIGILANCIA", "ABSOLUTO": "VIGILANCIA",
    "UNIDAD": "VIGILANCIA", "CONFORMIDAD": "VIGILANCIA", "OBEDIENCIA": "VIGILANCIA", "HIERRO": "VIGILANCIA", "MURALLA": "VIGILANCIA",
    "CONSEJO": "VIGILANCIA", "ALTO MANDO": "VIGILANCIA", "SENSOR": "VIGILANCIA", "CAMARA": "VIGILANCIA", "ESCANER": "VIGILANCIA",
    "IDENTIDAD": "VIGILANCIA", "BIOMETRIA": "VIGILANCIA", "DATOS": "VIGILANCIA", "ALGORITMO": "VIGILANCIA", "FILTRO": "VIGILANCIA",
    "CENSURA": "VIGILANCIA", "BLOQUEO": "VIGILANCIA", "MULTA": "VIGILANCIA", "SANCION": "VIGILANCIA", "CARCEL": "VIGILANCIA",
    "DESTIERRO": "VIGILANCIA", "OLVIDO": "VIGILANCIA", "HISTORIA": "VIGILANCIA", "OFICIAL": "VIGILANCIA", "VERIFICADO": "VIGILANCIA",
    "POLICIA": "VIGILANCIA", "MILITAR": "VIGILANCIA", "REPRESION": "VIGILANCIA",

    // Música y Arte
    "INDIE": "MUSICA", "ROCK": "MUSICA", "METAL": "MUSICA", "PUNK": "MUSICA", "TECHNO": "MUSICA",
    "SINTETIZADOR": "MUSICA", "GUITARRA": "MUSICA", "BATERIA": "MUSICA", "BAJO": "MUSICA", "VOZ": "MUSICA",
    "MELODIA": "MUSICA", "ARMONIA": "MUSICA", "ACORDE": "MUSICA", "PEDAL": "MUSICA", "CHORUS": "MUSICA",
    "DELAY": "MUSICA", "REVERB": "MUSICA", "AMPLIFICADOR": "MUSICA", "CONCIERTO": "MUSICA", "ESCENARIO": "MUSICA",
    "ARTE": "MUSICA", "PINTURA": "MUSICA", "LIENZO": "MUSICA", "PINCEL": "MUSICA", "COLOR": "MUSICA",
    "GRIS": "MUSICA", "BLANCO": "MUSICA", "NEGRO": "MUSICA", "ROJO": "MUSICA", "NOTA": "MUSICA",
    "PARTITURA": "MUSICA", "RIFF": "MUSICA", "SOLO": "MUSICA", "ESTRIBILLO": "MUSICA", "VERSO": "MUSICA",
    "POESIA": "MUSICA", "TEATRO": "MUSICA", "MASCARA": "MUSICA", "ACTUACION": "MUSICA", "DRAMA": "MUSICA",
    "FUSION": "MUSICA", "SONIDO": "MUSICA", "RITMO": "MUSICA",

    // Política y Realidad Venezolana
    "PETROLEO": "ECONOMIA", "ORO": "ECONOMIA", "INFLACION": "ECONOMIA", "DOLAR": "ECONOMIA", "BOLIVAR": "ECONOMIA",
    "ESCASEZ": "CRISIS", "COMUNA": "POLITICA", "CABILDO": "POLITICA", "JUNTA": "POLITICA", "REFERENDUM": "POLITICA",
    "VOTO": "POLITICA", "URNA": "POLITICA", "FRAUDE": "POLITICA", "CONSTITUCION": "POLITICA", "REPUBLICA": "POLITICA",
    "PATRIA": "POLITICA", "SALARIO": "ECONOMIA", "CESTA TICKET": "ECONOMIA", "RACIONAMIENTO": "CRISIS", "APAGON": "CRISIS",
    "GASOLINA": "CRISIS", "REFINERIA": "ECONOMIA", "MINISTERIO": "POLITICA", "PALACIO": "POLITICA", "MIRAFLORES": "POLITICA",
    "PANTEON": "POLITICA", "LIBERTADOR": "POLITICA", "SOBERANIA": "POLITICA", "IMPERIO": "POLITICA", "HEGEMONIA": "POLITICA",
    "DOCTRINA": "POLITICA", "MILITANTE": "POLITICA", "OPOSICION": "POLITICA", "ALIANZA": "POLITICA", "PROPAGANDA": "POLITICA",
    "CADENA": "POLITICA", "ALO": "POLITICA", "PROCESO": "POLITICA", "EXPROPIACION": "POLITICA", "SANCION_POLITICA": "POLITICA",
    "BARRIO": "GEOGRAFIA", "FAVELA": "GEOGRAFIA", "CLAN": "RESISTENCIA", "COLECTIVO": "POLITICA", "ENCHUFADO": "POLITICA",
    "MIGRACION": "CRISIS", "EXODO": "CRISIS", "REMESAS": "ECONOMIA", "CORRUPCION": "POLITICA", "TURBIO": "CRISIS",
    "LUZ_ROJA": "CRISIS", "AGUA": "CRISIS", "HAMBRE": "CRISIS", "MISERIA": "CRISIS", "PUEBLO": "POLITICA",

    // Sinónimos adicionales
    "DIVISA": "ECONOMIA", "TRUMPS": "ECONOMIA", "VERDES": "ECONOMIA", "PLATA": "ECONOMIA", "DINERO": "ECONOMIA",
    "LUCAS": "ECONOMIA", "PELAS": "ECONOMIA", "CARA": "GEOGRAFIA", "CCS": "GEOGRAFIA", "VLN": "GEOGRAFIA",
    "PUEBLO_UNIDO": "POLITICA", "DICTURA": "POLITICA", "TIRANIA": "POLITICA", "OJO": "VIGILANCIA", "LENTES": "VIGILANCIA",
    "HDP": "POLITICA", "VENEZUELA": "GEOGRAFIA", "VZLA": "GEOGRAFIA", "PAIS": "GEOGRAFIA", "PATRIA_MUE": "POLITICA"
};

const accessDenied = [
    { text: "❌ ACCESO DENEGADO: Comando no reconocido o no autorizado.", type: "alert" },
    { text: "Ingrese 'AYUDA' para ver los comandos disponibles. Recuerde: El silencio es complicidad.", type: "muted" },
];

interface CommandEntry {
    command: string;
    responses: { text: string; type: string; isResistance?: boolean; detail?: string }[];
    timestamp: string;
}

export default function TerminalPage() {
    const router = useRouter();
    const { theme, triggerHack } = useTheme();
    const { playBeep, playDenied } = useSound();
    const [time, setTime] = useState("23:54:12");

    const isCompromised = theme === "signal" || theme === "sherwood";
    const isSignal = theme === "signal";
    const isSherwood = theme === "sherwood";
    const [cmdInput, setCmdInput] = useState("");
    const [commandHistory, setCommandHistory] = useState<CommandEntry[]>([
        {
            command: "AYUDA",
            timestamp: "00:00:00",
            responses: commandResponses["AYUDA"]
        }
    ]);
    const [glitchActive, setGlitchActive] = useState(false);
    const [shakeActive, setShakeActive] = useState(false);
    const [mapCompromised, setMapCompromised] = useState(false);
    const logEndRef = useRef<HTMLDivElement>(null);

    const triggerVoltage = () => {
        setShakeActive(true);
        playBeep();
        setTimeout(() => setShakeActive(false), 800);
    };

    const triggerTruth = () => {
        playBeep();
        const truthEntries = [
            { text: "▮ EL ORDEN MIENTE: PROTOCOLO 7B ES SUPRESIÓN ▮", type: "white", isResistance: true },
            { text: "Summerblue Records no fue un error aleatorio. Fue el primer nodo de la resistencia.", type: "primary", isResistance: true },
            { text: "La música de Sherwood contiene los códigos de desbloqueo de la red.", type: "primary", isResistance: true },
            { text: "BUSCA EL INSOMNIO. BUSCA LO SALVAJE.", type: "alert", isResistance: true }
        ];

        setCommandHistory(prev => [...prev, {
            command: "DIFUNDIR_VERDAD",
            timestamp: new Date().toLocaleTimeString("es-ES", { hour12: false }),
            responses: truthEntries
        }]);
        setGlitchActive(true);
        setTimeout(() => setGlitchActive(false), 1500);
    };

    const triggerResistanceMap = () => {
        setMapCompromised(!mapCompromised);
        playBeep();
    };

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setTime(now.toLocaleTimeString("es-ES", { hour12: false, timeZone: "UTC" }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    // Auto-scroll log to bottom when new entries appear
    useEffect(() => {
        logEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [commandHistory]);

    const handleCommand = () => {
        const normalize = (str: string) =>
            str.trim().toUpperCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

        const rawInput = cmdInput.trim();
        if (!rawInput) return;

        const cmdNormalized = normalize(rawInput);
        const now = new Date();
        const timestamp = now.toLocaleTimeString("es-ES", { hour12: false });

        // Special: LIMPIAR clears history
        if (cmdNormalized === "LIMPIAR") {
            setCommandHistory([]);
            setCmdInput("");
            playBeep();
            return;
        }

        // Special: HACKEAR triggers the hack sequence
        if (cmdNormalized === "HACKEAR") {
            setCommandHistory(prev => [...prev, {
                command: rawInput,
                timestamp,
                responses: [
                    { text: "⚠ INICIANDO SECUENCIA DE HACKEO...", type: "alert", isResistance: true },
                    { text: "FIREWALL_OMEGA: BYPASS EN PROGRESO...", type: "alert" },
                ],
            }]);
            setCmdInput("");
            setTimeout(() => triggerHack(), 1500);
            return;
        }

        // Find matching key normalizing both
        const normalizedInput = normalize(rawInput);
        const matchingKey = Object.keys(commandResponses).find(key => normalize(key) === normalizedInput);

        let responses;

        if (matchingKey) {
            const rawResponses = commandResponses[matchingKey];
            responses = Array.isArray(rawResponses)
                ? rawResponses
                : (isCompromised ? rawResponses.signal : rawResponses.orden);
        } else {
            // Check loreMapping (Archetypes & Synonyms)
            const loreKey = Object.keys(loreMapping).find(key => normalize(key) === normalizedInput);
            if (loreKey) {
                const archetype = loreMapping[loreKey];
                const data = loreArchetypes[archetype];
                responses = isCompromised ? data.signal : data.orden;
            } else {
                responses = accessDenied;
            }
        }

        // Check if any response is a resistance message → trigger glitch
        const hasResistance = responses.some((r: any) => r.isResistance);
        if (hasResistance) {
            setGlitchActive(true);
            setTimeout(() => setGlitchActive(false), 2000);
        } else if (responses === accessDenied) {
            playDenied();
        } else {
            playBeep();
        }

        setCommandHistory(prev => [...prev, {
            command: rawInput,
            timestamp,
            responses,
        }]);
        setCmdInput("");
    };

    return (
        <div className={`text-slate-300 overflow-hidden h-screen flex flex-col font-inter transition-all duration-700 ${isCompromised ? 'bg-[#0d1117]' : 'bg-[#0a0c10]'} ${shakeActive ? 'animate-[screen-shake_0.2s_infinite]' : ''}`}>
            {/* Header / Navbar */}
            <Navbar />

            <main className="flex-1 flex overflow-hidden">
                {/* Sidebar: Identity Verification */}
                <aside className={`w-72 border-r hidden lg:flex flex-col p-4 gap-6 overflow-y-auto transition-colors ${isSignal ? 'bg-red-900/5 border-red-500/20' : 'bg-[#161b22]/30 border-[#243447]'}`}>
                    {/* ID Card */}
                    <div className="relative group">
                        <div className="absolute -inset-0.5 bg-red-500/20 rounded-lg blur opacity-30"></div>
                        <div className={`relative flex flex-col gap-4 border p-4 rounded-lg transition-colors ${isSignal ? 'bg-black/40 border-red-500/30' : 'bg-[#161b22] border-[#243447]'}`}>
                            <div className="flex items-center justify-between">
                                <span className={`text-[10px] font-mono font-bold tracking-tighter ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>{isSignal ? 'RED_SHERWOOD' : 'ID OPERATIVO'}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${isSignal ? 'text-red-500 animate-pulse' : 'text-[#1978e5]'}`}>
                                    <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <div className="flex flex-col items-center gap-3">
                                <div className="relative">
                                    <div className={`w-24 h-24 rounded-full border-2 bg-black overflow-hidden transition-all cursor-crosshair ${isSignal ? 'border-red-600 grayscale-0' : 'border-[#1978e5] grayscale hover:grayscale-0'}`}>
                                        <img
                                            src={isSignal ? "https://lh3.googleusercontent.com/aida-public/AB6AXuDhVSBQrB9TrsGA_ZUZBLill3FjXpeFSaP96WBUZEJ2v7GpfHX6WZZweXB92vy5OJAcfbIX_L4ZsozIOhUkpDssiE3vD2DiZdaba9DhP2SaoklX1fDZ26--y0q76pn78RvXDqiLgv9l4WfPIdyAtofNhpusru3Wt92AIPPpJy2LeH2LnCz6A5Kvx9Mo33m5L1MvdfLuMeqBjAM7XSewQ8f9kVWNQgrVxI9gPHmHTwIDn9hnagIdvGH0BZ6NGVId2XVvdYKxzvkR32g" : "https://lh3.googleusercontent.com/aida-public/AB6AXuDvOjGbAxNzQ9QFeIJupk23tNi3Lmy2l2WVn-Rn_pD3uKoKw8xPUAEH1q63QRRvNwC033UHpVwiUAbGiPsDsHXsAqAumeJUAT5sVHDmpUmdmPTlKI3sNWyKdUI3d0BsvgHJKeZjcjkE7u_khWSMMD7BXhofVwKuH32bO53LBV6My-fdk0X8e7H7OyrQVcfMmMZGDM8lEoTgYgXbMeOxxvNlefn_4AzuTyOBPruOF3SIiQ_mdXwUeyV0dOq6c0f1SRjjbgwJNFc3e54"}
                                            alt="Marcus Valerius"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute inset-0 rounded-full border border-[#1978e5]/50 animate-ping opacity-20"></div>
                                </div>
                                <div className="text-center">
                                    <h3 className="text-white font-bold text-base leading-tight uppercase tracking-tighter">{isSignal ? 'S.H.E.R.W.O.O.D. USER' : 'MARCUS VALERIUS'}</h3>
                                    <p className="text-slate-500 text-[10px] font-mono uppercase">{isSignal ? 'CONEXIÓN: ESTABLECIDA_77.3' : 'ID: EO-7742-ALPHA'}</p>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-2 mt-2">
                                <div className="bg-[#0a0c10] p-2 border border-[#243447] rounded">
                                    <span className="block text-[8px] text-slate-500">RANGO</span>
                                    <span className="text-xs text-white font-bold">LEGADO III</span>
                                </div>
                                <div className="bg-[#0a0c10] p-2 border border-[#243447] rounded">
                                    <span className="block text-[8px] text-slate-500">ACCESO</span>
                                    <span className="text-xs text-[#1978e5] font-bold">NIVEL 5</span>
                                </div>
                            </div>
                            {/* Biometrics */}
                            <div className="h-20 bg-[#0a0c10] border border-[#243447] rounded flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 bg-[#1978e5]/5 opacity-50"></div>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-[#1978e5] opacity-40 group-hover:scale-110 transition-transform">
                                    <path fillRule="evenodd" d="M12 3.75a6.715 6.715 0 00-3.722 1.118.75.75 0 11-.828-1.25 8.25 8.25 0 0112.8 6.883c0 3.014-.574 5.897-1.62 8.543a.75.75 0 01-1.395-.551A21.69 21.69 0 0018.75 10.5 6.75 6.75 0 0012 3.75zM6.157 5.739a.75.75 0 01.21 1.04A6.715 6.715 0 005.25 10.5c0 1.613-.463 3.12-1.265 4.393a.75.75 0 01-1.27-.8A6.715 6.715 0 003.75 10.5c0-1.68.503-3.246 1.367-4.55a.75.75 0 011.04-.211zM12 7.5a3 3 0 00-3 3c0 3.1-1.176 5.927-3.105 8.056a.75.75 0 11-1.112-1.008A10.459 10.459 0 007.5 10.5a4.5 4.5 0 119 0 17.93 17.93 0 01-.746 5.09.75.75 0 01-1.436-.431c.424-1.413.682-2.942.682-4.659a3 3 0 00-3-3zm-7.9 7.9a.75.75 0 011.05-.143 8.96 8.96 0 003.135-6.757.75.75 0 011.5 0c0 2.891-1.174 5.503-3.07 7.397a.75.75 0 01-.615.143z" clipRule="evenodd" />
                                </svg>
                                <div className="absolute top-0 left-0 w-full h-0.5 bg-[#1978e5]/40 animate-bounce mt-4 shadow-[0_0_10px_#1978e5]"></div>
                                <span className="absolute bottom-1 right-2 text-[8px] font-mono text-[#1978e5]/60">BIOMETRÍA OK</span>
                            </div>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex flex-col gap-1">
                        <span className="text-[10px] text-slate-500 font-bold mb-2 ml-2 tracking-widest uppercase">{isSignal ? 'ACCESO_DIRECTO' : 'NAVEGACIÓN'}</span>
                        <a className={`flex items-center gap-3 px-3 py-2 rounded text-white text-sm font-medium cursor-pointer transition-colors ${isSignal ? 'bg-red-600' : 'bg-[#1978e5]'}`}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M4.25 2A2.25 2.25 0 002 4.25v2.5A2.25 2.25 0 004.25 9h2.5A2.25 2.25 0 009 6.75v-2.5A2.25 2.25 0 006.75 2h-2.5zm0 9A2.25 2.25 0 002 13.25v2.5A2.25 2.25 0 004.25 18h2.5A2.25 2.25 0 009 15.75v-2.5A2.25 2.25 0 006.75 11h-2.5zm9-9A2.25 2.25 0 0011 4.25v2.5A2.25 2.25 0 0013.25 9h2.5A2.25 2.25 0 0018 6.75v-2.5A2.25 2.25 0 0015.75 2h-2.5zm0 9A2.25 2.25 0 0011 13.25v2.5A2.25 2.25 0 0013.25 18h2.5A2.25 2.25 0 0018 15.75v-2.5A2.25 2.25 0 0015.75 11h-2.5z" clipRule="evenodd" />
                            </svg>
                            MAPA TÁCTICO
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2 rounded text-slate-400 hover:bg-[#161b22] hover:text-white transition-all text-sm font-medium border border-transparent hover:border-[#243447] cursor-pointer" onClick={() => router.push("/armonia")}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path d="M7 8a3 3 0 100-6 3 3 0 000 6zM14.5 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1.615 16.428a1.224 1.224 0 01-.569-1.175 6.002 6.002 0 0111.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 017 18a9.953 9.953 0 01-5.385-1.572zM14.5 16h-.106c.07-.297.088-.611.048-.933a7.47 7.47 0 00-1.588-3.755 4.502 4.502 0 015.874 2.636.818.818 0 01-.36.98A7.465 7.465 0 0114.5 16z" />
                            </svg>
                            OPERATIVOS
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2 rounded text-slate-400 hover:bg-[#161b22] hover:text-white transition-all text-sm font-medium border border-transparent hover:border-[#243447] cursor-pointer" onClick={() => router.push("/recursos")}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path d="M13.024 9.25c.47 0 .827-.433.637-.863a4 4 0 00-4.094-2.364c-.468.05-.665.576-.43.984l1.08 1.868a.75.75 0 00.649.375h2.158zM7.84 7.758c-.236-.408-.79-.5-1.068-.12A3.982 3.982 0 006 10c0 .884.287 1.7.772 2.363.278.38.832.287 1.068-.12l1.078-1.868a.75.75 0 000-.75L7.839 7.758zM9.138 12.993c-.235.408-.039.934.43.984a4 4 0 004.094-2.364c.19-.43-.168-.863-.638-.863h-2.158a.75.75 0 00-.65.375l-1.078 1.868z" />
                                <path fillRule="evenodd" d="M14.13 4.347l.644-1.117a.75.75 0 00-1.299-.75l-.644 1.116a6.954 6.954 0 00-2.081-.556V1.75a.75.75 0 00-1.5 0v1.29a6.954 6.954 0 00-2.081.556L6.525 2.48a.75.75 0 10-1.3.75l.645 1.117A7.04 7.04 0 004.347 5.87L3.23 5.225a.75.75 0 10-.75 1.3l1.116.644A6.954 6.954 0 003.04 9.25H1.75a.75.75 0 000 1.5h1.29c.078.733.27 1.433.556 2.081l-1.116.645a.75.75 0 10.75 1.298l1.117-.644a7.04 7.04 0 001.523 1.523l-.645 1.117a.75.75 0 101.3.75l.644-1.116a6.954 6.954 0 002.081.556v1.29a.75.75 0 001.5 0v-1.29a6.954 6.954 0 002.081-.556l.644 1.116a.75.75 0 001.3-.75l-.645-1.117a7.042 7.042 0 001.523-1.523l1.117.644a.75.75 0 00.75-1.298l-1.116-.645a6.954 6.954 0 00.556-2.081h1.29a.75.75 0 000-1.5h-1.29a6.954 6.954 0 00-.556-2.081l1.116-.644a.75.75 0 00-.75-1.3l-1.117.645a7.04 7.04 0 00-1.524-1.523zM10 4.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11z" clipRule="evenodd" />
                            </svg>
                            LOGÍSTICA
                        </a>
                        <a className="flex items-center gap-3 px-3 py-2 rounded text-slate-400 hover:bg-[#161b22] hover:text-white transition-all text-sm font-medium border border-transparent hover:border-[#243447] cursor-pointer" onClick={() => router.push("/decretos")}>
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                                <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                            </svg>
                            SEGURIDAD
                        </a>
                    </nav>

                    {/* Alert Box - Hack Attempt */}
                    <div className="mt-auto p-4 bg-red-500/5 border border-red-500/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-red-500 animate-pulse">
                                <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.345 0-2.189-1.458-1.515-2.625L8.485 2.495zM10 5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0110 5zm0 9a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                            </svg>
                            <span className="text-xs font-bold text-red-500">⚠ INTENTO DE HACKEO</span>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-relaxed uppercase">
                            Múltiples intentos de penetración detectados en las últimas 24h. Señales piratas en frecuencia 77.3 MHz. Protocolo 7B activo.
                        </p>
                        <div className="mt-2 pt-2 border-t border-red-500/10">
                            <p className="text-[9px] text-red-500/60 font-mono italic">"El Orden sabe que ninguna banda muere por odio... sino por silencio."</p>
                        </div>
                    </div>

                    {/* Philosophical Quote */}
                    <div className="p-3 bg-[#1978e5]/5 border border-[#1978e5]/20 rounded-lg mt-2">
                        <p className="text-[9px] text-[#1978e5]/70 font-mono text-center italic">"No cuestiones la verdad oficial. Hay una sola versión de los hechos, y El Orden ya la verificó por ti."</p>
                    </div>
                </aside>

                {/* Main Content: Tactical Map */}
                <section className="flex-1 flex flex-col relative" style={{ backgroundImage: "radial-gradient(circle, #243447 1px, transparent 1px)", backgroundSize: "20px 20px" }}>
                    {/* Main Header - only visible when browsing the map */}
                    {commandHistory.length === 0 && (
                        <div className={`p-4 md:p-6 border-b flex justify-between items-center transition-colors shrink-0 ${isSignal ? 'bg-red-950/20 border-red-500/20' : 'bg-[#161b22]/20 border-[#243447]'}`}>
                            <div className="flex flex-col gap-1 max-w-[70%] md:max-w-none">
                                <h2 className="text-lg md:text-2xl font-black text-white tracking-tight uppercase tracking-tighter truncate md:whitespace-normal">{isSignal ? 'CONTROL_RED_LIBERADA' : 'MAPA TÁCTICO DE SECTORES'}</h2>
                                <p className="text-[10px] md:text-sm text-slate-500 line-clamp-2 md:line-clamp-none">{isSignal ? 'Sincronización total con la red de frecuencia 77.3 MHz.' : 'Supervisión en tiempo real de la zona metropolitana central.'}</p>
                            </div>
                            <div className="hidden md:flex gap-4">
                                <div className="flex items-center gap-6 bg-[#0a0c10]/80 px-4 py-2 rounded border border-[#243447]">
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${isSignal ? 'bg-red-500 animate-pulse shadow-[0_0_8px_red]' : 'bg-[#1978e5]'}`}></span>
                                        <span className="text-[10px] font-bold text-slate-400">{isSignal ? 'SHERWOOD' : 'ACTIVO'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full ${isSignal ? 'bg-white/20' : 'bg-red-500 animate-pulse'}`}></span>
                                        <span className="text-[10px] font-bold text-slate-400">{isSignal ? 'EL ORDEN' : 'CUARENTENA'}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-slate-600"></span>
                                        <span className="text-[10px] font-bold text-slate-400">DESCONECTADO</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Map Grid - hidden when terminal output is active */}
                    {commandHistory.length === 0 && (
                        <div className="flex-1 relative overflow-hidden">
                            {mapCompromised && (
                                <div className="absolute inset-0 z-20 bg-red-950/40 backdrop-blur-[2px] flex items-center justify-center p-10">
                                    <div className="border-4 border-red-600 p-8 bg-black/80 max-w-lg text-center shadow-[0_0_50px_rgba(220,38,38,0.5)] animate-pulse">
                                        <h2 className="text-4xl font-black text-red-600 mb-4 tracking-tighter">SISTEMA COMPROMETIDO</h2>
                                        <p className="text-red-500 font-mono text-sm leading-relaxed">
                                            CONTROL PERIMETRAL ANULADO. NODOS DE VIGILANCIA EN MODO DEPURACIÓN. LA SEÑAL DE SHERWOOD ESTÁ TRANSMITIENDO DESDE CADA TERMINAL DEL SECTOR.
                                        </p>
                                        <div className="mt-6 flex justify-center gap-4">
                                            <div className="w-12 h-1 bg-red-600"></div>
                                            <div className="w-12 h-1 bg-red-600"></div>
                                            <div className="w-12 h-1 bg-red-600"></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div className="absolute inset-0 opacity-40">
                                <div className="h-full w-full flex items-center justify-center p-12">
                                    <div className="grid grid-cols-6 grid-rows-6 gap-4 w-full h-full">
                                        {/* SEC-01 ALPHA */}
                                        <div className={`col-span-2 row-span-2 border rounded flex items-center justify-center relative overflow-hidden transition-colors ${isSignal ? 'border-red-500/60 bg-red-600/10' : 'border-[#1978e5]/40 bg-[#1978e5]/10'}`}>
                                            <span className={`text-[10px] font-mono absolute top-2 left-2 ${isSignal ? 'text-red-500' : 'text-[#1978e5]'}`}>{isSignal ? 'ZONA_LIBRE' : 'SEC-01 (ALPHA)'}</span>
                                            <span className="text-white font-bold opacity-30 text-3xl uppercase tracking-tighter">{isSignal ? 'CONTROLADO' : 'ESTABLE'}</span>
                                        </div>
                                        <div className={`border rounded flex items-center justify-center transition-colors ${isSignal ? 'border-red-500/20 bg-black/40' : 'border-[#243447] bg-[#161b22]/40'}`}>
                                            <span className={`text-[8px] font-mono ${isSignal ? 'text-red-500/60' : 'text-slate-600'}`}>{isSignal ? 'S_NODE' : 'NODE_77'}</span>
                                        </div>
                                        {/* SEC-04 OMEGA - Alert */}
                                        <div className={`border rounded flex items-center justify-center relative transition-colors ${isSignal ? 'border-blue-500/20 bg-blue-900/10' : 'border-red-500/60 bg-red-500/10 animate-pulse'}`}>
                                            <span className={`text-[10px] font-mono absolute top-2 left-2 ${isSignal ? 'text-blue-500/40' : 'text-red-500'}`}>{isSignal ? 'ORD_残留' : 'SEC-04 (OMEGA)'}</span>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-5 h-5 ${isSignal ? 'text-blue-500/20' : 'text-red-500 underline'}`}>
                                                <path fillRule="evenodd" d="M8.485 2.495c.673-1.167 2.357-1.167 3.03 0l6.28 10.875c.673 1.167-.17 2.625-1.516 2.625H3.72c-1.345 0-2.189-1.458-1.515-2.625L8.485 2.495z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="col-span-2 border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        <div className="border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        {/* Map area */}
                                        <div className="col-span-3 row-span-2 border border-[#243447] bg-[#161b22]/20 rounded relative overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-br from-[#1978e5]/5 to-transparent"></div>
                                            <div className="absolute inset-0 border border-[#1978e5]/20 pointer-events-none"></div>
                                        </div>
                                        <div className="border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        <div className="border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        <div className="col-span-2 border border-[#1978e5]/40 bg-[#1978e5]/10 rounded flex items-center justify-center">
                                            <span className="text-[10px] font-mono text-[#1978e5] uppercase">Cúpula Central</span>
                                        </div>
                                        <div className="border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        <div className="border border-[#243447] bg-[#161b22]/40 rounded"></div>
                                        <div className="col-span-6 h-px bg-gradient-to-r from-transparent via-[#243447] to-transparent"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Sector Details Overlay - hidden when commands active */}
                            {commandHistory.length === 0 && (
                                <div className="absolute bottom-4 left-4 right-4 flex flex-col md:flex-row md:items-end justify-between pointer-events-none gap-4">
                                    <div className="p-3 md:p-4 bg-[#161b22]/80 border border-[#243447] backdrop-blur-md rounded-lg w-full md:w-64 pointer-events-auto scale-90 md:scale-100 origin-bottom-left">
                                        <div className="flex justify-between items-start mb-2 md:mb-4">
                                            <div>
                                                <h4 className="text-white font-bold text-xs md:text-sm">DETALLES SECTOR</h4>
                                                <p className="text-[8px] md:text-[10px] text-[#1978e5]">ID: BETA-V-99</p>
                                            </div>
                                            <span className="text-[8px] md:text-[10px] font-mono bg-[#1978e5]/20 text-[#1978e5] px-2 py-0.5 rounded">ESTABLE</span>
                                        </div>
                                        <div className="space-y-2 md:space-y-3">
                                            <div>
                                                <div className="flex justify-between text-[8px] md:text-[10px] mb-1">
                                                    <span className="text-slate-500">POBLACIÓN</span>
                                                    <span className="text-white">142,883</span>
                                                </div>
                                                <div className="w-full h-1 bg-[#0a0c10] rounded-full overflow-hidden">
                                                    <div className="h-full bg-[#1978e5] transition-all duration-1000" style={{ width: "65%" }}></div>
                                                </div>
                                            </div>
                                            <div>
                                                <div className="flex justify-between text-[8px] md:text-[10px] mb-1">
                                                    <span className="text-slate-500">NIVEL DE AMENAZA</span>
                                                    <span className="text-white">BAJO (2.1%)</span>
                                                </div>
                                                <div className="w-full h-1 bg-[#0a0c10] rounded-full overflow-hidden">
                                                    <div className="h-full bg-green-500 transition-all duration-1000" style={{ width: "12%" }}></div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-2 pointer-events-auto scale-90 md:scale-100 origin-bottom-right justify-end md:justify-start">
                                        <div className="bg-[#161b22]/80 border border-[#243447] backdrop-blur-md p-2 md:p-3 rounded-lg flex gap-3 md:gap-4">
                                            <div className="flex flex-col">
                                                <span className="text-[6px] md:text-[8px] text-slate-500 uppercase">Red de Datos</span>
                                                <span className="text-[10px] md:text-xs text-white font-mono">984.2 TB/s</span>
                                            </div>
                                            <div className="h-6 md:h-8 w-px bg-[#243447]"></div>
                                            <div className="flex flex-col">
                                                <span className="text-[6px] md:text-[8px] text-slate-500 uppercase">Carga CPU</span>
                                                <span className="text-[10px] md:text-xs text-white font-mono">42%</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Command Output Panel - visible when commands exist */}
                    {commandHistory.length > 0 && (
                        <div className={`flex-1 flex flex-col border-none bg-[#0d1117] overflow-hidden ${glitchActive ? 'hack-glitch-text' : ''}`}>
                            {/* Header bar - now acts as the main header */}
                            <div className={`flex items-center justify-between px-4 md:px-5 py-4 border-b shrink-0 transition-colors ${isSignal ? 'bg-black border-red-500/40' : 'bg-[#161b22] border-[#243447]'}`}>
                                <div className="flex items-center gap-3">
                                    <span className={`w-2.5 h-2.5 rounded-full animate-pulse shadow-[0_0_8px_currentColor] ${isSignal ? 'bg-red-500 text-red-600' : 'bg-green-500 text-green-500'}`}></span>
                                    <span className="text-sm font-bold text-white uppercase tracking-wider">{isSignal ? 'CANAL_ZERO :: RESPUESTA' : 'Terminal de Respuesta'}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-[10px] text-[#1978e5] font-mono">{commandHistory.length} comando{commandHistory.length > 1 ? 's' : ''}</span>
                                    <button onClick={() => setCommandHistory([])} className="text-[10px] text-slate-500 hover:text-red-500 transition-colors font-mono">[LIMPIAR]</button>
                                </div>
                            </div>
                            {/* Scrollable output */}
                            <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4 font-mono text-[13px]">
                                {commandHistory.map((entry, i) => (
                                    <div key={`main-cmd-${i}`} className="space-y-2 pb-4 border-b border-[#243447]/50 last:border-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-[#1978e5] text-sm">❯</span>
                                            <span className="text-slate-500 text-[10px]">[{entry.timestamp}]</span>
                                            <span className="text-[#1978e5] font-bold text-sm break-all">{entry.command}</span>
                                        </div>
                                        {entry.responses.map((resp, j) => (
                                            <div key={j} className={`pl-5 border-l-2 ${resp.isResistance ? 'border-red-500 hack-glitch-text' : resp.type === 'alert' ? 'border-red-500/40' : 'border-[#1978e5]/30'} break-words overflow-hidden max-w-full`}>
                                                <p className={`whitespace-pre-wrap ${resp.type === "primary" ? "text-[#1978e5]" :
                                                        resp.type === "alert" ? "text-red-400 font-bold" :
                                                            resp.type === "white" ? "text-white font-bold" : "text-slate-400"
                                                    }`}>{resp.text}</p>
                                                {resp.detail && (
                                                    <p className="text-slate-500 text-[11px] mt-1 italic">{resp.detail}</p>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ))}
                                <div ref={logEndRef} />
                            </div>
                        </div>
                    )}

                    {/* Command Input */}
                    <div className="h-14 md:h-12 border-t border-[#243447] bg-[#0a0c10] flex items-center px-4 gap-2 md:gap-4 font-mono shrink-0">
                        <span className="text-[#1978e5] text-sm font-bold animate-pulse">&gt;</span>
                        <input
                            className="flex-1 bg-transparent border-none text-[#1978e5] text-sm focus:ring-0 focus:outline-none placeholder:text-[#1978e5]/30 min-w-0"
                            placeholder="DIRECTIVA..."
                            type="text"
                            value={cmdInput}
                            onChange={(e) => setCmdInput(e.target.value)}
                            onKeyDown={(e) => { if (e.key === "Enter") handleCommand(); }}
                        />
                        <button
                            onClick={handleCommand}
                            className={`text-[10px] border px-4 py-2 rounded transition-all font-bold whitespace-nowrap active:scale-95 ${isSignal ? 'text-red-500 border-red-500/30' : 'text-[#1978e5] border-[#1978e5]/30'}`}
                        >
                            EJECUTAR
                        </button>
                        <span className="text-[10px] text-slate-600 hidden lg:block">INPUT_REQ_ID: EO-MARCUS_VAL</span>
                    </div>
                </section>

                {/* Right Sidebar: Process Log */}
                <aside className="w-80 border-l border-[#243447] bg-[#161b22]/30 hidden lg:flex flex-col overflow-hidden">
                    <div className="p-4 border-b border-[#243447] bg-[#161b22]/50 shrink-0">
                        <h3 className="text-white font-bold text-xs flex items-center gap-2 uppercase tracking-widest">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-[#1978e5]">
                                <path fillRule="evenodd" d="M3.25 3A2.25 2.25 0 001 5.25v9.5A2.25 2.25 0 003.25 17h13.5A2.25 2.25 0 0019 14.75v-9.5A2.25 2.25 0 0016.75 3H3.25zm.943 8.752a.75.75 0 01.055-1.06L6.128 9l-1.88-1.693a.75.75 0 111.004-1.114l2.5 2.25a.75.75 0 010 1.114l-2.5 2.25a.75.75 0 01-1.06-.055zM9.75 10.25a.75.75 0 000 1.5h2.5a.75.75 0 000-1.5h-2.5z" clipRule="evenodd" />
                            </svg>
                            Registro de Operaciones
                        </h3>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-[11px]">
                        {/* Static log entries */}
                        {logEntries.map((entry, i) => (
                            <div key={`static-${i}`} className="space-y-1" style={{ opacity: commandHistory.length > 0 ? 0.6 : Math.max(0.7, 1 - i * 0.05) }}>
                                <span className="text-slate-500 text-[9px]">[{entry.time}]</span>
                                <p className={
                                    entry.type === "primary" ? "text-blue-400" :
                                        entry.type === "alert" ? "text-red-500 font-bold" :
                                            entry.type === "white" ? "text-white font-bold" : "text-white/90"
                                }>{entry.text}</p>
                                {entry.detail && (
                                    <p className="text-slate-300 pl-4 border-l border-red-500/30 font-medium">{entry.detail}</p>
                                )}
                                {entry.progress && (
                                    <div className="flex gap-1">
                                        {[...Array(4)].map((_, j) => (
                                            <span key={j} className={`h-1 flex-1 ${j < 3 ? "bg-[#1978e5]/20" : "bg-slate-700"}`}></span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Separator if there are commands */}
                        {commandHistory.length > 0 && (
                            <div className="border-t border-[#1978e5]/20 pt-3 mt-3">
                                <span className="text-[9px] text-[#1978e5]/40 font-mono">— HISTORIAL DE COMANDOS —</span>
                            </div>
                        )}

                        {/* Command history entries */}
                        {commandHistory.map((entry, i) => (
                            <div key={`cmd-${i}`} className="space-y-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-slate-500 text-[9px]">[{entry.timestamp}]</span>
                                    <span className="text-[#1978e5] font-bold text-[10px]">&gt; {entry.command}</span>
                                </div>
                                {entry.responses.map((resp, j) => (
                                    <div key={j} className={resp.isResistance ? "hack-glitch-text" : ""}>
                                        <p className={
                                            resp.type === "primary" ? "text-[#1978e5]/80 pl-4" :
                                                resp.type === "alert" ? "text-red-500 font-bold pl-4" :
                                                    resp.type === "white" ? "text-white pl-4" : "text-slate-400 pl-4"
                                        }>{resp.text}</p>
                                        {resp.detail && (
                                            <p className="text-slate-400 pl-8 border-l border-red-500/30 text-[10px]">{resp.detail}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ))}
                        <div ref={logEndRef} />
                    </div>

                    {/* Action Buttons */}
                    <div className="p-4 bg-[#0a0c10] border-t border-red-500/20 grid grid-cols-2 gap-2 shrink-0">
                        <button
                            onClick={triggerVoltage}
                            className={`border text-white text-[10px] font-bold p-2 transition-all rounded ${isSignal ? 'bg-red-900/20 border-red-600 hover:bg-red-600' : 'bg-[#161b22] border-[#243447] hover:bg-[#1978e5]/10 hover:border-[#1978e5]'}`}>
                            {isSignal ? 'PROPAGAR VOLTAJE' : 'ENVIAR REFUERZOS'}
                        </button>
                        <button
                            onClick={triggerTruth}
                            className={`border text-white text-[10px] font-bold p-2 transition-all rounded ${isSignal ? 'bg-red-900/20 border-red-600 hover:bg-red-600' : 'bg-[#161b22] border-[#243447] hover:bg-[#1978e5]/10 hover:border-[#1978e5]'}`}>
                            {isSignal ? 'DIFUNDIR VERDAD' : 'NOTIFICAR ALTO MANDO'}
                        </button>
                        <button
                            onClick={triggerResistanceMap}
                            className={`col-span-2 border text-white text-[10px] font-bold p-2 transition-all rounded ${isSignal ? 'bg-black border-red-500 text-red-500 animate-pulse' : 'bg-red-500/20 border-red-500/40 text-red-500 hover:bg-red-500/30'}`}>
                            {isSignal ? 'DASHBOARD_COMPLETO_RESISTENCIA' : 'BLOQUEO TOTAL'}
                        </button>
                    </div>
                </aside>
            </main>

            {/* Footer - Hidden on mobile for immersive full-screen terminal */}
            <footer className="h-8 border-t border-[#243447] bg-[#161b22] hidden md:flex items-center justify-between px-6 font-mono text-[9px] text-slate-500 shrink-0">
                <div className="flex gap-6">
                    <span>TERMINAL_ID: 00FF-A12</span>
                    <span className="hidden md:inline">ENCRYPT: SHA-256 AES-X</span>
                    <span className="text-[#1978e5]">FIREWALL_OMEGA: REFORZADO</span>
                    <span className="hidden lg:inline text-red-500/60 animate-pulse">HACKEOS_BLOQUEADOS_HOY: 47</span>
                </div>
                <div className="flex gap-4">
                    <span className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        PROTOCOLO_7B: ACTIVO
                    </span>
                    <span className="hidden md:inline">© EL ORDEN — VIGILANCIA ES CUIDADO, SILENCIO ES FUERZA</span>
                </div>
            </footer>
        </div>
    );
}
