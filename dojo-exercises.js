// =========================================================================
// CALIBRATE // POKER DOJO - BANCO DE EJERCICIOS POR LECCIÓN
// 38 UNIDADES × 5 LECCIONES = 190 LECCIONES × 6 EJERCICIOS = 1.140 ÚNICOS
// =========================================================================

const DOJO_LESSON_EXERCISES = {
  "1.1": [
    {
      "type": "choice",
      "position": "MESA BÁSICA",
      "pot": "BOTE: 10bb",
      "villain": "Objetivo de la mano",
      "heroCards": [
        "As",
        "Kh"
      ],
      "boardCards": [
        "Ad",
        "Kc",
        "7s",
        "4h",
        "2d"
      ],
      "question": "¿Cuáles son las dos únicas formas de ganar el bote en Texas Hold'em?",
      "options": [
        "Tener la mejor mano de 5 cartas al final o lograr que todos los rivales se retiren antes",
        "Ganar todas las apuestas del Flop o mostrar la carta más alta en Preflop",
        "Ligando siempre pareja con tus 2 cartas privadas"
      ],
      "correctIndex": 0,
      "explanation": "En Hold'em ganas el bote mostrando la mejor jugada de 5 cartas en el Showdown o haciendo que todos los demás hagan Fold antes."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 14bb",
      "villain": "Regla de las 5 cartas",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ac",
        "Qh",
        "9s",
        "5d",
        "2c"
      ],
      "question": "De las 7 cartas disponibles (tus 2 privadas y las 5 de la mesa), ¿cuáles 2 cartas quedan descartadas al formar tu mejor jugada?",
      "options": [
        "Tu Q♦ y el A♣ de la mesa",
        "El 5♦ y el 2♣ de la mesa",
        "Tus dos cartas privadas A♠ Q♦"
      ],
      "correctIndex": 1,
      "explanation": "Tu mejor combinación de 5 cartas es A♠ A♣ Q♦ Q♥ 9♠; las dos cartas más bajas que sobran (5♦ y 2♣) se ignoran."
    },
    {
      "type": "choice",
      "position": "CONCEPTOS",
      "pot": "1bb = Ciega Grande",
      "villain": "Unidad universal",
      "heroCards": [
        "Js",
        "Jd"
      ],
      "boardCards": [],
      "question": "¿Por qué en póker medimos stacks, botes y apuestas en 'bb' (Ciegas Grandes) en vez de dinero?",
      "options": [
        "Porque las reglas prohíben hablar de dinero en la mesa",
        "Para que la misma estrategia sirva igual en cualquier nivel de apuestas",
        "Porque 1bb siempre equivale exactamente a $1 en todos los casinos"
      ],
      "correctIndex": 1,
      "explanation": "Expresar todo en bb permite aplicar exactamente la misma estrategia tanto en mesas de $0.50/$1 como de $5/$10."
    },
    {
      "type": "choice",
      "position": "LAS 4 CALLES",
      "pot": "BOTE: 6bb",
      "villain": "Orden de la mano",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "7c",
        "3d",
        "2s",
        "Ac"
      ],
      "question": "¿Cuál es la secuencia exacta de las 4 calles de una mano de Texas Hold'em?",
      "options": [
        "Flop → Preflop → River → Turn",
        "Preflop → Turn → Flop → River",
        "Preflop → Flop → Turn → River"
      ],
      "correctIndex": 2,
      "explanation": "Toda mano avanza siempre en este orden: Preflop (2 privadas), Flop (3 comunitarias), Turn (4.ª) y River (5.ª)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 5bb",
      "villain": "Nadie ha apostado",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "8c",
        "4h",
        "2s"
      ],
      "question": "En el Flop nadie ha apostado todavía antes de tu turno. ¿Cómo se llama la acción de pasar gratis sin poner fichas?",
      "options": [
        "Call",
        "Check",
        "Fold"
      ],
      "correctIndex": 1,
      "explanation": "Check significa pasar el turno gratis; solo está disponible cuando nadie ha apostado antes que tú en esa calle."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 8bb",
      "villain": "Acciones básicas",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Qd",
        "7s",
        "3h",
        "2c"
      ],
      "question": "¿Qué diferencia existe entre hacer 'Bet' y hacer 'Raise' en una misma calle?",
      "options": [
        "Bet es la primera apuesta de la calle; Raise es subir una apuesta que ya hizo otro jugador",
        "Bet solo existe en Preflop y Raise solo existe en el River",
        "Son sinónimos exactos y significan igualar la apuesta rival"
      ],
      "correctIndex": 0,
      "explanation": "Haces Bet cuando abres la acción apostando primero en esa calle, y haces Raise cuando aumentas una apuesta previa."
    }
  ],
  "1.2": [
    {
      "type": "choice",
      "position": "MESA ($1/$2)",
      "pot": "STACK: $200",
      "villain": "Conversión de stack",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [],
      "question": "Te sientas en una mesa de niveles $1/$2 con $200 frente a ti. ¿De cuántas 'bb' es tu stack?",
      "options": [
        "200bb",
        "100bb",
        "50bb"
      ],
      "correctIndex": 1,
      "explanation": "En una mesa $1/$2 la Ciega Grande vale $2 (1bb = $2). Divides tu stack: $200 ÷ $2 = 100bb."
    },
    {
      "type": "choice",
      "position": "MESA ($1/$2)",
      "pot": "1bb = $2",
      "villain": "Rival apuesta $6",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [],
      "question": "En una mesa $1/$2 un rival sube a $6 en Preflop. ¿A cuántas 'bb' equivale esa subida?",
      "options": [
        "6bb",
        "12bb",
        "3bb"
      ],
      "correctIndex": 2,
      "explanation": "Como 1bb = $2, traduces al instante: $6 ÷ $2 = 3bb."
    },
    {
      "type": "choice",
      "position": "MESA ($2/$5)",
      "pot": "STACK: $500",
      "villain": "Conversión de stack",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [],
      "question": "Juegas en una mesa $2/$5 y tienes $500 en fichas. ¿Cuántas 'bb' tienes en tu pila?",
      "options": [
        "100bb",
        "250bb",
        "50bb"
      ],
      "correctIndex": 0,
      "explanation": "La Ciega Grande es $5 (1bb = $5). Tu stack es $500 ÷ $5 = 100bb."
    },
    {
      "type": "choice",
      "position": "MESA ($0.50/$1)",
      "pot": "BOTE: $14",
      "villain": "Conversión de bote",
      "heroCards": [
        "9c",
        "9s"
      ],
      "boardCards": [
        "8d",
        "5h",
        "2c"
      ],
      "question": "En una mesa de ciegas $0.50/$1 hay $14 en el centro. ¿Cuántas 'bb' hay en el bote?",
      "options": [
        "28bb",
        "14bb",
        "7bb"
      ],
      "correctIndex": 1,
      "explanation": "Aquí 1bb = $1 (la Ciega Grande). Por tanto, $14 ÷ $1 = 14bb."
    },
    {
      "type": "choice",
      "position": "MANO REAL",
      "pot": "BOTE: 7bb",
      "villain": "Caso práctico QQ",
      "heroCards": [
        "Qs",
        "Qd"
      ],
      "boardCards": [
        "Qh",
        "8c",
        "3d",
        "5s"
      ],
      "question": "Subes a 3bb con Q♠ Q♦, un rival paga, pasáis ambos en el Flop Q♥ 8♣ 3♦ y ahora cae el 5♠. ¿Qué calle comienza?",
      "options": [
        "Flop",
        "River",
        "Turn"
      ],
      "correctIndex": 2,
      "explanation": "Al descubrirse la 4.ª carta comunitaria (5♠) entras en el Turn."
    },
    {
      "type": "choice",
      "position": "MANO REAL",
      "pot": "BOTE: 15bb",
      "villain": "Final de la mano",
      "heroCards": [
        "Qs",
        "Qd"
      ],
      "boardCards": [
        "Qh",
        "8c",
        "3d",
        "5s",
        "2c"
      ],
      "question": "Tras caer la 5.ª carta (2♣) ambos jugadores hacen Check y voltean sus cartas para ver quién gana el bote. ¿Cómo se llama este momento?",
      "options": [
        "Showdown",
        "Preflop",
        "Raise"
      ],
      "correctIndex": 0,
      "explanation": "El Showdown es el enfrentamiento final tras el River donde los jugadores activos muestran sus cartas para adjudicar el bote."
    }
  ],
  "1.3": [
    {
      "type": "choice",
      "position": "ESCANEO 3s",
      "pot": "BOTE: 6bb",
      "villain": "Inicio de turno",
      "heroCards": [
        "Ad",
        "Js"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "4h"
      ],
      "question": "Antes de emocionarte mirando tus cartas, ¿qué tres datos básicos debes escanear en 3 segundos?",
      "options": [
        "El color del tapete, cuántos jugadores hay de pie y el historial del casino",
        "Tu stack en bb, la calle/bote actual y si alguien ya apostó antes que tú",
        "Solo tus dos cartas privadas y la expresión facial del crupier"
      ],
      "correctIndex": 1,
      "explanation": "El escaneo de 3 segundos comprueba: 1) Stack en bb, 2) Calle y tamaño del bote, 3) Si hay apuesta previa en esta calle."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 6bb",
      "villain": "Tapete limpio (0bb)",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [
        "9s",
        "5h",
        "2d"
      ],
      "question": "Llega tu turno en el Flop y el tapete está limpio (nadie ha metido fichas en esta calle). ¿Qué dos acciones son válidas?",
      "options": [
        "Solo Call o Fold",
        "Check o Bet",
        "Solo Raise o Fold"
      ],
      "correctIndex": 1,
      "explanation": "Con 0bb apostadas delante de los rivales en esta calle, únicamente puedes pasar gratis (Check) o abrir tú apostando (Bet)."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 10bb",
      "villain": "Rival apuesta 4bb",
      "heroCards": [
        "Ts",
        "8s"
      ],
      "boardCards": [
        "Js",
        "7d",
        "3c",
        "2h"
      ],
      "question": "El tapete tiene una apuesta activa de 4bb hecha por tu rival en el Turn. ¿Qué tres acciones válidas existen ahora?",
      "options": [
        "Fold, Call o Raise",
        "Check, Bet o Fold",
        "Check, Call o Bet"
      ],
      "correctIndex": 0,
      "explanation": "Cuando ya hay una apuesta activa desaparece el Check gratis: solo puedes retirarte (Fold), igualar (Call) o subir (Raise)."
    },
    {
      "type": "choice",
      "position": "LECTURA VISUAL",
      "pot": "BOTE: 9bb",
      "villain": "Cartas en mesa",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "6s",
        "3h"
      ],
      "question": "Lanzas una mirada rápida al tapete y cuentas exactamente 4 cartas comunitarias descubiertas. ¿En qué calle estás?",
      "options": [
        "Flop",
        "River",
        "Turn"
      ],
      "correctIndex": 2,
      "explanation": "El atajo visual de cartas comunitarias es exacto: 0 = Preflop, 3 = Flop, 4 = Turn y 5 = River."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Rival apuesta 3bb",
      "heroCards": [
        "Ac",
        "As"
      ],
      "boardCards": [
        "Qd",
        "7c",
        "2h"
      ],
      "question": "Un rival apostó 3bb en el Flop y tú pones 9bb sobre el tapete. ¿Qué acción acabas de realizar?",
      "options": [
        "Bet",
        "Raise",
        "Call"
      ],
      "correctIndex": 1,
      "explanation": "Aumentar una apuesta que ya estaba activa en la calle se llama Raise (subir)."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 16bb",
      "villain": "Tapete limpio (0bb)",
      "heroCards": [
        "Kd",
        "Ks"
      ],
      "boardCards": [
        "Kc",
        "9h",
        "5d",
        "3s",
        "2c"
      ],
      "question": "En el River tu rival hace Check y el tapete sigue sin apuestas (0bb). Metes 10bb al centro. ¿Qué acción es?",
      "options": [
        "Bet",
        "Call",
        "Raise"
      ],
      "correctIndex": 0,
      "explanation": "Como nadie había apostado en el River, poner la primera apuesta de la calle se llama Bet."
    }
  ],
  "1.4": [
    {
      "type": "choice",
      "position": "MESA ($2/$5)",
      "pot": "1bb = $5",
      "villain": "Rival abre a $15",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [],
      "question": "En una mesa $2/$5 un rival sube a $15 y piensas '¡eso cuesta un menú del día!' y te paralizas. ¿Por qué es un error de novato?",
      "options": [
        "Porque $15 son solo 3bb (una subida estándar) y pensar en dinero nubla tu estrategia",
        "Porque en mesas $2/$5 está prohibido subir a $15",
        "Porque $15 representan 15bb y es una apuesta gigante"
      ],
      "correctIndex": 0,
      "explanation": "En $2/$5, 1bb = $5, así que $15 son apenas 3bb. Pensar en bb elimina el miedo irracional al dinero suelto."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 18bb",
      "villain": "Error de las 7 cartas",
      "heroCards": [
        "Kd",
        "Qc"
      ],
      "boardCards": [
        "Kh",
        "Ks",
        "Qd",
        "Qs",
        "7c"
      ],
      "question": "Con K♦ Q♣ en la mesa K♥ K♠ Q♦ Q♠ 7♣, un novato grita '¡Tengo doble trío de Reyes y Damas!'. ¿Por qué se equivoca?",
      "options": [
        "Porque el 7♣ anula las parejas de la mesa",
        "Porque en Hold'em solo cuentan exactamente 5 cartas: tiene Full House (K-K-K-Q-Q)",
        "Porque solo puede usar una de sus cartas privadas"
      ],
      "correctIndex": 1,
      "explanation": "No existe el 'doble trío' de 6 cartas. El crupier elige tus 5 mejores cartas: K-K-K-Q-Q (Full House)."
    },
    {
      "type": "choice",
      "position": "HÁBITO MENTAL",
      "pot": "BOTE: 12bb",
      "villain": "Regla de 2 segundos",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "9c",
        "8h",
        "2d",
        "4s"
      ],
      "question": "¿Qué tres datos repites mentalmente en la rutina correctora 'Ciegas, Calle y Coste' antes de tocar tus fichas?",
      "options": [
        "El nombre de los rivales, tu suerte y cuánto dinero trajiste",
        "La calle actual, el bote en bb y el coste exacto en bb para continuar",
        "El valor de la SB, tu posición hace dos manos y el número de fichas de color rojo"
      ],
      "correctIndex": 1,
      "explanation": "Nombrar calle, bote en bb y coste exacto en bb evita decisiones impulsivas y errores de botón."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 20bb",
      "villain": "Fichas ya invertidas",
      "heroCards": [
        "Jc",
        "9s"
      ],
      "boardCards": [
        "Ah",
        "Kd",
        "6c",
        "3s"
      ],
      "question": "Ya metiste 8bb entre Preflop y Flop, pero en el Turn tu mano es muy débil y el rival apuesta fuerte. ¿Qué debes recordar sobre esas 8bb?",
      "options": [
        "Que si haces Fold te devuelven la mitad",
        "Que ya pertenecen al bote y nunca debes pagar con malas cartas para intentar 'recuperarlas'",
        "Que estás obligado a pagar hasta el River por haber invertido antes"
      ],
      "correctIndex": 1,
      "explanation": "Las fichas ya apostadas en rondas previas pertenecen al bote; pagar con una mano perdedora solo agrava la pérdida."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Rival hace Check",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [
        "Ac",
        "9d",
        "5s",
        "2c"
      ],
      "question": "Aplicando 'Ciegas, Calle y Coste': estás en el Turn, hay 12bb en el bote y tu rival pasa. ¿Cuál es tu coste exacto para ver el River?",
      "options": [
        "12bb",
        "1bb",
        "0bb (puedes hacer Check gratis)"
      ],
      "correctIndex": 2,
      "explanation": "Si nadie apostó en el Turn, el coste de continuar es 0bb mediante un Check gratis."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 10bb",
      "villain": "6 cartas del mismo palo",
      "heroCards": [
        "Ah",
        "Jh"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "6h",
        "3h",
        "2c"
      ],
      "question": "Tienes A♥ J♥ en un tablero K♥ 9♥ 6♥ 3♥ 2♣ (6 corazones en total). ¿Tienes un 'Color de 6 cartas' más fuerte que un Color normal?",
      "options": [
        "No, solo cuentan tus 5 mejores corazones (A-K-J-9-6) y el 3♥ se ignora",
        "Sí, un Color de 6 cartas vence incluso a un Full House",
        "Sí, pero solo si ambos jugadores tienen Color"
      ],
      "correctIndex": 0,
      "explanation": "En Texas Hold'em jamás juegan más de 5 cartas: el 6.º corazón sobra y se evalúa un Color estándar de 5 cartas."
    }
  ],
  "1.5": [
    {
      "type": "choice",
      "position": "MESA ($2/$4)",
      "pot": "BOTE: $24",
      "villain": "Trampa de niveles",
      "heroCards": [
        "As",
        "Tc"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "4s"
      ],
      "question": "En una mesa $2/$4 el bote acumula $24. ¿Entre qué cifra divides para hallar las bb y cuál es el resultado correcto?",
      "options": [
        "Entre $2 (SB) → 12bb",
        "Entre $4 (BB) → 6bb",
        "Entre $6 (SB+BB) → 4bb"
      ],
      "correctIndex": 1,
      "explanation": "Siempre se divide entre el segundo número, la Ciega Grande ($4): $24 ÷ $4 = 6bb."
    },
    {
      "type": "choice",
      "position": "MESA ($5/$10)",
      "pot": "STACK: $800",
      "villain": "Trampa de la SB",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [],
      "question": "Tienes $800 en una mesa $5/$10. Un alumno divide $800 ÷ $5 y dice tener 160bb. ¿Cuál es el valor real de su stack?",
      "options": [
        "80bb ($800 ÷ $10)",
        "160bb ($800 ÷ $5)",
        "40bb ($800 ÷ $20)"
      ],
      "correctIndex": 0,
      "explanation": "La trampa típica es dividir por la SB ($5). Debes dividir siempre por la BB ($10): $800 ÷ $10 = 80bb."
    },
    {
      "type": "choice",
      "position": "REPASO",
      "pot": "BOTE: 1.5bb",
      "villain": "Sin comunitarias",
      "heroCards": [
        "Ad",
        "Kh"
      ],
      "boardCards": [],
      "question": "Miras el centro de la mesa y hay exactamente 0 cartas comunitarias, solo tus 2 cartas privadas. ¿Qué calle se está jugando?",
      "options": [
        "Flop",
        "Showdown",
        "Preflop"
      ],
      "correctIndex": 2,
      "explanation": "Con 0 cartas comunitarias sobre el tapete siempre estás en la ronda Preflop."
    },
    {
      "type": "choice",
      "position": "REPASO",
      "pot": "BOTE: 14bb",
      "villain": "5 comunitarias",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Ac",
        "Td",
        "7h",
        "4s",
        "2d"
      ],
      "question": "Sobre el tapete hay 5 cartas comunitarias descubiertas. ¿En qué calle te encuentras?",
      "options": [
        "Turn",
        "River",
        "Flop"
      ],
      "correctIndex": 1,
      "explanation": "Cuando ya se reveló la 5.ª y última carta comunitaria, estás en el River."
    },
    {
      "type": "choice",
      "position": "CIEGAS",
      "pot": "MESA ($1/$2)",
      "villain": "Apuestas obligatorias",
      "heroCards": [
        "Kd",
        "Jh"
      ],
      "boardCards": [],
      "question": "Antes de repartir en una mesa $1/$2, SB pone $1 y BB pone $2. Expresado en 'bb', ¿cuánto ponen SB y BB respectivamente?",
      "options": [
        "1bb y 2bb",
        "0.5bb y 1bb",
        "0.25bb y 0.5bb"
      ],
      "correctIndex": 1,
      "explanation": "Por definición, la BB siempre equivale a 1bb y la SB a media ciega grande (0.5bb)."
    },
    {
      "type": "choice",
      "position": "FLOP ($2/$4)",
      "pot": "BOTE: 8bb",
      "villain": "Rival apuesta $16",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "Qs",
        "9c",
        "3d"
      ],
      "question": "En el Flop de una mesa $2/$4, tu rival apuesta $16. Si decides igualar, ¿qué acción haces y cuántas 'bb' pagas?",
      "options": [
        "Call de 4bb",
        "Check de 4bb",
        "Call de 8bb"
      ],
      "correctIndex": 0,
      "explanation": "Igualar una apuesta es Call, y en $2/$4 (1bb = $4) una apuesta de $16 equivale a $16 ÷ $4 = 4bb."
    }
  ],
  "2.1": [
    {
      "type": "choice",
      "position": "JERARQUÍA",
      "pot": "RANKING #1",
      "villain": "Mano invencible",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [
        "Qs",
        "Js",
        "Ts",
        "4d",
        "2c"
      ],
      "question": "¿Qué jugada ocupa el puesto 1.º (la más rara e invencible) en la jerarquía oficial de Texas Hold'em?",
      "options": [
        "Póker de Ases",
        "Escalera Real (A-K-Q-J-T del mismo palo)",
        "Full House de Ases y Reyes"
      ],
      "correctIndex": 1,
      "explanation": "La Escalera Real es la jugada máxima del póker: 10-J-Q-K-A todos del mismo palo."
    },
    {
      "type": "choice",
      "position": "NOTACIÓN",
      "pot": "PREFLOP",
      "villain": "Abreviatura estándar",
      "heroCards": [
        "Ah",
        "Th"
      ],
      "boardCards": [],
      "question": "En tablas y textos de póker, ¿qué carta representa la letra 'T' (por ejemplo en ATs o TT)?",
      "options": [
        "El Trébol",
        "El 10 (Ten)",
        "El Tres"
      ],
      "correctIndex": 1,
      "explanation": "Se usa 'T' (de Ten en inglés) para que todas las cartas ocupen una sola letra y no confundir '10' con dos dígitos."
    },
    {
      "type": "choice",
      "position": "JERARQUÍA",
      "pot": "COMPARACIÓN",
      "villain": "Élite del ranking",
      "heroCards": [
        "9s",
        "9d"
      ],
      "boardCards": [
        "9h",
        "9c",
        "Ks",
        "Kd",
        "3h"
      ],
      "question": "En el tramo élite del ranking, ¿qué jugada vence en un enfrentamiento entre Póker y Full House?",
      "options": [
        "Full House vence a Póker",
        "Póker (4 iguales) vence a Full House",
        "Depende de cuál tenga cartas más altas"
      ],
      "correctIndex": 1,
      "explanation": "El orden descendente de la élite es: Escalera Real > Escalera de Color > Póker > Full House > Color."
    },
    {
      "type": "choice",
      "position": "NOTACIÓN",
      "pot": "PREFLOP",
      "villain": "Pareja en mano",
      "heroCards": [
        "8s",
        "8d"
      ],
      "boardCards": [],
      "question": "¿Cómo se escribe correctamente en notación estándar una pareja de ochos en mano (8♠ 8♦)?",
      "options": [
        "88o",
        "88s",
        "88"
      ],
      "correctIndex": 2,
      "explanation": "Una pareja en mano nunca puede ser del mismo palo en una baraja estándar, por lo que nunca lleva 's' ni 'o': se escribe 88."
    },
    {
      "type": "choice",
      "position": "KICKER",
      "pot": "SHOWDOWN",
      "villain": "Desempate",
      "heroCards": [
        "Qh",
        "Js"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "5s",
        "3d",
        "2h"
      ],
      "question": "Si dos jugadores forman exactamente la misma pareja en el Showdown, ¿qué carta decide quién se lleva el bote?",
      "options": [
        "El Kicker (la carta acompañante más alta dentro de sus 5 mejores cartas)",
        "El palo más alto (picas vence a corazones)",
        "Siempre se reparte el bote automáticamente"
      ],
      "correctIndex": 0,
      "explanation": "Los palos nunca desempatan en Hold'em; ante la misma pareja decide el Kicker más alto dentro de las 5 mejores cartas."
    },
    {
      "type": "choice",
      "position": "NOTACIÓN",
      "pot": "PREFLOP",
      "villain": "s vs o",
      "heroCards": [
        "Kc",
        "Tc"
      ],
      "boardCards": [],
      "question": "¿Cuál es la diferencia exacta entre escribir 'KTs' y escribir 'KTo'?",
      "options": [
        "KTs son Rey y Diez del mismo palo; KTo son Rey y Diez de distinto palo",
        "KTs significa Rey de tréboles y KTo significa Rey de oros",
        "KTs es una mano fuerte y KTo solo se puede jugar en el River"
      ],
      "correctIndex": 0,
      "explanation": "'s' proviene de suited (mismo palo) y 'o' de offsuit (distinto palo)."
    }
  ],
  "2.2": [
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 14bb",
      "villain": "Rival muestra A♥ 9♥",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ad",
        "Jc",
        "8s",
        "4h",
        "2c"
      ],
      "question": "Board A♦ J♣ 8♠ 4♥ 2♣. Tienes A♠ Q♦ y tu rival A♥ 9♥. ¿Cuáles son tus 5 mejores cartas y por qué ganas?",
      "options": [
        "A-A-Q-J-8: tu Kicker Q vence al Kicker J-9 del rival",
        "A-A-Q-8-4: ganas porque tu As es de picas",
        "Empate porque ambos tienen Pareja de Ases"
      ],
      "correctIndex": 0,
      "explanation": "Tus 5 cartas son A-A-Q-J-8 y las de tu rival son A-A-J-9-8. Tu Dama (Q) desempata a tu favor."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 12bb",
      "villain": "Rival muestra K♥ 8♣",
      "heroCards": [
        "Ks",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "Tc",
        "7s",
        "3h",
        "2d"
      ],
      "question": "Board K♦ T♣ 7♠ 3♥ 2♦. Tienes K♠ J♦ (KJo) frente a K♥ 8♣ (K8o). ¿Quién gana este bote?",
      "options": [
        "Empate (ambos tienen Par de Reyes)",
        "Gana el rival",
        "Ganas tú con K-K-J-T-7 por mejor Kicker (J vs 8)"
      ],
      "correctIndex": 2,
      "explanation": "Ambos comparten Par de Reyes, pero tus 5 cartas (K-K-J-T-7) superan a K-K-T-8-7 gracias a tu Jota."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 16bb",
      "villain": "Rival muestra Q♠ J♣",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "9c",
        "8h",
        "2h",
        "Kd",
        "4h"
      ],
      "question": "Tienes J♥ T♥ (JTs) en mesa 9♣ 8♥ 2♥ K♦ 4♥ y tu rival muestra Q♠ J♣ (QJo). ¿Qué jugada tiene cada uno y quién gana?",
      "options": [
        "Tú tienes Color de corazones y él Escalera K-Q-J-T-9; ganas tú",
        "Ambos tenéis Escalera y gana él por tener la Dama",
        "Tú tienes Par de Jotas y gana él con Escalera"
      ],
      "correctIndex": 0,
      "explanation": "Tienes 5 corazones (Color), que derrota siempre a la Escalera K-Q-J-T-9 de tu rival."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 18bb",
      "villain": "Rival muestra A♥ Q♣",
      "heroCards": [
        "Qs",
        "9s"
      ],
      "boardCards": [
        "Ks",
        "7s",
        "4s",
        "Td",
        "Jd"
      ],
      "question": "Board K♠ 7♠ 4♠ T♦ J♦. Tienes Q♠ 9♠ y el rival muestra A♥ Q♣ (Escalera A-K-Q-J-T). ¿Quién gana el bote?",
      "options": [
        "Gana el rival porque su Escalera llega al As",
        "Ganas tú porque completaste Color de picas (K-Q-9-7-4)",
        "Empate porque ambos tienen una Dama"
      ],
      "correctIndex": 1,
      "explanation": "Cualquier Color (5 del mismo palo) vence a cualquier Escalera, incluso a la escalera máxima A-K-Q-J-T."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 10bb",
      "villain": "Lectura de mano",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "8s",
        "7s",
        "2c",
        "Kd",
        "4s"
      ],
      "question": "Con T♠ 9♠ en el tablero 8♠ 7♠ 2♣ K♦ 4♠, ¿qué jugada exacta has formado al River?",
      "options": [
        "Escalera al Diez",
        "Color (Flush) al Diez de picas",
        "Carta Alta Rey"
      ],
      "correctIndex": 1,
      "explanation": "Cuenta primero los palos: T♠ 9♠ en mano más 8♠ 7♠ 4♠ en la mesa forman 5 picas (Color al Diez)."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 11bb",
      "villain": "Rival muestra Q♠ T♦",
      "heroCards": [
        "Qh",
        "Ts"
      ],
      "boardCards": [
        "Qd",
        "9c",
        "6s",
        "3h",
        "2c"
      ],
      "question": "Board Q♦ 9♣ 6♠ 3♥ 2♣. Tú tienes Q♥ T♠ y tu rival muestra Q♠ T♦. ¿Quién gana el bote?",
      "options": [
        "Ganas tú por tener corazones",
        "Gana el rival por tener Q♠",
        "Empate: ambos juegan exactamente Q-Q-T-9-6"
      ],
      "correctIndex": 2,
      "explanation": "Los palos no tienen jerarquía entre sí: ambos forman exactamente Q-Q-T-9-6 y se reparten el bote."
    }
  ],
  "2.3": [
    {
      "type": "choice",
      "position": "ESCANEO 3s",
      "pot": "BOTE: 8bb",
      "villain": "Mesa doblada",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "Kd",
        "6c",
        "4h",
        "2s"
      ],
      "question": "En el paso 1 del escaneo rápido miras la mesa K♠ K♦ 6♣ 4♥ 2♠ y ves una pareja repetida. ¿Qué amenazas activa?",
      "options": [
        "Solo Escalera",
        "Posible Trío, Full House o Póker",
        "Únicamente Color"
      ],
      "correctIndex": 1,
      "explanation": "Una carta repetida (mesa doblada) habilita inmediatamente la posibilidad de Trío, Full House y Póker."
    },
    {
      "type": "choice",
      "position": "ESCANEO 3s",
      "pot": "BOTE: 7bb",
      "villain": "3 cartas mismo palo",
      "heroCards": [
        "Ac",
        "Kh"
      ],
      "boardCards": [
        "9d",
        "6d",
        "3d"
      ],
      "question": "Cae el Flop 9♦ 6♦ 3♦. Según el paso 2 del escaneo de tablero, ¿qué amenaza ya está activa desde el Flop?",
      "options": [
        "Ya es posible que algún rival tenga Color (Flush) completo",
        "Es imposible que alguien tenga Color hasta el River",
        "Solo hay amenaza de Full House"
      ],
      "correctIndex": 0,
      "explanation": "Cuando hay 3 o más cartas del mismo palo en la mesa, cualquier rival con 2 cartas de ese palo ya tiene Color."
    },
    {
      "type": "choice",
      "position": "ESCANEO 3s",
      "pot": "BOTE: 6bb",
      "villain": "Cartas conectadas",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "7c",
        "8h",
        "9s"
      ],
      "question": "En el Flop 7♣ 8♥ 9♠ ves tres números consecutivos. Según el paso 3 del escaneo, ¿qué jugada fuerte ya es posible?",
      "options": [
        "Full House",
        "Color",
        "Escalera"
      ],
      "correctIndex": 2,
      "explanation": "Tres cartas consecutivas o muy cercanas en el tablero activan de inmediato posibles Escaleras (por ejemplo J-T, T-6 o 6-5)."
    },
    {
      "type": "choice",
      "position": "JERARQUÍA",
      "pot": "MITAD BAJA",
      "villain": "Trío vs Doble Pareja",
      "heroCards": [
        "2s",
        "2d"
      ],
      "boardCards": [
        "2h",
        "Ac",
        "Kd",
        "7s",
        "4c"
      ],
      "question": "En la mitad baja del ranking (donde más dudas surgen), ¿qué jugada vence entre Trío de doses y Doble Pareja de Ases y Reyes?",
      "options": [
        "Doble Pareja de Ases y Reyes por ser cartas más altas",
        "Trío de doses siempre aplasta a cualquier Doble Pareja",
        "Empatan si el Kicker es igual"
      ],
      "correctIndex": 1,
      "explanation": "La categoría siempre manda sobre el valor de las cartas: Escalera > Trío > Doble Pareja > Pareja."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 16bb",
      "villain": "Rival muestra A♥ K♣",
      "heroCards": [
        "7s",
        "7d"
      ],
      "boardCards": [
        "7h",
        "Ac",
        "Kd",
        "4s",
        "2c"
      ],
      "question": "Board 7♥ A♣ K♦ 4♠ 2♣. Tienes 7♠ 7♦ y el rival muestra A♥ K♣ (Doble Pareja máxima). ¿Quién se lleva el bote?",
      "options": [
        "Ganas tú con Trío de sietes (7-7-7-A-K)",
        "Gana el rival con Doble Pareja de Ases y Reyes",
        "Empatan el bote"
      ],
      "correctIndex": 0,
      "explanation": "Un Trío (7-7-7) está un escalón por encima de Doble Pareja (A-A-K-K), sin importar lo altas que sean las parejas."
    },
    {
      "type": "choice",
      "position": "NOTACIÓN",
      "pot": "PREFLOP",
      "villain": "Ventaja suited",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [],
      "question": "¿Qué ventaja concreta aporta recibir una mano 'suited' (como JTs) frente a su versión 'offsuit' (JTo)?",
      "options": [
        "Desempata siempre si ambos ligan la misma pareja",
        "Genera proyectos adicionales de Color al compartir el mismo palo",
        "Vale el doble en las ciegas"
      ],
      "correctIndex": 1,
      "explanation": "Compartir el mismo palo te da la posibilidad adicional de completar Color (Flush), aumentando el valor de la mano."
    }
  ],
  "2.4": [
    {
      "type": "choice",
      "position": "ERROR CLÁSICO",
      "pot": "BOTE: 18bb",
      "villain": "Rival apuesta fuerte 3 calles",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Ad",
        "Tc",
        "8s",
        "5h",
        "2c"
      ],
      "question": "Juegas A4o y pagas tres apuestas grandes en A♦ T♣ 8♠ 5♥ 2♣ solo porque ligaste el As. ¿Cuál es el problema clásico aquí?",
      "options": [
        "Que el As vale menos cuando sale en el Flop",
        "Que estás dominado por el Kicker contra rivales que apuestan fuerte con AK, AQ, AJ o AT",
        "Que A4o no puede formar pareja de Ases"
      ],
      "correctIndex": 1,
      "explanation": "Enamorarse de un As con mal Kicker (como A3o o A4o) te mete en botes grandes casi siempre por detrás de mejores Ases."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 12bb",
      "villain": "Rival muestra 3♠ 3♦",
      "heroCards": [
        "Qh",
        "5s"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4h",
        "2c",
        "7d"
      ],
      "question": "En el River tienes Q♥ 5♠ sobre K♥ 9♥ 4♥ 2♣ 7♦ (4 corazones en total) y tu rival muestra 3♠ 3♦. ¿Quién gana?",
      "options": [
        "Ganas tú por tener 'casi color' de corazones",
        "Gana el rival con su Pareja de treses; 4 corazones no forman jugada",
        "Empate por Carta Alta Rey en la mesa"
      ],
      "correctIndex": 1,
      "explanation": "En el River 4 cartas del mismo palo no valen nada especial: solo tienes Carta Alta K-Q y pierdes contra cualquier pareja."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 9bb",
      "villain": "4 seguidas al River",
      "heroCards": [
        "Js",
        "4c"
      ],
      "boardCards": [
        "Td",
        "9c",
        "8s",
        "3h",
        "2d"
      ],
      "question": "Al llegar al River con J♠ 4♣ en mesa T♦ 9♣ 8♠ 3♥ 2♦ tienes 4 cartas consecutivas (J-T-9-8). ¿Qué jugada tienes realmente?",
      "options": [
        "Escalera incompleta (vence a Carta Alta)",
        "Solo Carta Alta Jota",
        "Pareja menor"
      ],
      "correctIndex": 1,
      "explanation": "Para formar Escalera hacen falta exactamente 5 cartas seguidas; 4 seguidas al River no pasan de Carta Alta."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 14bb",
      "villain": "Rival muestra A♥ 7♣",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Ad",
        "Kc",
        "Qs",
        "Jh",
        "2c"
      ],
      "question": "Board A♦ K♣ Q♠ J♥ 2♣. Tienes A♠ 4♦ y el rival muestra A♥ 7♣. ¿Quién gana este bote?",
      "options": [
        "Gana el rival porque su 7 supera a tu 4",
        "Ganas tú por tener A♠",
        "Empate: ambos juegan A-A-K-Q-J (el 4 y el 7 quedan fuera)"
      ],
      "correctIndex": 2,
      "explanation": "Es la ilusión del 'Kicker fantasma': solo entran 5 cartas (A-A-K-Q-J), así que el 4 y el 7 no participan."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 16bb",
      "villain": "Rival muestra T♣ 8♠",
      "heroCards": [
        "Ts",
        "2c"
      ],
      "boardCards": [
        "Kd",
        "Kc",
        "Qs",
        "Jd",
        "9h"
      ],
      "question": "Board K♦ K♣ Q♠ J♦ 9♥. Tú tienes T♠ 2♣ y el rival T♣ 8♠ (ambos con Escalera K-Q-J-T-9). ¿Gana el rival por tener un 8?",
      "options": [
        "No, es empate exacto porque el 8 es la 6.ª carta y no entra en la jugada",
        "Sí, porque 8 es mayor que 2",
        "Sí, porque el rival además hace Doble Pareja"
      ],
      "correctIndex": 0,
      "explanation": "Tu jugada de 5 cartas ya está completa con K-Q-J-T-9; la otra carta privada queda fuera y el bote se reparte."
    },
    {
      "type": "choice",
      "position": "HÁBITO",
      "pot": "RIVER",
      "villain": "Evitar errores de lectura",
      "heroCards": [
        "Ah",
        "5d"
      ],
      "boardCards": [
        "Ac",
        "Kd",
        "Js",
        "8c",
        "3h"
      ],
      "question": "¿Qué hábito corrector enseña la lección para no caer nunca en la ilusión del Kicker fantasma en el River?",
      "options": [
        "Contar cuántas cartas rojas hay en la mesa",
        "Nombrar en orden de mayor a menor exactamente tus 5 mejores cartas",
        "Mirar únicamente tus dos cartas privadas"
      ],
      "correctIndex": 1,
      "explanation": "Decir tus 5 mejores cartas exactas te muestra al instante si tu carta acompañante realmente entra en la jugada."
    }
  ],
  "2.5": [
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 14bb",
      "villain": "Rival muestra A♥ K♦",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [
        "9s",
        "9d",
        "5c",
        "5h",
        "Ks"
      ],
      "question": "Board 9♠ 9♦ 5♣ 5♥ K♠. Tienes Q♥ Q♦ y el rival muestra A♥ K♦. ¿Quién gana el bote?",
      "options": [
        "Ganas tú con triple pareja (Q-Q-9-9-5-5)",
        "Gana el rival: su Doble Pareja K-K-9-9-A vence a tu Q-Q-9-9-K",
        "Empate porque la mesa ya tiene doble pareja"
      ],
      "correctIndex": 1,
      "explanation": "No existe triple pareja (solo 5 cartas). El rival juega K-K-9-9-A y supera tu Doble Pareja Q-Q-9-9-K."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 20bb",
      "villain": "Rival muestra 2♥ 2♣",
      "heroCards": [
        "9d",
        "5s"
      ],
      "boardCards": [
        "8h",
        "7h",
        "6c",
        "2d",
        "2s"
      ],
      "question": "Board 8♥ 7♥ 6♣ 2♦ 2♠. Tienes 9♦ 5♠ (Escalera 9-8-7-6-5) y el rival muestra 2♥ 2♣. Aplicando el paso 1, ¿quién gana?",
      "options": [
        "Ganas tú porque Escalera al 9 supera a doses",
        "Gana el rival porque tiene Póker de doses",
        "Empatan el bote"
      ],
      "correctIndex": 1,
      "explanation": "Paso 1: comprueba siempre la categoría primero. Un Póker (4 iguales) está muy por encima de una Escalera."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 15bb",
      "villain": "Rival muestra K♥ K♦",
      "heroCards": [
        "As",
        "3d"
      ],
      "boardCards": [
        "Js",
        "Jd",
        "Jc",
        "4h",
        "2c"
      ],
      "question": "Board J♠ J♦ J♣ 4♥ 2♣. Tienes A♠ 3♦ y el rival muestra K♥ K♦. ¿Qué jugada tiene cada uno y quién gana?",
      "options": [
        "Ganas tú con Trío de Jotas y Kicker As",
        "Gana el rival porque forma Full House (J-J-J-K-K) frente a tu Trío (J-J-J-A-4)",
        "Empate porque ambos usan las tres Jotas"
      ],
      "correctIndex": 1,
      "explanation": "Las tres Jotas de la mesa más los dos Reyes del rival forman Full House (J-J-J-K-K), que vence a tu Trío."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 12bb",
      "villain": "Rival muestra A♠ K♦",
      "heroCards": [
        "7h",
        "2d"
      ],
      "boardCards": [
        "Ac",
        "Kh",
        "Qd",
        "7s",
        "7c"
      ],
      "question": "Board A♣ K♥ Q♦ 7♠ 7♣. Tú tienes 7♥ 2♦ y el rival muestra A♠ K♦. ¿Quién gana el bote?",
      "options": [
        "Ganas tú con Trío de sietes (7-7-7-A-K)",
        "Gana el rival con Doble Pareja A-A-K-K-Q",
        "Gana el rival porque su 2♦ es muy bajo"
      ],
      "correctIndex": 0,
      "explanation": "Trío (7-7-7-A-K) siempre vence a Doble Pareja (A-A-K-K-Q). Tu 2♦ queda descartado entre las 2 cartas sobrantes."
    },
    {
      "type": "choice",
      "position": "NOTACIÓN",
      "pot": "PREFLOP",
      "villain": "Lectura rápida",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [],
      "question": "Si una tabla de póker indica la mano 'QTs', ¿qué combinación exacta representa?",
      "options": [
        "Dama y Tres de distinto palo",
        "Dama y Diez del mismo palo (Suited)",
        "Dama y Diez de distinto palo (Offsuit)"
      ],
      "correctIndex": 1,
      "explanation": "Q = Dama, T = Diez (Ten) y s = Suited (mismo palo)."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN",
      "pot": "BOTE: 16bb",
      "villain": "Rival muestra K♣ Q♣",
      "heroCards": [
        "Ac",
        "3c"
      ],
      "boardCards": [
        "Tc",
        "9c",
        "8c",
        "4d",
        "2s"
      ],
      "question": "Board T♣ 9♣ 8♣ 4♦ 2♠. Tienes A♣ 3♣ y el rival K♣ Q♣ (ambos con Color de tréboles). ¿Quién gana?",
      "options": [
        "Gana el rival porque sus dos cartas (K y Q) suman más que A y 3",
        "Empate por tener ambos Color de tréboles",
        "Ganas tú porque Color al As vence a Color al Rey"
      ],
      "correctIndex": 2,
      "explanation": "Cuando dos jugadores tienen Color, gana el que posee la carta más alta del palo: tu A♣ vence al K♣ del rival."
    }
  ],
  "3.1": [
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "BOTÓN (BTN)",
      "villain": "Rotación",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "Al terminar cada mano en una mesa 6-Max, ¿hacia dónde gira el disco del Dealer (BTN)?",
      "options": [
        "Una silla hacia la izquierda (sentido horario)",
        "Una silla hacia la derecha (sentido antihorario)",
        "Se queda fijo en el jugador que ganó la mano anterior"
      ],
      "correctIndex": 0,
      "explanation": "El disco del Botón gira siempre una silla a la izquierda en sentido horario tras cada mano."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "ASIENTOS",
      "villain": "Posiciones tardías",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [],
      "question": "En una mesa de 6 jugadores, ¿cuáles son las dos posiciones consideradas 'tardías'?",
      "options": [
        "UTG y MP",
        "CO (Cutoff) y BTN (Botón)",
        "SB y BB"
      ],
      "correctIndex": 1,
      "explanation": "CO y BTN son las posiciones tardías: actúan al final y disfrutan de la mayor ventaja posicional."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "VOCABULARIO",
      "villain": "Asiento medio",
      "heroCards": [
        "Jc",
        "Jd"
      ],
      "boardCards": [],
      "question": "En mesas 6-Max, ¿qué otro nombre recibe habitualmente la posición media MP?",
      "options": [
        "HJ (Hijack)",
        "SB (Small Blind)",
        "Dealer"
      ],
      "correctIndex": 0,
      "explanation": "En 6-Max el asiento entre UTG y CO se conoce indistintamente como MP (Middle Position) o HJ (Hijack)."
    },
    {
      "type": "choice",
      "position": "POSTFLOP",
      "pot": "BOTE: 6bb",
      "villain": "IP vs OOP",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Js",
        "7c",
        "2h"
      ],
      "question": "Si en Flop, Turn y River estás obligado a hablar primero sin saber qué hará tu rival, ¿en qué situación posicional juegas?",
      "options": [
        "IP (En Posición)",
        "OOP (Fuera de Posición)",
        "En posición neutra"
      ],
      "correctIndex": 1,
      "explanation": "OOP (Out of Position) significa hablar primero, a ciegas respecto a la decisión de tu oponente."
    },
    {
      "type": "choice",
      "position": "CO vs UTG",
      "pot": "BOTE: 7bb",
      "villain": "Postflop",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Th",
        "6s",
        "3d"
      ],
      "question": "UTG abre Preflop y tú igualas desde CO. Llegan al Flop los dos solos. ¿Quién juega En Posición (IP)?",
      "options": [
        "UTG, porque fue quien subió primero",
        "Tú (CO), porque hablas después de UTG en Flop, Turn y River",
        "Cambian el turno en cada calle"
      ],
      "correctIndex": 1,
      "explanation": "La posición postflop depende solo del asiento respecto al Botón: CO siempre actúa después de UTG tras el Flop."
    },
    {
      "type": "choice",
      "position": "CIEGAS",
      "pot": "PREFLOP vs FLOP",
      "villain": "Cambio de orden",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Kc",
        "5d",
        "2s"
      ],
      "question": "¿Por qué la Ciega Grande (BB) habla última en Preflop, pero NO es la última en hablar en el Flop?",
      "options": [
        "Porque Preflop ya puso apuesta obligatoria, pero desde el Flop el turno empieza en SB/BB y cierra en BTN",
        "Porque la BB no puede apostar en el Flop",
        "Porque el orden es aleatorio después del Flop"
      ],
      "correctIndex": 0,
      "explanation": "Preflop cierra la BB por haber puesto la ciega; a partir del Flop la acción empieza a la izquierda del BTN (SB, luego BB) y cierra el BTN."
    }
  ],
  "3.2": [
    {
      "type": "choice",
      "position": "UTG (6-Max)",
      "pot": "BOTE: 1.5bb",
      "villain": "5 rivales detrás",
      "heroCards": [
        "Ks",
        "Jd"
      ],
      "boardCards": [],
      "question": "Recibes K♠ J♦ (KJo) en UTG (primero en hablar). ¿Por qué la jugada recomendada es Fold?",
      "options": [
        "Porque KJo nunca puede ligar escalera",
        "Porque faltan 5 jugadores detrás con riesgo de AK/AQ/KK y jugarás OOP contra CO/BTN",
        "Porque solo se puede subir en UTG con pareja de Ases"
      ],
      "correctIndex": 1,
      "explanation": "Desde UTG quedan demasiados rivales por hablar y es muy fácil chocar contra manos superiores y jugar fuera de posición."
    },
    {
      "type": "choice",
      "position": "BTN (6-Max)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos hicieron Fold",
      "heroCards": [
        "Ks",
        "Jd"
      ],
      "boardCards": [],
      "question": "Ahora recibes exactamente la misma mano K♠ J♦ (KJo) en el Botón y todos se retiraron hasta ti. ¿Qué debes hacer?",
      "options": [
        "Fold igual que en UTG",
        "Subir (Open Raise) porque solo quedan SB y BB y tendrás posición toda la mano",
        "Esperar al Flop sin poner fichas"
      ],
      "correctIndex": 1,
      "explanation": "En el BTN solo quedan las dos ciegas y hablarás último en Flop, Turn y River: KJo pasa a ser una apertura excelente."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 5bb",
      "villain": "BB hace Check",
      "heroCards": [
        "Ac",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4c"
      ],
      "question": "Subiste desde BTN con A♣ T♣ y la BB igualó. En el Flop K♠ 9♦ 4♣ la BB hace Check. ¿Qué ventaja directa te da estar IP?",
      "options": [
        "Puedes pasar detrás para ver el Turn gratis o apostar aprovechando su muestra de debilidad",
        "Tienes derecho a cambiar una de tus cartas",
        "Ganas automáticamente el bote si el rival hace Check"
      ],
      "correctIndex": 0,
      "explanation": "Ver el Check del rival antes de decidir te da control total: eliges entre carta gratis o apostar con información."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "PREFLOP",
      "villain": "Conteo de rivales",
      "heroCards": [
        "Ad",
        "Ts"
      ],
      "boardCards": [],
      "question": "En una mesa de 6 jugadores, ¿cuántos rivales faltan por hablar detrás de ti en UTG frente a en BTN?",
      "options": [
        "4 detrás en UTG y 3 detrás en BTN",
        "5 detrás en UTG y solo 2 (SB y BB) en BTN",
        "6 detrás en UTG y 0 en BTN"
      ],
      "correctIndex": 1,
      "explanation": "En UTG te siguen MP, CO, BTN, SB y BB (5 rivales). En BTN solo faltan SB y BB (2 rivales)."
    },
    {
      "type": "choice",
      "position": "BB vs BTN",
      "pot": "BOTE: 6bb",
      "villain": "Flop OOP",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "As",
        "8d",
        "3c"
      ],
      "question": "Pagaste en la BB contra el BTN con Q♥ J♥ y sale el Flop A♠ 8♦ 3♣. ¿Por qué es más difícil jugar esta situación?",
      "options": [
        "Porque al estar OOP hablas primero sin ninguna pista sobre qué hará el BTN",
        "Porque las figuras pierden valor en la BB",
        "Porque no puedes hacer Check en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Jugar OOP te obliga a actuar a ciegas en cada calle mientras el BTN observa tus decisiones gratis."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 5bb",
      "villain": "Roles invertidos",
      "heroCards": [
        "Ac",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4c"
      ],
      "question": "Si en el caso de A♣ T♣ en Flop K♠ 9♦ 4♣ estuvieras en la BB contra el BTN (roles invertidos), ¿qué cambiaría?",
      "options": [
        "Nada, jugarías exactamente igual",
        "Hablarías tú primero sin saber si el rival pasará o apostará, perdiendo la ventaja de información",
        "Tendrías garantizado ver el Turn gratis"
      ],
      "correctIndex": 1,
      "explanation": "Sin la ventaja del Botón pierdes la información previa y la capacidad de decidir gratis si quieres ver la siguiente carta."
    }
  ],
  "3.3": [
    {
      "type": "choice",
      "position": "LECTURA 3s",
      "pot": "PREFLOP",
      "villain": "Primer reflejo",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [],
      "question": "Al comenzar cada mano nueva, ¿qué elemento de la mesa debes localizar en primer lugar en tu escaneo de 3 segundos?",
      "options": [
        "El disco blanco del Dealer (BTN)",
        "La pila de fichas del jugador más rico",
        "El color del reverso de las cartas"
      ],
      "correctIndex": 0,
      "explanation": "Localizar el disco del Botón te indica al instante en qué asiento estás y cuál será tu orden de turno."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "UBICACIÓN",
      "villain": "Ciegas a tu derecha",
      "heroCards": [
        "Kd",
        "Tc"
      ],
      "boardCards": [],
      "question": "Miras la mesa y ves que la Ciega Pequeña y la Ciega Grande están sentadas justo a tu derecha. ¿Qué asiento ocupas?",
      "options": [
        "BTN (Botón)",
        "CO (Cutoff)",
        "UTG (Under the Gun)"
      ],
      "correctIndex": 2,
      "explanation": "Quien se sienta inmediatamente a la izquierda de la BB (ciegas a tu derecha) es siempre UTG."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "UBICACIÓN",
      "villain": "Disco a tu izquierda",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [],
      "question": "El disco blanco del Botón (BTN) está justo en el jugador sentado a tu izquierda. ¿En qué posición estás tú?",
      "options": [
        "CO (Cutoff), posición tardía",
        "SB (Ciega Pequeña)",
        "UTG (Under the Gun)"
      ],
      "correctIndex": 0,
      "explanation": "El asiento inmediatamente anterior al Botón es el Cutoff (CO), la segunda mejor posición de la mesa."
    },
    {
      "type": "choice",
      "position": "EMBUDO 6-MAX",
      "pot": "RANGOS",
      "villain": "De estrecho a ancho",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [],
      "question": "Según la regla visual del embudo en 6-Max, ¿qué porcentaje aproximado de manos se juega desde UTG frente a BTN?",
      "options": [
        "~45% en UTG y ~15% en BTN",
        "~15% en UTG y ~40%–45% en BTN",
        "Exactamente 25% en todos los asientos"
      ],
      "correctIndex": 1,
      "explanation": "El embudo se abre conforme te acercas al Botón: muy selectivo en UTG (~15%) y muy amplio en BTN (~40%–45%)."
    },
    {
      "type": "choice",
      "position": "CO vs MP",
      "pot": "BOTE: 4bb",
      "villain": "Rival a tu derecha",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [],
      "question": "MP (sentado a tu derecha) sube Preflop y tú estás en CO pensando si igualar. Si llegáis al Flop, ¿cómo jugarás?",
      "options": [
        "IP (En Posición), porque hablarás después que él",
        "OOP (Fuera de Posición)",
        "Depende de qué cartas salgan en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Si el rival está a tu derecha (salvo el salto por el disco del Botón), tú hablarás después que él postflop: eres IP."
    },
    {
      "type": "choice",
      "position": "MP vs BTN",
      "pot": "BOTE: 6bb",
      "villain": "Rival a tu izquierda",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [],
      "question": "Subes desde MP y el jugador del BTN (sentado a tu izquierda) iguala. En Flop, Turn y River, ¿cómo jugarás contra él?",
      "options": [
        "IP (En Posición)",
        "OOP (Fuera de Posición)",
        "Hablarás último solo en el River"
      ],
      "correctIndex": 1,
      "explanation": "El rival a tu izquierda (y más aún el BTN) actúa después que tú en todas las calles postflop: juegas OOP."
    }
  ],
  "3.4": [
    {
      "type": "choice",
      "position": "UTG (6-Max)",
      "pot": "BOTE: 1.5bb",
      "villain": "Error clásico",
      "heroCards": [
        "Qd",
        "9c"
      ],
      "boardCards": [],
      "question": "Un principiante recibe Q♦ 9♣ (Q9o) en UTG y sube diciendo 'son dos cartas altas'. ¿Cuál es su error principal?",
      "options": [
        "No saber cuánto vale la Dama",
        "Jugar sus cartas ignorando el asiento: en UTG Q9o es demasiado floja y queda expuesta a 5 rivales",
        "Subir en vez de esperar al Turn"
      ],
      "correctIndex": 1,
      "explanation": "Nunca mires solo tus cartas: la misma mano cambia drásticamente de rentabilidad según el asiento que ocupes."
    },
    {
      "type": "choice",
      "position": "SB (6-Max)",
      "pot": "BOTE: 4bb",
      "villain": "Trampa de la SB",
      "heroCards": [
        "Kh",
        "8d"
      ],
      "boardCards": [],
      "question": "¿Por qué pagar demasiadas subidas desde la SB pensando 'ya puse media ciega' es un error tan costoso?",
      "options": [
        "Porque te obliga a jugar OOP (hablando primero) en Flop, Turn y River contra toda la mesa",
        "Porque en la SB no puedes hacer Escalera",
        "Porque pierdes tu media ciega aunque ganes la mano"
      ],
      "correctIndex": 0,
      "explanation": "La SB es el peor asiento postflop: actuar primero en todas las calles hace que manos mediocres pierdan fichas a largo plazo."
    },
    {
      "type": "choice",
      "position": "HÁBITO",
      "pot": "PREFLOP",
      "villain": "Pregunta correctora",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [],
      "question": "Antes de meter fichas al bote en Preflop, ¿qué pregunta correctora debes hacerte siempre?",
      "options": [
        "'¿Cuántas fichas rojas tiene el rival?'",
        "'Si llegamos al Flop, ¿hablaré antes o después de mi rival?'",
        "'¿Salió un As en la mano anterior?'"
      ],
      "correctIndex": 1,
      "explanation": "Saber de antemano si serás IP o OOP te permite filtrar correctamente con qué manos entrar al bote."
    },
    {
      "type": "choice",
      "position": "OOP",
      "pot": "PREFLOP",
      "villain": "Ajuste disciplinado",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [],
      "question": "Cuando sabes que jugarás OOP (hablando primero tras el Flop), ¿cómo debes ajustar tu selección de manos?",
      "options": [
        "Jugar más manos débiles para sorprender",
        "Exigir manos más fuertes que se jueguen fácil",
        "Pagar todas las subidas para no perder las ciegas"
      ],
      "correctIndex": 1,
      "explanation": "Sin ventaja de posición necesitas cartas de mayor calidad para compensar la falta de información postflop."
    },
    {
      "type": "choice",
      "position": "CIEGAS",
      "pot": "EXCEPCIÓN",
      "villain": "Confusión habitual",
      "heroCards": [
        "7c",
        "7h"
      ],
      "boardCards": [],
      "question": "¿Cuál es la 'excepción de las ciegas' que suele confundir a quienes empiezan?",
      "options": [
        "SB y BB hablan últimas en Preflop, pero son las primeras en hablar en Flop, Turn y River",
        "SB y BB siempre hablan últimas en todas las calles",
        "SB y BB no pueden hacer Raise Preflop"
      ],
      "correctIndex": 0,
      "explanation": "Muchos olvidan que la última palabra de las ciegas solo dura en Preflop; tras el Flop son las primeras en actuar."
    },
    {
      "type": "choice",
      "position": "SB vs CO",
      "pot": "BOTE: 6bb",
      "villain": "Postflop",
      "heroCards": [
        "Ad",
        "9d"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "3c"
      ],
      "question": "En un bote entre la Ciega Pequeña (SB) y el Cutoff (CO), ¿quién hablará último en Flop, Turn y River?",
      "options": [
        "SB",
        "CO (juega IP contra la SB)",
        "Quien haya apostado más en Preflop"
      ],
      "correctIndex": 1,
      "explanation": "CO está mucho más cerca del Botón que la SB, por lo que CO actúa siempre último en todas las calles postflop."
    }
  ],
  "3.5": [
    {
      "type": "choice",
      "position": "CHECKLIST",
      "pot": "PREFLOP",
      "villain": "Orden 6-Max",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [],
      "question": "¿Cuál es el orden exacto de actuación en la ronda PREFLOP en una mesa 6-Max?",
      "options": [
        "SB → BB → UTG → MP → CO → BTN",
        "UTG → MP → CO → BTN → SB → BB",
        "BTN → SB → BB → UTG → MP → CO"
      ],
      "correctIndex": 1,
      "explanation": "Preflop empieza UTG (a la izquierda de la BB) y cierra la Ciega Grande (BB)."
    },
    {
      "type": "choice",
      "position": "CHECKLIST",
      "pot": "POSTFLOP",
      "villain": "Orden 6-Max",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Ts",
        "6d",
        "2c"
      ],
      "question": "¿Cuál es el orden exacto de actuación en FLOP, TURN y RIVER si todos los jugadores siguen activos?",
      "options": [
        "UTG → MP → CO → BTN → SB → BB",
        "BTN → CO → MP → UTG → BB → SB",
        "SB → BB → UTG → MP → CO → BTN"
      ],
      "correctIndex": 2,
      "explanation": "Desde el Flop en adelante empieza siempre el primer jugador vivo a la izquierda del Botón (SB) y cierra el BTN."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "SB se retiró",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "9c",
        "5h",
        "2s"
      ],
      "question": "La SB hizo Fold Preflop y al Flop llegan BB, MP y BTN. ¿Quién está obligado a hablar primero en el Flop?",
      "options": [
        "BB (la primera silla activa a la izquierda del Botón)",
        "MP",
        "BTN"
      ],
      "correctIndex": 0,
      "explanation": "Al haberse retirado la SB, el turno de abrir la acción en el Flop pasa al siguiente jugador activo: la BB."
    },
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "CIERRE",
      "villain": "Último en hablar",
      "heroCards": [
        "8d",
        "8c"
      ],
      "boardCards": [],
      "question": "Si nadie vuelve a subir detrás, ¿qué asiento tiene el turno final para cerrar la acción en Preflop?",
      "options": [
        "BTN (El Botón)",
        "BB (La Ciega Grande)",
        "UTG (Under the Gun)"
      ],
      "correctIndex": 1,
      "explanation": "En Preflop la última palabra corresponde siempre a la BB porque ya puso la ciega grande obligatoria."
    },
    {
      "type": "choice",
      "position": "POSTFLOP",
      "pot": "CIERRE",
      "villain": "Último en hablar",
      "heroCards": [
        "As",
        "9s"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "4c"
      ],
      "question": "¿Qué asiento tiene garantizado hablar ÚLTIMO en Flop, Turn y River siempre que permanezca en la mano?",
      "options": [
        "BB (Ciega Grande)",
        "SB (Ciega Pequeña)",
        "BTN (El Botón)"
      ],
      "correctIndex": 2,
      "explanation": "El Botón cierra la acción en todas las calles postflop, convirtiéndolo en el asiento más rentable del póker."
    },
    {
      "type": "choice",
      "position": "UTG vs BB",
      "pot": "BOTE: 6bb",
      "villain": "Postflop",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [
        "Qs",
        "7d",
        "2h"
      ],
      "question": "UTG abre Preflop y solo la BB iguala. Al caer el Flop, ¿quién juega En Posición (IP)?",
      "options": [
        "La BB, porque habló última en Preflop",
        "UTG, porque en el Flop la BB habla antes que UTG",
        "Ninguno de los dos"
      ],
      "correctIndex": 1,
      "explanation": "En el orden postflop (SB → BB → UTG → MP → CO → BTN), UTG actúa después de la BB y por tanto juega IP."
    }
  ],
  "4.1": [
    {
      "type": "choice",
      "position": "CONCEPTOS",
      "pot": "FLOP",
      "villain": "Definición de Out",
      "heroCards": [
        "Ah",
        "Qh"
      ],
      "boardCards": [
        "Jh",
        "7h",
        "2c"
      ],
      "question": "En aritmética de póker, ¿qué es exactamente un 'Out'?",
      "options": [
        "Cada carta que queda en el mazo y completa tu proyecto para darte una jugada fuerte",
        "La cantidad de fichas que pierdes al hacer Fold",
        "Una carta que ya salió en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Los Outs son las 'cartas salvadoras' restantes en la baraja que convierten tu proyecto en una jugada hecha."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Conteo de picas",
      "heroCards": [
        "As",
        "Ts"
      ],
      "boardCards": [
        "Ks",
        "6s",
        "2d"
      ],
      "question": "Tienes A♠ T♠ en el Flop K♠ 6♠ 2♦ (4 picas visibles). ¿Cuántas picas quedan en el mazo para hacer Color?",
      "options": [
        "8 Outs",
        "9 Outs",
        "11 Outs"
      ],
      "correctIndex": 1,
      "explanation": "Cada palo tiene 13 cartas: 13 − 4 visibles = 9 Outs restantes para completar el Color."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Regla del 4",
      "heroCards": [
        "As",
        "Ts"
      ],
      "boardCards": [
        "Ks",
        "6s",
        "2d"
      ],
      "question": "En ese mismo Flop tienes 9 Outs de Color y quedan 2 cartas por salir (Turn y River). ¿Qué % aproximado da la Regla del 4?",
      "options": [
        "18%",
        "27%",
        "36%"
      ],
      "correctIndex": 2,
      "explanation": "En el Flop (2 cartas por venir) multiplicas Outs × 4: 9 × 4 = 36% aproximado."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Regla del 2",
      "heroCards": [
        "Qd",
        "8d"
      ],
      "boardCards": [
        "Ad",
        "5d",
        "Kc",
        "3s"
      ],
      "question": "Llegas al Turn con Q♦ 8♦ en A♦ 5♦ K♣ 3♠ (9 Outs de Color). Usando la Regla del 2, ¿qué Equity aproximada tienes para el River?",
      "options": [
        "18%",
        "36%",
        "9%"
      ],
      "correctIndex": 0,
      "explanation": "En el Turn solo queda 1 carta por salir (el River), así que multiplicas Outs × 2: 9 × 2 = 18%."
    },
    {
      "type": "choice",
      "position": "REGLA 4/2",
      "pot": "CONCEPTO",
      "villain": "Motivo del cálculo",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "7c",
        "6d",
        "2s"
      ],
      "question": "¿Por qué la regla rápida multiplica los Outs por 4 en el Flop y solo por 2 en el Turn?",
      "options": [
        "Porque en el Flop los botes son el doble de grandes",
        "Porque en el Flop faltan 2 cartas por salir (Turn y River) y en el Turn solo falta 1 (River)",
        "Porque en el Turn se retiran la mitad de los palos"
      ],
      "correctIndex": 1,
      "explanation": "Cada Out vale aproximadamente ~2% por carta que queda por repartir: 2 cartas = ×4; 1 carta = ×2."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 6bb",
      "villain": "Solo siguiente carta",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "9c",
        "4c",
        "2d"
      ],
      "question": "Estás en el Flop con 9 Outs, pero quieres saber tu probabilidad de ligar ÚNICAMENTE en la próxima carta (el Turn). ¿Qué multiplicador usas?",
      "options": [
        "× 4 (36%)",
        "× 2 (18%)",
        "× 1 (9%)"
      ],
      "correctIndex": 1,
      "explanation": "Para calcular la probabilidad de ligar solo en la siguiente carta (1 carta por ver) siempre multiplicas Outs × 2."
    }
  ],
  "4.2": [
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 7bb",
      "villain": "Escalera Abierta",
      "heroCards": [
        "8s",
        "7d"
      ],
      "boardCards": [
        "6c",
        "5h",
        "Ks"
      ],
      "question": "Tienes 8♠ 7♦ en el Flop 6♣ 5♥ K♠. ¿Qué cartas completan tu escalera y cuántos Outs son?",
      "options": [
        "Solo los cuatro 9 (4 Outs)",
        "Cualquier 9 (4) o cualquier 4 (4) = 8 Outs",
        "Cualquier 9, 8, 7 o 4 (16 Outs)"
      ],
      "correctIndex": 1,
      "explanation": "Con 5-6-7-8 estás abierto por ambos extremos (OESD): 4 nueves + 4 cuatros = 8 Outs."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 7bb",
      "villain": "Escalera Interna",
      "heroCards": [
        "9s",
        "8d"
      ],
      "boardCards": [
        "6c",
        "5h",
        "Ks"
      ],
      "question": "Ahora tienes 9♠ 8♦ en el mismo Flop 6♣ 5♥ K♠. ¿Qué proyecto de escalera tienes y cuántos Outs son?",
      "options": [
        "Escalera Interna (Gutshot): solo el 7 llena el hueco → 4 Outs",
        "Escalera Abierta (OESD): valen 7 y T → 8 Outs",
        "No tienes proyecto de escalera"
      ],
      "correctIndex": 0,
      "explanation": "Entre 5-6 y 8-9 solo falta el 7 interior: hay 4 sietes en la baraja (Gutshot = 4 Outs)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 6bb",
      "villain": "Gutshot en Flop",
      "heroCards": [
        "Qd",
        "Tc"
      ],
      "boardCards": [
        "Js",
        "8h",
        "3d"
      ],
      "question": "Tienes Q♦ T♣ en el Flop J♠ 8♥ 3♦ (solo el 9 completa tu escalera: 4 Outs). ¿Qué % aproximado da la Regla del 4?",
      "options": [
        "8%",
        "16%",
        "32%"
      ],
      "correctIndex": 1,
      "explanation": "Un Gutshot tiene 4 Outs; en el Flop (2 cartas por venir): 4 × 4 = 16% aproximado."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Combo Draw",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5h",
        "Kc"
      ],
      "question": "Tienes 7♥ 6♥ en el Flop 8♥ 5♥ K♣ (Color + Escalera Abierta). ¿Por qué NO sumas 9 + 8 = 17 Outs?",
      "options": [
        "Porque el 9♥ y el 4♥ ya estaban contados dentro de los 9 corazones (son 15 Outs reales)",
        "Porque no se pueden combinar Color y Escalera",
        "Porque el Rey bloquea la escalera"
      ],
      "correctIndex": 0,
      "explanation": "Nunca cuentes cartas dos veces: 9 corazones + tres 9 no corazones + tres 4 no corazones = 15 Outs reales."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Ajuste >12 Outs",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5h",
        "Kc"
      ],
      "question": "Con esos 15 Outs en el Flop, el ×4 rápido da 60%, pero al superar 12 Outs la probabilidad real al River ronda...",
      "options": [
        "~30%",
        "~54% (eres favorito incluso contra una pareja)",
        "~80%"
      ],
      "correctIndex": 1,
      "explanation": "Con más de 12 Outs el ×4 sobreestima un poco; 15 Outs en el Flop tienen una enorme equidad real cercana al 54%."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 9bb",
      "villain": "Color + Gutshot",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Jd",
        "7d",
        "2c"
      ],
      "question": "Tienes T♦ 9♦ en el Flop J♦ 7♦ 2♣ (proyecto de Color + Gutshot al 8). Sin duplicar el 8♦, ¿cuántos Outs reales tienes?",
      "options": [
        "13 Outs",
        "12 Outs (9 diamantes + tres 8 de otros palos)",
        "15 Outs"
      ],
      "correctIndex": 1,
      "explanation": "Los 9 diamantes ya incluyen el 8♦, así que solo añades los otros 3 ochos (8♠ 8♥ 8♣): 9 + 3 = 12 Outs."
    }
  ],
  "4.3": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 8bb",
      "villain": "Dos Overcards",
      "heroCards": [
        "As",
        "Kc"
      ],
      "boardCards": [
        "9d",
        "5h",
        "2s",
        "4c"
      ],
      "question": "Tienes A♠ K♣ en el Turn 9♦ 5♥ 2♠ 4♣ buscando pareja de As o Rey (Dos Overcards). ¿Cuántos Outs son y qué % en Turn?",
      "options": [
        "6 Outs → ~12%",
        "8 Outs → ~16%",
        "4 Outs → ~8%"
      ],
      "correctIndex": 0,
      "explanation": "Quedan 3 Ases y 3 Reyes (6 Outs). En el Turn multiplicas ×2: 6 × 2 = 12%."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 14bb",
      "villain": "Doble Pareja a Full",
      "heroCards": [
        "Ah",
        "9d"
      ],
      "boardCards": [
        "As",
        "9c",
        "4h",
        "2s"
      ],
      "question": "Tienes Doble Pareja (A♥ 9♦ en A♠ 9♣ 4♥ 2♠) y necesitas Full House en el River. ¿Cuántos Outs te dan Full?",
      "options": [
        "2 Outs",
        "4 Outs (los dos Ases y los dos Nueves restantes)",
        "6 Outs"
      ],
      "correctIndex": 1,
      "explanation": "Quedan 2 Ases y 2 Nueves en el mazo para mejorar tu Doble Pareja a Full House: 4 Outs."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Rival NO está All-in",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "6h",
        "2d"
      ],
      "question": "Tienes 9 Outs de Color en el Flop, pero quedan muchas fichas detrás y tu rival seguramente volverá a apostar en el Turn. ¿Qué regla conviene usar ahora?",
      "options": [
        "Outs × 4 (36%) aunque no veas el River gratis",
        "Outs × 2 (18%), porque de momento solo compras ver la carta del Turn",
        "Outs × 3 (27%)"
      ],
      "correctIndex": 1,
      "explanation": "Si el rival no está All-in y volverá a cobrarte en el Turn, usa ×2 para evaluar el precio de ver la siguiente carta."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 24bb",
      "villain": "Rival va All-in",
      "heroCards": [
        "Ts",
        "9c"
      ],
      "boardCards": [
        "8d",
        "7h",
        "2s"
      ],
      "question": "Tienes Escalera Abierta (8 Outs) en el Flop y tu rival anuncia All-in. ¿Qué multiplicador aplicas y qué Equity estimas?",
      "options": [
        "× 2 → 16%",
        "× 4 → 32% (verás Turn y River garantizados)",
        "× 4 → 16%"
      ],
      "correctIndex": 1,
      "explanation": "Ante un All-in en el Flop nadie puede apostar más: tienes aseguradas las 2 cartas restantes, así que aplicas 8 × 4 = 32%."
    },
    {
      "type": "choice",
      "position": "TABLA MENTAL",
      "pot": "FLOP",
      "villain": "Color + Gutshot",
      "heroCards": [
        "Ks",
        "Js"
      ],
      "boardCards": [
        "Qs",
        "9s",
        "3d"
      ],
      "question": "Según la tabla mental de proyectos estándar, ¿cuántos Outs tiene Color + Gutshot y qué % aproximado en el Flop?",
      "options": [
        "12 Outs (~45% en Flop)",
        "9 Outs (~36% en Flop)",
        "15 Outs (~54% en Flop)"
      ],
      "correctIndex": 0,
      "explanation": "Color (9) + 3 cartas no del palo del Gutshot = 12 Outs, con una equidad aproximada del 45% en el Flop."
    },
    {
      "type": "choice",
      "position": "TABLA MENTAL",
      "pot": "CONTEOS",
      "villain": "Memoria rápida",
      "heroCards": [
        "Jh",
        "Tc"
      ],
      "boardCards": [
        "9d",
        "8s",
        "2c"
      ],
      "question": "En orden ascendente, ¿a qué proyectos corresponden exactamente 4, 6, 8 y 9 Outs?",
      "options": [
        "Pareja a Set / Gutshot / Color / Abierta",
        "Gutshot / Dos Overcards / Escalera Abierta / Proyecto de Color",
        "Dos Overcards / Gutshot / Proyecto de Color / Escalera Abierta"
      ],
      "correctIndex": 1,
      "explanation": "Memoriza esta escalera de Outs: Gutshot = 4, Dos Overcards = 6, Escalera Abierta = 8, Proyecto de Color = 9."
    }
  ],
  "4.4": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 14bb",
      "villain": "Error ×4 en Turn",
      "heroCards": [
        "Ah",
        "6h"
      ],
      "boardCards": [
        "Kh",
        "8h",
        "3c",
        "2d"
      ],
      "question": "En el Turn K♥ 8♥ 3♣ 2♦ tienes A♥ 6♥ (9 Outs). Un alumno multiplica 9 × 4 = 36% para justificar un Call caro. ¿Cuál es el fallo?",
      "options": [
        "Que solo tiene 8 Outs",
        "Que en el Turn solo falta 1 carta y debe multiplicar ×2 (18%, la mitad)",
        "Que el proyecto de Color no existe en el Turn"
      ],
      "correctIndex": 1,
      "explanation": "Aplicar ×4 en el Turn duplica falsamente tu Equity real y te lleva a pagar apuestas perdedoras."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 9bb",
      "villain": "Outs sucios",
      "heroCards": [
        "Jc",
        "Td"
      ],
      "boardCards": [
        "9h",
        "8h",
        "2s"
      ],
      "question": "Tienes J♣ T♦ en el Flop 9♥ 8♥ 2♠ buscando Escalera Abierta (Q o 7). ¿Qué dos cartas son 'Outs sucios'?",
      "options": [
        "Q♥ y 7♥, porque aunque completan tu escalera podrían completar Color de corazones al rival",
        "Q♠ y 7♠, porque hay un 2♠ en la mesa",
        "Ninguna, los 8 Outs son siempre 100% limpios"
      ],
      "correctIndex": 0,
      "explanation": "En un tablero con dos corazones, Q♥ y 7♥ pueden darte la segunda mejor mano contra un Color rival."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 9bb",
      "villain": "Conteo limpio",
      "heroCards": [
        "Jc",
        "Td"
      ],
      "boardCards": [
        "9h",
        "8h",
        "2s"
      ],
      "question": "En ese mismo escenario (J♣ T♦ en 9♥ 8♥ 2♠), si descuentas los 2 Outs sucios de corazón, ¿cuántos Outs LIMPIOS te quedan?",
      "options": [
        "4 Outs limpios",
        "6 Outs limpios",
        "9 Outs limpios"
      ],
      "correctIndex": 1,
      "explanation": "De tus 8 Outs brutos (cuatro Q y cuatro 7), al restar Q♥ y 7♥ te quedan 6 Outs completamente limpios."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Mesa doblada",
      "heroCards": [
        "Qs",
        "Js"
      ],
      "boardCards": [
        "Ts",
        "4s",
        "4d",
        "2c"
      ],
      "question": "Tienes Q♠ J♠ en el Turn T♠ 4♠ 4♦ 2♣ buscando Color. ¿Por qué el 4♠ es un Out potencialmente sucio?",
      "options": [
        "Porque el 4♠ no es de picas",
        "Porque al caer el tercer 4 en la mesa un rival podría formar Full House o Póker superior a tu Color",
        "Porque las mesas dobladas anulan los colores"
      ],
      "correctIndex": 1,
      "explanation": "Una carta que empareja o triplica el tablero puede fabricar Full House o Póker para tu rival aunque complete tu Color."
    },
    {
      "type": "choice",
      "position": "HÁBITO 3s",
      "pot": "TURN",
      "villain": "Rutina mecánica",
      "heroCards": [
        "8d",
        "7c"
      ],
      "boardCards": [
        "9s",
        "6s",
        "2h",
        "Kd"
      ],
      "question": "En la rutina 'Nombre del proyecto → Outs limpios → Calle', ¿qué verificas en el paso 2 antes de multiplicar?",
      "options": [
        "Si ya ganaste la mano anterior",
        "Si hay cartas duplicadas o si el tablero tiene proyecto de Color/mesa doblada que ensucie algún Out",
        "Cuánto tiempo queda en el reloj"
      ],
      "correctIndex": 1,
      "explanation": "Limpiar duplicados y descontar Outs peligrosos evita inflar tu Equity antes de aplicar la Regla del 4 o del 2."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 10bb",
      "villain": "Rutina completa",
      "heroCards": [
        "7d",
        "6d"
      ],
      "boardCards": [
        "8c",
        "5s",
        "Kd",
        "2h"
      ],
      "question": "Aplicando la rutina de 3 pasos con 7♦ 6♦ en el Turn 8♣ 5♠ K♦ 2♥ (tablero arcoíris sin proyectos de Color), ¿cuántos Outs limpios y qué Equity tienes?",
      "options": [
        "8 Outs limpios → 16% en el River",
        "8 Outs limpios → 32% en el River",
        "4 Outs limpios → 8% en el River"
      ],
      "correctIndex": 0,
      "explanation": "Escalera Abierta limpia (cuatro 9 y cuatro 4 = 8 Outs) en el Turn (×2): 8 × 2 = 16%."
    }
  ],
  "4.5": [
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 6bb",
      "villain": "Trampa A-2-3-4",
      "heroCards": [
        "3s",
        "2d"
      ],
      "boardCards": [
        "Ac",
        "4h",
        "9s"
      ],
      "question": "¡Cuidado con la trampa! Tienes 3♠ 2♦ en el Flop A♣ 4♥ 9♠ (A-2-3-4). ¿Cuántos Outs de escalera tienes realmente?",
      "options": [
        "8 Outs (Escalera Abierta)",
        "4 Outs (solo el 5 completa la escalera; no hay carta debajo del As)",
        "6 Outs"
      ],
      "correctIndex": 1,
      "explanation": "A-2-3-4 parece abierta pero tiene un extremo bloqueado: solo sirve el 5 (4 Outs, igual que un Gutshot)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Trampa J-Q-K-A",
      "heroCards": [
        "Ks",
        "Qd"
      ],
      "boardCards": [
        "Ah",
        "Jc",
        "6s"
      ],
      "question": "Tienes K♠ Q♦ en el Flop A♥ J♣ 6♠ (J-Q-K-A). ¿Cuántos Outs completan tu escalera?",
      "options": [
        "8 Outs",
        "4 Outs (únicamente el T, porque no existe carta superior al As)",
        "12 Outs"
      ],
      "correctIndex": 1,
      "explanation": "Igual que A-2-3-4, el bloque J-Q-K-A solo tiene una punta útil (los cuatro Dieces = 4 Outs)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 7bb",
      "villain": "Pareja a Set",
      "heroCards": [
        "5s",
        "5d"
      ],
      "boardCards": [
        "Kc",
        "Jh",
        "8s"
      ],
      "question": "Tienes 5♠ 5♦ en K♣ J♥ 8♠ y necesitas ligar otro 5 para hacer Trío (Set). ¿Cuántos Outs tienes y qué % al River (×4)?",
      "options": [
        "2 Outs → ~8%",
        "4 Outs → ~16%",
        "6 Outs → ~24%"
      ],
      "correctIndex": 0,
      "explanation": "Solo quedan dos 5 en la baraja (5♥ y 5♣): 2 Outs × 4 = 8% aproximado al River."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Verifica la calle",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [
        "Ac",
        "9h",
        "7h",
        "3d"
      ],
      "question": "Ves 4 cartas comunitarias (A♣ 9♥ 7♥ 3♦) y tienes K♥ Q♥. ¿Qué multiplicador corresponde y cuál es tu Equity?",
      "options": [
        "× 4 → 36%",
        "× 2 → 18% (es el Turn)",
        "× 2 → 16%"
      ],
      "correctIndex": 1,
      "explanation": "4 cartas en la mesa indican Turn (queda solo 1 carta): 9 Outs de Color × 2 = 18%."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 18bb",
      "villain": "All-in en Flop",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Td",
        "8d",
        "3c"
      ],
      "question": "Tienes A♦ J♦ en el Flop T♦ 8♦ 3♣ y tu rival va All-in. ¿Cuál es tu Equity aproximada de Color al River?",
      "options": [
        "18%",
        "36% (9 Outs × 4)",
        "24%"
      ],
      "correctIndex": 1,
      "explanation": "En el Flop frente a un All-in verás Turn y River: 9 diamantes restantes × 4 = 36%."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 10bb",
      "villain": "Repaso final",
      "heroCards": [
        "9c",
        "8c"
      ],
      "boardCards": [
        "7d",
        "6s",
        "2h",
        "Kc"
      ],
      "question": "Tienes 9♣ 8♣ en el Turn 7♦ 6♠ 2♥ K♣. ¿Cuántos Outs de escalera tienes y qué % aproximado para el River?",
      "options": [
        "8 Outs → 16%",
        "8 Outs → 32%",
        "4 Outs → 8%"
      ],
      "correctIndex": 0,
      "explanation": "Con 6-7-8-9 tienes 8 Outs (cuatro 5 y cuatro T). Al ser el Turn multiplicas ×2: 8 × 2 = 16%."
    }
  ],
  "5.1": [
    {
      "type": "choice",
      "position": "FÓRMULA",
      "pot": "POT ODDS",
      "villain": "El secreto del denominador",
      "heroCards": [
        "Ah",
        "8h"
      ],
      "boardCards": [
        "Kh",
        "5h",
        "2c",
        "Td"
      ],
      "question": "En la fórmula de Pot Odds, ¿qué elemento obligatorio debe incluir siempre el denominador (Bote Final)?",
      "options": [
        "Solo el bote antes de la apuesta del rival",
        "Bote previo + Apuesta del rival + Tu propio pago (Call)",
        "Solo la apuesta del rival multiplicada por 2"
      ],
      "correctIndex": 1,
      "explanation": "Pot Odds (%) = Tu Pago ÷ (Bote previo + Apuesta rival + Tu Pago) × 100. Nunca olvides sumar tu propio Call."
    },
    {
      "type": "choice",
      "position": "REGLA DE ORO",
      "pot": "TURN",
      "villain": "Comparación directa",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [
        "9s",
        "4s",
        "Kd",
        "2c"
      ],
      "question": "Tienes una Equity estimada del 24% y las Pot Odds que te ofrece la apuesta rival son del 20%. ¿Cuál es la decisión correcta?",
      "options": [
        "FOLD, porque 24% es demasiado alto",
        "CALL, porque tu Equity (24%) supera el precio exigido (20%)",
        "Es indiferente pagar o retirarse"
      ],
      "correctIndex": 1,
      "explanation": "Cuando Equity > Pot Odds, igualar genera ganancias a largo plazo (+EV) → CALL."
    },
    {
      "type": "choice",
      "position": "REGLA DE ORO",
      "pot": "TURN",
      "villain": "Comparación directa",
      "heroCards": [
        "8d",
        "7c"
      ],
      "boardCards": [
        "6s",
        "5h",
        "Kc",
        "2d"
      ],
      "question": "Tu Equity es del 16% y el rival te cobra unas Pot Odds del 25%. Según la matemática pura, ¿qué debes hacer?",
      "options": [
        "CALL igualmente por si sale tu carta",
        "FOLD, porque tu Equity (16%) es menor que el precio exigido (25%)",
        "Raise automático"
      ],
      "correctIndex": 1,
      "explanation": "Si tu probabilidad de completar (16%) es inferior al precio del Call (25%), pagar pierde fichas a largo plazo → FOLD."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "8bb",
      "villain": "Apuesta 4bb (50% Pot)",
      "heroCards": [
        "Qd",
        "9d"
      ],
      "boardCards": [
        "Kd",
        "6d",
        "3s",
        "2c"
      ],
      "question": "El bote tiene 8bb y el rival apuesta 4bb. Aplica la fórmula paso a paso: ¿qué % de Pot Odds necesitas?",
      "correctPercent": 25,
      "tolerance": 3,
      "explanation": "Bote Final = 8 + 4 + 4 = 16bb. Pot Odds = 4 ÷ 16 = 25%."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "6bb",
      "villain": "Apuesta 6bb (100% Pot)",
      "heroCards": [
        "As",
        "7s"
      ],
      "boardCards": [
        "Js",
        "5s",
        "4d",
        "2h"
      ],
      "question": "El bote tiene 6bb y el rival apuesta 6bb (bote entero). ¿Qué % de Pot Odds necesitas para pagar?",
      "correctPercent": 33,
      "tolerance": 3,
      "explanation": "Bote Final = 6 + 6 + 6 = 18bb. Pot Odds = 6 ÷ 18 = 33.3% ≈ 33%."
    },
    {
      "type": "choice",
      "position": "BOTE FINAL",
      "pot": "BOTE: 14bb",
      "villain": "Rival apuesta 7bb",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "6h",
        "3c",
        "2s"
      ],
      "question": "El bote antes de la apuesta es de 14bb y tu rival apuesta 7bb. Si decides hacer Call, ¿de cuánto será el Bote Final?",
      "options": [
        "21bb",
        "28bb (14 + 7 + 7)",
        "14bb"
      ],
      "correctIndex": 1,
      "explanation": "Sumas las tres partes: 14bb (bote) + 7bb (apuesta rival) + 7bb (tu pago) = 28bb."
    }
  ],
  "5.2": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Apuesta 3bb (25% Pot)",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4c",
        "2s"
      ],
      "question": "Turn con A♥ 7♥ en K♥ 9♥ 4♣ 2♠ (9 Outs = 18% Equity). Bote 12bb y rival apuesta 3bb (Pot Odds 16.7%). ¿Qué decides?",
      "options": [
        "CALL, porque 18% > 16.7%",
        "FOLD, porque 18% es muy bajo",
        "Nunca se paga con proyecto de Color en el Turn"
      ],
      "correctIndex": 0,
      "explanation": "Pagas 3bb para un bote final de 18bb (3 ÷ 18 = 16.7%). Como 18% supera 16.7%, el Call es rentable."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 10bb",
      "villain": "Apuesta 10bb (100% Pot)",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4c",
        "2s"
      ],
      "question": "Misma mano A♥ 7♥ en el Turn (18% Equity), pero ahora en bote de 10bb el rival apuesta 10bb (Pot Odds 33.3%). ¿Qué haces?",
      "options": [
        "CALL porque tienes proyecto al As",
        "FOLD disciplinado, ya que 18% es muy inferior al 33.3% exigido",
        "All-in de inmediato"
      ],
      "correctIndex": 1,
      "explanation": "Pagar 10bb para un bote de 30bb exige ganar el 33.3% de las veces; con solo 18% el Fold ahorra muchas fichas."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "12bb",
      "villain": "Apuesta 3bb (25% Pot)",
      "heroCards": [
        "Ad",
        "6d"
      ],
      "boardCards": [
        "Qd",
        "8d",
        "5c",
        "2s"
      ],
      "question": "En un bote de 12bb, el rival apuesta 3bb (un cuarto del bote). ¿Qué % de Pot Odds necesitas?",
      "correctPercent": 17,
      "tolerance": 3,
      "explanation": "Bote Final = 12 + 3 + 3 = 18bb. 3 ÷ 18 = 16.7% ≈ 17%."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "10bb",
      "villain": "Apuesta 10bb (100% Pot)",
      "heroCards": [
        "Ks",
        "9s"
      ],
      "boardCards": [
        "Qs",
        "4s",
        "7d",
        "3c"
      ],
      "question": "En un bote de 10bb, tu rival apuesta 10bb (100% del bote). ¿Qué % de Pot Odds te cuesta igualar?",
      "correctPercent": 33,
      "tolerance": 3,
      "explanation": "Bote Final = 10 + 10 + 10 = 30bb. 10 ÷ 30 = 33.3% ≈ 33%."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 15bb",
      "villain": "Apuesta 5bb (33% Pot)",
      "heroCards": [
        "9c",
        "8d"
      ],
      "boardCards": [
        "7s",
        "6h",
        "Kc",
        "2d"
      ],
      "question": "Tienes Escalera Abierta en el Turn (8 Outs = 16% Equity). El bote es 15bb y el rival apuesta 5bb (Pot Odds 20%). ¿Qué haces?",
      "options": [
        "CALL porque 5bb es poco",
        "FOLD, porque tu Equity (16%) no alcanza el 20% exigido",
        "CALL porque en el Turn multiplicas por 4"
      ],
      "correctIndex": 1,
      "explanation": "5 ÷ (15 + 5 + 5) = 5 ÷ 25 = 20%. Tu 16% queda por debajo del 20%, así que matemáticamente es Fold."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Rival All-in 12bb",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [
        "Ks",
        "6s",
        "3d"
      ],
      "question": "En el Flop tienes Proyecto de Color (9 Outs) y tu rival va All-in por 12bb en bote de 12bb (Pot Odds 33.3%). ¿Cuál es la decisión?",
      "options": [
        "FOLD porque 18% < 33.3%",
        "CALL, porque ante All-in en Flop ves 2 cartas (9 × 4 = 36% > 33.3%)",
        "FOLD porque el rival tiene pareja"
      ],
      "correctIndex": 1,
      "explanation": "Al ser All-in en el Flop tienes garantizados Turn y River: tu ~36% de Equity supera el 33.3% de Pot Odds."
    }
  ],
  "5.3": [
    {
      "type": "choice",
      "position": "ATAJOS 3s",
      "pot": "BOTE: 15bb",
      "villain": "Apuesta 33% Pot",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [
        "Kh",
        "5h",
        "2d",
        "8c"
      ],
      "question": "Usando la tabla de atajos sin dividir: cuando un rival apuesta exactamente un tercio (33%) del bote, ¿qué Pot Odds necesitas?",
      "options": [
        "33%",
        "20%",
        "25%"
      ],
      "correctIndex": 1,
      "explanation": "Apuesta de 33% Pot significa pagar 1 parte para un bote final de 5 partes: 1 ÷ 5 = 20% exacto."
    },
    {
      "type": "choice",
      "position": "ATAJOS 3s",
      "pot": "BOTE: 10bb",
      "villain": "Apuesta 50% Pot",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Ad",
        "4d",
        "7s",
        "2c"
      ],
      "question": "Visualizando la barra del bote como una tarta: ante una apuesta de medio bote (50% Pot), ¿qué fracción del Bote Final es tu Call?",
      "options": [
        "1/2 (50%)",
        "1/3 (33%)",
        "1/4 (25%)"
      ],
      "correctIndex": 2,
      "explanation": "Ante medio bote pones 1 parte en un bote final de 4 partes (2 + 1 + 1): exactamente 1/4 = 25%."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "18bb",
      "villain": "Apuesta 6bb (33% Pot)",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "3d",
        "2c"
      ],
      "question": "Tu rival apuesta 6bb en un bote de 18bb (33% del bote). Usando el atajo, ¿qué % de Pot Odds necesitas?",
      "correctPercent": 20,
      "tolerance": 3,
      "explanation": "Bote Final = 18 + 6 + 6 = 30bb. 6 ÷ 30 = 20%."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "14bb",
      "villain": "Apuesta 7bb (50% Pot)",
      "heroCards": [
        "Kh",
        "Th"
      ],
      "boardCards": [
        "Jh",
        "6h",
        "2s",
        "4d"
      ],
      "question": "Tu rival apuesta 7bb en un bote de 14bb (50% del bote). ¿Qué % de Pot Odds exige este Call?",
      "correctPercent": 25,
      "tolerance": 3,
      "explanation": "Bote Final = 14 + 7 + 7 = 28bb. 7 ÷ 28 = 25%."
    },
    {
      "type": "choice",
      "position": "ATAJOS 3s",
      "pot": "BOTE: 20bb",
      "villain": "Apuesta 25% Pot",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "Ks",
        "4s",
        "9d",
        "2h"
      ],
      "question": "Si el rival apuesta el 25% del bote (por ejemplo, 5bb en un bote de 20bb), ¿qué % aproximado de Pot Odds te ofrece?",
      "options": [
        "~17% (exacto 16.7%)",
        "25%",
        "12%"
      ],
      "correctIndex": 0,
      "explanation": "Una apuesta de 25% Pot siempre equivale a pagar 1 para 6: 1 ÷ 6 = 16.7% (~17%)."
    },
    {
      "type": "choice",
      "position": "BARRA BOTE",
      "pot": "BOTE: 12bb",
      "villain": "Apuesta 6bb",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [
        "9d",
        "3d",
        "Kc",
        "2s"
      ],
      "question": "Hay 12bb en el bote y tu rival apuesta 6bb (ya hay 18bb sobre el tapete). Al añadir tus 6bb, ¿cuál es el total de la tarta y tu %?",
      "options": [
        "18bb totales → 33%",
        "24bb totales → 25%",
        "12bb totales → 50%"
      ],
      "correctIndex": 1,
      "explanation": "18bb que ya están en la mesa + 6bb de tu Call = 24bb totales; 6 ÷ 24 = 25%."
    }
  ],
  "5.4": [
    {
      "type": "choice",
      "position": "ERROR #1",
      "pot": "BOTE: 10bb",
      "villain": "Apuesta 5bb",
      "heroCards": [
        "Ah",
        "6h"
      ],
      "boardCards": [
        "Qh",
        "8h",
        "3d",
        "2c"
      ],
      "question": "Bote de 10bb, rival apuesta 5bb. Un principiante suma 10 + 5 = 15 y divide 5 ÷ 15 = 33%. ¿Qué olvidó hacer?",
      "options": [
        "Olvidó multiplicar por 2",
        "Olvidó sumar sus propias 5bb del Call al denominador (5 ÷ 20 = 25%)",
        "Dividió al revés"
      ],
      "correctIndex": 1,
      "explanation": "Cuando pagas, tus 5bb también entran al bote que vas a ganar: el denominador correcto es 10 + 5 + 5 = 20bb (25%)."
    },
    {
      "type": "choice",
      "position": "ERROR #1",
      "pot": "BOTE: 12bb",
      "villain": "Apuesta 6bb",
      "heroCards": [
        "Ks",
        "Js"
      ],
      "boardCards": [
        "9s",
        "5s",
        "2d",
        "4c"
      ],
      "question": "Al ver una apuesta de 6bb en un bote de 12bb, un jugador piensa 'es medio bote, así que necesito 50% de Equity'. ¿Por qué falla?",
      "options": [
        "Porque dividió 6 ÷ 12 sin sumar ni la apuesta rival ni su propio Call; solo necesita 25%",
        "Porque ante medio bote siempre necesitas 33%",
        "No falla, realmente necesita 50%"
      ],
      "correctIndex": 0,
      "explanation": "Nunca confundas el tamaño de la apuesta (% del bote) con las Pot Odds: 50% del bote exige solo 25% de Equity."
    },
    {
      "type": "choice",
      "position": "HÁBITO",
      "pot": "BOTE: 8bb",
      "villain": "Apuesta 4bb",
      "heroCards": [
        "9d",
        "8d"
      ],
      "boardCards": [
        "7c",
        "6s",
        "Kh",
        "2c"
      ],
      "question": "Aplicando la frase correctora 'Pago X para un total de Y' en un bote de 8bb donde el rival apuesta 4bb, ¿cómo queda?",
      "options": [
        "'Pago 4bb para un total de 12bb → 33%'",
        "'Pago 4bb para un total de 16bb → 25%'",
        "'Pago 4bb para un total de 8bb → 50%'"
      ],
      "correctIndex": 1,
      "explanation": "8 + 4 = 12bb en el tapete; más tus 4bb = 16bb finales. Pago 4 para 16 = 1/4 = 25%."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "12bb",
      "villain": "Apuesta 4bb (33% Pot)",
      "heroCards": [
        "As",
        "9s"
      ],
      "boardCards": [
        "Ks",
        "6s",
        "3d",
        "2h"
      ],
      "question": "Usa 'Pago X para un total de Y': bote 12bb, rival apuesta 4bb (con tu pago serán 20bb). ¿Qué % de Pot Odds resulta?",
      "correctPercent": 20,
      "tolerance": 3,
      "explanation": "Pagas 4bb para un bote final de 20bb (12 + 4 + 4). 4 ÷ 20 = 20%."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 8bb",
      "villain": "Apuesta 4bb (50% Pot)",
      "heroCards": [
        "Js",
        "Td"
      ],
      "boardCards": [
        "9c",
        "8h",
        "2s",
        "Kd"
      ],
      "question": "En el Turn tienes Escalera Abierta (8 Outs × 2 = 16%). Bote 8bb y rival apuesta 4bb ('Pago 4 para 16' = 25%). ¿Qué haces?",
      "options": [
        "FOLD, ahorras 4bb porque 16% < 25%",
        "CALL porque 8 Outs siempre se pagan",
        "CALL porque 8 × 4 = 32%"
      ],
      "correctIndex": 0,
      "explanation": "Conectar la Regla del 2 (16%) con 'Pago 4 para 16' (25%) te muestra en un segundo que es Fold."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "16bb",
      "villain": "Apuesta 8bb (50% Pot)",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "5h",
        "2c",
        "7d"
      ],
      "question": "Bote de 16bb y el rival apuesta 8bb. Sin olvidar incluir tu propio Call en el bote final, ¿qué % de Pot Odds necesitas?",
      "correctPercent": 25,
      "tolerance": 3,
      "explanation": "Bote Final = 16 + 8 + 8 = 32bb. 8 ÷ 32 = 25%."
    }
  ],
  "5.5": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 20bb",
      "villain": "Apuesta 5bb (25% Pot)",
      "heroCards": [
        "Ad",
        "Td"
      ],
      "boardCards": [
        "Jd",
        "8d",
        "3c",
        "2s"
      ],
      "question": "Turn con A♦ T♦ en J♦ 8♦ 3♣ 2♠. El bote previo es 20bb y el rival apuesta 5bb. Calcula Outs + Pot Odds y decide:",
      "options": [
        "FOLD (18% < 20%)",
        "CALL (9 Outs en Turn = 18% Equity > 5÷30 = 16.7% Pot Odds)",
        "FOLD (9 Outs en Turn = 9% Equity)"
      ],
      "correctIndex": 1,
      "explanation": "Tienes 9 Outs de Color en el Turn (18%). Pagas 5bb para un bote final de 30bb (16.7%). 18% > 16.7% → CALL."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb",
      "villain": "Apuesta 4bb (33% Pot)",
      "heroCards": [
        "9s",
        "8d"
      ],
      "boardCards": [
        "7h",
        "6c",
        "2s",
        "Kd"
      ],
      "question": "Turn con 9♠ 8♦ en 7♥ 6♣ 2♠ K♦. Bote previo 12bb y el rival apuesta 4bb. Calcula Outs + Pot Odds y decide:",
      "options": [
        "CALL (16% > 15%)",
        "CALL (32% > 20%)",
        "FOLD (8 Outs en Turn = 16% Equity < 4÷20 = 20% Pot Odds)"
      ],
      "correctIndex": 2,
      "explanation": "Escalera Abierta en el Turn son 8 × 2 = 16%. Las Pot Odds son 4 ÷ (12+4+4) = 20%. Como 16% < 20% → FOLD."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "16bb",
      "villain": "Apuesta 12bb (75% Pot)",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "Ts",
        "7s",
        "3d",
        "2h"
      ],
      "question": "El bote antes de la apuesta es 16bb y el rival apuesta 12bb (75% del bote). ¿Qué % de Pot Odds necesitas?",
      "correctPercent": 30,
      "tolerance": 3,
      "explanation": "Bote Final = 16 + 12 + 12 = 40bb. 12 ÷ 40 = 30%."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "20bb",
      "villain": "Apuesta 5bb (25% Pot)",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "6c",
        "2d"
      ],
      "question": "El bote antes de la apuesta es 20bb y el rival apuesta 5bb (25% del bote). ¿Qué % de Pot Odds exige este pago?",
      "correctPercent": 17,
      "tolerance": 3,
      "explanation": "Bote Final = 20 + 5 + 5 = 30bb. 5 ÷ 30 = 16.7% ≈ 17%."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 15bb",
      "villain": "Rival All-in 15bb",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [
        "9s",
        "8s",
        "3d"
      ],
      "question": "En el Flop 9♠ 8♠ 3♦ tienes J♠ T♠ (Combo Draw: 15 Outs, ~54% Equity) y tu rival va All-in por 15bb en bote de 15bb (Pot Odds 33.3%). ¿Qué haces?",
      "options": [
        "CALL inmediato: tu ~54% de Equity aplasta el 33.3% exigido",
        "FOLD porque todavía no tienes pareja hecha",
        "FOLD porque el rival apostó el 100% del bote"
      ],
      "correctIndex": 0,
      "explanation": "Con 15 Outs en Flop ante un All-in eres favorito (~54%) y solo necesitas 33.3% (15 ÷ 45): Call clarísimo."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 18bb",
      "villain": "Apuesta 6bb (33% Pot)",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Qh",
        "8c",
        "4s",
        "2d"
      ],
      "question": "Turn con A♠ K♦ en Q♥ 8♣ 4♠ 2♦ (Dos Overcards = 6 Outs) frente a una apuesta de 6bb en bote de 18bb. ¿Cuál es la decisión matemática pura?",
      "options": [
        "CALL (24% > 20%)",
        "FOLD (6 Outs en Turn = 12% Equity < 6÷30 = 20% Pot Odds)",
        "CALL (18% > 15%)"
      ],
      "correctIndex": 1,
      "explanation": "En el Turn 6 Outs equivalen a 12% (6 × 2), muy por debajo del 20% exigido por una apuesta de 33% Pot (6 ÷ 30)."
    }
  ],
  "6.1": [
    {
      "type": "choice",
      "position": "HJ (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "Ah",
        "Td"
      ],
      "boardCards": [],
      "question": "Nadie ha entrado en el bote y estás en HJ con A♥ T♦. ¿Cuál es la jugada correcta?",
      "options": [
        "Open Raise a 2.5bb–3bb",
        "Open-Limp pagando 1bb",
        "Pagar 1bb y decidir en el Flop si sube alguien"
      ],
      "correctIndex": 0,
      "explanation": "Si tu mano merece jugarse y nadie ha entrado, entras siempre con Open Raise (2.5–3bb); el Open-Limp es el hábito más perdedor."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 2.5bb",
      "villain": "Hiciste Open-Limp con 1bb",
      "heroCards": [
        "Kc",
        "Js"
      ],
      "boardCards": [],
      "question": "Hiciste Open-Limp con K♣ J♠ y todos foldean hasta la BB. ¿Por qué ya no puedes ganar el bote al instante?",
      "options": [
        "Porque la BB pagó la ciega y siempre puede ver el Flop gratis con Check",
        "Porque el SB está obligado a subir",
        "Porque el limp obliga a ir All-in en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Primera razón de la lección: con un limp nunca ganas el bote al instante, ya que la Ciega Grande tiene derecho a ver el Flop gratis."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "CO abre a 3bb",
      "heroCards": [
        "Kh",
        "Kd"
      ],
      "boardCards": [],
      "question": "El CO abre a 3bb y tú tienes K♥ K♦ en el BTN (En Posición). ¿Qué tamaño de 3-Bet usas?",
      "options": [
        "Call de 3bb para disimular",
        "3-Bet a unas 9bb (≈3× su subida)",
        "3-Bet mínimo a 5bb"
      ],
      "correctIndex": 1,
      "explanation": "Con premium En Posición haces 3-Bet a unas 3 veces la apuesta rival: de 3bb a 9bb."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "BTN abre a 3bb",
      "heroCards": [
        "Ac",
        "Kh"
      ],
      "boardCards": [],
      "question": "El BTN abre a 3bb y tú tienes A♣ K♥ en la SB (Fuera de Posición). ¿A cuánto haces 3-Bet?",
      "options": [
        "A unas 9bb (3×)",
        "A unas 11bb–12bb (≈4×)",
        "Solo Call para jugar el Flop"
      ],
      "correctIndex": 1,
      "explanation": "Fuera de Posición la 3-Bet con premium es de unas 4 veces la apertura: contra 3bb, unas 11–12bb."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [],
      "question": "En la BB ya tienes 1bb puesta frente a una subida a 2.5bb. ¿Qué porcentaje de esa subida tienes ya pagado de antemano?",
      "correctPercent": 40,
      "tolerance": 4,
      "explanation": "1bb ÷ 2.5bb = 40%: por eso igualar solo te cuesta 1.5bb adicionales y puedes defender más manos jugables."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "HJ abre a 2.5bb",
      "heroCards": [
        "Qh",
        "Qc"
      ],
      "boardCards": [],
      "question": "El HJ abre a 2.5bb y tú vuelves a subir. ¿Por qué esa resubida se llama «3-Bet»?",
      "options": [
        "Porque la ciega obligatoria es la 1.ª apuesta, el Open Raise la 2.ª y tu resubida la 3.ª",
        "Porque debe ser exactamente 3bb",
        "Porque solo se permite con 3 jugadores en el bote"
      ],
      "correctIndex": 0,
      "explanation": "La ciega cuenta como 1.ª apuesta y la apertura como 2.ª; subir por encima de ella es la 3.ª apuesta (3-Bet)."
    }
  ],
  "6.2": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [],
      "question": "Escenario A: todos foldean hasta ti en el CO con A♠ J♦. ¿Qué haces?",
      "options": [
        "Pagar 1bb para ver el Flop barato",
        "Open Raise a 2.5bb–3bb",
        "Fold, AJ es demasiado débil en CO"
      ],
      "correctIndex": 1,
      "explanation": "Nunca pagas 1bb cuando abres: con A♠ J♦ en CO entras con un Open Raise a 2.5–3bb."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 2.5bb",
      "villain": "MP recreacional hace Limp",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [],
      "question": "Escenario B: un recreacional en MP hace Limp y recibes K♥ Q♥ en el BTN. ¿Cuál es la jugada de aislamiento correcta?",
      "options": [
        "Limp detrás pagando 1bb",
        "Iso-Raise a 4bb (3bb + 1bb por el limper)",
        "Subir a 2bb"
      ],
      "correctIndex": 1,
      "explanation": "Regla de aislamiento: subida base de 3bb + 1bb por cada limper = 4bb, para quedarte a solas En Posición contra el débil."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "UTG y HJ hacen Limp",
      "heroCards": [
        "Ad",
        "Qc"
      ],
      "boardCards": [],
      "question": "Dos jugadores (UTG y HJ) hacen Limp antes que tú y tienes A♦ Q♣ en el CO. Aplicando la regla de Iso-Raise, ¿a cuánto subes?",
      "options": [
        "A 4bb",
        "A 5bb",
        "A 3bb"
      ],
      "correctIndex": 1,
      "explanation": "3bb de base + 1bb por cada uno de los 2 limpers = 5bb."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Qs",
        "Qc"
      ],
      "boardCards": [],
      "question": "El CO abre a 2.5bb y tienes Q♠ Q♣ en el BTN. ¿Qué haces?",
      "options": [
        "Call para que entren también SB y BB",
        "3-Bet a 7.5bb",
        "Fold ante la apertura"
      ],
      "correctIndex": 1,
      "explanation": "Con QQ no dejas entrar barato a las ciegas: 3-Bet a 7.5bb (3× su apertura) para construir un bote grande con mano superior."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "CO abre a 2.5bb, BTN y SB foldean",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [],
      "question": "Estás en la BB con T♦ 9♦. Hay 4bb en el bote y cerrar la acción te cuesta 1.5bb. ¿Qué Pot Odds (en %) estás recibiendo?",
      "correctPercent": 27,
      "tolerance": 3,
      "explanation": "1.5 ÷ (4 + 1.5) = 1.5 ÷ 5.5 ≈ 27%: precio excelente, Call claro para ver el Flop."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 2.5bb",
      "villain": "MP recreacional hace Limp",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [],
      "question": "Un recreacional en MP hace Limp y estás en el BTN con J♠ T♠. ¿Qué pasa si tú también pagas 1bb en lugar de aislar a 4bb?",
      "options": [
        "Lo más probable es que jueguen 4 personas el Flop y pierdas la ventaja de quedarte a solas IP",
        "El limper queda obligado a foldear",
        "Ganas el bote al instante"
      ],
      "correctIndex": 0,
      "explanation": "Si limpeas detrás, entran también las ciegas y el bote será a 4 jugadores; el Iso-Raise busca un mano a mano En Posición."
    }
  ],
  "6.3": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [],
      "question": "Paso 1 del árbol: nadie entró antes que tú y tienes 9♥ 8♥ en el BTN. ¿Qué botones existen en tu pantalla?",
      "options": [
        "Solo Open Raise (2.5–3bb) o Fold",
        "Limp, Open Raise o Fold",
        "Limp o Fold"
      ],
      "correctIndex": 0,
      "explanation": "Si nadie entró, está prohibido pagar 1bb: solo existen Open Raise o Fold."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "Kd",
        "7c"
      ],
      "boardCards": [],
      "question": "Paso 3 del árbol: UTG abre a 3bb y tienes K♦ 7♣ en el CO. ¿Qué haces?",
      "options": [
        "Call porque tienes un Rey",
        "3-Bet a 9bb",
        "Fold: mano débil y dominada"
      ],
      "correctIndex": 2,
      "explanation": "Ante una apertura, las manos débiles o dominadas como K7o son Fold directo."
    },
    {
      "type": "choice",
      "position": "HJ (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "UTG abre a 2.5bb",
      "heroCards": [
        "Ac",
        "4h"
      ],
      "boardCards": [],
      "question": "UTG abre a 2.5bb y tienes A♣ 4♥ en el HJ. Según el árbol de 3 segundos, ¿qué corresponde?",
      "options": [
        "Fold: A4o está dominada por el rango de UTG",
        "Call por tener As",
        "3-Bet a 7.5bb de farol"
      ],
      "correctIndex": 0,
      "explanation": "El árbol cita A4o como ejemplo de mano débil/dominada ante una subida: Fold."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 2.5bb",
      "villain": "Un jugador hace Limp",
      "heroCards": [
        "Ah",
        "Qs"
      ],
      "boardCards": [],
      "question": "Paso 2 del árbol: un jugador hace Limp y tienes A♥ Q♠ en el BTN. ¿Cuál es la acción estándar?",
      "options": [
        "Limp detrás",
        "Subir a 4bb (3bb + 1bb por limper)",
        "Subir a 2bb"
      ],
      "correctIndex": 1,
      "explanation": "Con manos fuertes contra un limper: 3bb + 1bb por limper = 4bb."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Kh",
        "Ks"
      ],
      "boardCards": [],
      "question": "Estás en la BB con K♥ K♠ y el BTN abre a 2.5bb. ¿Qué tamaño de 3-Bet Fuera de Posición es el estándar?",
      "options": [
        "7.5bb (3×)",
        "5bb (2×)",
        "10bb (≈4×)"
      ],
      "correctIndex": 2,
      "explanation": "Fuera de Posición (SB/BB) se multiplica por ~4: contra 2.5bb, unas 10bb."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Eres el primero en hablar",
      "heroCards": [
        "Ad",
        "Ac"
      ],
      "boardCards": [],
      "question": "Tienes A♦ A♣ en UTG y eres el primero en hablar. Si normalmente abres a 2.5bb, ¿a cuánto abres ahora?",
      "options": [
        "A 6bb para cobrar más",
        "A tu tamaño estándar de 2.5bb",
        "Limp para tender una trampa"
      ],
      "correctIndex": 1,
      "explanation": "Usar siempre el mismo tamaño evita dar pistas: si subes 6bb con AA y 2bb con manos normales, te leerán al instante."
    }
  ],
  "6.4": [
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "6c",
        "4d"
      ],
      "boardCards": [],
      "question": "Estás en MP con 6♣ 4♦ y nadie ha entrado. Piensas: «pago 1bb por curiosidad a ver qué sale». ¿Qué haces?",
      "options": [
        "Pagar 1bb, es barato",
        "Fold",
        "Open Raise a 3bb"
      ],
      "correctIndex": 1,
      "explanation": "Pagar 1bb «por curiosidad» repetido una y otra vez desangra tu stack; si la mano no merece una subida, es Fold."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "MP abre a 3bb",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [],
      "question": "MP abre a 3bb y tienes A♠ A♥ en el CO con BTN y ciegas por hablar. ¿Cuál es la jugada correcta?",
      "options": [
        "Solo Call para hacer slowplay",
        "3-Bet a unas 9bb",
        "Fold para no arriesgar"
      ],
      "correctIndex": 1,
      "explanation": "El slowplay con AA permite que entren varios jugadores con 75s o 64o en un bote pequeño y te rompan los Ases; haz 3-Bet."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "Qd",
        "7s"
      ],
      "boardCards": [],
      "question": "Eres el primero en entrar desde MP con Q♦ 7♠ y dudas entre hacer Limp o subir. Según el hábito «Raise or Fold», ¿qué significa esa duda?",
      "options": [
        "Que debes hacer Limp como término medio",
        "Que la mano es un Fold",
        "Que debes subir el doble para salir de dudas"
      ],
      "correctIndex": 1,
      "explanation": "Si dudas entre Limp y subir con una mano dudosa como Q7o en posición media, esa duda ya es la respuesta: Fold."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "7h",
        "7c"
      ],
      "boardCards": [],
      "question": "El CO abre a 2.5bb y tienes 7♥ 7♣ en el BTN. ¿Es esta una de las situaciones donde el botón de Call Preflop está permitido?",
      "options": [
        "Sí: un rival ya abrió y estás En Posición con buena mano jugable",
        "No: Call Preflop está prohibido siempre",
        "Solo si haces Call de 1bb"
      ],
      "correctIndex": 0,
      "explanation": "El Call Preflop se reserva para cuando un rival ya abrió y estás En Posición con mano jugable (77, QJs en BTN) o para defender la BB."
    },
    {
      "type": "choice",
      "position": "HJ (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "Jh",
        "5h"
      ],
      "boardCards": [],
      "question": "Nadie ha entrado y tienes J♥ 5♥ en el HJ. Te tienta hacer Limp «porque es suited». ¿Qué dice la regla profesional?",
      "options": [
        "Limp, ser suited lo justifica",
        "Fold: Raise or Fold y J5s no merece una subida aquí",
        "Open Raise a 6bb"
      ],
      "correctIndex": 1,
      "explanation": "La lección cita J5s en posiciones medias como mano dudosa: con la regla Raise or Fold, es Fold."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "Limpeaste; 4 jugadores ven el Flop",
      "heroCards": [
        "5s",
        "3s"
      ],
      "boardCards": [
        "9d",
        "5c",
        "2h"
      ],
      "question": "Hiciste Limp con 5♠ 3♠, entran 4 jugadores y el Flop es 9♦ 5♣ 2♥. Ligaste pareja baja. ¿Cuál es el problema que describe la lección?",
      "options": [
        "No sabes si vas ganando contra 4 rivales con una pareja baja",
        "Tienes la mejor mano asegurada",
        "La pareja baja gana siempre en botes multiway"
      ],
      "correctIndex": 0,
      "explanation": "Incluso cuando ligas pareja baja tras limpear, contra 4 rivales no sabes si vas ganando: el limp te mete en spots perdedores."
    }
  ],
  "6.5": [
    {
      "type": "choice",
      "position": "LJ (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta ti",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [],
      "question": "Nadie ha subido y tienes K♣ J♣ en el LJ. Opciones en pantalla: Raise 2.5bb, Call 1bb, Fold. ¿Qué opción descartas de inmediato?",
      "options": [
        "Call 1bb (Limp)",
        "Raise 2.5bb",
        "Fold"
      ],
      "correctIndex": 0,
      "explanation": "Clave n.º 1: si nadie subió, descarta de inmediato cualquier opción de «Limp / Call 1bb»; KJs es un Open Raise."
    },
    {
      "type": "choice",
      "position": "HJ (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "Ah",
        "5d"
      ],
      "boardCards": [],
      "question": "UTG abre a 3bb y tienes A♥ 5♦ en el HJ. ¿Cuál es la decisión correcta?",
      "options": [
        "Call por tener As",
        "Fold: mano dominada ante la subida de UTG",
        "3-Bet a 9bb"
      ],
      "correctIndex": 1,
      "explanation": "Manos dominadas como A5o ante una apertura de UTG son Folds claros: tu Kicker es demasiado débil."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "Ac",
        "Ks"
      ],
      "boardCards": [],
      "question": "UTG abre a 3bb y tienes A♣ K♠ en el CO (En Posición). ¿Qué marca el checklist?",
      "options": [
        "3-Bet a unas 9bb (≈3× IP)",
        "Call para controlar el bote",
        "Fold ante UTG"
      ],
      "correctIndex": 0,
      "explanation": "Manos premium (AA, KK, QQ, AK) ante subida: 3-Bet, ~3× En Posición."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "UTG y MP hacen Limp",
      "heroCards": [
        "Jd",
        "Jh"
      ],
      "boardCards": [],
      "question": "UTG y MP hacen Limp y tienes J♦ J♥ en el BTN. ¿A cuánto aíslas?",
      "options": [
        "A 3bb",
        "A 5bb",
        "A 7bb"
      ],
      "correctIndex": 1,
      "explanation": "Contra limpers: 3bb + 1bb por cada limper; con 2 limpers son 5bb."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "BTN abre a 2.5bb, SB foldea",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [],
      "question": "El BTN abre a 2.5bb, la SB foldea y tienes 8♣ 7♣ en la BB. ¿Qué haces?",
      "options": [
        "Fold, nunca se paga Fuera de Posición",
        "Call aprovechando tu 1bb ya invertida",
        "3-Bet a 20bb"
      ],
      "correctIndex": 1,
      "explanation": "La BB aprovecha su 1bb invertida para defender manos jugables como 87s contra aperturas pequeñas."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "Kh",
        "8d"
      ],
      "boardCards": [],
      "question": "UTG abre a 3bb y tienes K♥ 8♦ en la SB. Revisando posición y Kicker, ¿qué decides?",
      "options": [
        "Call, tienes un Rey",
        "Fold: K8o fuera de posición está dominada",
        "3-Bet a 12bb"
      ],
      "correctIndex": 1,
      "explanation": "La lección pone K8o fuera de posición ante una subida de UTG como Fold claro: la dominan AK, KQ, KJ."
    }
  ],
  "7.1": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ah",
        "Jc"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "3s"
      ],
      "question": "El Flop es Q♦ 8♣ 3♠. ¿Cómo clasificas esta textura?",
      "options": [
        "Board Seco: desconectado y arcoíris",
        "Board Mojado: muy coordinado",
        "Board Monocolor"
      ],
      "correctIndex": 0,
      "explanation": "Cartas desconectadas y de 3 palos distintos (arcoíris): textura seca, sin proyectos de color ni escaleras cercanas."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ad",
        "Kc"
      ],
      "boardCards": [
        "9s",
        "8s",
        "6d"
      ],
      "question": "El Flop es 9♠ 8♠ 6♦. ¿Cómo clasificas esta textura?",
      "options": [
        "Seco",
        "Mojado o coordinado",
        "Neutro sin proyectos"
      ],
      "correctIndex": 1,
      "explanation": "Cartas muy juntas y dos del mismo palo: abundan proyectos de escalera, color y dobles parejas."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Kh",
        "Qc"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "2h"
      ],
      "question": "Tienes K♥ Q♣ en K♦ 7♠ 2♥ y la BB pasa. Si apuestas, ¿cuál es tu motivo?",
      "options": [
        "Valor: te pagan manos peores como K9 u 88",
        "Farol: que foldeen manos mejores",
        "Información, para ver dónde estás"
      ],
      "correctIndex": 0,
      "explanation": "Con Top Pair buen kicker apuestas por Valor: quieres que te paguen manos peores como K9 u 88."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 7bb",
      "villain": "Subiste Preflop y te pagó el BTN",
      "heroCards": [
        "Ac",
        "Td"
      ],
      "boardCards": [
        "Jh",
        "6c",
        "2s"
      ],
      "question": "Subiste Preflop, te pagaron, y en el Flop vuelves a apostar primero. ¿Cómo se llama esta apuesta?",
      "options": [
        "Donk Bet",
        "C-Bet (Apuesta de Continuación)",
        "Check-Raise"
      ],
      "correctIndex": 1,
      "explanation": "Si fuiste el agresor Preflop y vuelves a apostar en el Flop, haces una C-Bet, continuando la historia de fuerza."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Qc",
        "Jc"
      ],
      "boardCards": [
        "9d",
        "4s",
        "2h"
      ],
      "question": "Con Q♣ J♣ (sin pareja) en 9♦ 4♠ 2♥ decides apostar. ¿Qué motivo válido persigues?",
      "options": [
        "Valor: que te paguen manos peores",
        "Farol: que se retiren manos mejores como 55–88 o negar cartas gratis",
        "Ninguno, se apuesta por inercia"
      ],
      "correctIndex": 1,
      "explanation": "Sin pareja, la apuesta solo tiene sentido como Farol: hacer foldear manos mejores o negarles ver cartas gratis."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "8d",
        "2s"
      ],
      "question": "En un Board Seco como K♥ 8♦ 2♠, sin colores ni escaleras posibles, ¿qué tipo de manos mandan?",
      "options": [
        "Los proyectos de color",
        "Las parejas hechas",
        "Los proyectos de escalera abierta"
      ],
      "correctIndex": 1,
      "explanation": "En boards secos no hay proyectos relevantes: las parejas hechas mandan."
    }
  ],
  "7.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c"
      ],
      "question": "Abriste en BTN con A♣ Q♦, solo pagó la BB y en K♠ 7♦ 2♣ pasa. ¿Qué haces?",
      "options": [
        "C-Bet pequeña (~33% del bote) como farol",
        "Check siempre, no ligaste",
        "All-in para que foldee"
      ],
      "correctIndex": 0,
      "explanation": "En un Flop seco favorable a tu rango, una C-Bet pequeña de farol arriesga poco y el rival foldea a menudo."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ad",
        "Qh"
      ],
      "boardCards": [
        "Kc",
        "7h",
        "2s"
      ],
      "question": "En el caso práctico apuestas 2bb en un bote de 6bb en K-7-2. ¿Qué porcentaje del bote es esa C-Bet?",
      "correctPercent": 33,
      "tolerance": 4,
      "explanation": "2 ÷ 6 ≈ 33%: el tamaño pequeño recomendado en Flops secos."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Jh",
        "Th",
        "8s"
      ],
      "question": "Tienes A♠ J♣ (Top Pair) en J♥ T♥ 8♠ y la BB pasa. ¿Qué haces?",
      "options": [
        "Check para controlar el bote",
        "C-Bet diminuta de 1bb",
        "C-Bet grande (~66–75%) por Valor y protección"
      ],
      "correctIndex": 2,
      "explanation": "En un Flop tan mojado debes cobrar caro a los proyectos (corazones, Q9, 97, KQ) con una C-Bet grande."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "4d"
      ],
      "boardCards": [
        "Jh",
        "Th",
        "8s"
      ],
      "question": "Tienes A♣ 4♦ (sin corazones ni proyecto) en J♥ T♥ 8♠ y la BB pasa. ¿Qué haces?",
      "options": [
        "C-Bet de farol del 75%",
        "Check",
        "C-Bet pequeña del 33%"
      ],
      "correctIndex": 1,
      "explanation": "En un board muy mojado el rival conectó casi siempre; no tires fichas faroleando a ciegas con aire: Check."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "Qs"
      ],
      "boardCards": [
        "Kd",
        "7c",
        "2h"
      ],
      "question": "¿Por qué funciona la C-Bet de farol con A♥ Q♠ en K♦ 7♣ 2♥ aunque no ligaste?",
      "options": [
        "Porque la BB casi nunca conecta con 98s, JTs, 65s o A4o, y tú representas AK, KQ, AA y KK",
        "Porque el As siempre es la mejor mano",
        "Porque la BB está obligada a foldear ante una C-Bet"
      ],
      "correctIndex": 0,
      "explanation": "El rango de la BB falla mucho en K-7-2 mientras que el tuyo contiene todos los Reyes fuertes y overpairs."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Jc",
        "Th",
        "8h"
      ],
      "question": "Con A♦ J♦ en J♣ T♥ 8♥ apuestas solo 1bb en un bote de 6bb. ¿Qué error estás cometiendo?",
      "options": [
        "Ninguno, es el tamaño ideal",
        "Regalas Pot Odds baratas a todos los proyectos",
        "Apuestas demasiado y foldean manos peores"
      ],
      "correctIndex": 1,
      "explanation": "En boards mojados la apuesta diminuta permite a corazones y escaleras ver carta barata; hay que cobrar caro."
    }
  ],
  "7.3": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Qh",
        "9h",
        "3h"
      ],
      "question": "Test de 3 segundos: el Flop es Q♥ 9♥ 3♥. ¿Qué clasificación de palos tiene y qué implica?",
      "options": [
        "Monocolor: tablero mojado al instante",
        "Arcoíris: tablero seco",
        "Bicolor: neutro"
      ],
      "correctIndex": 0,
      "explanation": "Tres cartas del mismo palo (monocolor) mojan el board al instante."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ah",
        "Js"
      ],
      "boardCards": [
        "Qc",
        "6d",
        "2h"
      ],
      "question": "El Flop es Q♣ 6♦ 2♥. Mirando los huecos entre números, ¿cómo lo clasificas?",
      "options": [
        "Mojado: cabe en una ventana de 5 números",
        "Seco: huecos de 4 o más puestos",
        "Monocolor"
      ],
      "correctIndex": 1,
      "explanation": "Q-6-2 tiene huecos grandes y es arcoíris: board seco."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ks",
        "Kh"
      ],
      "boardCards": [
        "8d",
        "6c",
        "5s"
      ],
      "question": "El Flop es 8♦ 6♣ 5♠: los palos son arcoíris. ¿Es seco o mojado?",
      "options": [
        "Seco, porque no hay dos cartas del mismo palo",
        "Mojado, porque 8-6-5 cabe dentro de una ventana de 5 números",
        "Seco, porque son cartas bajas"
      ],
      "correctIndex": 1,
      "explanation": "Aunque sea arcoíris, los números conectados (caben en 5 puestos) generan muchos proyectos de escalera: mojado."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "BTN y BB pagaron tu apertura (3 jugadores)",
      "heroCards": [
        "Kd",
        "Qc"
      ],
      "boardCards": [
        "9s",
        "8h",
        "4c"
      ],
      "question": "Abriste con K♦ Q♣, pagaron BTN y BB, y el Flop es 9♠ 8♥ 4♣. La BB pasa y hablas tú antes del BTN. Sin pareja ni proyecto sólido, ¿qué haces?",
      "options": [
        "C-Bet de farol, eres el agresor",
        "Check: bote multiway sin mano ni proyecto",
        "All-in"
      ],
      "correctIndex": 1,
      "explanation": "En botes multiway la probabilidad de que alguien haya ligado es altísima: no hagas C-Bet de farol sin proyecto."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "8h",
        "8c"
      ],
      "boardCards": [
        "Ks",
        "6d",
        "2c"
      ],
      "question": "Tienes 8♥ 8♣ en K♠ 6♦ 2♣ y la BB pasa. ¿Qué haces?",
      "options": [
        "Check: mano de valor medio, apostando solo foldean las peores y pagan las mejores",
        "C-Bet grande por valor",
        "C-Bet pequeña por protección obligatoria"
      ],
      "correctIndex": 0,
      "explanation": "Si apuestas, A5 o QJ se retiran y KQ/KJ te pagan: no logras ni Valor ni Farol útil, así que Check para llegar barato al showdown."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ah",
        "Ts"
      ],
      "boardCards": [
        "Kd",
        "Tc",
        "4d"
      ],
      "question": "El Flop es K♦ T♣ 4♦. Aplicando la primera pregunta del test (palos), ¿qué concluyes?",
      "options": [
        "Arcoíris: seco",
        "Bicolor: dos diamantes mojan el board",
        "Monocolor"
      ],
      "correctIndex": 1,
      "explanation": "Dos cartas del mismo palo (bicolor) ya permiten proyectos de color: el board se moja."
    }
  ],
  "7.4": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "6s",
        "6h"
      ],
      "boardCards": [
        "Qc",
        "9d",
        "4s"
      ],
      "question": "Tienes 6♠ 6♥ en Q♣ 9♦ 4♠ y piensas apostar «para obtener información y ver dónde estoy». ¿Qué dice la lección?",
      "options": [
        "Es correcto, la información vale fichas",
        "Es un error: no te paga nada peor ni foldea nada mejor, solo engordas el bote cuando vas perdiendo",
        "Es correcto si apuestas el bote entero"
      ],
      "correctIndex": 1,
      "explanation": "Apostar con una mano mediocre «para ver dónde estás» no logra Valor ni Farol: solo infla el bote cuando vas por detrás."
    },
    {
      "type": "choice",
      "position": "HJ (100bb)",
      "pot": "BOTE: 9bb",
      "villain": "SB y BB defendieron (3 jugadores)",
      "heroCards": [
        "Ad",
        "Kc"
      ],
      "boardCards": [
        "8h",
        "7h",
        "6c"
      ],
      "question": "Abriste con A♦ K♣, defendieron SB y BB, y el Flop es 8♥ 7♥ 6♣. Ambos pasan. ¿Qué haces?",
      "options": [
        "C-Bet automática al mismo tamaño de siempre",
        "Check: farolear aquí contra dos rivales es regalar fichas",
        "All-in para proteger tus overcards"
      ],
      "correctIndex": 1,
      "explanation": "Hacer C-Bet al 100% en 8-7-6 con dos corazones contra dos rivales choca con dobles parejas, escaleras y proyectos gigantes."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [
        "Td",
        "5s",
        "3c"
      ],
      "question": "Según el protocolo de C-Bet de la lección, ¿cuál es la primera pregunta que te haces?",
      "options": [
        "¿Cuántos rivales hay?",
        "¿Es seco o mojado?",
        "¿Valor o farol?"
      ],
      "correctIndex": 0,
      "explanation": "El orden es Rivales -> Textura -> Motivo: primero cuentas cuántos rivales ven el Flop."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Heads-Up, BB pasa",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Ac",
        "7s",
        "2d"
      ],
      "question": "Mano a mano, el Flop es A♣ 7♠ 2♦ (seco y alto) y tienes K♥ Q♦. Si decides presionar, ¿qué tamaño favorece este board?",
      "options": [
        "Pequeño (~33% del bote)",
        "Grande (~75% del bote)",
        "Overbet del 150%"
      ],
      "correctIndex": 0,
      "explanation": "Paso 2 del protocolo: seco y alto favorece apuestas pequeñas de ~33%."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Heads-Up, BB pasa",
      "heroCards": [
        "Ts",
        "Td"
      ],
      "boardCards": [
        "Th",
        "8h",
        "7c"
      ],
      "question": "Tienes T♠ T♦ (Set) en T♥ 8♥ 7♣, un board muy mojado, mano a mano. ¿Qué tamaño de apuesta eliges?",
      "options": [
        "Pequeño (~33%)",
        "Grande (~66% o más)",
        "Check para atrapar"
      ],
      "correctIndex": 1,
      "explanation": "Mojado exige mano real o buen proyecto y apuestas grandes (~66%+) para cobrar a los proyectos."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Kc",
        "9d",
        "4h"
      ],
      "question": "Paso 3 del protocolo con A♠ K♦ en K♣ 9♦ 4♥: «nombra una mano peor que te pagará». ¿Cuál cumple?",
      "options": [
        "KQ o KJ",
        "AA",
        "Un 9-4 que ya te gana"
      ],
      "correctIndex": 0,
      "explanation": "Una apuesta por Valor exige nombrar manos peores que paguen: KQ y KJ pagan con Top Pair inferior."
    }
  ],
  "7.5": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "9c",
        "9d"
      ],
      "boardCards": [
        "Ah",
        "6s",
        "3c"
      ],
      "question": "Tienes 9♣ 9♦ en A♥ 6♠ 3♣ y la BB pasa. ¿Cuál suele ser la jugada limpia?",
      "options": [
        "Check: pareja media con valor de showdown bajo una carta alta",
        "C-Bet grande por valor",
        "C-Bet para ver dónde estás"
      ],
      "correctIndex": 0,
      "explanation": "Una pareja media bajo un As tiene valor de showdown pero no soporta subidas: Check."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [
        "Qs",
        "Ts",
        "6h"
      ],
      "question": "Tienes K♣ Q♦ (Top Pair fuerte) en Q♠ T♠ 6♥, con proyectos de color y escalera. ¿Qué haces?",
      "options": [
        "Check para controlar",
        "Apostar a buen tamaño (~66–75%) por Valor",
        "Apuesta mínima de 1bb"
      ],
      "correctIndex": 1,
      "explanation": "Top Pair fuerte en tablero con proyectos: apuesta grande por Valor para que los proyectos paguen fuera de precio."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Heads-Up, BB pasa",
      "heroCards": [
        "Ah",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "6c",
        "2s"
      ],
      "question": "Mano a mano con A♥ J♥ en K♦ 6♣ 2♠ (seco), sin pareja. ¿Qué jugada encaja con la síntesis de la Unidad 7?",
      "options": [
        "C-Bet pequeña (~33%)",
        "C-Bet del 75%",
        "Check obligatorio"
      ],
      "correctIndex": 0,
      "explanation": "Flop seco contra un solo rival: ideal para C-Bets pequeñas de ~33%."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "5c",
        "4c"
      ],
      "boardCards": [
        "Kh",
        "Qh",
        "Jd"
      ],
      "question": "Tienes 5♣ 4♣ (nada) en K♥ Q♥ J♦, tablero muy conectado y bicolor. ¿Qué haces?",
      "options": [
        "Check: en board mojado pasas tus manos sin nada",
        "C-Bet grande de farol",
        "C-Bet pequeña de farol"
      ],
      "correctIndex": 0,
      "explanation": "En boards mojados cobras caro con manos fuertes y pasas tus manos sin nada."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Js"
      ],
      "boardCards": [
        "Jd",
        "9d",
        "8c"
      ],
      "question": "Con Top Pair en el Flop mojado J♦ 9♦ 8♣, ¿qué porcentaje del bote aproximado recomienda la síntesis para tu C-Bet de valor?",
      "correctPercent": 70,
      "tolerance": 6,
      "explanation": "En flops mojados se cobra caro con ~66–75% del bote para negar buenas Pot Odds a los proyectos."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Tc",
        "Th"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "3c"
      ],
      "question": "Tienes T♣ T♥ en K♦ 8♠ 3♣. ¿Por qué apostar con esta pareja media suele ser mala idea?",
      "options": [
        "Porque tiene valor de showdown pero no soporta subidas y apostando aíslas manos mejores",
        "Porque TT nunca gana al showdown",
        "Porque el board es mojado"
      ],
      "correctIndex": 0,
      "explanation": "Una pareja media bajo un Rey quiere llegar barata al showdown; si apuestas, solo te pagan o suben las manos mejores."
    }
  ],
  "8.1": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 200bb",
      "villain": "All-in Preflop: AA vs KK",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [
        "7c",
        "4d",
        "2s",
        "9h",
        "Kd"
      ],
      "question": "Fuiste All-in Preflop con A♠ A♥ contra K♠ K♥ y cayó el K♦ en el River. ¿Cómo evalúas tu decisión?",
      "options": [
        "Fue un error, deberías haber foldeado",
        "Fue 100% +EV: perdiste por varianza",
        "Fue -EV porque perdiste"
      ],
      "correctIndex": 1,
      "explanation": "Un buen jugador juzga la decisión, no la última carta: con ~82% de equity, el All-in es perfecto aunque pierdas hoy."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 200bb",
      "villain": "All-in Preflop: AA vs KK",
      "heroCards": [
        "Ad",
        "Ac"
      ],
      "boardCards": [],
      "question": "Aproximadamente, ¿qué porcentaje de las veces gana A♦ A♣ contra K♠ K♥ en un All-in Preflop?",
      "correctPercent": 82,
      "tolerance": 4,
      "explanation": "AA contra KK gana alrededor del 82% de las veces."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "Concepto EV",
      "heroCards": [
        "Kc",
        "Qc"
      ],
      "boardCards": [],
      "question": "¿Qué es el EV (Valor Esperado) de una decisión?",
      "options": [
        "El resultado de la mano de hoy",
        "El resultado promedio si repitieras la misma decisión mil veces",
        "La probabilidad de ligar en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "El EV es el resultado promedio a largo plazo de repetir exactamente la misma decisión muchas veces."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "El rival apuesta fuerte en el Turn",
      "heroCards": [
        "Jh",
        "Td"
      ],
      "boardCards": [
        "Js",
        "8c",
        "4d",
        "2h"
      ],
      "question": "Tu compañero dice: «¡Sé que tiene exactamente A♠ K♠!». ¿Cómo piensa en realidad un jugador sólido?",
      "options": [
        "En Rangos: el conjunto completo de manos con las que el rival jugaría así",
        "Adivinando siempre una mano exacta",
        "Solo en sus propias cartas"
      ],
      "correctIndex": 0,
      "explanation": "En el póker real se piensa en Rangos, no en una mano exacta como en las películas."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 8bb",
      "villain": "Concepto Implied Odds",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [],
      "question": "¿Cuándo entran en juego de verdad las Implied Odds según la lección?",
      "options": [
        "Cuando los stacks son profundos (100bb o más)",
        "Cuando a todos les quedan 5bb",
        "Solo en el River"
      ],
      "correctIndex": 0,
      "explanation": "Las Implied Odds requieren stacks profundos (100bb+) para ganar fichas extra en calles futuras."
    },
    {
      "type": "choice",
      "position": "BTN (120bb)",
      "pot": "BOTE: 12bb",
      "villain": "El rival apuesta en el Flop",
      "heroCards": [
        "7s",
        "6s"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "2d"
      ],
      "question": "Pagas una apuesta con 7♠ 6♠ algo por encima del precio directo porque, si ligas un color disimulado, ganarás una gran apuesta extra. ¿Qué concepto justifica esto?",
      "options": [
        "Reverse Implied Odds",
        "Implied Odds (Odds Implícitas)",
        "Varianza"
      ],
      "correctIndex": 1,
      "explanation": "Las Implied Odds son las fichas extra que ganarás en calles futuras si completas una mano fuerte y disimulada."
    }
  ],
  "8.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG sólido abre a 3bb",
      "heroCards": [
        "5s",
        "5d"
      ],
      "boardCards": [],
      "question": "Ambos tenéis 100bb, un UTG sólido abre a 3bb y tienes 5♠ 5♦ en el BTN. ¿Qué haces?",
      "options": [
        "Fold: solo ligas set el 12%",
        "Call buscando Set (Set Mining) por Implied Odds",
        "3-Bet a 9bb"
      ],
      "correctIndex": 1,
      "explanation": "Pagar 3bb buscando ganar 50bb+ cuando ligas un set invisible es +EV por Implied Odds."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 7.5bb",
      "villain": "UTG abre, pagaste",
      "heroCards": [
        "4h",
        "4c"
      ],
      "boardCards": [],
      "question": "¿Con qué porcentaje aproximado ligas un Trío (Set) en el Flop cuando tienes una pareja en mano?",
      "correctPercent": 12,
      "tolerance": 3,
      "explanation": "Un Set en el Flop llega aproximadamente el 12% de las veces (1 de cada 8.5)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "6c",
        "6h"
      ],
      "boardCards": [],
      "question": "Vas a pagar 3bb para hacer Set Mining. Según la regla práctica, ¿cuánto debe quedar como mínimo en los stacks?",
      "options": [
        "Unas 45–60bb (15–20 veces lo que pagas)",
        "Unas 6bb (el doble)",
        "Unas 10bb"
      ],
      "correctIndex": 0,
      "explanation": "Regla práctica: que queden al menos 15–20 veces lo que pagas; 3bb × 15–20 = 45–60bb."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 7.5bb",
      "villain": "UTG abrió y pagaste",
      "heroCards": [
        "5h",
        "5c"
      ],
      "boardCards": [
        "Ad",
        "9c",
        "5s"
      ],
      "question": "Pagaste con 5♥ 5♣ y el Flop es A♦ 9♣ 5♠. ¿Por qué este spot es tan rentable?",
      "options": [
        "Tu trío de cincos es casi invisible y el rango de UTG (AK, AQ, AA) te pagará mucho",
        "Porque el rival foldeará siempre",
        "Porque tienes el color máximo"
      ],
      "correctIndex": 0,
      "explanation": "Un set oculto contra un rango lleno de Ases fuertes permite ganar 40bb o las 100bb enteras."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "UTG disciplinado apuesta fuerte en el Flop",
      "heroCards": [
        "Kh",
        "Th"
      ],
      "boardCards": [
        "As",
        "Kd",
        "7c"
      ],
      "question": "Un UTG disciplinado apuesta fuerte en A♠ K♦ 7♣ y tienes K♥ T♥. Pensando en su rango, ¿qué haces?",
      "options": [
        "Fold: vas muy por detrás de AK, AQ, AJ, sets y algún proyecto",
        "Call, la segunda pareja suele ganar",
        "All-in para saber qué tiene"
      ],
      "correctIndex": 0,
      "explanation": "Su rango se concentra en Ases fuertes y tríos; con segunda pareja de kicker mediocre foldeas sin necesitar ver sus cartas."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "UTG apuesta fuerte en A-K-7",
      "heroCards": [
        "Qc",
        "Qd"
      ],
      "boardCards": [
        "Ah",
        "Ks",
        "7d"
      ],
      "question": "Tras la apuesta fuerte del UTG en A♥ K♠ 7♦, ¿qué manos de su rango inicial descartas casi todas?",
      "options": [
        "Las parejas bajas como 66 u 88, que pasarían a menudo",
        "AK y AQ",
        "Los tríos como 77"
      ],
      "correctIndex": 0,
      "explanation": "Con una apuesta fuerte en A-K-7, las parejas bajas suelen pasar; el rango se concentra en Ases fuertes, tríos y algún proyecto."
    }
  ],
  "8.3": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "Al rival le quedan 8bb detrás",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "9d",
        "4d",
        "2c"
      ],
      "question": "Tienes proyecto de color con J♦ T♦, el rival apuesta y solo le quedan 8bb detrás. ¿Puedes contar con Implied Odds?",
      "options": [
        "Sí, cualquier proyecto tiene Implied Odds",
        "No: no queda dinero detrás que ganarle",
        "Sí, si pagas rápido"
      ],
      "correctIndex": 1,
      "explanation": "Condición 1: stacks profundos detrás. Con 8bb restantes no hay nada extra que ganar."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "Rival con mano fuerte",
      "heroCards": [
        "4s",
        "4h"
      ],
      "boardCards": [
        "Kc",
        "9d",
        "4c"
      ],
      "question": "Comparando las dos jugadas, ¿cuál queda mejor oculta para cobrar Implied Odds?",
      "options": [
        "El Set de 44 en K-9-4",
        "Un color completado cuando cae la 4.ª pica en la mesa",
        "Ambas igual de ocultas"
      ],
      "correctIndex": 0,
      "explanation": "Un Set de 44 en K-9-4 es invisible; cuando cae la 4.ª carta de un palo, todos ven el peligro y dejan de pagar."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 9bb",
      "villain": "Rival apuesta en el Flop",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [
        "Ac",
        "3c",
        "Kd"
      ],
      "question": "¿Cuál de estas NO es una de las tres condiciones simultáneas para tener Implied Odds?",
      "options": [
        "Stacks profundos detrás",
        "Que tu jugada final quede oculta",
        "Que el bote ya sea muy grande antes de pagar"
      ],
      "correctIndex": 2,
      "explanation": "Las tres condiciones son: stacks profundos, jugada oculta y jugada casi invencible frente a un rival con mano fuerte."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "El rival paga con A♥ J♥",
      "heroCards": [
        "6h",
        "5h"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "2s"
      ],
      "question": "Pagas con 6♥ 5♥ buscando color, cae el tercer corazón y pierdes 80bb contra A♥ J♥. ¿Qué concepto describe esta situación?",
      "options": [
        "Implied Odds",
        "Reverse Implied Odds (Odds Implícitas Inversas)",
        "Set Mining"
      ],
      "correctIndex": 1,
      "explanation": "Ligar la carta buscada y perder un bote gigante con la segunda mejor mano son las Reverse Implied Odds."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb",
      "heroCards": [
        "Kc",
        "7d"
      ],
      "boardCards": [],
      "question": "UTG abre a 3bb y tienes K♣ 7♦. Piensas pagar «buscando un Rey». ¿Qué riesgo señala la lección?",
      "options": [
        "Reverse Implied Odds: si sale el Rey, pierdes varias apuestas contra AK o KQ",
        "Ninguno, el Rey te da la mejor mano",
        "Que el rival foldee demasiado"
      ],
      "correctIndex": 0,
      "explanation": "Con K7o contra UTG, ligar el Rey suele costarte tres apuestas contra AK o KQ: Reverse Implied Odds."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "Rival con Overpair apuesta, 100bb detrás",
      "heroCards": [
        "Jc",
        "Tc"
      ],
      "boardCards": [
        "9h",
        "8d",
        "2s"
      ],
      "question": "Tienes J♣ T♣ (escalera abierta) en 9♥ 8♦ 2♠ contra un rival con overpair y 100bb detrás. Si ligas Q o 7 tendrás las Nuts. ¿Se cumplen las condiciones de Implied Odds?",
      "options": [
        "Sí: stacks profundos, jugada bastante disimulada, casi invencible y rival con mano fuerte",
        "No: las escaleras nunca dan Implied Odds",
        "No: necesitas color"
      ],
      "correctIndex": 0,
      "explanation": "Se cumplen las tres condiciones a la vez: dinero detrás, jugada oculta y cerca de las Nuts contra una mano que querrá pagar."
    }
  ],
  "8.4": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 200bb",
      "villain": "Perdiste KK vs A5 que ligó un As",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [
        "As",
        "9h",
        "4c",
        "7d",
        "2s"
      ],
      "question": "Acabas de perder con K♦ K♣ contra A5 que ligó un As. Sientes rabia. ¿Cuál es la reacción correcta?",
      "options": [
        "Jugar más manos para recuperar rápido",
        "Seguir con tu juego estándar: fue un Bad Beat y tu decisión era correcta",
        "Subir todas las manos para intimidar"
      ],
      "correctIndex": 1,
      "explanation": "Entrar en Tilt tras un Bad Beat convierte a un ganador en perdedor en minutos; tu decisión fue buena."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 25bb",
      "villain": "El rival 3-Betea y apuesta",
      "heroCards": [
        "Jc",
        "Jh"
      ],
      "boardCards": [
        "Td",
        "6s",
        "3c"
      ],
      "question": "Piensas: «Lo pongo exactamente en AK». ¿Qué error estás cometiendo según la lección?",
      "options": [
        "Ninguno, leer manos exactas es lo ideal",
        "Ignorar todas las parejas (AA, KK, QQ, 99) que también están en su rango real",
        "Pensar en rangos demasiado amplios"
      ],
      "correctIndex": 1,
      "explanation": "Encapricharte con una sola mano imaginaria te hace olvidar el resto del rango real del rival."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 150bb",
      "villain": "Revisión post-mano",
      "heroCards": [
        "Ah",
        "Qh"
      ],
      "boardCards": [
        "Qc",
        "8h",
        "3h",
        "Kd",
        "5s"
      ],
      "question": "Termina un bote grande. ¿Cuál es la única pregunta de revisión que propone el hábito corrector?",
      "options": [
        "«¿Gané o perdí fichas?»",
        "«Con la información disponible, ¿mi acción ganaba dinero contra el rango completo del rival?»",
        "«¿Qué carta exacta tenía el rival?»"
      ],
      "correctIndex": 1,
      "explanation": "La revisión se centra 100% en la decisión contra el rango completo, no en el resultado."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 60bb",
      "villain": "Pagaste un All-in con buen precio y perdiste",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "8s",
        "7c",
        "2s",
        "Kd",
        "4h"
      ],
      "question": "Pagaste un All-in en el Turn con proyecto y un precio que lo hacía rentable contra su rango, pero perdiste. ¿Cómo lo anotas?",
      "options": [
        "Como una victoria mental: la acción ganaba dinero a largo plazo",
        "Como un error grave",
        "Como mala suerte que justifica cambiar tu estrategia"
      ],
      "correctIndex": 0,
      "explanation": "Si la acción era rentable contra el rango completo, se anota como victoria mental aunque las fichas se fueran."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Mano siguiente a un Bad Beat",
      "heroCards": [
        "Jd",
        "3c"
      ],
      "boardCards": [],
      "question": "Justo después de un Bad Beat recibes J♦ 3♣ en MP y te apetece jugar «para recuperar». ¿Qué haces?",
      "options": [
        "Open Raise, hay que recuperar",
        "Fold, como siempre con esta mano",
        "Limp para ver el Flop barato"
      ],
      "correctIndex": 1,
      "explanation": "Jugar manos basura por enfado es el síntoma clásico del Tilt; J3o es Fold como siempre."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 200bb",
      "villain": "Pagaste All-in con 72o contra AA y ganaste",
      "heroCards": [
        "7c",
        "2d"
      ],
      "boardCards": [
        "7h",
        "2s",
        "Kc",
        "9d",
        "4c"
      ],
      "question": "Pagaste un All-in Preflop con 7♣ 2♦ (≈12% de equity) contra A♥ A♠ y ganaste con dobles. ¿Cómo evalúas la decisión?",
      "options": [
        "Fue +EV porque ganaste",
        "Fue -EV: ganaste por suerte, la decisión pierde a largo plazo",
        "Fue neutra"
      ],
      "correctIndex": 1,
      "explanation": "El resultado no define la calidad: pagar con ~12% de equity es una decisión perdedora a largo plazo."
    }
  ],
  "8.5": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 200bb",
      "villain": "All-in perdido con 80% de equity",
      "heroCards": [
        "Qs",
        "Qh"
      ],
      "boardCards": [
        "9c",
        "6d",
        "2h",
        "Jc",
        "Ad"
      ],
      "question": "Perdiste un All-in en el que entraste con un 80% de equity. ¿Cuál es la evaluación correcta?",
      "options": [
        "+EV: correcta, no cambies nada",
        "-EV: debiste foldear",
        "Neutra: depende del resultado"
      ],
      "correctIndex": 0,
      "explanation": "Entrar con 75–80% de equity es siempre +EV, independientemente del resultado."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "Rival con stack corto (5bb detrás)",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Th",
        "6c",
        "2h"
      ],
      "question": "Te piden pagar fuera de Pot Odds directas «por Implied Odds» contra un rival al que solo le quedan 5bb. ¿Qué haces?",
      "options": [
        "Pagar, las Implied Odds lo justifican",
        "Fold: no queda dinero detrás para compensar",
        "Subir para ganar más"
      ],
      "correctIndex": 1,
      "explanation": "Sin stack detrás no hay Implied Odds; si las Pot Odds directas no alcanzan, es Fold."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Rangos por posición",
      "heroCards": [
        "Ac",
        "9c"
      ],
      "boardCards": [],
      "question": "Según la síntesis, el rango de un jugador empieza ancho o estrecho según su posición. ¿Qué posición tiene normalmente el rango de apertura más estrecho?",
      "options": [
        "UTG",
        "BTN",
        "SB"
      ],
      "correctIndex": 0,
      "explanation": "Desde UTG quedan más rivales por hablar, por eso su rango de apertura es el más estrecho."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "Concepto +EV",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "3c"
      ],
      "question": "¿Qué define una decisión +EV?",
      "options": [
        "Que ganes esa mano concreta",
        "Que sea rentable en promedio a largo plazo",
        "Que el rival foldee"
      ],
      "correctIndex": 1,
      "explanation": "+EV es una decisión rentable en promedio; nunca confundas buena decisión con ganar una mano suelta."
    },
    {
      "type": "choice",
      "position": "BTN (120bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "UTG abre a 3bb, ambos con 120bb",
      "heroCards": [
        "8s",
        "8c"
      ],
      "boardCards": [],
      "question": "UTG abre a 3bb, ambos tenéis 120bb y tienes 8♠ 8♣ en el BTN. ¿Justifican las Implied Odds un Call buscando set?",
      "options": [
        "Sí: hay stacks profundos detrás (40 veces lo que pagas)",
        "No: las Implied Odds solo existen con stacks cortos",
        "No: nunca se paga a UTG"
      ],
      "correctIndex": 0,
      "explanation": "Con 120bb hay mucho más de 15–20 veces el pago detrás: Set Mining justificado."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 25bb",
      "villain": "El rival actúa calle a calle",
      "heroCards": [
        "Ad",
        "Td"
      ],
      "boardCards": [
        "Ah",
        "7s",
        "4d",
        "9c"
      ],
      "question": "¿Qué le ocurre al rango de un rival a medida que avanzan las calles?",
      "options": [
        "Se filtra y estrecha según sus acciones",
        "Se mantiene igual que Preflop",
        "Se vuelve más ancho"
      ],
      "correctIndex": 0,
      "explanation": "El rango empieza según la posición Preflop y se filtra en cada calle con cada acción."
    }
  ],
  "9.1": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "Showdown en el River",
      "heroCards": [
        "Ac",
        "2d"
      ],
      "boardCards": [
        "3h",
        "4s",
        "5d",
        "Kc",
        "9h"
      ],
      "question": "Tienes A♣ 2♦ y la mesa es 3♥ 4♠ 5♦ K♣ 9♥. ¿Qué mano tienes?",
      "options": [
        "Escalera al 5 (Wheel)",
        "Carta alta As",
        "Escalera al As"
      ],
      "correctIndex": 0,
      "explanation": "El As puede actuar como 1 para formar A-2-3-4-5, la escalera más baja (tope 5)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "Showdown en el River",
      "heroCards": [
        "Qs",
        "Kd"
      ],
      "boardCards": [
        "Ac",
        "2h",
        "3d",
        "8s",
        "9c"
      ],
      "question": "Tienes Q♠ K♦ y la mesa es A♣ 2♥ 3♦ 8♠ 9♣. Crees tener Q-K-A-2-3. ¿Qué tienes realmente?",
      "options": [
        "Escalera circular",
        "Carta alta As (A-K-Q-9-8)",
        "Pareja de Ases"
      ],
      "correctIndex": 1,
      "explanation": "Las escaleras «circulares» como Q-K-A-2-3 no existen: solo es Carta Alta As."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 50bb",
      "villain": "Rival muestra T♥ 5♥",
      "heroCards": [
        "Tc",
        "3d"
      ],
      "boardCards": [
        "6s",
        "7d",
        "8c",
        "9h",
        "2s"
      ],
      "question": "Tienes T♣ 3♦, el rival T♥ 5♥ y la mesa es 6♠ 7♦ 8♣ 9♥ 2♠. ¿Quién gana?",
      "options": [
        "Tú, por tener el trébol",
        "El rival, por los corazones",
        "Bote dividido: ambos tenéis escalera al 10"
      ],
      "correctIndex": 2,
      "explanation": "No hay jerarquía de palos: dos escaleras de igual altura dividen el bote (Split Pot)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 60bb",
      "villain": "Rival muestra T♦ 4♣",
      "heroCards": [
        "6c",
        "6h"
      ],
      "boardCards": [
        "Ad",
        "As",
        "9c",
        "9h",
        "3s"
      ],
      "question": "Tienes 6♣ 6♥ en A♦ A♠ 9♣ 9♥ 3♠ y el rival muestra T♦ 4♣. ¿Quién gana?",
      "options": [
        "Tú, con «triple pareja»",
        "El rival: A-A-9-9-T vence a tu A-A-9-9-6",
        "Bote dividido"
      ],
      "correctIndex": 1,
      "explanation": "No existe la triple pareja: solo caben 5 cartas y tus seises quedan como simple kicker 6, inferior al T."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 80bb",
      "villain": "Rival muestra 7♠ 7♥",
      "heroCards": [
        "8s",
        "8h"
      ],
      "boardCards": [
        "8c",
        "7d",
        "2s",
        "2h",
        "Kc"
      ],
      "question": "Tienes 8♠ 8♥, el rival 7♠ 7♥ y la mesa es 8♣ 7♦ 2♠ 2♥ K♣. ¿Quién gana?",
      "options": [
        "Tú: Full 8-8-8-2-2 vence a 7-7-7-2-2 porque manda el trío",
        "El rival por tener dos sietes",
        "Bote dividido, ambos tenéis Full"
      ],
      "correctIndex": 0,
      "explanation": "En Full House contra Full House manda siempre primero el valor del Trío."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 45bb",
      "villain": "Rival muestra Q♥ J♣",
      "heroCards": [
        "Kh",
        "5h"
      ],
      "boardCards": [
        "Ah",
        "9h",
        "6h",
        "3h",
        "2c"
      ],
      "question": "Tienes K♥ 5♥ en A♥ 9♥ 6♥ 3♥ 2♣. ¿Cuáles son exactamente las 5 cartas de tu color?",
      "options": [
        "A-K-9-6-5",
        "A-K-9-6-5-3",
        "A-K-9-6-3"
      ],
      "correctIndex": 0,
      "explanation": "En Color solo cuentan las 5 más altas del palo; la 6.ª carta (3♥) no vale nada."
    }
  ],
  "9.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "BB pasa en el River",
      "heroCards": [
        "4d",
        "4c"
      ],
      "boardCards": [
        "Ts",
        "Jd",
        "Qc",
        "Kh",
        "Ad"
      ],
      "question": "Tienes 4♦ 4♣ y la mesa es T♠ J♦ Q♣ K♥ A♦. ¿Cuál es tu mejor mano?",
      "options": [
        "Pareja de cuatros",
        "Escalera al As jugando la mesa",
        "Doble pareja"
      ],
      "correctIndex": 1,
      "explanation": "Las 5 comunitarias forman la mejor mano posible: «juegas la mesa» con la escalera al As."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "BB pasa en el River",
      "heroCards": [
        "7s",
        "3s"
      ],
      "boardCards": [
        "Ts",
        "Jd",
        "Qs",
        "Kh",
        "As"
      ],
      "question": "Mesa T♠ J♦ Q♠ K♥ A♠ y tienes 7♠ 3♠. La BB pasa y hablas último. ¿Qué haces?",
      "options": [
        "Check para dividir",
        "Apostar por valor: tu Color supera a la escalera de la mesa",
        "Fold"
      ],
      "correctIndex": 1,
      "explanation": "Con tres picas en la mesa puedes tener Color superior a la escalera comunitaria: busca valor IP."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "BB pasa en el River",
      "heroCards": [
        "9c",
        "8d"
      ],
      "boardCards": [
        "Tc",
        "Jd",
        "Qc",
        "Kh",
        "Ad"
      ],
      "question": "Mesa T♣ J♦ Q♣ K♥ A♦ (solo dos tréboles), tienes 9♣ 8♦ y la BB pasa. ¿Qué haces En Posición?",
      "options": [
        "Apostar fuerte, tienes escalera",
        "Check: cierras el empate gratis sin arriesgar una subida",
        "Subir all-in"
      ],
      "correctIndex": 1,
      "explanation": "Ninguna carta mejora la escalera al As y no hay color posible; IP cierras el Split Pot gratis."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BTN con A♥ A♣",
      "heroCards": [
        "7s",
        "6s"
      ],
      "boardCards": [
        "7d",
        "6c",
        "Ks"
      ],
      "question": "Defiendes la BB con 7♠ 6♠ y el Flop es 7♦ 6♣ K♠ contra la overpair A♥ A♣ del BTN. ¿Quién va ganando en el Flop?",
      "options": [
        "Tú, con Doble Pareja",
        "El BTN con Ases",
        "Empate"
      ],
      "correctIndex": 0,
      "explanation": "En el Flop tus dobles 7-7-6-6 superan a la pareja de Ases."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "BTN con A♥ A♣",
      "heroCards": [
        "7s",
        "6s"
      ],
      "boardCards": [
        "7d",
        "6c",
        "Ks",
        "Kd"
      ],
      "question": "Cae el K♦ en el Turn (mesa 7♦ 6♣ K♠ K♦). ¿Qué mano tienes ahora con 7♠ 6♠?",
      "options": [
        "Full House",
        "K-K-7-7-6: tus dobles quedaron falsificadas",
        "Trío de sietes"
      ],
      "correctIndex": 1,
      "explanation": "La mesa se dobló con Reyes: ahora tienes K-K-7-7-6 y los Ases del rival hacen A-A-K-K-7."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "El BTN apuesta fuerte en el Turn",
      "heroCards": [
        "7c",
        "6h"
      ],
      "boardCards": [
        "7h",
        "6d",
        "Kc",
        "Ks"
      ],
      "question": "Con 7♣ 6♥ en 7♥ 6♦ K♣ K♠ juegas Fuera de Posición y el BTN apuesta fuerte. ¿Qué actitud recomienda la lección?",
      "options": [
        "Frenar: la mesa doblada falsificó tus dobles parejas pequeñas",
        "Check-Raise all-in, sigues con dobles",
        "Donk Bet en el River"
      ],
      "correctIndex": 0,
      "explanation": "OOP debes frenar cuando la mesa falsifica tus parejas pequeñas: cualquier overpair ya te supera."
    }
  ],
  "9.3": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 50bb",
      "villain": "El rival sube fuerte en el River",
      "heroCards": [
        "7c",
        "6d"
      ],
      "boardCards": [
        "8s",
        "9h",
        "Td",
        "Jc",
        "2s"
      ],
      "question": "Tienes 7♣ 6♦ en 8♠ 9♥ T♦ J♣ 2♠ y el rival hace una subida enorme. ¿Qué mano rival te gana?",
      "options": [
        "Cualquier Q: escalera a la Dama",
        "Solo AA",
        "Nadie, tienes las Nuts"
      ],
      "correctIndex": 0,
      "explanation": "Estás en el «extremo tonto» (Idiot End): tu escalera al J pierde contra cualquier Q."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "El rival apuesta en el River",
      "heroCards": [
        "3h",
        "9s"
      ],
      "boardCards": [
        "Kh",
        "Jh",
        "8h",
        "4h",
        "2c"
      ],
      "question": "Tienes 3♥ 9♠ en K♥ J♥ 8♥ 4♥ 2♣. ¿Contra qué pierdes?",
      "options": [
        "Contra cualquier corazón del 5♥ al A♥",
        "Solo contra el A♥",
        "Contra nada, tienes color"
      ],
      "correctIndex": 0,
      "explanation": "Un color bajo con el 4.º corazón en mesa pierde contra cualquier corazón más alto."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 60bb",
      "villain": "El rival muestra Q-x",
      "heroCards": [
        "9h",
        "7s"
      ],
      "boardCards": [
        "Qs",
        "Qd",
        "9c",
        "2h",
        "2d"
      ],
      "question": "Tienes 9♥ 7♠ en Q♠ Q♦ 9♣ 2♥ 2♦. ¿Qué mano tienes y contra qué pierdes?",
      "options": [
        "Full 9-9-9-Q-Q; pierdes contra cualquier Q-x (Full Q-Q-Q-2-2)",
        "Full Q-Q-Q-9-9; no pierdes contra nada",
        "Doble pareja Q-Q-9-9"
      ],
      "correctIndex": 0,
      "explanation": "Con 9 haces 999-QQ, pero cualquier Q-x forma QQQ-22: manda el trío."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "El rival apuesta en el River",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4d",
        "2s",
        "7c"
      ],
      "question": "Tienes K♦ K♣ (Set) en K♠ 9♠ 4♦ 2♠ 7♣. ¿Cuál es la Nuts de este tablero?",
      "options": [
        "Tu trío de Reyes",
        "Color con el A♠ y otra pica",
        "Escalera al 9"
      ],
      "correctIndex": 1,
      "explanation": "Con tres picas en mesa y sin pareja, la Nuts es el color al As: tu set está varios escalones por debajo."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 25bb",
      "villain": "BB pasa en el Turn",
      "heroCards": [
        "Ac",
        "Ad"
      ],
      "boardCards": [
        "Qh",
        "8h",
        "3c",
        "5h"
      ],
      "question": "Tenías A♣ A♦ fuerte en Q♥ 8♥ 3♣ y el Turn trae el 5♥ (tercer corazón). ¿A qué modo debes pasar?",
      "options": [
        "Modo «extraer valor» al máximo",
        "Modo «control de bote o Fold»",
        "Modo All-in"
      ],
      "correctIndex": 1,
      "explanation": "Si el Turn habilita Colores mayores, pasas de extraer valor a control de bote o Fold."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 70bb",
      "villain": "El rival sube en el River",
      "heroCards": [
        "Kd",
        "9h"
      ],
      "boardCards": [
        "9c",
        "9d",
        "6s",
        "3h",
        "Kc"
      ],
      "question": "Tienes K♦ 9♥ en 9♣ 9♦ 6♠ 3♥ K♣ (Full 9-9-9-K-K). ¿Qué mano(s) te gana(n)?",
      "options": [
        "Solo K♥ K♠ (Full K-K-K-9-9)",
        "Cualquier 6-6 o 3-3",
        "Cualquier As"
      ],
      "correctIndex": 0,
      "explanation": "El póker de nueves es imposible (tienes el 9♥); solo KK hace un trío mayor. 66 o 33 hacen fulls menores."
    }
  ],
  "9.4": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "El rival hace una subida grande en el River",
      "heroCards": [
        "Js",
        "Jh"
      ],
      "boardCards": [
        "Kc",
        "9c",
        "6c",
        "2c",
        "Jd"
      ],
      "question": "Tienes J♠ J♥ (trío) en K♣ 9♣ 6♣ 2♣ J♦ y el rival sube fuerte. ¿Qué haces?",
      "options": [
        "Fold: con 4 cartas del mismo palo los tríos pierden casi todo su valor",
        "All-in, el trío es muy fuerte",
        "Subir de nuevo"
      ],
      "correctIndex": 0,
      "explanation": "En mesas 4-Flush los tríos y dobles parejas pierden casi todo su valor frente a cualquier trébol."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 35bb",
      "villain": "El rival apuesta en el River",
      "heroCards": [
        "Ad",
        "4c"
      ],
      "boardCards": [
        "Qd",
        "8d",
        "5d",
        "2d",
        "Ts"
      ],
      "question": "Tienes A♦ 4♣ en Q♦ 8♦ 5♦ 2♦ T♠. ¿Qué tienes?",
      "options": [
        "Nut Flush: el color máximo que domina el tablero",
        "Solo carta alta As",
        "Un color mediocre"
      ],
      "correctIndex": 0,
      "explanation": "Con 4 diamantes en mesa, el A♦ te da el Nut Flush."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 50bb",
      "villain": "El rival muestra A♥ K♥",
      "heroCards": [
        "9c",
        "9d"
      ],
      "boardCards": [
        "Js",
        "Jd",
        "Jc",
        "8h",
        "4s"
      ],
      "question": "Tienes 9♣ 9♦ en J♠ J♦ J♣ 8♥ 4♠ y el rival muestra A♥ K♥. ¿Quién gana?",
      "options": [
        "Tú, con Full J-J-J-9-9",
        "El rival, con J-J-J-A-K",
        "Bote dividido"
      ],
      "correctIndex": 0,
      "explanation": "En mesa triplicada, cualquier pareja en mano por encima del 8 forma Full y supera a AK."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 45bb",
      "villain": "Mesa triplicada en el River",
      "heroCards": [
        "6d",
        "5d"
      ],
      "boardCards": [
        "Qs",
        "Qd",
        "Qc",
        "6h",
        "3s"
      ],
      "question": "Tienes 6♦ 5♦ en Q♠ Q♦ Q♣ 6♥ 3♠ (Full Q-Q-Q-6-6). ¿Qué es cierto?",
      "options": [
        "Ganas a A-K, pero pierdes contra parejas 77–KK, AA y cualquier Q-x",
        "Tienes las Nuts",
        "Pierdes contra cualquier As"
      ],
      "correctIndex": 0,
      "explanation": "Las parejas mayores hacen Fulls superiores y el último Q forma Póker; A-K solo juega Q-Q-Q-A-K."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "El rival hace una subida enorme",
      "heroCards": [
        "Td",
        "2c"
      ],
      "boardCards": [
        "5c",
        "6d",
        "7h",
        "8s",
        "9c"
      ],
      "question": "En una mesa 5♣ 6♦ 7♥ 8♠ 9♣ (escalera comunitaria) el rival hace una subida enorme. ¿Cómo se suele polarizar su rango?",
      "options": [
        "Entre un T-x (o J-T para las Nuts) y un farol atrevido",
        "Siempre tiene color",
        "Siempre está jugando la mesa"
      ],
      "correctIndex": 0,
      "explanation": "Una subida enorme en escalera en mesa se polariza entre quien mejora la escalera y un farol."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "Recreacional pasivo sube fuerte en el River",
      "heroCards": [
        "Kh",
        "9s"
      ],
      "boardCards": [
        "Kd",
        "9d",
        "4d",
        "2d",
        "7c"
      ],
      "question": "Tienes K♥ 9♠ (dobles parejas) en K♦ 9♦ 4♦ 2♦ 7♣ y un recreacional pasivo que casi nunca farolea sube fuerte. ¿Qué haces?",
      "options": [
        "Fold: casi siempre conectó el Color",
        "Pagar, las dobles parejas son fuertes",
        "Resubir all-in"
      ],
      "correctIndex": 0,
      "explanation": "Contra pasivos, una subida grande en mesa 4-Flush significa casi siempre color: foldear tu mano segunda es ganancia."
    }
  ],
  "9.5": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "Showdown en el River",
      "heroCards": [
        "4h",
        "4d"
      ],
      "boardCards": [
        "Ks",
        "Kd",
        "9c",
        "9h",
        "Ac"
      ],
      "question": "Tienes 4♥ 4♦ en K♠ K♦ 9♣ 9♥ A♣. ¿Cuáles son tus 5 mejores cartas?",
      "options": [
        "K-K-9-9-A: tus cuatros no entran",
        "K-K-9-9-4-4",
        "K-K-4-4-A"
      ],
      "correctIndex": 0,
      "explanation": "Exactamente 5 cartas: la mesa sola ya juega K-K-9-9-A; tus cuatros quedan falsificados."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 70bb",
      "villain": "Rival muestra 8♥ 8♠",
      "heroCards": [
        "5d",
        "5c"
      ],
      "boardCards": [
        "Tc",
        "Td",
        "5s",
        "3h",
        "8c"
      ],
      "question": "Tienes 5♦ 5♣, el rival 8♥ 8♠ y la mesa es T♣ T♦ 5♠ 3♥ 8♣. ¿Quién gana?",
      "options": [
        "Tú, porque tu pareja de dieces es igual",
        "El rival: Full 8-8-8-T-T vence a 5-5-5-T-T",
        "Bote dividido"
      ],
      "correctIndex": 1,
      "explanation": "Escribe primero el trío de cada uno: el trío mayor gana sin mirar la pareja acompañante."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "Rival muestra 6♥ 7♦",
      "heroCards": [
        "Ad",
        "2s"
      ],
      "boardCards": [
        "3c",
        "4d",
        "5h",
        "9s",
        "Kc"
      ],
      "question": "Tienes A♦ 2♠ (Wheel), el rival 6♥ 7♦ y la mesa es 3♣ 4♦ 5♥ 9♠ K♣. ¿Quién gana?",
      "options": [
        "Tú, el As es la carta más alta",
        "El rival: su escalera al 7 supera a tu Wheel (tope 5)",
        "Bote dividido"
      ],
      "correctIndex": 1,
      "explanation": "En la Wheel A-2-3-4-5 el tope es el 5: es la escalera más baja."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 50bb",
      "villain": "Rival muestra T♥ 9♥",
      "heroCards": [
        "Tc",
        "2d"
      ],
      "boardCards": [
        "Ad",
        "Ks",
        "Qc",
        "Jh",
        "3s"
      ],
      "question": "Tienes T♣ 2♦, el rival T♥ 9♥ y la mesa es A♦ K♠ Q♣ J♥ 3♠. ¿Cuál es el resultado?",
      "options": [
        "Ganas tú por el trébol",
        "Gana el rival por el 9",
        "Split Pot: ambos tenéis A-K-Q-J-T"
      ],
      "correctIndex": 2,
      "explanation": "Empates exactos de 5 alturas dividen el bote; ni el palo ni el 9 cuentan."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 35bb",
      "villain": "Rival muestra K♣ 2♣",
      "heroCards": [
        "3s",
        "3d"
      ],
      "boardCards": [
        "Qh",
        "Qc",
        "7s",
        "7d",
        "Ah"
      ],
      "question": "Tienes 3♠ 3♦, el rival K♣ 2♣ y la mesa es Q♥ Q♣ 7♠ 7♦ A♥. ¿Quién gana?",
      "options": [
        "Tú, con tres parejas",
        "El rival, por el Rey",
        "Split Pot: ambos jugáis Q-Q-7-7-A"
      ],
      "correctIndex": 2,
      "explanation": "Ni triple pareja ni kicker del Rey: las 5 mejores cartas de ambos son Q-Q-7-7-A de la mesa."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 60bb",
      "villain": "Rival muestra 4♠ 4♥",
      "heroCards": [
        "Ks",
        "9c"
      ],
      "boardCards": [
        "9d",
        "9h",
        "Kd",
        "4c",
        "2s"
      ],
      "question": "Tienes K♠ 9♣, el rival 4♠ 4♥ y la mesa es 9♦ 9♥ K♦ 4♣ 2♠. El rival dice: «Tengo full». ¿Quién gana?",
      "options": [
        "Tú: Full 9-9-9-K-K supera a 4-4-4-9-9",
        "El rival, porque completó con su pareja en mano",
        "Bote dividido"
      ],
      "correctIndex": 0,
      "explanation": "Ambos tenéis Full; manda el trío: nueves contra cuatros."
    }
  ],
  "10.1": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "UTG, BTN y SB igualan 1bb",
      "heroCards": [
        "9d",
        "4c"
      ],
      "boardCards": [],
      "question": "En Preflop UTG, BTN y SB igualan 1bb sin subir. ¿Qué opciones tienes en la BB?",
      "options": [
        "Ninguna, la ronda ya terminó",
        "Tu «Opción»: Check para ver el Flop o Raise",
        "Solo Call o Fold"
      ],
      "correctIndex": 1,
      "explanation": "La BB conserva su Opción final: puede pasar o subir si nadie subió por encima de 1bb."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "Jugador A sube a 3bb",
      "heroCards": [
        "Ah",
        "Kc"
      ],
      "boardCards": [],
      "question": "La BB es 1bb y el Jugador A sube a 3bb. ¿Cuál es la resubida mínima legal?",
      "options": [
        "6bb",
        "5bb",
        "4bb"
      ],
      "correctIndex": 1,
      "explanation": "El incremento fue +2bb; la resubida mínima es 3bb + 2bb = 5bb (no el doble del total)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [],
      "question": "La BB es 1bb y el CO abre a 2.5bb. ¿Cuál es la resubida mínima legal para ti?",
      "options": [
        "5bb",
        "4bb",
        "3.5bb"
      ],
      "correctIndex": 1,
      "explanation": "Incremento de +1.5bb: 2.5bb + 1.5bb = 4bb."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Pagaste la apertura del BTN",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "8d",
        "5c",
        "2h"
      ],
      "question": "Pagaste en la BB la apertura del BTN y en el Flop sales apostando tú primero. ¿Cómo se llama esa acción?",
      "options": [
        "C-Bet",
        "Donk Bet",
        "Check-Raise"
      ],
      "correctIndex": 1,
      "explanation": "Apostar OOP de cara al agresor Preflop, sin pasar primero, es una Donk Bet."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "El BTN hace C-Bet",
      "heroCards": [
        "Kc",
        "7c"
      ],
      "boardCards": [
        "Kh",
        "7d",
        "3s"
      ],
      "question": "En la BB pasas, el BTN hace C-Bet y tú le subes. ¿Cómo se llama tu jugada?",
      "options": [
        "Check-Raise",
        "Donk Bet",
        "Min-Raise Preflop"
      ],
      "correctIndex": 0,
      "explanation": "Pasar primero y subir tras la apuesta del agresor es un Check-Raise."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "El rival también podría tener un 8",
      "heroCards": [
        "Ad",
        "8c"
      ],
      "boardCards": [
        "8s",
        "8h",
        "3c"
      ],
      "question": "Tienes A♦ 8♣ en 8♠ 8♥ 3♣. ¿Qué tipo de trío tienes y qué importa?",
      "options": [
        "Set: oculto y sin problema de kicker",
        "Trips: la pareja está en la mesa y el kicker decide contra K8 o 98",
        "Full House"
      ],
      "correctIndex": 1,
      "explanation": "Trips usa la pareja de la mesa: otro jugador puede tener un 8 y el kicker decide el bote."
    }
  ],
  "10.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Recreacional en BB hace Donk de 1bb",
      "heroCards": [
        "Ad",
        "Ks"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3h"
      ],
      "question": "Abriste en BTN, pagó la BB y en K♦ 8♣ 3♥ el recreacional sale con una Donk Bet de 1bb. Tienes A♦ K♠. ¿Qué haces?",
      "options": [
        "Fold, la Donk Bet indica fuerza",
        "Subir por valor como si hubiera hecho Check",
        "Solo Call para no asustarlo"
      ],
      "correctIndex": 1,
      "explanation": "Una Donk mínima suele ser una pareja floja o un proyecto débil comprando precio: IP subes por valor."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "Kc"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "4h"
      ],
      "question": "Tienes A♥ K♣ (TPTK) en K♦ 9♠ 4♥ En Posición. ¿Qué plan recomienda la lección?",
      "options": [
        "Apostar cómodamente tres calles cobrando a KQ, KJ y KT",
        "Check para inducir",
        "Apostar una sola calle y rendirte"
      ],
      "correctIndex": 0,
      "explanation": "Con TPTK IP puedes apostar tres calles cobrando a Reyes con peor kicker."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Defiendes BB contra el BTN",
      "heroCards": [
        "Qc",
        "Jd"
      ],
      "boardCards": [
        "Ts",
        "6h",
        "2c"
      ],
      "question": "Defendiste la BB contra el BTN. ¿Cuál es la regla técnica base en el Flop?",
      "options": [
        "Hacer Check con casi el 100% de tus manos hacia el agresor",
        "Donkear con todas tus parejas",
        "Apostar siempre de farol"
      ],
      "correctIndex": 0,
      "explanation": "OOP se pasa con casi todo el rango hacia el agresor Preflop."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Defiendes BB contra el BTN",
      "heroCards": [
        "9c",
        "5c"
      ],
      "boardCards": [
        "9h",
        "5s",
        "2d"
      ],
      "question": "Ligas dobles parejas con 9♣ 5♣ en 9♥ 5♠ 2♦. ¿Por qué no salir con Donk Bet?",
      "options": [
        "Porque delatas fuerza y el BTN foldea todos sus faroles",
        "Porque está prohibido por reglamento",
        "Porque las dobles parejas no tienen valor"
      ],
      "correctIndex": 0,
      "explanation": "Al donkear delatas fuerza; pasando dejas que el BTN haga C-Bet con todo su rango."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 9.5bb",
      "villain": "El BTN hace C-Bet",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Th",
        "7h",
        "2c"
      ],
      "question": "Con 9♥ 8♥ (escalera abierta + proyecto de color) en T♥ 7♥ 2♣ pasas y el BTN hace C-Bet. ¿Qué jugada encaja?",
      "options": [
        "Fold, solo es un proyecto",
        "Check-Raise como semifarol con uno de tus mejores proyectos",
        "Call mínimo siempre"
      ],
      "correctIndex": 1,
      "explanation": "El Check-Raise se ejecuta con manos muy fuertes y también con los mejores proyectos como semifarol."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 9.5bb",
      "villain": "El BTN hace C-Bet",
      "heroCards": [
        "6s",
        "6d"
      ],
      "boardCards": [
        "Kc",
        "6h",
        "2d"
      ],
      "question": "Con 6♠ 6♦ (Set) en K♣ 6♥ 2♦ hiciste Check y el BTN apuesta. ¿Qué haces?",
      "options": [
        "Check-Raise por valor",
        "Fold",
        "Call y foldear el Turn"
      ],
      "correctIndex": 0,
      "explanation": "Tras pasar, el Check-Raise con manos muy fuertes cobra a todo el rango de C-Bet del BTN."
    }
  ],
  "10.3": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "El rival apuesta 4bb",
      "heroCards": [
        "Js",
        "Jd"
      ],
      "boardCards": [
        "Jc",
        "8s",
        "3d"
      ],
      "question": "Tienes un Set de jotas, el rival apuesta 4bb en un bote grande y subes solo a 8bb. ¿Cuál es el problema?",
      "options": [
        "Regalas Pot Odds buenísimas al rival",
        "Ninguno, el Min-Raise maximiza el valor",
        "Es ilegal"
      ],
      "correctIndex": 0,
      "explanation": "Hacer Min-Raises postflop con manos fuertes regala precio barato a los proyectos y no cobra de verdad."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 40bb",
      "villain": "Un rival serio te resube fuerte",
      "heroCards": [
        "Qs",
        "5s"
      ],
      "boardCards": [
        "Qd",
        "Qc",
        "9h"
      ],
      "question": "Tienes Q♠ 5♠ en Q♦ Q♣ 9♥ y un rival serio te resube fuerte. ¿Qué haces?",
      "options": [
        "All-in, tienes trío",
        "Fold: su rango de valor (AQ, KQ, Q9, 99) te aplasta",
        "Min-raise de vuelta"
      ],
      "correctIndex": 1,
      "explanation": "Trips con mal kicker frente a una resubida fuerte de un rival serio está aplastado por mejores Q y fulls."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 100bb",
      "villain": "El rival muestra A♦ 3♣",
      "heroCards": [
        "6h",
        "5h"
      ],
      "boardCards": [
        "Ks",
        "Kd",
        "7c",
        "7h",
        "2s"
      ],
      "question": "Pagas un All-in con 6♥ 5♥ en K♠ K♦ 7♣ 7♥ 2♠ y el rival muestra A♦ 3♣. ¿Qué pasa?",
      "options": [
        "Ganas con dobles parejas",
        "Pierdes: él juega K-K-7-7-A y tú K-K-7-7-6",
        "Bote dividido"
      ],
      "correctIndex": 1,
      "explanation": "En dobles parejas compartidas la 5.ª carta decide: hasta un A-3 carta alta te gana."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 15bb",
      "villain": "El rival apuesta 5bb",
      "heroCards": [
        "Ah",
        "As"
      ],
      "boardCards": [
        "Ac",
        "9d",
        "4s"
      ],
      "question": "El rival apuesta 5bb y quieres subir con tu Set de Ases. ¿Qué tamaño recomienda la lección?",
      "options": [
        "10bb (el mínimo)",
        "Entre 15bb y 17.5bb (3–3.5×)",
        "6bb"
      ],
      "correctIndex": 1,
      "explanation": "En vez del mínimo legal, sube entre 3× y 3.5× la apuesta rival para cobrar de verdad."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "9c",
        "9d"
      ],
      "boardCards": [
        "9h",
        "5s",
        "2c"
      ],
      "question": "Tienes 9♣ 9♦ en 9♥ 5♠ 2♣. Según la distinción Set vs Trips, ¿qué plan sigues?",
      "options": [
        "Construir un bote grande: es un Set",
        "Control de bote con Check/Call",
        "Fold ante cualquier apuesta"
      ],
      "correctIndex": 0,
      "explanation": "Con un Set (pareja en mano) buscas construir un bote grande."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "El rival apuesta",
      "heroCards": [
        "Td",
        "4d"
      ],
      "boardCards": [
        "Ts",
        "Tc",
        "6h"
      ],
      "question": "Tienes T♦ 4♦ en T♠ T♣ 6♥ (Trips con mal kicker). ¿Cómo manejas el bote?",
      "options": [
        "Inflarlo sin freno: tienes trío",
        "Controlarlo con Check/Call",
        "Foldear de inmediato"
      ],
      "correctIndex": 1,
      "explanation": "Con Trips de mal kicker controlas el tamaño del bote en vez de inflarlo."
    }
  ],
  "10.4": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "La BB apuesta pequeño una sola vez",
      "heroCards": [
        "Ks",
        "9s"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "2h"
      ],
      "question": "Tienes K♠ 9♠ en K♣ 7♦ 2♥ en un bote pequeño con una sola apuesta postflop. ¿Cómo valoras tu Top Pair con kicker medio?",
      "options": [
        "Gana muchísimas veces al showdown si mantienes el bote controlado",
        "Es un Fold seguro",
        "Debes ir all-in ya"
      ],
      "correctIndex": 0,
      "explanation": "En botes pequeños, una Top Pair con kicker medio gana a menudo si controlas el bote."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 150bb",
      "villain": "El rival hizo Check-Raise y apostó 2 calles más",
      "heroCards": [
        "Kh",
        "6h"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s",
        "Jc",
        "8h"
      ],
      "question": "Con K♥ 6♥ (Top Pair kicker débil) el bote es enorme tras un Check-Raise y apuestas grandes, y la mesa se emparejó. ¿En qué se ha convertido tu mano?",
      "options": [
        "En un simple bluff-catcher (cazafaroles)",
        "En la Nuts",
        "En una mano de valor para resubir"
      ],
      "correctIndex": 0,
      "explanation": "Conforme el bote crece, un kicker débil se vuelve un bluff-catcher, sobre todo con la mesa emparejada."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "La BB hace Donk de 1bb",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "9c",
        "3h"
      ],
      "question": "La BB hace una Donk Bet mínima de 1bb en un bote de 10bb y tienes Q♥ J♥ (escalera abierta + color). ¿Qué haces?",
      "options": [
        "Fold por miedo",
        "Tratarla casi como un Check: pagar con excelentes Pot Odds o subir",
        "Fold, la Donk indica Set"
      ],
      "correctIndex": 1,
      "explanation": "Una Donk mínima se trata casi como un Check: no foldees manos con buena equidad."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "La BB hace Check-Raise",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c"
      ],
      "question": "Haces C-Bet en K♠ 7♦ 2♣ y la BB hace Check-Raise. ¿Qué suele representar en este Flop seco?",
      "options": [
        "Polarización extrema: sets como 77/22 o faroles puros",
        "Proyectos de color",
        "Siempre un Rey con mal kicker"
      ],
      "correctIndex": 0,
      "explanation": "En boards secos hay pocos proyectos naturales: el Check-Raise se polariza entre sets y faroles."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 8.5bb",
      "villain": "Jugador corto va All-in por 4bb",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [],
      "question": "Abriste a 3bb y un jugador corto va All-in por 4bb (incremento de solo +1bb). Nadie más sube. ¿Qué puedes hacer cuando vuelve tu turno?",
      "options": [
        "Solo Call o Fold",
        "Resubir a cualquier cantidad",
        "Resubir solo al doble"
      ],
      "correctIndex": 0,
      "explanation": "Un All-in por debajo del Min-Raise no reabre la acción: solo puedes pagar o foldear."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 11bb",
      "villain": "Donk de 1bb en bote de 10bb",
      "heroCards": [
        "8d",
        "7d"
      ],
      "boardCards": [
        "9d",
        "6s",
        "2d"
      ],
      "question": "La BB hace Donk de 1bb en un bote de 10bb. ¿Qué Pot Odds (en %) recibes si pagas?",
      "correctPercent": 8,
      "tolerance": 2,
      "explanation": "Pagas 1bb para un bote final de 12bb: 1 ÷ 12 ≈ 8%. Precio excelente que no debes desperdiciar."
    }
  ],
  "10.5": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "UTG sube a 4bb",
      "heroCards": [
        "Kd",
        "Ks"
      ],
      "boardCards": [],
      "question": "La BB es 1bb y UTG sube a 4bb. ¿Cuál es la resubida mínima legal?",
      "options": [
        "8bb",
        "7bb",
        "5bb"
      ],
      "correctIndex": 1,
      "explanation": "Incremento: 4bb − 1bb = +3bb; resubida mínima = 4bb + 3bb = 7bb."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 41bb",
      "villain": "El rival apuesta 6bb y otro sube a 15bb",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Ac",
        "8s",
        "4h"
      ],
      "question": "En el Flop un rival apuesta 6bb y otro sube a 15bb. ¿Cuál es la resubida mínima legal para ti?",
      "options": [
        "30bb",
        "24bb",
        "21bb"
      ],
      "correctIndex": 1,
      "explanation": "Incremento: 15 − 6 = +9bb; resubida mínima = 15bb + 9bb = 24bb."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "UTG, CO y SB igualan 1bb",
      "heroCards": [
        "Jc",
        "6d"
      ],
      "boardCards": [],
      "question": "En Preflop UTG, CO y SB igualan 1bb sin subir. ¿Quién habla último?",
      "options": [
        "La SB",
        "La BB, que puede pasar o subir",
        "UTG"
      ],
      "correctIndex": 1,
      "explanation": "Opción de BB: si nadie subió por encima de 1bb, la Ciega Grande habla última."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 18.5bb",
      "villain": "Secuencia de acción en el Flop",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Qs",
        "9d",
        "4c"
      ],
      "question": "Secuencia en el Flop: la BB pasa, el BTN apuesta 3bb y la BB sube a 10bb. ¿Cómo se llama la acción de la BB?",
      "options": [
        "Donk Bet",
        "Check-Raise",
        "Min-Raise"
      ],
      "correctIndex": 1,
      "explanation": "Pasar OOP y subir tras la apuesta del agresor es un Check-Raise."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "Revisión de kickers",
      "heroCards": [
        "7c",
        "7d"
      ],
      "boardCards": [
        "7s",
        "Kh",
        "2d"
      ],
      "question": "¿En cuál de estas situaciones el kicker es irrelevante?",
      "options": [
        "Con un Set, como 7♣ 7♦ en 7♠ K♥ 2♦",
        "Con Trips, como A7 en 7-7-2",
        "En Doble Pareja compartida de la mesa"
      ],
      "correctIndex": 0,
      "explanation": "El kicker es vital en pareja única, doble pareja compartida y Trips, pero irrelevante en un Set."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 60bb",
      "villain": "El rival muestra K♠ J♠",
      "heroCards": [
        "Ah",
        "5d"
      ],
      "boardCards": [
        "Qc",
        "Qh",
        "8d",
        "8s",
        "3c"
      ],
      "question": "Tienes A♥ 5♦, el rival K♠ J♠ y la mesa es Q♣ Q♥ 8♦ 8♠ 3♣. ¿Quién gana?",
      "options": [
        "Tú: Q-Q-8-8-A vence a Q-Q-8-8-K",
        "El rival, con dos cartas altas",
        "Bote dividido"
      ],
      "correctIndex": 0,
      "explanation": "En Doble Pareja compartida decide la 5.ª carta: tu As supera al Rey."
    }
  ],
  "11.1": [
    {
      "type": "choice",
      "position": "6-MAX POSTFLOP",
      "pot": "BOTE: 6bb",
      "villain": "Orden de acción en Flop",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Qc",
        "8h",
        "3s"
      ],
      "question": "En una mesa 6-Max ya en el Flop, ¿cuál es el orden fijo en que actúan los asientos activos?",
      "options": [
        "SB → BB → UTG → MP → CO → BTN",
        "UTG → MP → CO → BTN → SB → BB",
        "BB → SB → UTG → MP → CO → BTN",
        "BTN → CO → MP → UTG → BB → SB"
      ],
      "correctIndex": 0,
      "explanation": "Postflop el orden cambia respecto al preflop y es siempre fijo: SB → BB → UTG → MP → CO → BTN, dando al Botón la última palabra en las tres calles."
    },
    {
      "type": "choice",
      "position": "UTG (6-MAX)",
      "pot": "1.5bb",
      "villain": "5 rivales detrás",
      "heroCards": [
        "Kc",
        "Js"
      ],
      "boardCards": [],
      "question": "En la ronda Preflop de una mesa 6-Max, ¿qué asiento habla primero y cuántos jugadores quedan por actuar detrás?",
      "options": [
        "SB habla primero con 4 rivales detrás",
        "UTG habla primero con 5 rivales detrás",
        "MP habla primero con 4 rivales detrás",
        "UTG habla primero con 3 rivales detrás"
      ],
      "correctIndex": 1,
      "explanation": "Preflop abre la acción UTG (Lojack) con 5 jugadores aún por hablar detrás, mientras BB cierra la acción si no hay nuevas subidas."
    },
    {
      "type": "choice",
      "position": "BTN vs SB",
      "pot": "BOTE: 7bb",
      "villain": "Misma mano, distinto asiento",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Jh",
        "7c",
        "2s"
      ],
      "question": "¿Qué mide exactamente la Realización de Equidad (EQR) explicada en la lección?",
      "options": [
        "El porcentaje de veces que ligas Top Pair en el Flop",
        "La cantidad de ciegas que inviertes preflop en cada órbita",
        "Qué fracción de tu equidad teórica conviertes realmente en fichas al final de la mano",
        "La probabilidad matemática de ganar un all-in preflop"
      ],
      "correctIndex": 2,
      "explanation": "La EQR mide qué porción de tu equidad bruta transformas de verdad en ganancia: IP sobre-realizas (105%–125%) y OOP sub-realizas (70%–85%)."
    },
    {
      "type": "slider",
      "position": "BTN (IP)",
      "pot": "BOTE: 8bb",
      "villain": "Ventaja posicional IP",
      "heroCards": [
        "Ah",
        "Ts"
      ],
      "boardCards": [
        "Kc",
        "Td",
        "4s"
      ],
      "question": "Según la teoría de la Unidad 11.1, jugando En Posición (IP) sueles sobre-realizar equidad entre 105% y 125%. ¿Qué EQR medio aproximado corresponde a un jugador Fuera de Posición (OOP)?",
      "correctPercent": 78,
      "tolerance": 8,
      "explanation": "Fuera de Posición (OOP) sub-realizas equidad en torno al 70%–85% porque actúas a ciegas y las apuestas rivales te expulsan con equidad viva."
    },
    {
      "type": "choice",
      "position": "BTN (IP)",
      "pot": "BOTE: 9bb",
      "villain": "BB pasa en Flop y Turn",
      "heroCards": [
        "Qc",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "Jh",
        "5s",
        "2d"
      ],
      "question": "¿Cuál de estas acciones exclusivas de jugar En Posición (IP) explica directamente la sobre-realización de equidad?",
      "options": [
        "Tener garantizado cerrar la acción preflop ante cualquier 3-Bet",
        "Recibir cartas estadísticamente más altas que las ciegas",
        "Poder subir el doble de fichas que un jugador OOP",
        "Poder hacer check-back para congelar el bote y ver la siguiente carta gratis"
      ],
      "correctIndex": 3,
      "explanation": "Al hablar último IP puedes hacer check-back en Flop o Turn para cobrar cartas gratis y además extraer valor fino en River tras observar el check rival."
    },
    {
      "type": "choice",
      "position": "SB (OOP)",
      "pot": "BOTE: 10bb",
      "villain": "BTN apuesta 6bb en Turn",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "4s",
        "Ks"
      ],
      "question": "Tienes KQo en SB frente a tener exactamente KQo en BTN. ¿Por qué gana más bb/100 en BTN que en SB?",
      "options": [
        "Porque la asimetría de EQR hace que OOP te fuercen a foldear manos con 20%–30% de equidad viva",
        "Porque en SB pagas media ciega obligatoria y las cartas cambian de rango",
        "Porque en BTN los rivales nunca hacen 3-Bet",
        "Porque en SB no puedes hacer check-raise en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "La misma mano rinde mucho más en BTN por pura asimetría de EQR: OOP hablas sin información y te ves obligado a abandonar manos con 20%–30% de equidad."
    }
  ],
  "11.2": [
    {
      "type": "choice",
      "position": "BTN IP vs BB",
      "pot": "BOTE: 5.5bb",
      "villain": "BB hace Check en Flop",
      "heroCards": [
        "As",
        "9s"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4h"
      ],
      "question": "Abres en BTN a 2.5bb, defiende BB y en Flop K♦ 9♣ 4♥ la BB pasa. Con segunda pareja (A♠ 9♠) IP, ¿qué plan aprovecha mejor tu posición?",
      "options": [
        "Apostar 120% pot en Flop y all-in en Turn para proteger",
        "Hacer C-Bet pequeña (33% pot, ~1.8bb) o check-back en Turn para controlar el bote y cobrar showdown",
        "Hacer check-fold en Flop porque hay un Rey en la mesa",
        "Apostar 100% pot en Flop y abandonar ante cualquier call"
      ],
      "correctIndex": 1,
      "explanation": "Con segunda pareja vulnerable IP puedes dictar el tamaño del bote: C-Bet pequeña de ~33% pot o check-back en Turn para llegar barato al showdown."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB",
      "pot": "BOTE: 5.5bb",
      "villain": "BB hace Check en Flop",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "6c",
        "2h"
      ],
      "question": "Tienes Q♥ J♥ (proyecto de color + overcards) IP en BTN tras check de BB en T♥ 6♣ 2♥. ¿Qué ventaja concreta te garantiza hablar último?",
      "options": [
        "Que tu proyecto de color se completa con más frecuencia IP",
        "Que BB está obligada a foldear si apuestas 25% pot",
        "Que si decides darte check-back, nadie puede negarte ver el Turn gratis",
        "Que puedes pedir ver el River directamente sin apostar"
      ],
      "correctIndex": 2,
      "explanation": "Jugando IP con proyectos fuertes como Q♥ J♥ nunca pueden cobrarte por ver el Turn si decides darte check-back tras el check de la BB."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 5.5bb",
      "villain": "BTN abrió preflop",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Ks",
        "8h",
        "3c"
      ],
      "question": "Defiendes BB con K♣ J♦ contra apertura de BTN y el Flop es K♠ 8♥ 3♣. Como defensor OOP, ¿cuál es tu acción estándar?",
      "options": [
        "Donk-bet de 50% pot para proteger tu Top Pair",
        "Check solo con manos débiles y apostar tus Reyes",
        "Donk-bet de 100% pot para construir un bote grande",
        "Check casi el 100% de tu rango hacia el agresor preflop"
      ],
      "correctIndex": 3,
      "explanation": "Como defensor OOP en BB vs BTN, la acción estándar en Flop es Check ~100% de tu rango para proteger tus checks con manos fuertes y medias."
    },
    {
      "type": "choice",
      "position": "UTG OOP vs CO",
      "pot": "BOTE: 6.5bb",
      "villain": "CO pagó tu apertura",
      "heroCards": [
        "Ad",
        "Kd"
      ],
      "boardCards": [
        "Js",
        "Ts",
        "7d"
      ],
      "question": "Abriste en UTG con A♦ K♦, CO pagó en posición y el Flop cae J♠ T♠ 7♦. Como agresor OOP en textura coordinada, ¿cómo cambia tu estrategia?",
      "options": [
        "Tu frecuencia de C-Bet baja drásticamente: chequeas más y construyes rangos de check-call y check-raise",
        "Debes hacer C-Bet 100% de las veces por tener la iniciativa preflop",
        "Debes apostar 25% pot con todo tu rango igual que en BTN",
        "Debes rendirte inmediatamente con cualquier mano que no sea pareja"
      ],
      "correctIndex": 0,
      "explanation": "Como agresor OOP en boards coordinados tu frecuencia de C-Bet cae mucho; necesitas chequear con manos fuertes y proyectos para no ser explotado por floats IP."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 5.5bb",
      "villain": "Comparativa IP vs OOP",
      "heroCards": [
        "Ac",
        "Qh"
      ],
      "boardCards": [
        "Qd",
        "7s",
        "3d"
      ],
      "question": "¿Qué par de rasgos distingue correctamente el juego IP (BTN/CO) del juego OOP (SB/BB/EP) según la lección 11.2?",
      "options": [
        "IP usa menos C-Bets pequeñas y más check-raises; OOP hace floats frecuentes",
        "IP usa mayor frecuencia de C-Bet pequeña (33%), floats y pot control; OOP usa más checks defensivos y sizings más selectivos/polarizados",
        "IP nunca hace check-back; OOP siempre donk-betea el Flop",
        "No hay diferencia de frecuencia, solo cambia el tamaño del stack"
      ],
      "correctIndex": 1,
      "explanation": "IP permite alta frecuencia de C-Bet pequeña (33%), floats y check-backs de control; OOP exige más checks protegidos y apuestas más selectivas y polarizadas."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 5.5bb",
      "villain": "Protección del rango de Check",
      "heroCards": [
        "8s",
        "8d"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s"
      ],
      "question": "Flopeas set de ochos (8♠ 8♦) en BB contra BTN en K♦ 8♣ 3♠. ¿Por qué conviene incluir manos fuertes dentro de tu rango de Check OOP?",
      "options": [
        "Para evitar que el bote crezca en Turn y River",
        "Porque está prohibido apostar primero desde la Ciega Grande",
        "Para que el rival no pueda atacarte con total impunidad cada vez que pasas",
        "Porque un set tiene poca equidad contra el rango de BTN"
      ],
      "correctIndex": 2,
      "explanation": "Proteger tu rango de check OOP incluyendo manos fuertes y medias impide que IP te robe el bote automáticamente cada vez que pasas."
    }
  ],
  "11.3": [
    {
      "type": "choice",
      "position": "SB vs MP",
      "pot": "BOTE: 4bb",
      "villain": "MP abre 2.5bb",
      "heroCards": [
        "Qh",
        "Jc"
      ],
      "boardCards": [],
      "question": "MP abre a 2.5bb y te llega el turno en SB con Q♥ J♣. ¿Por qué pagar en frío (cold-call) aquí es una fuga grave de EV?",
      "options": [
        "Porque QJo no puede ligar escalera en el Flop",
        "Porque MP nunca abre manos mejores que QJ",
        "Porque en SB siempre debes subir a 6bb con cualquier Broadway",
        "Porque quedas OOP sin iniciativa contra MP y expuesto a un squeeze de la BB que aún falta por hablar"
      ],
      "correctIndex": 3,
      "explanation": "Hacer cold-call en SB con QJo te condena a jugar OOP sin iniciativa y te deja vulnerable a un squeeze de BB; la línea sólida es Fold y reservar entradas OOP para 3-Bet claro."
    },
    {
      "type": "choice",
      "position": "BB vs UTG",
      "pot": "BOTE: 6bb",
      "villain": "UTG abrió preflop",
      "heroCards": [
        "9s",
        "9d"
      ],
      "boardCards": [
        "As",
        "Kd",
        "6c"
      ],
      "question": "Defiendes BB con 9♠ 9♦ ante UTG y el Flop es A♠ K♦ 6♣. ¿Por qué salir haciendo donk-bet aquí es un error posicional grave?",
      "options": [
        "Porque en un flop favorable al agresor regalas información, debilitas tu rango de check y permites que IP te suba con claridad",
        "Porque 99 es la peor mano posible en A-K-6",
        "Porque UTG siempre foldeará sus Ases ante una donk-bet",
        "Porque la donk-bet te impide hacer call si te resuben"
      ],
      "correctIndex": 0,
      "explanation": "Las donk-bets impulsivas desde BB en flops que favorecen al agresor (como A-K-6) debilitan tu rango de check y le facilitan a IP atacarte con total precisión."
    },
    {
      "type": "choice",
      "position": "MP vs UTG",
      "pot": "BOTE: 4bb",
      "villain": "UTG abre 2.5bb, faltan 4 jugadores",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [],
      "question": "UTG abre 2.5bb y estás en MP con K♣ T♦ (aún faltan CO, BTN, SB y BB por hablar). ¿Qué principio de la lección 11.3 debes aplicar?",
      "options": [
        "Pagar para ver si ligas Rey o Diez barato",
        "Respetar que cada jugador activo detrás multiplica el riesgo de squeeze y jugar OOP, por lo que KTo es Fold disciplinado",
        "Hacer cold-call porque tienes dos cartas altas",
        "Igualar solo si el BTN es un jugador agresivo"
      ],
      "correctIndex": 1,
      "explanation": "Pagar frío sin cerrar la acción en MP deja 4 jugadores detrás; filtra manos offsuit dominadas OOP y foldea KTo ante apertura de UTG."
    },
    {
      "type": "choice",
      "position": "AUDITORÍA 6-MAX",
      "pot": "100bb",
      "villain": "Estadísticas de VPIP por posición",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [],
      "question": "Al auditar tus estadísticas de VPIP en 6-Max para sellar fugas posicionales, ¿qué patrón debe mostrar tu juego?",
      "options": [
        "Un VPIP plano e idéntico en todos los asientos para ser impredecible",
        "Un VPIP más alto en SB que en BTN para compensar las ciegas",
        "Un VPIP que crece escalonadamente de UTG → MP → CO → BTN",
        "Un VPIP máximo en UTG porque hablas primero"
      ],
      "correctIndex": 2,
      "explanation": "Tu VPIP nunca debe ser plano: debes compactar tus rangos OOP (UTG/MP/SB) y concentrar el volumen de botes en CO y BTN."
    },
    {
      "type": "choice",
      "position": "SB vs CO",
      "pot": "BOTE: 4bb",
      "villain": "CO abre 2.5bb",
      "heroCards": [
        "Ac",
        "7d"
      ],
      "boardCards": [],
      "question": "¿Qué tipo de manos debes eliminar primero al corregir tus rangos Fuera de Posición (UTG, MP y SB)?",
      "options": [
        "Parejas altas y Broadways suited",
        "Todas las parejas de mano de 77 hacia arriba",
        "Suited Aces altos como AKs y AQs",
        "Offsuit débiles y dominadas, exigiendo mayor conectividad o cartas altas suited OOP"
      ],
      "correctIndex": 3,
      "explanation": "Para sellar fugas OOP debes podar manos offsuit débiles/dominadas y exigir cartas altas suited o conectividad real cuando sepas que hablarás primero."
    },
    {
      "type": "choice",
      "position": "BB vs CO",
      "pot": "BOTE: 5.5bb",
      "villain": "Plan en Flop desde BB",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Ah",
        "Jc",
        "4s"
      ],
      "question": "¿Cuál es la regla práctica sobre las donk-bets desde la BB enseñada en la lección 11.3?",
      "options": [
        "Cero donks sin teoría: hacer check de rango al agresor salvo en texturas bajas muy específicas",
        "Donk-betear siempre que tengas proyecto de escalera",
        "Donk-betear cada vez que el Flop traiga un As",
        "Donk-betear 25% pot con todas tus parejas medias"
      ],
      "correctIndex": 0,
      "explanation": "Desde BB debes hacer check de rango hacia el agresor preflop, reservando donk-bets únicamente para texturas bajas muy específicas que favorezcan claramente tu rango."
    }
  ],
  "11.4": [
    {
      "type": "choice",
      "position": "BTN vs BB (25bb)",
      "pot": "BOTE: 12bb",
      "villain": "4-Bet pot / SPR bajo",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Qh",
        "9c",
        "4s"
      ],
      "question": "Juegas un bote con stack efectivo de 25bb (SPR muy bajo). ¿Cómo afecta esto a la ventaja posicional?",
      "options": [
        "La ventaja de estar IP se duplica respecto a 150bb",
        "Las decisiones terminan rápido en Flop o Turn, reduciendo la penalización OOP y dando más peso a la equidad bruta",
        "La posición importa exactamente igual con 20bb que con 200bb",
        "Con SPR bajo nunca conviene apostar con Top Pair"
      ],
      "correctIndex": 1,
      "explanation": "Con 20bb–30bb (SPR bajo) quedan pocas calles de maniobra: la equidad bruta de las cartas pesa más y la desventaja de estar OOP disminuye."
    },
    {
      "type": "choice",
      "position": "CO vs BB (150bb)",
      "pot": "BOTE: 6bb",
      "villain": "SPR alto en board dinámico",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "9s",
        "8s",
        "6d"
      ],
      "question": "Con 150bb de stack efectivo (SPR alto) en un flop coordinado como 9♠ 8♠ 6♦, ¿por qué se amplifica tanto la ventaja de jugar IP?",
      "options": [
        "Porque en boards coordinados OOP no puede hacer check-raise",
        "Porque las cartas altas pierden todo valor en stacks cortos",
        "Porque hay tres calles completas de maniobra para farolear rivers o extraer tres calles de valor controlando el bote",
        "Porque con 150bb los proyectos tienen más outs"
      ],
      "correctIndex": 2,
      "explanation": "Cuanto mayor es el SPR y más dinámica la textura, más calles de decisión existen y más domina la ventaja posicional de IP."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 2.5bb",
      "villain": "Recreativo pasivo limpea en CO",
      "heroCards": [
        "Kd",
        "9d"
      ],
      "boardCards": [],
      "question": "Tienes a un jugador recreativo pasivo sentado justo a tu derecha (en CO) y hace limp. ¿Cuál es el ajuste explotativo posicional óptimo desde BTN?",
      "options": [
        "Hacer limp detrás para no inflar el bote",
        "Cambiar de asiento para poner al recreativo a tu izquierda",
        "Foldear K9s porque no es una mano premium",
        "Aislar con un iso-raise amplio (3bb–4bb) para jugar un bote mano a mano IP contra un rango ancho y pasivo"
      ],
      "correctIndex": 3,
      "explanation": "Un recreacional pasivo a tu derecha es la mina máxima en 6-Max: aísla a 3bb–4bb para disputarle botes mano a mano con posición garantizada."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "LAG agresivo sentado en BTN",
      "heroCards": [
        "Jc",
        "9d"
      ],
      "boardCards": [],
      "question": "Un jugador LAG muy agresivo ocupa el BTN (justo a tu izquierda) y castiga constantemente tus aperturas. ¿Qué ajuste debes hacer desde CO?",
      "options": [
        "Estrechar tus aperturas marginales en CO y proteger tu rango de check OOP con manos fuertes para castigar sus robos",
        "Abrir aún más manos marginales para demostrarle que no tienes miedo",
        "Dejar de abrir incluso AA y KK desde CO",
        "Pagar siempre sus 3-Bets con cualquier mano conectada"
      ],
      "correctIndex": 0,
      "explanation": "Con un LAG agresivo a tu izquierda, recorta aperturas marginales que jugarás OOP y prepara trampas de check-call / check-raise con top pairs+."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Nit sentado en BTN y ciegas",
      "heroCards": [
        "Ts",
        "8s"
      ],
      "boardCards": [],
      "question": "Detectas que el jugador sentado a tu izquierda en BTN es un Nit muy cerrado que casi nunca hace 3-Bet sin manos premium. ¿Cómo lo explotas desde CO?",
      "options": [
        "Abriendo más apretado porque cuando pague siempre tendrá monstruo",
        "Robando con mayor libertad desde CO/BTN aprovechando su baja frecuencia de 3-Bet",
        "Haciendo limp-call para ver flops baratos",
        "Subiendo a 6bb preflop para echarlo del bote"
      ],
      "correctIndex": 1,
      "explanation": "Con un Nit a tu izquierda puedes ampliar tus robos en CO/BTN con mucha más libertad, pues rara vez te 3-beteará sin una mano premium."
    },
    {
      "type": "choice",
      "position": "CO OOP vs BTN LAG",
      "pot": "BOTE: 6bb",
      "villain": "BTN LAG flota muy agresivo",
      "heroCards": [
        "Ac",
        "Ks"
      ],
      "boardCards": [
        "Kd",
        "7h",
        "2c"
      ],
      "question": "Abriste en CO con A♣ K♠ y el LAG en BTN pagó. En Flop K♦ 7♥ 2♣, ¿qué maniobra OOP recomienda la lección 11.4 contra su hiperagresividad?",
      "options": [
        "Apostar 100% pot siempre para que no farolee",
        "Hacer check-fold en el Turn si cae cualquier carta baja",
        "Incluir trampas de check-call o check-raise con Top Pair+ para castigar sus intentos automáticos de robo cuando pasas",
        "Apostar 15% pot para inducir fold"
      ],
      "correctIndex": 2,
      "explanation": "Contra un LAG a tu izquierda, proteger tu rango de check OOP con manos fuertes como TPTK castiga sus apuestas automáticas de robo."
    }
  ],
  "11.5": [
    {
      "type": "choice",
      "position": "MP (6-MAX)",
      "pot": "BOTE: 1.5bb",
      "villain": "Escaneo preflop de 3 pasos",
      "heroCards": [
        "Qh",
        "Td"
      ],
      "boardCards": [],
      "question": "Según el protocolo en 3 pasos antes de entrar al bote (11.5), ¿qué es lo PRIMERO que debes escanear antes de hacer clic en Call o Raise?",
      "options": [
        "Cuántas fichas tiene el jugador que ya foldeó",
        "Qué carta crees que saldrá en el Flop",
        "Si tu mano perdió la última vez que la jugaste",
        "Cuántos jugadores quedan por hablar detrás de ti (riesgo de 3-Bet/squeeze y pérdida del botón)"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 1 del protocolo posicional es contar cuántos rivales faltan por hablar detrás: 5 en UTG exigen máxima selectividad; solo 2 ciegas en BTN permiten presión."
    },
    {
      "type": "choice",
      "position": "SB vs BTN",
      "pot": "BOTE: 4bb",
      "villain": "Paso 2 del protocolo",
      "heroCards": [
        "Kd",
        "9c"
      ],
      "boardCards": [],
      "question": "En el Paso 2 del protocolo de la lección 11.5 determinas que quedarás OOP sin iniciativa si pagas. ¿Qué exige la regla antes de continuar?",
      "options": [
        "Exigir un descuento matemático claro (como en BB) o elegir entre 3-Bet y Fold",
        "Hacer call automático siempre que tengas una figura",
        "Pagar solo si tienes más de 100bb",
        "Entrar de call para intentar donk-betear el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Si quedarás OOP sin iniciativa, evita el cold-call pasivo: exige el descuento matemático de la BB o define tu mano como 3-Bet o Fold."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 5.5bb",
      "villain": "Paso 3: Plan de la mano",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Jh",
        "8d",
        "3s"
      ],
      "question": "En el Paso 3 del protocolo posicional debes definir tu plan de mano. ¿Cuáles son los tres planes posibles mencionados en la lección 11.5?",
      "options": [
        "All-in preflop, donk-bet o slowplay extremo",
        "3 calles de valor, cobro de equidad IP o pot control",
        "Fold en Flop, call en Turn o bluff en River",
        "Check-raise siempre, limp-call o overbet"
      ],
      "correctIndex": 1,
      "explanation": "Antes de entrar al bote defines si tu mano buscará 3 calles de valor, cobro de equidad IP o pot control según tu posición y fuerza."
    },
    {
      "type": "choice",
      "position": "RENTABILIDAD 6-MAX",
      "pot": "100bb",
      "villain": "Leyes de oro de la mesa",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [],
      "question": "Según la síntesis ejecutiva de la Unidad 11, ¿qué asiento es el trono de rentabilidad y cuál es el peor asiento postflop en 6-Max?",
      "options": [
        "UTG es el más rentable y BB es el único donde ganas siempre",
        "CO es el peor asiento y SB es el más rentable",
        "BTN es el trono de rentabilidad y SB es el peor asiento postflop",
        "BB es el trono de rentabilidad porque cierra la acción preflop"
      ],
      "correctIndex": 2,
      "explanation": "El BTN concentra la mayor ganancia neta junto a CO, mientras que la SB es el peor asiento postflop por hablar siempre primero."
    },
    {
      "type": "choice",
      "position": "BB (6-MAX)",
      "pot": "100bb",
      "villain": "Expectativa realista en ciegas",
      "heroCards": [
        "Tc",
        "7c"
      ],
      "boardCards": [],
      "question": "¿Qué significa defender la Ciega Grande (BB) con disciplina respecto a tu tasa de ganancia (winrate) en esa posición?",
      "options": [
        "Que debes ganar +50bb/100 netos desde la BB",
        "Que debes foldear siempre para no perder más de 1bb",
        "Que debes igualar el 100% de las subidas para recuperar tu ciega",
        "Que el objetivo es perder MENOS de -100bb/100 (el coste de foldear siempre), mientras tu ganancia neta nace en CO y BTN"
      ],
      "correctIndex": 3,
      "explanation": "Como ya pagas 1bb obligatoria (equivalente a -100bb/100 si foldearas todo), defender BB con disciplina busca minimizar pérdidas por debajo de -100bb/100."
    },
    {
      "type": "choice",
      "position": "BTN vs SB",
      "pot": "BOTE: 4bb",
      "villain": "Valor contextual de las cartas",
      "heroCards": [
        "Ks",
        "Ts"
      ],
      "boardCards": [],
      "question": "¿Qué ejemplo de la lección 11.5 demuestra que nunca debes evaluar dos cartas en el vacío sin mirar tu posición?",
      "options": [
        "K♠ T♠ en BTN es una apertura obligatoria y rentable, mientras K♠ T♦ pagando en SB contra UTG es una sangría de EV",
        "AA es fold en UTG y raise en BTN",
        "72o es rentable en cualquier posición si nadie sube",
        "AKs solo debe jugarse desde la BB"
      ],
      "correctIndex": 0,
      "explanation": "La fuerza de una mano depende del asiento: K♠ T♠ abre con gran EV en BTN, pero pagar con K♠ T♦ en SB frente a UTG pierde dinero a largo plazo."
    }
  ],
  "12.1": [
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "Notación de rangos",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [],
      "question": "En una tabla preflop ves la notación 'AJo+'. ¿Qué combinaciones exactas incluye ese bloque?",
      "options": [
        "AJo, AJs, AQo, AQs, AKo y AKs",
        "AJo, AQo y AKo (solo distinto palo)",
        "A2o hasta AJo",
        "Solo AJo y ATo"
      ],
      "correctIndex": 1,
      "explanation": "El sufijo 'o' restringe a manos offsuit (distinto palo) y el signo '+' sube el kicker hacia arriba: AJo, AQo y AKo."
    },
    {
      "type": "choice",
      "position": "COMBINATORIA",
      "pot": "100bb",
      "villain": "Baraja de 52 cartas",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [],
      "question": "Una baraja de 52 cartas forma 1.326 manos iniciales. ¿Cuántos combos exactos existen de una pareja (ej. AA), una mano suited (ej. AKs) y una mano offsuit (ej. AKo)?",
      "options": [
        "4 pareja, 6 suited, 12 offsuit",
        "6 pareja, 8 suited, 16 offsuit",
        "6 pareja, 4 suited, 12 offsuit",
        "12 pareja, 4 suited, 6 offsuit"
      ],
      "correctIndex": 2,
      "explanation": "Cada Pocket Pair tiene 6 combos, cada mano Suited tiene 4 combos (uno por palo) y cada mano Offsuit tiene 12 combos (3 veces más que la versión suited)."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Familia Wheel Suited Aces",
      "heroCards": [
        "Ac",
        "5c"
      ],
      "boardCards": [],
      "question": "¿Qué tres propiedades reúnen los Wheel Suited Aces (A5s–A2s) que los hacen tan valiosos en rangos modernos?",
      "options": [
        "Solo sirven para ligar pareja de 5 en el Flop",
        "Flopean trío el 15% de las veces",
        "Tienen 12 combos y dominan a AK",
        "Blocker al As, proyecto al color máximo (Nut Flush) y posibilidad de escalera baja (A-2-3-4-5)"
      ],
      "correctIndex": 3,
      "explanation": "A5s–A2s combinan blocker al As, potencial de Nut Flush sin riesgo de overflush y conectividad a la escalera rueda (A-2-3-4-5)."
    },
    {
      "type": "slider",
      "position": "DOMINACIÓN",
      "pot": "100bb",
      "villain": "AJo vs AKo preflop",
      "heroCards": [
        "Ad",
        "Jc"
      ],
      "boardCards": [],
      "question": "Cuando entras dominado compartiendo carta alta con peor kicker (como AJo vs AKo o KTo vs KQo), ¿qué porcentaje aproximado de equidad tienes?",
      "correctPercent": 27,
      "tolerance": 4,
      "explanation": "En situación de dominación (3 outs para tu kicker), tu equidad ronda apenas el 25%–28% y además pierdes botes enormes cuando ambos ligan su carta alta."
    },
    {
      "type": "choice",
      "position": "FAMILIAS",
      "pot": "100bb",
      "villain": "Broadways vs Suited Connectors",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [],
      "question": "¿En qué se diferencia principalmente el comportamiento postflop de las Broadways (KQs, QJs) frente a los Suited Connectors (98s, 87s)?",
      "options": [
        "Las Broadways ligan top pairs fuertes; los Suited Connectors buscan dobles, escaleras y colores",
        "Las Broadways buscan sobre todo color bajo y los Suited Connectors buscan top pair con kicker alto",
        "No tienen ninguna diferencia postflop",
        "Los Suited Connectors dominan a las Broadways cuando ligan pareja"
      ],
      "correctIndex": 0,
      "explanation": "Las Broadways (cartas T al A) brillan ligando top pairs fuertes con buen kicker, mientras que los Suited Connectors (87s, 76s) ganan botes grandes con dobles, escaleras y colores."
    },
    {
      "type": "choice",
      "position": "COMBINATORIA",
      "pot": "100bb",
      "villain": "Peso en el rango",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [],
      "question": "En términos combinatorios, ¿cuántas veces más frecuente es recibir KQo (offsuit) que recibir KQs (suited)?",
      "options": [
        "Exactamente el doble (8 vs 4 combos)",
        "Exactamente el triple (12 vs 4 combos)",
        "Cuatro veces más (16 vs 4 combos)",
        "Tienen la misma frecuencia (6 vs 6 combos)"
      ],
      "correctIndex": 1,
      "explanation": "Una mano offsuit tiene 12 combos y su versión suited solo 4 combos: recibirás la versión offsuit exactamente 3 veces más a menudo."
    }
  ],
  "12.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Suited Connector IP",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "9s",
        "6d",
        "2s"
      ],
      "question": "Con 8♠ 7♠ IP en BTN con 100bb en el flop 9♠ 6♦ 2♠, ¿por qué brillan tanto los Suited Connectors y Axs jugando en posición?",
      "options": [
        "Porque casi siempre ganan al showdown con carta alta 8",
        "Porque OOP está obligado a foldear en boards bajos",
        "Porque IP cobran su equidad de proyectos controlando cuándo apostar o ver el Turn gratis, y disimulan monstruos ante AA/KK",
        "Porque 87s domina a todas las parejas altas"
      ],
      "correctIndex": 2,
      "explanation": "Las manos especulativas IP realizan al máximo sus proyectos (flush draws, OESD, backdoors) y disimulan jugadas monstruosas en boards medios/bajos donde AA/KK pagan tres calles."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Selección OOP",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [],
      "question": "Cuando abres desde posiciones tempranas (UTG/MP) sabiendo que jugarás muchos botes OOP, ¿qué familia debes priorizar?",
      "options": [
        "Offsuit con una carta alta como KTo, QJo y A8o",
        "Cualquier par de cartas del mismo palo como J3s",
        "Suited gappers bajos como 64s y 53s",
        "Broadways suited (KQs, QJs, ATs+) y parejas sólidas (77+)"
      ],
      "correctIndex": 3,
      "explanation": "OOP debes priorizar Broadways suited (4 combos selectos con buen kicker y backdoor flushes) y parejas sólidas (77+), evitando offsuit dominadas."
    },
    {
      "type": "choice",
      "position": "SB vs UTG",
      "pot": "BOTE: 4bb",
      "villain": "Trampa OOP",
      "heroCards": [
        "Kd",
        "Tc"
      ],
      "boardCards": [],
      "question": "UTG abre a 2.5bb y miras K♦ T♣ en SB. ¿Por qué la lección 12.2 clasifica KTo/A8o como 'trampas OOP'?",
      "options": [
        "Porque son 12 combos pesados dominados por AK/AQ/KQ, sin proyectos de color y obligados a adivinar OOP",
        "Porque solo tienen 4 combos y casi nunca aparecen",
        "Porque nunca pueden ligar pareja en el Flop",
        "Porque están prohibidas en mesas 6-Max"
      ],
      "correctIndex": 0,
      "explanation": "KTo, QJo y A8o aportan 12 combos frágiles cada una: cuando flopeas top pair OOP contra rangos tempranos vas dominado o apenas ganas un bote pequeño."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Suited Ace IP",
      "heroCards": [
        "Ac",
        "4c"
      ],
      "boardCards": [
        "7c",
        "5d",
        "2c"
      ],
      "question": "Juegas A♣ 4♣ IP en CO con 100bb. ¿Qué ventaja estructural te da jugar este tipo de manos especulativas con posición?",
      "options": [
        "Puedes forzar un all-in rentable aunque no conectes nada",
        "Decides cuándo apostar tus proyectos como semi-bluff y cuándo darte check-back para ver el Turn gratis",
        "Tu pareja de 4 gana siempre contra overpairs",
        "Eliminas la posibilidad de que el rival tenga sets"
      ],
      "correctIndex": 1,
      "explanation": "Al jugar Axs IP puedes cobrar cartas gratis con check-back cuando te conviene y construir botes gigantes cuando conectas proyectos fuertes o nuts ocultas."
    },
    {
      "type": "choice",
      "position": "UTG vs BTN",
      "pot": "BOTE: 6bb",
      "villain": "Retención de equidad OOP",
      "heroCards": [
        "Ah",
        "Th"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "3h"
      ],
      "question": "Comparando ATs frente a A8o al jugar Fuera de Posición, ¿qué ventaja adicional aporta ATs más allá de tener mejor kicker?",
      "options": [
        "ATs tiene 12 combos y A8o solo 4",
        "A8o flopea más colores que ATs",
        "ATs (4 combos) suma backdoor flushes altos, mejor conectividad a Broadway y retiene mucha más equidad bajo presión",
        "ATs nunca puede estar dominada por un rango de 3-Bet"
      ],
      "correctIndex": 2,
      "explanation": "ATs ocupa solo 4 combos selectos, liga top pairs más sólidos y conserva backdoor flush/straight equity para defenderse bajo presión OOP."
    },
    {
      "type": "choice",
      "position": "BTN IP vs UTG",
      "pot": "BOTE: 6bb",
      "villain": "Disimulo de jugadas",
      "heroCards": [
        "Th",
        "8h"
      ],
      "boardCards": [
        "9c",
        "7d",
        "6s"
      ],
      "question": "Pagas en posición con T♥ 8♥ (100bb) ante UTG y el flop cae 9♣ 7♦ 6♠. ¿Por qué es tan rentable esta situación contra un rango fuerte de UTG?",
      "options": [
        "Porque UTG foldeará AA y KK de inmediato",
        "Porque en este board no existe ningún proyecto posible",
        "Porque T8s tiene ventaja de rango en boards con Ases",
        "Porque tu escalera está oculta en un board medio/bajo donde UTG con AA/KK se siente cómodo pagando varias calles"
      ],
      "correctIndex": 3,
      "explanation": "Los suited connectors y gappers IP disimulan jugadas monstruosas en boards medios/bajos donde las overpairs rivales (AA/KK) pagan múltiples calles."
    }
  ],
  "12.3": [
    {
      "type": "choice",
      "position": "MP vs UTG",
      "pot": "BOTE: 4bb",
      "villain": "Fuga con Ases offsuit débiles",
      "heroCards": [
        "As",
        "7d"
      ],
      "boardCards": [],
      "question": "¿Por qué pagar subidas preflop con A2o–A9o (como A♠ 7♦ frente a MP/UTG) es una fuga masiva de EV?",
      "options": [
        "Porque un As offsuit bajo casi nunca hace escalera, nunca hace color con dos cartas y sufre dominación brutal frente a AT+",
        "Porque el As no cuenta como carta alta en 6-Max",
        "Porque solo tiene 4 combos y no afecta a tu winrate",
        "Porque A7o gana menos que 72o contra pares bajos"
      ],
      "correctIndex": 0,
      "explanation": "Ver un As engaña: los Ases offsuit bajos no tienen potencial de color ni escalera y entran brutalmente dominados por AT+ cuando cae un As en el Flop."
    },
    {
      "type": "slider",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "El mito de 'es suited'",
      "heroCards": [
        "Kc",
        "4c"
      ],
      "boardCards": [],
      "question": "Una basura desconectada suited como K♣ 4♣ o J♠ 3♠ flopea color hecho menos del 1% de las veces. ¿Qué porcentaje aproximado de veces flopea un proyecto de color (4 cartas del mismo palo)?",
      "correctPercent": 11,
      "tolerance": 2,
      "explanation": "Dos cartas suited flopean proyecto de color solo el ~11% (10.94%) de las veces y color hecho el 0.84%, aportando apenas +3%–4% de equidad bruta."
    },
    {
      "type": "choice",
      "position": "CONSTRUCCIÓN DE RANGOS",
      "pot": "100bb",
      "villain": "Proporción 12 a 4",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [],
      "question": "Si añades sin filtro KJo, QJo y ATo a un rango preflop en vez de incluir solo sus versiones suited (KJs, QJs, ATs), ¿cuántos combos frágiles estás sumando?",
      "options": [
        "12 combos en vez de 4",
        "36 combos en vez de 12 (triplicando el peso frágil del rango)",
        "24 combos en vez de 12",
        "18 combos en vez de 6"
      ],
      "correctIndex": 1,
      "explanation": "Cada mano offsuit tiene 12 combos (3 × 12 = 36), frente a solo 4 combos por mano suited (3 × 4 = 12): incluir offsuit sin filtro infla y debilita gravemente tu rango."
    },
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "A5s vs A7s",
      "heroCards": [
        "Ad",
        "5d"
      ],
      "boardCards": [],
      "question": "Al elegir qué Suited Aces bajos conservar en tu rango, ¿por qué se prefiere A5s sobre A7s?",
      "options": [
        "Porque el 5 es más alto que el 7 en Hold'em",
        "Porque A5s tiene 6 combos y A7s solo 4",
        "Porque A5s–A2s pueden formar la escalera baja (A-2-3-4-5), mientras A6s–A8s pierden esa conectividad extra",
        "Porque A7s no puede ligar Nut Flush"
      ],
      "correctIndex": 2,
      "explanation": "A5s–A2s añaden la posibilidad de escalera rueda (A-2-3-4-5) además del Nut Flush, algo que A6s–A8s pierden."
    },
    {
      "type": "choice",
      "position": "CONECTIVIDAD",
      "pot": "100bb",
      "villain": "Efecto de los huecos (Gappers)",
      "heroCards": [
        "9d",
        "7d"
      ],
      "boardCards": [],
      "question": "Comparando 98s (conector), 97s (1-gapper) y 95s (3-gapper), ¿cuántas escaleras distintas con sus dos cartas privadas puede formar cada una?",
      "options": [
        "98s forma 5, 97s forma 4 y 95s forma 2",
        "Todas forman exactamente 4 escaleras",
        "98s forma 3, 97s forma 2 y 95s forma 0",
        "98s forma 4, 97s forma 3 y 95s solo 1"
      ],
      "correctIndex": 3,
      "explanation": "Cada hueco resta escaleras posibles: 98s forma 4 escaleras con ambas cartas, 97s (1-gapper) forma 3 y 95s (3-gapper) apenas 1."
    },
    {
      "type": "choice",
      "position": "CO vs MP",
      "pot": "BOTE: 4bb",
      "villain": "Disciplina con basura suited",
      "heroCards": [
        "Qs",
        "3s"
      ],
      "boardCards": [],
      "question": "MP abre a 2.5bb y tienes Q♠ 3♠ en CO. Un amigo te dice 'paga, es suited y tiene una Dama'. ¿Cuál es la respuesta técnica correcta?",
      "options": [
        "Fold claro: ser suited solo añade ~3%–4% de equidad; necesitas los dos pilares juntos (cartas altas no dominadas o suited con conectividad real)",
        "Tiene razón, ser suited añade +15% de equidad directa",
        "Hacer 3-Bet siempre porque bloqueas QQ",
        "Pagar solo para buscar proyecto de color el 35% de las veces"
      ],
      "correctIndex": 0,
      "explanation": "Q3s carece de conectividad y sufre dominación severa; exige cartas altas no dominadas o suited con conectividad real (A5s, 98s, KJs)."
    }
  ],
  "12.4": [
    {
      "type": "choice",
      "position": "BTN (20bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "Stack corto efectivo",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [],
      "question": "Juegas con un stack corto efectivo de 20bb. ¿Qué familias de manos ganan más valor relativo en este escenario?",
      "options": [
        "Suited connectors bajos (65s, 54s) y 22",
        "Cartas altas con buen kicker y parejas medias/altas (AJo, KQo, 88)",
        "Suited gappers (85s, 96s)",
        "Solo Ases suited bajos (A2s–A4s)"
      ],
      "correctIndex": 1,
      "explanation": "Con 15bb–30bb, la equidad directa en all-in preflop o ligar Top Pair en Flop decide el bote: brillan KQo, AJo y parejas medias/altas."
    },
    {
      "type": "choice",
      "position": "BTN (150bb)",
      "pot": "BOTE: 6bb",
      "villain": "Stack profundo efectivo",
      "heroCards": [
        "6h",
        "5h"
      ],
      "boardCards": [],
      "question": "Con stacks profundos de 150bb efectivos, ¿por qué suben tanto de valor manos como 6♥ 5♥, A4s y 55 frente a una mano como AJo?",
      "options": [
        "Porque con 150bb los colores ganan a los Full Houses",
        "Porque AJo no puede ganar en stacks de más de 100bb",
        "Porque con 150bb una sola pareja rara vez soporta 3 barriles, mientras las manos con potencial de Nuts (sets, escaleras, nut flushes) ganan stacks enteros",
        "Porque 65s tiene más equidad preflop que AJo en all-in"
      ],
      "correctIndex": 2,
      "explanation": "En stacks profundos (100bb–200bb) manda el potencial de Nuts: sets, escaleras y colores máximos ganan botes enormes donde Top Pair se queda corta."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "Vs Calling Station pasivo",
      "heroCards": [
        "Kh",
        "Qc"
      ],
      "boardCards": [],
      "question": "Enfrentas a un recreacional pasivo (calling station) que rara vez foldea postflop. ¿Cómo ajustas tu selección de manos?",
      "options": [
        "Priorizas faroles especulativos con manos como 54s para robar botes",
        "Juegas únicamente manos suited bajas",
        "Foldeas KQo y solo juegas 22–55",
        "Priorizas Broadways altas y parejas medias/altas (KQo, AJs, 99) que ligan top pairs frecuentes y cobran valor directo"
      ],
      "correctIndex": 3,
      "explanation": "Contra calling stations tu fold equity es mínima, pero te pagarán con segunda y tercera pareja: prioriza manos que liguen Top Pair fuerte."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4bb",
      "villain": "Vs Nit UTG (QQ+, AK)",
      "heroCards": [
        "Ad",
        "Qc"
      ],
      "boardCards": [],
      "question": "Un Nit extremo que solo abre QQ+ y AK sube fuerte desde UTG (stacks 120bb). ¿Qué ajuste de manos recomienda la lección 12.4?",
      "options": [
        "Foldear manos dominadas como AQo o KJs frente a su agresión y atacarlo IP solo con parejas bajas y suited connectors a precio barato",
        "Pagar felizmente con AQo y KJs para ligar Top Pair",
        "Hacer 3-Bet all-in con KQo",
        "Pagar con A9o porque bloqueas AA"
      ],
      "correctIndex": 0,
      "explanation": "Contra un rango ultra-fuerte (QQ+, AK), AQo y KJs están masivamente dominadas; es preferible foldearlas y buscar implícitas ocultas (sets/SC) solo a buen precio IP."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 8bb",
      "villain": "Vs LAG 3-bettor en BTN",
      "heroCards": [
        "As",
        "4s"
      ],
      "boardCards": [],
      "question": "Un LAG en BTN te hace 3-Bet con muchísima frecuencia cuando abres en CO. ¿Qué manos recomienda la lección 12.4 conservar como 4-Bet o call IP/adaptación?",
      "options": [
        "Offsuit frágiles como KTo y QJo",
        "A5s/A4s y Broadways suited, descartando offsuit frágiles",
        "Parejas bajas como 22 para hacer 4-Bet all-in con 100bb",
        "Cualquier mano con un 9"
      ],
      "correctIndex": 1,
      "explanation": "Frente a un LAG 3-bettor, A5s/A4s (por su blocker al As y jugabilidad) y las Broadways suited rinden muy bien como 4-Bet o call, mientras las offsuit frágiles deben descartarse."
    },
    {
      "type": "choice",
      "position": "MP (25bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "Comparativa 20bb vs 150bb",
      "heroCards": [
        "5d",
        "5c"
      ],
      "boardCards": [],
      "question": "Tienes 5♦ 5♣ frente a una subida de 3bb. ¿En qué escenario tiene mayor valor estratégico buscar un set (set-mining)?",
      "options": [
        "Con 20bb efectivos, donde el bote ya es gran parte del stack",
        "Es idéntico con 20bb y con 150bb",
        "Con 150bb efectivos, donde ligar trío puede cobrarte un stack enorme del rival",
        "Solo cuando el rival tiene 10bb detrás"
      ],
      "correctIndex": 2,
      "explanation": "Las parejas pequeñas (22–66) multiplican su valor con stacks profundos (100bb–200bb) gracias a las implícitas de cobrar stacks enteros al ligar set."
    }
  ],
  "12.5": [
    {
      "type": "choice",
      "position": "FILTRO PREFLOP",
      "pot": "100bb",
      "villain": "Evaluación en 3 filtros",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [],
      "question": "El protocolo de evaluación de tu mano inicial (12.5) se basa en 3 filtros rápidos. ¿Cuáles son?",
      "options": [
        "1. Si es pareja, 2. Si tiene un 7, 3. Si es mano impar",
        "1. Color de los palos, 2. Número de la ciega, 3. Resultado de la mano anterior",
        "1. Valor del kicker, 2. Tamaño del bote, 3. Hora del torneo",
        "1. Carta alta y dominación, 2. Suitedness/potencial de Nuts, 3. Conectividad (0–1 gap)"
      ],
      "correctIndex": 3,
      "explanation": "Clasifica cualquier mano en menos de dos segundos revisando: 1) carta alta/dominación, 2) potencial suited hacia las nuts y 3) conectividad (0–1 hueco)."
    },
    {
      "type": "choice",
      "position": "FILTRO 2",
      "pot": "100bb",
      "villain": "Potencial de Nuts suited",
      "heroCards": [
        "As",
        "8s"
      ],
      "boardCards": [],
      "question": "En el Filtro 2 (Suitedness y potencial de Nuts), ¿por qué se valora mucho más ser suited al As o al Rey que ser suited al 7 o al 8?",
      "options": [
        "Porque aspiras al color máximo (Nut Flush / 2nd Nut) sin temor constante a sufrir overflush",
        "Porque las cartas del As al Rey son más frecuentes en la baraja",
        "Porque los colores al 7 pagan menos en el bote",
        "Porque un 7 suited no puede hacer backdoor flush"
      ],
      "correctIndex": 0,
      "explanation": "Ser suited al As o Rey garantiza que cuando completes tu color casi nunca perderás el stack contra un color superior (overflush)."
    },
    {
      "type": "choice",
      "position": "FILTRO 3",
      "pot": "100bb",
      "villain": "Conectividad real",
      "heroCards": [
        "Jd",
        "9d"
      ],
      "boardCards": [],
      "question": "Según el Filtro 3 de la lección 12.5, ¿cuántos huecos (gaps) máximo debe tener una mano suited para generar escaleras y combo draws con fluidez?",
      "options": [
        "Entre 3 y 4 huecos (ej. J6s, T5s)",
        "0 o 1 hueco (ej. 98s, J9s, A5s)",
        "Los huecos no influyen en la conectividad",
        "Solo 0 huecos; los 1-gappers no hacen escaleras"
      ],
      "correctIndex": 1,
      "explanation": "Las manos con 0 o 1 hueco (como 98s, J9s o A5s hacia la rueda) conservan alta conectividad para flopear proyectos de escalera y combo draws."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS PREFLOP",
      "pot": "100bb",
      "villain": "Arquetipo moderno",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [
        "Kh",
        "4h",
        "2c"
      ],
      "question": "En la síntesis ejecutiva de la Unidad 12, A♥ 5♥ en K♥ 4♥ 2♣ aparece como el 'arquetipo moderno'. ¿Qué combina exactamente en este flop?",
      "options": [
        "Solo pareja baja sin mejora",
        "Escalera hecha y proyecto de Full House",
        "Blocker al As, proyecto al color máximo (Nut Flush) y gutshot a la rueda (3)",
        "Dos overcards limpias sin proyecto de color"
      ],
      "correctIndex": 2,
      "explanation": "A♥ 5♥ reúne blocker al As, Nut Flush Draw en corazones y gutshot al 3 para la escalera rueda (A-2-3-4-5)."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS PREFLOP",
      "pot": "100bb",
      "villain": "Columna vertebral del rango",
      "heroCards": [
        "Qc",
        "Jc"
      ],
      "boardCards": [],
      "question": "¿Qué familia de manos constituye la columna vertebral de todo rango preflop sólido según la síntesis de la Unidad 12?",
      "options": [
        "Los Ases offsuit bajos (A2o–A7o)",
        "Solo las parejas 22–66",
        "Los 3-gappers offsuit (95o, 84o)",
        "Las Suited Broadways (como KQs, QJs, JTs, ATs+)"
      ],
      "correctIndex": 3,
      "explanation": "Las Suited Broadways combinan cartas altas fuertes, potencial de color alto y conectividad a escaleras, siendo el núcleo de cualquier rango sólido."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS PREFLOP",
      "pot": "100bb",
      "villain": "Ahorro inmediato de ciegas",
      "heroCards": [
        "Kh",
        "9c"
      ],
      "boardCards": [],
      "question": "Según la lección 12.5, ¿cuál es la forma más rápida de dejar de perder ciegas preflop inmediatamente?",
      "options": [
        "Evitar entrar con manos offsuit dominadas (como KTo, A7o, K9o en malos spots)",
        "Subir a 5bb todas tus parejas",
        "Jugar únicamente AA y KK",
        "Igualar todas las 3-Bets con cualquier suited"
      ],
      "correctIndex": 0,
      "explanation": "Podar las manos offsuit dominadas (12 combos frágiles por mano) elimina de golpe una de las mayores sangrías de EV preflop."
    }
  ],
  "13.1": [
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Outs brutos vs limpios",
      "heroCards": [
        "Qh",
        "9c"
      ],
      "boardCards": [
        "Js",
        "Ts",
        "4d"
      ],
      "question": "Tienes Q♥ 9♣ (escalera abierta = 8 outs brutos) en el Flop J♠ T♠ 4♦. ¿Qué dos cartas específicas son 'outs sucios' que debes descontar si el rival tiene proyectos de picas?",
      "options": [
        "El K♦ y el 8♥",
        "El K♠ y el 8♠ porque completan un posible color de picas rival",
        "La Q♠ y el 9♠",
        "El J♣ y el T♦"
      ],
      "correctIndex": 1,
      "explanation": "Aunque K♠ y 8♠ completan tu escalera, simultáneamente completan color de picas para el rival, reduciendo tus outs limpios de 8 a ~6."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Board emparejado",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [
        "Kh",
        "Kc",
        "9h"
      ],
      "question": "Tienes proyecto al color máximo (A♥ 5♥) en K♥ K♣ 9♥. ¿Por qué tus 9 outs de corazones están parcialmente sucios?",
      "options": [
        "Porque el As de corazones no cuenta en mesa doblada",
        "Porque en mesa doblada el color no vale",
        "Porque cartas que doblen el board o el rango rival (como K9, 99 o Kx) pueden completar Full House superior a tu color",
        "Porque solo quedan 5 corazones en la baraja"
      ],
      "correctIndex": 2,
      "explanation": "En un board emparejado como K-K-9, algunos de tus corazones o del runout pueden completar Full House para manos rivales con un Rey o una pareja."
    },
    {
      "type": "slider",
      "position": "FLOP (ALL-IN)",
      "pot": "BOTE: 24bb",
      "villain": "Regla del 4 corregida (12 outs)",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "9d",
        "8c",
        "2d"
      ],
      "question": "Tienes 12 outs limpios en el Flop (9 de color + 3 de gutshot) y vas all-in. Aplicando la fórmula corregida para 9+ outs: (Outs × 4) - (Outs - 8), ¿cuál es tu equidad real aproximada?",
      "correctPercent": 44,
      "tolerance": 2,
      "explanation": "Con 9 o más outs en Flop aplica (Outs × 4) - (Outs - 8): (12 × 4) - (12 - 8) = 48 - 4 = 44%."
    },
    {
      "type": "slider",
      "position": "FLOP (ALL-IN)",
      "pot": "BOTE: 30bb",
      "villain": "Combo Draw 15 outs",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [
        "9h",
        "6c",
        "2h"
      ],
      "question": "Tienes Combo Draw de 15 outs (9 de color + 8 de OESD menos 2 repetidas) y vas all-in en el Flop. Usando (Outs × 4) - (Outs - 8), ¿qué porcentaje de equidad real obtienes?",
      "correctPercent": 53,
      "tolerance": 2,
      "explanation": "Para 15 outs en el Flop: (15 × 4) - (15 - 8) = 60 - 7 = 53% (valor exacto 54.1%), no 60%."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Doble backdoor draw",
      "heroCards": [
        "As",
        "Js"
      ],
      "boardCards": [
        "Qs",
        "9d",
        "4c"
      ],
      "question": "En el Flop tienes simultáneamente un proyecto backdoor de color y un proyecto backdoor de escalera. ¿Cuántos outs equivalentes suman aproximadamente juntos?",
      "options": [
        "0 outs porque necesitan dos cartas seguidas",
        "6 outs completos",
        "9 outs completos",
        "~2.5 a 3 outs extra (~6%–10% de equidad)"
      ],
      "correctIndex": 3,
      "explanation": "Un proyecto backdoor aporta ~1.5 outs (~3%–4%); combinar backdoor flush + backdoor straight añade ~2.5 a 3 outs (~6%–10% de equidad)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 14bb",
      "villain": "Sin doble conteo",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "8d",
        "7c",
        "2d"
      ],
      "question": "Con T♦ 9♦ en 8♦ 7♣ 2♦ tienes proyecto de color (9 outs) y escalera abierta (8 outs). ¿Por qué el total exacto es 15 outs y no 17?",
      "options": [
        "Porque el 6♦ y el J♦ completan escalera de color y ya se contaron dentro de los 9 diamantes",
        "Porque en el Flop siempre se restan 2 outs por el rake",
        "Porque el 8♦ bloquea dos cartas de escalera",
        "Porque una escalera abierta solo tiene 6 outs"
      ],
      "correctIndex": 0,
      "explanation": "El J♦ y el 6♦ pertenecen a ambos proyectos; contarlos dos veces inflaría falsamente tu cálculo a 17 outs en lugar de los 15 reales."
    }
  ],
  "13.2": [
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 8bb",
      "villain": "CO hace C-Bet 33% pot",
      "heroCards": [
        "As",
        "Js"
      ],
      "boardCards": [
        "Ks",
        "Td",
        "4c"
      ],
      "question": "Pagas IP en BTN con A♠ J♠ y el Flop es K♠ T♦ 4♣. CO apuesta 33% pot (exige 20% de equidad). Sumando gutshot (4), backdoor nut flush (~1.5) y overcard al As (~1.5), ¿cuántos outs efectivos tienes y qué debes hacer?",
      "options": [
        "Solo 4 outs (16%): Fold directo",
        "~7 outs efectivos (~28% de equidad): Call/Float IP claramente +EV",
        "12 outs limpios (48%): All-in directo",
        "2 outs efectivos: Fold inmediato"
      ],
      "correctIndex": 1,
      "explanation": "Gutshot a la Q (4) + backdoor nut flush (~1.5) + overcard parcial al As (~1.5) = ~7 outs efectivos (~28%), muy por encima del 20% que pide la C-Bet de 33%."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 6bb",
      "villain": "BTN hace C-Bet 33% pot",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5c",
        "2h"
      ],
      "question": "Defiendes BB con 7♥ 6♥ en Flop 8♥ 5♣ 2♥ (15 outs = ~53%–54% de equidad). BTN apuesta 33% pot. ¿Por qué el Check-Raise semi-bluff supera al Check-Call pasivo?",
      "options": [
        "Porque con 15 outs tienes 90% de equidad en Flop",
        "Porque si haces Check-Call pierdes tu derecho a apostar en el River",
        "Porque eres favorito incluso contra Top Pair, sumas Fold Equity inmediata y evitas que un ladrillo en Turn recorte tu equidad a la mitad OOP",
        "Porque BTN siempre foldeará Top Pair ante un Check-Raise"
      ],
      "correctIndex": 2,
      "explanation": "Con ~54% de equidad OOP, hacer Check-Raise capitaliza tu fuerza en el Flop sumando Fold Equity inmediata y resuelve tu desventaja posicional."
    },
    {
      "type": "slider",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 14bb",
      "villain": "Ladrillo en Turn tras Check-Call",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5c",
        "2h",
        "Kc"
      ],
      "question": "Elegiste hacer Check-Call pasivo OOP en el Flop con tu Combo Draw de 15 outs (7♥ 6♥ en 8♥ 5♣ 2♥) y cae un ladrillo (K♣) en el Turn. ¿A qué porcentaje aproximado cae tu equidad ahora con solo una carta por salir?",
      "correctPercent": 30,
      "tolerance": 3,
      "explanation": "Al fallar el Turn solo queda el River: tu equidad cae prácticamente a la mitad, pasando de ~54% a ~30%–32% (15 × 2 = 30%), y sigues OOP sin iniciativa."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB",
      "pot": "BOTE: 12bb",
      "villain": "Pica salvadora en Turn",
      "heroCards": [
        "As",
        "Js"
      ],
      "boardCards": [
        "Ks",
        "Td",
        "4c",
        "3s"
      ],
      "question": "Flotaste la C-Bet pequeña en Flop K♠ T♦ 4♣ con A♠ J♠ por tus backdoors y en el Turn cae el 3♠. ¿En qué se ha transformado tu mano ahora?",
      "options": [
        "Sigue siendo solo una gutshot de 4 outs",
        "Debes foldear ante cualquier apuesta del rival",
        "Tu mano empeoró porque el 3♠ ensucia tu gutshot",
        "Ahora tienes 12+ outs (Nut Flush Draw + gutshot + posible As) y posición para presionar"
      ],
      "correctIndex": 3,
      "explanation": "Esa es la magia de flotar IP con backdoors: cualquier pica en el Turn dispara tu mano a 12+ outs con ventaja posicional."
    },
    {
      "type": "choice",
      "position": "BB OOP vs CO",
      "pot": "BOTE: 7bb",
      "villain": "Combo Draw de 12–15 outs OOP",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Ts",
        "7d",
        "3s"
      ],
      "question": "Estás OOP en BB con 9♠ 8♠ en T♠ 7♦ 3♠ frente a una C-Bet de CO. Si haces Check-Raise y CO te resube all-in en el Flop, ¿estás en problemas?",
      "options": [
        "No: con 15 outs (~54% de equidad) vas por delante o en coin-flip incluso contra manos hechas fuertes, por lo que ir all-in es rentable",
        "Sí, debes foldear inmediatamente porque no tienes pareja hecha",
        "Sí, porque solo tienes un 30% de equidad en el Flop",
        "Solo puedes pagar si el rival muestra un farol"
      ],
      "correctIndex": 0,
      "explanation": "Con un Combo Draw de 15 outs tienes ~53%–54% de equidad Flop a River: si te pagan o empujan all-in, vas al Turn con más de la mitad del bote en equidad."
    },
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 7bb",
      "villain": "Decisión marginal IP",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4h"
      ],
      "question": "Jugando IP frente a una C-Bet pequeña de 33% pot, ¿qué factor suele marcar la diferencia entre un Fold pasivo y un Call/Float rentable?",
      "options": [
        "Tener exactamente 100bb o más en el stack",
        "Los medios outs de proyectos backdoor (color/escalera) sumados a una gutshot u overcard",
        "Que el rival haya ganado la mano anterior",
        "Hacer min-raise siempre para ver dónde estás"
      ],
      "correctIndex": 1,
      "explanation": "Frente a apuestas de 33% pot (solo 20% requerido), los ~1.5 outs de un backdoor flush/straight inclinan la balanza a favor de un Float IP muy rentable."
    }
  ],
  "13.3": [
    {
      "type": "choice",
      "position": "BB vs UTG",
      "pot": "BOTE: 10bb",
      "villain": "UTG hace C-Bet fuerte (75% pot)",
      "heroCards": [
        "Kd",
        "Jc"
      ],
      "boardCards": [
        "9s",
        "6h",
        "2c"
      ],
      "question": "Pagaste a UTG con K♦ J♣ en Flop 9♠ 6♥ 2♣ y UTG apuesta fuerte. ¿Por qué NO debes contar 6 outs limpios por tus dos overcards?",
      "options": [
        "Porque las overcards nunca mejoran tu mano en el Turn",
        "Porque solo quedan 2 Reyes y 2 Jotas en la baraja",
        "Porque un Rey o una Jota a menudo te entregan dominado a AK, KQ, AJ o QQ; tus outs reales rondan 2 a 3, no 6",
        "Porque UTG nunca apuesta con parejas mayores a 99"
      ],
      "correctIndex": 2,
      "explanation": "Frente a un rango fuerte de UTG apostando grande, tus overcards están fuertemente dominadas: descuéntalas al 30%–50% (solo 2–3 outs reales)."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 18bb",
      "villain": "Rival mete 2º barril fuerte",
      "heroCards": [
        "7s",
        "6s"
      ],
      "boardCards": [
        "Qs",
        "Qd",
        "8s",
        "2c"
      ],
      "question": "Con 7♠ 6♠ en Q♠ Q♦ 8♠ 2♣ enfrentas agresión fuerte en Turn. ¿Qué fuga clásica cometes si pagas contando 9 outs limpios de color?",
      "options": [
        "Debes multiplicar 9 × 4 en el Turn",
        "Subestimas que tienes escalera abierta al 5",
        "Olvidas que 76s tiene ventaja de rango en boards con Q-Q",
        "Ignoras que parte de tus picas están muertas (drawing dead) contra Full Houses (QQ/88/Q8) o proyectos de color mayores como A♠ K♠"
      ],
      "correctIndex": 3,
      "explanation": "Perseguir un color bajo en mesa emparejada ante acción pesada es una fuga grave: descuenta 30%–50% de tus outs por riesgo de Full House y overflush."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Rival apuesta 75% pot (stacks 100bb)",
      "heroCards": [
        "Ah",
        "Qh"
      ],
      "boardCards": [
        "Kh",
        "7h",
        "2c"
      ],
      "question": "Estás en el Flop con 9 outs de color (stacks profundos de 100bb) y el rival apuesta 75% pot. ¿Por qué NO debes usar la Regla del 4 (36%) para decidir si pagas?",
      "options": [
        "Porque la Regla del 4 solo aplica cuando vas a ver Turn Y River sin pagar otra apuesta gigante (ej. All-in); si el rival volverá a apostar fuerte en Turn, usa Outs × 2 (~18%–20%) para ver una calle",
        "Porque en el Flop siempre se divide entre 4",
        "Porque un proyecto de color al As solo tiene 7 outs",
        "Porque la Regla del 4 solo sirve para escaleras"
      ],
      "correctIndex": 0,
      "explanation": "Multiplicar por 4 en el Flop asume ver ambas calles gratis (all-in). Si enfrentarás otro barril en el Turn, evalúa una sola calle con la Regla del 2."
    },
    {
      "type": "slider",
      "position": "TURN",
      "pot": "BOTE: 16bb",
      "villain": "Cálculo fino en Turn (9 outs)",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "8d",
        "3c",
        "5s"
      ],
      "question": "En el Turn solo quedan 46 cartas desconocidas y tienes 9 outs limpios al color máximo (9 ÷ 46). ¿Qué porcentaje exacto de equidad (redondeado al entero) tienes para el River?",
      "correctPercent": 20,
      "tolerance": 2,
      "explanation": "En el Turn, 9 / 46 = 19.57% ≈ 20% (usando la Regla del 2 da 18% y con el factor fino ×2.2 da 19.8%)."
    },
    {
      "type": "choice",
      "position": "FLOP MULTIWAY",
      "pot": "BOTE: 12bb",
      "villain": "3 jugadores en el bote",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "3d"
      ],
      "question": "Juegas un bote multiway (3 jugadores) con 6♠ 5♠ en K♠ 9♠ 3♦. Según la tabla mental de descuentos de la lección 13.3, ¿qué ajuste debes hacer?",
      "options": [
        "Sumar +2 outs por haber más dinero en el bote",
        "Descontar 1–2 outs a tu proyecto de color bajo por el alto riesgo de chocar contra un overflush rival",
        "Contar 11 outs incluyendo el 6 y el 5 como limpios",
        "Subir siempre all-in en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "En botes multiway, los proyectos de color bajo (65s) sufren riesgo real de overflush; descuenta 1–2 outs antes de compararlos con las Pot Odds."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Descuento de overcards",
      "heroCards": [
        "Ac",
        "7d"
      ],
      "boardCards": [
        "Ts",
        "8h",
        "4c"
      ],
      "question": "Tienes A♣ 7♦ en T♠ 8♥ 4♣ frente a una apuesta fuerte. ¿Qué error cometes si cuentas 6 outs limpios (tres Ases + tres 7s)?",
      "options": [
        "Solo debes descontar el As pero contar los tres 7s completos",
        "En realidad tienes 8 outs porque puedes ligar escalera",
        "El 7 casi nunca gana y el As suele estar dominado; debes descontar las overcards al 30%–50% de su valor nominal (1.5 a 3 outs reales)",
        "No hay error: dos cartas vivas siempre valen 6 outs limpios"
      ],
      "correctIndex": 2,
      "explanation": "Con A7o ante agresión fuerte, el 7 rara vez gana y el As suele ir dominado por AT/AJ/AQ/AK: reduce tus outs a 1.5–3 reales."
    }
  ],
  "13.4": [
    {
      "type": "choice",
      "position": "FLOP MONOCOLOR",
      "pot": "BOTE: 12bb",
      "villain": "Set contra posible color hecho",
      "heroCards": [
        "9d",
        "9c"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4h"
      ],
      "question": "Flopeas set de nueves (9♦ 9♣) en un board monocolor K♥ 9♥ 4♥ contra un rival que podría tener ya color hecho. ¿Cuántos outs limpios tienes en el Flop y cuántos en el Turn para mejorar a Full House o Póker?",
      "options": [
        "4 outs en Flop y 6 en Turn",
        "3 outs en Flop y 7 en Turn",
        "9 outs en Flop y 12 en Turn",
        "7 outs en Flop y 10 outs en Turn"
      ],
      "correctIndex": 3,
      "explanation": "En el Flop tienes 7 outs (un 9 + tres K + tres 4); si el Turn no te ayuda ni completa tu mano, esa nueva carta añade 3 outs más para doblarse, sumando 10 outs en Turn."
    },
    {
      "type": "choice",
      "position": "FLOP MONOCOLOR",
      "pot": "BOTE: 10bb",
      "villain": "Un solo corazón en mano",
      "heroCards": [
        "Jh",
        "Tc"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4h"
      ],
      "question": "El Flop es monocolor K♥ 9♥ 4♥ y tienes J♥ T♣ (sin el A♥). ¿Por qué tus outs de corazón para completar color son muy sucios?",
      "options": [
        "Porque cualquier A♥ x en el rango rival te domina con un color superior si cae un 4º corazón",
        "Porque con una sola carta del palo no puedes hacer color",
        "Porque el J♥ bloquea la escalera",
        "Porque en boards monocolor solo gana el Full House"
      ],
      "correctIndex": 0,
      "explanation": "Sin el A♥ en boards monocolor, tu J♥ corre un riesgo enorme de chocar contra A♥ x o Q♥ x cuando cae el cuarto corazón."
    },
    {
      "type": "choice",
      "position": "FLOP MULTIWAY",
      "pot": "BOTE: 15bb",
      "villain": "4 jugadores en la mano",
      "heroCards": [
        "7d",
        "6c"
      ],
      "boardCards": [
        "Ts",
        "9h",
        "8d"
      ],
      "question": "En un bote Multiway (4 jugadores) flopeas escalera por la parte baja o buscas completarla con 7♦ 6♣ en T♠ 9♥ 8♦ (o proyectos no-nuts). ¿Por qué pierden tanto valor estos proyectos multiway?",
      "options": [
        "Porque las cartas del mazo se reparten distinto con 4 jugadores",
        "Porque aumenta exponencialmente la probabilidad de chocar contra una escalera o proyecto superior (como QJ o J7)",
        "Porque en botes multiway no se puede apostar en el Turn",
        "Porque 76 solo tiene 4 outs en ese board"
      ],
      "correctIndex": 1,
      "explanation": "Contra 3+ rivales, los proyectos que no apuntan a las Nuts (colores bajos o escaleras por abajo) chocan con mucha mayor frecuencia contra jugadas superiores."
    },
    {
      "type": "choice",
      "position": "TURN VS NIT",
      "pot": "BOTE: 20bb",
      "villain": "Un Nit te hace Check-Raise en Turn",
      "heroCards": [
        "Ah",
        "Ks"
      ],
      "boardCards": [
        "Qh",
        "8d",
        "3c",
        "5s"
      ],
      "question": "Tienes A♥ K♠ (overcards) y un Nit muy pasivo te hace Check-Raise fuerte en el Turn de Q♥ 8♦ 3♣ 5♠. Según la lección 13.4, ¿cuánto valen tus outs de As y Rey aquí?",
      "options": [
        "6 outs limpios completos (12%)",
        "4 outs limpios",
        "Prácticamente 0 outs: su rango está concentrado en sets o dobles máximas, anulando el valor de una simple pareja",
        "9 outs porque AK es mano premium"
      ],
      "correctIndex": 2,
      "explanation": "Contra una subida en Turn de un Nit, su rango se concentra en sets, dobles o colores hechos: tus outs de overcard valen 0."
    },
    {
      "type": "choice",
      "position": "FLOP VS LAG",
      "pot": "BOTE: 10bb",
      "villain": "Maníaco/LAG con rango ancho",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Tc",
        "7h",
        "2s"
      ],
      "question": "Enfrentas una apuesta de un jugador LAG/maníaco con rango muy amplio en T♣ 7♥ 2♠ teniendo tú A♠ K♦. ¿Cómo evalúas tus 6 outs de As y Rey?",
      "options": [
        "Valen 0 igual que contra un Nit",
        "Solo valen los Reyes, nunca los Ases",
        "Debes descontarlos a 1 out",
        "Suelen estar completamente limpios (~6 outs reales) porque su rango incluye decenas de parejas medias y faroles peores"
      ],
      "correctIndex": 3,
      "explanation": "Contra un LAG de rango ancho, tus overcards altas (AK/AQ) están casi siempre limpias y ganan la inmensa mayoría de veces que conectan."
    },
    {
      "type": "choice",
      "position": "TURN VS NIT",
      "pot": "BOTE: 22bb",
      "villain": "Mesa doblada vs agresión de Nit",
      "heroCards": [
        "8d",
        "7d"
      ],
      "boardCards": [
        "Jd",
        "Jc",
        "5d",
        "2s"
      ],
      "question": "En J♦ J♣ 5♦ 2♠ tienes proyecto de color con 8♦ 7♦ y un Nit te resube fuerte en el Turn. ¿Qué ajuste de limpieza exige este perfil?",
      "options": [
        "Aplicar el descuento máximo: su rango está repleto de Full Houses (55, J5) o colores mayores, ensuciando gravemente tus diamantes",
        "Contar los 9 diamantes como limpios porque el 2♠ es inofensivo",
        "Sumar 6 outs más por el 8 y el 7",
        "Pagar siempre porque el bote es grande"
      ],
      "correctIndex": 0,
      "explanation": "Ante agresión fuerte de un Nit en mesa doblada, un color bajo tiene outs extremadamente sucios y debe descontarse al máximo."
    }
  ],
  "13.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO OUTS",
      "pot": "BOTE: 12bb",
      "villain": "Secuencia de 3 pasos",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "6h",
        "2c"
      ],
      "question": "Según el protocolo rápido en 3 pasos (13.5), ¿en qué orden exacto debes estimar tu equidad antes de hacer clic en Call?",
      "options": [
        "1. Multiplicar por 4, 2. Mirar las cartas del rival, 3. Contar outs",
        "1. Contar outs brutos sin duplicar (+ backdoors), 2. Restar outs sucios, 3. Convertir a % con Regla 2 / 4 ajustada",
        "1. Calcular Fold Equity, 2. Contar outs sucios, 3. Sumar 10% por posición",
        "1. Multiplicar siempre por 2 en Flop, 2. Ignorar backdoors, 3. Pagar"
      ],
      "correctIndex": 1,
      "explanation": "El protocolo en 3 pasos es: 1) Conteo bruto sin duplicar (+1.5 por backdoor), 2) Filtro de limpieza (restar outs sucios) y 3) Regla 2 o Regla 4 ajustada."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Par + Proyecto de Color",
      "heroCards": [
        "Kh",
        "9h"
      ],
      "boardCards": [
        "9c",
        "6h",
        "2h"
      ],
      "question": "Con K♥ 9♥ en 9♣ 6♥ 2♥ tienes pareja media + proyecto de color (y el Rey como kicker/dobles). ¿Cuántos outs brutos estándar asigna el protocolo 13.5 a 'Par + Flush Draw' (cuando buscas color, trío o dobles)?",
      "options": [
        "9 outs",
        "17 outs",
        "14 outs (9 de color + 2 de trío + 3 de dobles con tu otra carta)",
        "11 outs"
      ],
      "correctIndex": 2,
      "explanation": "Un Par + Flush Draw típico suma 14 outs brutos: 9 cartas de color + 2 cartas para trío + 3 cartas para dobles con tu kicker (sin duplicar)."
    },
    {
      "type": "slider",
      "position": "TURN",
      "pot": "BOTE: 14bb",
      "villain": "Tabla maestra: Gutshot en Turn",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "Th",
        "4c",
        "2s"
      ],
      "question": "Según la tabla maestra de referencia de la lección 13.5, tienes una Gutshot limpia (4 outs) en el Turn. ¿Qué porcentaje exacto aproximado de equidad tienes para el River?",
      "correctPercent": 9,
      "tolerance": 2,
      "explanation": "Una Gutshot (4 outs) tiene ~8.7% en el Turn (4 / 46 ≈ 8.7%) y ~16.5% de Flop a River."
    },
    {
      "type": "slider",
      "position": "FLOP (ALL-IN)",
      "pot": "BOTE: 20bb",
      "villain": "Tabla maestra: OESD Flop a River",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [
        "9d",
        "8c",
        "2h"
      ],
      "question": "Según la tabla maestra de referencia (13.5), tienes una escalera abierta limpia (OESD, 8 outs) en el Flop y vas all-in. ¿Qué porcentaje exacto aproximado de equidad tienes de Flop a River?",
      "correctPercent": 32,
      "tolerance": 2,
      "explanation": "Una OESD limpia (8 outs) completa de Flop a River el ~31.5% de las veces (y ~17.4% en el Turn)."
    },
    {
      "type": "slider",
      "position": "TURN",
      "pot": "BOTE: 22bb",
      "villain": "Tabla maestra: Combo Draw 15 outs en Turn",
      "heroCards": [
        "9c",
        "8c"
      ],
      "boardCards": [
        "Tc",
        "7d",
        "2c",
        "Ks"
      ],
      "question": "Según la tabla maestra (13.5), llegas al Turn con un Combo Draw limpio de 15 outs (9 tréboles de color + 6 cartas de escalera no repetidas). ¿Qué porcentaje exacto aproximado tienes en el River?",
      "correctPercent": 33,
      "tolerance": 2,
      "explanation": "15 outs en el Turn equivalen a 15 / 46 = 32.6% ≈ 33% de completar en el River (frente al 54.1% de Flop a River)."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Tabla maestra: Gutshot vs FD",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Jd",
        "5d",
        "3c"
      ],
      "question": "¿Qué par de cifras exactas de la tabla maestra 13.5 corresponde a un Flush Draw limpio (9 outs) de Flop a River y en el Turn respectivamente?",
      "options": [
        "~31.5% Flop a River | ~17.4% en Turn",
        "~45% Flop a River | ~25% en Turn",
        "~28% Flop a River | ~14% en Turn",
        "~35% Flop a River | ~19.6% en Turn"
      ],
      "correctIndex": 3,
      "explanation": "Memoriza la referencia clave: Flush Draw (9 outs) = ~35% Flop a River y ~19.6% en Turn."
    }
  ],
  "14.1": [
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Apuesta 25% pot (5bb)",
      "heroCards": [
        "As",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "Td",
        "6c",
        "3h",
        "2d"
      ],
      "question": "El rival apuesta 5bb en un bote de 20bb (25% pot). Según la escala rápida de Pot Odds (14.1), ¿qué porcentaje mínimo de equidad necesitas para que el Call sea break-even?",
      "correctPercent": 17,
      "tolerance": 2,
      "explanation": "Call / Bote_Final = 5 / (20 + 5 + 5) = 5 / 30 = 16.7% ≈ 17%."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 16bb",
      "villain": "Apuesta 75% pot (12bb)",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "4c",
        "2h",
        "9d"
      ],
      "question": "El rival dispara 12bb en un bote de 16bb (75% pot). ¿Qué porcentaje mínimo de equidad te exigen las Pot Odds?",
      "correctPercent": 30,
      "tolerance": 2,
      "explanation": "12 / (16 + 12 + 12) = 12 / 40 = 30.0% exacto."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 10bb",
      "villain": "Cálculo de Implied Odds",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [
        "Tc",
        "9d",
        "2c",
        "Ks"
      ],
      "question": "Bote de 10bb, el rival apuesta 5bb (pagas 5bb para un bote final de 20bb) y tienes 20% de equidad. Usando Extra = (Call / Equidad) - Bote_Final_Actual, ¿cuántas bb extra necesitas cobrar en River cuando ligues?",
      "options": [
        "5bb extra promedio: (5 / 0.20) - 20 = 25 - 20 = 5bb",
        "0bb extra, ya tienes Pot Odds directas",
        "10bb extra promedio",
        "15bb extra promedio"
      ],
      "correctIndex": 0,
      "explanation": "Extra_necesario = (5 / 0.20) - 20 = 25 - 20 = 5bb extra que deberás extraer en promedio en el River las veces que completes tu proyecto."
    },
    {
      "type": "slider",
      "position": "RIVER (FAROL)",
      "pot": "BOTE: 20bb",
      "villain": "Farol puro de 75% pot (15bb)",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4h",
        "2s",
        "Jh"
      ],
      "question": "Planeas un farol puro (0% equidad al showdown) apostando 15bb en un bote de 20bb (75% pot). Usando FE_mín = B / (P + B), ¿qué porcentaje mínimo de veces debe foldear el rival?",
      "correctPercent": 43,
      "tolerance": 2,
      "explanation": "FE_mín = 15 / (20 + 15) = 15 / 35 = 42.9% ≈ 43%."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Fórmula de EV",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "4d",
        "3h",
        "7c"
      ],
      "question": "El rival apuesta 10bb en un bote de 20bb (ganancia neta si aciertas = 30bb; coste del call = 10bb). Si ganas exactamente el 30% de las veces, ¿cuál es el EV de pagar?",
      "options": [
        "-2bb: debes foldear porque 30% es poco",
        "+2bb: (0.30 × 30) - (0.70 × 10) = 9 - 7 = +2bb",
        "0bb exactos (break-even)",
        "+5bb"
      ],
      "correctIndex": 1,
      "explanation": "EV = (0.30 × 30bb) - (0.70 × 10bb) = 9bb - 7bb = +2bb. Como 30% supera las Pot Odds del 25%, el call es claramente +EV."
    },
    {
      "type": "slider",
      "position": "RIVER (FAROL)",
      "pot": "BOTE: 15bb",
      "villain": "Farol puro de 100% pot (15bb)",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [
        "Ac",
        "Td",
        "4s",
        "2c",
        "Kd"
      ],
      "question": "Metes un farol puro del tamaño del bote (15bb en bote de 15bb). ¿Qué porcentaje exacto de Fold Equity mínima exige la fórmula B / (P + B)?",
      "correctPercent": 50,
      "tolerance": 2,
      "explanation": "15 / (15 + 15) = 15 / 30 = 50% de folds necesarios para ser break-even."
    }
  ],
  "14.2": [
    {
      "type": "choice",
      "position": "BTN IP vs UTG",
      "pot": "BOTE: 6bb",
      "villain": "UTG abre 2.5bb (100bb)",
      "heroCards": [
        "6s",
        "6c"
      ],
      "boardCards": [],
      "question": "Pagas IP en BTN con 6♠ 6♣ (100bb) contra apertura de UTG a 2.5bb buscando trío (~11.8%). ¿Por qué tus Implied Odds son tan altas en este spot?",
      "options": [
        "Porque UTG foldeará en el Flop el 90% de las veces",
        "Porque 66 gana el 60% de las veces sin ligar set",
        "Porque UTG tiene un rango cargado de AA–JJ y AK capaz de pagarte 30bb–80bb postflop, y tú hablas último para meter la apuesta de valor",
        "Porque tienes Pot Odds directas preflop para ligar set"
      ],
      "correctIndex": 2,
      "explanation": "Un rango fuerte rival (overpairs/AK) combinado con ventaja posicional IP y 100bb de stack maximiza tu capacidad de cobrar botes enormes al ligar set."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 18bb",
      "villain": "Cae el 3♥ en River",
      "heroCards": [
        "Ah",
        "8h"
      ],
      "boardCards": [
        "Kh",
        "7h",
        "2c",
        "Js",
        "3h"
      ],
      "question": "Pagaste en Turn OOP desde BB con A♥ 8♥ fuera de Pot Odds directas y cae el 3♥ en River completando tu color. ¿Cuál es el dilema estructural que destruye tus Implied Odds OOP?",
      "options": [
        "Que el 3♥ siempre completa escalera rival",
        "Que tu color al As puede perder contra un color al Rey",
        "Que en la BB no se puede apostar más del bote",
        "Si haces donk lead, el rival alerta foldea parejas simples; si pasas para check-raise, el rival hace check-back y cobras 0bb extra"
      ],
      "correctIndex": 3,
      "explanation": "OOP con un proyecto obvio que se completa en River quedas atrapado: si sales apostando asustas a sus manos medias, y si chequeas te dan check-back y cobras 0bb extra."
    },
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 12bb",
      "villain": "Gutshot oculta IP en Turn",
      "heroCards": [
        "9d",
        "7d"
      ],
      "boardCards": [
        "Tc",
        "8s",
        "3h",
        "2s"
      ],
      "question": "En Turn T♣ 8♠ 3♥ 2♠ tienes gutshot oculta al 6 con 9♦ 7♦ IP. ¿Por qué esta mano tiene mejores Implied Odds que un proyecto de color evidente OOP?",
      "options": [
        "Porque el 6 pasa desapercibido para Top Pair+ y, al estar IP, garantizas poder apostar por valor en River si el rival pasa",
        "Porque una gutshot tiene 15 outs en el Turn",
        "Porque 97d siempre gana si no cae el 6",
        "Porque el 2♠ bloquea las escaleras rivales"
      ],
      "correctIndex": 0,
      "explanation": "Un proyecto oculto jugado IP reúne las dos llaves de las Implied Odds: el rival no sospecha tu jugada al completarse y tú decides apostar en River aunque él haga check."
    },
    {
      "type": "choice",
      "position": "BB OOP vs CO",
      "pot": "BOTE: 14bb",
      "villain": "CO apuesta 75% pot en Turn",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "6h",
        "2d",
        "9s"
      ],
      "question": "Estás OOP en BB con proyecto de color (Q♥ T♥) en K♥ 6♥ 2♦ 9♠ y CO apuesta 75% pot (pide 30%, tienes ~19.6%). ¿Qué recomienda la lección 14.2 al jugar OOP?",
      "options": [
        "Pagar siempre esperando cobrar 40bb extra en River si cae corazón",
        "No sobreestimar Implied Odds OOP: exige precios cercanos a tus Pot Odds directas o usa semi-bluff antes de que tu mano quede cara arriba en River",
        "Hacer call y donk-betear 200% pot en cualquier River",
        "Foldear incluso si la apuesta fuera de 20% pot"
      ],
      "correctIndex": 1,
      "explanation": "OOP tus Implied Odds están severamente penalizadas; necesitas precios cercanos a tus Pot Odds reales o buscar Fold Equity con semi-bluff."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB",
      "pot": "BOTE: 16bb",
      "villain": "Ventaja IP al ligar en River",
      "heroCards": [
        "5s",
        "4s"
      ],
      "boardCards": [
        "As",
        "7d",
        "6c",
        "2h",
        "3d"
      ],
      "question": "En el River cae el 3♦ completando tu escalera oculta (5♠ 4♠) jugando IP. La BB hace Check con Top Pair (Ax). ¿Qué ventaja decisiva de estar IP acabas de cobrar?",
      "options": [
        "Obligas a la BB a mostrar sus cartas primero",
        "Puedes pasar detrás para no arriesgar fichas",
        "Puedes garantizar meter la apuesta de valor que el rival no hizo por ti",
        "Puedes recuperar las fichas perdidas en manos anteriores"
      ],
      "correctIndex": 2,
      "explanation": "Estar IP garantiza que nunca te quedarás sin apostar por valor cuando el rival chequea en el River tras completarse tu jugada oculta."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 10bb",
      "villain": "Comparativa IP oculto vs OOP obvio",
      "heroCards": [
        "Jd",
        "9d"
      ],
      "boardCards": [
        "Kd",
        "7d",
        "2c",
        "4s"
      ],
      "question": "¿Qué combinación produce las Implied Odds MÁS BAJAS posibles en el River?",
      "options": [
        "Proyecto oculto (set/gutshot) jugando IP con 150bb",
        "Set oculto en Flop seco jugando IP",
        "Proyecto de escalera abierta jugando IP contra un calling station",
        "Proyecto obvio (color a 3 o 4 cartas del palo) jugando OOP contra un rival atento"
      ],
      "correctIndex": 3,
      "explanation": "Un proyecto obvio jugado OOP sufre el peor escenario: al completarse, el rival alerta foldea ante donk-bets y hace check-back si tú pasas."
    }
  ],
  "14.3": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 40bb",
      "villain": "Falacia del Coste Hundido",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9h",
        "8h",
        "4c",
        "Jh"
      ],
      "question": "Ya metiste 18bb entre Flop y Turn con K♣ Q♦ y en River (bote 40bb) el rival apuesta 40bb (pide 33.3%). Estimas que solo ganas el 15% de las veces. ¿Por qué pensar 'ya metí 18bb, no puedo foldear' es un error?",
      "options": [
        "Porque las fichas ya invertidas pertenecen al bote, no a ti (Falacia del Coste Hundido); pagar 40bb con 15% frente al 33.3% requerido quema dinero",
        "Porque si pagas recuperas tus 18bb automáticamente",
        "Porque en River nunca debes foldear Top Pair",
        "Porque 18bb es menos de la mitad de 40bb"
      ],
      "correctIndex": 0,
      "explanation": "Resetea tu mente en cada calle: las fichas que ya entraron al bote son coste hundido. Evalúa solo el nuevo Call (40bb) frente al bote actual y tu probabilidad de ganar (15% < 33.3%)."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 16bb",
      "villain": "Implied Odds fantasma (stack corto)",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Jc",
        "7d",
        "2s",
        "3c"
      ],
      "question": "Tienes 18% de equidad en Turn (8 outs) y el rival apuesta 8bb en bote de 16bb (necesitas 25%, lo que exige ~12.4bb extra en River), pero al rival solo le quedan 6bb detrás. ¿Cuál es el veredicto matemático?",
      "options": [
        "Call porque tienes buena escalera abierta",
        "Fold: son Implied Odds fantasma, nunca puedes ganar más fichas de las que le quedan al stack efectivo (6bb < 12.4bb)",
        "Call porque las 6bb restantes doblan tu equidad",
        "Raise all-in porque tiene pocas fichas"
      ],
      "correctIndex": 1,
      "explanation": "Nunca asignes Implied Odds superiores al stack restante efectivo: si necesitas >12bb extra y solo quedan 6bb detrás, es matemáticamente imposible cubrir el déficit."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 18bb",
      "villain": "4º diamante en la mesa",
      "heroCards": [
        "Ad",
        "5c"
      ],
      "boardCards": [
        "Kd",
        "9d",
        "4d",
        "2s"
      ],
      "question": "Pagas en Turn fuera de Pot Odds esperando cobrar un bote gigante en River si cae un 4º diamante que complete tu color al As. ¿Por qué esto suele ser una 'implícita fantasma'?",
      "options": [
        "Porque el As de diamantes pierde contra K♦",
        "Porque con un solo diamante en la mano no haces color",
        "Porque el 4º diamante en la mesa es tan obvio que congela toda la acción y el rival dejará de pagarte",
        "Porque el 4º diamante reduce tus outs a 4"
      ],
      "correctIndex": 2,
      "explanation": "Cuanto más visible y aterradora sea la carta que completa tu jugada (como un 4-flush en la mesa), menos fichas extra te pagará el rival en River."
    },
    {
      "type": "choice",
      "position": "FLOP/TURN",
      "pot": "BOTE: 24bb",
      "villain": "Reverse Implied Odds (RIO)",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "8h",
        "4c",
        "2d"
      ],
      "question": "Llevas K♣ T♦ en K♠ 8♥ 4♣ 2♦ frente a un triple barril agresivo de un rival sólido. ¿Por qué esta mano sufre graves Reverse Implied Odds (RIO)?",
      "options": [
        "Porque las RIO solo afectan a proyectos de escalera",
        "Porque KTo nunca puede ganar en K-8-4",
        "Porque te faltan outs para color",
        "Porque cuando el rival tiene mejor Rey (AK/KQ/KJ) o dobles/set pierdes apuestas enormes con la segunda mejor mano"
      ],
      "correctIndex": 3,
      "explanation": "Las Reverse Implied Odds son las fichas extra que pierdes cuando conectas o mantienes la segunda mejor mano (como top pair con kicker dominado ante tres barriles)."
    },
    {
      "type": "choice",
      "position": "MULTIWAY",
      "pot": "BOTE: 15bb",
      "villain": "Proyecto de color bajo multiway",
      "heroCards": [
        "6d",
        "5d"
      ],
      "boardCards": [
        "Qd",
        "9d",
        "3s",
        "Tc"
      ],
      "question": "En un bote multiway persigues color bajo con 6♦ 5♦. ¿Cómo afectan las Reverse Implied Odds a tu cálculo de Implied Odds?",
      "options": [
        "Las vuelven negativas: cuando fallas pierdes tu call, y parte de las veces que ligas color pierdes el stack entero contra A♦ X♦ o K♦ X♦",
        "Las duplican porque hay más jugadores",
        "No influyen porque cualquier color es invencible",
        "Solo importan si el board está doblado"
      ],
      "correctIndex": 0,
      "explanation": "Si al ligar tu proyecto aún puedes perder un bote gigante contra nuts superiores (overflush), tus implícitas netas son negativas y no justifican pagar fuera de precio."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 14bb",
      "villain": "Cuándo asignar Implied Odds plenas",
      "heroCards": [
        "7s",
        "7c"
      ],
      "boardCards": [
        "Kh",
        "9d",
        "4s",
        "6c"
      ],
      "question": "Según la lista de verificación de la lección 14.3, ¿a qué tipo de jugadas puedes asignar Implied Odds positivas plenas?",
      "options": [
        "A cualquier pareja media con kicker bajo",
        "A jugadas cercanas a las Nuts y bien disimuladas (sets, escaleras internas con ambas cartas privadas o nut flush draws) con stack detrás",
        "A proyectos de color bajo en botes de 4 jugadores",
        "A overcards dominadas cuando al rival le quedan 5bb"
      ],
      "correctIndex": 1,
      "explanation": "Solo asigna Implied Odds plenas cuando haya stack suficiente detrás, la carta sea disimulada y apuntes cerca de las Nuts sin riesgo de RIO."
    }
  ],
  "14.4": [
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 8bb",
      "villain": "Micro-apuesta 25% pot (2bb)",
      "heroCards": [
        "Qh",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "3h"
      ],
      "question": "Enfrentas una micro-apuesta de 25% pot (2bb en bote de 8bb) con una simple gutshot a la J (Q♥ T♦ en K♠ 9♣ 3♥). ¿Qué efecto tiene este sizing tan pequeño?",
      "options": [
        "Te obliga a hacer Check-Raise all-in",
        "Exige 33.3% de equidad, así que debes foldear toda gutshot",
        "Exige solo 16.7% de equidad, haciendo que incluso gutshots, parejas bajas o dos overcards limpias tengan Call directo +EV casi sin necesitar implícitas",
        "Reduce tus outs de gutshot a 2"
      ],
      "correctIndex": 2,
      "explanation": "Ante micro-bets (20%–33% pot = 14%–20% requerido), las Pot Odds son tan generosas que defiendes amplio con gutshots, parejas débiles y backdoors IP."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 20bb",
      "villain": "Overbet 150% pot (30bb)",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3h",
        "4d"
      ],
      "question": "El rival mete una overbet de 150% pot (30bb en bote de 20bb) y tienes proyecto de color puro en Turn (~19.6% equidad). ¿Por qué debes foldear aquí?",
      "options": [
        "Porque 30bb es más del 50% de tu stack",
        "Porque solo pide 25% pero el color no es al As",
        "Porque nunca se paga una overbet en el Turn con ninguna mano",
        "Porque pide 37.5% de equidad directa y además la overbet devora el SPR dejando muy pocas fichas detrás para cobrar implícitas en River"
      ],
      "correctIndex": 3,
      "explanation": "Una overbet de 125%–150% pot exige 35.7%–37.5% directo y consume el stack restante: foldea proyectos débiles y paga solo con bluff-catchers élite o combo draws."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Vs Calling Station (recreacional pasivo)",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "Ac",
        "Kd",
        "9c",
        "3h",
        "2d"
      ],
      "question": "Fallaste tu proyecto en River contra un Calling Station que paga todo con cualquier pareja. ¿Cómo se comportan aquí tus Implied Odds previas y tu Fold Equity actual?",
      "options": [
        "Altas Implied Odds cuando ligas, pero casi cero Fold Equity → elimina faroles puros y cobra valor pesado cuando conectes",
        "Bajas Implied Odds y altísima Fold Equity → dispara un farol grande",
        "Tanto Implied Odds como Fold Equity son 50%",
        "Debes farolear pequeño (25% pot) para que foldee"
      ],
      "correctIndex": 0,
      "explanation": "Contra un Calling Station tus Implied Odds se disparan al ligar, pero tu Fold Equity cae cerca de cero: no farolees sin equidad."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 16bb",
      "villain": "Vs Nit / Tight-pasivo en carta de miedo",
      "heroCards": [
        "Ah",
        "5d"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4c",
        "Ts"
      ],
      "question": "Enfrentas a un Nit disciplinado en un Turn peligroso (completa la 3ª pica y escaleras). ¿Qué ajuste explotativo enseña la lección 14.4 contra este perfil?",
      "options": [
        "Pagar proyectos fuera de odds esperando implícitas gigantes",
        "Aprovechar que su Fold Equity sube por encima de B/(P+B) atacando cartas de miedo con bluffs baratos, sabiendo que sus implícitas si ligas serán bajas",
        "Nunca farolear a un Nit en cartas de miedo",
        "Apostar 200% pot solo con pareja baja"
      ],
      "correctIndex": 1,
      "explanation": "Un Nit foldea disciplinadamente ante cartas de miedo (alta Fold Equity para bluffs baratos), pero precisamente por eso te dará bajas Implied Odds en boards obvios."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 30bb",
      "villain": "Vs Maníaco / LAG en River",
      "heroCards": [
        "Qc",
        "Jc"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "5h",
        "2c",
        "3s"
      ],
      "question": "Llegas al River (sin más calles por jugar) contra un Maníaco/LAG que dispara 100% pot con montones de faroles. ¿Qué manda ahora en tu decisión con Q♣ J♣?",
      "options": [
        "Las Implied Odds de la siguiente calle",
        "La Falacia del Coste Hundido",
        "Tus Pot Odds puras (33.3%): como no quedan calles y el rival sobre-farolea, tus bluff-catchers medios suben enormemente de EV",
        "Solo puedes pagar con dobles o mejor"
      ],
      "correctIndex": 2,
      "explanation": "En el River no existen Implied Odds: mandan tus Pot Odds puras comparadas con la frecuencia de farol del rival, disparando el EV de tus bluff-catchers contra un LAG."
    },
    {
      "type": "slider",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Apuesta 33% pot (4bb)",
      "heroCards": [
        "As",
        "7s"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "5h"
      ],
      "question": "El rival apuesta exactamente 33% del bote (4bb en bote de 12bb). ¿Qué porcentaje exacto de equidad te exigen las Pot Odds para igualar?",
      "correctPercent": 20,
      "tolerance": 2,
      "explanation": "4 / (12 + 4 + 4) = 4 / 20 = 20% exacto."
    }
  ],
  "14.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO EV",
      "pot": "BOTE: 18bb",
      "villain": "Déficit pequeño de equidad (3%–7%)",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Jd",
        "7c",
        "2h",
        "Ks"
      ],
      "question": "Aplicando el protocolo matemático en 3 pasos (14.5) ante una apuesta, calculas tus Pot Odds y ves que a tu equidad limpia le falta un 5% para llegar. ¿Cuál es el Paso 3?",
      "options": [
        "Foldear automáticamente sin mirar los stacks",
        "Hacer min-raise para comprar el River",
        "Sumar 10% por estar motivado y pagar",
        "Verificar si el stack restante y lo oculto de tu mano cubren Extra = (Call / Equidad) - Bote_Final"
      ],
      "correctIndex": 3,
      "explanation": "Cuando falta un 3%–7% de equidad directa, el Paso 3 comprueba si el stack efectivo y el disimulo de tu jugada cubren las bb extra necesarias."
    },
    {
      "type": "slider",
      "position": "RIVER (BLUFF)",
      "pot": "BOTE: 18bb",
      "villain": "Tabla maestra FE: 1/3 pot",
      "heroCards": [
        "7d",
        "6d"
      ],
      "boardCards": [
        "As",
        "Kc",
        "9h",
        "3s",
        "2c"
      ],
      "question": "Según la síntesis ejecutiva de la Unidad 14, si haces un farol puro apostando 1/3 del bote (6bb en 18bb), ¿qué porcentaje mínimo de folds necesitas?",
      "correctPercent": 25,
      "tolerance": 2,
      "explanation": "FE_mín = 6 / (18 + 6) = 6 / 24 = 25%."
    },
    {
      "type": "slider",
      "position": "RIVER (CALL)",
      "pot": "BOTE: 15bb",
      "villain": "Tabla maestra Pot Odds: 2x pot",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "Ac",
        "9s",
        "5d",
        "2h",
        "7c"
      ],
      "question": "El rival mete una overbet enorme de 2x pot (30bb en bote de 15bb) en River. Según la tabla de la lección 14.5, ¿qué porcentaje mínimo de veces debes ganar para pagar?",
      "correctPercent": 40,
      "tolerance": 2,
      "explanation": "30 / (15 + 30 + 30) = 30 / 75 = 40% exacto."
    },
    {
      "type": "choice",
      "position": "RIVER (BLUFF)",
      "pot": "BOTE: 20bb",
      "villain": "Decisión +EV de farol",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Kc",
        "8h",
        "4s",
        "2d",
        "Ah"
      ],
      "question": "Quieres farolear 1/2 pot (10bb en 20bb, que exige >33.3% de folds). Estimas que el rival foldeará el 45% de su rango en este River. ¿Qué dicta el protocolo 14.5?",
      "options": [
        "Es un farol claramente +EV porque 45% > 33.3%: ejecuta la apuesta",
        "Es -EV porque necesitas que foldee más del 50%",
        "Es break-even exacto",
        "Nunca se farolea cuando cae un As en el River"
      ],
      "correctIndex": 0,
      "explanation": "Para medio bote necesitas >33.3% de Fold Equity; si el rival foldea el 45%, tu farol genera EV positivo sólido."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS EV",
      "pot": "100bb",
      "villain": "Efecto compuesto del EV",
      "heroCards": [
        "Kc",
        "Qs"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "3c"
      ],
      "question": "Según la síntesis ejecutiva de la Unidad 14, ¿por qué importa tanto encontrar decisiones de apenas +0.5bb de EV?",
      "options": [
        "No importa: +0.5bb es irrelevante frente a la varianza",
        "Porque una ventaja de +0.5bb repetida miles de veces es exactamente lo que construye toda tu banca a largo plazo",
        "Porque +0.5bb garantiza ganar esa mano concreta",
        "Solo importan las decisiones all-in de 100bb"
      ],
      "correctIndex": 1,
      "explanation": "El póker ganador se construye acumulando bordes pequeños y consistentes (+0.5bb) repetidos miles de veces con disciplina matemática."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS EV",
      "pot": "BOTE: 12bb",
      "villain": "Pot Odds vs Fold Equity mínima",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h",
        "Ks"
      ],
      "question": "Para una apuesta idéntica de 1/2 pot (50% pot), ¿cuál es la relación correcta entre las Pot Odds que necesita quien paga y la Fold Equity mínima que necesita quien farolea?",
      "options": [
        "Ambos necesitan 25%",
        "Quien paga necesita 33.3% y quien farolea necesita 25%",
        "Quien paga necesita 25% de equidad; quien farolea puro necesita 33.3% de folds",
        "Ambos necesitan 50%"
      ],
      "correctIndex": 2,
      "explanation": "Para 1/2 pot: Call = 0.5 / (1 + 0.5 + 0.5) = 25%; Bluff FE_mín = 0.5 / (1 + 0.5) = 33.3%."
    }
  ],
  "15.1": [
    {
      "type": "slider",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "Frecuencia base al Flop",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "Según las frecuencias base de la lección 15.1, ¿qué porcentaje aproximado de veces conectas al menos una pareja en el Flop cuando llevas dos cartas desemparejadas como A♠ K♦?",
      "correctPercent": 32,
      "tolerance": 3,
      "explanation": "Dos cartas no emparejadas conectan pareja o mejor en el Flop el ~32.4% de las veces (fallando aproximadamente 2 de cada 3 flops)."
    },
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "Frecuencias base del Hold'em",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [],
      "question": "Según las frecuencias base de la lección 15.1, ¿qué afirmación es matemáticamente CORRECTA?",
      "options": [
        "Dos cartas suited flopean color hecho el 11% de las veces",
        "Con pareja en mano flopeas set el 25% de las veces",
        "Dos cartas distintas flopean pareja el 50% de las veces",
        "Recibir AA ocurre 1 cada 221 manos (0.45%), y dos cartas suited flopean color hecho solo el 0.84% (proyecto de color el 10.94%)"
      ],
      "correctIndex": 3,
      "explanation": "Frecuencias exactas: AA = 0.45% (1/221), Pocket Pair = 5.88%, Set+ = 11.76%, Color hecho en Flop = 0.84%, Proyecto de color = 10.94%, Pareja con desemparejadas = 32.4%."
    },
    {
      "type": "slider",
      "position": "RIVER (BAYES)",
      "pot": "BOTE: 24bb",
      "villain": "Odds_Posterior = Odds_Prior × LR",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "4h",
        "2c",
        "9d"
      ],
      "question": "Llegas al River estimando 50% valor y 50% faroles (Odds_Prior = 1:1). El rival mete una overbet de 150% pot que ejecuta 3 veces más a menudo con valor que de farol (LR = 3 → Odds_Posterior = 3:1). ¿Qué porcentaje de probabilidad posterior hay de que lleve VALOR?",
      "correctPercent": 75,
      "tolerance": 2,
      "explanation": "Odds_Posterior = 1:1 × 3 = 3:1 (3 partes de valor frente a 1 de farol) → 3 / (3 + 1) = 75% de valor y 25% de farol."
    },
    {
      "type": "choice",
      "position": "TEOREMA DE BAYES",
      "pot": "BOTE: 20bb",
      "villain": "Razón de Verosimilitud (LR)",
      "heroCards": [
        "Ad",
        "Qh"
      ],
      "boardCards": [
        "Ac",
        "7d",
        "3s",
        "9c",
        "2h"
      ],
      "question": "En la aplicación del Teorema de Bayes en la mesa, ¿qué mide exactamente la Razón de Verosimilitud (Likelihood Ratio, LR)?",
      "options": [
        "El cociente P(Acción | Valor) / P(Acción | Farol): cuánto más probable es esa acción si el rival lleva valor que si lleva farol",
        "El número de cartas que quedan en el mazo",
        "Las Pot Odds que necesitas para pagar en River",
        "El porcentaje de manos que abre UTG preflop"
      ],
      "correctIndex": 0,
      "explanation": "LR = P(Acción | Valor) / P(Acción | Farol). Si LR > 1, la acción observada aumenta la probabilidad posterior de que el rival lleve valor."
    },
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "Fallo en el Flop",
      "heroCards": [
        "Qs",
        "Jd"
      ],
      "boardCards": [
        "9c",
        "5h",
        "2s"
      ],
      "question": "Tienes dos cartas no emparejadas (Q♠ J♦). ¿Aproximadamente qué fracción de los flops FALLARÁS completamente sin ligar siquiera una pareja?",
      "options": [
        "1 de cada 3 flops (~33%)",
        "2 de cada 3 flops (~67.6%)",
        "La mitad exacta de los flops (50%)",
        "Solo 1 de cada 10 flops (~10%)"
      ],
      "correctIndex": 1,
      "explanation": "Como dos cartas distintas conectan pareja o mejor solo el ~32.4% de las veces, fallan el Flop alrededor del ~67.6% (2 de cada 3 veces)."
    },
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "100bb",
      "villain": "Frecuencia de Pocket Pairs",
      "heroCards": [
        "8s",
        "8d"
      ],
      "boardCards": [],
      "question": "De las 1.326 combinaciones iniciales de Hold'em, ¿cuántos combos son Pocket Pairs (22 a AA) y qué frecuencia representan?",
      "options": [
        "52 combos de 1.326 (3.9%)",
        "156 combos de 1.326 (11.76%)",
        "78 combos de 1.326 (5.88%, 1 de cada 17 manos)",
        "13 combos de 1.326 (1%)"
      ],
      "correctIndex": 2,
      "explanation": "Hay 13 rangos × 6 combos = 78 combos de parejas de mano sobre 1.326 totales: 78 / 1.326 = 5.88% (3/51 = 1 de cada 17 manos)."
    }
  ],
  "15.2": [
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 12bb",
      "villain": "CO C-Bet Flop → Check Turn",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "As",
        "Td",
        "6c",
        "2h"
      ],
      "question": "Pagaste en BTN ante CO. En A♠ T♦ 6♣ CO hizo C-Bet y en el Turn 2♥ hace Check. Según la lectura bayesiana IP, ¿qué le ocurrió al rango de CO?",
      "options": [
        "Su rango se llenó de monstruos haciendo slowplay el 100% de las veces",
        "No puedes actualizar nada hasta ver el River",
        "Su rango ahora contiene solo aire absoluto",
        "Como apostaría casi todos sus AK, AT, TT y 66, la verosimilitud de manos ultra-fuertes cae y su rango queda capeado en Ax débiles o parejas medias (QQ/JJ/Tx)"
      ],
      "correctIndex": 3,
      "explanation": "El Check en Turn tras C-Bet en A-T-6 filtra la mayoría de dobles pares+ y capea el rango de CO, permitiéndote presionar Turn y River con sizings grandes."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 36bb",
      "villain": "Triple barril creciente IP",
      "heroCards": [
        "Ks",
        "Qc"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "5s",
        "2c",
        "3d"
      ],
      "question": "Defendiste BB con K♠ Q♣ en K♦ 8♠ 5♠. BTN dispara 33% Flop → 85% Turn (2♣) → 120% overbet River (3♦). ¿Qué indica este patrón creciente en términos bayesianos?",
      "options": [
        "Polarización máxima: elimina manos medias del rango posterior, dejándolo compuesto por valor muy fuerte (AA, AK, K8s, 88, 55) y faroles (missed draws)",
        "Que BTN tiene muchas manos medias como KT o 99",
        "Que BTN siempre está faroleando porque fallaron las picas",
        "Que debes pagar automáticamente por tener Top Pair con buen kicker"
      ],
      "correctIndex": 0,
      "explanation": "Un triple barril creciente (33% → 80% → 125%) polariza al máximo el rango rival; antes de pagar por inercia debes contar cuántos faroles reales dispara frente a sus combos de valor."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 16bb",
      "villain": "Línea B-X-B rival",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Jh",
        "7c",
        "4s",
        "2d",
        "9c"
      ],
      "question": "El rival en BTN hace Bet en Flop, Check en Turn y Bet pequeña en River (línea B-X-B). ¿Qué verosimilitud más alta asigna la lección 15.2 a esta secuencia?",
      "options": [
        "Polarización extrema de nuts absolutas",
        "Alta verosimilitud de valor fino medio o farol tardío débil",
        "Seguridad del 100% de que tiene trío (Set)",
        "Indica que siempre lleva escalera"
      ],
      "correctIndex": 1,
      "explanation": "A diferencia del triple barril creciente, la línea pasiva Bet-Check-Bet pequeña concentra alta verosimilitud en manos de valor fino medio o faroles tardíos débiles."
    },
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 14bb",
      "villain": "Explotar rango capeado",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [
        "Ac",
        "Td",
        "6s",
        "2d"
      ],
      "question": "Tras comprobar mediante Bayes que CO ha capeado su rango al chequear el Turn 2♦ en A♣ T♦ 6♠, ¿cómo capitalizas esta evidencia estando IP?",
      "options": [
        "Haciendo check-back siempre para no arriesgar fichas",
        "Apostando solo 10% del bote para que pague todo",
        "Presionando Turn y River con sizings grandes que castigan sus Ax débiles y parejas medias incapaces de soportar presión",
        "Rendirse porque no tienes un As"
      ],
      "correctIndex": 2,
      "explanation": "Cuando el rango rival OOP queda capeado (sin manos ultra-fuertes), IP puedes aplicar presión con sizings grandes en Turn y River."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN",
      "pot": "BOTE: 30bb",
      "villain": "Conteo posterior en River",
      "heroCards": [
        "Kd",
        "Qc"
      ],
      "boardCards": [
        "Kh",
        "8s",
        "5s",
        "2c",
        "3d"
      ],
      "question": "En el spot de K♦ Q♣ OOP ante triple barril de BTN en K♥ 8♠ 5♠ 2♣ 3♦ (fallan picas y 76/97), ¿qué pregunta bayesiana clave debes hacerte antes de pagar?",
      "options": [
        "¿Cuántas manos seguidas perdí hoy?",
        "¿Cuántas ciegas metí ya en el Flop?",
        "¿Qué tamaño de bote se jugó en la mano anterior?",
        "¿Este rival realmente convierte parejas débiles o farolea todos sus missed draws, o solo farolea una fracción pequeña frente a todos sus AA/AK/K8s/88/55?"
      ],
      "correctIndex": 3,
      "explanation": "Actualiza contando combos reales: si el rival solo farolea una parte de sus proyectos fallidos pero apuesta por valor todos sus monstruos, tu call puede ser -EV."
    },
    {
      "type": "choice",
      "position": "BTN IP vs CO",
      "pot": "BOTE: 10bb",
      "villain": "Ventaja informativa bayesiana",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [
        "Qs",
        "9d",
        "4c",
        "2s"
      ],
      "question": "¿Por qué estar En Posición (IP) te da una ventaja bayesiana estructural en cada calle respecto a estar OOP?",
      "options": [
        "Porque recibes una pieza extra de evidencia (el check o sizing rival) antes de comprometer fichas en cada ronda",
        "Porque IP las probabilidades de la baraja cambian",
        "Porque OOP no puede usar el Teorema de Bayes",
        "Porque IP nunca enfrentas apuestas en el River"
      ],
      "correctIndex": 0,
      "explanation": "Hablar último te regala una observación adicional en Flop, Turn y River antes de actuar, permitiendo actualizaciones bayesianas más precisas."
    }
  ],
  "15.3": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 18bb",
      "villain": "Falacia del Apostador",
      "heroCards": [
        "Ah",
        "9h"
      ],
      "boardCards": [
        "Kh",
        "6h",
        "2c",
        "Td"
      ],
      "question": "Llevas 12 proyectos de color fallados seguidos hoy y en el Turn tienes 9 outs de corazones. Piensas: 'estadísticamente ya toca que salga el corazón'. ¿Cuál es tu probabilidad real en el River?",
      "options": [
        "Sube a ~35% por la ley de los promedios",
        "Sigue siendo exactamente 9/46 = 19.6%, ni 1% más ni 1% menos: la baraja no tiene memoria",
        "Baja a 10% porque la baraja está fría",
        "Sube a 50% tras 12 fallos seguidos"
      ],
      "correctIndex": 1,
      "explanation": "La Falacia del Apostador (Gambler's Fallacy) es falsa: cada reparto es 100% independiente y tus 9 outs en Turn valen siempre 9/46 = 19.6%."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 32bb",
      "villain": "Sesgo de Anclaje",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "As",
        "8c",
        "4h",
        "2d",
        "7s"
      ],
      "question": "En el Flop decidiste 'mi rival está faroleando'. En Turn apuesta fuerte y en River ese jugador pasivo te mete medio stack o hace Check-Raise. Te niegas a cambiar de opinión y pagas. ¿Qué sesgo cognitivo cometiste?",
      "options": [
        "Negligencia de la tasa base",
        "Falacia del Apostador",
        "Sesgo de Anclaje: aferrarte a tu hipótesis inicial y negarte a actualizar tu probabilidad posterior ante nueva evidencia",
        "Efecto de remoción de cartas"
      ],
      "correctIndex": 2,
      "explanation": "El Sesgo de Anclaje te impide actualizar tu lectura cuando llega evidencia contundente (como un check-raise en River de un jugador pasivo)."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 22bb",
      "villain": "Negligencia de Tasa Base",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "5d",
        "5c",
        "9h",
        "2s"
      ],
      "question": "En el board K♠ 5♦ 5♣ 9♥ 2♠ te asustas pensando '¿y si tiene Póker de cincos (55)?' y foldeas K♦ Q♦. ¿Por qué es un caso de Negligencia de Tasa Base?",
      "options": [
        "Porque hay 6 combos de 55 en esa mesa",
        "Porque 55 no puede jugarse preflop",
        "Porque KQ gana a Póker de cincos",
        "Porque con dos cincos en la mesa solo queda 1 único combo posible de 55 en toda la baraja, frente a muchos más combos de manos peores o faroles"
      ],
      "correctIndex": 3,
      "explanation": "Con 5♦ 5♣ en la mesa, solo existe 1 combo de 55 (5♠ 5♥) en toda la baraja: dar igual peso a 1 combo exótico que a 12 combos de una mano offsuit distorsiona tu cálculo."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 16bb",
      "villain": "Embudo de combos",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [
        "Qh",
        "8c",
        "3s",
        "4d"
      ],
      "question": "Abriste en CO y un rival sólido SOLO hizo Call preflop en BTN (sin 3-Bet). En el Turn te preocupa que lleve AA, KK o AKs. ¿Qué enseña el principio del 'embudo de combos' (15.3)?",
      "options": [
        "Que el rango en calles posteriores NUNCA puede contener a peso completo manos que habría resubido o foldeado antes: descarta o reduce drásticamente AA/KK/AKs",
        "Que debes contar todos los combos de AA/KK como si hubiera hecho 3-Bet",
        "Que BTN siempre hace slowplay con AA/KK el 100% de las veces",
        "Que el embudo solo sirve en el River"
      ],
      "correctIndex": 0,
      "explanation": "Piensa en embudo: cada acción previa (como solo hacer call en BTN) filtra y elimina manos que habrían 3-beteado o foldeado preflop."
    },
    {
      "type": "choice",
      "position": "CONTEO DE COMBOS",
      "pot": "100bb",
      "villain": "Pesar por combos reales",
      "heroCards": [
        "Ah",
        "Ks"
      ],
      "boardCards": [
        "Qd",
        "7c",
        "2s"
      ],
      "question": "Al comparar la probabilidad de que un rival tenga un Set concreto en el Flop frente a una mano offsuit específica como AQo (sin cartas repetidas), ¿cuántos combos tiene cada una?",
      "options": [
        "Set = 6 combos | AQo = 4 combos",
        "Set = 3 combos | AQo = 12 combos (4 veces más frecuente)",
        "Ambos tienen exactamente 6 combos",
        "Set = 1 combo | AQo = 8 combos"
      ],
      "correctIndex": 1,
      "explanation": "Cuando hay una carta en la mesa, un set tiene solo 3 combos, mientras una mano offsuit no bloqueada tiene 12 combos: nunca les des el mismo peso."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 28bb",
      "villain": "Actualizar sin ego",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Ad",
        "9s",
        "6h",
        "3c",
        "Ts"
      ],
      "question": "Un jugador pasivo que pagó Flop y Turn te hace Check-Raise grande en el River con tu Top Pair (A♣ K♦). ¿Qué dicta la corrección técnica de la lección 15.3?",
      "options": [
        "Pagar porque AK es demasiado fuerte para foldear",
        "Resubir all-in para castigar su farol",
        "Actualizar sin ego: un check-raise en River de un pasivo tiene un LR altísimo hacia valor → Fold disciplinado",
        "Pagar solo si llevas 30 manos sin ligar nada"
      ],
      "correctIndex": 2,
      "explanation": "Un check-raise en River de un rival pasivo posee una Razón de Verosimilitud extrema hacia monstruo: actualiza tu posterior sin ego y foldea tu Top Pair."
    }
  ],
  "15.4": [
    {
      "type": "choice",
      "position": "RIVER (BLOCKERS)",
      "pot": "BOTE: 24bb",
      "villain": "Remoción de cartas (As de picas)",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Ks",
        "Ts",
        "7d",
        "2s",
        "4c"
      ],
      "question": "En el board K♠ T♠ 7♦ 2♠ 4♣ tienes A♠ K♦. ¿Qué efecto matemático exacto produce tener el A♠ en tu mano sobre el rango posterior del rival?",
      "options": [
        "Aumenta la probabilidad de que el rival tenga color",
        "No tiene ningún efecto porque el A♠ ya está en tu mano",
        "Bloquea únicamente sus parejas de Reyes",
        "Elimina el 100% de los combos de Nut Flush (A♠ X♠) del rango rival, reduciendo sustancialmente su proporción de manos invencibles"
      ],
      "correctIndex": 3,
      "explanation": "Tus cartas privadas son información condicional cierta: tener el A♠ borra de raíz todos los combos de color máximo (A♠ X♠) del rango rival."
    },
    {
      "type": "choice",
      "position": "RIVER (BLOCKERS)",
      "pot": "BOTE: 26bb",
      "villain": "Bloquear los faroles rivales",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Ks",
        "Ts",
        "4d",
        "2c",
        "7h"
      ],
      "question": "En K♠ T♠ 4♦ 2♣ 7♥ enfrentas una apuesta grande en River y quieres hacer bluff-catch esperando que el rival farolee proyectos de escalera fallidos como QJ. ¿Por qué pagar con Q♥ J♥ (o manos con Q/J) es un error probabilístico?",
      "options": [
        "Porque al tener tú la Q y la J bloqueas precisamente los combos de farol (QJ) que necesitabas en el rango del rival",
        "Porque los corazones completan color en ese board",
        "Porque QJ bloquea los sets de Reyes",
        "Porque en River los blockers no influyen en el call"
      ],
      "correctIndex": 0,
      "explanation": "Un buen bluff-catcher evita bloquear los faroles del rival y, si es posible, bloquea sus manos de valor; tener las cartas de sus proyectos fallidos empeora tu posterior."
    },
    {
      "type": "choice",
      "position": "RIVER (PERFIL)",
      "pot": "BOTE: 30bb",
      "villain": "Nit apuesta 100% pot (LR = 16)",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Ah",
        "9c",
        "6d",
        "2s",
        "Jh"
      ],
      "question": "Un Nit o recreacional pasivo apuesta 100% pot en River. Con su perfil apuesta valor el 80% y farolea solo el 5% de sus manos fallidas (LR = 80/5 = 16). ¿Qué implica esto para tu probabilidad posterior?",
      "options": [
        "Que sigue siendo 50/50 si traía muchos proyectos",
        "Que incluso si su Prior tenía muchos proyectos, la probabilidad posterior de que lleve monstruo supera el 90% → Fold disciplinado",
        "Que debes pagar porque necesitas solo 33.3%",
        "Que LR = 16 significa que farolea el 16%"
      ],
      "correctIndex": 1,
      "explanation": "Con una Razón de Verosimilitud tan extrema (LR = 16), el peso de valor aplasta cualquier Prior de proyectos: la posterior de monstruo supera el 90%."
    },
    {
      "type": "choice",
      "position": "RIVER (PERFIL)",
      "pot": "BOTE: 30bb",
      "villain": "Overbet de LAG hiperagresivo",
      "heroCards": [
        "Kd",
        "Qc"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "5c",
        "2h",
        "4s"
      ],
      "question": "Ahora el mismo tamaño grande en River proviene de un LAG hiperagresivo que sobre-farolea casi todos sus proyectos fallidos y aire (LR ≈ 1 o menor). ¿Cómo cambia tu decisión de bluff-catch?",
      "options": [
        "Es idéntica a contra el Nit: Fold automático",
        "Debes hacer Fold siempre ante overbets",
        "La probabilidad posterior mantiene una alta densidad de missed draws, haciendo mucho más favorable hacer Call (bluff-catch)",
        "LR ≈ 1 significa que el rival tiene 100% valor"
      ],
      "correctIndex": 2,
      "explanation": "Calibrar la LR según el perfil es vital: ante un LAG con LR ≈ 1, los proyectos fallidos sobreviven en masa en su distribución posterior y tus bluff-catchers son rentables."
    },
    {
      "type": "choice",
      "position": "FLOP (BLOCKERS)",
      "pot": "BOTE: 10bb",
      "villain": "Remoción en flop two-tone",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Qs",
        "Ts",
        "7d"
      ],
      "question": "En el Flop Q♠ T♠ 7♦ tienes A♠ K♦. ¿Qué combos exactos del rango rival quedan eliminados al 100% por el efecto de remoción de tu A♠?",
      "options": [
        "Ninguno, la remoción solo actúa en el River",
        "Todos los sets de Damas y Dieces",
        "Todos los proyectos de escalera abierta (J9)",
        "Todos los combos de proyectos de color máximo (A♠ X♠)"
      ],
      "correctIndex": 3,
      "explanation": "Desde el mismo Flop, poseer el A♠ elimina el 100% de los combos de proyecto al Nut Flush (A♠ X♠) que podría tener el rival."
    },
    {
      "type": "choice",
      "position": "RIVER (PERFIL)",
      "pot": "BOTE: 24bb",
      "villain": "Raise en River de jugador pasivo",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [
        "Ac",
        "8h",
        "5d",
        "3c",
        "7s"
      ],
      "question": "Apostaste por valor en River con A♠ J♦ y un jugador pasivo te hace Raise. Según la tabla comparativa de la lección 15.4, ¿qué frecuencia de farol suele tener esa línea?",
      "options": [
        "Menos del 5% (<5%), con un LR extremo hacia dobles, set o color → Fold disciplinado",
        "Alrededor del 40%–50%",
        "Exactamente 33.3%",
        "Alrededor del 25%"
      ],
      "correctIndex": 0,
      "explanation": "Un Raise en River de un jugador pasivo tiene menos del 5% de faroles: su LR hacia nuts es extremo y exige un Fold disciplinado con una pareja."
    }
  ],
  "15.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO BAYES",
      "pot": "BOTE: 20bb",
      "villain": "Los 3 pasos calle por calle",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "Ac",
        "9s",
        "5d",
        "2c",
        "8h"
      ],
      "question": "¿Cuál es la secuencia exacta del Protocolo Bayesiano en 3 pasos (15.5) para reemplazar el 'creo que tiene X'?",
      "options": [
        "1. Mirar tus cartas, 2. Calcular Regla del 4, 3. Apostar medio bote",
        "1. Fijar Prior preflop por asiento/acción, 2. Podar el rango en Flop/Turn según sizing y textura, 3. Contar Valor vs Farol en River (con blockers) y comparar con Pot Odds",
        "1. Asumir 50% farol en River, 2. Ignorar el preflop, 3. Pagar si el bote es grande",
        "1. Recordar manos anteriores, 2. Aplicar coste hundido, 3. Subir all-in"
      ],
      "correctIndex": 1,
      "explanation": "El protocolo cuantitativo en 3 pasos fija el Prior preflop, poda combos calle a calle según acciones/sizings y compara el % de faroles sobrevivientes en River con las Pot Odds."
    },
    {
      "type": "choice",
      "position": "RIVER (PASO 3)",
      "pot": "BOTE: 20bb",
      "villain": "Regla de decisión en River",
      "heroCards": [
        "Kd",
        "Jc"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "4d",
        "2h",
        "9s"
      ],
      "question": "En el Paso 3 del protocolo bayesiano en River, el rival apuesta 100% pot (Pot Odds = 33.3%). Tras podar el rango y ajustar por blockers, cuentas 6 combos de valor y 4 combos de farol sobrevivientes (40% faroles). ¿Qué debes hacer?",
      "options": [
        "Fold porque tiene más combos de valor que de farol",
        "Raise all-in porque 4 combos son muchos",
        "Call +EV: su % de faroles sobrevivientes (40%) supera las Pot Odds exigidas (33.3%)",
        "Fold porque 6 es mayor que 4"
      ],
      "correctIndex": 2,
      "explanation": "No necesitas ganar más del 50% para pagar: si los faroles sobrevivientes (4/10 = 40%) superan las Pot Odds pedidas (33.3%), el Call es matemáticamente +EV."
    },
    {
      "type": "slider",
      "position": "SÍNTESIS BAYES",
      "pot": "100bb",
      "villain": "Frecuencia de Set en Flop",
      "heroCards": [
        "7h",
        "7c"
      ],
      "boardCards": [],
      "question": "Según la síntesis ejecutiva de la Unidad 15, recibes una pareja de mano (7♥ 7♣). ¿Qué porcentaje aproximado de veces flopeas al menos un Set (trío o mejor) en el Flop?",
      "correctPercent": 12,
      "tolerance": 2,
      "explanation": "Flopear un set o mejor con una pareja de mano ocurre el 11.76% ≈ 11.8% de las veces (~1 de cada 8.5 flops)."
    },
    {
      "type": "slider",
      "position": "SÍNTESIS BAYES",
      "pot": "100bb",
      "villain": "Frecuencia de Pocket Pair",
      "heroCards": [
        "Ts",
        "Td"
      ],
      "boardCards": [],
      "question": "Según la síntesis ejecutiva de la Unidad 15, ¿con qué porcentaje aproximado de frecuencia recibes una Pocket Pair (cualquier pareja de mano de 22 a AA) preflop?",
      "correctPercent": 6,
      "tolerance": 2,
      "explanation": "Recibir cualquier Pocket Pair preflop ocurre el 5.88% ≈ 5.9% de las veces (3/51 = 1 de cada 17 manos)."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO BAYES",
      "pot": "BOTE: 16bb",
      "villain": "Paso 2: Filtro de calles",
      "heroCards": [
        "As",
        "Tc"
      ],
      "boardCards": [
        "Kc",
        "Td",
        "6s",
        "2h"
      ],
      "question": "En el Paso 2 del protocolo bayesiano (Filtro de Calles), ¿qué pregunta exacta debes hacerte en Flop y Turn?",
      "options": [
        "¿Qué carta me gustaría que cayera en River?",
        "¿Cuál es el mínimo que puedo apostar?",
        "¿Cuántas manos frías llevo hoy?",
        "¿Qué porción del Prior pasa, paga o apuesta grande en este Flop y Turn, descartando las manos que habrían subido o foldeado?"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 2 poda sistemáticamente el rango en Flop y Turn eliminando los combos que no encajan con el sizing o la línea tomada en esa textura."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS BAYES",
      "pot": "BOTE: 28bb",
      "villain": "Verdades estadísticas clave",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [
        "Js",
        "8d",
        "4c",
        "2s",
        "Kh"
      ],
      "question": "¿Qué combinación resume correctamente las verdades estadísticas finales de la Unidad 15?",
      "options": [
        "Cada mano es 100% independiente de la racha previa, y toda acción grande de un rival pasivo multiplica la verosimilitud (LR) hacia valor",
        "Las rachas previas alteran las siguientes manos y las apuestas grandes de pasivos suelen ser faroles",
        "Con dos cartas distintas flopeas pareja el 50% de las veces",
        "Nunca actualices tu lectura después del Flop para mantener coherencia"
      ],
      "correctIndex": 0,
      "explanation": "Independencia total entre manos y actualización bayesiana disciplinada: las acciones grandes de rivales pasivos disparan la verosimilitud hacia valor."
    }
  ],
  "16.1": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG y MP foldean",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [],
      "question": "En una mesa 6-Max de 100bb, ¿qué porcentaje aproximado de manos (RFI) y combos corresponde abrir desde Cutoff (CO)?",
      "options": [
        "Alrededor de 15%–17% (~210 combos)",
        "Alrededor de 27%–30% (~375 combos)",
        "Alrededor de 43%–48% (~600 combos)"
      ],
      "correctIndex": 1,
      "explanation": "Desde CO solo quedan 3 rivales por hablar, por lo que tu frecuencia base de RFI sube a ~27%–30% (~375 combos), frente al ~16% de UTG y ~45% de BTN."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta SB",
      "heroCards": [
        "Kd",
        "7s"
      ],
      "boardCards": [],
      "question": "Cuando todos foldean hasta ti en SB solo queda un rival (BB). ¿Por qué tu RFI en SB (~40%–44%) es ligeramente menor que en BTN (~43%–48%)?",
      "options": [
        "Porque la BB no tiene derecho a hacer 3-Bet cuando solo quedan dos jugadores",
        "Porque en SB ya invertiste 1bb entera y tienes mejores Pot Odds para limpear",
        "Porque en SB jugarás todo el postflop Fuera de Posición (OOP) contra la BB"
      ],
      "correctIndex": 2,
      "explanation": "Aunque solo enfrentes a un jugador, en SB jugarás Flop, Turn y River OOP contra la BB, lo que reduce tu realización de equidad y frena tu apertura respecto al BTN."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta SB",
      "heroCards": [
        "As",
        "8d"
      ],
      "boardCards": [],
      "question": "¿Por qué el sizing estándar de apertura en SB vs BB es más grande (3bb o 3.5bb) que el 2.5bb usado de UTG a BTN?",
      "options": [
        "Para empeorar las Pot Odds de la BB y reducir la frecuencia con la que paga con posición sobre ti",
        "Para invitar a la BB a pagar más seguido y crear botes grandes OOP",
        "Porque las reglas de 6-Max obligan a doblar la apuesta desde la ciega pequeña"
      ],
      "correctIndex": 0,
      "explanation": "Subir a 3bb–3.5bb en SB encarece el call de la BB, empeora sus Pot Odds y reduce las veces que te toca jugar un bote postflop OOP."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "9c",
        "6c"
      ],
      "boardCards": [],
      "question": "Abres a 2.5bb desde BTN para robar las ciegas (1.5bb en el bote). Asumiendo 0% de equidad postflop, ¿qué % de veces debe funcionar el robo para ser break-even?",
      "correctPercent": 63,
      "tolerance": 3,
      "explanation": "La fórmula del robo directo es Riesgo / (Riesgo + Recompensa) = 2.5 / (2.5 + 1.5) = 2.5 / 4.0 = 62.5% (≈ 63%)."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG foldea",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [],
      "question": "Recibes T9s en MP (Hijack) con 100bb en 6-Max. ¿Qué frecuencia base de RFI maneja MP y cuál es la acción correcta?",
      "options": [
        "MP abre ~20%–22% pero las manos suited conectadas deben entrar con Open-Limp",
        "MP abre ~20%–22% (~280 combos) y T9s se abre con Raise estándar a 2.5bb",
        "MP abre ~42% igual que SB, así que puedes subir a 4bb para proteger T9s"
      ],
      "correctIndex": 1,
      "explanation": "En 6-Max a 100bb nunca se hace open-limp; MP maneja un rango RFI de ~20%–22% (~280 combos) con sizing uniforme de 2.2bb–2.5bb."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "Qh",
        "5h"
      ],
      "boardCards": [],
      "question": "En 6-Max estándar (100bb, sin antes), ¿qué porcentaje aproximado de la baraja (RFI) abre el Botón (BTN)?",
      "correctPercent": 45,
      "tolerance": 4,
      "explanation": "Desde BTN solo quedan SB y BB por hablar y garantizas posición postflop, por lo que tu RFI base se sitúa en ~43%–48% (~45%, unos 600 combos)."
    }
  ],
  "16.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "Qd",
        "4d"
      ],
      "boardCards": [],
      "question": "Llega limpio a tu BTN en 6-Max con Q4s. Según la construcción de RFI tardío IP, ¿cómo se clasifica esta mano?",
      "options": [
        "Fold claro porque en BTN solo se abren Damas suited desde Q9s+",
        "Open-Limp para ver flop barato con proyecto de color",
        "Open Raise estándar a 2.5bb; el rango de BTN incluye 22+, A2s+, K2s+ y Q4s+"
      ],
      "correctIndex": 2,
      "explanation": "En BTN (~45% RFI) tienes posición garantizada y solo dos ciegas detrás, por lo que abres 22+, A2s+, K2s+, Q4s+, conectores/gappers suited (54s+, 86s+) y broadways offsuit."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG y MP foldean",
      "heroCards": [
        "Kc",
        "9d"
      ],
      "boardCards": [],
      "question": "En BTN abrirías K9o sin dudar, pero ahora estás en CO (~28% RFI). ¿Por qué CO recorta manos offsuit frágiles como K9o o A4o?",
      "options": [
        "Porque el BTN todavía habla detrás y puede 3-betearte con posición asegurada",
        "Porque en CO el rake es el doble que en BTN",
        "Porque K9o tiene menos equidad contra las ciegas desde CO que desde BTN"
      ],
      "correctIndex": 0,
      "explanation": "En CO todavía tienes al Botón por detrás; abrir manos offsuit dominables como K9o o A4o te expone a 3-Bets constantes jugando OOP contra BTN."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Primera acción preflop",
      "heroCards": [
        "Ad",
        "Td"
      ],
      "boardCards": [],
      "question": "¿Por qué el rango RFI de UTG (~16%) limita sus manos offsuit a ATo+/KQo y se apoya en parejas medias (55+/66+), A2s–A5s y Suited Broadways?",
      "options": [
        "Porque las cartas offsuit no pueden ligar escalera en el Flop",
        "Porque quedan 5 rivales detrás con alta probabilidad acumulada de llevar monstruo o 3-betear IP",
        "Porque en UTG solo está permitido abrir manos con al menos un As o una pareja"
      ],
      "correctIndex": 1,
      "explanation": "Al quedar 5 jugadores por hablar, la probabilidad acumulada de enfrentar una mano fuerte o un 3-Bet IP es alta; las manos suited y parejas retienen mejor equidad OOP."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "8s",
        "6s"
      ],
      "boardCards": [],
      "question": "Llega foldeado hasta tu BTN con 86s. ¿Forma parte de tu rango estándar de RFI en posición?",
      "options": [
        "No, los gappers suited solo se abren si tienes 200bb efectivos",
        "Solo si ambas ciegas tienen menos de 20bb",
        "Sí, en BTN abres conectores y gappers suited desde 54s+ y 86s+"
      ],
      "correctIndex": 2,
      "explanation": "86s entra cómodamente en el ~45% de RFI del BTN gracias a su jugabilidad postflop y a que siempre actuarás último."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Primera acción preflop",
      "heroCards": [
        "Kh",
        "Jd"
      ],
      "boardCards": [],
      "question": "Estás en UTG (6-Max, 100bb) con KJo. Según la disciplina RFI OOP de UTG, ¿cuál es la decisión base?",
      "options": [
        "Fold: en UTG limitas las offsuit a ATo+/KQo para no quedar dominado OOP",
        "Open Raise a 3.5bb para evitar calls de las ciegas",
        "Open Raise a 2.5bb porque toda Broadway offsuit se abre desde UTG"
      ],
      "correctIndex": 0,
      "explanation": "En UTG las offsuit se restringen a ATo+ y KQo; manos como KJo sufren dominación frecuente (AK, KQ, AJ) cuando te pagan o 3-betean 5 asientos detrás."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta SB",
      "heroCards": [
        "Js",
        "9d"
      ],
      "boardCards": [],
      "question": "Llega foldeado a tu SB con J9o. Si decides abrir ~42% desde SB a 3bb, ¿para qué debes estar preparado?",
      "options": [
        "Para que la BB foldee el 95% de las veces por estar sin posición",
        "Para enfrentar 3-Bets frecuentes de una BB agresiva que tiene posición sobre ti",
        "Para pagar un 4-Bet all-in con cualquier pareja que ligues"
      ],
      "correctIndex": 1,
      "explanation": "En guerra de ciegas la BB tiene posición postflop sobre SB, por lo que al abrir ~42% a 3bb debes anticipar 3-Bets frecuentes IP y defender con disciplina."
    }
  ],
  "16.3": [
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG foldea",
      "heroCards": [
        "6d",
        "6c"
      ],
      "boardCards": [],
      "question": "Un jugador hace open-limp (paga 1bb) en MP con 66 para 'ver un flop barato'. ¿Cuál es una consecuencia directa de esta fuga de EV?",
      "options": [
        "Aumenta su fold equity preflop frente a las ciegas",
        "Evita pagar rake si entra a un bote multiway",
        "Renuncia al 100% de ganar las ciegas sin flop, regala check gratis a BB y se expone a iso-raises IP"
      ],
      "correctIndex": 2,
      "explanation": "El open-limp elimina cualquier posibilidad de llevarte el bote preflop, deja ver flop gratis a la BB con basura y permite a CO/BTN aislarte con posición."
    },
    {
      "type": "choice",
      "position": "UTG / BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Rival con rango plano",
      "heroCards": [
        "As",
        "Qh"
      ],
      "boardCards": [],
      "question": "¿Qué problema estratégico genera jugar un 'rango plano' abriendo exactamente el mismo ~24% en UTG y en BTN?",
      "options": [
        "En UTG abres demasiado suelto (sufriendo 3-Bets OOP) y en BTN demasiado tight (regalando ciegas)",
        "Ninguno, mantener un porcentaje fijo evita dar tells posicionales",
        "Te impide usar el mismo sizing de 2.5bb en ambas posiciones"
      ],
      "correctIndex": 0,
      "explanation": "Un rango plano ~24% sangra EV por ambos lados: es excesivamente loose en UTG con 5 rivales detrás y demasiado pasivo en BTN donde deberías robar ~45%."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG y MP foldean",
      "heroCards": [
        "Jc",
        "Js"
      ],
      "boardCards": [],
      "question": "Un jugador abre a 3.5bb cuando recibe JJ o AK por miedo a que le paguen, pero abre a 2bb con 76s. ¿Qué error está cometiendo?",
      "options": [
        "Over-betting por valor que maximiza sus ganancias con JJ",
        "Sizing tell: telegrafía la fuerza exacta de su rango a rivales atentos",
        "Polarización óptima de aperturas preflop"
      ],
      "correctIndex": 1,
      "explanation": "Variar el sizing de RFI según la fuerza de tu mano regala información gratuita: los regulares foldearán fácil ante 3.5bb y castigarán tus aperturas de 2bb con 3-Bets."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Mesa con muchos 3-Bets detrás",
      "heroCards": [
        "Ac",
        "Td"
      ],
      "boardCards": [],
      "question": "Notas que los rivales en CO y BTN te hacen 3-Bet constantemente cuando abres en UTG. ¿Cuál es la corrección técnica recomendada?",
      "options": [
        "Empezar a hacer open-limp con tus manos medias para ocultar fuerza",
        "Subir tu sizing de apertura en UTG a 4bb para asustarlos",
        "Recortar el 3%–5% inferior de tus combos offsuit frontera (bottom of range) en UTG"
      ],
      "correctIndex": 2,
      "explanation": "Las manos frontera (ej. ATo, 55, T9s en UTG) tienen EV cercano a 0bb; ante exceso de 3-Bets o rake, nunca limpees ni infles a 4bb: recorta el 3%–5% inferior offsuit."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "6h",
        "4h"
      ],
      "boardCards": [],
      "question": "En BTN, manos frontera como K9o o 64s tienen un EV base cercano a 0bb. ¿Qué factor puede volverlas inmediatamente -EV?",
      "options": [
        "Un exceso de rake en la sala o ciegas que te 3-betean agresivamente",
        "El hecho de tener posición postflop sobre SB y BB",
        "Usar un sizing uniforme de 2.5bb con todo tu rango"
      ],
      "correctIndex": 0,
      "explanation": "El borde inferior (bottom of range) vive en el límite de 0bb EV; cualquier fricción extra (rake alto o 3-Bets agresivos de las ciegas) las empuja a terreno negativo."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Primera acción preflop",
      "heroCards": [
        "5s",
        "5d"
      ],
      "boardCards": [],
      "question": "¿Cuál de las siguientes parejas/manos representa un ejemplo clásico de 'frontera inferior' (bottom of range) al abrir en UTG 6-Max?",
      "options": [
        "AA, KK y AKs",
        "55, A5s, T9s y ATo",
        "72o, 83o y 94o"
      ],
      "correctIndex": 1,
      "explanation": "En UTG, 55, A5s, T9s y ATo son exactamente las manos frontera de EV ~0bb que se abren en entornos estándar pero se ajustan primero si sube el rake o la agresión."
    }
  ],
  "16.4": [
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Microlímites con rake alto",
      "heroCards": [
        "7s",
        "6s"
      ],
      "boardCards": [],
      "question": "Juegas microlímites con rake alto y regla 'no flop, no drop'. ¿Cómo ajustas tu estrategia de RFI?",
      "options": [
        "Abres más manos especulativas en UTG para ver muchos flops multiway",
        "Haces open-limp en todas las posiciones para reducir el tamaño del bote y del rake",
        "Recortas ligeramente aperturas especulativas en EP que ven muchos flops y priorizas robos limpios en CO/BTN"
      ],
      "correctIndex": 2,
      "explanation": "Cuando el rake solo se cobra si hay flop ('no flop, no drop'), robar ciegas preflop en CO/BTN es libre de comisión, mientras las manos marginales EP que ven flops pagan un impuesto pesado."
    },
    {
      "type": "choice",
      "position": "CO (40bb)",
      "pot": "BOTE: 2.5bb (con Antes)",
      "villain": "Torneo con Antes activos",
      "heroCards": [
        "Kd",
        "8d"
      ],
      "boardCards": [],
      "question": "Pasas de una mesa sin antes (1.5bb en el centro) a un torneo con antes (2.25bb–2.5bb de dinero muerto). ¿Cómo cambian tu rango y sizing de RFI?",
      "options": [
        "Expandes tu RFI un 5%–10% usando sizings más pequeños (2bb–2.2bb)",
        "Cierras tu rango un 10% y subes a 3.5bb para protegerte",
        "Mantienes exactamente el mismo rango de cash pero haces limp más seguido"
      ],
      "correctIndex": 0,
      "explanation": "Con antes hay mucho más dinero muerto que disputar; expandir el RFI un 5%–10% con sizings contenidos (2bb–2.2bb) captura ese valor extra arriesgando menos."
    },
    {
      "type": "choice",
      "position": "MP (20bb)",
      "pot": "BOTE: 2.25bb",
      "villain": "Mesa con stacks cortos (18–22bb)",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [],
      "question": "Con stacks cortos de 15bb–25bb, ¿qué tipo de manos debes priorizar en tus rangos de RFI?",
      "options": [
        "Conectores suited bajos como 65s y 54s por sus enormes odds implícitas",
        "Cartas altas (Broadways y Ases) que soporten bien un 3-Bet all-in rival",
        "Parejas muy pequeñas 22–33 para hacer set-mining profundo"
      ],
      "correctIndex": 1,
      "explanation": "Con 15bb–25bb casi no hay odds implícitas postflop y enfrentarás 3-Bet shoves frecuentes; las cartas altas retienen gran equidad y bloqueadores al all-in."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "SB y BB son Nits (>70% fold)",
      "heroCards": [
        "Td",
        "6d"
      ],
      "boardCards": [],
      "question": "Estás en BTN y confirmas que tanto SB como BB son jugadores Nits que foldean >65%–70% ante robos. ¿Hasta qué rango puedes expandir tu RFI?",
      "options": [
        "Debes bajar a 30% porque cuando te paguen siempre llevarán monstruos",
        "Debes mantenerte estricto en 45% para no desbalancearte contra Nits",
        "Hasta ~55%–65% en BTN (y ~50%+ en SB), imprimiendo dinero automático con sus folds"
      ],
      "correctIndex": 2,
      "explanation": "Contra ciegas que foldean >65%–70%, cada apertura marginal genera beneficio automático solo por fold equity; expandir a 55%–65% en BTN explota directamente esa fuga."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "LAG 3-bettor agresivo en BTN",
      "heroCards": [
        "Qh",
        "9d"
      ],
      "boardCards": [],
      "question": "Tienes Q9o en CO y sabes que en BTN hay un jugador LAG que 3-betea agresivamente. ¿Cuál es el ajuste explotativo correcto?",
      "options": [
        "Cerrar tus manos frontera en CO y foldear Q9o para evitar ser explotado OOP",
        "Abrir Q9o a 3.5bb para intimidarlo y que no haga 3-Bet",
        "Hacer open-limp con Q9o para atrapar al LAG"
      ],
      "correctIndex": 0,
      "explanation": "Cuando un 3-bettor agresivo ocupa el asiento con posición directa sobre ti (BTN), debes cerrar las manos frontera de tu rango de CO."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Recreacional muy loose en BB",
      "heroCards": [
        "Kc",
        "8d"
      ],
      "boardCards": [],
      "question": "En BB hay un recreacional muy loose que paga casi todas tus aperturas del BTN. ¿Qué ajuste de composición de rango funciona mejor?",
      "options": [
        "Abrir el 90% de la baraja incluyendo 72o para robarle preflop",
        "Cambiar basuras sin jugabilidad por manos que liguen parejas altas sólidas para sacarle valor",
        "Foldear manos como K8o o A7o y solo abrir conectores pequeños"
      ],
      "correctIndex": 1,
      "explanation": "Si BB no foldea preflop, tus faroles puros pierden fold equity; prioriza manos con cartas altas capaces de ligar Top Pairs sólidas y dominar su rango de call."
    }
  ],
  "16.5": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG y MP foldean",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [],
      "question": "Aplicas el protocolo preflop de 3 pasos antes de abrir A5s en CO. ¿Cuál es el paso 3 al ejecutar el sizing uniforme de 2.5bb?",
      "options": [
        "Decidir solo si te pagan qué vas a hacer en el Turn",
        "Cambiar el sizing a 2bb si sospechas que BTN hará 3-Bet",
        "Saber de antemano si tu mano pagará, hará 4-Bet o foldeará ante un 3-Bet"
      ],
      "correctIndex": 2,
      "explanation": "El paso 3 del protocolo exige ejecutar tu sizing uniforme (2.5bb) teniendo ya trazado el plan exacto (Call, 4-Bet o Fold) si recibes un 3-Bet."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "100bb",
      "villain": "Escalera maestra de RFI",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [],
      "question": "¿Cuál secuencia refleja correctamente la escalera maestra de RFI en 6-Max (100bb) desde UTG hasta SB?",
      "options": [
        "UTG ~16% → MP ~21% → CO ~28% → BTN ~45% → SB ~42%",
        "UTG ~10% → MP ~15% → CO ~20% → BTN ~30% → SB ~55%",
        "UTG ~22% → MP ~22% → CO ~28% → BTN ~40% → SB ~48%"
      ],
      "correctIndex": 0,
      "explanation": "La progresión exacta del mapa resumen 6-Max es: UTG ~16% (2.5bb) → MP ~21% (2.5bb) → CO ~28% (2.5bb) → BTN ~45% (2.5bb) → SB ~42% (3.0bb)."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG foldea",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [],
      "question": "Al aplicar el paso 2 del protocolo RFI ('escanear los asientos restantes'), ¿qué dos perfiles debes detectar inmediatamente antes de abrir una mano frontera?",
      "options": [
        "El tamaño del stack de los jugadores que ya foldearon antes que tú",
        "Un 3-bettor agresivo en posición detrás de ti o dos ciegas que foldean de más",
        "Cuántas manos seguidas ganó el crupier en la última hora"
      ],
      "correctIndex": 1,
      "explanation": "El escaneo de asientos restantes identifica si hay un LAG 3-bettor detrás (te hace cerrar borde) o ciegas que sobre-foldean (te permite expandir)."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "UTG y MP foldean",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [],
      "question": "Según la escalera maestra de RFI en 6-Max (100bb), ¿qué porcentaje aproximado de manos abres desde Cutoff (CO)?",
      "correctPercent": 28,
      "tolerance": 3,
      "explanation": "La referencia exacta de la escalera maestra 6-Max es: UTG ~16%, MP ~21%, CO ~28%, BTN ~45% y SB ~42%."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta SB",
      "heroCards": [
        "Ac",
        "9c"
      ],
      "boardCards": [],
      "question": "En el mapa resumen de RFI 6-Max, ¿qué sizing estándar corresponde a la apertura en SB frente a los demás asientos?",
      "options": [
        "2.0bb en SB y 3.0bb en UTG",
        "2.5bb en todos los asientos sin excepción",
        "3.0bb en SB frente a 2.5bb estándar de UTG a BTN"
      ],
      "correctIndex": 2,
      "explanation": "El mapa resumen establece 2.5bb uniforme de UTG a BTN y 3.0bb en SB para compensar la desventaja posicional frente a la BB."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 1.5bb",
      "villain": "Todos foldean hasta BTN",
      "heroCards": [
        "7d",
        "5d"
      ],
      "boardCards": [],
      "question": "¿Qué tres principios cierran el mapa resumen de RFI 6-Max para la arena?",
      "options": [
        "Cero open-limps, cero cambios de tamaño según fuerza de mano y máxima agresividad desde CO y BTN",
        "Limpear parejas bajas, subir 4bb con AA y jugar pasivo en BTN",
        "Abrir 35% en UTG, variar sizings y evitar robos en SB"
      ],
      "correctIndex": 0,
      "explanation": "La disciplina RFI se resume en: cero open-limps, cero sizing tells por fuerza de mano y máxima presión desde los asientos tardíos CO y BTN."
    }
  ],
  "17.1": [
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb, SB foldea",
      "heroCards": [
        "Qh",
        "7h"
      ],
      "boardCards": [],
      "question": "BTN abre a 2.5bb y SB foldea. Tienes 1bb ya puesta en BB (pagas 1.5bb para un bote final de 5.5bb). ¿Qué % exacto de Pot Odds necesitas?",
      "correctPercent": 27,
      "tolerance": 2,
      "explanation": "Pagas 1.5bb para un bote total de 5.5bb (2.5 + 2.5 + 0.5 de SB). 1.5 / 5.5 = 27.3% (≈ 27%)."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "CO abre a 3.0bb, SB foldea",
      "heroCards": [
        "Td",
        "8d"
      ],
      "boardCards": [],
      "question": "CO sube a 3.0bb y SB foldea. En BB debes añadir 2.0bb para un bote final de 6.5bb. ¿Qué % exacto de Pot Odds teóricos te ofrece el bote?",
      "correctPercent": 31,
      "tolerance": 2,
      "explanation": "2.0bb / 6.5bb = 30.8% (≈ 31%). Al subir el sizing de 2.5bb a 3.0bb, tus Pot Odds empeoran de 27.3% a 30.8%."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb, SB foldea",
      "heroCards": [
        "9s",
        "6d"
      ],
      "boardCards": [],
      "question": "Ante una apertura de 2.5bb tus Pot Odds en BB son 27.3%, pero ¿por qué necesitas alrededor de 33%–36% de equidad bruta real para que el call sea +EV?",
      "options": [
        "Porque la BB siempre paga el doble de rake que el BTN",
        "Porque al jugar Fuera de Posición (OOP) tu realización de equidad (EQR) es menor al 100% (ej. ~80%)",
        "Porque los Pot Odds no incluyen la 0.5bb muerta de la SB"
      ],
      "correctIndex": 1,
      "explanation": "Estar OOP te impide ver todos los rivers gratis y te obliga a foldear equidad ante presión; con un EQR ~80%, necesitas ~33%–36% de equidad bruta para cubrir 27.3%."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Kc",
        "Ts"
      ],
      "boardCards": [],
      "question": "¿Cuáles son las tres desventajas letales que justifican usar estrategia '3-Bet o Fold' en SB en cash 6-Max con rake?",
      "options": [
        "Solo puedes pagar con parejas mayores a JJ y no tienes acceso a blockers",
        "Tienes posición sobre BB, mejor descuento que BB y nunca recibes 4-Bets",
        "Peor descuento (solo 0.5bb), no cierras acción (BB puede hacer squeeze) y juegas OOP pagando rake postflop"
      ],
      "correctIndex": 2,
      "explanation": "En SB solo pusiste 0.5bb, dejas a la BB detrás lista para hacer squeeze o entrar IP sobre ti, y juegas todo el postflop OOP en botes con rake."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "BTN hace min-raise a 2.0bb",
      "heroCards": [
        "8c",
        "5c"
      ],
      "boardCards": [],
      "question": "BTN hace min-raise a 2.0bb y SB foldea. ¿Cuánto pagas en BB, de cuánto queda el bote final y qué Pot Odds exactos recibes?",
      "options": [
        "Pagas 1.0bb para bote de 4.5bb → 22.2%",
        "Pagas 2.0bb para bote de 4.5bb → 44.4%",
        "Pagas 1.0bb para bote de 3.5bb → 28.6%"
      ],
      "correctIndex": 0,
      "explanation": "Ya invertiste 1bb, así que solo añades 1.0bb para un bote total de 2.0 + 2.0 + 0.5 = 4.5bb → 1 / 4.5 = 22.2%."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [],
      "question": "Con QJs en SB frente a una subida de BTN a 2.5bb en mesas con rake, ¿qué ventaja clave ofrece hacer 3-Bet en lugar de flat-call?",
      "options": [
        "Te garantiza cerrar la acción preflop con posición sobre BTN",
        "Te permite ganar el bote preflop sin pagar rake y expulsar a la BB de la mano",
        "Reduce el bote final para poder ver un flop más barato OOP"
      ],
      "correctIndex": 1,
      "explanation": "El 3-Bet toma la iniciativa, niega el squeeze/call barato de BB y te permite ganar el bote preflop libre de rake ('no flop, no drop')."
    }
  ],
  "17.2": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "UTG abre a 2.5bb",
      "heroCards": [
        "Kd",
        "Jc"
      ],
      "boardCards": [],
      "question": "UTG (rango ~16%) abre a 2.5bb y todos foldean hasta tu BB con KJo. ¿Cuál es la acción teórica estándar?",
      "options": [
        "Call automático porque tienes dos figuras y 1bb de descuento",
        "3-Bet a 10bb por valor puro dominando el rango de UTG",
        "Fold disciplinado: contra UTG defiendes solo ~25%–30% y foldeas offsuit dominables como KJo, ATo o QTo"
      ],
      "correctIndex": 2,
      "explanation": "Frente al rango fortísimo de UTG (~16%), KJo está muy dominado por AK, KQ, AJ y QQ+; en BB defiendes solo ~25%–30% priorizando parejas, suited connectors y Broadways suited."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "5d",
        "3d"
      ],
      "boardCards": [],
      "question": "BTN (rango ~45%) abre a 2.5bb y SB foldea. Recibes 53s en BB. ¿Cómo encaja esta mano en tu defensa de BB vs BTN?",
      "options": [
        "Es un Call estándar: contra el rango ancho de BTN defiendes ~55%–62% incluyendo suited connectors/gappers como 53s",
        "Es un Fold claro porque nunca defiendes cartas menores a 7 en BB",
        "Es un 3-Bet obligatorio por valor"
      ],
      "correctIndex": 0,
      "explanation": "Contra el ~45% del BTN, tu defensa total en BB sube a ~55%–62% (~43%–48% Call + ~12%–14% 3-Bet), abarcando manos suited jugables como K6s, Q8s, 97s y 53s."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "SB abre a 3.0bb (Guerra de Ciegas)",
      "heroCards": [
        "Jc",
        "9c"
      ],
      "boardCards": [],
      "question": "Todos foldean, SB abre a 3bb y estás en BB con J9s. ¿Qué ventaja única tiene la BB en Guerra de Ciegas frente a cualquier otro spot?",
      "options": [
        "La SB no puede hacer C-Bet en el Flop en Guerra de Ciegas",
        "Es el único escenario donde la BB juega En Posición (IP, EQR > 100%) durante toda la mano",
        "La BB recibe Pot Odds de 15% sin importar el sizing de SB"
      ],
      "correctIndex": 1,
      "explanation": "Frente a un RFI de SB, la BB combina posición postflop (EQR > 100%), 1bb de descuento y cierre de acción, defendiendo cómodamente ~55%–65%."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "SB abre a 3.0bb",
      "heroCards": [
        "Ah",
        "Qs"
      ],
      "boardCards": [],
      "question": "En Guerra de Ciegas, SB abre a 3.0bb y decides hacer 3-Bet IP desde BB con AQs. ¿Qué tamaño estándar de 3-Bet IP debes usar?",
      "options": [
        "~6bb (min-3-bet) para mantener todas las manos peores de SB",
        "~14bb (casi 5x) porque estás en la ciega grande",
        "~9bb (3x la apertura de SB)"
      ],
      "correctIndex": 2,
      "explanation": "En BB vs SB juegas En Posición (IP), por lo que tu sizing de 3-Bet es ~3x la apertura (~9bb ante 3bb), mezclando valor fuerte (JJ+, AQs+, AKo) con manos de borde."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "UTG abre a 2.5bb, todos foldean",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [],
      "question": "Ante una apertura de UTG a 2.5bb (rango ~16%), ¿qué porcentaje aproximado TOTAL de manos (Call + 3-Bet) defiende la BB?",
      "correctPercent": 28,
      "tolerance": 4,
      "explanation": "Contra UTG (2.5bb), la BB defiende solo ~25%–30% total (~4%–5% de 3-Bet polarizado y ~22%–25% de Call)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Jh",
        "8c"
      ],
      "boardCards": [],
      "question": "¿Cuál es la diferencia aproximada de volumen de defensa en BB entre enfrentar una apertura de 2.5bb de UTG vs una de 2.5bb de BTN?",
      "options": [
        "Contra UTG defiendes ~25%–30%, mientras contra BTN duplicas la defensa a ~55%–62%",
        "Casi idéntica (~35% en ambos casos) porque el sizing de 2.5bb da los mismos Pot Odds",
        "Contra UTG defiendes más (~55%) para aprovechar sus implícitas"
      ],
      "correctIndex": 0,
      "explanation": "Aunque el sizing sea el mismo (2.5bb), la equidad de tu mano cambia radicalmente frente al 16% de UTG (~25%–30% defensa) vs el 45% de BTN (~55%–62% defensa)."
    }
  ],
  "17.3": [
    {
      "type": "choice",
      "position": "BB / SB (100bb)",
      "pot": "REFERENCIA",
      "villain": "Contabilidad de ciegas",
      "heroCards": [
        "Ad",
        "2c"
      ],
      "boardCards": [],
      "question": "Si foldearas el 100% de tus manos en BB y SB, tu winrate sería -100bb/100 y -50bb/100. Si en tus estadísticas pierdes -30bb/100 en BB, ¿qué significa?",
      "options": [
        "Que estás jugando fatal porque cualquier número negativo en BB es una fuga",
        "Que estás rescatando +70bb/100 de ganancia neta respecto a foldear tu ciega",
        "Que debes dejar de defender manos marginales hasta llegar a +10bb/100 en BB"
      ],
      "correctIndex": 1,
      "explanation": "Al empezar cada órbita poniendo -1bb (-100bb/100), terminar en -30bb/100 en BB significa que tu defensa rescata +70bb/100 netos sobre la línea base."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "BTN abre a 2.0bb",
      "heroCards": [
        "Ts",
        "7s"
      ],
      "boardCards": [],
      "question": "Un jugador foldea el 68% de su BB cada vez que BTN abre a 2.0bb–2.5bb. ¿Qué consecuencia explotativa permite esta fuga?",
      "options": [
        "Que el jugador de BB ahorre dinero al evitar botes OOP",
        "Que el BTN tenga que cerrar su rango a 25% por respeto",
        "Que el BTN imprima dinero automático robándole con el 100% de la baraja"
      ],
      "correctIndex": 2,
      "explanation": "Si foldeas 65%–70% ante robos de 2bb–2.5bb, superas con creces el umbral de auto-profit del abridor, permitiéndole robar rentablemente con cualquier dos cartas."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 5.0bb",
      "villain": "UTG abre grande a 3.5bb",
      "heroCards": [
        "Ks",
        "Td"
      ],
      "boardCards": [],
      "question": "UTG abre a 3.5bb y un jugador en BB paga con KTo diciendo 'es mi ciega'. ¿Por qué esto es una fuga clásica de EV?",
      "options": [
        "Porque KTo está aplastada por el rango fuerte de UTG y el sizing grande (3.5bb) destruye el descuento de BB",
        "Porque KTo debía hacer 3-Bet a 14bb por valor contra UTG",
        "Porque en BB nunca se puede pagar con cartas que contengan un Rey"
      ],
      "correctIndex": 0,
      "explanation": "Defender por orgullo una mano offsuit dominada (KTo) contra un sizing grande (3.5bb) desde UTG combina pésimos Pot Odds con dominación severa OOP."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "8h",
        "8d"
      ],
      "boardCards": [],
      "question": "¿Qué fuga comete un jugador que paga habitualmente en SB con manos como QJo, 88 o KJs frente a aperturas de CO/BTN?",
      "options": [
        "Desperdicia la oportunidad de cerrar la acción preflop",
        "Invita squeezes rentables de la BB detrás y queda atrapado OOP en botes con rake",
        "No comete ninguna fuga; pagar con 88 y QJo en SB es el estándar moderno"
      ],
      "correctIndex": 1,
      "explanation": "Hacer flat-call en SB con manos medias entrega dinero muerto a la BB para hacer squeeze y te obliga a jugar sin posición ni iniciativa."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "BTN sube su sizing a 3.0bb",
      "heroCards": [
        "Qc",
        "8d"
      ],
      "boardCards": [],
      "question": "BTN cambia su sizing de robo de 2.0bb a 3.0bb (tus Pot Odds suben de 22.2% a 30.8%). ¿Qué grupo de manos frontera debes recortar PRIMERO en BB?",
      "options": [
        "Las manos suited conectadas como 65s y 76s",
        "Las parejas medias como 66 y 77",
        "Las manos offsuit desconectadas (ej. Q8o, J7o), conservando las suited por su mejor EQR OOP"
      ],
      "correctIndex": 2,
      "explanation": "Al subir el sizing rival a 3bb+, debes defender ~15%–20% menos manos que ante 2bb, recortando primero las offsuit desconectadas porque realizan peor su equidad OOP."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 3.5bb",
      "villain": "BTN baja sizing de 3.0bb a 2.0bb",
      "heroCards": [
        "9h",
        "5h"
      ],
      "boardCards": [],
      "question": "Si el BTN abre a 2.0bb en lugar de 3.0bb, ¿cuánto porcentaje aproximado MÁS de manos debes defender en BB?",
      "correctPercent": 18,
      "tolerance": 4,
      "explanation": "Al bajar las Pot Odds de 30.8% a 22.2%, la corrección técnica exige defender aproximadamente un 15%–20% más de manos ante 2bb que ante 3bb."
    }
  ],
  "17.4": [
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "MP abre 2.5bb, BTN hace cold-call",
      "heroCards": [
        "4c",
        "4s"
      ],
      "boardCards": [],
      "question": "MP abre a 2.5bb y BTN paga 2.5bb. En BB te cuesta 1.5bb completar un bote final de 8.0bb. ¿Qué % de Pot Odds numéricos recibes?",
      "correctPercent": 19,
      "tolerance": 2,
      "explanation": "Pagas 1.5bb para un bote total de 2.5 + 2.5 + 2.5 + 0.5 = 8.0bb → 1.5 / 8.0 = 18.75% (≈ 19%)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "MP abre 2.5bb, BTN paga",
      "heroCards": [
        "Ac",
        "9d"
      ],
      "boardCards": [],
      "question": "MP abre 2.5bb y BTN hace cold-call. Tus Pot Odds en BB son 18.75%, pero tienes A9o. ¿Por qué esta situación es una 'trampa de equidad'?",
      "options": [
        "Porque en bote Multiway OOP contra dos rangos, manos offsuit de una pareja mediocre como A9o realizan pésimamente su equidad y suelen estar dominadas",
        "Porque en realidad solo tienes 40% de Pot Odds cuando hay un caller",
        "Porque A9o debe ir all-in preflop en botes multiway"
      ],
      "correctIndex": 0,
      "explanation": "Aunque el precio sea barato (18.75%), en 3-way OOP una pareja media o Top Pair con kicker flojo pierde valor drásticamente y enfrenta dominación de dos rangos."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "As",
        "3s"
      ],
      "boardCards": [],
      "question": "En el mismo escenario Multiway (CO abre 2.5bb, BTN paga), ¿qué perfil de manos se convierten en 'llamadas estrella' desde BB?",
      "options": [
        "Manos offsuit con una figura como KTo, QJo y A9o",
        "Manos con potencial de Nuts multiway: parejas pequeñas (22–66), Axs y Suited Connectors",
        "Únicamente AA y KK para atrapar a ambos rivales"
      ],
      "correctIndex": 1,
      "explanation": "En botes multiway OOP buscas manos capaces de ligar Nuts (sets con 22–66, color máximo con Axs, escaleras/colores con Suited Connectors) que cobren grandes implícitas."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "LAG en BTN (>55% robo + auto C-Bet)",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [],
      "question": "Enfrentas a un LAG en BTN que roba >55% y hace C-Bet automática en casi todos los flops. ¿Cómo ajustas tu defensa desde ciegas?",
      "options": [
        "Foldeas el 70% preflop para evitar su presión postflop",
        "Haces flat-call en SB con todo tu rango para atraparlo",
        "Aumentas tus 3-Bets desde SB/BB y, cuando pagas en BB, preparas más check-raises en flops bajos y medios"
      ],
      "correctIndex": 2,
      "explanation": "Contra un ladrón agresivo que abusa de la C-Bet, le quitas la iniciativa con más 3-Bets preflop y castigas sus C-Bets de aire con check-raises en texturas bajas/medias."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "Nit en BTN (solo abre 25% y grande)",
      "heroCards": [
        "Jd",
        "8c"
      ],
      "boardCards": [],
      "question": "Un Nit en BTN solo abre el 25% de sus manos (mucho menos que el 45% estándar) y sube a 3bb. ¿Cómo debes ajustar tu defensa en BB con manos marginales como J8o?",
      "options": [
        "Sobre-foldear tus manos marginales sin culpa: no te explota si su rango carece de faroles",
        "Defender 60% igualmente para cumplir la teoría GTO contra BTN",
        "Hacer 3-Bet polarizado con J8o para equilibrar tu rango"
      ],
      "correctIndex": 0,
      "explanation": "Si el rival no mete basura en su rango de robo, sobre-foldear manos marginales en BB es la respuesta explotativa óptima."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "UTG abre 2.5bb, CO paga",
      "heroCards": [
        "3h",
        "3d"
      ],
      "boardCards": [],
      "question": "UTG abre a 2.5bb, CO hace cold-call y estás en BB con 33. ¿Por qué 33 es un call excelente aquí pese a jugar OOP contra dos rivales?",
      "options": [
        "Porque 33 gana al showdown sin mejorar la mayoría de las veces en 3-way",
        "Porque el precio es excelente (18.75%) y 33 busca ligar un Set oculto (potencial de Nuts) con altas implícitas",
        "Porque bloqueas las combinaciones de AA y KK de UTG"
      ],
      "correctIndex": 1,
      "explanation": "Las parejas pequeñas (22–66) son candidatas ideales de call en BB multiway: pagas barato buscando set-mining para destrozar las overpairs o top pairs rivales."
    }
  ],
  "17.5": [
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Ks",
        "Qd"
      ],
      "boardCards": [],
      "question": "Aplicas el protocolo de defensa de ciegas en 3 pasos. Estás en SB ante apertura de BTN a 2.5bb. ¿Cuál es el paso 1 inmediato?",
      "options": [
        "Evaluar si puedes hacer check gratis al Flop",
        "Calcular si tienes 22.2% de Pot Odds para pagar",
        "Activar modo '3-Bet o Fold' descartando el flat-call"
      ],
      "correctIndex": 2,
      "explanation": "El paso 1 pregunta tu asiento: en SB activas automáticamente modo 3-Bet o Fold; solo en BB (donde cierras acción) evalúas Call vs 3-Bet vs Fold."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb, SB foldea",
      "heroCards": [
        "Tc",
        "9d"
      ],
      "boardCards": [],
      "question": "En el paso 2 del protocolo de defensa en BB, ¿qué dos variables debes cruzar antes de añadir el margen por jugar OOP?",
      "options": [
        "El rango estimado de la posición del abridor (ej. UTG 16% vs BTN 45%) y las Pot Odds exactas del sizing (2bb vs 2.5bb vs 3bb+)",
        "El número de fichas del jugador a tu derecha y el color de tus cartas",
        "Tu winrate del mes pasado y la hora de la sesión"
      ],
      "correctIndex": 0,
      "explanation": "Cruzar la anchura del rango abridor con las Pot Odds exactas del sizing (más el descuento de EQR por jugar OOP) determina qué manos defienden."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "RESUMEN",
      "villain": "Objetivo en las ciegas",
      "heroCards": [
        "Ah",
        "7d"
      ],
      "boardCards": [],
      "question": "Según la síntesis ejecutiva de la Unidad 17, ¿cuál es tu objetivo real de winrate al defender SB y BB?",
      "options": [
        "Ganar más de +20bb/100 en BB defendiendo casi el 100% de manos",
        "Perder mucho menos que el -100bb/100 (BB) y -50bb/100 (SB) que costaría foldear siempre",
        "Empatar exactamente en 0bb/100 en ambas ciegas sin hacer 3-Bets"
      ],
      "correctIndex": 1,
      "explanation": "Como ya empiezas invirtiendo a ciegas (-100bb/100 en BB y -50bb/100 en SB), el éxito consiste en minimizar pérdidas con calls disciplinados en BB y 3-Bets quirúrgicos."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.5bb",
      "villain": "BTN abre a 3.0bb, SB foldea",
      "heroCards": [
        "Kd",
        "6c"
      ],
      "boardCards": [],
      "question": "¿Qué relación de Pot Odds en BB (con SB foldeada) debes memorizar para los tres sizings clásicos (2bb / 2.5bb / 3bb)?",
      "options": [
        "33% vs 2bb | 40% vs 2.5bb | 50% vs 3bb",
        "15% vs 2bb | 20% vs 2.5bb | 25% vs 3bb",
        "22.2% vs 2bb | 27.3% vs 2.5bb | 30.8% vs 3bb"
      ],
      "correctIndex": 2,
      "explanation": "Las tres cifras ancla de BB (con SB foldeada) son: 1/4.5 = 22.2% vs 2bb, 1.5/5.5 = 27.3% vs 2.5bb y 2/6.5 = 30.8% vs 3bb."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "SB abre a 3.0bb",
      "heroCards": [
        "7d",
        "7c"
      ],
      "boardCards": [],
      "question": "Todos foldean hasta SB, que sube a 3.0bb. Tienes 77 en BB. Siguiendo el protocolo, ¿por qué aquí NO aplicas descuento de EQR por jugar OOP?",
      "options": [
        "Porque en BB vs SB juegas En Posición (IP) toda la mano y tu EQR supera el 100%",
        "Porque 77 siempre liga trío en el Flop",
        "Porque las parejas medias ignoran la posición"
      ],
      "correctIndex": 0,
      "explanation": "Contra SB, la BB actúa última en Flop, Turn y River, invirtiendo la desventaja habitual y permitiéndole realizar más del 100% de su equidad."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "UTG abre a 2.5bb",
      "heroCards": [
        "Ac",
        "Ts"
      ],
      "boardCards": [],
      "question": "UTG abre a 2.5bb y recibes ATs en SB. Aplicando el protocolo de SB (3-Bet o Fold) y cruzando el rango fuerte de UTG (16%), ¿qué opción descartas de inmediato?",
      "options": [
        "Descartas el Fold porque ATs nunca puede foldearse",
        "Descartas el flat-call (pagar 2bb) para no quedar atrapado OOP ni invitar squeeze de BB",
        "Descartas el 3-Bet porque en SB está prohibido 3-betear a UTG"
      ],
      "correctIndex": 1,
      "explanation": "En SB ante apertura de UTG en mesas con rake, el flat-call es la opción descartada: eliges entre 3-Bet (si encaja en tu rango estrecho vs UTG) o Fold."
    }
  ],
  "18.1": [
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [],
      "question": "Sin información hay 6 combinaciones posibles de AA. Cuando sostienes A5s en tu mano, ¿en qué porcentaje reduces los combos de AA que puede tener el rival?",
      "correctPercent": 50,
      "tolerance": 2,
      "explanation": "Al sostener un As, los combos posibles de AA caen de 6 a 3 (3/6 = -50%), reduciendo drásticamente el riesgo de recibir un 4-Bet de valor."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [],
      "question": "Sin información existen 16 combinaciones posibles de AK. Cuando llevas un As en tu mano (ej. A4s), ¿en qué porcentaje se reducen los combos de AK del rival?",
      "correctPercent": 25,
      "tolerance": 2,
      "explanation": "Quedan 3 Ases y 4 Reyes en la baraja: 3 × 4 = 12 combos de AK frente a 16 originales → una reducción exacta de 4/16 = 25%."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [],
      "question": "Desde SB ante apertura de CO, ¿por qué construyes un rango de 3-Bet LINEAL (merged) incluyendo manos como AJs, KQs, ATs y KJs?",
      "options": [
        "Porque el rango lineal solo se usa cuando estás En Posición (IP)",
        "Porque las manos suited medias son faroles puros sin equidad",
        "Porque en SB no tienes rango de Call y quieres 3-betear tu top continuo por valor y equidad"
      ],
      "correctIndex": 2,
      "explanation": "Al no tener rango de Call en SB (estrategia 3-Bet o Fold), no dejas un hueco en medio: 3-beteas tu bloque superior continuo (lineal/merged)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Ad",
        "3d"
      ],
      "boardCards": [],
      "question": "En BB frente a BTN (donde sí tienes un amplio rango rentable de Call), ¿qué caracteriza a tu rango de 3-Bet POLARIZADO?",
      "options": [
        "Pagas tus manos medias buenas y 3-beteas solo premios (QQ+, AK) junto a faroles con blocker por debajo del umbral de call",
        "3-beteas absolutamente todas las manos del top 20% sin pagar ninguna",
        "Solo haces 3-Bet con parejas menores a 66"
      ],
      "correctIndex": 0,
      "explanation": "El rango polarizado protege tus manos medias jugables mediante el Call con descuento y concentra el 3-Bet en valor fuerte + faroles con blockers (ej. A5s–A2s)."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [],
      "question": "BTN abre a 2.5bb con 100bb efectivos. ¿Por qué tu 3-Bet OOP desde SB o BB sube a ~4x (10bb–11bb) frente al ~3x (7.5bb) usado IP?",
      "options": [
        "Porque en las ciegas los 3-Bets siempre deben ser más pequeños para arriesgar menos",
        "Para negar al abridor un call barato teniendo posición postflop sobre ti",
        "Para darle mejores Pot Odds al BTN y que pague con todo su rango"
      ],
      "correctIndex": 1,
      "explanation": "Estando OOP, subir a ~4x (10bb–11bb) encarece el call del abridor IP, compensando tu desventaja posicional si la mano llega al Flop."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "MP abre a 2.5bb",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [],
      "question": "Antes de mirar tus cartas, ¿cuántas combinaciones totales suman los tres monstruos principales AA (6), KK (6) y AK (16)?",
      "options": [
        "18 combinaciones",
        "36 combinaciones",
        "28 combinaciones"
      ],
      "correctIndex": 2,
      "explanation": "6 combos de AA + 6 combos de KK + 16 combos de AK = 28 combinaciones top; llevar un As o un Rey recorta directamente este núcleo."
    }
  ],
  "18.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Kd",
        "9d"
      ],
      "boardCards": [],
      "question": "CO abre a 2.5bb y estás en BTN con K9s. Además de tu valor evidente (JJ+, AK, AQs), ¿por qué K9s es un buen 3-Bet de presión IP?",
      "options": [
        "Bloquea combos de KK, AK y KQ de CO, juega bien postflop y atrapa a CO OOP con SPR bajo (~4.5–5.5)",
        "Porque K9s domina a AA y KK cuando CO hace 4-Bet",
        "Porque en BTN nunca está permitido hacer 3-Bet con manos suited"
      ],
      "correctIndex": 0,
      "explanation": "Suited Kings medios como K9s/K8s bloquean parte del rango de continuación de CO y, al 3-betear a 7.5bb IP, atrapan a CO OOP en un bote de SPR ~4.5–5.5."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [],
      "question": "En BTN frente a apertura de CO a 2.5bb, ¿por qué Broadways offsuit de borde como AJo o KQo suelen preferir el 3-Bet IP antes que el flat-call?",
      "options": [
        "Porque AJo no tiene equidad suficiente para pagar un 2.5bb",
        "Para llevarse el bote de inmediato con un blocker fuerte y evitar que las ciegas hagan squeeze detrás",
        "Para convertir la mano en un farol puro sin valor de showdown"
      ],
      "correctIndex": 1,
      "explanation": "Hacer 3-Bet IP con AQo/AJo/KQo presiona el rango amplio de CO, aprovecha sus blockers y elimina el riesgo de que SB/BB lancen un squeeze."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [],
      "question": "Comparando SB vs BB frente a una apertura de BTN a 2.5bb: ¿dónde encajan manos como KTs, QJs y JTs en la estrategia moderna?",
      "options": [
        "En ambas posiciones se hace flat-call",
        "En SB se foldean siempre y en BB hacen 3-Bet all-in",
        "En SB entran en tu rango de 3-Bet Lineal (10bb–11bb), mientras en BB suelen ir al rango de Call con descuento"
      ],
      "correctIndex": 2,
      "explanation": "En SB usas 3-Bet Lineal (88+, ATs+, KTs+, QJs, JTs, AJo+, KQo); en BB esas mismas manos medias jugables pagan con descuento dentro de tu estrategia polarizada."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [],
      "question": "BTN abre a 2.5bb y recibes KJs en BB. Dentro de una estrategia polarizada en BB, ¿por qué KJs suele preferir Call antes que 3-Bet?",
      "options": [
        "Porque ya es muy rentable pagando con descuento y no quieres convertirla en un 3-Bet vulnerable a 4-Bet",
        "Porque KJs es demasiado débil para pagar un robo del BTN",
        "Porque KJs bloquea los faroles del BTN"
      ],
      "correctIndex": 0,
      "explanation": "En BB, manos medias fuertes como KJs, QTs, 88 y ATo realizan gran equidad pagando con descuento; el 3-Bet polarizado reserva los bluffs para manos justo debajo del call."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [],
      "question": "Al hacer 3-Bet IP en BTN a 7.5bb frente a CO (2.5bb), si CO paga, ¿qué SPR aproximado queda en el Flop con stacks de 100bb?",
      "options": [
        "SPR altísimo (~15 a 20)",
        "SPR bajo (~4.5 a 5.5) que dificulta a CO jugar OOP sin iniciativa",
        "SPR menor a 1 (all-in automático en el Flop)"
      ],
      "correctIndex": 1,
      "explanation": "El bote en el Flop es ~16.5bb con ~92.5bb detrás (SPR ~5.5), un escenario muy incómodo para CO jugando OOP contra tu rango con iniciativa."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [],
      "question": "En tu estrategia polarizada de 3-Bet desde BB contra BTN, además de A5s–A2s, ¿por qué se incluyen ocasionalmente conectores bajos como 76s o 65s?",
      "options": [
        "Porque bloquean las combinaciones de AA y KK",
        "Porque dominan a las parejas altas de BTN",
        "Porque necesitan iniciativa y buena jugabilidad postflop, aportando cobertura de boards bajos a tu rango de 3-Bet"
      ],
      "correctIndex": 2,
      "explanation": "Conectores suited como 76s/65s ganan mucho tomando la iniciativa, juegan muy bien en botes 3-bet y evitan que tu rango de 3-Bet quede sin conexión en flops bajos."
    }
  ],
  "18.3": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "Un jugador en BB hace un 'mini-3-bet' subiendo de 2.5bb a 5.5bb contra BTN. ¿Por qué es una fuga grave?",
      "options": [
        "Le regala al BTN IP Pot Odds de ~25%–28% con posición asegurada, permitiéndole pagar casi el 100% de su rango",
        "Porque 5.5bb es demasiado grande y asusta a las manos peores",
        "Porque obliga al BTN a ir all-in con cualquier pareja"
      ],
      "correctIndex": 0,
      "explanation": "Un mini-3-bet OOP (5.5bb–6bb) ofrece un precio irresistible al abridor en posición, anulando tu fold equity y obligándote a jugar un bote inflado OOP."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "UTG abre a 2.5bb",
      "heroCards": [
        "9c",
        "9s"
      ],
      "boardCards": [],
      "question": "UTG (rango 16%) abre a 2.5bb y tienes 99 en BTN. ¿Qué error supone convertir 99 o QJs en un 3-Bet sin plan aquí?",
      "options": [
        "Ninguno: 99 siempre debe hacer 3-Bet/5-Bet all-in contra UTG",
        "Desperdicias una mano excelente de call IP y te ves obligado a foldear tu equidad cuando UTG mete 4-Bet",
        "Te impide ver el Turn si UTG solo paga"
      ],
      "correctIndex": 1,
      "explanation": "Contra el rango estrecho de UTG, 99 y QJs realizan muy bien su equidad pagando IP; convertirlas en 3-Bet te fuerza a tirar buena equidad ante un 4-Bet."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "Recreacional Calling Station abre en CO",
      "heroCards": [
        "Ad",
        "2c"
      ],
      "boardCards": [],
      "question": "Un recreacional en CO nunca foldea ante 3-Bets. ¿Por qué 3-betear polarizado con basura como A2o o K5o contra él destruye tu EV?",
      "options": [
        "Porque A2o tiene 65% de equidad contra cualquier call",
        "Porque los calling stations siempre hacen 5-Bet de farol",
        "Porque tus faroles no generan fold equity y terminas jugando un bote grande OOP con una mano dominada"
      ],
      "correctIndex": 2,
      "explanation": "Polarizar con faroles débiles exige fold equity; contra rivales que pagan todo, elimina la basura y 3-betea linealmente por valor."
    },
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "UTG abre a 2.5bb",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [],
      "question": "Contra una apertura de UTG (rango ~16%), ¿qué porcentaje aproximado de manos (frecuencia de 3-Bet) es saludable usar?",
      "correctPercent": 5,
      "tolerance": 2,
      "explanation": "Contra UTG tu rango de 3-Bet debe ser estrechísimo (~4%–5%: QQ+/KK+, AK y una pizca de A5s/AQs), ya que UTG rara vez foldea basura."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "As",
        "4s"
      ],
      "boardCards": [],
      "question": "¿Cuál es la 'regla de oro' que debes cumplir ANTES de hacer clic en el botón de 3-Bet?",
      "options": [
        "Decidir de antemano si tu mano será 3-Bet/Call al 4-Bet, 3-Bet/5-Bet Shove o 3-Bet/Fold disciplinado",
        "Esperar a ver si el rival hace 4-Bet y luego improvisar según tu intuición",
        "Asegurarte de que siempre llevas al menos una pareja"
      ],
      "correctIndex": 0,
      "explanation": "Nunca hagas un 3-Bet a ciegas: antes de pulsar el botón debes saber exactamente si tu mano foldea, paga o empuja all-in ante un 4-Bet."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Kc",
        "8c"
      ],
      "boardCards": [],
      "question": "¿Cómo debe escalar tu frecuencia de 3-Bet al pasar de enfrentar una apertura de UTG (16%) a una de CO/BTN (28%–45%)?",
      "options": [
        "Baja del 15% contra UTG al 4% contra BTN",
        "Sube desde ~4%–5% contra UTG hasta ~10%–16% contra CO/BTN",
        "Se mantiene fija en 8% sin importar quién abrió"
      ],
      "correctIndex": 1,
      "explanation": "Cuanto más amplio abre el rival (CO/BTN), más manos débiles tiene que foldear ante agresión, elevando tu frecuencia de 3-Bet del ~4%–5% al ~10%–16%."
    }
  ],
  "18.4": [
    {
      "type": "choice",
      "position": "BTN (40bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb (40bb efectivos)",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [],
      "question": "Con stacks efectivos de 35bb–50bb, ¿cómo ajustas tu sizing de 3-Bet y qué manos ganan peso?",
      "options": [
        "Subes el sizing a 5x y priorizas 54s/65s por sus implícitas",
        "Dejas de hacer 3-Bets por completo hasta tener 100bb",
        "Bajas ligeramente el sizing (~2.5x IP, ~3.2x OOP) y priorizas blockers con cartas altas (AQ, AJ, KQ, A5s)"
      ],
      "correctIndex": 2,
      "explanation": "Con 35bb–50bb un 3-Bet más contenido ya compromete gran parte del stack, y las cartas altas con blockers superan a conectores bajos sin SPR suficiente."
    },
    {
      "type": "choice",
      "position": "SB (180bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb (Deep Stack 180bb)",
      "heroCards": [
        "Ad",
        "5d"
      ],
      "boardCards": [],
      "question": "Juegas Deep Stack (150bb–200bb) en SB contra apertura de BTN a 2.5bb. ¿Qué doble ajuste debes aplicar a tu 3-Bet OOP?",
      "options": [
        "Subir el sizing OOP a 4.5x–5x y priorizar manos suited capaces de hacer las Nuts (A5s–A2s, SC, Suited Broadways)",
        "Bajar el sizing a 2.5x y 3-betear más manos offsuit marginales como ATo/KJo",
        "Hacer solo flat-call con todo tu rango porque el stack es muy profundo"
      ],
      "correctIndex": 0,
      "explanation": "A 150bb–200bb el SPR alto castiga severamente las manos offsuit marginales OOP; sube el sizing a 4.5x–5x y prioriza manos suited con potencial de Nuts."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre 2.5bb (Fold to 3-Bet 72%)",
      "heroCards": [
        "Kd",
        "7d"
      ],
      "boardCards": [],
      "question": "Haces 3-Bet IP a 7.5bb para ganar ~4bb en el bote (2.5bb + 1.5bb ciegas). Sin contar tu equidad postflop, ¿qué % de folds necesita para ser auto-rentable?",
      "correctPercent": 65,
      "tolerance": 3,
      "explanation": "Riesgo / (Riesgo + Recompensa) = 7.5 / (7.5 + 4.0) = 7.5 / 11.5 = 65.2% (≈ 65%). Si el rival foldea >65%, tus bluffs ganan dinero automático."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO tiene Fold to 3-Bet del 70%",
      "heroCards": [
        "As",
        "8s"
      ],
      "boardCards": [],
      "question": "El HUD muestra que CO foldea un 70% ante 3-Bets (>62%–65%). ¿Cómo explotas al máximo esta tendencia?",
      "options": [
        "Eliminas todos tus bluffs y solo 3-beteas AA y KK",
        "Cambias a un rango ultra-polarizado añadiendo muchos más 3-Bet bluffs con blockers (A2s–A9s, K7s–K9s, AJo/KQo)",
        "Dejas de hacer 3-Bet y solo pagas para no asustarlo"
      ],
      "correctIndex": 1,
      "explanation": "Contra un overfolder (>62%–65% Fold to 3-Bet), cada 3-Bet bluff con blockers imprime dinero inmediato gracias a sus folds directos."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "MP tiene Fold to 3-Bet del 30%",
      "heroCards": [
        "Ac",
        "Js"
      ],
      "boardCards": [],
      "question": "Enfrentas a un rival que casi nunca foldea a 3-Bets (Fold to 3-Bet <40%). ¿Cuál es el ajuste explotativo correcto?",
      "options": [
        "Añadir más faroles como 74s y A2o para equilibrarte",
        "Hacer mini-3-bets a 4bb con cualquier dos cartas",
        "Eliminar los 3-Bet bluffs débiles y usar un rango 100% lineal expandido por valor (99+, AJs+, KQs, AQo+)"
      ],
      "correctIndex": 2,
      "explanation": "Si el rival paga de más ante 3-Bets, tus faroles pierden dinero; cámbialos por un rango 100% lineal que domine su amplio rango de call."
    },
    {
      "type": "choice",
      "position": "BB (180bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre 2.5bb (200bb efectivos)",
      "heroCards": [
        "Ks",
        "Qd"
      ],
      "boardCards": [],
      "question": "Con 200bb efectivos OOP, ¿por qué debes evitar 3-betear manos offsuit marginales que en 40bb serían buenos candidatos?",
      "options": [
        "Porque con SPR alto una sola pareja offsuit sufre mucho OOP y rara vez gana botes gigantes de 200bb",
        "Porque con 200bb las cartas offsuit tienen prohibido hacer 3-Bet",
        "Porque los blockers de Rey no existen en mesas deep stack"
      ],
      "correctIndex": 0,
      "explanation": "A mayor profundidad (150bb–200bb), la jugabilidad y la capacidad de ligar Nuts (colores, escaleras, sets) pesan mucho más que las parejas simples offsuit."
    }
  ],
  "18.5": [
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [],
      "question": "Recorres el protocolo de 3 pasos para construir tu 3-Bet en SB vs BTN. ¿Qué defines en el Paso 1?",
      "options": [
        "El tamaño exacto de tu C-Bet en el River",
        "La arquitectura (Lineal vs Polarizada) según si tienes rango de Call en ese asiento y cuánto foldea el rival",
        "Si vas a mostrar tus cartas al final de la mano"
      ],
      "correctIndex": 1,
      "explanation": "El Paso 1 define si vas Lineal (sin rango de call en SB o contra rival que paga de más) o Polarizado (con rango de call en BB/IP o contra rival que sobre-foldea)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "As",
        "3s"
      ],
      "boardCards": [],
      "question": "En la síntesis ejecutiva de la Unidad 18, ¿qué dos cifras resumen el poder de bloqueo de llevar un As en tu mano al 3-betear?",
      "options": [
        "Elimina el 100% de combos de AA y KK",
        "Elimina el 25% de combos de AA (6→4.5) y el 50% de AK (16→8)",
        "Elimina el 50% de combos de AA (6→3) y el 25% de AK (16→12)"
      ],
      "correctIndex": 2,
      "explanation": "Un As en tu mano corta a la mitad los combos de AA (6→3, -50%) y en una cuarta parte los de AK (16→12, -25%)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre a 2.5bb",
      "heroCards": [
        "Kc",
        "Ks"
      ],
      "boardCards": [],
      "question": "Siguiendo la síntesis ejecutiva, ¿qué sizings base (100bb) corresponden a un 3-Bet IP vs OOP frente a una apertura de 2.5bb?",
      "options": [
        "~3x IP (7.5bb) y ~4x OOP (10bb–11bb)",
        "~2x IP (5bb) y ~3x OOP (7.5bb)",
        "~4x IP (10bb) y ~3x OOP (7.5bb)"
      ],
      "correctIndex": 0,
      "explanation": "Los sizings maestros a 100bb son ~3x IP (7.5bb) y ~4x OOP (10bb–11bb)."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "MP abre a 2.5bb (paga de más)",
      "heroCards": [
        "Td",
        "Ts"
      ],
      "boardCards": [],
      "question": "¿En qué dos situaciones clave recomienda la síntesis usar un rango de 3-Bet LINEAL?",
      "options": [
        "En BB contra BTN y contra rivales que foldean >70% al 3-Bet",
        "En SB (donde no hay rango de call) y contra jugadores que pagan demasiados 3-Bets",
        "Solo cuando tienes menos de 15bb efectivos"
      ],
      "correctIndex": 1,
      "explanation": "El rango lineal (merged) es la herramienta ideal en SB (sin flat-call) y contra oponentes que defienden demasiado pagando 3-Bets."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "CO abre 2.5bb (sobre-foldea)",
      "heroCards": [
        "Ks",
        "8s"
      ],
      "boardCards": [],
      "question": "¿Qué combinación de factores hace que el Paso 2 del protocolo priorice manos como A5s o K8s para un 3-Bet de farol?",
      "options": [
        "Evitan tener que planificar una respuesta ante 4-Bet",
        "Son las manos con menor equidad posible para equilibrar",
        "Combinan Blockers de As/Rey con jugabilidad suited postflop"
      ],
      "correctIndex": 2,
      "explanation": "El Paso 2 verifica Blockers (As/Rey que reducen AA/KK/AK) y jugabilidad suited para conservar equidad si te pagan."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 4.0bb",
      "villain": "BTN abre a 2.5bb",
      "heroCards": [
        "Jh",
        "Jd"
      ],
      "boardCards": [],
      "question": "Haces 3-Bet OOP con JJ a 10.5bb desde BB contra BTN. Según el Paso 3 del protocolo, ¿qué debes tener claro antes de clicar?",
      "options": [
        "Tu respuesta exacta si BTN responde con un 4-Bet",
        "Que jamás puedes foldear JJ pase lo que pase en el Flop",
        "Que debes hacer check-fold si cae cualquier carta menor a J"
      ],
      "correctIndex": 0,
      "explanation": "Toda ejecución de 3-Bet exige fijar el sizing correcto (4x OOP) y tener ya decidida tu respuesta ante un 4-Bet rival."
    }
  ],
  "19.1": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "MP abre 2.5bb, CO hace cold-call",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [],
      "question": "MP abre a 2.5bb, CO paga 2.5bb y estás en BTN (IP) con AQs. Aplicando la regla exacta de sizing del Squeeze IP (4x + 1x por caller), ¿a cuánto subes?",
      "options": [
        "A ~7.5bb (3x) igual que un 3-Bet normal",
        "A ~10bb–11bb (4x + 1x por cada caller = 5x aprox.)",
        "A ~16bb para asegurar que ambos foldeen"
      ],
      "correctIndex": 1,
      "explanation": "En Posición la fórmula es 4x + 1x por cada caller: frente a 2.5bb + 1 caller, tu Squeeze IP óptimo ronda 10bb–11bb."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN hace cold-call",
      "heroCards": [
        "Kd",
        "Kh"
      ],
      "boardCards": [],
      "question": "CO abre a 2.5bb y BTN paga. Estás OOP en SB con KK. Aplicando la regla de Squeeze OOP (4.5x–5x + 1x por caller), ¿qué tamaño es estándar?",
      "options": [
        "~8.5bb para no asustar al BTN",
        "~20bb para ponerlos all-in en el Flop",
        "~12bb–14bb para negar odds baratas a ambos rivales"
      ],
      "correctIndex": 2,
      "explanation": "Fuera de Posición usas 4.5x–5x + 1x por caller, lo que ante 2.5bb + 1 call arroja un sizing de ~12bb–14bb."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 12.0bb",
      "villain": "Abriste 2.5bb, BTN 3-betea a 8bb",
      "heroCards": [
        "Ac",
        "5c"
      ],
      "boardCards": [],
      "question": "Con 100bb efectivos, ¿cómo se polariza la arquitectura de un 4-Bet (~2.2x–2.5x el 3-Bet, unos 19bb–23bb)?",
      "options": [
        "Valor puro (QQ+/KK+, AK) dispuesto a ir all-in + 4-Bet Bluffs con Blockers (A5s, A4s) que foldean al 5-Bet shove",
        "Todas las parejas de 77 a AA sin ningún farol",
        "Manos medias como 99, T9s y KJo para ver si ligan en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "A 100bb el 4-Bet se polariza: tus mejores premios buscan all-in y tus bluffs con blocker (A5s/A4s) presionan al rival y foldean disciplinadamente al 5-Bet shove."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb (3-Way)",
      "villain": "MP y BB pagan tu apertura",
      "heroCards": [
        "Qh",
        "Jd"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "6c"
      ],
      "question": "En un bote Multiway (3+ jugadores), ¿cómo cambia la Carga Mínima de Defensa (MDF) y el valor de una sola pareja?",
      "options": [
        "La MDF recae solo en el último jugador y una pareja gana más valor",
        "La MDF se reparte entre todos los rivales, la frecuencia de C-Bet/farol cae drásticamente y una sola pareja pierde valor",
        "No cambia nada respecto a un bote Heads-Up"
      ],
      "correctIndex": 1,
      "explanation": "Al haber varios rivales, la responsabilidad de defender se divide entre todos; por eso tu frecuencia de C-Bet y farol cae y una sola pareja se vuelve mucho más vulnerable."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "Ah",
        "Ks"
      ],
      "boardCards": [],
      "question": "¿Por qué el jugador que hizo cold-call en medio queda atrapado 'en sándwich' ante un Squeeze?",
      "options": [
        "Porque siempre tiene menos fichas que el jugador en BB",
        "Porque las reglas le prohíben hacer 4-Bet tras haber hecho call",
        "Porque su rango está capeado (casi nunca lleva AA/KK/QQ/AK) y además el abridor original todavía habla detrás de él"
      ],
      "correctIndex": 2,
      "explanation": "El cold-caller habría 3-beteado sus monstruos, así que su rango está capeado y no puede pagar cómodo sabiendo que el abridor original aún puede meter 4-Bet detrás."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 11.5bb",
      "villain": "Abriste 2.5bb, CO 3-betea a 8bb",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [],
      "question": "Abriste en MP a 2.5bb y CO te 3-betea a 8bb (100bb efectivos). ¿Qué rango de sizing (multiplicador) define un 4-Bet estándar?",
      "options": [
        "~2.2x–2.5x el tamaño del 3-Bet (~19bb–23bb)",
        "~4x el tamaño del 3-Bet (~32bb)",
        "~1.5x el tamaño del 3-Bet (~12bb)"
      ],
      "correctIndex": 0,
      "explanation": "Un 4-Bet estándar a 100bb sube a ~2.2x–2.5x el 3-Bet (unos 19bb–23bb), suficiente para presionar sin quedar automáticamente comprometido con tus bluffs."
    }
  ],
  "19.2": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 13.5bb",
      "villain": "Abriste 2.5bb, BB 3-betea a 10.5bb",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [],
      "question": "Abriste CO a 2.5bb y BB te hace 3-Bet a 10.5bb. ¿Por qué estando IP tu 4-Bet puede ser compacto (~2.1x–2.3x → 22bb–24bb)?",
      "options": [
        "Porque IP quieres que BB pague con toda su basura",
        "Porque ya deja a los 3-Bet bluffs de BB fuera de odds sin arriesgar 30bb si BB despierta con AA/KK",
        "Porque un 4-Bet mayor a 24bb está prohibido con 100bb"
      ],
      "correctIndex": 1,
      "explanation": "Un 4-Bet IP compacto (22bb–24bb) logra la misma presión sobre los bluffs rivales ahorrándote fichas cuando te topas con el tope de su rango."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 13.5bb",
      "villain": "Abriste 2.5bb, BB 3-betea a 10.5bb",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [],
      "question": "Abriste CO a 2.5bb y BB te 3-betea a 10.5bb. ¿Qué tipo de manos medias con gran realización puedes simplemente PAGAR IP frente al 3-Bet?",
      "options": [
        "K7o, Q8o y A4o para ver si ligas pareja",
        "Únicamente AA y KK para hacer trampa",
        "AQs, KQs, JTs, TT y 99"
      ],
      "correctIndex": 2,
      "explanation": "Estando IP, manos con alta jugabilidad y realización de equidad como AQs, KQs, JTs, TT y 99 defienden rentablemente con Call ante el 3-Bet."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 9bb (3-Way)",
      "villain": "MP y BB en el Flop",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "6c"
      ],
      "question": "Bote Multiway IP en BTN contra MP y BB en flop K♠ 9♦ 6♣ con K♣ J♣. ¿Cuál es la línea más prudente cuando ambos chequean?",
      "options": [
        "Hacer check-back para controlar el bote en lugar de inflarlo con un kicker vulnerable contra dos rangos",
        "Apostar 100% pot para proteger tu Rey contra dos rivales",
        "Ir all-in directo porque tienes Top Pair"
      ],
      "correctIndex": 0,
      "explanation": "En multiway, Top Pair con kicker medio (KJ) no quiere jugar por tres calles contra dos rangos; aprovechar el BTN para hacer check-back controla el bote y protege tu rango de check."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "Ad",
        "Js"
      ],
      "boardCards": [],
      "question": "CO abre a 2.5bb, BTN paga y recibes AJo en BB. ¿Por qué un Squeeze a ~13.5bb supera a pagar para jugar 3-way OOP?",
      "options": [
        "Porque AJo es una mano imbatible en botes multiway",
        "Castigas el rango ancho de CO y el rango capeado de BTN, ganando 6.5bb al instante muchas veces y evitando jugar AJo 3-way OOP",
        "Porque al pagar en BB pierdes el derecho a apostar en el Turn"
      ],
      "correctIndex": 1,
      "explanation": "Pagar AJo para jugar 3-way OOP es muy incómodo; un Squeeze a 13.5bb aprovecha el blocker de As, el dinero muerto y la debilidad estructural del cold-caller."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 11.5bb",
      "villain": "Abriste 2.5bb, BTN 3-betea a 7.5bb",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "Abriste OOP en MP a 2.5bb y BTN te 3-betea a 7.5bb. ¿Por qué tu 4-Bet OOP sube proporcionalmente más grande (~2.5x–2.7x → 19bb–21bb)?",
      "options": [
        "Porque desde MP siempre se apuesta el doble que desde BTN",
        "Para que BTN pague con todas sus parejas pequeñas",
        "Para impedir que BTN pague barato con posición asegurada sobre ti en un bote gigante"
      ],
      "correctIndex": 2,
      "explanation": "Estando OOP contra BTN, un 4-Bet demasiado corto le daría excelentes Pot Odds en posición; subir a ~2.5x–2.7x (19bb–21bb) le niega ese call barato."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [],
      "question": "CO abre 2.5bb, BTN hace cold-call y estás en BB con KQs. Si lanzas un Squeeze a 13.5bb, ¿cuánto dinero muerto hay ya en el centro antes de tu apuesta?",
      "options": [
        "6.5bb (2.5bb CO + 2.5bb BTN + 0.5bb SB + 1bb BB)",
        "2.5bb",
        "13.5bb"
      ],
      "correctIndex": 0,
      "explanation": "Hay 6.5bb de dinero muerto en el bote (2.5 + 2.5 + 0.5 + 1.0), lo que convierte al Squeeze en una de las jugadas con mayor EV preflop."
    }
  ],
  "19.3": [
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "BOTE: 12bb (4-Way)",
      "villain": "3 rivales pagan preflop",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "9s",
        "7h",
        "4c"
      ],
      "question": "Haces C-Bet de farol contra 3 rivales en el Flop. Si cada rival tiene solo un 35% de probabilidad de haber conectado algo, ¿qué % de veces habrá conectado AL MENOS UNO?",
      "correctPercent": 73,
      "tolerance": 3,
      "explanation": "La probabilidad de que nadie conecte es 0.65 × 0.65 × 0.65 = 27.5%. Por tanto, al menos uno conecta el 1 - 0.275 = 72.5% (≈ 73%) de las veces."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [],
      "question": "Un jugador en BB hace un Squeeze demasiado corto a 8bb frente a 2.5bb + call. ¿Por qué esto es una fuga cara?",
      "options": [
        "Porque 8bb obliga a CO a foldear incluso AA y KK",
        "Si CO paga, BTN cierra la acción recibiendo Pot Odds de ensueño (~22%) en posición, arrastrándote a un bote gigante 3-way OOP",
        "Porque BTN no puede pagar una apuesta de 8bb"
      ],
      "correctIndex": 1,
      "explanation": "Un Squeeze corto regala un precio escandaloso al cold-caller en posición si el abridor paga, destruyendo el objetivo principal del Squeeze."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb (3-Way)",
      "villain": "BTN y BB pagan preflop",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [
        "Kh",
        "8c",
        "3d"
      ],
      "question": "En un bote Multiway (3 jugadores) donde sí tienes ventaja real de valor/protección (ej. AA en K83r), ¿qué sizing de C-Bet recomienda la corrección técnica?",
      "options": [
        "Sizing grande (85%–100% pot) para echar a todos los proyectos",
        "Overbet del 150% pot porque hay más jugadores",
        "Sizing pequeño (25%–33% pot): como los rivales no pueden defender aire con otros detrás, fuerza folds arriesgando la mitad"
      ],
      "correctIndex": 2,
      "explanation": "En botes multiway, los rivales ya no pueden flotar con aire porque otros jugadores hablan detrás; un sizing pequeño de 25%–33% cumple el objetivo arriesgando mucho menos."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 29bb",
      "villain": "UTG abre, tú 3-beteas MP, UTG hace 4-Bet",
      "heroCards": [
        "Jc",
        "Jd"
      ],
      "boardCards": [],
      "question": "UTG abre a 2.5bb, tú haces 3-Bet en MP y UTG responde con un 4-Bet a 22bb. ¿Qué rango representa casi exclusivamente ese 4-Bet de UTG vs MP?",
      "options": [
        "KK+ y AKs casi exclusivamente; no debes enamorarte de JJ ni AQo",
        "Un rango muy polarizado con 50% de conectores suited bajos",
        "Cualquier pareja desde 77+ y cualquier As suited"
      ],
      "correctIndex": 0,
      "explanation": "En el duelo de posiciones más estrechas (UTG vs MP), un 4-Bet representa un rango ultracompacto (KK+, AKs); respetar posiciones evita quemar cajas con JJ o AQo."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "Abriste CO, BTN te 3-betea a 8bb",
      "heroCards": [
        "9h",
        "9d"
      ],
      "boardCards": [],
      "question": "¿Por qué manos medias como 99 o KJo son MALOS candidatos para hacer 4-Bet de farol?",
      "options": [
        "Porque 99 tiene demasiada equidad contra AA",
        "Porque desperdician su equidad/jugabilidad y NO bloquean las manos de valor rivales (AA/KK)",
        "Porque KJo siempre debe hacer 4-Bet por valor puro"
      ],
      "correctIndex": 1,
      "explanation": "Los 4-Bet bluffs necesitan blockers de AA/KK (como A5s/A4s) y poca pérdida al foldear ante 5-Bet; 99 y KJo no bloquean AA/KK y queman buena equidad."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 12bb (3-Way)",
      "villain": "SB y BB pagan preflop",
      "heroCards": [
        "Ah",
        "Tc"
      ],
      "boardCards": [
        "8s",
        "7s",
        "5d"
      ],
      "question": "Abriste en BTN con ATo, pagaron SB y BB (3-way) y el flop cae 8♠ 7♠ 5♦ sin nada para ti. ¿Cuál es el ajuste correcto?",
      "options": [
        "C-Bet automática del 50% porque tienes la iniciativa preflop",
        "C-Bet del 100% pot para representar sobrepareja",
        "Check atrás disciplinado: en multiway tu farol automático choca contra un muro de conexiones rivales"
      ],
      "correctIndex": 2,
      "explanation": "Con dos rivales en un flop conectado, la probabilidad de que alguien haya ligado pareja, dobles o proyecto es altísima; frena los faroles puros en multiway."
    }
  ],
  "19.4": [
    {
      "type": "slider",
      "position": "CO (100bb)",
      "pot": "BOTE: 122bb",
      "villain": "Tu 4-Bet a 22bb recibe 5-Bet All-In (100bb)",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [],
      "question": "Con 100bb haces 4-Bet bluff a 22bb con A5s y el rival empuja 5-Bet all-in (100bb). Pagas 78bb para un bote final de 200bb. ¿Qué % de equidad mínima necesitas?",
      "correctPercent": 39,
      "tolerance": 2,
      "explanation": "78bb / 200bb = 39%. Como A5s solo tiene ~31% contra KK+, AK, puedes foldear rentablemente tu 4-Bet bluff a 100bb."
    },
    {
      "type": "choice",
      "position": "BTN (45bb)",
      "pot": "BOTE: 13bb",
      "villain": "Abriste 2.5bb, SB 3-betea a 10bb (45bb ef.)",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "Con stacks efectivos de 35bb–55bb, abres a 2.5bb y recibes 3-Bet a 10bb. ¿Por qué NO debes hacer un 4-Bet no all-in a 20bb?",
      "options": [
        "Porque te deja menos de media apuesta del bote detrás (pot-committed); a esta profundidad tu 4-Bet debe ser All-In directo (Rip/Shove)",
        "Porque con 45bb está prohibido hacer 4-Bet con AK",
        "Porque 20bb es un sizing demasiado pequeño que da odds de 10%"
      ],
      "correctIndex": 0,
      "explanation": "Entre 35bb y 55bb un 4-Bet pequeño te ata al bote sin margen de fold; la geometría correcta es ir 4-Bet All-In directo con 99+, AK, AQs."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "LAG abre CO, recreacional pasivo paga BTN",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [],
      "question": "Un LAG que foldea mucho ante 3-Bet abre en CO y un recreacional pasivo hace cold-call en BTN. ¿Por qué este es el 'spot de oro' para hacer Squeeze?",
      "options": [
        "Porque ambos jugadores siempre llevarán AA y KK",
        "Capturas el bote muerto si ambos foldean o aíslas al recreacional en un bote grande con iniciativa",
        "Porque el recreacional pasivo hará 4-Bet de farol el 80% de las veces"
      ],
      "correctIndex": 1,
      "explanation": "Combinar un abridor amplio que foldea al 3-Bet con un cold-caller pasivo de rango capeado maximiza tanto tu fold equity como el valor de aislar al recreacional."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 11bb",
      "villain": "Nit en SB hace 3-Bet (solo 3% 3-Bet)",
      "heroCards": [
        "Ad",
        "4d"
      ],
      "boardCards": [],
      "question": "Enfrentas a un jugador Nit que nunca hace 3-Bet de farol (solo 3-betea QQ+, AK). ¿Cuál debe ser tu frecuencia de 4-Bet Bluff contra él?",
      "options": [
        "Alrededor del 25% para mantener equilibrio GTO",
        "Alrededor del 50% usando A5s y A4s",
        "Exactamente 0%: si nunca foldea basura al 4-Bet, tus bluffs queman dinero"
      ],
      "correctIndex": 2,
      "explanation": "Un 4-Bet bluff solo funciona si el rival tiene 3-Bet bluffs que foldear; contra un Nit con rango puro de valor, tu frecuencia de 4-Bet bluff baja a 0%."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 11bb",
      "villain": "Nit en BB hace 3-Bet a 10bb",
      "heroCards": [
        "7s",
        "7c"
      ],
      "boardCards": [],
      "question": "Abriste BTN a 2.5bb y un Nit te 3-betea a 10bb con un rango de KK+/AA (stacks efectivos 150bb+). ¿Qué regla permite pagar IP con 77 por set-mining?",
      "options": [
        "La regla de las odds implícitas de 15–20x el call pendiente cuando tienes posición y stacks profundos",
        "La regla del 2 y 4 en el River",
        "Pagar siempre sin importar el tamaño del stack porque 77 es pareja"
      ],
      "correctIndex": 0,
      "explanation": "Contra un rango muy estrecho y fuerte, pagar en posición con parejas pequeñas requiere ~15–20 veces el coste del call en stacks efectivos para rentabilizar el set-mining."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 122bb",
      "villain": "Tu 4-Bet a 22bb recibe 5-Bet Shove",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [],
      "question": "Con 100bb hiciste 4-Bet a 22bb con A4s y recibes 5-Bet all-in. Tienes ~31% de equidad contra KK+/AK y necesitas 39% para pagar. ¿Cuál es la acción correcta?",
      "options": [
        "Call porque ya metiste 22bb y estás comprometido",
        "Fold disciplinado: a 100bb aún no estás pot-committed y pagar 78bb con 31% de equidad es muy -EV",
        "Call solo si tu As es de corazones"
      ],
      "correctIndex": 1,
      "explanation": "A 100bb, 22bb es apenas el ~22% de tu stack; foldear tu 4-Bet bluff cuando necesitas 39% y solo tienes ~31% es exactamente por lo que funciona el 4-Bet/Fold."
    }
  ],
  "19.5": [
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "CO abre 2.5bb, BTN paga",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [],
      "question": "En el protocolo de 3 pasos de la Unidad 19, ¿qué fórmula exacta aplicas en el Paso 1 al ejecutar un Squeeze OOP vs IP?",
      "options": [
        "6x fijo tanto IP como OOP sin contar callers",
        "2x + 1x/caller IP (~6bb) y 3x + 1x/caller OOP (~8bb)",
        "4x + 1x/caller IP (~10.5bb–11bb) y 5x + 1x/caller OOP (~13bb–14bb)"
      ],
      "correctIndex": 2,
      "explanation": "El resumen táctico fija vs 2.5bb + 1 call: ~10.5bb–11bb IP (4x + 1x/caller) y ~13bb–14bb OOP (5x + 1x/caller)."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "Abriste CO, BTN 3-betea a 8bb",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [],
      "question": "Según el Paso 2 del protocolo de 4-Bet, ¿qué dos condiciones deben cumplirse para incluir 4-Bet bluffs?",
      "options": [
        "Que el rival tenga suficientes 3-Bet bluffs y que tu stack (~100bb) permita hacer 4-Bet/Fold",
        "Que el rival sea un Nit y que tengas 30bb efectivos",
        "Que estés en un bote multiway de 4 jugadores"
      ],
      "correctIndex": 0,
      "explanation": "Solo haces 4-Bet bluff cuando el rival tiene fold equity (3-Bet bluffs en su rango) y la profundidad (~100bb) te deja foldear ante 5-Bet shove."
    },
    {
      "type": "choice",
      "position": "MP (100bb)",
      "pot": "BOTE: 10bb (3-Way)",
      "villain": "CO y BB en el Flop",
      "heroCards": [
        "Qh",
        "Tc"
      ],
      "boardCards": [
        "Qs",
        "9s",
        "5h"
      ],
      "question": "En el Paso 3 del protocolo (Postflop Multiway de 3+ jugadores), ¿cómo ajustas tus faroles y tu sizing de apuesta?",
      "options": [
        "Aumentas los faroles y apuestas 75% pot para aislar",
        "Frenas tus faroles puros y apuestas 25%–33% solo cuando tienes ventaja real",
        "Apuestas el 100% de tu rango a 50% pot por inercia"
      ],
      "correctIndex": 1,
      "explanation": "En botes multiway el farol puro se reduce al mínimo y se usan sizings contenidos de 25%–33% solo con ventaja real."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 13bb",
      "villain": "Abriste 2.5bb, SB 3-betea a 10bb",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [],
      "question": "En la síntesis ejecutiva de la Unidad 19 (100bb), ¿qué sizings de 4-Bet corresponden a IP vs OOP?",
      "options": [
        "~4.0x IP y ~4.5x OOP",
        "~3.5x IP y ~2.0x OOP",
        "~2.2x IP y ~2.5x OOP"
      ],
      "correctIndex": 2,
      "explanation": "A 100bb, el 4-Bet estándar es ~2.2x estando IP y ~2.5x estando OOP, combinando QQ+/AK con blockers A5s/A4s."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 12bb (4-Way)",
      "villain": "Flop de 4 jugadores",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "3c"
      ],
      "question": "Según la síntesis de botes Multiway, ¿qué característica deben tener tus proyectos (draws) para jugarlos agresivamente por botes grandes?",
      "options": [
        "Deben ser proyectos a las Nuts (ej. color al As o escalera máxima), evitando proyectos dominados de color bajo",
        "Cualquier gutshot o color bajo tiene el mismo valor que en Heads-Up",
        "Ningún proyecto se juega en botes multiway"
      ],
      "correctIndex": 0,
      "explanation": "En botes de 3+ jugadores el riesgo de enfrentarte a un color superior es mucho mayor; los proyectos débiles pierden valor y se priorizan proyectos a las Nuts."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 6.5bb",
      "villain": "UTG abre 2.5bb, MP paga",
      "heroCards": [
        "Ks",
        "9s"
      ],
      "boardCards": [],
      "question": "UTG (rango estrecho 16%) abre a 2.5bb y MP paga. Evaluando el Paso 1 del protocolo de Squeeze, ¿por qué K9s NO es un buen Squeeze aquí?",
      "options": [
        "Porque en SB no está permitido hacer Squeeze",
        "Porque el abridor (UTG) tiene un rango muy estrecho y fuerte, reduciendo drásticamente tu fold equity",
        "Porque K9s solo se puede jugar en botes de 4 jugadores"
      ],
      "correctIndex": 1,
      "explanation": "El Paso 1 exige evaluar si el abridor es amplio (ej. CO/BTN); lanzar squeezes marginales contra una apertura fuerte de UTG choca contra manos premium."
    }
  ],
  "20.1": [
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "As",
        "Kd",
        "4c"
      ],
      "question": "En teoría moderna, ¿qué parámetro estratégico dicta la VENTAJA DE RANGO (equidad media de 56%–60% frente al rival)?",
      "options": [
        "Si debes foldear preflop en la siguiente órbita",
        "QUÉ TAN GRANDE puedes sobre-apostar (150% pot) con cualquier mano",
        "CON QUÉ FRECUENCIA apuestas (permitiendo incluso un range bet pequeño de 25%–33%)"
      ],
      "correctIndex": 2,
      "explanation": "La Ventaja de Rango gobierna tu FRECUENCIA de apuesta: cuando tu rango domina la equidad global (ej. UTG vs BB en A♠ K♦ 4♣), puedes apostar a altísima frecuencia."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ks",
        "Kh"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "7h"
      ],
      "question": "¿Qué gobierna la VENTAJA DE NUTS (concentración desproporcionada del top 5% de manos más fuertes)?",
      "options": [
        "Gobierna QUÉ TAN GRANDE puedes apostar (habilitando sizings grandes de 75%–150% pot)",
        "Gobierna únicamente cuántas veces debes hacer check-fold",
        "Obliga siempre a apostar 25% pot con todo tu rango"
      ],
      "correctIndex": 0,
      "explanation": "La Ventaja de Nuts dicta el SIZING: solo quien concentra de forma exclusiva o mayoritaria sets altos, dobles máximas o escaleras nuts puede usar apuestas grandes (75%–150%)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Qh",
        "Js"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "4s"
      ],
      "question": "Cae un flop Monocolor (Q♠ 8♠ 4♠) o Emparejado (T♦ T♣ 5♥). ¿Cómo afectan estas texturas especiales a tu estrategia postflop?",
      "options": [
        "Exigen subir tu C-Bet al 100% pot con todas tus parejas",
        "Reducen los proyectos disponibles y obligan a bajar sizings y proteger tus rangos de check",
        "Convierten el board en el más dinámico posible para hacer overbets"
      ],
      "correctIndex": 1,
      "explanation": "Tanto los flops monocolor como los emparejados limitan el número de proyectos y favorecen sizings contenidos junto a rangos de check bien protegidos."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "Ad",
        "8c",
        "3h"
      ],
      "question": "¿Por qué un flop como A♦ 8♣ 3♥ o K♠ 7♦ 2♣ se clasifica como Estático / Seco?",
      "options": [
        "Porque ninguna carta del Turn puede emparejar el tablero",
        "Porque ambos jugadores tienen exactamente 50% de equidad",
        "Porque quien va delante en el Flop casi siempre sigue delante en el River; hay muy pocos proyectos que cambien las nuts en el Turn"
      ],
      "correctIndex": 2,
      "explanation": "En boards estáticos/secos existen apenas proyectos de escalera o color, por lo que el orden de fuerza de las manos apenas cambia entre Flop y River."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Jh",
        "Th",
        "8s"
      ],
      "question": "El flop cae J♥ T♥ 8♠ (o 9♠ 8♣ 6♠). ¿Por qué se clasifica como Dinámico / Mojado?",
      "options": [
        "Porque decenas de cartas en el Turn completan escaleras, colores o dobles parejas que invierten el liderazgo",
        "Porque el agresor preflop siempre tiene 90% de equidad aquí",
        "Porque solo hay una carta alta y dos bajas desconectadas"
      ],
      "correctIndex": 0,
      "explanation": "En tableros dinámicos/mojados hay múltiples proyectos abiertos y muchas cartas en el Turn cambian radicalmente qué mano es la mejor."
    },
    {
      "type": "slider",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Qc",
        "Qd"
      ],
      "boardCards": [
        "As",
        "Kd",
        "4c"
      ],
      "question": "Cuando tu rango completo disfruta de una sólida Ventaja de Rango (como UTG vs BB en A♠ K♦ 4♣), ¿alrededor de qué % de equidad media suele tener tu rango?",
      "correctPercent": 58,
      "tolerance": 4,
      "explanation": "Una ventaja de rango clara suele situarse alrededor del 56%–60% de equidad media, habilitando estrategias de altísima frecuencia de C-Bet."
    }
  ],
  "20.2": [
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB solo pagó preflop",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "As",
        "Kc",
        "6d"
      ],
      "question": "Abriste en UTG, BB solo pagó y el flop es A♠ K♣ 6♦. ¿Por qué posees simultáneamente Ventaja de Rango y toda la Ventaja de Nuts?",
      "options": [
        "Porque la BB nunca puede tener un 6 en su rango de call",
        "Porque BB habría 3-beteado casi siempre AA, KK, QQ y AK, mientras tú conservas el 100% de esos monstruos",
        "Porque UTG tiene más combos de 65s que la BB"
      ],
      "correctIndex": 1,
      "explanation": "Al no haber hecho 3-Bet preflop, la BB está capeada sin AA/KK/QQ/AK; tú conservas todos los sets altos, dobles máximas y top pairs superiores."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [
        "6s",
        "5d",
        "4c"
      ],
      "question": "Abriste en UTG y te paga BB en un flop 6♠ 5♦ 4♣. Tienes A♠ A♦. ¿Por qué NO debes hacer C-Bet ciega del 100% aquí?",
      "options": [
        "Porque en flops bajos está prohibido apostar overpairs",
        "Porque AA es la peor mano posible en 6-5-4 y debe hacer check-fold directo",
        "Porque la Ventaja de Nuts pasa a la BB (tiene todos los sets bajos, dobles 65/64/54 y escaleras 87/32s), así que debes chequear a alta frecuencia"
      ],
      "correctIndex": 2,
      "explanation": "UTG casi nunca abre 65o, 54s, 64s, 87o ni siempre 44/33; la BB concentra las nuts, obligando a UTG a chequear con alta frecuencia y respetar check-raises."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "Qs",
        "3c"
      ],
      "question": "Abriste en CO, BB pagó y el flop es K♦ Q♠ 3♣. ¿Qué ocurre con la BB cuando aplicas una C-Bet pequeña de rango (25%–33% pot) IP?",
      "options": [
        "La pones en un infierno: debe defender parejas bajas y gutshots contra un rango plagado de top pairs superiores, dobles y sets",
        "Le regalas carta gratis para completar su color",
        "La obligas a hacer check-raise con el 80% de su rango"
      ],
      "correctIndex": 0,
      "explanation": "Con enorme ventaja de rango y de nuts en KQ3r IP, una C-Bet pequeña (o sizing medio-grande polarizado) exprime al máximo el rango capeado de BB."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BTN pagó tu apertura (juegas OOP)",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [
        "7h",
        "6h",
        "3s"
      ],
      "question": "Abriste UTG y te pagó BTN (juegas OOP). Flop 7♥ 6♥ 3♠ con A♣ K♣. ¿Cómo afecta estar OOP en un board bajo coordinado?",
      "options": [
        "Debes apostar 75% pot para tomar la iniciativa",
        "Debes chequear con altísima frecuencia porque el defensor acumula sets/dobles y además tiene posición sobre ti",
        "Debes hacer overbet all-in para proteger tu As-Alto"
      ],
      "correctIndex": 1,
      "explanation": "Ser agresor OOP en un flop bajo conectado donde el defensor concentra las nuts exige una estrategia fuertemente defensiva basada en check."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó y hace Check-Raise en 654r",
      "heroCards": [
        "Ks",
        "Kd"
      ],
      "boardCards": [
        "6s",
        "5d",
        "4c"
      ],
      "question": "Abriste UTG, BB pagó y tras tu C-Bet en 6♠ 5♦ 4♣ la BB te hace Check-Raise grande. ¿Por qué debes respetar seriamente su agresión?",
      "options": [
        "Porque KK no tiene outs contra una escalera",
        "Porque la BB nunca hace check-raise de farol en póker",
        "Porque BB tiene acceso natural a 87, 32s, 65s, 64s, 54s y todos los sets (66/55/44) que tú no tienes"
      ],
      "correctIndex": 2,
      "explanation": "En 6-5-4 la ventaja de nuts pertenece al defensor; sus check-raises están respaldados por una densidad masiva de escaleras, dobles parejas y sets."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Th",
        "9h"
      ],
      "boardCards": [
        "As",
        "Kc",
        "6d"
      ],
      "question": "En A♠ K♣ 6♦ (CO vs BB), ¿qué dos estrategias de C-Bet funcionan óptimamente para explotar tu dominio de rango y nuts IP?",
      "options": [
        "C-Bet pequeña de rango (25%–33% pot) o un sizing medio-grande polarizado",
        "Check con el 100% del rango para inducir faroles",
        "Mini-apuesta de 10% únicamente con aire"
      ],
      "correctIndex": 0,
      "explanation": "Poseer ambas ventajas (rango y nuts) en flops Broadway secos IP te permite tanto el range bet económico (25%–33%) como líneas polarizadas más grandes."
    }
  ],
  "20.3": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [
        "9h",
        "8h",
        "6c"
      ],
      "question": "¿Qué fuga de EV cometes si aplicas una C-Bet universal del 33% con todo tu rango en un flop húmedo como 9♥ 8♥ 6♣?",
      "options": [
        "Echas del bote a todas las manos peores y pierdes valor",
        "Le das Pot Odds de 20% a todo tipo de proyectos y dobles rivales, y sufres una lluvia de check-raises que te obligan a foldear tu equidad",
        "Ganas el bote el 90% de las veces sin riesgo"
      ],
      "correctIndex": 1,
      "explanation": "En boards dinámicos bajos/medios, apostar 1/3 con todo tu rango ofrece precio regalado a los proyectos rivales y te expone a check-raises constantes."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4s"
      ],
      "question": "Cae un flop Monocolor K♠ 9♠ 4♠ y tienes K♣ Q♦ (sin ninguna pica). ¿Por qué es un error sobre-apostar 80% pot aquí?",
      "options": [
        "Porque en boards monocolor nunca se puede apostar más de 1bb",
        "Porque KQ sin pica es las nuts absolutas en ese board",
        "Porque te aíslas contra lo mejor: solo te pagan colores hechos, sets o proyectos fuertes con el A♠"
      ],
      "correctIndex": 2,
      "explanation": "Apostar grande con una pareja simple sin bloqueo al color en un board monocolor hace foldear lo peor y solo recibe acción de manos que te aplastan o tienen enorme equidad."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Qc",
        "Jd"
      ],
      "boardCards": [
        "Js",
        "Ts",
        "6d"
      ],
      "question": "Según la matriz de cuatro texturas, ¿cómo debes jugar un flop medio/alto dinámico como J♠ T♠ 6♦ o Q-9-8ss?",
      "options": [
        "Menor frecuencia de apuesta (más checks) y sizing grande (66%–80%) con valor fuerte y buenos draws",
        "Alta frecuencia de apuesta (90%) con sizing pequeño (25%)",
        "Check con el 100% del rango siempre"
      ],
      "correctIndex": 0,
      "explanation": "En texturas dinámicas medias/altas seleccionas mejor tus apuestas (menos frecuencia) y usas sizings grandes (66%–80%) para cobrar valor y negar equidad a proyectos."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Qc"
      ],
      "boardCards": [
        "7d",
        "7c",
        "2h"
      ],
      "question": "En la matriz de cuatro texturas, ¿qué frecuencia y sizing corresponden a un board Emparejado bajo (7-7-2r) o Monocolor (Q-7-3sss)?",
      "options": [
        "Sizing gigante (100% pot) con frecuencia del 100%",
        "Sizing pequeño (25%–33%) con frecuencia moderada",
        "Sizing de 75% solo con manos sin pareja"
      ],
      "correctIndex": 1,
      "explanation": "Tanto en boards monocolor como en emparejados bajos, el equilibrio dicta sizings pequeños (25%–33%) aplicados con frecuencia moderada."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Kc",
        "Jh"
      ],
      "boardCards": [
        "As",
        "8d",
        "2c"
      ],
      "question": "Según la matriz de cuatro texturas, ¿cómo juegas un flop alto y seco como A-8-2r o K-7-2r siendo el agresor preflop?",
      "options": [
        "Alta frecuencia de check para proteger tus Ases",
        "Baja frecuencia de apuesta con overbet de 120%",
        "Alta frecuencia de apuesta con sizing pequeño (25%–33%)"
      ],
      "correctIndex": 2,
      "explanation": "En tableros altos y secos donde tienes gran ventaja de rango y apenas hay proyectos, la alta frecuencia con sizing pequeño (25%–33%) maximiza tu EV."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [
        "6h",
        "5h",
        "4c"
      ],
      "question": "¿Cuál es la cuarta categoría de la matriz de texturas (bajo muy coordinado como 6-5-4ss siendo abridor EP)?",
      "options": [
        "Alta frecuencia de Check para proteger tu rango frente a la ventaja de nuts rival",
        "Range bet del 33% para cobrar valor de parejas",
        "C-Bet del 80% con todo tu rango"
      ],
      "correctIndex": 0,
      "explanation": "Como abridor EP en un flop bajo muy coordinado (6-5-4ss), tu estrategia base pasa por una alta frecuencia de Check."
    }
  ],
  "20.4": [
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 21bb (3-Bet Pot)",
      "villain": "BTN abrió, tú 3-beteaste SB, BTN pagó",
      "heroCards": [
        "As",
        "Kh"
      ],
      "boardCards": [
        "Ad",
        "7c",
        "2s"
      ],
      "question": "En un Bote 3-Bet (SB 3-bet lineal vs call de BTN), cae el flop A♦ 7♣ 2♠. ¿Cómo se compara esto con un flop J♠ T♦ 9♣?",
      "options": [
        "En ambos flops BTN tiene el 90% de las nuts",
        "En A72r el 3-bettor lineal tiene gran ventaja de AA/AK/AQ; en JT9r ambos rangos estrechos comparten escaleras, sets y overpairs",
        "En A72r SB no tiene ventaja porque BTN siempre lleva AA"
      ],
      "correctIndex": 1,
      "explanation": "En botes 3-bet los rangos ya son estrechos y ricos en Broadways: en A-7-2r el 3-bettor domina AA/AK/AQ, pero en J-T-9r la ventaja se iguala mucho."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "BB pagó tu C-Bet en Flop",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [
        "Jh",
        "7h",
        "2c",
        "9h"
      ],
      "question": "Flop J♥ 7♥ 2♣ y en el Turn cae el 9♥ completando el tercer corazón. ¿Hacia quién suele desplazarse la ventaja en este Turn?",
      "options": [
        "La ventaja nunca cambia después del Flop",
        "Hacia el agresor porque el 9 siempre favorece a UTG/CO",
        "Hacia el defensor que pagó en el Flop, porque su rango de call acumula muchos más flush draws"
      ],
      "correctIndex": 2,
      "explanation": "Cuando una carta del Turn completa un proyecto evidente (como el 3er corazón), la ventaja suele migrar hacia el rango de call del Flop, más denso en proyectos."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "BB pagó tu C-Bet en Flop",
      "heroCards": [
        "As",
        "Kc"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "4c",
        "7d"
      ],
      "question": "Un flop seco K♠ 8♦ 4♣ recibe el 7♦ en el Turn. ¿Qué le acaba de ocurrir a la textura del tablero?",
      "options": [
        "Pasa de ser un board seco/estático a uno dinámico (se abren proyectos de escalera y color al diamante)",
        "Se vuelve aún más seco porque el 7 es una carta baja",
        "Se convierte en un board emparejado"
      ],
      "correctIndex": 0,
      "explanation": "Cartas medias conectadas y del segundo palo (como 7♦ o 9♦ sobre K♠ 8♦ 4♣) transforman un flop seco en un Turn dinámico donde debes reevaluar tu estrategia."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB es Overfolder ante C-Bet pequeña",
      "heroCards": [
        "8c",
        "5d"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c"
      ],
      "question": "Sabes que la BB no defiende lo suficiente ante C-Bet pequeña en flops secos (overfolder). ¿Cómo explotas K♠ 7♦ 2♣ con 8♣ 5♦?",
      "options": [
        "Haces check-back porque no tienes nada",
        "Abusas del range bet de 25%–33% en todos los tableros A-high y K-high secos ganando el bote con cualquier dos cartas",
        "Apuestas 100% pot para asustarlo más"
      ],
      "correctIndex": 1,
      "explanation": "Contra overfolders en tableros secos A-high/K-high, un range bet barato de 25%–33% imprime dinero automático con cualquier combinación."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "Recreacional inelástico en BB",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c"
      ],
      "question": "Flop seco K♠ 7♦ 2♣ con A♣ K♣ frente a un recreacional inelástico (paga cualquier tamaño con pareja o gutshot). ¿Cómo rompes la regla teórica?",
      "options": [
        "Apuestas 25% pot para mantener tu rango balanceado",
        "Haces check para darle carta gratis",
        "Apuestas grande (70%–85% pot) por valor directo porque te pagará igual con K5 o 76, y ahorras faroles puros"
      ],
      "correctIndex": 2,
      "explanation": "Contra rivales inelásticos que pagan el mismo rango ante 30% que ante 80%, maximizas EV apostando grande (70%–85%) tus manos fuertes y reduciendo faroles puros."
    },
    {
      "type": "choice",
      "position": "SB (100bb)",
      "pot": "BOTE: 21bb (3-Bet Pot)",
      "villain": "BTN pagó tu 3-Bet",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [
        "Js",
        "Td",
        "9c"
      ],
      "question": "En un Bote 3-Bet (SB vs BTN) en flop J♠ T♦ 9♣, ¿por qué tu overpair QQ no disfruta de la misma comodidad que en un bote simple?",
      "options": [
        "Porque en botes 3-bet el rango de call de BTN es muy rico en Broadways, concentrando escaleras (KQ/Q8), sets (JJ/TT/99) y dobles",
        "Porque en botes 3-bet las damas valen menos que un 9",
        "Porque BTN no puede tener J ni T al pagar un 3-Bet"
      ],
      "correctIndex": 0,
      "explanation": "Los rangos estrechos de botes 3-bet chocan de lleno contra flops conectados de cartas medias-altas (JT9r), compartiendo ambos jugadores gran densidad de manos muy fuertes."
    }
  ],
  "20.5": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s"
      ],
      "question": "Aplicas el protocolo de lectura de flop en 3 pasos antes de actuar. ¿Qué te responde la Pregunta 1 ('¿Quién tiene la Ventaja de Rango?')?",
      "options": [
        "Define si debes subir a 150% pot con aire",
        "Define tu frecuencia de apuesta vs check",
        "Define si debes abandonar el torneo"
      ],
      "correctIndex": 1,
      "explanation": "El escáner de flop separa claramente ambas decisiones: Pregunta 1 (Ventaja de Rango) → Frecuencia de apuesta vs check."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ks",
        "Qh"
      ],
      "boardCards": [
        "Jh",
        "9h",
        "7c"
      ],
      "question": "En el mismo protocolo de lectura de flop, ¿qué define la Pregunta 2 ('¿Quién tiene la Ventaja de Nuts y cuán dinámico es el board?')?",
      "options": [
        "Define si estás en posición o fuera de posición",
        "Define únicamente con qué cartas abres en UTG",
        "Define tu sizing: pequeño (25%–33%) en seco/monocolor/doblado; grande (66%–80%) en dinámico con ventaja de nuts"
      ],
      "correctIndex": 2,
      "explanation": "La Pregunta 2 cruza la Ventaja de Nuts con el dinamismo del tablero para seleccionar el tamaño exacto de tu apuesta."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "5s",
        "4s",
        "3d"
      ],
      "question": "Siguiendo la síntesis ejecutiva de la Unidad 20, ¿cuál es la ecuación maestra que cierra el bloque de Unidades 11 a 20?",
      "options": [
        "Ventaja de Rango = Frecuencia de apuesta | Ventaja de Nuts + Dinamismo = Tamaño (Sizing) de apuesta",
        "Ventaja de Rango = Tamaño grande | Ventaja de Nuts = Hacer check siempre",
        "Dinamismo = Apostar 25% | Estático = Apostar 120%"
      ],
      "correctIndex": 0,
      "explanation": "La brújula definitiva postflop es: Ventaja de Rango dicta Frecuencia; Ventaja de Nuts + Dinamismo dictan Sizing."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "As",
        "7c",
        "2d"
      ],
      "question": "Flop A♠ 7♣ 2♦ tras abrir en CO vs call de BB. Aplicando el protocolo completo (Preguntas 1 y 2), ¿qué decisión tomas?",
      "options": [
        "Check-fold inmediato porque no ligaste el As",
        "C-Bet de alta frecuencia con sizing pequeño (25%–33% pot) aprovechando tu ventaja de rango en board alto y seco",
        "Overbet del 125% pot para representar AA"
      ],
      "correctIndex": 1,
      "explanation": "Board alto y seco donde CO domina la Ventaja de Rango: alta frecuencia de C-Bet y sizing contenido (25%–33% pot)."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 10bb",
      "villain": "BB pagó tu C-Bet en K♠ 8♦ 3♣",
      "heroCards": [
        "Kc",
        "Qc"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "3c",
        "6c"
      ],
      "question": "La síntesis ejecutiva recuerda un hábito obligatorio cuando cambia la calle. ¿Qué debes hacer siempre al caer el Turn?",
      "options": [
        "Mantener exactamente la misma estrategia del Flop sin mirar la nueva carta",
        "Apostar 33% automáticamente en todos los Turns",
        "Reevaluar siempre el tablero y las ventajas de rango/nuts, especialmente si el Turn completa proyectos o dinamiza el board"
      ],
      "correctIndex": 2,
      "explanation": "Las ventajas de rango y de nuts no son estáticas: cada carta del Turn puede cambiar quién lidera el tablero y exigir un nuevo plan."
    },
    {
      "type": "choice",
      "position": "UTG (100bb)",
      "pot": "BOTE: 5.5bb",
      "villain": "BB pagó tu apertura",
      "heroCards": [
        "As",
        "Js"
      ],
      "boardCards": [
        "7c",
        "6d",
        "4c"
      ],
      "question": "Al cerrar la Unidad 20, ¿por qué el agresor preflop debe respetar los boards bajos conectados como 7-6-4 frente a BB?",
      "options": [
        "Porque BB acumula sets, dobles parejas y escaleras en esas texturas bajas, arrebatándote la ventaja de nuts",
        "Porque la BB siempre tiene AA y KK en esos boards",
        "Porque en boards bajos no existen proyectos de color"
      ],
      "correctIndex": 0,
      "explanation": "Respetar los boards bajos conectados donde el defensor concentra sets, dobles y escaleras evita sangrar fichas con C-Bets automáticas."
    }
  ],
  "21.1": [
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "2c"
      ],
      "question": "En un flop seco K♦ 7♠ 2♣ donde tienes clara ventaja de rango como agresor, ¿qué frecuencia y tamaño de C-Bet propone la teoría?",
      "options": [
        "C-Bet grande de 75% Pot a frecuencia muy baja (20%)",
        "C-Bet pequeña de 25%–33% Pot a alta frecuencia (70%–90%)",
        "Check-Back con el 100% de tu rango para no inflar el bote",
        "Overbet de 125% Pot con todas las manos sin pareja"
      ],
      "correctIndex": 1,
      "explanation": "En tableros secos favorables al agresor (A-high o K-high), el sizing pequeño de 25%–33% Pot se aplica con alta frecuencia (70%–90%) para negar equidad barata a todo el rango defensor."
    },
    {
      "type": "choice",
      "position": "CO vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Jh",
        "Ts",
        "6h"
      ],
      "question": "En un board coordinado y dinámico como J♥ T♠ 6♥, ¿cómo debes estructurar tu C-Bet polarizada?",
      "options": [
        "Sizing grande (66%–75% Pot) a frecuencia baja/media (30%–45%) con valor fuerte y mejores proyectos",
        "Sizing pequeño (25% Pot) con el 100% del rango sin importar tus cartas",
        "Apostar solo parejas medias y pasar siempre tus proyectos de color",
        "Hacer Check-Back con tus sets y apostar solo aire puro"
      ],
      "correctIndex": 0,
      "explanation": "En flops dinámicos y coordinados se usa un sizing grande (66%–75% Pot) a frecuencia menor (30%–45%) polarizando entre valor muy fuerte y semifaroles de alta equidad."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ks",
        "Kc"
      ],
      "boardCards": [
        "Kh",
        "8d",
        "3s"
      ],
      "question": "¿Qué vulnerabilidad creas si apuestas el 100% de tus manos fuertes en el Flop y nunca proteges tu rango de Check-Back?",
      "options": [
        "Aumentas demasiado tu frecuencia de Check-Raise OOP",
        "Pierdes el derecho a apostar en el River",
        "Tus proyectos de color dejan de tener odds implícitas",
        "Tu rango de Check-Back queda indefenso y el rival te robará el Turn con apuestas grandes"
      ],
      "correctIndex": 3,
      "explanation": "Si apuestas absolutamente todas tus manos fuertes en el Flop, tu línea de Check-Back queda desprotegida y cualquier rival atento atacará el Turn con Probe Bets grandes."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Jh",
        "Jc"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "3c"
      ],
      "question": "Tienes JJ en un flop K♠ 8♦ 3♣. ¿Por qué esta mano pertenece al núcleo clásico de tu rango de Check-Back?",
      "options": [
        "Porque siempre conviene convertir JJ en farol de 75% Pot",
        "Porque no tiene ningún valor de showdown y debe rendirse",
        "Porque gana cómodamente un bote mediano pero sufre si inflas el bote en tres calles",
        "Porque las parejas medias nunca pueden ganar en un flop K-high"
      ],
      "correctIndex": 2,
      "explanation": "Las parejas medias como 99–JJ en flops K-high conforman el núcleo del Check-Back: controlan el bote, realizan su equidad y cazan faroles en el Turn."
    },
    {
      "type": "choice",
      "position": "CO vs BB · FLOP",
      "pot": "BOTE: 7.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ad",
        "Ac"
      ],
      "boardCards": [
        "As",
        "9d",
        "4c"
      ],
      "question": "¿De qué manera concreta proteges tu rango de Check-Back para castigar las Probe Bets rivales en el Turn?",
      "options": [
        "Foldeando todas tus parejas medias cuando el rival apuesta el Turn",
        "Incluyendo ocasionalmente trampas como top sets o nut flushes en tu línea de Check-Back",
        "Pasando solo tus manos sin pareja ni backdoors",
        "Apostando siempre 100% Pot cuando ligas pareja alta"
      ],
      "correctIndex": 1,
      "explanation": "Mezclar ocasionalmente monstruos (como top sets o nut flushes) en el Check-Back protege tus manos medias y castiga severamente al defensor cuando intenta robar el Turn."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [
        "Ac",
        "8s",
        "2d"
      ],
      "question": "Ligas Top Pair con kicker débil (A♥ 4♥) en A♣ 8♠ 2♦. ¿Qué papel cumple esta mano dentro de la arquitectura Flop?",
      "options": [
        "Encaja muy bien en el Check-Back como valor medio para controlar el bote y cazar faroles en Turn",
        "Debe hacer Overbet de 150% Pot para protegerse de escaleras",
        "Es un candidato obligatorio a Check-Fold ante cualquier acción",
        "Solo sirve como semifarol polarizado de 75% Pot"
      ],
      "correctIndex": 0,
      "explanation": "Los A-x débiles en flops A-high tienen showdown value medio: prefieren un bote controlado mediante Check-Back en lugar de aislarse contra Ases mejores."
    }
  ],
  "21.2": [
    {
      "type": "choice",
      "position": "BTN IP vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "Kh",
        "Jd",
        "4s"
      ],
      "question": "En el Botón (IP) contra BB en K♥ J♦ 4♠ tienes Q♦ J♣ (segunda pareja). ¿Qué línea aprovecha mejor tu posición?",
      "options": [
        "Overbet de 120% Pot porque el tablero es seco",
        "Pasar en Flop con intención de foldear ante cualquier apuesta en Turn",
        "C-Bet de 75% Pot para expulsar a los Reyes del rival",
        "Check-Back en Flop para controlar el bote y preparar Delayed C-Bet o call cómodo en Turn"
      ],
      "correctIndex": 3,
      "explanation": "Con segunda pareja IP (Q♦ J♣ en K-J-4r), el Check-Back controla el tamaño del bote y te permite hacer una Delayed C-Bet si BB vuelve a pasar o pagar cómodo en el Turn."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Tc",
        "9c"
      ],
      "boardCards": [
        "Kd",
        "7c",
        "2s"
      ],
      "question": "¿Por qué el agresor IP (BTN vs BB) puede C-betear 33% Pot con altísima frecuencia en tableros secos altos?",
      "options": [
        "Porque la BB nunca puede ligar sets en flops secos",
        "Porque actuar IP obliga por regla a apostar siempre el Flop",
        "Porque la BB carece de KK, AA, AK y muchos Reyes fuertes, y BTN realiza mucha más equidad IP",
        "Porque 33% Pot impide matemáticamente que la BB haga Check-Raise"
      ],
      "correctIndex": 2,
      "explanation": "Al haber pagado preflop en vez de 3-betear, la BB carece de las mejores manos altas (AA, KK, AK); sumado a la realización de equidad IP, BTN domina el board y presiona barato con 33%."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB · TURN",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa Flop y Turn",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Qc",
        "7h",
        "3s",
        "2d"
      ],
      "question": "Pasaste en el Flop IP con A♠ T♦ (As alto fuerte) y la BB vuelve a pasar en el Turn. ¿Qué ventaja te ofrece la Delayed C-Bet ahora?",
      "options": [
        "Te obliga a arriesgar todo tu stack sin información",
        "Te permite apostar por valor fino o robo con información extra tras el doble check rival",
        "Te garantiza que la BB nunca tiene pareja",
        "Solo funciona si completas escalera en el Turn"
      ],
      "correctIndex": 1,
      "explanation": "Hacer Check-Back en Flop con manos medias vulnerables habilita la Delayed C-Bet en el Turn cuando la BB muestra debilidad pasando dos veces, logrando valor fino o robos muy eficientes."
    },
    {
      "type": "choice",
      "position": "CO OOP vs BTN · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BTN pagó preflop IP",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Td",
        "7c",
        "4s"
      ],
      "question": "Abriste en CO y te pagó BTN en posición. Ahora juegas OOP en T♦ 7♣ 4♠. ¿Por qué debes reducir tu frecuencia de C-Bet?",
      "options": [
        "Porque tu ventaja posicional desapareció y BTN flotará fácil tus apuestas pequeñas para presionarte en Turn y River",
        "Porque A-J no tiene ninguna carta viva contra el rango de BTN",
        "Porque OOP nunca tienes ventaja de nuts en ningún tablero",
        "Porque las reglas de MDF prohíben apostar fuera de posición"
      ],
      "correctIndex": 0,
      "explanation": "Cuando el agresor juega OOP (como CO vs BTN o SB en bote 3-beteado), el rival IP realiza más equidad, flota con facilidad apuestas pequeñas y castiga las líneas débiles en calles futuras."
    },
    {
      "type": "choice",
      "position": "SB OOP vs BTN · 3-BET POT",
      "pot": "BOTE: 19bb",
      "villain": "BTN pagó 3-Bet IP",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Qs",
        "8c",
        "3h"
      ],
      "question": "En un bote 3-beteado OOP desde SB en Q♠ 8♣ 3♥, ¿cómo evitas ser atropellado cada vez que haces Check?",
      "options": [
        "Haciendo C-Bet de 75% con el 100% de tu rango para no pasar nunca",
        "Pasando únicamente manos que no conectaron con la mesa",
        "Haciendo Check-Fold siempre que el BTN apueste medio bote",
        "Construyendo desde el Flop un rango sólido de Check-Call OOP con top pairs de kicker medio y overpairs ocasionales"
      ],
      "correctIndex": 3,
      "explanation": "OOP es vital proteger tu rango de Check incluyendo top pairs de kicker medio y algunas overpairs capaces de hacer Check-Call y defenderte de la presión del jugador en posición."
    },
    {
      "type": "choice",
      "position": "ESTRATEGIA IP vs OOP",
      "pot": "BOTE: 7bb",
      "villain": "Comparativa posicional",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "9h",
        "6c",
        "2s"
      ],
      "question": "¿Cuál es la diferencia estructural más importante entre ser agresor IP (BTN vs BB) y agresor OOP (CO vs BTN) en el Flop?",
      "options": [
        "OOP solo puede apostar si tiene trío o superior",
        "OOP debe apostar siempre más grande y con mayor frecuencia que IP",
        "IP realiza alta equidad y decide gratis si ver el Turn al pasar; OOP debe pasar más y blindar su Check con Check-Calls",
        "IP nunca debe usar Check-Back en tableros medios"
      ],
      "correctIndex": 2,
      "explanation": "El agresor IP controla el bote y ve cartas gratis cuando pasa; el agresor OOP cede esa ventaja, por lo que reduce su frecuencia de C-Bet y protege su rango de Check."
    }
  ],
  "21.3": [
    {
      "type": "choice",
      "position": "UTG vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "7s",
        "6s",
        "5d"
      ],
      "question": "Abriste UTG y cae 7♠ 6♠ 5♦ contra BB. ¿Por qué hacer Auto-C-Bet de 75% con A♣ K♦ es una fuga crítica de EV?",
      "options": [
        "Porque la BB siempre foldea en 7-6-5 y pierdes valor",
        "Porque la BB tiene todas las dobles parejas, escaleras y sets que tú no abres en UTG, exponiéndote a Check-Raises devastadores",
        "Porque A♣ K♦ ya es la mejor mano y no necesita protección",
        "Porque en flops bajos está prohibido apostar sin proyecto de color"
      ],
      "correctIndex": 1,
      "explanation": "En flops bajos conectados (7-6-5), el defensor en BB concentra muchas más dobles, sets y escaleras que un rango temprano; hacer Auto-C-Bet grande te expone a Check-Raises imposibles de pagar."
    },
    {
      "type": "choice",
      "position": "UTG vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "7s",
        "6s",
        "5d"
      ],
      "question": "En ese mismo flop 7♠ 6♠ 5♦ con A♣ K♦ contra BB, ¿cuál es la ejecución técnica correcta?",
      "options": [
        "Check-Back para realizar equidad gratis con tus overcards y mantener parejas altas/sets en tu rango de check",
        "Apostar 50% Pot y pagar cualquier Check-Raise all-in",
        "C-Bet de 33% Pot para foldear si te suben",
        "Overbet de 125% Pot para representar overpairs"
      ],
      "correctIndex": 0,
      "explanation": "Hacer Check-Back en 7-6-5 con overcards te permite realizar tu equidad gratis sin sufrir Check-Raises, mientras proteges esa línea pasando también algunas overpairs y sets."
    },
    {
      "type": "choice",
      "position": "CO vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Jc",
        "7s",
        "2h"
      ],
      "question": "¿Qué consecuencia directa tiene la fuga del 'Check-Back vacío' (pasar únicamente cuando no ligaste nada)?",
      "options": [
        "Obligas a la BB a pasar siempre en Turn y River",
        "Aumentas tu frecuencia de Delayed C-Bet rentable",
        "Ganas más botes en el Showdown",
        "Regalas el bote automáticamente ante cualquier apuesta rival en el Turn porque tu rango solo contiene aire rendido"
      ],
      "correctIndex": 3,
      "explanation": "Si tu Check-Back solo contiene aire rendido, un rival observador apostará el Turn con altísima frecuencia sabiendo que no puedes resistir presión."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "As",
        "8h",
        "3d"
      ],
      "question": "En A♠ 8♥ 3♦ quieres elegir faroles para tu C-Bet pequeña (33%). ¿Por qué Q♥ J♥ es un candidato superior a Q♣ J♦?",
      "options": [
        "Porque los corazones siempre valen más que los tréboles",
        "Porque Q♥ J♥ ya tiene pareja hecha en el Flop",
        "Porque Q♥ J♥ aporta backdoor flush draw y backdoor straight draw para barrilear muchos Turns con equidad real",
        "Porque Q♣ J♦ bloquea demasiados Ases del rival"
      ],
      "correctIndex": 2,
      "explanation": "Para tus faroles de C-Bet pequeña prioriza manos con backdoor flush draw y backdoor straight draw (como Q♥ J♥ en A♠ 8♥ 3♦), ya que ganan equidad real en numerosos Turns."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Th",
        "Tc"
      ],
      "boardCards": [
        "Qs",
        "7d",
        "2c"
      ],
      "question": "Para sellar la fuga del Check-Back vacío en Q♠ 7♦ 2♣, ¿qué tipo de manos debes reservar en tu línea de Check?",
      "options": [
        "Solo cartas bajas offsuit sin proyectos",
        "Un bloque de manos hechas medias (88–TT en flops con una figura, top pairs débiles) capaces de pagar dos calles sin miedo",
        "Exclusivamente proyectos de escalera a dos puntas",
        "Únicamente sets de Damas para engañar al rival"
      ],
      "correctIndex": 1,
      "explanation": "Blindar tu Check-Back con segundas parejas (88–TT en boards con figura), top pairs débiles y algún monstruo lento impide que el rival te expulse fácilmente en Turn y River."
    },
    {
      "type": "choice",
      "position": "CO vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "8h",
        "7c",
        "4d"
      ],
      "question": "Según los 3 pasos correctivos de la lección 21.3, ¿qué debes hacer primero al auditar el flop 8♥ 7♣ 4♦ contra BB?",
      "options": [
        "Frenar tu frecuencia de C-Bet drásticamente al notar que el defensor concentra más dobles y sets en esa textura",
        "Subir el tamaño a 100% Pot con todo tu rango de overcards",
        "Apostar 33% automático porque abriste preflop",
        "Comprobar si tienes algún bloqueo al color de picas"
      ],
      "correctIndex": 0,
      "explanation": "El primer paso correctivo es auditar la ventaja: cuando el defensor concentra más dobles y sets (flops 5-6-7 o 8-7-4), debes frenar drásticamente tu C-Bet."
    }
  ],
  "21.4": [
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Qc",
        "Qd",
        "5s"
      ],
      "question": "Cae un tablero emparejado seco Q♣ Q♦ 5♠ contra BB. ¿Qué estrategia de C-Bet maximiza el EV de tu rango?",
      "options": [
        "Check-Back con el 90% del rango para no asustar al rival",
        "Overbet de 150% Pot con cualquier pareja de mano",
        "Apostar 75% Pot solo si tienes una Dama",
        "Sizing pequeño (25%–33% Pot) a frecuencia muy alta, porque a la BB le resulta casi imposible alcanzar el umbral de defensa"
      ],
      "correctIndex": 3,
      "explanation": "En boards secos altos y boards emparejados (como Q-Q-5), una C-Bet pequeña de 25%–33% a frecuencia muy alta asfixia al defensor, que casi nunca conecta lo suficiente."
    },
    {
      "type": "choice",
      "position": "CO vs BB · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "3s"
      ],
      "question": "En un flop monocolor Q♠ 8♠ 3♠ tienes A♠ K♦. ¿Qué sizing y ajuste de frecuencia corresponden a esta textura?",
      "options": [
        "All-in directo para negar equidad al color bajo",
        "Sizing grande de 75% Pot con el 80% de tu rango",
        "Sizing pequeño de 25%–33% Pot y frecuencia reducida; A♠ bloquea el nut flush y presiona sin inflar un bote enorme",
        "Check-Fold inmediato porque no tienes color hecho"
      ],
      "correctIndex": 2,
      "explanation": "En tableros monocolor se reduce tanto el tamaño (25%–33% Pot) como la frecuencia general; aquí A♠ K♦ bloquea el nut flush y presiona con riesgo controlado."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP (SPR 14)",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "Jh",
        "Td",
        "7s"
      ],
      "question": "En un board medio dinámico (J♥ T♦ 7♠) con SPR alto, ¿cómo debes ajustar tu sizing y selección de C-Bet?",
      "options": [
        "Pasar siempre tus manos fuertes y apostar solo aire",
        "Subir el tamaño a 66%–75% Pot con un rango selectivo y polarizado",
        "Apostar 33% Pot únicamente con segundas parejas",
        "Bajar a 25% Pot con todo tu rango"
      ],
      "correctIndex": 1,
      "explanation": "Los boards medios dinámicos con SPR alto exigen tamaños mayores (66%–75% Pot) con un rango selectivo y polarizado para cobrar caro a la multitud de proyectos."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · EXPLOTATIVO",
      "pot": "BOTE: 6.5bb",
      "villain": "Rival Fit-or-Fold (Fold C-Bet 65%)",
      "heroCards": [
        "6c",
        "4d"
      ],
      "boardCards": [
        "Kh",
        "9s",
        "3c"
      ],
      "question": "Tu oponente en BB es un jugador 'Fit-or-Fold' que foldea más del 55% a la C-Bet. ¿Cuál es la desviación explotativa más rentable?",
      "options": [
        "Expandir tu C-Bet pequeña (33% Pot) con el 100% de tu aire para imprimir dinero automático",
        "Dejar de farolear por completo y apostar solo cuando ligues doble pareja",
        "Usar únicamente Overbets de 125% Pot con tu aire",
        "Hacer Check-Back con todas tus manos sin pareja"
      ],
      "correctIndex": 0,
      "explanation": "Frente a rivales Fit-or-Fold que foldean >55% a la C-Bet, apostar 33% Pot con el 100% de tu aire genera beneficio inmediato automático."
    },
    {
      "type": "choice",
      "position": "CO vs BB · EXPLOTATIVO",
      "pot": "BOTE: 7bb",
      "villain": "BB maníaco del Check-Raise",
      "heroCards": [
        "Ad",
        "Qc"
      ],
      "boardCards": [
        "Js",
        "Tc",
        "4d"
      ],
      "question": "Enfrentas a un rival hiperagresivo al Check-Raise y tienes A♦ Q♣ (overcards + gutshot) en J♠ T♣ 4♦. ¿Qué ajuste explotativo te protege mejor?",
      "options": [
        "Apostar 100% Pot para intimidarlo",
        "Foldear directamente antes de que actúe",
        "Hacer C-Bet de 33% para foldear si te resube",
        "Pasar (Check-Back) más manos vulnerables con equidad para negarle el Check-Raise y ver el Turn gratis"
      ],
      "correctIndex": 3,
      "explanation": "Contra maníacos del Check-Raise debes reducir C-Bets marginales y hacer Check-Back con manos vulnerables con equidad (overcards + gutshot) para no ser expulsado de tu equidad."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · EXPLOTATIVO",
      "pot": "BOTE: 6.5bb",
      "villain": "BB maníaco del Check-Raise",
      "heroCards": [
        "Ks",
        "Qc"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "5s"
      ],
      "question": "Contra ese mismo perfil agresivo al Check-Raise, ¿qué tipo de manos sí debes C-betear por valor en K♦ 8♥ 5♠?",
      "options": [
        "Terceras parejas débiles que foldean ante subida",
        "Solo manos que necesiten foldear ante cualquier resistencia",
        "Top pairs fuertes y monstruos dispuestos a pagar o 3-betear el Flop para que se estrelle",
        "Aire puro sin backdoors para balancear"
      ],
      "correctIndex": 2,
      "explanation": "Frente a un rival que abusa del Check-Raise, apuesta por valor tus top pairs fuertes, overpairs y sets dispuestos a pagar o 3-betear, dejando que se estrelle con sus faroles."
    }
  ],
  "21.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO FLOP · PASO 1",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "4s"
      ],
      "question": "Según el protocolo de decisión rápida en 3 pasos antes de C-betear, ¿qué evalúas primero en los primeros segundos del Flop?",
      "options": [
        "Cuánto tiempo tardó el rival en pagar preflop",
        "Quién tiene ventaja de rango (promedio de manos) y ventaja de nuts (sets, dobles, escaleras)",
        "Si puedes hacer un farol en el River pase lo que pase",
        "Qué porcentaje de tu stack equivale a 25% del bote"
      ],
      "correctIndex": 1,
      "explanation": "El Paso 1 del protocolo consiste en evaluar quién domina el tablero: ventaja de rango (fuerza promedio) y ventaja de nuts (sets, dobles, escaleras)."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO FLOP · PASO 2",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Qh",
        "9h",
        "6c"
      ],
      "question": "En el Paso 2 del protocolo rápido (Frecuencia y Sizing), ¿qué regla conecta la textura con el tamaño?",
      "options": [
        "Ventaja amplia y seca → 33% frecuente; board húmedo disputado → 75% selectivo o Check",
        "Ventaja seca → Check-Back siempre; board húmedo → Overbet 150%",
        "Board húmedo disputado → 33% con todo el rango; board seco → 75% selectivo",
        "Siempre 50% Pot en cualquier tablero para simplificar"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 2 traduce tu lectura de ventaja a sizing: ventaja amplia en seco pide 33% frecuente; un board húmedo disputado pide 66%–75% selectivo o Check."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO FLOP · PASO 3",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Qs",
        "Ts"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "3c"
      ],
      "question": "¿Qué debes definir obligatoriamente en el Paso 3 del protocolo antes de lanzar tus fichas en una C-Bet?",
      "options": [
        "Solo el tamaño de tu apuesta sin pensar en el Turn",
        "Cómo farolear el River aunque no mejores nada",
        "Si conviene enseñar tus cartas en caso de que el rival foldee",
        "Tu plan ante respuesta: si pagarás un Check-Raise y en qué cartas del Turn continuarás apostando"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 3 exige tener un plan antes de apostar: saber de antemano cómo responderás a un Check-Raise y qué Turns habilitan tu segundo barril."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS UNIDAD 21",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "9c",
        "9d"
      ],
      "boardCards": [
        "As",
        "7c",
        "2d"
      ],
      "question": "Según la síntesis maestra de la Unidad 21, ¿qué logras cuando coordinas bien tu rango de C-Bet con un Check-Back protegido?",
      "options": [
        "Nunca más pierdes un bote contra la Ciega Grande",
        "Eliminas la necesidad de apostar en el Turn",
        "Te vuelves imposible de leer tanto cuando apuestas como cuando pasas",
        "Puedes apostar 33% Pot en el 100% de los tableros posibles"
      ],
      "correctIndex": 2,
      "explanation": "Coordinar C-Bet y Check-Back protegido con parejas medias y algunas trampas impide que el rival explote cualquiera de tus dos líneas."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · CHECK-BACK",
      "pot": "BOTE: 6.5bb",
      "villain": "BB pasa",
      "heroCards": [
        "Ah",
        "9c"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "4c"
      ],
      "question": "¿Cuáles son las tres funciones principales que cumple una línea de Check-Back bien construida IP?",
      "options": [
        "Inflar el bote, negar odds a proyectos y forzar all-in en Turn",
        "Controlar varianza con showdown value medio, realizar equidad gratis IP y habilitar Delayed C-Bets rentables",
        "Esconder exclusivamente aire puro, evitar pagar apuestas y ahorrar tiempo",
        "Provocar Check-Raises del rival, robar ciegas preflop y jugar OOP"
      ],
      "correctIndex": 1,
      "explanation": "El Check-Back bien calibrado controla la varianza con manos de showdown medio, realiza equidad gratis en posición y abre la puerta a Delayed C-Bets rentables."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · C-BET",
      "pot": "BOTE: 7bb",
      "villain": "BB pasa",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "3s"
      ],
      "question": "En A♣ 8♦ 3♠ con ventaja de rango, ¿qué tres objetivos cumple tu línea de C-Bet de 33%?",
      "options": [
        "Construye bote con valor, niega equidad rival y aprovecha backdoors para sostener la iniciativa hacia el Turn",
        "Elimina por completo las manos fuertes de tu rango de Turn",
        "Garantiza que la BB nunca pueda pagar con una pareja",
        "Solo sirve para rendirte si el rival paga"
      ],
      "correctIndex": 0,
      "explanation": "Una C-Bet bien estructurada construye bote con valor, niega equidad a las manos débiles del rival y capitaliza backdoors para mantener la iniciativa en el Turn."
    }
  ],
  "22.1": [
    {
      "type": "slider",
      "position": "BB vs BTN · FLOP",
      "pot": "BOTE: 20bb",
      "villain": "BTN apuesta 15bb (75% Pot)",
      "heroCards": [
        "Jc",
        "9c"
      ],
      "boardCards": [
        "Ts",
        "6c",
        "2d"
      ],
      "question": "El agresor apuesta 75% del bote (15bb en bote de 20bb). Según la fórmula MDF = Bote ÷ (Bote + Apuesta), ¿qué % de tu rango debes defender teóricamente?",
      "correctPercent": 57,
      "tolerance": 3,
      "explanation": "MDF = 20 ÷ (20 + 15) = 20 ÷ 35 = 57.1% ≈ 57%. Ante 75% Pot filtras las manos más débiles y continúas con la parte superior."
    },
    {
      "type": "choice",
      "position": "TEORÍA MDF · FLOP/TURN",
      "pot": "BOTE: 10bb",
      "villain": "Agresor apuesta 50% Pot",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Kh",
        "7d",
        "2c"
      ],
      "question": "¿Por qué en el Flop y el Turn no siempre es obligatorio defender el 100% de la MDF teórica?",
      "options": [
        "Porque en el Flop siempre debes defender exactamente el 90%",
        "Porque pagar una C-Bet nunca genera EV positivo",
        "Porque la fórmula MDF solo se aplica en mesas de 9 jugadores",
        "Porque la MDF asume que los faroles rivales tienen 0% de equidad y que no quedan cartas por salir"
      ],
      "correctIndex": 3,
      "explanation": "La MDF es exacta en el River con faroles de 0% de equidad; en Flop y Turn los faroles rivales conservan equidad y la ventaja de rango puede justificar overfoldear."
    },
    {
      "type": "choice",
      "position": "BB vs UTG · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "UTG apuesta 33% Pot",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [
        "As",
        "Kd",
        "9c"
      ],
      "question": "Defiendes BB contra apertura de UTG en A♠ K♦ 9♣. ¿Cómo ajustas tu defensa respecto a la MDF teórica?",
      "options": [
        "Cumples 100% de MDF y subes tu Check-Raise al 25%",
        "Pagas con cualquier carta offsuit para no ser explotado",
        "Se permite defender por debajo de MDF (overfoldear ligeramente) y casi sin Check-Raises por desventaja masiva de rango",
        "Haces Check-Raise con todas tus segundas parejas"
      ],
      "correctIndex": 2,
      "explanation": "En A♠ K♦ 9♣ (UTG vs BB), la desventaja de rango y equidad de la BB es tan severa que debe overfoldear ligeramente respecto a MDF y reducir casi a cero sus Check-Raises."
    },
    {
      "type": "choice",
      "position": "BB vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "7h",
        "5h"
      ],
      "boardCards": [
        "8h",
        "6h",
        "4c"
      ],
      "question": "Defiendes BB contra apertura de BTN en 8♥ 6♥ 4♣. ¿Cómo cambia tu estrategia defensiva aquí?",
      "options": [
        "Te rindes sin pareja hecha aunque tengas proyecto",
        "Cumples MDF completa con alta frecuencia de Check-Raise gracias a la equidad pareja y ventaja de dobles/sets",
        "Debes overfoldear porque BTN siempre tiene overpairs",
        "Solo haces Check-Call y eliminas tu rango de Check-Raise"
      ],
      "correctIndex": 1,
      "explanation": "En 8♥ 6♥ 4♣ (BTN vs BB), la BB tiene equidad muy pareja y ventaja en dobles, sets y escaleras, por lo que cumple MDF completa atacando con frecuentes Check-Raises."
    },
    {
      "type": "choice",
      "position": "ARQUITECTURA DEFENSIVA",
      "pot": "BOTE: 8bb",
      "villain": "BTN apuesta 50% Pot",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Qd",
        "7c",
        "4h"
      ],
      "question": "¿En qué dos armas se divide tu frecuencia total de defensa cuando enfrentas una apuesta en el Flop?",
      "options": [
        "Call (manos medias y proyectos con odds) y Check-Raise (valor fuerte + semifaroles)",
        "Check-Raise con todo tu rango y Fold con el resto",
        "Solo Check-Call para nunca arriesgar más fichas",
        "Fold inmediato y Donk Bet en el Turn"
      ],
      "correctIndex": 0,
      "explanation": "La defensa total se reparte entre Call (valor medio y draws con precio) y Check-Raise (valor fuerte y semifaroles agresivos)."
    },
    {
      "type": "choice",
      "position": "FUNDAMENTO MDF",
      "pot": "BOTE: 12bb",
      "villain": "Villano apuesta 6bb",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "3s"
      ],
      "question": "¿Cuál es el objetivo matemático fundamental de calcular y respetar la MDF (Minimum Defense Frequency)?",
      "options": [
        "Forzar al agresor a mostrar sus cartas al final de la mano",
        "Maximizar tus folds en el Flop para ahorrar fichas",
        "Garantizar que siempre ligues tu proyecto en el River",
        "Impedir que el agresor gane dinero automático faroleando con cualquier par de cartas"
      ],
      "correctIndex": 3,
      "explanation": "La MDF determina la fracción mínima de tu rango que debes continuar para que los faroles puros del agresor no sean automáticamente rentables."
    }
  ],
  "22.2": [
    {
      "type": "choice",
      "position": "BTN IP vs CO · FLOP",
      "pot": "BOTE: 7bb",
      "villain": "CO apuesta 33% Pot OOP",
      "heroCards": [
        "Ac",
        "Tc"
      ],
      "boardCards": [
        "Qc",
        "8d",
        "4s"
      ],
      "question": "En el Botón (IP) enfrentas una C-Bet de 33% OOP en Q♣ 8♦ 4♠ con A♣ T♣. ¿Por qué es un candidato ideal para hacer Float?",
      "options": [
        "Porque el Float solo se hace con manos sin ninguna equidad",
        "Porque ya tienes la mejor pareja posible de la mesa",
        "Porque combina As vivo (overcard), backdoor al color máximo y backdoor a escalera J-9",
        "Porque debes subir all-in siempre que tengas un As"
      ],
      "correctIndex": 2,
      "explanation": "Los mejores Floats IP combinan overcards vivas con gutshots o dobles backdoors: A♣ T♣ en Q♣ 8♦ 4♠ tiene As vivo, backdoor nut flush y backdoor a escalera."
    },
    {
      "type": "choice",
      "position": "BTN IP vs CO · TURN",
      "pot": "BOTE: 11.5bb",
      "villain": "CO frena y pasa en Turn",
      "heroCards": [
        "Ac",
        "Tc"
      ],
      "boardCards": [
        "Qc",
        "8d",
        "4s",
        "3h"
      ],
      "question": "Tras hacer Float IP en el Flop, el agresor OOP frena y pasa en el Turn. ¿Qué doble beneficio te da tu posición ahora?",
      "options": [
        "Debes foldear si no mejoraste a pareja máxima",
        "Puedes robar el bote si tu mano no mejoró o cobrar gratis tu equidad si se abrió un proyecto",
        "Estás obligado a pasar siempre hasta el River",
        "Solo puedes apostar si ligaste doble pareja en el Turn"
      ],
      "correctIndex": 1,
      "explanation": "Cuando el agresor OOP pasa en el Turn tras tu Float, tu posición te permite robar el bote cuando no mejoraste o tomar carta gratis/semifarolear si cae un proyecto."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "5d",
        "5c"
      ],
      "boardCards": [
        "Js",
        "8d",
        "5h"
      ],
      "question": "Defendiendo la BB (OOP), ¿qué problema estratégico creas si solo haces Check-Call con tus monstruos y nunca haces Check-Raise?",
      "options": [
        "Permites que el agresor IP realice el 100% de su equidad gratis sin pagar precio por ver cartas",
        "Expulsas a todos los faroles del agresor en el Flop",
        "Te quedas sin manos para pagar en el Turn",
        "Construyes botes demasiado grandes sin querer"
      ],
      "correctIndex": 0,
      "explanation": "Si nunca haces Check-Raise OOP, el agresor en posición controla el ritmo y realiza el 100% de su equidad gratis con todas sus manos marginales y proyectos."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "5s",
        "5c"
      ],
      "boardCards": [
        "Jh",
        "8d",
        "5d"
      ],
      "question": "¿Qué manos forman la rama de valor de un Check-Raise polarizado OOP en el Flop?",
      "options": [
        "Cualquier pareja de mano menor que la carta más baja del flop",
        "Segundas parejas débiles y As alto",
        "Solo póker y escaleras de color",
        "Sets, dobles parejas y ocasionalmente top pair top kicker en boards bajos para construir bote y negar equidad"
      ],
      "correctIndex": 3,
      "explanation": "La rama de valor del Check-Raise OOP incluye sets (como 55 en J-8-5), dobles parejas y ocasionalmente TPTK en boards bajos donde urge negar equidad."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c"
      ],
      "question": "¿Qué manos debes elegir para la rama de semifarol de tu Check-Raise OOP?",
      "options": [
        "Manos con valor de showdown medio como segunda pareja",
        "Basura offsuit sin outs para sorprender al rival",
        "Proyectos abiertos (OESD, flush draws) y gutshots + backdoor flush draw con outs limpios y fold equity inmediata",
        "Exclusivamente parejas bajas como 33 o 44"
      ],
      "correctIndex": 2,
      "explanation": "Los semifaroles de Check-Raise deben tener outs limpios para superar a top pair (flush draws, OESD, gutshots con backdoors/overcards) y bloquear continuaciones."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 50% Pot",
      "heroCards": [
        "Kc",
        "9c"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "4h"
      ],
      "question": "Al construir tu Check-Raise OOP, ¿qué manos mantienen protegido tu rango de Check-Call?",
      "options": [
        "Únicamente aire total para balancear",
        "Top pairs, segundas parejas y proyectos medios con precio directo",
        "Exclusivamente sets y escaleras hechas",
        "Solo proyectos sin pareja que foldean en Turn"
      ],
      "correctIndex": 1,
      "explanation": "Tu rango de Check-Call se mantiene robusto y protegido con top pairs, segundas parejas y proyectos medios que tienen precio directo para continuar."
    }
  ],
  "22.3": [
    {
      "type": "choice",
      "position": "BB vs BTN · FUGA CRÍTICA",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 30% Pot",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "5h"
      ],
      "question": "¿Qué efecto tiene en tu winrate foldear más del 50% de tu rango frente a C-Bets pequeñas de 25%–33% Pot?",
      "options": [
        "Conviertes cualquier C-Bet rival con aire total en una máquina de imprimir ciegas sin riesgo",
        "Obligas al agresor a reducir su frecuencia de C-Bet",
        "Aumentas tu realización de equidad OOP",
        "Ahorras muchas ciegas porque solo juegas manos fuertes"
      ],
      "correctIndex": 0,
      "explanation": "Ante una apuesta de 33% Pot, el agresor solo necesita que foldees >25% para lucrar; si foldeas 50%+, cualquier mano con aire total del rival imprime dinero automático."
    },
    {
      "type": "choice",
      "position": "BB vs UTG · FUGA CRÍTICA",
      "pot": "BOTE: 7bb",
      "villain": "UTG apuesta 33% Pot",
      "heroCards": [
        "Ks",
        "3d"
      ],
      "boardCards": [
        "Qh",
        "9h",
        "5c"
      ],
      "question": "En Q♥ 9♥ 5♣ contra UTG tienes K♠ 3♦. ¿Por qué pagarlo solo para cumplir MDF es un error técnico grave?",
      "options": [
        "Porque K♠ 3♦ debe hacer Check-Raise all-in en este flop",
        "Porque nunca debes pagar una C-Bet con un Rey en la mano",
        "Porque UTG nunca apuesta 33% en tableros con dos corazones",
        "Porque es una mano dominada sin backdoors que te mete en problemas de dominación inversa sin proyectos salvadores"
      ],
      "correctIndex": 3,
      "explanation": "Cumplir MDF no significa pagar basura muerta: K♠ 3♦ en Q♥ 9♥ 5♣ carece de backdoors y sufre dominación inversa si cae un Rey contra UTG."
    },
    {
      "type": "choice",
      "position": "JERARQUÍA DEFENSIVA · P1",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "6h",
        "2s"
      ],
      "question": "Al ordenar tus manos fronterizas por realización de equidad frente a una C-Bet pequeña, ¿qué ocupa la Prioridad 1?",
      "options": [
        "Manos con un solo backdoor a escalera",
        "Dos cartas offsuit altas sin palo vivo",
        "Cualquier pareja y los proyectos directos de 8+ outs",
        "Solo sets y dobles parejas"
      ],
      "correctIndex": 2,
      "explanation": "En la jerarquía de defensa ante C-Bet pequeña, la Prioridad 1 son siempre todas tus parejas y los proyectos directos de 8+ outs (OESD, flush draws)."
    },
    {
      "type": "choice",
      "position": "JERARQUÍA DEFENSIVA · P2",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [
        "Qc",
        "8h",
        "4d"
      ],
      "question": "En la jerarquía técnica de candidatos para defender contra 33% Pot, ¿qué manos ocupan la Prioridad 2?",
      "options": [
        "Parejas de mano por debajo del tablero",
        "Gutshots (4 outs) acompañados de overcards o backdoor de color",
        "Solo manos con As alto sin backdoor",
        "Manos completamente desconectadas de distintos palos"
      ],
      "correctIndex": 1,
      "explanation": "La Prioridad 2 corresponde a gutshots (4 outs) reforzados con overcards o backdoor flush draw, que realizan excelente equidad en calles futuras."
    },
    {
      "type": "choice",
      "position": "BB vs BTN · FLOP",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "9h",
        "7h"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "5c"
      ],
      "question": "Defiendes BB con 9♥ 7♥ en K♦ 8♥ 5♣ frente a C-Bet de 33% Pot. ¿Por qué es un candidato excelente de Check-Call o Check-Raise?",
      "options": [
        "Porque combina gutshot al 6 con Backdoor Flush Draw en corazones",
        "Porque 9 alto suele ganar al showdown sin mejorar",
        "Porque en K-8-5 debes defender el 100% de tus manos suited",
        "Porque bloquea todos los Reyes del agresor"
      ],
      "correctIndex": 0,
      "explanation": "9♥ 7♥ en K♦ 8♥ 5♣ une conectividad directa (gutshot al 6) con backdoor flush draw en corazones, encajando perfecto en la jerarquía de defensa."
    },
    {
      "type": "choice",
      "position": "JERARQUÍA DEFENSIVA · P3",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "Ac",
        "4c"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "3d"
      ],
      "question": "Para completar tu cuota de defensa en la Prioridad 3 ante 33% Pot, ¿qué manos prefieres conservar y cuáles descartas primero?",
      "options": [
        "Descartas todas las manos con backdoor de color",
        "Pagas únicamente con reyes y foldeas todos los ases altos",
        "Conservas manos offsuit desconectadas y descartas As-alto con backdoor",
        "Conservas As-alto con backdoor y dos overcards conectadas con palo vivo; descartas primero manos offsuit sin conexión"
      ],
      "correctIndex": 3,
      "explanation": "En la frontera de defensa (Prioridad 3), elige As-alto con backdoor y overcards conectadas con palo vivo, descartando primero las manos offsuit sin conectividad."
    }
  ],
  "22.4": [
    {
      "type": "choice",
      "position": "BB vs BTN · TEXTURA BAJA",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "7s",
        "5s"
      ],
      "boardCards": [
        "8d",
        "6s",
        "3d"
      ],
      "question": "Contra apertura de BTN en un board bajo como 8♦ 6♠ 3♦, ¿a qué rango de frecuencia debe subir tu Check-Raise en BB?",
      "options": [
        "Solo cuando ligues escalera flopeada",
        "Cerca del 0%–3% para no arriesgar fichas OOP",
        "Al 15%–22%, porque el rango del BTN es amplísimo y sufre para defender tantas manos no hechas",
        "Exactamente al 50% de tu rango total"
      ],
      "correctIndex": 2,
      "explanation": "En boards bajos contra aperturas anchas de BTN (8-6-3, 9-6-4, 7-5-3), la BB debe elevar su Check-Raise al 15%–22% para castigar la fragilidad del rango abridor."
    },
    {
      "type": "choice",
      "position": "BB vs UTG / SPR BAJO",
      "pot": "BOTE: 16bb",
      "villain": "UTG apuesta 33% Pot",
      "heroCards": [
        "Td",
        "8d"
      ],
      "boardCards": [
        "Ad",
        "Qs",
        "7c"
      ],
      "question": "Contra apertura de UTG en A♦ Q♠ 7♣ o en un bote 3-Bet de SPR bajo, ¿cómo ajustas tus Floats y Check-Raises?",
      "options": [
        "Subes tu Check-Raise al 20% para intimidar a UTG",
        "Reduces drásticamente Floats especulativos y bajas Check-Raises casi a cero porque UTG tiene rango compacto y no hay implícitas profundas",
        "Pagas con el 100% de tu rango para cumplir MDF",
        "Aumentas tus Floats con backdoors lejanos por implícitas"
      ],
      "correctIndex": 1,
      "explanation": "Contra rangos compactos (UTG en A-Q-7) o en SPR bajo, desaparecen las implícitas profundas para backdoors lejanos y tu defensa debe ser selectiva con mínimo Check-Raise."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · ONE-AND-DONE",
      "pot": "BOTE: 7bb",
      "villain": "Rival One-and-Done (C-betea Flop, pasa Turn)",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [
        "9s",
        "6d",
        "2c"
      ],
      "question": "Tu rival es un 'One-and-Done' que hace C-Bet en el Flop y se rinde casi siempre en el Turn. ¿Qué línea destroza su estrategia?",
      "options": [
        "Ampliar Floats IP y Check-Calls OOP en Flop, y en cuanto pase el Turn robar el bote con una apuesta decidida",
        "Hacer Check-Raise all-in en el Flop con todas tus parejas",
        "Pasar también en Turn y River para ir al showdown barato",
        "Foldear todo en el Flop salvo doble pareja o mejor"
      ],
      "correctIndex": 0,
      "explanation": "Contra agresores One-and-Done, pagar barato en el Flop (Float IP o Check-Call OOP) y atacar el Turn en cuanto pasan te permite llevarte innumerables botes."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · TRIPLE-BARRELER",
      "pot": "BOTE: 7bb",
      "villain": "Rival Triple-Barreler hiperagresivo",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Kh",
        "8s",
        "4c"
      ],
      "question": "Contra un 'Triple-Barreler' hiperagresivo que dispara las tres calles sin freno, ¿cómo debes adaptar tu defensa?",
      "options": [
        "Flotar con cualquier par de cartas sin proyecto en el Flop",
        "Foldear top pair en el Flop para evitar decisiones difíciles en River",
        "Subir todas tus parejas medias en el Flop para cortar la acción",
        "Estrechar tus Floats débiles y hacer más Check-Call con top pairs fuertes para dejarle farolear las tres calles"
      ],
      "correctIndex": 3,
      "explanation": "Frente a hiperagresivos que barrilean tres calles, elimina Floats débiles que no aguantan presión y atrapa sus faroles haciendo Check-Call con top pairs fuertes."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · AUTO-CBET 33%",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN hace Auto-C-Bet 33% (95% freq)",
      "heroCards": [
        "Ts",
        "7s"
      ],
      "boardCards": [
        "9d",
        "6s",
        "2c"
      ],
      "question": "Detectas que BTN hace Auto-C-Bet de 33% con casi el 100% de su rango en 9♦ 6♠ 2♣. ¿Cuál es la mejor respuesta explotativa OOP?",
      "options": [
        "Esperar al River para hacer Donk Bet",
        "Foldear todo lo que no sea pareja superior a 9",
        "Castigarlo con Check-Raise polarizado amplio usando gutshots y proyectos backdoor",
        "Limitar tu juego únicamente a Check-Call pasivo"
      ],
      "correctIndex": 2,
      "explanation": "Cuando un rival hace Auto-C-Bet de 33% indiscriminadamente, un Check-Raise polarizado amplio con gutshots y proyectos backdoor ataca su enorme cantidad de aire."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · NIT PASIVO",
      "pot": "BOTE: 8bb",
      "villain": "Nit pasivo apuesta 75% Pot",
      "heroCards": [
        "Qc",
        "Tc"
      ],
      "boardCards": [
        "Qd",
        "7s",
        "2h"
      ],
      "question": "Un jugador Nit muy pasivo postflop apuesta 75% Pot en un tablero seco Q♦ 7♠ 2♥. ¿Cómo debes tratar la MDF aquí?",
      "options": [
        "Debes hacer Check-Raise de farol para equilibrar tu rango",
        "Olvidas la MDF teórica: él no está faroleando lo suficiente, así que foldeas tus bluff-catchers débiles",
        "Pagas con cualquier carta que tenga backdoor de escalera",
        "Debes cumplir 57% de MDF estrictamente sin importar quién sea el rival"
      ],
      "correctIndex": 1,
      "explanation": "La MDF asume un agresor capaz de farolear; contra un Nit pasivo que apuesta 75% en board seco casi siempre por valor, overfoldear bluff-catchers débiles ahorra muchísimas ciegas."
    }
  ],
  "22.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO DEFENSA · PASO 1",
      "pot": "BOTE: 10bb",
      "villain": "BTN apuesta 5bb (50% Pot)",
      "heroCards": [
        "Ac",
        "8c"
      ],
      "boardCards": [
        "Jd",
        "8s",
        "3c"
      ],
      "question": "Según el protocolo en 3 pasos para defender el Flop, ¿qué haces en el Paso 1?",
      "options": [
        "Traducir el sizing rival a su MDF base (33%→75%, 50%→67%, 75%→57%, 100%→50%)",
        "Contar cuántas fichas te quedan en el stack",
        "Hacer Check-Raise siempre que tengas posición",
        "Decidir de inmediato si vas a farolear el River"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 del protocolo traduce el tamaño de la apuesta rival a su umbral matemático base de MDF antes de aplicar correcciones."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO DEFENSA · PASO 2",
      "pot": "BOTE: 7bb",
      "villain": "UTG apuesta 33% Pot",
      "heroCards": [
        "Js",
        "9s"
      ],
      "boardCards": [
        "As",
        "Kc",
        "4d"
      ],
      "question": "Una vez conoces la MDF base, ¿qué evalúas en el Paso 2 del protocolo de defensa?",
      "options": [
        "Si el rival tiene cartas del mismo palo",
        "Cuántos jugadores foldearon preflop",
        "Si debes apostar primero en el siguiente turno",
        "Corrección por rango y posición: mantener MDF en boards bajos vs rangos anchos o recortar ante UTG en boards A/K-high"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 2 ajusta la MDF base según ventaja de rango y posición: mantienes defensa completa en boards bajos vs rangos anchos y recortas en desventaja severa."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO DEFENSA · PASO 3",
      "pot": "BOTE: 6.5bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "7d",
        "6d"
      ],
      "boardCards": [
        "8d",
        "5c",
        "2d"
      ],
      "question": "En el Paso 3 del protocolo de defensa en el Flop, ¿cómo asignas tus manos entre Call y Raise?",
      "options": [
        "Pagas con monstruos y subes solo con manos sin pareja",
        "Subes con todo tu rango para no dar información",
        "Pagas con valor medio y draws con precio; subes con monstruos y semifaroles dinámicos",
        "Foldeas tus proyectos y pagas solo con parejas bajas"
      ],
      "correctIndex": 2,
      "explanation": "El Paso 3 divide tu defensa: Check-Call/Float para valor medio y proyectos con precio, y Check-Raise para monstruos y semifaroles dinámicos."
    },
    {
      "type": "slider",
      "position": "PROTOCOLO MDF · 25% POT",
      "pot": "BOTE: 20bb",
      "villain": "BTN apuesta 5bb (25% Pot)",
      "heroCards": [
        "Th",
        "8h"
      ],
      "boardCards": [
        "Kc",
        "7h",
        "4s"
      ],
      "question": "Enfrentas una apuesta pequeña del 25% del bote (5bb en bote de 20bb). ¿Qué % de MDF base exige esta apuesta?",
      "correctPercent": 80,
      "tolerance": 3,
      "explanation": "MDF = Bote ÷ (Bote + Apuesta) = 20 ÷ (20 + 5) = 20 ÷ 25 = 80%. Las apuestas muy pequeñas exigen una defensa amplísima."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS UNIDAD 22",
      "pot": "BOTE: 7bb",
      "villain": "BTN apuesta 33% Pot",
      "heroCards": [
        "6c",
        "6d"
      ],
      "boardCards": [
        "Js",
        "9d",
        "6h"
      ],
      "question": "¿Cuál es el defecto principal de una 'defensa pasiva predecible' (solo pagar con pareja clara y subir únicamente con trío)?",
      "options": [
        "Te expone demasiado a 3-Bets preflop",
        "Pierdes ciegas sin parar ante apuestas pequeñas y regalas cartas gratis al rival",
        "Te impide llegar al showdown con manos fuertes",
        "Aumenta artificialmente tu porcentaje de faroles"
      ],
      "correctIndex": 1,
      "explanation": "Una defensa pasiva predecible regala ciegas por overfoldear y deja que el agresor realice su equidad gratis al carecer de Check-Raises equilibrados."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · DEFENSA ACTIVA",
      "pot": "BOTE: 7bb",
      "villain": "Comparativa de defensa",
      "heroCards": [
        "Ad",
        "9d"
      ],
      "boardCards": [
        "Td",
        "6c",
        "3s"
      ],
      "question": "¿Qué tres herramientas definen una defensa activa calibrada según la síntesis de la Unidad 22?",
      "options": [
        "Dominar umbrales MDF, flotar con backdoors en posición y equilibrar Check-Raise con valor y semifaroles",
        "Pagar el 100% de los flops, nunca hacer Check-Raise y jugar solo por implícitas",
        "Subir todas las parejas medias, foldear gutshots y pasar siempre en el Turn",
        "Limpear preflop, foldear ante 33% y hacer Donk Bet siempre en River"
      ],
      "correctIndex": 0,
      "explanation": "La defensa calibrada combina umbrales MDF, Float IP con backdoors vivos y Check-Raise OOP equilibrado entre valor y semifaroles."
    }
  ],
  "23.1": [
    {
      "type": "choice",
      "position": "BTN vs BB · TURN BLANK",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "As",
        "Kc"
      ],
      "boardCards": [
        "Kd",
        "9d",
        "5h",
        "2c"
      ],
      "question": "En Flop K♦ 9♦ 5♥ cae el Turn 2♣ (Ladrillo/Blank). ¿Cómo afecta esta carta a las equidades y a tu estrategia de 2.º barril?",
      "options": [
        "Te obliga a usar un sizing pequeño de 25% Pot con todo tu rango",
        "Transfiere la ventaja de nuts a la Ciega Grande",
        "Completa la mayoría de escaleras de la BB y debes pasar siempre",
        "No completa proyectos ni altera quién tiene las mejores manos; conservas tu ventaja y puedes presionar con 2.º barril grande"
      ],
      "correctIndex": 3,
      "explanation": "Un ladrillo como el 2♣ mantiene las equidades estáticas del Flop, permitiendo al agresor presionar a los proyectos y parejas medias con un 2.º barril grande."
    },
    {
      "type": "choice",
      "position": "CO vs BB · TURN SCARE CARD",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Ac",
        "Td"
      ],
      "boardCards": [
        "Th",
        "8h",
        "4c",
        "Jh"
      ],
      "question": "En Flop T♥ 8♥ 4♣ tienes A♣ T♦ (top pair en flop) y el Turn trae J♥ (Scare Card dinámica). ¿Cuál es el ajuste correcto?",
      "options": [
        "Convertir A♣ T♦ en farol all-in",
        "Lanzar una Overbet de 150% Pot para proteger tu diez",
        "Pasar a modo control de bote, porque el J♥ completa colores y escaleras (9-7 / Q-9) y empeora tu pareja",
        "Apostar 75% Pot porque el agresor siempre tiene ventaja en J♥"
      ],
      "correctIndex": 2,
      "explanation": "La J♥ es una carta extremadamente dinámica que completa colores y escaleras; los top pairs simples del Flop pasan inmediatamente a control de bote."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · 2.º BARRIL",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "4s",
        "2h"
      ],
      "question": "Al polarizar tu rango en el Turn, ¿qué características deben tener tus faroles de 2.º barril?",
      "options": [
        "Parejas medias que prefieren llegar gratis al showdown",
        "Manos que conserven equidad real contra el rango de call (flush draws, OESD, combo draws o gutshots con overcards/blockers)",
        "Cualquier mano que haya hecho C-Bet en el Flop sin importar la carta del Turn",
        "Manos con 0% de equidad para no perder valor de showdown"
      ],
      "correctIndex": 1,
      "explanation": "En el Turn el 2.º barril se polariza: tus faroles deben mantener equidad viva (proyectos de color, OESD, combo draws o gutshots con overcards/blockers)."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · OVERBET TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB solo pagó Flop y pasa",
      "heroCards": [
        "Kc",
        "Kd"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "3d",
        "2h"
      ],
      "question": "¿En qué situación estructural exacta nace la Overbet (120%–150% Pot) en el Turn?",
      "options": [
        "Cuando el defensor solo pagó en el Flop (rango capeado sin sets/dobles) y cae un blank que mantiene todas las nuts de tu lado",
        "Cuando tienes pareja media y quieres ver el River barato",
        "Cuando el Turn completa cuatro cartas al color en la mesa",
        "Cuando el defensor te hizo Check-Raise en el Flop y completó color"
      ],
      "correctIndex": 0,
      "explanation": "La Overbet en Turn nace cuando el rival está capeado por solo haber pagado el Flop y el Turn es un blank que concentra todas las nuts (overpairs, sets, dobles) en tu rango."
    },
    {
      "type": "choice",
      "position": "TEORÍA OVERBET · TURN",
      "pot": "BOTE: 16bb",
      "villain": "BB capeada pasa en Turn",
      "heroCards": [
        "Ac",
        "Ad"
      ],
      "boardCards": [
        "Qd",
        "7s",
        "3c",
        "2s"
      ],
      "question": "¿A qué manos del rango defensor somete a máxima presión geométrica una Overbet de 125%–150% en el Turn?",
      "options": [
        "Exclusivamente a sus cartas altas sin proyecto",
        "Solo a sus proyectos de color al As",
        "A sus escaleras flopeadas y sets lentos",
        "A sus parejas medias y top pairs débiles, ya que su rango está capeado"
      ],
      "correctIndex": 3,
      "explanation": "Al estar capeado sin sets ni dobles, el techo del defensor suele ser top pair; la Overbet de 125%–150% castiga duramente sus parejas medias y top pairs débiles."
    },
    {
      "type": "choice",
      "position": "TRANSICIÓN FLOP → TURN",
      "pot": "BOTE: 12bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "Kh",
        "6c",
        "2d",
        "3s"
      ],
      "question": "¿Por qué en el Turn se abandona la C-Bet pequeña de rango completo (33%) que funcionaba en el Flop?",
      "options": [
        "Porque el tamaño del bote ya es demasiado pequeño para apostar 33%",
        "Porque las reglas del póker exigen apostar al menos medio bote en Turn",
        "Porque el rango rival ya está filtrado tras pagar el Flop y ahora debes polarizar entre valor fuerte y semifaroles con equidad",
        "Porque en el Turn nunca tienes ventaja de rango"
      ],
      "correctIndex": 2,
      "explanation": "Una vez el rival paga el Flop, su rango es más fuerte y compacto; en el Turn debes polarizar con sizings mayores entre valor fuerte y semifaroles vivos."
    }
  ],
  "23.2": [
    {
      "type": "choice",
      "position": "BTN IP vs BB · TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Ah",
        "Jh"
      ],
      "boardCards": [
        "Ks",
        "8h",
        "3c",
        "2h"
      ],
      "question": "En Flop K♠ 8♥ 3♣ hiciste C-Bet IP con A♥ J♥ y cae el Turn 2♥. ¿Por qué es un spot excelente para 2.º barril grande u Overbet (125% Pot)?",
      "options": [
        "Porque el 2♥ completa la escalera del defensor",
        "Porque el 2♥ es un ladrillo para parejas pero te otorga Nut Flush Draw con gran equidad para presionar su rango capeado",
        "Porque A♥ J♥ tiene suficiente valor de showdown para ganar sin apostar",
        "Porque debes apostar pequeño (25%) siempre que ligas proyecto de color"
      ],
      "correctIndex": 1,
      "explanation": "El 2♥ no ayuda a las parejas del defensor (blank) y te da Nut Flush Draw + As vivo: semifarol ideal para 2.º barril grande/overbet IP."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB · CONTROL TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Kd",
        "6d"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "4h",
        "2s"
      ],
      "question": "Actuando IP en K♠ 9♣ 4♥ 2♠ tienes K♦ 6♦ (top pair kicker débil). ¿Qué ventaja ofrece hacer Check-Back en el Turn?",
      "options": [
        "Controlas el tamaño del bote con valor medio e induces faroles del rival en el River",
        "Te aseguras de jugar por el stack completo en el River",
        "Impidiendo que el rival apueste el River",
        "Te permite convertir K-6 en farol en el River"
      ],
      "correctIndex": 0,
      "explanation": "Con manos de valor medio IP (top pair kicker débil o segunda pareja), hacer Check-Back en Turn controla el bote e induce faroles rivales en la última calle."
    },
    {
      "type": "choice",
      "position": "CO OOP vs BTN · TURN MALO",
      "pot": "BOTE: 16bb",
      "villain": "BTN pagó tu C-Bet IP",
      "heroCards": [
        "As",
        "Kc"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "8h",
        "Jh"
      ],
      "question": "Apostaste Flop OOP con A♠ K♣ en K♦ 9♥ 8♥ y el Turn trae J♥. ¿Cuál es la jugada disciplinada OOP?",
      "options": [
        "Hacer mini-bet de 20% para ver dónde estás situado",
        "Ir all-in directo porque tienes Top Pair Top Kicker",
        "Disparar un 2.º barril de 100% Pot para cobrar a proyectos",
        "Pasar para hacer Check-Call o Check-Fold según el sizing rival, porque apostar aquí solo te aísla contra manos mejores"
      ],
      "correctIndex": 3,
      "explanation": "El J♥ completa colores y escaleras Q-T / T-7; OOP debes frenar tu top pair pasando para controlar el bote y decidir según el sizing del rival."
    },
    {
      "type": "choice",
      "position": "BB OOP vs BTN · PROBE BET",
      "pot": "BOTE: 7bb",
      "villain": "BTN hizo Check-Back en Flop",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "Jd",
        "8c",
        "4h",
        "2s"
      ],
      "question": "Defendiste BB y el agresor IP hizo Check-Back en el Flop. ¿Qué es una Turn Probe Bet y cómo la construyes?",
      "options": [
        "Pasar otra vez para no mostrar fuerza",
        "Apostar 20% Pot solo con tus parejas débiles",
        "Atacar el Turn OOP con apuestas polarizadas del 75%–125% Pot aprovechando que su rango suele estar capeado",
        "Hacer Check-Raise en el Turn contra un rival que pasó el Flop"
      ],
      "correctIndex": 2,
      "explanation": "Cuando el agresor IP pasa el Flop, suele capar sus manos más fuertes; la Turn Probe Bet OOP ataca ese rango capeado con apuestas polarizadas de 75%–125%."
    },
    {
      "type": "choice",
      "position": "BTN IP vs BB · TURN ALTO",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Ts",
        "6c",
        "2d",
        "As"
      ],
      "question": "En Flop T♠ 6♣ 2♦ cae un A♠ en el Turn actuando IP como agresor. ¿Qué sizing prepara mejor el all-in geométrico del River?",
      "options": [
        "Apostar 33% Pot para que paguen todos los 6x",
        "Un 2.º barril grande (75%–130% Pot) aprovechando la carta alta muy favorable a tu rango",
        "Una apuesta diminuta de 20% Pot para mantener el bote pequeño",
        "Check-Back obligatorio siempre que cae un As en Turn"
      ],
      "correctIndex": 1,
      "explanation": "Cuando cae una carta alta favorable al agresor (A o K tras flop bajo/medio), un 2.º barril grande (75%–130%) maximiza presión y prepara la geometría del River."
    },
    {
      "type": "choice",
      "position": "BB OOP · PROBE BET",
      "pot": "BOTE: 7bb",
      "villain": "BTN pasó en Flop",
      "heroCards": [
        "7d",
        "7c"
      ],
      "boardCards": [
        "Qc",
        "7s",
        "3h",
        "2d"
      ],
      "question": "¿Con qué dos bloques de manos construyes tu rango de Turn Probe Bet OOP tras el Check-Back del agresor IP?",
      "options": [
        "Valor fuerte (sets, dobles, top pairs sólidos) y proyectos con equidad",
        "Solo aire muerto sin ninguna carta conectada",
        "Exclusivamente manos con As alto que quieren showdown",
        "Únicamente parejas bajas sin proyecto"
      ],
      "correctIndex": 0,
      "explanation": "La Probe Bet OOP tras Check-Back del Flop se construye de forma polarizada combinando manos de valor fuerte y proyectos que puedan mejorar o presionar."
    }
  ],
  "23.3": [
    {
      "type": "choice",
      "position": "CO vs BB · FUGA TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Qs",
        "Js"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "4h",
        "2c"
      ],
      "question": "Hiciste C-Bet en K♣ 8♦ 4♥ y cae 2♣. Tienes Q♠ J♠ sin proyecto ni backdoor vivo (0 outs reales). ¿Por qué el 2.º barril aquí es una fuga crítica?",
      "options": [
        "Porque Q♠ J♠ siempre gana al showdown contra la BB",
        "Porque nunca debes hacer 2.º barril en un 2♣",
        "Porque la BB nunca foldea en el Turn",
        "Porque tras pagar el Flop el rango rival ya está filtrado y farolear sin outs ni blockers quema fichas cuando te pagan"
      ],
      "correctIndex": 3,
      "explanation": "En el Turn el bote es tres veces mayor y el rival ya filtró su rango; disparar 2.º barril con aire muerto sin outs ni blockers quema EV cada vez que te igualan."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · MINI-BET TURN",
      "pot": "BOTE: 16bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "4c",
        "2d"
      ],
      "question": "Tienes Top Pair Top Kicker en K♥ 9♥ 4♣ 2♦. ¿Por qué apostar 25%–33% Pot por miedo es un error grave?",
      "options": [
        "Porque te deja sin fichas para el River",
        "Porque expulsas a todas las manos peores del rival",
        "Porque regalas Pot Odds de 4:1 o 5:1 a proyectos de color (18%) y escalera (16%) justo cuando les queda una carta",
        "Porque 25% Pot solo se permite con escaleras hechas"
      ],
      "correctIndex": 2,
      "explanation": "Un mini-bet de 25%–33% en Turn blank regala odds rentables a proyectos de color (18%) y OESD (16%) cuando una apuesta de 75%–100% los obligaría a pagar fuera de odds."
    },
    {
      "type": "slider",
      "position": "MATEMÁTICA TURN · PROYECTOS",
      "pot": "BOTE: 16bb",
      "villain": "Enfrentas 2.º barril en Turn",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Kh",
        "8h",
        "3c",
        "2d"
      ],
      "question": "Un proyecto de color puro (9 outs limpios) llega al Turn con una sola carta por salir. ¿Qué % aproximado de equidad tiene del Turn al River?",
      "correctPercent": 18,
      "tolerance": 3,
      "explanation": "En el Turn un proyecto de color de 9 outs tiene ~18% de equidad (9 × 2 = 18%, exacto 19.6%), mientras que una OESD (8 outs) tiene ~16%."
    },
    {
      "type": "choice",
      "position": "NEGAR POT ODDS · TURN",
      "pot": "BOTE: 16bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Kc",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "7s",
        "3d",
        "2h"
      ],
      "question": "Al apostar 75%–100% Pot en un Turn blank con top pair fuerte, ¿qué efecto matemático provocas sobre un proyecto de color rival (18%)?",
      "options": [
        "Le ofreces Pot Odds de 15% para que pague rentable",
        "Le exiges 30%–33% de Pot Odds, convirtiendo su call en un error -EV y limitando sus implícitas",
        "Haces que su equidad baje a 0% inmediatamente",
        "Lo obligas a hacer Check-Raise all-in siempre"
      ],
      "correctIndex": 1,
      "explanation": "Apostar 75%–100% Pot exige ~30%–33% de Pot Odds; frente a un flush draw (~18%) o OESD (~16%), pagar queda muy fuera de precio directo."
    },
    {
      "type": "choice",
      "position": "GEOMETRÍA · SPR RIVER",
      "pot": "BOTE: 18bb",
      "villain": "Stack efectivo 72bb · Turn",
      "heroCards": [
        "Ac",
        "Ah"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "4s",
        "2d"
      ],
      "question": "¿Cuál es la segunda misión matemática clave al elegir tu tamaño de 2.º barril en el Turn con valor fuerte?",
      "options": [
        "Dimensionar el SPR del River para dejar una apuesta natural de 65%–100% del bote que permita meter todo el stack cómodamente",
        "Apostar exactamente lo mismo que en el Flop",
        "Mantener el bote pequeño para evitar pagar un Raise",
        "Dejar siempre menos de 10% del bote para el River"
      ],
      "correctIndex": 0,
      "explanation": "Un buen sizing de Turn proyecta el SPR del River para que en la quinta calle quede una apuesta limpia de 65%–100% Pot y puedas cobrar todo el stack con tus nuts."
    },
    {
      "type": "choice",
      "position": "SELECCIÓN SEMIFAROL · TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Jd",
        "9d"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "4d",
        "2s"
      ],
      "question": "Según la corrección técnica de la lección 23.3, ¿cuántos outs prefieres tener al elegir semifaroles de 2.º barril en el Turn?",
      "options": [
        "Al menos 20 outs o pasar siempre",
        "Cualquier mano con 2 outs de pareja baja",
        "Exactamente 0 outs para que el farol sea puro",
        "Preferiblemente entre 4 y 15 outs (gutshots con blockers, OESD, flush draws)"
      ],
      "correctIndex": 3,
      "explanation": "Farolear el Turn con 4 a 15 outs (gutshots con blockers, OESD, flush draws o combo draws) respalda tu presión con equidad real cuando el rival paga."
    }
  ],
  "23.4": [
    {
      "type": "choice",
      "position": "CO vs BB · SCARE CARD",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Qd",
        "Ts"
      ],
      "boardCards": [
        "Jc",
        "8d",
        "3s",
        "Ac"
      ],
      "question": "Abriste CO, hiciste C-Bet en J♣ 8♦ 3♠ con Q♦ T♠ y cae A♣ en el Turn. ¿Por qué es un spot excelente para un 2.º barril?",
      "options": [
        "Porque Q-T ahora es pareja máxima",
        "Porque la BB siempre tiene AA en esta secuencia",
        "Porque el As favorece masivamente al rango del agresor (AA, AK, AQ, AJ) y Q-T mantiene gutshot a la escalera nuts (K)",
        "Porque el A♣ completa el color de la Ciega Grande"
      ],
      "correctIndex": 2,
      "explanation": "La overcard A♣ impacta con fuerza el rango del agresor preflop y Q♦ T♠ conserva 4 outs limpios al Rey para la escalera nuts."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · TURN CONECTADO",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "9h",
        "8s",
        "4h",
        "6h"
      ],
      "question": "En Flop 9♥ 8♠ 4♥ cae el Turn 6♥ contra BB. ¿A quién favorece esta carta y cómo ajustas tu estrategia?",
      "options": [
        "No cambia nada porque es una carta baja",
        "Favorece mucho más al rango condensado de la BB (completa color y escaleras bajas); reduce barriles y protege tu Check",
        "Te obliga a apostar 33% Pot con el 100% de tu rango",
        "Favorece al agresor; debes hacer Overbet de 150% Pot"
      ],
      "correctIndex": 1,
      "explanation": "Un 6♥ en 9♥ 8♠ 4♥ completa colores y conecta masivamente con el rango de la BB; el agresor debe frenar sus barriles y proteger su rango de Check."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · FLOATER",
      "pot": "BOTE: 14bb",
      "villain": "BB Flop Floater (paga Flop, foldea Turn)",
      "heroCards": [
        "Kh",
        "Jc"
      ],
      "boardCards": [
        "Td",
        "6s",
        "3c",
        "Qc"
      ],
      "question": "Enfrentas a un 'Flop Floater' que paga demasiado en el Flop pero se rinde en el Turn. ¿Cuál es el ajuste explotativo más rentable?",
      "options": [
        "Aumentar agresivamente tu frecuencia de 2.º barril a 75% Pot, especialmente en cartas altas",
        "Hacer Check-Back en Turn y farolear solo en River",
        "Apostar 20% Pot en Turn para que siga pagando",
        "Dejar de hacer 2.º barril para no arriesgar fichas"
      ],
      "correctIndex": 0,
      "explanation": "El Floater llega al Turn con un rango plagado de manos débiles; un 2.º barril decidido de 75% Pot (sobre todo en cartas altas) barre toda esa parte frágil."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · RAISE TURN",
      "pot": "BOTE: 24bb",
      "villain": "Rival pasivo hace Check-Raise en Turn",
      "heroCards": [
        "Ad",
        "Kc"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "5c",
        "5h"
      ],
      "question": "En niveles bajos/medios, un jugador pasivo te hace Check-Raise en el Turn cuando tienes top pair simple (A♦ K♣). ¿Cómo interpretas esta acción?",
      "options": [
        "Suele ser un farol puro con aire y debes ir all-in",
        "Debes pagar siempre para ver el River y respetar MDF",
        "Significa que solo tiene segunda pareja pidiendo información",
        "Alarma roja: rara vez es farol (casi siempre dobles+, sets o monstruos); foldea top pairs simples sin remordimiento"
      ],
      "correctIndex": 3,
      "explanation": "En el pool estándar, un Check-Raise en el Turn de un perfil pasivo está masivamente cargado hacia valor fuerte (dobles+, trips, sets); foldear un simple par ahorra cajas."
    },
    {
      "type": "choice",
      "position": "TEORÍA OVERCARD · TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Js",
        "7c",
        "3d",
        "Ad"
      ],
      "question": "¿Por qué una overcard alta como el A♦ en J♠ 7♣ 3♦ permite al agresor incluso transformar manos sin par en 2.º barril?",
      "options": [
        "Porque en cualquier As del Turn el rival está obligado a foldear",
        "Porque la BB no puede tener nunca una Jota",
        "Porque el agresor concentra todos los AA, AK, AQ y AJ mientras el defensor rara vez tiene esos Ases fuertes",
        "Porque el A♦ bloquea todas las parejas bajas"
      ],
      "correctIndex": 2,
      "explanation": "El agresor preflop domina los Ases altos (AA, AK, AQ, AJ) que el defensor habría 3-beteado o no tiene con la misma densidad, dando enorme fold equity al 2.º barril."
    },
    {
      "type": "choice",
      "position": "ADAPTACIÓN TEXTURA · TURN",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "8s",
        "7s",
        "3d",
        "5s"
      ],
      "question": "Abriste CO y el Flop 8♠ 7♠ 3♦ recibe el Turn 5♠ contra BB. ¿Qué error cometes si disparas 2.º barril automático aquí?",
      "options": [
        "Te quedas sin proyectos para el River",
        "Atacas un Turn que beneficia las dobles, escaleras y colores del defensor en vez de frenar y proteger tu Check",
        "Pierdes valor contra parejas de Ases del rival",
        "No das suficientes Pot Odds a la BB"
      ],
      "correctIndex": 1,
      "explanation": "Cuando el Turn completa color y escaleras bajas favorables al rango de la BB, continuar barrileando a ciegas quema fichas contra un rango muy fortalecido."
    }
  ],
  "23.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO TURN · PASO 1",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Kc",
        "Tc"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "4s",
        "2h"
      ],
      "question": "Según el protocolo de decisión en 3 pasos al revelarse el Turn, ¿qué es lo primero que haces?",
      "options": [
        "Clasificar la 4.ª carta: Blank, Scare Card favorable a tu rango o carta que completa proyectos del rival",
        "Decidir si vas a enseñar tu farol",
        "Contar los combos exactos de póker",
        "Elegir inmediatamente entre 33% y 50% Pot"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 del protocolo del Turn consiste en leer y clasificar la 4.ª carta: ladrillo, overcard favorable al agresor o carta completadora para el defensor."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO TURN · PASO 2",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Jd",
        "7s",
        "3c",
        "2d"
      ],
      "question": "En el Paso 2 del protocolo del Turn, ¿qué evalúas para decidir entre 75%–Overbet o Check-Back?",
      "options": [
        "Siempre haces Check-Back en Turn para ahorrar varianza",
        "Siempre haces Overbet cuando tienes una pareja media",
        "Solo miras las cartas del Flop ignorando el Turn",
        "Evalúas los techos de rango: si el rival está capeado atacas polarizado (75%–Overbet); si tienes mano media controlas el bote"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 2 contrasta techos de rango: polarizas a 75%–130% cuando tienes ventaja de nuts ante un rango capeado, y pasas tus manos de valor medio."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO TURN · PASO 3",
      "pot": "BOTE: 14bb",
      "villain": "BB pagó Flop y pasa Turn",
      "heroCards": [
        "Th",
        "9h"
      ],
      "boardCards": [
        "Kc",
        "7h",
        "2d",
        "3s"
      ],
      "question": "En el Paso 3 del protocolo del Turn, ¿cómo filtras tus manos sin pareja hecha?",
      "options": [
        "Haces mini-bet de 20% con todas ellas",
        "Apuestas absolutamente todas tus manos sin pareja para no rendirte",
        "Apuestas semifaroles vivos con outs/blockers y rindes el aire muerto sin equidad",
        "Pasas tus proyectos de color y apuestas solo cartas desconectadas"
      ],
      "correctIndex": 2,
      "explanation": "El Paso 3 separa semifaroles vivos (con outs y blockers) del aire muerto sin equidad, que debe rendirse en el Turn."
    },
    {
      "type": "choice",
      "position": "PROYECCIÓN AL RIVER",
      "pot": "BOTE: 16bb",
      "villain": "Stack efectivo 64bb · Turn",
      "heroCards": [
        "Kh",
        "Kd"
      ],
      "boardCards": [
        "Kc",
        "9s",
        "4d",
        "2c"
      ],
      "question": "Antes de confirmar tu sizing en el Turn, ¿qué debes proyectar respecto al River?",
      "options": [
        "Que el bote quede lo más pequeño posible con tus sets",
        "Dejar un SPR limpio para empujar el River por valor y saber qué cartas completarían tu farol",
        "Evitar llegar al River con más de 10bb en el bote",
        "Planificar un Check-Fold en cualquier River"
      ],
      "correctIndex": 1,
      "explanation": "Proyectar el River antes de apostar el Turn garantiza un SPR limpio para apostar por valor todo el stack y claridad sobre qué cartas mejoran tus semifaroles."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS UNIDAD 23",
      "pot": "BOTE: 16bb",
      "villain": "Decisiones de 4.ª calle",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [
        "Js",
        "8d",
        "3c",
        "2s"
      ],
      "question": "Según la síntesis maestra de la Unidad 23, ¿qué separa a un jugador de C-Bet automática de uno que gana botes de stack completo?",
      "options": [
        "Combinar lectura de Scare Cards, 2.º barril respaldado por equidad, Overbets contra rangos capeados y control de bote en cartas adversas",
        "Hacer Check-Raise en el 50% de los Turns",
        "Jugar únicamente parejas altas desde UTG",
        "Apostar 33% Pot en todas las calles sin cambiar de tamaño"
      ],
      "correctIndex": 0,
      "explanation": "Dominar el Turn integra leer la 4.ª carta, elegir faroles con equidad, usar Overbets ante rangos capeados y controlar el bote cuando el Turn es adverso."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · CONTROL TURN",
      "pot": "BOTE: 14bb",
      "villain": "Turn peligroso",
      "heroCards": [
        "Qc",
        "Jd"
      ],
      "boardCards": [
        "Qd",
        "9s",
        "8s",
        "Ts"
      ],
      "question": "¿Cuál es el objetivo principal del control de bote inteligente con manos medias en un Turn peligroso como Q♦ 9♠ 8♠ → T♠?",
      "options": [
        "Preparar una Overbet de 150% en el River",
        "Ganar el bote automáticamente en el Turn",
        "Forzar al rival a foldear su color hecho",
        "Evitar inflar botes con manos medias vulnerables y llegar al showdown sin regalar cajas"
      ],
      "correctIndex": 3,
      "explanation": "En turns muy peligrosos que completan colores y escaleras, el control de bote evita inflar el pozo con manos medias y te permite llegar al showdown sin regalar cajas."
    }
  ],
  "24.1": [
    {
      "type": "slider",
      "position": "REGLA DE ORO · RIVER",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "5s",
        "3c",
        "2h"
      ],
      "question": "Según la regla de oro del Thin Value en el River (descontando riesgo de raise), ¿qué % mínimo de veces debes ganar cuando el rival te paga para que apostar sea rentable?",
      "correctPercent": 50,
      "tolerance": 3,
      "explanation": "Para que una apuesta de Thin Value sea +EV debes ganar más del 50% de las veces cuando el rival te paga (superando >50% de su rango de call)."
    },
    {
      "type": "choice",
      "position": "MATEMÁTICA THIN VALUE",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "6c",
        "3h",
        "2s"
      ],
      "question": "Si apuestas por valor en el River pero solo ganas el 40% de las veces cuando el rival te paga, ¿qué sucede en promedio?",
      "options": [
        "Tu apuesta se convierte automáticamente en un farol rentable",
        "Ganas fichas porque el bote ya tiene dinero muerto",
        "Pierdes fichas en promedio porque filtras sus manos peores y te pagan demasiadas mejores",
        "Es exactamente breakeven mientras apuestes 50% Pot"
      ],
      "correctIndex": 2,
      "explanation": "En el River no quedan cartas por salir: si al apostar solo ganas el 40% cuando te pagan, tu apuesta pierde dinero frente a hacer Check-Back."
    },
    {
      "type": "choice",
      "position": "PROCESO THIN VALUE · RIVER",
      "pot": "BOTE: 22bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "Qs",
        "8c",
        "4d",
        "2h",
        "6s"
      ],
      "question": "¿Qué secuencia exacta te permite validar una apuesta de Thin Value en el River?",
      "options": [
        "Apostar primero y comprobar si te suben",
        "Listar combos peores que pagan, listar combos mejores que jugaron pasivo y apostar solo si los peores superan a los mejores (>50%)",
        "Apostar únicamente si tienes al menos doble pareja",
        "Pasar siempre que haya una carta más alta que un 10"
      ],
      "correctIndex": 1,
      "explanation": "El cálculo de Thin Value compara combos peores que pagan contra combos mejores en el rango pasivo rival; si los peores son mayoría (>50%), apuestas."
    },
    {
      "type": "choice",
      "position": "BLUFF CON NUT BLOCKER",
      "pot": "BOTE: 26bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4d",
        "2s",
        "7c"
      ],
      "question": "Llegas al River en K♠ 9♠ 4♦ 2♠ 7♣ con A♠ T♦ (sin pareja). ¿Por qué es el candidato #1 para un farol grande?",
      "options": [
        "Porque tienes 0% de showdown value y A♠ bloquea todos los combos de Nut Flush del rival",
        "Porque en boards con tres picas siempre debes farolear cualquier mano",
        "Porque K♠ 9♠ impide que el rival tenga una pareja",
        "Porque T♦ puede ganar al showdown contra parejas bajas"
      ],
      "correctIndex": 0,
      "explanation": "Sin valor de showdown y sosteniendo el A♠ (nut blocker del color de picas), reduces drásticamente el rango de call más fuerte del oponente."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN VALUE · RIVER",
      "pot": "BOTE: 20bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Jh",
        "Tc"
      ],
      "boardCards": [
        "Kd",
        "Js",
        "6c",
        "3h",
        "2d"
      ],
      "question": "¿Por qué es generalmente un error convertir una segunda pareja (como J♥ T♣ en K♦ J♠ 6♣ 3♥ 2♦) en farol en el River?",
      "options": [
        "Porque el rival nunca foldea un Rey en el River",
        "Porque segunda pareja siempre debe hacer Overbet por valor",
        "Porque en el River solo se puede farolear con parejas de mano",
        "Porque pierdes el EV que ya tenías ganando al showdown contra los proyectos fallidos del rival"
      ],
      "correctIndex": 3,
      "explanation": "Convertir manos con valor de showdown medio en farol quema la equidad que ya ganaba gratis al showdown frente a los proyectos fallidos rivales."
    },
    {
      "type": "choice",
      "position": "SELECCIÓN DE BLUFFS · RIVER",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Qc",
        "5c"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s",
        "2h",
        "8d"
      ],
      "question": "¿Desde qué zona de tu rango debes seleccionar tus faroles en el River?",
      "options": [
        "Únicamente manos con As alto que vencen a otros faroles",
        "Desde tus segundas parejas más fuertes",
        "Desde la parte más baja de tu rango (manos con 0% de posibilidad de ganar al showdown) priorizando blockers ofensivos",
        "Cualquier mano que haya fallado un proyecto sin importar su valor al showdown"
      ],
      "correctIndex": 2,
      "explanation": "Nunca farolees solo porque fallaste un draw: elige tus bluffs desde el fondo de tu rango (0% showdown value) y prioriza cartas que bloqueen las manos fuertes del rival."
    }
  ],
  "24.2": [
    {
      "type": "choice",
      "position": "BTN IP vs BB · THIN VALUE",
      "pot": "BOTE: 20bb",
      "villain": "BB pasó Turn y River",
      "heroCards": [
        "Ks",
        "Jd"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "4s",
        "2h",
        "6c"
      ],
      "question": "En K♣ 8♦ 4♠ 2♥ 6♣ IP tienes K♠ J♦ tras dos checks de la BB. ¿Por qué apostar ~50% Pot es muy superior a pasar?",
      "options": [
        "Porque en el River nunca se debe hacer Check-Back IP",
        "Porque su rango está capeado y te pagará con decenas de combos peores (K-T, K-9, 99); pasar regala 5bb–10bb",
        "Porque K♠ J♦ necesita farolear para expulsar a K-Q",
        "Porque el rival seguramente tiene un set escondido"
      ],
      "correctIndex": 1,
      "explanation": "Cerrar la acción IP ante un rango capeado que pasó dos veces es oro puro para Thin Value: apostar ~50% extrae fichas de K-T, K-9 y parejas medias."
    },
    {
      "type": "choice",
      "position": "SIZING THIN VALUE IP",
      "pot": "BOTE: 22bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Ac",
        "9d"
      ],
      "boardCards": [
        "As",
        "7c",
        "4d",
        "2s",
        "5h"
      ],
      "question": "Al extraer Thin Value IP en el River con top pair de kicker medio o segunda pareja fuerte, ¿qué sizing y plan ante Raise se recomienda?",
      "options": [
        "Entre 33% y 60% del bote, con un fold sencillo si un perfil estándar te sube",
        "Apostar 10% Pot y 3-betear si el rival sube",
        "Check-Back siempre para evitar enfrentar un Check-Raise",
        "Overbet de 150% Pot y pagar siempre si te suben"
      ],
      "correctIndex": 0,
      "explanation": "Un sizing de 33%–60% Pot maximiza los calls de parejas peores y te permite un fold disciplinado si un perfil estándar responde con un Check-Raise."
    },
    {
      "type": "choice",
      "position": "BB OOP · BLOCK BET",
      "pot": "BOTE: 22bb",
      "villain": "BTN IP puede apostar grande",
      "heroCards": [
        "Ad",
        "Tc"
      ],
      "boardCards": [
        "As",
        "9c",
        "5d",
        "2s",
        "4h"
      ],
      "question": "Hablas primero OOP en el River con valor medio-fino (A♦ T♣). ¿Qué doble objetivo cumple una Block Bet del 20%–30% Pot?",
      "options": [
        "Obligar al rival IP a pasar el 100% de las veces",
        "Esconder que tienes un As para ir al showdown gratis",
        "Expulsar a manos mejores y construir un bote all-in",
        "Fijar tu propio precio, extraer valor de parejas aún más débiles y evitar enfrentar una apuesta de 80%–120% si pasas"
      ],
      "correctIndex": 3,
      "explanation": "La Block Bet OOP (20%–30% Pot) fija el precio del River: cobra de manos peores que pasarían detrás y te ahorra enfrentar una apuesta gigante IP."
    },
    {
      "type": "choice",
      "position": "PROTECCIÓN BLOCK BET OOP",
      "pot": "BOTE: 24bb",
      "villain": "Rival IP agresivo al Raise",
      "heroCards": [
        "5h",
        "5c"
      ],
      "boardCards": [
        "As",
        "9c",
        "5d",
        "2s",
        "4h"
      ],
      "question": "¿Cómo proteges tu rango de Block Bet (25% Pot) OOP para evitar que rivales competentes te suban automáticamente?",
      "options": [
        "Apostando 25% únicamente cuando tienes valor débil",
        "Eliminando por completo las Block Bets de tu estrategia",
        "Mezclando en ese mismo tamaño un pequeño porcentaje de monstruos (para hacer Bet/3-Bet) y algunos faroles baratos",
        "Pagando el 100% de sus subidas con tus parejas medias"
      ],
      "correctIndex": 2,
      "explanation": "Incluir un pequeño porcentaje de manos nut (para Bet/3-Bet) y algunos faroles baratos en tu 25% Pot castiga a quienes intenten explotar tus Block Bets."
    },
    {
      "type": "choice",
      "position": "DISCIPLINA ANTE RAISE · OOP",
      "pot": "BOTE: 24bb",
      "villain": "Rival estándar sube tu Block Bet",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "4c",
        "2h",
        "7s"
      ],
      "question": "Hiciste una Block Bet de 25% Pot OOP con valor fino puro (Q♦ J♣) y un rival estándar te sube en el River. ¿Cuál es la respuesta correcta?",
      "options": [
        "Resubir all-in para proteger tu Dama",
        "Foldear con disciplina habiendo perdido el mínimo posible",
        "Pagar solo si el rival apostó muy rápido",
        "Pagar porque ya invertiste 25% del bote"
      ],
      "correctIndex": 1,
      "explanation": "Con tus manos de valor fino puro, el beneficio de la Block Bet es precisamente poder foldear ante un Raise de un perfil estándar perdiendo el mínimo."
    },
    {
      "type": "choice",
      "position": "LECTURA RANGO CAPEADO",
      "pot": "BOTE: 20bb",
      "villain": "OOP pagó Turn y pasa River",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [
        "Ac",
        "8h",
        "5c",
        "2d",
        "4s"
      ],
      "question": "¿Por qué el rango de un rival OOP que pagó antes y pasa en el River suele ser tan vulnerable al Thin Value IP?",
      "options": [
        "Porque rara vez esconde monstruos (que habrían apostado o subido antes) y está lleno de parejas medias buscando showdown barato",
        "Porque todos sus proyectos se completaron en el River",
        "Porque está obligado a pagar cualquier apuesta de 100% Pot",
        "Porque OOP nunca se puede ligar doble pareja"
      ],
      "correctIndex": 0,
      "explanation": "Cuando OOP juega Check-Call y vuelve a pasar el River, sus monstruos casi siempre habrían salido antes; su rango se concentra en parejas medias listas para pagar apuestas medianas."
    }
  ],
  "24.3": [
    {
      "type": "choice",
      "position": "BLUFF-CATCH · MALOS BLOCKERS",
      "pot": "BOTE: 30bb",
      "villain": "Villano apuesta 75% Pot",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Qs",
        "8h",
        "5h",
        "2c",
        "Kd"
      ],
      "question": "En Q♠ 8♥ 5♥ 2♣ K♦ falló el proyecto de color de corazones. ¿Por qué Q♥ J♥ es un pésimo Bluff-Catcher aquí?",
      "options": [
        "Porque bloquea demasiados tríos de Reyes",
        "Porque en el River nunca debes pagar con segunda pareja",
        "Porque Q♥ J♥ no tiene pareja en esta mesa",
        "Porque tienes los dos corazones que el rival necesitaría tener para estar faroleando un flush fallido"
      ],
      "correctIndex": 3,
      "explanation": "Pagar con Q♥ J♥ bloquea exactamente los combos de corazones fallidos con los que el rival estaría faroleando, aumentando la proporción de valor en su rango."
    },
    {
      "type": "choice",
      "position": "BLUFF-CATCH · BUENOS UNBLOCKERS",
      "pot": "BOTE: 30bb",
      "villain": "Villano apuesta 75% Pot",
      "heroCards": [
        "Ks",
        "Ts"
      ],
      "boardCards": [
        "Qs",
        "8h",
        "5h",
        "2c",
        "Kd"
      ],
      "question": "En el mismo board Q♠ 8♥ 5♥ 2♣ K♦, ¿por qué K♠ T♠ o Q♣ T♣ son Bluff-Catchers muy superiores a Q♥ J♥?",
      "options": [
        "Porque bloquean todos los proyectos de color fallidos",
        "Porque tienen más outs para mejorar en la siguiente calle",
        "Porque no contienen corazones (desbloquean sus faroles fallidos) y bloquean dobles de valor como K-Q o Q-T",
        "Porque las picas siempre ganan a los corazones"
      ],
      "correctIndex": 2,
      "explanation": "Un gran Bluff-Catcher desbloquea los proyectos fallidos (sin corazones) y simultáneamente bloquea combos de valor fuerte del rival (dobles K-Q / Q-T)."
    },
    {
      "type": "choice",
      "position": "FUGA · MIEDO A VALORAR",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Ad",
        "8c",
        "5s",
        "3d",
        "2c"
      ],
      "question": "Según la lección 24.3, ¿cuánto reduce aproximadamente tu winrate pasar sistemáticamente por miedo a que te suban (renunciar al Thin Value)?",
      "options": [
        "Apenas 0.1 bb/100, es irrelevante",
        "Entre 2 y 4 bb/100 a lo largo de miles de manos",
        "Más de 30 bb/100 en una sola sesión",
        "No reduce el winrate porque evita la varianza"
      ],
      "correctIndex": 1,
      "explanation": "Dejar de extraer Thin Value por miedo a un Raise ocasional cuesta entre 2 y 4 bb/100, la diferencia entre ser breakeven y un ganador sólido."
    },
    {
      "type": "slider",
      "position": "POT ODDS · BLUFF-CATCH",
      "pot": "BOTE: 20bb",
      "villain": "Villano apuesta 15bb (75% Pot)",
      "heroCards": [
        "Kd",
        "Jc"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "6s",
        "3c",
        "2d"
      ],
      "question": "Enfrentas una apuesta del 75% del bote en el River (15bb en bote de 20bb). ¿Qué % mínimo de faroles necesita tener el rival para que tu Bluff-Catch sea rentable?",
      "correctPercent": 30,
      "tolerance": 3,
      "explanation": "Pot Odds ante 75% Pot = 15 ÷ (20 + 15 + 15) = 15 ÷ 50 = 30%. Ante 50% Pot necesitas >25% y ante 100% Pot >33%."
    },
    {
      "type": "choice",
      "position": "BLUFF-CATCH LIMPIO",
      "pot": "BOTE: 28bb",
      "villain": "Villano apuesta 75% Pot",
      "heroCards": [
        "Kd",
        "Jc"
      ],
      "boardCards": [
        "Kh",
        "9h",
        "6s",
        "3c",
        "2d"
      ],
      "question": "En K♥ 9♥ 6♠ 3♣ 2♦ fallaron los colores de corazones y escaleras T-8 / 8-7. ¿Por qué K♦ J♣ es un Bluff-Catcher sobresaliente?",
      "options": [
        "Porque no tiene corazones ni 7/8/T, dejando intactos todos los faroles fallidos del agresor",
        "Porque vence a todas las dobles parejas posibles",
        "Porque el Rey de diamantes completa un backdoor",
        "Porque bloquea todas las escaleras fallidas del rival"
      ],
      "correctIndex": 0,
      "explanation": "K♦ J♣ no bloquea ninguno de los proyectos fallidos obvios (ni ♥ ni 7, 8, T), maximizando la cantidad de faroles presentes en el rango rival."
    },
    {
      "type": "choice",
      "position": "EQUIVALENCIA DE BLUFF-CATCHERS",
      "pot": "BOTE: 30bb",
      "villain": "Rango polarizado apuesta 100% Pot",
      "heroCards": [
        "Qc",
        "Tc"
      ],
      "boardCards": [
        "Qh",
        "9h",
        "4s",
        "2d",
        "Kc"
      ],
      "question": "Contra un rango estrictamente polarizado en el River, ¿por qué todas tus parejas medias tienen el mismo valor relativo de mano?",
      "options": [
        "Porque las Pot Odds cambian según la pareja que tengas",
        "Porque en el River la fuerza de la pareja nunca importa",
        "Porque todas vencen a las dobles parejas del agresor",
        "Porque solo vencen a los faroles y pierden contra todo el valor; el desempate real lo deciden los Blockers y Unblockers"
      ],
      "correctIndex": 3,
      "explanation": "Frente a un rango polarizado (nuts o aire), cualquier pareja media vence exactamente a los mismos faroles y pierde contra el mismo valor; por eso los blockers/unblockers son decisivos."
    }
  ],
  "24.4": [
    {
      "type": "choice",
      "position": "BRICK RIVER · RUNOUT",
      "pot": "BOTE: 28bb",
      "villain": "Agresor apuesta 75% Pot",
      "heroCards": [
        "Jc",
        "9d"
      ],
      "boardCards": [
        "Js",
        "Ts",
        "6d",
        "2c",
        "3h"
      ],
      "question": "En un 'Brick River' como J♠ T♠ 6♦ 2♣ 3♥ (donde fallaron picas, Q-9, 9-8 y K-Q), ¿cómo se ajusta el valor de tus Bluff-Catchers limpios?",
      "options": [
        "Debes resubir de farol con tu Jota",
        "Disminuye porque el rival nunca tiene faroles en boards coordinados",
        "Aumenta su frecuencia de Call porque el agresor llega con sobreabundancia de faroles naturales fallidos",
        "Debes foldear siempre porque 3♥ completa escaleras ocultas"
      ],
      "correctIndex": 2,
      "explanation": "Cuando fallan todos los proyectos naturales del Flop (Brick River), el rango agresor llega cargado de faroles y tus Bluff-Catchers con buenos unblockers ganan frecuencia de Call."
    },
    {
      "type": "choice",
      "position": "FRONT-DOOR COMPLETADO",
      "pot": "BOTE: 28bb",
      "villain": "Agresor apuesta 80% Pot",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [
        "Ad",
        "9d",
        "4c",
        "2s",
        "7d"
      ],
      "question": "Cae el 7♦ en A♦ 9♦ 4♣ 2♠ completando el proyecto principal de color del Flop ('Front-door Flush'). ¿Cómo ajustas tus Bluff-Catchers?",
      "options": [
        "Pagas más amplio porque el rival tiene más faroles ahora",
        "Sé mucho más selectivo pagando, porque los proyectos principales del Flop ahora son valor y quedan menos faroles",
        "Haces Call automático con cualquier As sin importar blockers",
        "Conviertes tu As en farol subiendo al triple"
      ],
      "correctIndex": 1,
      "explanation": "Cuando se completa el proyecto principal del Flop, gran parte de los semifaroles del agresor pasan a ser manos de valor, reduciendo su densidad de faroles en el River."
    },
    {
      "type": "choice",
      "position": "EXPLOTACIÓN · RAISE RIVER",
      "pot": "BOTE: 36bb",
      "villain": "Rival estándar sube tu apuesta en River",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "5s",
        "2h",
        "9c"
      ],
      "question": "En el pool medio/bajo (salvo lectura específica de maníaco), ¿qué debes hacer ante un Raise en el River cuando tienes un Bluff-Catcher o Top Pair?",
      "options": [
        "Foldear el 95% de tus bluff-catchers/top pairs, ya que los Raises en River están masivamente desequilibrados hacia valor (nuts)",
        "Resubir all-in para representar un set",
        "Pagar exactamente el 50% de las veces al azar",
        "Pagar siempre para no ser explotado por GTO"
      ],
      "correctIndex": 0,
      "explanation": "El jugador promedio casi nunca convierte manos en bluff-raise en el River; foldear top pairs ante un Raise en la quinta calle ahorra decenas de ciegas."
    },
    {
      "type": "choice",
      "position": "SIZING TELL · RECREACIONAL",
      "pot": "BOTE: 20bb",
      "villain": "Recreacional apuesta 3bb (15% Pot)",
      "heroCards": [
        "Kc",
        "9c"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "5h",
        "2d",
        "7c"
      ],
      "question": "Un jugador recreacional hace una apuesta diminuta (15%–20% Pot) en el River. ¿Qué suele indicar este Sizing Tell y cómo lo explotas?",
      "options": [
        "Siempre representa las nuts absolutas y debes foldear dobles parejas",
        "Debes igualar siempre pero nunca subir por valor",
        "Siempre es un farol total y debes pagar solo con carta alta",
        "Suele ser valor débil o miedo: sube por valor con dobles+ o paga con manos que superen sus pares flojos"
      ],
      "correctIndex": 3,
      "explanation": "Las apuestas diminutas de recreacionales en River suelen reflejar valor débil o miedo; explótalas subiendo por valor con dobles+ o pagando con pares que los superen."
    },
    {
      "type": "choice",
      "position": "LÍNEA CHECK-CHECK-BET",
      "pot": "BOTE: 14bb",
      "villain": "Villano apuesta tras Check-Check en Turn",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Ks",
        "Tc",
        "5d",
        "2c",
        "6h"
      ],
      "question": "Ante una línea Check-Check en el Turn seguida de apuesta rival en el River, ¿qué tendencia del perfil debes identificar?",
      "options": [
        "Si hizo 3-Bet en la mano anterior",
        "Solo cuántos combos de escalera real existen",
        "Si el perfil apuñala botes huérfanos por sistema o solo apuesta cuando conectó el River",
        "Si el rival prefiere jugar torneos o cash"
      ],
      "correctIndex": 2,
      "explanation": "En botes huérfanos tras Check-Check en Turn, distinguir entre perfiles que apuñalan por sistema y perfiles honestos que solo apuestan si conectaron define tu frecuencia de Call."
    },
    {
      "type": "choice",
      "position": "OVERBET DE RECREACIONAL",
      "pot": "BOTE: 24bb",
      "villain": "Recreacional estándar apuesta 36bb (150% Pot)",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "4d",
        "2s",
        "9h"
      ],
      "question": "Un recreacional estándar (no hiperagresivo) lanza una Overbet repentina de 150% Pot en el River. ¿Qué lectura de Sizing Tell es la más prudente?",
      "options": [
        "Es casi siempre un farol desesperado y debes pagar con cualquier pareja",
        "Suele delatar un monstruo/nuts desequilibrado; evita hero calls marginales",
        "Significa que tiene exactamente top pair kicker bajo",
        "Debes resubir de farol porque no puede tener valor"
      ],
      "correctIndex": 1,
      "explanation": "Las Overbets repentinas de recreacionales estándar suelen estar muy sesgadas hacia monstruos (salvo perfiles hiperagresivos con faroles desesperados), exigiendo máxima cautela."
    }
  ],
  "24.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO RIVER · PASO 1",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "Ah",
        "9c",
        "5d",
        "3s",
        "2c"
      ],
      "question": "Según el Paso 1 del protocolo en 3 pasos para el River, ¿cómo clasificas tu mano?",
      "options": [
        ">50% vs rango de call → Thin Value; 0% showdown + buenos blockers → Bluff; pareja media → Check/Bluff-Catch",
        "Solo divides entre all-in y fold",
        "Clasificas según la posición que tuviste en la mano anterior",
        "Apuestas todo si tienes pareja y pasas todo si no la tienes"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 separa con bisturí tu mano en Thin Value (>50% al call), Showdown medio (Check/Bluff-Catch) o candidato a Bluff (0% showdown + blockers)."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO RIVER · PASO 2",
      "pot": "BOTE: 24bb",
      "villain": "Decisión de tamaño en River",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Kc",
        "7s",
        "4h",
        "2d",
        "9c"
      ],
      "question": "¿Qué defines en el Paso 2 del protocolo de River (Precio exacto y arma)?",
      "options": [
        "Siempre apuestas 33% Pot sin importar si estás IP u OOP",
        "Ignoras los Pot Odds y decides solo por intuición",
        "Solo usas Block Bets cuando estás en posición",
        "Calculas Pot Odds si enfrentas apuesta, o eliges Block 25% OOP, Medio 50%–66% IP, o Polar 100%+ según tu rango"
      ],
      "correctIndex": 3,
      "explanation": "El Paso 2 fija el precio exacto: calcular Pot Odds al defender, o elegir Block 25% OOP, 50%–66% para Thin Value IP o 100%+ para rangos polarizados."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO RIVER · PASO 3",
      "pot": "BOTE: 28bb",
      "villain": "Villano apuesta 75% Pot",
      "heroCards": [
        "Qh",
        "Tc"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "4s",
        "2c",
        "6h"
      ],
      "question": "En el Paso 3 del protocolo de River (Filtro de Blockers), ¿cuál es la regla opuesta entre farolear y hacer Bluff-Catch?",
      "options": [
        "Los blockers solo se aplican en el Flop y no en el River",
        "Desbloqueas las nuts para farolear y bloqueas los proyectos fallidos para pagar",
        "Bloqueas las nuts rivales para farolear; desbloqueas los proyectos fallidos para hacer Bluff-Catch",
        "Bloqueas los proyectos fallidos tanto para farolear como para pagar"
      ],
      "correctIndex": 2,
      "explanation": "Al farolear quieres bloquear el valor fuerte (nuts) que te pagaría; al hacer Bluff-Catch quieres desbloquear los proyectos fallidos con los que el rival farolea."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS UNIDAD 24",
      "pot": "BOTE: 26bb",
      "villain": "Ataque vs Defensa en River",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4s",
        "2s",
        "7c"
      ],
      "question": "¿Qué resume mejor el equilibrio entre ataque y defensa en la síntesis maestra del River?",
      "options": [
        "Atacar consiste en farolear siempre; defender consiste en pagar siempre",
        "Atacar extrae Thin Value (>50%) y presiona con nut blockers; defender compara Pot Odds vs frecuencia real de farol y prioriza unblockers",
        "Atacar usa siempre Overbets y defender usa siempre Check-Raise",
        "Tanto atacar como defender dependen exclusivamente de la suerte del River"
      ],
      "correctIndex": 1,
      "explanation": "El dominio del River une ataque (Thin Value >50% + Bluffs con nut blockers) y defensa disciplinada (Pot Odds + unblockers de proyectos fallidos)."
    },
    {
      "type": "choice",
      "position": "DECISIÓN OOP · RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Rival IP competente",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Js",
        "8c",
        "4h",
        "2s",
        "6d"
      ],
      "question": "Estás OOP en el River con valor medio-fino (J♦ T♦) frente a un rival IP competente. ¿Por qué la Block Bet de 25% supera a pasar?",
      "options": [
        "Porque te protege de enfrentar una apuesta del 80%+ y extrae valor de parejas más débiles del rival",
        "Porque garantiza que nunca te suban en el River",
        "Porque convierte tu Jota en la mejor mano posible",
        "Porque impide que el rival vea tus cartas al showdown"
      ],
      "correctIndex": 0,
      "explanation": "Frente a rivales IP competentes que presionarán fuerte si pasas, la Block Bet de 25% fija un precio cómodo y cobra valor fino de manos peores."
    },
    {
      "type": "choice",
      "position": "IMPACTO DEL RIVER EN EV",
      "pot": "BOTE: 40bb",
      "villain": "Quinta calle · Bote grande",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Kh",
        "9s",
        "5c",
        "2d",
        "3s"
      ],
      "question": "¿Por qué las decisiones marginales del River son la mayor diferencia entre un jugador breakeven y un ganador sólido?",
      "options": [
        "Porque las cartas del River valen el doble que las del Flop",
        "Porque en el River no existen los Pot Odds",
        "Porque el River se juega en el 100% de las manos repartidas",
        "Porque es la calle con los botes más grandes de la sesión y cada ajuste de Thin Value, Bluff y Bluff-Catch mueve decenas de ciegas"
      ],
      "correctIndex": 3,
      "explanation": "Al ser los botes más grandes de toda la sesión, exprimir Thin Value, evitar malos Bluff-Catches y elegir bluffs con blockers genera un impacto enorme en tu winrate."
    }
  ],
  "25.1": [
    {
      "type": "choice",
      "position": "COMBINATORIA · REMOCIÓN",
      "pot": "BOTE: 10bb",
      "villain": "Flop con una Dama",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c"
      ],
      "question": "Hay una Q♠ en el Flop y tú sostienes Q♥ J♥. Por efecto de Card Removal, ¿cuántos combos de QQ le quedan posibles al rival?",
      "options": [
        "6 combos",
        "3 combos",
        "1 único combo",
        "4 combos"
      ],
      "correctIndex": 2,
      "explanation": "Una pareja empieza con 6 combos; con una Q en la mesa baja a 3 combos (set), y si además tú tienes otra Q, solo quedan 2 Damas en la baraja → 1 único combo de QQ."
    },
    {
      "type": "choice",
      "position": "BASES 16 / 12 / 6 / 4",
      "pot": "BOTE: 6bb",
      "villain": "Preflop · Combinatoria",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [],
      "question": "¿Por qué pensar en rangos sin contar combinaciones distorsiona las probabilidades reales en la mesa?",
      "options": [
        "Porque todas las manos tienen exactamente los mismos combos preflop",
        "Porque una mano no pareada (16 combos: 12o + 4s) ocurre cuatro veces más que una suited concreta (4) y casi tres veces más que una pareja (6)",
        "Porque las parejas de mano tienen 16 combos y las no pareadas solo 6",
        "Porque el Card Removal solo afecta al River"
      ],
      "correctIndex": 1,
      "explanation": "Unas manos son mucho más frecuentes que otras: 16 combos no pareados (12 offsuit + 4 suited) frente a 6 combos de pareja y 4 de una mano suited concreta."
    },
    {
      "type": "choice",
      "position": "PRINCIPIO DE INDIFERENCIA",
      "pot": "BOTE: 24bb",
      "villain": "River · Equilibrio GTO",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "5h",
        "2d",
        "7s"
      ],
      "question": "¿Qué establece el Principio de Indiferencia en una estrategia GTO en el River?",
      "options": [
        "Que el agresor equilibra valor y farol para que el Bluff-Catcher del defensor tenga exactamente EV Call = EV Fold = 0",
        "Que el defensor nunca debe mirar las cartas de la mesa",
        "Que todas las apuestas en el River deben ser de 50% Pot",
        "Que el agresor siempre debe ganar el 100% de los botes"
      ],
      "correctIndex": 0,
      "explanation": "En equilibrio GTO, la proporción exacta de valor y faroles hace al Bluff-Catcher del defensor completamente indiferente entre pagar o foldear (EV = 0)."
    },
    {
      "type": "choice",
      "position": "RATIO GTO · 50% POT",
      "pot": "BOTE: 20bb",
      "villain": "River · Apuesta 50% Pot",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Ac",
        "8s",
        "4d",
        "2h",
        "6c"
      ],
      "question": "Si apuestas 50% del bote en el River (ofreciendo 25% de Pot Odds al rival), ¿qué ratio GTO de Valor:Farol corresponde?",
      "options": [
        "Ratio 3:2 (40% faroles)",
        "Ratio 1:1 (50% faroles)",
        "Ratio 2:1 (33% faroles)",
        "Ratio 3:1 (por cada 9 combos de valor incluyes 3 combos de farol = 25% bluffs)"
      ],
      "correctIndex": 3,
      "explanation": "Al apostar 50% Pot ofreces 25% Pot Odds: tu rango óptimo contiene 25% de faroles y 75% de valor, es decir, un ratio de 3:1."
    },
    {
      "type": "choice",
      "position": "RATIO GTO · OVERBET 200%",
      "pot": "BOTE: 20bb",
      "villain": "River · Overbet 200% Pot",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Kc",
        "9s",
        "4d",
        "2h",
        "As"
      ],
      "question": "Si haces una Overbet de 200% del bote en el River (ofreciendo 40% de Pot Odds), ¿qué ratio GTO Valor:Farol permite la matemática?",
      "options": [
        "Ratio 4:1 (20% bluffs)",
        "Ratio 1:2 (67% bluffs)",
        "Ratio 3:2 (por cada 9 combos de valor puedes incluir 6 combos de farol = 40% bluffs)",
        "Ratio 3:1 (25% bluffs)"
      ],
      "correctIndex": 2,
      "explanation": "Una Overbet de 200% Pot ofrece 40% de Pot Odds (40 ÷ 100), lo que permite un 40% de faroles frente a 60% de valor (ratio 3:2)."
    },
    {
      "type": "choice",
      "position": "LEY DE POT ODDS Y BLUFFS",
      "pot": "BOTE: 24bb",
      "villain": "River · Teoría GTO",
      "heroCards": [
        "Qs",
        "Js"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "4s",
        "2h",
        "9d"
      ],
      "question": "¿Cuál es la regla exacta que vincula tu sizing en el River con el porcentaje óptimo de faroles en equilibrio GTO?",
      "options": [
        "El % óptimo de faroles es siempre exactamente la mitad de tu sizing",
        "El % óptimo de faroles en tu apuesta es exactamente igual a las Pot Odds que ofreces al rival",
        "A mayor tamaño de apuesta, menor porcentaje de faroles debes incluir",
        "El % de faroles es fijo (33%) para cualquier tamaño de apuesta"
      ],
      "correctIndex": 1,
      "explanation": "Para lograr indiferencia, el porcentaje de faroles en tu rango de apuesta debe coincidir exactamente con las Pot Odds ofrecidas al defensor."
    }
  ],
  "25.2": [
    {
      "type": "choice",
      "position": "CONSTRUCCIÓN IP · COMBOS",
      "pot": "BOTE: 24bb",
      "villain": "BB pasa en River · Apuestas 100% Pot",
      "heroCards": [
        "Ac",
        "5c"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s",
        "2h",
        "Jc"
      ],
      "question": "En el River IP decides apostar 100% del bote (Ratio GTO 2:1) y cuentas exactamente 14 combos de valor (sets, dobles y TPTK). ¿Cuántos combos de farol debes elegir?",
      "options": [
        "7 combos de farol (los mejores sin showdown con blockers a las nuts), pasando el resto",
        "28 combos de farol para maximizar presión",
        "3 combos de farol solamente",
        "14 combos de farol para igualar el valor"
      ],
      "correctIndex": 0,
      "explanation": "Con ratio 2:1 (100% Pot), 14 combos de valor exigen exactamente la mitad en faroles: 7 combos seleccionados por blockers, rindiendo los sobrantes."
    },
    {
      "type": "choice",
      "position": "ORDEN DE CONSTRUCCIÓN GTO",
      "pot": "BOTE: 24bb",
      "villain": "River IP",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "4c",
        "2s",
        "Jd"
      ],
      "question": "¿Por qué un jugador técnico construye su rango de apuesta en el River contando primero sus combos de valor y no sus faroles?",
      "options": [
        "Porque los combos de valor no se ven afectados por el Card Removal",
        "Porque los faroles siempre se juegan con Check-Back",
        "Porque nunca existen suficientes faroles en el River",
        "Porque el conteo de combos de valor y el ratio del sizing determinan la cuota exacta de faroles permitidos"
      ],
      "correctIndex": 3,
      "explanation": "Primero se cuantifica el valor real disponible y luego se acopla la cuota exacta de faroles según el ratio GTO del tamaño elegido."
    },
    {
      "type": "choice",
      "position": "DEFENSA OOP · CONTEO COMBOS",
      "pot": "BOTE: 30bb",
      "villain": "Agresor apuesta 100% Pot en River",
      "heroCards": [
        "Kh",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "6c",
        "3h",
        "2d"
      ],
      "question": "Estás OOP enfrentando una apuesta de 100% Pot (requieres ≥33% faroles). Cuentas 12 combos creíbles de valor rival y solo 2 combos posibles de farol. ¿Cuál es la decisión matemática?",
      "options": [
        "Pagar el 50% de las veces para cumplir MDF",
        "Pagar porque tienes Top Pair buen kicker",
        "Fold matemático: solo hay 14% de faroles (2 ÷ 14), muy por debajo del 33% requerido",
        "Resubir all-in para castigar su rango polarizado"
      ],
      "correctIndex": 2,
      "explanation": "Con 12 combos de valor y solo 2 de farol (2 ÷ 14 = 14.3% faroles), estás muy lejos del 33% necesario ante 100% Pot: incluso un buen bluff-catcher es Fold matemático."
    },
    {
      "type": "choice",
      "position": "DEFENSA OOP · CALL +EV",
      "pot": "BOTE: 30bb",
      "villain": "Agresor apuesta 100% Pot en River",
      "heroCards": [
        "Kd",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "9h",
        "8h",
        "3c",
        "2d"
      ],
      "question": "Misma apuesta de 100% Pot OOP (requieres ≥33% faroles), pero cuentas 10 combos de valor rival y 8 combos creíbles de faroles fallidos. ¿Qué indica la combinatoria?",
      "options": [
        "Fold porque hay más combos de valor que de farol",
        "Call claramente +EV con tus Bluff-Catchers de mejores unblockers: el rival tiene 44% de faroles (8 ÷ 18), superando el 33%",
        "Solo puedes pagar si tienes doble pareja",
        "Es exactamente breakeven (0 bb)"
      ],
      "correctIndex": 1,
      "explanation": "8 faroles sobre 18 combos totales equivalen a 44.4% de faroles, muy por encima del 33% exigido por 100% Pot; pagar con tus mejores unblockers imprime EV."
    },
    {
      "type": "choice",
      "position": "SELECCIÓN NUT BLOCKER",
      "pot": "BOTE: 24bb",
      "villain": "River IP · 100% Pot",
      "heroCards": [
        "Ac",
        "5c"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s",
        "2h",
        "Jc"
      ],
      "question": "En K♦ 9♣ 4♠ 2♥ J♣ necesitas elegir solo 7 combos de farol para acompañar tus 14 combos de valor. ¿Por qué A♣ 5♣ encabeza tu lista?",
      "options": [
        "Porque no tiene showdown value y contiene el A♣, bloqueando el color máximo de tréboles si se completara o combos fuertes de A-high/nut draws",
        "Porque A♣ 5♣ siempre vence a las parejas de Jotas",
        "Porque es la única mano suited que llega al River",
        "Porque 5♣ bloquea todos los sets de Reyes"
      ],
      "correctIndex": 0,
      "explanation": "Cuando podas tus faroles hasta la cuota exacta (7 combos), seleccionas las manos sin showdown que portan mejores blockers a las manos fuertes de call."
    },
    {
      "type": "slider",
      "position": "CUOTA DE FAROLES · 50% POT",
      "pot": "BOTE: 20bb",
      "villain": "River IP · Apuestas 50% Pot",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "4d",
        "2h",
        "9s"
      ],
      "question": "Apuestas 50% del bote en el River (ratio GTO 3:1) con 12 combos de valor y 4 combos de farol (16 combos totales). ¿Qué % de tu rango de apuesta son faroles?",
      "correctPercent": 25,
      "tolerance": 2,
      "explanation": "4 combos de farol ÷ 16 combos totales = 25%, coincidiendo exactamente con las Pot Odds de 25% que ofrece una apuesta de medio bote."
    }
  ],
  "25.3": [
    {
      "type": "choice",
      "position": "FUGA · SOBRE-FAROLEAR",
      "pot": "BOTE: 24bb",
      "villain": "River con muchos draws fallidos",
      "heroCards": [
        "Th",
        "9h"
      ],
      "boardCards": [
        "Js",
        "8h",
        "4h",
        "2c",
        "3d"
      ],
      "question": "En un River donde fallan todos los proyectos, tienes 12 combos de valor y 24 combos de draws fallidos. ¿Qué pasa si apuestas 100% Pot con todos tus fallidos?",
      "options": [
        "Obligas al rival a foldear el 100% de sus parejas",
        "Reduces tu varianza en el River",
        "Alcanzas el 33% exacto de faroles",
        "Tu rango queda con 67% de faroles en vez de 33% y cualquier regular atento gana una fortuna pagándote con tercera pareja"
      ],
      "correctIndex": 3,
      "explanation": "12 combos de valor + 24 faroles = 36 combos (67% faroles), el doble de lo permitido al 100% Pot; cualquier regular te atrapará pagando amplísimo."
    },
    {
      "type": "choice",
      "position": "PODA COMBINATORIA GTO",
      "pot": "BOTE: 24bb",
      "villain": "River con 24 draws fallidos",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Js",
        "8h",
        "4h",
        "2c",
        "3d"
      ],
      "question": "En ese mismo escenario (12 combos de valor a 100% Pot y 24 draws fallidos), ¿cómo aplica un jugador GTO la poda combinatoria?",
      "options": [
        "Pasa el 100% de los faroles para no equivocarse",
        "Sube el tamaño a 50% Pot para poder farolear los 24 combos",
        "Apuesta 12 combos de valor + solo los 6 mejores combos de farol (con mejores blockers = 33% exacto) y rinde los otros 18",
        "Apuesta los 24 faroles y pasa los 12 combos de valor"
      ],
      "correctIndex": 2,
      "explanation": "La poda combinatoria mantiene el 33% exacto eligiendo solo los 6 mejores combos de farol (por blockers) y rindiendo los 18 sobrantes."
    },
    {
      "type": "choice",
      "position": "FRECUENCIAS MIXTAS · PALOS",
      "pot": "BOTE: 24bb",
      "villain": "River · Selección por palos",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5c",
        "2d",
        "7s"
      ],
      "question": "Tienes 12 combos de AQo sin pareja y apostar todos sobrecargaría tus faroles. ¿Cómo logran los solvers una frecuencia mixta limpia del 25%?",
      "options": [
        "Lanzando una moneda cuatro veces seguidas",
        "Apostando solo los 3 combos que contienen el As del palo del proyecto de color (ej. A♠ Qx), logrando un 25% natural",
        "Apostando siempre AQo en posiciones impares y pasando en pares",
        "Apostando los 12 combos pero a un sizing de 10% Pot"
      ],
      "correctIndex": 1,
      "explanation": "Usar el palo clave (solo los 3 combos de A♠ Qx de los 12 totales de AQo) genera un 25% natural mientras maximiza el efecto nut blocker."
    },
    {
      "type": "choice",
      "position": "CÁLCULO RÁPIDO DE CUOTA",
      "pot": "BOTE: 24bb",
      "villain": "River · Corrección técnica",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "4c",
        "2h",
        "7d"
      ],
      "question": "Una vez contaste tus combos reales de valor, ¿qué operación matemática rápida fija tu cuota exacta de combos de farol según el sizing?",
      "options": [
        "Dividir tu valor por 3 (sizing 50%), por 2 (sizing 100%) o multiplicar por 2/3 (overbet 200%)",
        "Restar 4 combos a tu valor independientemente del tamaño",
        "Dividir tu valor por 10 en todos los Rivers",
        "Multiplicar por 2 para cualquier tamaño de apuesta"
      ],
      "correctIndex": 0,
      "explanation": "Valor ÷ 3 da el ratio 3:1 (50% Pot); Valor ÷ 2 da 2:1 (100% Pot); Valor × 2/3 da 3:2 (200% Pot)."
    },
    {
      "type": "choice",
      "position": "FILTRO POR PALOS",
      "pot": "BOTE: 24bb",
      "villain": "River · Poda de faroles",
      "heroCards": [
        "Ks",
        "Td"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "4d",
        "2c",
        "6s"
      ],
      "question": "Según el Paso 3 de la corrección técnica (25.3), ¿para qué utilizas un palo específico (como A♠ o K♠) al construir tus faroles?",
      "options": [
        "Porque las picas siempre obligan al rival a foldear",
        "Para duplicar el número de faroles en el River",
        "Para jugar más rápido sin contar tu valor",
        "Como selector limpio que recorta tus combos de farol hasta la cuota exacta sin pasarte de frecuencia"
      ],
      "correctIndex": 3,
      "explanation": "Filtrar por palos específicos (ej. solo combos con A♠ o K♠) actúa como selector natural y limpio para no sobre-farolear."
    },
    {
      "type": "slider",
      "position": "EXCESO DE FAROLES · CÁLCULO",
      "pot": "BOTE: 24bb",
      "villain": "River · Error combinatorio",
      "heroCards": [
        "9d",
        "8d"
      ],
      "boardCards": [
        "Jd",
        "7d",
        "3c",
        "2s",
        "5h"
      ],
      "question": "Si en el River apuestas 12 combos de valor junto con los 24 combos de proyectos fallidos (36 combos totales en tu apuesta), ¿qué % real de tu rango de apuesta son faroles?",
      "correctPercent": 67,
      "tolerance": 3,
      "explanation": "24 faroles ÷ 36 combos totales = 66.7% ≈ 67% de faroles, duplicando el 33% óptimo ante una apuesta del bote."
    }
  ],
  "25.4": [
    {
      "type": "choice",
      "position": "BOARD DOBLADO · COMBOS",
      "pot": "BOTE: 10bb",
      "villain": "Flop doblado K♠ K♦ 7♣",
      "heroCards": [
        "Qc",
        "Jd"
      ],
      "boardCards": [
        "Ks",
        "Kd",
        "7c"
      ],
      "question": "En un flop doblado K♠ K♦ 7♣, ¿cómo se contrae la combinatoria de AK y KK respecto a un flop con un solo Rey?",
      "options": [
        "AK baja a 4 combos y KK desaparece por completo",
        "Se duplican porque hay dos Reyes disponibles",
        "AK baja de 12 combos a apenas 8 combos, y KK se reduce a 1 único combo de póker",
        "AK se mantiene en 16 combos y KK en 6 combos"
      ],
      "correctIndex": 2,
      "explanation": "Con dos Reyes en mesa solo quedan 2 Reyes en la baraja: AK pasa a 4×2 = 8 combos (frente a 12 con un Rey) y KK cae a 1 único combo de póker."
    },
    {
      "type": "choice",
      "position": "REMOCIÓN EN BOARD DOBLADO",
      "pot": "BOTE: 12bb",
      "villain": "Flop doblado K♠ K♦ 7♣",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Ks",
        "Kd",
        "7c"
      ],
      "question": "En K♠ K♦ 7♣ sostienes A♥ K♥ (3 Reyes visibles entre mesa y mano). ¿Qué te dice la combinatoria sobre los trips rivales?",
      "options": [
        "El rival tiene decenas de combinaciones de trips",
        "Solo queda 1 Rey en toda la baraja, por lo que el rival casi nunca tiene trips",
        "El rival aún puede tener 3 combos de KK",
        "La remoción no afecta a las manos con Kx"
      ],
      "correctIndex": 1,
      "explanation": "Con tres Reyes visibles solo queda 1 Rey en el mazo: la frecuencia de trips en el rango del rival se desploma drásticamente."
    },
    {
      "type": "choice",
      "position": "SECRETO DE LA INDIFERENCIA",
      "pot": "BOTE: 24bb",
      "villain": "GTO vs Explotativo",
      "heroCards": [
        "Jc",
        "Tc"
      ],
      "boardCards": [
        "Jh",
        "8d",
        "4s",
        "2c",
        "6h"
      ],
      "question": "¿Qué secreto revela el Principio de Indiferencia sobre de dónde nace realmente el EV extra de tus Bluff-Catchers?",
      "options": [
        "Contra GTO puro un Bluff-Catcher gana 0 bb pagando o foldeando; el dinero extra nace cuando el rival se desvía del equilibrio",
        "El dinero extra nace únicamente de foldear el 100% de tus manos",
        "GTO prohíbe explotar los errores evidentes del rival",
        "Contra GTO puro un Bluff-Catcher gana mucho dinero pagando siempre"
      ],
      "correctIndex": 0,
      "explanation": "Contra una estrategia GTO perfecta tu Bluff-Catcher tiene EV = 0 tanto al pagar como al foldear; las ganancias masivas surgen al castigar las desviaciones rivales."
    },
    {
      "type": "choice",
      "position": "MODO ESCUDO (BASE GTO)",
      "pot": "BOTE: 24bb",
      "villain": "Regular desconocido y fuerte",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [
        "Ac",
        "9s",
        "5d",
        "2h",
        "7c"
      ],
      "question": "¿Cuándo debes activar el 'Modo Escudo' (línea base GTO cuidando ratios 3:1, 2:1, 3:2 y frecuencias equilibradas)?",
      "options": [
        "Exclusivamente contra jugadores recreacionales que nunca foldean",
        "Solo cuando estás corto de fichas con menos de 10bb",
        "Cuando ya sabes con certeza que el rival nunca farolea",
        "Contra regulares desconocidos o muy fuertes para mantenerte inexplotable"
      ],
      "correctIndex": 3,
      "explanation": "Frente a regulares desconocidos o duros, la base GTO funciona como escudo defensivo para que no puedan explotarte."
    },
    {
      "type": "choice",
      "position": "MODO ESPADA · SUB-FAROL",
      "pot": "BOTE: 30bb",
      "villain": "Rival sub-farolea (<20% ante 100% Pot)",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "Qs",
        "8c",
        "4d",
        "2h",
        "7s"
      ],
      "question": "Detectas que tu rival sub-farolea severamente en el River (menos del 20% ante apuesta del bote). ¿Cómo aplicas el Modo Espada explotativo?",
      "options": [
        "Haces Check-Raise con todas tus segundas parejas",
        "Sigues defendiendo el 50% por MDF",
        "Rompes la indiferencia y foldeas el 100% de tus bluff-catchers puros",
        "Pagas el 100% de tus parejas medias para atraparlo"
      ],
      "correctIndex": 2,
      "explanation": "Si el rival está muy por debajo del 33% de faroles ante apuesta del bote, pagar cualquier bluff-catcher puro es -EV; el ajuste explotativo es foldear el 100%."
    },
    {
      "type": "choice",
      "position": "MODO ESPADA · SOBRE-FOLD",
      "pot": "BOTE: 22bb",
      "villain": "Rival sobre-foldea en River",
      "heroCards": [
        "Tc",
        "8c"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "4h",
        "2c",
        "6d"
      ],
      "question": "Si identificas a un oponente que sobre-foldea sistemáticamente en el River, ¿qué indica el Modo Espada explotativo?",
      "options": [
        "Reducir tus faroles al 10% para jugar seguro",
        "Farolear el 100% de tus manos sin showdown value para imprimir EV automático",
        "Pasar tus manos sin pareja y apostar solo tus sets",
        "Mantener estrictamente el ratio 3:1 aunque regale el bote"
      ],
      "correctIndex": 1,
      "explanation": "Cuando un rival se desvía sobre-foldeando muy por encima del umbral GTO, rompes la indiferencia faroleando el 100% de tus manos sin showdown value."
    }
  ],
  "25.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO COMBOS · PASO 1",
      "pot": "BOTE: 12bb",
      "villain": "Bloques base en mesa",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s"
      ],
      "question": "Según los bloques base del Paso 1 de combinatoria rápida, ¿cuántos combos existen de una doble pareja específica (ej. K-9 en K♦ 9♣ 4♠) si tú no bloqueas ninguna de esas dos cartas?",
      "options": [
        "9 combos (3 Reyes restantes × 3 Nueves restantes)",
        "12 combos",
        "16 combos",
        "6 combos"
      ],
      "correctIndex": 0,
      "explanation": "Quedan 3 Reyes y 3 Nueves disponibles en la baraja: 3 × 3 = 9 combos de doble pareja K-9."
    },
    {
      "type": "choice",
      "position": "BLOQUES BASE · TOP PAIR",
      "pot": "BOTE: 10bb",
      "villain": "Bloques base en mesa",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "3s"
      ],
      "question": "En K♣ 8♦ 3♠ (sin bloquear As ni Rey en tu mano), ¿cuántos combos de Top Pair de una mano concreta como AK le quedan posibles al rival?",
      "options": [
        "3 combos",
        "16 combos",
        "8 combos",
        "12 combos (4 Ases × 3 Reyes restantes)"
      ],
      "correctIndex": 3,
      "explanation": "Al haber un Rey en la mesa quedan 3 Reyes en la baraja y los 4 Ases: 4 × 3 = 12 combos de AK."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO COMBOS · PASO 2",
      "pot": "BOTE: 24bb",
      "villain": "Ratios GTO de memoria",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "4s",
        "2h",
        "9c"
      ],
      "question": "¿Qué trío de ratios GTO Valor:Farol debes recordar en el Paso 2 para 50%, 100% y 200% Pot en el River?",
      "options": [
        "50% → 3:2; 100% → 3:1; 200% → 2:1",
        "50% → 2:1; 100% → 3:1; 200% → 4:1",
        "50% → 3:1 (25% bluffs); 100% → 2:1 (33% bluffs); 200% → 3:2 (40% bluffs)",
        "50% → 1:1; 100% → 1:2; 200% → 1:3"
      ],
      "correctIndex": 2,
      "explanation": "La referencia rápida en mesa es: 50% Pot → 3:1 (25%), 100% Pot → 2:1 (33%) y 200% Pot → 3:2 (40%)."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO COMBOS · PASO 3",
      "pot": "BOTE: 24bb",
      "villain": "Desempate en segundos",
      "heroCards": [
        "As",
        "6d"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4c",
        "2h",
        "7s"
      ],
      "question": "En el Paso 3 del protocolo rápido en mesa, ¿cómo desempatas en segundos para no excederte en faroles o elegir tus calls?",
      "options": [
        "Eligiendo tus faroles únicamente según el tamaño de tu stack",
        "Usando cartas específicas de bloqueo por palo para elegir exactamente los combos de farol o call que necesitas",
        "Apostando siempre las manos que estén más cerca del botón",
        "Calculando las 1,326 combinaciones preflop antes de actuar"
      ],
      "correctIndex": 1,
      "explanation": "El Paso 3 usa cartas clave por palo (blockers a las nuts para farolear, unblockers de draws fallidos para pagar) como filtro ultrarrápido."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · FRECUENCIAS RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Equilibrio de frecuencias",
      "heroCards": [
        "Kh",
        "Qh"
      ],
      "boardCards": [
        "Js",
        "8d",
        "4c",
        "2h",
        "3s"
      ],
      "question": "¿Qué relación fundamental entre tamaño de apuesta y faroles resume la síntesis maestra de la Unidad 25?",
      "options": [
        "A mayor tamaño de apuesta en el River, mayor proporción de faroles permite la matemática de Pot Odds",
        "El tamaño de apuesta en el River no influye en el porcentaje de faroles",
        "Solo las apuestas pequeñas de 25% permiten incluir faroles en GTO",
        "A mayor tamaño de apuesta en el River, menor proporción de faroles puedes incluir"
      ],
      "correctIndex": 0,
      "explanation": "Cuanto mayor es la apuesta en el River, peores Pot Odds recibe el defensor y mayor proporción de faroles (25% → 33% → 40%) admite el equilibrio GTO."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS · GEOMETRÍA COMBOS",
      "pot": "BOTE: 16bb",
      "villain": "Remoción de cartas",
      "heroCards": [
        "7h",
        "7d"
      ],
      "boardCards": [
        "Kc",
        "7s",
        "4d",
        "2h"
      ],
      "question": "¿Qué aporta la geometría de combos (remoción de cartas) al pasar de la intuición vaga a la precisión cuantitativa?",
      "options": [
        "Elimina la necesidad de considerar la posición en la mesa",
        "Garantiza que las parejas siempre tengan 12 combos en el Flop",
        "Permite saber con certeza qué dos cartas exactas tiene el rival",
        "Define exactamente cuántos sets (3 o 1), dobles (9) y top pairs (12) caben realmente en el rango de cada jugador"
      ],
      "correctIndex": 3,
      "explanation": "Contar combos descontando cartas vistas define con precisión cuántos sets, dobles y top pairs caben realmente en cada rango para valorar y defender con rigor."
    }
  ],
  "26.1": [
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "TEORÍA",
      "villain": "Explotación Máxima",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "¿En qué se diferencia fundamentalmente la Explotación Máxima de la estrategia GTO?",
      "options": [
        "La Explotación Máxima sacrifica tu propio equilibrio para extraer el mayor EV de los errores sistemáticos del rival",
        "La Explotación Máxima nunca permite apostar por valor en el River",
        "GTO busca explotar al máximo a jugadores recreacionales cambiando de estrategia cada mano"
      ],
      "correctIndex": 0,
      "explanation": "Mientras GTO busca no poder ser vencido, la Explotación Máxima asume desvíos deliberados para castigar fugas concretas del oponente."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "PERFILES",
      "villain": "Matriz de rivales",
      "heroCards": [
        "Qh",
        "Js"
      ],
      "boardCards": [],
      "question": "¿Qué dos ejes principales utiliza la matriz para clasificar los perfiles defectuosos en la mesa?",
      "options": [
        "Velocidad de clic y tamaño de pantalla",
        "Loose vs Tight (cuántas manos juega) y Pasivo vs Agresivo (cómo las juega)",
        "Solo la posición en la mesa y el tamaño de su stack"
      ],
      "correctIndex": 1,
      "explanation": "Todo jugador recreacional o regular desequilibrado falla en el eje de frecuencia (Loose/Tight) y en el eje de iniciativa (Pasivo/Agresivo)."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 8bb",
      "villain": "Calling Station",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "3h"
      ],
      "question": "Dentro de la matriz de perfiles, ¿qué combinación de ejes define exactamente a una Calling Station?",
      "options": [
        "Tight-Agresivo extremo",
        "Tight-Pasivo / Cauto",
        "Loose-Pasivo (juega demasiadas manos y prefiere pagar antes que apostar o subir)"
      ],
      "correctIndex": 2,
      "explanation": "Una Calling Station entra en muchísimos botes (Loose) y paga apuestas repetidas sin tomar la iniciativa (Pasivo)."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 14bb",
      "villain": "Calling Station",
      "heroCards": [
        "Ah",
        "9d"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "4d",
        "2s",
        "7h"
      ],
      "question": "Contra una Calling Station, ¿qué combinación de ajustes estructurales debes aplicar a tu estrategia base?",
      "options": [
        "Eliminar los faroles puros (0%), ampliar tu Thin Value (incluso segundas parejas) y subir tus sizings por valor",
        "Aumentar tus faroles al 50% y reducir tus apuestas de valor",
        "Hacer check-back siempre que no tengas al menos doble pareja"
      ],
      "correctIndex": 0,
      "explanation": "Contra alguien que no foldea, los faroles puros pierden dinero, mientras que el valor fino y los tamaños grandes por valor imprimen EV."
    },
    {
      "type": "choice",
      "position": "CO vs BTN",
      "pot": "BOTE: 18bb",
      "villain": "Nit / Roca",
      "heroCards": [
        "Qd",
        "Qs"
      ],
      "boardCards": [
        "Jh",
        "8c",
        "3d",
        "5s"
      ],
      "question": "¿Cuál es la regla estructural correcta para enfrentar a un perfil Nit / Roca?",
      "options": [
        "Pagar siempre sus subidas grandes porque intenta robar demasiados botes",
        "Robar sin piedad botes pequeños y medianos, pero respetar de inmediato su agresión grande foldeando manos fuertes",
        "Jugar pasivo en botes pequeños para no asustarlo"
      ],
      "correctIndex": 1,
      "explanation": "El Nit regala muchos botes pequeños con folds excesivos, pero cuando mete mucha acción su rango está extremadamente cargado de valor."
    },
    {
      "type": "choice",
      "position": "BB vs BTN",
      "pot": "BOTE: 22bb",
      "villain": "LAG / Maníaco",
      "heroCards": [
        "Ac",
        "Tc"
      ],
      "boardCards": [
        "Td",
        "6s",
        "2h",
        "9c",
        "4d"
      ],
      "question": "¿Qué ajuste estructural define la respuesta óptima contra un LAG / Maníaco extremo?",
      "options": [
        "Farolearle en todas las calles para demostrar dominio en la mesa",
        "Foldear todas las parejas medias y solo pagar con escalera o superior",
        "Ampliar tu rango de Bluff-Catch, evitar sobre-farolearle y tender trampas con tus monstruos"
      ],
      "correctIndex": 2,
      "explanation": "Un Maníaco ya apuesta demasiado aire por sí mismo: tu EV viene de atrapar sus faroles y dejarle construir el bote cuando tienes valor."
    }
  ],
  "26.2": [
    {
      "type": "choice",
      "position": "BTN (IP)",
      "pot": "BOTE: 2.5bb",
      "villain": "Calling Station hace limp",
      "heroCards": [
        "Kh",
        "Qs"
      ],
      "boardCards": [],
      "question": "Una Calling Station hace limp en MP y te llega la mano en BTN. ¿Qué tamaño de aislamiento IP recomienda la lección?",
      "options": [
        "Subir a 4bb–5bb más 1bb por cada limper adicional",
        "Min-raise a 2bb para ver un flop barato",
        "Hacer limp detrás con todo tu rango"
      ],
      "correctIndex": 0,
      "explanation": "Aislar a 4bb–5bb + 1bb por limper expulsa a las ciegas y construye un bote grande en posición contra el rango débil de la Station."
    },
    {
      "type": "choice",
      "position": "CO (IP)",
      "pot": "BOTE: 2.5bb",
      "villain": "Calling Station hace limp",
      "heroCards": [
        "As",
        "8s"
      ],
      "boardCards": [],
      "question": "¿Qué estructura de rango debes usar al aislar En Posición (IP) a una Calling Station que hace limp?",
      "options": [
        "Un rango polarizado lleno de conectores bajos basura como 73o y 62o",
        "Un rango lineal amplio con parejas, figuras y Ases suited para cobrarle tres calles cuando ligues",
        "Solo AA, KK y QQ"
      ],
      "correctIndex": 1,
      "explanation": "Contra una Station que paga mucho, necesitas manos con alto valor de carta alta y potencial de top pair/color dominante (rango lineal amplio)."
    },
    {
      "type": "choice",
      "position": "BTN vs BB (IP)",
      "pot": "BOTE: 10bb",
      "villain": "Nit pasa Flop y Turn",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Kd",
        "6c",
        "2s",
        "Jh"
      ],
      "question": "Un Nit en la BB hace Check en el Flop y vuelve a hacer Check en el Turn. ¿Cómo debes ejecutar la presión En Posición?",
      "options": [
        "Pasar siempre detrás para no arriesgar fichas sin pareja",
        "Hacer una apuesta mínima de 1bb solo en el River",
        "Flotar o atacar con dos apuestas seguidas porque su rango de Check en Turn rara vez soporta doble presión"
      ],
      "correctIndex": 2,
      "explanation": "Cuando un Nit muestra doble debilidad (Check en Flop y Check en Turn), su rango queda muy vulnerable ante dos barriles consecutivos."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (OOP)",
      "pot": "BOTE: 9bb",
      "villain": "Maníaco apuesta Flop",
      "heroCards": [
        "7s",
        "7d"
      ],
      "boardCards": [
        "Ks",
        "7c",
        "2h"
      ],
      "question": "Ligas set de sietes OOP en un flop seco contra un Maníaco hiperagresivo. ¿Por qué hacer Check-Raise inmediato en el Flop suele ser un error?",
      "options": [
        "Porque le obligas a tirar toda la basura con la que iba a seguir faroleando en Turn y River",
        "Porque tu set es demasiado débil para ganar el bote",
        "Porque el Check-Raise está prohibido fuera de posición"
      ],
      "correctIndex": 0,
      "explanation": "En tableros secos contra un Maníaco, subir rápido corta su agresión; pagar mantiene intactos todos sus faroles para calles posteriores."
    },
    {
      "type": "choice",
      "position": "SB vs CO (OOP)",
      "pot": "BOTE: 16bb",
      "villain": "LAG hiperagresivo",
      "heroCards": [
        "Ad",
        "Ac"
      ],
      "boardCards": [
        "Qc",
        "8d",
        "3s",
        "4h"
      ],
      "question": "Con ases en un tablero seco OOP frente a un LAG hiperagresivo, ¿qué línea maximiza tus ganancias?",
      "options": [
        "Donk-bet grande en Flop para proteger tu mano",
        "Activar el modo Check-Call en Flop y Turn fingiendo debilidad para que él meta su stack faroleando el River",
        "Hacer Check-Fold en Turn si apuesta grande"
      ],
      "correctIndex": 1,
      "explanation": "El modo Check-Call OOP con monstruos en boards secos incentiva al LAG a disparar múltiples barriles con aire hasta entregarte la caja."
    },
    {
      "type": "choice",
      "position": "SB vs BTN (OOP)",
      "pot": "PREFLOP",
      "villain": "LAG abre 2.5bb",
      "heroCards": [
        "Kd",
        "9c"
      ],
      "boardCards": [],
      "question": "Cuando juegas Fuera de Posición (OOP) contra un LAG o Maníaco, ¿cómo debes ajustar tu selección de manos preflop?",
      "options": [
        "Abrir y pagar con el 80% de la baraja para igualar su ritmo",
        "Pagar con cualquier mano suited aunque sea 83s",
        "Cerrar tu rango eliminando manos marginales dominadas para entrar siempre con ventaja de cartas altas"
      ],
      "correctIndex": 2,
      "explanation": "Cerrar tu rango OOP evita caer en trampas con manos dominadas y asegura que tus Bluff-Catches tengan mejor kicker y equidad."
    }
  ],
  "26.3": [
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 34bb",
      "villain": "Calling Station",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "4s",
        "Qd",
        "Jc"
      ],
      "question": "¿Por qué suele fracasar el triple barril de farol contra una Calling Station bajo el síndrome de querer educar a la mesa?",
      "options": [
        "Porque la Calling Station no piensa en tu rango ni en tu historia: solo mira su pareja de ochos y pulsa Call",
        "Porque las Calling Stations solo pagan cuando tienen escalera real",
        "Porque el River siempre les mejora a trío"
      ],
      "correctIndex": 0,
      "explanation": "Representar manos fuertes funciona contra rivales pensantes; una Station evalúa solo el valor absoluto de su pareja y paga por curiosidad."
    },
    {
      "type": "choice",
      "position": "BTN vs SB",
      "pot": "BOTE: 28bb",
      "villain": "Nit hace Check-Raise",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Qh",
        "9c",
        "4d"
      ],
      "question": "Un Nit te hace un Check-Raise grande en el Flop. Según la lección, ¿a qué cifra se acerca su frecuencia de farol en líneas grandes?",
      "options": [
        "Alrededor del 35%",
        "Cercana al 2%, lo que hace financieramente ruinoso pagar por si esta vez te engaña",
        "Exactamente al 50% para estar equilibrado"
      ],
      "correctIndex": 1,
      "explanation": "Pagar un 3-Bet o Check-Raise de un Nit por ego o sospecha ignora que su rango en líneas grandes es casi exclusivamente valor extremo."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 16bb",
      "villain": "Regular fuerte vs Recreacional",
      "heroCards": [
        "Ks",
        "Kh"
      ],
      "boardCards": [
        "Td",
        "6c",
        "2s",
        "3h"
      ],
      "question": "¿Cuándo debes mantener el mismo tamaño de apuesta para valor y farol, y cuándo conviene romper esa simetría?",
      "options": [
        "Siempre debes usar tamaños distintos contra regulares fuertes y el mismo tamaño contra recreacionales",
        "Nunca debes cambiar el tamaño de tus apuestas bajo ninguna circunstancia",
        "Mantén simetría contra regulares fuertes, pero rómpela contra recreacionales que no observan tus frecuencias"
      ],
      "correctIndex": 2,
      "explanation": "Regalar equilibrio a alguien que no presta atención a tus tamaños te cuesta EV; contra recreacionales desvincula tus sizings de valor y farol."
    },
    {
      "type": "slider",
      "position": "BTN vs BB",
      "pot": "BOTE: 20bb",
      "villain": "Calling Station",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Kc",
        "9s",
        "5d",
        "2h",
        "4c"
      ],
      "question": "Una Calling Station paga igual 40% Pot que 95% Pot con su pareja. ¿Qué porcentaje del bote recomienda la lección apostar cuando llevas valor (rango 90%–110%)?",
      "correctPercent": 100,
      "tolerance": 10,
      "explanation": "Al desvincular tus sizings contra una Station, apuesta entre 90% y 110% del bote con valor para cobrarle el máximo a sus parejas."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 12bb",
      "villain": "Calling Station",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [
        "Ac",
        "7d",
        "2h"
      ],
      "question": "Al desvincular sizings contra una Calling Station, ¿qué tamaño conviene usar cuando solo buscas un robo barato frente a sus manos totalmente vacías?",
      "options": [
        "25%–33% del bote",
        "120% del bote para asustarla",
        "200% del bote All-in"
      ],
      "correctIndex": 0,
      "explanation": "Sus manos completamente vacías foldean igual ante 25%–33% Pot, ahorrándote fichas cuando decides intentar un robo económico."
    },
    {
      "type": "choice",
      "position": "MP vs UTG",
      "pot": "BOTE: 24bb",
      "villain": "Nit hace 3-Bet preflop",
      "heroCards": [
        "Jd",
        "Jc"
      ],
      "boardCards": [],
      "question": "¿Cuál es la causa real de la mayor fuga de EV contra perfiles extremos como Nits y Calling Stations?",
      "options": [
        "No memorizar tablas de 4-Bet de 200bb",
        "El ego: intentar educar a una Station a base de faroles o pagar líneas grandes a un Nit por orgullo",
        "Jugar demasiadas manos en el Botón"
      ],
      "correctIndex": 1,
      "explanation": "La fuga principal no es matemática sino de ego: insistir en que el rival debe respetar tu rango cuando su perfil demuestra lo contrario."
    }
  ],
  "26.4": [
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 24bb",
      "villain": "Calling Station en River peligroso",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Kc",
        "8h",
        "5h",
        "2h",
        "9h"
      ],
      "question": "Enfrentas a una Calling Station en un River con cuatro corazones en la mesa. ¿Cómo debes ajustar tu apuesta de valor fino con Top Pair?",
      "options": [
        "Apostar 120% Pot igual que en un board seco",
        "Convertir tu Top Pair en un farol All-in",
        "Reducir tu valor fino extremo, ya que en boards con 4 cartas a color o escalera hasta una Station puede asustarse o haber ligado de casualidad"
      ],
      "correctIndex": 2,
      "explanation": "Las texturas extremas (4 a color o 4 a escalera) alteran incluso a una Calling Station: su rango de call se vuelve mucho más fuerte."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (160bb)",
      "pot": "BOTE: 45bb",
      "villain": "LAG competente",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [
        "9h",
        "8c",
        "6h",
        "7d",
        "2s"
      ],
      "question": "Con stacks profundos de 160bb contra un LAG competente, ¿por qué debes tener cuidado con hacer Bluff-Catch automático con una sola pareja en este board?",
      "options": [
        "Porque un buen LAG mezcla su agresión con dobles parejas y escaleras ocultas que este tablero favorece enormemente",
        "Porque el LAG nunca farolea con stacks de más de 100bb",
        "Porque una sola pareja siempre pierde en el River contra cualquier perfil"
      ],
      "correctIndex": 0,
      "explanation": "Con 150bb+ y boards conectados, un LAG competente tiene muchas manos ocultas muy fuertes además de sus faroles, reduciendo el EV del Bluff-Catch simple."
    },
    {
      "type": "choice",
      "position": "BTN vs CO",
      "pot": "BOTE: 12bb",
      "villain": "Regular tight observador",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [],
      "question": "Le has hecho 3-Bet de robo cuatro veces en dos órbitas a un regular tight observador. ¿Qué contra-ajuste debes esperar?",
      "options": [
        "Que foldee el 100% de sus manos durante el resto de la sesión",
        "Que empiece a defender con 4-Bet de farol o a pagarte con trampas de AA/KK",
        "Que cambie automáticamente a estilo Calling Station"
      ],
      "correctIndex": 1,
      "explanation": "La explotación agresiva tiene fecha de caducidad contra rivales atentos: ajustarán castigando tu exceso de 3-Bet."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "METAJUEGO",
      "villain": "Regular observador",
      "heroCards": [
        "Kc",
        "Qc"
      ],
      "boardCards": [],
      "question": "¿Cuál es la secuencia exacta del ciclo profesional de metajuego enseñado en la lección?",
      "options": [
        "Jugar siempre GTO → Nunca observar → Ignorar al rival",
        "Explota al azar → Si pierdes un bote, cambia de mesa",
        "Observa la desviación → Explota al máximo → Detecta su contra-ajuste → Regresa a GTO (o invierte la explotación)"
      ],
      "correctIndex": 2,
      "explanation": "Detectar el contra-ajuste a tiempo te permite volver a la línea base o invertir la explotación antes de recibir el golpe de vuelta."
    },
    {
      "type": "choice",
      "position": "SB vs BTN",
      "pot": "BOTE: 20bb",
      "villain": "Regular tight contra-ajustando",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [],
      "question": "Notas que el regular tight al que llevabas explotando con 3-Bets ligeros acaba de empezar a 4-Betearte con frecuencia. ¿Qué paso del ciclo toca aplicar?",
      "options": [
        "Regresar a una línea base equilibrada (GTO) o invertir la explotación atrapándolo con valor",
        "Seguir haciéndole 3-Bet con más basura para no ceder",
        "Limpear siempre desde SB"
      ],
      "correctIndex": 0,
      "explanation": "Una vez detectado su contra-ajuste, seguir aplicando la explotación anterior te expone; vuelve a GTO o invierte el castigo con valor."
    },
    {
      "type": "choice",
      "position": "CO vs BTN (150bb)",
      "pot": "BOTE: 38bb",
      "villain": "Calling Station vs LAG",
      "heroCards": [
        "Jh",
        "Jd"
      ],
      "boardCards": [
        "Ts",
        "9s",
        "7c",
        "8d",
        "3h"
      ],
      "question": "¿Qué principio demuestra comparar a una Station en un board con 4 a escalera frente a un LAG competente con 150bb+?",
      "options": [
        "Que los perfiles nunca cambian su comportamiento según el tablero",
        "Que el perfil del rival, la textura del board y el stack efectivo interactúan y obligan a matizar las recetas fijas",
        "Que con 150bb debes jugar idéntico que con 30bb"
      ],
      "correctIndex": 1,
      "explanation": "Incluso los perfiles extremos reaccionan distinto según el board y la profundidad de stack; debes combinar siempre las tres variables."
    }
  ],
  "26.5": [
    {
      "type": "choice",
      "position": "MESA NUEVA",
      "pot": "ÓRBITA 1",
      "villain": "Paso 1 de perfilado",
      "heroCards": [
        "Ac",
        "Jh"
      ],
      "boardCards": [],
      "question": "Te sientas en una mesa nueva y aplicas el Paso 1 (Preflop) del protocolo de perfilado. ¿Qué pistas buscas primero?",
      "options": [
        "El color del avatar y el país del jugador",
        "Si tarda exactamente 3 segundos en pulsar Fold",
        "Si hace limp, paga subidas enormes o solo entra una vez cada 20 manos"
      ],
      "correctIndex": 2,
      "explanation": "Las acciones preflop separan en menos de 3 órbitas a los Recreacionales/Stations de los Nits y Regulares."
    },
    {
      "type": "choice",
      "position": "MESA NUEVA",
      "pot": "ÓRBITA 2",
      "villain": "Paso 2 de perfilado",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Kc",
        "Ts",
        "4h",
        "7d"
      ],
      "question": "En el Paso 2 del protocolo (Respuesta a la agresión), ¿qué comportamiento te permite etiquetar con precisión a tus rivales?",
      "options": [
        "Observar si pagan tres calles con segunda pareja o si foldean siempre al segundo barril",
        "Contar cuántas veces muestran las cartas después de ganar un bote",
        "Ver si apuestan siempre en el primer segundo"
      ],
      "correctIndex": 0,
      "explanation": "Cómo responde un jugador ante la presión multi-calle distingue de inmediato a una Station de un Nit o jugador débil."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 8bb",
      "villain": "Etiqueta: Nit",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [
        "Ad",
        "5s",
        "2c"
      ],
      "question": "Según la receta rápida del Paso 3 del protocolo, ¿cuál es la fórmula exacta para explotar al jugador etiquetado como Nit?",
      "options": [
        "Valor puro grande + cero faroles",
        "Robo pequeño + Respeto inmediato ante su agresión",
        "Trampa + Bluff-Catch en River"
      ],
      "correctIndex": 1,
      "explanation": "La receta contra el Nit combina presión económica en botes pequeños con disciplina total para foldear cuando muestra fuerza."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 14bb",
      "villain": "Etiqueta: Calling Station",
      "heroCards": [
        "As",
        "Qc"
      ],
      "boardCards": [
        "Qh",
        "6d",
        "3s",
        "9c"
      ],
      "question": "Según el Paso 3 del protocolo, ¿cuál es la receta directa contra el rival etiquetado como Calling Station?",
      "options": [
        "Triple barril de farol con proyectos fallidos",
        "Check-Call pasivo en todas las calles",
        "Valor puro grande"
      ],
      "correctIndex": 2,
      "explanation": "Contra una Station, tu palanca principal de beneficio es apostar valor puro a tamaños grandes."
    },
    {
      "type": "choice",
      "position": "BB vs CO",
      "pot": "BOTE: 18bb",
      "villain": "Etiqueta: Maníaco",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [
        "Jc",
        "5s",
        "2d",
        "8h"
      ],
      "question": "Según el Paso 3 del protocolo, ¿cuál es la receta directa contra el rival etiquetado como Maníaco?",
      "options": [
        "Trampa + Bluff-Catch",
        "Robo pequeño + Respeto",
        "Subir el 100% de tus flops con aire"
      ],
      "correctIndex": 0,
      "explanation": "Contra un Maníaco dejas que él construya el bote con trampas y amplías tus Bluff-Catches frente a su exceso de faroles."
    },
    {
      "type": "choice",
      "position": "MESA 6-MAX",
      "pot": "SÍNTESIS",
      "villain": "Winrate real",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [],
      "question": "De acuerdo con la síntesis maestra de la Unidad 26, ¿de dónde proviene la mayor parte de tu winrate real en mesas bajas y medias?",
      "options": [
        "De jugar contra un asiento anónimo aplicando siempre frecuencias fijas sin adaptar nada",
        "De la explotación precisa de las tendencias humanas concretas de cada perfil rival",
        "De ganar flips preflop con AK contra QQ"
      ],
      "correctIndex": 1,
      "explanation": "GTO te enseña las reglas del equilibrio, pero adaptar cada farol, valor fino y Bluff-Catch al rival humano concreto genera la mayoría del beneficio."
    }
  ],
  "27.1": [
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "PREFLOP",
      "villain": "Rival A (24/20) vs Rival B (45/8)",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [],
      "question": "Al comparar la brecha entre VPIP y PFR de dos rivales en 6-Max, ¿qué te indica un 24/20 frente a un 45/8?",
      "options": [
        "El 45/8 es un regular élite y el 24/20 es un jugador pasivo",
        "Ambos perfiles juegan exactamente la misma estrategia preflop",
        "El 24/20 es un jugador agresivo y competente; la brecha enorme del 45/8 delata a una Calling Station pasiva"
      ],
      "correctIndex": 2,
      "explanation": "Una brecha pequeña entre VPIP y PFR indica que entra subiendo (iniciativa); una brecha grande revela muchísimos calls y limps pasivos."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "POSTFLOP",
      "villain": "Métrica AF",
      "heroCards": [
        "Ks",
        "Ts"
      ],
      "boardCards": [
        "Qh",
        "8s",
        "3d"
      ],
      "question": "¿Qué fórmula exacta calcula el Factor de Agresión (AF) en el HUD?",
      "options": [
        "(Bet + Raise) ÷ Call",
        "Call ÷ (Bet + Raise)",
        "(VPIP - PFR) × 100"
      ],
      "correctIndex": 0,
      "explanation": "AF mide la proporción de acciones agresivas frente a pasivas postflop: (Bet + Raise) dividido entre Call."
    },
    {
      "type": "slider",
      "position": "HUD 6-MAX",
      "pot": "SHOWDOWN",
      "villain": "Referencia WTSD",
      "heroCards": [
        "Jd",
        "Jc"
      ],
      "boardCards": [
        "9c",
        "6h",
        "2s",
        "4d",
        "Kh"
      ],
      "question": "Según los valores de referencia de la lección, ¿cuál es el porcentaje normal aproximado de WTSD (Went to Showdown) en 6-Max (rango 26%–30%)?",
      "correctPercent": 28,
      "tolerance": 3,
      "explanation": "Un WTSD equilibrado en 6-Max se sitúa entre el 26% y el 30%; desviaciones fuertes delatan estaciones o jugadores que foldean de más."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "SHOWDOWN",
      "villain": "Referencia W$SD",
      "heroCards": [
        "Ah",
        "Js"
      ],
      "boardCards": [
        "Jc",
        "7s",
        "3c",
        "2d",
        "5h"
      ],
      "question": "En un HUD de 6-Max, ¿qué umbral indica un W$SD (Won Money at Showdown) normal y saludable?",
      "options": [
        "Por debajo del 35%",
        "Superior al 51%",
        "Exactamente 25%"
      ],
      "correctIndex": 1,
      "explanation": "Un W$SD por encima del 51% indica que el jugador selecciona bien con qué manos llega al showdown."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 25bb",
      "villain": "Stack efectivo: 75bb",
      "heroCards": [
        "Qs",
        "Qc"
      ],
      "boardCards": [
        "Td",
        "6s",
        "2h"
      ],
      "question": "Calculas el SPR al inicio del Flop: 75bb de stack efectivo en un bote de 25bb (SPR = 3). ¿Qué implica este rango de SPR bajo (1–3)?",
      "options": [
        "Que necesitas al menos color o escalera para comprometer tu stack",
        "Que debes jugar exclusivamente check-fold sin set",
        "Que las top pairs y overpairs están prácticamente comprometidas para jugar por el stack"
      ],
      "correctIndex": 2,
      "explanation": "SPR = Stack Efectivo ÷ Bote Flop = 75 ÷ 25 = 3. Con SPR entre 1 y 3, top pairs fuertes y overpairs buscan comprometer el stack."
    },
    {
      "type": "choice",
      "position": "MTT BURBUJA",
      "pot": "TORNEO",
      "villain": "Teoría ICM",
      "heroCards": [
        "As",
        "Kc"
      ],
      "boardCards": [],
      "question": "Según el fundamento del ICM (Independent Chip Model), ¿por qué perder fichas en un torneo duele más de lo que beneficia ganar la misma cantidad?",
      "options": [
        "Porque las fichas tienen utilidad marginal decreciente: duplicar tu stack nunca duplica tu $EV en premios escalonados",
        "Porque las fichas ganadas valen la mitad hasta llegar al Heads-Up",
        "Porque en torneos no existen las Pot Odds"
      ],
      "correctIndex": 0,
      "explanation": "En torneos con estructura de premios escalonada, cada ficha adicional aporta menos $EV que la anterior, haciendo costosa la eliminación."
    }
  ],
  "27.2": [
    {
      "type": "choice",
      "position": "CO vs BTN (3-BET)",
      "pot": "BOTE: 24bb",
      "villain": "Stack efectivo: 60bb (SPR 2.5)",
      "heroCards": [
        "Jh",
        "Jc"
      ],
      "boardCards": [
        "9s",
        "5d",
        "2c"
      ],
      "question": "Tras un 3-Bet preflop llegas al Flop con SPR 2.5 y overpair JJ en 9-5-2. ¿Cuál es el plan óptimo de ejecución?",
      "options": [
        "Jugar check-fold en el Turn si sale cualquier carta mayor de 9",
        "Buscar meter todo el stack en 1 o 2 calles porque tu overpair sube enormemente de valor con SPR bajo",
        "Esperar a ligar set de jotas antes de apostar"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR bajo (2–3.5), manos como JJ en 9-5-2 o AQs ligando top pair tienen un valor altísimo y quieren comprometer el stack rápido."
    },
    {
      "type": "choice",
      "position": "BTN vs CO (SRP)",
      "pot": "BOTE: 6bb",
      "villain": "Stack efectivo: 96bb (SPR 16)",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [],
      "question": "En un bote simple En Posición con SPR alto (12–18), ¿qué categoría de manos brilla especialmente por sus gigantescas Implied Odds?",
      "options": [
        "Manos offsuit dominadas como K5o y Q6o",
        "Únicamente parejas altas sin mejorar",
        "Conectores suited y parejas bajas como 66 o 87s"
      ],
      "correctIndex": 2,
      "explanation": "Con stacks muy profundos respecto al bote, manos capaces de formar sets, escaleras y colores ocultos (66, 87s) cobran cajas enteras."
    },
    {
      "type": "choice",
      "position": "UTG vs BTN (SRP)",
      "pot": "BOTE: 6.5bb",
      "villain": "Stack efectivo: 95bb (SPR ~14.6)",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [
        "Qc",
        "8d",
        "4s",
        "7c"
      ],
      "question": "Con SPR alto (~15) en un bote simple, ¿qué riesgo corre una pareja alta sin mejorar (como AA) si intenta jugarse 100bb contra resistencia seria?",
      "options": [
        "Sufre mucho porque el rival que mete 100bb con SPR alto suele tener dobles parejas, sets o escaleras",
        "Ninguno, AA siempre es favorito contra cualquier raise en Turn con SPR 15",
        "AA pierde valor solo cuando el SPR es menor de 3"
      ],
      "correctIndex": 0,
      "explanation": "A mayor SPR, menor es el valor relativo de una sola pareja sin mejorar frente a una agresión capaz de jugar por 100bb."
    },
    {
      "type": "choice",
      "position": "MTT MESA FINAL",
      "pot": "BIG STACK (65bb)",
      "villain": "Dos short-stacks con 4bb",
      "heroCards": [
        "Kd",
        "8d"
      ],
      "boardCards": [],
      "question": "Eres el Big Stack en Mesa Final y hay dos short-stacks agonizando en la mesa. ¿A quién debes presionar implacablemente bajo ICM?",
      "options": [
        "Solo a los short-stacks de 4bb",
        "A los stacks medios, porque no pueden arriesgarse a bustear antes que los short-stacks",
        "A nadie; debes foldear hasta que caigan los cortos"
      ],
      "correctIndex": 1,
      "explanation": "Los stacks medios sufren la máxima presión ICM: tienen saltos de premios asegurados si sobreviven a los short-stacks y deben sobre-foldear."
    },
    {
      "type": "choice",
      "position": "MTT BURBUJA",
      "pot": "STACK MEDIO (22bb)",
      "villain": "Big Stack empuja All-in",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [],
      "question": "Como stack medio en burbuja de cobros con varios short-stacks agonizando, ¿por qué puedes llegar a foldear manos tan fuertes como AQo u 88 ante un All-in del líder?",
      "options": [
        "Porque AQo tiene menos del 20% de equidad contra un Big Stack",
        "Porque en burbuja está prohibido pagar sin AA o KK",
        "Porque el Bubble Factor dispara la equidad mínima exigida para pagar, protegiendo tu supervivencia"
      ],
      "correctIndex": 2,
      "explanation": "El coste de bustear antes que los cortos añade un Bubble Factor que convierte calls ganadores en fichas en folds obligatorios en dinero ($EV)."
    },
    {
      "type": "slider",
      "position": "MTT MESA FINAL",
      "pot": "ICM SEVERO",
      "villain": "Defensor ante All-in",
      "heroCards": [
        "8s",
        "8d"
      ],
      "boardCards": [],
      "question": "Si un call en Cash requiere 38% de equidad, ¿qué porcentaje aproximado de equidad puede exigirte bajo presión ICM severa (rango 48%–55% de la lección)?",
      "correctPercent": 52,
      "tolerance": 4,
      "explanation": "Bajo ICM severo, el Bubble Factor eleva la equidad necesaria desde ~38% en ChipEV hasta el rango de 48%–55%."
    }
  ],
  "27.3": [
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "MUESTRA: 20 MANOS",
      "villain": "3-Bet 20% en HUD",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [],
      "question": "Tu HUD muestra que un rival tiene 3-Bet del 20%, pero solo tienes 20 manos suyas. ¿Por qué es una fuga crítica jugarte el stack basándote en ese dato?",
      "options": [
        "Porque en 20 manos simplemente pudo recibir buenas cartas dos veces; el 3-Bet requiere cientos de manos para converger",
        "Porque 20% es un 3-Bet muy bajo",
        "Porque el HUD nunca calcula bien el 3-Bet"
      ],
      "correctIndex": 0,
      "explanation": "Confiar el stack a una muestra diminuta de 20–25 manos confunde varianza de cartas recibidas con una tendencia real del oponente."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "CONVERGENCIA",
      "villain": "VPIP y PFR",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [],
      "question": "Según la guía de convergencia del HUD, ¿a partir de cuántas manos empiezan a orientar de forma útil las estadísticas básicas de VPIP y PFR?",
      "options": [
        "Desde 5 manos",
        "Desde 40–60 manos",
        "Solo a partir de 10.000 manos"
      ],
      "correctIndex": 1,
      "explanation": "VPIP y PFR ocurren en casi todas las manos, por lo que empiezan a dar una señal orientativa desde 40–60 manos."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "CONVERGENCIA",
      "villain": "3-Bet y Fold to C-Bet",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "2s"
      ],
      "question": "¿Qué tamaño de muestra mínimo requieren estadísticas de frecuencia media como 3-Bet y Fold to C-Bet para converger?",
      "options": [
        "15–20 manos",
        "Exactamente 50 manos",
        "150–300+ manos"
      ],
      "correctIndex": 2,
      "explanation": "Como el jugador no afronta un spot de 3-Bet o C-Bet en cada mano, necesitas al menos 150–300+ manos para que esas cifras sean fiables."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "CONVERGENCIA",
      "villain": "River y 4-Bet",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Qc",
        "9d",
        "4s",
        "2h",
        "7c"
      ],
      "question": "¿Qué volumen de manos exigen los stats poco frecuentes como apuestas en River o 4-Bet antes de apoyarte en ellos?",
      "options": [
        "1.000+ manos",
        "30–50 manos",
        "100 manos"
      ],
      "correctIndex": 0,
      "explanation": "Los eventos de River y 4-Bet ocurren en una fracción mínima de las manos jugadas, por lo que exigen 1.000+ manos para tener validez."
    },
    {
      "type": "choice",
      "position": "BTN vs BB (SPR 15)",
      "pot": "BOTE: 6bb",
      "villain": "Regular pasivo bombardea 3 calles",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Kh",
        "9c",
        "6d",
        "4s",
        "2h"
      ],
      "question": "En un bote simple con SPR 15, ligas Top Pair (AK en K-9-6-4-2) y un regular pasivo dispara tres apuestas gigantes por tu stack de 100bb. ¿Qué fuga cometes si pagas las tres calles?",
      "options": [
        "Jugar demasiado tight contra un Maníaco",
        "Ceguera de SPR: sobrevalorar una sola pareja en un bote de SPR 15 contra un rival pasivo que representa manos mucho más fuertes",
        "No haber hecho limp preflop con AK"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR 15, pagar 100bb con una sola pareja ante tres barriles de un regular pasivo es un clásico error de sobrevaloración de Top Pair."
    },
    {
      "type": "slider",
      "position": "MTT MESA FINAL",
      "pot": "PRIMA DE RIESGO",
      "villain": "Pot Odds 35% + Prima +10%",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [],
      "question": "En burbuja de Mesa Final, tus Pot Odds en fichas piden 35% de equidad, pero aplicas una Prima de Riesgo ICM de +10%. ¿Qué % de equidad mínima real necesitas para pagar?",
      "correctPercent": 45,
      "tolerance": 3,
      "explanation": "El cálculo mental ICM suma la prima de riesgo (+5% a +15%) directamente a las Pot Odds de fichas: 35% + 10% = 45%."
    }
  ],
  "27.4": [
    {
      "type": "choice",
      "position": "SB vs BTN (100bb)",
      "pot": "PREFLOP OOP",
      "villain": "Diseño de SPR",
      "heroCards": [
        "Qd",
        "Qh"
      ],
      "boardCards": [],
      "question": "Haces 3-Bet OOP con QQ, JJ o AK frente a un stack de 100bb. ¿Por qué subir a 4x–4.5x en vez de 3x es una manipulación estratégica del SPR?",
      "options": [
        "Porque aumenta el SPR a 12 para tener más Implied Odds",
        "Porque obliga al rival a hacer 4-Bet con todo su rango",
        "Porque reduce el SPR en el Flop de ~4.5 a ~3, facilitando meter el stack sin decisiones difíciles en el Turn"
      ],
      "correctIndex": 2,
      "explanation": "Un 3-Bet más grande OOP encoge el SPR del Flop hacia ~3, donde tus overpairs y top pairs fuertes juegan con comodidad por el stack."
    },
    {
      "type": "choice",
      "position": "CO vs BTN (40bb)",
      "pot": "PREFLOP",
      "villain": "Stack corto 40bb",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [],
      "question": "¿Por qué debes cuidar y limitar tus aperturas o 3-Bets con conectores bajos (como 65s) cuando enfrentas stacks cortos de 35bb–45bb?",
      "options": [
        "Porque sin un SPR profundo no tendrás Implied Odds suficientes para rentabilizar sets o proyectos",
        "Porque las escaleras no valen contra stacks cortos",
        "Porque 65s solo puede jugarse desde UTG"
      ],
      "correctIndex": 0,
      "explanation": "Las manos especulativas necesitan poder ganar un stack grande cuando ligan; contra 35bb–45bb el premio máximo es demasiado pequeño."
    },
    {
      "type": "choice",
      "position": "BTN vs CO (IP)",
      "pot": "BOTE: 10bb",
      "villain": "PFR 25% / C-Bet Flop 80% / Turn 38%",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Qh",
        "8c",
        "3s"
      ],
      "question": "Cruzas tres stats del rival: PFR 25%, C-Bet Flop 80% y C-Bet Turn 38%. ¿Qué fuga delata y cómo la explotas?",
      "options": [
        "Solo apuesta el Flop con sets; debes foldear casi todo",
        "Dispara el Flop con casi todo su rango y se rinde en el Turn; flótalo En Posición sin piedad",
        "Siempre hace triple barril de farol; haz check-raise all-in en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "La caída brusca del 80% de C-Bet en Flop al 38% en Turn revela que abandona el bote tras un call en Flop, haciéndolo muy vulnerable al float IP."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 14bb",
      "villain": "WTSD 21% / W$SD 59%",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "4c",
        "2s"
      ],
      "question": "El HUD del rival marca WTSD bajo (21%) combinado con W$SD muy alto (59%). ¿Qué perfil describe exactamente esta lectura cruzada?",
      "options": [
        "Una Calling Station que paga todo hasta el River",
        "Un Maníaco que farolea el 80% de los Rivers",
        "Un jugador ultraconservador que foldea sus parejas medias ante presión y solo llega al showdown con las nuts"
      ],
      "correctIndex": 2,
      "explanation": "Llegar rara vez al showdown (21%) y ganar casi siempre que llega (59%) indica que se rinde demasiado antes del River con manos medias."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 16bb",
      "villain": "WTSD 21% / W$SD 59%",
      "heroCards": [
        "Ts",
        "8s"
      ],
      "boardCards": [
        "Qd",
        "6c",
        "3h",
        "Js"
      ],
      "question": "¿Cuál es el ajuste explotativo principal contra ese rival de WTSD 21% y W$SD 59%?",
      "options": [
        "Atacarlo con barriles múltiples para expulsar todas sus parejas medias",
        "No farolearlo jamás y apostar solo por valor fino",
        "Pagar todos sus Raises en el River porque suele ir de farol"
      ],
      "correctIndex": 0,
      "explanation": "Como sobre-foldea sus manos medias ante presión sostenida, disparar múltiples barriles genera un enorme beneficio por Fold Equity."
    },
    {
      "type": "choice",
      "position": "HUD 6-MAX",
      "pot": "ANÁLISIS",
      "villain": "Estadísticas cruzadas",
      "heroCards": [
        "Kc",
        "Jh"
      ],
      "boardCards": [],
      "question": "¿Por qué advierte la lección que una estadística aislada del HUD puede mentir?",
      "options": [
        "Porque los programas de HUD inventan la mitad de los datos",
        "Porque el verdadero patrón de líneas débiles solo aparece al cruzar dos o tres indicadores relacionados entre sí",
        "Porque solo importa el VPIP y el resto sobra"
      ],
      "correctIndex": 1,
      "explanation": "Por ejemplo, un C-Bet Flop alto puede ser peligroso si sigue apostando en Turn, o muy explotable si cae al 38% en Turn."
    }
  ],
  "27.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO",
      "pot": "PASO 1",
      "villain": "Antes de comprometer stack",
      "heroCards": [
        "Ad",
        "Ks"
      ],
      "boardCards": [],
      "question": "En el protocolo en 3 pasos antes de jugarte la caja, ¿qué debes verificar en el Paso 1 (Contexto ICM / Formato)?",
      "options": [
        "Cuántos jugadores están viendo la mesa como espectadores",
        "Si el rival ganó la mano anterior",
        "Si estás en Cash (ChipEV puro) o si hay burbuja / saltos de premio que exigen prima de equidad extra"
      ],
      "correctIndex": 2,
      "explanation": "Antes de calcular líneas de compromiso, debes saber si cada ficha vale lo mismo (Cash) o si existe presión ICM (MTT)."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO",
      "pot": "PASO 2",
      "villain": "Geometría del stack",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [
        "Jd",
        "7s",
        "3c"
      ],
      "question": "¿Qué operación concreta ejecutas en el Paso 2 del protocolo antes de comprometer tu stack en el Flop?",
      "options": [
        "Dividir Stack Efectivo entre Bote en Flop para obtener el SPR y definir si una sola pareja vale el stack",
        "Multiplicar tus outs por 4",
        "Restar el PFR al VPIP del rival"
      ],
      "correctIndex": 0,
      "explanation": "El SPR en el Flop fija las reglas de compromiso: con SPR bajo una pareja fuerte basta; con SPR alto necesitas manos mucho más fuertes."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO",
      "pot": "PASO 3",
      "villain": "Validación de HUD",
      "heroCards": [
        "As",
        "Tc"
      ],
      "boardCards": [
        "Td",
        "8s",
        "4h"
      ],
      "question": "En el Paso 3 del protocolo, cuando revisas VPIP, PFR y AF del rival para tomar una decisión por el stack, ¿qué comprobación es obligatoria?",
      "options": [
        "Mirar solo el color de la estadística",
        "Verificar siempre el número de manos de la muestra para confirmar que el stat ha convergido",
        "Ignorar el número de manos si el número es extremo"
      ],
      "correctIndex": 1,
      "explanation": "Un stat extremo sin muestra suficiente induce decisiones catastróficas; validar el volumen de manos es parte inseparable del Paso 3."
    },
    {
      "type": "choice",
      "position": "CO vs BB",
      "pot": "BOTE: 12bb",
      "villain": "Stack efectivo: 96bb (SPR 8)",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "5s"
      ],
      "question": "Aplicas el Paso 2: tienes 96bb detrás en un bote de 12bb (SPR = 8) con Top Pair Top Kicker. ¿Cómo interpreta el protocolo este SPR?",
      "options": [
        "Es un SPR bajo donde debes ir All-in inmediatamente en el Flop",
        "Es un SPR imposible en No-Limit Hold'em",
        "Es un SPR alto (>=8) donde una sola pareja sin mejorar ya no basta automáticamente para jugarse todo el stack contra fuerte resistencia"
      ],
      "correctIndex": 2,
      "explanation": "A partir de SPR 8 o superior, comprometer todo el stack con una sola pareja frente a agresión seria suele ser un error grave."
    },
    {
      "type": "choice",
      "position": "MTT BURBUJA",
      "pot": "BOTE: 20bb",
      "villain": "Stack: 60bb / HUD: 18 manos",
      "heroCards": [
        "Js",
        "Jd"
      ],
      "boardCards": [
        "9h",
        "6c",
        "2d"
      ],
      "question": "Estás en burbuja de torneo con SPR 3 y el HUD del rival marca 3-Bet 22% en solo 18 manos. ¿Qué pasos del protocolo te protegen de un error grave?",
      "options": [
        "Paso 1 (aplicar ajuste ICM por burbuja) y Paso 3 (descartar el 3-Bet de 18 manos por muestra insuficiente)",
        "Ninguno; el SPR 3 anula tanto el ICM como la muestra del HUD",
        "Solo el Paso 2 porque el SPR es lo único que importa en torneos"
      ],
      "correctIndex": 0,
      "explanation": "El protocolo funciona integrado: la burbuja eleva la equidad exigida y 18 manos no validan el 3-Bet del rival."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "MAESTRÍA",
      "villain": "Tres coordenadas",
      "heroCards": [
        "Ah",
        "As"
      ],
      "boardCards": [],
      "question": "Según la síntesis maestra de la Unidad 27, ¿qué tres coordenadas lee un maestro más allá de sus dos cartas?",
      "options": [
        "La suerte del día, la hora del torneo y el número de mesa",
        "La geometría de stacks (SPR), el valor monetario real de las fichas (ICM) y la huella estadística del oponente (HUD)",
        "Solo el rango preflop de UTG, el tamaño de la ciega y el rake"
      ],
      "correctIndex": 1,
      "explanation": "Combinar SPR, ICM y HUD evita errores de stack completo y revela los puntos de máxima presión rentable en la mesa."
    }
  ],
  "28.1": [
    {
      "type": "choice",
      "position": "CASH GAME",
      "pot": "VARIANZA",
      "villain": "Desviación estándar",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "En No-Limit Hold'em Cash, ¿en qué rango ronda la desviación estándar típica que explica por qué el corto plazo es tan volátil?",
      "options": [
        "5–10 bb/100",
        "200–300 bb/100",
        "80–100 bb/100"
      ],
      "correctIndex": 2,
      "explanation": "Con una desviación estándar de 80–100 bb/100 frente a winrates de +5 bb/100, la varianza domina por completo las muestras cortas."
    },
    {
      "type": "choice",
      "position": "CASH GAME",
      "pot": "DOWNSWING",
      "villain": "Ganador de +5 bb/100",
      "heroCards": [
        "Qh",
        "Qc"
      ],
      "boardCards": [],
      "question": "Incluso para un ganador sólido de +5 bb/100, ¿qué magnitud de racha negativa (downswing) es completamente normal desde el punto de vista matemático?",
      "options": [
        "Downswings de 15 a 25 cajas y tramos de 20.000 a 40.000 manos en empate o pérdida",
        "Como máximo perder 2 cajas en un año",
        "Nunca puede terminar en negativo un tramo de 5.000 manos"
      ],
      "correctIndex": 0,
      "explanation": "La matemática de la varianza implica que rachas de 15–25 cajas y 20k–40k manos sin ganar ocurren con normalidad incluso en ganadores sólidos."
    },
    {
      "type": "choice",
      "position": "CASH GAME",
      "pot": "MUESTRA",
      "villain": "Sesión de 500 manos",
      "heroCards": [
        "Kc",
        "Ks"
      ],
      "boardCards": [],
      "question": "Según la analogía de la lección, ¿a qué equivale estadísticamente juzgar tu nivel de póker por el resultado de una sesión de 500 manos?",
      "options": [
        "A una prueba científica definitiva de tu winrate real",
        "A juzgar si una moneda está trucada tras solo tres lanzamientos",
        "A jugar un año completo de volumen profesional"
      ],
      "correctIndex": 1,
      "explanation": "500 manos es puro ruido estadístico frente a una desviación estándar de 80–100 bb/100."
    },
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "NL50 CASH",
      "villain": "1 caja = $50",
      "heroCards": [
        "Ad",
        "Ah"
      ],
      "boardCards": [],
      "question": "Aplicando la regla estándar de Cash (30 a 50 buy-ins), ¿qué bankroll necesitas para jugar NL50 ($50 por caja de 100bb) con seguridad?",
      "options": [
        "$300 a $500",
        "$10.000 a $20.000",
        "$1.500 a $2.500"
      ],
      "correctIndex": 2,
      "explanation": "30 × $50 = $1.500 y 50 × $50 = $2.500; ese colchón absorbe los downswings normales del nivel."
    },
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "MTT TORNEOS",
      "villain": "Estructura de premios",
      "heroCards": [
        "Js",
        "Jh"
      ],
      "boardCards": [],
      "question": "¿En qué porcentaje de plazas se concentra la mayor parte del dinero en los MTTs, obligando a mantener 100 a 200+ buy-ins?",
      "options": [
        "En el top 1%–3% de plazas",
        "En el top 40% de los inscritos",
        "Se reparte por igual entre la mitad del torneo"
      ],
      "correctIndex": 0,
      "explanation": "Como casi todo el retorno llega en el top 1%–3%, puedes encadenar largas rachas sin grandes cobros incluso jugando excelente."
    },
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "TEORÍA",
      "villain": "Riesgo de Ruina",
      "heroCards": [
        "Td",
        "Ts"
      ],
      "boardCards": [],
      "question": "¿Cuál es el propósito matemático fundamental del Bankroll Management?",
      "options": [
        "Aumentar la probabilidad de ligar sets en el Flop",
        "Absorber la varianza inevitable manteniendo un Riesgo de Ruina cercano al 0%",
        "Evitar tener que estudiar estrategia postflop"
      ],
      "correctIndex": 1,
      "explanation": "La banca es tu herramienta de trabajo para sobrevivir a las rachas matemáticas adversas sin quebrar."
    }
  ],
  "28.2": [
    {
      "type": "choice",
      "position": "SHOT-TAKING",
      "pot": "BANCA: 45 CAJAS",
      "villain": "Regla base: 40 cajas",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [],
      "question": "Tu regla base es 40 cajas de tu nivel actual y acumulas 45 cajas equivalentes. ¿Cómo ejecuta un profesional el protocolo de Shot-Taking?",
      "options": [
        "Sube al siguiente nivel arriesgando 25 cajas de golpe",
        "Espera a tener 200 cajas de Cash antes de probar el siguiente nivel",
        "Toma un shot controlado de 3 a 5 cajas en el nivel superior, eligiendo horarios blandos"
      ],
      "correctIndex": 2,
      "explanation": "El Shot-Taking controlado te permite ascender con red de seguridad arriesgando solo el excedente (3–5 cajas) en las mejores mesas."
    },
    {
      "type": "choice",
      "position": "SHOT-TAKING",
      "pot": "DESCENSO",
      "villain": "Shot fallido (-4 cajas)",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [],
      "question": "Tu shot controlado en el nivel superior sale mal y pierdes las 4–5 cajas asignadas. ¿Cuál es la acción obligatoria?",
      "options": [
        "Bajar inmediatamente y de forma automática a tu nivel base a reconstruir, sin excepción ni ego",
        "Jugar 5 cajas más en el nivel superior para recuperarte rápido",
        "Cambiar a torneos turbo más caros"
      ],
      "correctIndex": 0,
      "explanation": "La red de seguridad solo funciona si bajas sin ego en el instante exacto en que se agota el presupuesto del shot."
    },
    {
      "type": "choice",
      "position": "PSICOLOGÍA",
      "pot": "TILT",
      "villain": "Definición técnica",
      "heroCards": [
        "Ah",
        "Kc"
      ],
      "boardCards": [],
      "question": "¿Cuál es la definición técnica exacta de Tilt enseñada en esta lección?",
      "options": [
        "Solo enfadarse y golpear el teclado tras perder con AA",
        "Cualquier estado emocional que degrada la calidad técnica de tus decisiones respecto a tu A-Game",
        "Perder más de 3 cajas en una misma semana"
      ],
      "correctIndex": 1,
      "explanation": "El Tilt incluye tanto la ira como la euforia o la apatía: todo estado emocional que te saca de tu A-Game técnico."
    },
    {
      "type": "choice",
      "position": "PSICOLOGÍA",
      "pot": "BAD BEATS",
      "villain": "Tilt de Injusticia / Venganza",
      "heroCards": [
        "Ac",
        "As"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "3h",
        "2c",
        "8d"
      ],
      "question": "Un rival te liga un 2-outer en el River y empiezas a sentir que te deben un bote, abres manos basura y buscas cazar a ese jugador. ¿Qué tipo de Tilt estás sufriendo?",
      "options": [
        "Winner's Tilt",
        "Disciplina de A-Game",
        "Tilt de Injusticia / Venganza"
      ],
      "correctIndex": 2,
      "explanation": "El Tilt de Injusticia o Venganza te impulsa a forzar botes contra el rival que te ganó, pagando de más y destruyendo tu EV."
    },
    {
      "type": "choice",
      "position": "PSICOLOGÍA",
      "pot": "SESIÓN: +4 CAJAS",
      "villain": "Winner's Tilt",
      "heroCards": [
        "9d",
        "6d"
      ],
      "boardCards": [],
      "question": "Vas ganando +4 cajas en la sesión, te sientes invencible y empiezas a pagar subidas con manos especulativas caras pensando que es dinero de la casa. ¿Qué fenómeno es?",
      "options": [
        "Winner's Tilt (Tilt del Ganador), igual de peligroso que el tilt por perder",
        "Shot-Taking agresivo óptimo",
        "Equilibrio de Nash dinámico"
      ],
      "correctIndex": 0,
      "explanation": "El dinero ganado ya es parte de tu bankroll; relajar tu selección preflop por euforia regala ganancias reales."
    },
    {
      "type": "choice",
      "position": "SHOT-TAKING",
      "pot": "HORARIOS",
      "villain": "Selección de mesa",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [],
      "question": "¿Por qué el protocolo de Shot-Taking recomienda probar el nivel superior específicamente en horarios blandos?",
      "options": [
        "Porque hay menos rake en horario nocturno",
        "Porque enfrentarte a mesas más suaves aumenta tu EV esperado y reduce el riesgo de fallar el shot durante la transición",
        "Porque en horarios blandos no existen los bad beats"
      ],
      "correctIndex": 1,
      "explanation": "Elegir mesas con mayor proporción de recreacionales facilita que el salto de nivel sea rentable desde las primeras sesiones."
    }
  ],
  "28.3": [
    {
      "type": "choice",
      "position": "PSICOLOGÍA",
      "pot": "3:00 A.M. (-2 CAJAS)",
      "villain": "Stuck Mindset",
      "heroCards": [
        "Qs",
        "Jh"
      ],
      "boardCards": [],
      "question": "Llevas horas jugando, estás cansado a las 3 a.m. y vas -2 cajas, pero decides alargar la sesión hasta quedar en cero. ¿Por qué esta mentalidad (Stuck Mindset) es tan destructiva?",
      "options": [
        "Porque la sala cierra el cajero a las 4 a.m.",
        "Porque nunca se pueden recuperar 2 cajas en póker",
        "Porque el póker es una única sesión continua de por vida; seguir jugando tu C-Game cansado tiene expectativa negativa"
      ],
      "correctIndex": 2,
      "explanation": "El cierre diario es arbitrario; jugar cansado para maquillar el saldo de hoy convierte pequeñas pérdidas normales en pérdidas masivas."
    },
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "FUGA CRÍTICA",
      "villain": "Quiebra de banca",
      "heroCards": [
        "Ad",
        "Td"
      ],
      "boardCards": [],
      "question": "Según la lección, ¿cuál es la causa número uno por la que jugadores con talento técnico quiebran su bankroll repetidamente?",
      "options": [
        "Subir de nivel en caliente para intentar recuperar pérdidas rápido",
        "No usar un HUD de pago",
        "Foldear demasiado en la Ciega Pequeña"
      ],
      "correctIndex": 0,
      "explanation": "Subir fuera de banca en estado emocional combina peor juego (C-Game) con apuestas mayores, destruyendo meses de trabajo."
    },
    {
      "type": "choice",
      "position": "STOP-LOSS",
      "pot": "CALIDAD DE DECISIÓN",
      "villain": "Disparador emocional",
      "heroCards": [
        "Kc",
        "9c"
      ],
      "boardCards": [
        "Qh",
        "7d",
        "2s"
      ],
      "question": "¿Qué señal exacta debe activar tu Stop-Loss técnico/emocional durante una sesión?",
      "options": [
        "Perder cualquier bote de más de 20bb",
        "Detectar dos errores seguidos provocados por emoción, clic impulsivo o fatiga mental",
        "Que te repartan dos manos malas seguidas"
      ],
      "correctIndex": 1,
      "explanation": "El Stop-Loss de calidad se activa por deterioro en tu proceso de pensamiento (dos errores emocionales o por fatiga), no solo por resultados."
    },
    {
      "type": "choice",
      "position": "STOP-LOSS",
      "pot": "SESIÓN: +3 CAJAS",
      "villain": "Fatiga mental",
      "heroCards": [
        "Ah",
        "8d"
      ],
      "boardCards": [],
      "question": "Vas ganando +3 cajas hoy, pero notas que acabas de cometer dos errores seguidos por fatiga mental y clics impulsivos. ¿Qué debes hacer?",
      "options": [
        "Seguir jugando porque vas en positivo y aún no pierdes dinero",
        "Subir un nivel aprovechando la buena racha",
        "Marcar Sit Out Next BB y cerrar las mesas de inmediato"
      ],
      "correctIndex": 2,
      "explanation": "El Stop-Loss de calidad de decisión aplica incluso cuando vas ganando: seguir jugando en C-Game regala tu EV acumulado."
    },
    {
      "type": "choice",
      "position": "STOP-LOSS",
      "pot": "RED NUMÉRICA",
      "villain": "Tope de seguridad",
      "heroCards": [
        "Jd",
        "Ts"
      ],
      "boardCards": [],
      "question": "Como complemento al Stop-Loss emocional, ¿qué red de seguridad numérica recomienda la lección en mesas Cash?",
      "options": [
        "Un tope máximo de 4–5 cajas que obliga a una pausa mínima de 30 minutos fuera de pantalla para auditar si sigues en A-Game",
        "Un tope de 1 caja y dejar el póker durante un mes",
        "No poner ningún tope numérico jamás"
      ],
      "correctIndex": 0,
      "explanation": "Una pausa obligatoria de 30 minutos tras caer 4–5 cajas corta el piloto automático y te permite evaluar fríamente tu estado mental."
    },
    {
      "type": "choice",
      "position": "PSICOLOGÍA",
      "pot": "IMPACTO EV",
      "villain": "Asimetría ganancia/pérdida",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [],
      "question": "¿Qué realidad matemática sobre el descontrol ilustra la lección al comparar un ganador de +5 bb/100 con una sesión de Tilt?",
      "options": [
        "Que una sesión de Tilt solo cuesta media caja",
        "Que un mes entero de estudio disciplinado (+15 cajas) puede destruirse en apenas dos horas de descontrol",
        "Que el Tilt se compensa jugando más mesas a la vez"
      ],
      "correctIndex": 1,
      "explanation": "Ganar a +5 bb/100 exige disciplina constante, pero unas pocas horas jugando fuera de control y fuera de banca borran todo el mes."
    }
  ],
  "28.4": [
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "ZOOM / FAST-FOLD",
      "villain": "Winrate estrecho (2–4 bb/100)",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [],
      "question": "Juegas mesas Zoom/Fast-Fold o 6-Max muy duros donde tu winrate esperado es más estrecho (2–4 bb/100). ¿A cuántas cajas debes elevar tu bankroll?",
      "options": [
        "15–20 cajas",
        "Exactamente 30 cajas igual que en mesas blandas",
        "50–70 cajas, porque un winrate menor amplifica la duración y profundidad de los downswings"
      ],
      "correctIndex": 2,
      "explanation": "A menor winrate esperado, mayor es la probabilidad de downswings largos y profundos, exigiendo un colchón de 50–70 buy-ins."
    },
    {
      "type": "choice",
      "position": "BANKROLL",
      "pot": "MTT TURBO / PKO",
      "villain": "Fields de 1.000+ jugadores",
      "heroCards": [
        "Kd",
        "Jd"
      ],
      "boardCards": [],
      "question": "Si juegas MTTs de fields gigantes (1.000+ jugadores) o formatos Turbo/PKO, ¿qué rango de bankroll recomienda la lección?",
      "options": [
        "150–250 buy-ins",
        "50–75 buy-ins",
        "30–40 buy-ins"
      ],
      "correctIndex": 0,
      "explanation": "Los fields masivos y las estructuras rápidas disparan la varianza respecto a torneos pequeños de 150 jugadores, exigiendo 150–250 buy-ins."
    },
    {
      "type": "choice",
      "position": "RUTINA EN SESIÓN",
      "pot": "BOTE DUDOSO",
      "villain": "Gestión de atención",
      "heroCards": [
        "Ah",
        "Qh"
      ],
      "boardCards": [
        "Kc",
        "9h",
        "4h",
        "2d",
        "Ts"
      ],
      "question": "Acabas de perder un bote grande y complejo en medio de tu sesión activa. ¿Cuál es la rutina profesional correcta en ese instante?",
      "options": [
        "Abrir el solver y analizar la mano durante 10 minutos mientras sigues sentado en las otras mesas",
        "Marcar la mano con el botón Tag Hand y seguir concentrado en las mesas activas",
        "Escribirle por el chat al rival explicándole por qué jugó mal"
      ],
      "correctIndex": 1,
      "explanation": "Etiquetar la mano te permite revisarla después con calma sin distraerte ni alimentar el tilt en caliente."
    },
    {
      "type": "choice",
      "position": "RUTINA EN SESIÓN",
      "pot": "ANÁLISIS EN CALIENTE",
      "villain": "Doble perjuicio",
      "heroCards": [
        "Qs",
        "Ts"
      ],
      "boardCards": [
        "Jd",
        "8c",
        "3s",
        "4h",
        "Kd"
      ],
      "question": "¿Por qué prohíbe la lección analizar manos largas mientras sigues jugando la sesión?",
      "options": [
        "Porque el historial de manos se borra si lo abres",
        "Porque está prohibido revisar manos propias",
        "Porque roba atención de tus mesas activas y alimenta el tilt si perdiste el bote"
      ],
      "correctIndex": 2,
      "explanation": "Dividir tu atención empeora las decisiones en tiempo real y revivir una pérdida en caliente dispara el tilt."
    },
    {
      "type": "slider",
      "position": "ESTUDIO FUERA DE MESA",
      "pot": "RUTINA PRO",
      "villain": "Estudio en frío",
      "heroCards": [
        "As",
        "Js"
      ],
      "boardCards": [],
      "question": "¿Qué porcentaje aproximado de tu tiempo total dedicado al póker recomienda la lección reservar al estudio en frío (rango 20%–30%)?",
      "correctPercent": 25,
      "tolerance": 5,
      "explanation": "Dedicar un 20%–30% de tu tiempo total al estudio en frío (al día siguiente) acelera tu winrate y consolida tu juego mental."
    },
    {
      "type": "choice",
      "position": "ESTUDIO EN FRÍO",
      "pot": "REVISIÓN AL DÍA SIGUIENTE",
      "villain": "Selección de manos",
      "heroCards": [
        "9c",
        "8c"
      ],
      "boardCards": [
        "Tc",
        "6d",
        "2s",
        "Kh",
        "4d"
      ],
      "question": "Al revisar tus manos marcadas en frío al día siguiente, ¿qué tipo de spots debes filtrar y priorizar primero?",
      "options": [
        "Tus decisiones recurrentes de alto impacto (defensa de BB, C-Bets, calls en River)",
        "Únicamente los coolers inevitables como KK vs AA preflop",
        "Solo las manos en las que ganaste el bote"
      ],
      "correctIndex": 0,
      "explanation": "Los coolers inevitables casi no enseñan nada; corregir tus spots frecuentes (BB, C-Bet, River) es lo que eleva tu winrate."
    }
  ],
  "28.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO BLINDAJE",
      "pot": "PASO 1 (PRE-SESIÓN)",
      "villain": "Checklist previo",
      "heroCards": [
        "Ad",
        "Kd"
      ],
      "boardCards": [],
      "question": "¿Qué dos comprobaciones inquebrantables exige el Paso 1 (Pre-Sesión) del protocolo de blindaje?",
      "options": [
        "Comprobar que ganaste el día anterior y abrir el máximo de mesas posible",
        "Confirmar que el nivel elegido respeta tu regla de Bankroll y que estás descansado",
        "Revisar el cajero diez veces y jugar aunque tengas sueño"
      ],
      "correctIndex": 1,
      "explanation": "Nunca inicies una sesión fuera de banca ni con fatiga previa: ambos factores destruyen tu EV antes de la primera mano."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO BLINDAJE",
      "pot": "PASO 2 (EN SESIÓN)",
      "villain": "Monitoreo de calidad",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Qd",
        "8h",
        "3c",
        "5s"
      ],
      "question": "En el Paso 2 (Durante Sesión), ¿qué indicadores concretos monitoreas para comprobar que sigues en A-Game?",
      "options": [
        "Si vas ganando dinero en la gráfica en tiempo real",
        "Cuántas veces has ligado pareja en los últimos 10 minutos",
        "Tu calidad de pensamiento: si sigues realizando conteo de combos y lectura de sizings con claridad"
      ],
      "correctIndex": 2,
      "explanation": "Monitorear el proceso técnico (combos y sizings) detecta el cansancio o el tilt antes de que se traduzcan en pérdidas graves."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO BLINDAJE",
      "pot": "PASO 3 (POST-SESIÓN)",
      "villain": "Cierre limpio",
      "heroCards": [
        "Qc",
        "Tc"
      ],
      "boardCards": [],
      "question": "Al terminar tu sesión (Paso 3), ¿qué hábito perjudicial debes evitar para proteger tu estabilidad mental?",
      "options": [
        "Mirar el cajero a cada minuto obsesionándote con el saldo de corto plazo",
        "Cerrar el software sin mirar el cajero a cada minuto",
        "Anotar dudas técnicas para el día siguiente"
      ],
      "correctIndex": 0,
      "explanation": "Obsesionarse con el cajero minuto a minuto refuerza el pensamiento orientado a resultados y dispara la ansiedad por varianza."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO BLINDAJE",
      "pot": "PASO 3 (POST-SESIÓN)",
      "villain": "Revisión técnica",
      "heroCards": [
        "As",
        "9s"
      ],
      "boardCards": [
        "Ks",
        "7c",
        "4s",
        "2d",
        "Qh"
      ],
      "question": "¿Cuántas manos dudosas recomienda seleccionar el Paso 3 al cerrar cada sesión para tu revisión técnica posterior?",
      "options": [
        "50 manos al azar",
        "3 manos dudosas",
        "Ninguna; solo hay que jugar volumen"
      ],
      "correctIndex": 1,
      "explanation": "Seleccionar 3 manos dudosas al cierre crea un hábito sostenible y constante de mejora técnica."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO BLINDAJE",
      "pot": "EN SESIÓN",
      "villain": "Pérdida de foco",
      "heroCards": [
        "Jd",
        "9d"
      ],
      "boardCards": [
        "Ts",
        "6c",
        "2h"
      ],
      "question": "En mitad de tu sesión notas que dejaste de contar combos y leer sizings y solo estás pulsando botones por inercia. ¿Qué exige el Paso 2?",
      "options": [
        "Abrir dos mesas más para despejarte",
        "Esperar a perder 3 cajas antes de cerrar",
        "Activar tu Stop-Loss emocional de inmediato ante ese rastro de Tilt o fatiga"
      ],
      "correctIndex": 2,
      "explanation": "Perder la capacidad de pensar en combos y sizings es una señal inequívoca de salida del A-Game: activa el Stop-Loss."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "UNIDAD 28",
      "villain": "Sostenibilidad",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [],
      "question": "Según la síntesis maestra de la Unidad 28, ¿por qué la ventaja técnica más brillante del mundo puede llegar a valer cero?",
      "options": [
        "Porque la destruyes si juegas fuera de banca o bajo los efectos del Tilt",
        "Porque la teoría GTO cambia todos los lunes",
        "Porque el rake siempre supera cualquier winrate posible"
      ],
      "correctIndex": 0,
      "explanation": "Sin respeto por la varianza, bankroll adecuado y stop-loss emocional, el mejor conocimiento técnico no se convierte en ganancias sostenibles."
    }
  ],
  "29.1": [
    {
      "type": "choice",
      "position": "TEORÍA DE JUEGOS",
      "pot": "NASH HU",
      "villain": "Suma cero sin rake",
      "heroCards": [
        "As",
        "Kh"
      ],
      "boardCards": [],
      "question": "En un juego Heads-Up de suma cero (sin rake), ¿qué garantía matemática te ofrece jugar la estrategia de Equilibrio de Nash?",
      "options": [
        "Garantiza ganar el 100% de las manos que juegues",
        "Garantiza como mínimo un EV inexpugnable: tu peor resultado posible incluso contra el mejor jugador del mundo es el valor teórico del juego",
        "Te obliga a igualar siempre los errores del rival"
      ],
      "correctIndex": 1,
      "explanation": "El Equilibrio de Nash fija un suelo matemático inviolable de expectativa: ningún oponente puede explotarte para bajarte de ese valor."
    },
    {
      "type": "choice",
      "position": "TEORÍA DE JUEGOS",
      "pot": "DESVÍO DE NASH",
      "villain": "Rival imperfecto",
      "heroCards": [
        "Qd",
        "Js"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "3s",
        "5h",
        "2c"
      ],
      "question": "Si tu rival se desvía del Equilibrio de Nash (por ejemplo, farolea de más o defiende de menos), ¿qué ocurre matemáticamente?",
      "options": [
        "Su EV aumenta automáticamente contra cualquier estrategia",
        "El juego deja de tener valor esperado",
        "O bien pierde EV automáticamente contra tu estrategia de Nash, o habilita una explotación aún más letal por tu parte"
      ],
      "correctIndex": 2,
      "explanation": "Desviarse de Nash nunca mejora el EV contra un oponente en equilibrio; solo regala EV pasivamente o abre la puerta a una explotación mayor."
    },
    {
      "type": "choice",
      "position": "CLAIRVOYANCE [0,1]",
      "pot": "RIVER",
      "villain": "Polarizado vs Capeado",
      "heroCards": [
        "Ac",
        "Ah"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "6s",
        "4h",
        "2d"
      ],
      "question": "En el modelo clásico de Clairvoyance (Juego de Clarividencia, [0,1]) en el River, ¿qué estructura de rango tiene cada jugador?",
      "options": [
        "El Jugador A tiene un rango perfectamente polarizado (Nuts absolutas o Aire total) y el Jugador B solo tiene Bluff-Catchers medios (rango capeado)",
        "Ambos jugadores tienen exactamente los mismos Bluff-Catchers",
        "El Jugador A solo tiene parejas bajas y el Jugador B tiene todas las nuts"
      ],
      "correctIndex": 0,
      "explanation": "Clairvoyance aísla la asimetría fundamental del póker moderno: un rango polarizado con nuts frente a un rango capeado sin nuts."
    },
    {
      "type": "choice",
      "position": "CLAIRVOYANCE [0,1]",
      "pot": "RIVER",
      "villain": "Información perfecta de estructura",
      "heroCards": [
        "Ks",
        "Qh"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "5s",
        "3c",
        "2h"
      ],
      "question": "En el Juego de Clairvoyance, aunque el Jugador B (capeado) conozca con total certeza la estructura exacta del rango polarizado de A, ¿cuál es el resultado matemático?",
      "options": [
        "B siempre neutraliza a A y gana más de la mitad del bote",
        "A captura igualmente una ganancia positiva garantizada del bote",
        "El bote se reparte exactamente 50/50 sin importar el stack"
      ],
      "correctIndex": 1,
      "explanation": "Incluso con conocimiento perfecto de la composición del rango polarizado, el rango capeado es estructuralmente indefendible."
    },
    {
      "type": "choice",
      "position": "CLAIRVOYANCE [0,1]",
      "pot": "RIVER OVERBET",
      "villain": "Efecto del stack",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Qd",
        "Jh",
        "Th",
        "4c",
        "2s"
      ],
      "question": "En el modelo de Clairvoyance, ¿cómo influye el tamaño del stack disponible para overbetear en la porción del bote que conquista el jugador polarizado?",
      "options": [
        "El tamaño del stack no altera el EV del jugador polarizado",
        "Solo las apuestas pequeñas de 25% Pot generan ganancia contra un rango capeado",
        "Cuanto mayor es el stack disponible para overbetear, mayor porción del bote conquista el rango polarizado frente al capeado"
      ],
      "correctIndex": 2,
      "explanation": "Un stack más profundo permite Overbets mayores que exigen más valor y habilitan más faroles proporcionales, exprimiendo aún más al rango capeado."
    },
    {
      "type": "choice",
      "position": "TEORÍA DE JUEGOS",
      "pot": "POLARIZACIÓN",
      "villain": "Aplicación práctica",
      "heroCards": [
        "Ad",
        "5d"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "6d",
        "2c",
        "3d"
      ],
      "question": "¿Qué gran principio estratégico del póker moderno queda demostrado por el Juego de Clairvoyance?",
      "options": [
        "Por qué conservar las nuts (no quedar capeado) y polarizar contra rangos capeados es la base del juego moderno",
        "Que nunca se debe farolear en el River",
        "Que los Bluff-Catchers siempre deben subir en el River"
      ],
      "correctIndex": 0,
      "explanation": "Clairvoyance prueba matemáticamente por qué la ventaja de nuts permite aplicar presión letal mediante polarización y Overbets."
    }
  ],
  "29.2": [
    {
      "type": "choice",
      "position": "SB vs BB (12bb)",
      "pot": "STACK CORTO",
      "villain": "Min-raise vs Push/Fold",
      "heroCards": [
        "Ks",
        "9d"
      ],
      "boardCards": [],
      "question": "Con 12bb efectivos en SB vs BB, ¿por qué abrir a 2bb y jugar postflop suele ser inferior a la estrategia Nash Push/Fold?",
      "options": [
        "Porque con menos de 15bb no está permitido hacer min-raise",
        "Porque abrir a 2bb regala realización de equidad al rival o te compromete sin fold equity",
        "Porque el min-raise siempre gana menos cuando ligas pareja"
      ],
      "correctIndex": 1,
      "explanation": "Con <=15bb, abrir pequeño deja a la BB realizar su equidad barato o te deja atado al bote sin poder expulsar sus manos medias."
    },
    {
      "type": "slider",
      "position": "SB vs BB (10bb)",
      "pot": "NASH PUSH/FOLD",
      "villain": "Rango de Shove en SB",
      "heroCards": [
        "Qh",
        "7s"
      ],
      "boardCards": [],
      "question": "En SB vs BB con 10bb efectivos, ¿qué porcentaje aproximado de la baraja empuja All-in la SB según el equilibrio de Nash (55%–60%)?",
      "correctPercent": 58,
      "tolerance": 4,
      "explanation": "En 10bb SB vs BB, Nash empuja All-in más del 55%–60% de la baraja (pares, Ases, Reyes suited, conectores y damas/jotas amplias)."
    },
    {
      "type": "slider",
      "position": "SB vs BB (10bb)",
      "pot": "NASH PUSH/FOLD",
      "villain": "Rango de Call en BB",
      "heroCards": [
        "Kd",
        "8c"
      ],
      "boardCards": [],
      "question": "En ese mismo duelo SB vs BB con 10bb, ¿qué porcentaje aproximado de manos puede pagar de forma rentable la BB según Nash (35%–38%)?",
      "correctPercent": 37,
      "tolerance": 3,
      "explanation": "Aunque la SB empuje cerca del 58%, la BB solo puede pagar rentable alrededor del 35%–38% debido al riesgo de pagar con manos dominadas."
    },
    {
      "type": "choice",
      "position": "BTN (10bb)",
      "pot": "NASH PUSH/FOLD",
      "villain": "Ventaja del All-in",
      "heroCards": [
        "As",
        "6c"
      ],
      "boardCards": [],
      "question": "¿Qué doble ventaja estratégica consigue ir All-in directo en lugar de abrir pequeño con 10bb?",
      "options": [
        "Ocultas tu stack y reduces el tamaño del bote",
        "Evitas tener que ir al showdown",
        "Realizas el 100% de tu equidad y maximizas la presión sobre las manos medias del defensor"
      ],
      "correctIndex": 2,
      "explanation": "Nadie puede sacarte del bote postflop (100% realización de equidad) y obligas al rival a foldear manos que tenían buena equidad contra ti."
    },
    {
      "type": "choice",
      "position": "CO vs BTN (100bb)",
      "pot": "BOTE: 11bb",
      "villain": "BTN solo paga preflop y Flop",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "As",
        "Td",
        "4c"
      ],
      "question": "Abres en CO, BTN solo paga preflop, y en flop As Td 4c solo paga tu C-Bet de 33%. ¿Qué manos clave ha capado BTN de su rango?",
      "options": [
        "AA, KK, QQ y AK (por no 3-Betear preflop) y los sets de TT y 44 si los sube a menudo en Flop, dejando su techo en AQ/AJ",
        "Todas sus manos débiles con un As",
        "Ninguna; su rango sigue igual de fuerte que el de CO"
      ],
      "correctIndex": 0,
      "explanation": "Al tomar líneas pasivas preflop y en Flop, BTN elimina las nuts de su rango mientras CO conserva AA, TT, ATs y AK."
    },
    {
      "type": "choice",
      "position": "CO vs BTN (100bb)",
      "pot": "BOTE: 18bb",
      "villain": "Rango capeado de BTN",
      "heroCards": [
        "As",
        "Ac"
      ],
      "boardCards": [
        "Ad",
        "Ts",
        "4c",
        "2h",
        "7c"
      ],
      "question": "En esa misma mano (CO vs BTN capeado con techo AQ/AJ en As Td 4c 2h 7c), ¿qué línea de CO recrea el Juego de Clairvoyance para triturar su rango?",
      "options": [
        "Check-Call en Turn y Check-Back en River",
        "Aplicar Overbet en el Turn y Shove en el River",
        "Apostar 25% Pot en Turn y 25% Pot en River"
      ],
      "correctIndex": 1,
      "explanation": "Polarizar con Overbet en Turn y Shove en River explota al máximo la asimetría entre tus nuts (AA, TT, ATs) y sus bluff-catchers capeados."
    }
  ],
  "29.3": [
    {
      "type": "choice",
      "position": "BB vs BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "Auto-capeo",
      "heroCards": [
        "8s",
        "8d"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s",
        "Jh",
        "2c"
      ],
      "question": "Si subes el 100% de tus sets en el Flop y apuestas el 100% de tus colores en el Turn, ¿qué fuga crítica creas en tu estrategia?",
      "options": [
        "Ganas demasiado dinero en el Flop y asustas a la mesa",
        "No hay ninguna fuga; jugar siempre rápido tus monstruos es GTO puro",
        "Tu línea de Check-Call llega al River 100% capeada y los buenos regulares te destrozarán a base de Overbets"
      ],
      "correctIndex": 2,
      "explanation": "Auto-capear todas tus líneas pasivas elimina las nuts de tu rango de Check-Call, dejándote indefenso en Turn y River."
    },
    {
      "type": "choice",
      "position": "MTT 6-MAX (10bb)",
      "pot": "CO CON ICM",
      "villain": "Tablas Nash HU",
      "heroCards": [
        "Qs",
        "8s"
      ],
      "boardCards": [],
      "question": "¿Por qué es un error conceptual grave aplicar directamente una tabla Nash Heads-Up Push/Fold en una mesa 6-Max de torneo con ICM?",
      "options": [
        "Porque las tablas puras de Nash HU ignoran a los jugadores que faltan por hablar y el coste ICM de bustear",
        "Porque las tablas HU solo sirven con 100bb",
        "Porque en 6-Max nunca se puede ir All-in con 10bb"
      ],
      "correctIndex": 0,
      "explanation": "Más rivales por hablar aumentan el riesgo de chocar con una mano fuerte, y el ICM penaliza severamente la eliminación."
    },
    {
      "type": "choice",
      "position": "BB vs CO (RIVER)",
      "pot": "BOTE: 30bb",
      "villain": "Rival apuesta 100% Pot (0% farol)",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Qh",
        "9s",
        "5c",
        "2d",
        "7s"
      ],
      "question": "En el River el rival apuesta el bote (100% Pot) con 0% de faroles (solo nuts). ¿Qué haría la estrategia de Nash y qué ocurriría?",
      "options": [
        "Nash foldearía el 100% de sus manos",
        "Nash pagaría el 50% (MDF) para no ser explotada por faroles y perdería dinero en cada call",
        "Nash haría Raise All-in con todos sus Bluff-Catchers"
      ],
      "correctIndex": 1,
      "explanation": "Nash defiende el MDF (50% ante apuesta del bote) asumiendo un rival equilibrado; contra 0% de faroles, esos calls pierden dinero."
    },
    {
      "type": "slider",
      "position": "BB vs CO (RIVER)",
      "pot": "BOTE: 30bb",
      "villain": "Rival apuesta 100% Pot (0% farol)",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Kh",
        "8s",
        "4c",
        "3d",
        "6s"
      ],
      "question": "En ese mismo River donde el rival apuesta el bote con 0% de faroles (solo nuts), ¿qué porcentaje de tus Bluff-Catchers foldea la Mejor Respuesta (Best Response)?",
      "correctPercent": 100,
      "tolerance": 2,
      "explanation": "Contra un rango compuesto únicamente por nuts (0% faroles), la Best Response foldea el 100% de los Bluff-Catchers y ahorra una fortuna."
    },
    {
      "type": "choice",
      "position": "TEORÍA DE JUEGOS",
      "pot": "NASH vs EXPLOTACIÓN",
      "villain": "Rival con desvío fijo",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Jh",
        "7c",
        "2s",
        "5d",
        "9c"
      ],
      "question": "¿Cómo debe combinar un profesional el Equilibrio de Nash y la Mejor Respuesta (Best Response)?",
      "options": [
        "Ignorar completamente Nash y jugar solo por intuición",
        "Jugar Nash estricto incluso sabiendo que el rival nunca farolea",
        "Usar Nash para entender el punto de equilibrio y blindar rangos, y pivotar hacia la Best Response en cuanto el rival revele un desvío fijo"
      ],
      "correctIndex": 2,
      "explanation": "Nash es tu brújula y tu escudo; la Best Response es tu espada cuando el rival expone un error sistemático."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "Regular agresivo",
      "heroCards": [
        "4s",
        "4d"
      ],
      "boardCards": [
        "Kc",
        "9h",
        "4c"
      ],
      "question": "Para corregir la fuga de auto-capear tus líneas pasivas contra regulares fuertes, ¿qué debes hacer en este Flop con una fracción de tus sets?",
      "options": [
        "Incluir algunos sets y manos muy fuertes dentro de tu rango de Check-Call para proteger el techo de tu línea pasiva",
        "Hacer Check-Fold para equilibrar tus folds",
        "Hacer siempre Check-Raise All-in"
      ],
      "correctIndex": 0,
      "explanation": "Conservar monstruos en tu línea de Check-Call impide que el regular pueda sobre-explotarte con Overbets impunes en Turn y River."
    }
  ],
  "29.4": [
    {
      "type": "choice",
      "position": "CO (9bb)",
      "pot": "CON ANTES ACTIVOS",
      "villain": "Ajuste Push/Fold",
      "heroCards": [
        "Kd",
        "6d"
      ],
      "boardCards": [],
      "question": "Cuando hay antes activos en un torneo con stacks cortos, ¿por qué se ensanchan notablemente los rangos de Open-Shove?",
      "options": [
        "Porque con antes los rivales no pueden pagar All-ins",
        "Porque el bote muerto inicial es un 50%–80% mayor, aumentando mucho el incentivo de robarlo preflop",
        "Porque las cartas suited ganan un 20% extra de equidad"
      ],
      "correctIndex": 1,
      "explanation": "Un bote muerto mucho más grande mejora drásticamente la relación riesgo/recompensa de empujar All-in desde posiciones medias y tardías."
    },
    {
      "type": "choice",
      "position": "UTG (16bb)",
      "pot": "ZONA HÍBRIDA (13–18bb)",
      "villain": "Min-raise vs Shove",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [],
      "question": "En la zona híbrida de 13bb–18bb desde posiciones tempranas (UTG/MP), ¿con qué manos prefieres abrir a 2bb en lugar de ir All-in directo?",
      "options": [
        "Únicamente con pares medios como 55–88",
        "Nunca se abre a 2bb con 16bb desde UTG",
        "Con tus manos extremas (como AA/KK) mezcladas con bluffs"
      ],
      "correctIndex": 2,
      "explanation": "En 13bb–18bb desde UTG/MP, abrir a 2bb con monstruos y bluffs mantiene manos peores del rival en el bote y arriesga menos con tus faroles."
    },
    {
      "type": "choice",
      "position": "MP (15bb)",
      "pot": "ZONA HÍBRIDA (13–18bb)",
      "villain": "Open-Shove directo",
      "heroCards": [
        "7s",
        "7d"
      ],
      "boardCards": [],
      "question": "En esa misma zona híbrida de 13bb–18bb desde UTG/MP, ¿para qué manos específicas conviene reservar el Open-Shove directo?",
      "options": [
        "Para manos que sufren postflop pero tienen enorme equidad preflop, como pares medios (55–88) o AQo/AJo",
        "Para conectores bajos como 54s y 64s",
        "Solo para 72o como farol puro"
      ],
      "correctIndex": 0,
      "explanation": "Pares medios (55–88) y AQo/AJo son difíciles de jugar postflop en botes multiway, pero niegan equidad y cobran genial yendo All-in directo."
    },
    {
      "type": "choice",
      "position": "BB vs SB (10bb)",
      "pot": "POOL HUMANO",
      "villain": "Desvío en Call",
      "heroCards": [
        "Kc",
        "7d"
      ],
      "boardCards": [],
      "question": "Ante un shove de 10bb desde SB, ¿qué tipo de manos incómodas exige pagar la tabla de Nash pero suelen foldear la mayoría de jugadores humanos?",
      "options": [
        "Solo AA y KK",
        "Manos incómodas como K7o, Q8s o J9s",
        "Únicamente 32o y 72o"
      ],
      "correctIndex": 1,
      "explanation": "El pool humano paga demasiado tight en la BB porque manos como K7o, Q8s o J9s resultan incómodas de pagar por todo el stack."
    },
    {
      "type": "slider",
      "position": "SB vs BB (10bb)",
      "pot": "EXPLOTACIÓN PUSH",
      "villain": "BB foldea 10% más que Nash",
      "heroCards": [
        "9h",
        "4c"
      ],
      "boardCards": [],
      "question": "Si la BB foldea un 10% más que la tabla de Nash ante un shove de 10bb desde SB, ¿hasta qué porcentaje aproximado salta tu rango rentable de Push en SB (90%–100%)?",
      "correctPercent": 95,
      "tolerance": 5,
      "explanation": "Cuando la BB sobre-foldea un 10% respecto a Nash, tu Fold Equity se dispara y puedes empujar rentablemente entre el 90% y el 100% (Any Two Cards)."
    },
    {
      "type": "choice",
      "position": "SB vs BB (10bb)",
      "pot": "EXPLOTACIÓN PUSH",
      "villain": "BB es Calling Station",
      "heroCards": [
        "Ts",
        "5c"
      ],
      "boardCards": [],
      "question": "En el caso contrario, la BB es una Calling Station que paga tu shove de 10bb con cualquier figura. ¿Cómo ajustas tu rango de Push en SB?",
      "options": [
        "Empujas el 100% de la baraja igual que contra un rival tight",
        "Haces limp-fold con AA y KK",
        "Cierras tu rango de Push a valor lineal sólido, eliminando las manos basura que dependían de Fold Equity"
      ],
      "correctIndex": 2,
      "explanation": "Sin Fold Equity contra una Station en BB, las manos débiles pierden dinero al ir All-in; castígala empujando valor lineal sólido."
    }
  ],
  "29.5": [
    {
      "type": "choice",
      "position": "PROTOCOLO GTO",
      "pot": "PASO 1 (STACK CORTO)",
      "villain": "Radar de profundidad",
      "heroCards": [
        "Ad",
        "9c"
      ],
      "boardCards": [],
      "question": "Al aplicar el Paso 1 del protocolo de Teoría de Juegos cuando tu stack es corto, ¿qué tres factores debes combinar para ajustar tu solución Push/Fold?",
      "options": [
        "Antes, posición e ICM",
        "Solo tus dos cartas sin mirar la mesa",
        "El número de manos ganadas en la última hora"
      ],
      "correctIndex": 0,
      "explanation": "Una solución Push/Fold profesional nunca es estática: se ajusta siempre por el bote muerto (antes), tu asiento y la presión ICM."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO GTO",
      "pot": "PASO 2 (STACK PROFUNDO)",
      "villain": "Auditoría de rangos",
      "heroCards": [
        "Qs",
        "Qh"
      ],
      "boardCards": [
        "Kc",
        "Td",
        "4s",
        "2h"
      ],
      "question": "¿Qué debes auditar exactamente en el Paso 2 del protocolo cuando juegas postflop con stacks profundos?",
      "options": [
        "Si el rival tiene un avatar agresivo",
        "Si alguien está capeado: identificar quién conserva las nuts y quién tiene un techo de parejas medias",
        "Cuántas fichas tiene el jugador que ya foldeó preflop"
      ],
      "correctIndex": 1,
      "explanation": "Detectar la asimetría de nuts (capeado vs no capeado) determina quién puede aplicar Overbets polarizadas y quién debe defenderse."
    },
    {
      "type": "choice",
      "position": "PROTOCOLO GTO",
      "pot": "PASO 3 (ACCIÓN)",
      "villain": "Proteger o Explotar",
      "heroCards": [
        "Ah",
        "Jh"
      ],
      "boardCards": [
        "Kh",
        "8h",
        "3d",
        "5c"
      ],
      "question": "¿Qué doble directiva resume el Paso 3 del protocolo de Nash y rangos capeados?",
      "options": [
        "Jugar siempre check-fold en el River para evitar errores",
        "Haz Overbet en todas las calles incluso cuando estés capeado",
        "Blinda tus propias líneas pasivas con trampas contra buenos regulares, y aplica máxima polarización (Overbets) o Best Response cuando el rival deje un rango indefendible"
      ],
      "correctIndex": 2,
      "explanation": "Proteges tu propio rango con trampas cuando defiendes contra rivales fuertes, y castigas sin piedad cuando el rival capa el suyo."
    },
    {
      "type": "choice",
      "position": "CO vs BTN (120bb)",
      "pot": "BOTE: 16bb",
      "villain": "BTN solo pagó preflop y Flop",
      "heroCards": [
        "Ks",
        "Kh"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s",
        "2h"
      ],
      "question": "Con 120bb, abres en CO y BTN solo paga preflop y solo paga tu C-Bet en K-9-4. En Turn 2h, aplicas Paso 2 y Paso 3. ¿Cuál es tu plan óptimo?",
      "options": [
        "Detectar que BTN está capeado (sin KK/AK y menos sets) y aplicar máxima polarización con Overbets",
        "Hacer check-check en Turn y River para no asustarlo",
        "Apostar 15% Pot para imitar a un Nit"
      ],
      "correctIndex": 0,
      "explanation": "Tienes ventaja abrumadora de nuts sobre su rango capeado; las Overbets polarizadas maximizan tu EV en Turn y River."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (100bb)",
      "pot": "BOTE: 14bb",
      "villain": "Regular que overbetea mucho",
      "heroCards": [
        "9s",
        "9d"
      ],
      "boardCards": [
        "Qd",
        "9c",
        "3s"
      ],
      "question": "Enfrentas a un regular agresivo que castiga rangos capeados con Overbets en Turn y River. ¿Cómo aplicas el Paso 3 defensivo en este Flop?",
      "options": [
        "Subiendo el 100% de tus sets en Flop para no complicarte",
        "Incluyendo trampas como este set dentro de tu línea de Check-Call para blindar tu rango pasivo frente a sus Overbets",
        "Foldeando en el Turn si el rival apuesta más del bote"
      ],
      "correctIndex": 1,
      "explanation": "Mantener trampas fuertes en tu línea pasiva castiga al regular que asume que tu rango de Check-Call siempre está capeado."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS MAESTRA",
      "pot": "UMBRAL GTO PRO",
      "villain": "Arquitectura del póker",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [],
      "question": "Según la síntesis maestra de la Unidad 29, ¿qué tres pilares definen la arquitectura matemática del nivel GTO Pro?",
      "options": [
        "Jugar solo pares altos, evitar faroles y nunca subir preflop",
        "Memorizar únicamente las Pot Odds del Flop",
        "El Equilibrio de Nash (suelo de frecuencias), las tablas Push/Fold (juego corto) y el principio de Clairvoyance (proteger y castigar rangos capeados)"
      ],
      "correctIndex": 2,
      "explanation": "Dominar Nash, Push/Fold y Clairvoyance une la defensa inexpugnable con el ataque máximo contra rangos capeados."
    }
  ],
  "30.1": [
    {
      "type": "choice",
      "position": "SOLVER (GTO)",
      "pot": "BOTE: 6bb",
      "villain": "Equilibrio de Nash",
      "heroCards": [
        "Ks",
        "Qh"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s"
      ],
      "question": "¿Bajo qué condición matemática exacta un solver mezcla una mano en 60% Bet y 40% Check?",
      "options": [
        "Cuando Bet tiene ligeramente más EV que Check, pero quiere despistar",
        "Únicamente cuando EV(Bet) y EV(Check) son exactamente iguales",
        "Cuando el rival tiene un VPIP superior al 30%"
      ],
      "correctIndex": 1,
      "explanation": "En equilibrio de Nash, una mano solo se mezcla entre dos acciones cuando ambas generan exactamente el mismo valor esperado: EV(Bet) = EV(Check)."
    },
    {
      "type": "choice",
      "position": "SOLVER (GTO)",
      "pot": "BOTE: 8bb",
      "villain": "Cobertura de texturas",
      "heroCards": [
        "Ah",
        "9h"
      ],
      "boardCards": [
        "Kh",
        "9d",
        "4c"
      ],
      "question": "Si una mano tiene EV(Bet) = 4.12bb y EV(Check) = 4.12bb, ¿cuál es el propósito real de mantener la proporción mixta del solver?",
      "options": [
        "Proteger la cobertura de texturas (Board Coverage) en Turn y River para que ningún nodo sea explotable",
        "Aumentar la varianza a corto plazo para ganar botes más grandes",
        "Conseguir que el rival nunca vuelva a pagar una apuesta en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "La frecuencia exacta no busca confundir al azar, sino construir rangos balanceados en calles futuras (Board Coverage) protegiendo tanto tu nodo de Bet como tu nodo de Check."
    },
    {
      "type": "choice",
      "position": "SOLVER (GTO)",
      "pot": "BOTE: 7bb",
      "villain": "Árbol simplificado",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "Js",
        "7d",
        "2c"
      ],
      "question": "Comparado con un árbol complejo de 4 o 5 sizings por calle, ¿cuánto EV teórico suele perder un árbol bien simplificado de 1 o 2 sizings?",
      "options": [
        "Más de un 5% del bote por calle",
        "Entre un 2% y un 4% del bote",
        "Menos de un 0.3%–0.5% del bote"
      ],
      "correctIndex": 2,
      "explanation": "Simplificar a 1 o 2 sizings bien elegidos suele costar menos de un 0.3%–0.5% del bote en EV teórico, una pérdida despreciable en la práctica."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 6bb",
      "villain": "Múltiples sizings pequeños",
      "heroCards": [
        "Kc",
        "Ts"
      ],
      "boardCards": [
        "Ad",
        "7s",
        "2h"
      ],
      "question": "Al revisar un solver ves que reparte una mano entre 25%, 33% y 50% del bote en el Flop. ¿Qué te indica esto sobre la textura?",
      "options": [
        "Que debes hacer Check al 100% porque el solver está confundido",
        "Que la textura favorece una alta frecuencia de apuesta a tamaño contenido",
        "Que la única jugada rentable es una Overbet del 150%"
      ],
      "correctIndex": 1,
      "explanation": "Cuando un solver divide frecuencias entre 25%, 33% y 50% del bote, señala que la textura premia apostar con alta frecuencia usando un tamaño contenido."
    },
    {
      "type": "choice",
      "position": "SOLVER (GTO)",
      "pot": "BOTE: 10bb",
      "villain": "Práctica profesional",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [
        "Tc",
        "6d",
        "2s"
      ],
      "question": "¿Cuál es el principal beneficio práctico de colapsar nodos redundantes de un solver a 1 o 2 sizings?",
      "options": [
        "Elimina errores de construcción de rango y libera ancho de banda mental para detectar desvíos del rival",
        "Garantiza un 10% más de EV que la solución GTO completa",
        "Permite memorizar todas las manos sin estudiar texturas"
      ],
      "correctIndex": 0,
      "explanation": "Reducir nodos redundantes evita errores humanos de balanceo y te permite dedicar tu capacidad mental a explotar fallos reales del oponente."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 6bb",
      "villain": "Indiferencia en Flop",
      "heroCards": [
        "Th",
        "9h"
      ],
      "boardCards": [
        "Qc",
        "9s",
        "3d"
      ],
      "question": "Un solver asigna 75% Check y 25% Bet a T♥ 9♥ en Q♣ 9♠ 3♦. ¿Qué puedes deducir de inmediato sobre el EV de apostar vs pasar contra un rival GTO?",
      "options": [
        "Pasar gana exactamente 3 veces más bb que apostar",
        "Apostar tiene EV negativo y solo se hace como farol ocasional",
        "Ambas acciones tienen el mismo EV exacto en equilibrio"
      ],
      "correctIndex": 2,
      "explanation": "Siempre que una mano aparece con frecuencias mixtas no nulas en equilibrio, todas las acciones mezcladas comparten exactamente el mismo EV."
    }
  ],
  "30.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB defiende · Flop K♠ 9♦ 4♣",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4c"
      ],
      "question": "En BTN vs BB sobre K♠ 9♦ 4♣ tienes 9♠ 8♠. ¿Qué logra la fracción de C-Bet al 33% dentro de la estrategia mixta del solver?",
      "options": [
        "Extraer protección y negar equidad a overcards del BB como QJ o JT",
        "Hacer que BB foldee todos sus Reyes fuertes en el Flop",
        "Construir un bote de 3 calles por valor máximo contra AK y KQ"
      ],
      "correctIndex": 0,
      "explanation": "Apostar 33% con segundo par como 9♠ 8♠ cobra protección y niega la equidad limpia de overcards como QJ o JT en el rango del BB."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB defiende · Flop K♠ 9♦ 4♣",
      "heroCards": [
        "As",
        "4s"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4c"
      ],
      "question": "En el mismo spot BTN vs BB en K♠ 9♦ 4♣ con A♠ 4♠, ¿por qué el solver mezcla cierto porcentaje de Check-Back?",
      "options": [
        "Porque A♠ 4♠ no tiene ninguna equidad contra el rango de BB",
        "Para fortalecer el rango retrasado de Check y evitar que BB barrilee aire de forma rentable en Turn y River",
        "Para inducir un Check-Raise inmediato del BB en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "Incluir manos con valor de showdown como A♠ 4♠ o 9♠ 8♠ en tu Check-Back protege tu rango retrasado frente a dos barriles agresivos del BB."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BTN hace C-Bet 33% · Flop 8♥ 5♦ 2♣",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5d",
        "2c"
      ],
      "question": "Defiendes BB vs BTN en 8♥ 5♦ 2♣ ante C-Bet del 33% con 7♥ 6♥. ¿Entre qué dos acciones mezcla el solver esta mano?",
      "options": [
        "Check-Raise y Check-Fold",
        "Donk-Bet 75% y Check-Fold",
        "Check-Raise y Check-Call"
      ],
      "correctIndex": 2,
      "explanation": "Con proyecto de escalera abierta y backdoor de color, 7♥ 6♥ mezcla Check-Raise (para presionar y construir bote) y Check-Call (para cubrir Turns de escalera)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BTN hace C-Bet 33% · Flop 8♥ 5♦ 2♣",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "8h",
        "5d",
        "2c"
      ],
      "question": "¿Qué problema grave ocurre en tu rango de BB si decides hacer Check-Raise el 100% de las veces con 7♥ 6♥ en 8♥ 5♦ 2♣?",
      "options": [
        "Cuando solo haces Check-Call y cae un 9 o un 4 en el Turn, tu rango carece de escaleras nuts",
        "BTN empezará a hacer Check-Back el 100% de su rango en el Flop",
        "Pierdes automáticamente todas tus parejas altas"
      ],
      "correctIndex": 0,
      "explanation": "Si subes el 100% de tus 76s, tu rango de Check-Call queda desprovisto de escaleras nuts en los Turns 9 y 4, perdiendo cobertura de board."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 8bb",
      "villain": "Regular atento online",
      "heroCards": [
        "7c",
        "6c"
      ],
      "boardCards": [
        "8c",
        "5s",
        "2d"
      ],
      "question": "Jugando online contra regulares atentos en un spot mixto (ej. 40% Check-Raise / 60% Check-Call), ¿qué método recomienda la lección para dividir la frecuencia sin crear patrones legibles?",
      "options": [
        "Hacer Check-Raise solo cuando llevas menos de 10 minutos en la mesa",
        "Usar un RNG (1–100) o una regla basada en el palo secundario",
        "Alternar exactamente una vez sí y una vez no de memoria"
      ],
      "correctIndex": 1,
      "explanation": "Un aleatorizador RNG (1–100) o el palo secundario permite ejecutar las proporciones mixtas de forma objetiva e indetectable para regulares."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "RNG marca 28 (umbral ≤35 = Check)",
      "heroCards": [
        "9h",
        "8h"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s"
      ],
      "question": "Aplicas una mezcla de 65% C-Bet / 35% Check-Back con 9♥ 8♥ en K♦ 9♣ 4♠ usando un RNG del 1 al 100 (1–35 = Check, 36–100 = Bet). Si el RNG saca 28, ¿qué haces?",
      "options": [
        "Haces C-Bet 75% para protegerte mejor",
        "Haces Fold directo porque salió un número bajo",
        "Ejecutas Check-Back sin dudar para respetar la frecuencia"
      ],
      "correctIndex": 2,
      "explanation": "Si tu regla previa asigna 1–35 a Check-Back y sale 28, ejecutas Check-Back con disciplina para mantener tu rango retrasado protegido."
    }
  ],
  "30.3": [
    {
      "type": "choice",
      "position": "SOLVER (GTO)",
      "pot": "BOTE: 10bb",
      "villain": "Error de estudio",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [
        "Kc",
        "Jh",
        "5s"
      ],
      "question": "Según la lección 30.3, ¿cuál es el error más caro que cometen jugadores intermedios-avanzados al estudiar salidas de un solver?",
      "options": [
        "Memorizar porcentajes aislados sin comprender por qué el solver está indiferente",
        "Revisar los botes 3-Bet antes que los botes únicos",
        "Utilizar 2 sizings en lugar de 5 en el Turn"
      ],
      "correctIndex": 0,
      "explanation": "Memorizar porcentajes sin entender los incentivos que producen la indiferencia impide adaptar el juego cuando el rival se desvía."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Rango de Check capeado",
      "heroCards": [
        "Qh",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "Qc",
        "4d"
      ],
      "question": "Simplificas todas tus manos medias a 100% Check-Back en el Flop, pero olvidas incluir algunos Top Pairs fuertes en ese Check. ¿Cómo te castigará un regular duro?",
      "options": [
        "Haciendo Check-Fold en Turn con todo su rango",
        "Atacando tu rango capeado con Overbets masivas en Turn y River",
        "Dejando de defender la Ciega Grande preflop"
      ],
      "correctIndex": 1,
      "explanation": "Sin Top Pairs fuertes que protejan tu rango de Check, quedas completamente capeado y vulnerable a Overbets implacables en Turn y River."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 8bb",
      "villain": "Rival se desvía un 5% del GTO",
      "heroCards": [
        "Ts",
        "8s"
      ],
      "boardCards": [
        "Ad",
        "9c",
        "4h"
      ],
      "question": "¿Qué sucede con el EV de una mano fronteriza (mixta en GTO) en cuanto el rival se desvía aunque sea un 5% de su frecuencia de defensa de equilibrio?",
      "options": [
        "El EV de Bet y Check sigue siendo idéntico hasta que el desvío supere el 30%",
        "Debes usar RNG con mayor disciplina para no desequilibrarte",
        "Las acciones dejan de empatar en EV y una línea pasa a ser claramente superior al 100%"
      ],
      "correctIndex": 2,
      "explanation": "La indiferencia es un equilibrio frágil: un desvío de apenas un 5% rompe el empate de EV y convierte la acción más rentable en una jugada pura al 100%."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "BB es un over-folder claro",
      "heroCards": [
        "6s",
        "5s"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "2h"
      ],
      "question": "Tienes una mano mixta Bet/Check con baja equidad de showdown frente a un BB que sobre-foldea (over-folder) en el Flop. ¿Cuál es la corrección profesional?",
      "options": [
        "Convertirla en 100% Bet para imprimir EV inmediato con su exceso de folds",
        "Usar tu RNG para apostar solo el 50% de las veces",
        "Convertirla en 100% Check-Back para evitar varianza"
      ],
      "correctIndex": 0,
      "explanation": "Contra over-folders, cualquier mano fronteriza con poca equidad de showdown pasa a ser 100% Bet; usar RNG aquí regala EV directo."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 12bb",
      "villain": "Rival recreacional desequilibrado",
      "heroCards": [
        "Kd",
        "Jd"
      ],
      "boardCards": [
        "Qh",
        "9s",
        "3c"
      ],
      "question": "¿Por qué es una fuga usar un RNG para mezclar decisiones frente a un rival claramente desequilibrado?",
      "options": [
        "Porque los RNG solo funcionan en mesas de 6-Max y no en Full Ring",
        "Porque eliges deliberadamente la línea de menor EV una parte de las veces, regalando dinero",
        "Porque aumenta el rake que cobra la sala"
      ],
      "correctIndex": 1,
      "explanation": "Aleatorizar frente a alguien que comete errores graves sacrifica EV directo: debes elegir al 100% la línea que explota su fuga."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 9bb",
      "villain": "Regular agresivo de High Stakes",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "5h"
      ],
      "question": "¿En qué escenario SÍ debes mantener la mezcla con RNG o heurística de palos en lugar de desviarte al 100%?",
      "options": [
        "Frente a un jugador recreacional que paga con cualquier par",
        "Cuando tienes las nuts absolutas en el River",
        "Frente a regulares agresivos y observadores que auditan frecuencias en su base de datos"
      ],
      "correctIndex": 2,
      "explanation": "Contra regulares duros que analizan frecuencias en bases de datos, mantener frecuencias mixtas evita ofrecer patrones estáticos explotables."
    }
  ],
  "30.4": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "CASH · RAKE 5%",
      "villain": "No Flop, No Drop",
      "heroCards": [
        "Kh",
        "Jc"
      ],
      "boardCards": [],
      "question": "En mesas Cash de Micro/Mid Stakes (~5% de rake con cap alto), ¿por qué el solver incentiva estrategias de 3-Bet o Fold desde MP, CO y SB?",
      "options": [
        "Porque el rake solo se cobra si se ve el Flop (No Flop, No Drop), haciendo que el Cold-Call pierda mucho EV",
        "Porque en Micro Stakes está prohibido hacer Call preflop",
        "Porque hacer 3-Bet reduce automáticamente el SPR a menos de 1"
      ],
      "correctIndex": 0,
      "explanation": "Bajo la regla No Flop, No Drop, ganar el bote preflop con 3-Bet evita la comisión, mientras que hacer Cold-Call te obliga a pagar rake postflop."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "MTT / HIGH STAKES",
      "villain": "Sin rake por bote postflop",
      "heroCards": [
        "8d",
        "6d"
      ],
      "boardCards": [],
      "question": "¿Cómo cambian las soluciones preflop en Torneos (MTT) o High Stakes respecto a Cash de rake alto?",
      "options": [
        "Se eliminan todos los Cold-Calls y se juega solo All-in o Fold",
        "Reaparecen más Cold-Calls preflop y defensas más anchas en BB al no haber fricción fiscal por bote",
        "La Ciega Grande debe foldear el 80% de sus manos suited"
      ],
      "correctIndex": 1,
      "explanation": "Sin rake por bote postflop (como en MTTs), el coste de ver el Flop desaparece y tanto los Cold-Calls como las defensas anchas en BB recuperan rentabilidad."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Textura seca A♠ 8♦ 3♣",
      "heroCards": [
        "Qd",
        "Jc"
      ],
      "boardCards": [
        "As",
        "8d",
        "3c"
      ],
      "question": "En texturas secas y estáticas como A♠ 8♦ 3♣ o K♣ 7♦ 2♥, ¿qué simplificación IP pierde casi 0 EV?",
      "options": [
        "Hacer Check-Back con el 100% del rango",
        "Polarizar a Overbet del 150% con todo el rango",
        "Simplificar a 100% Range Bet del 25%–33% del bote"
      ],
      "correctIndex": 2,
      "explanation": "En boards estáticos la equidad apenas cambia en el Turn, por lo que simplificar IP a 100% Range Bet 25%–33% conserva prácticamente todo el EV."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Textura dinámica J♠ T♦ 8♠",
      "heroCards": [
        "Kc",
        "Kd"
      ],
      "boardCards": [
        "Js",
        "Td",
        "8s"
      ],
      "question": "En texturas dinámicas y coordinadas como J♠ T♦ 8♠ o 9♥ 8♥ 5♣, ¿cómo adapta el solver su estrategia de C-Bet?",
      "options": [
        "Abandona la apuesta de rango pequeña y polariza hacia B66%–B75% o Check",
        "Sigue apostando 25% con el 100% del rango para ver el Turn barato",
        "Apuesta siempre 10% del bote para inducir subidas"
      ],
      "correctIndex": 0,
      "explanation": "En boards muy coordinados las equidades cambian drásticamente en Turn; el solver abandona el range bet y polariza hacia apuestas grandes (66%–75%) o Check."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 7bb",
      "villain": "Textura dinámica 9♥ 8♥ 5♣",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [
        "9h",
        "8h",
        "5c"
      ],
      "question": "¿Por qué las manos fuertes necesitan apostar 66%–75% en lugar de 25% en un Flop como 9♥ 8♥ 5♣?",
      "options": [
        "Porque 25% del bote es ilegal en mesas con rake",
        "Porque necesitan cobrar protección urgente frente a los múltiples proyectos y cartas que cambian las nuts",
        "Porque en boards bajos el rival nunca tiene proyectos de escalera"
      ],
      "correctIndex": 1,
      "explanation": "En texturas dinámicas como 9♥ 8♥ 5♣, un tamaño pequeño regala odds demasiado baratas a proyectos de color y escalera; urge cobrar protección."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 6bb",
      "villain": "Textura seca K♣ 7♦ 2♥",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "2h"
      ],
      "question": "En un Flop seco y estático como K♣ 7♦ 2♥, ¿qué % del bote corresponde al tamaño estándar de Range Bet simplificado IP (25%–33%)?",
      "correctPercent": 29,
      "tolerance": 5,
      "explanation": "En texturas estáticas como K♣ 7♦ 2♥, el rango simplificado IP utiliza un Range Bet pequeño entre el 25% y el 33% del bote."
    }
  ],
  "30.5": [
    {
      "type": "choice",
      "position": "DECISIÓN EN MESA",
      "pot": "BOTE: 8bb",
      "villain": "Algoritmo mental (Paso 1)",
      "heroCards": [
        "Ac",
        "Ks"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4h"
      ],
      "question": "En el algoritmo mental en 3 pasos para decisiones mixtas, ¿qué es lo PRIMERO que identificas al mirar tu mano?",
      "options": [
        "Si tu mano pertenece al núcleo puro (valor claro o trash puro) o a la frontera indiferente",
        "Qué número acaba de salir en tu RNG antes de ver el board",
        "Cuántas fichas tiene el jugador sentado a tu derecha"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 filtra si la mano es una decisión pura (núcleo de valor o descarte claro) o si realmente pertenece a la frontera mixta indiferente."
    },
    {
      "type": "choice",
      "position": "DECISIÓN EN MESA",
      "pot": "BOTE: 10bb",
      "villain": "Algoritmo mental (Paso 2)",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "Qs",
        "9c",
        "3h"
      ],
      "question": "Confirmaste en el Paso 1 que tu mano está en la frontera indiferente. ¿Qué compruebas en el Paso 2 antes de aleatorizar?",
      "options": [
        "Si puedes ver el Turn gratis pidiendo permiso al rival",
        "Si algún rasgo explotable del rival o la estructura de rake inclina la balanza hacia una acción al 100%",
        "Si tienes suficientes fichas para hacer un rebuy automático"
      ],
      "correctIndex": 1,
      "explanation": "Antes de usar RNG, el Paso 2 verifica si una lectura del rival o el rake rompe la indiferencia y justifica ejecutar una acción al 100%."
    },
    {
      "type": "choice",
      "position": "DECISIÓN EN MESA",
      "pot": "BOTE: 9bb",
      "villain": "Algoritmo mental (Paso 3)",
      "heroCards": [
        "8c",
        "7c"
      ],
      "boardCards": [
        "9d",
        "6s",
        "2h"
      ],
      "question": "Estás en la frontera indiferente contra un regular duro sin lectura explotativa extra. Según el Paso 3 del algoritmo, ¿qué haces?",
      "options": [
        "Foldeas siempre para evitar situaciones difíciles",
        "Cambias a un tamaño de apuesta aleatorio del 120% del bote",
        "Ejecutas tu regla de aleatorización sin dudar para proteger tus rangos"
      ],
      "correctIndex": 2,
      "explanation": "Frente a un regular duro sin desvío claro, el Paso 3 consiste en aplicar tu regla de aleatorización sin vacilar para mantener rangos protegidos."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS GTO",
      "pot": "BOTE: 12bb",
      "villain": "Pérdida real de EV",
      "heroCards": [
        "Jh",
        "9h"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "2c"
      ],
      "question": "Según la síntesis de maestría de la Unidad 30, ¿dónde ocurre el VERDADERO coste de EV en una sesión real?",
      "options": [
        "Al elegir una línea de 0% de frecuencia (dominada en EV) o dejar un nodo entero completamente capeado",
        "Al elegir Check en vez de Bet en una mano que el solver mezcla 50/50",
        "Al usar un árbol de 2 sizings en vez de 4 sizings"
      ],
      "correctIndex": 0,
      "explanation": "Escoger entre dos acciones empatadas en equilibrio no penaliza el EV; el desastre ocurre al tomar líneas dominadas (0% frecuencia) o capear un nodo."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS GTO",
      "pot": "BOTE: 10bb",
      "villain": "Mano empatada en equilibrio",
      "heroCards": [
        "Ad",
        "8d"
      ],
      "boardCards": [
        "Kc",
        "8s",
        "3d"
      ],
      "question": "Una mano está empatada en equilibrio (50% Bet / 50% Check). Si eliges Bet, ¿te penaliza en EV el árbol del solver?",
      "options": [
        "Sí, pierdes automáticamente la mitad del bote",
        "No, siempre que mantengas tus rangos globales protegidos en los distintos nodos",
        "Sí, a menos que juegues en posiciones tempranas"
      ],
      "correctIndex": 1,
      "explanation": "Ningún árbol de solver te penaliza en EV por escoger entre dos opciones empatadas en equilibrio, siempre que el rango global permanezca balanceado."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 7bb",
      "villain": "Regular duro · Flop seco",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [
        "Kd",
        "7c",
        "2s"
      ],
      "question": "Tienes A♠ A♥ en K♦ 7♣ 2♠ (núcleo puro de valor en estrategia de Range Bet). Aplicando el Paso 1 del algoritmo, ¿necesitas consultar el RNG?",
      "options": [
        "Sí, debes usar RNG en absolutamente todas las manos del Flop",
        "Sí, porque AA siempre se mezcla 50/50 en Flops secos",
        "No, el Paso 1 identifica la mano como núcleo puro y ejecutas la acción directamente"
      ],
      "correctIndex": 2,
      "explanation": "El RNG se reserva exclusivamente para manos de la frontera indiferente; el núcleo puro se ejecuta de forma inmediata sin perder tiempo."
    }
  ],
  "31.1": [
    {
      "type": "choice",
      "position": "PREFLOP",
      "pot": "BARAJA 52 CARTAS",
      "villain": "Combinatoria base",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "¿Cuántas combinaciones iniciales de manos de dos cartas genera una baraja estándar de 52 cartas?",
      "options": [
        "1.326 combinaciones",
        "1.024 combinaciones",
        "2.652 combinaciones"
      ],
      "correctIndex": 0,
      "explanation": "El cálculo combinatorio C(52, 2) = (52 × 51) / 2 genera exactamente 1.326 combinaciones iniciales."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 10bb",
      "villain": "Card Removal de parejas",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Qs",
        "8c",
        "3h"
      ],
      "question": "Las parejas de mano tienen 6 combos base. En este spot ves 2 Damas (Q♦ en tu mano y Q♠ en el Flop). ¿Cuántos combos vivos de QQ quedan posibles?",
      "options": [
        "3 combos",
        "1 combo",
        "2 combos"
      ],
      "correctIndex": 1,
      "explanation": "Una pareja baja de 6 combos a 3 combos si ves 1 carta de ese valor, y a exactamente 1 combo (Q♥ Q♣) si ves 2 cartas."
    },
    {
      "type": "choice",
      "position": "FLOP",
      "pot": "BOTE: 12bb",
      "villain": "Card Removal no pareadas",
      "heroCards": [
        "As",
        "7d"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "3h"
      ],
      "question": "Tienes A♠ 7♦ en Flop K♠ 8♣ 3♥ (tu As y el Rey del board coinciden en picas). ¿Cuántos combos totales de AK quedan vivos y cuántos son suited?",
      "options": [
        "9 combos totales, de los cuales 2 son suited",
        "12 combos totales, de los cuales 3 son suited",
        "9 combos totales, de los cuales 3 son suited"
      ],
      "correctIndex": 2,
      "explanation": "Quedan 3 Ases × 3 Reyes = 9 combos de AK. Al coincidir el palo bloqueado (picas), siguen vivos 3 combos suited: A♥K♥, A♦K♦ y A♣K♣."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 18bb",
      "villain": "Combos ponderados",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Ks",
        "9h",
        "4d",
        "2c"
      ],
      "question": "Quedan 3 combos vivos de un set en el Flop, pero el rival habría hecho Check-Raise en el Flop el 80% de las veces. ¿Cuántos combos ponderados pesan en su línea de Check-Call?",
      "options": [
        "0.6 combos",
        "2.4 combos",
        "1.5 combos"
      ],
      "correctIndex": 0,
      "explanation": "Combos Reales = Combos Vivos × % Línea Previa = 3 × 0.20 = 0.6 combos ponderados en la rama de Check-Call."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Rango polarizado",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Kc",
        "8s",
        "5d",
        "2h",
        "3c"
      ],
      "question": "En el River estimas que el rango polarizado del rival contiene 12 combos ponderados de valor y 6 combos ponderados de farol. ¿Qué % de equidad real tienes?",
      "correctPercent": 33,
      "tolerance": 2,
      "explanation": "Equidad = Bluffs / (Valor + Bluffs) = 6 / (12 + 6) = 6 / 18 = 33.3% ≈ 33%."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Pot Odds en River",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Js",
        "7c",
        "4h",
        "2d",
        "9s"
      ],
      "question": "Aplicando la fórmula Pot Odds = Apuesta / (Bote + 2 × Apuesta), si el rival apuesta 10bb en un bote de 20bb, ¿qué equidad mínima necesitas para pagar?",
      "options": [
        "33.3%",
        "25%",
        "20%"
      ],
      "correctIndex": 1,
      "explanation": "Sustituyendo: 10 / (20 + 2 × 10) = 10 / 40 = 25% de equidad mínima requerida."
    }
  ],
  "31.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 18bb",
      "villain": "BB hace Check en River",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "6c",
        "2d",
        "4h"
      ],
      "question": "En BTN vs BB con K♥ Q♦ en River K♠ 9♣ 6♣ 2♦ 4♥, ¿cuántos combos vivos de KJ (peor Rey que te paga) quedan disponibles para BB?",
      "options": [
        "8 combos",
        "12 combos",
        "4 combos"
      ],
      "correctIndex": 0,
      "explanation": "Hay un Rey en tu mano y otro en el board, así que quedan 2 Reyes vivos × 4 Jotas = 8 combos vivos de KJ."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 18bb",
      "villain": "Filtro preflop de BB",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "6c",
        "2d",
        "4h"
      ],
      "question": "En el mismo spot K♥ Q♦ sobre K♠ 9♣ 6♣ 2♦ 4♥, ¿por qué contamos 0 combos de AK en el rango de BB?",
      "options": [
        "Porque hay 4 Reyes visibles en el board",
        "Porque BB habría hecho 3-Bet preflop con AK casi siempre",
        "Porque BB foldea AK en el Flop ante una C-Bet"
      ],
      "correctIndex": 1,
      "explanation": "Al haber defendido solo con Call preflop, BB descarta AK de su rango en esta rama (0 combos)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 18bb",
      "villain": "Decisión de Thin Value",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "6c",
        "2d",
        "4h"
      ],
      "question": "Tras contar ~16 combos peores que pagan (KJ/KT) frente a ~3 combos mejores (sets lentos descontados al 25%), ¿por qué la apuesta por Thin Value es clarísima?",
      "options": [
        "Porque necesitas ganar al menos el 90% cuando te pagan",
        "Porque obligas a BB a foldear sus sets de 66 y 44",
        "Porque ganas más del 80% de las veces cuando te pagan, muy por encima del 50% requerido"
      ],
      "correctIndex": 2,
      "explanation": "Una apuesta por valor fino solo necesita ganar >50% cuando es pagada; aquí 16 / (16 + 3) supera el 80%."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BTN apuesta 75% en River",
      "heroCards": [
        "Ad",
        "Tc"
      ],
      "boardCards": [
        "Ts",
        "8s",
        "4c",
        "2h",
        "Kd"
      ],
      "question": "Defiendes BB con A♦ T♣ en T♠ 8♠ 4♣ 2♥ K♦ ante 3.er barril del BTN. Al tener T♣ en tu mano, ¿cuántos combos vivos de TT (set de Dieces) le quedan al rival?",
      "options": [
        "1 combo",
        "3 combos",
        "6 combos"
      ],
      "correctIndex": 0,
      "explanation": "Al ver dos Dieces (T♣ en tu mano y T♠ en el board), los 6 combos originales de TT se reducen a exactamente 1 combo (T♥ T♦)."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BTN apuesta 75% (necesitas 30%)",
      "heroCards": [
        "Ad",
        "Tc"
      ],
      "boardCards": [
        "Ts",
        "8s",
        "4c",
        "2h",
        "Kd"
      ],
      "question": "En ese mismo spot (necesitas 30% de equidad), cuentas ~17 combos de valor creíble del BTN (AK, sets, KTs/K8s). ¿Cuántos combos de farol necesitas como mínimo para que el Call sea +EV?",
      "options": [
        "Al menos 17 combos de farol",
        "Al menos 7.3 combos de farol",
        "Al menos 3 combos de farol"
      ],
      "correctIndex": 1,
      "explanation": "Con 30% requerido, los bluffs mínimos son 17 × (0.30 / 0.70) ≈ 7.3 combos. Al haber ~10 combos de picas/QJ fallidos, el Call es rentable."
    },
    {
      "type": "slider",
      "position": "BTN (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "Auditoría de Thin Value",
      "heroCards": [
        "Kc",
        "Qh"
      ],
      "boardCards": [
        "Kd",
        "9s",
        "6s",
        "2c",
        "4d"
      ],
      "question": "Si el rival te paga en el River con 16 combos peores y 4 combos mejores (20 combos totales de call), ¿qué % de las veces ganas cuando te pagan?",
      "correctPercent": 80,
      "tolerance": 3,
      "explanation": "Ganas 16 de las 20 veces que te pagan: 16 ÷ 20 = 80%, una apuesta por valor fino muy rentable."
    }
  ],
  "31.3": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "BTN hizo solo Call preflop",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "Ad",
        "9c",
        "5s",
        "2h",
        "7c"
      ],
      "question": "¿Por qué es una aberración combinatoria contar 16 combos de AK y 6 de AA en el River contra un rival que solo hizo Call en BTN preflop?",
      "options": [
        "Porque AA y AK se habrían 3-beteado preflop, por lo que pesan 0 combos en esa línea",
        "Porque en el River solo pueden existir combos suited",
        "Porque BTN no puede tener pares altos en botes únicos"
      ],
      "correctIndex": 0,
      "explanation": "Nunca debes contar combos brutos sin filtrar acciones previas: las manos que se 3-betean preflop al 100% valen 0 combos en la rama de Call."
    },
    {
      "type": "choice",
      "position": "RIVER (3-BET POT)",
      "pot": "BOTE: 38bb",
      "villain": "Rival apuesta 75% en River",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [
        "Qh",
        "9s",
        "8c",
        "3d",
        "2s"
      ],
      "question": "En un bote 3-Bet, cuentas 12 combos de JTo como proyectos de escalera fallidos para justificar un Call en el River. ¿Qué error estás cometiendo?",
      "options": [
        "Subestimas el valor del rival",
        "Inflas artificialmente sus faroles con una mano offsuit que jamás defiende ni flota en un bote 3-Bet",
        "Olvidas que JTo completa escalera en ese board"
      ],
      "correctIndex": 1,
      "explanation": "Contar manos offsuit que no sobreviven preflop o en el Flop de un bote 3-Bet infla los faroles irreales y provoca calls perdedores."
    },
    {
      "type": "choice",
      "position": "MESA EN VIVO",
      "pot": "BOTE: 26bb",
      "villain": "Método de cubetas ponderadas",
      "heroCards": [
        "Js",
        "Jd"
      ],
      "boardCards": [
        "Tc",
        "7h",
        "4s",
        "2d",
        "5c"
      ],
      "question": "En el método de cubetas ponderadas (100% / 50% / 25%), ¿qué multiplicador asignas a una mano cuya línea estándar coincide plenamente con la secuencia vista?",
      "options": [
        "Peso 0.25 (25%)",
        "Peso 0.50 (50%)",
        "Peso 1.0 (100%)"
      ],
      "correctIndex": 2,
      "explanation": "El peso 1.0 (100%) corresponde a las manos cuya línea natural encaja exactamente con la secuencia jugada hasta el River."
    },
    {
      "type": "choice",
      "position": "MESA EN VIVO",
      "pot": "BOTE: 22bb",
      "villain": "Método de cubetas ponderadas",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "4h",
        "2s",
        "6d"
      ],
      "question": "¿A qué tipo de manos corresponde el multiplicador de Peso 0.5 (50%) en el método de cubetas discretas?",
      "options": [
        "Manos mixtas, como un Top Pair que a veces hace Check-Back en Turn y a veces dispara 2.º barril",
        "Manos que el rival habría foldeado preflop al 100%",
        "Solo a las parejas de Ases y Reyes"
      ],
      "correctIndex": 0,
      "explanation": "Las manos con frecuencia mixta en calles anteriores (mitad Check, mitad Bet) se aproximan de forma rápida y precisa con peso 0.5 (50%)."
    },
    {
      "type": "choice",
      "position": "MESA EN VIVO",
      "pot": "BOTE: 30bb",
      "villain": "Método de cubetas ponderadas",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "3h",
        "2s",
        "9c"
      ],
      "question": "¿Cuándo aplicas el multiplicador de Peso 0.25 (25%) según el método de cubetas ponderadas?",
      "options": [
        "A todos los proyectos de color nuts",
        "A traps/slowplays ocasionales o faroles de baja frecuencia",
        "A las manos que el rival apuesta el 100% de las veces"
      ],
      "correctIndex": 1,
      "explanation": "El peso 0.25 captura traps infrecuentes (slowplays) o bluffs marginales sin sobrevalorarlos ni ignorarlos por completo."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 28bb",
      "villain": "Cálculo rápido de cubetas",
      "heroCards": [
        "Ah",
        "Jh"
      ],
      "boardCards": [
        "Jc",
        "8d",
        "5s",
        "3h",
        "2c"
      ],
      "question": "El rival tiene 4 combos vivos de un trap lento (peso 0.25) y 6 combos vivos de valor estándar (peso 1.0). ¿Cuántos combos ponderados de valor sumas?",
      "options": [
        "10 combos ponderados",
        "5 combos ponderados",
        "7 combos ponderados"
      ],
      "correctIndex": 2,
      "explanation": "Calculas (4 × 0.25) + (6 × 1.0) = 1 + 6 = 7 combos ponderados de valor."
    }
  ],
  "31.4": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Board doblado Q♠ Q♦ 7♣ 2♥ 5♠",
      "heroCards": [
        "Ah",
        "9h"
      ],
      "boardCards": [
        "Qs",
        "Qd",
        "7c",
        "2h",
        "5s"
      ],
      "question": "En un board doblado Q♠ Q♦ 7♣ 2♥ 5♠ sostienes A♥ 9♥. ¿Cuántos combos vivos de AQ (trips) le quedan al rival?",
      "options": [
        "6 combos",
        "12 combos",
        "16 combos"
      ],
      "correctIndex": 0,
      "explanation": "Quedan solo 2 Damas en la baraja y 3 Ases (porque bloqueas A♥): 3 × 2 = 6 combos vivos de AQ."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 18bb",
      "villain": "Board doblado Q♠ Q♦ 7♣ 2♥ 5♠",
      "heroCards": [
        "Ks",
        "Jc"
      ],
      "boardCards": [
        "Qs",
        "Qd",
        "7c",
        "2h",
        "5s"
      ],
      "question": "En el mismo board doblado Q♠ Q♦ 7♣ 2♥ 5♠, si NO tienes ni As ni Dama (llevas K♠ J♣), ¿de 16 combos a cuántos se comprime AQ?",
      "options": [
        "A 12 combos",
        "A 8 combos",
        "A 4 combos"
      ],
      "correctIndex": 1,
      "explanation": "Al haber dos Damas ya en mesa, los 4 Ases solo pueden combinarse con las 2 Damas restantes: 4 × 2 = 8 combos."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Board 4-Flush de picas",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "As",
        "9s",
        "6s",
        "2h",
        "4s"
      ],
      "question": "En un board con 4 picas en mesa (4-Flush), ¿cuántas cartas vivas de picas quedan repartidas entre la baraja y los jugadores?",
      "options": [
        "7 picas",
        "11 picas",
        "9 picas"
      ],
      "correctIndex": 2,
      "explanation": "Cada palo tiene 13 cartas; al mostrarse 4 en el board quedan exactamente 9 cartas vivas de ese palo (13 − 4 = 9)."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 32bb",
      "villain": "Regular pasivo / Nit dispara 3 barriles",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Jh",
        "8c",
        "5d",
        "2s",
        "Kc"
      ],
      "question": "Un regular pasivo o Nit dispara un triple barril en River. ¿Cómo calibras el peso combinatorio de sus pares convertidos en bluff?",
      "options": [
        "Recortas su multiplicador de 0.50 a 0.05 porque casi nunca ejecuta esos faroles",
        "Subes su multiplicador a 1.0 para no dejarte explotar",
        "Lo mantienes fijo en 0.50 sin importar el perfil rival"
      ],
      "correctIndex": 0,
      "explanation": "Contra un Nit o regular pasivo, convertir pares en triple barril de farol es casi inexistente: bajar su peso de 0.50 a 0.05 refleja la realidad."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 36bb",
      "villain": "Recreacional agresivo",
      "heroCards": [
        "Kh",
        "Kd"
      ],
      "boardCards": [
        "Jc",
        "8s",
        "6d",
        "2h",
        "4c"
      ],
      "question": "Contra un recreacional agresivo en un bote grande, ¿cómo ajustas tus pesos combinatorios respecto a manos offsuit mal defendidas preflop (como J8o o K6o)?",
      "options": [
        "Les asignas peso 0 porque ningún solver las defiende",
        "Subes su peso, lo que multiplica tanto sus dobles absurdas como sus faroles fallidos en River",
        "Solo cuentas sus combos suited y descartas los offsuit"
      ],
      "correctIndex": 1,
      "explanation": "Los recreacionales agresivos defienden manos offsuit amplias como J8o o K6o; subir su peso captura tanto dobles inesperadas como faroles extra."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 26bb",
      "villain": "Board 4-Flush con rango estrecho",
      "heroCards": [
        "Jd",
        "Jc"
      ],
      "boardCards": [
        "Ts",
        "7s",
        "4s",
        "2d",
        "3s"
      ],
      "question": "En un board 4-Flush contra un rango estrecho, ¿por qué son relativamente fáciles de rastrear los colores altos (A♠ o K♠)?",
      "options": [
        "Porque requieren que el rival tenga dos picas en la mano",
        "Porque nunca existen en botes grandes",
        "Porque dependen de cartas individuales específicas (A♠ o K♠) fáciles de filtrar en rangos estrechos"
      ],
      "correctIndex": 2,
      "explanation": "En un 4-Flush basta una sola carta alta del palo (A♠ o K♠) para hacer color máximo, lo que simplifica rastrear cuántos combos sobreviven en un rango estrecho."
    }
  ],
  "31.5": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Protocolo de 15 segundos (Paso 1)",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Qd",
        "9s",
        "5h",
        "2c",
        "7d"
      ],
      "question": "Enfrentas una apuesta grande en el River. Según el protocolo de conteo en 15 segundos, ¿qué haces en el Paso 1?",
      "options": [
        "Calculas el precio traduciendo el sizing rival al % de equidad requerido",
        "Cuentas primero todos los faroles posibles antes de mirar el tamaño de apuesta",
        "Decides intuitivamente si el rival parece nervioso"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 fija el umbral matemático traduciendo el sizing a equidad necesaria (25% vs medio bote, 33% vs bote, 40% vs 2x bote)."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Overbet 2x bote (40bb)",
      "heroCards": [
        "Kh",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "4h",
        "2c",
        "6d"
      ],
      "question": "Según el Paso 1 del protocolo de 15 segundos, ¿qué % de equidad necesitas para pagar una apuesta de 2x el bote en el River?",
      "correctPercent": 40,
      "tolerance": 2,
      "explanation": "Pagas 2x bote para ganar un bote final de 5x (1 + 2 + 2): 2 ÷ 5 = 40% de equidad requerida."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 28bb",
      "villain": "Protocolo de 15 segundos (Paso 2)",
      "heroCards": [
        "Ts",
        "Tc"
      ],
      "boardCards": [
        "Qh",
        "9d",
        "6s",
        "2c",
        "3h"
      ],
      "question": "En el Paso 2 del protocolo (Contar Valor Ponderado), ¿qué dos descuentos obligatorios aplicas a sets, dobles, escaleras y top pairs?",
      "options": [
        "Descuento por posición y descuento por rake",
        "Descuento por cartas vistas (Card Removal) y descuento por líneas previas",
        "Descuento por tamaño de stack y número de mesas"
      ],
      "correctIndex": 1,
      "explanation": "El valor ponderado siempre descuenta primero las cartas muertas visibles y luego las frecuencias filtradas en calles anteriores."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 26bb",
      "villain": "Protocolo de 15 segundos (Paso 3)",
      "heroCards": [
        "Ah",
        "8h"
      ],
      "boardCards": [
        "As",
        "7d",
        "5c",
        "2h",
        "9s"
      ],
      "question": "Una vez calculado el precio y el valor ponderado, ¿qué verificas en el Paso 3 del protocolo?",
      "options": [
        "Si puedes hacer Check-Raise de farol sin blockers",
        "Si tu mano mejora si hubiera una sexta carta",
        "Si existen suficientes combos ponderados de proyectos fallidos (bluffs naturales) para superar el umbral"
      ],
      "correctIndex": 2,
      "explanation": "El Paso 3 comprueba si los bluffs naturales disponibles bastan para que tu equidad supere el porcentaje exigido en el Paso 1."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "BTN apuesta 75% (necesitas 30%)",
      "heroCards": [
        "Kd",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9h",
        "4h",
        "2c",
        "7s"
      ],
      "question": "Estimas que el rival tiene 7 combos ponderados de valor frente a 5 combos de farol cuando necesitas 30% para pagar. ¿Cuál es tu equidad y decisión?",
      "options": [
        "41.7% de equidad → Call rentable (+EV)",
        "25% de equidad → Fold claro",
        "70% de equidad → Raise all-in por valor"
      ],
      "correctIndex": 0,
      "explanation": "Con 5 bluffs sobre 12 combos totales (7 + 5), tu equidad es 5 ÷ 12 ≈ 41.7%, muy superior al 30% requerido → Call claro."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "BOTE: 30bb",
      "villain": "Intuición profesional",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [
        "Qc",
        "8h",
        "5s",
        "2d",
        "4c"
      ],
      "question": "Según la síntesis de maestría de la Unidad 31, ¿qué es en realidad la intuición en el póker profesional?",
      "options": [
        "Adivinar por sensaciones si el rival completó el color",
        "Conteo combinatorio interiorizado que sustituye la emoción por ratios exactos",
        "Pagar siempre con Top Pair para no dejarse farolear"
      ],
      "correctIndex": 1,
      "explanation": "La intuición profesional es combinatoria interiorizada: comparar combos ponderados de valor y farol contra tus pot odds elimina la emoción del River."
    }
  ],
  "32.1": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BB hace Check en River",
      "heroCards": [
        "As",
        "5c"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4d",
        "2s",
        "7h"
      ],
      "question": "¿Qué DOS propiedades combinatorias debe cumplir simultáneamente un farol óptimo en el River?",
      "options": [
        "Bloquear el rango de call/nuts del rival y desbloquear su rango de fold",
        "Tener al menos pareja media y bloquear sus proyectos fallidos",
        "Bloquear únicamente sus pares bajos y desbloquear sus nuts"
      ],
      "correctIndex": 0,
      "explanation": "Un farol ideal quita combos de valor/call al rival (ej. A♠ bloquea Nut Flush) y evita tener cartas de los draws fallidos o pares débiles que iban a foldear."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 24bb",
      "villain": "Board con 3 picas",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "3s",
        "2c",
        "6h"
      ],
      "question": "En un River con tres picas, ¿por qué sostener el A♠ seco convierte tu mano en un blocker ofensivo de élite?",
      "options": [
        "Porque garantiza que tienes la mejor mano en el showdown",
        "Porque elimina todos los combos de Nut Flush (A♠X♠) del rango de call o check-raise del defensor",
        "Porque bloquea las parejas de mano bajas que el rival iba a foldear"
      ],
      "correctIndex": 1,
      "explanation": "El A♠ borra por completo los colores máximos (A♠X♠) del defensor, eliminando sus calls automáticos y check-raises."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "Selección de farol en River",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "5h",
        "2c",
        "3s"
      ],
      "question": "Al elegir un farol en el River, ¿por qué conviene evitar manos que sostienen las cartas exactas de los proyectos fallidos del rival?",
      "options": [
        "Porque los proyectos fallidos siempre te hacen Check-Raise",
        "Porque necesitas esas cartas para ligar escalera en el showdown",
        "Porque bloqueas el rango de fold del rival, reduciendo tu fold equity"
      ],
      "correctIndex": 2,
      "explanation": "Si sostienes las cartas de los proyectos fallidos que el defensor iba a abandonar, aumentas la proporción de manos fuertes en su rango y pierdes fold equity."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 26bb",
      "villain": "Rango condensado vs polarizado",
      "heroCards": [
        "Kc",
        "9c"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "6s",
        "2c",
        "4d"
      ],
      "question": "Frente a una apuesta polarizada en el River con un rango condensado de Bluff-Catchers, ¿por qué importa más el efecto de Blockers/Unblockers que tener Top Pair débil vs Segundo Par?",
      "options": [
        "Porque todos tus bluff-catchers vencen a los mismos faroles y pierden contra todo el valor rival",
        "Porque Segundo Par siempre gana a Top Pair en equilibrio",
        "Porque el kicker determina el tamaño del bote"
      ],
      "correctIndex": 0,
      "explanation": "Contra un rango estrictamente polarizado, la fuerza absoluta entre bluff-catchers es irrelevante; lo que altera tu equidad real es cuánto bloqueas valor y desbloqueas faroles."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 28bb",
      "villain": "Bluff-Catch defensivo",
      "heroCards": [
        "Ad",
        "9c"
      ],
      "boardCards": [
        "As",
        "8h",
        "7h",
        "2d",
        "3c"
      ],
      "question": "¿Qué combinación de efectos define al mejor Bluff-Catcher defensivo en el River?",
      "options": [
        "Bloquea los proyectos fallidos del agresor y desbloquea sus sets",
        "Desbloquea los faroles fallidos del agresor y bloquea sus combos de valor",
        "Bloquea únicamente las cartas más bajas de la baraja"
      ],
      "correctIndex": 1,
      "explanation": "El bluff-catcher óptimo deja vivos el máximo de bluffs posibles (unblockers) mientras resta combinaciones de manos de valor del agresor."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 24bb",
      "villain": "Impacto negativo en Bluff-Catch",
      "heroCards": [
        "Kh",
        "Th"
      ],
      "boardCards": [
        "Ks",
        "9h",
        "6h",
        "2c",
        "4d"
      ],
      "question": "Si tu Bluff-Catcher contiene dos cartas del proyecto de color fallido del agresor y no bloquea sus manos de valor, ¿cómo afecta a tu EV de pagar?",
      "options": [
        "Aumenta tu EV porque tienes mejor kicker",
        "No afecta en nada si el bote es menor de 30bb",
        "Reduce tu EV al eliminar muchos faroles del rival, inclinándote hacia el Fold"
      ],
      "correctIndex": 2,
      "explanation": "Sostener dos cartas del draw fallido destruye una porción grande de los bluffs naturales del rival, empeorando drásticamente el EV del Call."
    }
  ],
  "32.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BB hace Check · River K♠ 9♠ 5♦ 2♠ 6♥",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5d",
        "2s",
        "6h"
      ],
      "question": "En BTN vs BB sobre K♠ 9♠ 5♦ 2♠ 6♥ llegas al River con A♠ T♦. ¿Cuántos combos aproximados de Nut Flush elimina tu A♠ del rango del BB?",
      "options": [
        "Entre 7 y 9 combos de color máximo",
        "Solo 1 combo",
        "Más de 25 combos"
      ],
      "correctIndex": 0,
      "explanation": "Tu A♠ seco elimina los 7–9 combos posibles de Nut Flush (A♠X♠) del BB, dejando su rango completamente expuesto sin las nuts absolutas."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BB hace Check · River K♠ 9♠ 5♦ 2♠ 6♥",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5d",
        "2s",
        "6h"
      ],
      "question": "En el mismo spot con A♠ T♦ sobre K♠ 9♠ 5♦ 2♠ 6♥, ¿qué ventaja adicional aporta tu carta acompañante T♦?",
      "options": [
        "Bloquea todos los sets de Reyes del BB",
        "No bloquea pares débiles con corazón o diamante que foldean ante tu presión",
        "Convierte tu mano en una escalera oculta"
      ],
      "correctIndex": 1,
      "explanation": "Además del bloqueador A♠ a las nuts, T♦ desbloquea pares débiles en otros palos que el BB se verá obligado a foldear."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "CO dispara 3 barriles grandes",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "7h",
        "2c",
        "3s"
      ],
      "question": "Defiendes BB vs CO en K♦ 8♥ 7♥ 2♣ 3♠ ante 3 barriles grandes. ¿Por qué el solver foldea K♥ J♥ y paga al 100% con K♣ T♠ pese a que K♥ J♥ tiene mejor kicker?",
      "options": [
        "Porque K♣ T♠ vence a AK mientras que K♥ J♥ pierde",
        "Porque K♥ J♥ tiene miedo a que salga un cuarto corazón",
        "Porque K♥ J♥ destruye los bluffs naturales de corazones (A♥X♥, Q♥J♥, J♥T♥, J♥9♥), mientras K♣ T♠ los deja vivos"
      ],
      "correctIndex": 2,
      "explanation": "Contra un rango polarizado ambos Reyes vencen exactamente a los mismos faroles; K♥ J♥ bloquea los corazones fallidos clave, así que K♣ T♠ es muy superior."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "CO dispara 3 barriles grandes",
      "heroCards": [
        "Kc",
        "Ts"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "7h",
        "2c",
        "3s"
      ],
      "question": "En ese mismo spot OOP sobre K♦ 8♥ 7♥ 2♣ 3♠, además de dejar vivos todos los corazones fallidos, ¿qué combo de escalera/valor bloquea K♣ T♠?",
      "options": [
        "Bloquea T9s",
        "Bloquea 87s",
        "Bloquea 22"
      ],
      "correctIndex": 0,
      "explanation": "El T♠ de K♣ T♠ bloquea adicionalmente combos conectados como T9s mientras desbloquea por completo los proyectos de color de corazones fallidos."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "BB hace Check · River K♠ 9♠ 5♦ 2♠ 6♥",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5d",
        "2s",
        "6h"
      ],
      "question": "Con A♠ T♦ en K♠ 9♠ 5♦ 2♠ 6♥, ¿qué línea de River aprovecha al máximo la eliminación de las nuts del BB?",
      "options": [
        "Check-Back para ganar con As alto",
        "Overbet Bluff para maximizar la fold equity contra un rango sin Nut Flush",
        "Min-bet del 10% del bote para inducir un bluff"
      ],
      "correctIndex": 1,
      "explanation": "Al eliminar todos los colores máximos del BB, A♠ T♦ se convierte en un candidato ideal para Overbet Bluff generando fold equity masiva."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 30bb",
      "villain": "CO rango polarizado",
      "heroCards": [
        "Kh",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "8h",
        "7h",
        "2c",
        "3s"
      ],
      "question": "Contra el rango polarizado de 3 barriles del CO en K♦ 8♥ 7♥ 2♣ 3♠ (AK/sets/87s vs bust draws), ¿cuántos combos de valor adicionales vence K♥ J♥ respecto a K♣ T♠?",
      "options": [
        "Vence a todos los combos de AK y KQ",
        "Vence a los sets de 77 y 88",
        "Ninguno: ambos Reyes ganan contra los mismos faroles y pierden contra todo el valor polarizado"
      ],
      "correctIndex": 2,
      "explanation": "Al estar polarizado el CO (AK/sets/87s vs aire), el kicker J vs T no cambia contra qué manos ganas; la decisión se resuelve exclusivamente por blockers."
    }
  ],
  "32.3": [
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 24bb",
      "villain": "Trampa del Reverse Blocker",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "4h",
        "2c",
        "6s"
      ],
      "question": "El Flop tenía dos corazones que no se completaron en Turn ni River. ¿Por qué disparar automáticamente el 3.er barril con Q♥ J♥ cae en la trampa del Reverse Blocker?",
      "options": [
        "Porque bloqueas dos corazones que el defensor pudo haber flotado y que ahora tendrían que foldear en River",
        "Porque Q♥ J♥ ya tiene suficiente valor de showdown para ganar",
        "Porque el rival nunca foldea si ve una Jota en el showdown"
      ],
      "correctIndex": 0,
      "explanation": "Sostener dos corazones de un draw fallido reduce los combos de corazones fallidos que el defensor habría foldeado ante tu 3.er barril."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 24bb",
      "villain": "Selección de faroles del solver",
      "heroCards": [
        "Qc",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "4h",
        "2c",
        "6s"
      ],
      "question": "En un River donde falló el proyecto de corazones, ¿con qué manos prefieren farolear los solvers en lugar de muchos flush draws medios fallidos?",
      "options": [
        "Con todos los proyectos de corazones bajos sin excepción",
        "Con manos offsuit o backdoors sin corazones que bloquean top pairs o sets del rival",
        "Únicamente con parejas de mano de 22 a 55"
      ],
      "correctIndex": 1,
      "explanation": "Los solvers suelen rendirse con muchos flush draws medios fallidos y eligen farolear manos sin corazones que bloquean el rango de call (top pairs/sets)."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 22bb",
      "villain": "Rank Removal al farolear",
      "heroCards": [
        "Qd",
        "4d"
      ],
      "boardCards": [
        "Ks",
        "Jc",
        "9h",
        "3c",
        "2s"
      ],
      "question": "Sobre K♠ J♣ 9♥ 3♣ 2♠, ¿por qué tener una Dama (como Q♦ 4♦) destaca en la jerarquía de faroles por Rank Removal?",
      "options": [
        "Porque bloquea las parejas de 22 y 33",
        "Porque mejora tu valor de showdown contra A-high",
        "Porque bloquea QT, la escalera nuts del board"
      ],
      "correctIndex": 2,
      "explanation": "Al sostener una Q en K-J-9-3-2, bloqueas directamente las combinaciones de QT (escalera máxima) del defensor."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 28bb",
      "villain": "Suit & Rank Removal al pagar",
      "heroCards": [
        "Ac",
        "8c"
      ],
      "boardCards": [
        "Ad",
        "9h",
        "8h",
        "3c",
        "2s"
      ],
      "question": "En A♦ 9♥ 8♥ 3♣ 2♠ enfrentas una apuesta grande en el River. ¿Por qué A♣ 8♣ o 9♣ 9♠ ocupan la cima de la jerarquía de Bluff-Catchers?",
      "options": [
        "Porque reducen combos de valor (AA, 99, 88, A9s, A8s) mientras dejan intactos todos los corazones fallidos",
        "Porque bloquean todos los proyectos de color de corazones del rival",
        "Porque garantizan que el rival no puede tener un 3 ni un 2"
      ],
      "correctIndex": 0,
      "explanation": "A♣ 8♣ y 9♣ 9♠ combinan bloqueo a sets/dobles del agresor con desbloqueo total de los proyectos de corazones fallidos."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 28bb",
      "villain": "Comparación de Bluff-Catchers",
      "heroCards": [
        "Ah",
        "7h"
      ],
      "boardCards": [
        "Ad",
        "9h",
        "8h",
        "3c",
        "2s"
      ],
      "question": "En el mismo board A♦ 9♥ 8♥ 3♣ 2♠, ¿qué desventaja tiene pagar con A♥ 7♥ frente a pagar con A♣ 8♣?",
      "options": [
        "A♥ 7♥ no bloquea los combos de AA",
        "A♥ 7♥ bloquea dos corazones de los proyectos fallidos del rival y no bloquea dobles/sets de 88 o A8s",
        "A♥ 7♥ es ilegal como bluff-catcher en botes únicos"
      ],
      "correctIndex": 1,
      "explanation": "A♥ 7♥ sostiene dos corazones (destruyendo faroles de color fallidos) y carece del bloqueo a 88/A8s que sí posee A♣ 8♣."
    },
    {
      "type": "choice",
      "position": "CO (100bb)",
      "pot": "BOTE: 20bb",
      "villain": "Give Up con draw fallido",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "As",
        "8h",
        "5h",
        "2d",
        "3c"
      ],
      "question": "¿Qué acción suelen tomar los solvers con muchos proyectos de color medios fallidos (como J♥ T♥ en A♠ 8♥ 5♥ 2♦ 3♣) en el River?",
      "options": [
        "Disparar Overbet 200% al 100% de frecuencia",
        "Hacer min-bet del 15% para ver las cartas del rival",
        "Rendirse (Check-Fold / Give Up) por su mal efecto de Reverse Blocker"
      ],
      "correctIndex": 2,
      "explanation": "Debido al Reverse Blocker sobre los corazones que el defensor foldearía, el solver abandona (Give Up) una gran parte de sus flush draws medios fallidos."
    }
  ],
  "32.4": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 65bb (4-BET POT)",
      "villain": "Rangos estrechos",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4s",
        "2d",
        "7c"
      ],
      "question": "¿Cómo escala el impacto matemático de un blocker respecto al número total de combos en juego?",
      "options": [
        "Inversamente: cuanto más estrecho es el rango (menos combos), mayor es el peso del blocker",
        "Directamente: cuanto más ancho es el rango, más valor tiene un blocker",
        "Es siempre constante (exactamente 5% de equidad) en cualquier bote"
      ],
      "correctIndex": 0,
      "explanation": "El peso de un blocker es inversamente proporcional al tamaño del rango: en rangos estrechos elimina un porcentaje enorme de los combos totales."
    },
    {
      "type": "choice",
      "position": "RIVER (4-BET POT)",
      "pot": "BOTE: 70bb",
      "villain": "Overbet River · 20–35 combos",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Qs",
        "8s",
        "3s",
        "2h",
        "6d"
      ],
      "question": "En un bote 4-Bet o 3-Bet con Overbet en River (donde los rangos tienen solo 20–35 combos), ¿qué porcentaje del rango de nuts rival puede eliminar una carta clave como A♠ o K?",
      "options": [
        "Apenas entre un 1% y un 2%",
        "Entre un 30% y un 50% del rango de nuts rival",
        "Menos de un 0.5%"
      ],
      "correctIndex": 1,
      "explanation": "Con solo 20–35 combos en juego, bloquear una carta clave puede eliminar del 30% al 50% de las nuts rivales, moviendo el EV en decenas de bb/100."
    },
    {
      "type": "choice",
      "position": "BTN vs BB",
      "pot": "BOTE: 14bb",
      "villain": "Apuesta 30% River · >150 combos",
      "heroCards": [
        "Kc",
        "9d"
      ],
      "boardCards": [
        "Ks",
        "8h",
        "5d",
        "2c",
        "4h"
      ],
      "question": "En un bote único BTN vs BB frente a una apuesta pequeña del 30% en el River (>150 combos por lado), ¿cuánto mueve la equidad un blocker?",
      "options": [
        "Alrededor del 25% de equidad",
        "Exactamente un 15% de equidad",
        "Apenas un 1%–2%, pesando mucho más la fuerza absoluta de la mano"
      ],
      "correctIndex": 2,
      "explanation": "En rangos muy anchos (+150 combos) y apuestas pequeñas, los blockers apenas mueven la equidad un 1%–2%; domina la fuerza absoluta de tu mano."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Rival tight apuesta 100% bote",
      "heroCards": [
        "Ac",
        "Td"
      ],
      "boardCards": [
        "Ad",
        "8h",
        "7h",
        "2c",
        "3s"
      ],
      "question": "Un jugador tight apuesta el 100% del bote en el River con solo 10% de faroles. ¿Qué % mínimo de equidad te exige una apuesta del tamaño del bote para pagar?",
      "correctPercent": 33,
      "tolerance": 2,
      "explanation": "Ante una apuesta del 100% del bote necesitas 1 / (1 + 2) = 33.3% ≈ 33%. Como el rival solo farolea 10%, incluso con unblockers perfectos (~16% equidad) es Fold claro."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 26bb",
      "villain": "Jugador tight (10% bluffs)",
      "heroCards": [
        "Ac",
        "8c"
      ],
      "boardCards": [
        "Ad",
        "9h",
        "7h",
        "2s",
        "3d"
      ],
      "question": "Un rival tight apuesta el bote en el River con solo 10% de faroles (cuando debería tener 33%). Tienes el mejor bluff-catcher posible con unblockers perfectos (~16% equidad). ¿Qué haces?",
      "options": [
        "Fold claro (-EV pagar): las lecturas explotativas anulan a los blockers",
        "Call obligado porque tienes los mejores unblockers de tu rango",
        "Check-Raise all-in de farol para equilibrar"
      ],
      "correctIndex": 0,
      "explanation": "Los blockers son desempates cerca del equilibrio; si el rival under-bluffea masivamente y tu equidad real es ~16% cuando necesitas 33%, es Fold claro."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 22bb",
      "villain": "Calling Station inelástica",
      "heroCards": [
        "As",
        "4c"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5s",
        "2d",
        "7h"
      ],
      "question": "Tienes el A♠ seco (Nut Flush blocker) frente a una Calling Station inelástica que jamás foldea Top Pair. ¿Debes ejecutar el farol en el River?",
      "options": [
        "Sí, el A♠ siempre imprime dinero contra cualquier rival",
        "No, porque tu fold equity real contra el resto de su rango es insuficiente y el farol pierde dinero",
        "Sí, pero solo si apuestas exactamente el 25% del bote"
      ],
      "correctIndex": 1,
      "explanation": "Contra una Calling Station que no foldea Top Pair, bloquear las nuts no compensa la falta de fold equity; renunciar al farol ahorra dinero."
    }
  ],
  "32.5": [
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 28bb",
      "villain": "Auditoría de Blockers (Paso 1)",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Kc",
        "9s",
        "5h",
        "2d",
        "4c"
      ],
      "question": "Antes de decidir en un bote grande de River, ¿qué es la PRIMERA pregunta de la auditoría rápida en 3 pasos?",
      "options": [
        "¿Es mi rango condensado frente a un rango polarizado?",
        "¿Cuántas fichas tiene el rival en su stack inicial?",
        "¿Qué palo salió primero en el Flop?"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 confirma si estás en un escenario condensado vs polarizado, pues en ese caso el kicker cede el protagonismo a los blockers."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 26bb",
      "villain": "Auditoría de Blockers (Paso 1)",
      "heroCards": [
        "As",
        "Jc"
      ],
      "boardCards": [
        "Ad",
        "8s",
        "6s",
        "2c",
        "3h"
      ],
      "question": "Si el Paso 1 confirma que tu rango es condensado frente a una apuesta polarizada en el River, ¿qué ocurre con la importancia de tu kicker?",
      "options": [
        "El kicker pasa a ser el único factor relevante",
        "El kicker deja de importar frente a los blockers y unblockers",
        "Debes subir all-in siempre que tengas kicker J o superior"
      ],
      "correctIndex": 1,
      "explanation": "En un nodo condensado vs polarizado, los kickers medios no cambian contra qué manos ganas; los blockers y unblockers deciden la mano."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 30bb",
      "villain": "Auditoría de Blockers (Paso 2)",
      "heroCards": [
        "Qs",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "Js",
        "8d",
        "3s",
        "2c"
      ],
      "question": "¿Qué evalúas específicamente en el Paso 2 de la auditoría rápida de Blockers en el River?",
      "options": [
        "Cuántos jugadores foldearon preflop",
        "Si el rival jugó rápido o lento en el Turn",
        "Qué interacción tienen tus dos cartas con las Nuts rivales (color, escalera, full o sets)"
      ],
      "correctIndex": 2,
      "explanation": "El Paso 2 audita si tus dos cartas restan combinaciones clave de las manos máximas (color, escalera, full o sets) del rival."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 28bb",
      "villain": "Auditoría de Blockers (Paso 3)",
      "heroCards": [
        "Ac",
        "9c"
      ],
      "boardCards": [
        "Ad",
        "8h",
        "5h",
        "2s",
        "3c"
      ],
      "question": "En el Paso 3 de la auditoría rápida de River, ¿qué confirmas respecto a los proyectos fallidos?",
      "options": [
        "Que NO sostienes los dos palos del draw frustrado",
        "Que sostienes ambos palos del draw frustrado para pagar mejor",
        "Que el proyecto de color sí se completó en el River"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 3 verifica que no sostienes los dos palos del draw fallido, evitando destruir los bluffs del rival al pagar o sus folds al farolear."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 32bb",
      "villain": "Aplicación de los 3 pasos",
      "heroCards": [
        "Kc",
        "9d"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "6s",
        "2h",
        "4c"
      ],
      "question": "Enfrentas una apuesta polarizada en K♦ 8♠ 6♠ 2♥ 4♣ con K♣ 9♦ (sin picas, bloquea KK y 97s). Al pasarla por los 3 pasos, ¿cómo puntúa para Bluff-Catch?",
      "options": [
        "Pésima, porque el kicker 9 es débil",
        "Excelente: bloquea valor/nuts y deja intactos todos los proyectos de picas fallidos → Call",
        "Fold automático porque no tiene picas"
      ],
      "correctIndex": 1,
      "explanation": "Cumple los 3 pasos: en nodo condensado vs polarizado el kicker no importa, bloquea manos fuertes del agresor y desbloquea totalmente las picas fallidas."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "BOTE: 34bb",
      "villain": "Maestría en High Stakes",
      "heroCards": [
        "As",
        "5d"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "4s",
        "2c",
        "7d"
      ],
      "question": "Según la síntesis de la Unidad 32, ¿qué diferencia a un ganador de élite en High Stakes de un regular breakeven en el River?",
      "options": [
        "Pagar siempre con Top Pair y farolear siempre que falla el color",
        "Jugar solo con parejas de mano en botes grandes",
        "Elegir quirúrgicamente los combos que remodelan la distribución combinatoria del rival a su favor"
      ],
      "correctIndex": 2,
      "explanation": "La élite no paga por inercia con Top Pair ni farolea por haber fallado su color; selecciona combos que optimizan blockers y unblockers."
    }
  ],
  "33.1": [
    {
      "type": "choice",
      "position": "3-BET / 4-BET POT",
      "pot": "STACKS 100bb",
      "villain": "Geometría de SPR",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3s"
      ],
      "question": "Con stacks efectivos de 100bb, ¿cuál es el rango típico de SPR al llegar al Flop en un 3-Bet Pot frente a un 4-Bet Pot?",
      "options": [
        "3-Bet Pot: SPR ≈ 3.5–5.0 | 4-Bet Pot: SPR ≈ 1.2–2.0",
        "3-Bet Pot: SPR ≈ 10–12 | 4-Bet Pot: SPR ≈ 5–7",
        "Ambos arrancan siempre con SPR ≈ 2.5"
      ],
      "correctIndex": 0,
      "explanation": "A 100bb, un 3BP ronda 20bb de bote con ~88bb detrás (SPR 3.5–5.0), mientras que un 4BP ronda 46bb con ~77bb detrás (SPR 1.2–2.0)."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 22bb · SPR 3.8",
      "villain": "Stack-Off Threshold",
      "heroCards": [
        "Qd",
        "Qc"
      ],
      "boardCards": [
        "9s",
        "6h",
        "2d"
      ],
      "question": "¿Cómo afecta un SPR bajo al umbral de compromiso de stack (Stack-Off Threshold) de Overpairs (QQ–AA) y Top Pairs fuertes (AK/AQ)?",
      "options": [
        "Exige más equidad que en botes únicos, obligando a foldear QQ con frecuencia",
        "Cae drásticamente la equidad necesaria, por lo que se juegan por todas las fichas con altísima frecuencia",
        "Impide apostar más de una calle con Overpairs"
      ],
      "correctIndex": 1,
      "explanation": "Al caer el SPR, baja mucho la equidad requerida para ir all-in, haciendo que Overpairs y Top Pairs fuertes se comprometan con enorme frecuencia."
    },
    {
      "type": "choice",
      "position": "PREFLOP / FLOP",
      "pot": "BOTE: 22bb",
      "villain": "Set-mining en 3-Bet Pot",
      "heroCards": [
        "4s",
        "4d"
      ],
      "boardCards": [],
      "question": "¿Por debajo de qué SPR pierden rentabilidad las manos especulativas puras (parejas bajas buscando set-mining sin odds implícitas)?",
      "options": [
        "Por debajo de SPR 12",
        "Por debajo de SPR 8",
        "Por debajo de SPR 4"
      ],
      "correctIndex": 2,
      "explanation": "Sin suficientes fichas detrás para cobrar cuando ligas el set, el set-mining puro deja de ser rentable si el SPR cae por debajo de 4."
    },
    {
      "type": "choice",
      "position": "4-BET POT",
      "pot": "BOTE: 46bb · SPR 1.6",
      "villain": "Flop A-high / K-high",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Ah",
        "8c",
        "3d"
      ],
      "question": "En un 4-Bet Pot sobre texturas altas (A-high o K-high), ¿qué rango de tamaño de C-Bet prefieren los solvers?",
      "options": [
        "10%–25% del bote",
        "66%–80% del bote",
        "Overbet del 125% del bote"
      ],
      "correctIndex": 0,
      "explanation": "En 4-Bet Pots sobre boards altos (SPR ~1.5), los solvers usan micro-sizings del 10%–25% del bote gracias a la presión geométrica y la ventaja de rango."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 20bb · SPR 4.0",
      "villain": "Flop K♠ 7♦ 2♣",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c"
      ],
      "question": "¿Cuáles son las DOS razones matemáticas por las que dominan los sizings pequeños (20%–33%) en boards altos de 3-Bet Pots?",
      "options": [
        "Evitar pagar rake y engañar al rival sobre la fuerza de tu mano",
        "Presión geométrica suficiente para meter el stack en 3 calles y ventaja asimétrica de rango",
        "Dar odds implícitas al defensor y proteger tus parejas bajas"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR 4 un sizing pequeño ya permite meter el 100% del stack en 3 calles, y la ventaja asimétrica de rango (AA/KK/AK) castiga al rango capeado del caller."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 20bb · SPR 4.0",
      "villain": "Secuencia geométrica 3 calles",
      "heroCards": [
        "Ah",
        "Ac"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "3c"
      ],
      "question": "Con SPR 4 en un 3-Bet Pot sobre un board alto, ¿qué secuencia de tamaños compromete limpiamente el 100% del stack en 3 calles sin inflar el Flop al 75%?",
      "options": [
        "10% Flop → 10% Turn → Overbet 300% River",
        "75% Flop → Check Turn → All-in River",
        "33% Flop → 50% Turn → ~80% River"
      ],
      "correctIndex": 2,
      "explanation": "La progresión 33% Flop → 50% Turn → ~80% River mete todo el stack con SPR 4 de forma geométrica y eficiente."
    }
  ],
  "33.2": [
    {
      "type": "choice",
      "position": "BTN (3-BET POT)",
      "pot": "BOTE: 19.5bb · SPR 4.6",
      "villain": "CO pagó 3-Bet de 9bb",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "As",
        "Jd",
        "4c"
      ],
      "question": "Haces 3-Bet en BTN vs CO y CO solo paga. En Flop A♠ J♦ 4♣ con K♠ Q♠, ¿por qué tu ventaja de rango y de nuts es aplastante?",
      "options": [
        "Porque CO habría hecho 4-Bet preflop con AA, KK y AK la mayoría de las veces",
        "Porque CO nunca defiende parejas medias contra un 3-Bet",
        "Porque BTN siempre tiene el color ligado en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "Al no haber hecho 4-Bet, CO descarta casi todos sus combos de AA, KK y AK, otorgando al BTN una enorme ventaja de rango y nuts en A-J-4."
    },
    {
      "type": "choice",
      "position": "BTN (3-BET POT)",
      "pot": "BOTE: 19.5bb · SPR 4.6",
      "villain": "CO hace Check · Flop A♠ J♦ 4♣",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "As",
        "Jd",
        "4c"
      ],
      "question": "En ese mismo spot BTN vs CO sobre A♠ J♦ 4♣ con K♠ Q♠ (gutshot + backdoor de color), ¿qué acción ejecuta el solver?",
      "options": [
        "Check-Back al 100% para intentar ver el Turn gratis",
        "C-Bet de rango pequeña del 25%–33% (5bb–6.5bb), igual que con AA o AK",
        "Overbet del 120% para tirar a cualquier As"
      ],
      "correctIndex": 1,
      "explanation": "Con K♠ Q♠ ejecutas la misma C-Bet de rango del 25%–33% que con AA o AK, aprovechando la ventaja masiva de rango en A-J-4."
    },
    {
      "type": "choice",
      "position": "BTN (3-BET POT)",
      "pot": "BOTE: 19.5bb · SPR 4.6",
      "villain": "CO defiende ante 25%–33%",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "As",
        "Jd",
        "4c"
      ],
      "question": "Al apostar 25%–33% en A♠ J♦ 4♣ contra CO, ¿a qué sector del rango del CO pones en una defensa especialmente incómoda?",
      "options": [
        "A sus sets de Ases",
        "A sus manos de basura total como 72o",
        "A parejas medias como 88–TT y broadways sin As"
      ],
      "correctIndex": 2,
      "explanation": "Una C-Bet pequeña en A-J-4 obliga a parejas medias (88–TT) y broadways sin As del CO a continuar dominadas o rendir su equidad."
    },
    {
      "type": "choice",
      "position": "SB (3-BET POT)",
      "pot": "BOTE: 23bb · SPR 3.9",
      "villain": "BTN pagó 3-Bet de 11bb",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "7s",
        "6s",
        "5d"
      ],
      "question": "Haces 3-Bet desde SB vs BTN y cae 7♠ 6♠ 5♦. ¿Por qué este board favorece estructuralmente al BTN (caller IP)?",
      "options": [
        "Porque BTN retiene todos los sets (77, 66, 55), dobles y escaleras (98s, 87s, 76s, 65s, 54s), mientras SB tiene muchas broadways sin impacto",
        "Porque SB no puede tener Overpairs en su rango de 3-Bet",
        "Porque BTN siempre hace 4-Bet con 77 y 66"
      ],
      "correctIndex": 0,
      "explanation": "El rango de call IP del BTN conecta con todos los sets, dobles y escaleras en 7-6-5, mientras el rango lineal del 3-bettor OOP está cargado de broadways altas fallidas."
    },
    {
      "type": "choice",
      "position": "SB (3-BET POT)",
      "pot": "BOTE: 23bb · SPR 3.9",
      "villain": "BTN en posición · Flop 7♠ 6♠ 5♦",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "7s",
        "6s",
        "5d"
      ],
      "question": "En SB vs BTN sobre 7♠ 6♠ 5♦ con A♣ K♦, ¿por qué el solver hace Check a altísima frecuencia OOP?",
      "options": [
        "Para hacer Check-Raise all-in contra cualquier apuesta del BTN",
        "Para controlar pérdidas y evitar ser expulsado de tu equidad por un Raise IP",
        "Porque AK no tiene outs para mejorar en el Turn"
      ],
      "correctIndex": 1,
      "explanation": "Pasar con A♣ K♦ en 7♠ 6♠ 5♦ controla el tamaño del bote y evita que el BTN te expulse con un Raise agresivo aprovechando su ventaja de nuts."
    },
    {
      "type": "choice",
      "position": "SB (3-BET POT)",
      "pot": "BOTE: 23bb · SPR 3.9",
      "villain": "BTN en posición · Flop 7♠ 6♠ 5♦",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "7s",
        "6s",
        "5d"
      ],
      "question": "En el mismo spot SB vs BTN en 7♠ 6♠ 5♦, ¿por qué el solver también pasa con A♥ A♦ a alta frecuencia OOP?",
      "options": [
        "Porque AA va por detrás del 90% del rango del BTN",
        "Para foldear si el BTN apuesta medio bote",
        "Para proteger tu rango de Check-Call y evitar que el BTN te atropelle cada vez que pasas"
      ],
      "correctIndex": 2,
      "explanation": "Incluir Overpairs fuertes como A♥ A♦ en tu Check protege tu rango OOP en boards bajos conectados frente a la agresión IP del BTN."
    }
  ],
  "33.3": [
    {
      "type": "choice",
      "position": "SB (3-BET POT)",
      "pot": "BOTE: 22bb · SPR 4.0",
      "villain": "Fuga OOP en Flop bajo",
      "heroCards": [
        "Ah",
        "Qd"
      ],
      "boardCards": [
        "8c",
        "7d",
        "5s"
      ],
      "question": "¿Por qué hacer C-Bet de medio bote en piloto automático desde SB/BB con AK o AQ en 8-7-5 o 9-6-4 destruye tu winrate?",
      "options": [
        "Porque el caller IP conecta muy bien, flotará con facilidad y te robará el bote en el Turn",
        "Porque medio bote es demasiado pequeño para construir un bote grande",
        "Porque el caller IP siempre foldea sus sets en 8-7-5"
      ],
      "correctIndex": 0,
      "explanation": "Disparar medio bote OOP sin equidad en texturas bajas/medias regala fichas a un caller IP que te flota y te presiona en el Turn."
    },
    {
      "type": "choice",
      "position": "4-BET POT",
      "pot": "BOTE: 48bb · SPR 1.5",
      "villain": "Rival apuesta 25% Flop",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [
        "Tc",
        "6s",
        "2d"
      ],
      "question": "En un 4-Bet Pot con SPR 1.5 sobre T♣ 6♠ 2♦, ¿qué fuga grave cometes si foldeas QQ por miedo a que el rival tenga AA o KK?",
      "options": [
        "Sub-foldear en un spot donde QQ no tiene equidad",
        "Sobre-foldear una mano que con SPR 1.5 es un stack-off claro por matemáticas",
        "Desaprovechar una oportunidad de hacer Overbet"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR 1.5 el umbral de stack-off es muy bajo: foldear una Overpair como QQ en T-6-2 por miedo a AA/KK es un sobre-fold muy caro."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 24bb · SPR 3.5",
      "villain": "Rival paga Flop A-high",
      "heroCards": [
        "Js",
        "Jh"
      ],
      "boardCards": [
        "Ad",
        "9c",
        "4s",
        "2h"
      ],
      "question": "¿Qué fuga opuesta destruye el EV si tienes JJ cuando el Flop trae un As y el rival paga tu apuesta?",
      "options": [
        "Hacer Check en Turn para controlar el bote",
        "Hacer Check-Call una calle y evaluar River",
        "Meter 3 barriles por inercia estampándote contra un rango repleto de Ases"
      ],
      "correctIndex": 2,
      "explanation": "Disparar 3 barriles por inercia con JJ en un board con As tras recibir Call en Flop quema tu stack contra manos que te dominan."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 21bb · SPR 4.2",
      "villain": "Board dinámico J♠ T♥ 7♠",
      "heroCards": [
        "Ac",
        "Ad"
      ],
      "boardCards": [
        "Js",
        "Th",
        "7s"
      ],
      "question": "Con SPR ~4.0–4.5 en un board dinámico como J♠ T♥ 7♠, ¿qué plan geométrico en 2 calles recomienda la lección?",
      "options": [
        "55%–66% Flop → All-in (~85%) en el Turn",
        "20% Flop → 20% Turn → Overbet 200% River",
        "Check Flop → Check Turn → All-in River"
      ],
      "correctIndex": 0,
      "explanation": "En texturas dinámicas de 3BP, polarizar a 2 calles con 55%–66% Flop y All-in (~85%) en Turn cobra protección y compromete el stack antes de que el River mate la acción."
    },
    {
      "type": "choice",
      "position": "4-BET POT",
      "pot": "BOTE: 46bb · SPR 1.6",
      "villain": "Planificación en 4BP",
      "heroCards": [
        "Kc",
        "Kd"
      ],
      "boardCards": [
        "Qc",
        "7d",
        "2s"
      ],
      "question": "En un 4-Bet Pot con SPR 1.4–1.8, ¿qué deja preparado detrás apostar 15%–25% del bote en el Flop?",
      "options": [
        "Un SPR de 4.0 para jugar 3 calles cómodas",
        "Aproximadamente 1.0x el bote detrás para empujar en Turn o controlar el showdown",
        "Menos de 0.1x el bote haciendo imposible foldear"
      ],
      "correctIndex": 1,
      "explanation": "Una C-Bet del 15%–25% con SPR ~1.6 deja un stack efectivo cercano al tamaño del bote (~1.0x pot) para un push limpio en Turn o control de showdown."
    },
    {
      "type": "slider",
      "position": "4-BET POT",
      "pot": "BOTE: 46bb · SPR 1.6",
      "villain": "Micro C-Bet en Flop",
      "heroCards": [
        "As",
        "Kh"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3h"
      ],
      "question": "En un 4-Bet Pot a 100bb (SPR ~1.6), ¿qué % aproximado del bote corresponde al punto medio de la micro C-Bet recomendada en el Flop (15%–25%)?",
      "correctPercent": 20,
      "tolerance": 5,
      "explanation": "En 4-Bet Pots con SPR 1.4–1.8, la micro C-Bet estándar se sitúa entre el 15% y el 25% del bote (punto medio: 20%)."
    }
  ],
  "33.4": [
    {
      "type": "choice",
      "position": "3-BET POT (200bb)",
      "pot": "BOTE: 21bb · STACK 190bb",
      "villain": "Stacks profundos",
      "heroCards": [
        "As",
        "Ac"
      ],
      "boardCards": [
        "Js",
        "9s",
        "7d"
      ],
      "question": "Con 200bb efectivas, tras un 3-Bet a 10bb pagado (bote ~21bb, 190bb detrás), ¿cuál es el SPR aproximado en el Flop?",
      "options": [
        "SPR ≈ 9.0 (idéntico al de un Single Raised Pot estándar de 100bb)",
        "SPR ≈ 3.5 (igual que un 3-Bet Pot de 100bb)",
        "SPR ≈ 1.5 (igual que un 4-Bet Pot)"
      ],
      "correctIndex": 0,
      "explanation": "Dividiendo 190bb ÷ 21bb obtenemos SPR ≈ 9.0, lo que cambia radicalmente la dinámica respecto a un 3-Bet Pot de 100bb."
    },
    {
      "type": "choice",
      "position": "3-BET POT (200bb)",
      "pot": "BOTE: 21bb · SPR 9.0",
      "villain": "Board coordinado",
      "heroCards": [
        "Kd",
        "Kh"
      ],
      "boardCards": [
        "Td",
        "9h",
        "7d"
      ],
      "question": "Con SPR 9 en un 3-Bet Pot de 200bb sobre un board coordinado, ¿cómo cambia el juego de una sola Overpair (AA/KK)?",
      "options": [
        "Sigue siendo un stack-off automático en 3 calles sin importar las cartas",
        "Deja de ser un stack-off automático en tres calles debido a la profundidad y vulnerabilidad",
        "Debe foldearse directamente en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "A 200bb (SPR 9), meter 190bb con un solo par en boards coordinados se vuelve muy peligroso; AA/KK dejan de ser stack-off automáticos."
    },
    {
      "type": "choice",
      "position": "3-BET POT (200bb)",
      "pot": "BOTE: 21bb · SPR 9.0",
      "villain": "Implied Odds profundas",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [],
      "question": "¿Qué manos recuperan enormes Implied Odds en botes de 3-Bet con 150bb–250bb efectivas?",
      "options": [
        "Manos offsuit desconectadas como K9o y Q8o",
        "Únicamente las parejas de KK y AA",
        "Manos suited conectadas y A-X suited buscando colores nuts y sets"
      ],
      "correctIndex": 2,
      "explanation": "Con SPR ~9, suited connectors y A-X suited ganan enorme valor implícito porque pueden cobrar stacks de 200bb cuando ligan colores nuts o sets."
    },
    {
      "type": "choice",
      "position": "3-BET POT (MDA)",
      "pot": "BOTE: 20bb · SPR 4.2",
      "villain": "Pool promedio en Flop A-high",
      "heroCards": [
        "Qs",
        "Js"
      ],
      "boardCards": [
        "Ad",
        "8c",
        "3h"
      ],
      "question": "Según el análisis de datos masivos (MDA), ¿cómo explotas la tendencia del pool promedio en Flops A-high o K-high de botes 3-Bet?",
      "options": [
        "Tu C-Bet pequeña (25%–33%) imprime beneficio automático porque el pool juega Fit-or-Fold sin defender suficientes floats ni backdoors",
        "Debes dejar de hacer C-Bet porque el pool hace Check-Raise con el 50% de su rango",
        "Debes apostar siempre 150% del bote en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "El MDA muestra sobre-abandono masivo frente a C-Bets pequeñas del 25%–33% en boards altos de 3BP, generando beneficio automático."
    },
    {
      "type": "choice",
      "position": "3-BET POT (MDA)",
      "pot": "BOTE: 42bb · SPR 1.6",
      "villain": "Rival pasivo sube all-in tu 2.º barril",
      "heroCards": [
        "Kc",
        "Ks"
      ],
      "boardCards": [
        "Jd",
        "8h",
        "4c",
        "6s"
      ],
      "question": "En un 3-Bet Pot, un rival pasivo te sube all-in tu 2.º barril en el Turn y tienes una Overpair (KK) sin redraw. ¿Qué indica el MDA?",
      "options": [
        "Pagar siempre porque en teoría el rival tiene muchos semi-faroles",
        "Foldear ahorra stacks enteros porque su rango rara vez contiene la cuota teórica de semi-faroles",
        "Hacer Call solo si tienes el Rey de tréboles"
      ],
      "correctIndex": 1,
      "explanation": "Los rivales pasivos casi nunca alcanzan la cuota GTO de semi-faroles al subir all-in un 2.º barril en 3BP; foldear Overpairs sin redraw salva cajas enteras."
    },
    {
      "type": "choice",
      "position": "3-BET POT (200bb)",
      "pot": "BOTE: 21bb · SPR 9.0",
      "villain": "Comparativa 100bb vs 200bb",
      "heroCards": [
        "8h",
        "7h"
      ],
      "boardCards": [
        "9s",
        "6h",
        "2d"
      ],
      "question": "¿Cuál es el error más común al pasar de jugar 3-Bet Pots a 100bb a jugarlos a 200bb?",
      "options": [
        "Defender demasiado poco con manos suited conectadas",
        "Usar tamaños de 3-Bet demasiado pequeños preflop",
        "Tratar un 3-Bet Pot con 200bb igual que uno de 100bb, sobre-comprometiendo manos de un par"
      ],
      "correctIndex": 2,
      "explanation": "Aplicar umbrales de stack-off de SPR 4 cuando en realidad tienes SPR 9 provoca pérdidas masivas con manos de un solo par."
    }
  ],
  "33.5": [
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 20bb",
      "villain": "Algoritmo SPR bajo (Paso 1)",
      "heroCards": [
        "Ad",
        "Kc"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c"
      ],
      "question": "Al abrirse un Flop en un bote de 3-Bet o 4-Bet, ¿qué es lo PRIMERO que ejecutas en el algoritmo de 3 pasos?",
      "options": [
        "Calculas el SPR exacto y los roles posicionales (IP vs OOP)",
        "Decides directamente si vas all-in sin mirar las cartas del Flop",
        "Cuentas los combos de color en el River"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 fija el marco táctico calculando el SPR exacto y definiendo si juegas en posición (IP) o fuera de posición (OOP)."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 22bb",
      "villain": "Algoritmo SPR bajo (Paso 2)",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [
        "9h",
        "8h",
        "6c"
      ],
      "question": "En el Paso 2 del algoritmo de SPR bajo, ¿cómo se reparte generalmente la ventaja de Nuts y Top Pairs según la textura?",
      "options": [
        "El 3-bettor domina siempre cualquier textura sin excepción",
        "Board alto desconectado favorece al 3-bettor; board bajo conectado favorece al caller IP",
        "El caller IP domina siempre los boards A-high y K-high"
      ],
      "correctIndex": 1,
      "explanation": "Los boards altos desconectados concentran la ventaja en el 3-bettor (AA/KK/AK), mientras que los bajos conectados favorecen al caller IP."
    },
    {
      "type": "choice",
      "position": "3-BET POT",
      "pot": "BOTE: 20bb",
      "villain": "Algoritmo SPR bajo (Paso 3)",
      "heroCards": [
        "Ks",
        "Kd"
      ],
      "boardCards": [
        "Jc",
        "Ts",
        "7c"
      ],
      "question": "En el Paso 3 del algoritmo, ¿cuáles son los tres planes geométricos principales entre los que eliges?",
      "options": [
        "Donk-Bet, Min-Raise o Limp-Reraise",
        "Solo Overbet 200% o Fold directo",
        "Micro-sizing de alta frecuencia, polarización en 2 calles o Check de protección OOP"
      ],
      "correctIndex": 2,
      "explanation": "Tras leer SPR y ventaja de textura, escoges entre micro-sizing frecuente, polarización en 2 calles o Check protector OOP."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "IMPACTO EN WINRATE",
      "villain": "Gestión de sesión",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [],
      "question": "Aunque los botes de 3-Bet y 4-Bet representan menos del 15% de las manos jugadas, ¿qué porcentaje de las ganancias o pérdidas en bb/100 concentran?",
      "options": [
        "Más del 50% de las ganancias o pérdidas de una sesión",
        "Exactamente un 15%",
        "Menos del 10%"
      ],
      "correctIndex": 0,
      "explanation": "Pese a ser menos del 15% del volumen, los botes de 3-Bet y 4-Bet concentran más del 50% del resultado final en bb/100."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "BOTE: 24bb · SPR 3.0",
      "villain": "Coste de errores",
      "heroCards": [
        "Qh",
        "Qc"
      ],
      "boardCards": [
        "8d",
        "7d",
        "5c"
      ],
      "question": "En un bote con SPR 3, ¿cuánto puede costarte de golpe un solo error de sizing o de lectura de rango?",
      "options": [
        "Apenas 2bb o 3bb",
        "Entre 40bb y 100bb de golpe",
        "Menos de 5bb si estás en posición"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR 3 los botes escalan exponencialmente: un solo fallo de lectura o sizing cuesta entre 40bb y 100bb en una única mano."
    },
    {
      "type": "choice",
      "position": "SB (3-BET POT)",
      "pot": "BOTE: 23bb · SPR 3.8",
      "villain": "BTN pagó 3-Bet · Flop 8♣ 7♣ 5♦",
      "heroCards": [
        "As",
        "Kh"
      ],
      "boardCards": [
        "8c",
        "7c",
        "5d"
      ],
      "question": "Aplicando el algoritmo de 3 pasos en SB (OOP, SPR 3.8) sobre 8♣ 7♣ 5♦, ¿qué plan del Paso 3 corresponde?",
      "options": [
        "Micro-sizing del 25% con el 100% del rango",
        "Overbet del 150% en el Flop",
        "Check de protección OOP, ya que el caller IP acapara las nuts en esta textura baja conectada"
      ],
      "correctIndex": 2,
      "explanation": "Al estar OOP en un board bajo conectado que favorece al caller IP (Paso 1 y 2), el Paso 3 dicta Check de protección."
    }
  ],
  "34.1": [
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 20bb · SPR 4.0",
      "villain": "Ecuación geométrica 2e",
      "heroCards": [
        "Qs",
        "Qc"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "3h",
        "2s"
      ],
      "question": "Usando la ecuación geométrica 2e: g = [√(1 + 2·SPR) − 1] / 2, si llegas al Turn con SPR = 4, ¿qué fracción exacta del bote en Turn y River mete tu stack?",
      "options": [
        "100% del bote en Turn y 100% del bote en River",
        "75% del bote en Turn y 75% del bote en River",
        "150% del bote en Turn y 150% del bote en River"
      ],
      "correctIndex": 0,
      "explanation": "Con SPR = 4: √(1 + 8) = √9 = 3 → g = (3 − 1) / 2 = 1.00 (100% del bote en Turn y 100% en River)."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb · SPR 7.5",
      "villain": "Ecuación geométrica 2e",
      "heroCards": [
        "8s",
        "8h"
      ],
      "boardCards": [
        "Qd",
        "8d",
        "3c",
        "2h"
      ],
      "question": "Aplicando la misma ecuación geométrica 2e con SPR = 7.5 en el Turn, ¿qué tamaño igual debes apostar en Turn y River para acabar All-in?",
      "options": [
        "100% del bote en ambas calles",
        "150% del bote en Turn y 150% del bote en River",
        "200% del bote en Turn y 50% en River"
      ],
      "correctIndex": 1,
      "explanation": "Con SPR = 7.5: √(1 + 15) = √16 = 4 → g = (4 − 1) / 2 = 1.50 (Overbet del 150% en Turn y 150% en River)."
    },
    {
      "type": "choice",
      "position": "TURN / RIVER",
      "pot": "BOTE: 16bb",
      "villain": "Requisito de equilibrio",
      "heroCards": [
        "As",
        "Ad"
      ],
      "boardCards": [
        "Ks",
        "7d",
        "2c",
        "3h"
      ],
      "question": "¿Qué condición doble es indispensable para que una Overbet (>100% del bote) exista en equilibrio?",
      "options": [
        "Estar fuera de posición y tener menos de 30bb",
        "Tener ventaja de pares medios contra un rango polarizado",
        "Poseer la Ventaja de Nuts mientras el rival tiene un rango capeado"
      ],
      "correctIndex": 2,
      "explanation": "Solo puedes introducir Overbets en equilibrio cuando acaparas las nuts y el rango del defensor está capeado (sin sets/dobles/escaleras máximas)."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Construcción de rango Overbet",
      "heroCards": [
        "Kd",
        "Jd"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "3d",
        "2h",
        "5s"
      ],
      "question": "Cuando construyes una estrategia de Overbet al 150% o 200% del bote, ¿dónde debes colocar tus manos de fuerza media?",
      "options": [
        "En tu rango de Check o de sizing pequeño, nunca mezcladas en la Overbet",
        "Dentro de la Overbet para proteger tus faroles",
        "En tu rango de Fold ante Check"
      ],
      "correctIndex": 0,
      "explanation": "El rango de Overbet es estrictamente polarizado (valor muy fuerte + faroles seleccionados); las manos medias se quedan en Check o sizing pequeño."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Overbet 200% bote (40bb)",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Kc",
        "9d",
        "4s",
        "2h",
        "7c"
      ],
      "question": "Si apuestas 200% del bote en el River, ¿qué % máximo de faroles habilita el equilibrio en tu rango de apuesta?",
      "correctPercent": 40,
      "tolerance": 2,
      "explanation": "Contra B200% el rival necesita 2 / (1 + 4) = 40% de equidad, lo que te permite incluir hasta un 40% de faroles en el River."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 18bb",
      "villain": "Relación Sizing y Bluffs",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Ad",
        "9c",
        "4s",
        "2d",
        "6c"
      ],
      "question": "¿Por qué apostar 200% del bote en el River te permite incluir una proporción MAYOR de bluffs que apostar 50% del bote?",
      "options": [
        "Porque el rival recibe mejores Pot Odds",
        "Porque el rival recibe peores Pot Odds y necesita mayor equidad para pagar",
        "Porque las reglas de MDF prohíben pagar apuestas mayores al bote"
      ],
      "correctIndex": 1,
      "explanation": "A mayor tamaño de apuesta, peores Pot Odds enfrenta el defensor (40% vs B200% frente a 25% vs B50%), habilitando más bluffs en equilibrio."
    }
  ],
  "34.2": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb · TURN",
      "villain": "BB pagó C-Bet 33% · Turn 2♥",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h"
      ],
      "question": "En BTN vs BB hiciste C-Bet 33% en Q♠ 8♦ 3♣, BB pagó y cae un ladrillo total: 2♥. ¿Por qué está capeado el rango de BB?",
      "options": [
        "Porque BB habría hecho 3-Bet preflop con QQ y Check-Raise en Flop con 88, 33 y Q8s a alta frecuencia",
        "Porque BB nunca defiende manos con una Dama preflop",
        "Porque el 2♥ impide que BB tenga ningún par"
      ],
      "correctIndex": 0,
      "explanation": "Al haber pagado preflop y en Flop, BB descarta la gran mayoría de QQ, 88, 33 y Q8s, quedando capeado a Qx de un par y pares medios."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb · TURN",
      "villain": "BB rango capeado · Turn 2♥",
      "heroCards": [
        "Ks",
        "Kd"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h"
      ],
      "question": "En ese mismo spot Q♠ 8♦ 3♣ 2♥, ¿qué núcleo de valor conserva intacto BTN para activar una Overbet del 130%–150%?",
      "options": [
        "Únicamente tríos de 22",
        "QQ, 88, 33, AA, KK y AQ",
        "Todos los pares medios como 77 y 66"
      ],
      "correctIndex": 1,
      "explanation": "BTN conserva intactos QQ, 88, 33, AA, KK y AQ, logrando una ventaja de nuts aplastante sobre el rango capeado del BB."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 10bb · TURN",
      "villain": "BB rango capeado · Turn 2♥",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h"
      ],
      "question": "En el spot Q♠ 8♦ 3♣ 2♥, ¿qué tipo de manos utiliza el solver como semi-faroles junto a la Overbet del 130%–150%?",
      "options": [
        "Parejas medias como 99 o 87s",
        "Manos sin ninguna carta viva como 5♣ 4♣",
        "Semi-faroles con equidad o blockers como J♠ T♠, T♦ 9♦ o A♥ 5♥"
      ],
      "correctIndex": 2,
      "explanation": "Las Overbets en Turn se polarizan con semi-faroles que conservan equidad/blockers (J♠ T♠, T♦ 9♦, A♥ 5♥) capaces de mejorar en River."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "BTN dispara Overbet 150% (30bb)",
      "heroCards": [
        "Kd",
        "Jd"
      ],
      "boardCards": [
        "Jc",
        "7d",
        "4s",
        "2h",
        "9c"
      ],
      "question": "Defiendes BB en J♣ 7♦ 4♠ 2♥ 9♣ y el BTN dispara una Overbet del 150% del bote. ¿Qué porcentaje de tu rango tienes permiso matemático para FOLDEAR sin ser explotado?",
      "options": [
        "60% de tu rango (ya que MDF = 40%)",
        "25% de tu rango",
        "80% de tu rango"
      ],
      "correctIndex": 0,
      "explanation": "Con MDF = 1 / (1 + 1.5) = 40%, puedes foldear tranquilamente el 60% de tu rango sin que el rival imprima dinero con cualquier dos cartas."
    },
    {
      "type": "choice",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "BTN dispara Overbet 150% (30bb)",
      "heroCards": [
        "Js",
        "Th"
      ],
      "boardCards": [
        "Jc",
        "7d",
        "4s",
        "2h",
        "9c"
      ],
      "question": "Para construir tu 40% de defensa en J♣ 7♦ 4♠ 2♥ 9♣ ante Overbet 150%, ¿por qué J♠ T♥ es un bluff-catcher destacado?",
      "options": [
        "Porque bloquea las parejas bajas de 44 y 22",
        "Porque bloquea la escalera T8s y sets de JJ, mientras desbloquea overcards fallidas",
        "Porque gana a dobles parejas de J9 y sets de 77"
      ],
      "correctIndex": 1,
      "explanation": "J♠ T♥ (al igual que K♦ J♦) combina valor de Top Pair con bloqueadores clave a T8s y JJ, ideal para entrar en el 40% de defensa."
    },
    {
      "type": "slider",
      "position": "BB (100bb)",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "BTN dispara Overbet 200% (40bb)",
      "heroCards": [
        "Kc",
        "Jd"
      ],
      "boardCards": [
        "Jh",
        "7s",
        "4d",
        "2c",
        "9s"
      ],
      "question": "Si el BTN dispara una Overbet del 200% del bote en el River, ¿qué % de tu rango indica el MDF = 1 / (1 + 2.0) que debes defender?",
      "correctPercent": 33,
      "tolerance": 2,
      "explanation": "Contra 2.0x bote, MDF = 1 / (1 + 2.0) = 33.3% ≈ 33%, permitiéndote foldear dos tercios (67%) de tu rango."
    }
  ],
  "34.3": [
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 12bb · TURN",
      "villain": "El Turn descapea al BB",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3s",
        "6s"
      ],
      "question": "En Flop Q♠ 8♦ 3♠, el Turn trae el 6♠ (o un T♣ en otro runout conectado). ¿Por qué meter una Overbet del 150% con AA es un error crítico aquí?",
      "options": [
        "Porque el 6♠ descapea al defensor completando sus colores y borra tu Ventaja de Nuts",
        "Porque AA solo puede hacer Overbet en el River",
        "Porque el 6♠ garantiza que BB tiene escalera de color"
      ],
      "correctIndex": 0,
      "explanation": "Cuando el Turn completa colores o escaleras presentes en el rango de BB, el defensor deja de estar capeado y overbetear AA se vuelve un suicidio."
    },
    {
      "type": "choice",
      "position": "BTN (100bb)",
      "pot": "BOTE: 18bb · RIVER",
      "villain": "Error de valor medio en Overbet",
      "heroCards": [
        "Qh",
        "Td"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h",
        "6s"
      ],
      "question": "¿Qué sucede si metes una Overbet del 150% en el River con una mano media como Q♥ T♦ en Q♠ 8♦ 3♣ 2♥ 6♠?",
      "options": [
        "Cobras valor máximo de todos los pares de Ochos",
        "Solo consigues que foldeen todas las manos peores y te paguen todas las mejores",
        "Obligas a AQ y KQ a foldear el 100% de las veces"
      ],
      "correctIndex": 1,
      "explanation": "Mezclar manos de fuerza media en una Overbet te aísla contra la parte superior del rango rival: todo lo peor foldea y todo lo mejor te paga."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Ratio exacto B150%",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4h",
        "2s",
        "7d"
      ],
      "question": "¿Cuál es el ratio exacto de equilibrio Valor : Farol para una Overbet del 150% del bote en el River?",
      "options": [
        "2 : 1 (66.7% Valor : 33.3% Bluffs)",
        "4 : 1 (80% Valor : 20% Bluffs)",
        "5 : 3 (62.5% Valor : 37.5% Bluffs)"
      ],
      "correctIndex": 2,
      "explanation": "Contra 1.5x bote el rival necesita 1.5 / 4.0 = 37.5% de equidad, lo que fija el equilibrio en 62.5% Valor : 37.5% Bluffs (5 : 3)."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Ratio exacto B200%",
      "heroCards": [
        "Ad",
        "Ac"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "4c",
        "2h",
        "5d"
      ],
      "question": "¿Cuál es el ratio exacto de equilibrio Valor : Farol para una Overbet del 200% del bote en el River?",
      "options": [
        "3 : 2 (60% Valor : 40% Bluffs)",
        "5 : 3 (62.5% Valor : 37.5% Bluffs)",
        "1 : 1 (50% Valor : 50% Bluffs)"
      ],
      "correctIndex": 0,
      "explanation": "Contra 2.0x bote el defensor necesita 2.0 / 5.0 = 40% de equidad, estableciendo el ratio 60% Valor : 40% Bluffs (3 : 2)."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Overbet 150% bote (30bb)",
      "heroCards": [
        "Kh",
        "Jc"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "5c",
        "2h",
        "4d"
      ],
      "question": "Frente a una Overbet del 150% del bote en el River (30bb en bote de 20bb), ¿qué % de equidad (redondeado al entero más cercano) necesita el defensor para empatar?",
      "correctPercent": 38,
      "tolerance": 2,
      "explanation": "Pagas 30bb para un bote total de 80bb (20 + 30 + 30): 30 ÷ 80 = 37.5% ≈ 38%, que coincide con el % de bluffs en equilibrio."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Ratio exacto B100%",
      "heroCards": [
        "Kd",
        "Kc"
      ],
      "boardCards": [
        "Ks",
        "7h",
        "3d",
        "2c",
        "9s"
      ],
      "question": "Para una apuesta estándar del 100% del bote (1x) en el River, ¿qué ratio exacto Valor : Farol exige el equilibrio?",
      "options": [
        "3 : 2 (60% Valor : 40% Bluffs)",
        "2 : 1 (66.7% Valor : 33.3% Bluffs)",
        "3 : 1 (75% Valor : 25% Bluffs)"
      ],
      "correctIndex": 1,
      "explanation": "Ante 100% bote el rival recibe 2:1 (33.3% equidad), lo que corresponde exactamente a 66.7% Valor : 33.3% Bluffs (ratio 2 : 1)."
    }
  ],
  "34.4": [
    {
      "type": "choice",
      "position": "CASH DEEPSTACK (200bb)",
      "pot": "BOTE: 6bb · FLOP",
      "villain": "Profundidad 150bb–250bb",
      "heroCards": [
        "9s",
        "9d"
      ],
      "boardCards": [
        "Ks",
        "9c",
        "3h"
      ],
      "question": "En Cash Deepstack (150bb–250bb) en un bote único de 6bb al Flop, ¿por qué son obligatorias las líneas de Overbet 150% Turn + 150%–200% River?",
      "options": [
        "Porque apostando solo 50%–66% por calle es matemáticamente imposible meter 200bb al centro para rentabilizar sets y colores nuts",
        "Porque con 200bb está prohibido apostar menos del bote",
        "Porque los rivales deepstack foldean siempre ante apuestas del 66%"
      ],
      "correctIndex": 0,
      "explanation": "Desde un bote de 6bb con 200bb detrás, las apuestas pequeñas no logran comprometer el stack; las Overbets geométricas son obligatorias para cobrar cajas con tus nuts."
    },
    {
      "type": "choice",
      "position": "MTT (30bb)",
      "pot": "BOTE: 10bb · TURN",
      "villain": "SPR 2.0 en Turn",
      "heroCards": [
        "Ah",
        "As"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "3h",
        "2s"
      ],
      "question": "¿Por qué las Overbets de 2x el bote apenas son necesarias en torneos (MTT) con stacks de 25bb–40bb?",
      "options": [
        "Porque en torneos nunca hay rangos capeados",
        "Porque el SPR en Turn ya ronda 1.5–2.5 tras una C-Bet normal, logrando el compromiso geométrico con apuestas del 50%–80%",
        "Porque en MTT solo se puede apostar el 33% del bote"
      ],
      "correctIndex": 1,
      "explanation": "Con 25bb–40bb el SPR ya es bajo al llegar al Turn (1.5–2.5), así que sizings del 50%–80% meten todo el stack sin necesidad de 2x bote."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 22bb",
      "villain": "Recreacional inelástico con Top Pair",
      "heroCards": [
        "8c",
        "8d"
      ],
      "boardCards": [
        "As",
        "8h",
        "4d",
        "2c",
        "6s"
      ],
      "question": "Juegas contra un recreacional curioso/inelástico cuya frecuencia de Call con Top Pair apenas baja al pasar de B75% a B180%. ¿Cuál es el desvío explotativo óptimo?",
      "options": [
        "Apostar 33% para que no se asuste",
        "Mantener el 40% de faroles teóricos en tus Overbets",
        "Eliminar los faroles y hacer Overbet masiva por valor"
      ],
      "correctIndex": 2,
      "explanation": "Frente a rivales inelásticos que pagan igual B75% que B180% con un As, quitas los bluffs y maximizas valor con Overbets gigantes."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 24bb",
      "villain": "Regular Weak-Tight (foldea 70%–75%)",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5c",
        "2s",
        "7h"
      ],
      "question": "Un regular conservador (Weak-Tight) foldea un 70%–75% ante Overbets de 150% en el River (en lugar del 60% teórico). ¿Cómo lo explotas?",
      "options": [
        "Aumentando tus Overbet Bluffs con blockers, que imprimen EV desproporcionado",
        "Dejando de farolear por completo y haciendo solo Check-Back",
        "Reduciendo tus apuestas a 25% del bote para que pague más"
      ],
      "correctIndex": 0,
      "explanation": "Cuando un Weak-Tight sobre-foldea un 10%–15% extra por miedo a pagar 120bb con Top Pair, tus Overbet Bluffs con blockers generan beneficio masivo."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 26bb",
      "villain": "Psicología Weak-Tight",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Ad",
        "8c",
        "4s",
        "2h",
        "6d"
      ],
      "question": "¿Qué miedo psicológico lleva a los regulares Weak-Tight a foldear 70%–75% frente a una Overbet grande en el River?",
      "options": [
        "Miedo a perder su posición en la mesa",
        "Terror a pagar 120bb con un simple Top Pair en el River",
        "Confusión al calcular las ciegas preflop"
      ],
      "correctIndex": 1,
      "explanation": "Ver una apuesta de 1.5x–2x bote fuera de su zona de confort paraliza a los Weak-Tight con manos de un solo par, provocándoles sobre-folds severos."
    },
    {
      "type": "slider",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Overbet Bluff 150% (30bb)",
      "heroCards": [
        "As",
        "Tc"
      ],
      "boardCards": [
        "Ks",
        "8s",
        "4d",
        "2s",
        "6h"
      ],
      "question": "Haces un Overbet Bluff del 150% del bote (30bb en bote de 20bb) con 0% equidad si te pagan. ¿Qué % de Fold Equity necesitas como mínimo para que el farol sea rentable?",
      "correctPercent": 60,
      "tolerance": 2,
      "explanation": "Fold Equity mínima = Apuesta / (Bote + Apuesta) = 30 / (20 + 30) = 30 / 50 = 60%. Contra un Weak-Tight que foldea 70%–75%, imprimes EV."
    }
  ],
  "34.5": [
    {
      "type": "choice",
      "position": "TURN / RIVER",
      "pot": "BOTE: 16bb",
      "villain": "Checklist Overbet (Paso 1)",
      "heroCards": [
        "Qd",
        "Qh"
      ],
      "boardCards": [
        "Qc",
        "7s",
        "3d",
        "2c"
      ],
      "question": "Antes de deslizar la barra por encima del 100% del bote, ¿qué validas en el Paso 1 (Auditoría de Nuts)?",
      "options": [
        "Si posees ventaja abrumadora de manos máximas mientras el rival está capeado",
        "Si llevas más de una hora ganando en la mesa",
        "Si tu mano es un segundo par con buen kicker"
      ],
      "correctIndex": 0,
      "explanation": "El Paso 1 confirma que posees la Ventaja de Nuts en exclusiva o de forma abrumadora frente a un rango rival capeado."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 14bb",
      "villain": "Checklist Overbet (Paso 2)",
      "heroCards": [
        "7s",
        "7c"
      ],
      "boardCards": [
        "Kd",
        "7h",
        "2s",
        "4c"
      ],
      "question": "¿En qué consiste el Paso 2 (Cálculo 2e) del protocolo para activar una Overbet Geométrica?",
      "options": [
        "Calcular cuántas cartas del mazo completan escalera",
        "Calcular qué porcentaje igual g en Turn y River mete exactamente el stack efectivo restante",
        "Dividir tu stack entre 2 y apostar siempre eso en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "El Cálculo 2e halla la fracción constante g del bote en Turn y River que compromete limpiamente el stack efectivo restante."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 22bb",
      "villain": "Checklist Overbet (Paso 3)",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "8h",
        "4d",
        "2c",
        "6s"
      ],
      "question": "En el Paso 3 (Selección Polar) del checklist de Overbet, ¿qué grupo de manos debe quedar ESTRICTAMENTE fuera de tu Overbet?",
      "options": [
        "Tus sets y escaleras nuts",
        "Tus bluffs seleccionados con blockers clave",
        "Tus manos de valor medio"
      ],
      "correctIndex": 2,
      "explanation": "La Selección Polar admite solo el tope de valor y faroles selectos con equidad/blockers; jamás manos de valor medio."
    },
    {
      "type": "choice",
      "position": "TURN",
      "pot": "BOTE: 12bb · SPR 7.5",
      "villain": "Aplicación del checklist",
      "heroCards": [
        "Qc",
        "Qd"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c",
        "2h"
      ],
      "question": "En el Turn con SPR 7.5 tienes Top Set en carta blanca contra BB capeado. Siguiendo los 3 pasos del checklist, ¿qué sizing eliges?",
      "options": [
        "Overbet del 150% en Turn para dejar exactamente otro 150% en River",
        "Apuesta del 33% en Turn para no asustar al BB",
        "Check-Back en Turn para disimular tu fuerza"
      ],
      "correctIndex": 0,
      "explanation": "Cumples los 3 pasos: ventaja de nuts ante rango capeado, cálculo 2e para SPR 7.5 = 150%, y tope absoluto de valor."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS",
      "pot": "BOTE: 24bb",
      "villain": "Presión sobre rangos capeados",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Kc",
        "8d",
        "3s",
        "2h",
        "5c"
      ],
      "question": "¿Por qué incorporar Overbets geométricas duplica la presión sobre los rangos capeados en cada sesión?",
      "options": [
        "Porque te permite ganar el bote sin mostrar nunca tus cartas",
        "Porque obligas a tus rivales a jugar botes gigantescos fuera de su zona de confort con un simple par, mientras tú dominas los ratios 5:3 o 3:2",
        "Porque elimina la necesidad de estudiar defensa MDF"
      ],
      "correctIndex": 1,
      "explanation": "Las Overbets geométricas fuerzan al rival a tomar decisiones de stack completo con manos de un par bajo tu control matemático de ratios y blockers."
    },
    {
      "type": "choice",
      "position": "RIVER",
      "pot": "BOTE: 20bb",
      "villain": "Verificación Paso 3 con bluff",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Ks",
        "9s",
        "5c",
        "2s",
        "7h"
      ],
      "question": "Confirmaste Ventaja de Nuts y rival capeado en el River K♠ 9♠ 5♣ 2♠ 7♥. Tienes A♠ 4♦. ¿Por qué esta mano aprueba el Paso 3 para un Overbet Bluff del 200%?",
      "options": [
        "Porque A-high tiene demasiado valor medio para hacer Check",
        "Porque bloquea las parejas de 77 y 55 del rival",
        "Porque es un farol polarizado con el bloqueador del Nut Flush (A♠), no una mano de valor medio"
      ],
      "correctIndex": 2,
      "explanation": "A♠ 4♦ sin valor de showdown suficiente pero con el bloqueador A♠ a las nuts encaja perfectamente en el grupo selecto de bluffs del Paso 3."
    }
  ],
  "35.1": [
    {
      "type": "choice",
      "position": "NODLOCK · MES",
      "pot": "BOTE: 14bb",
      "villain": "Rival bloqueado",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [
        "Kc",
        "8h",
        "3s"
      ],
      "question": "Al aplicar Node Locking en un solver, ¿qué acción matemática realizas exactamente antes de recalcular nuestra estrategia?",
      "options": [
        "Obligas al solver a calcular el equilibrio de Nash puro para ambos jugadores",
        "Congelas las frecuencias reales y subóptimas del rival en un nodo concreto para hallar nuestra MES",
        "Eliminas todos los faroles de tu propio rango para reducir la varianza"
      ],
      "correctIndex": 1,
      "explanation": "Node Locking congela las frecuencias reales del oponente en un nodo para que el solver calcule nuestra Mejor Respuesta Explotativa (MES)."
    },
    {
      "type": "choice",
      "position": "ÁRBOL MULTI-CALLE",
      "pot": "BOTE: 18bb",
      "villain": "Pool over-foldea River",
      "heroCards": [
        "Qd",
        "9d"
      ],
      "boardCards": [
        "Jc",
        "7s",
        "2d",
        "4h"
      ],
      "question": "Bloqueas un desvío del rival únicamente en el River dentro del solver. ¿Cómo afecta esto al resto del árbol de decisión?",
      "options": [
        "No altera nada en calles anteriores porque el Flop y el Turn se resuelven de forma independiente",
        "Solo cambia el tamaño de la C-Bet en el Flop pero no las frecuencias del Turn",
        "El desvío del River se propaga hacia atrás y modifica también nuestras frecuencias óptimas de Flop y Turn"
      ],
      "correctIndex": 2,
      "explanation": "En un árbol de juego acoplado, cualquier leak bloqueado en el River se propaga hacia atrás (backpropagation), cambiando qué manos conviene barrilear o defender en Flop y Turn."
    },
    {
      "type": "choice",
      "position": "MDA · COLAPSO",
      "pot": "BOTE: 26bb",
      "villain": "B75% River (19% bluffs)",
      "heroCards": [
        "Ac",
        "Th"
      ],
      "boardCards": [
        "Ks",
        "Ts",
        "6d",
        "3c",
        "2h"
      ],
      "question": "En equilibrio GTO, un 3.er barril de 75% del bote debe llevar ~30% de faroles y tus bluff-catchers son indiferentes. Si el MDA muestra que el pool solo farolea un 19% en esa línea, ¿qué ordena el Node Lock?",
      "options": [
        "Foldear el 100% de los bluff-catchers puros porque su EV de pago pasa a ser negativo",
        "Seguir pagando el 57% de los bluff-catchers guiado por blockers para respetar MDF",
        "Pagar el 19% de las veces para igualar la frecuencia de farol del rival"
      ],
      "correctIndex": 0,
      "explanation": "Bajo Node Locking las frecuencias mixtas colapsan a 0% o 100%: si el rival farolea 19% en vez de 30%, todos los bluff-catchers puros tienen EV negativo y se foldean al 100%."
    },
    {
      "type": "choice",
      "position": "TEORÍA MES",
      "pot": "BOTE: 10bb",
      "villain": "Frecuencias mixtas",
      "heroCards": [
        "Kh",
        "Qd"
      ],
      "boardCards": [
        "9s",
        "5c",
        "2d"
      ],
      "question": "¿Por qué en equilibrio GTO muchas manos son mixtas (ej. 50% Bet / 50% Check), mientras que en la Mejor Respuesta Explotativa (MES) colapsan a 0% o 100%?",
      "options": [
        "Porque el solver se queda sin memoria RAM al calcular desvíos explotativos",
        "Porque en GTO las manos fronterizas son indiferentes (EV igual), y cualquier desvío rival rompe esa indiferencia inclinando el EV a una sola acción",
        "Porque la MES prohíbe matemáticamente hacer Check con manos medias"
      ],
      "correctIndex": 1,
      "explanation": "En equilibrio, las manos mixtas tienen exactamente el mismo EV en ambas acciones. En cuanto el rival se desvía, una opción pasa a tener mayor EV y la MES la elige al 100%."
    },
    {
      "type": "choice",
      "position": "FLUJO NODLOCK",
      "pot": "BOTE: 12bb",
      "villain": "Leak de población",
      "heroCards": [
        "7h",
        "6h"
      ],
      "boardCards": [
        "Ad",
        "8c",
        "4s"
      ],
      "question": "¿Cuál es la secuencia correcta de 3 pasos para extraer un desvío rentable mediante Node Locking?",
      "options": [
        "Inventar una lectura intuitiva → cambiar tu sizing → revisar si ganaste la mano",
        "Jugar 100% GTO primero → bloquear tus propias cartas → pedirle al rival que se adapte",
        "Medir el leak real con datos → bloquear ese nodo en el solver → observar qué manos mixtas pasan a 100% Bet, Raise o Fold"
      ],
      "correctIndex": 2,
      "explanation": "El protocolo científico es: 1) medir la frecuencia real del rival/pool, 2) congelarla en el solver (Node Lock) y 3) identificar qué combos colapsan a 100% para capturar el EV extra."
    },
    {
      "type": "slider",
      "position": "MDA · RIVER B75%",
      "pot": "BOTE: 20bb",
      "villain": "Apuesta 15bb (75% Pot)",
      "heroCards": [
        "Qh",
        "Jd"
      ],
      "boardCards": [
        "Kd",
        "Js",
        "7c",
        "4s",
        "2c"
      ],
      "question": "Frente a un 3.er barril de 75% del bote en el River, ¿qué porcentaje mínimo de faroles (~%) necesita llevar el agresor en equilibrio GTO para que tus bluff-catchers sean indiferentes?",
      "correctPercent": 30,
      "tolerance": 3,
      "explanation": "Ante una apuesta de 75% del bote, pagas 0.75 para ganar un bote total de 1 + 0.75 + 0.75 = 2.50. 0.75 / 2.50 = 30% de faroles requeridos en equilibrio."
    }
  ],
  "35.2": [
    {
      "type": "choice",
      "position": "BTN vs CO (100bb)",
      "pot": "BOTE: 11bb",
      "villain": "CO C-Bet Flop, Check Turn",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "4d",
        "2s"
      ],
      "question": "Flotaste la C-Bet de 33% del CO en Flop K♠ 8♣ 4♦ y en el Turn 2♠ el CO hace Check. Según el MDA, ¿por qué su rango está masivamente desprotegido aquí?",
      "options": [
        "Porque los humanos apuestan demasiado a menudo sus manos fuertes en el Turn y rara vez atrapan con Check",
        "Porque el 2♠ completa todos los proyectos de color del BTN",
        "Porque el CO nunca tiene reyes cuando hace C-Bet del 33% en el Flop"
      ],
      "correctIndex": 0,
      "explanation": "El MDA demuestra que el agresor OOP casi nunca protege su rango de Check en el Turn con manos fuertes, dejando su rango capeado y vulnerable a presión."
    },
    {
      "type": "choice",
      "position": "BTN vs CO · TURN",
      "pot": "BOTE: 11bb",
      "villain": "CO Check en Turn 2♠",
      "heroCards": [
        "Qd",
        "Td"
      ],
      "boardCards": [
        "Ks",
        "8c",
        "4d",
        "2s"
      ],
      "question": "En el mismo spot (CO hizo C-Bet 33% Flop y Check Turn 2♠), ¿qué línea explotativa recomienda el Node Lock con Q♦ T♦?",
      "options": [
        "Check-Back en Turn para intentar ligar una Dama o Diez gratis",
        "Línea Float-Bet-Bet: apostar 66%-75% en Turn y rematar con 3.er barril en River",
        "Apostar 25% en Turn y rendirse siempre en el River si paga"
      ],
      "correctIndex": 1,
      "explanation": "Atacar el Check desprotegido del Turn con 66%-75% seguido de 3.er barril en River genera más de un 68% de folds según el MDA, haciendo ultra rentable cualquier float con blockers."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (100bb)",
      "pot": "BOTE: 7.5bb",
      "villain": "BTN C-Bet 33% (95% rango)",
      "heroCards": [
        "9d",
        "8d"
      ],
      "boardCards": [
        "Jd",
        "6c",
        "2s"
      ],
      "question": "El BTN hace C-Bet automática del 33% en J♦ 6♣ 2♠ y el MDA muestra que el pool sobre-foldea un 12%-15% ante Check-Raise sin contraatacar con 3-Bets. ¿Qué acción maximiza EV con 9♦ 8♦?",
      "options": [
        "Check-Fold porque no has ligado pareja en el Flop",
        "Donk-Bet del 100% en el Turn tras solo pagar el Flop",
        "Check-Raise explotativo aprovechando tus backdoors de escalera y diamantes"
      ],
      "correctIndex": 2,
      "explanation": "Con dos overcards al 6 y backdoors de escalera y color, 9♦ 8♦ es un candidato estelar para expandir el Check-Raise en Flop contra un rival que sobre-foldea a la agresión."
    },
    {
      "type": "choice",
      "position": "BB vs BTN · RIVER",
      "pot": "BOTE: 42bb",
      "villain": "Reg mete Overbet River",
      "heroCards": [
        "As",
        "Jh"
      ],
      "boardCards": [
        "Jd",
        "7c",
        "4s",
        "2h",
        "8d"
      ],
      "question": "Llegas OOP al River con A♠ J♥ (Top Pair Top Kicker) en un board seco tras Flop + Turn + Overbet River de un regular estándar del pool. ¿Qué dicta el Node Lock basado en MDA?",
      "options": [
        "Fold explotativo porque la población sub-farolea crónicamente los 3 barriles grandes",
        "Hero-Call obligado porque tienes Top Pair Top Kicker",
        "Check-Raise All-in de farol aprovechando el As de picas"
      ],
      "correctIndex": 0,
      "explanation": "En líneas de triple barril con Overbet River, el pool rara vez encuentra suficientes faroles; el Node Lock convierte incluso TPTK en Fold explotativo."
    },
    {
      "type": "choice",
      "position": "BB vs BTN (100bb)",
      "pot": "BOTE: 7.5bb",
      "villain": "BTN C-Bet 33% rango entero",
      "heroCards": [
        "Ac",
        "5h"
      ],
      "boardCards": [
        "Jd",
        "6c",
        "2s"
      ],
      "question": "En J♦ 6♣ 2♠ contra un BTN que C-Betea al 95% y sobre-foldea ante Check-Raise, además de 9♦ 8♦, ¿qué tipo de mano sin pareja elige el Node Lock para ampliar el Check-Raise?",
      "options": [
        "Solo parejas hechas de 77 a TT para protegerlas",
        "Manos con backdoor y bloqueador al As como A♣ 5♥",
        "Únicamente basura sin ninguna carta alta ni proyecto como 4♣ 3♥"
      ],
      "correctIndex": 1,
      "explanation": "El Node Lock expande el Check-Raise con combos como A♣ 5♥ o 9♦ 8♦ que combinan bloqueadores/overcards con equidad backdoor para presionar en Turn."
    },
    {
      "type": "slider",
      "position": "MDA · FLOAT TURN",
      "pot": "BOTE: 12bb",
      "villain": "OOP Check Turn tras C-Bet",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Kd",
        "7s",
        "4h",
        "2c"
      ],
      "question": "Según los datos de MDA estudiados en la lección 35.2, al atacar con 66%-75% Turn + River el Check en Turn del agresor OOP, ¿a partir de qué % aproximado supera la tasa de fold del pool?",
      "correctPercent": 68,
      "tolerance": 4,
      "explanation": "El MDA muestra que la línea Float-Bet-Bet (66%-75% Turn + barril River) frente al Check desprotegido en Turn genera una tasa de fold superior al 68%."
    }
  ],
  "35.3": [
    {
      "type": "choice",
      "position": "HUD · MUESTRA PEQUEÑA",
      "pot": "BOTE: 12bb",
      "villain": "3-Bet 18% en 28 manos",
      "heroCards": [
        "Ah",
        "2c"
      ],
      "boardCards": [],
      "question": "Tu HUD muestra que el rival tiene un 18% de 3-Bet, pero solo tienes 28 manos suyas. ¿Por qué meter un 4-Bet bluff con A2o aquí es una fuga grave?",
      "options": [
        "Porque nunca se debe hacer 4-Bet bluff con un As bloqueador",
        "Porque un 18% de 3-Bet indica que el rival es un Nit extremo",
        "Porque 28 manos son ruido estadístico puro y no permiten inferir su frecuencia real de 3-Bet"
      ],
      "correctIndex": 2,
      "explanation": "Operar sobre 28 manos de HUD es caer en el sesgo de muestra minúscula; necesitas cientos de ocurrencias para confiar en estadísticas postflop o de 3-Bet."
    },
    {
      "type": "choice",
      "position": "BAYES · 0-50 MANOS",
      "pot": "BOTE: 6bb",
      "villain": "Rival desconocido (30 manos)",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "9h",
        "6d",
        "3c"
      ],
      "question": "Solo tienes 30 manos de un rival recién sentado. Según la actualización Bayesiana Pool → Individuo, ¿en qué debes basar el ~90% de tu estrategia inicial?",
      "options": [
        "En el prior MDA de su arquetipo (Regular del nivel vs Recreacional por stack/sizings)",
        "En las últimas 3 manos que le viste ganar",
        "En jugar completamente al azar hasta llegar a 500 manos"
      ],
      "correctIndex": 0,
      "explanation": "Con 0–50 manos, tu mejor estimación (prior Bayesiano) consiste en clasificar rápido al rival como Reg o Rec y aplicar al 90% las tendencias MDA de su grupo."
    },
    {
      "type": "choice",
      "position": "SHOWDOWN ÚNICO",
      "pot": "BOTE: 15bb",
      "villain": "Rival hizo Limp-Call K4o UTG",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [
        "Kc",
        "8s",
        "5h"
      ],
      "question": "Apenas llevas 15 manos en la mesa, pero acabas de ver en el showdown que un rival hizo Limp-Call con K4o desde UTG. ¿Cómo interpreta esto la Regla del Showdown único?",
      "options": [
        "Debes ignorarlo hasta acumular al menos 1.000 manos en el HUD",
        "Una sola mano imposible en GTO es evidencia Bayesiana decisiva de perfil recreacional",
        "Significa que está balanceando su rango de limp en UTG al estilo GTO"
      ],
      "correctIndex": 1,
      "explanation": "Ver una línea imposible en teoría (como limp-call K4o UTG o donk-bluff sin equidad multiway) actualiza de inmediato tu modelo Bayesiano hacia perfil recreacional."
    },
    {
      "type": "choice",
      "position": "AUTO-NIVELACIÓN",
      "pot": "BOTE: 22bb",
      "villain": "Regular Top High Stakes",
      "heroCards": [
        "Tc",
        "9c"
      ],
      "boardCards": [
        "Kh",
        "7d",
        "3s",
        "2c"
      ],
      "question": "Llevas tres órbitas atacando agresivamente los Checks en Turn de un regular de élite, y de pronto empieza a hacerte Check-Call en Turn y Check-Raise en River. ¿Qué error estás cometiendo si insistes en sobre-farolear?",
      "options": [
        "Falta de volumen de manos en tu sesión",
        "No usar un tamaño de apuesta suficientemente pequeño en el Flop",
        "Nivelarte sin pruebas ignorando que un regular atento ya ajustó ampliando sus trampas de Check-Call"
      ],
      "correctIndex": 2,
      "explanation": "Contra regulares capaces de adaptarse, insistir en un desvío extremo te vuelve explotable; cuando detectas su contraajuste, debes replegarte hacia la línea base GTO."
    },
    {
      "type": "choice",
      "position": "BAYES · 500+ MANOS",
      "pot": "BOTE: 10bb",
      "villain": "Reg con 700 manos en HUD",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "Qc",
        "8d",
        "4s"
      ],
      "question": "Cuando acumulas entre 300 y 1.000+ manos y showdowns clave de un oponente específico, ¿cómo evoluciona tu ponderación Bayesiana?",
      "options": [
        "Desplazas progresivamente el peso desde el MDA del pool hacia sus estadísticas y lecturas reales",
        "Sigues aplicando siempre al 90% el promedio del pool para no sesgarte",
        "Abandonas cualquier lectura individual y juegas 100% GTO fijo"
      ],
      "correctIndex": 0,
      "explanation": "La actualización Bayesiana parte del prior poblacional (MDA) y transfiere peso gradualmente a las estadísticas individuales conforme la muestra gana significancia."
    },
    {
      "type": "choice",
      "position": "DETECCIÓN RÁPIDA",
      "pot": "BOTE: 3bb",
      "villain": "Nuevo jugador con 64bb",
      "heroCards": [
        "Ad",
        "Qh"
      ],
      "boardCards": [],
      "question": "Un jugador desconocido se sienta con 64bb (stack incompleto), hace limp en MP y luego paga una subida con sizing atípico. ¿Qué te permite hacer este indicio inmediato?",
      "options": [
        "Esperar 300 manos antes de etiquetarlo",
        "Asignarle de inmediato el prior MDA de recreacional sin necesitar cientos de manos de HUD",
        "Tratarlo como un regular short-stack de libro GTO"
      ],
      "correctIndex": 1,
      "explanation": "Señales estructurales como stack incompleto (<100bb), limps y sizings raros permiten asignar inmediatamente el prior MDA de recreacional."
    }
  ],
  "35.4": [
    {
      "type": "choice",
      "position": "RIVAL INELÁSTICO",
      "pot": "BOTE: 18bb",
      "villain": "Calling Station en River",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [
        "Kh",
        "9c",
        "4s",
        "2d",
        "7c"
      ],
      "question": "Te enfrentas en el River a un rival inelástico: paga siempre con cualquier Top Pair (sea 40% o 130%) y foldea tercer par (sea 25% o 100%). Tienes valor fuerte con A♠ K♦. ¿Qué sizing maximiza tu EV?",
      "options": [
        "Apostar 33% del bote para no asustarle",
        "Pasar para inducir un farol",
        "Usar un sizing gigante (125%+ del bote) porque su frecuencia de pago con manos fuertes no cambia"
      ],
      "correctIndex": 2,
      "explanation": "Contra un rival inelástico, desacoplas tus sizings: apuestas enorme (125%+) con tu valor porque pagará igual sus pares altos."
    },
    {
      "type": "choice",
      "position": "RIVAL INELÁSTICO · BLUFF",
      "pot": "BOTE: 16bb",
      "villain": "Rival inelástico en River",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Kd",
        "8s",
        "5c",
        "2h",
        "3d"
      ],
      "question": "Contra ese mismo rival inelástico (foldea sus manos débiles ante cualquier apuesta y paga sus pares altos ante cualquier tamaño), decides farolear en el River con Q♥ J♥. ¿Qué tamaño es óptimo?",
      "options": [
        "Un sizing mínimo de 20%-25% del bote para comprar exactamente los mismos folds al menor coste",
        "Overbet del 150% del bote para meter máxima presión",
        "Apostar 75% del bote para mantener balanceado tu rango"
      ],
      "correctIndex": 0,
      "explanation": "Si el rival es inelástico, un farol de 20%-25% consigue los mismos folds de sus manos débiles que uno de 100%, ahorrándote una fortuna cuando tiene Top Pair."
    },
    {
      "type": "choice",
      "position": "RIVAL ELÁSTICO",
      "pot": "BOTE: 20bb",
      "villain": "Rival sensible al precio",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "6c",
        "3h",
        "2s"
      ],
      "question": "Juegas contra un rival elástico (muy sensible al tamaño de apuesta). ¿Cómo calibras tu sizing de valor fino vs farol en el River?",
      "options": [
        "Usas siempre el mismo tamaño de 150% tanto para valor fino como para farol",
        "Buscas el techo máximo que aún paga en valor fino (ej. 55%) y el punto exacto de rotura donde foldea Top Pairs débiles al farolear (ej. 80%)",
        "Apuestas siempre 20% porque los rivales elásticos nunca pagan apuestas grandes"
      ],
      "correctIndex": 1,
      "explanation": "Frente a un rival elástico, identificas el precio umbral: el máximo que tolera pagar cuando vas por valor fino y el punto de rotura que dispara sus folds cuando faroleas."
    },
    {
      "type": "choice",
      "position": "REGULAR OBSERVADOR",
      "pot": "BOTE: 24bb",
      "villain": "Reg atento en River",
      "heroCards": [
        "Ks",
        "Qs"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "4h",
        "2s",
        "9c"
      ],
      "question": "¿Por qué NO debes desacoplar tus sizings por fuerza de mano (25% bluffs / 125% valor) contra un regular observador?",
      "options": [
        "Porque el software no permite apostar 25% y 125% en la misma sesión",
        "Porque en GTO siempre está prohibido hacer Overbets en el River",
        "Porque detectará el patrón de sizing tells, foldeará a tus Overbets y te hará Check-Raise a tus apuestas pequeñas"
      ],
      "correctIndex": 2,
      "explanation": "Desacoplar sizings funciona contra recreacionales o pools inconscientes; un regular observador leerá tus tamaños como un libro abierto y te aplastará."
    },
    {
      "type": "choice",
      "position": "MDA · FUGA #4",
      "pot": "BOTE: 14bb",
      "villain": "Rival pasa Turn y River",
      "heroCards": [
        "Td",
        "9d"
      ],
      "boardCards": [
        "As",
        "Tc",
        "6h",
        "3d",
        "2c"
      ],
      "question": "El rival ha mostrado pasividad pasando en Turn y River (rango capeado) y tú tienes pareja media con T♦ 9♦. Según las 4 fugas universales del MDA, ¿qué línea exprime más valor?",
      "options": [
        "Apostar Thin Value pequeño (Block-Bet 25%-33%) para cobrar de pares peores que nunca apostarían",
        "Check-Back siempre porque hay un As en el board",
        "Apostar 120% del bote para tirar a un posible As débil"
      ],
      "correctIndex": 0,
      "explanation": "Una de las 4 fugas universales del MDA es el pago excesivo a Thin Value pequeño (25%-33%) en River contra rangos capeados que pasan dos veces."
    },
    {
      "type": "choice",
      "position": "MDA · RAISE RIVER",
      "pot": "BOTE: 30bb",
      "villain": "Rival hace Raise en River",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Kc",
        "8h",
        "5s",
        "2d",
        "4c"
      ],
      "question": "Apuestas tu Top Pair en el River y un jugador estándar del pool te responde con un Raise grande. ¿Cuál de las 4 fugas universales del MDA aplica de forma más directa?",
      "options": [
        "El pool sobre-farolea los Raises en River, así que debes pagar siempre",
        "Under-bluff crónico en Raises de River: el pool casi nunca llega al % de faroles GTO, por lo que debes sobre-foldear pares simples y dobles bajas",
        "Debes hacer 3-Bet All-in con KQ para proteger tu rango"
      ],
      "correctIndex": 1,
      "explanation": "Los Raises en el River son una de las líneas más sub-faroleadas del póker humano; el Node Lock recomienda foldear pares simples e incluso dobles bajas."
    }
  ],
  "35.5": [
    {
      "type": "choice",
      "position": "ALGORITMO VIVO",
      "pot": "BOTE: 16bb",
      "villain": "Base GTO + Desvío",
      "heroCards": [
        "Ah",
        "Qs"
      ],
      "boardCards": [
        "Jc",
        "7d",
        "3s"
      ],
      "question": "En el algoritmo en vivo de 3 pasos para pasar de GTO a Node Lock, ¿por qué el primer paso es siempre ubicar la línea base GTO?",
      "options": [
        "Porque debes jugar GTO al 100% incluso contra un jugador que nunca foldea",
        "Porque sin GTO no puedes calcular cuántas fichas hay en el bote",
        "Porque GTO es tu sistema de coordenadas para medir en qué dirección y cuánto se equivoca el rival"
      ],
      "correctIndex": 2,
      "explanation": "GTO y explotación no son opuestos: GTO actúa como brújula y sistema de coordenadas para cuantificar el error del oponente."
    },
    {
      "type": "choice",
      "position": "COLAPSO FRONTERIZO",
      "pot": "BOTE: 18bb",
      "villain": "Rival paga demasiado",
      "heroCards": [
        "Kc",
        "Jc"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "5s",
        "2c"
      ],
      "question": "En un spot donde en GTO tu mano fronteriza es 50% Bet / 50% Check, detectas con evidencia sólida que el rival paga de más con pares débiles. ¿Qué dicta el paso 3 del algoritmo?",
      "options": [
        "Colapsar la mano al 100% Bet para capturar todo el EV extra de su error",
        "Mantener el 50%/50% usando un generador aleatorio",
        "Pasar al 100% para no darle implied odds"
      ],
      "correctIndex": 0,
      "explanation": "El paso 3 consiste en colapsar las manos indiferentes (mixtas en GTO) al 100% en la dirección que castiga el desvío confirmado del rival."
    },
    {
      "type": "choice",
      "position": "DOGMA vs NODLOCK",
      "pot": "BOTE: 35bb",
      "villain": "Nit dispara 3 barriles",
      "heroCards": [
        "As",
        "Qd"
      ],
      "boardCards": [
        "Qc",
        "9s",
        "4d",
        "2h",
        "6c"
      ],
      "question": "Un jugador Nit dispara 3 barriles grandes en un board seco. ¿Qué diferencia al dogma GTO pasivo del depredador Nodlock en este spot?",
      "options": [
        "El dogmático foldea siempre; el depredador Nodlock sube All-in",
        "El dogmático paga mecánicamente por MDF; el depredador Nodlock foldea explotativamente porque el Nit no tiene suficientes faroles",
        "Ambos deben pagar el 50% de las veces usando un reloj"
      ],
      "correctIndex": 1,
      "explanation": "Pagar triples barriles a un Nit por dogma de MDF es una fuga clásica; el jugador Nodlock desvía al 100% Fold cuando el rival sangra EV por falta de faroles."
    },
    {
      "type": "choice",
      "position": "ESCUDO GTO",
      "pot": "BOTE: 22bb",
      "villain": "Reg élite sin lecturas",
      "heroCards": [
        "Jd",
        "Td"
      ],
      "boardCards": [
        "Qs",
        "8d",
        "3c"
      ],
      "question": "Te sientas contra un regular de élite atento del cual no tienes ninguna lectura de desvío claro. ¿Qué postura recomienda la síntesis de la Unidad 35?",
      "options": [
        "Desviarte al 100% en cada calle para confundirlo",
        "Foldear todos tus proyectos para evitar varianza",
        "Proteger tus frecuencias como una roca cerca del equilibrio GTO hasta tener evidencia estadística real"
      ],
      "correctIndex": 2,
      "explanation": "La disciplina suprema es explotar sin piedad donde existe evidencia sólida y usar GTO como escudo inexpugnable frente a regulares atentos sin leaks detectados."
    },
    {
      "type": "choice",
      "position": "CALLING STATION",
      "pot": "BOTE: 14bb",
      "villain": "Rival nunca foldea",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "Ac",
        "Kd",
        "4h",
        "2s",
        "Jc"
      ],
      "question": "Llegas al River con 8♠ 7♠ sin ligar contra un Calling Station confirmado. En GTO esta mano podría farolear a cierta frecuencia. ¿Qué hace el enfoque Nodlock?",
      "options": [
        "Colapsa el farol a 0% (Check-Give up) porque el rival no foldea lo suficiente para que el bluff sea rentable",
        "Aleatoriza un 35% de farol para no estar desbalanceado",
        "Hace Overbet del 200% para obligarlo a pensar"
      ],
      "correctIndex": 0,
      "explanation": "Aleatorizar faroles contra un Calling Station es dogma GTO mal aplicado; con evidencia de over-call, el farol colapsa a 0%."
    },
    {
      "type": "choice",
      "position": "DIAGNÓSTICO DE FUGA",
      "pot": "BOTE: 12bb",
      "villain": "4 direcciones de error",
      "heroCards": [
        "Ah",
        "9h"
      ],
      "boardCards": [
        "Kh",
        "7c",
        "2d"
      ],
      "question": "En el paso 2 del algoritmo en vivo (Diagnosticar la fuga), ¿qué cuatro preguntas clave te haces sobre el desvío del oponente?",
      "options": [
        "¿Qué edad tiene, de qué país es, cuánto tiempo lleva jugando y qué avatar usa?",
        "¿Foldea de más, paga de más, farolea de menos o deja su rango de Check capeado?",
        "¿Usa HUD, juega en móvil, abre a 2.5bb o hace straddle?"
      ],
      "correctIndex": 1,
      "explanation": "Diagnosticar la dirección del error (over-fold, over-call, under-bluff o check capeado) te indica inmediatamente hacia dónde colapsar tus manos fronterizas."
    }
  ],
  "36.1": [
    {
      "type": "choice",
      "position": "ICM · CONCAVIDAD",
      "pot": "MESA FINAL (6 JUG)",
      "villain": "Fichas vs $EV",
      "heroCards": [
        "As",
        "Kd"
      ],
      "boardCards": [],
      "question": "¿Por qué en el modelo ICM cada ficha extra que ganas vale menos en dólares reales que la ficha que arriesgas perder?",
      "options": [
        "Porque la sala cobra más comisión cuanto más grande es tu stack",
        "Porque las ciegas suben más rápido para el Chip Leader",
        "Porque la estructura de premios tiene techo (no puedes ganar más que el 1.er premio), haciendo cóncava la relación entre fichas y $EV"
      ],
      "correctIndex": 2,
      "explanation": "Doblar tus fichas nunca duplica tu $EV debido al techo del 1.er premio, mientras que perderlas todas te deja en $0 o el cobro mínimo (utilidad cóncava)."
    },
    {
      "type": "choice",
      "position": "FÓRMULA BF",
      "pot": "MESA FINAL",
      "villain": "Cálculo Bubble Factor",
      "heroCards": [
        "Qs",
        "Qd"
      ],
      "boardCards": [],
      "question": "¿Cómo se define matemáticamente el Bubble Factor (BF) en un choque All-in contra otro jugador?",
      "options": [
        "$EV Perdido si pierdes el All-in dividido entre $EV Ganado si lo ganas",
        "$EV Ganado si doblas dividido entre $EV Perdido si caes",
        "Número de jugadores restantes dividido entre los puestos premiados"
      ],
      "correctIndex": 0,
      "explanation": "BF = ($EV Perdido al perder el all-in) / ($EV Ganado al ganarlo). Cuanto mayor es el dolor de perder respecto a la ganancia de doblar, mayor es el BF."
    },
    {
      "type": "slider",
      "position": "ICM · BF = 1.5",
      "pot": "BURBUJA MTT",
      "villain": "All-in sin dinero muerto",
      "heroCards": [
        "Jh",
        "Js"
      ],
      "boardCards": [],
      "question": "En un all-in sin dinero muerto donde tu Bubble Factor es BF = 1.5, ¿qué porcentaje de equidad mínima necesitas para empatar en $EV usando BF / (BF + 1)?",
      "correctPercent": 60,
      "tolerance": 3,
      "explanation": "Equidad Requerida = BF / (BF + 1) = 1.5 / 2.5 = 60% (un Risk Premium de +10% sobre el 50% de Cash)."
    },
    {
      "type": "slider",
      "position": "ICM · BF = 3.0",
      "pot": "MESA FINAL",
      "villain": "Presión extrema",
      "heroCards": [
        "Ac",
        "Kc"
      ],
      "boardCards": [],
      "question": "Si en un choque crítico de Mesa Final tu Bubble Factor alcanza BF = 3.0, ¿qué porcentaje de equidad mínima exige la fórmula BF / (BF + 1)?",
      "correctPercent": 75,
      "tolerance": 3,
      "explanation": "Con BF = 3.0, necesitas 3.0 / (3.0 + 1) = 3 / 4 = 75% de equidad solo para que el pago sea breakeven en dólares reales."
    },
    {
      "type": "choice",
      "position": "ASIMETRÍA DE STACKS",
      "pot": "FT · 6 JUGADORES",
      "villain": "CL (75bb) vs Medio (26bb)",
      "heroCards": [
        "Ad",
        "Ts"
      ],
      "boardCards": [],
      "question": "En una Mesa Final con un short stack de 5bb agonizando, ¿qué choque genera la máxima parálisis ICM (Bubble Factor extremo) entre dos jugadores?",
      "options": [
        "El Chip Leader de 75bb atacando al short stack de 5bb",
        "Dos stacks medios (ej. 26bb vs 28bb) chocando entre sí mientras el short de 5bb sigue vivo",
        "Dos short stacks de 5bb jugando all-in entre ellos"
      ],
      "correctIndex": 1,
      "explanation": "El choque entre dos stacks medios con un short stack vivo es el punto de máxima parálisis ICM: ninguno quiere bustear antes que el de 5bb y regalarle un salto de premios enorme."
    },
    {
      "type": "choice",
      "position": "SHORT STACK (5bb)",
      "pot": "FT · 6 JUGADORES",
      "villain": "Short Stack 5bb",
      "heroCards": [
        "Kd",
        "9s"
      ],
      "boardCards": [],
      "question": "Comparado con un stack medio de 25bb en la misma Mesa Final, ¿por qué un micro-stack desesperado de 5bb tiene un Bubble Factor más cercano a ChipEV?",
      "options": [
        "Porque los short stacks no están cubiertos por las reglas del ICM",
        "Porque al tener 5bb siempre recibe mejores cartas",
        "Porque ya tiene muy poco $EV acumulado que proteger, así que la asimetría entre perder y doblar es menor que la de un stack medio"
      ],
      "correctIndex": 2,
      "explanation": "Un micro-stack de 5bb tiene poco $EV que perder respecto a un stack de 25bb, por lo que su BF es más bajo y juega más cerca de ChipEV."
    }
  ],
  "36.2": [
    {
      "type": "choice",
      "position": "BTN · CHIP LEADER (68bb)",
      "pot": "FT · 6 JUGADORES",
      "villain": "SB 27bb / BB 24bb + 2 shorts",
      "heroCards": [
        "Kc",
        "5c"
      ],
      "boardCards": [],
      "question": "Eres Chip Leader (68bb) en BTN con dos shorts de 6bb y 9bb en UTG/MP, y stacks medios (27bb y 24bb) en ciegas. Te llega limpia con K♣ 5♣. ¿Por qué abrir aquí imprime $EV?",
      "options": [
        "Porque SB y BB tienen BF > 2.2 contra ti y solo pueden ir All-in con el ~5%-7% superior (99+, AQs+, AKo), permitiéndote abrir 75%-90%",
        "Porque K5s es favorita contra el 100% de los rangos de 3-Bet All-in",
        "Porque en Mesa Final las ciegas están obligadas a foldear todas las manos sin As"
      ],
      "correctIndex": 0,
      "explanation": "Cuando cubres a dos stacks medios con micro-stacks en la mesa, su BF > 2.2 les ata las manos y te permite abrir amplísimo (75%-90%) robando fichas sin resistencia."
    },
    {
      "type": "choice",
      "position": "CL · 3-BET BLOCKER",
      "pot": "FT · 6 JUGADORES",
      "villain": "Stack medio abre CO",
      "heroCards": [
        "As",
        "4d"
      ],
      "boardCards": [
        "Kd",
        "8c",
        "3h"
      ],
      "question": "En esa misma dinámica de Mesa Final donde cubres a los stacks medios, ¿qué combinación hace tan efectiva una línea de 3-Bet pequeño preflop y C-Bet del 20% con A♠ 4♦?",
      "options": [
        "Esperar ligar escalera al 5 en el Turn para hacer Check-Call",
        "Bloqueo al As (reduce combos de AA/AK/AQ del rival) + presión ICM sin arriesgar tu eliminación",
        "Generar el mayor bote posible para doblar al stack medio"
      ],
      "correctIndex": 1,
      "explanation": "A♠ 4♦ bloquea los combos premium que el stack medio necesita para defenderse, y una C-Bet pequeña (20%) captura el bote explotando su parálisis ICM."
    },
    {
      "type": "slider",
      "position": "BB · STACK MEDIO (28bb)",
      "pot": "FT · 2 SHORTS (4bb/6bb)",
      "villain": "CL te pone All-in",
      "heroCards": [
        "Ad",
        "Qc"
      ],
      "boardCards": [],
      "question": "Tienes 28bb en BB con A♦ Q♣ y hay dos shorts de 4bb y 6bb. Tu Bubble Factor frente al shove del Chip Leader es BF = 2.3. ¿Qué % de equidad mínima exige BF / (BF + 1)?",
      "correctPercent": 70,
      "tolerance": 3,
      "explanation": "2.3 / (2.3 + 1) = 2.3 / 3.3 = 69.7% (~70%). Como AQo no llega ni al 60% contra un rango razonable de shove, pasa a ser un Fold disciplinado en $EV."
    },
    {
      "type": "choice",
      "position": "BB · FOLD DISCIPLINADO",
      "pot": "FT · 2 SHORTS (4bb/6bb)",
      "villain": "Shove 28bb efectivos",
      "heroCards": [
        "Ad",
        "Qc"
      ],
      "boardCards": [
        "Jh",
        "7s",
        "2c"
      ],
      "question": "¿Por qué pagar 28bb All-in con A♦ Q♣ en esa Mesa Final (BF = 2.3) destruye cientos de dólares en $EV aunque en Cash Game sería un Call automático?",
      "options": [
        "Porque AQo pierde siempre contra parejas pequeñas",
        "Porque en torneos las cartas offsuit valen la mitad",
        "Porque en Cash BF = 1.0 (necesitas ~50%), pero con BF = 2.3 necesitas ~69.7% de equidad y AQo queda muy por debajo"
      ],
      "correctIndex": 2,
      "explanation": "El salto de BF = 1.0 a BF = 2.3 dispara el requisito de equidad casi un +20%, transformando un call trivial en cEV en un Fold clarísimo en $EV."
    },
    {
      "type": "choice",
      "position": "SATÉLITE · 11 PARA 10",
      "pot": "BURBUJA SATÉLITE",
      "villain": "CL te mete All-in",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [],
      "question": "Quedan 11 jugadores para 10 tickets idénticos en un satélite puro. Tienes el 2.º stack gigante mientras dos micro-stacks van all-in cada órbita. El líder te empuja All-in y miras A♠ A♥. ¿Por qué puede ser Fold matemático?",
      "options": [
        "Porque tu BF tiende a infinito: ganar duplica fichas que valen +$0 extra, mientras perder el ~18% de las veces te cuesta el ticket entero",
        "Porque AA solo tiene 50% de equidad en satélites",
        "Porque en los satélites el 1.er puesto gana el doble que el 10.º"
      ],
      "correctIndex": 0,
      "explanation": "En satélites puros todos los premios son iguales: una vez asegurado el ticket, acumular más fichas aporta +$0 en $EV, mientras un bad beat del 18% destruye el 100% de tu premio."
    },
    {
      "type": "choice",
      "position": "RANGO DEFENSA ICM",
      "pot": "FT · 6 JUGADORES",
      "villain": "CL abre BTN 68bb",
      "heroCards": [
        "8c",
        "8s"
      ],
      "boardCards": [],
      "question": "Eres SB con 27bb (stack medio) con dos shorts de 6bb y 9bb vivos, y el Chip Leader (68bb) abre en BTN. Según la lección 36.2, ¿qué rango aproximado puede ir All-in rentablemente contra él?",
      "options": [
        "Cualquier pareja desde 22+ y cualquier As suited",
        "Solo el ~5%-7% superior de la baraja (alrededor de 99+, AQs+, AKo)",
        "Aproximadamente el 35% superior de la baraja"
      ],
      "correctIndex": 1,
      "explanation": "Con BF > 2.2 frente al Chip Leader y dos micro-stacks por caer, el rango de re-shove rentable del stack medio se comprime drásticamente al ~5%-7% superior."
    }
  ],
  "36.3": [
    {
      "type": "choice",
      "position": "ICM POSTFLOP · MITO",
      "pot": "BOTE: 10bb · 35bb EF",
      "villain": "Choque entre 2 medios",
      "heroCards": [
        "Kh",
        "Jd"
      ],
      "boardCards": [
        "Ks",
        "9d",
        "4c"
      ],
      "question": "Juegas Postflop con 35bb en Mesa Final contra otro stack de 35bb habiendo un short de 3bb en la mesa. ¿Por qué es un leak devastador jugar este Flop exactamente igual que en Cash Game?",
      "options": [
        "Porque en Mesa Final no existen los proyectos de escalera",
        "Porque con 35bb el SPR es idéntico al de Cash 200bb",
        "Porque el ICM actúa en cada calle: perder un bote de 30bb que te baja de 35bb a 5bb destruye mucho más $EV del que ganas al subir de 35bb a 65bb"
      ],
      "correctIndex": 2,
      "explanation": "El ICM no solo existe en All-ins preflop; cada ficha perdida postflop que te deja moribundo cuesta muchísimo más $EV que las fichas ganadas al inflar el bote."
    },
    {
      "type": "choice",
      "position": "DOWNSIZING ICM",
      "pot": "BOTE: 8bb · FT",
      "villain": "Solver ICM Postflop",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "3c"
      ],
      "question": "Al comparar soluciones de solver Postflop en Cash vs Mesa Final con alto ICM, ¿qué ajuste de sizing aparece sistemáticamente?",
      "options": [
        "Downsizing global a apuestas contenidas (20%-25% o 33%) y mayor Pot Control entre stacks medios",
        "Aumentar las C-Bets a Overbets del 150% en el Flop",
        "Apostar exactamente el tamaño del bote en todas las calles"
      ],
      "correctIndex": 0,
      "explanation": "Bajo ICM alto, una apuesta pequeña del 20%-25% genera tanta presión de fold como un 50% en Cash, reduciendo además el riesgo de desangrar tu stack."
    },
    {
      "type": "choice",
      "position": "MDF BAJO ICM",
      "pot": "BOTE: 16bb · TURN",
      "villain": "CL presiona a cubierto",
      "heroCards": [
        "Tc",
        "9c"
      ],
      "boardCards": [
        "Jd",
        "9s",
        "5h",
        "2d"
      ],
      "question": "Eres el stack cubierto con alto Bubble Factor y el Chip Leader te apuesta en Turn amenazando tu torneo. ¿Cómo se modifica tu frecuencia de defensa respecto al MDF de Cash Game?",
      "options": [
        "Debes defender exactamente el MDF de Cash para no ser explotado",
        "Debes sobre-foldear por debajo del MDF de Cash porque las fichas perdidas valen mucho más en $EV",
        "Debes pagar más ancho que el MDF porque el líder farolea mucho"
      ],
      "correctIndex": 1,
      "explanation": "El jugador cubierto necesita ~62%-68% de equidad para jugarse la eliminación, por lo que matemáticamente DEBE foldear más que el MDF de ChipEV."
    },
    {
      "type": "choice",
      "position": "PRESIÓN DEL LÍDER",
      "pot": "BOTE: 12bb · FLOP",
      "villain": "Tú cubres cómodamente",
      "heroCards": [
        "Ah",
        "5h"
      ],
      "boardCards": [
        "Kc",
        "7h",
        "2s"
      ],
      "question": "Cubres cómodamente al rival en Mesa Final (tienes Low BF y él High BF). ¿Qué herramienta postflop maximiza la presión sobre su torneo?",
      "options": [
        "Pasar siempre hasta el River para no meterle miedo",
        "Apostar solo cuando tengas set o mejor",
        "Usar apuestas geométricas que amenacen su eliminación en Turn y River obligándole a sobre-foldear"
      ],
      "correctIndex": 2,
      "explanation": "Con Low BF frente a un rival cubierto, las líneas geométricas que ponen su torneo en riesgo en Turn/River explotan su necesidad de ~62%-68% de equidad para pagar."
    },
    {
      "type": "choice",
      "position": "SELECCIÓN DE MANOS ICM",
      "pot": "BB (30bb) · FT",
      "villain": "Defensa bajo High BF",
      "heroCards": [
        "Kd",
        "Jd"
      ],
      "boardCards": [],
      "question": "Cuando eres un stack cubierto bajo alta presión ICM, ¿qué perfil de manos conviene priorizar al defender preflop para jugar postflop?",
      "options": [
        "Manos con alta jugabilidad, potencial de Nuts o blockers (Ax suited, KQs) en lugar de offsuit dominadas",
        "Manos offsuit fácilmente dominadas como KJo o ATo para ligar Top Pair",
        "Cualquier pareja pequeña aunque no tengas odds implícitas"
      ],
      "correctIndex": 0,
      "explanation": "Bajo High BF, los pares medios y offsuit dominadas (KJo, ATo) sufren terriblemente ante presión multi-calle; brillan manos capaces de ligar Nuts o bloquearlas (Axs, KQs)."
    },
    {
      "type": "choice",
      "position": "BLUFF-CATCH RIVER ICM",
      "pot": "BOTE: 24bb · RIVER",
      "villain": "Error cuesta la vida",
      "heroCards": [
        "As",
        "Td"
      ],
      "boardCards": [
        "Th",
        "8c",
        "4s",
        "2d",
        "6s"
      ],
      "question": "Llegas al River en Mesa Final enfrentando una apuesta que pondría en peligro tu supervivencia en el torneo. ¿Qué ajuste exige el ICM sobre tus bluff-catchers marginales?",
      "options": [
        "Pagar con cualquier pareja media para proteger tu imagen",
        "Reducir tus bluff-catches al tope absoluto de tu rango, descartando hero-calls marginales",
        "Igualar exactamente igual que en el nivel 1 del torneo"
      ],
      "correctIndex": 1,
      "explanation": "Cuando un hero-call fallido cuesta la vida en el torneo, el Risk Premium exige recortar tus pagos al tope absoluto de tus bluff-catchers."
    }
  ],
  "36.4": [
    {
      "type": "choice",
      "position": "PKO · BOUNTY POWER",
      "pot": "INICIO PKO",
      "villain": "Cubres al All-in",
      "heroCards": [
        "Kd",
        "Ts"
      ],
      "boardCards": [],
      "question": "En el inicio de un torneo PKO, un jugador al que cubres va All-in. Aproximadamente, ¿a qué porcentaje de un stack inicial suele equivaler su bounty inicial en fichas (Bounty Power)?",
      "options": [
        "Apenas un 5% del stack inicial",
        "Al 100% de un stack inicial completo",
        "Alrededor del 30%-35% de un stack inicial en fichas"
      ],
      "correctIndex": 2,
      "explanation": "Al inicio de un PKO, un bounty inicial suele equivaler a ~30%-35% de un stack inicial en fichas, reduciendo drásticamente las Pot Odds necesarias para pagar si lo cubres."
    },
    {
      "type": "choice",
      "position": "PKO · POT ODDS",
      "pot": "PKO · CUBRES",
      "villain": "All-in con Bounty",
      "heroCards": [
        "Ah",
        "8d"
      ],
      "boardCards": [],
      "question": "En un spot PKO donde cubres a un short stack All-in, tus Pot Odds en fichas sin bounty exigirían un 42% de equidad. ¿Cómo altera el valor en efectivo del bounty tu umbral de pago?",
      "options": [
        "Lo baja aproximadamente a un 30%-33%, haciendo rentable pagar más ancho con manos vivas",
        "Lo sube al 55% por el riesgo de perder fichas",
        "No cambia nada porque el bounty solo cuenta en la Mesa Final"
      ],
      "correctIndex": 0,
      "explanation": "El bounty en efectivo reduce tu Bubble Factor (a veces por debajo de 1.0) y baja tu equidad mínima de pago de ~42% a ~30%-33% siempre que cubras al rival."
    },
    {
      "type": "slider",
      "position": "BBA · DEFENSA BB",
      "pot": "FASE INICIAL/MEDIA",
      "villain": "Min-raise 2bb + Ante 1bb",
      "heroCards": [
        "9h",
        "6h"
      ],
      "boardCards": [],
      "question": "Con Big Blind Ante (1bb de dinero muerto extra), un rival hace min-raise a 2bb y todos foldean hasta tu BB (pagas 1bb para un bote total de 5.5bb). ¿Qué % de equidad bruta exigen tus Pot Odds en cEV?",
      "correctPercent": 18,
      "tolerance": 3,
      "explanation": "Pagas 1bb para un bote final de 5.5bb (2bb apertura + 2bb tuyas + 0.5bb SB + 1bb BBA). 1 / 5.5 = 18.2% (~18%), obligándote a defender muy ancho sin ICM."
    },
    {
      "type": "choice",
      "position": "NODLOCK ICM · SUICIDA",
      "pot": "FT · CHIP LEADER",
      "villain": "Rec ignora ICM",
      "heroCards": [
        "Qc",
        "7d"
      ],
      "boardCards": [],
      "question": "Eres Chip Leader en Mesa Final y detectas que el stack medio recreacional de tu izquierda paga All-ins como si fuera Cash Game (ignora el ICM). ¿Cómo ajustas tu estrategia contra él?",
      "options": [
        "Le faroleas el doble para enseñarle a respetar el ICM",
        "Dejas de farolearle con basura y le cobras por valor sólido, porque si chocáis ambos perdéis $EV que regalan dinero a los espectadores",
        "Le haces min-raise con el 100% de las manos asumiendo que acabará foldeando"
      ],
      "correctIndex": 1,
      "explanation": "El equilibrio ICM Nash asume rivales racionales. Contra un rival que ignora el ICM, nunca farolees esperando folds que no existen: castígalo por valor."
    },
    {
      "type": "choice",
      "position": "GUERRA AJENA EN FT",
      "pot": "FT · 5 JUGADORES",
      "villain": "2 stacks grandes chocan",
      "heroCards": [
        "As",
        "Jd"
      ],
      "boardCards": [],
      "question": "En plena Mesa Final, dos stacks grandes sin conciencia ICM están guerreando botes gigantes casi cada mano. ¿Cuál es tu mejor adaptación con manos marginales?",
      "options": [
        "Meterte en sus botes con manos especulativas para aprovechar el caos",
        "Empujar All-in más ligero para no quedarte atrás",
        "Cerrar tus rangos marginales y observar: cada eliminación ajena te regala $EV pasivo gratis sin arriesgar fichas"
      ],
      "correctIndex": 2,
      "explanation": "Cuando otros rivales destruyen su propio $EV guerreando sin control, tus folds marginales imprimen dinero real de forma pasiva con cada busto."
    },
    {
      "type": "choice",
      "position": "PKO · NO CUBRES",
      "pot": "PKO · STACK CORTO",
      "villain": "Líder te mete All-in",
      "heroCards": [
        "Kc",
        "Jh"
      ],
      "boardCards": [],
      "question": "En un torneo PKO, un stack grande te pone All-in (tú NO lo cubres). ¿Puedes aplicar el descuento de Bounty Power para pagar más ancho?",
      "options": [
        "No, porque si ganas el all-in no le eliminas y no cobras su bounty; el descuento solo aplica cuando tú cubres al rival",
        "Sí, porque siempre cobras la mitad del bounty aunque no le elimines",
        "Sí, pero solo si tienes pareja de mano"
      ],
      "correctIndex": 0,
      "explanation": "El Bounty Power únicamente reduce tu equidad requerida cuando cubres al oponente y puedes cobrar su recompensa al ganar el all-in."
    }
  ],
  "36.5": [
    {
      "type": "choice",
      "position": "ALGORITMO MTT · PASO 1",
      "pot": "BURBUJA / FT",
      "villain": "Escaneo previo",
      "heroCards": [
        "Qd",
        "Jd"
      ],
      "boardCards": [],
      "question": "Antes siquiera de mirar tus dos cartas en una Mesa Final o burbuja crítica, ¿qué es lo primero que ejecuta el algoritmo de 3 pasos?",
      "options": [
        "Calcular tus Pot Odds exactas para el River",
        "Mapear stacks y saltos de cobro: quién cubre a quién, cuántos micro-stacks (<10bb) agonizan y cuán empinado es el siguiente payjump",
        "Decidir qué sizing de 3-Bet usarás en esa órbita"
      ],
      "correctIndex": 1,
      "explanation": "El paso 1 es siempre escanear el mapa de stacks (<10bb, coberturas) y los saltos de premios antes de mirar tus cartas."
    },
    {
      "type": "choice",
      "position": "ALGORITMO MTT · PASO 2",
      "pot": "MESA FINAL",
      "villain": "Estimación de BF",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [],
      "question": "En el paso 2 del algoritmo MTT, clasificas mentalmente tu Bubble Factor en tres tramos rápidos. ¿Qué valores corresponden a Bajo, Alto y Extremo?",
      "options": [
        "Bajo 0.1, Alto 0.5 y Extremo 1.0",
        "Bajo 5.0, Alto 10.0 y Extremo 20.0",
        "Bajo ~1.1, Alto ~1.6 y Extremo 2.0+ (descontando Bounty si es PKO y cubres)"
      ],
      "correctIndex": 2,
      "explanation": "Estimar rápido si tu BF es bajo (~1.1), alto (~1.6) o extremo (2.0+) te permite traducir la presión de mesa a tu Risk Premium real en segundos."
    },
    {
      "type": "choice",
      "position": "ALGORITMO MTT · PASO 3",
      "pot": "FT · POSTFLOP",
      "villain": "Recalibración",
      "heroCards": [
        "Ac",
        "Ts"
      ],
      "boardCards": [
        "Td",
        "6c",
        "2h"
      ],
      "question": "Una vez estimado tu Bubble Factor y Risk Premium en el paso 2, ¿qué dos ajustes ejecutas en el paso 3 del algoritmo?",
      "options": [
        "Sumas el Risk Premium a tu equidad mínima de pago y comprimes (downsizing) tus sizings postflop",
        "Ignoras el Risk Premium si tienes posición y duplicas tus sizings de Flop",
        "Pasas a jugar 100% check-fold todas las manos sin pareja alta"
      ],
      "correctIndex": 0,
      "explanation": "El paso 3 recalibra tanto tu umbral de defensa (equidad mínima + Risk Premium) como la compresión de tus tamaños de apuesta postflop."
    },
    {
      "type": "choice",
      "position": "IMPACTO EN ROI",
      "pot": "CARRERA MTT",
      "villain": "Distribución de beneficios",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [],
      "question": "Según la síntesis de la Unidad 36, ¿por qué dominar el ICM profundo define la carrera de un jugador de torneos multimesa?",
      "options": [
        "Porque los primeros 15 minutos del torneo deciden el 80% del ROI",
        "Porque las primeras 6 horas construyen la oportunidad, pero los últimos 30 minutos de Mesa Final deciden el 80% de tu ROI anual",
        "Porque el ICM solo sirve para ganar satélites de bajo coste"
      ],
      "correctIndex": 1,
      "explanation": "La estructura top-heavy de los MTT concentra la inmensa mayoría de tu beneficio anual en las decisiones de Mesa Final y saltos críticos."
    },
    {
      "type": "choice",
      "position": "TRAMPA DE +cEV / -$EV",
      "pot": "MESA FINAL",
      "villain": "Shove marginal",
      "heroCards": [
        "Ad",
        "9s"
      ],
      "boardCards": [],
      "question": "Un solver de fichas (cEV) dice que pagar un shove en Mesa Final gana +0.3 bb en fichas, pero el solver ICM indica que pierde -$450 reales. ¿Cuál es la decisión profesional?",
      "options": [
        "Pagar porque cualquier jugada +cEV acaba sumando a largo plazo",
        "Pagar el 50% de las veces para equilibrar cEV y $EV",
        "Foldear con disciplina porque en torneos el objetivo es maximizar $EV real, no fichas"
      ],
      "correctIndex": 2,
      "explanation": "Perseguir pequeñas ganancias en ChipEV que destruyen cientos de dólares en $EV es el error clásico de la mentalidad solo fichas."
    },
    {
      "type": "choice",
      "position": "CONMUTACIÓN DE MODOS",
      "pot": "SESIÓN MULTI-MTT",
      "villain": "4 entornos distintos",
      "heroCards": [
        "Kc",
        "Qc"
      ],
      "boardCards": [],
      "question": "Al jugar varios torneos a la vez, un especialista de MTT debe conmutar mentalmente entre cuatro regímenes distintos. ¿Cuáles son?",
      "options": [
        "ChipEV (fase inicial/sin ICM), PKO (descuento Bounty), Satélite (BF → ∞) y Mesa Final (ICM profundo)",
        "Solo Cash 100bb y Cash 200bb",
        "Modo agresivo, modo pasivo, modo tilt y modo descanso"
      ],
      "correctIndex": 0,
      "explanation": "Saber cambiar instantáneamente el chip entre ChipEV, PKO, Satélite y Mesa Final es lo que separa a los profesionales de MTT del resto del field."
    }
  ],
  "37.1": [
    {
      "type": "choice",
      "position": "ERROR ESTÁNDAR (SE)",
      "pot": "NLH 6-MAX",
      "villain": "σ = 100 bb/100",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [],
      "question": "Con una desviación estándar σ = 100 bb/100, has jugado 10.000 manos (n = 100 bloques de 100 manos). ¿Cuál es tu Error Estándar (SE = σ / √n) y tu intervalo de confianza al 95% (±1.96·SE)?",
      "options": [
        "SE = 1 bb/100 y margen ±2 bb/100",
        "SE = 10 bb/100 y margen aproximado de ±19.6 bb/100",
        "SE = 50 bb/100 y margen ±98 bb/100"
      ],
      "correctIndex": 1,
      "explanation": "Con n = 100, √n = 10, por lo que SE = 100 / 10 = 10 bb/100 y el IC 95% es ±19.6 bb/100: ¡10.000 manos apenas dicen nada sobre tu winrate real!"
    },
    {
      "type": "choice",
      "position": "ESCALA DE MUESTRA",
      "pot": "BASE DE DATOS",
      "villain": "Reducir incertidumbre",
      "heroCards": [
        "Qh",
        "Qd"
      ],
      "boardCards": [],
      "question": "Como el Error Estándar cae con la raíz cuadrada de la muestra (SE = σ / √n), ¿cuántas veces más manos necesitas jugar para reducir a la mitad tu margen de error estadístico?",
      "options": [
        "El doble de manos (2x)",
        "Diez veces más manos (10x)",
        "Cuatro veces más manos (4x)"
      ],
      "correctIndex": 2,
      "explanation": "Al dividir por √n, para que el denominador se duplique (y el error baje a la mitad) necesitas multiplicar la muestra por 4."
    },
    {
      "type": "choice",
      "position": "MONTE CARLO · μ = 4",
      "pot": "NLH 6-MAX",
      "villain": "μ = 4 · σ = 100",
      "heroCards": [
        "Jc",
        "Js"
      ],
      "boardCards": [],
      "question": "Según las simulaciones de Monte Carlo para un ganador sólido (μ = 4 bb/100, σ = 100 bb/100), ¿qué tan frecuente es sufrir un tramo breakeven de 50.000 manos?",
      "options": [
        "Tiene una probabilidad superior al 35% y verá downswings de 20 a 35 cajas a lo largo de su carrera",
        "Prácticamente imposible (<1% de probabilidad)",
        "Solo les ocurre a jugadores perdedores"
      ],
      "correctIndex": 0,
      "explanation": "Incluso un ganador sólido de +4 bb/100 tiene >35% de probabilidad de pasar 50.000 manos sin ganar y sufrirá downswings de 20-35 cajas como ruido gaussiano normal."
    },
    {
      "type": "slider",
      "position": "RIESGO DE RUINA (RoR)",
      "pot": "BANCA: 20 CAJAS",
      "villain": "μ = 4 · σ = 100",
      "heroCards": [
        "Ac",
        "Qd"
      ],
      "boardCards": [],
      "question": "Usando RoR = e^(−2·μ·B / σ²) con μ = 4, σ = 100 y una banca fija de solo 20 cajas (B = 2.000 bb), e^(−1.6) equivale aproximadamente a qué % de Riesgo de Ruina?",
      "correctPercent": 20,
      "tolerance": 3,
      "explanation": "−2 × 4 × 2.000 / 10.000 = −1.6. e^(−1.6) ≈ 0.202, es decir, un 20.2% de probabilidad de quebrar la banca sin bajar de nivel."
    },
    {
      "type": "choice",
      "position": "EFECTO DE 50 CAJAS",
      "pot": "BANCA: 50 CAJAS",
      "villain": "μ = 4 · σ = 100",
      "heroCards": [
        "Kd",
        "Kh"
      ],
      "boardCards": [],
      "question": "Con ese mismo jugador (μ = 4, σ = 100), si aumenta su banca de 20 cajas (RoR ≈ 20.2%) a 50 cajas (B = 5.000 bb), ¿a cuánto se desploma su Riesgo de Ruina (e^(−4.0))?",
      "options": [
        "Baja apenas al 10%",
        "Se desploma a aproximadamente un 1.8%",
        "Baja exactamente a 0.00%"
      ],
      "correctIndex": 1,
      "explanation": "Con B = 5.000 bb, el exponente pasa a −4.0 y e^(−4.0) ≈ 0.0183 (1.8%), demostrando el poder exponencial del tamaño de banca sobre el RoR."
    },
    {
      "type": "choice",
      "position": "IC 95% EN 100K MANOS",
      "pot": "MUESTRA 100.000 MANOS",
      "villain": "σ = 100 bb/100",
      "heroCards": [
        "Td",
        "Tc"
      ],
      "boardCards": [],
      "question": "Incluso tras jugar 100.000 manos en NLH 6-Max (n = 1.000, σ = 100 bb/100), ¿cuál sigue siendo aproximadamente el margen de error del intervalo de confianza al 95%?",
      "options": [
        "±0.5 bb/100",
        "±25.0 bb/100",
        "±6.2 bb/100"
      ],
      "correctIndex": 2,
      "explanation": "SE = 100 / √1000 ≈ 3.16 bb/100; multiplicado por 1.96 da ±6.2 bb/100. Por eso evaluar tu nivel real requiere grandes muestras y análisis técnico."
    }
  ],
  "37.2": [
    {
      "type": "choice",
      "position": "FÓRMULA EQR",
      "pot": "MODELO PROBABILÍSTICO",
      "villain": "EV vs Equidad Bruta",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "Ts",
        "6d",
        "2s"
      ],
      "question": "¿Cómo se calcula exactamente la Realización de Equidad (EQR) de una mano en un spot determinado?",
      "options": [
        "(% EV Real capturado del Bote) dividido entre (% Equidad Bruta All-in)",
        "Equidad Bruta multiplicada por el tamaño del bote",
        "Número de outs en el Flop dividido entre 47"
      ],
      "correctIndex": 0,
      "explanation": "EQR = (% EV Real del Bote) / (% Equidad Bruta). Si supera el 100%, tu mano captura más parte del bote de lo que sugiere su equidad all-in."
    },
    {
      "type": "choice",
      "position": "SOBRE-REALIZACIÓN IP",
      "pot": "BTN vs BB (100bb)",
      "villain": "EQR 110%-130%",
      "heroCards": [
        "8s",
        "7s"
      ],
      "boardCards": [
        "Ts",
        "6d",
        "2s"
      ],
      "question": "¿Por qué manos conectadas y suited en posición como 8♠ 7♠ o J♥ T♥ alcanzan un EQR de 110% a 130%?",
      "options": [
        "Porque el software les reparte más colores cuando juegan en el Botón",
        "Porque al hablar último puedes darte Check-Back gratis en Turn para cobrar tus proyectos y maximizar valor en River cuando ligas",
        "Porque siempre van All-in en el Flop"
      ],
      "correctIndex": 1,
      "explanation": "La ventaja posicional te permite controlar el tamaño del bote, ver cartas gratis en Turn y cobrar valor máximo en River, superando tu equidad bruta."
    },
    {
      "type": "choice",
      "position": "SUB-REALIZACIÓN OOP",
      "pot": "BB vs BTN (100bb)",
      "villain": "EQR 55%-70%",
      "heroCards": [
        "Kc",
        "9d"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "3s"
      ],
      "question": "Tienes K♣ 9♦ en BB contra apertura del BTN. En una calculadora preflop muestra un 38% de equidad bruta, pero en la práctica real OOP sufre un EQR de ~65%. ¿Por qué ocurre esta pérdida?",
      "options": [
        "Porque K9o no puede ligar nunca doble pareja",
        "Porque el BTN siempre tiene una pareja mayor que 99",
        "Porque al jugar OOP sin iniciativa te ves obligado a foldear en Flop/Turn ante barriles antes de ver el River y llegar al Showdown"
      ],
      "correctIndex": 2,
      "explanation": "La equidad bruta asume que siempre ves las 5 cartas hasta el showdown; OOP con manos desconectadas offsuit foldeas demasiadas veces antes del River."
    },
    {
      "type": "slider",
      "position": "EQUIDAD REALIZADA OOP",
      "pot": "BB vs BTN (100bb)",
      "villain": "K9o · EQR = 65%",
      "heroCards": [
        "Kc",
        "9d"
      ],
      "boardCards": [
        "As",
        "Th",
        "4c"
      ],
      "question": "Si K♣ 9♦ tiene un 38% de equidad bruta preflop pero su EQR jugando OOP es del 65% (0.65), ¿cuál es su porcentaje aproximado de Equidad Efectiva Realizada?",
      "correctPercent": 25,
      "tolerance": 3,
      "explanation": "Equidad Efectiva = Equidad Bruta × EQR = 38% × 0.65 = 24.7% (~25%), convirtiendo un pago aparentemente bueno por Pot Odds brutas en una pérdida neta."
    },
    {
      "type": "choice",
      "position": "EQR > 100% EN ACCIÓN",
      "pot": "BTN vs BB (100bb)",
      "villain": "41% bruta -> >48% bote",
      "heroCards": [
        "Jh",
        "Th"
      ],
      "boardCards": [
        "9h",
        "5c",
        "2h"
      ],
      "question": "Tu mano J♥ T♥ en BTN tiene ~41% de equidad bruta preflop contra el rango rival, pero su EQR es ~120%. ¿Qué significa esto en términos prácticos sobre el bote?",
      "options": [
        "Que en el árbol completo de juego captura más del 48% del bote gracias a posición y jugabilidad",
        "Que solo puedes ganar el 41% del bote como máximo",
        "Que debes foldearla preflop porque está por debajo del 50%"
      ],
      "correctIndex": 0,
      "explanation": "41% × 1.20 = 49.2% (>48%): gracias a su alta jugabilidad IP, J♥ T♥ captura una fracción del bote muy superior a su equidad cruda all-in."
    },
    {
      "type": "choice",
      "position": "TRAMPA DE 3-BET OOP",
      "pot": "SB / BB vs 3-BET",
      "villain": "Offsuit dominada OOP",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [],
      "question": "¿Por qué pagar un 3-Bet fuera de posición con manos offsuit fácilmente dominadas como A♣ J♦ es una fuga clásica relacionada con el EQR?",
      "options": [
        "Porque AJo tiene menos de 10% de equidad bruta contra cualquier 3-Bet",
        "Porque su EQR OOP se desploma (55%-70%), obligándote a foldear ante agresión o perder botes grandes dominado por AK/AQ",
        "Porque las manos con As nunca realizan equidad"
      ],
      "correctIndex": 1,
      "explanation": "AJo OOP en 3-Bet Pots combina dominación inversa y baja realización de equidad, destruyendo la rentabilidad aparente de sus cartas."
    }
  ],
  "37.3": [
    {
      "type": "choice",
      "position": "KELLY DISCRETO",
      "pot": "APUESTA BINARIA",
      "villain": "Cuota neta b, prob p",
      "heroCards": [
        "As",
        "Ah"
      ],
      "boardCards": [],
      "question": "En una apuesta binaria con cuota neta b, probabilidad de ganar p y probabilidad de perder q = 1 − p, ¿cuál es la fórmula del Criterio de Kelly para la fracción óptima f* de tu banca?",
      "options": [
        "f* = (p + q) / b",
        "f* = b · q − p",
        "f* = (b · p − q) / b"
      ],
      "correctIndex": 2,
      "explanation": "El Criterio de Kelly discreto es f* = (b · p − q) / b, es decir, tu ventaja esperada dividida entre la cuota neta."
    },
    {
      "type": "choice",
      "position": "KELLY CONTINUO PÓKER",
      "pot": "NLH CASH",
      "villain": "μ = 4 · σ = 100",
      "heroCards": [
        "Ks",
        "Kd"
      ],
      "boardCards": [],
      "question": "En flujo continuo de póker, la banca de Full Kelly es B_Kelly = σ² / (2 · μ). Con μ = 4 bb/100 y σ = 100 bb/100, ¿cuántas cajas de 100bb exige Full Kelly y qué riesgo oculto conlleva?",
      "options": [
        "Exige 12.5 cajas (1.250 bb), pero aún tiene ~13.5% de probabilidad de reducir tu banca a la mitad",
        "Exige 100 cajas y tiene 0% de riesgo de bajar a la mitad",
        "Exige 2 cajas y elimina la varianza"
      ],
      "correctIndex": 0,
      "explanation": "10.000 / (2 × 4) = 1.250 bb = 12.5 cajas. Full Kelly maximiza el crecimiento logarítmico teórico, pero con altísima turbulencia (~13.5% de perder media banca)."
    },
    {
      "type": "slider",
      "position": "MEDIO KELLY (0.5x)",
      "pot": "CRECIMIENTO vs VARIANZA",
      "villain": "Kelly Fraccional",
      "heroCards": [
        "Qh",
        "Qs"
      ],
      "boardCards": [],
      "question": "Al operar con Medio Kelly (0.5x Kelly) en lugar de Full Kelly, reduces la varianza a una cuarta parte (25%). ¿Qué porcentaje del crecimiento geométrico máximo sigues capturando?",
      "correctPercent": 75,
      "tolerance": 3,
      "explanation": "Una propiedad matemática célebre del Criterio de Kelly es que Medio Kelly (0.5x) conserva el 75% del crecimiento máximo reduciendo la varianza en un 75%."
    },
    {
      "type": "choice",
      "position": "TRAMPA DEL UPSWING",
      "pot": "SHOT A NL500",
      "villain": "12 bb/100 en 15k manos",
      "heroCards": [
        "Ad",
        "Kc"
      ],
      "boardCards": [],
      "question": "Corres a +12 bb/100 en 15.000 manos de NL100 y subes a NL500 con solo 15 cajas aplicando Full Kelly sobre ese número. Si tu μ real en NL500 es apenas 2 bb/100, ¿qué ocurre con tu Riesgo de Ruina?",
      "options": [
        "Se mantiene por debajo del 2% gracias a tu buena racha",
        "Supera el 55% porque sobreestimaste tu μ real por un upswing corto y sobre-apostaste tu banca",
        "Baja al 5% porque el nivel superior tiene menos rake"
      ],
      "correctIndex": 1,
      "explanation": "Confundir un upswing de 15k manos con tu winrate real y aplicar Full Kelly dispara tu Riesgo de Ruina por encima del 55%."
    },
    {
      "type": "choice",
      "position": "BANCA ESTÁTICA (EGO)",
      "pot": "DOWNSWING -40%",
      "villain": "Regla de bajada",
      "heroCards": [
        "Jc",
        "Jd"
      ],
      "boardCards": [],
      "question": "¿Cuál es la segunda fuga cuantitativa grave que lleva a la ruina a jugadores ganadores además de sobreestimar μ?",
      "options": [
        "Jugar demasiadas manos en posición",
        "Usar 1/4 de Kelly en lugar de Full Kelly",
        "Negarse a bajar de nivel por ego cuando la banca cae por debajo del umbral de seguridad (banca estática)"
      ],
      "correctIndex": 2,
      "explanation": "La fórmula del Riesgo de Ruina castiga sin piedad a quien no reduce stakes cuando su banca se encoge; la gestión profesional requiere reglas automáticas de bajada."
    },
    {
      "type": "choice",
      "position": "ESTÁNDAR PRO (1/4 KELLY)",
      "pot": "GESTIÓN PROFESIONAL",
      "villain": "Cash vs MTT",
      "heroCards": [
        "Ac",
        "As"
      ],
      "boardCards": [],
      "question": "¿Qué rango aproximado de banca corresponde al estándar profesional de 1/3 a 1/4 de Kelly enseñado en la lección 37.3?",
      "options": [
        "38 a 50+ cajas (hasta 100) en Cash y 150-300+ buy-ins en MTT",
        "10 a 15 cajas en Cash y 25 buy-ins en MTT",
        "Exactamente 12.5 cajas para cualquier modalidad"
      ],
      "correctIndex": 0,
      "explanation": "Operar a 1/3 o 1/4 de Kelly (50-100 cajas en Cash y 150-300+ ABI en MTT) blinda tu mente contra el tilt y lleva el Riesgo de Ruina casi a cero."
    }
  ],
  "37.4": [
    {
      "type": "choice",
      "position": "ESCALA POR σ²",
      "pot": "CASH 200bb / PLO",
      "villain": "σ sube de 95 a 165",
      "heroCards": [
        "Ah",
        "Kh"
      ],
      "boardCards": [
        "Qh",
        "Jd",
        "4c"
      ],
      "question": "Al pasar de Cash NLH 100bb (σ ≈ 95) a Cash Deepstack 200bb con Straddle o PLO (σ ≈ 150-170), ¿por qué necesitas multiplicar tus buy-ins de 50-80 hasta 120-180?",
      "options": [
        "Porque en PLO se reparten 4 cartas y el rake es el triple",
        "Porque la banca requerida escala con el cuadrado de la desviación estándar (σ²): casi duplicar σ triplica σ²",
        "Porque en Deepstack nadie puede ganar más de 1 bb/100"
      ],
      "correctIndex": 1,
      "explanation": "Como B escala proporcionalmente a σ² / μ, pasar de σ = 95 a σ ≈ 165 casi triplica σ², exigiendo entre 120 y 180 buy-ins estándar."
    },
    {
      "type": "choice",
      "position": "MTT FIELDS MASIVOS",
      "pot": "MTT 1.000+ JUG",
      "villain": "ROI excelente 25%",
      "heroCards": [
        "Qs",
        "Js"
      ],
      "boardCards": [],
      "question": "Incluso con un ROI excelente del 25% en torneos MTT de fields masivos (1.000+ jugadores), ¿cuántos Average Buy-Ins (ABI) exige una gestión sólida?",
      "options": [
        "Entre 30 y 50 ABI",
        "Exactamente 80 ABI igual que Cash 6-Max",
        "Entre 200 y 500 ABI debido a la estructura de premios top-heavy concentrada en el Top 0.5%"
      ],
      "correctIndex": 2,
      "explanation": "En fields de 1.000+ jugadores, casi todo el ROI se concentra en los puestos 1.º a 3.º, generando sequías largas que exigen 200 a 500 ABI."
    },
    {
      "type": "choice",
      "position": "GAME SELECTION · μ",
      "pot": "MESA DURA vs BLANDA",
      "villain": "RoR = e^(−2μB/σ²)",
      "heroCards": [
        "Ac",
        "Kd"
      ],
      "boardCards": [],
      "question": "Jugar en una mesa dura de 5 regulares top donde tu ventaja cae a μ = 1.5 bb/100 (frente a μ = 6 bb/100 en mesa blanda), ¿qué efecto tiene sobre tu banca y tus tramos breakeven?",
      "options": [
        "Multiplica por 4 la banca necesaria y dispara los tramos breakeven a 150.000+ manos",
        "Solo reduce tu ganancia un 10% sin afectar la varianza",
        "Reduce tu desviación estándar a la mitad"
      ],
      "correctIndex": 0,
      "explanation": "Tu ventaja μ divide directamente la banca requerida y aparece en el exponente del RoR; caer a μ = 1.5 cuadruplica la banca necesaria y alarga brutalmente los tramos planos."
    },
    {
      "type": "choice",
      "position": "VALOR DEL RECREACIONAL",
      "pot": "MESA 6-MAX",
      "villain": "Rec pierde −45 bb/100",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [],
      "question": "Sentarte en una mesa con un solo recreacional que pierde a −45 bb/100 aporta ~7-9 bb/100 al ecosistema de la mesa. ¿Qué asiento respecto a él multiplica tu EQR y tu μ personal?",
      "options": [
        "Sentarte directamente a su derecha para actuar antes que él",
        "Tener posición directa (asiento inmediatamente a su izquierda)",
        "Sentarte en el extremo opuesto de la mesa"
      ],
      "correctIndex": 1,
      "explanation": "Sentarte a la izquierda directa del jugador perdedor te garantiza actuar después de él en casi todos los botes, disparando tu EQR y tu winrate μ."
    },
    {
      "type": "choice",
      "position": "GUERRAS DE RAKE",
      "pot": "6 REGULARES · ALTO RAKE",
      "villain": "Ecosistema negativo",
      "heroCards": [
        "Tc",
        "9c"
      ],
      "boardCards": [],
      "question": "¿Qué sucede frecuentemente cuando 6 regulares competentes se empeñan en batallar entre sí en una mesa de Cash con alto rake?",
      "options": [
        "Todos ganan a +3 bb/100 gracias a la teoría GTO",
        "El rake desaparece si todos juegan 100bb",
        "A menudo los 6 pierden o empatan tras descontar la comisión de la sala (juego de suma negativa)"
      ],
      "correctIndex": 2,
      "explanation": "Sin un jugador perdedor aportando dinero a la mesa, el rake convierte las batallas entre 6 regulares en un juego de suma negativa donde casi nadie supera la comisión."
    },
    {
      "type": "choice",
      "position": "NATURALEZA DE μ",
      "pot": "AUDITORÍA DE MESA",
      "villain": "Winrate relativo",
      "heroCards": [
        "Ah",
        "Jd"
      ],
      "boardCards": [],
      "question": "En la gestión cuantitativa de Game Selection, ¿por qué se afirma que tu winrate μ NO es una propiedad fija tuya?",
      "options": [
        "Porque μ es tu habilidad relativa frente a los 5 rivales concretos sentados hoy en tu mesa",
        "Porque depende únicamente de la suerte de ese día",
        "Porque μ solo depende del número de mesas que abras"
      ],
      "correctIndex": 0,
      "explanation": "Un mismo jugador puede tener μ = +6.5 bb/100 en una mesa con un recreacional y μ = +1.0 o negativo en una mesa llena de tiburones."
    }
  ],
  "37.5": [
    {
      "type": "choice",
      "position": "NIVEL MICRO (EN LA MANO)",
      "pot": "ALGORITMO 3 PASOS",
      "villain": "Equidad Efectiva",
      "heroCards": [
        "Ks",
        "Ts"
      ],
      "boardCards": [
        "Qd",
        "8s",
        "3h"
      ],
      "question": "En el paso 1 (Micro, durante la mano) del algoritmo cuantitativo profesional, ¿cómo corriges siempre las Pot Odds brutas antes de decidir un Call?",
      "options": [
        "Sumando un 10% fijo a tu equidad por si ligas en el River",
        "Multiplicando tu Equidad Bruta por tu EQR real (Equidad Efectiva = Equidad Bruta × EQR)",
        "Ignorando la posición y mirando solo tus outs"
      ],
      "correctIndex": 1,
      "explanation": "La fórmula micro esencial es Equidad Efectiva = Equidad Bruta × EQR: descuenta equidad OOP con manos dominadas y premia manos conectadas/suited IP."
    },
    {
      "type": "choice",
      "position": "NIVEL MESO (BASE DE DATOS)",
      "pot": "EVALUACIÓN",
      "villain": "Muestras válidas",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [],
      "question": "En el paso 2 (Meso, base de datos), ¿sobre qué métricas y tamaño de muestra debes evaluar tu progreso técnico real?",
      "options": [
        "Por el dinero neto en el cajero al final de cada semana",
        "Por el resultado de tus últimas 5.000 manos",
        "Por EV bb/100 y calidad de decisiones sobre muestras de 50k-100k+ manos"
      ],
      "correctIndex": 2,
      "explanation": "El cajero de una semana o 10k manos está dominado por ruido gaussiano; el progreso se audita mediante EV bb/100 y calidad técnica en muestras de 50k-100k+ manos."
    },
    {
      "type": "choice",
      "position": "NIVEL MACRO (BANCA)",
      "pot": "SHOT Y STOP-LOSS",
      "villain": "Disciplina escrita",
      "heroCards": [
        "Ad",
        "As"
      ],
      "boardCards": [],
      "question": "En el paso 3 (Macro, gestión de banca), ¿cuándo debes definir tus umbrales de Shot-Taking al nivel superior y Stop-Loss de bajada bajo 1/4 Kelly?",
      "options": [
        "De antemano y por escrito en frío, para ejecutarlos sin drama emocional",
        "En caliente, justo después de perder 5 cajas seguidas",
        "Solo cuando te queden menos de 5 buy-ins en la cuenta"
      ],
      "correctIndex": 0,
      "explanation": "Fijar por escrito tus reglas de subida (shot) y bajada bajo 1/4 Kelly elimina el ego y las decisiones impulsivas durante rachas extremas."
    },
    {
      "type": "choice",
      "position": "INMUNIDAD EMOCIONAL",
      "pot": "SÍNTESIS U37",
      "villain": "Downswing vs Upswing",
      "heroCards": [
        "Jh",
        "Js"
      ],
      "boardCards": [],
      "question": "Comprender σ, Monte Carlo, EQR y Kelly Fraccional protege al profesional contra dos extremos psicológicos opuestos. ¿Cuáles son?",
      "options": [
        "Contra jugar demasiado lento y contra olvidar las reglas del Hold'em",
        "Contra el tilt de pánico en downswings normales y contra la euforia imprudente en upswings cortos",
        "Contra hacer C-Bet en Flop y contra defender la Ciega Grande"
      ],
      "correctIndex": 1,
      "explanation": "El dominio cuantitativo te inmuniza tanto frente al tilt en malas rachas estadísticamente normales como frente a la falsa invencibilidad de un upswing."
    },
    {
      "type": "choice",
      "position": "TÉCNICA SIN BANCA",
      "pot": "CARRERA PRO",
      "villain": "Riesgo de ruina",
      "heroCards": [
        "Kc",
        "Kd"
      ],
      "boardCards": [],
      "question": "¿Por qué la síntesis de la Unidad 37 advierte que incluso algunos de los mejores técnicos del mundo han quebrado?",
      "options": [
        "Porque olvidaron cómo calcular Pot Odds en el River",
        "Porque jugaban con demasiadas cajas de seguridad",
        "Porque despreciaron las leyes de la varianza y arriesgaron fracciones excesivas de su banca (ej. 15% en un día)"
      ],
      "correctIndex": 2,
      "explanation": "Una ventaja técnica real no te salva si arriesgas demasiado capital por sesión y te expones a la ruina ante la varianza natural del juego."
    },
    {
      "type": "choice",
      "position": "FILTRO EQR PREFLOP",
      "pot": "BB vs BTN",
      "villain": "Selección de defensa",
      "heroCards": [
        "Qh",
        "7s"
      ],
      "boardCards": [],
      "question": "Aplicando el paso 1 del algoritmo cuantitativo, tienes Q♥ 7♠ en BB frente a una subida. ¿Qué te indica el filtro de EQR?",
      "options": [
        "Descontar su equidad bruta porque OOP con mano desconectada y dominada realizará mucha menos equidad que en una calculadora all-in",
        "Pagar siempre porque cualquier Dama tiene buena equidad contra el Botón",
        "Hacer 3-Bet All-in para forzar un 100% de EQR"
      ],
      "correctIndex": 0,
      "explanation": "El filtro EQR descuenta la equidad bruta de manos offsuit desconectadas OOP (como Q7o), evitando pagos perdedores disfrazados por Pot Odds brutas."
    }
  ],
  "38.1": [
    {
      "type": "choice",
      "position": "ARQUITECTURA · 3 CAPAS",
      "pot": "SISTEMA ACOPLADO",
      "villain": "Los 7 pilares",
      "heroCards": [
        "As",
        "Ks"
      ],
      "boardCards": [
        "Kd",
        "9c",
        "4s"
      ],
      "question": "En la arquitectura integrada del Gran Maestro, ¿qué elementos componen el Encuadre Estructural (Marco Macro) antes de calcular la jugada postflop?",
      "options": [
        "Solo el color de las cartas del Flop y el tamaño del avatar rival",
        "Rangos Preflop + Posición (EQR) + Profundidad (SPR / ICM Bubble Factor / Rake)",
        "Únicamente los blockers del River y la frecuencia de Check-Raise"
      ],
      "correctIndex": 1,
      "explanation": "El Marco Macro fija los cimientos de la mano: Rangos Preflop, Posición (EQR) y Profundidad real (SPR, Rake o Bubble Factor ICM)."
    },
    {
      "type": "choice",
      "position": "MOTOR TÉCNICO POSTFLOP",
      "pot": "CAPA 2",
      "villain": "Ingeniería de calle",
      "heroCards": [
        "Qh",
        "Jh"
      ],
      "boardCards": [
        "Th",
        "7s",
        "2h"
      ],
      "question": "¿Qué tres pilares técnicos operan juntos dentro del Motor Técnico Postflop de la arquitectura del Gran Maestro?",
      "options": [
        "Rake, Criterio de Kelly y selección de asiento",
        "Solo memoria fotográfica de tablas preflop",
        "Textura (Ventaja de Rango vs Nuts) + Geometría de Sizings (25% a Overbet 2e) + Combinatoria ponderada y Blockers/Unblockers"
      ],
      "correctIndex": 2,
      "explanation": "El motor técnico de calle acopla la lectura de textura (ventaja de rango/nuts), la geometría de sizings y el conteo combinatorio vivo con blockers."
    },
    {
      "type": "choice",
      "position": "CAPA EJECUTIVA",
      "pot": "CAPA 3",
      "villain": "Filtro humano",
      "heroCards": [
        "Ac",
        "Jd"
      ],
      "boardCards": [
        "Js",
        "8d",
        "3c"
      ],
      "question": "¿Qué función cumple la tercera capa (Capa Ejecutiva / Filtro Humano) sobre los cálculos técnicos previos?",
      "options": [
        "Aplicar la actualización Bayesiana / desvío Nodlock frente al rival concreto bajo gestión de Kelly y estado mental A-Game",
        "Ignorar los rangos y jugar solo por intuición",
        "Aumentar el número de mesas abiertas simultáneamente"
      ],
      "correctIndex": 0,
      "explanation": "La capa ejecutiva traduce el modelo técnico al rival humano real (Nodlock/Bayes) asegurando al mismo tiempo disciplina emocional A-Game y gestión de banca."
    },
    {
      "type": "choice",
      "position": "COHERENCIA NARRATIVA",
      "pot": "PREFLOP → RIVER",
      "villain": "Embudo combinatorio",
      "heroCards": [
        "Ad",
        "5d"
      ],
      "boardCards": [
        "Ks",
        "7c",
        "2d",
        "3h",
        "9s"
      ],
      "question": "¿Por qué en el nivel Gran Maestro se dice que ninguna calle existe de forma aislada?",
      "options": [
        "Porque debes apostar siempre la misma cantidad exacta en Flop, Turn y River",
        "Porque cada check, call o sizing filtra el embudo combinatorio de las calles siguientes y define qué rango puedes representar en el River",
        "Porque las cartas del Turn y River se deciden antes del Flop"
      ],
      "correctIndex": 1,
      "explanation": "La apertura preflop define tus sets/colores posibles, tu C-Bet Flop determina si el rival llega capeado al Turn, y ese capeado habilita tu Overbet polarizada en River."
    },
    {
      "type": "choice",
      "position": "ROTURA NARRATIVA",
      "pot": "RIVER · BLUFF",
      "villain": "Línea incoherente",
      "heroCards": [
        "Jc",
        "Tc"
      ],
      "boardCards": [
        "Ah",
        "8d",
        "4c",
        "2s",
        "5h"
      ],
      "question": "¿Qué ocurre contra un regular competente si rompes la coherencia narrativa intentando representar en el River manos que jamás habrían jugado así el Flop o el Turn?",
      "options": [
        "Se confunde y foldea incluso sus manos más fuertes",
        "No importa porque en el River solo cuentan tus dos cartas",
        "Detecta que tu rango de valor es inexistente en esa línea y desmantela tu farol con facilidad"
      ],
      "correctIndex": 2,
      "explanation": "Si tu línea previa descartó los monstruos que intentas representar en River, un regular competente identificará el exceso de faroles y te cazará."
    },
    {
      "type": "choice",
      "position": "PENSAMIENTO DE 1 CALLE",
      "pot": "ERROR COMÚN",
      "villain": "Improvisación",
      "heroCards": [
        "9s",
        "8s"
      ],
      "boardCards": [
        "Qd",
        "6s",
        "3c"
      ],
      "question": "¿Qué rasgo distingue al pensamiento de 1 calle frente al árbol coherente completo?",
      "options": [
        "El pensamiento de 1 calle improvisa cada decisión sin recordar cómo las acciones previas recortaron ambos rangos",
        "El pensamiento de 1 calle solo se usa en torneos PKO",
        "El árbol coherente consiste en ir All-in en el Flop para evitar el Turn"
      ],
      "correctIndex": 0,
      "explanation": "Improvisar calle por calle desconecta tu historia; el Gran Maestro conecta Preflop → Flop → Turn → River como un único embudo combinatorio."
    }
  ],
  "38.2": [
    {
      "type": "choice",
      "position": "BTN vs BB · FLOP/TURN",
      "pot": "BOTE: 9.1bb · 100bb",
      "villain": "BB pagó B33% Flop",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "3c",
        "2h"
      ],
      "question": "Abres BTN con A♠ 5♠, metes C-Bet 33% en K♠ 8♦ 3♣ y BB solo paga. En el Turn 2♥ (ladrillo que te da gutshot al 4), ¿por qué activas una Overbet del 135%?",
      "options": [
        "Porque 5♠ te da pareja media muy fuerte",
        "Porque el call de BB en Flop descarta gran parte de 88/33/K8s (rango capeado), permitiéndote presionar polarizado representando AA/AK/KK/sets",
        "Para que BB te haga Check-Raise All-in con sus proyectos"
      ],
      "correctIndex": 1,
      "explanation": "Al pagar solo en Flop seco, BB queda capeado; en el Turn ladrillo 2♥ que te añade gutshot al 4, la Overbet 135% castiga su falta de nuts."
    },
    {
      "type": "choice",
      "position": "BTN vs BB · RIVER Q♦",
      "pot": "BOTE: 33.7bb · RIVER",
      "villain": "Falló tu gutshot",
      "heroCards": [
        "As",
        "5s"
      ],
      "boardCards": [
        "Ks",
        "8d",
        "3c",
        "2h",
        "Qd"
      ],
      "question": "En el River Q♦ falló tu 4, pero sigues teniendo A♠ 5♠. ¿Qué propiedades combinatorias convierten esta mano en un 3.er barril polarizado coherente?",
      "options": [
        "El 5♠ bloquea todas las escaleras posibles en el board",
        "Porque A-high nunca puede perder al showdown si apuestas",
        "Sostienes el A♠ (bloquea AK y AQ del BB) y no bloqueas floats débiles de corazones/tréboles que foldean en River"
      ],
      "correctIndex": 2,
      "explanation": "A♠ reduce combos de Top/Two Pair fuertes de BB (AK, AQ), mientras que tus cartas no bloquean las manos débiles que deben foldear al 3.er barril."
    },
    {
      "type": "slider",
      "position": "BB vs CO · POT ODDS",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "CO Overbet 125% Pot",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "6h",
        "2c",
        "4s"
      ],
      "question": "Defiendes BB con K♣ T♦ en K♦ 9♥ 6♥ 2♣ 4♠ y el CO dispara una Overbet del 125% del bote en River. ¿Qué % de equidad mínima exigen tus Pot Odds (1.25 / 3.5)?",
      "correctPercent": 36,
      "tolerance": 3,
      "explanation": "Pagas 1.25 para un bote total de 1 + 1.25 + 1.25 = 3.50. 1.25 / 3.50 = 35.7% (~36%) de equidad mínima."
    },
    {
      "type": "slider",
      "position": "BB vs CO · MDF OVERBET",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "CO Overbet 125% Pot",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "6h",
        "2c",
        "4s"
      ],
      "question": "Ante esa misma Overbet del 125% del bote en el River (1 / (1 + 1.25)), ¿qué porcentaje corresponde a tu Frecuencia Mínima de Defensa (MDF) teórica en Cash?",
      "correctPercent": 44,
      "tolerance": 3,
      "explanation": "MDF = Bote / (Bote + Apuesta) = 1 / 2.25 = 44.4% (~44%)."
    },
    {
      "type": "choice",
      "position": "BB vs CO · BLOCKERS",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "Reg agresivo 125% Pot",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "6h",
        "2c",
        "4s"
      ],
      "question": "En K♦ 9♥ 6♥ 2♣ 4♠ contra un regular agresivo/equilibrado en Cash, ¿por qué K♣ T♦ es un Call de manual (+EV) frente a la Overbet 125%?",
      "options": [
        "Porque tu K♣ bloquea KK/AK/KQ/K9s, tu T♦ bloquea T9s/QT, y no tienes ningún corazón (dejas vivos todos los faroles fallidos A♥X♥, Q♥J♥, J♥T♥, 8♥7♥)",
        "Porque tienes un proyecto de color de tréboles bloqueado",
        "Porque Top Pair con kicker Diez gana al 100% del rango de valor del CO"
      ],
      "correctIndex": 0,
      "explanation": "K♣ T♦ reúne la trifecta perfecta de bluff-catcher: bloquea valor fuerte del rival y no contiene ningún corazón (unblocker de proyectos fallidos)."
    },
    {
      "type": "choice",
      "position": "FILTRO BAYESIANO / ICM",
      "pot": "BOTE: 20bb · RIVER",
      "villain": "Mismo board · Nit o FT",
      "heroCards": [
        "Kc",
        "Td"
      ],
      "boardCards": [
        "Kd",
        "9h",
        "6h",
        "2c",
        "4s"
      ],
      "question": "Con exactamente las mismas cartas (K♣ T♦ en K♦ 9♥ 6♥ 2♣ 4♠), ¿en qué dos escenarios tu capa ejecutiva convierte ese Call élite en un Fold disciplinado?",
      "options": [
        "Si es una mesa de Cash con 200bb o si tienes posición",
        "Si estás en Mesa Final MTT con BF = 2.0 (exigiendo ~53% equidad) o frente a un Nit del MDA que nunca mete 3.er barril de farol",
        "Si el CO tardó menos de 3 segundos en apostar"
      ],
      "correctIndex": 1,
      "explanation": "La capa ejecutiva recalibra el spot: el mismo combo es Call élite contra un regular en Cash, pero Fold disciplinado bajo alto BF en Mesa Final o contra un Nit."
    }
  ],
  "38.3": [
    {
      "type": "choice",
      "position": "IMPUESTO DEL C-GAME",
      "pot": "SESIÓN FATIGADA",
      "villain": "Spew de 100bb",
      "heroCards": [
        "Ad",
        "Jd"
      ],
      "boardCards": [
        "Qs",
        "9c",
        "5h",
        "2d",
        "7s"
      ],
      "question": "Juegas a un winrate sólido de +5 bb/100, pero sigues jugando 90 minutos fatigado en tilt y regalas un solo spew o hero-call absurdo de 100bb. ¿Cuántas manos de ventaja técnica acaba de borrar ese error?",
      "options": [
        "Apenas 200 manos",
        "Solo afecta a esa única mano sin impacto mensual",
        "2.000 manos enteras de beneficio acumulado a +5 bb/100"
      ],
      "correctIndex": 2,
      "explanation": "100bb perdidas dividido entre 5 bb/100 = 20 bloques de 100 manos = 2.000 manos enteras borradas por un solo momento de C-Game."
    },
    {
      "type": "choice",
      "position": "EXCESO DE MESAS",
      "pot": "AUTOPILOT · 12 MESAS",
      "villain": "μ cae de 5 a 1 bb/100",
      "heroCards": [
        "Kc",
        "Qs"
      ],
      "boardCards": [
        "Jd",
        "8s",
        "4c"
      ],
      "question": "¿Por qué abrir 12 mesas en piloto automático (reduciendo tu μ de 5 bb/100 a 1 bb/100) suele ser una trampa terrible frente a jugar 4-6 mesas en foco profundo?",
      "options": [
        "Porque produces menos dinero esperado por hora y sufres el triple de varianza al perder lecturas de sizings, tiempos y MDA",
        "Porque las salas reducen el tamaño de los botes si abres más de 8 mesas",
        "Porque abrir 12 mesas siempre multiplica tu winrate por dos"
      ],
      "correctIndex": 0,
      "explanation": "Jugar 4-6 mesas a 5 bb/100 genera más bb/hora que 12 mesas a 1 bb/100, con una fracción de la varianza y el estrés mental."
    },
    {
      "type": "choice",
      "position": "STOP-LOSS DE CALIDAD",
      "pot": "GESTIÓN DE SESIÓN",
      "villain": "Criterio de cierre",
      "heroCards": [
        "Ah",
        "Qh"
      ],
      "boardCards": [],
      "question": "Según el protocolo profesional de la lección 38.3, ¿cuál es el criterio correcto para cerrar una sesión de póker?",
      "options": [
        "Cerrar siempre en cuanto vas +2 cajas arriba para asegurar el verde",
        "No cerrar por ir ganando o perdiendo cajas, sino en el instante exacto en que detectas caída de foco o calidad de proceso",
        "Jugar obligatoriamente 6 horas seguidas pase lo que pase"
      ],
      "correctIndex": 1,
      "explanation": "Un Stop-Loss de Calidad cierra la sesión al detectar fatiga o degradación del proceso mental, no por el resultado a corto plazo del cajero."
    },
    {
      "type": "choice",
      "position": "ETIQUETAR EN VIVO",
      "pot": "BUCLE DE ESTUDIO",
      "villain": "Paso 1 en sesión",
      "heroCards": [
        "Ts",
        "9s"
      ],
      "boardCards": [
        "Kh",
        "7s",
        "3d"
      ],
      "question": "Durante una sesión real te surge una duda compleja de sizing, blocker o ICM. ¿Qué debes hacer en ese momento según el bucle de estudio deliberado?",
      "options": [
        "Abrir el solver en medio de la sesión para resolverla perdiendo foco en las demás mesas",
        "Olvidarla si al final acabaste ganando el bote",
        "Etiquetar la mano en 1 clic sin interrumpir tu concentración y analizarla en frío después"
      ],
      "correctIndex": 2,
      "explanation": "Marcar la mano en 1 clic protege tu A-Game en vivo y alimenta tu laboratorio de estudio en frío."
    },
    {
      "type": "choice",
      "position": "LABORATORIO GTO + NODLOCK",
      "pot": "BUCLE DE ESTUDIO",
      "villain": "Paso 2 fuera de mesas",
      "heroCards": [
        "Kd",
        "Td"
      ],
      "boardCards": [
        "Ac",
        "8d",
        "4s"
      ],
      "question": "Al revisar tus manos marcadas en el laboratorio fuera de las mesas, ¿en qué orden recomiendan trabajar los Grandes Maestros?",
      "options": [
        "Estudiar primero el equilibrio GTO para entender el porqué de los rangos y luego aplicar Node Lock con la respuesta real del pool",
        "Mirar solo si tu rival tenía mejor mano o peor mano",
        "Aplicar Node Lock al azar sin mirar nunca la línea base GTO"
      ],
      "correctIndex": 0,
      "explanation": "Primero comprendes la lógica del equilibrio GTO y luego bloqueas los desvíos reales del pool para diseñar la contramedida exacta."
    },
    {
      "type": "choice",
      "position": "AUDITORÍA MACRO",
      "pot": "CADA 25K-50K MANOS",
      "villain": "Base de datos",
      "heroCards": [
        "Qc",
        "Jc"
      ],
      "boardCards": [],
      "question": "En el paso 3 del bucle de estudio deliberado, ¿cada cuántas manos y qué métricas macro audita un profesional en su base de datos?",
      "options": [
        "Cada 500 manos mirando solo cuánto ganó con AA",
        "Cada 25k-50k manos revisando tasas de defensa en ciegas, WWSF, W$SD y eficiencia en 3-Bet Pots",
        "Una vez al año revisando únicamente el saldo bancario"
      ],
      "correctIndex": 1,
      "explanation": "Auditar cada 25k-50k manos indicadores estructurales (defensa de ciegas, WWSF, W$SD, 3-Bet Pots) detecta fugas invisibles antes de que sangren tu winrate."
    }
  ],
  "38.4": [
    {
      "type": "choice",
      "position": "CASH RAKE ALTO (100bb)",
      "pot": "MATRIZ CAMALEÓNICA",
      "villain": "Entorno Online 100bb",
      "heroCards": [
        "Js",
        "Ts"
      ],
      "boardCards": [],
      "question": "Al sentarte en Cash Online de Rake Alto (100bb), ¿qué configuración estratégica activa el Gran Maestro camaleónico?",
      "options": [
        "Pagar muchos cold-calls en MP y SB para ver flops baratos",
        "Aplicar tablas de satélites con Bubble Factor infinito",
        "Rangos preflop ajustados sin cold-calls en MP/SB, sizings precisos y explotación implacable de tendencias MDA"
      ],
      "correctIndex": 2,
      "explanation": "En Cash de rake alto (100bb), evitar cold-calls con rake (3-Bet o Fold en MP/SB), afinar sizings y explotar MDA es vital."
    },
    {
      "type": "choice",
      "position": "DEEPSTACK / LIVE (200bb+)",
      "pot": "MATRIZ CAMALEÓNICA",
      "villain": "200bb+ con Straddle",
      "heroCards": [
        "7d",
        "6d"
      ],
      "boardCards": [],
      "question": "Cuando cambias a una partida Cash Deepstack o Live High Stakes (200bb+ con straddle), ¿qué herramientas ganan un peso decisivo?",
      "options": [
        "Mayor peso de EQR posicional, manos suited hacia las nuts, Overbets geométricas multi-calle y lectura fina de dinámicas individuales",
        "Tablas de Push/Fold de 12bb",
        "Solo jugar parejas altas de JJ+ y foldear todo lo suited"
      ],
      "correctIndex": 0,
      "explanation": "A 200bb+, el potencial de Nuts (suited connectors, Axs), el EQR posicional y las Overbets geométricas multi-calle dominan el árbol de juego."
    },
    {
      "type": "choice",
      "position": "TRAMO FINAL MTT / PKO",
      "pot": "MATRIZ CAMALEÓNICA",
      "villain": "Conmutación total",
      "heroCards": [
        "Ad",
        "Kd"
      ],
      "boardCards": [],
      "question": "Al pasar de Cash a un tramo final de MTT o PKO, ¿qué conmutación estratégica completa realiza el jugador camaleónico?",
      "options": [
        "Mantiene exactamente los mismos sizings y rangos de Cash 100bb",
        "Pasa de cEV a $EV, integra Bubble Factors dinámicos, descuenta Bounties en efectivo si cubre y aplica downsizing postflop",
        "Deja de calcular Pot Odds porque en MTT solo importa la agresividad"
      ],
      "correctIndex": 1,
      "explanation": "El modo tramo final MTT/PKO sustituye cEV por $EV, ajusta por BF y Bounties, y comprime los sizings postflop."
    },
    {
      "type": "choice",
      "position": "REAJUSTE EN ÓRBITA · REC",
      "pot": "MESA DINÁMICA",
      "villain": "Rec de tu derecha se dobla a 220bb",
      "heroCards": [
        "Ah",
        "4h"
      ],
      "boardCards": [],
      "question": "El jugador recreacional sentado a tu derecha acaba de doblarse y ahora tiene 220bb efectivas contigo. ¿Qué categoría de manos sube inmediatamente de valor para abrir y aislarle?",
      "options": [
        "Manos offsuit dominadas como K9o y Q8o",
        "Ninguna; debes jugar más cerrado porque ahora tiene más fichas",
        "Manos de nuts implícitas como Axs, pocket pairs y suited connectors"
      ],
      "correctIndex": 2,
      "explanation": "Con 220bb efectivos en posición contra un recreacional, las manos capaces de ligar Nuts (Axs, parejas para sets, suited connectors) multiplican sus odds implícitas."
    },
    {
      "type": "choice",
      "position": "REAJUSTE · REG EN TILT",
      "pot": "MESA DINÁMICA",
      "villain": "Reg perdió 2 coolers y acelera clics",
      "heroCards": [
        "Ks",
        "Kh"
      ],
      "boardCards": [
        "Qd",
        "8c",
        "3s"
      ],
      "question": "Un regular habitualmente sólido acaba de perder dos cajas en coolers brutales; notas que acelera sus clics (timing tells) y sube sus sizings. ¿Cómo te adaptas en esa misma órbita?",
      "options": [
        "Detectas su transición hacia tilt agresivo y amplías tus trampas con el tope de tu rango",
        "Le haces más 3-Bet bluffs ligeros esperando que foldee",
        "Ignoras su estado emocional y sigues asumiendo sus stats históricas"
      ],
      "correctIndex": 0,
      "explanation": "Detectar en tiempo real el paso de un regular a tilt agresivo mediante timing tells y sizings atípicos te permite atraparle con tus manos fuertes."
    },
    {
      "type": "choice",
      "position": "REBALANCEO DE IMAGEN",
      "pot": "MESA DINÁMICA",
      "villain": "Cambio de velocidad",
      "heroCards": [
        "Ac",
        "Qc"
      ],
      "boardCards": [
        "Jh",
        "6c",
        "2d"
      ],
      "question": "En el paso 3 del reajuste dinámico durante una sesión, ¿por qué debes alternar entre presión máxima y trampas sólidas?",
      "options": [
        "Para aburrir a los rivales hasta que abandonen la mesa",
        "Para anticiparte y monetizar antes de que la mesa se adapte a tu imagen reciente",
        "Porque las reglas prohíben apostar dos manos seguidas"
      ],
      "correctIndex": 1,
      "explanation": "Una mesa viva se adapta a tu imagen reciente; cambiar de velocidad antes de que te contrarresten mantiene tu ventaja dinámica intacta."
    }
  ],
  "38.5": [
    {
      "type": "choice",
      "position": "ALGORITMO MAESTRO · FASE 1",
      "pot": "ENCUADRE MACRO",
      "villain": "Antes de la técnica",
      "heroCards": [
        "As",
        "Qs"
      ],
      "boardCards": [],
      "question": "En el Algoritmo Maestro de 3 Fases antes de cada decisión, ¿qué pregunta central responde la Fase 1 (Encuadre Macro)?",
      "options": [
        "¿Qué bloqueadores tengo para el River?",
        "¿Cómo reaccionará el rival si le enseño un farol?",
        "Posiciones, Rangos previos, SPR exacto y multiplicador ICM/PKO: ¿Qué equidad real necesito?"
      ],
      "correctIndex": 2,
      "explanation": "La Fase 1 (Encuadre Macro) establece el terreno matemático: posiciones, rangos previos, SPR, Bubble Factor/PKO y equidad real requerida."
    },
    {
      "type": "choice",
      "position": "ALGORITMO MAESTRO · FASE 2",
      "pot": "INGENIERÍA TÉCNICA",
      "villain": "Textura y Combos",
      "heroCards": [
        "Kd",
        "Qd"
      ],
      "boardCards": [
        "Jd",
        "9s",
        "4d"
      ],
      "question": "¿Qué tres análisis ejecuta la Fase 2 (Ingeniería Técnica) del Algoritmo Maestro una vez fijado el encuadre?",
      "options": [
        "Ventaja de Rango/Nuts en el board, plan geométrico de sizings y conteo combinatorio vivo con Blockers/Unblockers",
        "Contar cuántas cajas tienes en tu cuenta bancaria",
        "Revisar tu historial de los últimos tres meses"
      ],
      "correctIndex": 0,
      "explanation": "La Fase 2 combina ventaja de rango/nuts en la textura, geometría de apuestas y combinatoria ponderada con blockers/unblockers."
    },
    {
      "type": "choice",
      "position": "ALGORITMO MAESTRO · FASE 3",
      "pot": "EJECUCIÓN PRO",
      "villain": "Explotación y Mente",
      "heroCards": [
        "Ac",
        "Kh"
      ],
      "boardCards": [
        "Kc",
        "7d",
        "3s",
        "2h"
      ],
      "question": "¿Qué doble verificación cierra la Fase 3 (Ejecución: Explotación y Mente) del Algoritmo Maestro antes de hacer clic?",
      "options": [
        "¿Ganaré seguro esta mano si pago, y cuánto tiempo queda de torneo?",
        "¿Qué desvío del rival convierte mi opción mixta en +EV máximo, y estoy decidiendo en puro A-Game?",
        "¿Qué dirían mis amigos si ven este fold?"
      ],
      "correctIndex": 1,
      "explanation": "La Fase 3 aplica el desvío Bayesiano/Nodlock al rival concreto y audita que tu mente esté decidiendo en puro A-Game libre de tilt."
    },
    {
      "type": "choice",
      "position": "CONTROL ABSOLUTO",
      "pot": "FILOSOFÍA DEL DOJO",
      "villain": "Proceso vs Resultado",
      "heroCards": [
        "Ah",
        "Ad"
      ],
      "boardCards": [
        "Kc",
        "9h",
        "4s",
        "2d",
        "Qc"
      ],
      "question": "En el cierre del currículo de Gran Maestro, ¿qué principio resume el verdadero control que tienes sobre el póker?",
      "options": [
        "Con suficiente estudio podrás controlar qué carta cae en el River",
        "El resultado de una sesión de 500 manos siempre refleja exactamente tu habilidad",
        "Nunca controlarás qué carta cae en el River, pero tienes el 100% del control sobre la calidad matemática y estratégica de cada decisión"
      ],
      "correctIndex": 2,
      "explanation": "La carta del River pertenece a la varianza; tu soberanía absoluta reside en la calidad matemática y estratégica de cada decisión."
    },
    {
      "type": "choice",
      "position": "EVOLUCIÓN DEL DOJO",
      "pot": "DEL 1.1 AL 38.5",
      "villain": "Transformación total",
      "heroCards": [
        "Qh",
        "Th"
      ],
      "boardCards": [
        "Jh",
        "8s",
        "2h"
      ],
      "question": "¿Qué contraste define el salto desde el punto de partida (Unidad 1) hasta el nivel de Gran Maestro CALIBRATE (Unidad 38)?",
      "options": [
        "Pasar de mirar solo tus dos cartas esperando suerte a dominar rangos, geometría, combinatoria, ICM, explotación científica y gestión cuantitativa de banca",
        "Pasar de jugar Texas Hold'em a jugar únicamente ruleta",
        "Dejar de calcular matemáticas para jugar por corazonadas"
      ],
      "correctIndex": 0,
      "explanation": "El currículo completa el viaje desde los cimientos de la baraja hasta un sistema integrado de rangos, geometría, combinatoria, ICM, Nodlock y Kelly."
    },
    {
      "type": "choice",
      "position": "SÍNTESIS DECISORIA",
      "pot": "SPOT COMPLETO",
      "villain": "Aplicación 3 Fases",
      "heroCards": [
        "Js",
        "Jd"
      ],
      "boardCards": [
        "Td",
        "7c",
        "2s",
        "4h"
      ],
      "question": "Si en un bote grande de Mesa Final ejecutas primero Fase 3 (intuición explotativa) sin haber pasado por Fase 1 (SPR y Bubble Factor) ni Fase 2 (Textura y Combos), ¿qué riesgo corres?",
      "options": [
        "Ninguno, el orden de las fases es irrelevante",
        "Cometer un error estructural grave (como pagar o inflar un bote sin respetar el BF o la ventaja de nuts) por falta de ancla matemática",
        "Ahorrar tiempo y aumentar siempre tu $EV"
      ],
      "correctIndex": 1,
      "explanation": "Saltarse el encuadre macro y la ingeniería técnica deja tu explotación sin coordenadas, provocando errores costosos de SPR, rango o ICM."
    }
  ]
};

const _dojoRecentByUnit = {};

function shuffleArray(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function cloneAndShuffleSpot(rawSpot) {
  const spot = {
    ...rawSpot,
    heroCards: Array.isArray(rawSpot.heroCards) ? rawSpot.heroCards.slice() : [],
    boardCards: Array.isArray(rawSpot.boardCards) ? rawSpot.boardCards.slice() : []
  };
  if (spot.type === "choice" && Array.isArray(spot.options)) {
    const indexed = spot.options.map((text, idx) => ({ text, isCorrect: idx === spot.correctIndex }));
    const shuffled = shuffleArray(indexed);
    spot.options = shuffled.map(item => item.text);
    spot.correctIndex = shuffled.findIndex(item => item.isCorrect);
  }
  return spot;
}

/**
 * Construye un mazo de `count` ejercicios ÚNICOS (sin repetición) directamente
 * ligados a la lección indicada (por ejemplo "1.1", "14.3", "38.5").
 * Si por algún motivo falta la lección, recurre a los ejercicios de la unidad.
 */
function buildLessonSpotsForLesson(lessonId, unitNum, count = 6) {
  const exactPool = DOJO_LESSON_EXERCISES[lessonId];
  if (Array.isArray(exactPool) && exactPool.length > 0) {
    const orderedPool = shuffleArray(exactPool);
    const selected = [];
    const seenQuestions = new Set();
    for (const spot of orderedPool) {
      if (seenQuestions.has(spot.question)) continue;
      seenQuestions.add(spot.question);
      selected.push(cloneAndShuffleSpot(spot));
      if (selected.length >= count) break;
    }
    return selected;
  }
  return buildLessonSpots(unitNum, count);
}

/**
 * Compatibilidad: acepta tanto un ID de lección ("1.2") como un número de unidad (1).
 */
function buildLessonSpots(lessonIdOrUnit, count = 6) {
  if (typeof lessonIdOrUnit === "string" && DOJO_LESSON_EXERCISES[lessonIdOrUnit]) {
    return buildLessonSpotsForLesson(lessonIdOrUnit, parseInt(lessonIdOrUnit, 10) || 1, count);
  }
  const unitNum = Number(lessonIdOrUnit) || 1;
  const unitPool = [];
  for (let l = 1; l <= 5; l++) {
    const arr = DOJO_LESSON_EXERCISES[`${unitNum}.${l}`];
    if (Array.isArray(arr)) unitPool.push(...arr);
  }
  const pool = unitPool.length ? unitPool : DOJO_LESSON_EXERCISES["1.1"];
  const recentSet = _dojoRecentByUnit[unitNum] || new Set();

  const fresh = pool.filter(s => !recentSet.has(s.question));
  const used = pool.filter(s => recentSet.has(s.question));
  const orderedPool = [...shuffleArray(fresh), ...shuffleArray(used)];
  const selected = [];
  const seenQuestions = new Set();

  for (const spot of orderedPool) {
    if (seenQuestions.has(spot.question)) continue;
    seenQuestions.add(spot.question);
    selected.push(cloneAndShuffleSpot(spot));
    if (selected.length >= count) break;
  }

  const nextRecent = new Set(recentSet);
  selected.forEach(s => nextRecent.add(s.question));
  _dojoRecentByUnit[unitNum] = nextRecent.size >= pool.length
    ? new Set(selected.map(s => s.question))
    : nextRecent;

  return selected;
}
