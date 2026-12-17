// =========================================================================
// CALIBRATE // POKER DOJO - CONTENIDO EXCLUSIVO DE LAS 190 CLASES (38 UNIDADES)
// Cada lección (1.1 a 38.5) posee teoría y visuales propios adaptados a su título.
// =========================================================================

const DOJO_LESSONS_CONTENT = {
  "1.1": [
    {
      "title": "1.1 · ¿Cómo funciona una mano de Texas Hold'em?",
      "body": "En Texas Hold'em recibes <strong>2 cartas privadas</strong> (solo tú las ves) y en el centro de la mesa se descubren hasta <strong>5 cartas comunitarias</strong> que comparten todos los jugadores.<br>• Tu objetivo es formar la mejor jugada posible de exactamente <strong>5 cartas</strong> combinando tus cartas y las de la mesa.<br>• Ganas el bote (las fichas del centro) de dos formas: mostrando la mejor mano al final o logrando que todos los demás se retiren antes.",
      "visual": {
        "kind": "spotlight",
        "badge": "REGLA DE LAS 5 CARTAS",
        "cards": [
          "As",
          "Kh"
        ],
        "board": [
          "Ad",
          "Kc",
          "7s",
          "4h",
          "2d"
        ],
        "note": "De las 7 cartas disponibles eliges tus mejores 5: A♠ A♦ K♥ K♣ 7♠."
      }
    },
    {
      "title": "1.1 · Las 4 Calles y la unidad universal 'bb'",
      "body": "Antes de repartir, dos jugadores ponen apuestas obligatorias llamadas ciegas: la <strong>Ciega Pequeña (SB)</strong> y la <strong>Ciega Grande (BB)</strong>. En póker medimos todo en <strong>bb</strong> (Ciegas Grandes) en vez de dinero para que la estrategia sirva igual en cualquier nivel.<br>• La mano avanza en 4 rondas llamadas calles: <strong>Preflop</strong> (tus 2 cartas), <strong>Flop</strong> (salen 3 comunitarias), <strong>Turn</strong> (sale la 4.ª) y <strong>River</strong> (sale la 5.ª y última).<br>• En cada calle puedes hacer <strong>Fold</strong> (retirarte), <strong>Check</strong> (pasar gratis si nadie apostó), <strong>Call</strong> (igualar), <strong>Bet</strong> (apostar) o <strong>Raise</strong> (subir).",
      "visual": "streets-flow"
    }
  ],
  "1.2": [
    {
      "title": "1.2 · Caso práctico #1: Convertir euros o dólares a 'bb'",
      "body": "Imagina que te sientas en una mesa de niveles <strong>$1 / $2</strong> con <strong>$200</strong> frente a ti. Aquí la Ciega Pequeña vale $1 y la Ciega Grande vale <strong>$2</strong> (por tanto, <strong>1bb = $2</strong>).<br>• Tu pila de fichas (<em>stack</em>) es de $200 ÷ $2 = <strong>100bb</strong>.<br>• Si un rival apuesta <strong>$6</strong>, en tu mente traduces al instante: $6 ÷ $2 = <strong>3bb</strong>. Si el bote tiene $20, el bote es de <strong>10bb</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Mira la BB",
            "text": "En una mesa $1/$2, la Ciega Grande fija el valor: 1bb = $2."
          },
          {
            "label": "2. Divide entre la BB",
            "text": "Stack de $200 ÷ $2 = 100bb de pila efectiva."
          },
          {
            "label": "3. Piensa en bb",
            "text": "Una subida a $6 es simplemente una subida a 3bb."
          }
        ]
      }
    },
    {
      "title": "1.2 · Caso práctico #2: Recorrido completo de una mano real",
      "body": "Estás en una mesa donde 1bb = $2 y recibes <strong>Q♠ Q♦</strong> en el <strong>Preflop</strong>: subes a <strong>3bb</strong> ($6) y un solo rival hace <strong>Call</strong>.<br>• Sale el <strong>Flop</strong> (3 cartas: Q♥ 8♣ 3♦). Ambos hacen <strong>Check</strong> (pasan sin meter fichas).<br>• Sale el <strong>Turn</strong> (4.ª carta: 5♠): apuestas <strong>4bb</strong> y tu rival iguala. Sale el <strong>River</strong> (5.ª carta: 2♣): pasáis los dos, se muestran las cartas (<strong>Showdown</strong>) y te llevas el bote.",
      "visual": {
        "kind": "spotlight",
        "badge": "DE PREFLOP A SHOWDOWN",
        "cards": [
          "Qs",
          "Qd"
        ],
        "board": [
          "Qh",
          "8c",
          "3d",
          "5s",
          "2c"
        ],
        "note": "Flop (3 cartas) -> Turn (4.ª) -> River (5.ª) -> Showdown final."
      }
    }
  ],
  "1.3": [
    {
      "title": "1.3 · Qué mirar en tus primeros 3 segundos en la mesa",
      "body": "Antes de mirar tus dos cartas con emoción, haz un escaneo rápido de tres datos básicos que cambian lo que puedes hacer en tu turno.<br>• <strong>1. Valor de 1bb y tu stack:</strong> cuántas ciegas grandes tienes delante (por ejemplo, 100bb).<br>• <strong>2. En qué calle estás y cuánto hay en el bote:</strong> cuántas cartas comunitarias hay en el tapete.<br>• <strong>3. ¿Alguien apostó antes que tú?:</strong> si nadie apostó puedes hacer <strong>Check</strong> o <strong>Bet</strong>; si ya hay apuesta, solo existen <strong>Fold</strong>, <strong>Call</strong> o <strong>Raise</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Stack en bb",
            "text": "Localiza el tamaño de tu pila expresado en ciegas grandes."
          },
          {
            "label": "2. Calle y Bote",
            "text": "0 cartas = Preflop · 3 = Flop · 4 = Turn · 5 = River."
          },
          {
            "label": "3. Acción previa",
            "text": "Sin apuesta previa puedes pasar; con apuesta debes pagar, subir o irte."
          }
        ]
      }
    },
    {
      "title": "1.3 · Patrones visuales: identificar tus acciones válidas",
      "body": "Los principiantes suelen confundir <strong>Check</strong> con <strong>Call</strong> o <strong>Bet</strong> con <strong>Raise</strong>. Usa este atajo visual infalible mirando si hay fichas delante de tus rivales en esta ronda:<br>• <strong>Tapete limpio (0bb apostadas en esta calle):</strong> pasar gratis se llama <strong>Check</strong> y poner la primera apuesta se llama <strong>Bet</strong>.<br>• <strong>Tapete con apuesta activa:</strong> ya no es posible hacer Check gratis; igualar esa cantidad es <strong>Call</strong>, aumentarla es <strong>Raise</strong> y entregar tus cartas es <strong>Fold</strong>.",
      "visual": "actions-flow"
    }
  ],
  "1.4": [
    {
      "title": "1.4 · Errores caros al empezar: pensar en dinero y usar 7 cartas",
      "body": "Dos confusiones típicas hacen perder fichas desde el primer día en una mesa:<br>• <strong>Asustarse por la cifra en dólares o euros:</strong> pensar «¡$15 es un menú del día!» en una mesa $2/$5 te paraliza, cuando $15 son apenas <strong>3bb</strong> (una apertura normal).<br>• <strong>Creer que juegan las 7 cartas a la vez:</strong> en Hold'em no existe «doble trío» ni «color de 6 cartas»; el crupier siempre cuenta únicamente tus <strong>5 mejores cartas</strong> e ignora las otras 2.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ ERROR DE NOVATO",
        "leftText": "Mirar las fichas como billetes sueltos ($10, $20) o intentar hacer Check cuando un rival ya apostó.",
        "rightLabel": "✅ HÁBITO SÓLIDO",
        "rightText": "Traducir cada bote y apuesta a ciegas grandes (bb) y elegir siempre la mejor mano de 5 cartas."
      }
    },
    {
      "title": "1.4 · Hábito corrector: la regla mental «Ciegas, Calle y Coste»",
      "body": "Para no precipitarte ni pulsar el botón equivocado, repite una pausa de dos segundos cada vez que te llegue el turno:<br>• Di mentalmente la <strong>calle actual</strong> («Estoy en el Turn»), el <strong>bote en bb</strong> («Hay 12bb en el centro») y el <strong>coste exacto para seguir</strong> («Me piden 0bb, puedo hacer Check» o «Me piden 4bb para hacer Call»).<br>• Recuerda además que cuando haces <strong>Fold</strong>, las fichas que ya metiste al bote en rondas anteriores pertenecen al bote: nunca intentes «recuperarlas» pagando con malas cartas.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Nombra la calle",
            "text": "Ubícate: Preflop, Flop, Turn o River."
          },
          {
            "label": "2. Lee el bote en bb",
            "text": "Olvida la moneda real y cuenta solo ciegas grandes."
          },
          {
            "label": "3. Verifica el coste",
            "text": "Comprueba cuántas bb exactas cuesta continuar antes de tocar fichas."
          }
        ]
      }
    }
  ],
  "1.5": [
    {
      "title": "1.5 · Checklist rápido antes de la prueba práctica",
      "body": "Ya tienes el vocabulario esencial para sentarte en cualquier mesa de Texas Hold'em sin perderte. Repasa estos cuatro pilares antes de empezar los ejercicios:<br>• <strong>2 privadas + 5 comunitarias</strong> (3 en Flop, 1 en Turn, 1 en River), pero solo cuentan las <strong>5 mejores cartas</strong>.<br>• <strong>SB</strong> (media ciega) y <strong>BB</strong> (1 ciega grande) son apuestas obligatorias antes de repartir.<br>• <strong>1bb</strong> es tu regla de medir: divide cualquier cantidad de fichas entre el valor de la Ciega Grande.",
      "visual": "streets-flow"
    },
    {
      "title": "1.5 · Claves para no caer en trampas en los ejercicios",
      "body": "En las preguntas prácticas de esta unidad presta especial atención a dos detalles:<br>• Si el ejercicio te da niveles como <strong>$2/$4</strong> o <strong>$5/$10</strong>, fíjate siempre en el <strong>segundo número</strong> (la Ciega Grande) para dividir y obtener las <strong>bb</strong>.<br>• Fíjate en cuántas cartas hay sobre la mesa para identificar la calle exacta: <strong>0 cartas = Preflop</strong>, <strong>3 = Flop</strong>, <strong>4 = Turn</strong> y <strong>5 = River</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ TRAMPA TÍPICA",
        "leftText": "Dividir entre la Ciega Pequeña ($1 en $1/$2) o confundir el Turn (4.ª carta) con el River (5.ª carta).",
        "rightLabel": "✅ RESPUESTA EXACTA",
        "rightText": "Dividir siempre entre la Ciega Grande ($2 en $1/$2) y contar las cartas comunitarias visibles."
      }
    }
  ],
  "2.1": [
    {
      "title": "2.1 · La jerarquía oficial de manos de mayor a menor",
      "body": "Todas las jugadas de 5 cartas se ordenan de la más rara (invencible) a la más común. Memoriza este orden exacto porque nunca cambia:<br>• <strong>Élite:</strong> 1.º Escalera Real (A-K-Q-J-T del mismo palo) · 2.º Escalera de Color · 3.º Póker (4 iguales) · 4.º <strong>Full House</strong> (Trío + Pareja) · 5.º <strong>Color / Flush</strong> (5 del mismo palo).<br>• <strong>Frecuentes:</strong> 6.º <strong>Escalera</strong> (5 seguidas) · 7.º Trío · 8.º Doble Pareja · 9.º Pareja · 10.º Carta Alta. Regla vital: <strong>Color siempre gana a Escalera</strong>, y <strong>Full House siempre gana a Color</strong>.",
      "visual": "hand-hierarchy-top"
    },
    {
      "title": "2.1 · ¿Qué es el Kicker y cómo se escribe una mano (s / o / T)?",
      "body": "Cuando dos jugadores ligan la misma pareja (por ejemplo, ambos tienen Pareja de Ases), desempata la carta acompañante más alta dentro de sus 5 mejores cartas: esa carta se llama <strong>Kicker</strong>.<br>• En textos y tablas de póker el <strong>10 se escribe como T</strong> (<em>Ten</em>) para usar una sola letra, seguido de símbolos o letras de palo.<br>• Al escribir tus 2 cartas iniciales: <strong>s</strong> significa <em>suited</em> (mismo palo, ej. <strong>AKs</strong> = A♠ K♠), <strong>o</strong> significa <em>offsuit</em> (distinto palo, ej. <strong>AKo</strong> = A♠ K♦) y dos iguales como <strong>88</strong> son una pareja en mano.",
      "visual": "kicker-demo"
    }
  ],
  "2.2": [
    {
      "title": "2.2 · Caso práctico #1: Desempate por Kicker paso a paso",
      "body": "La mesa muestra las 5 cartas finales: <strong>A♦ J♣ 8♠ 4♥ 2♣</strong>. Tú tienes <strong>A♠ Q♦</strong> (escrito <strong>AQo</strong>) y tu rival muestra <strong>A♥ 9♥</strong> (escrito <strong>A9s</strong>). ¿Quién gana?<br>• <strong>Paso 1:</strong> Ambos formáis Pareja de Ases usando el A♦ comunitario.<br>• <strong>Paso 2:</strong> Completamos las 5 mejores cartas de cada uno. Tus 5 cartas son <strong>A-A-Q-J-8</strong>; las de tu rival son <strong>A-A-J-9-8</strong>. Tu Dama (Q) supera a su Jota-Nueve: <strong>ganas gracias a tu Kicker Q</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "DESEMPATE POR KICKER",
        "cards": [
          "As",
          "Qd"
        ],
        "board": [
          "Ad",
          "Jc",
          "8s",
          "4h",
          "2c"
        ],
        "note": "Tus 5 cartas (A-A-Q-J-8) superan a A♥ 9♥ (A-A-J-9-8) por el Kicker Q."
      }
    },
    {
      "title": "2.2 · Caso práctico #2: Color vs Escalera y lectura de notación",
      "body": "Recibes una mano anotada como <strong>JTs</strong> (por ejemplo, <strong>J♥ T♥</strong>: Jota y Diez del mismo palo). La mesa al River es <strong>9♣ 8♥ 2♥ K♦ 4♥</strong>.<br>• Si miras los números seguidos podrías buscar una escalera, pero cuenta primero los palos: tienes <strong>J♥ T♥</strong> en mano más <strong>8♥ 2♥ 4♥</strong> en la mesa = <strong>5 corazones (Color / Flush)</strong>.<br>• Si tu rival tiene <strong>Q♠ J♣</strong> (<strong>QJo</strong>), él conectó Escalera (K-Q-J-T-9), pero tu <strong>Color gana el bote</strong> porque hacer 5 del mismo palo es más difícil que 5 cartas consecutivas.",
      "visual": {
        "kind": "spotlight",
        "badge": "COLOR VENCE A ESCALERA",
        "cards": [
          "Jh",
          "Th"
        ],
        "board": [
          "9c",
          "8h",
          "2h",
          "Kd",
          "4h"
        ],
        "note": "Tus 5 corazones (Color) derrotan a la Escalera K-Q-J-T-9 de QJo."
      }
    }
  ],
  "2.3": [
    {
      "title": "2.3 · Escaneo en 3 segundos: amenazas del tablero y tu jugada",
      "body": "Cuando caen las cartas comunitarias, no mires solo qué pareja formaste tú; revisa el tablero de arriba abajo en la jerarquía en tres pasos rápidos:<br>• <strong>1. ¿Hay carta repetida en la mesa?</strong> Si el tablero tiene pareja (ej. K-K-6), alguien puede tener Trío o <strong>Full House</strong>.<br>• <strong>2. ¿Hay 3 o más cartas del mismo palo?</strong> Si las hay, ya es posible que exista un <strong>Color</strong>.<br>• <strong>3. ¿Hay 3 o más números cercanos?</strong> Si están conectados (ej. 7-8-9), ya es posible una <strong>Escalera</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿Mesa doblada?",
            "text": "Una pareja en la mesa habilita Full House y Póker."
          },
          {
            "label": "2. ¿3+ mismo palo?",
            "text": "Tres cartas del mismo palo en mesa activan peligro de Color."
          },
          {
            "label": "3. ¿Cartas seguidas?",
            "text": "Cartas cercanas (6-7-8 o T-J-Q) activan posibles Escaleras."
          }
        ]
      }
    },
    {
      "title": "2.3 · Atajos visuales para notación y manos bajas-medias",
      "body": "Acostúmbrate a traducir instantáneamente las abreviaturas y la mitad baja del ranking:<br>• <strong>T = 10</strong> · <strong>s = mismo palo</strong> (da proyectos extra de Color) · <strong>o = distinto palo</strong> (nunca lleva letra si es pareja, como <strong>TT</strong> o <strong>55</strong>).<br>• Recuerda el escalón intermedio donde más dudas surgen: <strong>Escalera > Trío > Doble Pareja > Pareja</strong>. Un simple Trío de doses (2-2-2) aplasta a Doble Pareja de Ases y Reyes (A-A-K-K).",
      "visual": "hand-hierarchy-low"
    }
  ],
  "2.4": [
    {
      "title": "2.4 · Errores clásicos: enamorarse de un As con mal Kicker",
      "body": "El error número uno en el Nivel Cero es jugar cualquier As de distinto palo (como <strong>A3o</strong> o <strong>A6o</strong>) pensando «¡Tengo un As!», y pagar apuestas grandes cuando sale un As en la mesa.<br>• Cuando un rival apuesta fuerte en una mesa con un As, casi siempre tiene otro As con mejor acompañante (<strong>AK, AQ, AJ, AT</strong>): estás <strong>dominado por el Kicker</strong> y prácticamente sin salida.<br>• Otro fallo típico es creer que 4 cartas del mismo palo («casi color») o 4 seguidas («casi escalera») valen algo al final: <strong>4 de un palo en el River es solo Carta Alta o Pareja</strong>, jamás medio color.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ ERROR CARO",
        "leftText": "Pagar tres calles con A4o en mesa A-T-8-5-2 o pensar que 4 corazones al River ganan a una pareja.",
        "rightLabel": "✅ REGLA CLARA",
        "rightText": "Valorar siempre la calidad de tu Kicker y exigir 5 cartas completas para Color o Escalera."
      }
    },
    {
      "title": "2.4 · Hábito corrector: cuenta siempre exactamente 5 cartas",
      "body": "Antes de celebrar tu jugada o pagar en el River, nombra en voz baja tus <strong>5 cartas exactas</strong> ordenadas de mayor a menor.<br>• Esto evita caer en la ilusión del «Kicker fantasma»: si tienes <strong>A♠ 4♦</strong> y la mesa es <strong>A♦ K♣ Q♠ J♥ 2♣</strong>, las 5 mejores cartas tuyas son <strong>A-A-K-Q-J</strong> (tu 4 no entra entre las 5 mejores). Si tu rival tiene <strong>A♥ 7♣</strong>, él también juega <strong>A-A-K-Q-J</strong> y os repartís el bote a medias.<br>• Elegir manos <strong>suited (s)</strong> y con cartas altas conectadas evita la mayoría de problemas de Kicker.",
      "visual": {
        "kind": "spotlight",
        "badge": "EL 6.º NAIPE NO JUEGA",
        "cards": [
          "As",
          "4d"
        ],
        "board": [
          "Ad",
          "Kc",
          "Qs",
          "Jh",
          "2c"
        ],
        "note": "Tus 5 mejores son A-A-K-Q-J: tu 4♦ queda fuera y empatarías contra A♥ 7♣."
      }
    }
  ],
  "2.5": [
    {
      "title": "2.5 · Síntesis rápida antes de la prueba de Ranking y Kicker",
      "body": "Verifica que dominas estos tres puntos clave antes de responder los casos prácticos de la Unidad 2:<br>• <strong>Orden crítico:</strong> Escalera Real > Escalera de Color > Póker > Full House > Color > Escalera > Trío > Doble Pareja > Pareja > Carta Alta.<br>• <strong>Kicker:</strong> solo entran en juego las cartas que caben dentro de tu mejor combinación de <strong>5 cartas</strong>.<br>• <strong>Notación:</strong> <strong>T</strong> representa el 10, <strong>s</strong> indica mismo palo (<em>suited</em>) y <strong>o</strong> distinto palo (<em>offsuit</em>).",
      "visual": "hand-hierarchy-top"
    },
    {
      "title": "2.5 · Claves para resolver las comparaciones sin equivocarte",
      "body": "Cuando un ejercicio te pida comparar dos manos en un tablero completo, sigue siempre este orden de 3 pasos:<br>• <strong>1.º</strong> Comprueba si alguno completó 5 del mismo palo (<strong>Color</strong>) o 5 números seguidos (<strong>Escalera</strong>), o si la mesa está emparejada (posible <strong>Full House</strong>).<br>• <strong>2.º</strong> Si ambos tienen la misma categoría (ej. misma pareja), escribe mentalmente las 5 cartas de cada uno y compara el Kicker más alto.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Categoría primero",
            "text": "Mira quién tiene el rango superior (ej. Trío siempre vence a Doble Pareja)."
          },
          {
            "label": "2. Elige las 5 cartas",
            "text": "Descarta las 2 cartas sobrantes de las 7 disponibles."
          },
          {
            "label": "3. Desempata por Kicker",
            "text": "Si la pareja coincide, gana la carta acompañante más alta entre las 5."
          }
        ]
      }
    }
  ],
  "3.1": [
    {
      "title": "3.1 · Los 6 asientos de una mesa 6-Max: de UTG a BB",
      "body": "En el formato más popular del póker moderno (mesa <strong>6-Max</strong>, de 6 jugadores), cada asiento tiene nombre propio según su distancia al disco del repartidor o <strong>Botón (BTN)</strong>, que gira una silla a la izquierda en cada mano.<br>• Las posiciones tempranas y medias son <strong>UTG</strong> (<em>Under the Gun</em>, primero en hablar Preflop) y <strong>MP</strong> (<em>Middle Position</em>, también llamada HJ).<br>• Las posiciones tardías son <strong>CO</strong> (<em>Cutoff</em>) y <strong>BTN</strong> (<em>Botón</em>, el mejor asiento), seguidas de las dos ciegas: <strong>SB</strong> (Ciega Pequeña) y <strong>BB</strong> (Ciega Grande).",
      "visual": "table-6max"
    },
    {
      "title": "3.1 · ¿Qué significa jugar IP (En Posición) vs OOP (Fuera de Posición)?",
      "body": "El orden de turno cambia entre el Preflop y el resto de la mano: en <strong>Preflop</strong> habla primero <strong>UTG</strong> y última la <strong>BB</strong> (porque las ciegas ya pusieron fichas obligatorias). Pero a partir del <strong>Flop, Turn y River</strong>, hablan primero las ciegas (<strong>SB</strong> y luego <strong>BB</strong>) y el <strong>BTN habla siempre el último</strong>.<br>• Estar <strong>IP (In Position / En Posición)</strong> significa hablar <strong>después</strong> que tu rival en todas las calles postflop: ves qué hace él antes de decidir.<br>• Estar <strong>OOP (Out of Position / Fuera de Posición)</strong> significa hablar <strong>primero</strong>, a ciegas respecto a lo que hará tu oponente.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ OOP (HABLAS PRIMERO)",
        "leftText": "Actúas sin saber si el rival va a pasar, apostar o subir. Ocurre siempre desde SB y casi siempre desde BB o UTG.",
        "rightLabel": "✅ IP (HABLAS ÚLTIMO)",
        "rightText": "Ves la acción del rival gratis antes de elegir tu jugada. El Botón (BTN) siempre juega IP postflop."
      }
    }
  ],
  "3.2": [
    {
      "title": "3.2 · Caso práctico #1: La misma mano (KJo) en UTG vs en BTN",
      "body": "Recibes <strong>K♠ J♦ (KJo)</strong>. ¿Debes jugarla igual sentado en <strong>UTG</strong> que sentado en el <strong>BTN</strong>?<br>• <strong>En UTG (primero en hablar):</strong> quedan <strong>5 jugadores</strong> por hablar detrás de ti; es fácil que alguno tenga AK, AQ o KK, y además jugarás fuera de posición contra CO o BTN. Con KJo en UTG lo correcto es hacer <strong>Fold</strong>.<br>• <strong>En BTN (si todos se retiraron hasta ti):</strong> solo quedan <strong>2 jugadores</strong> (SB y BB) y hablarás después de ellos en Flop, Turn y River. Aquí KJo es una mano excelente para entrar subiendo.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Cuenta quién falta",
            "text": "Desde UTG faltan 5 rivales por actuar; desde BTN solo faltan SB y BB."
          },
          {
            "label": "2. Mira quién será IP",
            "text": "En BTN tendrás la última palabra en Flop, Turn y River."
          },
          {
            "label": "3. Ajusta tu selección",
            "text": "Pocas manos muy fuertes en UTG; abanico mucho más amplio en BTN."
          }
        ]
      }
    },
    {
      "title": "3.2 · Caso práctico #2: El poder de ver un Check estando En Posición",
      "body": "Subes Preflop desde el <strong>BTN</strong> con <strong>A♣ T♣</strong> y la <strong>BB</strong> iguala. Sale el Flop <strong>K♠ 9♦ 4♣</strong> (no ligaste pareja).<br>• Como la BB está <strong>OOP</strong>, está obligada a hablar primero y hace <strong>Check</strong>, revelando a menudo debilidad o cautela.<br>• Al estar tú <strong>IP en el Botón</strong>, tienes control total: puedes pasar detrás para ver la carta del Turn totalmente gratis o hacer una pequeña apuesta aprovechando su pase. Si los asientos estuvieran al revés, habrías tenido que hablar primero sin ninguna pista.",
      "visual": {
        "kind": "spotlight",
        "badge": "VENTAJA IP EN EL BOTÓN",
        "cards": [
          "Ac",
          "Tc"
        ],
        "board": [
          "Ks",
          "9d",
          "4c"
        ],
        "note": "En BTN ves el Check de la BB antes de decidir si apuestas o tomas carta gratis."
      }
    }
  ],
  "3.3": [
    {
      "title": "3.3 · Lectura en 3 segundos: localiza el disco del Botón",
      "body": "Al empezar cada mano nueva, tu primer reflejo visual debe ser buscar el <strong>disco blanco del Dealer (BTN)</strong>:<br>• <strong>1. Si el disco está en ti o justo a tu izquierda:</strong> estás en <strong>BTN</strong> o <strong>CO</strong> (posiciones tardías, luz verde para jugar más manos si nadie abrió).<br>• <strong>2. Si las ciegas están justo a tu derecha:</strong> eres <strong>UTG</strong> (máxima precaución, selección estricta de cartas altas y parejas buenas).<br>• <strong>3. Antes de pagar una apuesta:</strong> mira si el rival está sentado a tu derecha (tú serás <strong>IP</strong>) o a tu izquierda (tú estarás <strong>OOP</strong>).",
      "visual": "table-6max"
    },
    {
      "title": "3.3 · Regla visual del embudo: de estrecho a ancho",
      "body": "Imagina la mesa 6-Max como un embudo que se abre conforme te acercas al Botón:<br>• <strong>UTG (~15% de manos):</strong> solo parejas medianas/altas y cartas grandes de calidad (AA–66, AK–ATs, KQs).<br>• <strong>MP y CO (~20% a 28%):</strong> añades más cartas del mismo palo (<em>suited</em>) y conectores.<br>• <strong>BTN (~40% a 45% si nadie entró antes):</strong> es el asiento donde se gana más dinero en el póker porque combinas pocas ciegas por detrás y ventaja posicional garantizada toda la mano.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. UTG · Muy selectivo",
            "text": "Hablas primero y quedan 5 rivales: exige cartas premium."
          },
          {
            "label": "2. MP / CO · Intermedio",
            "text": "Menos rivales detrás: incorpora más manos suited y figuras."
          },
          {
            "label": "3. BTN · Máxima ventaja",
            "text": "Solo quedan las 2 ciegas y siempre hablarás último postflop."
          }
        ]
      }
    }
  ],
  "3.4": [
    {
      "title": "3.4 · Errores clásicos: jugar las mismas cartas en todos los asientos",
      "body": "Muchos principiantes miran únicamente sus dos cartas («¡Mira, Q9 del mismo palo, me gusta!») olvidando por completo en qué silla están sentados.<br>• Abrir manos flojas desde <strong>UTG</strong> te mete en botes contra rivales que tienen mejores cartas y que además hablarán después de ti en cada ronda.<br>• El segundo error grave ocurre en la <strong>Ciega Pequeña (SB)</strong>: pagar de más desde SB pensando «ya puse media ciega» te condena a ser el <strong>primero en hablar</strong> en Flop, Turn y River contra toda la mesa.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ JUGAR SIN MIRAR SILLA",
        "leftText": "Jugar Q9o en UTG o pagar cualquier subida desde la SB quedando primero en hablar toda la mano.",
        "rightLabel": "✅ FILTRAR POR POSICIÓN",
        "rightText": "Ser roca disciplinada en UTG y SB, y expandir tus manos cuando tienes el Botón (BTN) o el Cutoff (CO)."
      }
    },
    {
      "title": "3.4 · Hábito corrector: pregunta «¿Quién hablará último en el Flop?»",
      "body": "Instala esta pregunta obligatoria antes de meter fichas al bote en Preflop: <strong>«Si llegamos al Flop, ¿hablaré antes o después de mi rival?»</strong><br>• Si vas a estar <strong>OOP (hablar antes)</strong>, exige manos más fuertes que se jueguen fácil.<br>• Si vas a estar <strong>IP (hablar después)</strong>, tus cartas rinden mucho mejor porque controlarás el tamaño del bote, podrás ver cartas gratis cuando el rival pase y presionarás con información real.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rival a tu derecha",
            "text": "Tú actúas después que él postflop -> estás En Posición (IP)."
          },
          {
            "label": "2. Rival a tu izquierda",
            "text": "Él actúa después que tú postflop -> estás Fuera de Posición (OOP)."
          },
          {
            "label": "3. Excepción de Ciegas",
            "text": "SB y BB hablan últimas Preflop, pero ¡primeras en Flop, Turn y River!"
          }
        ]
      }
    }
  ],
  "3.5": [
    {
      "title": "3.5 · Checklist de Posiciones antes de la prueba práctica",
      "body": "Repasa el mapa completo de una mesa de 6 jugadores para acertar todas las preguntas de la Unidad 3:<br>• <strong>Orden Preflop:</strong> UTG -> MP -> CO -> BTN -> SB -> BB (UTG habla primero; BB habla última).<br>• <strong>Orden Postflop (Flop, Turn y River):</strong> SB -> BB -> UTG -> MP -> CO -> BTN (<strong>SB habla primera; BTN habla siempre último</strong>).<br>• <strong>IP vs OOP:</strong> estar IP es actuar último postflop; el <strong>BTN</strong> es el asiento más rentable de toda la mesa.",
      "visual": "table-6max"
    },
    {
      "title": "3.5 · Claves para no confundir el orden Preflop con el Postflop",
      "body": "La trampa más habitual en los ejercicios de posición es confundir quién cierra la acción antes y después del Flop:<br>• Si te preguntan quién habla primero <strong>Preflop</strong>, la respuesta es siempre <strong>UTG</strong>.<br>• Si te preguntan quién habla primero en el <strong>Flop</strong> (si siguen todos en la mano), es la <strong>SB</strong> (o la BB si la SB se retiró), y quien tiene garantizado hablar último es siempre el <strong>BTN</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🃏 ORDEN PREFLOP",
        "leftText": "Empieza UTG y cierra la Ciega Grande (BB), porque SB y BB ya pusieron apuesta obligatoria.",
        "rightLabel": "🎯 ORDEN POSTFLOP",
        "rightText": "Empieza la Ciega Pequeña (SB) y cierra siempre el Botón (BTN) en Flop, Turn y River."
      }
    }
  ],
  "4.1": [
    {
      "title": "4.1 · ¿Qué es un Proyecto (Draw) y cómo se cuentan los Outs?",
      "body": "Un <strong>Proyecto (Draw)</strong> es una mano incompleta que necesita una carta más para convertirse en una jugada fuerte (como tener 4 corazones buscando el 5.º). Cada carta que queda en el mazo y completa tu jugada se llama <strong>Out</strong> («carta salvadora»).<br>• Una baraja estándar tiene <strong>52 cartas</strong> divididas en <strong>4 palos de 13 cartas cada uno</strong>, y hay <strong>4 cartas de cada número</strong> (por ejemplo, cuatro Ochos).<br>• Si tienes 2 picas en la mano y salen 2 picas en el Flop (ves 4 picas en total), en el mazo quedan 13 − 4 = <strong>9 Outs</strong> para completar tu Color.",
      "visual": {
        "kind": "spotlight",
        "badge": "PROYECTO DE COLOR · 9 OUTS",
        "cards": [
          "As",
          "Ts"
        ],
        "board": [
          "Ks",
          "6s",
          "2d"
        ],
        "note": "Ves 4 picas de las 13 de la baraja: quedan 9 picas (9 Outs) que te dan Color."
      }
    },
    {
      "title": "4.1 · La Regla del 4 y del 2: de Outs a Porcentaje (Equity)",
      "body": "Saber cuántos Outs tienes es útil, pero pasarlo a <strong>porcentaje de éxito (tu Equity)</strong> es facilísimo con la <strong>Regla del 4 y del 2</strong>, sin usar calculadora:<br>• <strong>En el Flop (faltan por salir 2 cartas, Turn y River):</strong> multiplica tus <strong>Outs × 4</strong> para saber tu probabilidad aproximada de ligar de aquí al final.<br>• <strong>En el Turn (falta por salir solo 1 carta, el River):</strong> multiplica tus <strong>Outs × 2</strong> (también sirve si en el Flop quieres saber la probabilidad de ligar solo en la siguiente carta).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Cuenta tus Outs",
            "text": "Ejemplo: proyecto de Color = 9 cartas salvadoras en el mazo."
          },
          {
            "label": "2. En Flop (× 4)",
            "text": "Quedan 2 cartas por salir: 9 Outs × 4 ≈ 36% de completar al River."
          },
          {
            "label": "3. En Turn (× 2)",
            "text": "Queda solo 1 carta por salir: 9 Outs × 2 ≈ 18% en el River."
          }
        ]
      }
    }
  ],
  "4.2": [
    {
      "title": "4.2 · Caso práctico #1: Escalera Abierta (8 Outs) vs Interna (4 Outs)",
      "body": "No todos los proyectos de escalera valen lo mismo; distingue siempre si está abierto por ambos extremos o por un hueco central:<br>• <strong>Escalera Abierta (OESD):</strong> tienes <strong>8♠ 7♦</strong> en un Flop <strong>6♣ 5♥ K♠</strong>. Te sirve cualquier <strong>9</strong> (hay 4 en el mazo) o cualquier <strong>4</strong> (hay otros 4) -> 4 + 4 = <strong>8 Outs</strong>. En el Flop tienes 8 × 4 ≈ <strong>32%</strong> (en el Turn, 8 × 2 ≈ <strong>16%</strong>).<br>• <strong>Escalera Interna o «Gutshot»:</strong> tienes <strong>9♠ 8♦</strong> en Flop <strong>6♣ 5♥ K♠</strong>. Solo el <strong>7</strong> llena el hueco interior -> apenas <strong>4 Outs</strong> (16% en Flop; 8% en Turn).",
      "visual": {
        "kind": "spotlight",
        "badge": "ESCALERA ABIERTA · 8 OUTS",
        "cards": [
          "8s",
          "7d"
        ],
        "board": [
          "6c",
          "5h",
          "Ks"
        ],
        "note": "Con 5-6-7-8 valen los cuatro 4 y los cuatro 9: 8 Outs (32% Flop / 16% Turn)."
      }
    },
    {
      "title": "4.2 · Caso práctico #2: Proyectos combinados sin contar cartas dos veces",
      "body": "¿Qué pasa si tienes proyecto de Color <strong>y</strong> proyecto de Escalera al mismo tiempo? Veamos <strong>7♥ 6♥</strong> en el Flop <strong>8♥ 5♥ K♣</strong>:<br>• Tienes <strong>9 corazones</strong> restantes para hacer Color.<br>• Para la Escalera Abierta (5-6-7-8) te sirven los <strong>cuatro 9</strong> y los <strong>cuatro 4</strong> (8 cartas), ¡pero cuidado!: el <strong>9♥</strong> y el <strong>4♥</strong> ya estaban contados dentro de los 9 corazones.<br>• Resta las duplicadas: 9 corazones + tres 9 restantes + tres 4 restantes = <strong>15 Outs reales</strong> (con más de 12 Outs en Flop, resta ~2% al ×4: ronda un enorme <strong>~54%</strong>).",
      "visual": {
        "kind": "spotlight",
        "badge": "COMBO DRAW · 15 OUTS",
        "cards": [
          "7h",
          "6h"
        ],
        "board": [
          "8h",
          "5h",
          "Kc"
        ],
        "note": "9 corazones + seis cartas de escalera no corazones (9 y 4) = 15 Outs sin duplicar."
      }
    }
  ],
  "4.3": [
    {
      "title": "4.3 · Tabla mental en 3 segundos: los 5 conteos esenciales",
      "body": "En la mesa no hace falta contar carta por carta cada vez si memorizas los 5 proyectos estándar del Hold'em:<br>• <strong>Gutshot (escalera interna) o Doble Pareja a Full:</strong> <strong>4 Outs</strong> (~16% Flop · ~8% Turn).<br>• <strong>Dos Overcards</strong> (ej. AK en mesa 9-5-2 buscando pareja de A o K): <strong>6 Outs</strong> (~24% Flop · ~12% Turn).<br>• <strong>Escalera Abierta (dos puntas):</strong> <strong>8 Outs</strong> (~32% Flop · ~16% Turn) · <strong>Proyecto de Color:</strong> <strong>9 Outs</strong> (~36% Flop · ~18% Turn).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "4 y 6 Outs",
            "text": "Gutshot = 4 Outs (8%/16%) · Dos cartas altas (AK) = 6 Outs (12%/24%)."
          },
          {
            "label": "8 y 9 Outs",
            "text": "Escalera abierta = 8 Outs (16%/32%) · Proyecto de Color = 9 Outs (18%/36%)."
          },
          {
            "label": "12 y 15 Outs",
            "text": "Color + Gutshot = 12 Outs (~45% Flop) · Color + Abierta = 15 Outs (~54% Flop)."
          }
        ]
      }
    },
    {
      "title": "4.3 · ¿Cuándo multiplicar por 4 y cuándo multiplicar por 2?",
      "body": "Aplica esta regla rápida para elegir entre ×4 y ×2 sin dudar:<br>• Usa <strong>Outs × 2</strong> siempre que estés en el <strong>Turn</strong> (solo queda el River), y también en el Flop cuando tu rival no está All-in y es probable que vuelva a apostar fuerte en el Turn (porque solo estás comprando ver <strong>una carta</strong> por ahora).<br>• Usa <strong>Outs × 4</strong> en el <strong>Flop</strong> cuando un jugador va <strong>All-in</strong>, ya que verás garantizadas tanto el Turn como el River sin pagar más apuestas.",
      "visual": "streets-flow"
    }
  ],
  "4.4": [
    {
      "title": "4.4 · Errores clásicos: multiplicar ×4 en el Turn y contar «Outs sucios»",
      "body": "Dos fallos aritméticos hacen perder montones de fichas a quienes empiezan a contar proyectos:<br>• <strong>Multiplicar por 4 en el Turn:</strong> en el Turn solo falta <strong>1 carta</strong>; creer que tu proyecto de color tiene 36% cuando en realidad cayó a la mitad (<strong>18%</strong>) te hará pagar apuestas carísimas.<br>• <strong>Contar Outs «sucios» que dan mejor mano al rival:</strong> si buscas escalera con <strong>J♣ T♦</strong> en una mesa <strong>9♥ 8♥ 2♠</strong>, el <strong>Q♥</strong> y el <strong>7♥</strong> te completan escalera, ¡pero completan un posible <strong>Color de corazones</strong> superior en manos del rival!",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ CONTEO INFLADO",
        "leftText": "Usar ×4 en el Turn, contar dos veces una carta de Combo Draw o contar Outs que completan Color rival.",
        "rightLabel": "✅ CONTEO LIMPIO",
        "rightText": "Usar estrictamente ×2 en el Turn, eliminar duplicados y descontar Outs que fabriquen una jugada mayor."
      }
    },
    {
      "title": "4.4 · Hábito corrector: «Nombre del proyecto -> Outs limpios -> Calle»",
      "body": "Convierte el cálculo en una rutina mecánica de tres segundos cada vez que tengas una mano en construcción:<br>• <strong>1.º</strong> Clasifica el dibujo («Tengo escalera abierta: 8 Outs brutos»).<br>• <strong>2.º</strong> Mira si hay dos cartas del mismo palo en la mesa o mesa doblada que ensucien alguno de tus Outs.<br>• <strong>3.º</strong> Mira la calle: si hay 4 cartas en la mesa (Turn), multiplica exclusivamente por <strong>2</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Identifica el dibujo",
            "text": "Color (9), Abierta (8), Dos altas (6) o Gutshot (4)."
          },
          {
            "label": "2. Limpia duplicados",
            "text": "Resta cartas ya contadas o que completen un Color/Full ajeno."
          },
          {
            "label": "3. Multiplica por calle",
            "text": "Flop a River (2 cartas) = ×4 · Turn a River (1 carta) = ×2."
          }
        ]
      }
    }
  ],
  "4.5": [
    {
      "title": "4.5 · Síntesis rápida antes de la prueba de Outs y Regla 4/2",
      "body": "Tienes lista tu primera herramienta matemática del póker. Repasa los valores clave:<br>• <strong>13 cartas por palo</strong> (4 visibles -> <strong>9 Outs</strong> de Color) y <strong>4 cartas por número</strong>.<br>• <strong>Escalera Abierta = 8 Outs</strong> · <strong>Dos Overcards = 6 Outs</strong> · <strong>Gutshot = 4 Outs</strong> · <strong>Pareja en mano buscando Trío (Set) = 2 Outs</strong>.<br>• <strong>Flop (2 cartas por venir) = Outs × 4</strong> · <strong>Turn (1 carta por venir) = Outs × 2</strong>.",
      "visual": "hand-hierarchy-low"
    },
    {
      "title": "4.5 · Claves para resolver los ejercicios sin caer en trampas",
      "body": "Antes de marcar tu respuesta en el entrenamiento práctico de esta unidad, verifica dos palabras del enunciado:<br>• <strong>Mira la calle del ejercicio:</strong> si dice <strong>Turn</strong> (o ves 4 cartas comunitarias), aplica siempre <strong>× 2</strong>. Si dice <strong>Flop al River</strong> (3 comunitarias), aplica <strong>× 4</strong>.<br>• En proyectos de escalera, comprueba si un extremo está bloqueado (por ejemplo, <strong>A-2-3-4</strong> solo se completa con un <strong>5</strong>: tiene solo <strong>4 Outs</strong> como una Gutshot, no 8).",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ TRAMPA DE ESCALERA A-2-3-4",
        "leftText": "Pensar que A-2-3-4 tiene dos puntas abiertas (por debajo del As no hay carta para seguir bajando).",
        "rightLabel": "✅ CÁLCULO EXACTO",
        "rightText": "A-2-3-4 o J-Q-K-A solo tienen 1 punta útil (el 5 o el T) -> cuentan como 4 Outs."
      }
    }
  ],
  "5.1": [
    {
      "title": "5.1 · ¿Qué son las Pot Odds y cómo se calculan paso a paso?",
      "body": "En la Unidad 4 aprendiste a calcular tu probabilidad de ganar (<strong>Equity</strong>). Las <strong>Pot Odds (Odds del Bote)</strong> son la otra mitad de la balanza: te dicen el <strong>precio en porcentaje</strong> que te cuesta pagar una apuesta.<br>• La fórmula exacta tiene un solo secreto: debes dividir lo que tú pagas entre el <strong>Bote Final</strong> (incluyendo tu propio pago):<br>• <strong>Pot Odds (%) = Tu Pago ÷ (Bote antes de la apuesta + Apuesta del rival + Tu Pago) × 100</strong>.",
      "visual": "pot-odds-bar"
    },
    {
      "title": "5.1 · La regla de oro: comparar Equity vs Pot Odds",
      "body": "Una vez tienes ambos porcentajes, la decisión matemática es directa y sin adivinanzas:<br>• Si tu <strong>Equity > Pot Odds</strong> (tu probabilidad de ganar supera el precio exigido), el pago gana fichas a largo plazo -> <strong>CALL</strong>.<br>• Si tu <strong>Equity < Pot Odds</strong> (tu proyecto se completa menos veces de lo que cuesta el billete), pagar pierde fichas -> <strong>FOLD</strong> (salvo que puedas ganar muchas más fichas después o farolear).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Suma el Bote Final",
            "text": "Bote actual + Apuesta del rival + Lo que tú pondrás al pagar."
          },
          {
            "label": "2. Divide Tu Pago / Total",
            "text": "Obtienes el % mínimo que necesitas ganar (Pot Odds)."
          },
          {
            "label": "3. Compara con tu Equity",
            "text": "Equity mayor que Pot Odds = CALL · Equity menor = FOLD."
          }
        ]
      }
    }
  ],
  "5.2": [
    {
      "title": "5.2 · Caso práctico #1: Un Call rentable con Proyecto de Color",
      "body": "Estás en el <strong>Turn</strong> con <strong>A♥ 7♥</strong> en mesa <strong>K♥ 9♥ 4♣ 2♠</strong> (tienes 9 Outs de Color -> 9 × 2 = <strong>18% de Equity</strong>). El bote tiene <strong>12bb</strong> y tu rival apuesta <strong>3bb</strong> (apuesta pequeña de un cuarto del bote).<br>• <strong>Paso 1 (Bote Final):</strong> 12bb (bote) + 3bb (rival) + 3bb (tu call) = <strong>18bb</strong>.<br>• <strong>Paso 2 (Pot Odds):</strong> 3bb ÷ 18bb = 1/6 ≈ <strong>16.7%</strong>. Como tu Equity (<strong>18%</strong>) es mayor que el precio (<strong>16.7%</strong>), hacer <strong>CALL</strong> es matemáticamente correcto.",
      "visual": {
        "kind": "spotlight",
        "badge": "EQUITY 18% > POT ODDS 16.7%",
        "cards": [
          "Ah",
          "7h"
        ],
        "board": [
          "Kh",
          "9h",
          "4c",
          "2s"
        ],
        "note": "Pagas 3bb para un bote final de 18bb (16.7%). Con 9 Outs en Turn (18%), es CALL."
      }
    },
    {
      "title": "5.2 · Caso práctico #2: Un Fold disciplinado cuando el precio es caro",
      "body": "Mismo escenario en el <strong>Turn</strong> con tu proyecto de Color (<strong>18% de Equity</strong>), pero ahora el bote es de <strong>10bb</strong> y tu rival apuesta el bote entero: <strong>10bb</strong>.<br>• <strong>Paso 1 (Bote Final):</strong> 10bb (bote) + 10bb (apuesta rival) + 10bb (tu call) = <strong>30bb</strong>.<br>• <strong>Paso 2 (Pot Odds):</strong> 10bb ÷ 30bb = 1/3 = <strong>33.3%</strong>. Necesitas ganar el 33.3% de las veces, pero solo completarás el color un <strong>18%</strong>: pagar quema fichas, así que haces un <strong>FOLD</strong> limpio y tranquilo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📉 TU EQUITY EN TURN: 18%",
        "leftText": "Tus 9 Outs de color a falta de una sola carta solo se completan menos de 1 de cada 5 veces.",
        "rightLabel": "💰 PRECIO EXIGIDO: 33.3%",
        "rightText": "Apuesta del 100% del bote (10bb en 10bb -> 10/30): demasiado caro para pagar -> FOLD."
      }
    }
  ],
  "5.3": [
    {
      "title": "5.3 · Atajos en 3 segundos: los 4 tamaños de apuesta estándar",
      "body": "En la práctica, los jugadores casi siempre apuestan una fracción conocida del bote. Si memorizas esta tabla de 4 escalones, sabrás las Pot Odds en un segundo sin dividir:<br>• Rival apuesta <strong>25% del bote</strong> (ej. 3bb en 12bb) -> necesitas <strong>~17%</strong> de Equity.<br>• Rival apuesta <strong>33% del bote</strong> (ej. 4bb en 12bb) -> necesitas <strong>20%</strong> de Equity.<br>• Rival apuesta <strong>50% del bote</strong> (ej. 6bb en 12bb) -> necesitas <strong>25%</strong> · Apuesta <strong>100% del bote</strong> -> necesitas <strong>33%</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "Apuesta 33% del Bote",
            "text": "Pagas 1 para un bote final de 5 -> Pot Odds exactas = 20%."
          },
          {
            "label": "Apuesta 50% del Bote",
            "text": "Pagas 1 para un bote final de 4 -> Pot Odds exactas = 25%."
          },
          {
            "label": "Apuesta 100% del Bote",
            "text": "Pagas 1 para un bote final de 3 -> Pot Odds exactas = 33.3%."
          }
        ]
      }
    },
    {
      "title": "5.3 · Patrón visual de la barra del bote",
      "body": "Visualiza siempre el bote final como una tarta completa donde tu ficha de Call es solo una porción:<br>• Cuando el rival apuesta <strong>medio bote</strong> (por ejemplo, <strong>5bb</strong> sobre un bote de <strong>10bb</strong>), antes de tu turno ya hay 15bb en la mesa y al añadir tus 5bb habrá <strong>20bb</strong>.<br>• Tus 5bb representan exactamente <strong>una cuarta parte (25%)</strong> de esas 20bb finales: si ganas más de 1 de cada 4 veces, sales ganando.",
      "visual": "pot-odds-bar"
    }
  ],
  "5.4": [
    {
      "title": "5.4 · El error clásico #1: olvidar sumar TU propio Call al denominador",
      "body": "Casi todos los principiantes cometen este fallo la primera semana al calcular Pot Odds:<br>• Ven un bote de <strong>10bb</strong> y una apuesta rival de <strong>5bb</strong>, suman 10 + 5 = 15 y dividen 5 ÷ 15 = 33% (¡incorrecto!), o peor aún, dividen 5 ÷ 10 = 50% (¡doblemente incorrecto!).<br>• Olvidan que cuando igualas, tus <strong>5bb también entran al bote que vas a ganar</strong>: el denominador correcto es siempre 10 + 5 + <strong>5</strong> = <strong>20bb</strong> (5 ÷ 20 = <strong>25%</strong>).",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FÓRMULA MAL HECHA",
        "leftText": "Dividir 5bb ÷ 10bb (50%) o 5bb ÷ 15bb (33%) olvidando incluir tu propio pago en el bote final.",
        "rightLabel": "✅ FÓRMULA CORRECTA",
        "rightText": "Sumar siempre las tres partes: 5bb ÷ (10bb bote + 5bb rival + 5bb tuyas) = 5 ÷ 20 = 25%."
      }
    },
    {
      "title": "5.4 · Hábito corrector: «Pago X para un total de Y»",
      "body": "Elimina para siempre el error del denominador formulando la frase siempre así en tu cabeza:<br>• Si el bote era <strong>8bb</strong> y el rival apuesta <strong>4bb</strong>, di: «Hay 8 + 4 = 12bb sobre el tapete; con mis 4bb el bote final será <strong>16bb</strong>. Pago <strong>4 para 16</strong> -> 1/4 = <strong>25%</strong>».<br>• Luego conecta con la Unidad 4: si estás en el Turn con escalera abierta (8 Outs × 2 = <strong>16%</strong>), ves al instante que 16% < 25% y ahorras 4bb foldeando sin dudar.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Lo que ya hay",
            "text": "Suma el bote previo más la apuesta recién hecha (8 + 4 = 12bb)."
          },
          {
            "label": "2. Añade tu ficha",
            "text": "Suma tu Call encima para hallar el Bote Final (12 + 4 = 16bb)."
          },
          {
            "label": "3. Simplifica fracción",
            "text": "4 / 16 se simplifica a 1 / 4 = 25% de Pot Odds."
          }
        ]
      }
    }
  ],
  "5.5": [
    {
      "title": "5.5 · Checklist rápido antes de la prueba de Pot Odds",
      "body": "Integra las Unidades 4 y 5 en una sola secuencia antes de empezar los problemas prácticos:<br>• <strong>Pot Odds = Pago ÷ (Bote + Apuesta + Pago)</strong>.<br>• <strong>Atajos rápidos:</strong> 25% pot -> 16.7% · 33% pot -> 20% · 50% pot -> 25% · 75% pot -> 30% · 100% pot -> 33.3%.<br>• <strong>Veredicto:</strong> <strong>Equity ≥ Pot Odds -> CALL</strong> | <strong>Equity < Pot Odds -> FOLD</strong>.",
      "visual": "pot-odds-bar"
    },
    {
      "title": "5.5 · Claves para resolver los ejercicios combinados de Outs + Pot Odds",
      "body": "Algunos ejercicios te darán directamente tu Equity y otros te darán tus cartas para que cuentes primero los Outs:<br>• Lee con atención si el bote indicado en el enunciado es el <strong>bote antes de la apuesta del rival</strong>: si dice «Bote 10bb, rival apuesta 5bb», el bote total final con tu pago será <strong>20bb</strong>.<br>• Verifica la calle antes de calcular tu Equity (Flop = ×4 cuando vas hasta el final; Turn = ×2).",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧮 PASO A: TU EQUITY",
        "leftText": "Cuenta tus Outs limpios y multiplica según la calle (ej. 9 Outs en Turn = 18%).",
        "rightLabel": "⚖️ PASO B: EL PRECIO",
        "rightText": "Calcula Pago / Bote Final y acepta el Call solo cuando tu Equity supere ese porcentaje."
      }
    }
  ],
  "6.1": [
    {
      "title": "6.1 · ¿Qué es hacer Limp y por qué está prohibido al abrir?",
      "body": "Cuando la mano llega a ti en Preflop sin que nadie haya subido antes, pagar simplemente <strong>1bb</strong> (igualar la Ciega Grande) se llama hacer <strong>Open-Limp</strong>. Es el hábito más perdedor entre principiantes por tres razones directas:<br>• <strong>1. Nunca ganas el bote al instante:</strong> la Ciega Grande siempre tiene derecho a ver el Flop gratis.<br>• <strong>2. Invitas a media mesa barato:</strong> en un bote de 4 o 5 jugadores tu pareja alta pierde muchísimo valor.<br>• <strong>3. Entras sin iniciativa:</strong> si tu mano merece jugarse, entra siempre con un <strong>Open Raise</strong> (subida de apertura) a <strong>2.5bb o 3bb</strong>; si no lo merece, haz <strong>Fold</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ OPEN-LIMP (PAGAR 1bb)",
        "leftText": "Cero presión sobre las ciegas, botes con muchos rivales y cero iniciativa en el Flop.",
        "rightLabel": "✅ OPEN RAISE (2.5bb – 3bb)",
        "rightText": "Puedes llevarte las ciegas ya mismo, aíslas a un rival y tomas el mando de la mano."
      }
    },
    {
      "title": "6.1 · Qué hacer cuando alguien ya subió antes: Fold, Call, 3-Bet y BB",
      "body": "Si un rival ya abrió con un Open Raise (esa subida cuenta como la «2.ª apuesta», tras la ciega obligatoria que fue la 1.ª), volver a subir por encima de él se llama hacer <strong>3-Bet</strong>.<br>• <strong>Con manos premium (AA, KK, QQ, AK):</strong> no te limites a igualar; haz <strong>3-Bet</strong> a unas <strong>3 veces</strong> su apuesta si estás En Posición (ej. de 3bb a 9bb), o unas <strong>4 veces</strong> si estás Fuera de Posición (a ~11bb–12bb).<br>• <strong>En la Ciega Grande (BB):</strong> como ya tienes <strong>1bb</strong> invertida en la mesa, igualar una subida a 2.5bb solo te cuesta <strong>1.5bb adicionales</strong>, por lo que puedes defender haciendo Call con más manos jugables.",
      "visual": "actions-flow"
    }
  ],
  "6.2": [
    {
      "title": "6.2 · Caso práctico #1: Abrir o castigar a un Limper (Iso-Raise)",
      "body": "Escenario A: todos hacen Fold hasta ti en el <strong>Cutoff (CO)</strong> y tienes <strong>A♠ J♦</strong>. Nunca pagues 1bb: abres con un <strong>Open Raise a 2.5bb o 3bb</strong>.<br>• Escenario B: antes de ti, un jugador recreacional en MP hizo <strong>Limp (pagó 1bb)</strong> y tú recibes <strong>K♥ Q♥</strong> en el <strong>BTN</strong>. Si tú también pagas 1bb, jugarán 4 personas.<br>• Regla de aislamiento (<strong>Iso-Raise</strong>): toma tu subida base de <strong>3bb y suma +1bb por cada limper</strong> -> subes a <strong>4bb</strong> para quedarte a solas En Posición contra el jugador débil.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Mano limpia (0 rivales)",
            "text": "Abre tus manos buenas con Open Raise estándar a 2.5bb–3bb."
          },
          {
            "label": "2. Hay 1 Limper previo",
            "text": "Castiga con Iso-Raise: 3bb base + 1bb por el limper = sube a 4bb."
          },
          {
            "label": "3. Mano basura (ej. J4o)",
            "text": "Ni Limp ni subida: haz Fold gratis y espera mejores cartas."
          }
        ]
      }
    },
    {
      "title": "6.2 · Caso práctico #2: 3-Bet con QQ y defensa económica en BB",
      "body": "Un rival en <strong>CO</strong> abre a <strong>2.5bb</strong>. Veamos cómo cambia tu respuesta según tus cartas y tu asiento:<br>• Si estás en el <strong>BTN</strong> con <strong>Q♠ Q♣</strong>: no hagas solo Call dejando que SB y BB entren barato; haz <strong>3-Bet a 7.5bb</strong> (3× su apertura) para construir un bote grande con una mano muy superior.<br>• Si estás en la <strong>BB</strong> con <strong>T♦ 9♦</strong> (y BTN/SB se retiraron): el bote ya tiene 1.5bb (ciegas) + 2.5bb (CO) = 4bb, y a ti solo te cuesta <strong>1.5bb</strong> cerrar la acción (1.5 ÷ 5.5 ≈ 27% de Pot Odds): es un <strong>Call</strong> claro para ver el Flop.",
      "visual": {
        "kind": "spotlight",
        "badge": "DEFENSA DE BB CON CONECTOR SUITED",
        "cards": [
          "Td",
          "9d"
        ],
        "board": [
          "Qd",
          "8c",
          "3d"
        ],
        "note": "Pagando solo 1.5bb extra en BB cierras la acción con T9s y conectas proyectos fuertes."
      }
    }
  ],
  "6.3": [
    {
      "title": "6.3 · Árbol de decisión Preflop en 3 segundos",
      "body": "Cada vez que mires tus cartas Preflop, sigue este orden mental inmediato:<br>• <strong>1. ¿Nadie entró antes que yo?</strong> Prohibido pagar 1bb: solo existen dos botones en tu pantalla, <strong>Open Raise (2.5–3bb)</strong> o <strong>Fold</strong>.<br>• <strong>2. ¿Alguien hizo Limp?</strong> Con manos fuertes, sube a <strong>3bb + 1bb por limper</strong>.<br>• <strong>3. ¿Alguien ya hizo Open Raise?</strong> Si tu mano domina su rango (AA, KK, QQ, AK), haz <strong>3-Bet</strong>; si es una buena mano suited/pareja en posición o en BB, considera <strong>Call</strong>; si es débil o dominada (ej. K7o, A4o), haz <strong>Fold</strong>.",
      "visual": "table-6max"
    },
    {
      "title": "6.3 · Tamaños estándar que debes automatizar",
      "body": "Usar siempre el mismo tamaño estándar evita dar pistas a los rivales sobre si llevas AA o una mano normal:<br>• <strong>Open Raise:</strong> usa siempre <strong>2.5bb o 3bb</strong> (no subas 6bb con AA y 2bb con 98s, porque te leerán al instante).<br>• <strong>3-Bet En Posición (IP):</strong> multiplica por <strong>~3x</strong> la subida rival (ej. contra 3bb -> 9bb).<br>• <strong>3-Bet Fuera de Posición (OOP, desde SB o BB):</strong> multiplica por <strong>~4x</strong> (ej. contra 2.5bb -> 10bb; contra 3bb -> 11–12bb) para dificultar que el rival te pague teniendo posición.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "Open Raise uniforme",
            "text": "2.5bb a 3bb siempre igual, sin cambiar tamaño según la fuerza de tu mano."
          },
          {
            "label": "3-Bet En Posición (IP)",
            "text": "Aproximadamente 3× la subida inicial (ej. rival abre 2.5bb -> 7.5bb)."
          },
          {
            "label": "3-Bet Fuera de Posición",
            "text": "Aproximadamente 4× la subida inicial (ej. rival abre 2.5bb -> 10bb)."
          }
        ]
      }
    }
  ],
  "6.4": [
    {
      "title": "6.4 · Errores clásicos: «limpear para ver si sale algo barato» y «slowplay» con AA",
      "body": "Dos tentaciones arruinan el Preflop de quien empieza:<br>• <strong>«Pago 1bb por curiosidad a ver qué sale en el Flop»:</strong> esa ciega repetida diez veces cada media hora desangra tu stack en manos donde, incluso cuando ligas pareja baja, no sabes si vas ganando contra 4 rivales.<br>• <strong>Solo igualar (hacer «trampa» / slowplay) con AA o KK:</strong> al no hacer 3-Bet, permites que entren tres jugadores con cartas como 75s o 64o en un bote minúsculo y te rompan los Ases con dobles parejas inesperadas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ PASIVIDAD PREFLOP",
        "leftText": "Limpear manos mediocres por curiosidad o esconder AA/KK pagando suave en un bote pequeño y multitudinario.",
        "rightLabel": "✅ INICIATIVA DIRECTA",
        "rightText": "Entrar siempre subiendo o foldeando, y hacer 3-Bet con tus manos premium para cobrar valor desde Preflop."
      }
    },
    {
      "title": "6.4 · Hábito corrector: borra el botón de Call cuando nadie ha subido",
      "body": "Adopta la regla profesional «<strong>Raise or Fold</strong>» (Subir o Retirarse) cada vez que seas el primero en entrar al bote:<br>• Si dudas entre hacer Limp o subir con una mano dudosa como <strong>Q7o</strong> o <strong>J5s</strong> en posiciones medias, esa duda ya es la respuesta: la mano es un <strong>Fold</strong>.<br>• Reserva el botón de <strong>Call Preflop</strong> únicamente para dos situaciones: cuando un rival ya abrió y estás <strong>En Posición</strong> con buena mano jugable (ej. pareja 77 o QJs en BTN), o cuando defiendes tu descuento en la <strong>Ciega Grande (BB)</strong>.",
      "visual": "actions-flow"
    }
  ],
  "6.5": [
    {
      "title": "6.5 · Checklist Preflop antes de la prueba práctica",
      "body": "Verifica estos cuatro principios antes de pasar a la arena práctica de la Unidad 6:<br>• <strong>Cero Open-Limp:</strong> si nadie abrió, tu decisión es exclusivamente <strong>Open Raise (2.5–3bb)</strong> o <strong>Fold</strong>.<br>• <strong>Contra Limpers:</strong> aísla tus manos buenas subiendo a <strong>3bb + 1bb por cada limper</strong>.<br>• <strong>Manos Premium (AA, KK, QQ, AK) ante subida:</strong> haz <strong>3-Bet</strong> (~3× IP / ~4× OOP).<br>• <strong>Ciega Grande (BB):</strong> aprovecha tu 1bb ya invertida para defender manos jugables contra aperturas pequeñas.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿Mano sin abrir?",
            "text": "Open Raise a 2.5–3bb con buenas cartas o Fold directo."
          },
          {
            "label": "2. ¿Rival abrió antes?",
            "text": "3-Bet con tus mejores manos; Call selectivo IP o en BB; Fold dominadas."
          },
          {
            "label": "3. ¿Tamaño coherente?",
            "text": "Mantén tamaños fijos para no delatar la fuerza de tus cartas."
          }
        ]
      }
    },
    {
      "title": "6.5 · Claves para acertar los ejercicios de decisiones Preflop",
      "body": "En los spots prácticos de esta unidad revisa siempre tres datos del enunciado antes de elegir:<br>• <strong>1.º ¿Hubo subida previa o solo ciegas/limps?</strong> Si nadie subió, descarta de inmediato cualquier opción de «Limp / Call 1bb».<br>• <strong>2.º ¿Qué posición ocupas y qué calidad tiene tu Kicker?</strong> Manos dominadas fuera de posición (como K8o o A5o ante una subida de UTG) son Folds claros; parejas altas y AK ante una apertura piden <strong>3-Bet</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ OPCIÓN TRAMPA",
        "leftText": "«Hacer Call de 1bb para ver un Flop barato» o «Solo igualar con AA para tender una trampa».",
        "rightLabel": "✅ OPCIÓN GANADORA",
        "rightText": "Open Raise para tomar la iniciativa, 3-Bet por valor con premiums y Fold limpio con manos dominadas."
      }
    }
  ],
  "7.1": [
    {
      "title": "7.1 · Textura del Flop: ¿qué es un Board Seco vs un Board Mojado?",
      "body": "Cuando caen las 3 cartas del Flop, su «textura» te dice cuántos proyectos peligrosos pueden existir en manos de tu rival:<br>• <strong>Board Seco (Dry):</strong> cartas desconectadas en número y de 3 palos distintos (<em>rainbow</em> / arcoíris), como <strong>K♠ 7♦ 2♣</strong> o <strong>A♦ 8♣ 3♠</strong>. No hay proyectos de color ni escaleras posibles: las parejas hechas mandan.<br>• <strong>Board Mojado o Coordinado (Wet):</strong> cartas muy juntas y con 2 o 3 del mismo palo, como <strong>J♥ T♥ 8♠</strong> o <strong>9♠ 8♠ 6♦</strong>. Abundan proyectos de escalera, color y dobles parejas.",
      "visual": {
        "kind": "spotlight",
        "badge": "EJEMPLO DE FLOP SECO (RAINBOW)",
        "cards": [
          "Ac",
          "Qd"
        ],
        "board": [
          "Ks",
          "7d",
          "2c"
        ],
        "note": "K♠ 7♦ 2♣ tiene 3 palos distintos y números separados: cero proyectos de color o escalera."
      }
    },
    {
      "title": "7.1 · La C-Bet (Apuesta de Continuación) y las 2 razones para apostar",
      "body": "Si tú fuiste quien subió en Preflop y vuelves a apostar al salir el Flop, estás haciendo una <strong>C-Bet (Apuesta de Continuación)</strong>, continuando la historia de fuerza que empezaste.<br>• Pero nunca apuestes por inercia; en todo el póker solo existen <strong>dos motivos válidos para apostar</strong>:<br>• <strong>1. Apostar por Valor:</strong> tienes una mano fuerte y quieres que te <strong>paguen manos peores</strong> (ej. tienes KQ en K-7-2 y te paga K9 o 88). <strong>2. Apostar de Farol (Bluff):</strong> no ligaste, pero quieres que <strong>se retiren manos mejores</strong> (o negarles ver cartas gratis).",
      "visual": {
        "kind": "compare",
        "leftLabel": "💎 APUESTA POR VALOR",
        "leftText": "Objetivo: que el rival haga CALL con parejas o proyectos peores que tu jugada actual.",
        "rightLabel": "🎭 APUESTA DE FAROL",
        "rightText": "Objetivo: que el rival haga FOLD de una mano mejor (ej. tirar a 66 o A9 en un Flop K-7-2)."
      }
    }
  ],
  "7.2": [
    {
      "title": "7.2 · Caso práctico #1: C-Bet pequeña en un Flop Seco favorable",
      "body": "Abres Preflop desde el <strong>BTN</strong> con <strong>A♣ Q♦</strong> y solo la <strong>BB</strong> iguala. Sale el Flop seco <strong>K♠ 7♦ 2♣</strong> y la BB hace <strong>Check</strong>.<br>• Aunque tú no ligaste pareja, tu rival en la BB tampoco habrá conectado la mayoría de las veces (con 98s, JTs, 65s o A4o no tiene ni pareja ni proyectos en K-7-2), mientras que tú sí representas todos los AK, KQ, AA y KK.<br>• Aquí una <strong>C-Bet pequeña (~33% del bote, ej. 2bb en bote de 6bb)</strong> como farol funciona de maravilla: arriesgas muy poco y el rival se retira a menudo.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Lee la textura",
            "text": "K♠ 7♦ 2♣ es seco: la BB falla el Flop la gran mayoría de las veces."
          },
          {
            "label": "2. Define tu motivo",
            "text": "Farol con dos cartas altas (A y Q): tirar a manos como 55, A9 o JTs."
          },
          {
            "label": "3. Elige tamaño pequeño",
            "text": "~33% del bote basta en boards secos; no hace falta arriesgar más."
          }
        ]
      }
    },
    {
      "title": "7.2 · Caso práctico #2: Prudencia o apuesta grande en un Flop Mojado",
      "body": "Ahora veamos dos manos distintas en el Flop muy mojado <strong>J♥ T♥ 8♠</strong> tras abrir tú y pagar la BB:<br>• <strong>Si tienes A♠ J♣ (Pareja Máxima / Top Pair):</strong> hay decenas de proyectos (corazones, Q9, 97, KQ). No pases ni apuestes diminuto regalando Pot Odds baratas: haz una <strong>C-Bet grande (~66% a 75% del bote) por Valor y protección</strong> para cobrar caro a todos esos proyectos.<br>• <strong>Si tienes A♣ 4♦ (aire total sin corazones):</strong> en J♥ T♥ 8♠ el rival conectó algo casi siempre; no tires fichas faroleando a ciegas -> haz <strong>Check</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "FLOP MOJADO · COBRA CARO POR VALOR",
        "cards": [
          "As",
          "Jc"
        ],
        "board": [
          "Jh",
          "Th",
          "8s"
        ],
        "note": "En J♥ T♥ 8♠ tu Top Pair apuesta grande (~66–75% bote) para cobrar caro a proyectos de color y escalera."
      }
    }
  ],
  "7.3": [
    {
      "title": "7.3 · Test de 3 segundos para clasificar cualquier Flop",
      "body": "Apenas el crupier gire las 3 cartas del Flop, hazte dos preguntas instantáneas para etiquetar el tablero:<br>• <strong>1. ¿Los palos son Arcoíris (3 distintos), Bicolor (2 iguales) o Monocolor (3 iguales)?</strong> Dos o tres cartas del mismo palo mojan el board al instante.<br>• <strong>2. ¿Qué distancia hay entre los números?</strong> Si hay huecos de 4 o más puestos (A-8-2, Q-6-2), es <strong>Seco</strong>. Si caben dentro de una ventana de 5 números (J-T-8, 9-7-6, 8-6-5), es <strong>Mojado</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🏜️ BOARD SECO (EJ. A♦ 8♣ 3♠)",
        "leftText": "Arcoíris y cartas lejanas. Pocos proyectos -> C-Bet frecuente y de tamaño pequeño (~33% bote).",
        "rightLabel": "🌊 BOARD MOJADO (EJ. T♠ 9♠ 7♦)",
        "rightText": "Bicolor y cartas pegadas. Muchos proyectos -> C-Bet más selectiva y de tamaño mayor (~66–75% bote)."
      }
    },
    {
      "title": "7.3 · Cuándo ahorrar la C-Bet: botes con varios rivales y manos medias",
      "body": "Ser el agresor Preflop no te obliga a hacer C-Bet el 100% de las veces. Ahorra fichas pasando (<strong>Check</strong>) en dos situaciones muy claras:<br>• <strong>Botes Multiway (3 o más jugadores viendo el Flop):</strong> la probabilidad de que al menos uno haya ligado es altísima; no hagas C-Bet de farol sin proyecto contra dos o tres rivales.<br>• <strong>Manos de valor medio (ej. 88 en un Flop K♠ 6♦ 2♣):</strong> si apuestas, las manos peores (A5, QJ) se retiran y las mejores (KQ, KJ) te pagan. ¡Si no consigues ni Valor ni Farol útil, haz <strong>Check</strong> para llegar barato al Showdown!",
      "visual": "actions-flow"
    }
  ],
  "7.4": [
    {
      "title": "7.4 · Errores clásicos: apostar «para ver dónde estoy» y C-Bet automática",
      "body": "Dos frases delatan a un principiante perdiendo fichas en el Flop:<br>• <strong>«Apuesto para obtener información y ver dónde estoy»:</strong> apostar con una mano mediocre sin lograr que te pague nada peor ni tirar nada mejor solo engorda el bote cuando vas perdiendo.<br>• <strong>Hacer C-Bet el 100% de las veces al mismo tamaño:</strong> farolear automáticamente en un Flop <strong>8♥ 7♥ 6♣</strong> contra dos rivales que defendieron las ciegas es regalar fichas contra dobles parejas, escaleras y proyectos gigantes.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ APUESTA SIN PROPÓSITO",
        "leftText": "Apostar con 99 en Flop A-K-4 «para saber si tiene el As» o farolear en 9♥ 8♥ 7♣ contra 3 jugadores.",
        "rightLabel": "✅ PROPÓSITO DEFINIDO",
        "rightText": "Preguntar antes de apostar: «¿Me paga algo peor (Valor) o se retira algo mejor (Farol)?». Si es no, Check."
      }
    },
    {
      "title": "7.4 · Hábito corrector: el protocolo «Rivales -> Textura -> Motivo»",
      "body": "Antes de lanzar una C-Bet al centro, pasa por este filtro rápido de tres preguntas:<br>• <strong>1. ¿Cuántos rivales hay?</strong> Uno a uno (<em>Heads-Up</em>) puedes presionar; contra 2+ rivales juega directo con manos fuertes o buenos proyectos.<br>• <strong>2. ¿Seco o Mojado?</strong> Seco y alto favorece apuestas pequeñas (~33%); mojado exige mano real o buen proyecto y apuestas grandes (~66%+).<br>• <strong>3. ¿Valor o Farol?</strong> Nombra al menos una mano peor que te pagará o una mejor que foldeará.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Cuenta los rivales",
            "text": "1 rival = margen para C-Bet de farol · 2+ rivales = exige mano o proyecto."
          },
          {
            "label": "2. Clasifica el Flop",
            "text": "Seco -> apuesta pequeña (33%) · Mojado -> selectivo y apuesta grande (66%+)."
          },
          {
            "label": "3. Valida el motivo",
            "text": "Valor o Farol claro; las parejas intermedias prefieren Check y control."
          }
        ]
      }
    }
  ],
  "7.5": [
    {
      "title": "7.5 · Síntesis rápida antes de la prueba de Lectura del Flop y C-Bet",
      "body": "Repasa los conceptos esenciales de la Unidad 7 antes de empezar los ejercicios:<br>• <strong>Flop Seco:</strong> sin colores ni escaleras cercanas (ej. K♠ 7♦ 2♣) -> ideal para C-Bets pequeñas (~33% bote) en botes contra un solo rival.<br>• <strong>Flop Mojado:</strong> bicolor/monocolor y conectado (ej. J♥ T♥ 8♠) -> cobra caro (~66–75% bote) con tus manos fuertes para negar buenas Pot Odds a los proyectos, y pasa tus manos sin nada.<br>• <strong>Solo 2 motivos para apostar:</strong> <strong>Valor</strong> (paga peor) o <strong>Farol</strong> (foldea mejor).",
      "visual": "streets-flow"
    },
    {
      "title": "7.5 · Claves para acertar las preguntas prácticas de Flop",
      "body": "Al analizar cada spot práctico de la Unidad 7:<br>• Si tienes una <strong>pareja media</strong> bajo una carta alta (como <strong>99</strong> o <strong>TT</strong> en un Flop con un As o un Rey), recuerda que tiene valor de showdown pero no soporta subidas: la jugada limpia suele ser <strong>Check</strong>.<br>• Si tienes <strong>Top Pair fuerte</strong> en un tablero cargado de proyectos, elige apostar a buen tamaño por Valor para hacer pagar fuera de precio a los proyectos rivales.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🛡️ MANO MEDIA (CONTROL)",
        "leftText": "Pareja intermedia bajo cartas altas -> Check para mantener el bote pequeño y llegar barato al final.",
        "rightLabel": "⚔️ TOP PAIR EN BOARD MOJADO",
        "rightText": "Apuesta firme por Valor (66%–75% bote) para cobrar a proyectos de color y escalera."
      }
    }
  ],
  "8.1": [
    {
      "title": "8.1 · ¿Qué significa +EV (Valor Esperado) y por qué importa más que ganar hoy?",
      "body": "El <strong>EV (Expected Value / Valor Esperado)</strong> es el resultado promedio que obtendrías si pudieras repetir exactamente la misma decisión mil veces.<br>• Una jugada <strong>+EV</strong> gana fichas a largo plazo; una jugada <strong>-EV</strong> pierde fichas a largo plazo.<br>• Si vas All-in Preflop con <strong>A♠ A♥</strong> contra <strong>K♠ K♥</strong> (tienes ~82% de ganar) y cae un Rey en el River, perdiste ese bote hoy por mala suerte (<em>varianza</em>), pero tu decisión fue <strong>100% +EV y perfecta</strong>. Un buen jugador juzga la calidad de su decisión, nunca el capricho de la última carta.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ PENSAR POR EL RESULTADO",
        "leftText": "«Pagué mal fuera de precio, pero salió mi carta en el River: ¡jugué genial!» (Jugada -EV con suerte).",
        "rightLabel": "✅ PENSAR EN +EV",
        "rightText": "«Metí mis fichas con ventaja matemática clara; aunque hoy perdí el bote, a largo plazo gano siempre»."
      }
    },
    {
      "title": "8.1 · Pensar en Rangos y entender las Implied Odds (Odds Implícitas)",
      "body": "En las películas intentan adivinar una mano exacta («¡Sé que tienes A♠ K♠!»); en el póker real pensamos en <strong>Rangos</strong>: el conjunto completo de manos con las que ese rival habría jugado así.<br>• Además, cuando los stacks son profundos (<strong>100bb o más</strong>), entran en juego las <strong>Implied Odds (Odds Implícitas)</strong>: las fichas <em>extra</em> que ganarás en calles futuras si completas una mano muy fuerte y bien disimulada.<br>• Gracias a las Implied Odds, a veces puedes pagar un poco más del precio directo si, al ligar, le vas a ganar una gran apuesta extra al rival.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. +EV (Largo Plazo)",
            "text": "Toma decisiones con ventaja matemática sin enfadarte por la suerte de 1 mano."
          },
          {
            "label": "2. Rango, no 1 mano",
            "text": "Asigna al rival una lista de manos posibles según su posición y apuestas."
          },
          {
            "label": "3. Implied Odds",
            "text": "Fichas futuras extra que cobrarás en Turn/River al ligar una jugada oculta."
          }
        ]
      }
    }
  ],
  "8.2": [
    {
      "title": "8.2 · Caso práctico #1: «Set Mining» con 55 gracias a las Implied Odds",
      "body": "Ambos tenéis <strong>100bb</strong>. Un rival sólido abre desde <strong>UTG</strong> a <strong>3bb</strong> y tú tienes <strong>5♠ 5♦</strong> en el <strong>BTN</strong>. Sabes que ligar un Trío en el Flop con tu pareja en mano (un <strong>Set</strong>) ocurre solo ~<strong>12%</strong> de las veces (1 de cada 8.5 veces).<br>• Con el bote pequeño actual, ese 12% parecería poco... ¡pero mira sus 97bb restantes! Su rango de UTG está lleno de AA, KK, QQ y AK.<br>• Si sale un Flop como <strong>A♦ 9♣ 5♥</strong>, tu trío de cincos es casi invisible y a menudo le ganarás 40bb o las 100bb enteras. Pagar 3bb buscando ganar 50bb+ cuando ligas es puro <strong>+EV por Implied Odds</strong> (regla práctica: que queden al menos ~15–20 veces lo que pagas en los stacks).",
      "visual": {
        "kind": "spotlight",
        "badge": "IMPLIED ODDS · SET OCULTO CON 55",
        "cards": [
          "5s",
          "5d"
        ],
        "board": [
          "Ad",
          "9c",
          "5h"
        ],
        "note": "Pagaste 3bb con stacks de 100bb: cuando cae el 5♥, AA o AK del rival te pagarán un bote enorme."
      }
    },
    {
      "title": "8.2 · Caso práctico #2: Reducir el Rango del rival calle a calle",
      "body": "Así razona un jugador por <strong>Rangos</strong> en vez de adivinar: un rival disciplinado abre en <strong>UTG</strong> -> su rango inicial es estrecho (parejas 66–AA, AK–ATs, KQs).<br>• Sale el Flop <strong>A♠ K♦ 7♣</strong> y él apuesta fuerte -> descartas casi todas sus parejas bajas (66, 88 pasarían a menudo); su rango se concentra en Ases fuertes (AK, AQ, AJ), tríos (AA, KK, 77) y algún proyecto como QJs.<br>• Si tú tienes <strong>K♥ T♥</strong> (segunda pareja con Kicker mediocre), frente a <em>todo ese rango</em> vas muy por detrás: foldeas con calma sin necesitar «verle la cara».",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rango Preflop (UTG)",
            "text": "Rango estrecho de manos altas: 66–AA, AK–ATs, KQs."
          },
          {
            "label": "2. Filtro del Flop A-K-7",
            "text": "Al apostar fuerte en A-K-7, su rango pesa mucho hacia Ax fuertes y dobles/sets."
          },
          {
            "label": "3. Decisión contra Rango",
            "text": "Tu K♥ T♥ pierde contra casi todo ese rango -> Fold disciplinado."
          }
        ]
      }
    }
  ],
  "8.3": [
    {
      "title": "8.3 · En 3 segundos: ¿tengo buenas Implied Odds o NO?",
      "body": "Las Implied Odds no son una excusa mágica para pagar cualquier apuesta con cualquier proyecto. Solo existen de verdad si se cumplen <strong>tres condiciones a la vez</strong>:<br>• <strong>1. Stacks profundos detrás:</strong> quedan muchas bb por apostar (si al rival le quedan solo 8bb detrás, ¡no hay nada extra que ganarle!).<br>• <strong>2. Tu jugada final quedará oculta:</strong> un Set con <strong>44</strong> en mesa K-9-4 es invisible; en cambio, cuando cae la 4.ª pica en la mesa, ¡todo el mundo ve el peligro de Color y dejan de pagarte!<br>• <strong>3. Tu jugada será casi invencible (cerca de las Nuts)</strong> y el rival parece tener mano fuerte que querrá pagar.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ CERO IMPLIED ODDS",
        "leftText": "Rival con stack corto (15bb) o buscar la 4.ª carta de un palo en la mesa (el rival se asustará y no pagará).",
        "rightLabel": "✅ ALTAS IMPLIED ODDS",
        "rightText": "Stacks de 100bb+, posición favorable y jugada muy oculta (como un Set con pareja pequeña)."
      }
    },
    {
      "title": "8.3 · El peligro opuesto: Reverse Implied Odds (Odds Implícitas Inversas)",
      "body": "Existe la cara opuesta de la moneda, llamada <strong>Reverse Implied Odds</strong>: cuando ligar la carta que buscabas te hace <strong>perder un bote gigante</strong> porque completas la segunda mejor mano.<br>• Ejemplo clásico: pagas con <strong>6♥ 5♥</strong> buscando color y cuando cae el tercer corazón pierdes 80bb contra el rival que tenía <strong>A♥ J♥</strong> (color mayor).<br>• O pagas con <strong>K7o</strong> buscando un Rey contra una subida de UTG, sale el Rey y pierdes tres apuestas contra <strong>AK</strong> o <strong>KQ</strong>.",
      "visual": "kicker-demo"
    }
  ],
  "8.4": [
    {
      "title": "8.4 · Errores clásicos: el Tilt tras perder con la mejor mano y adivinar 1 carta",
      "body": "Al cerrar el ciclo de Cero Absoluto, protégete de dos trampas mentales muy caras:<br>• <strong>Entrar en Tilt (enfado emocional) tras un «Bad Beat»:</strong> enfadarte y empezar a jugar manos basura porque perdiste con KK contra A5 que ligó un As. Ese enfado convierte a un ganador en perdedor en diez minutos.<br>• <strong>Decir «Lo pongo exactamente en AK»:</strong> encapricharte con una sola mano imaginaria te hace ignorar todas las parejas (AA, KK, QQ, 99) que también están dentro del rango real del rival.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ MENTALIDAD FRÁGIL",
        "leftText": "Cambiar tu estrategia tras mala suerte (Tilt) o justificar un mal Call inventando «tenía buenas Implied Odds» con 20bb.",
        "rightLabel": "✅ MENTALIDAD PROFESIONAL",
        "rightText": "Celebrar cada decisión +EV sin importar el River, pensar en rangos completos y verificar stacks antes de pagar."
      }
    },
    {
      "title": "8.4 · Hábito corrector: revisión post-mano enfocada 100% en la decisión",
      "body": "Cuando termine un bote grande —hayas ganado o perdido—, hazte siempre una única pregunta:<br>• <strong>«Con la información disponible antes de salir la última carta, ¿mi acción ganaba dinero contra el rango completo de mi rival?»</strong><br>• Si la respuesta es sí, anótala como una victoria mental aunque las fichas hayan ido al otro lado de la mesa. Esa calma matemática es la base de todo lo que aprenderás a partir del Nivel Básico.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ignora el River",
            "text": "La carta final no cambia si tu decisión previa fue buena o mala."
          },
          {
            "label": "2. Revisa el Rango",
            "text": "Comprueba qué manos tenía el rival en esa línea según su posición."
          },
          {
            "label": "3. Evalúa el EV",
            "text": "Si tenías Equity + Implied Odds suficientes, repite la jugada siempre."
          }
        ]
      }
    }
  ],
  "8.5": [
    {
      "title": "8.5 · Síntesis final del bloque Cero Absoluto (Unidad 8)",
      "body": "¡Has completado toda la base desde cero! Repasa las tres ideas maestras de la Unidad 8 antes de la prueba:<br>• <strong>+EV:</strong> una decisión rentable en promedio a largo plazo; nunca confundas buena decisión con ganar una mano suelta.<br>• <strong>Rangos:</strong> conjunto de manos posibles de un jugador, que empieza ancho o estrecho según su posición Preflop y se filtra en cada calle.<br>• <strong>Implied Odds:</strong> ganancias futuras que justifican pagar por proyectos ocultos <strong>solo si hay stacks profundos</strong> detrás.",
      "visual": "pot-odds-bar"
    },
    {
      "title": "8.5 · Claves para superar la prueba práctica de Mentalidad Base",
      "body": "Fíjate bien en estos detalles de los ejercicios de la Unidad 8:<br>• Si un ejercicio muestra que perdiste un All-in donde entraste con <strong>75% o 80% de Equity</strong>, la evaluación correcta de tu jugada es siempre <strong>+EV (correcta, no cambies nada)</strong>.<br>• Si te preguntan si puedes pagar fuera de Pot Odds directas «por Implied Odds» contra un rival al que le quedan <strong>pocas ciegas (stack corto)</strong>, la respuesta es <strong>NO (Fold)</strong> porque no queda dinero detrás para compensar.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 STACK CORTO (EJ. 15bb)",
        "leftText": "Sin fichas detrás no existen Implied Odds: manda únicamente el cálculo estricto de Pot Odds.",
        "rightLabel": "🏔️ STACK PROFUNDO (100bb+)",
        "rightText": "Con posición y jugadas ocultas cercanas a las Nuts (ej. Sets), las Implied Odds suman mucho valor."
      }
    }
  ],
  "9.1": [
    {
      "title": "9.1 · Reglas exactas de Showdown: mejores 5 cartas, palos y la Wheel (A-5)",
      "body": "En el Nivel Básico afinamos las reglas exactas de <strong>Showdown</strong> donde incluso jugadores habituales dudan:<br>• <strong>Sin jerarquía de palos:</strong> en Texas Hold'em los cuatro palos (♠ ♥ ♦ ♣) valen exactamente lo mismo; dos colores con las mismas 5 alturas (si fuera posible en mesa) o dos escaleras de igual altura siempre <strong>dividen el bote (Split Pot)</strong>.<br>• <strong>La Escalera Baja o «Wheel» (A-2-3-4-5):</strong> el As puede actuar como <strong>1</strong> para formar la escalera más baja (terminada en 5, vencida por 2-3-4-5-6). En cambio, las escaleras «circulares» como <strong>Q-K-A-2-3 NO existen</strong> (son solo Carta Alta As).",
      "visual": {
        "kind": "spotlight",
        "badge": "LA WHEEL · ESCALERA AL 5",
        "cards": [
          "As",
          "2d"
        ],
        "board": [
          "3c",
          "4h",
          "5s",
          "Kd",
          "Jc"
        ],
        "note": "A-2-3-4-5 es una escalera legal con tope en 5 (pierde contra cualquier 6-X que hace 2-3-4-5-6)."
      }
    },
    {
      "title": "9.1 · Casos especiales: «Triple Pareja» inexistente, Full vs Full y Color vs Color",
      "body": "Domina los tres desempates técnicos más importantes del reglamento:<br>• <strong>No existe la «Triple Pareja»:</strong> si tienes <strong>8♠ 8♦</strong> en una mesa <strong>K♣ K♥ J♠ J♦ 2♣</strong>, hay tres parejas disponibles, pero solo caben 5 cartas -> tu mano es <strong>K-K-J-J-8</strong> (¡tus ochos se redujeron a un simple Kicker 8 y pierdes contra cualquier <strong>A-x</strong> o <strong>Q-x</strong>!).<br>• <strong>Full House vs Full House:</strong> manda <strong>siempre primero el valor del Trío</strong> (8-8-8-2-2 vence a 7-7-7-A-A). La pareja solo desempata cuando el trío está entero en las comunitarias. En <strong>Color vs Color</strong>, solo cuentan las 5 más altas de ese palo (una 6.ª carta del palo no vale nada).",
      "visual": "hand-hierarchy-top"
    }
  ],
  "9.2": [
    {
      "title": "9.2 · Mecánica en spots reales (IP): jugar la mesa y presionar empates",
      "body": "Cuando las 5 cartas comunitarias forman por sí solas la mejor mano de un jugador, decimos que <strong>«juega la mesa» (Playing the Board)</strong>. Estando <strong>En Posición (IP)</strong> tienes una ventaja enorme cuando la mesa muestra una jugada hecha como <strong>T♠ J♦ Q♣ K♥ A♠</strong> (Escalera al As en mesa):<br>• Ninguna carta inferior mejora esa escalera, pero si hay 3 picas en la mesa (<strong>T♠ Q♠ A♠</strong>), tú sí puedes tener Color superior.<br>• Al hablar último IP tras un Check del rival en tableros de posible <em>Split Pot</em>, controlas si merece la pena buscar valor con la mano superior o cerrar el empate gratis sin arriesgar una subida.",
      "visual": {
        "kind": "spotlight",
        "badge": "JUGAR LA MESA VS SUPERARLA",
        "cards": [
          "9s",
          "8s"
        ],
        "board": [
          "Ts",
          "Jd",
          "Qc",
          "Kh",
          "As"
        ],
        "note": "La mesa da Escalera al As a todos, pero tus 2 picas forman Color de picas y ganan el 100% del bote."
      }
    },
    {
      "title": "9.2 · Mecánica Fuera de Posición (OOP): peligro de «Counterfeit» (Doble Pareja falsificada)",
      "body": "Jugar <strong>OOP</strong> con dobles parejas bajas exige máxima alerta ante cartas del Turn o River que <strong>falsifican (<em>counterfeit</em>)</strong> tu mano.<br>• Ejemplo real: defiendes BB con <strong>7♠ 6♠</strong> y ligas Doble Pareja en Flop <strong>7♦ 6♣ K♠</strong> contra la Overpair <strong>A♥ A♣</strong> del rival en BTN (vas ganando en el Flop).<br>• Si en el Turn o River la mesa se dobla con una carta superior (ej. cae el <strong>K♦</strong>), la mesa pasa a tener Reyes y los Ases del rival forman <strong>A-A-K-K-7</strong>, aplastando tus antiguas dobles que ahora son solo <strong>K-K-7-7-6</strong>. OOP debes frenar cuando la mesa falsifica tus parejas pequeñas.",
      "visual": {
        "kind": "spotlight",
        "badge": "COUNTERFEIT · DOBLE PAREJA ANULADA",
        "cards": [
          "7s",
          "6s"
        ],
        "board": [
          "7d",
          "6c",
          "Ks",
          "Kd",
          "2h"
        ],
        "note": "Al doblarse el Rey, A-A forma Doble Pareja AA-KK y anula por completo tu 7-6."
      }
    }
  ],
  "9.3": [
    {
      "title": "9.3 · Errores frecuentes y fugas de EV en lecturas de Showdown",
      "body": "Tres errores de lectura de jerarquía provocan pérdidas severas de EV en el River:<br>• <strong>1. Pagar botes enormes con el «extremo tonto» de la escalera (<em>Idiot End</em>):</strong> tener <strong>7-6</strong> en una mesa <strong>8-9-T-J</strong> te da escalera al J, pero cualquier <strong>Q</strong> suelta del rival tiene escalera superior a la Dama.<br>• <strong>2. Sobrevalorar el 4.º color bajo en mesa de 4 cartas del mismo palo:</strong> tener el <strong>3♥</strong> cuando en la mesa hay <strong>K♥ J♥ 8♥ 4♥ 2♣</strong> pierde contra cualquier corazón del 5♥ al A♥.<br>• <strong>3. Confundir Full menor con mayor</strong> cuando la mesa viene <strong>Q-Q-9-2-2</strong>: tener <strong>9-x</strong> (Full de 999-QQ) pierde contra cualquier <strong>Q-x</strong> (Full de QQQ-22).",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV EN RIVER",
        "leftText": "Subir en el River con el 3♥ en mesa de 4 corazones o con Full de 999-QQ cuando Q-x tiene QQQ-22.",
        "rightLabel": "✅ LECTURA TÉCNICA EXACTA",
        "rightText": "Identificar las Nuts actuales del board y degradar manos no-nut a simples manos de control."
      }
    },
    {
      "title": "9.3 · Disciplina técnica: identificar las «Nuts» antes de meter fichas grandes",
      "body": "En terminología técnica, las <strong>Nuts</strong> son la mejor mano matemáticamente posible en un tablero concreto.<br>• Antes de hacer o pagar una subida grande en Turn o River, ejecuta siempre el cálculo de Nuts: «¿Cuál es la mano #1 invencible en estas comunitarias y cuántos escalones por debajo está la mía?».<br>• Si tu mano era fuerte en el Flop pero el Turn/River habilitó Colores mayores, Full Houses superiores o falsificó tu pareja baja, pasa de modo «extraer valor» a modo «control de bote o Fold».",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Halla las Nuts",
            "text": "Determina qué 2 cartas exactas forman la jugada #1 invencible en esta mesa."
          },
          {
            "label": "2. Revisa Counterfeits",
            "text": "Verifica si una pareja alta en mesa anuló tus parejas inferiores o tu Kicker."
          },
          {
            "label": "3. Ajusta ambición",
            "text": "Solo juega por todo el stack cuando estés en la cima de la jerarquía posible."
          }
        ]
      }
    }
  ],
  "9.4": [
    {
      "title": "9.4 · Ajustes según textura extrema: mesa doblada, 4-Flush y escalera en mesa",
      "body": "Las texturas extremas en el River transforman por completo el valor relativo de las manos:<br>• <strong>Mesa con 4 cartas de un palo (4-Flush):</strong> las dobles parejas y tríos pierden casi todo su valor; incluso un color con el 7 o el 8 debe jugarse con prudencia, mientras que el As de ese palo (<strong>Nut Flush</strong>) domina.<br>• <strong>Mesa doblada o triplicada (ej. J-J-J-8-4):</strong> cualquier pareja en mano por encima del 8 (<strong>99–AA</strong>) forma Full House (J-J-J-9-9) superando a manos como AK, pero un solo <strong>J-x</strong> hace Póker y cualquier <strong>8-x</strong> hace Full J-J-J-8-8 (inferior a 99, superior a A-K).",
      "visual": {
        "kind": "spotlight",
        "badge": "TRÍO EN MESA · J-J-J-8-4",
        "cards": [
          "9s",
          "9d"
        ],
        "board": [
          "Jc",
          "Jh",
          "Js",
          "8d",
          "4c"
        ],
        "note": "En J-J-J-8-4, tu 99 forma Full JJJ-99 y vence a A8 (Full menor JJJ-88) y a AK (solo JJJ-A-K)."
      }
    },
    {
      "title": "9.4 · Lectura de la acción rival en tableros comunitarios cerrados",
      "body": "La textura también te permite descifrar cuándo un rival te dice la verdad:<br>• En una mesa con <strong>Escalera completa comunitaria</strong> (ej. 5-6-7-8-9 arcoíris), una apuesta pequeña puede buscar que foldees un empate por miedo, pero una subida enorme suele polarizarse entre quien tiene un <strong>T-x</strong> (escalera al 10, o <strong>J-T</strong> para las Nuts al J) y un farol atrevido.<br>• Contra rivales recreacionales pasivos (que rara vez farolean el River), una subida grande en mesa doblada o de 4-Flush significa casi siempre que conectaron el Color alto o el Full House: foldear tu mano segunda es ganancia directa.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🐢 RIVAL PASIVO SUBE EN RIVER",
        "leftText": "En board emparejado o con 4 cartas de un palo, su subida casi nunca es farol: respeta su Full o Color alto.",
        "rightLabel": "🧠 RESPUESTA DISCIPLINADA",
        "rightText": "No pagues «solo para comprobarlo» cuando tu mano ya fue superada por múltiples combinaciones obvias."
      }
    }
  ],
  "9.5": [
    {
      "title": "9.5 · Protocolo rápido de verificación de Showdown en mesa",
      "body": "Antes de pasar a la prueba práctica de la Unidad 9, consolida este protocolo de 3 chequeos:<br>• <strong>1.º Exactamente 5 cartas:</strong> ni 6 cartas de color ni 3 parejas; siempre las 5 mejores de las 7.<br>• <strong>2.º Reglas de categoría:</strong> en Full House manda siempre el <strong>Trío</strong> antes que la pareja; en la Wheel <strong>A-2-3-4-5</strong> el tope es el 5 (la escalera más baja); <strong>Q-K-A-2-3</strong> no es escalera.<br>• <strong>3.º Palos iguales en valor:</strong> empates exactos de 5 alturas dividen el bote en partes iguales (<em>Split Pot</em>).",
      "visual": "hand-hierarchy-top"
    },
    {
      "title": "9.5 · Resumen ejecutivo para superar la práctica sin trampas",
      "body": "En los ejercicios de esta unidad van a aparecer situaciones diseñadas para probar tu precisión técnica:<br>• Comprueba siempre si la mesa <strong>falsificó (counterfeit)</strong> una pareja pequeña (ej. tienes 44 en mesa K-K-9-9-A: la mesa sola ya juega K-K-9-9-A, ¡tus cuatros ni siquiera entran en las 5 mejores cartas!).<br>• Cuando dos jugadores tienen Full House usando una pareja de la mesa, escribe primero las tres cartas iguales de cada uno: el trío mayor gana sin mirar la pareja acompañante.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Escribe las 5 de la mesa",
            "text": "Comprueba qué jugada mínima regala el board por sí solo a todos."
          },
          {
            "label": "2. Sustituye solo si mejora",
            "text": "Una carta privada solo entra si supera a una de las 5 comunitarias."
          },
          {
            "label": "3. En Full manda el Trío",
            "text": "QQQ-22 vence siempre a 999-AA; solo si empatan el trío miras la pareja."
          }
        ]
      }
    }
  ],
  "10.1": [
    {
      "title": "10.1 · Mecánica exacta de rondas, Opción de BB y el Min-Raise legal",
      "body": "Dominar el reglamento exacto de apuestas evita errores costosos en vivo y online:<br>• <strong>Cierre de ronda y Opción de la BB:</strong> una ronda de apuestas termina cuando todos los jugadores activos han hablado y han igualado la apuesta más alta. En Preflop, si varios igualan 1bb, la <strong>BB aún tiene su «Opción»</strong> final: puede hacer Check para ver el Flop o hacer Raise.<br>• <strong>Regla exacta del Min-Raise (Subida Mínima):</strong> toda subida debe aumentar la apuesta al menos en el <strong>mismo incremento de la última apuesta o subida</strong> (no el doble del total). Ejemplo: BB es <strong>1bb</strong> -> Jugador A sube a <strong>3bb</strong> (el incremento fue de +2bb) -> la resubida mínima legal de B es 3bb + 2bb = <strong>5bb</strong> (¡no 6bb!).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Calcula el incremento",
            "text": "De 1bb a 3bb, el incremento previo fue de 3 − 1 = 2bb."
          },
          {
            "label": "2. Suma ese incremento",
            "text": "El Min-Raise siguiente es 3bb + 2bb = 5bb (mínimo legal)."
          },
          {
            "label": "3. All-in incompleto",
            "text": "Un All-in menor al Min-Raise (ej. 4bb) NO reabre las subidas a quien ya habló."
          }
        ]
      }
    },
    {
      "title": "10.1 · Donk Bet vs Check-Raise y guerra técnica de Kickers (Set vs Trips)",
      "body": "Distingue con precisión estas acciones postflop y situaciones de Kicker:<br>• <strong>Donk Bet vs Check-Raise:</strong> si pagaste Preflop estando <strong>OOP</strong> (ej. en BB) y en el Flop sales apostando tú primero de cara contra quien subió Preflop, eso es una <strong>Donk Bet</strong>. Si pasas primero (Check) y cuando el agresor hace C-Bet le subes, es un <strong>Check-Raise</strong>.<br>• <strong>Set vs Trips y Doble Pareja:</strong> un <strong>Set</strong> es trío con pareja en mano (ej. 88 en mesa A-8-3: oculto y sin problema de Kicker porque nadie más puede tener tres ochos). <strong>Trips</strong> es trío usando pareja en la mesa (ej. A8 en mesa 8-8-3: otro rival puede tener K8 o 98, ¡aquí el <strong>Kicker decide el bote</strong>!).",
      "visual": "kicker-demo"
    }
  ],
  "10.2": [
    {
      "title": "10.2 · Mecánica En Posición (IP): castigar Donk Bets débiles y extraer valor",
      "body": "Jugando <strong>IP</strong> como agresor Preflop (por ejemplo, abriste en BTN y pagó la BB), la mayoría de rivales pasarán hacia ti en el Flop.<br>• Cuando un jugador recreacional en la BB sale con una <strong>Donk Bet mínima de 1bb</strong> en un bote de 6bb, casi siempre intenta «comprar un precio barato» con una pareja floja o un proyecto débil: estando IP puedes <strong>subir por valor</strong> con tus manos fuertes como si él hubiera hecho Check.<br>• Además, cuando tienes Top Pair con <strong>Top Kicker (TPTK, ej. AK en K-9-4)</strong> estando IP, puedes apostar cómodamente tres calles cobrando a KQ, KJ y KT.",
      "visual": {
        "kind": "spotlight",
        "badge": "TPTK EN POSICIÓN · DOMINIO DE KICKER",
        "cards": [
          "As",
          "Kd"
        ],
        "board": [
          "Ks",
          "9h",
          "4c"
        ],
        "note": "Con A♠ K♦ (Top Pair Top Kicker) IP extraes valor limpio de KQ, KJ y KT."
      }
    },
    {
      "title": "10.2 · Mecánica Fuera de Posición (OOP): por qué pasar al agresor y usar Check-Raise",
      "body": "Cuando defiendes la <strong>BB (OOP)</strong> contra una subida del BTN, la regla técnica base en el Flop es hacer <strong>Check con casi el 100% de tus manos</strong> hacia el agresor Preflop.<br>• ¿Por qué no salir donkeando cuando ligas algo fuerte (ej. dobles parejas o un Set)? Porque si donkeas, delatas fuerza y el BTN foldea todos sus faroles.<br>• Al hacer <strong>Check</strong> primero, permites que el BTN meta su C-Bet con todo su rango y entonces ejecutas un <strong>Check-Raise</strong> tanto con tus manos muy fuertes (por valor) como con algunos de tus mejores proyectos (semifarol).",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ DONK BET IMPACIENTE OOP",
        "leftText": "Salir apostando de cara en el Flop cada vez que ligas: espantas las C-Bets de farol del rival y debilitan tus Checks.",
        "rightLabel": "✅ CHECK AL AGRESOR + CHECK-RAISE",
        "rightText": "Pasar hacia quien subió Preflop para dejarle hacer C-Bet y luego pagar o ejecutar Check-Raise con fuerza."
      }
    }
  ],
  "10.3": [
    {
      "title": "10.3 · Errores frecuentes y fugas de EV: min-raises tímidos y guerra de Trips",
      "body": "Tres errores mecánicos generan pérdidas constantes en el Nivel Básico:<br>• <strong>1. Hacer Min-Raises postflop con manos fuertes:</strong> subir de 4bb a solo 8bb en un bote grande regala unas Pot Odds buenísimas (a menudo <20%) para que cualquier proyecto de color o escalera te pague correctamente.<br>• <strong>2. Jugarse las 100bb con Trips y mal Kicker:</strong> tener <strong>Q♠ 5♠</strong> en un Flop <strong>Q♦ Q♣ 9♥</strong> parece invencible, pero si un rival serio te resube fuerte, sus manos de valor son AQ, KQ, Q9 o 99 (estás aplastado).<br>• <strong>3. Olvidar el Kicker en Dobles Parejas compartidas:</strong> en mesa <strong>K-K-7-7-2</strong>, pagar un All-in teniendo <strong>65s</strong> pierde hasta contra <strong>A-3 Carta Alta</strong> (que juega K-K-7-7-A).",
      "visual": {
        "kind": "spotlight",
        "badge": "DOBLE PAREJA EN MESA · MANDA LA 5.ª CARTA",
        "cards": [
          "Ah",
          "3c"
        ],
        "board": [
          "Ks",
          "Kd",
          "7c",
          "7h",
          "2s"
        ],
        "note": "En K-K-7-7-2 ambos tienen Reyes y Sietes: A♥ 3♣ juega K-K-7-7-A y vence a Q♠ J♠ o 6♠ 5♠."
      }
    },
    {
      "title": "10.3 · Cómo corregir cada fuga con disciplina de tamaños y Kickers",
      "body": "Corrige estas tres fugas aplicando reglas técnicas concretas:<br>• <strong>Tamaños de subida postflop (Raise / Check-Raise):</strong> en vez del mínimo legal, sube habitualmente a entre <strong>3× y 3.5×</strong> la apuesta del rival para cobrar de verdad y negar Pot Odds cómodas.<br>• <strong>Distingue siempre Set vs Trips:</strong> con un <strong>Set</strong> (pareja en mano) busca construir un bote grande; con <strong>Trips de mal Kicker</strong> controla el tamaño del bote haciendo Check/Call en vez de inflarlo sin freno.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Evita el Min-Raise",
            "text": "Sube a ~3×–3.5× postflop para construir bote y cortar Pot Odds baratas."
          },
          {
            "label": "2. Set ≠ Trips débiles",
            "text": "Un Set (88 en K-8-2) quiere bote grande; Trips con mal Kicker (85 en 8-8-K) pide cautela."
          },
          {
            "label": "3. Vigila la 5.ª carta",
            "text": "Si hay dos parejas en la mesa, verifica quién sostiene el Kicker más alto."
          }
        ]
      }
    }
  ],
  "10.4": [
    {
      "title": "10.4 · Ajustes según textura y tamaño de bote en guerras de Kicker",
      "body": "La importancia de tu Kicker cambia radicalmente según cuántas calles de apuestas haya y cómo sea el board:<br>• <strong>Bote pequeño (1 sola apuesta postflop):</strong> una Top Pair con Kicker medio (ej. <strong>K9s</strong> en K-7-2) gana muchísimas veces al Showdown si mantienes el bote controlado.<br>• <strong>Bote enorme (3 apuestas grandes o Check-Raise):</strong> los rivales rara vez meten 100bb con Top Pair mal Kicker. Conforme el bote crece, un Kicker débil se vuelve un simple <em>bluff-catcher</em> (cazafaroles), especialmente si la mesa se empareja y anula las segundas parejas inferiores.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🪙 BOTE PEQUEÑO (1 CALLE)",
        "leftText": "Top Pair con Kicker flojo (ej. A6s en A-9-3) suele ir por delante de manos medias: vale 1 o 2 apuestas moderadas.",
        "rightLabel": "🔥 BOTE GIGANTE (100bb EN JUEGO)",
        "rightText": "Cuando se juegan stacks enteros, los rangos de valor se estrechan a Top Kickers (AK/AQ), Dobles, Sets y proyectos fuertes."
      }
    },
    {
      "title": "10.4 · Lectura de líneas rivales: Donk pequeña, Check-Raise y All-in corto",
      "body": "Interpreta con precisión técnica tres situaciones especiales de acción en mesa:<br>• <strong>Donk Bet mínima (1bb en bote de 10bb):</strong> trátala casi como un Check; no te asustes ni foldees manos con buena equidad (aprovecha tus excelentes Pot Odds o sube por valor).<br>• <strong>Check-Raise en Flop seco:</strong> como hay pocos proyectos naturales en K♠ 7♦ 2♣, un Check-Raise ahí representa polarización extrema (Sets como 77/22 o faroles puros).<br>• <strong>All-in corto por debajo del Min-Raise:</strong> recuerda la regla oficial: si abriste a 3bb y un jugador corto va All-in por <strong>4bb</strong> (incremento de solo +1bb en vez de +2bb) y nadie más sube, cuando te vuelva el turno <strong>solo podrás hacer Call o Fold</strong>, no resubir.",
      "visual": "actions-flow"
    }
  ],
  "10.5": [
    {
      "title": "10.5 · Protocolo rápido de verificación de Calles, Acciones y Kicker",
      "body": "Verifica estas cuatro reglas técnicas antes de cerrar las primeras 10 unidades del Dojo:<br>• <strong>Min-Raise legal:</strong> Apuesta actual + <strong>último incremento de subida</strong> (ej. 1bb -> 3bb [+2bb] -> mínimo siguiente = <strong>5bb</strong>).<br>• <strong>Opción de BB:</strong> en Preflop, si nadie subió por encima de 1bb, la Ciega Grande habla última y puede pasar o subir.<br>• <strong>Donk Bet vs Check-Raise:</strong> Donk = apostar OOP de cara al agresor previo; Check-Raise = pasar OOP y subir tras su apuesta.<br>• <strong>Kicker:</strong> vital en Pareja única, en Doble Pareja compartida (5.ª carta) y en <strong>Trips</strong> (pareja en mesa), pero irrelevante en un <strong>Set</strong>.",
      "visual": "streets-flow"
    },
    {
      "title": "10.5 · Resumen ejecutivo antes del entrenamiento práctico",
      "body": "Para resolver con 100% de acierto los ejercicios de la Unidad 10:<br>• Cuando te pidan calcular una <strong>resubida mínima legal</strong>, resta primero las dos apuestas anteriores para hallar el incremento exacto y súmalo a la última apuesta.<br>• Cuando analices manos con trío o dobles parejas en tableros emparejados, comprueba primero si las cartas iguales están en tu mano (<strong>Set</strong>) o en el tapete (<strong>Trips / Doble en mesa</strong>) antes de comprometer todo tu stack.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Incremento exacto",
            "text": "Min-Raise = Apuesta previa + (Apuesta previa − Apuesta anterior)."
          },
          {
            "label": "2. Flujo OOP correcto",
            "text": "Pasa por defecto hacia el agresor Preflop y reserva el Check-Raise a ~3×+."
          },
          {
            "label": "3. Auditoría de Kicker",
            "text": "Exige Kicker alto en botes grandes con Top Pair, Trips o Dobles en mesa."
          }
        ]
      }
    }
  ],
  "11.1": [
    {
      "title": "11.1 · Anatomía de una mesa 6-Max y orden de acción",
      "body": "En una mesa <strong>6-Max</strong> los seis asientos se dividen en posiciones tempranas (<strong>UTG/LJ</strong> y <strong>MP/HJ</strong>), tardías (<strong>CO</strong> y <strong>BTN</strong>) y ciegas (<strong>SB</strong> y <strong>BB</strong>).<br>• <strong>Preflop:</strong> UTG habla primero con 5 jugadores por detrás y BB cierra la acción (salvo nuevas subidas).<br>• <strong>Postflop (Flop, Turn y River):</strong> el orden cambia de forma fija: <strong>SB → BB → UTG → MP → CO → BTN</strong>, convirtiendo al Botón en el único asiento con ventaja posicional absoluta.",
      "visual": "table-6max"
    },
    {
      "title": "11.1 · Realización de Equidad (EQR): por qué IP gana más",
      "body": "La <strong>Realización de Equidad (EQR)</strong> mide qué fracción de tu equidad teórica conviertes realmente en fichas al llegar o no al showdown.<br>• Jugando <strong>En Posición (IP)</strong> sueles sobre-realizar equidad (<strong>EQR 105%–125%</strong>) porque cobras cartas gratis cuando pasas detrás (<em>check-back</em>) y extraes valor fino en River.<br>• Jugando <strong>Fuera de Posición (OOP)</strong> sub-realizas equidad (<strong>EQR 70%–85%</strong>): actúas a ciegas y las apuestas rivales te fuerzan a foldear manos con 20%–30% de equidad viva.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ventaja informativa",
            "text": "IP observa el check o el sizing del rival antes de comprometer una sola ficha."
          },
          {
            "label": "2. Control del bote",
            "text": "Un check-back en Flop o Turn congela el bote y garantiza ver la siguiente calle gratis."
          },
          {
            "label": "3. Asimetría de EQR",
            "text": "La misma mano (ej. KQo) gana más bb/100 en BTN que en SB simplemente por hablar última."
          }
        ]
      }
    }
  ],
  "11.2": [
    {
      "title": "11.2 · Ejecución En Posición (IP): cobro de cartas y valor fino",
      "body": "Cuando abres en <strong>BTN a 2.5bb</strong> y la BB paga (bote ~5.5bb), tu posición te permite dictar el tamaño final del bote en cada calle.<br>• Con manos medias vulnerables como <strong>A♠ 9♠</strong> en <strong>K♦ 9♣ 4♥</strong>, puedes hacer C-Bet pequeña (<strong>33% pot, ~1.8bb</strong>) o pasar detrás en Turn para controlar el bote y llegar barato al showdown.<br>• Con proyectos como <strong>Q♥ J♥</strong> en <strong>T♥ 6♣ 2♥</strong>, si BB pasa y tú apuestas o pasas detrás según convenga, nunca pueden negarte ver el Turn gratis si decides darte <em>check-back</em>.",
      "visual": {
        "kind": "spotlight",
        "badge": "BTN IP vs BB",
        "cards": [
          "As",
          "9s"
        ],
        "board": [
          "Kd",
          "9c",
          "4h"
        ],
        "note": "Segunda pareja IP: check-back en Turn controla el bote y cobra showdown contra faroles en River."
      }
    },
    {
      "title": "11.2 · Ejecución Fuera de Posición (OOP): check al agresor y defensa",
      "body": "Cuando defiendes en <strong>BB</strong> o abres en <strong>UTG</strong> y te paga <strong>BTN</strong>, hablarás primero en las tres calles postflop.<br>• Como defensor OOP (ej. BB vs BTN con <strong>K♣ J♦</strong> en <strong>K♠ 8♥ 3♣</strong>), tu acción estándar en Flop es <strong>Check el ~100% de tu rango</strong> hacia el agresor preflop, protegiendo tus checks con manos fuertes y medias.<br>• Como agresor OOP (ej. UTG vs CO en <strong>J♠ T♠ 7♦</strong> con <strong>A♦ K♦</strong>), tu frecuencia de apuesta baja drásticamente: debes chequear más a menudo y construir rangos de <em>check-call</em> y <em>check-raise</em> para no quedar expuesto ante floats IP.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 JUEGO IP (BTN/CO)",
        "leftText": "Mayor frecuencia de C-Bet pequeña (33%), floats rentables y pot control gratis con check-back.",
        "rightLabel": "🛡️ JUEGO OOP (SB/BB/EP)",
        "rightText": "Más checks defensivos, rangos protegidos con trampas y sizings más selectivos y polarizados."
      }
    }
  ],
  "11.3": [
    {
      "title": "11.3 · Fugas graves: pagar frío OOP y donk-betear sin plan",
      "body": "Dos errores posicionales destruyen el winrate en 6-Max antes siquiera de llegar al Turn:<br>• <strong>Cold-call excesivo en SB o MP:</strong> pagar subidas sin cerrar la acción te deja OOP contra el abridor original y expuesto a un <em>squeeze</em> de quienes faltan por hablar.<br>• <strong>Donk-bets impulsivas desde BB:</strong> salir apostando de cara en Flops favorables al agresor (como <strong>A♠ K♦ 6♣</strong>) con parejas medias regala información, debilita tu rango de check y permite que IP te suba con total claridad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Pagar 2.5bb en SB con QJo contra apertura de MP: juegas OOP sin iniciativa y sufres squeezes de BB.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Foldear QJo en SB vs MP y reservar entradas OOP para manos de 3-Bet claro o defensa con descuento en BB."
      }
    },
    {
      "title": "11.3 · Corrección técnica: compactar rangos OOP e inflar botes IP",
      "body": "Para sellar tus fugas posicionales, ajusta tanto la selección de manos preflop como la agresividad postflop:<br>• <strong>Filtra manos dominadas OOP:</strong> elimina offsuit débiles en UTG/MP/SB y exige mayor conectividad o cartas altas suited cuando sepas que hablarás primero.<br>• <strong>Desvía el volumen hacia CO y BTN:</strong> concentra tus botes jugados cuando tengas el botón, usando apuestas de bloqueo o checks disciplinados cuando quedes atrapado fuera de posición.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Audita tu VPIP",
            "text": "Tu VPIP debe crecer escalonadamente de UTG → MP → CO → BTN; nunca ser plano."
          },
          {
            "label": "2. Cero donks sin teoría",
            "text": "Desde BB, haz check de rango al agresor salvo en texturas bajas muy específicas."
          },
          {
            "label": "3. Respeta quién habla detrás",
            "text": "Cada jugador activo a tu izquierda multiplica el riesgo de jugar el bote OOP."
          }
        ]
      }
    }
  ],
  "11.4": [
    {
      "title": "11.4 · Impacto del stack profundo (SPR) y textura en la ventaja IP",
      "body": "La ventaja de estar <strong>En Posición</strong> no es constante: se amplifica cuanto mayor es el <strong>SPR (Stack-to-Pot Ratio)</strong> y más dinámica es la textura.<br>• Con <strong>20bb–30bb (SPR bajo)</strong>, las decisiones terminan rápido en Flop o Turn y la penalización de jugar OOP disminuye.<br>• Con <strong>100bb–200bb (SPR alto)</strong> y boards coordinados como <strong>9♠ 8♠ 6♦</strong>, quedan tres calles completas de maniobra: estar IP multiplica tu capacidad de farolear rivers o extraer tres calles de valor.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚡ SPR BAJO (25bb / 4-Bet pot)",
        "leftText": "Pocas calles de juego: la equidad bruta de las cartas pesa más que la ventaja posicional.",
        "rightLabel": "🌊 SPR ALTO (100bb+ / SRP)",
        "rightText": "Tres calles profundas: la posición domina la realización de equidad y el tamaño final del bote."
      }
    },
    {
      "title": "11.4 · Ajustes explotativos posicionales según perfil del rival",
      "body": "Observa quién ocupa los asientos a tu izquierda (quienes tendrán posición sobre ti) y a tu derecha (sobre quienes tendrás posición):<br>• <strong>Recreativo pasivo a tu derecha:</strong> aísla con un rango más amplio IP (<em>iso-raise</em> a 3bb–4bb) para jugar botes mano a mano con posición garantizada.<br>• <strong>LAG agresivo a tu izquierda en BTN:</strong> estrecha tus aperturas marginales en CO y protege tu rango de check OOP con manos fuertes para castigar sus intentos automáticos de robo.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Nit a tu izquierda",
            "text": "Roba con mayor libertad en CO/BTN: rara vez te 3-beteará sin manos premium."
          },
          {
            "label": "2. Recreacional a tu derecha",
            "text": "Mina máxima: jugarás IP contra un rango ancho, pasivo y predecible postflop."
          },
          {
            "label": "3. LAG a tu izquierda",
            "text": "Evita manos marginales OOP y prepara trampas de check-call / check-raise con top pairs+."
          }
        ]
      }
    }
  ],
  "11.5": [
    {
      "title": "11.5 · Protocolo en 3 pasos antes de entrar al bote",
      "body": "Antes de hacer clic en Call o Raise preflop, ejecuta este escaneo posicional de tres segundos:<br>• <strong>Paso 1:</strong> Identifica cuántos jugadores quedan por hablar detrás de ti (riesgo de 3-Bet/squeeze y pérdida del botón).<br>• <strong>Paso 2:</strong> Determina si jugarás el postflop <strong>IP u OOP</strong> frente al rival más probable y planifica de antemano si buscarás agrandar o controlar el bote.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿Cuántos faltan?",
            "text": "5 rivales detrás en UTG exigen máxima selectividad; 2 ciegas en BTN permiten presión."
          },
          {
            "label": "2. ¿Seré IP u OOP?",
            "text": "Si quedarás OOP sin iniciativa, exige descuento matemático claro (BB) o haz 3-Bet/Fold."
          },
          {
            "label": "3. ¿Cuál es mi plan?",
            "text": "Define si tu mano quiere 3 calles de valor, cobro de equidad IP o pot control."
          }
        ]
      }
    },
    {
      "title": "11.5 · Síntesis ejecutiva: las leyes de oro de 6-Max",
      "body": "Lleva estas tres reglas grabadas a los ejercicios de la Unidad 11:<br>• <strong>El BTN es el trono de rentabilidad</strong> y la <strong>SB es el peor asiento postflop</strong>; en BB perderás menos de -100bb/100 defendiendo con disciplina, pero tu ganancia neta nace en CO y BTN.<br>• Nunca trates la fuerza de dos cartas en el vacío: <strong>K♠ T♠ en BTN es una apertura obligatoria y rentable, mientras que K♠ T♦ pagando en SB contra UTG es una sangría de EV</strong>.",
      "visual": "table-6max"
    }
  ],
  "12.1": [
    {
      "title": "12.1 · Lenguaje universal de rangos: +, s, o y familias",
      "body": "La notación técnica resume cientos de manos en bloques precisos que todo solver y tabla preflop utiliza:<br>• <strong>Parejas (<code>77+</code>):</strong> incluye 77, 88, 99, TT, JJ, QQ, KK y AA. <strong>Suited (<code>ATs+</code>):</strong> del mismo palo con As (ATs, AJs, AQs, AKs). <strong>Offsuit (<code>AJo+</code>):</strong> distinto palo (AJo, AQo, AKo).<br>• Las manos se agrupan por comportamiento postflop: <strong>Broadways</strong> (cartas T al A), <strong>Suited Connectors</strong> (<code>98s</code>, <code>87s</code>), <strong>Suited Aces bajos</strong> (<code>A5s–A2s</code>, con escalera a la rueda y nut flush) y <strong>Suited Gappers</strong> (<code>T8s</code>, <code>97s</code>).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Sufijos s / o / +",
            "text": "'s' = mismo palo (+3% a +5% equidad bruta y mucha más jugabilidad), 'o' = distinto palo, '+' = ese rango hacia arriba."
          },
          {
            "label": "2. Broadways vs SC",
            "text": "Broadways (KQs, QJs) ligan top pairs fuertes; Suited Connectors (87s, 76s) buscan dobles, escaleras y colores."
          },
          {
            "label": "3. Wheel Suited Aces",
            "text": "A5s–A2s combinan blocker al As, proyecto al color máximo (nuts) y escalera baja A-2-3-4-5."
          }
        ]
      }
    },
    {
      "title": "12.1 · Combinatoria de las 1.326 manos y ley de dominación",
      "body": "Una baraja de 52 cartas genera exactamente <strong>1.326 combinaciones</strong> iniciales, repartidas de forma muy desigual:<br>• Cada <strong>Pocket Pair</strong> tiene solo <strong>6 combos</strong> (ej. 6 formas de recibir AA); cada mano <strong>Suited</strong> tiene <strong>4 combos</strong> (ej. 4 palos de AKs); cada mano <strong>Offsuit</strong> tiene <strong>12 combos</strong> (3 veces más frecuente que su versión suited).<br>• <strong>Dominación:</strong> cuando compartes carta alta con peor kicker (ej. <strong>AJo vs AKo</strong> o <strong>KTo vs KQo</strong>), tienes apenas ~25%–28% de equidad y pierdes botes enormes precisamente cuando ligas tu pareja principal.",
      "visual": "kicker-demo"
    }
  ],
  "12.2": [
    {
      "title": "12.2 · Manos especulativas En Posición (IP): Suited Connectors y Axs",
      "body": "Las manos con alta conectividad como <strong>8♠ 7♠</strong>, <strong>T♥ 8♥</strong> o <strong>A♣ 4♣</strong> brillan jugando <strong>IP en CO o BTN</strong> con stacks de 100bb.<br>• Aunque rara vez ganan con carta alta sin mejorar, en posición cobran su equidad de proyectos (<em>flush draws</em>, <em>open-enders</em> y <em>backdoors</em>) controlando cuándo apostar y cuándo ver el Turn gratis.<br>• Además, disimulan jugadas monstruosas en boards medios/bajos donde el rival con <strong>AA/KK</strong> se siente seguro pagando tres calles.",
      "visual": {
        "kind": "spotlight",
        "badge": "SUITED CONNECTOR IP",
        "cards": [
          "8s",
          "7s"
        ],
        "board": [
          "9s",
          "6d",
          "2s"
        ],
        "note": "87s IP conecta proyecto monstruoso (escalera abierta + color): máxima realización de equidad."
      }
    },
    {
      "title": "12.2 · Selección Fuera de Posición (OOP): priorizar cartas altas suited",
      "body": "Cuando debes jugar <strong>OOP</strong> (aperturas desde UTG/MP o defensas contra subidas), las manos offsuit dominables se desploman en EV.<br>• Prioriza <strong>Broadways suited</strong> (<code>KQs</code>, <code>QJs</code>, <code>ATs+</code>) y parejas sólidas (<code>77+</code>): forman top pairs con buen kicker y proyectos al color alto sin quedar atrapadas con kickers débiles.<br>• Evita pagar subidas OOP con <strong>offsuit desconectadas o dominadas</strong> como <code>KTo</code>, <code>QJo</code> o <code>A8o</code> contra rangos tempranos: cuando flopeas top pair vas por detrás o apenas ganas un bote pequeño.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💎 PREMIUM OOP (KQs / ATs)",
        "leftText": "4 combos selectos: ligan top pairs fuertes, backdoor flushes altos y retienen equidad bajo presión.",
        "rightLabel": "🪤 TRAMPA OOP (KTo / A8o)",
        "rightText": "12 combos pesados: dominados por AK/AQ/KQ, sin proyectos de color y obligados a adivinar OOP."
      }
    }
  ],
  "12.3": [
    {
      "title": "12.3 · Fugas de EV: enamorarse de Aces offsuit débiles y 'cualquier suited'",
      "body": "Dos ilusiones ópticas preflop cuestan decenas de ciegas cada cien manos:<br>• <strong>Sobrevalorar <code>A2o–A9o</code>:</strong> ver un As invita a pagar subidas, pero un As offsuit bajo casi nunca hace escalera, nunca hace color con dos cartas y sufre dominación brutal frente a <code>AT+</code>.<br>• <strong>El mito de 'es suited' (<code>K4s</code>, <code>Q3s</code>, <code>94s</code>):</strong> ser del mismo palo solo añade ~3%–4% de equidad bruta; una basura desconectada suited flopea color menos del <strong>1%</strong> de las veces y proyecto de color solo el <strong>~11%</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Pagar una subida de MP con A7o o J3s 'por si sale el As o el color': entras dominado al flop.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Exigir los dos pilares juntos: cartas altas no dominadas o suited con conectividad real (A5s, 98s, KJs)."
      }
    },
    {
      "title": "12.3 · Corrección técnica: conteo de combos offsuit y disciplina con gappers",
      "body": "Recuerda siempre la proporción <strong>12 a 4</strong> entre manos offsuit y suited al construir tus rangos:<br>• Si incluyes <code>KJo</code>, <code>QJo</code> y <code>ATo</code> sin filtro, añades <strong>36 combos</strong> frágiles de golpe, triplicando el peso respecto a incluir solo <code>KJs</code>, <code>QJs</code> y <code>ATs</code> (<strong>12 combos</strong>).<br>• Con los <strong>Gappers</strong>, cada hueco resta escaleras posibles: <code>98s</code> puede formar 4 escaleras distintas con dos cartas, <code>97s</code> (1-gapper) forma 3, y <code>95s</code> (3-gapper) solo 1; reserva los gappers para posiciones tardías o defensa barata en BB.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Poda los 12 combos offsuit",
            "text": "Recorta primero A9o, KTo, QTo antes de tocar tus versiones suited."
          },
          {
            "label": "2. Prefiere A5s sobre A7s",
            "text": "A5s–A2s hacen escalera baja (A-2-3-4-5); A6s–A8s pierden esa conectividad extra."
          },
          {
            "label": "3. Penaliza los huecos",
            "text": "Un conector (87s) supera claramente a un 2-gapper (96s) en frecuencia de proyectos fuertes."
          }
        ]
      }
    }
  ],
  "12.4": [
    {
      "title": "12.4 · Cómo cambia el valor de cada familia según el stack efectivo",
      "body": "Ninguna mano inicial tiene un valor fijo independiente de la profundidad de stacks:<br>• <strong>Stacks cortos (15bb–30bb):</strong> brillan las cartas altas y parejas medias/altas (<code>AJo</code>, <code>KQo</code>, <code>88</code>) porque la equidad en all-in preflop o top pair en Flop decide el bote.<br>• <strong>Stacks profundos (100bb–200bb):</strong> suben de valor los <strong>Suited Aces (<code>A5s–A2s</code>)</strong>, <strong>Suited Connectors (<code>76s–T9s</code>)</strong> y <strong>Pocket Pairs pequeños (<code>22–66</code>)</strong> por su capacidad de ligar nuts (sets, escaleras y nut flushes) que ganan stacks enteros, mientras las manos de una sola pareja como <code>AJo</code> pierden valor relativo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🚀 STACK CORTO (20bb)",
        "leftText": "Mandan las cartas altas y kickers (KQo, ATo, 77): buscas top pair rápida o equidad directa all-in.",
        "rightLabel": "🏔️ STACK PROFUNDO (150bb)",
        "rightText": "Mandan las manos con potencial de Nuts (A4s, 87s, 55): una sola pareja rara vez soporta 3 barriles."
      }
    },
    {
      "title": "12.4 · Ajustes de selección de manos según el perfil del rival",
      "body": "Adapta qué familias de manos priorizas según contra quién vayas a disputar el bote:<br>• <strong>Contra recreacionales pasivos (calling stations):</strong> prioriza <strong>Broadways altas y parejas medias/altas</strong> (<code>KQo</code>, <code>AJs</code>, <code>99</code>) que ligan top pairs frecuentes y cobran valor directo, reduciendo faroles especulativos sin fold equity.<br>• <strong>Contra Nits con rangos ultra-fuertes (QQ+, AK):</strong> foldea manos dominadas como <code>AQo</code> o <code>KJs</code> frente a su agresión y atácalos en posición con parejas bajas y suited connectors si el precio de set-mining o implícitas es barato.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Vs Recreacional pasivo",
            "text": "Sube el valor de manos que hacen Top Pair fuerte: te pagarán con segunda o tercera pareja."
          },
          {
            "label": "2. Vs Nit preflop",
            "text": "Huye de manos dominadas (AJo, KQo vs su subida) y busca manos ocultas solo a precio barato."
          },
          {
            "label": "3. Vs LAG 3-bettor",
            "text": "Usa A5s/A4s y Broadways suited como 4-Bet o call IP; descarta offsuit frágiles."
          }
        ]
      }
    }
  ],
  "12.5": [
    {
      "title": "12.5 · Protocolo de evaluación de tu mano inicial en 3 filtros",
      "body": "Clasifica cualquier combinación de dos cartas en menos de dos segundos aplicando tres preguntas:<br>• <strong>1. Valor de carta alta y riesgo de dominación:</strong> ¿si ligo pareja alta, mi kicker gana o está dominado por el rango rival?<br>• <strong>2. Suitedness y potencial de Nuts + 3. Conectividad:</strong> ¿mis cartas son del mismo palo (especialmente con As) y están lo bastante juntas (0 o 1 gap) para flopear proyectos múltiples?",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Carta alta / Kicker",
            "text": "¿Domina a los calls rivales (AK, KQ) o entra dominada (A7o, KTo)?"
          },
          {
            "label": "2. Potencial Suited",
            "text": "¿Es suited al As/Rey para aspirar al color máximo sin temor a overflush?"
          },
          {
            "label": "3. Conectividad",
            "text": "¿Tiene 0–1 huecos (98s, J9s, A5s) para generar escaleras y combo draws?"
          }
        ]
      }
    },
    {
      "title": "12.5 · Síntesis ejecutiva de notación y familias preflop",
      "body": "Domina estos cuatro pilares antes de pasar a la práctica de la Unidad 12:<br>• <strong>6 combos</strong> por pareja, <strong>4 combos</strong> por mano suited y <strong>12 combos</strong> por mano offsuit (1.326 en total).<br>• <code>A5s</code> supera a <code>A7s</code> gracias a la rueda; los <code>Suited Broadways</code> son la columna vertebral de todo rango sólido; y evitar manos offsuit dominadas es la forma más rápida de ahorrar ciegas preflop.",
      "visual": {
        "kind": "spotlight",
        "badge": "ARQUETIPO MODERNO",
        "cards": [
          "Ah",
          "5h"
        ],
        "board": [
          "Kh",
          "4h",
          "2c"
        ],
        "note": "A5s reúne blocker al As, proyecto al color máximo (Nut Flush) y gutshot a la rueda (3)."
      }
    }
  ],
  "13.1": [
    {
      "title": "13.1 · Outs brutos vs Outs limpios: descontando cartas envenenadas",
      "body": "Contar cartas que completan tu jugada no basta: debes distinguir entre <strong>Outs Limpios</strong> (te dan la mano ganadora) y <strong>Outs Sucios</strong> (mejoran tu mano pero simultáneamente dan una jugada superior al rival).<br>• En un board con dos cartas del mismo palo (ej. <strong>J♠ T♠ 4♦</strong>) teniendo tú <strong>Q♥ 9♣</strong> (escalera abierta = 8 outs brutos), el <strong>K♠</strong> y el <strong>8♠</strong> completan posibles colores rivales: debes descontarlos si el rango rival contiene muchos proyectos de picas.<br>• Del mismo modo, en un board emparejado como <strong>K♥ K♣ 9♥</strong>, tus 9 outs al color con <strong>A♥ 5♥</strong> están parcialmente sucios porque cartas como el <strong>9♠</strong> o ases/damas que emparejen el kicker rival pueden completar <strong>Full House</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "OUTS SUCIOS EN MONO/PAREJA",
        "cards": [
          "Qh",
          "9c"
        ],
        "board": [
          "Js",
          "Ts",
          "4d"
        ],
        "note": "8 outs de escalera brutos, pero Ks y 8s completan color rival: ~6 outs realmente limpios."
      }
    },
    {
      "title": "13.1 · Combo Draws sin doble conteo, Backdoors y ajuste de Regla 4/2",
      "body": "Tres precisiones matemáticas separan un cálculo amateur de uno profesional:<br>• <strong>Prohibido contar dos veces la misma carta:</strong> un proyecto de color (9 outs) + escalera abierta (8 outs) tiene <strong>15 outs, no 17</strong>, porque las 2 cartas que completan escalera de color ya se contaron en el color.<br>• <strong>Backdoor draws y corrección de Regla del 4:</strong> un proyecto <em>backdoor</em> (necesita Turn y River seguidos) aporta <strong>~1.5 outs</strong> equivalentes (~3%–4% de equidad); además, cuando tienes <strong>9 o más outs en el Flop</strong>, la Regla del 4 sobreestima tu equidad: usa la fórmula exacta corregida <strong><code>Equidad ≈ (Outs × 4) - (Outs - 8)</code></strong> (ej. 15 outs → <code>60 - 7 = 53%</code> real, no 60%).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Sin doble conteo",
            "text": "Flush draw (9) + OESD (8) - 2 cartas repetidas = 15 outs reales (~54% en Flop)."
          },
          {
            "label": "2. Ajuste con 9+ outs",
            "text": "En Flop con 9+ outs aplica: (Outs × 4) - (Outs - 8). Ej: 12 outs → 48 - 4 = 44%."
          },
          {
            "label": "3. Valor del Backdoor",
            "text": "Backdoor flush + backdoor straight suman ~2.5 a 3 outs extra (~6%–10% de equidad)."
          }
        ]
      }
    }
  ],
  "13.2": [
    {
      "title": "13.2 · Explotación En Posición (IP): flotar con Gutshot + Backdoors",
      "body": "Jugando <strong>IP</strong> (por ejemplo BTN vs C-Bet pequeña de BB o CO de 33% pot), los medios outs de proyectos <em>backdoor</em> deciden entre un Fold pasivo y un Call/Float altamente rentable.<br>• Con <strong>A♠ J♠</strong> en <strong>K♠ T♦ 4♣</strong> tienes: gutshot a la Q (<strong>4 outs</strong>) + overcard al As (~<strong>1.5–2 outs</strong> parciales) + <em>backdoor nut flush</em> en picas (<strong>~1.5 outs</strong>) = <strong>~7 outs efectivos (~28% de equidad)</strong>.<br>• Frente a una apuesta de 33% pot (que solo exige 20% de equidad), pagar IP es claramente <strong>+EV</strong> y en cualquier pica en Turn pasas a tener 12+ outs con posición.",
      "visual": {
        "kind": "spotlight",
        "badge": "FLOAT IP CON BACKDOORS",
        "cards": [
          "As",
          "Js"
        ],
        "board": [
          "Ks",
          "Td",
          "4c"
        ],
        "note": "Gutshot (4) + Backdoor Nut Flush (~1.5) + Overcard As (~1.5) = ~7 outs efectivos IP."
      }
    },
    {
      "title": "13.2 · Semi-bluff agresivo Fuera de Posición (OOP) con Combo Draws",
      "body": "Cuando estás <strong>OOP</strong> (ej. en BB vs BTN) con un <strong>Combo Draw de 12 a 15 outs</strong>, limitarte a pagar desaprovecha tu enorme equidad:<br>• Con <strong>7♥ 6♥</strong> en <strong>8♥ 5♣ 2♥</strong> tienes <strong>15 outs</strong> (9 corazones + seis 9s y 4s no corazones), lo que aplicando el ajuste <code>(15×4) - (15-8)</code> equivale a un <strong>~53%–54% de equidad</strong>: ¡eres favorito incluso contra top pair!<br>• Hacer <strong>Check-Raise</strong> OOP resuelve tu desventaja posicional: ganas el bote al instante si el rival foldea y, si te paga o resube all-in, vas al Turn con más de la mitad del bote en equidad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🐢 CHECK-CALL PASIVO OOP",
        "leftText": "Si el Turn es ladrillo (ej. K♣), tu equidad cae a la mitad (15×2 = 30%) y hablas primero sin iniciativa.",
        "rightLabel": "🔥 CHECK-RAISE SEMI-BLUFF",
        "rightText": "Capitalizas tu ~54% de equidad en Flop sumando Fold Equity inmediata contra manos medias del rival."
      }
    }
  ],
  "13.3": [
    {
      "title": "13.3 · Fugas clásicas: contar overcards dominadas y colores bajos en mesa doblada",
      "body": "Inflar tus outs en la cabeza lleva a pagar apuestas fuera de precio calle tras calle:<br>• <strong>Contar 6 outs completos con dos overcards dominadas:</strong> si tienes <strong>K♦ J♣</strong> en <strong>9♠ 6♥ 2♣</strong> frente a una subida de UTG y C-Bet fuerte, un Rey o una Jota a menudo te entrega en bandeja a <code>AK</code>, <code>KQ</code>, <code>AJ</code> o <code>QQ</code>; tus outs reales rondan <strong>2 a 3</strong>, no 6.<br>• <strong>Pagar Turn y River persiguiendo color bajo en board emparejado:</strong> con <strong>7♠ 6♠</strong> en <strong>Q♠ Q♦ 8♠ 2♣</strong>, si el rival barre fuerte, parte de tus picas ya están muertas (<em>drawing dead</em>) contra <code>QQ/88/Q8</code> o contra un proyecto de color mayor como <code>A♠ K♠</code>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Contar 6 outs limpios con A7o en board T-8-4 contra agresión fuerte: el 7 casi nunca gana y el As suele estar dominado.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Descontar overcards al 30%–50% de su valor nominal según la fuerza del rango rival (1.5 a 3 outs reales)."
      }
    },
    {
      "title": "13.3 · Corrección técnica: tabla mental de descuentos y Regla del 2 en Turn",
      "body": "Aplica dos cortafuegos numéricos para no regalar fichas persiguiendo proyectos:<br>• <strong>En el Turn solo queda una carta (46 desconocidas):</strong> usa estrictamente <strong><code>Outs × 2</code></strong> (o <code>× 2.2</code> para exactitud fina: 9 outs = <code>9/46 = 19.6%</code>). Nunca multipliques por 4 en el Flop si el rival va a apostar fuerte en el Turn y no estás all-in.<br>• <strong>Descuento sistemático de outs sucios:</strong> resta <strong>2 outs</strong> a tu escalera en boards con proyecto de color evidente, y reduce tus outs de color un <strong>30%–50%</strong> en boards emparejados cuando enfrentes acción pesada.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿Vamos All-in en Flop?",
            "text": "Solo usa Regla del 4 completa si verás Turn Y River sin pagar otra apuesta gigante en Turn."
          },
          {
            "label": "2. ¿Completa mejor mano?",
            "text": "Elimina la carta que da color al rival cuando tú solo buscas escalera (ej. el 2º o 3er trébol)."
          },
          {
            "label": "3. ¿Mi color es al As?",
            "text": "Los proyectos de color bajo (65s) sufren overflush; descuenta 1–2 outs en botes multiway."
          }
        ]
      }
    }
  ],
  "13.4": [
    {
      "title": "13.4 · Adaptación a texturas monocolor, dobladas y multiway",
      "body": "La limpieza de tus outs depende directamente de la textura comunitaria y del número de rivales en la mano:<br>• En <strong>boards monocolor (ej. K♥ 9♥ 4♥)</strong> sin el <code>A♥</code> en tu mano, una sola carta alta de corazón como el <code>J♥</code> tiene outs muy sucios frente a cualquier <code>A♥ x</code>; además, cualquier doble pareja o trío tiene <strong>7 outs en Flop y 10 outs en Turn</strong> para mejorar a Full House o Póker.<br>• En <strong>botes Multiway (3+ jugadores)</strong>, los proyectos que no son a las <em>nuts</em> (colores bajos o escaleras por la parte baja como <code>76</code> en <code>T-9-8</code>) pierden gran parte de su valor porque aumenta exponencialmente la probabilidad de chocar contra un proyecto superior.",
      "visual": {
        "kind": "spotlight",
        "badge": "TRÍO VS COLOR HECHO",
        "cards": [
          "9d",
          "9c"
        ],
        "board": [
          "Kh",
          "9h",
          "4h"
        ],
        "note": "Set en flop monocolor: tienes 7 outs limpios en Flop (y 10 en Turn) para Full House o Póker."
      }
    },
    {
      "title": "13.4 · Descuento de outs según el perfil del rival",
      "body": "El mismo proyecto tiene distinta cantidad de outs limpios según contra quién juegues:<br>• <strong>Contra un Nit que sube en el Turn:</strong> su rango está concentrado en sets, dobles máximas o colores hechos; tus outs de overcard valen <strong>0</strong> y tus outs en mesa doblada deben descontarse al máximo.<br>• <strong>Contra un LAG o maníaco con rango ancho:</strong> tus outs de <em>top pair</em> con <code>A♠ K♦</code> suelen estar completamente limpios (<strong>6 outs reales</strong>) porque su rango de apuesta incluye decenas de parejas medias y faroles peores.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧊 VS NIT (RANGO ESTRECHO)",
        "leftText": "Descuento severo: asume que sus subidas representan sets+, anulando outs de parejas y ensuciando colores en mesa doblada.",
        "rightLabel": "🔥 VS LAG (RANGO AMPLIO)",
        "rightText": "Outs más limpios: tus overcards altas (AK/AQ) y colores medios ganan casi siempre cuando conectan."
      }
    }
  ],
  "13.5": [
    {
      "title": "13.5 · Protocolo rápido en 3 pasos para estimar tu equidad real",
      "body": "Ejecuta esta secuencia cada vez que flopees o turnees un proyecto antes de mirar el botón de Call:<br>• <strong>1. Cuenta outs brutos sin duplicar</strong> (Gutshot = 4, Overcards = 6 brutos, OESD = 8, Flush draw = 9, Par + FD = 14, OESD + FD = 15) y <strong>2. Resta outs sucios</strong> que emparejen el board o completen color rival.<br>• <strong>3. Convierte a porcentaje:</strong> en Turn multiplica por <strong>2</strong>; en Flop multiplica por <strong>2</strong> para ver una sola calle (o por <strong>4</strong> restando <code>Outs - 8</code> si tienes 9+ outs y se va all-in).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Conteo sin duplicar",
            "text": "Suma outs reales y añade ~1.5 outs por cada proyecto backdoor vivo en Flop."
          },
          {
            "label": "2. Filtro de limpieza",
            "text": "Resta cartas que completen color, escalera superior o full house en el rango del rival."
          },
          {
            "label": "3. Regla 2 / 4 ajustada",
            "text": "Turn: Outs × 2. Flop all-in (9+ outs): (Outs × 4) - (Outs - 8)."
          }
        ]
      }
    },
    {
      "title": "13.5 · Tabla maestra de referencia para los ejercicios",
      "body": "Memoriza estas seis referencias exactas de equidad para responder con precisión quirúrgica:<br>• <strong>Gutshot (4 outs):</strong> ~16.5% Flop a River | ~8.7% en Turn. <strong>OESD (8 outs):</strong> ~31.5% Flop a River | ~17.4% en Turn.<br>• <strong>Flush Draw (9 outs):</strong> ~35% Flop a River | ~19.6% en Turn. <strong>Combo Draw 15 outs:</strong> ~54.1% Flop a River | ~32.6% en Turn.",
      "visual": "pot-odds-bar"
    }
  ],
  "14.1": [
    {
      "title": "14.1 · Ecuación exacta del Valor Esperado (EV) y Pot Odds",
      "body": "Toda decisión en póker se reduce a maximizar el <strong>Valor Esperado (EV)</strong>: <strong><code>EV = (Equidad × Ganancia_Neta) - ((1 - Equidad) × Coste_Call)</code></strong>.<br>• Al igualar una apuesta final de tamaño <code>C</code> para disputar un bote que ya contiene <code>P + B</code> (bote previo más apuesta rival), la equidad mínima de equilibrio (<em>break-even</em>, donde <code>EV = 0</code>) viene dada por tus <strong>Pot Odds</strong>: <strong><code>Equidad_mín = Call / (Bote_antes_de_tu_call + Call)</code></strong>.<br>• Escala rápida indispensable: apuesta de <strong>25% pot → 16.7%</strong> | <strong>33% pot → 20%</strong> | <strong>50% pot → 25%</strong> | <strong>75% pot → 30%</strong> | <strong>100% pot → 33.3%</strong> | <strong>150% overbet → 37.5%</strong>.",
      "visual": "pot-odds-bar"
    },
    {
      "title": "14.1 · Implied Odds, Reverse Implied Odds y Fold Equity mínima",
      "body": "Cuando quedan calles por jugar o tú eres quien apuesta, entran en juego tres fuerzas adicionales:<br>• <strong>Implied Odds (Implícitas):</strong> fichas extra mínimas que debes cobrar en calles futuras cuando pagas sin Pot Odds directas: <strong><code>Extra_necesario = (Call / Equidad) - Bote_Final_Actual</code></strong>. Ejemplo: bote 10bb, rival apuesta 5bb (pagas 5bb para bote 20bb) con 20% de equidad → necesitas <code>(5 / 0.20) - 20 = 5bb</code> extra promedio cuando ligues.<br>• <strong>Reverse Implied Odds</strong> (lo que pierdes extra cuando ligas la segunda mejor mano) y <strong>Fold Equity mínima de un farol puro</strong>: al apostar <code>B</code> en un bote <code>P</code> sin equidad, tu farol es +EV si el rival foldea más de <strong><code>R = B / (P + B)</code></strong> (ej. farol de medio bote exige >33.3% de folds).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Pot Odds (Call)",
            "text": "Call / (Bote + Apuesta + Call). Si Equidad > Pot Odds, el call directo ya es +EV."
          },
          {
            "label": "2. Implied Odds",
            "text": "Extra a ganar = (Call / Equidad) - Bote_Final. Solo válidas si quedan stacks y jugada oculta."
          },
          {
            "label": "3. Fold Equity (Bluff)",
            "text": "FE mínima = Apuesta / (Bote + Apuesta). Un farol de 75% pot necesita 42.9% de folds."
          }
        ]
      }
    }
  ],
  "14.2": [
    {
      "title": "14.2 · Cobrar Implied Odds En Posición (IP) frente a rangos fuertes",
      "body": "Estar <strong>IP</strong> maximiza tus Implied Odds porque cuando conectas tu jugada en Turn o River hablas último y garantizas meter la apuesta de valor que el rival no siempre haría por ti.<br>• Ejemplo real: abres o pagas IP en BTN con <strong>6♠ 6♣</strong> (stacks 100bb) contra apertura de UTG a 2.5bb; flopeas o buscas trío (~11.8%) sabiendo que UTG tiene un rango cargado de <code>AA–JJ</code> y <code>AK</code> capaz de pagarte 30bb–80bb postflop.<br>• De igual forma, pagar IP en Turn con una gutshot oculta como <strong>9♠ 7♠</strong> en <strong>T♦ 8♣ 3♥ 2♠</strong> (bote 12bb, apuesta 4bb → necesitas 20%, tienes ~18% con 9 outs de gutshot+color o ~9% solo gutshot) exige calcular exactamente cuántas ciegas extra sacarás en River cuando caiga el <strong>6</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "IMPLIED ODDS IP",
        "cards": [
          "9d",
          "7d"
        ],
        "board": [
          "Tc",
          "8s",
          "3h"
        ],
        "note": "Gutshot al 6 IP: oculta a la vista del rival; cuando cae el 6 cobras apuestas grandes de Top Pair+."
      }
    },
    {
      "title": "14.2 · Penalización de Implied Odds Fuera de Posición (OOP)",
      "body": "Jugar <strong>OOP</strong> recorta severamente tus Implied Odds por un dilema estructural en el River:<br>• Si pagas en Turn desde BB con proyecto de color evidente (<strong>A♥ 8♥</strong> en <strong>K♥ 7♥ 2♣ J♠</strong>) fuera de Pot Odds directas y cae el <strong>3♥</strong> en River: si sales apostando (<em>donk lead</em>), el rival alerta foldea sus parejas simples; y si pasas para hacer <em>check-raise</em>, el rival simplemente pasa detrás (<em>check-back</em>) con sus manos medias y cobras <strong>0bb extra</strong>.<br>• Por tanto, OOP necesitas precios directos mucho más cercanos a tus Pot Odds reales o usar el <strong>semi-bluff</strong> antes de que tu mano quede cara arriba en el River.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💰 PROYECTO OCULTO IP",
        "leftText": "Cae tu carta en River, el rival apuesta o pasa y tú siempre tienes la opción de apostar valor.",
        "rightLabel": "🧱 PROYECTO OBVIO OOP",
        "rightText": "Cae el 3er corazón en River: si donkeas foldean, si pasas hacen check-back. Implied Odds mínimas."
      }
    }
  ],
  "14.3": [
    {
      "title": "14.3 · Fugas matemáticas: falacia del coste hundido e implícitas fantasma",
      "body": "Dos errores financieros arruinan el EV incluso de jugadores que conocen las fórmulas:<br>• <strong>Falacia del Coste Hundido (<em>Sunk Cost</em>):</strong> pensar 'ya metí 18bb en Flop y Turn, tengo que pagar 20bb en River'. Las fichas que ya entraron al centro pertenecen al bote, no a ti; en River tu decisión depende <strong>exclusivamente</strong> de si tu probabilidad de ganar supera las Pot Odds de esa apuesta final.<br>• <strong>Implied Odds fantasma con stacks cortos o proyectos obvios:</strong> pagar 8bb en Turn con 18% de equidad creyendo que cobrarás 25bb en River cuando al rival solo le quedan 10bb detrás o cuando el 4º diamante en la mesa congelará toda la acción.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "'Ya puse medio stack, no puedo foldear ahora': pagar River con 15% de éxito ante apuesta de 100% pot (pide 33.3%).",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Resetear la mente en cada calle: evaluar solo el coste nuevo frente al bote actual y los stacks restantes."
      }
    },
    {
      "title": "14.3 · Corrección técnica: auditar Reverse Implied Odds antes del Call",
      "body": "Antes de justificar un call marginal con Implied Odds, resta siempre tus <strong>Reverse Implied Odds (RIO)</strong>:<br>• Manos como <strong>K♣ T♦</strong> en <strong>K♠ 8♥ 4♣</strong> frente a triple barril, o proyectos al color bajo como <strong>6♦ 5♦</strong> en bote multiway, tienen RIO negativas: cuando NO mejoras pierdes tu call, y algunas de las veces que SÍ ligas tu color o segunda pareja pierdes el stack entero contra <code>A♦ X♦</code> o <code>AK</code>.<br>• Solo asigna Implied Odds positivas plenas cuando persigas jugadas cercanas a las <strong>Nuts y bien disimuladas</strong> (sets, escaleras internas con ambas cartas privadas o <em>nut flush draws</em>).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Verifica el stack real",
            "text": "Nunca puedes ganar más fichas de las que le quedan al stack efectivo más corto."
          },
          {
            "label": "2. Evalúa visibilidad",
            "text": "Cuanto más obvia sea la carta que completa tu proyecto, menos te pagarán al caer."
          },
          {
            "label": "3. Filtra Reverse Implied",
            "text": "Si al ligar aún puedes perder un bote gigante contra nuts superiores, tus implícitas son negativas."
          }
        ]
      }
    }
  ],
  "14.4": [
    {
      "title": "14.4 · Elasticidad de Pot Odds ante micro-bets vs overbets",
      "body": "El sizing rival modifica radicalmente la frontera matemática de defensa y el papel de las implícitas:<br>• <strong>Ante micro-apuestas (20%–33% pot):</strong> tus Pot Odds son tan generosas (<strong>14%–20%</strong> requerido) que manos con una simple gutshot, pareja baja o dos overcards limpias tienen call directo <strong>+EV</strong> casi sin necesitar implícitas.<br>• <strong>Ante apuestas grandes u overbets (100%–150% pot):</strong> necesitas <strong>33.3%–37.5%</strong> de equidad directa; además, como la apuesta ya devoró gran parte del stack restante, quedan menos fichas detrás en River, haciendo imposible pagar con proyectos débiles esperando implícitas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🪶 APUESTA 25%–33% POT",
        "leftText": "Exige solo 16.7%–20% de equidad: defiende amplio con gutshots, parejas débiles y backdoors IP.",
        "rightLabel": "💣 OVERBET 125%–150% POT",
        "rightText": "Exige 35.7%–37.5% de equidad y consume el SPR: foldea draws débiles y paga solo con bluff-catchers élite o combo draws."
      }
    },
    {
      "title": "14.4 · Ajustes explotativos de Implied Odds y Fold Equity por rival",
      "body": "Las variables humanas multiplican o anulan el EV teórico de tus proyectos y faroles:<br>• <strong>Contra un Recreacional Pasivo (<em>Calling Station</em>):</strong> tus <strong>Implied Odds se disparan</strong> (no sabe foldear top pair cuando completas tu escalera), pero tu <strong>Fold Equity cae cerca de cero</strong> → paga más proyectos baratos por valor futuro y elimina faroles puros.<br>• <strong>Contra un Nit / Reg tight-pasivo:</strong> tu <strong>Fold Equity sube</strong> por encima del umbral <code>B / (P + B)</code> en turns y rivers peligrosos, pero tus <strong>Implied Odds bajan</strong> porque foldeará disciplinadamente cuando se complete el proyecto evidente.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Vs Calling Station",
            "text": "Máximas Implied Odds al ligar; cero Fold Equity → no farolees, cobra valor pesado."
          },
          {
            "label": "2. Vs Nit disciplinado",
            "text": "Bajas Implied Odds en boards obvios; alta Fold Equity → ataca cartas de miedo con bluffs baratos."
          },
          {
            "label": "3. Vs Maníaco / LAG",
            "text": "En River sin más calles tus Pot Odds puras mandan: tus bluff-catchers medios suben mucho de EV."
          }
        ]
      }
    }
  ],
  "14.5": [
    {
      "title": "14.5 · Protocolo matemático en 3 pasos antes de pagar o farolear",
      "body": "Convierte cualquier spot de presión en una comparación numérica fría en menos de cinco segundos:<br>• <strong>Si enfrentas una apuesta:</strong> 1) Calcula <code>Pot Odds = Call / Bote_Final</code>, 2) Compáralas con tu <code>Equidad limpia</code> (Unidad 13), y 3) Si falta un 3%–7%, verifica si el stack restante y lo oculto de tu mano cubren <code>Extra = (Call / Equidad) - Bote_Final</code>.<br>• <strong>Si planeas un farol:</strong> calcula <code>FE_mín = Apuesta / (Bote + Apuesta)</code> y estima qué porcentaje del rango rival foldeará realmente a ese tamaño.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Precio exigido",
            "text": "Pot Odds para un Call, o Fold Equity mínima B/(P+B) para un Bluff."
          },
          {
            "label": "2. Equidad disponible",
            "text": "Tu % real de ganar al showdown (outs limpios × 2 o × 4, o % de faroles rivales en River)."
          },
          {
            "label": "3. Veredicto +EV",
            "text": "Si Equidad + Implícitas netas > Precio → Acción +EV. Si es menor → Fold sin remordimiento."
          }
        ]
      }
    },
    {
      "title": "14.5 · Síntesis ejecutiva de EV y números clave para la arena",
      "body": "Ten listos estos resultados inmediatos para los ejercicios de la Unidad 14:<br>• <strong>Pot Odds clave:</strong> 1/3 pot = <strong>20%</strong> | 1/2 pot = <strong>25%</strong> | 2/3 pot = <strong>28.6%</strong> | 1x pot = <strong>33.3%</strong> | 2x pot = <strong>40%</strong>.<br>• <strong>Fold Equity mínima de un farol puro:</strong> 1/3 pot = <strong>25%</strong> | 1/2 pot = <strong>33.3%</strong> | 3/4 pot = <strong>42.9%</strong> | 1x pot = <strong>50%</strong>. Una jugada con <strong>+0.5bb de EV</strong> repetida miles de veces construye toda tu banca.",
      "visual": "pot-odds-bar"
    }
  ],
  "15.1": [
    {
      "title": "15.1 · Frecuencias base del Hold'em e independencia estadística",
      "body": "Todo razonamiento probabilístico parte de conocer las <strong>frecuencias base (<em>base rates</em>)</strong> exactas de la baraja:<br>• Recibir una <strong>Pocket Pair</strong> preflop ocurre el <strong>5.88%</strong> de las veces (<code>3/51 = 1 de cada 17 manos</code>); recibir <strong>AA</strong> ocurre cada <strong>221 manos (0.45%)</strong>; recibir <strong>AK</strong> el <strong>1.21%</strong>; y flopear al menos un <strong>set o mejor</strong> con tu pareja de mano ocurre el <strong>11.76%</strong> (~1 de cada 8.5 flops).<br>• Dos cartas suited flopean color hecho solo el <strong>0.84%</strong> y proyecto de color (4 cartas) el <strong>10.94%</strong>; mientras que dos cartas no emparejadas conectan al menos una pareja en el Flop el <strong>~32.4%</strong> de las veces.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Pocket Pair: 5.9%",
            "text": "78 de 1.326 combos (AA es 0.45%). Flopear trío+ con pareja ocurre el 11.8% de las veces."
          },
          {
            "label": "2. Suited al Flop",
            "text": "Color hecho en Flop: 0.84%. Proyecto de color (9 outs): 10.9%. La mayoría de flops fallan."
          },
          {
            "label": "3. Dos cartas distintas",
            "text": "Conectan pareja o mejor en el Flop ~32.4% (~1 de cada 3 veces); fallan 2 de cada 3."
          }
        ]
      }
    },
    {
      "title": "15.1 · Teorema de Bayes en la mesa: Prior → Evidencia → Posterior",
      "body": "En póker nunca observas las cartas del rival, sino sus <strong>acciones y sizings</strong>; actualizar su rango calle a calle es aplicar el <strong>Teorema de Bayes</strong>:<br>• En forma de razón de probabilidades (<em>odds</em>): <strong><code>Odds_Posterior = Odds_Prior × Razón_de_Verosimilitud (LR)</code></strong>, donde <code>LR = P(Acción | Valor) / P(Acción | Farol)</code>.<br>• Ejemplo numérico: si llegas al River estimando que el rango rival trae <strong>50% valor y 50% faroles</strong> (<code>Odds_Prior = 1:1</code>), pero mete una <em>overbet</em> de 150% pot que un jugador de su perfil ejecuta <strong>3 veces más a menudo con valor que de farol</strong> (<code>LR = 3</code>), tus nuevas odds pasan a <code>3:1</code> → ahora tiene valor el <strong>75%</strong> de las veces y solo farol el <strong>25%</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Prior (Preflop)",
            "text": "Rango inicial por posición y frecuencia base (ej. UTG abre 16% = ~212 combos)."
          },
          {
            "label": "2. Evidencia (LR)",
            "text": "Cada check, call, sizing o timing filtra combos que nunca tomarían esa línea."
          },
          {
            "label": "3. Posterior (River)",
            "text": "Proporción actualizada de combos de valor vs farol que sobreviven hasta la última calle."
          }
        ]
      }
    }
  ],
  "15.2": [
    {
      "title": "15.2 · Lectura Bayesiana En Posición (IP): capitalizar rangos capeados",
      "body": "Estar <strong>IP</strong> te regala una pieza extra de evidencia bayesiana en cada calle antes de actuar:<br>• Supón que pagas en BTN vs apertura de CO y el board llega a <strong>A♠ T♦ 6♣ 2♥</strong>. CO hizo C-Bet en Flop y ahora hace <strong>Check en Turn</strong>.<br>• <strong>Actualización Bayesiana:</strong> como CO apostaría de nuevo la inmensa mayoría de sus <code>AK</code>, <code>AT</code>, <code>TT</code> y <code>66</code>, la verosimilitud de manos ultra-fuertes tras ese check cae en picado (su rango queda <strong>capeado</strong> en <code>Ax</code> débiles o parejas medias como <code>QQ/JJ/Tx</code>), permitiéndote presionar Turn y River con sizings grandes.",
      "visual": {
        "kind": "spotlight",
        "badge": "EVIDENCIA DE RANGO CAPEADO",
        "cards": [
          "Kd",
          "Qd"
        ],
        "board": [
          "As",
          "Td",
          "6c"
        ],
        "note": "Cuando el agresor OOP chequea Turn tras C-Bet en A-T-6, filtras la mayoría de sus dos pares+."
      }
    },
    {
      "title": "15.2 · Inferencia Fuera de Posición (OOP): interpretar líneas y sizings IP",
      "body": "Jugando <strong>OOP</strong> (ej. defiendes BB con <strong>K♠ Q♣</strong> en <strong>K♦ 8♠ 5♠</strong>), debes actualizar probabilidades a partir de los sizings que elige IP:<br>• En Flop haces check-call a 33% pot (el rango de BTN aún es amplísimo: <em>Prior</em> con muchos faroles, proyectos y parejas débiles). En Turn cae el <strong>2♣</strong> (ladrillo) y BTN dispara <strong>85% pot</strong>; en River cae el <strong>3♦</strong> (fallan proyectos de picas y <code>76/97</code>) y BTN empuja <strong>120% pot</strong>.<br>• Actualiza contando combos reales: ¿tu rival convierte parejas débiles en farol o solo farolea los proyectos fallidos? Si solo farolea parte de sus <em>missed flush draws</em> pero apuesta por valor todos sus <code>AA, AK, K8s, 88, 55</code>, calcula la proporción posterior antes de pagar por inercia.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📉 LÍNEA PASIVA RIVAL (B-X-B)",
        "leftText": "Bet Flop → Check Turn → Bet pequeña River: alta verosimilitud de valor fino medio o farol tardío débil.",
        "rightLabel": "📈 TRIPLE BARRIL CRECIENTE",
        "rightText": "33% Flop → 80% Turn → 125% River: polarización máxima; elimina manos medias del rango posterior."
      }
    }
  ],
  "15.3": [
    {
      "title": "15.3 · Fugas cognitivas: Falacia del Apostador y sesgo de anclaje",
      "body": "El cerebro humano sabotea las probabilidades reales mediante dos trampas psicológicas muy caras:<br>• <strong>Falacia del Apostador (<em>Gambler's Fallacy</em>):</strong> creer que porque llevas 30 manos sin conectar un flop o perdiste tres 80/20 seguidos 'ya toca ganar' o 'la baraja está fría'. La baraja <strong>no tiene memoria</strong>: cada reparto es un evento estadísticamente independiente.<br>• <strong>Sesgo de Anclaje (negar evidencia nueva):</strong> decidir en el Flop 'mi rival está faroleando' y negarte a actualizar tu probabilidad posterior en Turn y River cuando un jugador pasivo te sube o mete medio stack.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "'Llevo 12 proyectos de color fallados hoy, el próximo tiene que salir sí o sí': pagar fuera de odds en Turn.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Independencia total: con 9 outs en Turn tu probabilidad sigue siendo exactamente 9/46 = 19.6%, ni 1% más ni 1% menos."
      }
    },
    {
      "title": "15.3 · Corrección técnica: embudo de combos y negligencia de tasa base",
      "body": "Otro error clásico es la <strong>negligencia de la tasa base (<em>Base Rate Neglect</em>)</strong>: asustarte de un único combo exótico ('¿y si tiene Póker de cincos?') olvidando cuán raro era en su Prior:<br>• Con un <strong>5</strong> en la mesa (ej. <strong>K♠ 5♦ 5♣</strong>), solo queda <strong>1 combo</strong> posible de <code>55</code> en toda la baraja, frente a <strong>12 combos</strong> de <code>AK</code> o decenas de proyectos/parejas.<br>• Piensa siempre en <strong>embudo</strong>: el rango de un jugador en River NUNCA puede contener manos que habría foldeado o resubido en calles anteriores.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Respeta el embudo",
            "text": "Si el rival solo hizo Call preflop en BTN, descarta o reduce drásticamente AA/KK/AKs de su rango."
          },
          {
            "label": "2. Pesa por combos",
            "text": "Un set tiene 3 combos; una mano offsuit como AQo tiene 12 combos. No les des igual peso."
          },
          {
            "label": "3. Actualiza sin ego",
            "text": "Un check-raise en River de un jugador pasivo tiene LR altísimo hacia valor: foldea tu top pair."
          }
        ]
      }
    }
  ],
  "15.4": [
    {
      "title": "15.4 · Efecto de tus propios Blockers sobre la distribución posterior",
      "body": "Tus dos cartas privadas son información condicional cierta que modifica matemáticamente las combinaciones disponibles en manos del rival (<strong>efecto de remoción de cartas</strong>):<br>• En un board <strong>K♠ T♠ 7♦ 2♠ 4♣</strong>, tener el <strong>A♠</strong> en tu mano elimina de raíz <strong>todos los combos de Nut Flush (<code>A♠ X♠</code>)</strong> del rango rival, reduciendo sustancialmente su proporción posterior de manos de valor invencibles.<br>• A la inversa, pagar un farol en River teniendo tú las cartas de los proyectos fallidos (ej. pagar con <strong>Q♥ J♥</strong> en <strong>K♠ T♠ 4♦ 2♣ 7♥</strong> cuando querías que el rival faroleara <code>QJ</code>) es un error probabilístico porque <strong>bloqueas sus propios faroles</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "REMOCIÓN DE CARTAS (BLOCKER)",
        "cards": [
          "As",
          "Kd"
        ],
        "board": [
          "Qs",
          "Ts",
          "7d"
        ],
        "note": "Tener el A♠ elimina el 100% de los combos de proyecto/color máximo (A♠Xs) del rango rival."
      }
    },
    {
      "title": "15.4 · Calibrar la Razón de Verosimilitud (LR) según el perfil del rival",
      "body": "La misma apuesta de 100% del bote en River significa cosas opuestas según quién la ejecute:<br>• <strong>En un Nit o recreacional pasivo:</strong> su frecuencia de farol grande en River es ínfima (ej. apuesta valor 80% y farolea solo 5% de sus manos fallidas → <code>LR = 16</code>); incluso si su Prior tenía muchos proyectos, la probabilidad posterior de que lleve monstruo supera el <strong>90%</strong>.<br>• <strong>En un LAG hiperagresivo:</strong> sobre-farolea casi todos sus proyectos fallidos y aire (<code>LR ≈ 1</code> o incluso <code>< 1</code>), dejando tu probabilidad posterior mucho más favorable para hacer <em>bluff-catch</em>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🐑 RAISE EN RIVER DE PASIVO",
        "leftText": "LR extremo hacia nuts (dobles/set/color): su frecuencia de farol en esa línea es <5%. Fold disciplinado.",
        "rightLabel": "🐺 OVERBET DE LAG AGRESIVO",
        "rightText": "LR mucho más equilibrado: mantiene alta densidad de missed draws en su rango posterior."
      }
    }
  ],
  "15.5": [
    {
      "title": "15.5 · Protocolo Bayesiano de 3 pasos calle por calle",
      "body": "Reemplaza el 'creo que tiene X' por este proceso cuantitativo en tiempo real:<br>• <strong>1. Fija el Prior preflop</strong> según posición y acción (RFI, Call o 3-Bet) + <strong>2. Poda el rango en Flop y Turn</strong> según el sizing y la textura, descartando las manos que habrían subido o foldeado.<br>• <strong>3. Cuenta Valor vs Farol en River</strong> (ajustando por tus blockers) y compáralo con las Pot Odds que te pide la apuesta final.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Prior Preflop",
            "text": "¿Con qué abanico exacto de combos entró el rival a esta mano según su asiento?"
          },
          {
            "label": "2. Filtro de Calles",
            "text": "¿Qué porción de ese rango pasa, paga o apuesta grande en este Flop y Turn?"
          },
          {
            "label": "3. Conteo Posterior",
            "text": "En River: % de faroles sobrevivientes > Pot Odds exigidas → Call; si es menor → Fold."
          }
        ]
      }
    },
    {
      "title": "15.5 · Síntesis ejecutiva de probabilidad aplicada",
      "body": "Guarda estas cuatro verdades estadísticas para superar con nota los ejercicios de la Unidad 15:<br>• <strong>Frecuencias clave:</strong> Pocket pair = <strong>5.9%</strong> | Set en el Flop con pareja = <strong>11.8%</strong> | Flopear pareja con cartas desemparejadas = <strong>~32.4%</strong>.<br>• Cada mano es <strong>100% independiente</strong> de la racha previa, y toda acción grande de un rival pasivo multiplica la verosimilitud hacia valor: actualiza siempre tu estimación cuando llega evidencia nueva.",
      "visual": "pot-odds-bar"
    }
  ],
  "16.1": [
    {
      "title": "16.1 · Frecuencias óptimas de RFI (Raise First In) en 6-Max",
      "body": "Cuando la mano llega foldeada hasta ti, abrir subiendo se denomina <strong>RFI (Raise First In)</strong>; nunca entres limpeando en una mesa 6-Max con 100bb.<br>• Tus porcentajes base de apertura crecen geométricamente al reducirse los rivales por hablar: <strong>UTG/LJ ~15%–17%</strong> (~210 combos), <strong>MP/HJ ~20%–22%</strong> (~280 combos), <strong>CO ~27%–30%</strong> (~375 combos) y <strong>BTN ~43%–48%</strong> (~600 combos).<br>• En <strong>SB (mano foldeada hasta ti, solo queda BB)</strong> abres un <strong>~40%–44%</strong>: a pesar de enfrentar a un solo rival, no abres tanto como en BTN porque jugarás todo el postflop <strong>Fuera de Posición (OOP)</strong>.",
      "visual": "table-6max"
    },
    {
      "title": "16.1 · Sizings uniformes (2.5bb vs 3bb en SB) y matemática del robo",
      "body": "El sizing de apertura moderno busca maximizar la presión arriesgando lo mínimo posible sin telegrafiar la fuerza de tu mano:<br>• <strong>De UTG a BTN:</strong> usa un <strong>sizing uniforme (ej. 2.2bb–2.5bb)</strong> con todo tu rango. Variar el tamaño según tus cartas (abrir 4bb con AA y 2bb con 87s) regala lecturas gratuitas a rivales atentos.<br>• <strong>En SB vs BB:</strong> sube más grande, a <strong>3bb (o 3.5bb)</strong>, porque empeoras las Pot Odds de BB y reduces la frecuencia con la que BB te paga para jugar con posición sobre ti. A 2.5bb, un robo directo para ganar 1.5bb de ciegas solo necesita funcionar el <strong><code>2.5 / (2.5 + 1.5) = 62.5%</code></strong> de las veces incluso con 0% de equidad postflop.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. EP / MP (2.5bb)",
            "text": "UTG ~16% y MP ~21%: rangos compactos centrados en parejas, Suited Broadways y AQo+."
          },
          {
            "label": "2. CO / BTN (2.2–2.5bb)",
            "text": "CO ~28% y BTN ~45%: máxima presión sobre las ciegas aprovechando el botón postflop."
          },
          {
            "label": "3. SB vs BB (3.0bb)",
            "text": "SB ~42% a 3bb: sizing mayor para negar odds baratas a una BB que tendrá posición."
          }
        ]
      }
    }
  ],
  "16.2": [
    {
      "title": "16.2 · Construcción de RFI tardío En Posición (CO y BTN)",
      "body": "Desde <strong>BTN (~45% RFI)</strong> solo necesitas superar a dos ciegas y garantizas hablar último en Flop, Turn y River:<br>• Tu rango de apertura en BTN abarca todas las parejas (<code>22+</code>), todos los Ases suited (<code>A2s+</code>), la gran mayoría de Reyes y Damas suited (<code>K2s+</code>, <code>Q4s+</code>), conectores y gappers suited (<code>54s+</code>, <code>86s+</code>) y Ases/Broadways offsuit hasta <code>A2o–A5o/A7o+</code>, <code>K9o+</code>, <code>Q9o+</code>, <code>J9o+</code>.<br>• En <strong>CO (~28% RFI)</strong>, como el BTN aún puede 3-betearte con posición, recortas los reyes/damas suited más bajos y las manos offsuit frágiles (<code>K9o</code>, <code>A4o</code>), manteniendo un núcleo agresivo que roba ciegas y domina cuando BB paga.",
      "visual": {
        "kind": "spotlight",
        "badge": "RFI ESTÁNDAR EN BTN (2.5bb)",
        "cards": [
          "Ks",
          "7s"
        ],
        "board": [
          "Kd",
          "8c",
          "3s"
        ],
        "note": "K7s es fold claro en UTG, pero apertura automática y +EV en BTN: flopea top pair + backdoor flush IP."
      }
    },
    {
      "title": "16.2 · Disciplina RFI Fuera de Posición (UTG y guerra SB vs BB)",
      "body": "Cuando abres en <strong>UTG (~16%)</strong> o en <strong>SB (~42% a 3bb)</strong>, construyes el rango anticipando que jugarás OOP si te pagan:<br>• En <strong>UTG</strong> quedan 5 jugadores detrás: la probabilidad acumulada de que al menos uno despierte con una mano fuerte o te 3-betee IP es alta; por eso limitas las offsuit a <code>ATo+/KQo</code> y apoyas el rango en <code>55+/66+</code>, <code>A2s–A5s</code>, <code>ATs+</code> y <code>Suited Broadways/SC altos</code>.<br>• En <strong>SB (foldeada hasta ti)</strong> abres <strong>3bb</strong> con el ~42% superior y foldeas el resto (o implementas estrategia mixta avanzada), preparado para enfrentar 3-Bets frecuentes de una BB agresiva que tiene posición sobre ti.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🛡️ RFI UTG (~16% · 2.5bb)",
        "leftText": "5 rivales detrás y riesgo constante de jugar OOP: cero offsuit débiles (KJo/QJo/A9o fuera).",
        "rightLabel": "⚔️ RFI SB (~42% · 3.0bb)",
        "rightText": "Solo queda BB: rango amplio pero sizing de 3bb para compensar la desventaja posicional postflop."
      }
    }
  ],
  "16.3": [
    {
      "title": "16.3 · Fugas de EV en aperturas: open-limp, sizing tells y rango plano",
      "body": "Tres vicios preflop delatan inmediatamente a un jugador explotable en 6-Max:<br>• <strong>Open-limpear ('pagar 1bb para ver un flop barato'):</strong> renuncias al 100% de la posibilidad de ganar las ciegas sin flop, regalas check gratis a BB con cualquier basura y te expones a <em>iso-raises</em> IP.<br>• <strong>Rango plano y <em>sizing tells</em>:</strong> abrir el mismo ~24% en UTG (demasiado suelto, sufriendo 3-Bets constantes OOP) que en BTN (demasiado tight, regalando ciegas), o subir a 3.5bb con <code>JJ/AK</code> por miedo y a 2bb con manos especulativas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Abrir KTo y A8o en UTG a 3.5bb, y luego foldear K6s o J9s en BTN cuando la mesa llega limpia.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Respetar la pirámide posicional (16% → 21% → 28% → 45%) con un sizing fijo e ilegible por asiento."
      }
    },
    {
      "title": "16.3 · Corrección técnica: calibrar bordes de rango (Bottom of Range)",
      "body": "La diferencia entre un ganador y un jugador break-even está en cómo gestiona la <strong>frontera inferior (<em>bottom</em>)</strong> de cada rango RFI:<br>• En cada posición, tus manos frontera (ej. <code>55</code>, <code>A5s</code>, <code>T9s</code>, <code>ATo</code> en UTG; o <code>K9o</code>, <code>64s</code> en BTN) tienen un EV cercano a <strong>0bb</strong>: cualquier exceso de rake o de 3-Bets rivales las vuelve <strong>-EV</strong>.<br>• Si te sientes incómodo enfrentando 3-Bets constantemente, la solución NUNCA es hacer open-limp ni inflar el sizing a 4bb, sino <strong>recortar el 3%–5% inferior</strong> de tus combos offsuit en esa posición.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Elimina el Open-Limp",
            "text": "Si una mano no vale un RFI en tu posición (excepto estrategias GTO mixtas en SB), es Fold directo."
          },
          {
            "label": "2. Fija tu sizing estándar",
            "text": "Usa 2.5bb de UTG a BTN y 3bb en SB con el 100% de tus aperturas sin excepción."
          },
          {
            "label": "3. Vigila tus bordes",
            "text": "Las manos frontera valen ~0bb: recórtalas primero en mesas agresivas o con alto rake."
          }
        ]
      }
    }
  ],
  "16.4": [
    {
      "title": "16.4 · Ajustes de RFI por rake de microlímites, antes y stacks cortos",
      "body": "Los porcentajes teóricos de RFI asumen 100bb sin antes y rake moderado; debes ajustarlos al entorno real:<br>• <strong>En microlímites con rake alto:</strong> cada bote postflop sufre una comisión pesada, mientras que robar las ciegas preflop suele ser libre de rake (<em>no flop, no drop</em>); recorta ligeramente aperturas especulativas EP que ven muchos flops y prioriza robos limpios en CO/BTN.<br>• <strong>Con Antes en torneos o mesas con ante:</strong> hay mucho más dinero muerto en el centro (ej. 2.25bb–2.5bb en vez de 1.5bb), por lo que tus rangos de RFI <strong>se expanden un 5%–10%</strong> usando sizings pequeños (2bb–2.2bb); con stacks de 15bb–25bb prioriza cartas altas que soporten 3-Bet all-in.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💸 CASH MICROS (ALTO RAKE)",
        "leftText": "Sin antes y alto rake postflop: sé ligeramente más selectivo en EP y con manos que solo buscan implícitas.",
        "rightLabel": "🏆 TORNEOS CON ANTE (2.2bb)",
        "rightText": "Más dinero muerto en el bote: abre sizings de 2bb–2.2bb y amplía agresivamente tus robos en CO/BTN/SB."
      }
    },
    {
      "title": "16.4 · Ajustes explotativos de RFI según quién ocupa el BTN y las ciegas",
      "body": "Antes de abrir manos marginales, mira siempre a los jugadores en <strong>BTN, SB y BB</strong>:<br>• <strong>Ciegas Nits que foldean >65%–70% al robo:</strong> expande tu RFI en BTN hasta <strong>55%–65%</strong> y en SB hasta <strong>50%+</strong>; cada mano marginal imprime dinero automático solo con sus folds preflop.<br>• <strong>Recreacional muy loose en BB o LAG 3-bettor en BTN:</strong> si hay un LAG agresivo en BTN, cierra tus manos frontera en CO; si hay un recreacional en BB que paga todo, cambia basuras sin jugabilidad por manos que liguen parejas altas sólidas.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ciegas Nits / Tight",
            "text": "Amplía robos en CO, BTN y SB: ganas 1.5bb sin resistencia una y otra vez."
          },
          {
            "label": "2. LAG 3-bettor en BTN",
            "text": "Estrecha el bottom 5% de tu CO para que tu rango soporte mejor sus 3-Bets IP."
          },
          {
            "label": "3. Recreacional en BB",
            "text": "Abre por valor amplio en BTN con manos altas (K9o, QTo) que dominen sus calls débiles."
          }
        ]
      }
    }
  ],
  "16.5": [
    {
      "title": "16.5 · Protocolo preflop de 3 pasos para cada apertura RFI",
      "body": "Aplica esta rutina automática cada vez que la mano llegue limpia a tu asiento:<br>• <strong>1. Ubica tu base posicional</strong> (16% UTG, 21% MP, 28% CO, 45% BTN, 42% SB) + <strong>2. Escanea los asientos restantes</strong> (¿hay un 3-bettor agresivo en BTN o dos ciegas que foldean de más?).<br>• <strong>3. Ejecuta el sizing uniforme</strong> (2.5bb estándar, 3bb en SB) sabiendo de antemano si tu mano pagará, hará 4-Bet o foldeará ante un 3-Bet.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rango base",
            "text": "Verifica si tu mano entra en el % estándar de tu asiento (16 / 21 / 28 / 45 / 42)."
          },
          {
            "label": "2. Escaneo de izquierda",
            "text": "Expande si las ciegas son pasivas/nits; recorta bordes si hay 3-bettors agresivos detrás."
          },
          {
            "label": "3. Plan ante 3-Bet",
            "text": "Nunca abras a 2.5bb sin saber ya qué harás si el BTN o la BB te resuben a 8bb–10bb."
          }
        ]
      }
    },
    {
      "title": "16.5 · Mapa resumen de RFI 6-Max para la arena",
      "body": "Memoriza la escalera maestra de aperturas 6-Max (100bb) antes de lanzar los ejercicios:<br>• <strong>UTG: ~16% (2.5bb)</strong> → <strong>MP: ~21% (2.5bb)</strong> → <strong>CO: ~28% (2.5bb)</strong> → <strong>BTN: ~45% (2.5bb)</strong> → <strong>SB: ~42% (3.0bb)</strong>.<br>• Cero open-limps, cero cambios de tamaño según la fuerza de tu mano, y máxima agresividad desde CO y BTN.",
      "visual": "table-6max"
    }
  ],
  "17.1": [
    {
      "title": "17.1 · Matemática del descuento en BB frente a distintos sizings",
      "body": "La <strong>Ciega Grande (BB)</strong> ya tiene <strong>1bb invertida</strong> obligatoriamente y, frente a un único abridor, <strong>cierra la acción preflop</strong>. Eso le otorga Pot Odds únicas:<br>• <strong>Contra apertura a 2.0bb (min-raise):</strong> con SB foldeada (0.5bb muerta), pagas <strong>1.0bb</strong> para un bote final de <strong>4.5bb</strong> → necesitas solo <code>1 / 4.5 = 22.2%</code> de equidad.<br>• <strong>Contra 2.5bb:</strong> pagas <strong>1.5bb</strong> para un bote de <strong>5.5bb</strong> → necesitas <code>1.5 / 5.5 = 27.3%</code>. <strong>Contra 3.0bb:</strong> pagas <strong>2.0bb</strong> para un bote de <strong>6.5bb</strong> → necesitas <code>2.0 / 6.5 = 30.8%</code>.<br>• Sin embargo, como jugarás <strong>OOP</strong> (con EQR < 100%, ej. ~80%), necesitas más equidad bruta que ese número teórico (~33%–36% real vs 2.5bb) para que el call sea +EV.",
      "visual": "pot-odds-bar"
    },
    {
      "title": "17.1 · Por qué la SB usa estrategia '3-Bet o Fold' en mesas con rake",
      "body": "A diferencia de la BB, la <strong>Ciega Pequeña (SB)</strong> sufre tres desventajas letales cuando intenta simplemente pagar (<em>flat-call</em>) una apertura:<br>• 1) Solo puso 0.5bb (peor descuento: paga 2.0bb frente a 2.5bb), 2) <strong>NO cierra la acción</strong> (la BB detrás tiene incentivo enorme para hacer <em>squeeze</em> o entrar con posición relativa sobre SB), y 3) Jugará OOP toda la mano pagando <strong>rake</strong> en cada bote postflop.<br>• Por ello, en cash 6-Max moderno la estrategia óptima y más rentable en SB frente a una subida es <strong>3-Bet o Fold</strong>: o tomas la iniciativa para ganar el bote preflop sin rake, o te retiras.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚠️ SB (0.5bb PUESTA)",
        "rightLabel": "🛡️ BB (1.0bb PUESTA)",
        "leftText": "No cierra acción, peor precio y siempre OOP: aplica estrategia estricta de 3-Bet (~10%–16%) o Fold.",
        "rightText": "Cierra acción y goza de gran descuento: combina un rango amplio de Call con un rango polarizado de 3-Bet."
      }
    }
  ],
  "17.2": [
    {
      "title": "17.2 · Defensa de BB contra rangos tardíos (BTN 45%) vs tempranos (UTG 16%)",
      "body": "El mismo sizing de 2.5bb exige defensas radicalmente distintas en BB según el asiento que abrió, porque tu equidad depende de la anchura del rango rival:<br>• <strong>BB vs apertura de UTG (2.5bb, rango ~16%):</strong> UTG trae manos fortísimas; defiendes solo <strong>~25%–30% total</strong> (un ~4%–5% de 3-Bet muy polarizado y ~22%–25% de Call centrado en parejas, suited connectors y Broadways suited que no estén severamente dominadas, foldeando <code>KJo</code>, <code>ATo</code> o <code>QTo</code>).<br>• <strong>BB vs apertura de BTN (2.5bb, rango ~45%):</strong> BTN abre cientos de manos débiles; defiendes <strong>~55%–62% total</strong> (~12%–14% de 3-Bet y ~43%–48% de Call, incluyendo manos como <code>K6s</code>, <code>Q8s</code>, <code>J8o</code>, <code>97s</code> o <code>53s</code>).",
      "visual": {
        "kind": "compare",
        "leftLabel": "🔒 BB VS UTG (2.5bb)",
        "leftText": "Defensa selectiva (~27%): prioriza suited y parejas; foldea offsuit dominadas como A9o, KJo o QJo.",
        "rightLabel": "🔓 BB VS BTN (2.5bb)",
        "rightText": "Defensa amplia (~58%): el rango de 45% del BTN permite defender casi todo suited conectado y muchas offsuit medias."
      }
    },
    {
      "title": "17.2 · Defensa en Guerra de Ciegas: BB En Posición contra RFI de SB",
      "body": "Hay una única situación donde la BB juega <strong>En Posición (IP)</strong> durante toda la mano: cuando todos foldean y la <strong>SB abre (ej. a 3bb)</strong>.<br>• Al tener <strong>posición postflop (EQR > 100%) + 1bb de descuento + cierre de acción</strong>, puedes defender con suma comodidad cerca del <strong>55%–65%</strong> de tus manos frente a un robo de 3bb de SB.<br>• Paga IP con manos medias, parejas y proyectos suited para cobrar equidad en posición, y construye un rango de <strong>3-Bet IP a ~9bb (3x)</strong> mezclando valor fuerte (<code>JJ+, AQs+, AKo</code>) con manos de borde que juegan bien con iniciativa o bloquean su rango.",
      "visual": {
        "kind": "spotlight",
        "badge": "BB IP VS ROBO DE SB (3bb)",
        "cards": [
          "Jc",
          "9c"
        ],
        "board": [
          "Td",
          "8s",
          "3c"
        ],
        "note": "En BB vs SB tienes descuento Y posición: J9s defiende con enorme rentabilidad y flopea OESD + BDFD IP."
      }
    }
  ],
  "17.3": [
    {
      "title": "17.3 · Fugas de EV en las ciegas: sobre-foldear BB vs BTN y pagar en SB",
      "body": "Recuerda tu referencia contable: si foldearas el 100% de tus manos en las ciegas, tu winrate sería exactamente <strong>-100bb/100 en BB</strong> y <strong>-50bb/100 en SB</strong>. Todo resultado mejor que eso (ej. -30bb/100 en BB y -15bb/100 en SB) es ganancia neta rescatada.<br>• <strong>Fuga 1 (Overfolding en BB vs robo pequeño):</strong> foldear el 65%–70% de tu BB ante aperturas de 2bb–2.5bb del BTN permite que el rival imprima dinero robándote con el 100% de la baraja.<br>• <strong>Fuga 2 (Defensa ciega por orgullo y calls en SB):</strong> pagar 3.5bb de UTG en BB con <code>KTo</code> porque 'es mi ciega', o pagar subidas en SB con <code>QJo/88/KJs</code> invitando squeezes de BB.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Pagar en BB con A7o vs UTG 3bb (dominado y caro), pero foldear Q7s en BB vs BTN 2.2bb (barato y vivo).",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Ajustar la defensa exactamente al par (Posición que abre + Sizing utilizado), y usar 3-Bet/Fold en SB."
      }
    },
    {
      "title": "17.3 · Corrección técnica: escalar tu defensa de BB al décimo de ciega",
      "body": "Cada medio blind extra que añade el abridor cambia dramáticamente cuántas manos frontera de BB siguen siendo rentables:<br>• Si el BTN sube a <strong>2.0bb</strong> en lugar de <strong>3.0bb</strong>, tus Pot Odds bajan del 30.8% al 22.2%, por lo que debes defender aproximadamente un <strong>15%–20% más de manos</strong> ante 2bb que ante 3bb.<br>• Recorta siempre primero las <strong>offsuit desconectadas</strong> cuando el sizing rival sube a 3bb+, conservando las manos <strong>suited</strong> porque retienen mucha mejor realización de equidad OOP.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Vs 2.0bb–2.2bb",
            "text": "Precio de ganga (22%–25% Pot Odds): defiende muy ancho en BB para impedir robos gratis."
          },
          {
            "label": "2. Vs 2.5bb estándar",
            "text": "Defensa equilibrada: ~27% vs UTG, ~35% vs CO, ~55%–58% vs BTN."
          },
          {
            "label": "3. Vs 3.0bb–3.5bb+",
            "text": "Castigo de precio (>31% Pot Odds): foldea sin piedad el tercio inferior offsuit de tu defensa."
          }
        ]
      }
    }
  ],
  "17.4": [
    {
      "title": "17.4 · Defensa de BB en escenarios Multiway vs Heads-Up",
      "body": "Cuando un jugador abre (ej. MP a 2.5bb) y otro paga en medio (ej. BTN hace cold-call), tus Pot Odds numéricas en BB parecen aún mejores (pagas 1.5bb para un bote de 8bb = <strong>18.75%</strong>), ¡pero cuidado con la trampa de equidad!<br>• En un bote <strong>Multiway (3 jugadores)</strong> jugando OOP contra dos rivales, las manos de <strong>una pareja mediocre o cartas altas offsuit</strong> (<code>A9o</code>, <code>KJo</code>) realizan pésimamente su equidad y suelen estar dominadas.<br>• En cambio, las manos con <strong>potencial de Nuts multiway</strong> —pocket pairs pequeñas (<code>22–66</code> para set-mining), <code>Axs</code> (proyecto al color máximo) y <code>Suited Connectors</code>— se vuelven llamadas estrella.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🚫 EVITA EN BB MULTIWAY",
        "leftText": "KTo, QJo, A8o: en un bote de 3 vías OOP, flopear top pair sin kicker casi nunca soporta acción.",
        "rightLabel": "✅ PRIORIZA EN BB MULTIWAY",
        "rightText": "44, A3s, 87s: pagas solo 1.5bb para bote de 8bb buscando sets, nut flushes y escaleras contra dos stacks."
      }
    },
    {
      "title": "17.4 · Ajustes explotativos en ciegas frente a ladrones LAG vs Nits",
      "body": "Personaliza tu defensa de SB y BB según las tendencias reales del abridor:<br>• <strong>Contra un LAG que abusa del robo en BTN (>55%) y hace C-Bet automática:</strong> aumenta tu frecuencia de <strong>3-Bet desde SB y BB</strong> (llevándote el bote preflop) y defiende tus calls en BB preparando más <em>check-raises</em> en flops bajos y medios.<br>• <strong>Contra un Nit que solo abre el 25% incluso en BTN o hace sizings gigantes con monstruos:</strong> sobre-foldea tus manos marginales de BB sin culpa; no estás siendo explotado si su rango de robo está desprovisto de faroles.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Vs Ladrón hiperactivo",
            "text": "Contraataca con 3-Bets lineales/polarizados en SB y BB; no le dejes cobrar su botón gratis."
          },
          {
            "label": "2. Vs Nit temeroso",
            "text": "Foldea el borde inferior de BB y roba su propia BB sin piedad cuando te llegue limpia la mano."
          },
          {
            "label": "3. Vs Recreacional limp/min-raise",
            "text": "En BB cobra tu opción gratis o paga manos conectadas; aísla grande con tu rango de valor."
          }
        ]
      }
    }
  ],
  "17.5": [
    {
      "title": "17.5 · Protocolo de defensa de ciegas en 3 pasos",
      "body": "Antes de defender tu SB o BB frente a una subida, verifica estos tres parámetros en orden:<br>• <strong>1. ¿Estoy en SB o en BB?</strong> Si estás en SB, activa modo <strong>3-Bet o Fold</strong>; si estás en BB y cierras acción, evalúa Call vs 3-Bet vs Fold.<br>• <strong>2. ¿Quién abrió y a qué tamaño?</strong> Cruza el rango de esa posición (UTG 16% vs BTN 45%) con las Pot Odds exactas del sizing (2bb vs 2.5bb vs 3bb+) y descuenta un margen por jugar OOP.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Asiento y cierre",
            "text": "SB = 3-Bet o Fold. BB = Call con descuento o 3-Bet porque cierras la acción."
          },
          {
            "label": "2. Rango × Sizing",
            "text": "Abridor tardío + sizing chico = defensa ancha. Abridor EP + sizing 3bb = defensa estrecha."
          },
          {
            "label": "3. Jugabilidad Postflop",
            "text": "En igualdad de fuerza, quédate siempre con la mano suited/conectada y foldea la offsuit dominada."
          }
        ]
      }
    },
    {
      "title": "17.5 · Síntesis ejecutiva de defensa en SB y BB",
      "body": "Números esenciales para dominar los ejercicios de la Unidad 17:<br>• <strong>Pot Odds en BB (con SB foldeada):</strong> vs 2bb = <strong>22.2%</strong> | vs 2.5bb = <strong>27.3%</strong> | vs 3bb = <strong>30.8%</strong>.<br>• Tu objetivo en ciegas NO es ganar más de 0bb/100 (ya empezaste pagando -100bb/100 en BB y -50bb/100 en SB), sino <strong>perder mucho menos que foldeando</strong> mediante calls disciplinados en BB y 3-Bets quirúrgicos en SB y BB.",
      "visual": "table-6max"
    }
  ],
  "18.1": [
    {
      "title": "18.1 · Estructura de un 3-Bet: Rango Lineal (Merged) vs Polarizado",
      "body": "Un <strong>3-Bet</strong> es la tercera apuesta preflop (1ª las ciegas, 2ª el Open Raise, 3ª tu resubida) y puede construirse con dos arquitecturas distintas:<br>• <strong>Rango Polarizado (Valor Top + Faroles con Blocker, teniendo rango de Call en medio):</strong> se usa cuando <strong>ya tienes un rango rentable de Call</strong> (ej. en <strong>BB vs BTN</strong> o en <strong>BTN vs CO</strong> con ciertas manos). Pagas tus manos medias buenas y 3-beteas tus premios (<code>QQ+, AK</code>) junto a manos justo por debajo del umbral de call que tienen buenos blockers.<br>• <strong>Rango Lineal / Fusionado (<em>Merged</em>, el top continuo sin hueco de Call):</strong> se usa cuando <strong>NO quieres tener rango de Call</strong> (ej. desde <strong>SB vs CO/BTN</strong>) o cuando rivales recreacionales pagan demasiados 3-Bets con manos peores: 3-beteas <code>TT+, AQs+, AJs, KQs, ATs, KJs, AQo+</code> por valor puro y equidad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚡ 3-BET POLARIZADO (CON CALL)",
        "leftText": "Extremos del rango: Premios arriba + Bluffs con blocker abajo, dejando manos medias sólidas en el rango de Call.",
        "rightLabel": "🧱 3-BET LINEAL (SIN CALL / VALOR)",
        "rightText": "Bloque superior continuo (Premios + Broadways fuertes + parejas medias-altas): ideal en SB o vs rivales que pagan de más."
      }
    },
    {
      "title": "18.1 · Sizings de 3-Bet (3x IP vs 4x OOP) y combinatoria de Blockers",
      "body": "Tanto el tamaño de tu 3-Bet como la elección de tus faroles obedecen a matemáticas exactas:<br>• <strong>Sizings estándar (100bb):</strong> <strong>En Posición (IP) sube a ~3x</strong> la apertura (ej. vs 2.5bb → <strong>7.5bb</strong>); <strong>Fuera de Posición (OOP, desde SB o BB) sube a ~4x</strong> (ej. vs 2.5bb → <strong>10bb–11bb</strong>) para negar al rival un call barato con posición sobre ti.<br>• <strong>Matemática de Blockers (<code>Axs / Kxs</code>):</strong> sin información, existen <strong>6 combos de AA, 6 de KK y 16 de AK (28 combos top)</strong>. Cuando tienes en tu mano un As como <strong>A♠ 5♠</strong>, los combos posibles de <code>AA</code> bajan de 6 a <strong>3 (-50%)</strong> y los de <code>AK</code> de 16 a <strong>12 (-25%)</strong>, reduciendo drásticamente la probabilidad de recibir un 4-Bet de valor.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Sizing IP (~3x)",
            "text": "2.5bb → 7.5bb. Tu ventaja posicional ya castiga al abridor sin arriesgar fichas de más."
          },
          {
            "label": "2. Sizing OOP (~4x)",
            "text": "2.5bb → 10bb–11bb (más +1bb por cada caller extra). Fuerza errores caros a quien tiene posición."
          },
          {
            "label": "3. Poder del Blocker As",
            "text": "Tener un As corta AA a la mitad (6→3 combos) y AK un 25% (16→12), aumentando tus folds ganados."
          }
        ]
      }
    }
  ],
  "18.2": [
    {
      "title": "18.2 · Ejecución de 3-Bet En Posición (IP): presión desde BTN y CO",
      "body": "Hacer <strong>3-Bet IP</strong> (ej. en BTN a <strong>7.5bb</strong> frente a apertura de CO a 2.5bb) pone al abridor en una jaqueca estratégica:<br>• CO queda atrapado OOP en un bote grande con SPR bajo (~4.5 a 5.5) contra un rango que tiene iniciativa y habla último.<br>• Además de tu valor evidente (<code>JJ+, AK, AQs</code>), tus mejores 3-Bets de presión IP incluyen <strong>Suited Wheel Aces (<code>A5s, A4s</code>)</strong>, <strong>Suited Kings medios (<code>K9s, K8s</code>)</strong> que bloquean <code>KK/AK/KQ</code> y algunos <strong>Broadways offsuit de borde (<code>AQo, AJo, KQo</code>)</strong> que prefieren llevarse el bote ya en lugar de invitar squeezes de las ciegas.",
      "visual": {
        "kind": "spotlight",
        "badge": "3-BET IP A 7.5bb (BTN VS CO)",
        "cards": [
          "As",
          "4s"
        ],
        "board": [
          "Qd",
          "7s",
          "2s"
        ],
        "note": "A4s IP bloquea AA/AK preflop y, cuando CO paga, flopea proyectos al Nut Flush con posición."
      }
    },
    {
      "title": "18.2 · Ejecución de 3-Bet Fuera de Posición (OOP): SB lineal vs BB polarizada",
      "body": "Compara cómo difiere tu 3-Bet OOP a <strong>10bb–11bb</strong> desde las dos ciegas contra una apertura de CO o BTN a 2.5bb:<br>• <strong>Desde SB (estrategia Lineal / 3-Bet o Fold):</strong> como no tienes rango de call, metes en el 3-Bet todas tus manos fuertes y medias-altas jugables: <code>88+, ATs+, KTs+, QJs, JTs, AJo+, KQo</code> más algunos <code>A5s/A4s</code>.<br>• <strong>Desde BB (estrategia Polarizada):</strong> como manos tipo <code>KJs, QTs, 88, ATo</code> ya pagan rentablemente con descuento, tu 3-Bet combina valor fuerte (<code>TT+/JJ+, AQs+, AKo</code>) con faroles que necesitan iniciativa o jugabilidad extra (<code>A5s–A2s</code>, conectores bajos como <code>76s/65s</code> o blockers selectos contra robos tardíos).",
      "visual": {
        "kind": "compare",
        "leftLabel": "🗡️ SB VS BTN (LINEAL · 10bb)",
        "leftText": "Sin rango de flat-call: 3-beteas un bloque sólido del ~14%–16% superior para robar o dominar.",
        "rightLabel": "🎯 BB VS BTN (POLAR · 10.5bb)",
        "rightText": "Con amplio rango de call: 3-beteas tu cima de valor junto a bluffs con blockers/conectividad que maximizan EV subiendo."
      }
    }
  ],
  "18.3": [
    {
      "title": "18.3 · Fugas graves: mini-3-bets, polarizar contra stations y quemar manos buenas",
      "body": "Tres errores destrozan la rentabilidad del 3-Bet en partidas reales:<br>• <strong>Hacer 'mini-3-bets' OOP (ej. subir de 2.5bb a 5.5bb o 6bb desde BB):</strong> le regalas al abridor IP Pot Odds cercanas al <strong>25%–28%</strong> con posición asegurada, permitiéndole pagar rentablemente con casi el 100% de su rango.<br>• <strong>3-betear polarizado con basura (<code>A2o, K5o</code>) contra rivales que no foldean</strong> o, al revés, <strong>convertir una mano buena de call IP (<code>QJs, 99</code> en BTN vs UTG) en un 3-Bet sin plan</strong> que te obliga a foldear tu equidad cuando UTG mete 4-Bet.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "3-betear de 2.5bb a 6bb desde SB con K6o contra un recreacional que paga el 80% de los 3-Bets.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Subir a 10bb–11bb OOP y usar un rango 100% lineal de valor alto contra rivales que nunca foldean."
      }
    },
    {
      "title": "18.3 · Corrección técnica: respetar la posición del abridor y tener plan vs 4-Bet",
      "body": "Tu frecuencia y composición de 3-Bet siempre deben escalar en función de quién abrió:<br>• <strong>Contra UTG (rango 16%):</strong> tu rango de 3-Bet es estrechísimo (<strong>~4%–5%</strong>: <code>QQ+/KK+, AK</code> y una pizca de <code>A5s/AQs</code>), porque UTG rara vez foldea basura.<br>• <strong>Contra CO/BTN (rango 28%–45%):</strong> tu 3-Bet sube al <strong>10%–16%</strong>. Regla de oro: nunca hagas 3-Bet sin decidir antes del clic si tu mano es <strong>3-Bet / Call al 4-Bet</strong>, <strong>3-Bet / 5-Bet Shove</strong> o <strong>3-Bet / Fold disciplinado</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Adapta a la posición",
            "text": "Vs UTG 3-betea 4%–5% con sumo respeto; vs BTN expande a 12%–16% castigando su anchura."
          },
          {
            "label": "2. Cobra el recargo OOP",
            "text": "Nunca bajes de ~4x OOP con 100bb: haz que pagar con posición le salga verdaderamente caro."
          },
          {
            "label": "3. Protege la equidad",
            "text": "No conviertas manos con gran call IP en 3-Bet bluff si un 4-Bet te forzará a tirarlas."
          }
        ]
      }
    }
  ],
  "18.4": [
    {
      "title": "18.4 · Ajuste de sizings y manos de 3-Bet según profundidad de stacks",
      "body": "El tamaño efectivo de los stacks redefine tanto el sizing como los mejores candidatos de 3-Bet:<br>• <strong>Con 35bb–50bb:</strong> los sizings de 3-Bet bajan ligeramente (<strong>~2.5x IP, ~3.2x OOP</strong>) porque ya comprometen una fracción enorme del stack, y ganan peso los blockers con cartas altas (<code>AQ, AJ, KQ, A5s</code>) frente a conectores bajos que no tienen SPR suficiente para implícitas.<br>• <strong>Con 150bb–200bb (deep stack):</strong> sube tus sizings OOP a <strong>4.5x–5x</strong> y prioriza 3-Bets con manos <strong>suited capaces de hacer las Nuts</strong> (<code>A5s–A2s</code>, <code>Suited Connectors</code>, <code>Suited Broadways</code>), evitando 3-betear manos offsuit marginales que sufren con SPR alto.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚡ 40bb EFECTIVAS",
        "leftText": "Sizing contenido (2.5x–3x) y máxima prioridad a cartas altas y blockers (AK, AQ, KQs, TT+).",
        "rightLabel": "🏔️ 160bb EFECTIVAS",
        "rightText": "Sizing grande OOP (4.5x+) y prioridad a manos suited con potencial de Nuts postflop (A4s, 98s, KQs)."
      }
    },
    {
      "title": "18.4 · Explotación pura según el Fold to 3-Bet del rival",
      "body": "La estadística <strong>Fold to 3-Bet</strong> del rival determina inmediatamente si debes polarizar o fusionar:<br>• <strong>Rival que foldea >62%–65% al 3-Bet:</strong> cambia a un <strong>rango ultra-polarizado</strong> añadiendo muchos más 3-Bet bluffs con blockers (<code>A2s–A9s</code>, <code>K7s–K9s</code>, <code>AJo/KQo</code>); como tu 3-Bet arriesga ~7.5bb para ganar ~4bb (requiere ~65% folds sin siquiera contar equidad), sus folds directos te hacen ganar de forma automática.<br>• <strong>Rival que foldea <40% al 3-Bet (paga todo):</strong> <strong>elimina los 3-Bet bluffs débiles</strong> y cambia a un <strong>rango 100% lineal expandido por valor</strong> (<code>99+, AJs+, KQs, AQo+</code>) para jugar botes inflados dominando su rango de call.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Fold to 3-Bet > 65%",
            "text": "Polariza agresivamente con blockers Axs/Kxs: cobras las fichas muertas preflop sin lucha."
          },
          {
            "label": "2. Fold to 3-Bet < 40%",
            "text": "Cero faroles frágiles: fusiona un rango lineal fuerte (AJs, KQo, TT+) para extraer valor."
          },
          {
            "label": "3. 4-Bettor maníaco",
            "text": "Reduce bluffs descartables y tiende trampas pagando o pusheando más ligero con TT+, AQs, AK."
          }
        ]
      }
    }
  ],
  "18.5": [
    {
      "title": "18.5 · Protocolo de decisión en 3 pasos para construir tu 3-Bet",
      "body": "Antes de ejecutar cualquier 3-Bet en la mesa, recorre este árbol mental:<br>• <strong>1. Define la arquitectura (Lineal vs Polarizada):</strong> ¿tengo rango de Call en este asiento y foldea mi rival lo suficiente para polarizar, o debo ir lineal por valor?<br>• <strong>2. Verifica Blockers y Jugabilidad + 3. Fija Sizing exacto:</strong> prioriza manos suited con As o Rey, usa <strong>~3x IP (7.5bb)</strong> y <strong>~4x OOP (10bb–11bb)</strong>, y ten clara tu respuesta si vuelve un 4-Bet.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Lineal o Polar",
            "text": "Sin call / vs station → Lineal. Con call (BB/BTN) o vs foldeador → Polarizado."
          },
          {
            "label": "2. Blocker Check",
            "text": "¿Bloqueo AA/KK/AK con Axs o Kxs y conservo jugabilidad suited si me pagan?"
          },
          {
            "label": "3. Sizing 3x / 4x",
            "text": "3x estando IP, 4x estando OOP. Decide antes si eres 3B/Fold o 3B/Continue."
          }
        ]
      }
    },
    {
      "title": "18.5 · Síntesis ejecutiva de 3-Bet y Blockers",
      "body": "Claves maestras para acertar todos los spots de la Unidad 18:<br>• Un As en tu mano elimina el <strong>50% de combos de AA (6→3)</strong> y el <strong>25% de AK (16→12)</strong>.<br>• <strong>IP = ~3x | OOP = ~4x</strong>. Usa rangos <strong>lineales en SB y contra jugadores que pagan de más</strong>, y rangos <strong>polarizados desde BB (o IP con rango de call) y contra rivales que sobre-foldean</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "REY DEL 3-BET BLUFF",
        "cards": [
          "Ah",
          "5h"
        ],
        "board": [
          "Ks",
          "9h",
          "3h"
        ],
        "note": "A5s corta AA a la mitad preflop y retiene proyecto al color máximo + rueda cuando te pagan."
      }
    }
  ],
  "19.1": [
    {
      "title": "19.1 · Mecánica y sizing del Squeeze contra dinero muerto",
      "body": "Un <strong>Squeeze</strong> es un 3-Bet ejecutado después de que hubo un <strong>Open Raise + uno o más Cold-Calls</strong> (ej. CO abre a 2.5bb, BTN paga 2.5bb y tú estás en SB o BB).<br>• Es una de las jugadas con mayor EV del póker por doble motivo: hay un <strong>bote lleno de dinero muerto</strong> (6.5bb+ en el centro) y el jugador que solo pagó (<em>cold-caller</em>) tiene un <strong>rango capeado</strong> (casi nunca lleva <code>AA, KK, QQ, AK</code> porque habría hecho 3-Bet él mismo), viéndose atrapado en sándwich cuando el abridor original aún habla detrás.<br>• <strong>Regla exacta de sizing del Squeeze:</strong> <strong>En Posición usa <code>4x + 1x por cada caller</code></strong> (ej. vs 2.5bb + 1 call → ~10bb–11bb IP); <strong>Fuera de Posición usa <code>4.5x–5x + 1x por caller</code></strong> (ej. vs 2.5bb + 1 call → <strong>12bb–14bb OOP</strong>).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Dinero muerto extra",
            "text": "Las 2.5bb del caller aumentan el premio inmediato preflop en más de un 60%."
          },
          {
            "label": "2. Caller capeado",
            "text": "Quien solo pagó carece de premios top y queda en sándwich sin cerrar la acción."
          },
          {
            "label": "3. Sizing de Squeeze",
            "text": "Vs 2.5bb + 1 caller: sube a ~10.5bb IP y a ~12.5bb–14bb OOP para destruir sus Pot Odds."
          }
        ]
      }
    },
    {
      "title": "19.1 · Arquitectura del 4-Bet (Valor vs Bluff) y leyes de Botes Multiway",
      "body": "Cuando enfrentas un 3-Bet (ej. abriste a 2.5bb y te suben a 8bb–10bb) con 100bb, un <strong>4-Bet</strong> sube a <strong>~2.2x–2.5x</strong> el tamaño del 3-Bet (<strong>19bb–23bb</strong>), polarizándose en <strong>Valor puro (<code>QQ+/KK+, AK</code>)</strong> dispuestos a ir all-in, y <strong>4-Bet Bluffs con Blockers (<code>A5s, A4s, KQs/AQo</code> según posiciones)</strong> que foldean ante un 5-Bet shove.<br>• En el extremo opuesto, cuando varios jugadores pagan y el flop es <strong>Multiway (3+ jugadores)</strong>, la matemática cambia por completo: la <strong>carga mínima de defensa (MDF) se reparte entre todos los rivales</strong>, por lo que tu frecuencia de <strong>C-Bet y de farol cae drásticamente</strong> y el valor de <strong>una sola pareja se desploma</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🚀 4-BET POT (HEADS-UP · SPR ~1.3)",
        "leftText": "Rangos ultra-estrechos y polarizados: Top Pair o Overpair (AA/KK/AK) valen el stack entero.",
        "rightLabel": "👥 BOTE MULTIWAY (3–4 VÍAS)",
        "rightText": "Equidad repartida entre múltiples manos: una pareja simple vale poco; apuesta solo valor real y draws a las Nuts."
      }
    }
  ],
  "19.2": [
    {
      "title": "19.2 · Ejecución En Posición (IP): 4-Bet compacto y C-Bet multiway",
      "body": "Cuando abres en CO a 2.5bb y la BB te 3-betea a 10.5bb, estar <strong>IP</strong> te permite usar un sizing de 4-Bet contenido (<strong>~2.1x–2.3x → 22bb–24bb</strong>):<br>• Ese tamaño ya pone a los 3-Bet bluffs de BB fuera de odds sin arriesgar 30bb cuando BB sí despierta con <code>AA/KK</code>; además, IP también puedes pagar el 3-Bet con manos medias con gran realización (<code>AQs, KQs, JTs, TT, 99</code>).<br>• Y si juegas un bote <strong>Multiway IP</strong> (ej. en BTN contra MP y BB en <strong>K♠ 9♦ 6♣</strong> con <strong>K♣ J♣</strong>), aprovecha tu botón para hacer <strong>check-back y controlar el bote</strong> en vez de inflarlo con un kicker vulnerable contra dos rangos.",
      "visual": {
        "kind": "spotlight",
        "badge": "4-BET BLUFF CON BLOCKER",
        "cards": [
          "As",
          "5s"
        ],
        "board": [
          "Ah",
          "9d",
          "4c"
        ],
        "note": "A5s es el 4-Bet bluff ideal: bloquea AA/AK y aún conserva ~30% de equidad contra KK/QQ si te pagan."
      }
    },
    {
      "title": "19.2 · Ejecución Fuera de Posición (OOP): Squeeze desde ciegas y 4-Bet OOP",
      "body": "Las situaciones más lucrativas de <strong>Squeeze</strong> nacen desde <strong>SB y BB</strong> cuando un abridor tardío recibe un cold-call en BTN:<br>• Ejemplo real: CO abre 2.5bb, BTN paga 2.5bb y tú estás en <strong>BB con A♦ J♠ o K♥ Q♥</strong>. En lugar de pagar para jugar un bote de 3 vías OOP, lanzas un <strong>Squeeze a 13.5bb</strong>: castigas el rango ancho de CO y el rango capeado de BTN, ganando 6.5bb al instante la mayoría de las veces.<br>• Si eres tú quien abrió OOP (ej. MP abre 2.5bb y BTN te 3-betea a 7.5bb), tu <strong>4-Bet OOP sube más grande (~2.5x–2.7x → 19bb–21bb)</strong> para impedir que BTN pague barato con posición.",
      "visual": {
        "kind": "compare",
        "leftLabel": "😴 OVERCALL PASIVO EN BB",
        "leftText": "Con KQs o AJo tras CO open + BTN call: entras a un bote 3-way OOP sin iniciativa y dejas realizar equidad gratis.",
        "rightLabel": "💥 SQUEEZE A 13.5bb EN BB",
        "rightText": "Capturas las 6.5bb muertas con alta frecuencia o aíslas con iniciativa y SPR bajo."
      }
    }
  ],
  "19.3": [
    {
      "title": "19.3 · Fugas caras: C-Bet automática multiway y Squeezes cortos",
      "body": "Dos errores queman decenas de ciegas en botes grandes y multiway:<br>• <strong>Hacer C-Bet de farol por inercia contra 2 o 3 rivales:</strong> si cada rival tiene apenas un 35% de probabilidad de haber conectado algo en el flop, contra <strong>tres rivales</strong> la probabilidad de que <em>al menos uno</em> conecte es <code>1 - (0.65³) = 72.5%</code>. Tu farol automático choca contra un muro.<br>• <strong>Squeeze con sizing demasiado pequeño (ej. a 8bb frente a 2.5bb + call):</strong> cuando el abridor paga, el segundo jugador cierra la acción recibiendo Pot Odds de ensueño (~22%) en posición, arrastrándote a un bote gigante 3-way OOP.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Disparar C-Bet de 65% pot con AQo sin ligar en flop 9♠ 8♦ 5♣ contra tres rivales.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "Hacer Check sin complejos en botes Multiway cuando fallas: reserva apuestas para valor fuerte y draws a las Nuts."
      }
    },
    {
      "title": "19.3 · Corrección técnica: sizing chico en multiway y disciplina vs 4-Bet",
      "body": "Corrige tu juego en 4-Bets y botes multiway con tres reglas inquebrantables:<br>• <strong>En botes Multiway usa sizings pequeños (25%–33% pot)</strong> incluso con manos de valor/protección: como los rivales ya no pueden defender aire porque otros hablan detrás, una apuesta pequeña fuerza folds igual de bien arriesgando la mitad.<br>• <strong>En 4-Bet pots respeta las posiciones:</strong> un 4-Bet de UTG vs MP representa casi exclusivamente <code>KK+, AKs</code>; no te enamores de <code>JJ</code> o <code>AQo</code> ni hagas 4-Bet bluff con manos medias tipo <code>99</code> o <code>KJo</code> que desperdician su equidad y no bloquean <code>AA/KK</code>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Multiway = Sizing 25–33%",
            "text": "Arriesgas poco, cobras de proyectos y no te aíslas solo contra sets y dobles rivales."
          },
          {
            "label": "2. 4-Bet Bluff = Blockers",
            "text": "Usa A5s/A4s o AQo/KQo en guerra tardía; nunca uses parejas medias (88/99) como 4-Bet bluff."
          },
          {
            "label": "3. Respeta 4-Bet de EP",
            "text": "Contra un 4-Bet de UTG/MP, manos como AQo, AJs o TT son Folds disciplinados e inmediatos."
          }
        ]
      }
    }
  ],
  "19.4": [
    {
      "title": "19.4 · Umbral de compromiso por stack (40bb Shove vs 100bb 4-Bet no all-in)",
      "body": "La geometría del stack dicta si existe o no espacio para un 4-Bet que no sea all-in:<br>• <strong>Con 100bb:</strong> un 4-Bet a 21bb–23bb compromete ~22% de tu stack; si el rival empuja 5-Bet all-in a 100bb, aún puedes <strong>foldear rentablemente tus 4-Bet bluffs</strong> (porque pagar 78bb para bote 200bb exige <strong>39%</strong> de equidad y <code>A5s</code> tiene ~31% contra <code>KK+, AK</code>).<br>• <strong>Con 35bb–55bb:</strong> hacer un 4-Bet no all-in a 20bb deja menos de media apuesta del bote detrás y te deja matemáticamente comprometido (<em>pot-committed</em>); a esa profundidad, tu 4-Bet se convierte directamente en <strong>4-Bet All-in (Rip/Shove)</strong> con manos de alta equidad como <code>99+, AK, AQs</code>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 100bb (4-BET A ~22bb)",
        "leftText": "Espacio para tener 4-Bet/Fold con blockers (A5s): no estás comprometido ante el 5-Bet all-in.",
        "rightLabel": "🚀 45bb (4-BET SHOVE DIRECTO)",
        "rightText": "Sin espacio para 4-Bet/Fold: empuja all-in directamente con manos que realizan toda su equidad (TT+, AK, AQs)."
      }
    },
    {
      "title": "19.4 · Ajustes explotativos en Squeezes y 4-Bets según tendencias rivales",
      "body": "Identifica exactamente quién abrió y quién pagó antes de apretar el gatillo:<br>• <strong>Spot de oro para Squeeze:</strong> un <strong>LAG abre amplio</strong> en CO y un <strong>recreacional pasivo hace cold-call</strong> en BTN. Si el abridor foldea mucho ante 3-Bet, tu Squeeze captura el bote o aísla al recreacional en un bote grande con iniciativa.<br>• <strong>Contra un Nit que nunca hace 3-Bet bluff (<4% de 3-Bet total):</strong> tu frecuencia de <strong>4-Bet Bluff debe ser exactamente 0%</strong>. Paga en posición con parejas por set-mining si el stack da implícitas (regla del 15–20x), o foldea manos dominadas como <code>AQo/JJ</code> sin mirar atrás.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. LAG abre + Fish paga",
            "text": "Squeeze agresivo por valor lineal (ATs+, KQs, 99+, AJo+): castigas al LAG y aíslas al recreacional."
          },
          {
            "label": "2. 3-Bet de un Nit (<4%)",
            "text": "Cero 4-Bet bluffs: su rango es QQ+, AK. Foldea manos dominadas y evita quemar 22bb."
          },
          {
            "label": "3. Multiway con pasivos",
            "text": "Cero faroles creativos: apuesta valor directo con top pair+ buen kicker y proyectos monstruosos."
          }
        ]
      }
    }
  ],
  "19.5": [
    {
      "title": "19.5 · Protocolo en 3 pasos para Squeezes, 4-Bets y Multiway",
      "body": "Ordena tus decisiones en botes complejos con esta lista de verificación rápida:<br>• <strong>1. Preflop ante Open + Call (Squeeze):</strong> evalúa si el abridor es amplio, calcula el sizing completo (<code>4x + 1x/caller IP</code>, <code>5x + 1x/caller OOP</code>) y ataca el dinero muerto.<br>• <strong>2. Preflop ante 3-Bet (4-Bet) + 3. Postflop Multiway:</strong> solo haz 4-Bet bluff si el rival tiene suficientes 3-Bet bluffs y tu stack (~100bb) permite 4-Bet/Fold; y si el flop sale de 3+ jugadores, frena tus faroles y apuesta 25%–33% solo con ventaja real.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Squeeze Check",
            "text": "¿Hay dinero muerto + caller capeado? Usa sizing completo (11bb IP / 13.5bb OOP)."
          },
          {
            "label": "2. 4-Bet Check",
            "text": "¿El 3-bettor farolea lo bastante? Usa 2.2x–2.5x con premios (QQ+, AK) y blockers (A5s)."
          },
          {
            "label": "3. Multiway Check",
            "text": "3+ jugadores en el flop = menos faroles, sizing pequeño (33%) y respeto total a las subidas."
          }
        ]
      }
    },
    {
      "title": "19.5 · Síntesis ejecutiva de 4-Bets, Squeezes y Multiway",
      "body": "Resumen táctico antes de entrar a los ejercicios de la Unidad 19:<br>• <strong>Squeeze sizing (vs 2.5bb + 1 call):</strong> ~10.5bb–11bb IP | ~13bb–14bb OOP.<br>• <strong>4-Bet sizing (100bb):</strong> ~2.2x IP | ~2.5x OOP, combinando <code>QQ+/AK</code> con blockers <code>A5s/A4s</code>. En <strong>botes Multiway</strong>, una pareja pierde brillo, los proyectos deben ser a las <strong>Nuts</strong> y el farol puro se reduce al mínimo.",
      "visual": "actions-flow"
    }
  ],
  "20.1": [
    {
      "title": "20.1 · Taxonomía de Boards: Estáticos vs Dinámicos, Monocolor y Emparejados",
      "body": "No todos los flops se juegan igual: clasificar la textura en cuanto caen las tres cartas define toda tu estrategia postflop:<br>• <strong>Boards Estáticos / Secos (ej. K♠ 7♦ 2♣ o A♦ 8♣ 3♥):</strong> quien va delante en el Flop casi siempre sigue delante en el River; hay poquísimos proyectos que cambien las nuts en el Turn.<br>• <strong>Boards Dinámicos / Mojados (ej. J♥ T♥ 8♠ o 9♠ 8♣ 6♠):</strong> decenas de cartas en el Turn completan escaleras, colores o dobles parejas que invierten el liderazgo.<br>• <strong>Texturas especiales:</strong> los flops <strong>Monocolor (Q♠ 8♠ 4♠)</strong> y <strong>Emparejados (T♦ T♣ 5♥)</strong> reducen los proyectos disponibles y obligan a bajar sizings y proteger rangos de check.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🏜️ BOARD ESTÁTICO (K♠ 7♦ 2♣)",
        "leftText": "Las equidades cambian poco en Turn/River: ideal para C-Bet pequeña de alta frecuencia y pot control claro.",
        "rightLabel": "🌊 BOARD DINÁMICO (J♥ T♥ 8♠)",
        "rightText": "Muchas cartas cambian las nuts: exige proteger equidad con sizings grandes (66%–80%) y más checks."
      }
    },
    {
      "title": "20.1 · Ventaja de Rango (Equidad) vs Ventaja de Nuts: la brújula del solver",
      "body": "La teoría moderna separa dos ventajas independientes que gobiernan tu <strong>frecuencia</strong> y tu <strong>tamaño (sizing)</strong> de apuesta:<br>• <strong>Ventaja de Rango (Equidad media):</strong> dicta <strong>CON QUÉ FRECUENCIA</strong> apuestas. Si tu rango completo tiene 56%–60% de equidad contra el del rival (ej. abridor UTG vs BB en <strong>A♠ K♦ 4♣</strong>), puedes apostar a altísima frecuencia (incluso <em>range bet</em> de 25%–33%).<br>• <strong>Ventaja de Nuts (concentración del top 5% de manos más fuertes):</strong> dicta <strong>QUÉ TAN GRANDE</strong> puedes apostar. Solo quien posee de forma exclusiva o desproporcionada los sets altos, dobles máximas o escaleras nuts puede usar sizings grandes (75%–150% pot).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ventaja de Rango",
            "text": "¿Quién tiene más equidad promedio global? Mayor ventaja de rango → Mayor FRECUENCIA de apuesta."
          },
          {
            "label": "2. Ventaja de Nuts",
            "text": "¿Quién concentra los sets, dobles top y escaleras? Mayor ventaja de nuts → Mayor SIZING."
          },
          {
            "label": "3. Sin ninguna ventaja",
            "text": "Si el board favorece al defensor (ej. 6♠ 5♠ 4♦ para BB), tu frecuencia de check sube drásticamente."
          }
        ]
      }
    }
  ],
  "20.2": [
    {
      "title": "20.2 · Explotar Ventaja de Rango En Posición (IP): flops Broadway secos",
      "body": "Cuando abres en <strong>UTG o CO</strong> y la <strong>BB solo paga</strong>, recuerda que BB habría 3-beteado casi siempre <code>AA, KK, QQ, AK</code>, mientras que tú conservas el 100% de esos monstruos:<br>• Si el flop cae <strong>A♠ K♣ 6♦</strong> o <strong>K♦ Q♠ 3♣</strong>, posees simultáneamente una <strong>Ventaja de Rango abrumadora y toda la Ventaja de Nuts</strong> (<code>AA, KK, QQ, AK, KQ</code>).<br>• Estando <strong>IP</strong>, una <strong>C-Bet pequeña de rango (25%–33% pot)</strong> o un sizing medio-grande polarizado pone a la BB en el infierno: debe defender parejas bajas y gutshots contra un rango plagado de top pairs superiores, dobles y sets.",
      "visual": {
        "kind": "spotlight",
        "badge": "VENTAJA TOTAL DEL AGRESOR IP",
        "cards": [
          "Qh",
          "Jh"
        ],
        "board": [
          "As",
          "Kd",
          "4c"
        ],
        "note": "En A-K-4 rainbow el agresor tiene todos los AA/KK/AK que BB no tiene: C-Bet de 33% presiona con altísimo EV."
      }
    },
    {
      "title": "20.2 · Peligro en boards bajos conectados (7-6-4 / 8-5-3) y juego OOP",
      "body": "Observa qué ocurre cuando abres en <strong>UTG</strong> y te paga <strong>BB</strong> (o <strong>BTN</strong>) en un flop bajo y coordinado como <strong>6♠ 5♦ 4♣</strong> o <strong>7♥ 6♥ 3♠</strong>:<br>• UTG casi nunca abre <code>65o, 54s, 73s, 87o, 64s</code> ni siempre tiene <code>33/44</code>; en cambio, <strong>la BB sí contiene todos los sets bajos, todas las dobles parejas (<code>65s, 64s, 54s</code>) y la escalera hecha (<code>87, 32s</code>)</strong>.<br>• Aquí <strong>la Ventaja de Nuts pasa al defensor</strong>. Incluso si tienes <code>A♠ A♦</code> o <code>A♣ K♣</code>, no puedes hacer C-Bet ciega del 100%: debes <strong>chequear a alta frecuencia</strong> (especialmente si eres agresor OOP contra BTN) y respetar los <em>check-raises</em> de BB.",
      "visual": {
        "kind": "compare",
        "leftLabel": "👑 A♠ K♦ 5♣ (FAVORECE A UTG)",
        "leftText": "UTG domina equidad y nuts (AA, KK, AK). Alta frecuencia de C-Bet; BB solo puede defender pasivamente.",
        "rightLabel": "🧨 6♠ 5♠ 4♦ (FAVORECE A BB)",
        "rightText": "BB concentra 87s, 73s, 65s, 54s, 44. UTG pierde la ventaja de nuts y debe chequear gran parte de su rango."
      }
    }
  ],
  "20.3": [
    {
      "title": "20.3 · Fugas de EV: C-Bet de 1/3 universal en boards húmedos y pánico en monocolor",
      "body": "Aplicar una receta única sin leer el board genera dos fugas opuestas muy fáciles de castigar:<br>• <strong>Hacer C-Bet de 33% con todo tu rango en flops dinámicos bajos/medios (ej. 9♥ 8♥ 6♣):</strong> le das Pot Odds de 20% a todo tipo de proyectos y dobles rivales, y sufres una lluvia de <em>check-raises</em> que te obligan a foldear tu equidad.<br>• <strong>Sobre-apostar grande en boards Monocolor (ej. K♠ 9♠ 4♠) o Emparejados (8♦ 8♣ 3♥) con una pareja simple:</strong> en un flop monocolor, cuando apuestas 80% pot con <code>K♣ Q♦</code> sin pica, solo te pagan colores hechos, sets o proyectos con el <code>A♠</code>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Apostar 75% pot con A♦ K♣ (sin corazón) en flop Q♥ 8♥ 5♥: inflas el bote estando casi muerto cuando te pagan.",
        "rightLabel": "✅ LÍNEA SÓLIDA",
        "rightText": "En flops monocolor: reduce frecuencia de apuesta y usa sizing pequeño (~25%–33% pot), apoyándote en cartas de ese palo."
      }
    },
    {
      "title": "20.3 · Corrección técnica: casar siempre Frecuencia + Sizing con la textura",
      "body": "Sigue esta matriz de cuatro texturas para alinear tu estrategia con el equilibrio teórico:<br>• <strong>1. Alto y seco (A-8-2r, K-7-2r):</strong> alta frecuencia de apuesta, sizing pequeño (<strong>25%–33%</strong>).<br>• <strong>2. Medio/alto dinámico (J-T-6ss, Q-9-8ss):</strong> menor frecuencia de apuesta (más checks), sizing grande (<strong>66%–80%</strong>) con valor fuerte y buenos draws.<br>• <strong>3. Monocolor o Emparejado bajo (Q-7-3sss, 7-7-2r):</strong> sizing pequeño (<strong>25%–33%</strong>) con frecuencia moderada.<br>• <strong>4. Bajo muy coordinado (6-5-4ss) como abridor EP:</strong> alta frecuencia de <strong>Check</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Seco y Alto (K-7-2r)",
            "text": "Alta ventaja de rango, pocos proyectos → Apuesta muy frecuente y pequeña (25%–33%)."
          },
          {
            "label": "2. Dinámico (J-T-7ss)",
            "text": "Muchos proyectos vivos → Chequea manos medias y apuesta grande (66%–80%) tu rango polar."
          },
          {
            "label": "3. Monocolor / Doblado",
            "text": "Equidades polarizadas y pocos combos → Sizing pequeño (25%–33%) y control disciplinado."
          }
        ]
      }
    }
  ],
  "20.4": [
    {
      "title": "20.4 · Cómo cambian las ventajas en Botes 3-Bet y en el Turn",
      "body": "La ventaja de rango no es estática: depende del tipo de bote preflop y puede invertirse en el Turn:<br>• <strong>En un Bote 3-Bet (ej. BTN abre, SB 3-betea y BTN paga):</strong> los rangos ya son estrechos y ricos en Broadways; en un flop <strong>J♠ T♦ 9♣</strong> ambos jugadores tienen escaleras, sets y overpairs, mientras que en <strong>A♠ 7♦ 2♣</strong> el 3-bettor lineal tiene gran ventaja de <code>AA, AK, AQ</code>.<br>• <strong>Cambio de textura en Turn:</strong> un flop seco <strong>K♠ 8♦ 4♣</strong> pasa a ser dinámico si cae el <strong>7♦</strong> o <strong>9♦</strong>, y si se completa un proyecto en Turn (ej. cae el 3er corazón en <strong>J♥ 7♥ 2♣ 9♥</strong>), la ventaja suele desplazarse hacia quien tenía más <em>flush draws</em> en su rango de call del Flop.",
      "visual": {
        "kind": "spotlight",
        "badge": "CAMBIO DE VENTAJA EN TURN",
        "cards": [
          "Ad",
          "Kd"
        ],
        "board": [
          "Js",
          "7s",
          "2c"
        ],
        "note": "Si el Turn trae el 9♠ completando el color, frena con Top Pair/Overpair sin pica: el caller tenía todos los flush draws."
      }
    },
    {
      "title": "20.4 · Ajustes explotativos de C-Bet por textura según el rival",
      "body": "Combina tu lectura de textura con las tendencias reales de defensa del oponente:<br>• <strong>Contra rivales que no defienden suficiente ante C-Bet pequeña en flops secos (<em>overfolders</em>):</strong> abusa del <strong>range bet de 25%–33%</strong> en todos los tableros A-high y K-high secos; ganas el bote con cualquier dos cartas.<br>• <strong>Contra recreacionales inelásticos (pagan cualquier tamaño con pareja o gutshot):</strong> rompe la regla del sizing pequeño por valor → en <strong>K♠ 7♦ 2♣</strong> con <strong>A♣ K♣</strong>, apuesta <strong>70%–85% pot</strong> por valor directo porque te pagará igual con <code>K5</code> o <code>76</code>, y ahorra faroles puros.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 VS REG QUE SOBRE-FOLDEA",
        "leftText": "Explota boards secos y emparejados con micro-apuestas de 25%–33%: máxima ganancia a mínimo riesgo.",
        "rightLabel": "💰 VS RECREACIONAL INELÁSTICO",
        "rightText": "Descarta el range-bet con aire y sube tu sizing a 75%+ cuando tengas Top Pair fuerte+: maximiza valor."
      }
    }
  ],
  "20.5": [
    {
      "title": "20.5 · Protocolo de lectura de flop en 3 pasos antes de actuar",
      "body": "Nunca apuestes en el Flop mirando solo tus dos cartas; pasa el tablero por este escáner de tres preguntas:<br>• <strong>1. ¿Quién tiene la Ventaja de Rango?</strong> (¿Favorece las cartas altas del agresor o las cartas bajas/medias del defensor?) → Define tu <strong>frecuencia de apuesta vs check</strong>.<br>• <strong>2. ¿Quién tiene la Ventaja de Nuts y cuán dinámico es el board?</strong> → Define tu <strong>sizing</strong> (pequeño 25%–33% en seco/monocolor/doblado; grande 66%–80% en dinámico con ventaja de nuts).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿De quién es el rango?",
            "text": "A-K-4 favorece al abridor; 6-5-4 favorece al defensor en BB. Decide frecuencia."
          },
          {
            "label": "2. ¿Estático o Dinámico?",
            "text": "Estático/monocolor/emparejado → sizing chico (33%). Dinámico con nuts → sizing grande (75%)."
          },
          {
            "label": "3. ¿Dónde encaja mi mano?",
            "text": "Ubica tu mano en Valor Fuerte, Mano Media (check/pot control) o Semi-Bluff con equidad/backdoors."
          }
        ]
      }
    },
    {
      "title": "20.5 · Síntesis ejecutiva de Texturas y Ventajas para la arena",
      "body": "Principios definitivos para cerrar el bloque de Unidades 11 a 20:<br>• <strong>Ventaja de Rango = Frecuencia</strong> de apuesta | <strong>Ventaja de Nuts + Dinamismo = Tamaño (Sizing)</strong> de apuesta.<br>• Como agresor preflop, domina los boards altos y secos con sizings contenidos, respeta los boards bajos conectados donde BB acumula sets, dobles y escaleras, y reevalúa siempre el tablero cuando el Turn completa proyectos.",
      "visual": "streets-flow"
    }
  ],
  "21.1": [
    {
      "title": "21.1 · C-Bet de rango (33%) vs C-Bet polarizada (66%–75%)",
      "body": "La <strong>C-Bet (Apuesta de Continuación)</strong> capitaliza la ventaja que traes como agresor preflop, pero su tamaño depende de quién domina el tablero:<br>• <strong>Sizing pequeño (25%–33% Pot):</strong> se usa con alta frecuencia cuando tienes <strong>ventaja de rango</strong> clara (ej. boards secos A-high o K-high); niegas equidad barata a todo el rango defensor.<br>• <strong>Sizing grande (66%–75% Pot):</strong> se usa con menor frecuencia cuando el board es coordinado y necesitas <strong>polarizar</strong> entre manos muy fuertes y semifaroles de alta equidad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚡ C-BET 33% (DE RANGO)",
        "leftText": "Alta frecuencia (70%–90%) en flops secos favorables al agresor (K♦ 7♠ 2♣). Presiona aire y parejas débiles arriesgando poco.",
        "rightLabel": "🎯 C-BET 75% (POLARIZADA)",
        "rightText": "Baja/media frecuencia (30%–45%) en flops dinámicos (J♥ T♠ 6♥). Cobra caro a proyectos con tu valor fuerte y tus mejores draws."
      }
    },
    {
      "title": "21.1 · Arquitectura y protección del rango de Check-Back",
      "body": "Si apuestas el 100% de tus manos fuertes en el Flop, tu línea de <strong>Check-Back</strong> queda indefensa y cualquier rival atento te robará el Turn con apuestas grandes.<br>• <strong>Núcleo del Check-Back:</strong> parejas medias (como 99–JJ en flop K-high o A-x débiles en flop A-high) que ganan cómodamente un bote mediano pero sufren si inflan el bote.<br>• <strong>Protección y trampas:</strong> incluye ocasionalmente <em>top sets</em> o <em>nut flushes</em> al pasar para castigar las Probe Bets rivales en el Turn.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VALOR FUERTE + DRAWS",
            "text": "Alimentan tu rango de C-Bet para construir botes grandes desde el Flop."
          },
          {
            "label": "2. SHOWDOWN VALUE MEDIO",
            "text": "Va al Check-Back para controlar el bote, realizar equidad y cazar faroles en Turn."
          },
          {
            "label": "3. TRAMPAS Y AIRE PURO",
            "text": "Un pequeño % de monstruos protege tu Check-Back mientras rindes tus peores manos sin backdoors."
          }
        ]
      }
    }
  ],
  "21.2": [
    {
      "title": "21.2 · Ejecución En Posición (IP): C-Bet y Delayed C-Bet",
      "body": "Actuando <strong>En Posición (IP)</strong> (ej. BTN vs BB) controlas el tamaño del bote y realizas mucha más equidad que tu rival:<br>• En texturas secas altas puedes apostar <strong>33% del bote</strong> con casi todo tu rango porque la BB carece de KK, AA, AK y muchos Reyes fuertes.<br>• Con manos medias vulnerables como segundas parejas o Ases altos fuertes, pasar en Flop habilita la <strong>Delayed C-Bet</strong>: si la BB vuelve a pasar en el Turn, apuestas ahí por valor fino o robo con información extra.",
      "visual": {
        "kind": "spotlight",
        "badge": "BTN IP VS BB · DELAYED C-BET",
        "cards": [
          "Qd",
          "Jc"
        ],
        "board": [
          "Kh",
          "Jd",
          "4s"
        ],
        "note": "Segunda pareja IP en K-J-4r: Check-Back en Flop controla el bote y prepara Delayed C-Bet o call cómodo en Turn."
      }
    },
    {
      "title": "21.2 · Ejecución Fuera de Posición (OOP): selectividad y defensa",
      "body": "Cuando abres en UTG/CO y te paga el <strong>BTN en posición</strong>, o juegas bote 3-beteado desde SB, tu ventaja posicional desaparece:<br>• <strong>Baja tu frecuencia de C-Bet OOP:</strong> el rival en posición flotará tus apuestas pequeñas con facilidad y te pondrá bajo presión en Turn y River.<br>• Construye desde el Flop un rango sólido de <strong>Check-Call OOP</strong> con top pairs de kicker medio y overpairs ocasionales para no ser atropellado cada vez que pasas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📍 AGRESOR IP (BTN vs BB)",
        "leftText": "Alta realización de equidad. Puede C-betear 33% con alta frecuencia y decidir gratis si ver el Turn cuando pasa.",
        "rightLabel": "🛡️ AGRESOR OOP (CO vs BTN)",
        "rightText": "Menor frecuencia de C-Bet. Debe pasar más a menudo y proteger su rango de Check con manos capaces de hacer Check-Call."
      }
    }
  ],
  "21.3": [
    {
      "title": "21.3 · Fugas críticas: Auto-C-Bet ciego y Check-Back vacío",
      "body": "Dos errores opuestos destruyen el winrate en el Flop de jugadores intermedios:<br>• <strong>Auto-C-Betear en flops bajos conectados (7♠ 6♠ 5♦):</strong> la Ciega Grande tiene todas las dobles parejas, escaleras y sets que tú ni siquiera abres desde posiciones tempranas, exponiéndote a Check-Raises devastadores.<br>• <strong>Pasar solo cuando no ligaste nada:</strong> si tu Check-Back contiene únicamente aire rendido, regalas el bote automáticamente ante cualquier apuesta rival en el Turn.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Hacer C-Bet automática del 75% con A♣ K♦ en 7♠ 6♠ 5♦ contra BB y terminar foldeando ante un Check-Raise agresivo.",
        "rightLabel": "✅ EJECUCIÓN PRO",
        "rightText": "Hacer Check-Back en 7-6-5 con overcards para realizar equidad gratis y mantener parejas altas/sets en el rango de check."
      }
    },
    {
      "title": "21.3 · Corrección técnica: equilibrio de frecuencias y backdoors",
      "body": "Para sellar ambas fugas necesitas criterios objetivos de selección antes de tocar tus fichas:<br>• Elige tus faroles de C-Bet pequeña priorizando <strong>backdoor flush draws y backdoor straight draws</strong> (ej. Q♥ J♥ en A♠ 8♥ 3♦), que ganan equidad real para un segundo barril en muchos Turns.<br>• Reserva en tu <strong>Check-Back</strong> al menos un bloque de manos hechas medias (88–TT en flops con una figura, top pairs débiles) capaces de pagar dos calles sin miedo.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. AUDITA LA VENTAJA",
            "text": "Si el defensor concentra más dobles/sets que tú (flops 5-6-7 o 8-7-4), frena tu C-Bet drásticamente."
          },
          {
            "label": "2. FILTRA POR BACKDOORS",
            "text": "Apuesta manos sin par que tengan proyectos de color o escalera a dos cartas para poder continuar en Turn."
          },
          {
            "label": "3. BLINDA TU CHECK",
            "text": "Mezcla segundas parejas, As-alto fuerte y algún monstruo lento en tu línea de Check."
          }
        ]
      }
    }
  ],
  "21.4": [
    {
      "title": "21.4 · Adaptación por textura del board y profundidad (SPR)",
      "body": "El tablero y el <strong>SPR</strong> dictan qué tamaño de C-Bet maximiza el EV de tu rango global:<br>• <strong>Boards secos altos (A-8-2r, K-7-3r) o emparejados (Q-Q-5):</strong> 25%–33% Pot a frecuencia muy alta; al rival le resulta casi imposible alcanzar el umbral de defensa.<br>• <strong>Boards monocolor (K♠ 9♠ 4♠):</strong> baja el tamaño a 25%–33% y reduce la frecuencia; nadie quiere inflar un bote enorme sin el color máximo.<br>• <strong>Boards medios dinámicos con SPR alto (J♥ T♦ 7♠):</strong> sube a 66%–75% con un rango selectivo y polarizado.",
      "visual": {
        "kind": "spotlight",
        "badge": "TEXTURA MONOCOLOR · SIZING 25-33%",
        "cards": [
          "As",
          "Kd"
        ],
        "board": [
          "Qs",
          "8s",
          "3s"
        ],
        "note": "Con A♠ bloqueando el nut flush y dos overcards: C-Bet pequeña de 30% presiona todo el rango sin inflar de más."
      }
    },
    {
      "title": "21.4 · Desviaciones explotativas frente a perfiles del pool",
      "body": "Una vez dominas la base teórica, ajusta tus frecuencias de C-Bet al error específico de tu oponente:<br>• <strong>Contra rivales Fit-or-Fold (foldean >55% a la C-Bet):</strong> apuesta 33% con el 100% de tu aire; imprimes dinero automático porque solo continúan cuando ligan par o proyecto fuerte.<br>• <strong>Contra agresivos al Check-Raise:</strong> pasa más manos vulnerables con equidad (overcards + gutshot) para negarles el Check-Raise y apuesta por valor manos dispuestas a pagar o 3-betear el Flop.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 VS RIVAL FIT-OR-FOLD",
        "leftText": "Expande tu C-Bet pequeña (33%) con todo tu aire: cada vez que foldea de más, tu farol genera ganancia inmediata.",
        "rightLabel": "🪤 VS MANÍACO DEL CHECK-RAISE",
        "rightText": "Reduce C-Bets marginales, usa Check-Back con proyectos medios y deja que se estrelle contra tus top pairs fuertes."
      }
    }
  ],
  "21.5": [
    {
      "title": "21.5 · Protocolo de decisión rápida en 3 pasos antes de C-betear",
      "body": "Antes de lanzar una apuesta de continuación por costumbre, ejecuta este chequeo mental de tres segundos en cada Flop:<br>• <strong>Paso 1 (Rango y Nuts):</strong> ¿Quién tiene más overpairs, top pairs fuertes, sets y dobles en esta textura?<br>• <strong>Paso 2 (Frecuencia y Sizing):</strong> Ventaja amplia y seca → 33% frecuente; board húmedo disputado → 75% selectivo o Check.<br>• <strong>Paso 3 (Plan ante respuesta):</strong> Define de antemano si pagarás un Check-Raise y qué Turns continuarás apostando.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ¿QUIÉN DOMINA?",
            "text": "Evalúa ventaja de rango (promedio de manos) y ventaja de nuts (sets, dobles, escaleras)."
          },
          {
            "label": "2. ELIGE EL SIZING",
            "text": "33% para presionar rangos amplios en seco; 66%–75% para cobrar equidad en tableros húmedos."
          },
          {
            "label": "3. PROTEGE EL CHECK",
            "text": "Si tu mano prefiere un bote mediano, haz Check-Back y prepárate para jugar Delayed C-Bet o Bluff-Catch."
          }
        ]
      }
    },
    {
      "title": "21.5 · Síntesis maestra: C-Bet (Continuación) y Check-Back",
      "body": "Dominar el Flop como agresor no consiste en apostar siempre, sino en <strong>coordinar tu rango de apuesta con tu rango de Check-Back</strong>.<br>• Una C-Bet de 33% bien calibrada asfixia al defensor en boards secos, mientras que una C-Bet polarizada de 75% castiga proyectos en boards dinámicos.<br>• Cuando proteges tu Check-Back con parejas medias y algunas trampas, te vuelves imposible de leer tanto cuando apuestas como cuando pasas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚔️ LÍNEA DE C-BET",
        "leftText": "Construye bote con valor, niega equidad rival y aprovecha backdoors para sostener la iniciativa hacia el Turn.",
        "rightLabel": "🛡️ LÍNEA DE CHECK-BACK",
        "rightText": "Controla varianza con showdown value medio, realiza equidad gratis IP y habilita Delayed C-Bets rentables."
      }
    }
  ],
  "22.1": [
    {
      "title": "22.1 · Fórmula MDF y umbrales matemáticos contra cada sizing",
      "body": "La <strong>MDF (Minimum Defense Frequency)</strong> calcula qué fracción mínima de tu rango debes continuar (pagando o subiendo) para que el agresor no gane dinero automático faroleando con cualquier par de cartas:<br>• Fórmula exacta: <strong>MDF = Bote ÷ (Bote + Apuesta)</strong>.<br>• Referencias clave en mesa: ante <strong>33% Pot → MDF 75%</strong>; ante <strong>50% Pot → MDF 67%</strong>; ante <strong>75% Pot → MDF 57%</strong>; ante <strong>100% Pot → MDF 50%</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. APUESTA 33% POT",
            "text": "MDF = 1 / (1 + 0.33) = 75%. Debes defender amplio con pares, proyectos y backdoors."
          },
          {
            "label": "2. APUESTA 75% POT",
            "text": "MDF = 1 / (1 + 0.75) = 57%. Filtras manos débiles y continúas con pares sólidos y buenos draws."
          },
          {
            "label": "3. APUESTA 100% POT",
            "text": "MDF = 1 / (1 + 1.00) = 50%. Solo la mitad superior de tu rango necesita continuar."
          }
        ]
      }
    },
    {
      "title": "22.1 · Cuándo defender por debajo de MDF y reparto Call vs Raise",
      "body": "La MDF asume que los faroles rivales tienen <strong>0% de equidad</strong> y que las cartas restantes no existen; por eso en Flop y Turn <strong>no siempre se defiende el 100% de la MDF teórica</strong>:<br>• <strong>Desventaja severa de rango:</strong> en un flop A♠ K♦ 9♣ (UTG vs BB), el agresor tiene tanta ventaja de equidad que la BB debe <em>overfoldear</em> ligeramente respecto a MDF.<br>• Tu defensa total se divide en dos armas: <strong>Call</strong> (manos medias y proyectos con odds) y <strong>Check-Raise</strong> (valor fuerte + semifaroles).",
      "visual": {
        "kind": "compare",
        "leftLabel": "📉 BOARD A♠ K♦ 9♣ (UTG vs BB)",
        "leftText": "Desventaja masiva de rango para BB: se permite defender menos que MDF y casi sin Check-Raises.",
        "rightLabel": "📈 BOARD 8♥ 6♥ 4♣ (BTN vs BB)",
        "rightText": "Equidad pareja y ventaja de dobles/sets para BB: se cumple MDF completa con alta frecuencia de Check-Raise."
      }
    }
  ],
  "22.2": [
    {
      "title": "22.2 · Ejecución En Posición (IP): el arte técnico del Float",
      "body": "Hacer <strong>Float</strong> consiste en igualar una C-Bet <strong>En Posición</strong> con una mano que aún no es pareja fuerte, pero posee equidad viva y potencial para ganar el bote en calles futuras:<br>• Los mejores candidatos al Float combinan <strong>overcards + gutshot o doble backdoor</strong> (ej. A♣ T♣ en Q♣ 8♦ 4♠ frente a C-Bet de 33%).<br>• Si el agresor OOP frena y pasa en el Turn, tu posición te permite robar el bote cuando tu mano no mejoró o cobrar gratis tu equidad cuando cae un proyecto.",
      "visual": {
        "kind": "spotlight",
        "badge": "FLOAT IP EN EL BOTÓN",
        "cards": [
          "Ac",
          "Tc"
        ],
        "board": [
          "Qc",
          "8d",
          "4s"
        ],
        "note": "Contra C-Bet de 33% OOP: A♣ T♣ tiene As vivo, backdoor al color máximo y backdoor a escalera J-9 — Float ideal IP."
      }
    },
    {
      "title": "22.2 · Ejecución Fuera de Posición (OOP): construcción del Check-Raise",
      "body": "Defendiendo la Ciega Grande (OOP), si solo pagas tus monstruos y nunca subes, el agresor IP realiza el 100% de su equidad gratis. Construye un <strong>Check-Raise polarizado</strong>:<br>• <strong>Rama de valor:</strong> sets, dobles parejas y ocasionalmente top pair top kicker en boards bajos donde quieres negar equidad.<br>• <strong>Rama de semifarol:</strong> proyectos abiertos (OESD, flush draws) y <strong>gutshots + backdoor flush draw</strong>, que tienen outs limpios para superar a top pair y bloquean continuaciones.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VALOR DE CHECK-RAISE",
            "text": "Sets (55 en J-8-5) y dobles parejas que quieren construir un bote grande antes de que el board se complique."
          },
          {
            "label": "2. SEMIFAROLES AGRESIVOS",
            "text": "Flush draws, OESD y gutshots con overcards/backdoors que ganan fold equity inmediata + outs al Turn."
          },
          {
            "label": "3. RANGO DE CHECK-CALL",
            "text": "Top pairs, segundas parejas y proyectos medios con precio directo que mantienen protegido tu rango de call."
          }
        ]
      }
    }
  ],
  "22.3": [
    {
      "title": "22.3 · Fugas críticas: foldear de más al 33% o defender basura muerta",
      "body": "La defensa postflop se rompe cuando te vas a cualquiera de los dos extremos:<br>• <strong>Foldear 50%+ ante apuestas de 25%–33% Pot:</strong> conviertes cualquier C-Bet rival con aire total en una máquina de imprimir ciegas sin riesgo.<br>• <strong>Pagar MDF con manos dominadas sin backdoors:</strong> defender K♠ 3♦ en Q♥ 9♥ 5♣ ante una apuesta de UTG solo porque 'tengo un Rey' te mete en problemas de dominación inversa sin proyectos salvadores.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Foldear tercera pareja o gutshot + backdoor ante 33% Pot, o pagar con cartas desconectadas sin ningún backdoor.",
        "rightLabel": "✅ EJECUCIÓN PRO",
        "rightText": "Alcanzar tu cuota de defensa eligiendo manos con conectividad, backdoors al nut flush y pares con outs limpios."
      }
    },
    {
      "title": "22.3 · Corrección técnica: jerarquía de candidatos para defender",
      "body": "Cuando enfrentes una C-Bet pequeña y necesites decidir las manos fronterizas de tu rango para cumplir defensa, ordénalas por <strong>realización de equidad</strong>:<br>• <strong>Prioridad 1:</strong> cualquier pareja + proyectos directos de 8+ outs.<br>• <strong>Prioridad 2:</strong> gutshots (4 outs) acompañados de overcards o backdoor de color.<br>• <strong>Prioridad 3:</strong> As-alto con backdoor y dos overcards conectadas con palo vivo al tablero; descarta primero manos offsuit sin conexión.",
      "visual": {
        "kind": "spotlight",
        "badge": "DEFENSA BB VS C-BET 33%",
        "cards": [
          "9h",
          "7h"
        ],
        "board": [
          "Kd",
          "8h",
          "5c"
        ],
        "note": "Gutshot al 6 + Backdoor Flush Draw en corazones: excelente candidato de Check-Call o Check-Raise ante 33% Pot."
      }
    }
  ],
  "22.4": [
    {
      "title": "22.4 · Ajustes de defensa según textura, posición del abridor y SPR",
      "body": "Tu frecuencia de Check-Raise y de Call cambia radicalmente según quién abrió preflop y qué textura cayó:<br>• <strong>Contra apertura de BTN en board bajo (9-6-4, 7-5-3):</strong> sube tu Check-Raise en BB al <strong>15%–22%</strong>; el rango del BTN es amplísimo y sufre para defender tantas manos no hechas.<br>• <strong>Contra apertura de UTG o en SPR bajo (bote 3-Bet):</strong> reduce drásticamente los Floats especulativos porque ya no hay implícitas profundas para rentabilizar backdoors lejanos.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🔥 BB VS BTN (BOARD 8♦ 6♠ 3♦)",
        "leftText": "Rango de BTN ancho y frágil: defiende agresivo cumpliendo MDF y ataca con alta frecuencia de Check-Raise.",
        "rightLabel": "🧊 BB VS UTG (BOARD A♦ Q♠ 7♣)",
        "rightText": "Rango de UTG compacto y lleno de Ases fuertes: reduce Check-Raises casi a cero y defiende selectivo."
      }
    },
    {
      "title": "22.4 · Explotación de tendencias del agresor al defender",
      "body": "Ajusta tu defensa observando qué hace el rival en el Turn después de tu acción en el Flop:<br>• <strong>Contra agresores 'One-and-Done' (C-betean Flop y se rinden en Turn):</strong> el <strong>Float IP</strong> y el <strong>Check-Call OOP + Probe Turn</strong> destrozan su estrategia; pagas barato en Flop y te llevas el bote en Turn.<br>• <strong>Contra 'Triple-Barrelers' hiperagresivos:</strong> estrecha los Floats débiles y haz más Check-Call con top pairs fuertes para dejarles farolear las tres calles.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VS ONE-AND-DONE",
            "text": "Amplía Floats IP y Check-Calls OOP; en cuanto pasen el Turn, roba el bote con una apuesta decidida."
          },
          {
            "label": "2. VS AUTO-CBET 33%",
            "text": "Castiga con Check-Raise polarizado amplio usando gutshots y proyectos backdoor."
          },
          {
            "label": "3. VS NIT PASIVO POSTFLOP",
            "text": "Si apuesta 75% en board seco, olvida la MDF: él no está faroleando suficiente, foldea tus bluff-catchers débiles."
          }
        ]
      }
    }
  ],
  "22.5": [
    {
      "title": "22.5 · Protocolo en 3 pasos para defender el Flop con precisión",
      "body": "Cada vez que enfrentes una apuesta postflop, procesa tu defensa en este orden exacto:<br>• <strong>Paso 1 (Precio y MDF base):</strong> traduce el sizing rival a MDF (33%→75%, 50%→67%, 75%→57%, 100%→50%).<br>• <strong>Paso 2 (Corrección por rango y posición):</strong> ¿Tengo posición o ventaja en este board, o debo recortar defensa por desventaja severa?<br>• <strong>Paso 3 (Asignación Call vs Raise):</strong> paga con valor medio/draws con precio y sube con tus monstruos + semifaroles dinámicos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. CALCULA EL UMBRAL",
            "text": "Identifica qué % del rango te exige defender el tamaño de apuesta del agresor."
          },
          {
            "label": "2. AJUSTA POR RANGO",
            "text": "Mantén MDF completa contra rangos anchos en boards bajos; recorta contra UTG en boards A/K-high."
          },
          {
            "label": "3. DIVIDE CALL Y RAISE",
            "text": "Usa el Float IP y el Check-Raise OOP para impedir que el rival realice su equidad gratis."
          }
        ]
      }
    },
    {
      "title": "22.5 · Síntesis maestra: Defensa Postflop, MDF, Check-Raise y Float",
      "body": "Una defensa sólida convierte tus ciegas y tus calls en posición en un escudo impenetrable para los regulares agresivos.<br>• La <strong>MDF</strong> te protege de ser explotado por apuestas pequeñas, el <strong>Check-Raise</strong> arrebata la iniciativa fuera de posición con valor y semifaroles, y el <strong>Float IP</strong> castiga a quienes apuestan el Flop sin plan para el Turn.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🛡️ DEFENSA PASIVA PREDECIBLE",
        "leftText": "Solo paga cuando liga pareja clara y nunca sube sin trío: pierde ciegas sin parar y regala cartas gratis.",
        "rightLabel": "⚔️ DEFENSA ACTIVA CALIBRADA",
        "rightText": "Domina umbrales MDF, flota con backdoors en posición y equilibra su Check-Raise con valor y semifaroles."
      }
    }
  ],
  "23.1": [
    {
      "title": "23.1 · Cartas dinámicas (Scare Cards) vs Ladrillos (Blanks) en Turn",
      "body": "El Turn multiplica el tamaño del bote y redefine las equidades del Flop según la naturaleza de la cuarta carta:<br>• <strong>Ladrillo (Blank, ej. 2♣ en K♠ 9♦ 5♥):</strong> no completa proyectos ni altera quién tiene las mejores manos; el agresor conserva intacta su ventaja del Flop.<br>• <strong>Scare Card / Carta dinámica (ej. A♥ o tercer trébol/carta conectada):</strong> cambia el top pair o completa escaleras y colores, obligando a reevaluar qué rango posee ahora las nuts.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧱 LADRILLO (BLANK · 2♣)",
        "leftText": "En K♠ 9♦ 5♥ → 2♣ las equidades se mantienen estáticas. El agresor puede presionar con 2.º barril grande a los proyectos.",
        "rightLabel": "⚡ SCARE CARD (DINÁMICA · J♥)",
        "rightText": "En T♥ 8♥ 4♣ → J♥ se completan colores y escaleras 9-7 / Q-9. Los top pairs simples pasan a modo control de bote."
      }
    },
    {
      "title": "23.1 · Selección del 2.º Barril y origen de las Overbets",
      "body": "En el Turn se acaba la apuesta pequeña de rango completo: aquí tu rango debe <strong>polarizarse</strong>:<br>• <strong>Selección de 2.º barril en farol:</strong> elige manos que conserven <strong>equidad real contra el rango de call</strong> (proyectos de color, OESD, combo draws o gutshots con overcards/blockers clave).<br>• <strong>Cuándo nace la Overbet (120%–150% Pot):</strong> cuando el defensor solo pagó en el Flop (quedando <strong>capeado</strong> sin sets ni dobles porque los habría subido) y cae un blank que mantiene todas las nuts de tu lado.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. RIVAL CAPEADO",
            "text": "El defensor solo pagó en Flop y su techo suele ser top pair, mientras tú conservas overpairs, sets y dobles."
          },
          {
            "label": "2. SIZING DE OVERBET",
            "text": "Apostar 125%–150% del bote pone a todas sus parejas medias y top pairs débiles en máxima presión geométrica."
          },
          {
            "label": "3. BLUFFS CON EQUIDAD",
            "text": "Acompañas tus nuts con proyectos fuertes y blockers que aún pueden ligar la mejor mano en el River."
          }
        ]
      }
    }
  ],
  "23.2": [
    {
      "title": "23.2 · Ejecución En Posición (IP): Overbet geométrica vs Check-Back",
      "body": "Actuando <strong>En Posición</strong> tras pagar el rival tu C-Bet en el Flop, tienes el control total del árbol de decisión:<br>• Si cae una carta alta favorable a tu rango (ej. cae K♦ o A♠ tras flop T-6-2) o un blank puro, lanza un <strong>2.º barril grande (75%–130% Pot)</strong> preparando el all-in geométrico del River.<br>• Si tienes una mano de valor medio (ej. top pair kicker débil o segunda pareja), haz <strong>Check-Back en Turn</strong> para controlar el bote e inducir faroles del rival en el River.",
      "visual": {
        "kind": "spotlight",
        "badge": "OVERBET EN TURN IP · 125% POT",
        "cards": [
          "Ah",
          "Jh"
        ],
        "board": [
          "Ks",
          "8h",
          "3c",
          "2h"
        ],
        "note": "Flop K♠ 8♥ 3♣ → Turn 2♥: el 2♥ es ladrillo para pares pero te da Nut Flush Draw. Excelente 2.º barril grande/overbet IP."
      }
    },
    {
      "title": "23.2 · Ejecución Fuera de Posición (OOP): Probe Bet y Control de Bote",
      "body": "Fuera de posición el Turn exige máxima disciplina en dos escenarios habituales:<br>• <strong>Control de bote en turns malos:</strong> si apostaste Flop OOP con A♠ K♣ en K♦ 9♥ 8♥ y el Turn trae J♥, pasa para hacer Check-Call o Check-Fold según el sizing rival; apostar ahí solo te aísla contra manos mejores.<br>• <strong>Turn Probe Bet:</strong> cuando fuiste el defensor en BB y el agresor hizo Check-Back en el Flop, su rango suele estar capeado; ataca el Turn con apuestas polarizadas del 75%–125%.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🛑 TURN MALO OOP (K♦ 9♥ 8♥ → J♥)",
        "leftText": "Se completan colores y escaleras Q-T / T-7: frena tu top pair OOP pasando para controlar el tamaño del bote.",
        "rightLabel": "🚀 PROBE BET OOP TRAS CHECK FLOP",
        "rightText": "El agresor IP pasó el Flop y capó sus mejores manos: toma la iniciativa en Turn con valor fuerte y proyectos."
      }
    }
  ],
  "23.3": [
    {
      "title": "23.3 · Fugas críticas: el 2.º barril sin equidad y el mini-bet miedoso",
      "body": "El Turn castiga con dureza los errores de tamaño y selección porque el bote ya es tres veces mayor que en el Flop:<br>• <strong>Disparar 2.º barril con 'aire muerto' (0 outs):</strong> tras pagar el Flop, el rango del rival ya está filtrado; farolear en Turn sin outs ni blockers quema fichas cuando te pagan.<br>• <strong>Apostar 25%–33% por miedo con top pair fuerte en blank:</strong> regalas Pot Odds de 4:1 o 5:1 a todos los proyectos de color y escalera rivales justo cuando les queda una sola carta.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Apostar 25% Pot en el Turn con top pair dejando que un proyecto de color de 9 outs (18%) pague rentable.",
        "rightLabel": "✅ EJECUCIÓN PRO",
        "rightText": "Apostar 75%–100% Pot en Turn blank (exige 30%–33% de Pot Odds), haciendo que pagar con 18% de equidad sea un error -EV para el rival."
      }
    },
    {
      "title": "23.3 · Corrección técnica: negar Pot Odds y preparar el River",
      "body": "Un buen 2.º barril cumple simultáneamente dos misiones matemáticas:<br>• <strong>Romper las Pot Odds de proyectos:</strong> un proyecto de color tiene ~18% de equidad del Turn al River y una OESD ~16%; al apostar <strong>75%+ del bote</strong> les exiges ~30% de equidad y limitas sus implícitas.<br>• <strong>Dimensionar el SPR del River:</strong> elige en el Turn un tamaño que deje en el River una apuesta natural de 65%–100% del bote para meter todo el stack cómodamente con tus nuts.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VERIFICA TU EQUIDAD",
            "text": "Farolea el Turn preferiblemente con 4 a 15 outs (gutshots con blockers, OESD, flush draws)."
          },
          {
            "label": "2. COBRA CARO EN BLANKS",
            "text": "Usa 75%–125% Pot para que proyectos de 16%–18% paguen fuera de odds."
          },
          {
            "label": "3. CALCULA EL SPR FINAL",
            "text": "Visualiza qué bote y qué stack quedarán en el River antes de confirmar el tamaño del Turn."
          }
        ]
      }
    }
  ],
  "23.4": [
    {
      "title": "23.4 · Adaptaciones según el tipo exacto de carta en el Turn",
      "body": "No todas las Scare Cards favorecen al mismo jugador: identifica a quién pertenece la nueva carta antes de apretar el gatillo:<br>• <strong>Overcard alta (cae A♦ en J♠ 7♣ 3♦):</strong> favorece masivamente al agresor preflop (tiene todos los AA, AK, AQ, AJ); excelente carta para 2.º barril incluso transformando manos sin par.<br>• <strong>Carta que conecta por abajo o completa color (cae 6♥ en 9♥ 8♠ 4♥):</strong> favorece mucho más al rango condensado de la BB; reduce tus barriles y protege tu rango de Check.",
      "visual": {
        "kind": "spotlight",
        "badge": "SCARE CARD FAVORABLE AL AGRESOR",
        "cards": [
          "Qd",
          "Ts"
        ],
        "board": [
          "Jc",
          "8d",
          "3s",
          "Ac"
        ],
        "note": "Cae A♣ en el Turn: favorece al rango de apertura y Q-T mantiene gutshot a la escalera nuts (K). Gran spot de 2.º barril."
      }
    },
    {
      "title": "23.4 · Ajustes explotativos en el Turn frente al pool",
      "body": "El Turn es el punto de inflexión donde la mayoría de perfiles revelan sus tendencias reales:<br>• <strong>Contra 'Flop Floaters' (pagan todo en Flop y se rinden en Turn):</strong> aumenta agresivamente tu frecuencia de 2.º barril a 75% Pot, especialmente en cartas altas.<br>• <strong>Contra jugadores pasivos que te hacen Raise en el Turn:</strong> ¡alarma roja! En niveles bajos y medios, un Check-Raise en el Turn rara vez es farol; foldea top pairs simples sin remordimiento.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 VS FLOATER DEL FLOP",
        "leftText": "Llegó al Turn con demasiadas manos débiles: el 2.º barril grande barre toda la parte frágil de su rango.",
        "rightLabel": "🚨 VS CHECK-RAISE EN TURN DE PASIVO",
        "rightText": "Representa casi siempre dobles parejas+, sets o monstruos completados: disciplina máxima para foldear un simple par."
      }
    }
  ],
  "23.5": [
    {
      "title": "23.5 · Protocolo de decisión en 3 pasos al revelarse el Turn",
      "body": "Antes de actuar en la cuarta calle, pasa la situación por este filtro táctico:<br>• <strong>Paso 1 (Clasifica la carta):</strong> ¿Es Blank, Scare Card favorable a mi rango o carta que completa proyectos del rival?<br>• <strong>Paso 2 (Evalúa techos de rango):</strong> ¿Está el rival capeado para atacar con 75%–Overbet, o debo controlar el bote con mano media?<br>• <strong>Paso 3 (Selecciona faroles vivos):</strong> apuesta semifaroles con outs/blockers y rinde el aire muerto sin equidad.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. LEE LA 4.ª CARTA",
            "text": "Distingue si es ladrillo, overcard para el agresor o carta completadora para el defensor."
          },
          {
            "label": "2. POLARIZA EL SIZING",
            "text": "Sube a 75%–130% Pot cuando tengas ventaja de nuts contra un rango capeado; pasa tus manos medias."
          },
          {
            "label": "3. PROYECTA EL RIVER",
            "text": "Deja un SPR limpio para empujar el River por valor y saber qué cartas completarían tu farol."
          }
        ]
      }
    },
    {
      "title": "23.5 · Síntesis maestra: El Turn, Scare Cards, 2.º Barril y Overbets",
      "body": "El Turn separa a quienes solo saben hacer C-Bet automática en el Flop de quienes construyen botes ganadores de stack completo.<br>• Al combinar <strong>lectura de Scare Cards</strong>, <strong>2.º barril respaldado por equidad</strong>, <strong>Overbets contra rangos capeados</strong> y <strong>control de bote disciplinado</strong> en cartas adversas, llegas al River siempre con un plan claro.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚔️ ATAQUE POLARIZADO EN TURN",
        "leftText": "Niega Pot Odds a proyectos rivales y presiona parejas medias mediante sizings de 75% a Overbet.",
        "rightLabel": "🛡️ CONTROL DE BOTE INTELIGENTE",
        "rightText": "Evita inflar botes con manos medias en turns peligrosos y llega al showdown sin regalar cajas."
      }
    }
  ],
  "24.1": [
    {
      "title": "24.1 · La regla del >50% para Thin Value y matemática del River",
      "body": "En el River ya no quedan cartas por salir: las equidades son 100% o 0% frente a cada mano concreta del rival.<br>• <strong>Regla de oro del Thin Value (Valor Fino):</strong> para que apostar por valor sea más rentable que pasar, tu mano debe ganar <strong>más del 50% de las veces cuando el rival te paga</strong> (descontando el riesgo de ser subido).<br>• Si ganas solo el 40% cuando te pagan, al apostar pierdes fichas en promedio porque filtras sus manos peores y te pagan demasiadas mejores.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. LISTA QUÉ TE PAGA PEOR",
            "text": "Cuenta combos reales de segundas parejas o top pairs con peor kicker capaces de igualar."
          },
          {
            "label": "2. LISTA QUÉ TE PAGA MEJOR",
            "text": "Cuenta combos mejores que el rival podría haber jugado pasivamente hasta este River."
          },
          {
            "label": "3. UMBRAL > 50% AL CALL",
            "text": "Si los combos peores que pagan superan a los mejores (y rara vez te farolean de raise), apuesta Thin Value."
          }
        ]
      }
    },
    {
      "title": "24.1 · Selección de Bluffs sin Showdown Value y Blockers",
      "body": "En el River nunca farolees solo 'porque fallaste tu proyecto': elige tus faroles desde la <strong>parte más baja de tu rango</strong> (manos con 0% de posibilidad de ganar al showdown):<br>• <strong>Blockers ofensivos:</strong> los mejores faroles contienen cartas que <strong>bloquean el rango de call fuerte del rival</strong> (ej. tener A♠ en un board con tres picas bloquea el color máximo del oponente).<br>• <strong>Evita quemar Showdown Value:</strong> convertir una segunda pareja en farol suele perder el EV que ya tenías ganando al showdown contra proyectos fallidos.",
      "visual": {
        "kind": "spotlight",
        "badge": "BLUFF ÓPTIMO CON NUT BLOCKER",
        "cards": [
          "As",
          "Td"
        ],
        "board": [
          "Ks",
          "9s",
          "4d",
          "2s",
          "7c"
        ],
        "note": "Sin pareja al River pero con A♠ en mano: bloqueas todos los combos de Nut Flush del rival — candidato #1 para farol grande."
      }
    }
  ],
  "24.2": [
    {
      "title": "24.2 · Ejecución En Posición (IP): Thin Value implacable",
      "body": "Cerrar la acción <strong>En Posición</strong> en el River es el mayor privilegio para extraer <strong>Thin Value</strong>:<br>• Cuando el rival OOP pasa en el River tras haber pagado antes, su rango rara vez esconde monstruos (que habrían apostado o subido antes) y está lleno de parejas medias deseando llegar al showdown barato.<br>• Apuesta entre <strong>33% y 60% del bote</strong> con top pairs de kicker medio o segundas parejas fuertes para obligarle a pagar con manos peores; si te sube un perfil estándar, tienes un fold sencillo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "😶 CHECK-BEHIND TÍMIDO IP",
        "leftText": "Pasar con K♠ J♦ en K♣ 8♦ 4♠ 2♥ 6♣ tras dos checks del rival: dejas de ganar 5bb–10bb cada vez que tenía K-T, K-9 o 99.",
        "rightLabel": "💰 THIN VALUE IP (50% POT)",
        "rightText": "Apuestas medio bote sabiendo que el rango rival está capeado y te pagará con decenas de combos de parejas peores."
      }
    },
    {
      "title": "24.2 · Ejecución Fuera de Posición (OOP): Block Bets del 20%–30%",
      "body": "Cuando hablas primero <strong>OOP</strong> en el River con una mano de valor medio-fino, pasar te expone a que un rival competente te meta una apuesta del 80%–120% que te ponga en un infierno:<br>• La <strong>Block Bet (20%–30% Pot)</strong> te permite <strong>fijar tu propio precio</strong>: extraes valor de parejas aún más débiles del rival y evitas enfrentar un sizing gigante.<br>• Para no ser explotado cuando haces Block Bet, incluye en ese mismo tamaño un pequeño porcentaje de monstruos (para hacer Bet/3-Bet) y algunos faroles baratos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. OBJETIVO DEL BLOCK BET",
            "text": "Cobrar valor fino OOP (25% Pot) con top pair débil o segunda pareja antes de que el rival IP apueste 80%."
          },
          {
            "label": "2. PROTECCIÓN DEL SIZING",
            "text": "Mezcla algunas manos nut en el 25% para castigar a rivales que intenten subir automáticamente tus block bets."
          },
          {
            "label": "3. DISCIPLINA ANTE RAISE",
            "text": "Con tus manos de valor fino puro, si un rival estándar sube tu Block Bet, foldeas habiendo perdido el mínimo."
          }
        ]
      }
    }
  ],
  "24.3": [
    {
      "title": "24.3 · Fugas críticas: Bluff-Catch con malos blockers y miedo a valorar",
      "body": "El River es la calle con los botes más grandes de toda la sesión; un solo error cuesta decenas de ciegas:<br>• <strong>Pagar un Bluff-Catch bloqueando los faroles rivales:</strong> si el único proyecto fallido evidente en el board era el color de corazones y tú pagas con K♥ Q♥ (pareja media), estás <strong>bloqueando tú mismo los corazones fallidos</strong> que querías que el rival tuviera.<br>• <strong>Pasar sistemáticamente por miedo a que te suban:</strong> renunciar al Thin Value durante miles de manos reduce tu winrate en 2–4 bb/100.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ PÉSIMO BLUFF-CATCHER",
        "leftText": "Pagar en Q♠ 8♥ 5♥ 2♣ K♦ con Q♥ J♥: tienes los dos corazones que el rival necesitaría tener para estar faroleando un flush fallido.",
        "rightLabel": "✅ EXCELENTE BLUFF-CATCHER",
        "rightText": "Pagar en el mismo board con K♠ T♠ o Q♣ T♣: no tienes corazones (desbloqueas sus faroles) y bloqueas dobles K-Q / Q-T."
      }
    },
    {
      "title": "24.3 · Corrección técnica: evaluación de Bluff-Catchers con Pot Odds",
      "body": "Contra un rango polarizado en el River, todas tus parejas medias valen exactamente lo mismo (solo vencen a los faroles y pierden contra todo el valor). Decide tu <strong>Bluff-Catch</strong> así:<br>• <strong>1. Calcula Pot Odds:</strong> ante apuesta de 50% Pot necesitas que el rival farolee >25%; ante 75% Pot >30%; ante 100% Pot >33%.<br>• <strong>2. Elige por Blockers/Unblockers:</strong> prioriza manos que <em>bloqueen</em> escaleras/dobles de valor del rival y <em>no contengan</em> el palo de los proyectos de color fallidos.",
      "visual": {
        "kind": "spotlight",
        "badge": "BLUFF-CATCH CON UNBLOCKERS LIMPIOS",
        "cards": [
          "Kd",
          "Jc"
        ],
        "board": [
          "Kh",
          "9h",
          "6s",
          "3c",
          "2d"
        ],
        "note": "Todos los proyectos de ♥ y T-8/8-7 fallaron: K♦ J♣ no tiene corazones ni 7/8/T, dejando intactos todos los faroles rivales."
      }
    }
  ],
  "24.4": [
    {
      "title": "24.4 · Ajustes según cómo cierra el Runout en la quinta carta",
      "body": "La textura final del River determina cuántos faroles naturales llegan a la línea de meta:<br>• <strong>Runout de proyectos fallidos ('Brick River'):</strong> en J♠ T♠ 6♦ 2♣ 3♥ fallaron colores, Q-9, 9-8 y K-Q; el agresor llega con sobreabundancia de faroles naturales, aumentando el valor de tus Bluff-Catchers limpios.<br>• <strong>Runout donde todo se completa ('Front-door Flush'):</strong> cuando se completa el proyecto más obvio del Flop, el rival tiene menos manos sin par que necesite farolear; sé mucho más selectivo pagando.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧱 BRICK RIVER (TODOS FALLAN)",
        "leftText": "Abundan proyectos fallidos en el rango agresor: tus mejores Bluff-Catchers con unblockers ganan frecuencia de Call.",
        "rightLabel": "🌊 FRONT-DOOR COMPLETADO",
        "rightText": "Los proyectos principales del Flop ahora son valor: los rangos agresivos contienen menos faroles y más manos hechas."
      }
    },
    {
      "title": "24.4 · Explotación del pool en el River: Raises y sizings",
      "body": "En el River las desviaciones humanas respecto a GTO son extremas y altamente predecibles:<br>• <strong>Raises en el River del pool medio/bajo:</strong> están masivamente desequilibrados hacia valor (nuts). Salvo lectura específica de maníaco, foldea el 95% de tus bluff-catchers ante un Raise en River.<br>• <strong>Sizing Tells:</strong> muchos recreacionales hacen Block Bets diminutas con manos débiles/medias y Overbets repentinas con monstruos (o faroles desesperados si son hiperagresivos).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VS RAISE EN RIVER",
            "text": "El jugador promedio casi nunca convierte manos en bluff-raise en River: ahorra decenas de bb foldeando top pairs."
          },
          {
            "label": "2. VS BET CHICA DE RECREACIONAL",
            "text": "Suele ser valor débil o miedo: sube por valor con dobles+ o paga con manos que superen sus pares flojos."
          },
          {
            "label": "3. VS LÍNEA CHECK-CHECK-BET",
            "text": "Detecta si el perfil apuñala botes huérfanos por sistema o solo apuesta cuando conectó el River."
          }
        ]
      }
    }
  ],
  "24.5": [
    {
      "title": "24.5 · Protocolo en 3 pasos para dominar decisiones de River",
      "body": "En el bote más grande de la mano, respira dos segundos y ejecuta este protocolo:<br>• <strong>Paso 1 (¿Valor, Farol o Showdown?):</strong> si me pagan peores >50% → Thin Value; si tengo 0% showdown y buenos blockers → Bluff; si tengo pareja media → Check/Bluff-Catch.<br>• <strong>Paso 2 (Precio exacto):</strong> calcula Pot Odds si enfrentas apuesta o define el sizing (Block 25%, Medio 55%, Polar 100%+).<br>• <strong>Paso 3 (Filtro de Blockers):</strong> verifica no bloquear los proyectos fallidos cuando vayas a pagar.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. CLASIFICA TU MANO",
            "text": "Separa con bisturí Thin Value (>50% vs rango de call), Showdown medio y candidatos a Bluff sin valor."
          },
          {
            "label": "2. ELIGE ARMA Y SIZING",
            "text": "Block Bet 25% OOP para fijar precio, 50%–66% para valor fino IP, 100%+ para rangos polarizados."
          },
          {
            "label": "3. AUDITA BLOCKERS",
            "text": "Bloquea nuts rivales para farolear; desbloquea proyectos fallidos para hacer Bluff-Catch."
          }
        ]
      }
    },
    {
      "title": "24.5 · Síntesis maestra: El River, Thin Value, Bluffs y Bluff-Catch",
      "body": "La diferencia entre un jugador breakeven y un ganador sólido reside en las decisiones marginales del River.<br>• Exprimir <strong>Thin Value</strong> en posición, protegerse OOP con <strong>Block Bets</strong>, elegir <strong>faroles sin showdown value respaldados por blockers</strong> y pagar solo con los mejores <strong>unblockers</strong> transforma la quinta calle en tu mayor fuente de beneficio.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💎 ATAQUE EN RIVER",
        "leftText": "Extrae cada ciega de Thin Value cuando superas >50% del rango de call y presiona con blockers a las nuts.",
        "rightLabel": "🔍 DEFENSA EN RIVER",
        "rightText": "Compara Pot Odds contra frecuencia real de farol rival y selecciona Bluff-Catchers que no bloqueen draws fallidos."
      }
    }
  ],
  "25.1": [
    {
      "title": "25.1 · Combinatoria fundamental (16 / 12 / 6 / 4) y remoción",
      "body": "Pensar en rangos sin contar <strong>combos</strong> distorsiona las probabilidades reales porque unas manos ocurren cuatro veces más que otras:<br>• <strong>Mano no pareada total (ej. AK): 16 combos</strong> → divididos en <strong>12 combos offsuit (AKo)</strong> y <strong>4 combos suited (AKs)</strong>.<br>• <strong>Pareja de mano (ej. QQ): 6 combos</strong>.<br>• <strong>Efecto de remoción (Card Removal):</strong> cada carta visible en tu mano o en la mesa recorta drásticamente los combos: si hay una Q en el flop, QQ baja de 6 a <strong>3 combos</strong> (set); si además tú tienes una Q, ¡solo queda <strong>1 combo</strong> de QQ!",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. 16 COMBOS (12o + 4s)",
            "text": "Cualquier mano no pareada preflop tiene 12 combinaciones de distinto palo y 4 del mismo palo."
          },
          {
            "label": "2. 6 COMBOS DE PAREJA",
            "text": "Toda pareja inicial (AA hasta 22) tiene 6 combinaciones preflop."
          },
          {
            "label": "3. REMOCIÓN EN VIVO",
            "text": "1 carta vista en mesa deja la pareja en 3 combos (set) y AK en 12 combos; 2 vistas dejan la pareja en 1 solo combo."
          }
        ]
      }
    },
    {
      "title": "25.1 · Ratios GTO Valor:Farol en River y Principio de Indiferencia",
      "body": "En GTO, el agresor equilibra sus combos de valor y farol en el River para hacer al defensor <strong>indiferente entre pagar o foldear</strong> con sus Bluff-Catchers (EV Call = EV Fold = 0):<br>• El % de faroles óptimo en tu apuesta es exactamente igual a las <strong>Pot Odds que ofreces al rival</strong>:<br>• <strong>Apuesta 50% Pot</strong> (Pot Odds 25%) → <strong>Ratio 3:1 Valor:Farol</strong> (25% faroles).<br>• <strong>Apuesta 100% Pot</strong> (Pot Odds 33%) → <strong>Ratio 2:1 Valor:Farol</strong> (33% faroles).<br>• <strong>Overbet 200% Pot</strong> (Pot Odds 40%) → <strong>Ratio 3:2 Valor:Farol</strong> (40% faroles).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "50% POT → RATIO 3:1",
            "text": "Ofreces 25% Pot Odds: por cada 9 combos de valor incluyes 3 combos de farol (25% bluffs)."
          },
          {
            "label": "100% POT → RATIO 2:1",
            "text": "Ofreces 33.3% Pot Odds: por cada 10 combos de valor incluyes 5 combos de farol (33% bluffs)."
          },
          {
            "label": "200% POT → RATIO 3:2",
            "text": "Ofreces 40% Pot Odds: por cada 9 combos de valor puedes incluir 6 combos de farol (40% bluffs)."
          }
        ]
      }
    }
  ],
  "25.2": [
    {
      "title": "25.2 · Construcción IP por combos: del valor hacia los faroles",
      "body": "Un jugador técnico nunca decide sus faroles primero; construye su rango <strong>contando primero sus combos de valor</strong>:<br>• Supón que en el River IP decides apostar <strong>100% del bote (Ratio GTO 2:1)</strong> y cuentas tus manos de valor: 3 combos de set + 6 combos de dobles + 5 combos de top pair top kicker = <strong>14 combos de valor</strong>.<br>• Con ratio 2:1 necesitas exactamente <strong>7 combos de farol</strong>: eliges tus 7 mejores combos sin showdown con blockers a las nuts y haces check con el resto.",
      "visual": {
        "kind": "spotlight",
        "badge": "CONTEO GTO 100% POT (RATIO 2:1)",
        "cards": [
          "Ac",
          "5c"
        ],
        "board": [
          "Kd",
          "9c",
          "4s",
          "2h",
          "Jc"
        ],
        "note": "Si apuestas 14 combos de valor a 100% Pot, seleccionas solo tus 7 mejores combos fallidos (como A♣ 5♣ con nut blocker) para farolear."
      }
    },
    {
      "title": "25.2 · Defensa OOP mediante conteo de combos del agresor",
      "body": "Cuando estás OOP enfrentando una apuesta grande en el River, la combinatoria te libra de 'adivinar':<br>• Si el rival apuesta <strong>100% del bote</strong>, necesitas que al menos el <strong>33% de sus combos sean faroles</strong>.<br>• Si cuentas que el rival representa 12 combos creíbles de valor (sets/escaleras), pregúntate: <em>¿llegan a esta línea al menos 6 combos de proyectos fallidos que este rival realmente apostaría?</em> Si solo existen 2 combos posibles de farol, incluso un buen bluff-catcher es <strong>Fold matemático</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧮 RIVAL CON 12 VALOR / 2 FAROLES",
        "leftText": "Solo 14% de faroles (muy por debajo del 33% requerido ante 100% Pot): foldear tus Bluff-Catchers imprime EV.",
        "rightLabel": "🧮 RIVAL CON 10 VALOR / 8 FAROLES",
        "rightText": "44% de faroles (supera el 33% requerido): pagar con tus Bluff-Catchers de mejores unblockers es claramente +EV."
      }
    }
  ],
  "25.3": [
    {
      "title": "25.3 · Fugas críticas: sobre-farolear por exceso de proyectos fallidos",
      "body": "El error combinatorio más común ocurre en tableros muy coordinados donde fallan todos los proyectos:<br>• Si faroleas el <strong>100% de tus proyectos fallidos</strong> (digamos 24 combos entre colores y escaleras fallidas) cuando solo tienes 12 combos de valor para una apuesta del bote, tu rango tendrá <strong>67% de faroles en vez de 33%</strong>.<br>• Cualquier regular atento te pagará con cualquier pareja sabiendo que tu frecuencia de farol está completamente desbordada.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA: FAROLEAR TODO LO FALLIDO",
        "leftText": "12 combos de valor + 24 combos de draws fallidos = 67% faroles. El rival gana una fortuna pagándote con tercera pareja.",
        "rightLabel": "✅ PODA COMBINATORIA GTO",
        "rightText": "12 combos de valor + los 6 mejores combos de farol (con mejores blockers) = 33% exacto; rindes los otros 18 combos."
      }
    },
    {
      "title": "25.3 · Corrección técnica: frecuencias mixtas y aleatorización",
      "body": "Cuando un grupo de manos fronterizas excede la cuota exacta de combos que necesitas para mantener tus frecuencias equilibradas, los solvers utilizan <strong>frecuencias mixtas</strong>:<br>• En vez de apostar los 12 combos de <code>AQo</code> (que sobrecargaría tus faroles) o pasar los 12 (que te dejaría sin suficientes faroles), apuestas solo los <strong>3 combos que contienen el As del palo del proyecto de color</strong> (ej. <code>A♠ Qx</code>), logrando un 25% natural mediante selección de palos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. CUENTA TU VALOR REAL",
            "text": "Suma sets (3), dobles (9 o 6) y top pairs válidas descontando las cartas visibles en mesa."
          },
          {
            "label": "2. FIJA LA CUOTA DE BLUFF",
            "text": "Divide tu valor por 3 (sizing 50%), por 2 (sizing 100%) o multiplica por 2/3 (overbet 200%)."
          },
          {
            "label": "3. FILTRA POR PALOS",
            "text": "Usa el palo específico (ej. solo combos con A♠ o K♠) como selector limpio para no pasarte de combos."
          }
        ]
      }
    }
  ],
  "25.4": [
    {
      "title": "25.4 · Impacto de la textura en la densidad de combos de valor",
      "body": "La estructura del board comprime o expande violentamente el número de combos fuertes disponibles:<br>• <strong>Boards doblados (K♠ K♦ 7♣):</strong> reducen las combinaciones de Reyes del rival a la mitad; por ejemplo, <code>AK</code> pasa de 12 combos en un flop con un solo Rey a apenas <strong>8 combos</strong> cuando hay dos Reyes en mesa, y <code>KK</code> baja a <strong>1 único combo</strong> de póker.<br>• Reconocer esta contracción combinatoria evita que veas 'fantasmas de trips' por todas partes y te permite defender con rigor.",
      "visual": {
        "kind": "spotlight",
        "badge": "REMOCIÓN EN BOARD DOBLADO",
        "cards": [
          "Ah",
          "Kh"
        ],
        "board": [
          "Ks",
          "Kd",
          "7c"
        ],
        "note": "Con 3 Reyes visibles (dos en mesa + uno tuyo), solo queda 1 Rey en toda la baraja: el rival casi nunca tiene trips."
      }
    },
    {
      "title": "25.4 · GTO como escudo base vs Desviación cuando se rompe la indiferencia",
      "body": "Entender el <strong>Principio de Indiferencia</strong> revela un secreto crucial: contra una estrategia GTO pura, un Bluff-Catcher gana 0 bb tanto si paga como si foldea; <strong>¡el dinero extra nace cuando el rival se desvía!</strong><br>• Usa frecuencias GTO como <strong>línea base defensiva</strong> contra regulares desconocidos o muy fuertes.<br>• En cuanto detectes que el rival sub-farolea (ej. menos del 20% ante apuesta del bote), <strong>rompe la indiferencia y foldea el 100%</strong> de tus bluff-catchers puros.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🛡️ MODO ESCUDO (BASE GTO)",
        "leftText": "Contra regulares duros: cuida tus ratios Valor:Farol (3:1, 2:1, 3:2) y defiende tus frecuencias para ser inexplotable.",
        "rightLabel": "🗡️ MODO ESPADA (EXPLOTATIVO)",
        "rightText": "Si el rival sub-farolea, foldea 100% de bluff-catchers; si sobre-foldea, farolea el 100% de tus manos sin showdown."
      }
    }
  ],
  "25.5": [
    {
      "title": "25.5 · Protocolo rápido en 3 pasos de combinatoria en mesa",
      "body": "No necesitas calcular 50 combinaciones exactas en diez segundos; aplica este método abreviado:<br>• <strong>Paso 1 (Bloques base):</strong> recuerda 16 no pareadas (12 tras ligar top pair), 6 parejas (3 sets en mesa, 1 con carta tuya) y 9 combos de dobles parejas (3×3).<br>• <strong>Paso 2 (Ratio del sizing):</strong> 50% Pot → 3:1; 100% Pot → 2:1; 200% Pot → 3:2.<br>• <strong>Paso 3 (Selección por palos):</strong> recorta el exceso de faroles quedándote solo con los combos que bloquean las nuts.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ESTIMA BLOQUES",
            "text": "Sets = 3 combos, Dobles top = 9 combos, Top Pair de mano concreta (ej. AK en K-x-x) = 12 combos."
          },
          {
            "label": "2. APLICA EL RATIO GTO",
            "text": "Acopla tus combos de farol al tamaño elegido (25% bluffs al medio bote, 33% al bote, 40% al doble bote)."
          },
          {
            "label": "3. DESEMPATA POR PALO",
            "text": "Usa cartas específicas de bloqueo para elegir exactamente los combos de farol o call que necesitas."
          }
        ]
      }
    },
    {
      "title": "25.5 · Síntesis maestra: Estrategia GTO, Frecuencias y Combinatoria",
      "body": "La combinatoria convierte la intuición vaga en precisión cuantitativa.<br>• Cuando cuentas combos reales descontando cartas vistas (<strong>16 / 12 / 6 / 4 → 3 / 1</strong>) y alineas tus apuestas de River con los <strong>ratios de indiferencia GTO (3:1, 2:1, 3:2)</strong>, entiendes tanto cómo construir un rango inexpugnable como dónde castigar los desequilibrios de tus rivales.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📐 GEOMETRÍA DE COMBOS",
        "leftText": "La remoción de cartas define cuántos sets, dobles y top pairs caben realmente en el rango de cada jugador.",
        "rightLabel": "⚖️ EQUILIBRIO DE FRECUENCIAS",
        "rightText": "A mayor tamaño de apuesta en River, mayor proporción de faroles permite la matemática de Pot Odds."
      }
    }
  ],
  "26.1": [
    {
      "title": "26.1 · Teoría de Explotación Máxima y clasificación de perfiles",
      "body": "Mientras que GTO busca no poder ser vencido, la <strong>Explotación Máxima</strong> sacrifica el equilibrio propio para extraer el máximo EV posible de los errores sistemáticos de un rival:<br>• Todo jugador recreacional o regular defectuoso falla en dos ejes: <strong>Loose vs Tight</strong> (cuántas manos juega) y <strong>Pasivo vs Agresivo</strong> (cómo las juega).<br>• De esa matriz nacen los tres perfiles más rentables de explotar: <strong>Calling Station</strong> (Loose-Pasivo), <strong>Nit / Roca</strong> (Tight-Pasivo/Cauto) y <strong>LAG / Maníaco</strong> (Loose-Agresivo extremo).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. CALLING STATION",
            "text": "Juega demasiadas manos y odia foldear cualquier par o proyecto: tu fuente #1 de valor directo."
          },
          {
            "label": "2. NIT (ROCA)",
            "text": "Solo entra con el tope del mazo y abandona sin lucha cuando no conecta fuerte: víctima ideal de robos."
          },
          {
            "label": "3. LAG / MANÍACO",
            "text": "Presiona con subidas y barriles constantes sin equidad suficiente: se autodestruye contra trampas."
          }
        ]
      }
    },
    {
      "title": "26.1 · Reglas de ajuste estructural para cada arquetipo",
      "body": "Cada perfil exige invertir una palanca concreta de tu estrategia base:<br>• <strong>Contra Calling Station:</strong> <strong>elimina los faroles puros (0%)</strong>, amplía tu rango de Thin Value (incluso segundas parejas) y aumenta tus sizings por valor.<br>• <strong>Contra Nit:</strong> <strong>roba sin piedad botes pequeños y medianos</strong> (ciegas, C-Bets baratas), pero <strong>respeta de inmediato su agresión grande</strong> foldeando manos fuertes que contra otros pagarías.<br>• <strong>Contra LAG / Maníaco:</strong> <strong>amplía tu rango de Bluff-Catch</strong>, evita sobre-farolearle y tiende trampas con tus monstruos.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🐟 VS STATION · ELIMINA BLUFFS",
        "leftText": "Cero faroles creativos. Apuesta grande 3 calles con top pair y cobra valor fino hasta con parejas medias.",
        "rightLabel": "🪨 VS NIT · ROBA Y RESPETA",
        "rightText": "Roba sus ciegas y flops pequeños, pero si te resube en Turn o River, foldea top pair sin dudar."
      }
    }
  ],
  "26.2": [
    {
      "title": "26.2 · Ejecución En Posición (IP): aislamiento y extracción quirúrgica",
      "body": "Estar sentado a la izquierda (<strong>En Posición</strong>) de un perfil extremo multiplica tus ganancias por hora:<br>• <strong>Aislamiento IP contra Calling Station:</strong> cuando el recreacional hace <em>limp</em>, sube a <strong>4bb–5bb + 1bb por limper</strong> con un rango lineal amplio (parejas, figuras, Ases suited) para jugarte el bote a solas en posición y cobrarle tres calles cuando ligues.<br>• <strong>Presión IP contra Nit:</strong> flota o ataca cada vez que pase dos veces; su rango de Check en Turn casi nunca soporta dos apuestas seguidas.",
      "visual": {
        "kind": "spotlight",
        "badge": "AISLAMIENTO Y VALOR IP VS STATION",
        "cards": [
          "Ad",
          "Js"
        ],
        "board": [
          "Jc",
          "7d",
          "3s",
          "5h"
        ],
        "note": "Contra Calling Station con Top Pair Top Kicker: apuesta 80%–100% Pot en Flop, Turn y River — te pagará con J-4, 7-x o 88."
      }
    },
    {
      "title": "26.2 · Ejecución Fuera de Posición (OOP): trampas contra LAGs y Maníacos",
      "body": "Contra un <strong>LAG hiperagresivo o Maníaco</strong>, jugar tus manos fuertes de forma rápida (Check-Raise inmediato en Flop seco) es un error porque le obligas a tirar toda la basura que iba a seguir apostando:<br>• <strong>Activa el modo Check-Call OOP:</strong> con sets, dobles parejas y overpairs en tableros secos, pasa y paga Flop y Turn fingiendo debilidad para que él mismo meta todo su stack faroleando el River.<br>• A la vez, cierra tu rango preflop OOP eliminando manos marginales dominadas para entrar siempre con ventaja de cartas altas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ ESPANTAR AL MANÍACO",
        "leftText": "Hacer Check-Raise en K♠ 7♦ 2♣ con 7♥ 7♣ contra un maníaco: tiras todos sus faroles con aire que iban a meter 3 barriles.",
        "rightLabel": "✅ TRAMPA OOP (CUERDA LARGA)",
        "rightText": "Hacer Check-Call en Flop y Turn dejando que su propia agresión descontrolada construya un bote gigante para el River."
      }
    }
  ],
  "26.3": [
    {
      "title": "26.3 · Fugas críticas: el síndrome de 'querer educar' a la mesa",
      "body": "La mayor fuga de EV contra perfiles extremos no es matemática, sino de ego:<br>• <strong>Intentar pasar un triple barril de farol a una Calling Station</strong> pensando 'con esta carta se tiene que tirar': ella ni siquiera está pensando en tu rango, solo mira su pareja de ochos y pulsa Call.<br>• <strong>Pagarle un 3-Bet o un Check-Raise a un Nit</strong> 'por si esta vez me está engañando': su frecuencia de farol en líneas grandes es cercana al 2%, haciendo tu call financieramente ruinoso.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA POR EGO",
        "leftText": "Farolear 80bb en River a una Calling Station o pagar un Check-Raise en Turn de un Nit con A-A en board coordinado.",
        "rightLabel": "✅ DISCIPLINA EXPLOTATIVA",
        "rightText": "Aceptar que la Station nunca foldea (solo apostarle valor) y que el Nit nunca farolea botes grandes (foldear a tiempo)."
      }
    },
    {
      "title": "26.3 · Corrección técnica: desvincular tus sizings de valor y de farol",
      "body": "Contra regulares fuertes debes usar el mismo tamaño para valor y farol para no dar pistas; pero <strong>contra recreacionales que no observan tus frecuencias, ¡rompe la simetría!</strong><br>• Si una Calling Station paga igual 40% Pot que 95% Pot con su pareja, <strong>usa 90%–110% Pot cuando tengas valor</strong> y <strong>25%–33% cuando solo busques un robo barato</strong> contra sus manos totalmente vacías.<br>• Nunca regales equilibrio gratuito a quien no está prestando atención a tus tamaños.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. IDENTIFICA ATENCIÓN",
            "text": "Verifica si el rival ajusta su respuesta a tus tamaños o solo juega sus dos cartas."
          },
          {
            "label": "2. MAXIMIZA SIZING DE VALOR",
            "text": "Contra perfiles elásticos al call (Stations), sube tus apuestas de valor al 85%–125% del bote."
          },
          {
            "label": "3. ABARATA TUS ROBOS",
            "text": "Contra Nits o jugadores fit-or-fold, arriesga solo 25%–33% Pot: consiguen el mismo fold a mitad de coste."
          }
        ]
      }
    }
  ],
  "26.4": [
    {
      "title": "26.4 · Interacción entre perfil rival, textura del board y stack",
      "body": "Incluso los perfiles extremos reaccionan de forma distinta según el tablero y el stack efectivo:<br>• <strong>Calling Station en board con 4 cartas a escalera/color:</strong> hasta una Station puede asustarse o ligar de casualidad un proyecto absurdo; reduce tu valor fino extremo si se completa el proyecto más obvio.<br>• <strong>LAG competente con stacks profundos (150bb+):</strong> ten cuidado con hacer Bluff-Catch con una sola pareja si el board favorece sus dobles y escaleras; un buen LAG mezcla mucha agresión con manos ocultas.",
      "visual": {
        "kind": "spotlight",
        "badge": "PRECAUCIÓN VS STATION EN RIVER PELIGROSO",
        "cards": [
          "Ac",
          "Kc"
        ],
        "board": [
          "Ad",
          "9h",
          "8h",
          "7h",
          "6s"
        ],
        "note": "Aunque sea Calling Station, en A♦ 9♥ 8♥ 7♥ 6♠ cualquier corazón o 5/T de su rango basura te gana: pasa atrás y ahorra."
      }
    },
    {
      "title": "26.4 · Dinámica de metajuego: cuándo volver a la línea base",
      "body": "La explotación agresiva tiene fecha de caducidad contra jugadores observadores:<br>• Si le haces <strong>3-Bet de robo cuatro veces en dos órbitas a un regular tight</strong>, eventualmente ajustará haciéndote 4-Bet de farol o pagando trampas con AA/KK.<br>• Aplica el ciclo profesional: <strong>Observa la desviación → Explota al máximo → Detecta su contra-ajuste → Regresa a GTO (o invierte la explotación)</strong> antes de que te devuelva el golpe.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. EXPLOTA EL DEFECTO",
            "text": "Ataca repetidamente la fuga detectada (sobre-fold, sobre-call o sobre-agresión) mientras el rival no reaccione."
          },
          {
            "label": "2. VIGILA EL CAMBIO",
            "text": "Atento a señales de hartazgo o adaptación (subidas inusuales, timing distinto, calls fuera de perfil)."
          },
          {
            "label": "3. PIVOTA A TIEMPO",
            "text": "Vuelve a rangos sólidos equilibrados justo cuando el rival empiece a forzar jugadas para cazarte."
          }
        ]
      }
    }
  ],
  "26.5": [
    {
      "title": "26.5 · Protocolo en 3 pasos para perfilar y explotar en menos de 3 órbitas",
      "body": "Desde que te sientas en una mesa nueva, etiqueta a cada rival siguiendo estas pistas rápidas:<br>• <strong>Paso 1 (Preflop):</strong> ¿Hace limp, paga subidas enormes o solo entra cada 20 manos? (Separa Recreacional / Station de Nit y Regular).<br>• <strong>Paso 2 (Respuesta a la agresión):</strong> ¿Paga tres calles con segunda pareja o foldea siempre al segundo barril?<br>• <strong>Paso 3 (Ejecuta la receta):</strong> Valor puro grande vs Station, Robo pequeño + Respeto vs Nit, Trampa + Bluff-Catch vs Maníaco.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ETIQUETA EN 15 MANOS",
            "text": "Observa limps, sizings extraños y showdowns de otros botes aunque tú hayas hecho fold."
          },
          {
            "label": "2. APLICA ASIMETRÍA",
            "text": "Ajusta tus frecuencias de farol (0% vs Station, altas vs Nit) y tu umbral de call (amplio vs Maníaco)."
          },
          {
            "label": "3. DOCUMENTA NOTAS",
            "text": "Anota qué manos mostró en showdown para explotarlo desde la mano #1 en futuras sesiones."
          }
        ]
      }
    },
    {
      "title": "26.5 · Síntesis maestra: Explotación de Calling Stations, Nits y LAGs",
      "body": "La teoría GTO te enseña las reglas del equilibrio, pero <strong>la explotación de perfiles es de donde proviene la mayor parte de tu winrate real</strong> en mesas bajas y medias.<br>• No juegues contra 'un asiento anónimo': adapta cada farol, cada apuesta de valor fino y cada Bluff-Catch a la tendencia humana exacta que tienes enfrente.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🤖 PILOTO AUTOMÁTICO RÍGIDO",
        "leftText": "Usa los mismos faroles contra una Calling Station que contra un Nit y regala decenas de bb evitables.",
        "rightLabel": "🧠 DEPREDADOR ADAPTATIVO",
        "rightText": "Cobra valor máximo al recreacional, asfixia los botes pequeños del Nit y tiende emboscadas letales al Maníaco."
      }
    }
  ],
  "27.1": [
    {
      "title": "27.1 · Estadísticas clave del HUD (VPIP, PFR, 3-Bet, AF, WTSD, W$SD)",
      "body": "El <strong>HUD</strong> resume el historial de decisiones del rival en métricas objetivas (referencia mesa 6-Max sólida: <strong>VPIP 22–26% / PFR 18–22% / 3-Bet 8–10%</strong>):<br>• <strong>Brecha VPIP – PFR:</strong> una brecha pequeña (24/20) indica un jugador agresivo y competente; una brecha enorme (<strong>45/8</strong>) delata a una Calling Station pasiva.<br>• <strong>Postflop (AF, WTSD, W$SD):</strong> <strong>AF</strong> mide agresividad (Bet+Raise / Call); <strong>WTSD</strong> (normal 26–30%) cuánto llega al showdown; y <strong>W$SD</strong> (normal >51%) cuánto gana al llegar.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VPIP / PFR / 3-BET",
            "text": "24/20/9 = Regular TAG · 14/11/4 = Nit · 48/10/2 = Station · 36/29/14 = LAG/Maníaco."
          },
          {
            "label": "2. AGGRESSION FACTOR (AF)",
            "text": "AF < 1.5 indica pasividad extrema (sus subidas son valor puro); AF > 3.5 indica hiperagresión."
          },
          {
            "label": "3. WTSD Y W$SD",
            "text": "WTSD > 33% con W$SD < 45% confirma que paga demasiados rivers con manos perdedoras."
          }
        ]
      }
    },
    {
      "title": "27.1 · Fórmulas de SPR (Stack-to-Pot Ratio) y fundamentos de ICM",
      "body": "Dos ecuaciones gobiernan cuánto vale comprometer tu stack en Cash y en Torneos (MTT):<br>• <strong>SPR = Stack Efectivo ÷ Bote al inicio del Flop</strong>. Con <strong>SPR bajo (1–3)</strong>, las top pairs y overpairs están prácticamente comprometidas; con <strong>SPR alto (10+)</strong>, necesitas manos mucho más fuertes (sets, escaleras, colores) para jugarte 100bb.<br>• <strong>ICM (Independent Chip Model):</strong> en torneos con premios escalonados, <strong>las fichas tienen utilidad marginal decreciente</strong>: duplicar tu stack nunca duplica tu <code>$EV</code> en premios, por lo que perder fichas duele más de lo que beneficia ganarlas.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📐 SPR = STACK / BOTE",
        "leftText": "Stack 90bb en bote 6bb → SPR 15 (exige manos ocultas fuertes). Stack 85bb en bote 4-Bet de 45bb → SPR 1.9 (Top Pair va all-in).",
        "rightLabel": "🏆 ICM EN TORNEOS (MTT)",
        "rightText": "100% de las fichas ≠ 100% del prize pool. En burbuja o mesa final necesitas mucha más equidad para pagar un all-in."
      }
    }
  ],
  "27.2": [
    {
      "title": "27.2 · Ejecución según SPR: manos de compromiso vs manos especulativas",
      "body": "Tu plan desde el Flop cambia de raíz según el <strong>SPR</strong> que se haya creado preflop:<br>• <strong>En SPR bajo (ej. SPR 2–3.5 tras un 3-Bet):</strong> manos como <code>A♠ Q♠</code> ligando top pair o <code>J♥ J♣</code> en flop 9-5-2 suben enormemente de valor y buscan meter el stack en 1 o 2 calles.<br>• <strong>En SPR alto (SPR 12–18 en bote simple IP):</strong> parejas altas simples (<code>AA</code> sin mejorar) sufren si meten 100bb contra resistencia seria, mientras que <strong>conectores suited y parejas bajas (<code>66</code>, <code>87s</code>)</strong> brillan En Posición por sus gigantescas Implied Odds.",
      "visual": {
        "kind": "spotlight",
        "badge": "BOTE 3-BET · SPR 2.8 (COMPROMISO)",
        "cards": [
          "Qd",
          "Qs"
        ],
        "board": [
          "Tc",
          "6d",
          "2s"
        ],
        "note": "Bote 25bb y stacks efectivos de 70bb (SPR 2.8): QQ es un monstruo absoluto diseñado para jugar por todo el stack."
      }
    },
    {
      "title": "27.2 · Ejecución bajo presión ICM: atacar stacks medios y proteger supervivencia",
      "body": "En burbuja de cobros o Mesa Final de un torneo, el <strong>ICM</strong> altera por completo los rangos de Push y Call:<br>• <strong>Como Big Stack agresor:</strong> presiona implacablemente a los <strong>stacks medios</strong> cuando hay uno o dos <em>short-stacks</em> agonizando en la mesa; los stacks medios no pueden arriesgarse a bustear antes que el short-stack.<br>• <strong>Al pagar un All-in (rol defensor):</strong> debido al <em>Bubble Factor</em>, si un spot en Cash requiere 38% de equidad para pagar, bajo ICM severo puede exigirte <strong>48%–55% de equidad</strong> (foldeando manos como <code>AQo</code> o <code>88</code>).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. BIG STACK EN MESA FINAL",
            "text": "Máxima licencia para abrir y 3-betear contra stacks medios que temen perder saltos de premio."
          },
          {
            "label": "2. STACK MEDIO CON SHORTS VIVOS",
            "text": "Evita colisiones marginales pagando all-ins de stacks que te cubren; sí puedes empujar tú primero con Fold Equity."
          },
          {
            "label": "3. SHORT STACK (<10bb)",
            "text": "Menor distorsión ICM al empujar, pero vigila los saltos inmediatos si otro jugador tiene 1bb."
          }
        ]
      }
    }
  ],
  "27.3": [
    {
      "title": "27.3 · Fugas críticas: muestras diminutas de HUD, ceguera de SPR y suicidio ICM",
      "body": "Tres fallos técnicos arruinan sesiones enteras de jugadores que conocen estos conceptos solo a medias:<br>• <strong>Fiar todo el stack a un stat con 25 manos:</strong> que alguien tenga 3-Bet del 20% en 20 manos solo significa que recibió buenas cartas dos veces; requiere cientos de manos para converger.<br>• <strong>Sobrevalorar Top Pair con SPR 15:</strong> pagar tres apuestas grandes en un bote simple (100bb) con <code>A-K</code> en <code>K-9-6-4-2</code> cuando un regular pasivo bombardea.<br>• <strong>Pagar all-ins 'por ChipEV' en burbuja de Mesa Final:</strong> ganar fichas marginales a costa de arriesgar saltos de premios enormes.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FUGA DE EV",
        "leftText": "Hacer 4-Bet bluff porque el HUD marca '3-Bet 18%' en solo 22 manos, o jugarse 120bb con un solo par en SPR 16.",
        "rightLabel": "✅ EJECUCIÓN PRO",
        "rightText": "Exigir muestra suficiente para cada stat, ajustar la fuerza de un par al SPR y añadir prima de riesgo ICM al pagar."
      }
    },
    {
      "title": "27.3 · Corrección técnica: tamaños de muestra mínimos y Bubble Factor",
      "body": "Aplica rigor estadístico antes de desviarte por un número en pantalla o en un torneo:<br>• <strong>Convergencia del HUD:</strong> <strong>VPIP y PFR</strong> empiezan a orientar desde <strong>40–60 manos</strong>; <strong>3-Bet y Fold to C-Bet</strong> requieren <strong>150–300+ manos</strong>; stats de River o 4-Bet exigen <strong>1.000+ manos</strong>.<br>• <strong>Cálculo mental ICM (Prima de Riesgo):</strong> convierte siempre las Pot Odds de fichas aplicando tu prima de riesgo (+5% a +15% extra de equidad necesaria en burbujas y FT).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. 50+ MANOS (VPIP/PFR)",
            "text": "Suficiente solo para distinguir rápido a un recreacional 55/5 de un jugador tight 15/12."
          },
          {
            "label": "2. 250+ MANOS (3-BET / C-BET)",
            "text": "Umbral razonable para empezar a explotar tendencias preflop de 3-Bet y defensa al Flop."
          },
          {
            "label": "3. PRIMA ICM AL CALL",
            "text": "En saltos grandes de premios, exige siempre un +8% a +15% extra de equidad por encima del ChipEV para pagar un shove."
          }
        ]
      }
    }
  ],
  "27.4": [
    {
      "title": "27.4 · Manipulación estratégica del SPR con tus sizings preflop",
      "body": "Los jugadores avanzados no aceptan el SPR como un accidente: <strong>diseñan el SPR preflop</strong> según su mano y el rival:<br>• Cuando haces 3-Bet OOP con manos fuertes pero vulnerables a proyectos (<code>QQ</code>, <code>JJ</code>, <code>AK</code>) contra un stack de 100bb, subir a <strong>4x–4.5x</strong> en vez de 3x reduce el SPR en el Flop de ~4.5 a ~3, facilitando meter todo el stack sin decisiones difíciles en Turn.<br>• Contra stacks cortos (35bb–45bb), cuida tus aperturas y 3-Bets con conectores bajos: sin SPR profundo no tendrás Implied Odds para rentabilizar sets o proyectos.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🔧 SPR CORTO (35bb–50bb EFECTIVAS)",
        "leftText": "Prioriza cartas altas (broadways, pares medios-altos) que ligan top pairs dominantes con SPR bajo.",
        "rightLabel": "🔧 SPR PROFUNDO (150bb+ EFECTIVAS)",
        "rightText": "Sube el valor de manos que fabrican las nuts (Ases suited al color máximo, parejas para set-mining, conectores IP)."
      }
    },
    {
      "title": "27.4 · Lectura cruzada de stats de HUD para detectar líneas débiles",
      "body": "Una estadística aislada miente; el poder real del HUD aparece al <strong>cruzar dos o tres indicadores</strong>:<br>• <strong>PFR alto (25%) + C-Bet Flop alta (80%) + C-Bet Turn baja (38%):</strong> perfil clásico que dispara Flop con todo y se rinde en Turn; flótale en posición sin piedad.<br>• <strong>WTSD bajo (21%) + W$SD alto (59%):</strong> jugador ultraconservador que foldea todas sus parejas medias ante presión y solo llega al showdown con las nuts; atácalo con barriles múltiples.",
      "visual": {
        "kind": "spotlight",
        "badge": "EXPLOTACIÓN POR CRUCE DE HUD",
        "cards": [
          "Kh",
          "Qh"
        ],
        "board": [
          "Ts",
          "7h",
          "2c",
          "4d"
        ],
        "note": "Rival con C-Bet Flop 82% pero C-Bet Turn 36% hace Bet Flop y Check Turn: tu apuesta IP en Turn con K♥ Q♥ se lleva el bote a menudo."
      }
    }
  ],
  "27.5": [
    {
      "title": "27.5 · Protocolo en 3 pasos: HUD, SPR e ICM antes de jugarte la caja",
      "body": "Antes de comprometer tu stack en cualquier mano importante, verifica estas tres coordenadas:<br>• <strong>Paso 1 (Contexto ICM / Formato):</strong> ¿Estoy en Cash (ChipEV puro) o hay saltos de premio/burbuja que exigen prima de equidad extra?<br>• <strong>Paso 2 (Cálculo de SPR):</strong> divide Stack Efectivo entre Bote en Flop; define si una sola pareja vale el stack (SPR <= 3) o requiere control (SPR >= 8).<br>• <strong>Paso 3 (Validación de HUD):</strong> revisa VPIP/PFR/AF verificando siempre el número de manos de la muestra.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. MIDE EL ICM",
            "text": "En Cash cada ficha vale dinero lineal; en MTT cerca de premios, prioriza supervivencia y presiona stacks atados."
          },
          {
            "label": "2. CALCULA EL SPR",
            "text": "SPR <= 3 compromete top pairs fuertes; SPR >= 10 exige dobles+, sets o lecturas claras."
          },
          {
            "label": "3. CRUZA EL HUD",
            "text": "Confirma el tamaño de muestra antes de asumir que un rival es maníaco o nit."
          }
        ]
      }
    },
    {
      "title": "27.5 · Síntesis maestra: Lectura de HUD, SPR e ICM",
      "body": "Un maestro de póker lee más allá de sus dos cartas: lee la <strong>geometría de los stacks (SPR)</strong>, el <strong>valor monetario real de las fichas (ICM)</strong> y la <strong>huella estadística del oponente (HUD)</strong>.<br>• Integrar estas tres herramientas evita errores catastróficos de stack completo y te muestra dónde residen los puntos de presión más rentables de la mesa.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📊 DATOS + ESTRUCTURA",
        "leftText": "HUD validado por muestra + planificación del SPR desde preflop = decisiones postflop limpias y sin sorpresas.",
        "rightLabel": "🏅 INTELIGENCIA DE TORNEO",
        "rightText": "Dominar el ICM convierte las fases finales de MTT en un terreno donde acumulas fichas sin arriesgar tu torneo en spots marginales."
      }
    }
  ],
  "28.1": [
    {
      "title": "28.1 · Matemática de la Varianza, muestra y winrate en bb/100",
      "body": "En No-Limit Hold'em tu rendimiento real se mide en <strong>bb/100</strong> (ciegas grandes ganadas cada 100 manos), pero la <strong>desviación estándar ronda las 80–100 bb/100</strong>:<br>• Debido a esa volatilidad matemática, incluso un ganador sólido de <strong>+5 bb/100</strong> experimentará con total normalidad rachas negativas (<em>downswings</em>) de 15 a 25 cajas y tramos de <strong>20.000 a 40.000 manos</strong> en empate o pérdida.<br>• Evaluar tu nivel por el resultado de una sesión de 500 manos es estadísticamente equivalente a juzgar una moneda por tres lanzamientos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. < 10.000 MANOS",
            "text": "Ruido estadístico puro: la suerte en coolers y flips domina por completo el gráfico a corto plazo."
          },
          {
            "label": "2. 50.000 – 100.000 MANOS",
            "text": "Empieza a revelarse tu rango real de bb/100 y la línea de EV All-in cobra significado."
          },
          {
            "label": "3. DESVIACIÓN ~90 bb/100",
            "text": "Aceptar la varianza como parte natural del juego protege tu confianza cuando tomas decisiones +EV."
          }
        ]
      }
    },
    {
      "title": "28.1 · Reglas de Bankroll Management: Cash (30–50 cajas) vs MTT (100+)",
      "body": "El <strong>Bankroll (Banca)</strong> es tu herramienta de trabajo para absorber la varianza con un <strong>Riesgo de Ruina cercano a 0%</strong>:<br>• <strong>Cash Games (100bb por buy-in):</strong> mantén un colchón de <strong>30 a 50 buy-ins</strong> del nivel que juegas (ej. para NL50 donde 1 caja = $50, banca de $1.500 a $2.500).<br>• <strong>Torneos Multimesa (MTT):</strong> como el dinero se concentra en el top 1%–3% de plazas, la varianza es mucho más violenta; exige un mínimo de <strong>100 a 200+ buy-ins medios</strong> para jugar sin presión financiera.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💵 BANCA CASH (30–50 CAJAS)",
        "leftText": "Distribución de ganancias suave calle a calle: 30–50 buy-ins de 100bb absorben downswings estándar con seguridad.",
        "rightLabel": "🏆 BANCA MTT (100–200+ BUY-INS)",
        "rightText": "Premios concentrados arriba en fields grandes: requiere 100+ entradas para soportar largas sequías sin mesa final."
      }
    }
  ],
  "28.2": [
    {
      "title": "28.2 · Estrategia dinámica de ascenso y descenso de nivel (Shot-Taking)",
      "body": "Gestionar banca no significa estancarse para siempre, sino <strong>subir con red de seguridad y bajar sin ego</strong>:<br>• <strong>Protocolo de Shot-Taking:</strong> si tu regla base es 40 cajas del nivel actual y acumulas 45 cajas equivalentes con 5 destinadas al siguiente nivel, toma un <em>shot</em> controlado de 3 a 5 cajas en el límite superior en horarios blandos.<br>• Si el shot sale mal y pierdes esas 4–5 cajas, <strong>bajas inmediatamente y de forma automática</strong> a tu nivel base a reconstruir, sin excepción.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. ACUMULA EL COLCHÓN",
            "text": "Reúne tu banca base completa más 4–5 buy-ins dedicados exclusivamente al intento en el nivel superior."
          },
          {
            "label": "2. SELECCIONA MESA AL SUBIR",
            "text": "Haz tus primeros disparos en horarios con recreacionales y con menos mesas abiertas para jugar tu A-Game."
          },
          {
            "label": "3. BAJA SIN EGO",
            "text": "Si consumes las cajas del shot, regresa al instante a tu nivel anterior: tu banca nunca entra en peligro."
          }
        ]
      }
    },
    {
      "title": "28.2 · Diagnóstico temprano del Tilt: Bad Beats y Winner's Tilt",
      "body": "El <strong>Tilt</strong> es cualquier estado emocional que degrada la calidad técnica de tus decisiones respecto a tu <em>A-Game</em>:<br>• <strong>Tilt de Injusticia / Venganza (tras Bad Beats):</strong> sientes que 'te deben un bote', empiezas a pagar de más por frustración, abres manos basura y buscas cazar al rival que te ligó un 2-outer.<br>• <strong>Winner's Tilt (Tilt del Ganador):</strong> ¡igual de peligroso! Al ir ganando 4 cajas te sientes invencible, relajas tu selección preflop y regalas ganancias jugando manos especulativas caras 'porque es dinero de la casa'.",
      "visual": {
        "kind": "compare",
        "leftLabel": "😡 TILT POR BAD BEAT / INJUSTICIA",
        "leftText": "Síntomas: clic rápido sin pensar, abrir rangos por rabia, negarse a foldear bluff-catchers evidentes.",
        "rightLabel": "🥂 WINNER'S TILT (EUFORIA)",
        "rightText": "Síntomas: pagar 3-Bets fuera de odds 'para ver un flop' pensando que estás en racha y descuidar los fundamentos."
      }
    }
  ],
  "28.3": [
    {
      "title": "28.3 · Fugas destructivas: perseguir pérdidas y subir de nivel en caliente",
      "body": "Un jugador puede tardar un mes de estudio disciplinado en ganar +15 cajas a 5 bb/100 y <strong>destruir las mismas 15 cajas en dos horas de descontrol</strong>:<br>• <strong>Alargar la sesión cansado para 'quedar en cero' (Stuck Mindset):</strong> el póker es una única sesión continua de por vida; quedar -2 cajas hoy o recuperarlas jugando tu C-Game a las 3 a.m. tiene expectativas opuestas.<br>• <strong>Subir de nivel para recuperar rápido:</strong> es la causa #1 por la que jugadores con talento técnico quiebran su banca repetidamente.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ ESPIRAL DE RUINA",
        "leftText": "Perder 3 cajas en NL25 → abrir NL100 enfadado para 'recuperar en una mano' → perder medio bankroll en 20 minutos.",
        "rightLabel": "✅ MENTALIDAD DE LARGO PLAZO",
        "rightText": "Cerrar sesión al notar fatiga o frustración: proteger 10bb/100 de errores de C-Game vale tanto como estudiar solvers."
      }
    },
    {
      "title": "28.3 · Corrección técnica: Stop-Loss emocional y enfoque en proceso +EV",
      "body": "Sustituye los límites arbitrarios de dinero por un <strong>Stop-Loss de Calidad de Decisión</strong> respaldado por red de emergencia:<br>• <strong>Stop-Loss técnico/emocional:</strong> en cuanto detectes dos errores seguidos provocados por emoción, clic impulsivo o fatiga mental (incluso si vas ganando dinero), marca 'Sit Out Next BB' y cierra las mesas.<br>• <strong>Red de seguridad numérica:</strong> fija un tope máximo (ej. 4–5 cajas en Cash) donde te obligas a hacer una pausa mínima de 30 minutos fuera de pantalla para auditar si sigues en A-Game.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. DETECTA LA SEÑAL FÍSICA",
            "text": "Respiración acelerada, quejas por la suerte o jugar sin calcular combos = alerta amarilla inmediata."
          },
          {
            "label": "2. ACTIVA SIT OUT NEXT BB",
            "text": "No esperes 'solo una órbita más para recuperar': corta la sangría de EV en el momento exacto."
          },
          {
            "label": "3. JUZGA SOLO LA DECISIÓN",
            "text": "Si metiste el stack con 75% de equidad y perdiste, anota la mano como un éxito técnico rotundo."
          }
        ]
      }
    }
  ],
  "28.4": [
    {
      "title": "28.4 · Ajuste de banca según formato, velocidad y winrate esperado",
      "body": "Las 30–50 cajas de Cash y 100+ de MTT son puntos de partida que debes calibrar a las variables reales de tu juego:<br>• <strong>Mesas Zoom/Fast-Fold o 6-Max muy duros:</strong> tu winrate en <code>bb/100</code> suele ser más estrecho (2–4 bb/100), lo que amplifica la duración y profundidad de los downswings → usa <strong>50–70 cajas</strong>.<br>• <strong>MTTs de fields gigantes (1.000+ jugadores) o formato Turbo/PKO:</strong> la varianza se dispara respecto a torneos de 150 jugadores → eleva tu banca a <strong>150–250 buy-ins</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🌊 MENOR VARIANZA RELATIVA",
        "leftText": "Mesas regulares con recreacionales claros (winrate 8+ bb/100) o Sit&Go/MTT de field pequeño (<200 entradas).",
        "rightLabel": "⚡ ALTA VARIANZA ESTRUCTURAL",
        "rightText": "Pools duros de bajo winrate, PLO, MTTs masivos de miles de personas o satélites Todo-o-Nada: exigen el doble de banca."
      }
    },
    {
      "title": "28.4 · Rutina profesional fuera de mesa: revisión en frío vs en caliente",
      "body": "Cómo trabajas <strong>fuera de las mesas</strong> determina qué tan rápido sube tu winrate y qué tan sólido es tu juego mental:<br>• <strong>Jamás analices manos largas mientras estás jugando:</strong> roba atención de tus mesas activas y alimenta el tilt si perdiste el bote. Simplemente <strong>marca la mano con un botón (Tag Hand)</strong> y sigue concentrado.<br>• Dedica un <strong>20%–30% de tu tiempo total al estudio en frío</strong> (al día siguiente): revisa botes marcados filtrando primero tus propias decisiones recurrentes (defensa BB, C-Bets, calls en River), no solo los coolers inevitables.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. CALENTAMIENTO (10 MIN)",
            "text": "Repasa una nota técnica o rango objetivo antes de abrir tu primera mesa del día."
          },
          {
            "label": "2. MARCA Y CONTINÚA",
            "text": "En sesión solo etiqueta spots dudosos en 1 clic sin detenerte a lamentar el runout."
          },
          {
            "label": "3. REVISIÓN EN FRÍO",
            "text": "Estudia al día siguiente buscando fugas repetibles de rango, nunca buscando justificar un bad beat."
          }
        ]
      }
    }
  ],
  "28.5": [
    {
      "title": "28.5 · Protocolo de blindaje en 3 pasos antes y después de cada sesión",
      "body": "Convierte la gestión profesional en un hábito automático con estas tres reglas inquebrantables:<br>• <strong>Paso 1 (Pre-Sesión):</strong> confirma que el nivel elegido respeta tu regla de Bankroll (30–50 cajas Cash / 100+ MTT) y que estás descansado.<br>• <strong>Paso 2 (Durante Sesión):</strong> monitorea tu calidad de pensamiento (conteo de combos, lectura de sizings); activa Stop-Loss emocional ante cualquier rastro de Tilt.<br>• <strong>Paso 3 (Post-Sesión):</strong> cierra sin mirar el cajero a cada minuto y selecciona 3 manos dudosas para revisión técnica.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. VERIFICA BANCA Y ENERGÍA",
            "text": "Juega solo niveles pagados por tu bankroll real y nunca inicies sesión agotado o alterado."
          },
          {
            "label": "2. PROTEGE TU A-GAME",
            "text": "Trata igual ganar 4 cajas que perder 4 cajas: cada mano nueva empieza en 0 con su propio EV."
          },
          {
            "label": "3. SEPARA EV DE SUERTE",
            "text": "Evalúa tu jornada por la pureza técnica de tus decisiones y tu disciplina para cerrar a tiempo."
          }
        ]
      }
    },
    {
      "title": "28.5 · Síntesis maestra: Varianza, Bankroll y Gestión de Tilt",
      "body": "La ventaja técnica más brillante del mundo vale cero si la destruyes jugando fuera de banca o bajo los efectos del Tilt.<br>• Respetar la <strong>matemática de la varianza</strong>, blindar tu <strong>bankroll según el formato</strong> y aplicar un <strong>stop-loss emocional estricto</strong> convierten tu conocimiento teórico en ganancias sostenibles año tras año.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎲 APOSTADOR EMOCIONAL",
        "leftText": "Juega niveles por impulso, mide su valía por el resultado diario y regala semanas de trabajo en una noche de tilt.",
        "rightLabel": "🏛️ PROFESIONAL INQUEBRANTABLE",
        "rightText": "Domina la varianza con banca profunda, protege su estado mental y capitaliza su ventaja +EV en cientos de miles de manos."
      }
    }
  ],
  "29.1": [
    {
      "title": "29.1 · Definición formal del Equilibrio de Nash aplicada al póker",
      "body": "Un <strong>Equilibrio de Nash</strong> es un par (o conjunto) de estrategias donde <strong>ningún jugador puede aumentar su Valor Esperado (EV) cambiando unilateralmente su estrategia</strong> si los demás mantienen la suya:<br>• En un juego de suma cero Heads-Up (sin rake), jugar la estrategia de Nash garantiza como mínimo un EV inexpugnable: tu peor resultado posible contra el mejor jugador del mundo es el valor teórico del juego.<br>• Si tu rival <strong>se desvía de Nash</strong> (por ejemplo, farolea de más o defiende de menos), deja su rango expuesto: o pierde EV automáticamente contra tu estrategia de Nash o habilita una explotación aún más letal.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. NINGÚN INCENTIVO UNILATERAL",
            "text": "En el equilibrio, cambiar por tu cuenta una acción pura o frecuencia mixta nunca mejora tu EV contra el solver."
          },
          {
            "label": "2. FRECUENCIAS INDIFERENTES",
            "text": "Nash ajusta tus faroles y defensas para que las manos fronterizas del rival tengan exactamente el mismo EV entre sus opciones."
          },
          {
            "label": "3. VULNERABILIDAD AL DESVÍO",
            "text": "En cuanto un jugador rompe sus frecuencias mínimas o capa su rango, nace un hueco matemático explotable."
          }
        ]
      }
    },
    {
      "title": "29.1 · El Juego de Clairvoyance y por qué un rango capeado es indefendible",
      "body": "El modelo clásico de <strong>Clairvoyance (Juego de Clarividencia, <code>[0,1]</code>)</strong> explica toda la teoría moderna de polarización:<br>• Imagina el River: el Jugador A tiene un <strong>rango perfectamente polarizado</strong> (solo tiene las Nuts absolutas o Aire total, conocidos para sí mismo) y el Jugador B solo tiene <strong>Bluff-Catchers medios (rango capeado)</strong>.<br>• Aunque B sepa con certeza la estructura del rango de A, <strong>¡A captura una ganancia positiva garantizada del bote!</strong> Cuanto mayor es el stack disponible para overbetear, mayor porción del bote conquista el rango polarizado frente al rango capeado.",
      "visual": {
        "kind": "compare",
        "leftLabel": "👑 RANGO POLARIZADO (NUTS + AIRE)",
        "leftText": "Captura EV extra del bote: sus nuts ganan el bote + la apuesta cuando pagan, y sus bluffs roban el bote cuando foldean.",
        "rightLabel": "⛓️ RANGO CAPEADO (SOLO MEDIAS)",
        "rightText": "Estructuralmente indefendible: jamás puede subir por valor y está condenado a adivinar como Bluff-Catcher puro."
      }
    }
  ],
  "29.2": [
    {
      "title": "29.2 · Ejecución con stacks cortos (<= 15bb): Tablas de Nash Push/Fold",
      "body": "Cuando el stack efectivo cae a <strong>15bb o menos</strong> (especialmente <strong><= 12bb</strong> en SB vs BB o BTN), abrir a 2bb y jugar postflop regala realización de equidad al rival o te compromete sin fold equity. La solución óptima converge hacia <strong>Nash Push/Fold</strong>:<br>• En <strong>SB vs BB con 10bb</strong>, el equilibrio de Nash empuja <em>All-in</em> más del <strong>55%–60% de la baraja</strong> (todos los pares, Ases, Reyes suited, conectores y damas/jotas amplias), mientras la BB solo puede pagar rentable alrededor del <strong>35%–38%</strong>.<br>• Al ir All-in realizas el <strong>100% de tu equidad</strong> y maximizas tu presión sobre manos medias del defensor.",
      "visual": {
        "kind": "spotlight",
        "badge": "NASH PUSH SB VS BB · 10bb EFECTIVAS",
        "cards": [
          "Ks",
          "6s"
        ],
        "board": [
          "Ah",
          "9d",
          "4c"
        ],
        "note": "Con 10bb en SB cuando todos foldean: K♠ 6♠ es un Push directo de Nash (+EV); hacer limp o fold regala ciegas valiosas."
      }
    },
    {
      "title": "29.2 · Ejecución postflop: detectar y triturar rangos capeados",
      "body": "Con 100bb de stack, tu objetivo ofensivo número uno es identificar cuándo la línea pasiva de tu rival ha dejado su rango <strong>capeado e indefendible</strong>:<br>• Ejemplo real: abres en CO, BTN solo paga (<em>ya capó AA, KK, QQ, AK que habrían hecho 3-Bet</em>). Sale flop <code>A♠ T♦ 4♣</code>, apuestas 33% y BTN solo paga (<em>capa sets de TT y 44 si los sube a menudo</em>).<br>• En Turn <code>2♥</code> y River <code>7♣</code>, tú tienes todos los <code>AA</code>, <code>TT</code>, <code>ATs</code> y <code>AK</code>, mientras su techo es <code>AQ/AJ</code>: aplicas <strong>Overbet en Turn y Shove en River</strong> recreando el juego de Clairvoyance.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. DETECTA EL TOPE RIVAL",
            "text": "Rastrea qué manos nuts eliminó el rival al no hacer 3-Bet preflop o al no subir en Flop/Turn."
          },
          {
            "label": "2. CONFIRMA TUS NUTS",
            "text": "Verifica que la textura actual mantiene los sets superiores, overpairs o colores máximos en tu propio rango."
          },
          {
            "label": "3. EXPANDE GEOMÉTRICAMENTE",
            "text": "Usa Overbets (125%–200% Pot) con tus nuts + cuota exacta de bluffs para hacer su rango medio indefendible."
          }
        ]
      }
    }
  ],
  "29.3": [
    {
      "title": "29.3 · Fugas críticas: auto-capear todas tus líneas pasivas y malinterpretar Nash",
      "body": "Dos errores conceptuales graves separan a los aficionados de GTO de los profesionales:<br>• <strong>Capear tu propio rango al 100% cada vez que pasas o solo pagas:</strong> si subes siempre tus sets en el Flop y apuestas siempre tus colores en el Turn, tu línea de Check-Call llega al River 100% capeada y los buenos regulares te destrozarán a base de Overbets.<br>• <strong>Aplicar tablas Nash Heads-Up Push/Fold en mesa 6-Max con ICM:</strong> las tablas puras de Nash HU ignoran a los jugadores que faltan por hablar y el coste ICM de bustear en un torneo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ RANGO PROPIO INDEFENDIBLE",
        "leftText": "Subir el 100% de tus manos fuertes en Flop: cada vez que solo pagas, anuncias a gritos que tu techo es un simple top pair.",
        "rightLabel": "✅ RANGO PROTEGIDO (UNCAPPED)",
        "rightText": "Retener algunos sets, nut flushes o dobles parejas en tu línea de Check-Call para castigar las Overbets rivales."
      }
    },
    {
      "title": "29.3 · Corrección técnica: cuándo Nash pierde dinero frente a la explotación",
      "body": "Recuerda una verdad matemática fundamental: <strong>Nash no siempre es la estrategia que más dinero gana contra un rival imperfecto</strong>:<br>• Supón que en el River el rival apuesta el bote con <strong>0% de faroles</strong> (solo nuts). La estrategia de Nash pagaría el 50% (MDF) para no ser explotada por faroles... ¡y perdería dinero en cada call! La <strong>Mejor Respuesta (Best Response / Explotación)</strong> foldea el 100% y ahorra una fortuna.<br>• Usa Nash para entender el punto de equilibrio y blindar tus rangos, y pivota hacia la <em>Best Response</em> en cuanto el rival revele un desvío fijo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚖️ DEFENSA DE EQUILIBRIO (NASH)",
        "leftText": "Paga la frecuencia MDF para neutralizar faroles teóricos; óptima contra rivales capaces de ajustar sus bluffs.",
        "rightLabel": "🎯 MEJOR RESPUESTA (BEST RESPONSE)",
        "rightText": "Contra un rival desequilibrado que nunca farolea ese spot, foldea el 100% de los bluff-catchers y maximiza tu EV."
      }
    }
  ],
  "29.4": [
    {
      "title": "29.4 · Ajustes por profundidad de stack y posición en Push/Fold",
      "body": "A medida que cambia el stack entre 5bb y 20bb o cambias de asiento, la frontera entre <em>Min-Raise</em> y <em>Open-Push</em> se desplaza:<br>• <strong><= 10bb (Zona Push/Fold pura):</strong> casi todo tu rango se juega All-in o Fold, especialmente desde CO, BTN y SB (con antes activos los rangos de shove se ensanchan notablemente porque el bote muerto inicial es un 50%–80% mayor).<br>• <strong>13bb–18bb (Zona híbrida):</strong> desde posiciones tempranas (UTG/MP) ya prefieres abrir a 2bb con tus manos extremas + bluffs y reservar el Open-Shove directo para pares medios (<code>55–88</code>) o <code>AQo/AJo</code> que sufren postflop pero tienen enorme equidad preflop.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. <= 10bb + ANTES",
            "text": "Push/Fold directo: el bote inicial con antes hace que robar las ciegas aumente tu stack un 20%–25% sin ver flop."
          },
          {
            "label": "2. 14bb – 18bb HÍBRIDO",
            "text": "Combina Min-Raise (2bb) con manos que juegan bien o foldean barato, y Open-Shove o 3-Bet Shove con pares y Ases altos."
          },
          {
            "label": "3. AJUSTE POR POSICIÓN",
            "text": "En UTG con 12bb aún pasan 5 rivales detrás (rango compacto ~16%–20%); en SB solo queda BB (rango >50%)."
          }
        ]
      }
    },
    {
      "title": "29.4 · Explotación de desviaciones en Push/Fold y rangos polarizados",
      "body": "En el mundo real, casi nadie paga los All-ins cortos con la exactitud fría de una tabla de Nash:<br>• <strong>El pool humano paga demasiado tight en la BB:</strong> la tabla de Nash pide pagar un shove de 10bb desde SB con manos incómodas como <code>K7o</code>, <code>Q8s</code> o <code>J9s</code>; la mayoría de humanos las foldean.<br>• <strong>Consecuencia explotativa:</strong> si la BB foldea un 10% más que Nash, tu rango rentable de Push en SB salta del ~58% a <strong>prácticamente el 90%–100% (Any Two Cards)</strong>. Si en cambio la BB es una Station que paga con cualquier figura, cierra tu Push a valor lineal sólido.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🚀 VS BB CAUTA (SOBRE-FOLDEA)",
        "leftText": "Rechaza llamadas marginales tipo K-8o o Q-9o: amplía tu Push en SB hasta casi cualquier par de cartas (ATC).",
        "rightLabel": "🔒 VS BB LOOSE (PAGA DE MÁS)",
        "rightText": "Elimina la base débil de tus shoves (conectores bajos offsuit) y empuja un rango lineal de cartas altas y pares."
      }
    }
  ],
  "29.5": [
    {
      "title": "29.5 · Protocolo en 3 pasos: equilibrio de Nash y ataque a rangos capeados",
      "body": "Integra la visión de Teoría de Juegos en cada mano mediante este radar de tres niveles:<br>• <strong>Paso 1 (Revisa profundidad):</strong> si estás <code><= 12–15bb</code>, evalúa solución Push/Fold ajustada por antes, posición e ICM.<br>• <strong>Paso 2 (Audita si alguien está capeado):</strong> postflop con stacks profundos, identifica quién conserva las nuts y quién tiene un techo de parejas medias.<br>• <strong>Paso 3 (Protege o Explota):</strong> blinda tus propias líneas pasivas con trampas contra buenos regulares, y aplica máxima polarización (Overbets) o Best Response cuando el rival deje un rango indefendible.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. STACK CORTO → NASH BASE",
            "text": "Con <=12bb usa rangos de Push/Fold inexplotables y ensánchalos si las ciegas sobre-foldean."
          },
          {
            "label": "2. STACK PROFUNDO → CLAIRVOYANCE",
            "text": "Ataca rangos capeados con sizings grandes polarizados; nunca regales showdown barato cuando dominas las nuts."
          },
          {
            "label": "3. EVITA AUTO-CAPEARTE",
            "text": "Incluye siempre algunas manos muy fuertes en tus líneas de Check-Back y Check-Call."
          }
        ]
      }
    },
    {
      "title": "29.5 · Síntesis maestra: Equilibrio de Nash y Rangos Indefendibles",
      "body": "Bienvenido al umbral del nivel <strong>GTO Pro</strong>: ahora comprendes la arquitectura matemática que sostiene todo el póker moderno.<br>• El <strong>Equilibrio de Nash</strong> te da un suelo inquebrantable de frecuencias, las <strong>tablas Push/Fold</strong> resuelven el juego corto, y el principio de <strong>Clairvoyance</strong> te enseña por qué proteger tus rangos de quedar capeados —y castigar sin piedad cuando el rival capa el suyo— define a la élite del juego.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🏛️ PILAR GTO (INEXPLOTABLE)",
        "leftText": "Equilibrio de frecuencias, protección de rangos pasivos y dominio exacto de soluciones Nash Push/Fold.",
        "rightLabel": "⚡ PILAR CLAIRVOYANCE (LETAL)",
        "rightText": "Polarización extrema y presión geométrica implacable en cuanto el rival deja su rango capeado e indefendible."
      }
    }
  ],
  "30.1": [
    {
      "title": "30.1 · Condición de indiferencia y origen de las frecuencias mixtas",
      "body": "En un equilibrio de Nash, un solver mezcla acciones (por ejemplo, <strong>60% Bet / 40% Check</strong>) únicamente cuando ambas líneas generan exactamente el mismo valor esperado: <strong>EV(Bet) = EV(Check)</strong>.<br>• La frecuencia exacta no busca «confundir» por azar, sino construir rangos balanceados en calles futuras para que el rival no pueda explotar ni tu nodo de apuesta ni tu nodo de check.<br>• Si una mano tiene <strong>EV(Bet) = 4.12 bb</strong> y <strong>EV(Check) = 4.12 bb</strong>, la proporción protege la cobertura de texturas (Board Coverage) en Turn y River.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Igualdad de EV",
            "text": "Una mano solo mezcla acciones en GTO cuando EV(Apostar) y EV(Pasar) son matemáticamente idénticos."
          },
          {
            "label": "2. Protección de nodos",
            "text": "Incluir manos fuertes y medias en ambos ramos impide que el rival ataque tus checks o sobre-foldee."
          },
          {
            "label": "3. Cobertura de runouts",
            "text": "Mezclar combos garantiza tener nuts en casi cualquier carta que caiga en Turn y River."
          }
        ]
      }
    },
    {
      "title": "30.1 · Simplificación de árboles: 1 sizing vs múltiples sizings",
      "body": "Los árboles complejos con 4 o 5 tamaños de apuesta por calle suelen ganar menos de un <strong>0.3%–0.5% del bote</strong> en EV teórico respecto a un árbol bien simplificado de <strong>1 o 2 sizings</strong>.<br>• Cuando un solver reparte una mano entre 25%, 33% y 50% del bote, a menudo indica que la textura favorece una alta frecuencia de apuesta a tamaño contenido.<br>• En la práctica profesional, colapsar nodos redundantes elimina errores de construcción de rango y libera ancho de banda mental para detectar desvíos del rival.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ ÁRBOL HIPER-FRAGMENTADO",
        "leftText": "Usar 5 sizings en Flop sin saber cómo quedan compuestos tus rangos de Turn tras cada rama.",
        "rightLabel": "✅ SIMPLIFICACIÓN PRO",
        "rightText": "Elegir 1 o 2 sizings estratégicos que capturen >99.5% del EV del solver con ejecución humana impecable."
      }
    }
  ],
  "30.2": [
    {
      "title": "30.2 · Ejecución En Posición (IP): mezcla de C-Bet y Check-Back",
      "body": "Imagina <strong>BTN vs BB</strong> (bote único) en Flop <strong>K♠ 9♦ 4♣</strong> con <strong>9♠ 8♠</strong> o <strong>A♠ 4♠</strong>: el solver mezcla entre <strong>C-Bet 33%</strong> y <strong>Check-Back</strong>.<br>• Apostar extrae protección y niega equidad a overcards como QJ o JT del BB.<br>• Hacer Check-Back cierto porcentaje fortalece tu rango retrasado para que el BB no pueda disparar dos barriles rentables con aire cada vez que pasas en el Flop.",
      "visual": {
        "kind": "spotlight",
        "badge": "MIX IP · BTN VS BB",
        "cards": [
          "9s",
          "8s"
        ],
        "board": [
          "Ks",
          "9d",
          "4c"
        ],
        "note": "Par medio con backdoors: mezcla B33 y Check-Back para blindar ambos nodos en el Turn."
      }
    },
    {
      "title": "30.2 · Ejecución Fuera de Posición (OOP): Check-Call vs Check-Raise",
      "body": "Defendiendo <strong>BB vs BTN</strong> en Flop <strong>8♥ 5♦ 2♣</strong> ante C-Bet del 33%, manos como <strong>7♥ 6♥</strong> (proyecto de escalera abierta + backdoor de color) mezclan <strong>Check-Raise</strong> y <strong>Check-Call</strong>.<br>• Si subieras el 100% de tus 76s, cuando solo pagas el Flop y cae un <strong>9</strong> o un <strong>4</strong> en el Turn tu rango de Check-Call carecería de escaleras nuts.<br>• En mesas online contra regulares atentos, un <strong>RNG (1–100)</strong> o el palo secundario permite dividir la frecuencia sin patrones legibles.",
      "visual": {
        "kind": "spotlight",
        "badge": "MIX OOP · DEFENSA BB",
        "cards": [
          "7h",
          "6h"
        ],
        "board": [
          "8h",
          "5d",
          "2c"
        ],
        "note": "Dividir entre Check-Raise y Check-Call conserva escaleras ocultas en ambas líneas al caer 4 o 9."
      }
    }
  ],
  "30.3": [
    {
      "title": "30.3 · Fugas graves al malinterpretar salidas de un Solver",
      "body": "El error más caro entre jugadores intermedios-avanzados es memorizar porcentajes aislados sin comprender <strong>por qué</strong> el solver está indiferente.<br>• Si simplificas todas tus manos medias a <strong>100% Check</strong> pero olvidas incluir algunos Top Pairs fuertes en ese mismo check, tu rango queda capeado y cualquier regular te destruirá con overbets en Turn y River.<br>• Tampoco uses RNG en spots donde el rival comete un error claro: aleatorizar frente a un rival desequilibrado regala EV directo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ USO CIEGO DE RNG",
        "leftText": "Tirar un dado 50/50 para farolear contra un recreacional que paga el 80% de las veces.",
        "rightLabel": "✅ LECTURA DE INDIFERENCIA",
        "rightText": "Si el rival paga de más, EV(Bluff) < EV(Check): la mezcla desaparece y pasas el 100% de las veces."
      }
    },
    {
      "title": "30.3 · Corrección Pro: umbral entre RNG puro y desvío al 100%",
      "body": "En cuanto un rival se desvía aunque sea un <strong>5%</strong> de la frecuencia de defensa de equilibrio, las manos fronterizas dejan de tener idéntico EV.<br>• Contra <strong>over-folders</strong>: convierte toda mano mixta de Bet/Check con baja equidad de showdown en <strong>100% Bet</strong>.<br>• Contra <strong>jugadores agresivos/observadores</strong> de niveles altos: mantén la mezcla (con RNG o heurística de palos) para no ofrecer frecuencias estáticas que puedan auditar en su base de datos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Auditar la rama",
            "text": "Verifica si la mano es indiferente en el solver o si ya es 100% pura por sí sola."
          },
          {
            "label": "2. Evaluar al rival",
            "text": "¿Sobre-foldea, paga de más o juega cerca del equilibrio observando tus líneas?"
          },
          {
            "label": "3. Colapsar o mezclar",
            "text": "Desvía al 100% la opción de mayor EV ante un leak claro; usa RNG solo contra regs sólidos."
          }
        ]
      }
    }
  ],
  "30.4": [
    {
      "title": "30.4 · Impacto del Rake en soluciones Preflop y Postflop",
      "body": "Las soluciones de solver cambian drásticamente según la estructura de comisión (<strong>Rake</strong>):<br>• En <strong>Micro/Mid Stakes (rake alto ~5% con cap alto)</strong>, pagar preflop (Cold-Call) pierde enorme valor porque solo se cobra rake si se ve el Flop («No Flop, No Drop»), incentivando estrategias de <strong>3-Bet o Fold</strong> desde MP, CO y SB.<br>• En <strong>High Stakes o Torneos (sin rake por bote postflop)</strong>, reaparecen más cold-calls preflop y defensas más anchas en BB porque el bote final no sufre fricción fiscal.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💸 ALTO RAKE (NL25–NL100)",
        "leftText": "Estrategia SB/CO casi 100% 3-Bet o Fold: ganar el bote preflop ahorra ~3-5 bb/100 de comisión.",
        "rightLabel": "🏆 TIME-RAKE / MTT",
        "rightText": "Sin deducción porcentual postflop: aumentan los flats con manos especulativas y los bluff-catches finos."
      }
    },
    {
      "title": "30.4 · Adaptación de sizings según textura estática vs dinámica",
      "body": "La textura del Flop determina si conviene simplificar a un solo tamaño o conservar dos sizings diferenciados:<br>• <strong>Texturas secas y estáticas (A♠ 8♦ 3♣, K♣ 7♦ 2♥)</strong>: la equidad apenas cambia en Turn; simplificar IP a <strong>100% Range Bet 25%–33%</strong> pierde casi 0 EV.<br>• <strong>Texturas dinámicas y coordinadas (J♠ T♦ 8♠, 9♥ 8♥ 5♣)</strong>: las manos fuertes necesitan cobrar protección urgente; el solver abandona la apuesta de rango y polariza hacia <strong>B66%–B75% o Check</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Board seco estático",
            "text": "Ventaja de rango amplia y pocos draws: simplifica a apuesta pequeña (25%-33%) a alta frecuencia."
          },
          {
            "label": "2. Board dinámico húmedo",
            "text": "Equidades cambiantes: baja la frecuencia global de C-Bet y sube el tamaño (66%-75%)."
          },
          {
            "label": "3. Board favorable al caller",
            "text": "En 7-6-5 o 6-5-4 como abridor UTG, respeta una alta cuota de Check incluso con overpairs."
          }
        ]
      }
    }
  ],
  "30.5": [
    {
      "title": "30.5 · Algoritmo mental en 3 pasos para decisiones mixtas",
      "body": "Durante una sesión real no resuelves árboles desde cero; aplicas heurísticas destiladas de tus horas de estudio con solvers:<br>• <strong>Paso 1</strong>: Identifica si tu mano pertenece al núcleo puro (valor claro o trash puro) o a la frontera indiferente.<br>• <strong>Paso 2</strong>: Comprueba si algún rasgo del rival o del rake inclina la balanza hacia una acción al 100%.<br>• <strong>Paso 3</strong>: Si estás frente a un regular duro sin lectura extra, ejecuta tu regla de aleatorización sin dudar para proteger tus rangos.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Clasificar combo",
            "text": "Distingue acciones puras (100%) de combos fronterizos con EV(Bet) ≈ EV(Check)."
          },
          {
            "label": "2. Buscar asimetría",
            "text": "Si el rival sobre-foldea o paga de más, rompe el empate eligiendo 100% la línea explotativa."
          },
          {
            "label": "3. Aleatorizar vs Regs",
            "text": "Usa RNG o selección por palos/backdoors para mantener cobertura de boards en todas tus ramas."
          }
        ]
      }
    },
    {
      "title": "30.5 · Síntesis de maestría: Frecuencias Mixtas y Solvers",
      "body": "Dominar un solver no consiste en imitar un robot, sino en entender la arquitectura de incentivos detrás de cada frecuencia.<br>• <strong>Recuerda antes de pasar a la práctica</strong>: ningún árbol de solver te penaliza en EV por elegir entre dos opciones que ya están empatadas en equilibrio, siempre que mantengas tus rangos globales protegidos.<br>• El verdadero coste de EV ocurre cuando eliges una línea de <strong>0% de frecuencia</strong> (dominada en EV) o dejas un nodo entero completamente capeado.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚠️ ERROR COSTOSO DE EV",
        "leftText": "Ejecutar una acción que el solver marca al 0% o vaciar de manos fuertes todo tu rango de check.",
        "rightLabel": "🎯 MAESTRÍA GTO PRO",
        "rightText": "Simplificar sizings con criterio, proteger nodos clave y desviar las mezclas al 100% ante fugas rivales."
      }
    }
  ],
  "31.1": [
    {
      "title": "31.1 · Matemática de Card Removal y matriz de combos vivos",
      "body": "La baraja genera <strong>1.326 combinaciones</strong> iniciales, pero cada carta visible en tu mano o en la mesa destruye combos específicos del rival (<strong>Card Removal</strong>):<br>• <strong>Parejas de mano (AA–22)</strong>: 6 combos base → bajan a <strong>3 combos</strong> si ves 1 carta de ese valor, y a <strong>1 combo</strong> si ves 2.<br>• <strong>Manos no pareadas (AK)</strong>: 16 combos totales (4 suited + 12 offsuit) → si tienes un As y el board muestra un Rey, solo quedan <strong>3 × 3 = 9 combos</strong> posibles (3 suited si los palos siguen vivos, o 2 suited si coinciden).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Parejas: 6 → 3 → 1",
            "text": "Sin bloqueo = 6 combos; con 1 carta vista = 3 combos; con 2 cartas vistas = 1 solo combo."
          },
          {
            "label": "2. No pareadas: A × B",
            "text": "Multiplica cartas restantes del rango A por cartas restantes del rango B (ej. 3 Ases × 3 Reyes = 9)."
          },
          {
            "label": "3. Suited exactos: ≤ 4",
            "text": "Revisa palo por palo (♠ ♥ ♦ ♣): cada carta vista de ese palo elimina exactamente ese combo suited."
          }
        ]
      }
    },
    {
      "title": "31.1 · Combos ponderados y ecuación de equidad en el River",
      "body": "En niveles avanzados nunca cuentas combos brutos, sino <strong>combos ponderados por frecuencia</strong>: <strong>Combos Reales = Combos Vivos × % Línea Previa</strong>.<br>• Si quedan 3 combos vivos de un set pero el rival habría hecho Check-Raise en Flop el 80% de las veces, en su línea de Check-Call solo pesan <strong>3 × 0.20 = 0.6 combos</strong>.<br>• En el River contra un rango polarizado, tu equidad real es <strong>Equidad = Bluffs / (Valor + Bluffs)</strong>, la cual comparas directamente contra tus <strong>Pot Odds = Apuesta / (Bote + 2 × Apuesta)</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ponderar línea",
            "text": "Combos Efectivos = Combos Vivos × Frecuencia con la que el rival llega así al River."
          },
          {
            "label": "2. Calcular Equidad",
            "text": "% Ganar al pagar = Combos de Farol / (Combos de Valor + Combos de Farol)."
          },
          {
            "label": "3. Umbral Pot Odds",
            "text": "Paga si % Ganar > Apuesta / (Bote + 2×Apuesta): 25% vs B50%, 30% vs B75%, 33.3% vs B100%."
          }
        ]
      }
    }
  ],
  "31.2": [
    {
      "title": "31.2 · Conteo en vivo IP: dimensionando Thin Value en el River",
      "body": "Estás en <strong>BTN vs BB</strong> con <strong>K♥ Q♦</strong> en River <strong>K♠ 9♣ 6♣ 2♦ 4♥</strong> tras apostar Flop, Turn y recibir check en River.<br>• Con un Rey en tu mano y otro en mesa, solo quedan 2 Reyes en la baraja: de <strong>KJ (8 combos vivos)</strong> y <strong>KT (8 combos vivos)</strong> el BB paga casi siempre; contra <strong>AK</strong> (0 combos, habría 3-beteado preflop) y sets lentos (<strong>66/44/22</strong> descontados al 25% ≈ <strong>2.25 combos</strong>) vas por detrás.<br>• Al sumar <strong>~16 combos peores que pagan vs ~3 combos mejores</strong>, tu apuesta por valor fino gana más del 80% cuando te pagan (muy superior al 50% requerido).",
      "visual": {
        "kind": "spotlight",
        "badge": "CONTEO IP · THIN VALUE",
        "cards": [
          "Kh",
          "Qd"
        ],
        "board": [
          "Ks",
          "9c",
          "6c",
          "2d",
          "4h"
        ],
        "note": "16 combos peores (KJ/KT) pagan frente a ~3 combos lentos que nos ganan: Value Bet obligatorio."
      }
    },
    {
      "title": "31.2 · Conteo en vivo OOP: auditoría matemática de Bluff-Catch",
      "body": "En <strong>BB con A♦ T♣</strong> en board <strong>T♠ 8♠ 4♣ 2♥ K♦</strong>, el BTN dispara <strong>75% del bote</strong> en el River (necesitas <strong>30% de equidad</strong> para pagar).<br>• Cuentas su valor creíble de 3 barriles: <strong>AK</strong> (bloqueas A♦, quedan 3 Ases × 3 Reyes = <strong>9 combos</strong>), sets <strong>TT/88/44</strong> (bloqueas T♣, 1 + 3 + 3 = 7 combos × 70% = <strong>~5 combos</strong>) y <strong>KTs/K8s</strong> (~3 combos) → total <strong>~17 combos de valor</strong>.<br>• Para que el call sea +EV necesitas al menos <strong>7.3 combos de farol</strong> (17 × 0.30 / 0.70): si el rival farolea todos sus <strong>Q♠J♠, J♠9♠, 9♠7♠, A♠5♠–A♠3♠ y QJ offsuit con ♠</strong> (~10 combos), el pago es rentable.",
      "visual": {
        "kind": "spotlight",
        "badge": "CONTEO OOP · BLUFF-CATCH",
        "cards": [
          "Ad",
          "Tc"
        ],
        "board": [
          "Ts",
          "8s",
          "4c",
          "2h",
          "Kd"
        ],
        "note": "Contra B75% requieres 30% de faroles: 10 bluffs fallidos / (17 valor + 10 bluffs) = 37% Equidad (+EV Call)."
      }
    }
  ],
  "31.3": [
    {
      "title": "31.3 · El error de contar combos brutos sin filtrar calles previas",
      "body": "Muchos jugadores justifican malos folds o malos calls contando manos que el rival <strong>ya eliminó de su rango</strong> dos calles atrás.<br>• Decir «hay 16 combos de AK y 6 de AA» en una línea donde el rival hizo solo Call en BTN preflop es una aberración combinatoria: esos combos valen <strong>0</strong> en ese nodo.<br>• Del mismo modo, contar los 12 combos de un proyecto de escalera offsuit como <strong>JTo</strong> cuando el rival jamás defiende o flota esa mano en un bote 3-Bet infla artificialmente sus faroles.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ CONTEO BRUTO INGENUO",
        "leftText": "Asignar 100% de combos de sets o bust draws offsuit sin revisar si llegan así desde Preflop.",
        "rightLabel": "✅ EMBUDO COMBINATORIO",
        "rightText": "Multiplicar combos vivos por su frecuencia real en Preflop, Flop y Turn antes de decidir en River."
      }
    },
    {
      "title": "31.3 · Corrección Pro: método de cubetas ponderadas (100% / 50% / 25%)",
      "body": "Para ejecutar combinatoria exacta a velocidad real de mesa sin congelar el banco de tiempo, usa <strong>multiplicadores discretos</strong>:<br>• <strong>Peso 1.0 (100%)</strong>: manos cuya línea estándar coincide plenamente con la secuencia vista.<br>• <strong>Peso 0.5 (50%)</strong>: manos mixtas (ej. Top Pair que a veces hace check-back en Turn y a veces mete 2.º barril).<br>• <strong>Peso 0.25 (25%)</strong>: traps ocasionales o bluffs de baja frecuencia.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Descontar Preflop",
            "text": "Elimina de raíz combos que habrían hecho 3-Bet, 4-Bet o Fold antes del Flop."
          },
          {
            "label": "2. Aplicar pesos 1 / 0.5 / 0.25",
            "text": "Pondera cada grupo de manos según su frecuencia típica en Flop y Turn."
          },
          {
            "label": "3. Contrastar ratio",
            "text": "Compara Bluffs Ponderados vs Valor Ponderado frente al umbral exacto de Pot Odds."
          }
        ]
      }
    }
  ],
  "31.4": [
    {
      "title": "31.4 · Compresión combinatoria en boards doblados y monocolor",
      "body": "La textura del board altera radicalmente la densidad de combos de valor disponibles:<br>• En un board doblado como <strong>Q♠ Q♦ 7♣ 2♥ 5♠</strong>, apenas quedan 2 Damas en la baraja: <strong>AQ</strong> pasa de 16 combos a solo <strong>8 combos</strong> (y <strong>6 combos</strong> si tú tienes un As), haciendo mucho más difícil que el rival tenga trips.<br>• En un board con <strong>4 cartas de un palo (4-Flush)</strong>, quedan 9 cartas vivas de ese palo, pero los combos de color alto (A♠ o K♠) son cartas individuales fáciles de rastrear en rangos estrechos.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎲 BOARD DESCONECTADO",
        "leftText": "En K♠ 9♦ 5♣ 2♥ 8♠ sin bloqueos, cada Top Pair (AK/KQ/KJ) conserva 12 combos vivos.",
        "rightLabel": "🔒 BOARD DOBLADO (Q-Q-7)",
        "rightText": "Las dos Damas en mesa recortan a la mitad todos los combos de trips (AQ/KQ bajan de 16 a 8)."
      }
    },
    {
      "title": "31.4 · Ajuste de pesos combinatorios según arquetipo rival y SPR",
      "body": "Los multiplicadores de frecuencia deben calibrarse según quién ocupa el asiento:<br>• Contra un <strong>regular pasivo o Nit</strong>, recorta el multiplicador de faroles de triple barril con pares convertidos en bluff de <strong>0.50 a 0.05</strong>: sus combos de valor dominarán abrumadoramente el ratio.<br>• Contra un <strong>recreacional agresivo</strong> en botes grandes, sube el peso de proyectos offsuit mal defendidos preflop (como <strong>J8o</strong> o <strong>K6o</strong>), lo que multiplica los combos tanto de dobles absurdas como de faroles fallidos en River.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rangos estrechos (3BP/4BP)",
            "text": "Pocos combos totales (25-45 combos): quitar 3 combos con tus cartas cambia la equidad en >10%."
          },
          {
            "label": "2. Rangos anchos (BTN vs BB)",
            "text": "Más de 250 combos al Flop: enfócate en grupos completos (bust flushes, OESDs, top pairs)."
          },
          {
            "label": "3. Calibración de perfil",
            "text": "Sube combos offsuit en recreacionales y recorta faroles sin equidad previa en jugadores tight."
          }
        ]
      }
    }
  ],
  "31.5": [
    {
      "title": "31.5 · Protocolo de conteo en mesa en 15 segundos",
      "body": "Cuando enfrentes una decisión grande en Turn o River, ejecuta siempre este escaneo secuencial:<br>• <strong>1. Calcula el precio</strong>: traduce el sizing rival al <strong>%</strong> de equidad requerido (25% vs medio bote, 33% vs bote, 40% vs 2x bote).<br>• <strong>2. Cuenta Valor Ponderado</strong>: suma sets, dobles, escaleras/colores y top pairs descontando cartas vistas y líneas previas.<br>• <strong>3. Cuenta Bluffs Naturales</strong>: verifica si existen suficientes combos ponderados de proyectos fallidos para superar el umbral.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Fijar umbral (%)",
            "text": "Determina la equidad mínima exacta que exigen las Pot Odds del tamaño apostado."
          },
          {
            "label": "2. Sumar valor vivo",
            "text": "Cuenta combos reales de valor descontando tu mano, el board y frecuencias previas."
          },
          {
            "label": "3. Auditar bluffs",
            "text": "Si Bluffs / (Valor + Bluffs) supera el umbral, paga sin miedo; si queda abajo, foldea disciplinado."
          }
        ]
      }
    },
    {
      "title": "31.5 · Síntesis de maestría: Combinatoria Avanzada",
      "body": "La intuición en el póker profesional no es magia: es <strong>conteo combinatorio interiorizado</strong>.<br>• Dejar de pensar en «creo que tiene el color» y pasar a «tiene 7 combos ponderados de color frente a 5 combos de farol, dándome 41% de equidad cuando solo necesito 30%» elimina la emoción del River.<br>• Aplica ahora el descuento de cartas muertas y los pesos de frecuencia en los ejercicios prácticos de la unidad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🌫️ INTUICIÓN EMOCIONAL",
        "leftText": "«Siempre lo tienen contra mí» o «no le creo» sin contar un solo combo real.",
        "rightLabel": "📐 PRECISIÓN COMBINATORIA",
        "rightText": "Descontar cartas vistas, ponderar frecuencias por calle y decidir por desigualdad matemática pura."
      }
    }
  ],
  "32.1": [
    {
      "title": "32.1 · Blockers ofensivos al farolear: bloquear valor y liberar folds",
      "body": "Un <strong>farol óptimo en el River</strong> cumple simultáneamente dos propiedades combinatorias:<br>• <strong>Bloquea el rango de call/nuts rival</strong>: tener el <strong>A♠</strong> en un board con tres picas elimina todos los combos de Nut Flush (<strong>A♠X♠</strong>) del defensor, que serían sus calls automáticos o check-raises.<br>• <strong>Desbloquea el rango de fold rival</strong>: evita tener las cartas exactas de los proyectos fallidos o pares débiles que iban a foldear frente a tu apuesta.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Bloquear Nuts/Calls",
            "text": "Poseer cartas clave que reducen sets, escaleras máximas o colores nuts en manos del rival."
          },
          {
            "label": "2. Desbloquear Folds",
            "text": "No sostener los palos de proyectos fallidos secundarios que el rival habría foldeado."
          },
          {
            "label": "3. Baja Showdown Value",
            "text": "Elegir manos cuya equidad al check-back es ~0%, maximizando la ganancia neta de EV(Bluff) - EV(Check)."
          }
        ]
      }
    },
    {
      "title": "32.1 · Unblockers defensivos al hacer Bluff-Catch",
      "body": "En un rango condensado de <strong>Bluff-Catchers</strong> frente a una apuesta polarizada (donde tus pares medios empatan contra todos los faroles y pierden contra todo el valor), el valor de tu mano no depende de si es segundo par o top pair débil, sino de sus <strong>Blockers y Unblockers</strong>.<br>• El mejor Bluff-Catcher <strong>desbloquea los faroles fallidos</strong> del agresor (para que los tenga con máxima frecuencia) y <strong>bloquea sus combos de valor</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ PÉSIMO BLUFF-CATCHER",
        "leftText": "Pagar con K♥ Q♥ cuando falló el proyecto de corazones: bloqueas los principales bluffs del rival.",
        "rightLabel": "✅ UNBLOCKER QUIRÚRGICO",
        "rightText": "Pagar con K♦ T♠ cuando fallaron corazones y bloqueas combos de valor como KQ/KT/TT/KK."
      }
    }
  ],
  "32.2": [
    {
      "title": "32.2 · Spot Real IP: Overbet Bluff con Nut Flush Blocker seco",
      "body": "En <strong>BTN vs BB</strong> sobre board <strong>K♠ 9♠ 5♦ 2♠ 6♥</strong>, llegas al River con <strong>A♠ T♦</strong> tras pasar o apostar según la línea.<br>• Tu <strong>A♠</strong> seco elimina los 7–9 combos posibles de color máximo del BB, dejando su rango expuesto sin las nuts absolutas.<br>• Además, tu <strong>T♦</strong> no bloquea pares débiles con corazón/diamante que foldean, convirtiendo a <strong>A♠ T♦</strong> en un candidato de Overbet Bluff que genera fold equity masiva incluso contra regulares fuertes.",
      "visual": {
        "kind": "spotlight",
        "badge": "NUT BLOCKER · RIVER IP",
        "cards": [
          "As",
          "Td"
        ],
        "board": [
          "Ks",
          "9s",
          "5d",
          "2s",
          "6h"
        ],
        "note": "El A♠ seco borra todos los Nut Flushes del rival; candidata nº1 para Overbet Bluff en el River."
      }
    },
    {
      "title": "32.2 · Spot Real OOP: Bluff-Catch guiado por Unblockers de palo",
      "body": "Defiendes <strong>BB vs CO</strong> en <strong>K♦ 8♥ 7♥ 2♣ 3♠</strong>; el CO dispara tres barriles grandes y debes elegir entre pagar con <strong>K♥ J♥</strong> o con <strong>K♣ T♠</strong>.<br>• Aunque <strong>K♥ J♥</strong> tiene mejor kicker nominal, contra un rango polarizado (<strong>AK/sets/87s vs bust draws</strong>) ambos Reyes ganan exactamente contra los mismos faroles.<br>• Sin embargo, <strong>K♥ J♥</strong> destruye los bluffs naturales de corazones (<strong>A♥X♥, Q♥J♥, J♥T♥, J♥9♥</strong>), mientras que <strong>K♣ T♠</strong> deja vivos todos los corazones fallidos y además bloquea <strong>T9s</strong>: en un solver, <strong>K♣ T♠</strong> paga al 100% y <strong>K♥ J♥</strong> foldea.",
      "visual": {
        "kind": "spotlight",
        "badge": "UNBLOCKER CALL · RIVER OOP",
        "cards": [
          "Kc",
          "Ts"
        ],
        "board": [
          "Kd",
          "8h",
          "7h",
          "2c",
          "3s"
        ],
        "note": "Sin corazones en mano, todos los flush draws fallidos del agresor permanecen intactos: Call superior."
      }
    }
  ],
  "32.3": [
    {
      "title": "32.3 · La trampa del Reverse Blocker al farolear proyectos fallidos",
      "body": "Uno de los errores más contraintuitivos del póker moderno es disparar automáticamente el 3.er barril con <strong>todos tus proyectos de color fallidos</strong>.<br>• Si el Flop traía dos corazones y no se completó en Turn ni River, tener <strong>Q♥ J♥</strong> significa que bloqueas dos corazones que el defensor podría haber flotado y que ahora tendrían que <strong>foldear</strong> en el River.<br>• Los solvers suelen rendirse (Check-Fold / Give Up) con muchos flush draws medios fallidos en el River y, en cambio, farolean con manos offsuit o backdoors que bloquean top pairs/sets y no tienen corazones.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ REVERSE BLOCKER BLUFF",
        "leftText": "Meter 3.er barril con 9♥ 8♥ cuando falló el corazón: bloqueas exactamente los bust draws que foldearían.",
        "rightLabel": "✅ SELECCIÓN DE FAROL PRO",
        "rightText": "Preferir bluffs que bloqueen Top Pair/Escaleras rivales y dejen libres los corazones fallidos del defensor."
      }
    },
    {
      "title": "32.3 · Corrección Pro: jerarquía de candidatos por Suit & Rank Removal",
      "body": "Para ordenar correctamente tus faroles y bluff-catchers en el River, evalúa en conjunto <strong>rango (Rank)</strong> y <strong>palo (Suit)</strong>:<br>• <strong>Para farolear</strong>: prioriza bloqueadores a escaleras/colores nuts (ej. tener una <strong>Q</strong> en board <strong>K-J-9-3-2</strong> bloquea <strong>QT</strong>, o el <strong>A♠</strong> en 3-flush) sin cartas del proyecto fallido principal.<br>• <strong>Para pagar</strong>: prioriza pares que bloqueen sets o dobles del agresor (ej. tener <strong>A♣ 8♣</strong> o <strong>9♣ 9♠</strong> en <strong>A♦ 9♥ 8♥ 3♣ 2♠</strong> reduce combos de <strong>AA, 99, 88 y A9s/A8s</strong> mientras deja intactos todos los corazones fallidos).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Identificar Nuts",
            "text": "¿Cuál es la mano máxima del board (color, escalera, full)? Busca cartas que la bloqueen."
          },
          {
            "label": "2. Identificar Bust Draws",
            "text": "¿Qué proyecto principal falló en el River? Evita ese palo tanto al farolear como al pagar."
          },
          {
            "label": "3. Ordenar tus combos",
            "text": "Ejecuta el farol o el call solo con la fracción superior de candidatos según estos dos filtros."
          }
        ]
      }
    }
  ],
  "32.4": [
    {
      "title": "32.4 · Peso del Blocker según anchura de rangos y tamaño de apuesta",
      "body": "El impacto matemático de un blocker NO es constante; escala inversamente con el número total de combos en juego:<br>• <strong>Bote 4-Bet o 3-Bet + Overbet River</strong>: los rangos contienen apenas 20–35 combos; bloquear una carta clave como el <strong>A♠</strong> o una <strong>K</strong> puede eliminar entre el <strong>30% y el 50%</strong> del rango de nuts rival, cambiando el EV en decenas de bb/100.<br>• <strong>Bote único BTN vs BB + apuesta del 30%</strong>: con más de 150 combos por lado, un blocker mueve la equidad apenas un 1%–2%, pesando mucho más la fuerza absoluta de la mano.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🔬 RANGO ESTRECHO + OVERBET",
        "leftText": "En 3BP/4BP con apuesta grande, 1 solo blocker elimina una tajada enorme de los pocos combos de nuts.",
        "rightLabel": "🌊 RANGO ANCHO + APUESTA CHICA",
        "rightText": "Ante B25%-B33% en bote único, prima la fuerza absoluta (kicker/par) sobre sutilezas de palos."
      }
    },
    {
      "title": "32.4 · Cuándo las lecturas explotativas anulan por completo a los Blockers",
      "body": "Los blockers son desempates matemáticos cerca del equilibrio, nunca una excusa para ignorar fugas masivas del rival:<br>• Si un jugador tight del pool apuesta el bote en el River con solo <strong>10% de faroles</strong> (cuando debería tener 33%), incluso tu mejor bluff-catcher con unblockers perfectos tendrá apenas ~16% de equidad → sigue siendo un <strong>Fold claro (-EV pagar)</strong>.<br>• Del mismo modo, contra una <strong>Calling Station</strong> inelástica que nunca foldea Top Pair, un farol con el <strong>A♠</strong> seco sigue perdiendo dinero porque tu fold equity real contra el resto de su rango es insuficiente.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Tendencia macro primero",
            "text": "Estima primero si el rival está sub-faroleando, sobre-faroleando o es inelástico al pago."
          },
          {
            "label": "2. Si está equilibrado",
            "text": "Usa Blockers y Unblockers para elegir exactamente qué 40%-60% de tus candidatos pagan o farolean."
          },
          {
            "label": "3. Si está desequilibrado",
            "text": "Un desequilibrio grave del pool (±15% en frecuencia) pesa 5 veces más que cualquier blocker."
          }
        ]
      }
    }
  ],
  "32.5": [
    {
      "title": "32.5 · Auditoría rápida de Blockers en el River en 3 pasos",
      "body": "Antes de apretar el gatillo en un bote grande de River, pasa tu mano por este filtro de tres preguntas:<br>• <strong>1. ¿Es mi rango condensado vs polarizado?</strong> Si es así, el kicker deja de importar frente a los blockers.<br>• <strong>2. ¿Qué interacción tengo con las Nuts rivales?</strong> Verifica si tus dos cartas restan combos de color, escalera, full o sets.<br>• <strong>3. ¿Qué interacción tengo con los proyectos fallidos?</strong> Confirma que no sostienes los dos palos del draw frustrado.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Confirmar polarización",
            "text": "Verifica que todas tus manos candidatas ganan a los mismos bluffs y pierden ante el mismo valor."
          },
          {
            "label": "2. Revisar bloqueo a valor",
            "text": "Suma puntos si tus cartas reducen colores nuts, escaleras máximas, sets o dobles del rival."
          },
          {
            "label": "3. Revisar unblockers",
            "text": "Resta puntos graves si tienes en la mano las cartas exactas de los proyectos que acaban de fallar."
          }
        ]
      }
    },
    {
      "title": "32.5 · Síntesis de maestría: Blockers y Unblockers en el River",
      "body": "En High Stakes, la diferencia entre un regular breakeven y un ganador de élite en el River reside en la <strong>selección disciplinada de combos</strong>.<br>• Ya no pagas «porque tengo Top Pair» ni faroleas «porque fallé mi color»; eliges quirúrgicamente las manos que remodelan la distribución combinatoria del rival a tu favor.<br>• Pon a prueba esta precisión quirúrgica en los escenarios prácticos de River que siguen.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📉 SELECCIÓN POR FUERZA BRUTA",
        "leftText": "Pagar con K♥ Q♥ bloqueando bluffs y farolear cualquier proyecto fallido sin bloqueo a las nuts.",
        "rightLabel": "♟️ CIRUGÍA DE BLOCKERS",
        "rightText": "Farolear bloqueando el tope del call rival y hacer bluff-catch desbloqueando todos sus bust draws."
      }
    }
  ],
  "33.1": [
    {
      "title": "33.1 · Geometría del SPR bajo en Botes de 3-Bet y 4-Bet",
      "body": "Con stacks efectivos de 100bb, un <strong>3-Bet Pot</strong> arranca el Flop con <strong>SPR ≈ 3.5 a 5.0</strong> (bote ~20bb, stack restante ~88bb), mientras que un <strong>4-Bet Pot</strong> inicia con <strong>SPR ≈ 1.2 a 2.0</strong> (bote ~46bb, stack restante ~77bb).<br>• A menor SPR, cae drásticamente la equidad necesaria para comprometer el stack completo (<strong>Stack-Off Threshold</strong>): Overpairs (<strong>QQ–AA</strong>) y Top Pairs fuertes (<strong>AK/AQ</strong>) pasan a jugarse por todas las fichas con altísima frecuencia.<br>• Las manos especulativas puras (parejas bajas buscando set-mining sin odds implícitas) pierden rentabilidad si el SPR cae por debajo de 4.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. SRP (SPR 10–16)",
            "text": "Una sola pareja rara vez vale 100bb; dominan dobles, sets, proyectos fuertes y maniobrabilidad."
          },
          {
            "label": "2. 3-Bet Pot (SPR 3.5–5)",
            "text": "Top Pair Top Kicker y Overpairs ganan protagonismo; bastan 2 o 3 apuestas contenidas para el all-in."
          },
          {
            "label": "3. 4-Bet Pot (SPR 1.2–2)",
            "text": "Compromiso casi inmediato: una micro-apuesta de 15%-25% en Flop deja un jam natural en Turn."
          }
        ]
      }
    },
    {
      "title": "33.1 · Por qué dominan los sizings pequeños (20%–33%) en boards altos",
      "body": "En botes de 3-Bet y 4-Bet sobre texturas <strong>A-high o K-high</strong>, los solvers apuestan tamaños diminutos (<strong>20%–33% en 3BP; 10%–25% en 4BP</strong>) por dos razones matemáticas:<br>• <strong>1. Presión geométrica suficiente</strong>: con SPR 4, apostar <strong>33% Flop → 50% Turn → ~80% River</strong> ya mete el 100% del stack en el centro sin necesidad de inflar el Flop al 75%.<br>• <strong>2. Ventaja asimétrica de rango</strong>: el agresor concentra <strong>AA, KK, AK</strong> mientras el caller está capeado; un sizing pequeño fuerza al defensor a continuar con manos dominadas o rendir su equidad barata.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ SIZING EXCESIVO (B75% FLOP)",
        "leftText": "En 4-Bet Pot (SPR 1.6), apostar 75% regala al rival decisiones fáciles: foldea todo salvo manos que te ganan.",
        "rightLabel": "✅ MICRO-SIZING GEOMÉTRICO",
        "rightText": "Apostar 20%-25% niega equidad a todo su rango, cobra valor fino de pares inferiores y prepara el jam de Turn."
      }
    }
  ],
  "33.2": [
    {
      "title": "33.2 · Ejecución IP en 3-Bet Pot: ventaja de rango en board alto",
      "body": "Haces 3-Bet en <strong>BTN (9bb) vs CO (2.5bb)</strong> y CO paga (bote ~19.5bb, stacks restantes ~91bb, <strong>SPR 4.6</strong>). Cae <strong>A♠ J♦ 4♣</strong> y tienes <strong>K♠ Q♠</strong>.<br>• Como CO habría hecho 4-Bet con <strong>AA, KK, AK</strong> la mayoría de las veces, tu ventaja de rango y de nuts en <strong>A-J-4</strong> es aplastante.<br>• Con <strong>K♠ Q♠</strong> (gutshot + backdoor de color) ejecutas la misma <strong>C-Bet de rango del 25%–33% (5bb–6.5bb)</strong> que con <strong>AA</strong> o <strong>AK</strong>, forzando a parejas medias como <strong>88–TT</strong> y broadways sin As del CO a una defensa incómoda.",
      "visual": {
        "kind": "spotlight",
        "badge": "3-BET POT IP · SPR 4.6",
        "cards": [
          "Ks",
          "Qs"
        ],
        "board": [
          "As",
          "Jd",
          "4c"
        ],
        "note": "En A-J-4r el 3-bettor IP posee ventaja masiva: C-Bet de 25%-33% con casi todo el rango."
      }
    },
    {
      "title": "33.2 · Ejecución OOP en 3-Bet Pot: alerta roja en boards bajos conectados",
      "body": "Haces 3-Bet desde <strong>SB (11bb) vs BTN (2.5bb)</strong> y BTN paga (bote ~23bb, stacks 89bb, <strong>SPR 3.9</strong>). Cae <strong>7♠ 6♠ 5♦</strong> y tienes <strong>A♣ K♦</strong> (o incluso <strong>A♥ A♦</strong>).<br>• Este board favorece estructuralmente al caller IP, quien retiene todos los sets (<strong>77, 66, 55</strong>), dobles y escaleras (<strong>98s, 87s, 76s, 65s, 54s</strong>), mientras que tu rango lineal de SB está cargado de broadways altas sin impacto.<br>• El solver pasa (<strong>Check</strong>) a altísima frecuencia OOP: con <strong>A♣ K♦</strong> controlas pérdidas y evitas ser expulsado por un raise IP; con <strong>A♥ A♦</strong> proteges tu rango de Check-Call para no ser atropellado.",
      "visual": {
        "kind": "spotlight",
        "badge": "3-BET POT OOP · PELIGRO",
        "cards": [
          "Ah",
          "Ad"
        ],
        "board": [
          "7s",
          "6s",
          "5d"
        ],
        "note": "Board 7-6-5 favorece al caller IP: SB chequea gran parte de su rango incluyendo AA para proteger el Check-Call."
      }
    }
  ],
  "33.3": [
    {
      "title": "33.3 · Fugas caras de EV en Botes de 3-Bet y 4-Bet",
      "body": "Dos fugas opuestas destruyen el winrate en SPR bajo incluso entre regulares experimentados:<br>• <strong>1. Autopilot C-Bet OOP en texturas medias/bajas</strong>: disparar medio bote desde SB/BB en <strong>8-7-5</strong> o <strong>9-6-4</strong> con <strong>AK/AQ</strong> sin equidad contra un caller en posición que flotará y robará el bote en Turn.<br>• <strong>2. Sobre-foldear o estamparse ciegamente en 4-Bet Pots</strong>: foldear <strong>QQ</strong> en Flop <strong>T-6-2</strong> por miedo a <strong>AA/KK</strong> con SPR 1.5, o meter 3 barriles por inercia con <strong>JJ</strong> cuando cae un <strong>As</strong> y el rival paga en Flop.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ AUTOPILOTO DE C-BET OOP",
        "leftText": "C-betear 50% bote con A♣ Q♦ OOP en 8♥ 7♦ 5♣ regalando fichas a un rango IP lleno de pares y proyectos.",
        "rightLabel": "✅ DISCIPLINA DE RANGO OOP",
        "rightText": "Pasar con alto porcentaje OOP en boards bajos, mezclando overpairs en Check-Call para blindar tu defensa."
      }
    },
    {
      "title": "33.3 · Corrección Pro: planificación geométrica según SPR inicial",
      "body": "Antes de apostar la primera ficha en el Flop, traza el árbol completo de tamaños según el SPR exacto:<br>• <strong>SPR ~4.0–4.5 (3-Bet Pot estándar 100bb)</strong>: si la textura pide 3 calles, usa <strong>33% Flop → 50% Turn → All-in (~75%) River</strong>; si el board es dinámico (<strong>J♠ T♥ 7♠</strong>), usa <strong>55%–66% Flop → All-in (~85%) Turn</strong> en 2 calles.<br>• <strong>SPR ~1.4–1.8 (4-Bet Pot 100bb)</strong>: usa <strong>15%–25% Flop</strong> (dejando ~1.0x bote detrás) para empujar en Turn o controlar showdown.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Medir SPR al Flop",
            "text": "Divide el stack efectivo restante entre el bote del Flop antes de elegir cualquier botón de apuesta."
          },
          {
            "label": "2. Elegir 2 o 3 calles",
            "text": "Boards secos admiten 3 calles pequeñas (33%→50%→Jam); boards húmedos piden 2 calles (60%→Jam)."
          },
          {
            "label": "3. En 4BP: Micro-Bet",
            "text": "Con SPR < 2, una apuesta de 15%-25% presiona todo el rango rival sin aislarte solo contra las nuts."
          }
        ]
      }
    }
  ],
  "33.4": [
    {
      "title": "33.4 · Variación con Stacks Profundos (150bb–250bb) vs 100bb",
      "body": "Nunca trates un 3-Bet Pot con <strong>200bb efectivas</strong> igual que con 100bb:<br>• Con 200bb, tras un 3-Bet a 10bb el bote es ~21bb y quedan 190bb detrás: <strong>SPR ≈ 9.0</strong> (idéntico al de un Single Raised Pot estándar).<br>• Con <strong>SPR 9</strong>, una sola Overpair (<strong>AA/KK</strong>) deja de ser un stack-off automático en tres calles sobre boards coordinados, mientras que manos suited conectadas y A-X suited recuperan enormes <strong>Implied Odds</strong> para cazar colores nuts y sets.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚡ 3-BET POT A 100bb (SPR 4)",
        "leftText": "Overpairs y TPTK son manos de stack completo; los conectores bajos sufren para realizar equidad.",
        "rightLabel": "🌊 3-BET POT A 200bb (SPR 9)",
        "rightText": "Una pareja sola vuelve a ser vulnerable a 3 barriles; se disparan las Implied Odds de sets y nut flushes."
      }
    },
    {
      "title": "33.4 · Explotación del pool en Botes de 3-Bet y 4-Bet",
      "body": "El análisis de datos masivos (MDA) revela dos tendencias muy marcadas del jugador promedio en botes grandes:<br>• <strong>En Flop (sobre-abandono ante C-Bet pequeña)</strong>: muchos rivales juegan <em>Fit-or-Fold</em> frente a 25%–33% del bote en Flops A-high o K-high sin defender floats ni backdoors suficientes → tu C-Bet pequeña imprime beneficio automático.<br>• <strong>En Turn/River con SPR < 2 (ausencia de bluffs en raises)</strong>: cuando un rival pasivo te sube all-in tu 2.º barril en un 3-Bet Pot, su rango rara vez contiene la cuota teórica de semi-faroles; foldear Overpairs sin redraw ahorra stacks enteros.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Castigar Fit-or-Fold",
            "text": "Expande tu C-Bet de 25% en boards altos contra rivales que foldean parejas bajas y floats de más."
          },
          {
            "label": "2. Respetar Jams pasivos",
            "text": "Si un rival tight resube all-in en Turn de un 3BP, descuenta bluffs creativos y foldea 1-pair puro."
          },
          {
            "label": "3. No pagar 4BP sin plan",
            "text": "Contra 4-bets de nits (QQ+, AK), evita pagar fuera de posición esperando milagros con SPR 1.5."
          }
        ]
      }
    }
  ],
  "33.5": [
    {
      "title": "33.5 · Algoritmo de 3 pasos al abrirse un Flop de SPR Bajo",
      "body": "Cada vez que entres al Flop en un bote 3-Bet o 4-Bet, ejecuta esta rutina en orden:<br>• <strong>1. Calcula el SPR exacto y los roles (IP vs OOP)</strong>.<br>• <strong>2. Evalúa quién acapara las Nuts y el grueso de Top Pairs</strong> en esa textura (board alto desconectado = 3-bettor; board bajo conectado = caller IP).<br>• <strong>3. Selecciona el plan geométrico</strong>: micro-sizing de alta frecuencia, polarización en 2 calles o Check de protección OOP.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Leer SPR y Posición",
            "text": "Ubica si estás en SPR ~4 (3BP), SPR ~1.5 (4BP) o SPR >7 (Deep) y quién habla último."
          },
          {
            "label": "2. Auditar Textura",
            "text": "A-high/K-high desconectado favorece al agresor; 8-7-6 / 7-6-5 favorece al caller en posición."
          },
          {
            "label": "3. Trazar Geometría",
            "text": "Elige el sizing de Flop que deje un Turn y River limpios sin regalar precios ni sobre-inflar sin ventaja."
          }
        ]
      }
    },
    {
      "title": "33.5 · Síntesis de maestría: Botes de 3-Bet y 4-Bet",
      "body": "Los botes de 3-Bet y 4-Bet representan menos del 15% de las manos jugadas, pero concentran <strong>más del 50% de las ganancias o pérdidas en bb/100</strong> de una sesión.<br>• Un error de sizing o de lectura de rango con SPR 3 cuesta 40bb–100bb de golpe.<br>• Lleva esta disciplina de micro-sizings en boards altos y prudencia OOP en boards bajos conectados a los ejercicios prácticos.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💥 FUGA DE HIGH STAKES",
        "leftText": "Usar sizings de SRP en 4-Bet Pots y regalar stacks OOP con overcards o 1-pair en boards 7-6-5.",
        "rightLabel": "🛡️ EJECUCIÓN DE ÉLITE",
        "rightText": "Dominar sizings del 20%-33%, planificar el stack-off por SPR y proteger el rango de Check OOP."
      }
    }
  ],
  "34.1": [
    {
      "title": "34.1 · Ecuación del Sizing Geométrico (2e y 3e) para cobrar stacks",
      "body": "El <strong>sizing geométrico</strong> busca apostar exactamente la misma fracción <strong>g</strong> del bote en cada una de las <strong>n</strong> calles restantes para terminar All-in en el River.<br>• Si el bote actual es <strong>P</strong> y el stack efectivo es <strong>S</strong> (es decir, <strong>SPR = S / P</strong>), el bote final si ambos pagan será <strong>P + 2S = P · (1 + 2·SPR)</strong>.<br>• Como una apuesta de fracción <strong>g</strong> multiplica el bote por <strong>(1 + 2g)</strong> al ser pagada, para <strong>2 calles (2e: Turn + River)</strong> resolvemos <strong>(1 + 2g)² = 1 + 2·SPR</strong> → <strong>g = [√(1 + 2·SPR) − 1] / 2</strong>. Ejemplo: con <strong>SPR = 4</strong> en Turn, <strong>√9 = 3 → g = (3 − 1)/2 = 1.00 (100% bote)</strong>; con <strong>SPR = 7.5</strong>, <strong>√16 = 4 → g = 1.50 (Overbet 150% en Turn y 150% en River)</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Factor del bote",
            "text": "Cada calle con apuesta g pagada multiplica el bote por (1 + 2g)."
          },
          {
            "label": "2. Fórmula 2e (Turn+River)",
            "text": "g = [√(1 + 2·SPR) − 1] / 2. Con SPR 7.5 da g = 150% en Turn y 150% en River."
          },
          {
            "label": "3. Ventaja táctica",
            "text": "Evita llegar al River con un shove desproporcionado de 4x bote tras haber apostado chico en Turn."
          }
        ]
      }
    },
    {
      "title": "34.1 · Requisito indispensable: Ventaja de Nuts contra Rango Capeado",
      "body": "Una <strong>Overbet (>100% del bote)</strong> solo existe en equilibrio cuando tú posees la <strong>Ventaja de Nuts</strong> y el rival tiene un <strong>rango capeado</strong> (sin sets, dobles altas ni colores/escaleras máximas).<br>• Al apostar <strong>150% o 200% del bote</strong>, tu rango debe ser <strong>estrictamente polarizado</strong>: manos muy fuertes capaces de cobrar por encima del bote + faroles seleccionados, dejando las manos medias en tu rango de Check o de sizing pequeño.<br>• Cuanto mayor es la apuesta, peores Pot Odds recibe el defensor, permitiéndote incluir una proporción más alta de bluffs: contra <strong>B200%</strong>, el rival necesita <strong>2 / (1 + 4) = 40%</strong> de equidad, habilitando un <strong>40% de faroles</strong> en el River.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ OVERBET LINEAL / SIN NUTS",
        "leftText": "Meter 150% bote con Top Pair débil o en un board donde el rival retiene más sets y colores que tú.",
        "rightLabel": "✅ POLARIZACIÓN EXTREMA",
        "rightText": "Rango rival capeado + ventaja clara de Nuts: apuestas 150%-200% solo con Nuts y tus mejores bluffs."
      }
    }
  ],
  "34.2": [
    {
      "title": "34.2 · Spot Real IP: Overbet 150% en Turn sobre carta blanca",
      "body": "Abres en <strong>BTN</strong>, <strong>BB</strong> defiende y en Flop <strong>Q♠ 8♦ 3♣</strong> haces C-Bet del 33%; BB solo paga y el Turn cae un ladrillo total: <strong>2♥</strong>.<br>• Como BB habría hecho Check-Raise en el Flop con <strong>88, 33 y Q8s</strong> a alta frecuencia (y 3-Bet preflop con <strong>QQ</strong>), su rango al llegar al Turn está capeado principalmente a <strong>Qx de un par y pares medios</strong>.<br>• En cambio, BTN conserva intactos <strong>QQ, 88, 33, AA, KK y AQ</strong>: el solver activa una <strong>Overbet de 130%–150%</strong> polarizando esas manos de valor junto a semi-faroles con equidad/blockers como <strong>J♠ T♠</strong>, <strong>T♦ 9♦</strong> o <strong>A♥ 5♥</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "TURN OVERBET 150% · IP",
        "cards": [
          "Js",
          "Ts"
        ],
        "board": [
          "Qs",
          "8d",
          "3c",
          "2h"
        ],
        "note": "El 2♥ blanco deja al BB capeado tras su Check-Call en Flop: BTN polariza Sets/AA/AQ + draws como JTs a 150%."
      }
    },
    {
      "title": "34.2 · Spot Real OOP: Defensa MDF ~40% contra Overbet en el River",
      "body": "Defiendes <strong>BB</strong> en <strong>J♣ 7♦ 4♠ 2♥ 9♣</strong> y el BTN dispara una <strong>Overbet de 150% del bote</strong> en el River.<br>• La Frecuencia Mínima de Defensa contra 1.5x bote es <strong>MDF = 1 / (1 + 1.5) = 40%</strong>: tienes permiso matemático para foldear el <strong>60%</strong> de tu rango sin que el rival imprima dinero con dos cartas cualesquiera.<br>• Para construir ese 40% de defensa eliges tus mejores bluff-catchers: por ejemplo, <strong>K♦ J♦</strong> o <strong>J♠ T♥</strong> (que bloquea la escalera <strong>T8s</strong> y sets de <strong>JJ</strong>, mientras evita tener tréboles fallidos del Flop/River si los hubiera o desbloquea overcards fallidas).",
      "visual": {
        "kind": "spotlight",
        "badge": "DEFENSA VS 150% · MDF 40%",
        "cards": [
          "Js",
          "Th"
        ],
        "board": [
          "Jc",
          "7d",
          "4s",
          "2h",
          "9c"
        ],
        "note": "Contra Overbet 150% solo necesitas defender el 40% superior: J♠ T♥ bloquea JJ y la escalera T8."
      }
    }
  ],
  "34.3": [
    {
      "title": "34.3 · Errores críticos al ejecutar o enfrentar Overbets",
      "body": "La Overbet es un bisturí de alta varianza; mal utilizada se convierte en la vía más rápida para regalar cajas enteras:<br>• <strong>1. Overbetear cuando el Turn descapea al defensor</strong>: si en <strong>Q♠ 8♦ 3♠</strong> el Turn trae el <strong>6♠</strong> o el <strong>T♣</strong> completando colores y escaleras de la BB, tu ventaja de nuts desaparece y meter 150% con <strong>AA</strong> es un suicidio.<br>• <strong>2. Mezclar manos medias en el sizing de Overbet</strong>: meter 150% con <strong>Q♥ T♦</strong> en <strong>Q-8-3-2-6</strong> solo consigue que foldeen todas las manos peores y te paguen todas las mejores.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ OVERBET CON MANO MEDIA",
        "leftText": "Apostar 150% con Top Pair mal kicker: te aíslas exclusivamente contra el tope que te destruye.",
        "rightLabel": "✅ DIVISIÓN DE SIZINGS (SPLIT)",
        "rightText": "Mandar manos medias a Check o B33%-B50% (thin value) y reservar B150% para Nuts + Bluffs puros."
      }
    },
    {
      "title": "34.3 · Corrección Pro: ratios exactos Valor : Farol en Overbets de River",
      "body": "Domina de memoria los ratios de equilibrio en el River cuando polarizas por encima del bote (asumiendo 0% equidad de tus bluffs cuando te pagan):<br>• <strong>Apuesta 100% bote (1x)</strong>: rival recibe 2:1 (33.3% equidad) → <strong>66.7% Valor : 33.3% Bluffs (2 : 1)</strong>.<br>• <strong>Apuesta 150% bote (1.5x)</strong>: rival necesita <strong>1.5 / 4.0 = 37.5%</strong> → <strong>62.5% Valor : 37.5% Bluffs (5 : 3)</strong>.<br>• <strong>Apuesta 200% bote (2x)</strong>: rival necesita <strong>2.0 / 5.0 = 40.0%</strong> → <strong>60.0% Valor : 40.0% Bluffs (3 : 2)</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Bote (100%)",
            "text": "Ratio 2 Valor : 1 Farol (33.3% bluffs); MDF del defensor = 50%."
          },
          {
            "label": "2. Overbet 150%",
            "text": "Ratio 5 Valor : 3 Faroles (37.5% bluffs); MDF del defensor = 40%."
          },
          {
            "label": "3. Overbet 200%",
            "text": "Ratio 3 Valor : 2 Faroles (40.0% bluffs); MDF del defensor = 33.3%."
          }
        ]
      }
    }
  ],
  "34.4": [
    {
      "title": "34.4 · Overbets con Stacks Profundos (150bb–250bb) vs Stacks Cortos",
      "body": "La profundidad efectiva gobierna la frecuencia de las Overbets en tu estrategia:<br>• En <strong>Cash Deepstack (150bb–250bb)</strong>, en un bote único de 6bb al Flop sería imposible meter 200bb al centro apostando 50%–66% por calle; las líneas de <strong>150% Turn + 150%–200% River</strong> son obligatorias para rentabilizar sets y colores nuts.<br>• En <strong>MTT con 25bb–40bb</strong>, el SPR en Turn ya es cercano a 1.5–2.5 tras una C-Bet normal, por lo que las apuestas del 50%–80% ya logran el compromiso geométrico sin requerir 2x bote.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🏔️ DEEPSTACK (200bb)",
        "leftText": "SPR enorme tras el Flop: necesitas Overbets geométricas (2e de 150%+) para cobrar cajas enteras con las Nuts.",
        "rightLabel": "⏱️ STACK MEDIO MTT (35bb)",
        "rightText": "SPR comprimido: apuestas del 50%-75% ya ponen todo el stack en juego entre Turn y River."
      }
    },
    {
      "title": "34.4 · Desvíos explotativos con Overbets según elasticidad del rival",
      "body": "Pocas armas generan tantos errores psicológicos en humanos como ver una apuesta de 1.5x o 2x el bote:<br>• <strong>Contra recreacionales curiosos / inelásticos</strong>: cuando ligan Top Pair («tengo el As, no me tiro»), su frecuencia de call apenas baja de B75% a B180%; elimina los faroles y <strong>haz Overbet masiva por valor</strong>.<br>• <strong>Contra regulares conservadores («Weak-Tight»)</strong>: les aterra pagar 120bb con un simple Top Pair en River y foldean el 70%–75% en vez del 60%; tus <strong>Overbet Bluffs con blockers</strong> imprimen EV desproporcionado.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rival Inelástico (Station)",
            "text": "Paga igual 75% que 175% con Top Pair: suprime bluffs y exprime valor máximo con Overbet."
          },
          {
            "label": "2. Reg Temeroso (Over-folder)",
            "text": "Sobre-foldea pares capeados ante presión extrema: expande tus bluffs con blockers a las nuts."
          },
          {
            "label": "3. Reg Agresivo / Equilibrado",
            "text": "Respeta estrictamente el ratio 5:3 (en B150%) para no ser cazado por sus bluff-catchers."
          }
        ]
      }
    }
  ],
  "34.5": [
    {
      "title": "34.5 · Protocolo de 3 pasos para activar una Overbet Geométrica",
      "body": "Antes de deslizar la barra por encima del 100% del bote en Turn o River, valida este checklist:<br>• <strong>1. Auditoría de Nuts</strong>: ¿Poseo yo en exclusiva (o con ventaja abrumadora) las manos máximas del board mientras el rival está capeado?<br>• <strong>2. Cálculo 2e</strong>: ¿Qué porcentaje igual en Turn y River (<strong>g</strong>) mete exactamente el stack efectivo restante?<br>• <strong>3. Selección Polar</strong>: ¿Mi mano pertenece al tope de valor o al grupo selecto de bluffs con equidad/blockers (nunca valor medio)?",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Confirmar Rango Capeado",
            "text": "Verifica que la carta nueva no completó los proyectos principales del defensor."
          },
          {
            "label": "2. Dimensionar Geometría",
            "text": "Calcula el % constante que empuja todo el stack restante sin dejar shoves torpes al final."
          },
          {
            "label": "3. Polarizar sin tibieza",
            "text": "Apuesta solo Nuts y mejores Bluffs; protege o cobra fino tus manos medias en otro nodo."
          }
        ]
      }
    },
    {
      "title": "34.5 · Síntesis de maestría: Overbets y Polarización Extrema",
      "body": "Incorporar Overbets geométricas duplica la presión que ejerces sobre los rangos capeados en cada sesión.<br>• Obligas a tus rivales a jugar botes gigantescos fuera de su zona de confort con un simple par, mientras tú conoces al milímetro tus ratios <strong>5:3</strong> o <strong>3:2</strong> y tu defensa <strong>MDF</strong> guiada por blockers.<br>• Demuestra este dominio matemático en los ejercicios de High Stakes a continuación.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🐢 TOPE FIJO AL 75% BOTE",
        "leftText": "Dejar media caja sin cobrar cuando tienes las Nuts y dejar que el rival realice barata su defensa.",
        "rightLabel": "🚀 GEOMETRÍA POLARIZADA",
        "rightText": "Exprimir todo el stack con sizing 2e cuando el rival está capeado y defender el MDF exacto sin pánico."
      }
    }
  ],
  "35.1": [
    {
      "title": "35.1 · Qué es Node Locking y la Mejor Respuesta Explotativa (MES)",
      "body": "<strong>Node Locking</strong> consiste en bloquear («congelar») las frecuencias reales —y subóptimas— de un rival en un nodo concreto del solver y pedirle al motor que recalcule nuestra estrategia de <strong>Máximo Valor Esperado (MES)</strong> frente a esa restricción.<br>• Mientras que el equilibrio GTO asume un oponente perfecto que nunca regala EV, el Node Locking responde científicamente: <em>«Si el rival foldea un 12% de más aquí, ¿cuál es mi contramedida exacta en toda la rama previa?»</em>.<br>• Incluso un desvío rival pequeño en el River se propaga hacia atrás modificando nuestras frecuencias de Flop y Turn.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Medir leak real",
            "text": "Detecta con datos qué frecuencia exacta ejecuta el rival o el pool en un nodo específico."
          },
          {
            "label": "2. Bloquear el nodo",
            "text": "Fija esa respuesta en el solver (Node Lock) impidiendo que el rival imaginario se reequilibre."
          },
          {
            "label": "3. Extraer el desvío",
            "text": "Observa qué manos pasan de mixtas a 100% Bet, Fold o Raise para capturar todo el EV extra."
          }
        ]
      }
    },
    {
      "title": "35.1 · Mass Data Analysis (MDA) y el colapso de frecuencias a 0% o 100%",
      "body": "El <strong>Mass Data Analysis (MDA)</strong> agrega millones de manos de un nivel para descubrir las fugas sistemáticas de la población (<strong>Pool Tendencies</strong>).<br>• En equilibrio GTO muchas manos son indiferentes, pero bajo Node Locking ocurre un fenómeno matemático crucial: <strong>las frecuencias mixtas colapsan inmediatamente a 0% o 100%</strong>.<br>• Si en el pool el 3.er barril de 75%+ bote contiene apenas un <strong>19% de faroles</strong> (en vez del 30%+ teórico), el solver bloqueado ordena foldear el <strong>100% de los bluff-catchers puros</strong> independientemente de tus blockers.",
      "visual": {
        "kind": "compare",
        "leftLabel": "⚖️ EQUILIBRIO GTO PURO",
        "leftText": "El rival farolea 30% frente a B75%: tus bluff-catchers tienen EV = 0 y pagas ~57% guiado por blockers.",
        "rightLabel": "🔓 NODLOCK MDA DEL POOL",
        "rightText": "El pool solo farolea 19% en esa línea: EV(Call) es negativo para todos los bluff-catchers → 100% Fold."
      }
    }
  ],
  "35.2": [
    {
      "title": "35.2 · Explotación IP (MDA): castigo a rangos de Check desprotegidos",
      "body": "En millones de manos de MDA, cuando el agresor preflop OOP (ej. <strong>SB o CO vs BTN</strong>) hace <strong>Check en el Turn</strong> tras haber hecho C-Bet en el Flop (o Check-Check en Flop y Check en Turn), su rango está <strong>masivamente desprotegido</strong> porque los humanos apuestan sus manos fuertes demasiado a menudo.<br>• Estás en <strong>BTN con Q♦ T♦</strong> en <strong>K♠ 8♣ 4♦ 2♠</strong>: el CO apostó 33% en Flop, flotaste y ahora en el Turn <strong>2♠</strong> el CO pasa.<br>• El Nodlock muestra que atacar ese check con <strong>66%–75% en Turn + 3.er barril en River</strong> (línea Float-Bet-Bet) genera una tasa de fold superior al 68%, convirtiendo cualquier aire con mínima equidad/blockers en oro puro.",
      "visual": {
        "kind": "spotlight",
        "badge": "EXPLOTACIÓN IP · FLOAT TURN",
        "cards": [
          "Qd",
          "Td"
        ],
        "board": [
          "Ks",
          "8c",
          "4d",
          "2s"
        ],
        "note": "Cuando el agresor OOP chequea el Turn tras C-Bet Flop, el pool rara vez atrapa: atacar 75% Turn + River."
      }
    },
    {
      "title": "35.2 · Explotación OOP (Nodlock): Check-Raise Flop y Over-Fold River",
      "body": "Fuera de posición en <strong>BB vs BTN</strong> sobre <strong>J♦ 6♣ 2♠</strong>, el BTN hace C-Bet del 33% con el 95% de su rango, pero el MDA confirma que el pool <strong>sobre-foldea un 12%–15% de más frente al Check-Raise</strong> y no contraataca suficientes 3-Bets de Flop.<br>• Con manos backdoor como <strong>9♦ 8♦</strong> o <strong>A♣ 5♥</strong>, el Nodlock expande drásticamente la frecuencia de <strong>Check-Raise en Flop</strong>.<br>• En contraste, cuando llegas OOP al River con <strong>A♠ J♥</strong> en un board seco donde un regular estándar dispara <strong>Flop + Turn + Overbet River</strong>, el Nodlock manda <strong>Fold explotativo</strong> porque la población sub-farolea crónicamente las líneas grandes de 3 barriles.",
      "visual": {
        "kind": "spotlight",
        "badge": "NODLOCK OOP · XR EXPANDIDO",
        "cards": [
          "9d",
          "8d"
        ],
        "board": [
          "Jd",
          "6c",
          "2s"
        ],
        "note": "Dos overcards al 6 + backdoor de escalera y diamantes: Check-Raise ultra rentable si el rival sobre-foldea C-Bets."
      }
    }
  ],
  "35.3": [
    {
      "title": "35.3 · Peligros de la falsa explotación: muestras pequeñas y auto-nivelación",
      "body": "La explotación mal calibrada cuesta más dinero que jugar GTO estático:<br>• <strong>1. Sesgo de muestra minúscula</strong>: ver que un rival tiene «3-Bet 18%» en apenas <strong>28 manos de HUD</strong> y meterle un 4-Bet bluff suicida con <strong>A2o</strong> es operar sobre ruido estadístico puro (necesitas cientos de ocurrencias para stats postflop).<br>• <strong>2. Nivelarse sin pruebas</strong>: abrir o farolear de más contra un regular top de High Stakes sin darte cuenta de que él ya detectó tu sobre-agresión en Turn y amplió silenciosamente sus trampas de Check-Call.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ EXPLOTACIÓN TEMERARIA",
        "leftText": "Desviarse salvajemente por 25 manos de HUD o repetir el mismo farol 100% contra un reg de élite atento.",
        "rightLabel": "✅ BAYES + DEFENSA DE BASE",
        "rightText": "Partir del MDA del pool hasta acumular muestra real y volver hacia GTO frente a regulares capaces de adaptarse."
      }
    },
    {
      "title": "35.3 · Corrección Pro: actualización Bayesiana Pool → Individuo",
      "body": "Un profesional combina los datos poblacionales con las lecturas individuales mediante una <strong>ponderación Bayesiana</strong>:<br>• <strong>Con 0–50 manos del rival</strong>: asume al 90% las tendencias MDA de su arquetipo (Regular del nivel vs Recreacional detectado por sizing/stack incompleto).<br>• <strong>Con 300–1.000+ manos y showdowns clave</strong>: desplaza progresivamente el peso hacia sus estadísticas reales.<br>• <strong>Regla del Showdown único</strong>: ver una sola mano imposible en GTO (ej. limp-call con <strong>K4o</strong> UTG o un donk-bluff sin equidad en bote multiway) basta como evidencia Bayesiana decisiva de perfil recreacional.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Prior MDA (Sin muestra)",
            "text": "Clasifica rápido Reg vs Rec (stack <100bb, limp, sizings raros) y aplica los leaks medios de ese grupo."
          },
          {
            "label": "2. Evidencia de Showdown",
            "text": "Un combo imposible en teoría actualiza al instante tu modelo del rango rival."
          },
          {
            "label": "3. Escudo ante Regs Top",
            "text": "Si un regular observador ajusta contra tu desvío, repliega tus frecuencias hacia la línea base GTO."
          }
        ]
      }
    }
  ],
  "35.4": [
    {
      "title": "35.4 · Sizings explotativos: rivales Elásticos vs Inelásticos",
      "body": "En GTO tu tamaño de apuesta depende del rango completo, pero bajo explotación depende de la <strong>elasticidad del rival</strong> al precio:<br>• <strong>Rival Inelástico</strong> (decide por la fuerza absoluta de su mano: «pago con Top Pair sea 40% o 130%, y foldeo tercer par sea 25% o 100%»): usa <strong>sizings gigantes con tus manos de valor</strong> y <strong>sizings mínimos (20%–25%) con tus faroles</strong>.<br>• <strong>Rival Elástico</strong> (sensible al tamaño): busca el punto exacto de rotura (ej. 80% bote) donde empieza a foldear Top Pairs débiles cuando faroleas, y el techo máximo (ej. 55%) que aún te paga cuando vas por valor fino.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🧱 RIVAL INELÁSTICO",
        "leftText": "Desacopla tus sizings sin pudor: apuesta 25% en tus bluffs (mismos folds baratos) y 125%+ en tu valor.",
        "rightLabel": "⚖️ REGULAR OBSERVADOR",
        "rightText": "Nunca desacoples sizings por fuerza de mano o te leerán como un libro abierto; mantén sizings balanceados."
      }
    },
    {
      "title": "35.4 · Las 4 fugas universales del MDA para explotar hoy mismo",
      "body": "En casi cualquier pool online o en vivo hasta niveles medios-altos se repiten cuatro asimetrías comprobadas por Node Locking:<br>• <strong>1. Under-bluff en 3.er barril grande y en Raises de River</strong> → sobre-foldea bluff-catchers.<br>• <strong>2. Rangos de Check desprotegidos</strong> tras haber tenido la iniciativa → ataca implacablemente probes y floats.<br>• <strong>3. Exceso de C-Bet automática en boards bajos/medios</strong> → aumenta tu frecuencia de Check-Raise.<br>• <strong>4. Pago excesivo a Thin Value pequeño en River (B25%–B33%)</strong> → exprime pares medios cuando el rival pasa dos veces.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Respetar agresión de River",
            "text": "Un Raise en el River del pool rara vez llega al % de faroles GTO: foldea pares simples y dobles bajas."
          },
          {
            "label": "2. Castigar pasividad en Turn",
            "text": "Cuando un agresor frena y pasa, su rango suele estar vacío de monstruos: dispara Turn + River."
          },
          {
            "label": "3. Cobrar Block-Bets finos",
            "text": "Contra rangos capeados que pasan, apostar 25%-33% por valor fino cobra de pares que nunca apostarían."
          }
        ]
      }
    }
  ],
  "35.5": [
    {
      "title": "35.5 · Algoritmo en vivo: de la base GTO al desvío Nodlock",
      "body": "GTO y Explotación no son filosofías enemigas; <strong>GTO es tu sistema de coordenadas</strong> para medir hacia dónde y cuánto se equivoca el rival:<br>• <strong>1. Ubica la línea base GTO</strong>: sabe primero cuál sería el equilibrio aproximado en ese spot.<br>• <strong>2. Detecta la dirección del error rival</strong>: ¿foldea de más, paga de más, farolea de menos o deja su check capeado?<br>• <strong>3. Colapsa las manos fronterizas</strong>: mueve tus combos mixtos al 100% en la dirección que castiga ese error.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Ancla GTO",
            "text": "Conoce qué frecuencia de defensa o ratio Valor:Bluff correspondería en equilibrio."
          },
          {
            "label": "2. Diagnosticar fuga",
            "text": "Identifica con MDA, HUD o showdowns hacia qué extremo se desvía tu oponente."
          },
          {
            "label": "3. Ejecutar MES",
            "text": "Convierte manos indiferentes en 100% Bet, Raise o Fold para capturar todo el EV disponible."
          }
        ]
      }
    },
    {
      "title": "35.5 · Síntesis de maestría: Explotación Dinámica y Nodlock",
      "body": "Un solver puro te enseña a <strong>no perder</strong> contra el mejor jugador del planeta; el estudio con <strong>Node Locking y MDA</strong> te enseña a <strong>maximizar tu bb/100</strong> contra humanos reales.<br>• La disciplina suprema consiste en explotar sin piedad donde tienes evidencia estadística sólida, y proteger tus frecuencias como una roca cuando te enfrentas a un regular atento sin lecturas claras.<br>• Aplica esta mentalidad adaptativa en los ejercicios prácticos de la unidad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🤖 DOGMA GTO PASIVO",
        "leftText": "Pagar triples barriles a nits «por MDF» y aleatorizar faroles contra calling stations.",
        "rightLabel": "🦅 DEPREDADOR NODLOCK",
        "rightText": "Usar GTO como escudo ante la élite y aplicar desvíos del 100% donde el pool o el rival sangran EV."
      }
    }
  ],
  "36.1": [
    {
      "title": "36.1 · Modelo ICM, utilidad cóncava y fórmula del Bubble Factor",
      "body": "El <strong>Independent Chip Model (ICM)</strong> traduce pilas de fichas a <strong>valor monetario real ($EV)</strong> según la tabla de premios. Como no puedes ganar más del 1.er premio, cada ficha extra que acumulas vale menos en dólares que la ficha que arriesgas perder:<br>• El <strong>Bubble Factor (BF)</strong> mide esta asimetría en un choque contra otro jugador: <strong>BF = $EV Perdido si pierdes el all-in / $EV Ganado si lo ganas</strong>.<br>• Mientras que en Cash Game (<strong>BF = 1.0</strong>) necesitas <strong>50% de equidad</strong> en un all-in sin dinero muerto, bajo ICM tu equidad mínima pasa a ser <strong>Equidad Requerida = BF / (BF + 1)</strong>. Si <strong>BF = 2.0</strong>, necesitas un <strong>66.7% de equidad</strong> solo para empatar en <strong>$EV</strong> (y tu <strong>Risk Premium</strong> es <strong>+16.7%</strong>).",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Fichas ≠ Dólares",
            "text": "Doblar tu stack en Mesa Final nunca duplica tu $EV; caer eliminado reduce tu $EV a cero o al cobro mínimo."
          },
          {
            "label": "2. Bubble Factor (BF)",
            "text": "BF = Dolor en $ por perder / Ganancia en $ por doblar. En burbuja y FT suele oscilar entre 1.3 y 2.8+."
          },
          {
            "label": "3. Nuevo Umbral: BF/(BF+1)",
            "text": "Con BF = 1.5 requieres 60% de equidad; con BF = 2.0 requieres 66.7%; con BF = 3.0 requieres 75%."
          }
        ]
      }
    },
    {
      "title": "36.1 · Asimetría de presión: Chip Leader vs Stacks Medios vs Micro-Stacks",
      "body": "En una Mesa Final o burbuja importante, el Bubble Factor cambia radicalmente según quién choca contra quién:<br>• <strong>Chip Leader vs Stacks Medios</strong>: el líder no puede bustear en la mano (<strong>BF bajo ~1.15–1.30</strong>), mientras que el stack medio arriesga su torneo mientras hay short stacks agonizando (<strong>BF del medio contra el líder ~2.0–2.6</strong>).<br>• <strong>Choque entre dos Stacks Medios con un Short Stack vivo</strong>: es el punto de <strong>máxima parálisis ICM</strong>; ninguno quiere regalar un salto de premios enorme al short stack de 4bb.<br>• <strong>Short Stack desesperado (5bb)</strong>: ya tiene poco <strong>$EV</strong> que proteger, por lo que su <strong>BF</strong> es mucho más cercano a <strong>cEV</strong> que el de un stack de 25bb.",
      "visual": {
        "kind": "compare",
        "leftLabel": "👑 CHIP LEADER (75bb)",
        "leftText": "BF bajo al cubrir a todos: licencia matemática para abrir y 3-betear amplísimo robando sin showdown.",
        "rightLabel": "⛓️ STACK MEDIO (26bb CON SHORT 5bb)",
        "rightText": "BF extremo (2.0+): atrapado entre no poder bustear antes que el short y ser presionado por el líder."
      }
    }
  ],
  "36.2": [
    {
      "title": "36.2 · Spot Real Agresor: Chip Leader exprimiendo la Mesa Final",
      "body": "Mesa Final de 6 jugadores con grandes saltos de premios: estás en <strong>BTN como Chip Leader (68bb)</strong>; en <strong>UTG y MP</strong> hay dos shorts con <strong>6bb y 9bb</strong>, mientras <strong>SB (27bb)</strong> y <strong>BB (24bb)</strong> son stacks medios.<br>• Llega limpia a tu BTN con <strong>K♣ 5♣</strong> (o incluso <strong>Q♦ 8♠</strong>): al tener a los dos shorts a punto de caer, SB y BB sufren un <strong>Bubble Factor > 2.2</strong> contra ti.<br>• Solo pueden jugar all-in contra tu apertura con el ~5%–7% superior de la baraja (<strong>99+, AQs+, AKo</strong>), permitiéndote abrir casi el <strong>75%–90% de las manos</strong> y 3-betear pequeño con blockers como <strong>A♠ 4♦</strong> para imprimir fichas sin resistencia.",
      "visual": {
        "kind": "spotlight",
        "badge": "ICM PRESSURE · CHIP LEADER",
        "cards": [
          "As",
          "4d"
        ],
        "board": [
          "Kd",
          "8c",
          "3h"
        ],
        "note": "Cubriendo a dos stacks medios con shorts en mesa: bloqueo al As + C-Bet 20% captura botes sin riesgo de eliminación."
      }
    },
    {
      "title": "36.2 · Spot Real Presionado: Folds extremos en FT y Satélites",
      "body": "Misma Mesa Final (premios enormes y dos shorts de 4bb y 6bb): tienes <strong>28bb en BB</strong> con <strong>A♦ Q♣</strong>, el otro stack medio de <strong>32bb abre/empuja</strong> o el Chip Leader te pone All-in.<br>• En <strong>ChipEV</strong> (<strong>Cash</strong>), pagar 28bb con <strong>AQo</strong> sería automático; pero aquí tu <strong>BF = 2.3</strong> exige <strong>2.3 / 3.3 ≈ 69.7% de equidad</strong>, y <strong>AQo</strong> ni siquiera alcanza el 60% contra un rango razonable de shove → es un <strong>Fold disciplinado que gana cientos de dólares en $EV</strong>.<br>• En <strong>Satélites puros</strong> (donde 1.º y 10.º cobran exactamente el mismo ticket), si quedan 11 jugadores para 10 entradas y tienes el 2.º stack mientras dos micro-stacks van all-in cada órbita, tu <strong>BF → ∞</strong>: incluso <strong>A♠ A♥</strong> puede llegar a ser Fold matemático frente al Chip Leader porque ganar duplica fichas inútiles (<strong>+$0</strong>) y perder el 18% de las veces cuesta el ticket entero.",
      "visual": {
        "kind": "spotlight",
        "badge": "ICM EXTREMO · FOLD DISCIPLINADO",
        "cards": [
          "Ad",
          "Qc"
        ],
        "board": [
          "Jh",
          "7s",
          "2c"
        ],
        "note": "Con BF = 2.3 necesitas ~70% de equidad para arriesgar tu torneo: AQo pasa de call estándar en cEV a Fold puro en $EV."
      }
    }
  ],
  "36.3": [
    {
      "title": "36.3 · El mito mortal de que «el ICM solo importa Preflop All-in»",
      "body": "Uno de los leaks más devastadores en jugadores de torneos es respetar el ICM al empujar 12bb preflop, pero <strong>jugar Postflop con 35bb exactamente igual que en Cash Game</strong>.<br>• El <strong>ICM Postflop</strong> existe en cada calle: perder un bote de 30bb que te baja de 35bb a 5bb destruye mucho más <strong>$EV</strong> del que ganas al subir de 35bb a 65bb.<br>• Por eso los solvers ICM postflop muestran <strong>sizings mucho más pequeños (20%–25%)</strong>, mayor frecuencia de <strong>Pot Control</strong> entre stacks medios y muchos menos hero-calls marginales en el River cuando un error cuesta la vida en el torneo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ POSTFLOP cEV EN MESA FINAL",
        "leftText": "Inflar botes enormes con Top Pair medio entre dos stacks de 30bb habiendo un short de 3bb en la mesa.",
        "rightLabel": "✅ ICM POSTFLOP (DOWNSIZING)",
        "rightText": "Usar apuestas contenidas (20%-33%), controlar varianza entre medios y exigir más equidad para bluff-catchear."
      }
    },
    {
      "title": "36.3 · Corrección Pro: ajustar Risk Premium calle a calle",
      "body": "Para integrar el ICM postflop sin paralizarte ni regalar todos los botes:<br>• <strong>Si cubres cómodamente al rival (Low BF)</strong>: usa apuestas geométricas que amenacen su torneo en Turn y River; él necesita ~62%–68% de equidad para jugarse la eliminación, por lo que debe sobre-foldear respecto a MDF de Cash.<br>• <strong>Si eres el stack cubierto bajo alta presión (High BF)</strong>: evita inflar el SPR temprano con manos medias, defiende preflop manos con alta jugabilidad/blockers (<strong>Ax suited, KQs</strong>) en vez de offsuit dominadas (<strong>KJo, ATo</strong>) y reduce tus bluff-catches al tope absoluto.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Downsizing global",
            "text": "Bajo ICM alto, una apuesta de 25% genera la misma presión de fold que una de 50% en Cash."
          },
          {
            "label": "2. MDF ajustado por BF",
            "text": "El jugador cubierto DEBE foldear más que el MDF de ChipEV porque las fichas perdidas valen más en $."
          },
          {
            "label": "3. Priorizar Blockers/Nuts",
            "text": "Prefiere manos capaces de ligar Nuts o bloquearlas frente a pares medios que sufren bajo presión."
          }
        ]
      }
    }
  ],
  "36.4": [
    {
      "title": "36.4 · Ajustes en PKO (Bounties), Satélites y Big Blind Ante (BBA)",
      "body": "La estructura del torneo altera por completo las ecuaciones de equidad:<br>• <strong>PKO (Progressive Knockout)</strong>: cobrar un bounty entrega dólares inmediatos en efectivo, lo que <strong>reduce tu Bubble Factor</strong> siempre que <strong>cubras</strong> al all-in. Convierte el bounty a fichas equivalentes (<em>Bounty Power</em>: en inicio de PKO, un bounty inicial suele equivaler a ~30%–35% de un stack inicial en fichas), bajando tus Pot Odds de pago de 42% a ~30%–33% si lo cubres.<br>• <strong>Big Blind Ante (BBA)</strong>: añade 1bb completa extra de dinero muerto cada mano; desde BB recibes Pot Odds extraordinarias (ej. ante min-raise a 2bb pagas 1bb para un bote total de <strong>5.5bb → solo necesitas ~18% de equidad bruta</strong> en <strong>cEV</strong>), obligando a defender muy ancho en fases iniciales/medias sin ICM.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎯 PKO (TÚ CUBRES AL SHORT)",
        "leftText": "El Bounty en efectivo compensa el ICM: tu Bubble Factor baja (<1.0 a veces) y pagas más ancho con manos vivas.",
        "rightLabel": "🎟️ SATÉLITE EN BURBUJA",
        "rightText": "Cero valor por acumular fichas extra una vez asegurado el ticket: BF tiende a infinito y sobrevives."
      }
    },
    {
      "title": "36.4 · Adaptación cuando tus rivales ignoran el ICM",
      "body": "Las soluciones de ICM Nash asumen que <strong>todos los jugadores de la mesa conocen y respetan el ICM</strong>; si un rival no lo hace, debes reajustar con Node Locking ICM:<br>• Si abres muy ancho como Chip Leader contra un <strong>stack medio recreacional que paga all-ins como si fuera Cash</strong>, deja de farolearle con basura: cuando colisionéis, ambos perderéis <strong>$EV</strong> que irá directo al bolsillo de los otros 4 espectadores de la Mesa Final.<br>• Si dos rivales se están guerreando sin conciencia ICM, <strong>cierra tus rangos marginales</strong>: cada eliminación ajena te regala <strong>$EV</strong> pasivo gratis sin arriesgar una sola ficha.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Rival consciente de ICM",
            "text": "Respeta su presión si te cubre, y aplástalo con 3-bets/barrels si tú lo cubres a él."
          },
          {
            "label": "2. Rival inconsciente (Suicida)",
            "text": "No le farolees asumiendo folds ICM: cóbrale por valor sólido y deja que otros choquen con él."
          },
          {
            "label": "3. Guerra ajena en FT",
            "text": "Cuando dos stacks grandes batallan sin freno, tus folds marginales ganan $EV pasivo por cada busto."
          }
        ]
      }
    }
  ],
  "36.5": [
    {
      "title": "36.5 · Algoritmo de 3 pasos para decisiones críticas en MTT",
      "body": "Antes de cada mano en burbuja, premios avanzados o Mesa Final, ejecuta este escaneo:<br>• <strong>1. Mapa de Stacks y Saltos</strong>: ¿Quién cubre a quién, cuántos micro-stacks quedan agonizando y cuán empinado es el siguiente salto de cobro?<br>• <strong>2. Estimar Bubble Factor y Bounties</strong>: calcula mentalmente si tu <strong>BF</strong> es bajo (~1.1), alto (~1.6) o extremo (2.0+), descontando el valor del Bounty si es PKO y cubres.<br>• <strong>3. Recalibrar Umbral y Sizing</strong>: suma el Risk Premium a tu equidad mínima de pago y comprime tus sizings postflop.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Mapear Mesa y Payjumps",
            "text": "Localiza quién tiene <10bb y quién te cubre antes de mirar siquiera tus dos cartas."
          },
          {
            "label": "2. Fijar Risk Premium",
            "text": "Traduce tu Bubble Factor (+ descuento PKO si cubres) al % real de equidad requerido."
          },
          {
            "label": "3. Ajustar Línea Postflop",
            "text": "Presiona con sizings contenidos a quienes cubres y evita guerras de ego contra otros stacks medios."
          }
        ]
      }
    },
    {
      "title": "36.5 · Síntesis de maestría: ICM Profundo, Burbujas y Mesa Final",
      "body": "En torneos multimesa, las primeras 6 horas construyen la oportunidad, pero <strong>los últimos 30 minutos de Mesa Final deciden el 80% de tu ROI anual</strong>.<br>• Comprender por qué una ficha perdida duele el doble en dólares que una ficha ganada —y saber conmutar entre modo ChipEV, PKO, Satélite y Mesa Final— separa a los profesionales de MTT del resto del field.<br>• Resuelve ahora los escenarios de presión ICM extrema en la práctica.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💸 MENTALIDAD SOLO FICHAS",
        "leftText": "Pagar shoves de +0.3 bb en cEV que cuestan -$450 reales en $EV de Mesa Final.",
        "rightLabel": "🏆 MAESTRÍA EN $EV REAL",
        "rightText": "Calcular Bubble Factor, explotar coberturas PKO y dominar el downsizing postflop bajo presión."
      }
    }
  ],
  "37.1": [
    {
      "title": "37.1 · Estadística del Winrate, Desviación Estándar e Intervalos de Confianza",
      "body": "Tus resultados en el póker siguen un proceso estocástico gobernado por tu <strong>Winrate real (μ)</strong> y tu <strong>Desviación Estándar (σ)</strong> medidos en <strong>bb/100 manos</strong>:<br>• En <strong>NL Hold'em 6-Max</strong>, <strong>σ</strong> suele situarse entre <strong>85 y 110 bb/100</strong> (y en PLO o MTT supera <strong>140 bb/100</strong>).<br>• Tras jugar <strong>N</strong> manos (sea <strong>n = N / 100</strong> bloques de 100 manos), el error estándar de tu winrate observado es <strong>SE = σ / √n</strong>, y el intervalo de confianza al <strong>95% (±1.96 · SE)</strong> revela cuánta incertidumbre queda: con <strong>σ = 100 bb/100</strong> en <strong>10.000 manos (n = 100)</strong>, <strong>SE = 10 bb/100</strong> → tu intervalo al 95% es <strong>±19.6 bb/100</strong> (¡10.000 manos apenas dicen nada!). Incluso tras <strong>100.000 manos (n = 1.000)</strong>, el margen al 95% sigue siendo <strong>±6.2 bb/100</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Parámetros μ y σ",
            "text": "μ = tu ventaja real (ej. 5 bb/100); σ = volatilidad del formato (~100 bb/100 en NLH 6-Max)."
          },
          {
            "label": "2. Error Estándar: σ / √n",
            "text": "Donde n = manos / 100. La incertidumbre cae con la raíz cuadrada: para reducirla a la mitad necesitas 4× manos."
          },
          {
            "label": "3. IC 95% = μ ± 1.96·SE",
            "text": "En 10k manos el margen es ±20 bb/100; necesitas >100k manos para acotar tu winrate real con rigor."
          }
        ]
      }
    },
    {
      "title": "37.1 · Simulaciones de Monte Carlo y ecuación del Riesgo de Ruina",
      "body": "Una <strong>simulación de Monte Carlo</strong> genera miles de trayectorias aleatorias con tu mismo <strong>μ</strong> y <strong>σ</strong> para visualizar la distribución real de downswings y rachas planas.<br>• Un ganador sólido de <strong>μ = 4 bb/100</strong> con <strong>σ = 100 bb/100</strong> tiene una probabilidad superior al <strong>35% de sufrir un tramo breakeven de 50.000 manos</strong> y verá downswings de <strong>20 a 35 buy-ins</strong> a lo largo de su carrera.<br>• La probabilidad matemática de quebrar una banca fija <strong>B</strong> (en bb, sin bajar de nivel) viene dada por la aproximación de difusión Browniana: <strong>RoR = e^(−2 · μ · B / σ²)</strong>. Con <strong>μ = 4</strong>, <strong>σ = 100</strong> y solo 20 cajas (<strong>B = 2.000 bb</strong>), <strong>RoR = e^(−1.6) ≈ 20.2%</strong>; con 50 cajas (<strong>B = 5.000 bb</strong>), <strong>RoR = e^(−4.0) ≈ 1.8%</strong>.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎲 ILUSIÓN DE CORTO PLAZO",
        "leftText": "Creer que perder 18 cajas en 25.000 manos demuestra que el software está trucado o tu juego murió.",
        "rightLabel": "📊 REALIDAD MONTE CARLO",
        "rightText": "Con μ = 4 y σ = 100, un downswing de 20+ cajas es ruido gaussiano normal; RoR = exp(−2μB / σ²)."
      }
    }
  ],
  "37.2": [
    {
      "title": "37.2 · Realización de Equidad (EQR > 100%) En Posición",
      "body": "La <strong>Realización de Equidad (EQR)</strong> relaciona cuánto del bote captura realmente tu mano en el árbol completo frente a su equidad bruta All-in: <strong>EQR = (% EV Real del Bote) / (% Equidad Bruta)</strong>.<br>• En Posición (<strong>BTN vs BB</strong>), manos conectadas y suited como <strong>8♠ 7♠</strong> o <strong>J♥ T♥</strong> alcanzan un <strong>EQR de 110% a 130%</strong>: aunque tengan solo ~41% de equidad bruta preflop, capturan más del 48% del bote.<br>• ¿Por qué sobre-realizan? Porque al hablar último puedes darte <strong>Check-Back gratis en Turn</strong> para cobrar tu color o escalera sin pagar precio extra, y maximizar valor en River cuando ligas.",
      "visual": {
        "kind": "spotlight",
        "badge": "SOBRE-REALIZACIÓN · EQR 120% IP",
        "cards": [
          "8s",
          "7s"
        ],
        "board": [
          "Ts",
          "6d",
          "2s"
        ],
        "note": "IP con proyecto de color + gutshot: controlas cuándo ver carta gratis y cuándo presionar, superando tu equidad bruta."
      }
    },
    {
      "title": "37.2 · Sub-realización de Equidad (EQR < 100%) Fuera de Posición",
      "body": "Fuera de posición ocurre el fenómeno inverso: manos desconectadas offsuit como <strong>K♣ 9♦</strong> o <strong>Q♥ 7♠</strong> en <strong>BB</strong> (o <strong>A♣ J♦</strong> pagando un 3-Bet OOP) sufren una brutal <strong>sub-realización (EQR ≈ 55%–70%)</strong>.<br>• En una calculadora de equidad preflop, <strong>K♣ 9♦</strong> parece tener un respetable <strong>38% de equidad bruta</strong> contra el rango del BTN.<br>• Pero en el juego real OOP, cuando el Flop cae <strong>A♠ T♥ 4♣</strong> o <strong>Q♦ 8♠ 3♠</strong> y el BTN apuesta Flop y Turn, te ves obligado a foldear antes de ver el River: tu equidad realizada cae a <strong>38% × 0.65 ≈ 24.7%</strong>, convirtiendo un call aparentemente correcto por Pot Odds brutas en una pérdida neta.",
      "visual": {
        "kind": "spotlight",
        "badge": "SUB-REALIZACIÓN · EQR 65% OOP",
        "cards": [
          "Kc",
          "9d"
        ],
        "board": [
          "Qd",
          "8s",
          "3s"
        ],
        "note": "38% de equidad bruta preflop no sirve de nada OOP cuando debes foldear en Flop/Turn sin llegar al Showdown."
      }
    }
  ],
  "37.3": [
    {
      "title": "37.3 · Fugas cuantitativas: Kelly completo con μ incierto y Banca Estática",
      "body": "Dos errores matemáticos llevan a la ruina incluso a jugadores con ventaja técnica real:<br>• <strong>1. Confundir un upswing con tu winrate μ real y aplicar Full Kelly</strong>: si corres a <strong>12 bb/100</strong> durante 15.000 manos en NL100 y subes a NL500 con solo 15 cajas creyendo que ese es tu edge verdadero, tu riesgo de ruina real si tu <strong>μ</strong> verdadero en NL500 es <strong>2 bb/100</strong> supera el <strong>55%</strong>.<br>• <strong>2. No bajar de nivel durante un downswing</strong>: la fórmula <strong>RoR</strong> castiga implacablemente a quien se niega a descender de stake por ego cuando su banca cae por debajo del umbral de seguridad.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ FULL KELLY + EGO ESTÁTICO",
        "leftText": "Estimar tu winrate por un upswing corto y negarte a bajar de nivel cuando pierdes el 40% de la banca.",
        "rightLabel": "✅ KELLY FRACCIONAL DINÁMICO",
        "rightText": "Usar estimaciones conservadoras de μ, operar a 1/2 o 1/4 Kelly y definir reglas automáticas de Shot y Bajada."
      }
    },
    {
      "title": "37.3 · Corrección Pro: Criterio de Kelly y Kelly Fraccional en Póker",
      "body": "El <strong>Criterio de Kelly</strong> maximiza la tasa de crecimiento geométrico (logarítmico) del capital a largo plazo:<br>• En una apuesta binaria con cuota neta <strong>b</strong>, probabilidad de ganar <strong>p</strong> y perder <strong>q = 1 − p</strong>, la fracción óptima de banca es <strong>f* = (b · p − q) / b</strong>.<br>• En flujo continuo de póker (con media <strong>μ</strong> y varianza <strong>σ²</strong> por 100 manos), la banca óptima de Kelly completo equivale a <strong>B_Kelly = σ² / (2 · μ)</strong>. Ejemplo: con <strong>μ = 4 bb/100</strong> y <strong>σ = 100 bb/100</strong>, <strong>10.000 / 8 = 1.250 bb</strong> (12.5 cajas) es Full Kelly (que aún tiene ~13.5% de probabilidad de reducir tu banca a la mitad!).<br>• Por eso los profesionales aplican <strong>1/3 o 1/4 de Kelly (38 a 50+ cajas en Cash; 150–300+ buy-ins en MTT)</strong>: <strong>Medio Kelly captura el 75% del crecimiento máximo reduciendo la varianza a una cuarta parte</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Kelly Discreto",
            "text": "f* = (b·p − q) / b. Nunca arriesgues una fracción mayor que tu ventaja dividida por las odds."
          },
          {
            "label": "2. Kelly Póker: σ² / (2μ)",
            "text": "Con μ = 4 y σ = 100 da 12.5 cajas (Full Kelly): crecimiento máximo teórico pero altísima turbulencia."
          },
          {
            "label": "3. Estándar Pro: 1/4 Kelly",
            "text": "Operar con 50–100 cajas en Cash (200+ ABI en MTT) blinda tu mente y reduce el RoR a casi 0%."
          }
        ]
      }
    }
  ],
  "37.4": [
    {
      "title": "37.4 · Requerimientos de Banca por formato: Cash 100bb vs Deep/PLO vs MTT",
      "body": "Como la banca requerida escala con el <strong>cuadrado de la desviación estándar (σ²)</strong> e inversamente con <strong>μ</strong>, cambiar de modalidad exige multiplicar tus cajas:<br>• <strong>Cash NLH 6-Max (100bb, σ ≈ 95, μ = 5)</strong>: 50 a 80 buy-ins ofrecen solidez profesional.<br>• <strong>Cash Deepstack 200bb con Ante/Straddle o PLO (σ ≈ 150–170)</strong>: al duplicarse casi <strong>σ</strong>, <strong>σ²</strong> se triplica → necesitas el equivalente a <strong>120–180 buy-ins estándar</strong>.<br>• <strong>MTT de fields masivos (1.000+ jugadores)</strong>: la estructura de premios <em>top-heavy</em> (donde el 1.º–3.º concentran la mayor parte del ROI) exige <strong>200 a 500 Average Buy-Ins (ABI)</strong> incluso con un ROI excelente del 25%.",
      "visual": {
        "kind": "compare",
        "leftLabel": "💵 CASH NLH 100bb (σ ≈ 95)",
        "leftText": "Distribución simétrica mano a mano: 50–80 cajas con política de bajada cubren el 1/4 Kelly con holgura.",
        "rightLabel": "🏟️ MTT GRANDES FIELDS / PLO",
        "rightText": "Alta σ² o cobros concentrados en el Top 0.5%: exige 200–500 ABI para sobrevivir sequías sin tilt."
      }
    },
    {
      "title": "37.4 · Poder exponencial de la Selección de Mesas (Game Selection)",
      "body": "Observa la ecuación <strong>RoR = e^(−2 · μ · B / σ²)</strong>: aumentar tu winrate <strong>μ</strong> tiene un efecto <strong>exponencial</strong> sobre tu seguridad financiera.<br>• Jugar en una mesa dura contra 5 regulares top donde tu ventaja es apenas <strong>μ = 1.5 bb/100</strong> multiplica por 4 la banca necesaria y dispara los tramos breakeven a 150.000+ manos.<br>• Sentarte en una mesa con un solo recreacional que pierde a <strong>−45 bb/100</strong> aporta ~7–9 bb/100 a la mesa; elevar tu <strong>μ</strong> a <strong>6.5 bb/100</strong> desploma tu Riesgo de Ruina casi a cero y triplica la velocidad de crecimiento de tu capital.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Auditar μ esperado",
            "text": "Tu winrate no es una propiedad fija tuya: es tu habilidad relativa frente a los 5 rivales sentados hoy."
          },
          {
            "label": "2. Priorizar posición al Rec",
            "text": "Tener posición directa (asiento a la izquierda) sobre el jugador perdedor multiplica tu EQR y tu μ."
          },
          {
            "label": "3. Evitar Guerras de Rake",
            "text": "En mesas de 6 regulares con alto rake, a menudo los 6 pierden o empatan tras descontar la comisión."
          }
        ]
      }
    }
  ],
  "37.5": [
    {
      "title": "37.5 · Algoritmo cuantitativo de 3 pasos para el profesional",
      "body": "Gestiona tu carrera de póker con la misma disciplina matemática que un fondo cuantitativo:<br>• <strong>1. En la mano (Micro)</strong>: corrige siempre las Pot Odds brutas por tu <strong>EQR real</strong> (<strong>Equidad Efectiva = Equidad Bruta × EQR</strong>).<br>• <strong>2. En tu base de datos (Meso)</strong>: evalúa tu progreso por <strong>EV bb/100 y calidad de decisiones en muestras de 50k–100k+ manos</strong>, nunca por el cajero de una semana.<br>• <strong>3. En tu banca (Macro)</strong>: fija de antemano niveles escritos de <em>Shot-Taking</em> y <em>Stop-Loss de bajada</em> bajo <strong>Kelly Fraccional (1/4 Kelly)</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Filtrar por EQR",
            "text": "Descuenta equidad bruta OOP con manos dominadas y premia manos conectadas/suited en posición."
          },
          {
            "label": "2. Medir con IC 95%",
            "text": "Ignora oscilaciones de 10k manos; juzga ajustes técnicos sobre muestras estadísticamente válidas."
          },
          {
            "label": "3. Blindar con 1/4 Kelly",
            "text": "Define por escrito a cuántas cajas tomas un shot al nivel superior y a cuántas regresas sin drama."
          }
        ]
      }
    },
    {
      "title": "37.5 · Síntesis de maestría: Monte Carlo, EQR y Criterio de Kelly",
      "body": "Los mejores técnicos del mundo han quebrado cuando despreciaron las leyes de la varianza, y buenos técnicos con gestión cuantitativa impecable han construido carreras de décadas.<br>• Comprender <strong>σ</strong>, las trayectorias de Monte Carlo, la Realización de Equidad y el Kelly Fraccional te inmuniza contra el tilt por mala racha y contra la euforia imprudente del upswing.<br>• Verifica tus cálculos cuantitativos en los ejercicios de la Unidad 37.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🎢 JUGADOR A MERCED DEL AZAR",
        "leftText": "Paga OOP mirando solo equidad bruta, sufre tilt en downswings normales y arriesga el 15% de su banca en un día.",
        "rightLabel": "📈 ARQUITECTO CUANTITATIVO",
        "rightText": "Opera por Equidad Realizada, entiende sus intervalos de confianza y crece compuesto bajo Kelly Fraccional."
      }
    }
  ],
  "38.1": [
    {
      "title": "38.1 · Arquitectura integrada de los 7 pilares del Gran Maestro",
      "body": "La maestría en el póker no consiste en saber 38 temas por separado, sino en <strong>ejecutarlos como un único sistema acoplado en tiempo real</strong>:<br>• <strong>Encuadre Estructural</strong>: Rangos Preflop + Posición (<strong>EQR</strong>) + Profundidad (<strong>SPR</strong> / <strong>ICM Bubble Factor</strong> / <strong>Rake</strong>).<br>• <strong>Motor Técnico Postflop</strong>: Textura (Ventaja de Rango vs Ventaja de Nuts) + Geometría de Sizings (<strong>25%</strong> a <strong>Overbet 2e</strong>) + Combinatoria ponderada y Blockers/Unblockers.<br>• <strong>Capa Ejecutiva</strong>: Actualización Bayesiana / Desvío <strong>Nodlock</strong> frente al rival + Gestión de <strong>Kelly</strong> y estado mental <strong>A-Game</strong>.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Marco Macro",
            "text": "Rangos Preflop, Posición (IP/OOP), SPR exacto, Rake o Bubble Factor ICM."
          },
          {
            "label": "2. Motor de Calle",
            "text": "Ventaja de Rango/Nuts en textura, geometría de sizings, conteo vivo de combos y blockers."
          },
          {
            "label": "3. Filtro Humano",
            "text": "Desvío explotativo Nodlock/MDA según el rival y disciplina emocional libre de tilt."
          }
        ]
      }
    },
    {
      "title": "38.1 · Coherencia narrativa multi-calle (Preflop → River)",
      "body": "En el nivel Gran Maestro, <strong>ninguna calle existe de forma aislada</strong>: cada check, call o sizing filtra el embudo combinatorio de las calles siguientes.<br>• Tu apertura preflop define qué sets y colores puedes representar en el Flop; tu sizing del 33% o 75% en el Flop condiciona si el rival llega capeado al Turn; y ese capeado del Turn es lo que habilita tu Overbet polarizada en el River.<br>• Si rompes la coherencia narrativa (representando en River manos que jamás habrían jugado así el Flop o Turn), cualquier regular competente desmantelará tu línea.",
      "visual": {
        "kind": "compare",
        "leftLabel": "❌ PENSAMIENTO DE 1 CALLE",
        "leftText": "Improvisar cada calle sin recordar cómo tus acciones previas recortaron tu propio rango y el del rival.",
        "rightLabel": "✅ ÁRBOL COHERENTE COMPLETO",
        "rightText": "Conectar Preflop → Flop → Turn → River como un solo embudo combinatorio y geométrico consistente."
      }
    }
  ],
  "38.2": [
    {
      "title": "38.2 · Síntesis en Spot Real IP: ejecución total en 4 calles",
      "body": "Abres <strong>BTN 2.5bb</strong> con <strong>A♠ 5♠</strong>, <strong>BB</strong> defiende (100bb). Flop <strong>K♠ 8♦ 3♣</strong> (bote 5.5bb):<br>• <strong>Flop</strong>: ventaja de rango clara en board seco → <strong>C-Bet 33% (1.8bb)</strong>; BB paga (descartamos gran parte de <strong>88/33/K8s</strong> que harían Check-Raise).<br>• <strong>Turn 2♥</strong> (bote 9.1bb, ladrillo que mantiene a BB capeado y te da gutshot al 4): activas presión polarizada <strong>Overbet 135% (12.3bb)</strong> representando <strong>AA/AK/KK/sets</strong>.<br>• <strong>River Q♦</strong> (bote 33.7bb): falló tu 4, pero sostienes el <strong>A♠</strong> (bloquea <strong>AK</strong> y <strong>AQ</strong> del BB) sin bloquear floats débiles con corazones/tréboles → <strong>3.er barril polarizado</strong> coherente de principio a fin.",
      "visual": {
        "kind": "spotlight",
        "badge": "SÍNTESIS IP · 4 CALLES",
        "cards": [
          "As",
          "5s"
        ],
        "board": [
          "Ks",
          "8d",
          "3c",
          "2h",
          "Qd"
        ],
        "note": "RFI BTN → B33% en seco → Overbet Turn 2♥ con gutshot vs rango capeado → River Bluff bloqueando AK/AQ."
      }
    },
    {
      "title": "38.2 · Síntesis en Spot Real OOP: defensa maestra bajo presión triple",
      "body": "Defiendes <strong>BB vs CO</strong> con <strong>K♣ T♦</strong> (100bb). Board final <strong>K♦ 9♥ 6♥ 2♣ 4♠</strong> tras pagar <strong>B33% Flop</strong> y <strong>B75% Turn</strong>; en el River <strong>4♠</strong> el CO empuja una <strong>Overbet de 125% del bote</strong>.<br>• <strong>1. Pot Odds</strong>: pagar 1.25 para ganar <strong>1 + 2.5 = 3.5</strong> exige <strong>35.7% de equidad</strong> (<strong>MDF = 44.4%</strong>).<br>• <strong>2. Combinatoria & Unblockers</strong>: bloqueas <strong>KK, AK, KQ y K9s</strong> con tu <strong>K♣</strong>, bloqueas <strong>T9s/QT</strong> con tu <strong>T♦</strong>, y <strong>no tienes ningún corazón</strong> (dejando vivos todos los faroles fallidos <strong>A♥X♥, Q♥J♥, J♥T♥, 8♥7♥</strong>).<br>• <strong>3. Filtro Bayesiano/ICM</strong>: en Cash contra un regular agresivo/equilibrado es un <strong>Call de manual (+EV)</strong>; si fuera Mesa Final MTT con <strong>BF = 2.0</strong> (requiriendo ~53% equidad) o contra un Nit del MDA que nunca mete 3.er barril de farol, tu capa ejecutiva lo convierte en <strong>Fold disciplinado</strong>.",
      "visual": {
        "kind": "spotlight",
        "badge": "SÍNTESIS OOP · AUDITORÍA TOTAL",
        "cards": [
          "Kc",
          "Td"
        ],
        "board": [
          "Kd",
          "9h",
          "6h",
          "2c",
          "4s"
        ],
        "note": "Pot Odds 35.7% + bloqueo a valor + 0 corazones en mano = Call élite vs Reg en Cash (o Fold si Nit / BF alto)."
      }
    }
  ],
  "38.3": [
    {
      "title": "38.3 · Las fugas invisibles en la cima: C-Game, fatiga y dogmatismo",
      "body": "Cuando ya dominas la teoría técnica, tus mayores pérdidas de EV ya no provienen de desconocer una fórmula, sino de <strong>degradación ejecutiva</strong>:<br>• <strong>1. El impuesto del C-Game</strong>: jugar 90 minutos fatigado o en <em>tilt de injusticia</em> y regalar un solo hero-call o spew de <strong>100bb</strong> borra instantáneamente el beneficio técnico acumulado durante <strong>2.000 manos a +5 bb/100</strong>.<br>• <strong>2. Exceso de mesas (Autopilot)</strong>: abrir 12 mesas reduciendo tu <strong>μ</strong> de <strong>5 bb/100</strong> a <strong>1 bb/100</strong> por perder lecturas de sizings, tiempos y MDA produce menos dinero y triple varianza que 4–6 mesas en foco profundo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "📉 FUGA DE ÉLITE (SPEW / FATIGA)",
        "leftText": "Un solo bote de 100bb regalado por frustración destruye 2.000 manos enteras de ventaja técnica.",
        "rightLabel": "🧘 PROTECCIÓN DEL A-GAME",
        "rightText": "Cerrar sesión al detectar fatiga cognitiva: tu winrate depende tanto de tu peor hora como de la mejor."
      }
    },
    {
      "title": "38.3 · Corrección Pro: bucle de estudio Deliberado Solver ↔ Base de Datos",
      "body": "Los Grandes Maestros mantienen su ventaja competitiva mediante un <strong>ciclo semanal estructurado fuera de las mesas</strong>:<br>• <strong>1. Marcar dudas en vivo sin interrumpir el foco</strong>: etiqueta en 1 clic los spots donde dudaste de tu sizing, blocker o desvío.<br>• <strong>2. Resolver en GTO + Nodlock</strong>: estudia primero el equilibrio del spot (entendiendo el <em>porqué</em> de los rangos) y luego bloquea la respuesta real del pool para diseñar tu ajuste.<br>• <strong>3. Auditar fugas macro cada 25k–50k manos</strong>: revisa tus tasas de defensa en ciegas, WWSF, W$SD y eficiencia en 3-Bet Pots.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Etiquetar en sesión",
            "text": "Marca los spots dudosos de SPR, blockers o ICM sin perder concentración durante la partida."
          },
          {
            "label": "2. Laboratorio GTO + Nodlock",
            "text": "Contrasta en frío la solución de equilibrio frente a la mejor respuesta explotativa al pool."
          },
          {
            "label": "3. Stop-Loss de Calidad",
            "text": "Nunca cortes una sesión por ir ganando o perdiendo cajas, sino en el instante en que cae la calidad de tu proceso."
          }
        ]
      }
    }
  ],
  "38.4": [
    {
      "title": "38.4 · Matriz camaleónica: cambio instantáneo entre entornos de juego",
      "body": "Un profesional completo recalibra todo su motor estratégico apenas cambia las condiciones de la partida:<br>• <strong>Cash Online Rake Alto (100bb)</strong>: rangos preflop ajustados sin cold-calls en MP/SB, sizings precisos y explotación implacable de tendencias MDA.<br>• <strong>Cash Deepstack / Live High Stakes (200bb+ con straddle)</strong>: mayor peso de <strong>EQR</strong> posicional, manos suited hacia las nuts, Overbets geométricas multi-calle y lectura fina de dinámicas individuales.<br>• <strong>Tramo final MTT / PKO</strong>: conmutación total de <strong>cEV</strong> a <strong>$EV</strong>, Bubble Factors dinámicos, valor en efectivo de Bounties y downsizing postflop.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🔧 JUGADOR MONO-REGISTRO",
        "leftText": "Aplica las mismas tablas de Cash 100bb sin rake en un satélite, en un PKO o en una partida viva de 250bb.",
        "rightLabel": "🦎 GRAN MAESTRO CAMALEÓNICO",
        "rightText": "Reconfigura rangos, sizings y umbrales de equidad según Rake, SPR, ICM, Bounties y perfiles de mesa."
      }
    },
    {
      "title": "38.4 · Reajuste dinámico durante la misma órbita",
      "body": "Una mesa nunca permanece estática: cada 20 minutos cambian las pilas efectivas, los estados emocionales y los asientos clave.<br>• Si el recreacional de tu derecha se dobla a <strong>220bb</strong>, tus aperturas y aislamientos con manos de nuts implícitas (<strong>Axs, pocket pairs, suited connectors</strong>) suben inmediatamente de valor.<br>• Si un regular sólido acaba de perder dos cajas seguidas en coolers brutales y empieza a acelerar sus clics y subir sizings, detecta la transición hacia tilt agresivo y amplía tus trampas con el tope de tu rango.",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Re-escanear Stacks",
            "text": "Actualiza en cada órbita el stack efectivo real contra el recreacional y contra los regulares agresivos."
          },
          {
            "label": "2. Leer Ritmo y Estado",
            "text": "Observa cambios bruscos en tiempos de decisión (timing tells), sizings atípicos o frustración tras bad beats."
          },
          {
            "label": "3. Rebalancear Velocidad",
            "text": "Alterna entre presión máxima y trampas sólidas antes de que la mesa se adapte a tu imagen reciente."
          }
        ]
      }
    }
  ],
  "38.5": [
    {
      "title": "38.5 · El Algoritmo Maestro en 3 Fases antes de cada decisión",
      "body": "Para tu <strong>Examen de Maestría</strong> y para cada mano real de tu carrera, consolida todo el Dojo en esta secuencia mental inquebrantable:<br>• <strong>Fase 1 · Encuadre (Macro)</strong>: Posiciones, Rangos previos, SPR exacto y multiplicador ICM/PKO (<strong>¿Qué equidad real necesito?</strong>).<br>• <strong>Fase 2 · Ingeniería (Técnica)</strong>: Ventaja de Rango/Nuts en el board, plan geométrico de sizings y conteo combinatorio vivo con Blockers/Unblockers.<br>• <strong>Fase 3 · Ejecución (Explotación & Mente)</strong>: ¿Qué desvío del rival convierte mi opción mixta en +EV máximo, y estoy decidiendo en puro <strong>A-Game</strong>?",
      "visual": {
        "kind": "steps",
        "items": [
          {
            "label": "1. Encuadre Macro",
            "text": "Rangos + Posición (EQR) + SPR + Bubble Factor / Pot Odds exactas."
          },
          {
            "label": "2. Ingeniería Técnica",
            "text": "Textura + Geometría de Sizings + Combos Ponderados + Blockers/Unblockers."
          },
          {
            "label": "3. Ejecución Pro",
            "text": "Ajuste Bayesiano/Nodlock al rival + Disciplina matemática inmune al resultado a corto plazo."
          }
        ]
      }
    },
    {
      "title": "38.5 · Cierre del Currículo y Examen Final de Gran Maestro",
      "body": "Has recorrido desde los cimientos absolutos de la baraja, las posiciones y las Pot Odds hasta el equilibrio de Nash, la combinatoria ponderada, los blockers de River, las Overbets geométricas, el Node Locking, el ICM profundo y el Criterio de Kelly.<br>• En el póker nunca controlarás qué carta cae en el River, pero tienes el <strong>100% del control sobre la calidad matemática y estratégica de cada decisión</strong>.<br>• Afronta ahora el <strong>Examen de Maestría de la Unidad 38</strong> integrando todas las herramientas del Dojo.",
      "visual": {
        "kind": "compare",
        "leftLabel": "🌱 PUNTO DE PARTIDA",
        "leftText": "Mirar solo tus dos cartas esperando ligar suerte sin entender posición, precio ni rangos.",
        "rightLabel": "👑 GRAN MAESTRO CALIBRATE",
        "rightText": "Dominar rangos, geometría, combinatoria, ICM, explotación científica y gestión cuantitativa de banca."
      }
    }
  ]
};
