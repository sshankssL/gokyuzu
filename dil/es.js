/* Yedi Gök 0.9.3.6 · es dil paketi (dil.js DILURL ile yüklenir) */
/* Yedi Gök (Siete cielos) — daily reading variants, Spanish (V0.8.2). Same keys as cesit_tr.js; translated from the Turkish, «tú», gender-neutral.
   Second and third wordings of the texts that repeat in cycles (Moon's house, Moon phase, tara, personal day, Nine Star Ki, BaZi day character,
   weekday, topic summaries, «En resumen»). The main text is in lang_es.js; here there are two more options for each.
   BRIEF.best receives the topic name from lang_es TOPS in lower case, worst/mild as written («Amor», «Trabajo», «Dinero», «Salud»); art() adds the article. */
var CESIT_ES=(function(){
const cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("es")+s.slice(1)},low=s=>String(s).toLocaleLowerCase("es");
const ART={amor:"el amor",trabajo:"el trabajo",dinero:"el dinero",salud:"la salud",energía:"la energía",carrera:"la carrera",finanzas:"las finanzas",relaciones:"las relaciones",pareja:"la pareja"};
const art=t=>{const k=low(String(t).trim());if(ART[k])return ART[k];if(/^(el|la|los|las) /.test(k))return k;return `el área de ${cap(k)}`};
const MH=[
 ["Hoy tus emociones son claras y directas. Es fácil ocuparte de ti, renovar tu imagen o dar un pequeño primer paso; la gente nota tu energía enseguida.","Hoy el escenario es un poco tuyo. Decir lo que quieres y dar el primer paso resulta más fácil que de costumbre; solo no te dejes llevar por la impaciencia."],
 ["Hoy tu sensación de seguridad está ligada a tu bolsillo y a tu comodidad. Aplaza un gasto, paga una factura o prémiate con algo que te guste.","Día para pensar en tus valores y tus recursos. Mira en qué gastas tu dinero y tu tiempo; poner un poco de orden te da tranquilidad."],
 ["Día de llamadas, mensajes y trayectos cortos. Dar una respuesta pendiente, llamar a alguien o dar un paseo breve te despeja la mente.","Tu curiosidad está alta y las palabras salen con facilidad. Es buen momento para aprender, tomar notas y charlar con tu entorno cercano; solo no saltes de una cosa a otra."],
 ["Las raíces y el hogar pasan al frente. Haz un pequeño cambio en casa, llama a tu familia o descansa en un lugar donde sientas seguridad.","Hoy te apetece mirar más hacia dentro que hacia fuera. Escuchar tus emociones y planear una tarde tranquila en casa te ayuda a recuperar energía."],
 ["Día para disfrutar de la vida. Hay buena energía para pasar tiempo con alguien que quieres, sumergirte en una afición o simplemente divertirte.","Tu creatividad y tus ganas de jugar están altas. Escucha un poco más a tu corazón; una pequeña sorpresa o un coqueteo le dan color al día."],
 ["Hoy es un día de orden y eficacia. Terminar tareas pequeñas, ordenar tu mesa y cuidar tu cuerpo te da sensación de control.","Tus ganas de ser útil están altas. Acortar una lista, una comida sana y un paseo corto equilibran el día."],
 ["Hoy las relaciones pasan al frente. Una conversación, un acuerdo o un encuentro pueden ocupar el centro del día; es fácil encontrar un camino común.","Hoy la otra persona se te muestra tal como es. Ceder un poco, decidir en conjunto y tratar con amabilidad te favorece."],
 ["Día para mirar bajo la superficie. Tus emociones son intensas y tu intuición, aguda. Ten cuidado con el dinero compartido y los asuntos de confianza; no corras grandes riesgos.","Hoy lo que sientes es profundo. Escucha sin abrirte demasiado y descansa; si hay un tema difícil, espera un momento tranquilo."],
 ["Hoy tienes ganas de ver el panorama completo. Aprender algo, planear un viaje o escuchar otro punto de vista te inspira.","La rutina se te queda pequeña. Leer, investigar o hablar con alguien que está lejos le da aire a tu mente."],
 ["Hoy tu esfuerzo se ve. Es un buen día para dar pasos en tu trabajo, tus metas y tu reputación; se nota que vas en serio y con todo preparado.","Día para acercarte un paso a tus metas. Hablar con alguien de más rango, completar un expediente o asumir una responsabilidad te suma puntos."],
 ["Hoy tu entorno te sienta bien. Es un día bonito para reunirte con tus amistades, sumarte a un proyecto común o soñar con el futuro.","El espíritu de equipo y la esperanza pasan al frente. Apoyar a alguien o formar parte de una comunidad también te da energía a ti."],
 ["Hoy está bien retirarte. Habla poco, acuéstate temprano y termina en silencio las tareas pequeñas pendientes.","Día de cierre y descanso. Vacía tu mente, escucha tus sueños y tu intuición; mañana empezarás con más ligereza."]];
const PHT=[
 ["Un comienzo silencioso para una intención nueva; planta una pequeña semilla.","Momento de pensar y planear algo que aún no se ve."],
 ["Añade pasos pequeños y constantes a lo que acabas de empezar.","La fuerza se va reuniendo; no pierdas el ánimo, sigue adelante."],
 ["Los obstáculos te ponen a prueba; tomar una decisión te hace avanzar.","Momento de pasar a la acción; da el paso que venías posponiendo."],
 ["Al acercarte al resultado, corrige los detalles.","Da los últimos retoques con paciencia; no te apresures."],
 ["Las emociones están en su punto más alto; mira qué ha madurado.","El resultado de algo se hace visible; agradece y celébralo."],
 ["Momento de compartir lo aprendido y dar las gracias.","Compartir lo que tienes con los demás sienta bien."],
 ["Momento de soltar lo que ya no te sirve.","Revisa, selecciona, simplifica."],
 ["Baja el ritmo; descansa y recoge fuerzas antes del nuevo ciclo.","Tiempo de cierre; haz poco y descansa bien."]];
const TARAT=[
 ["Día de la estrella del nacimiento: tus emociones están sensibles y el cuerpo se cansa con facilidad. Cuídate y lleva los asuntos importantes a un ritmo tranquilo.","En el calendario védico, un día para mirar hacia dentro. Las emociones intensas son normales; en lugar de grandes pasos, elige el descanso y la sencillez."],
 ["Estrella de la abundancia: hay apoyo para el dinero, las compras y los proyectos nuevos. Reclama algo que te deben o resuelve un pequeño asunto de dinero pendiente.","Día de ganancia y abundancia. Es buen momento para pedir lo que vale tu esfuerzo, hacer una oferta o ir de compras."],
 ["Estrella del obstáculo: las cosas pueden atascarse. Aplaza firmas, viajes y decisiones importantes; si surge un contratiempo, suéltalo sin forzar.","En la tradición védica, un día en que las cosas pueden torcerse. Mantén tu plan sencillo, prepara un camino alternativo y deja los asuntos grandes para el día siguiente."],
 ["Estrella de la paz: día para recuperarte y cuidarte. Es buen momento para descansar, ordenar la casa y hacer algo que te siente bien.","Día de sanación y confianza. Deja descansar el cuerpo y la mente; es bueno para resolver pequeños asuntos de salud."],
 ["Estrella de la resistencia: la gente puede ponerse terca. No entres en discusiones; sigue con lo tuyo en silencio.","Un día propenso a los roces. Aunque tengas razón, no insistas; mantener la calma y centrarte en lo tuyo te favorece."],
 ["Estrella del logro: lo que apunta a una meta da resultados. Es un día fuerte para terminar algo o para un comienzo importante.","Un día en que el esfuerzo encuentra respuesta. Puedes poner hoy una reunión o una entrega importante."],
 ["Estrella pesada: tu energía está baja; procura proteger lo que tienes. No empieces nada nuevo ni corras riesgos; cuídate y haz un favor a alguien.","En el calendario védico, día de prudencia. Mantén la calma, aléjate de lo que agota y llena el día de pequeñas bondades."],
 ["Estrella amiga: ayuda y buenas relaciones. Es buen momento para un encuentro, una colaboración o una reconciliación.","Hoy la gente te trata con calidez. Es un buen día para pedir apoyo o tender la mano a alguien."],
 ["La estrella más amiga: armonía y suerte. Es uno de los mejores días para un paso importante, una oferta o un favor que pedir.","En el calendario védico, un día propicio. Aprovéchalo para empezar algo grande o pedir algo importante."]];
const NUM1={1:["Abre tu propio camino; da el primer paso para hacer realidad una idea.","Hoy te toca liderar; no esperes, empieza."],
 2:["Actúa en equipo; hoy colaborar te da más que esforzarte a solas.","Mantén la calma y la diplomacia; hoy escuchar es tu mejor jugada."],
 3:["Exprésate; una charla, un escrito o un trabajo creativo le dan vida al día.","Día de alegría y de compartir; conecta con la gente."],
 4:["Pon cimientos, crea orden; hoy valen las tareas pequeñas pero sólidas.","Sé fiel a tu plan; hoy la disciplina trae tranquilidad."],
 5:["Ábrete al cambio; probar algo nuevo renueva tu energía.","Día de movimiento y libertad; rompe un poco la rutina, pero mantén el equilibrio."],
 6:["Ocúpate de tus seres queridos; un favor o un pequeño detalle en casa te da paz.","Día de responsabilidad y ternura; apoya a alguien."],
 7:["Mira hacia dentro, investiga, piensa; las respuestas se esconden en el silencio.","Hoy te hace bien un rato a solas; no te apresures, profundiza."],
 8:["Mantente firme; aclara tus decisiones de trabajo y de dinero.","Día de obtener resultados; negocia y pide lo que te corresponde."],
 9:["Día de cierre; termina lo que tiene que terminar y haz espacio.","Suelta y perdona; deja sitio para una página nueva."],
 11:["Hoy tu intuición es fuerte; escucha tu voz interior.","Día de inspiración; anota una idea y luego hazla crecer."],
 22:["Da un paso firme hacia un plan a largo plazo.","Pon hoy los cimientos de una gran meta."],
 33:["Comparte lo que sabes; guiar a alguien también te hace bien a ti.","Enseña con ternura; lo que das hoy vuelve."]};
const KRT={gen:["La estrella del día te apoya: las cosas fluyen y las puertas se abren con facilidad. Puedes poner hoy un paso importante.","Día de apoyo: la ayuda llega de donde no la esperas. Es buen momento para pedir un favor o poner algo en marcha."],
 same:["La estrella del día habla tu mismo idioma: un día cómodo y familiar. Avanza a tu propio ritmo.","Un día en armonía: cuando no fuerzas y actúas tal como eres, las cosas encajan."],
 drain:["Hoy te toca dar: ayudar y poner esfuerzo pasan al frente. No olvides cuidar también tu propia energía.","Día de servicio y esfuerzo: mientras apoyas a los demás, conoce tus límites; si hay cansancio, descansa."],
 ctrlByMe:["Hoy el control es tuyo: puedes dirigir las cosas, aunque exige mucho esfuerzo. Usa tu fuerza con medida.","Tu margen de influencia es amplio, pero el día cansa. Elige tus prioridades y no cargues con todo a solas."],
 ctrlMe:["La estrella del día te exige un poco: hoy es sensato dar un paso atrás. Aplaza los asuntos grandes.","Un día en que puedes sentir presión. Ve con cuidado, no entres en discusiones y no te agotes."]};
const TGT=[["Hoy apóyate en tus propios pies; las decisiones independientes y la solidaridad con tus iguales te hacen bien.","Día de confiar en ti; solo no dejes crecer la terquedad ni la rivalidad."],
 ["Día de compartir y de competir; ten cuidado con el dinero y los derechos, y no prestes dinero.","Tu energía social está alta, pero protege tu bolsillo; en los asuntos compartidos, pide claridad."],
 ["Día de disfrutar y de crear; la comida, las aficiones y expresarte con libertad te sientan bien.","Tu creatividad fluye; actuar como te sale hoy trae suerte."],
 ["Tus ideas brillan y tus palabras cortan; no discutas con la autoridad.","Día de innovación; prueba un camino distinto sin forzar las reglas."],
 ["Día de oportunidades y movimiento; ábrete a ganancias y contactos inesperados.","Bueno para el comercio y los contactos; lo que llega rápido puede irse rápido."],
 ["Día de esfuerzo constante y de presupuesto; quien tiene paciencia gana.","Día de recibir el fruto de tu esfuerzo; da pasos planificados y firmes."],
 ["Día de presión y desafío; ten valor, pero no te exijas demasiado.","Puede que tengas que enfrentar una situación difícil; conoce tu límite y no agrandes el conflicto."],
 ["Día de orden y prestigio; bueno para trámites oficiales y responsabilidades.","Actuar según las reglas y con honestidad hoy te gana respeto."],
 ["Día de intuición y de mirar hacia dentro; bueno para investigar y trabajar a solas.","Escucha tu voz interior; apartarte un poco del bullicio te sienta bien."],
 ["Día de apoyo y aprendizaje; bueno para pedir consejo y descansar.","No dudes en pedir ayuda; hoy el apoyo llega con facilidad."]];
const VARA=[["Día del Sol: bueno para hacerte ver, liderar y resolver trámites oficiales.","Día del Sol: pasan al frente la confianza en ti y la responsabilidad."],
 ["Día de la Luna: pasan al frente las emociones, la familia y el hogar.","Día de la Luna: bueno para descansar y para las relaciones cercanas."],
 ["Día de Marte: valor, deporte y terminar tareas; no te apresures.","Día de Marte: la energía está alta; úsala en el trabajo, no en discusiones."],
 ["Día de Mercurio: bueno para escribir mensajes, hacer compras y aprender.","Día de Mercurio: la comunicación y las tareas pequeñas fluyen."],
 ["Día de Júpiter: bueno para aprender, pedir consejo y hacer el bien.","Día de Júpiter: bueno para las buenas obras y para crecer."],
 ["Día de Venus: pasan al frente el amor, la belleza y el disfrute.","Día de Venus: bueno para el arte, los encuentros y darte un capricho."],
 ["Día de Saturno: día de disciplina, tareas pesadas y paciencia.","Día de Saturno: termina tus responsabilidades; no te apresures."]];
/* daily topic summaries: [topic][level 0–4] → extra wordings (the main text is in TLVL) */
const TLD={
 ask:[["En el amor el ambiente está algo tenso; las susceptibilidades surgen con facilidad. Aplaza las conversaciones importantes; basta con un gesto cálido.","Hoy tus emociones son frágiles. No agrandes las discusiones; la paciencia y la amabilidad cuidan tu relación."],
  ["Día delicado en el amor; mantén bajas tus expectativas. Escuchar te da más que hablar.","Puede haber pequeños roces en la comunicación. Aclara enseguida cualquier malentendido y deja el resto al tiempo.","Tu corazón puede notar algo de cansancio. Trátate con suavidad, a ti y a la otra persona.","En el amor hay un aire de prudencia. En lugar de grandes pasos, alimenta el vínculo con pequeños detalles."],
  ["Día tranquilo en el amor; todo sigue su curso habitual. Basta con planear en pareja un pequeño placer.","En la relación hay un ambiente equilibrado. Lo que compartes cada día fortalece el vínculo.","Día tranquilo en el amor. Un pequeño momento dedicado a quien quieres embellece el día.","Un día de equilibrio emocional. No hay grandes olas ni obstáculos; basta con un mensaje sincero."],
  ["En el amor hay un ambiente cálido; acercarse resulta fácil. Buen día para una cita o una palabra bonita.","Tus sentimientos encuentran respuesta. No dudes en mostrar tu cariño.","Tu encanto crece; en los ambientes sociales la gente se fija en ti. Di que sí a una invitación.","A la relación llega una energía dulce. Una pequeña sorpresa se recuerda durante mucho tiempo."],
  ["Un día luminoso para el amor: el mejor momento para dar el primer paso, confesar algo o tener una conversación importante.","Tu encanto está en su punto más alto. Aprovecha la ocasión sin dejarla para después."]],
 is:[["Día difícil en el trabajo; prepárate para retrasos y roces. Aplaza las decisiones clave.","El ambiente de trabajo está tenso. Céntrate en proteger lo que tienes y deja los movimientos nuevos para más adelante."],
  ["En el trabajo avanza con prudencia; revisa dos veces los detalles.","Escribe con claridad en tus mensajes; piensa antes de comprometerte.","El ritmo de trabajo es algo lento. Sigue con tu rutina y deja las grandes decisiones para un día con más apoyo.","Puede haber pequeños contratiempos. Añade a tu plan un paso de reserva."],
  ["En el trabajo hay un ritmo normal; es buen momento para terminar las tareas de rutina.","Un día de trabajo equilibrado. Simplifica tu lista y termina una tarea del todo.","Día tranquilo en el trabajo. Cerrar un asunto pendiente sienta bien.","No hay grandes olas; hoy basta con trabajar con orden."],
  ["Día productivo en el trabajo; bueno para una presentación, una oferta o una tarea importante.","Tu esfuerzo se nota. Hazte ver y di lo que piensas.","El trabajo avanza rápido. Hay una buena ocasión para dar un paso al frente.","Un día con apoyo para entrevistas y acuerdos de trabajo."],
  ["Día con mucho apoyo en el trabajo: el mejor momento para un nuevo comienzo, una oferta o una presentación.","Un día luminoso para tu carrera. Da un paso valiente."]],
 para:[["Día de prudencia con el dinero; no cedas a los gastos impulsivos ni prestes dinero.","Hoy tu bolsillo está sensible. Aplaza las compras grandes y protege tu efectivo."],
  ["Ten cuidado con el dinero; los gastos pequeños pueden ir sumando.","Revisa tu presupuesto y cancela una suscripción que no necesites.","Ten paciencia con el dinero; las decisiones apresuradas pueden salirte caras.","Hoy es más sensato ahorrar que gastar."],
  ["Día equilibrado con el dinero; bueno para revisar ingresos y gastos.","Día tranquilo con el dinero. Hasta un ahorro pequeño sienta bien.","Un día normal para el dinero. Revisa facturas y cobros.","No hay una gran oportunidad ni un apuro; mantén tu orden."],
  ["Día con apoyo para el dinero; bueno para cobrar y negociar.","Las puertas de la ganancia están entreabiertas. Una oferta o un contacto de trabajo pueden aportarte valor.","La suerte te acompaña en los asuntos de dinero. No dudes en pedir lo que te corresponde.","Un día propicio para compras y acuerdos."],
  ["Día con mucho apoyo para el dinero: el mejor momento para un acuerdo importante o una oportunidad de ganancia.","Día de abundancia. Aprovecha la ocasión, pero con medida."]],
 sag:[["Tu energía está baja; hoy no dejes el descanso para después. Acuéstate temprano.","Puede que notes cansancio. Baja el ritmo y bebe mucha agua."],
  ["Tu energía está algo baja; simplifica una agenda apretada.","Tu cuerpo pide descanso. Una pausa corta y acostarte temprano te sentarán bien.","La tensión puede reflejarse en tu cuerpo. Una respiración profunda y un paseo corto te equilibran.","No te fuerces; hoy basta con moverte poco pero con regularidad."],
  ["Tu energía está en un nivel normal; basta con mantener tu rutina.","Un día equilibrado. Basta con cuidar tu sueño y tus comidas.","Tu cuerpo está en calma. Un paseo corto también renueva el ánimo.","Un día de energía normal. No olvides beber agua y hacer pausas."],
  ["Tu energía está alta; buen día para el deporte y el movimiento.","Tu vitalidad está en su sitio. Es buen momento para empezar un hábito saludable.","Tu cuerpo pide movimiento. Sal y camina un poco.","Un día de energía fuerte; solo no te pases."],
  ["Tu energía está en su punto más alto: el mejor día para un deporte o un hábito nuevo.","Hoy hay vitalidad y fuerza de sobra. Usa esta energía en algo que le siente bien a tu cuerpo."]]};
const BRIEF={mood:[["Hoy es un día un poco pesado; ve con cuidado y sin prisa.","Hoy ve despacio y cuídate.","Hoy haz menos y date un poco de espacio.","Hoy es un día de paciencia; las decisiones apresuradas pueden esperar.","Hoy ve con prudencia; bastan los pasos pequeños.","Hoy tu energía puede estar baja; no te exijas demasiado."],["Hoy es un día tranquilo y equilibrado.","Hoy es un día corriente, sin sorpresas.","Hoy todo está en su sitio; confía en tu propio ritmo.","Hoy es un día sencillo, con pocos altibajos.","Hoy el día sigue su curso habitual; las rutinas salen bien.","Hoy no es ni difícil ni fácil; basta con mantener el equilibrio."],["Hoy las cosas fluyen con facilidad.","Hoy tienes el viento a favor; aprovéchalo.","Hoy las puertas están abiertas; empieza algo que venías posponiendo.","Hoy tu energía está alta; ponla en algo concreto.","Hoy la suerte está de tu lado; no dejes pasar las oportunidades.","Hoy es un día luminoso; confía en ti."]],
 best:[t=>`Lo que más brilla hoy es ${art(t)}.`,t=>`El área más fuerte del día es ${art(t)}.`,t=>`Hoy te mueves con más soltura en ${art(t)}.`,t=>`Hoy hay más luz en ${art(t)}.`,t=>`Hoy el cielo te ayuda sobre todo en ${art(t)}.`],
 use:[x=>`Antes de que termine el día, ${x}.`,x=>`Cuando te nazca, ${x}.`,x=>`Mientras tengas la ocasión, ${x}.`,x=>`Busca un buen momento y ${x}.`],
 bestAct:{ask:["pasa tiempo con alguien que quieres y abre tu corazón","organiza una cita o di una palabra bonita","dale una pequeña sorpresa a alguien que quieres","reserva tiempo para una larga charla con alguien cercano"],is:["termina una tarea pendiente y di lo que piensas","prepara una oferta o una presentación y hazte ver","adelanta hoy una tarea difícil","cuéntale una idea tuya a la persona indicada"],para:["reclama lo que te deben y ordena tu presupuesto","negocia bien y aparta un pequeño ahorro","aparta una pequeña cantidad para una meta","pon al día tus facturas y tus cobros"],sag:["muévete, bebe agua y duerme bien","adopta un pequeño hábito que le siente bien a tu cuerpo","camina un rato al aire libre","ordena tu horario de sueño"]},
 worst:[t=>`Con ${art(t)}, hoy no te apresures.`,t=>`Con ${art(t)}, cuídate un poco más.`,t=>`Hoy ve un poco más despacio con ${art(t)}.`,t=>`${cap(art(t))} pide hoy un poco de atención.`,t=>`Hoy te conviene ir con cuidado en ${art(t)}.`],
 worstAct:{ask:["Deja pasar los pequeños resentimientos sin agrandarlos.","Elige palabras suaves.","Hoy, en lugar de un reproche, haz una pregunta.","Si algo te sienta mal, espera un poco y luego habla."],is:["No precipites firmas ni decisiones grandes.","Revisa dos veces los detalles.","Cierra primero lo que quedó a medias y luego pasa a lo nuevo.","Antes de enviar un mensaje, reléelo una vez más."],para:["Mantente lejos de los gastos impulsivos.","Aplaza los préstamos y las compras grandes.","Hoy, al comprar, cíñete a tu lista.","Si puedes dejar un pago grande para dentro de unos días, déjalo."],sag:["No dejes el descanso para después.","No te agotes; acuéstate temprano esta noche.","Haz pausas cortas a lo largo del día.","Come menos pesado y bebe mucha agua."]},
 why:[f=>`La razón: ${f}.`,f=>`La señal que hay detrás: ${f}.`,f=>`Detrás de esto está ${f}.`,f=>`El apoyo viene de aquí: ${f}.`],
 whyN:[f=>`El motivo: ${f}.`,f=>`La señal que aprieta: ${f}.`,f=>`Lo que lo trae: ${f}.`],
 mild:[t=>`En ${art(t)} puede haber pequeños altibajos; nada de qué preocuparse.`,t=>`En ${art(t)} pueden surgir pequeños tropiezos, pero no se ve ningún problema grande.`,t=>`En ${art(t)} hay pequeñas olas; basta con mantener la calma.`],
 calm:["No hay ningún tema que te exija; vive el día a tu propio ritmo.","Hoy no se ve ningún área que te ponga a prueba."],
 flat:["Ningún área destaca; sigue con tu rutina a pequeños pasos.","Hoy hay un equilibrio tranquilo; haz tus tareas de siempre y es suficiente."]};
const UI={old:n=>`Influencias que siguen desde ayer (${n})`,bgNew:"Lo que cambió hoy",bgAll:"Dónde están los planetas"};
/* V0.7.1: Japanese daily — short direction and tip by the day's star (two wordings per star) */
const JPD={1:["Un día de Uno Agua Blanca es para dejarse llevar por la corriente: escucha, confía en tu intuición y avanza en silencio.","La estrella del agua está en el centro: hoy una charla profunda o una hora a solas actúan como medicina."],
 2:["Un día de Dos Tierra Negra es un día de esfuerzo: trabaja con paciencia y ocúpate de tu casa y de la gente cercana.","La estrella de la tierra está en el centro: hoy las tareas sencillas pero sólidas son las que perduran."],
 3:["Un día de Tres Madera Verde trae rapidez y ruido: da noticias, anuncia, da el primer paso.","Energía de árbol joven: ten valor para expresar una idea nueva, pero mide tus palabras."],
 4:["Un día de Cuatro Madera Verde es un día de relaciones y confianza: escribe, conecta, deja que las cosas maduren.","La estrella del viento está en el centro: los encuentros, los viajes y los acuerdos fluyen con facilidad."],
 5:["Un día de Cinco Tierra Amarilla es fuerte pero áspero: en lugar de grandes decisiones, recoge lo que ya tienes.","La tierra del centro lo agranda todo, lo bueno y lo difícil; mantén la calma y no precipites nada."],
 6:["Un día de Seis Metal Blanco es un día de responsabilidad y autoridad: toma tu trabajo en serio y habla con las personas mayores.","La estrella del cielo está en el centro: bueno para fijar metas, hacer planes y liderar."],
 7:["Un día de Siete Metal Rojo es un día de disfrute y conversación: una buena comida, una celebración, una palabra dulce.","La estrella del lago está en el centro: se habla de dinero y de placer; gasta con medida."],
 8:["Un día de Ocho Tierra Blanca es un día de cambio y relevo: cierra algo y haz sitio a lo nuevo.","La estrella de la montaña está en el centro: pasan al frente los ahorros, la familia y la herencia; reordénalos con paciencia."],
 9:["Un día de Nueve Fuego Púrpura es un día para hacerte ver: muéstrate, pero cuida tus palabras.","La estrella del fuego está en el centro: trae claridad e inspiración; mantén la calma ante separaciones y discusiones."]};
const JDIR={good:(d,s)=>`Dirección favorable del día: ${d} (${s}). Te sentará bien un paseo corto hacia allí, una visita o girar tu mesa hacia ese lado.`,
 bad:(ds)=>`Direcciones que conviene evitar hoy: ${ds}.`,none:"Hoy no hay una dirección favorable clara; quédate donde estás y pon tus asuntos en orden."};
/* V0.7.1: numerology — compound number of the day of the month (Cheiro tradition, softened) */
const DATEN={1:"El día 1 del mes lleva la vibración de los comienzos: fija tu intención.",2:"El día 2 del mes es un día de compañía: lo que se hace en conjunto resulta más fácil.",3:"El día 3 del mes es un día de alegría y expresión.",4:"El día 4 del mes es un día de orden: da pasos firmes.",5:"El día 5 del mes es un día de movimiento: que tu plan sea flexible.",6:"El día 6 del mes es un día de hogar y amor.",7:"El día 7 del mes es un día para pensar e investigar.",8:"El día 8 del mes es un día de esfuerzo y ganancia.",9:"El día 9 del mes es un día para completar: termina lo que quedó a medias.",
 10:"El día 10 del mes, número compuesto 10 (la Rueda de la Fortuna): las oportunidades giran; usa bien tu nombre y tu palabra.",11:"El día 11 del mes, número compuesto 11: hay asuntos que parecen una prueba; confía en tu intuición y mantén los ojos abiertos ante intenciones ocultas.",12:"El día 12 del mes, número compuesto 12: pueden pedirte sacrificios por los demás; da, pero marcando tu límite.",13:"El día 13 del mes, número compuesto 13 (transformación): el plan puede cambiar; soltar lo viejo deja sitio a lo nuevo.",14:"El día 14 del mes, número compuesto 14: un día movido, bueno para el comercio y para conectar con la gente; aléjate de los asuntos arriesgados.",15:"El día 15 del mes, número compuesto 15 (el mago): tu magnetismo y tu palabra tienen efecto; bueno para pedir ayuda.",
 16:"El día 16 del mes, número compuesto 16 (la torre): puede llegar un cambio inesperado; añade una alternativa a tu plan y aléjate de la soberbia.",17:"El día 17 del mes, número compuesto 17 (la estrella de los Magos): paz y amor; la fuerza para superar las dificultades.",18:"El día 18 del mes, número compuesto 18: lo material y lo espiritual chocan; ten cuidado con las apariencias engañosas.",19:"El día 19 del mes, número compuesto 19 (el Sol): una vibración luminosa que trae felicidad, éxito y honra.",20:"El día 20 del mes, número compuesto 20 (el despertar): un propósito o una llamada nueva; empieza lo que venías posponiendo.",
 21:"El día 21 del mes, número compuesto 21 (el mundo): avance y victoria al final de un largo esfuerzo.",22:"El día 22 del mes, número compuesto 22: separa el sueño de la realidad; no sigas a ciegas el juicio de los demás.",23:"El día 23 del mes, número compuesto 23 (la estrella del león): llegan ayuda y protección; en tus asuntos hay muchas posibilidades de éxito.",24:"El día 24 del mes, número compuesto 24: las puertas del amor y del apoyo están abiertas; los trabajos creativos dan fruto.",25:"El día 25 del mes, número compuesto 25: la fuerza que llega con la experiencia; observa y luego actúa.",
 26:"El día 26 del mes, número compuesto 26: cuidado en las sociedades; que el error de otra persona no te salpique.",27:"El día 27 del mes, número compuesto 27 (el cetro): la palabra y la autoridad son tuyas; recibes el fruto de tu trabajo creativo.",28:"El día 28 del mes, número compuesto 28: la promesa es grande, pero la confianza pide cuidado; lee dos veces antes de firmar.",29:"El día 29 del mes, número compuesto 29: hay incertidumbres; no hagas caso de chismes ni de celos.",30:"El día 30 del mes, número compuesto 30: la fuerza del pensamiento está alta; retírate un poco y decide con la cabeza.",31:"El día 31 del mes, número compuesto 31: ganas de estar a solas; convierte la soledad en descanso."};
/* third wording by personal day number (added to NUM1) */
const NUM1C={1:"Hoy decide por tu cuenta; confiar en ti es la mitad del primer paso.",2:"Hoy espera con paciencia; la persona y el momento adecuados llegarán por sí mismos.",3:"Hoy ríe, comparte, escribe; tu alegría es tu mejor invitación.",4:"Hoy haz tu lista y termínala en orden; el orden te tranquiliza.",5:"Hoy prueba una pequeña aventura: un camino nuevo, un sabor nuevo.",6:"Hoy dedica tiempo a tu hogar y a tus seres queridos; el amor que das vuelve.",7:"Hoy apártate del bullicio; leer y pensar te muestran el camino.",8:"Hoy habla claro sobre el dinero y el trabajo; no dudes en pedir lo que te corresponde.",9:"Hoy suelta y perdona; una puerta que se cierra deja sitio a otra nueva.",11:"Hoy tu intuición es muy fuerte; anota la primera idea que te venga.",22:"Hoy convierte en realidad una pequeña parte de un gran plan.",33:"Hoy enseña a alguien o bríndale tu apoyo; tu ternura sana."};
for(const k in NUM1C)if(NUM1[k])NUM1[k].push(NUM1C[k]);
return {MH,PHT,TARAT,NUM1,KRT,TGT,VARA,TLD,BRIEF,UI,JPD,JDIR,DATEN};
})();
if(typeof module!=="undefined")module.exports=CESIT_ES;
/* Yedi Gök — V0.9.2.1 textos nuevos (español): cumpleaños. BORRADOR, no congelado. Mismas claves que ek10_tr.js. Tuteo, español neutro. */
var EK10_ES={
 kutla:"Feliz cumpleaños",
 kutlaAd:ad=>`Feliz cumpleaños, ${ad}`,
 dilek:["Que tu nuevo año te traiga paz y alegría.","Que este año se cumpla lo que deseas de corazón.","Que este año tengas siempre cerca a la gente que quieres.","Date más tiempo este año; te lo mereces.","Que tu nuevo año venga lleno de salud y de buenas sorpresas.","Hoy es tu día; disfrútalo."],
 sahne:d=>`El escenario de este año: ${d}.`,
 davet:"La carta de tu nuevo año ya está lista.",
 harita:"La carta de tu nuevo año",
 gunun:"La lectura de hoy",
 paylas:"Compartir la tarjeta de cumpleaños",
 donusGecti:t=>`El Sol volvió al lugar donde estaba cuando naciste: ${t}. La carta de tu nuevo año es la carta de ese momento.`,
 donusGelecek:t=>`El Sol vuelve al lugar donde estaba cuando naciste: ${t}. La carta de tu nuevo año es la carta de ese momento.`,
 yer:"Calculada para tu lugar de nacimiento.",
 yukBas:"Ascendente del año",
 YUK:["Este año te muestras más valiente; eres quien da el primer paso.","Este año destaca tu lado tranquilo y confiable; no tienes prisa.","Este año hay curiosidad y conversación; llegan personas e ideas nuevas.","Este año tu hogar y tu gente van primero; tus emociones se notan.","Este año tu luz brilla; no tengas reparo en mostrarte.","Este año es para poner orden; cuidas los detalles y tu salud.","Este año buscas armonía; destacan las relaciones y lo bello.","Este año vas más a fondo; hablas menos y sientes más.","Este año se amplía tu horizonte; te llaman los viajes y el aprendizaje.","Este año hay determinación; lo que construyas va a durar.","Este año eliges lo diferente; importan las amistades y las ideas nuevas.","Este año tu intuición es fuerte; date tiempo para soñar y descansar."],
 ayBas:"Signo lunar",
 AY:["Tus emociones son rápidas y vivas; dices enseguida lo que sientes.","Tus emociones están en calma; encuentras paz en los pequeños placeres.","Tu mente está activa; hablar y escribir te ayudan a relajarte.","Tus emociones están ligadas al hogar; tu fuerza viene de casa y de la familia.","Tu corazón es cálido; sentir cariño te hace mucho bien.","El orden te calma; terminar tareas pequeñas te hace bien.","Buscas el equilibrio en tus relaciones; no quieres estar a solas.","Tus emociones son profundas; crece el lazo con las pocas personas en quienes confías.","Hay esperanza en ti; los lugares y las ideas nuevas te levantan el ánimo.","Guardas tus emociones; te alegra ver que tu esfuerzo da frutos.","Necesitas sentirte libre; tus amistades te hacen bien.","Tu corazón es suave; la música, el arte y el descanso te nutren."],
 temaBas:"Tres temas del año",
 tema:[d=>`Escenario: ${d}. Aquí pasa la mayor parte de tu año.`,d=>`Suerte: ${d}. Aquí las puertas se abren con más facilidad.`,d=>`Esfuerzo: ${d}. Aquí hace falta paciencia, y termina bien.`],
 temaKisa:["Escenario","Suerte","Esfuerzo"],
 saatsiz:"Tu hora de nacimiento no está guardada, así que no se calcularon el ascendente ni los temas.",
 numBas:"Numerología",
 numYil:(n,t)=>`Tu nuevo año personal es el ${n}: ${t}`,
 kisiselYil:"Tu año personal empieza en tu cumpleaños y dura hasta el siguiente.",
 resimTema:"Temas de tu nuevo año",
 yaklas:n=>n===7?"Falta una semana para tu cumpleaños":n===1?"Mañana es tu cumpleaños":`Faltan ${n} días para tu cumpleaños`,
 yaklasNot:"Esa mañana, la carta de tu nuevo año estará aquí.",
 ayarYaklas:"Avisarme en el inicio cuando se acerque mi cumpleaños",
 ayarYaklasNot:"Siete días antes de tu cumpleaños aparece una nota breve en el inicio. Tu teléfono no recibe notificaciones.",
 yakin:ad=>`Hoy es el cumpleaños de ${ad}`,
 yakinDilek:["Que su nuevo año le traiga paz y alegría.","Que este año se cumpla lo que desea de corazón.","Que este año tenga cerca a la gente que quiere.","Que su nuevo año venga lleno de salud y de buenas sorpresas."],
 yakinUyum:"Entre ustedes:",
 yakinMesaj:(ad,dilek)=>`¡Feliz cumpleaños, ${ad}! ${dilek}`,
 paylasKisa:"Compartir",
 kopyalandi:"Mensaje copiado; puedes pegarlo donde quieras.",
 yilDegisir:(tarih,a,b)=>`Tu año personal cambia en tu cumpleaños: antes del ${tarih}, el ${a}; desde entonces, el ${b}.`
};
if(typeof module!=="undefined")module.exports=EK10_ES;
/* Yedi Gök — V0.9.3 textos nuevos (español): coherencia de las lecturas. BORRADOR, no congelado. Mismas claves que ek11_tr.js. */
var EK11_ES={
 karsi:(s,t)=>`En la lectura «${s}», en cambio: ${t}.`,
 enAz:{gun:t=>`Hoy, el tema que menos te exige: ${t}.`,hafta:t=>`Esta semana, el tema que menos te exige: ${t}.`,ay:t=>`Este mes, el tema que menos te exige: ${t}.`,yil:t=>`Este año, el tema que menos te exige: ${t}.`},
 enAzCok:{gun:t=>`Hoy, los temas que menos te exigen: ${t}.`,hafta:t=>`Esta semana, los temas que menos te exigen: ${t}.`,ay:t=>`Este mes, los temas que menos te exigen: ${t}.`,yil:t=>`Este año, los temas que menos te exigen: ${t}.`},
 ustCok:{gun:t=>`Hoy destacan por igual: ${t}.`,hafta:t=>`Esta semana destacan por igual: ${t}.`,ay:t=>`Este mes destacan por igual: ${t}.`,yil:t=>`Este año destacan por igual: ${t}.`},
 altCok:t=>`Piden un poco de cuidado: ${t}.`,
 /* V0.9.3.1 (taslak): sade günlük yorum, açılış, ana sayfa */
 neden:"¿Por qué?",ayrinti:"Las seis lecturas en detalle",dilEt:"Idioma",ornekDene:"Ver primero un ejemplo",
 gokNot:{b:"Nota del cielo de hoy",t:n=>`La Luna está ahora en la estación ${n}`,p:a=>`Su nombre significa: ${a}.`},
 yedek:{h:"Tu perfil está solo en este teléfono",p:"Para que no se pierda si cambias de teléfono o limpias el navegador, ¿quieres guardar una copia en un archivo? Incluirá tus datos de nacimiento.",e:"Guardar copia",k:"Ahora no"},
 /* V0.9.3.5 (taslak): günün gök olayı */
 gunOlay:{b:"Evento del cielo del día",tutulma:"Los eclipses se consideran puntos de inflexión: un tema se cierra y otro se abre. Su efecto dura más de un día, no hace falta decidir con prisa.",dolunay:"Con la luna llena las emociones crecen y algo que empezaste se acerca a su resultado.",yeniay:"La luna nueva se considera tiempo de comienzos. Basta una pequeña intención."},
 ve:" y ",
 hepsiNot:"Esta lectura combinada se compone de seis lecturas: signo lunar, occidental, védica, china, japonesa y numerología. El ascendente no entra en el cálculo.",
 dom:{persps_hepsi2:"Seis lecturas juntas, compara los días"},
 tqYardim:"Escribe una pregunta si quieres. Si lo dejas vacío, tus cartas se leen igual.",
 yasak:["más brilla","más luminosa","día luminoso","la suerte está de tu lado","tienes suerte","tu día"],
 /* V0.9.3.6: tarjeta pequeña tras una pausa larga (10 días o más); sin contar días ni reproches */
 donus:{b:"Mientras no estabas",h:a=>a?`Qué bueno verte otra vez, ${a}`:"Qué bueno verte otra vez",son:"Sigamos desde hoy."},
 guvence:["nada de qué preocuparse","ningún problema grande","nada serio"]
};
if(typeof module!=="undefined")module.exports=EK11_ES;
/* Yedi Gök (Siete cielos) — V0.7.6 extra texts, Spanish (V0.8.2). Same keys as ek2_tr.js; translated from the Turkish, «tú», gender-neutral.
   1) Tomorrow's «En resumen»: when tomorrow is selected, «En resumen» starts with «Mañana …».
   2) Midnight note: between 00:00 and 05:00 a short note beside the date and «Mostrar el día de ayer».
   3) A small, positive tip on ordinary days (score 3/5; nine per topic, never the same twice in a row). */
var EK2_ES={
 /* first sentence of «En resumen»: tomorrow forms of the «Hoy …» variants in cesit_es.js BRIEF.mood (same order) */
 yarinMood:[
  ["Mañana puede ser un día un poco pesado; ve con cuidado y sin prisa.","Mañana ve despacio y cuídate.","Mañana haz menos y date un poco de espacio.","Mañana es un día de paciencia; las decisiones apresuradas pueden esperar.","Mañana ve con prudencia; bastan los pasos pequeños.","Mañana tu energía puede estar baja; no te exijas demasiado."],
  ["Mañana será un día tranquilo y equilibrado.","Mañana será un día corriente, sin sorpresas.","Mañana todo estará en su sitio; confía en tu propio ritmo.","Mañana será un día sencillo, con pocos altibajos.","Mañana el día seguirá su curso habitual; las rutinas saldrán bien.","Mañana no será ni difícil ni fácil; basta con mantener el equilibrio."],
  ["Mañana las cosas fluirán con facilidad.","Mañana tendrás el viento a favor; aprovéchalo.","Mañana las puertas estarán abiertas; empieza algo que venías posponiendo.","Mañana tendrás la energía alta; ponla en algo concreto.","Mañana la suerte estará de tu lado; no dejes pasar las oportunidades.","Mañana será un día luminoso; confía en ti."]],
 /* tomorrow forms of the base sentences in lang_es.js BRIEF.mood.gun */
 yarinMoodBase:["Mañana puede ser un día algo exigente; ve despacio y con cuidado.","Mañana será un día equilibrado y tranquilo.","Mañana todo fluirá a tu favor."],
 /* gece.not: app.html gyNot passes toLocaleDateString(UI.LOC,{weekday,day,month}) → «para el jueves, 17 de diciembre» */
 /* in any other sentence «hoy» becomes «mañana» (letter-safe borders with \p{L}); «esta noche» → «mañana por la noche»,
    «esta tarde» → «mañana por la tarde», «el día de hoy» → «mañana», and «Antes de que termine el día, …» gets «Mañana,» in front */
 yarin:s=>String(s)
  .replace(/^Antes de que (termine|acabe) el día, /,(m,v)=>`Mañana, antes de que ${v} el día, `)
  .replace(/(^|[^\p{L}])el día de hoy(?!\p{L})/gu,(m0,_p,...a)=>_p+"mañana")
  .replace(/(^|[^\p{L}])([Ee])sta noche(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,e)=>e==="E"?"Mañana por la noche":"mañana por la noche")(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Ee])sta tarde(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,e)=>e==="E"?"Mañana por la tarde":"mañana por la tarde")(m0.slice(_p.length),...a))
  .replace(/(^|[^\p{L}])([Hh])oy(?!\p{L})/gu,(m0,_p,...a)=>_p+((m,h)=>h==="H"?"Mañana":"mañana")(m0.slice(_p.length),...a)),
 gece:{not:d=>`Ya pasó la medianoche; esta lectura es para ${/^(el|la) /i.test(String(d))?"":"el "}${String(d).charAt(0).toLocaleLowerCase("es")+String(d).slice(1)}.`,dun:"Mostrar el día de ayer"},
 olagan:{
  baslik:"Una pequeña sugerencia:",
  genel:["Pon una canción que te guste; los días tranquilos dejan sitio a las pequeñas alegrías.","Mándale un mensaje corto a una amistad; así se vuelve bonito un día sencillo.","Termina una tarea pequeña que venías posponiendo; al caer la tarde sentirás alivio.","Regálate diez minutos y prepárate un té.","Abre la ventana y respira un poco de aire fresco; los días sencillos también hacen bien.","Da las gracias por algo que va bien; en un día tranquilo es más fácil notarlo.","Sal a dar un paseo corto por la tarde; los pasos también ordenan los pensamientos.","Ordena un cajón; cuando fuera hay orden, por dentro todo se aligera.","No necesitas un gran día para probar algo nuevo; empieza por algo pequeño."],
  ask:["Dile algo bonito a alguien que quieres, sin ningún motivo.","Planeen juntos una velada sencilla: una cena, un paseo.","Los días tranquilos son buenos para conversar; pregunta cómo fue su día y escucha.","Miren juntos una foto antigua; los recuerdos compartidos dan calor al vínculo.","Cuídate también a ti; un corazón que se quiere lleva el amor con facilidad.","Una sorpresa no tiene por qué ser grande; basta con una nota o una flor.","Si no tienes pareja, ve a ver a una amistad querida; el calor puede llegar de cualquier parte.","Deja el teléfono a un lado un rato y dale toda tu atención a quien tienes cerca.","Envíale una canción a alguien que quieres; a veces la música habla donde no llegan las palabras."],
  is:["Termina la tarea más pequeña de tu lista; el impulso se contagia al resto.","Ofrece tu ayuda a alguien de tu equipo; los días tranquilos son buenos para cuidar las relaciones.","Dedica cinco minutos al plan de la semana; los días siguientes serán más ligeros.","Reserva un rato para aprender algo que te despierta curiosidad.","Despeja un poco tu bandeja de entrada; tu mente también se despejará.","Anota algo que esté saliendo bien; que los pequeños logros no se olviden.","Pon por escrito una de tus ideas; es el primer paso para que madure.","Camina unos minutos a mediodía; al volver pensarás con más claridad.","Escríbele dos líneas a alguien a quien olvidaste dar las gracias."],
  para:["Aparta una pequeña cantidad; así empieza el ahorro.","Revisa tus suscripciones; cancela las que no usas.","Anota en un papel los gastos de esta semana; solo verlos ya da tranquilidad.","Ve de compras con una lista; tu bolsillo y tú lo agradecerán.","Dale una salida a algo que ya no usas: véndelo o regálaselo a quien lo necesite.","Reúne tus facturas en un solo lugar; el orden trae calma.","Date un gusto pequeño pero con sentido; una alegría medida sienta bien.","Lee un artículo breve sobre un tema de dinero que te dé curiosidad.","Empieza un pequeño fondo de ahorro para una meta y ponle tú el nombre."],
  sag:["Bebe un vaso de agua de más; tu cuerpo te lo agradecerá.","Sal a caminar diez minutos y deja que tu respiración se abra.","Esta noche apaga la pantalla un poco antes; el sueño llegará más profundo.","Relaja los hombros varias veces y respira hondo.","Añade a tu comida un puñado de verduras o algo de fruta.","Muévete un poco al ritmo de una canción que te guste.","Si hay sol, vuelve la cara hacia él unos minutos.","Haz una pausa corta y mira a lo lejos; los ojos también quieren descansar.","Antes de dormir haz unos estiramientos; deja que tu cuerpo se afloje."]}
};
if(typeof module!=="undefined")module.exports=EK2_ES;
/* Yedi Gök — V0.8.5/V0.8.6, textos adicionales (español). Mismas claves que ek3_tr.js. */
var EK3_ES={
 dilNet:"Para abrir este idioma por primera vez necesitas internet una vez. Inténtalo de nuevo cuando tengas conexión; después también funcionará sin internet.",
 dilIner:"Descargando…",
 arsiv:(n,m)=>`Se resumieron ${n} lecturas más antiguas: tus cartas del día siguen en el calendario${m?`, y ${m===1?"tu nota se conserva":`tus ${m} notas se conservan`}`:""}.`
};
if(typeof module!=="undefined")module.exports=EK3_ES;
/* Yedi Gök — V0.8.7, textos extra (español): Tu Carta Estelar y Luz de noche. Mismas claves que ek4_tr.js. */
var EK4_ES=(function(){
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
return {
 gece:"Luz de noche",
 yk:{
  baslik:"Tu Carta Estelar",
  giris:"Una carta hecha con tu mapa natal. Los seis valores suman 36 para todos; solo cambia el reparto. Toca la carta para darle la vuelta: detrás se explica cada valor.",
  cevir:"Dar la vuelta a la carta",
  paylas:"Compartir la carta",
  once:"Guarda primero tu perfil para ver tu carta.",
  albumBas:"Cartas de amigos",
  albumAcik:"Cuando un amigo te envía el enlace de su perfil, su carta se guarda aquí. Toca una carta y las dos quedarán lado a lado.",
  albumBos:"Todavía no hay cartas de amigos. Si un amigo te envía su enlace con «Enviar el enlace del perfil» en la sección Compartir, su carta aparecerá aquí.",
  uyumBas:"Dos cartas lado a lado",
  kapat:"Cerrar",
  kartRol:"carta",
  kartEtiket:ad=>`Carta estelar: ${ad}`,
  adsiz:"Tu Carta Estelar",
  deg:{guc:"Fuerza",caz:"Encanto",zek:"Comunicación",sez:"Intuición",san:"Suerte",day:"Resistencia"},
  pl:{"Güneş":"el Sol","Ay":"la Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Uranüs":"Urano","Neptün":"Neptuno","Plüton":"Plutón"},
  plIle:q=>({"Venüs":"Venus","Jüpiter":"Júpiter","Mars":"Marte","Satürn":"Saturno"})[q]||q,
  aci:{kavusum:"en conjunción con",altmislik:"en sextil con",kare:"en cuadratura con",ucgen:"en trígono con",karsit:"en oposición a"},
  aciAd:{kavusum:"conjunción",altmislik:"sextil",kare:"cuadratura",ucgen:"trígono",karsit:"oposición"},
  loc:s=>((typeof LANG!=="undefined"&&LANG&&LANG.LOC)||LANG_ES.LOC)[s],
  sign:s=>((typeof LANG!=="undefined"&&LANG&&LANG.SIGNS)||LANG_ES.SIGNS)[s],
  tur:["Carta de fuego","Carta de tierra","Carta de aire","Carta de agua"],
  el:["fuego","tierra","aire","agua"],
  uc:["Sol","Luna","Ascendente"],
  nadir:"Rara",
  nadirImza:"Rasgo raro:",
  imzaBas:"Rasgo:",
  altSol:"Yedi Gök · Carta Estelar",
  toplam:n=>`total ${n}`,
  nedenBas:"Por qué estos valores",
  yukBas:"Rasgo del ascendente:",
  saatYok:"No se conoce la hora de nacimiento, así que la carta no tiene ascendente ni casas; los valores salen de los signos de los planetas y de los aspectos entre ellos.",
  neden:{
   dom:({P,L})=>`${cap(P)} ${L}, su propio signo`,
   exa:({P,L})=>`${cap(P)} ${L}, su exaltación`,
   det:({P,L})=>`${cap(P)} ${L}, su exilio: actúa por caminos indirectos, negociando`,
   fal:({P,L})=>`${cap(P)} ${L}, su caída: necesita tiempo para mostrarse`,
   kose:({P,h})=>`${cap(P)} en la casa ${h}, un ángulo de la carta`,
   ard:({P,h})=>`${cap(P)} en la casa ${h}, en terreno firme`,
   dus:({P,h})=>`${cap(P)} en la casa ${h}, trabaja en segundo plano`,
   sev:({P,h})=>`${cap(P)} en la casa ${h}, la casa de su alegría`,
   aciI:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: recibe apoyo`,
   aciZ:({P,Q,ac})=>`${cap(P)} ${ac} ${Q}: se fortalece con esfuerzo`,
   cazimi:({P})=>`${cap(P)} en el corazón del Sol (cazimi)`,
   yanik:({P})=>`${cap(P)} muy cerca del Sol (combustión): le cede su luz al Sol`,
   dolu:()=>`La Luna está cerca de la llena: la intuición está abierta y se nota`,
   yeni:()=>`La Luna está cerca de la nueva: la intuición trabaja en silencio, por dentro`,
   retro:({P})=>`${cap(P)} en movimiento retrógrado: trabaja hacia dentro`,
   gorece:({P,L,yon})=>yon>0?`${cap(P)} ${L}; más a gusto que los demás planetas`:`${cap(P)} ${L}; con calma, en este mapa mandan otros planetas`,
   denge:({P,L})=>`${cap(P)} ${L}, en equilibrio`
  },
  imza:{
   yigin5:({S,n})=>`${n} planetas juntos en ${S}`,
   yigin:({S,n})=>`${n} planetas reunidos en ${S}`,
   cazimi:({P})=>`${cap(P)} en el corazón del Sol (cazimi)`,
   tamDolunay:()=>"Nacimiento en luna llena exacta",
   tamYeniay:()=>"Nacimiento en luna nueva exacta",
   dolunay:()=>"Nacimiento cerca de la luna llena",
   yeniay:()=>"Nacimiento cerca de la luna nueva",
   elementTek:({E,n})=>`${n} de los siete planetas en signos de ${E}`,
   buyukUcgen:({E})=>`Gran trígono (en signos de ${E})`,
   kendi:({P,S})=>`${cap(P)} en su propio signo (${S})`,
   yucelim:({P,S})=>`${cap(P)} en exaltación (${S})`,
   karsilikli:({A,B})=>`${cap(A)} y ${B}, cada uno en el signo del otro (recepción mutua)`,
   yukselende:({P})=>`${cap(P)} sobre el ascendente`,
   tepede:({P})=>`${cap(P)} en lo más alto del cielo (MC)`,
   element:({E,n})=>`Elemento más fuerte: ${E} (${n} planetas)`
  },
  yukImza:[
   "Tu energía entra antes que tú; muchas veces eres quien da el primer paso.",
   "Transmites calma y confianza; a tu lado la gente baja el ritmo.",
   "Tu curiosidad se te nota en la cara; empezar una conversación te sale fácil.",
   "Dejas una primera impresión suave y protectora; la gente se abre contigo.",
   "Cuando entras en una sala, se nota; tu calidez llena el espacio.",
   "Das una impresión de cuidado y atención; ves el detalle antes que nadie.",
   "Tienes un aire elegante y conciliador; haces de puente entre las personas.",
   "Tu mirada es profunda y serena; hablas poco y entiendes mucho.",
   "Transmites apertura y alegría; sueles ser quien propone un camino nuevo.",
   "Das una imagen seria y de confianza; la responsabilidad acaba llegando a ti.",
   "Tienes un aire distinto y libre; la idea inesperada la dices tú.",
   "Dejas una primera impresión suave y soñadora; captas al instante lo que sienten los demás."
  ],
  uyum:{
   el:{ayni:"Sus Soles están en el mismo elemento: miran el mundo con ojos parecidos.",tamam:"Sus Soles están en elementos que se alimentan: uno pone en marcha al otro con facilidad.",farkli:"Sus Soles están en elementos distintos: se aportan una mirada nueva."},
   ay:{ayni:"Sus Lunas están en el mismo elemento: sus necesidades emocionales se parecen.",tamam:"Sus Lunas están en elementos compatibles: se tranquilizan con facilidad.",farkli:"Sus Lunas están en elementos distintos: poner los sentimientos en palabras les ayuda."},
   enler:(a,da,va,b,db,vb)=>`${a}: valor más fuerte, ${da} (${va}). ${b}: valor más fuerte, ${db} (${vb}).`,
   ortak:d=>`Los dos tienen alto el valor ${d}: ahí hablan el mismo idioma.`,
   tamam:"Sus valores más fuertes son distintos: se complementan.",
   vm:(a,b,ad,zor,ac)=>`Venus (${a}) ${ac} Marte (${b}): ${zor?"una atracción fuerte, con algo de roce":"una atracción fácil y natural"}.`
  },
  paylasBas:"CARTA ESTELAR",
  albumeEkle:"Solo añadir a las cartas de amigos",
  albumeEklendi:ad=>`${ad} se añadió a tus cartas de amigos; tu perfil sigue abierto.`
 }
};
})();
if(typeof module!=="undefined")module.exports=EK4_ES;
/* Yedi Gök — V0.8.9: textos del repaso visual (español). Congelados desde V0.9.0. Mismas claves que ek5_tr.js. */
var EK5_ES={
 daha:"Más",
 ayarlar:"Ajustes",
 ayarlarP:"Idioma, intereses, tamaño de letra y aspecto",
 ayarlaraGit:"Ajustes",
 bugun:"Hoy",
 puanEt:(n,k)=>`Puntuación del día ${n} de 5: ${k}`,
 bugunTum:"Todo el día de hoy",
 kartlarEt:"Un vistazo rápido a hoy",
 gunKart:"Carta del día",
 gunKartP:"Saca una carta; se mantiene todo el día",
 ay:"Luna",
 ayP:(loc,faz)=>`${faz} ${loc}`,
 olay:"Próximo en el cielo",
 masal:"El cuento de esta noche",
 hosP:"Escribe tus datos de nacimiento una vez y cada mañana te esperará tu propia lectura.",
 kar:{
  adim:(i,n)=>`Paso ${i} de ${n}`,
  ilerleme:"Progreso",
  dilSoru:"¿En qué idioma hablamos?",
  deger:[["Gratis","Sin videntes de pago, sin créditos, sin suscripción."],["Sin registro","No pide membresía ni correo."],["Sin internet","Después de la primera apertura funciona también sin internet."],["Cinco sistemas en uno","Astrología occidental, védica, china y japonesa, numerología, y además tarot."]],
  gizli:"Todo se calcula en este teléfono; tus datos no salen de aquí.",
  dogumSoru:"¿Cuándo y dónde naciste?",
  dogumP:"Tu carta se traza con estos datos. Solo el nombre y la fecha de nacimiento son obligatorios.",
  saatYok:"¿No sabes tu hora de nacimiento? Marca la casilla; todo funciona salvo el ascendente y las casas.",
  ilgiSoru:"¿Qué te interesa más?",
  ilgiP:"Tu primera lectura y la pantalla de inicio se abren con esto. Luego puedes cambiarlo en Ajustes.",
  ileri:"Siguiente",
  geri:"Atrás",
  ornek:"Ver primero un ejemplo",
  gec:"Ahora no",
  dilIndiriliyor:"Descargando el paquete de idioma…",
  dilHata:"El paquete de idioma no se descargó. Revisa tu conexión a internet e inténtalo de nuevo.",
  yeniden:"Intentar de nuevo"
 },
 durum:{
  hataB:"Esta sección no se pudo abrir",
  hataP:"Tus datos siguen ahí; no se borró nada. Casi siempre basta con recargar la página.",
  yenile:"Recargar la página"
 },
 tema:{
  baslik:"Probar un tema",
  aciklama:"Tres aspectos de prueba. Toca uno y todas las pantallas cambian al instante. La elección se guarda solo en este teléfono.",
  A:["Noche violeta","El violeta de hoy, más fino"],
  B:["Azul marino y oro","Los colores de la pantalla de apertura"],
  C:["Alba","El azul de mar antes del amanecer"]
 }
};
if(typeof module!=="undefined")module.exports=EK5_ES;
/* Yedi Gök — textos nuevos de V0.9.0 (español). Congelados con V0.9.1. Mismas claves que ek6_tr.js. */
var EK6_ES={
 konuT:"Tu lectura de hoy",
 yasal:{bag:"Privacidad y condiciones",ac:"Privacidad, condiciones de uso y contacto (se abre en otra pestaña)"},
 tasi:{
  baslik:"Yedi Gök tiene nueva dirección",
  metin:a=>`Yedi Gök ahora está en ${a}. Tus perfiles, lecturas y notas están en este teléfono y no pasan solos a la nueva dirección. Puedes llevarlos con un toque; nada se envía a un servidor.`,
  dugme:"Llevar mis datos",
  buyuk:"Tus datos no cabían en un enlace y se guardaron como archivo de traslado. En la nueva dirección, ve a Perfil → Copia de seguridad → Importar y elige este archivo.",
  git:a=>`Abrir ${a}`,
  hataB:"No se pudo abrir el traslado",
  hata:"No se pudieron leer los datos. Vuelve a tocar \"Llevar mis datos\" en la dirección anterior.",
  gelenB:"Tus datos llegaron",
  gelenP:(p,f)=>`Llegaron de la dirección anterior ${p} ${p===1?"perfil":"perfiles"}${f?` y ${f} ${f===1?"lectura":"lecturas"}`:""}. ¿Los agregamos a este teléfono?`,
  al:"Importar",
  vazgec:"Cancelar",
  tamam:"Aceptar",
  bitti:"Tus datos ya están. Yedi Gök se vuelve a abrir."
 }
};
/* Yedi Gök — V0.9.1 new texts (Spanish). Frozen with V0.9.1.1. Same keys as ek7_tr.js. */
var EK7_ES={
 renk:{baslik:"Tema de color",not:"Tu elección se guarda solo en este teléfono.",varsayilan:"predeterminado"}
};
if(typeof module!=="undefined")module.exports=EK7_ES;
/* Yedi Gök — V0.9.1.2 new texts (Spanish). Frozen in V0.9.1.3 (approved); the night greeting (22–05) is the evening one. Same keys as ek8_tr.js. Evening and night share "Buenas noches" (natural Spanish). */
var EK8_ES={
 selam:{sabah:"Buenos días",ogle:"Buenas tardes",aksam:"Buenas noches",gece:"Buenas noches"},
 selamAd:(s,ad)=>`${s}, ${ad}`,
 masal:{etiket:"Cuento para dormir en la pantalla de inicio",not:"Si está activado, el cuento de esta noche y la invitación de las noches especiales aparecen en la pantalla de inicio. Los cuentos siempre están en la Biblioteca."}
};
if(typeof module!=="undefined")module.exports=EK8_ES;
/* Yedi Gök — V0.9.1.3 new texts (Spanish). Not frozen yet: frozen after review. Same keys as ek9_tr.js. */
var EK9_ES={
 benim:"Soy yo",
 kaydedildi:ad=>`Perfil de ${ad} guardado.`
};
if(typeof module!=="undefined")module.exports=EK9_ES;
/* Yedi Gök (Siete cielos) — Spanish texts of the V0.7.5 "30-day release" additions (V0.8.2; V0.7.4 tone: «tú», short, warm, no false promises).
   Daily reading "what changed today", background influences, topic tips, first-launch question, settings, tarot journal, sky events.
   Same keys as ek_tr.js. Planet names that arrive as Turkish keys are rendered through PN. Every sentence to the reader is gender-neutral.
   Topic names arrive from lang_es TOPS («Amor», «Trabajo», «Dinero», «Salud»); art() adds the article. Houses: «tu casa 7». */
var EK_ES=(function(){
const TOPN={ask:"Amor",is:"Trabajo",para:"Dinero",sag:"Energía",genel:"El día"};
const PN={"Güneş":"el Sol","Ay":"la Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Uranüs":"Urano","Neptün":"Neptuno","Plüton":"Plutón"};
const pn=p=>PN[p]||p,cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("es")+s.slice(1)},low=s=>String(s).toLocaleLowerCase("es");
/* topic name with its article: «Amor» → «el amor»; unknown names → «el área de …» */
const ART={amor:"el amor",trabajo:"el trabajo",dinero:"el dinero",salud:"la salud",energía:"la energía",carrera:"la carrera",finanzas:"las finanzas",relaciones:"las relaciones",pareja:"la pareja"};
const art=t=>{const k=low(String(t).trim());if(ART[k])return ART[k];if(/^(el|la|los|las) /.test(k))return k;return `el área de ${cap(k)}`};
const dias=n=>n===1?"1 día":`${n} días`;
return {
 /* A1 · daily reading: first, what changed today */
 degisti:"¿Qué cambió hoy?",
 fark:(t,a,b)=>t==="genel"?(a===b?`Igual que ayer: ${b}/5.`:`Ayer ${a}/5, hoy ${b}/5.`):(a===b?`${TOPN[t]}: igual que ayer, ${b}/5.`:`${TOPN[t]}: ayer ${a}/5, hoy ${b}/5.`),
 ayGecti:(h,dom)=>`Hoy la Luna entró en tu casa ${h}: ${dom}.`,
 ayKaldi:(h,dom)=>`La Luna sigue en tu casa ${h}.`,
 acilar:"Aspecto de hoy",
 /* V0.7.5 (fix): if the chosen day is not today, the comparison follows it: for tomorrow «¿Qué cambia mañana?», «hoy X, mañana Y» (rel: chosen day − today) */
 degistiR:r=>r===0?"¿Qué cambió hoy?":r===1?"¿Qué cambia mañana?":r===-1?"¿Qué cambió ayer?":r>1?"¿Qué cambia ese día?":"¿Qué cambió ese día?",
 farkR:(t,a,b,r)=>{const x=r===0?"ayer":r===1?"hoy":r===-1?"anteayer":"el día anterior",y=r===0?"hoy":r===1?"mañana":r===-1?"ayer":"ese día",z=r===0?"ayer":r===1?"hoy":"el día anterior";
  return t==="genel"?(a===b?`Igual que ${z}: ${b}/5.`:`${cap(x)} ${a}/5, ${y} ${b}/5.`):(a===b?`${TOPN[t]}: igual que ${z}, ${b}/5.`:`${TOPN[t]}: ${x} ${a}/5, ${y} ${b}/5.`)},
 ayGectiR:(h,dom,r)=>r===0?`Hoy la Luna entró en tu casa ${h}: ${dom}.`:r===1?`Mañana la Luna entra en tu casa ${h}: ${dom}.`:r===-1?`Ayer la Luna entró en tu casa ${h}: ${dom}.`:r>1?`Ese día la Luna entra en tu casa ${h}: ${dom}.`:`Ese día la Luna entró en tu casa ${h}: ${dom}.`,
 acilarR:r=>r===0?"Aspecto de hoy":r===1?"Aspecto de mañana":r===-1?"Aspecto de ayer":"Aspecto de ese día",
 ayniSeviyeR:r=>r===0?"Al mismo nivel que ayer.":r===1?"Al mismo nivel que hoy.":"Al mismo nivel que el día anterior.",
 /* turns lang_es TX.bgChg («… pasó a la casa 5 …») into the present form for days ahead */
 gelecek:s=>String(s).replace(/ (ha pasado|pasó) a /," pasa a ").replace(/ (ha entrado|entró) en /," entra en ").replace(/ (se ha movido|se movió) a /," se mueve a "),
 gunun:"La influencia del día",
 /* A1 · long-lasting influences: shown in full once a week, folded on other days */
 arka:n=>`Trasfondo (${n})`,
 arkaTam:"Influencias duraderas",
 arkaNot:"Son influencias que duran semanas. Una vez por semana se explican aquí completas; los demás días quedan recogidas bajo «Trasfondo».",
 ayArka:"Influencias que duran todo el mes",
 ayArkaNot:"Estas líneas no cambian en todo el mes. Una vez al mes se explican aquí completas; los demás días quedan recogidas bajo «Trasfondo».",
 konumlar:"Dónde están los planetas",
 ayniSeviye:"Al mismo nivel que ayer.",
 surer:"Sigue el mismo ambiente",
 sakin:["Hoy no destaca ninguna influencia nueva en este tema; todo sigue su curso habitual.","Hoy no se ve ningún movimiento nuevo en esta área; sigue el orden de ayer.","No hay nada nuevo en el cielo que toque este tema; confía en tu propio ritmo.","Hoy el cielo guarda silencio sobre este tema; sigue el camino que conoces.","Hoy en esta área no hay ni empuje ni freno.","No hay ninguna influencia nueva; basta con el orden que dejó ayer.","Hoy no cae ninguna señal especial sobre este tema; es un día corriente.","Hoy el cielo te deja seguir a tu manera en este tema."],
 kisa:["difícil","algo difícil","normal","bueno","muy bueno"],
 /* V0.7.5 (fix): when the score isn't 3 we don't say "the sky is quiet"; if nothing changed since yesterday, the lasting reason is given */
 surenP:[(t,b)=>`${cap(art(t))} cuenta con un apoyo que se mantiene: ${b}.`,(t,b)=>`Hoy no hay nada nuevo, pero una influencia que continúa favorece ${art(t)}: ${b}.`,(t,b)=>`Una influencia que dura ya unos días apoya esta área: ${b}.`],
 surenN:[b=>`Una influencia que continúa aprieta un poco: ${b}.`,b=>`Hoy no hay ninguna dificultad nueva, pero se nota una influencia que continúa: ${b}.`,b=>`Una influencia que dura ya unos días frena un poco esta área: ${b}.`],
 surenBas:"Influencia que continúa",
 /* in the Moon-sign and ascendant perspectives aspects don't enter the score; don't show an aspect above and then say "nothing new" */
 aciPuansizS:"En esta área la puntuación es normal: el aspecto de arriba puede notarse, pero en esta perspectiva no cambia la puntuación.",
 aciPuansizW:"En esta perspectiva, la puntuación se calcula según la casa en la que están la Luna y los planetas; los aspectos no cuentan. Ahora mismo ninguna posición en las casas empuja ni frena esta área.",
 surGun:n=>n<=0?"Hoy es el último día de esta influencia.":n>=14?"Esta influencia dura más de dos semanas.":n===1?"Esta influencia dura un día más.":`Esta influencia dura ${n} días más.`,
 /* A1 · topic tips (so the same sentence doesn't come every day; the first is the V0.7.4 sentence) */
 tip:{
  ask:["Si quieres decir algo, espera un momento de calma; no te apresures.","Hoy un pequeño gesto de cariño dice más que las grandes palabras.","Dedica tiempo a escuchar a la otra persona; la cercanía suele empezar ahí.","Trátate bien a ti también; el amor empieza por ti.","Si quieres escribir un mensaje, escríbelo como te salga y deja el resto al tiempo.","Dile hoy a alguien que quieres, en una frase, por qué es importante para ti.","Deja de comparar; tu relación avanza a su propio ritmo.","Recordar juntos un momento compartido renueva la cercanía.","Si hay algún resentimiento, piensa primero en tu parte y luego habla.","Dejar el teléfono un rato y prestar toda tu atención a la otra persona sienta bien."],
  is:["Hoy terminar una sola tarea sienta mejor que empezar cinco.","No dudes en pedir ayuda; una pregunta a la persona adecuada acorta el camino.","Divide tu día en partes pequeñas; al terminar cada una, tómate un respiro.","Haz visible tu esfuerzo: comparte lo que hiciste en una nota breve.","Si tienes una conversación difícil, aclárate primero qué quieres.","Dedica la primera hora del día a la tarea más difícil; el resto se aligera.","No pases a algo nuevo sin cerrar lo que ya terminaste.","Antes de una reunión, prepara una nota de dos frases.","Responde los correos todos juntos a horas fijas.","Cuando te atasques, una pausa corta ayuda más que forzar durante horas."],
  para:["Esperar una noche antes de gastar puede ser un buen hábito.","Hasta un ahorro pequeño da tranquilidad; lo que importa es la constancia, no la cantidad.","Poner en orden una factura o un cobro pendiente puede ser lo mejor del día.","Si vas a negociar un precio, apunta tu cifra antes; así es más fácil mantener la calma.","Si tienes una decisión grande de dinero, háblala una vez más con alguien de confianza.","Basta con dedicar cinco minutos a revisar los gastos de esta semana.","Revisa alguna suscripción o algún pago automático que hayas olvidado.","Piensa una vez más en la diferencia entre lo que necesitas y lo que quieres.","Ponte una meta pequeña; cuando la alcances, celébralo.","Si prestaste algo o te deben algo, recuérdalo con amabilidad."],
  sag:["Un vaso de agua y un paseo corto ya marcan la diferencia.","Escucha a tu cuerpo; si hay cansancio, parar también es una tarea.","Aléjate de la pantalla varias veces, relaja los hombros y respira hondo.","Cuida tu sueño; la energía de mañana se reúne esta noche.","Si algo te pesa desde hace tiempo, no dejes para más tarde la consulta con tu médico.","Relaja los hombros y el cuello varias veces a lo largo del día.","No te saltes comidas; comer con regularidad equilibra tu energía.","Intenta pasar hoy unos minutos a la luz del día.","Deja la pantalla un poco antes de acostarte.","Elegir la escalera o caminar una parada es un paso pequeño pero bueno."]},
 /* A1 · lines that stay the same all month, and tip variants in the Eastern perspectives */
 ayBoyu:"El ambiente de este mes",
 /* D · first-launch question and settings */
 ilgi:{soru:"¿Qué es lo que más te interesa?",aciklama:"Así ordeno tu página de inicio y la primera lectura que se abre. Puedes cambiarlo cuando quieras en Ajustes, dentro de Perfil.",gec:"Saltar por ahora",
  secenek:[["ask","Amor","La lectura diaria se abre con el amor; la carta del día y la tirada de tarot pasan al frente."],["is","Trabajo y dinero","La lectura diaria se abre con el trabajo; la lectura y el informe pasan al frente."],["tarot","Tarot","La carta del día y la tirada de tarot van arriba del todo."],["gok","Me intriga el cielo","Los eventos del cielo y La rueda del día pasan al frente; se abre con la perspectiva occidental."],["dogu","Tradiciones orientales","Se abre con la perspectiva china; La rueda del día pasa al frente."]]},
 ayar:{yazi:"Tamaño de letra",kucult:"Letra más pequeña",buyut:"Letra más grande",cark:"Qué se muestra en La rueda del día",carkB:[["renk","El color del día"],["melek","Números angelicales"],["aytakvim","Calendario lunar"],["menzil","Mansión lunar"]],
  ana:"Recuadros de la página de inicio",anaB:[["gun","La rueda del día"],["rapor","Mi informe del cielo"],["tut","Eventos del cielo y eclipses"],["kut","Biblioteca"],["zaman","Nueva lectura"],["daily","Carta del día"],["tsoru","Tirada de tarot"],["paylas","Compartir"]],
  not:"Ocultar no borra ningún dato; al volver a marcar las casillas, las secciones vuelven tal como estaban. Estos ajustes se guardan solo en este teléfono."},
 /* C · sky events */
 gok:{
  baslik:"Eventos del cielo",
  giris:"Lo que pasará en el cielo en los próximos meses: planetas retrógrados, lunas llenas y lunas nuevas, equinoccios y solsticios, y eclipses. Junto a cada uno, la casa de tu carta en la que cae.",
  geri:p=>`${cap(pn(p))} retrógrado`,
  geriAra:(a,b)=>`${a} → ${b}`,
  geriNow:b=>`ahora retrógrado; retoma el movimiento directo el ${b}`,
  geriNe:{"Merkür":"Revisa dos veces mensajes, viajes y contratos; es buen momento para retomar un asunto antiguo.","Venüs":"Momento de sopesar el pasado en el amor y en el dinero; conviene esperar un poco antes de una compra grande o de lanzarte a una relación nueva.","Mars":"La energía se vuelve hacia dentro; en lugar de empezar una pelea o un proyecto nuevo, termina lo que quedó a medias."},
  dolunay:"Luna llena",yeniay:"Luna nueva",
  mevsim:{ilkbahar:"Equinoccio de primavera",yaz:"Solsticio de verano",sonbahar:"Equinoccio de otoño",kis:"Solsticio de invierno"},
  burcta:s=>`Luna ${s}`,
  evde:(h,t)=>`En tu carta, en tu casa ${h}: ${t}.`,
  evYok:"Para ver en qué casa de tu carta natal cae cada uno de estos eventos, primero introduce tus datos de nacimiento.",
  not:"Las fechas y horas siguen la hora local de tu teléfono y se calcularon con Astronomy Engine. El inicio y el final de un retrógrado son los días en que el planeta parece detenerse en el cielo; pueden variar en un día.",
  teaser:(n,d)=>d<=0?`hoy: ${n}`:d===1?`mañana: ${n}`:`${n}, dentro de ${d} días`,
  teaserNow:(n,d)=>d<=0?`${n}, retoma hoy el movimiento directo`:`${n}; retoma el movimiento directo dentro de ${dias(d)}`,
  ilk:{dolunay:"En la luna llena, el Sol y la Luna quedan en los dos extremos del cielo; la Luna te muestra toda su cara. Los antiguos veían esta noche como el momento en que algo madura y se hace visible. Mira esta noche algo que empezaste hace un mes, una tarea o un sentimiento: ¿adónde ha llegado?",
   yeniay:"En la luna nueva, la Luna se coloca en el mismo lugar que el Sol y deja de verse en el cielo. Es una noche de comienzo, callada y oscura. Los antiguos dejaban para esta noche las tareas nuevas, los deseos y las intenciones. Es una buena noche para escribir una pequeña intención en un papel.",
   geri:"Que un planeta «retrograde» no es real: cuando la Tierra lo adelanta en su camino, parece retroceder un tiempo en el cielo. La astrología ve estos periodos como un momento para mirar atrás en los temas de ese planeta, en lugar de lanzarse hacia delante."}},
 /* A4 · La rueda del día: the unchanging explanations sit under this after the first week */
 nasil:"¿Cómo se lee?",
 /* A3 · tarot */
 tarot:{
  /* E · tarot journal: notes, end-of-month summary, calendar of day cards */
  gunluk:{not:"Tu nota",notYer:"¿Qué te hizo pensar esta tirada, y qué pasó después? Déjate una nota breve.",notKaydet:"Guardar la nota",notOk:"Tu nota se guardó. También entra en la copia de seguridad del perfil.",notSil:"Borrar la nota",notIz:"✎",
   ozetAy:a=>`Tu resumen de ${a}`,ozet30:"Resumen de tus últimas 30 tiradas",
   sayi:n=>n===1?"En este periodo hiciste 1 tirada.":`En este periodo hiciste ${n} tiradas.`,enCok:l=>`Tus cartas más frecuentes: ${l}.`,kez:n=>n===1?"1 vez":`${n} veces`,
   oran:(m,r)=>`El ${m} % de tus cartas salieron de los Arcanos Mayores, y el ${r} %, invertidas.`,konu:k=>`Lo que más preguntaste fue sobre ${k}.`,
   KONU:{genel:"temas generales",ask:"el amor",is:"el trabajo",para:"el dinero"},
   sicak:{buyuk:"Que los Arcanos Mayores salgan tan a menudo sugiere que atraviesas una etapa en la que se mueven temas importantes de tu vida.",
    ters:"Que salgan tantas cartas invertidas puede hablar de una etapa en la que miras hacia dentro y notas algunos atascos; darse cuenta también es avanzar.",
    denge:"Tus cartas forman una mezcla equilibrada; tu vida parece fluir a su propio ritmo.",
    kapanis:"Gracias por este tiempo que te has dedicado. Las cartas solo son un espejo; el camino lo recorres tú."},
   takvim:"Calendario de cartas del día",takvimBos:"Este mes todavía no se ha sacado ninguna carta del día.",onceki:"← Mes anterior",sonraki:"Mes siguiente →",
   qrNot:"Este código QR también lleva tus notas de tarot; úsalo solo para pasarlas a tu propio dispositivo.",qrNotlu:n=>n===1?"También se pasó 1 nota de tarot.":`También se pasaron ${n} notas de tarot.`},
  /* when the day card comes up reversed (the first is the V0.7.4 sentence) */
  rev:["La carta salió invertida: tiene energía, pero trabada o vuelta hacia dentro. Hoy basta con darte cuenta, sin forzar.",
   "La carta salió invertida, y eso no es una mala noticia. Hoy esta energía trabaja más por dentro; no te apresures por fuera.",
   "Una carta invertida es como un freno: algo necesita un poco más de tiempo para madurar. Ten paciencia contigo.",
   "Que la carta salga invertida dice que en este tema hay un nudo. En lugar de tirar del nudo, basta con ver dónde está.",
   "La carta invertida puede frenarte un poco hoy. Ir más despacio no es perder; es una ocasión para ver dónde te atascas."],
  /* day-card theme (the V0.7.4 sentence is in tarot_es.js DAYT; these are extra options) */
  dayt:{kupa:["Hoy la voz del corazón suena un poco más alto: una charla o una palabra cálida pueden cambiar el día.",
     "Hoy las emociones pasan al frente. Un rato que le dediques a alguien vale más de lo que crees.",
     "Hoy es un día de relaciones: enviar un mensaje o dar las gracias suaviza el ambiente."],
   asa:["Hoy sientes ganas de moverte: es un buen día para dar el primer paso en algo que venías posponiendo.",
     "Hoy tu energía quiere salir hacia fuera. En lugar de quedarte en el mismo sitio, empieza algo, aunque sea pequeño.",
     "Hoy el valor y el deseo están en primer plano: convertir una idea en un intento puede resultar más fácil."],
   kilic:["Hoy tu mente está afilada: poner por escrito una pregunta que te ronda la cabeza ayuda a resolverla.",
     "Hoy importan las decisiones y las palabras. Hablar claro cansa menos que callar y esperar.",
     "Hoy los pensamientos van rápido. Para tener claro un tema, escucha primero tu propia opinión."],
   tilsim:["Hoy tienes los pies en la tierra: es un buen día para un pago, para poner orden o para algo que le siente bien a tu cuerpo.",
     "Hoy pasan al frente los asuntos concretos. Una tarea pequeña pero terminada alivia más que un gran plan.",
     "Hoy es un día para tu esfuerzo y tus recursos: ordenar lo que tienes te da confianza."],
   major:["Esta carta es de los Arcanos Mayores: un pequeño momento de hoy puede ser una parada importante en un largo camino.",
     "Las cartas de los Arcanos Mayores hablan de los grandes giros. No le restes importancia a algo que notes hoy.",
     "La carta de hoy vino de los Arcanos Mayores; bajo el día puede esconderse una lección más profunda."],
   court:["Es una carta de la corte: hoy la actitud de una persona, quizá la tuya, puede marcar el rumbo del día.",
     "Las cartas de la corte hablan de personas. Hoy cobra importancia con quién hablas y cómo lo haces.",
     "Esta carta representa a una persona: hoy puede llegarte apoyo o un mensaje de alguien, o esa persona puedes ser tú."]},
  /* V0.7.5: advice for a reversed card (picked by card number and date; for the Major Arcana it replaces the V0.7.4 "blocked energy" sentence,
     so none of these lines repeats that wording) */
  revAdv:{maj:["Cuando esta carta sale invertida, te pide que no te apresures. Hoy da un paso atrás y mira con cariño qué te hace ir más lento.",
     "Esta carta invertida puede ser una señal de descanso. En lugar de forzar, date un poco de espacio; la respuesta aparecerá por sí sola.",
     "Puede que algo aún no haya encontrado su sitio, y es muy natural. Hoy da un paso pequeño y deja el resto al tiempo.",
     "Que la carta salga invertida señala un momento para mirar hacia dentro. Regálate un rato de silencio y pregúntate qué sientes.",
     "Hoy no tienes que resolverlo todo. Darte cuenta de dónde te atascas ya es la mitad del camino.",
     "Hoy esta energía trabaja más por dentro que por fuera. Ten paciencia contigo y marca tú el ritmo."],
   kupa:["No reprimas lo que sientes; habla con sinceridad, contigo y con la otra persona.",
     "Si hay algo que te duele, míralo con ternura. Hoy tratarte bien es el paso más acertado.",
     "Contarle a alguien lo que sientes puede aliviarte. No tienes que cargar con todo a solas."],
   asa:["Reúne tu energía; lleva tus impulsos dispersos hacia una sola meta.",
     "Hoy no intentes llegar a todo a la vez. Elige una cosa y ponle el corazón.",
     "Si tus ganas han bajado un poco, descansar también es avanzar. La chispa volverá."],
   kilic:["Baja el ruido de tu mente; antes de dar un juicio definitivo, piénsalo una vez más.",
     "Escribe en un papel las preguntas que tienes en la cabeza. Al escribirlas, la mayoría parecen más pequeñas.",
     "Hoy elige una pregunta suave en vez de una palabra dura. Entender alivia más que tener razón."],
   tilsim:["Revisa tus pasos concretos y tu orden; no hagas crecer nada sin afianzar antes la base.",
     "Hoy te sentará bien poner un poco de orden. Mirar lo que tienes te da confianza.",
     "No descuides tu cuerpo ni tu esfuerzo. Avanzar despacio pero con firmeza es la clave de esta etapa."]},
  /* reversed card by topic (for each suit) */
  revKw:k=>`Aquí pide atención: ${k}.`,
  /* in a love spread, instead of advice that mentions work or money */
  askAdv:{maj:"Escucha la voz de tu corazón; en lugar de decidir con prisa, hazte una pregunta sincera.",kupa:"Di lo que sientes con calma; deja también espacio para que la otra persona se explique.",asa:"Muestra tu interés, pero sin presionar; el cariño crece a su propio ritmo.",kilic:"Habla claro sin herir; aclara los malentendidos antes de que crezcan.",tilsim:"Las atenciones pequeñas y constantes dan confianza a esta relación; no hacen falta grandes gestos."},
  askKw:"el lado afectivo de esta carta",
  /* health questions */
  saglik:"Las cartas no pueden responder «sí» o «no» a una pregunta de salud; quien mejor puede responderla es tu médico. Si algo te preocupa, no dejes la consulta para más tarde.",
  saglikBas:"Preguntas sobre salud",
  saglikIyi:(c,k)=>`Aun así, la carta tiene algo bonito que decirte: ${c} trae ${k}. Usa esta energía para cuidarte bien.`}
};
})();
if(typeof module!=="undefined")module.exports=EK_ES;
/* Yedi Gök (Siete cielos) — textos de «La rueda del día», español (V0.8). Mismas claves que gun_tr.js; tú, español neutro internacional.
   Claves extra para gun.js: LC (locale), PN (nombres de planetas por clave turca), DN/and (cifras en palabras).
   GEN: nombre simple del planeta («Sol», «Luna», «Marte»); ui_mod_es.js (hourOf/wdOf) añade «del / de la / de». */
var GUN_ES=(function(){
const V="︎";
const PN={"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno"};
const pn=p=>PN[p]||p;
/* «el Sol», «la Luna», «Marte» (acepta clave turca o nombre español) */
const A=p=>{const n=pn(p);return n==="Sol"?"el Sol":n==="Luna"?"la Luna":n};
const cap=s=>{s=String(s);return s.charAt(0).toLocaleUpperCase("es")+s.slice(1)};
/* elementos: «la Madera», «el Fuego», «la Tierra», «el Metal», «el Agua» */
const EA={"Madera":"la","Fuego":"el","Tierra":"la","Metal":"el","Agua":"el"};
const E=e=>EA[e]?`${EA[e]} ${e}`:e;
/* palos del tarot con artículo */
const SA={"Copas":"las","Espadas":"las","Bastos":"los","Oros":"los","Arcanos Mayores":"los"};
const S=s=>SA[s]?`${SA[s]} ${s}`:s;
/* animales chinos femeninos («Año de la Rata»); se aceptan también las claves turcas */
const AF={"Rata":1,"Serpiente":1,"Cabra":1,"Fare":1,"Yılan":1,"Keçi":1};
const pl=(n,a,b)=>`${n} ${n===1?a:b}`;
return {LC:"es",PN,
 title:"La rueda del día",
 sub:"Para qué es bueno hoy, horas de suerte, el color del día y el calendario lunar",
 PG:{"Güneş":"☉"+V,"Ay":"☽"+V,"Merkür":"☿"+V,"Venüs":"♀"+V,"Mars":"♂"+V,"Jüpiter":"♃"+V,"Satürn":"♄"+V},
 PC:{"Güneş":"#e8b04a","Ay":"#cfd6e6","Merkür":"#63b37c","Venüs":"#e994b4","Mars":"#d65a43","Jüpiter":"#8a7de0","Satürn":"#7a8098"},
 SG:["♈","♉","♊","♋","♌","♍","♎","♏","♐","♑","♒","♓"].map(s=>s+V),
 GEN:{"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno"},
 /* horas planetarias */
 HOUR:{"Güneş":"hacerte ver, hablar con tu jefe, presentarte",
  "Venüs":"amor, citas, compras, belleza y hacer las paces",
  "Merkür":"mensajes, llamadas, firmas, aprender y trayectos cortos",
  "Ay":"casa, familia, comida, sentimientos y todo lo que tenga que ver con la gente",
  "Satürn":"disciplina, terminar, limpiar y planes a largo plazo; pesada para empezar algo nuevo",
  "Jüpiter":"dinero, estudios, asuntos legales y grandes deseos; una de las horas con más suerte del día",
  "Mars":"deporte, valentía, reparaciones y cortar lo que sobra; cuidado con las discusiones"},
 DAY:{"Güneş":"Día del Sol: déjate ver, sé valiente, no escondas tu luz.",
  "Ay":"Día de la Luna: la casa, la familia y los sentimientos pasan al frente; confía en tu intuición.",
  "Mars":"Día de Marte: tu energía está alta y es fácil decidir y actuar; solo ten paciencia.",
  "Merkür":"Día de Mercurio: hablar, escribir, ponerse de acuerdo y aprender resulta más fácil.",
  "Jüpiter":"Día de Júpiter: piensa en grande; bueno para el dinero, los estudios y las oportunidades.",
  "Venüs":"Día de Venus: amor, belleza y placer; el día más dulce para hacer las paces.",
  "Satürn":"Día de Saturno: orden, responsabilidad y cierres; sin prisa, paso a paso."},
 lucky:"Hora de suerte",luckyNote:"Las horas de Júpiter son buenas para el dinero, los estudios y los grandes deseos; las de Venus, para el amor, las citas, las compras y la belleza.",mine:"Tu hora",now:"Ahora",
 mineWhy:(p,why)=>`${cap(A(p))} es tu planeta (${why}); sus horas te resultan más cercanas.`,
 whyAsc:s=>`tu ascendente es ${s}`,whySun:s=>`tu signo solar es ${s}`,
 hoursHead:"Horas de suerte",
 hoursNote:"Las horas planetarias empiezan al salir el sol; el día y la noche se dividen cada uno en doce partes iguales. El planeta del día rige la primera hora y luego el orden sigue así: Saturno, Júpiter, Marte, Sol, Venus, Mercurio, Luna. Las horas siguen el reloj de tu teléfono.",
 polar:"A esta latitud, hoy el Sol no sale o no se pone, así que las horas se repartieron por igual a partir de las 06:00 y las 18:00.",
 sunrise:"Salida del sol",sunset:"Puesta del sol",
 place:"Lugar",placeBirth:"tu lugar de nacimiento",placeChange:"Cambiar ciudad",placeHint:"Las horas se calculan a partir de la salida del sol. Elige la ciudad en la que estás; el dato se queda solo en este teléfono.",placeReset:"Volver a tu lugar de nacimiento",
 /* color del día */
 colorHead:"Color del día",
 WCOL:[{n:"rojo",h:"#d94a3d"},{n:"amarillo",h:"#e8c547"},{n:"rosa",h:"#e88fb3"},{n:"verde",h:"#4fa66a"},{n:"naranja",h:"#e8873a"},{n:"azul",h:"#5f9fd8"},{n:"morado",h:"#8e6cc2"}],
 wcolNote:"En la tradición tailandesa, cada día de la semana tiene su color; se cree que vestirlo ese día te hace bien.",
 ECOL:[{n:"verde",h:"#4fa66a"},{n:"rojo",h:"#d94a3d"},{n:"amarillo y tonos tierra",h:"#c9a24a"},{n:"blanco, gris y dorado",h:"#e9e4d8"},{n:"azul marino y negro",h:"#2f4f8f"}],
 ELN:["Madera","Fuego","Tierra","Metal","Agua"],
 ELD:["de la Madera","del Fuego","de la Tierra","del Metal","del Agua"],
 SUP:{same:(e)=>`El elemento chino de hoy también es ${E(e)}, tu propio elemento; la energía se siente familiar y fuerte.`,
  feed:(e,d)=>`El elemento de hoy es ${E(e)} y el tuyo, ${E(d)}; el día te nutre.`,
  drain:(e,d)=>`El elemento de hoy es ${E(e)}. Como persona de ${d}, eres quien da, y tu energía puede agotarse rápido. No te exijas de más.`,
  wealth:(e,d)=>`El elemento de hoy es ${E(e)}. Como persona de ${d}, eres quien lleva el timón del día. Pide esfuerzo, pero da frutos.`,
  press:(e,d)=>`El elemento de hoy es ${E(e)}, y para una persona de ${d} puede resultar un poco agobiante. Si notas tensión, trátate con suavidad.`},
 supCol:(c)=>`Tu color de apoyo: ${c}.`,
 supWhy:"En el BaZi chino, tu elemento viene del tallo celestial del día en que naciste. Este color suaviza tu relación con el elemento del día.",
 /* para qué es bueno hoy */
 fitHead:"¿Para qué es bueno hoy?",
 fitNote:"Las puntuaciones salen de la fase y el signo de la Luna, el planeta del día, los planetas retrógrados y tus propias puntuaciones diarias (occidental, védica, china, numerología), todo junto.",
 ACT:{ask:["♡"+V,"Amor y citas"],para:["¤","Dinero y compras"],is:["⚑"+V,"Entrevista de trabajo, solicitudes"],imza:["✎"+V,"Firmas y contratos"],yol:["➚"+V,"Viajes"],basla:["✧"+V,"Nuevos comienzos"],sac:["✂"+V,"Corte de pelo y belleza"],spor:["↯","Deporte y movimiento"],bitir:["✓"+V,"Limpieza, cierres, soltar"],yarat:["❋"+V,"Creatividad y aprendizaje"],dinlen:["☾"+V,"Descanso, tiempo para ti"]},
 LV:["","Mejor posponer","Flojo","Pasable","Bueno","Muy bueno"],
 bestH:(a,b,p)=>`la mejor hora: ${a}–${b} (${p})`,
 R:{wd:(p,w)=>`el planeta del día es ${A(p)} (${w})`,
  ms:(l)=>`la Luna está ${l}`,
  wax:"la Luna crece",wan:"la Luna mengua",nw:"tiempo de Luna nueva",fq:"Luna creciente, energía fresca para empezar",fl:"Luna llena",bal:"la Luna está a punto de oscurecerse; tiempo de cierres",
  retro:(p)=>`${A(p)} está retrógrado`,
  taraG:"la tara védica es favorable",taraB:"la tara védica es débil",chandra:"día de Chandrashtama (védico)",
  pers:(k,up)=>`tu puntuación personal ${k} es ${up?"alta":"baja"}`,
  PK:{ask:"de amor",is:"de trabajo",para:"de dinero",sag:"de energía",genel:"del día"},
  sacWax:"el pelo cortado con Luna creciente crece rápido (tradición popular)",sacWan:"el pelo cortado con Luna menguante crece despacio y sale más fuerte (tradición popular)"},
 top3:"Lo mejor para",top1:"lo mejor para",avoid:"Mejor posponer",
 /* calendario lunar */
 calHead:"Calendario lunar",
 calNote:"La fase y el signo de la Luna a mediodía de cada día. El punto de color es tu puntuación diaria general: verde es bueno, rojo es difícil. ☆ marca los días en que la Luna vuelve a tu signo de nacimiento, y ☿ los días en que Mercurio está retrógrado.",
 WDS:["Lu","Ma","Mi","Ju","Vi","Sá","Do"],
 prev:"Mes anterior",next:"Mes siguiente",
 ret:"La Luna está en tu signo de nacimiento: tus emociones se renuevan; un día para volver a ti.",
 merc:"Mercurio retrógrado: revisa dos veces las firmas, las compras y los viajes.",
 ecl:(k)=>`Eclipse ${k==="Güneş"||k==="Sol"?"solar":"lunar"}`,
 open:"Abrir la lectura de este día",
 dayLine:(ph,l,pc)=>`${ph}, la Luna ${l} (iluminada al ${pc} %).`,
 /* números angelicales */
 angHead:"Números angelicales",
 angNote:"En la creencia popular, ver el mismo número una y otra vez (en un reloj, una matrícula o un recibo) se toma como un mensaje. Escribe el número que ves.",
 angPh:"p. ej., 444 u 11:11",angBtn:"¿Qué dice?",angToday:"El número de hoy",
 angTodayWhy:(n)=>`Tu número del día personal es el ${n}; si hoy ves este número, el mensaje es para ti.`,
 angBad:"Escribe un número de hasta seis cifras (por ejemplo, 222, 1212 u 11:11).",
 D:["El cero habla del infinito y de la totalidad: un ciclo se cierra y se abre espacio para el siguiente.",
  "El uno es el número de los nuevos comienzos: tus pensamientos se hacen realidad rápido, así que céntrate en lo que quieres.",
  "El dos es el número del equilibrio y la colaboración: ten paciencia y confía; las cosas se están acomodando entre bastidores.",
  "El tres es el número de la expresión y la creatividad: déjate ver, habla, crea; tienes apoyo a tu lado.",
  "El cuatro es el número de las bases sólidas: tu esfuerzo está dando fruto; sigue trabajando con constancia.",
  "El cinco es el número del cambio: algo se está moviendo; sé flexible y ábrele la puerta a lo nuevo.",
  "El seis es el número del hogar, la familia y la ternura: vuelve a las personas que quieres y suelta un poco las preocupaciones por el dinero.",
  "El siete es el número de la voz interior y el aprendizaje: vas por buen camino; confía en tu intuición y en lo que has aprendido.",
  "El ocho es el número de la abundancia y la fuerza: el dinero y el esfuerzo se equilibran, y lo que das vuelve a ti.",
  "El nueve es el número de la culminación: un capítulo se cierra; suelta, perdona y haz sitio a lo nuevo."],
 TRIP:["000: Todo vuelve a ser posible. Estás al final de un ciclo; quédate en calma y aclara tu intención.",
  "111: Se ha abierto una puerta. Lo que tienes en mente ahora se está haciendo realidad rápido; céntrate en lo que deseas, no en tu miedo.",
  "222: Paciencia. La semilla está plantada y necesita tiempo para brotar; en tus relaciones, busca el punto de encuentro y sigue confiando.",
  "333: Tienes compañía. Tu creatividad y tu voz tienen fuerza; muestra y comparte lo que has ido dejando para después.",
  "444: Alguien te cuida. Tu base es sólida y estás en el lugar correcto; sigue trabajando con constancia.",
  "555: Se acerca un gran cambio. No te aferres a lo viejo; lo que llega te lleva a buen puerto.",
  "666: Busca el equilibrio. Que el exceso de preocupación o de trabajo no te desgaste; dirige tu atención al amor y a tu cuerpo.",
  "777: Suerte y sabiduría interior. Vas por buen camino; lo que has aprendido y tu intuición te sostienen.",
  "888: La abundancia fluye. Tu esfuerzo tiene recompensa; con el dinero y el poder, da con generosidad, pero con equilibrio.",
  "999: Un cierre. Un capítulo llega a su fin; da las gracias, suelta y prepárate para una página nueva."],
 SPEC:{"1111":"El 11:11 se conoce como la puerta de los deseos: tu mente y tu mundo están alineados. Pide un deseo y da el primer paso pequeño hacia él.",
  "1010":"El 10:10 es un número de ascenso: un nuevo comienzo y la totalidad van juntos; cree en ti y avanza.",
  "1212":"El 12:12 es un paso hacia la siguiente etapa: sal de tu zona de confort; tu apoyo está listo.",
  "1221":"El 12:21 es una hora espejo: lo que das vuelve a ti; tiempo de reciprocidad en tus relaciones.",
  "2222":"El 2222 es una fuerte llamada a confiar: tus relaciones y colaboraciones se asientan; suelta la duda.",
  "1234":"El 1234 es el número del paso a paso: avanzas en el orden correcto; no te saltes ningún peldaño.",
  "123":"El 123 es una secuencia: simplifica tu vida y haz las cosas de una en una.",
  "2121":"El 21:21 es una hora espejo: tus ganas de estar a solas y tus ganas de estar con otros se equilibran.",
  "1313":"El 13:13 es un número de transformación: un cambio que parece difícil en realidad te abre el camino.",
  "1414":"El 14:14 es un paso firme: pon orden y cumple tu palabra; se están poniendo los cimientos.",
  "1515":"El 15:15 habla de liberarte: un buen momento para romper un patrón que se ha vuelto costumbre.",
  "2020":"El 20:20 es visión clara: di abiertamente lo que sientes; tus relaciones se aclaran.",
  "0000":"El 00:00 es el punto cero: estás justo al comienzo de un ciclo nuevo."},
 seq:"Los números en secuencia hablan de orden y de avanzar paso a paso.",
 mix:(ds,r)=>`Las cifras que más destacan en este número: ${ds}. Juntas suman ${r}.`,
 mirror:"Una hora espejo: lo que pasa dentro de ti y lo que pasa fuera es lo mismo; el pensamiento que tienes en ese momento importa.",
 DN:["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"],and:" y ",
 /* álbum de cartas de 21 días */
 ALB:{title:"Tu álbum de cartas",tab:"Álbum de cartas",
  intro:"La carta que sacas cada día se guarda en tu álbum. Al completar 21 días, el álbum se cierra y resume lo que esta etapa te ha estado diciendo. El día que te saltes queda vacío.",
  prog:(n,s)=>`${n}/21 cartas · ${s===1?"1 día":`${s} días seguidos`}`,
  day:(i)=>`Día ${i} · `,
  draw:"Saca la carta de hoy",drawS:"Hoy",
  sumHead:"¿Qué dicen tus cartas hasta ahora?",
  doneHead:"¡Tu álbum está completo!",
  done:(n)=>`En 21 días reuniste ${pl(n,"carta","cartas")}. Esto es lo que ha marcado esta etapa:`,
  newSoon:"La carta que saques mañana empieza un álbum nuevo.",
  SUIT:{maj:"los grandes temas de tu vida",kupa:"los sentimientos y las relaciones",asa:"la acción, el trabajo y la pasión",kilic:"los pensamientos, las decisiones y las conversaciones",tilsim:"el dinero, el cuerpo y los asuntos prácticos"},
  SN:{maj:"Arcanos Mayores",kupa:"Copas",asa:"Bastos",kilic:"Espadas",tilsim:"Oros"},
  dom:(s,n,t)=>`Lo que más salió fueron ${S(s)} (${pl(n,"carta","cartas")}): el tema principal de esta etapa: ${t}.`,
  maj:(n)=>n>=7?`${n} Arcanos Mayores: estás atravesando una etapa importante. A veces los acontecimientos pueden parecerte más grandes que tú; sin prisa, paso a paso.`:n>=3?`${n} Arcanos Mayores: entre tus asuntos de cada día también está en marcha un gran tema.`:`Pocos Arcanos Mayores (${n}): esta etapa tiene más que ver con el ritmo de la vida diaria.`,
  rev:(p)=>p>=50?`El ${p} % de tus cartas salieron invertidas: una etapa más hacia dentro y más lenta; date tiempo y no te apresures.`:`El ${p} % de tus cartas están invertidas: tu energía fluye sobre todo hacia fuera.`,
  rep:(n,k)=>`«${n}» salió ${k} veces; detente un momento en este mensaje.`,
  old:"Tus álbumes anteriores",
  oldLine:(a,b,n,s)=>`${a} – ${b}: ${pl(n,"carta","cartas")}${s?`, sobre todo ${s}`:""}`,
  empty:"Tu álbum todavía está vacío. Cuando saques la carta de hoy, entrará la primera.",
  who:(n)=>`Álbum de ${n}. Cada perfil tiene su propio álbum, que se guarda solo en este dispositivo.`,
  guest:"Álbum de invitado. Guarda un perfil para empezar tu propio álbum."},
 /* tarjetas para compartir */
 SH:{title:"Tarjeta para compartir",story:"Historia 9:16",post:"Publicación 4:5",name:"Mostrar mi nombre",share:"Compartir",save:"Guardar imagen",close:"Cerrar",making:"Preparando tu tarjeta…",
  hint:"La tarjeta se dibuja en este dispositivo y no se sube a ninguna parte. Tu fecha, hora y lugar de nacimiento no aparecen en ella.",
  btn:"✧ Compartir como tarjeta",head:"Tarjetas para compartir",headP:"Imágenes listas para compartir, en tamaño historia o publicación.",
  colorL:"Color del día",hoursL:"Horas de suerte",topL:"Lo mejor para hoy",forN:(n)=>` · para ${n}`,
  tarotK:(d,n)=>`Carta del día · ${d}${n?` · ${n}`:""}`,rev:" (invertida)",
  kimlik:"Tu tarjeta de Yedi Gök",kimlikP:"Tus signos y tu firma en siete sistemas",kimlikK:"yo en los siete cielos",
  gun:"Energía del día",gunP:"Planeta del día, color, horas de suerte",tarot:"Carta del día",tarotP:"La carta de tarot de hoy",uyum:"✧ Tarjeta de compatibilidad",
  BIG:["Sol","Luna","Ascendente"],china:"Signo chino",
  R:{ved:"Luna védica",cin:"China",jap:"Nueve Estrellas Ki",num:"Camino de vida",tar:"Carta de nacimiento",mx:"Matriz del Destino"},
  year:(a)=>`Año ${AF[a]?"de la":"del"} ${a}`,center:(n,a)=>`centro ${n} · ${a}`,
  uyNote:"Calculado a partir de la astrología occidental, védica, china y japonesa, la numerología y los elementos, todo junto.",need:"Guarda primero tu perfil para crear esta tarjeta.",fail:"No se pudo dibujar la tarjeta: ",saved:"Imagen guardada."}
};
})();
if(typeof module!=="undefined")module.exports=GUN_ES;
/* Yedi Gök — V0.8.8 Página de fuentes (Biblioteca: «En qué se basa esta app»), español. Mismas claves que kaynak_tr.js. */
var KAYNAK_ES={
 raf:"Fuentes",
 rafAlt:"En qué se basan los cálculos y las lecturas",
 t:"En qué se basa esta app",
 k:"Motor de cálculo, zodiaco, sistema de casas, la tradición de cada mirada y dónde simplificamos.",
 bol:[
 {h:"Cálculo",p:[
  "Las posiciones de los planetas se calculan en tu teléfono con la biblioteca Astronomy Engine; no hace falta internet. Se compararon con Swiss Ephemeris en 1.000 nacimientos al azar (con ciudades polares, cambios de horario de verano y nacimientos a medianoche): la mayor diferencia en los planetas es menor de 20 segundos de arco, y menor de 8 segundos en el ascendente; nakshatras, pilares BaZi y Nueve Estrellas Ki coinciden por completo.",
  "La hora de nacimiento se pasa a hora universal con la zona horaria y el horario de verano de tu lugar de nacimiento en esa fecha (base de datos de zonas horarias IANA, con una tabla aparte para antes de 1970)."]},
 {h:"Zodiaco y casas",p:[
  "La astrología occidental usa el zodiaco tropical: Aries empieza en el equinoccio de primavera. La mirada védica usa el zodiaco sideral, ligado a las estrellas; la diferencia se calcula con la ayanamsa de Lahiri (hoy unos 24°).",
  "En la mirada occidental las casas se dividen con el sistema Placidus. Por encima de 66° de latitud Placidus puede quedar indefinido, así que allí se usa Porfirio. Las miradas Signo lunar y Signo ascendente usan casas de signo entero: cada signo completo es una casa.",
  "Si no se conoce la hora de nacimiento, no se calculan el ascendente ni las casas; entonces las casas se cuentan desde el signo solar y la lectura lo dice."]},
 {h:"Las miradas y sus tradiciones",p:[
  "Occidental: los significados de planetas, casas y aspectos se apoyan en el Tetrabiblos de Ptolomeo (siglo II), la Christian Astrology de William Lilly (1647) y la astrología occidental habitual desde Alan Leo hasta hoy. Los planetas exteriores (Urano, Neptuno, Plutón) vienen de la práctica moderna.",
  "Signo lunar: casas de signo entero contadas desde el signo de la Luna, un método usado desde la época helenística.",
  "Védica (Jyotish): el Brihat Parashara Hora Shastra de Parashara, Phaladeepika para los tránsitos contados desde la Luna, la secuencia de taras de la tradición Muhurta para la estrella del día y el dasha Vimshottari para los periodos. Rahu y Ketu son los nodos medios.",
  "China: BaZi (cuatro pilares); el año y el mes cambian en Lichun y en los términos solares, y el pilar de la hora usa la hora solar verdadera. Los diez dioses y las estrellas siguen las tablas de la tradición Ziping.",
  "Japonesa: Kigaku (Nueve Estrellas Ki); el año cambia en Risshun.",
  "Numerología: el método pitagórico; se conservan los números maestros 11 y 22. Los significados de los números compuestos para el día del mes coinciden con el Book of Numbers de Cheiro.",
  "Matriz del Destino: el método moderno de Natalia Ladini, con los 22 Arcanos Mayores en el orden de Marsella.",
  "La rueda del día: horas planetarias en orden caldeo, horas desiguales de la salida a la puesta del sol (como en la tabla de Lilly). Los colores tailandeses de los días y las costumbres populares se señalan como tales.",
  "Tarot: la baraja Rider–Waite–Smith (1909). Los relatos de la Biblioteca se recontaron a partir de Arato, Higino y el Marifetname de Erzurumlu İbrahim Hakkı (1757)."]},
 {h:"Dónde simplificamos",p:[
  "Las puntuaciones (de 1 a 5) son una ponderación propia de la app; ninguna tradición tiene una puntuación así. Sirven para leer de un vistazo lo que dicen las tradiciones.",
  "Los aspectos de los planetas rápidos cuentan el día en que son exactos; los planetas lentos usan un orbe estrecho y fijo. Los aspectos al nodo natal no entran en las puntuaciones de los temas.",
  "En los tránsitos védicos no se aplican el vedha (obstrucción) ni el ashtakavarga; solo se usan las casas contadas desde la Luna.",
  "Cada mirada se lee con su propia tradición; cuando las tradiciones no coinciden, la app no pone una por encima de otra."]}
 ],
 son:"Las herramientas de prueba con las que se verificó el cálculo no forman parte de la app; se ejecutan durante el desarrollo."
};
if(typeof module!=="undefined")module.exports=KAYNAK_ES;
/* Yedi Gök — Library texts (V0.8.2), Spanish. Same keys as kutuphane_tr.js.
   The zodiac stories retell Greek and Roman myths (as handed down by Aratus, the Catasterismi attributed to Eratosthenes, and Hyginus) in fresh Spanish written from the Turkish texts for this app; no published Spanish translation was used.
   Marifetname (Erzurumlu İbrahim Hakkı, 1757) and the Tefviz-name are in the public domain. The Turkish lines of the poem are kept exactly as they are; the Spanish lines are plain meanings written for this app, not a poetic translation.
   Eclipse tales and the lunar mansions are not repeated here: the Library reads them from tutulma_es.js (TUT_ES.STORIES, TUT_ES.MZ).
   Extra key (as in kutuphane_en.js / kutuphane_ru.js, not in kutuphane_tr.js): TEFVIZ.anlam = plain Spanish meanings of each stanza, the refrain and the closing lines; kutuphane.js tefvizFull() renders it.
   The reader is addressed with «tú», always in gender-neutral wording. */
var KUT_ES=(function(){const K={};
/* sign names arrive as Turkish keys (Kutuphane.SIGNS) */
const SG={"Koç":"Aries","Boğa":"Tauro","İkizler":"Géminis","Yengeç":"Cáncer","Aslan":"Leo","Başak":"Virgo","Terazi":"Libra","Akrep":"Escorpio","Yay":"Sagitario","Oğlak":"Capricornio","Kova":"Acuario","Balık":"Piscis"};
const sg=s=>SG[s]||s;
K.UI={
 title:"Biblioteca",
 tile:"Historias de los signos, cuentos del cielo y textos del Marifetname",
 intro:"Mirar las estrellas y contar historias es una de las cosas más antiguas que hacemos las personas. Aquí encontrarás las viejas historias que hay detrás de los signos, cuentos de eclipses y textos escogidos del Marifetname de Erzurumlu İbrahim Hakkı. Toca un título y se abrirá el texto completo.",
 shelf:{burc:"Historias de los signos",masal:"Cuentos del cielo",marif:"Marifetname"},
 shelfSub:{burc:"Viejas historias sobre cómo los doce signos llegaron al cielo",masal:"Cómo se han contado los eclipses en distintos lugares del mundo",marif:"De un libro escrito en 1757: los cielos, un poema de consuelo y las mansiones lunares (manāzil)"},
 read:"leído",
 mine:s=>`Tu signo: ${sg(s)} · lee su historia`,
 count:(n,t)=>`Has leído ${n} de ${t} textos.`,
 close:"Cerrar",
 gokHead:"Los siete cielos",
 gokMore:"La historia de nuestro nombre está en la Biblioteca",
 tefvizHead:"Un verso del Tefviz-name",
 tefvizSrc:"Erzurumlu İbrahim Hakkı, Marifetname (1757)",
 tefvizMore:"El poema completo está en la Biblioteca",
 menzilCols:{suits:"Propicio para",wait:"Mejor esperar para"},
 nameLine:"Su nombre viene de los siete cielos de la astronomía antigua."
};

/* ---- the twelve signs ---- */
K.BURC=[
{id:"k_koc",t:"Aries: el carnero del vellocino de oro",k:"Néfele, madre de las nubes, envía desde el cielo un carnero de vellón dorado para salvar a sus dos hijos.",m:[
"En la antigua Grecia, en Beocia, vivía un rey llamado Atamante. Su primera esposa, Néfele, le había dado dos hijos: un niño llamado Frixo y una niña llamada Hele. El nombre de Néfele significaba «nube» y, según el relato, ella misma era una ninfa de las nubes.",
"Más tarde, Atamante se casó con Ino. La madrastra tramó un plan para quitarse a los niños de en medio: mandó tostar en secreto las semillas que iban a sembrarse, y en los campos no brotó nada. Cuando llegó el hambre, el rey envió mensajeros a preguntar a los oráculos qué debía hacer. Ino engañó a los enviados y les hizo anunciar en la ciudad que la abundancia solo volvería si Frixo era sacrificado.",
"Justo entonces bajó del cielo un carnero de vellón dorado. Lo había enviado Néfele. El carnero subió a los dos niños a su lomo, alzó el vuelo y puso rumbo al este. Pasaron por encima de mares y montañas.",
"Cuando cruzaban el estrecho brazo de agua que separa Asia de Europa, Hele miró hacia abajo, sintió vértigo, se soltó de la mano de su hermano y cayó al mar. El antiguo nombre de ese estrecho es Helesponto, «el mar de Hele». Hoy lo llamamos los Dardanelos; en turco, el estrecho de Çanakkale.",
"Frixo siguió solo su camino y llegó a la Cólquide, en la orilla oriental del mar Negro. Allí el rey Eetes lo recibió como huésped. Frixo ofreció el carnero a Zeus y colgó el vellocino de oro en un árbol de un bosque sagrado. Años después, ese sería el vellocino de oro que Jasón y los argonautas saldrían a buscar en su largo viaje.",
"El carnero, por su parte, fue colocado en el cielo. Un antiguo relato explica incluso por qué la constelación de Aries es tan tenue: el carnero subió al cielo después de dejar en la tierra su vellón brillante.",
"La estrella más brillante de Aries se llama Hamal. El nombre viene del árabe y significa «carnero»; en los textos otomanos, el signo también se llama Hamel. En el calendario del zodíaco, el año empieza cuando el Sol entra en Aries, en el equinoccio de primavera. Ese día, en que la noche y el día duran lo mismo, coincide también con Nevruz, el año nuevo de primavera.",
"Si en una noche de invierno levantas la vista, puede que no distingas Aries con facilidad. Quizá esa sea su forma más bella: la huella silenciosa de un animal que dejó su luz a otros y siguió su camino.",
"Si naciste en Aries, la historia de tu signo cuenta que compartir tu luz también es una forma de valentía."]},
{id:"k_boga",t:"Tauro: el toro blanco que llevó a Europa",k:"Zeus se convierte en un toro manso y blanquísimo y lleva a la princesa fenicia Europa a la otra orilla del mar, hasta Creta.",m:[
"En la costa de Fenicia, en el palacio del rey Agénor, vivía una princesa llamada Europa. Una mañana bajó con sus amigas a un prado junto al mar a recoger flores.",
"En ese prado pastaban también los rebaños del rey. Entre ellos había un toro que nadie había visto antes: blanco como la nieve, con los cuernos finos como una luna creciente y la mirada serena. Se acercó despacio a las muchachas y se arrodilló entre la hierba.",
"Aquel toro era en realidad Zeus. Al principio Europa dudó; luego le acarició la cabeza y le adornó los cuernos con flores. El toro era tan manso que al final la joven se sentó sobre su lomo.",
"En ese momento el toro se levantó, caminó hasta la orilla y entró en el mar. Europa se agarró con una mano a uno de sus cuernos. El toro nadó sobre las olas hasta mar abierto, y la costa se perdió de vista.",
"El viaje terminó en Creta. Allí Europa empezó una vida nueva y fue la madre de Minos, el famoso rey de la isla. Sus hermanos habían salido a buscarla; uno de ellos, Cadmo, tras una larga búsqueda, fundó la ciudad de Tebas en Grecia. Según algunos autores antiguos, el nombre de las tierras a las que llegó, Europa, viene de ella.",
"Para que aquel día no se olvidara, Zeus puso la figura del toro en el cielo. En los dibujos antiguos de Tauro solo se ven la cabeza y las patas delanteras.",
"Sobre el hombro del Toro está uno de los cúmulos de estrellas más conocidos del cielo: las Pléyades, que en Anatolia se llaman Ülker. En las noches de invierno puedes ver a simple vista este grupo pequeño y brillante cuando sube por el este. Justo a su lado brilla la cara del Toro, con su ojo rojo, Aldebarán.",
"Los antiguos griegos veían en las Pléyades a las siete hijas de Atlas. A simple vista se suelen distinguir seis o siete estrellas. El nombre de Aldebarán significa en árabe «el que sigue», porque cada noche sale detrás de las Pléyades. En los textos otomanos, el signo de Tauro se llama Sevr.",
"La historia empieza con un viaje repentino, pero termina en una orilla nueva, con una vida nueva. El toro del cielo conserva todavía esa calma, como si acabara de salir del mar.",
"Para quienes nacen en Tauro, el signo habla de una vida nueva construida al final de un viaje inesperado: acostumbrarse a otra orilla lleva tiempo, pero también allí se echan raíces."]},
{id:"k_ikizler",t:"Géminis: dos hermanos inseparables",k:"El mortal Cástor y el inmortal Polideuces siguen siempre juntos: pasan un día en el cielo y otro bajo la tierra.",m:[
"Leda, reina de Esparta, tenía dos hijos que nunca se separaban. Cástor era un gran domador de caballos, y Polideuces, un maestro del pugilato. Iban juntos de caza, y juntos subieron a la nave Argo para ir en busca del vellocino de oro.",
"Pero había una diferencia entre ellos. Según el relato, el padre de Polideuces era Zeus, así que él era inmortal. El padre de Cástor, en cambio, era Tindáreo, un rey mortal.",
"Un día, los dos hermanos se enfrentaron a sus primos Idas y Linceo. Al final de la pelea, Cástor quedó gravemente herido y perdió la vida.",
"Polideuces lloró mucho tiempo junto a su hermano. Luego llamó a su padre, Zeus: sin su hermano, la inmortalidad no significaba nada para él. Le pidió que le devolviera a Cástor o que se lo llevara también a él.",
"Zeus le dio a elegir. Polideuces podía vivir solo entre los dioses o compartir su inmortalidad con su hermano. En ese caso, los dos pasarían un día en el cielo y otro bajo la tierra. Polideuces eligió lo segundo sin pensarlo.",
"Así que Zeus colocó a los dos hermanos uno junto al otro en el cielo. Las dos estrellas más brillantes de Géminis llevan todavía sus nombres: Cástor y Pólux. Pólux es el nombre latino de Polideuces.",
"Los dos hermanos también son recordados por su lealtad. Cuando raptaron a su hermana Helena siendo niña, fueron ellos quienes la encontraron y la llevaron de vuelta a casa. La estrella Cástor tiene, a su manera, su propia multitud: de lejos parece una sola luz, pero un buen telescopio muestra que son seis estrellas que giran unas alrededor de otras. En los textos otomanos, este signo se llama Cevzâ.",
"Los marineros de antaño consideraban a los Gemelos sus protectores. En las noches de tormenta, cuando aparecían luces en lo alto de los mástiles, decían que eran los dos hermanos saludando al barco. En Roma, en el Foro, la gran plaza de la ciudad, se alzaba un templo dedicado a ellos; tres de sus columnas siguen en pie hoy.",
"Si en una noche de invierno ves dos estrellas brillantes una junto a otra al nordeste de Orión, son Cástor y Pólux. Brillan de forma un poco distinta, pero siempre salen juntas y se ponen juntas.",
"Si naciste en Géminis, la historia de tu signo habla de un lazo entre hermanos: de no dejar sola a la persona que quieres."]},
{id:"k_yengec",t:"Cáncer: pequeño pero valiente",k:"Mientras Heracles lucha contra la Hidra de nueve cabezas, un pequeño cangrejo enviado por Hera se le aferra al pie.",m:[
"El segundo de los doce grandes trabajos de Heracles era vencer a la Hidra que vivía en el pantano de Lerna. La Hidra era una serpiente de agua de nueve cabezas, y cada vez que le cortaban una, le crecía otra en su lugar.",
"Heracles fue al pantano con su sobrino Yolao. La lucha fue larga y difícil. La diosa Hera nunca había querido a Heracles y deseaba que este trabajo fracasara.",
"Hera envió al pantano un pequeño cangrejo. El cangrejo salió del agua y se aferró con sus pinzas al pie de Heracles. ¿Qué podía hacer un cangrejo diminuto contra el héroe más fuerte del mundo? Heracles lo sujetó contra el suelo con un solo movimiento y volvió a la lucha. Al final, también venció a la Hidra.",
"La historia del cangrejo terminó ahí. Pero Hera no lo olvidó. Para honrar al pequeño animal que se había enfrentado por ella a un rival tan grande, lo colocó en el cielo.",
"Cáncer es una de las constelaciones más tenues de las doce del zodíaco. En su centro hay un cúmulo de estrellas que, en una noche oscura, se ve a simple vista como una nube pálida. Los antiguos lo llamaron «el pesebre».",
"Las dos estrellas que hay a ambos lados del pesebre tienen su propia historia. Según cuenta Higino, Dionisio, el dios del vino, tuvo que cruzar un pantano y allí se encontró con dos asnos. Uno de ellos lo llevó a la otra orilla sobre su lomo. En agradecimiento, Dionisio puso a los dos en el cielo. Todavía hoy, el nombre de estas dos estrellas significa en latín «los asnillos». Están junto al pesebre, comiendo su heno.",
"Cuando Galileo miró el pesebre por primera vez con un telescopio, vio que la nube pálida estaba formada en realidad por más de cuarenta estrellas. El nombre de Cáncer vive también en los mapas del mundo. En la Antigüedad, el Sol pasaba por delante de esta constelación el día más largo del año. Por eso la línea más al norte en la que el Sol puede quedar justo en lo alto se llama trópico de Cáncer. En los textos otomanos, el signo se llama Seretân.",
"Cáncer no es llamativo en el cielo. Para encontrarlo hay que mirar entre Leo y Géminis en una noche tranquila. Pero allí, aunque sea pequeño, ha encontrado su sitio, y a su lado, junto al pesebre, están también dos asnos fieles.",
"Para quienes nacen en Cáncer, el signo guarda la historia de un corazón pequeño que no se mueve de su sitio."]},
{id:"k_aslan",t:"Leo: el león de Nemea",k:"El primer gran trabajo de Heracles es enfrentarse al león de Nemea, cuya piel ningún arma puede atravesar.",m:[
"El primero de los doce trabajos de Heracles era vencer al león del valle de Nemea. No era un animal cualquiera. Su piel era tan dura que ni las flechas, ni las espadas, ni las lanzas podían atravesarla. Los aldeanos de los alrededores ya no se atrevían a sacar sus rebaños a pastar.",
"Heracles probó primero con sus flechas. Las flechas chocaron contra la piel del león y cayeron al suelo. Lo golpeó con su maza; el león quedó aturdido, pero no herido. Heracles comprendió que las armas no le servían de nada.",
"La cueva del león tenía dos entradas. Heracles tapó una con piedras y entró por la otra. En la oscuridad luchó cuerpo a cuerpo con el león y lo venció con sus propias manos.",
"Después le quitó la piel y se la echó sobre los hombros como una capa. La cabeza del león le sirvió de casco. Por eso reconocemos enseguida a Heracles en las estatuas y pinturas antiguas: siempre lleva esa piel de león sobre los hombros.",
"El león también fue colocado en el cielo. Los antiguos narradores no se ponen de acuerdo sobre quién lo puso allí. Unos dicen que fue Hera, porque se había enfrentado a Heracles. Otros dicen que fue Zeus, porque el león era el rey de los animales.",
"Leo es uno de los signos que más se parecen a su nombre. En las noches de primavera, una hoz que sube por el cielo, o un signo de interrogación al revés, dibuja la cabeza y la melena del león. Hoy esa hilera de estrellas se llama simplemente «la Hoz». El triángulo que hay detrás es su cuerpo y su cola.",
"Su estrella más brillante es Régulo, que en latín significa «pequeño rey». Está casi exactamente sobre el camino anual del Sol, por eso la Luna y los planetas pasan a menudo a su lado.",
"La estrella de la cola de Leo se llama Denébola, que en árabe significa «la cola del león». La lluvia de meteoros de las Leónidas, que se ve cada año a mediados de noviembre, también toma su nombre de aquí, porque las estrellas fugaces parecen brotar de esta parte del cielo. En los textos otomanos, el signo de Leo se llama Esed.",
"Los grandes trabajos de Heracles empezaron con este león. El Leo del cielo vuelve a nacer cada primavera, como la primera página de una vieja historia.",
"Si naciste en Leo, la historia de tu signo habla de un primer paso difícil: de un comienzo."]},
{id:"k_basak",t:"Virgo: la justicia que se retiró al cielo",k:"Astrea, diosa de la justicia, se retira al cielo después de la edad de oro que vivió entre las personas, y allí permanece con una espiga en la mano.",m:[
"El antiguo poeta Arato habla de la constelación de Virgo con el nombre de Astrea o Dike. Dike significa «justicia».",
"Según el relato, en los primeros tiempos de la humanidad, en la edad de oro, Dike vivía entre las personas. Recorría ciudades y plazas, reunía a los ancianos y les explicaba leyes justas. Nadie conocía la guerra. Bastaban los bueyes para arar los campos, y nadie sentía la necesidad de hacerse a la mar.",
"Luego llegó la edad de plata. La gente empezó a alejarse de su antigua manera de vivir. Dike ya no se mezclaba con las multitudes: solo bajaba de las montañas al atardecer, recordaba a la gente lo que había perdido y volvía a marcharse.",
"En la edad de bronce, los humanos forjaron las primeras espadas. Al verlo, Dike dejó la tierra para siempre y se retiró al cielo. Desde entonces se la ve allí por las noches.",
"Virgo sostiene en la mano una espiga de trigo. La estrella más brillante de la constelación es Spica, que en latín significa exactamente «espiga». Aunque parezca una sola luz, Spica está formada por dos estrellas calientes que giran una alrededor de la otra cada cuatro días. El nombre turco del signo viene también de aquí: significa «espiga».",
"Otros relatos unen a esta doncella con otras diosas. Para unos es Deméter, diosa de los campos y de la abundancia. Para otros es Tique, diosa de la fortuna. Las historias cambian, pero la espiga de su mano sigue siendo siempre la misma.",
"Esta historia tiene además una continuación llena de esperanza. El poeta romano Virgilio escribió en uno de sus poemas que empezaría una nueva era y que la doncella, es decir, la justicia, volvería a la tierra.",
"Virgo es la constelación más grande del zodíaco. En todo el cielo, la única constelación que ocupa más espacio es la Hidra. En los textos otomanos, este signo se llama Sünbüle, que también significa «espiga». La espiga que madura en el campo encaja además con el lugar del signo en el calendario: el Sol pasa por él a finales del verano, en tiempo de cosecha.",
"En las noches de primavera puedes ver Spica hacia el sudeste, como una luz blanca azulada. Puede que la justicia se haya ido lejos, pero sigue ahí, como si buscara un lugar al que volver.",
"Para quienes nacen en Virgo, el signo guarda juntas la historia de la justicia y la de la cosecha: las dos crecen con paciencia."]},
{id:"k_terazi",t:"Libra: de las pinzas a la balanza",k:"Los antiguos griegos veían en estas estrellas las pinzas del escorpión; los romanos las convirtieron en la balanza de la justicia.",m:[
"Libra es el único de los doce signos cuyo símbolo no es un ser vivo. Los otros once representan a una persona o a un animal. Pero Libra no siempre fue así.",
"Los antiguos astrónomos griegos no veían las estrellas de esta zona como una constelación aparte. Para ellos eran las pinzas extendidas del Escorpión, que está justo al lado. A esta zona la llamaban «Khelai», es decir, «las pinzas».",
"La huella de aquella vieja mirada vive todavía en los nombres de las estrellas. Las dos estrellas más brillantes de Libra tienen nombres árabes que significan «la pinza del sur» y «la pinza del norte». Aunque se hayan convertido en balanza, las estrellas aún recuerdan los brazos del escorpión.",
"Fueron los romanos quienes hicieron de la balanza un signo propio. En estas estrellas vieron la balanza que nunca se había caído de la mano de su vecina Virgo, es decir, de Astrea, diosa de la justicia. Cuando la hija de la justicia se retiró al cielo, se llevó consigo su balanza.",
"El símbolo de la balanza también tiene un vínculo con la astronomía. En la Antigüedad, el Sol pasaba por delante de estas estrellas al comienzo del otoño, en los días en que la noche y el día duran lo mismo. En esos días, la luz y la oscuridad quedaban parejas, como los dos platillos de una balanza.",
"Como el cielo se desplaza lentamente a lo largo de los siglos, hoy el equinoccio de otoño cae en otro punto. Pero el símbolo se ha quedado en su sitio.",
"En los textos otomanos, el signo de Libra se llama Mîzân. La palabra significa a la vez «balanza» y «medida, equilibrio». Los antiguos poetas, al hablar del otoño, escribían que el Sol había entrado en Mîzân; así decían que la noche y el día se habían igualado. Todavía hoy, en la contabilidad turca, la tabla que muestra si las cuentas cuadran se llama «mizan».",
"Busca Libra en las noches de verano sobre el horizonte sur, entre la brillante Spica de Virgo y la rojiza Antares de Escorpio. No es una constelación llamativa, pero parece mantener el equilibrio entre sus dos grandes vecinas.",
"Este camino que va de la pinza de un escorpión a la balanza de la justicia muestra que también el cielo puede leerse de nuevo con el tiempo. Distintas personas que miraban las mismas estrellas vieron historias distintas.",
"Si naciste en Libra, la historia de tu signo habla de saber mirar una misma cosa desde los dos lados."]},
{id:"k_akrep",t:"Escorpio: el escorpión que espera al Cazador",k:"Ante la arrogancia del gran cazador Orión, la Tierra envía un pequeño escorpión; en el cielo, los dos nunca se encuentran.",m:[
"Orión era el mayor cazador de los antiguos relatos griegos. Decía que ningún animal podía escapar de él. Un día fue todavía más lejos y presumió de que podía cazar a todos los animales de la tierra.",
"Sus palabras llegaron a oídos de Gea, la Tierra, a quien se tenía por madre de todos los seres vivos. Para proteger a sus hijos, Gea hizo salir del suelo un pequeño escorpión.",
"El cazador gigante y el pequeño escorpión se encontraron. Ni la fuerza de Orión, ni sus flechas, ni su maza pudieron protegerlo del aguijón del pequeño escorpión. La historia del cazador terminó allí.",
"Los dos fueron colocados en el cielo, pero justo en lados opuestos. Por eso nunca se ven juntos. Cuando el Escorpión sale por el este, el Cazador se pone por el oeste. En invierno, Orión reina en el cielo; en verano, el Escorpión. Los antiguos narradores decían que el cazador sigue huyendo del escorpión.",
"Escorpio es, de verdad, una de las pocas constelaciones que se parecen a su nombre. En las noches de verano, justo por encima del horizonte sur, puedes ver una cola curvada con unas estrellas en la punta, como un aguijón.",
"En el corazón del Escorpión brilla una estrella grande y roja: Antares. Su nombre significa «el rival de Ares». Ares era el dios de la guerra al que los romanos llamaban Marte. Y Antares, con su color rojizo, se parece tanto al planeta Marte que los antiguos los comparaban a menudo.",
"Antares no llama la atención solo por su color, sino también por su tamaño. Es una estrella gigante y envejecida, cientos de veces más grande que el Sol. Si pudiéramos ponerla en el lugar de nuestro Sol, hasta la órbita de Marte quedaría dentro de ella. En los textos otomanos, el nombre del signo es casi el mismo: Akreb.",
"Escorpio está cerca de la parte más densa y brillante de la Vía Láctea. En una noche de verano, lejos de las luces de la ciudad, verás alrededor de su cola un resplandor como de polvo de estrellas.",
"Esta historia cuenta que hasta el ser más pequeño merece tenerse en cuenta. En las noches de verano, cuando el Escorpión sube y el Cazador no está, el cielo vuelve a recordarnos esa lección, como cada año.",
"Para quienes nacen en Escorpio, el signo habla de un mundo en el que hasta el más pequeño cuenta."]},
{id:"k_yay",t:"Sagitario: el arquero que descubrió el aplauso",k:"Muchos libros presentan a Sagitario como un centauro; el antiguo autor Higino dice, en cambio, que es Croto, un arquero que vivía con las Musas.",m:[
"En los dibujos antiguos, la constelación de Sagitario aparece como una figura que sostiene un arco tenso y que de la cintura para abajo es un caballo. Por eso muchos libros cuentan su historia a través de Quirón, el sabio centauro.",
"Pero los autores antiguos no estaban de acuerdo en esto. Higino recuerda que los centauros no usaban arco ni flechas, y que Quirón tiene su propia constelación, el Centauro. Para él, el Arquero es otro héroe, llamado Croto.",
"Croto era hijo de Eufeme, la nodriza de las Musas. Creció en el monte Helicón junto a las Musas, las diosas de las artes y la poesía. Jugaba con ellas y escuchaba sus canciones.",
"Según el relato, Croto fue el primero en usar el arco y las flechas. Vivía de cazar animales salvajes. Pero su descubrimiento más importante fue otro.",
"Mientras las Musas cantaban, Croto les marcaba el ritmo dando palmadas. Así se podía oír el compás de la canción. En griego antiguo, la palabra «krotos» significa el sonido de las palmas, el aplauso. Había descubierto el sonido que lleva su propio nombre.",
"Las Musas no olvidaron su ayuda y pidieron a Zeus que pusiera a Croto en el cielo. Zeus aceptó y lo colocó allí con su arco tenso, que recuerda su destreza de arquero. El pequeño anillo de estrellas que tiene a sus pies se ve como una corona que se le cayó mientras jugaba.",
"Puedes ver Sagitario en las noches de verano, justo por encima del horizonte sur. Hoy mucha gente lo reconoce por su forma de tetera. Cerca del pico de la tetera, la Vía Láctea es más densa que en ningún otro sitio, porque el centro de nuestra galaxia está justo en esa dirección, dentro de Sagitario.",
"En los textos otomanos, este signo se llama Kavs, que en árabe significa «arco». La misma palabra vive hoy en los nombres de las estrellas de la constelación: tres estrellas de la tetera se llaman Kaus Australis, Kaus Media y Kaus Borealis, es decir, el arco del sur, el del medio y el del norte. Así que el arco de Croto sigue en el cielo, en sus nombres latinos y también en los árabes.",
"La próxima vez que aplaudas al final de una canción, quizá te acuerdes del arquero que descubrió ese sonido junto a las Musas.",
"Si naciste en Sagitario, la historia de tu signo habla de alguien que marca el ritmo de las canciones de los demás y les aplaude."]},
{id:"k_oglak",t:"Capricornio: Pan se lanza al agua",k:"Mientras los dioses huyen del terrible Tifón, Pan salta a un río; la mitad que queda bajo el agua se convierte en pez, y la de arriba, en cabra.",m:[
"Capricornio es una de las criaturas más extrañas del cielo: por delante, una cabra; por detrás, un pez. La historia de esta figura empieza un día en que hasta los antiguos dioses tuvieron miedo.",
"Un día apareció en la tierra un monstruo enorme llamado Tifón. Era tan grande y estaba tan furioso que ni siquiera los dioses le hicieron frente: empezaron a huir. Según el relato, llegaron hasta Egipto y allí tomaron formas de animales para esconderse.",
"Pan, dios de los campos y de los pastores, iba con ellos. En su huida llegó a la orilla de un río y saltó al agua. Pero con las prisas no pudo completar su transformación. La mitad que quedó bajo el agua se convirtió en pez, y la que quedó por encima, en cabra.",
"A Zeus le encantó esta mezcla. Para no olvidar aquel día ni la astucia de Pan, colocó esa figura en el cielo.",
"Higino cuenta además otra versión. Cuando Zeus luchaba contra los titanes, Pan sembró tal miedo entre los enemigos que todos se dispersaron. La palabra «pánico», que usamos hoy, viene también del nombre de este dios.",
"Hay quien confunde a Capricornio con Amaltea, la cabra que amamantó a Zeus de niño. Pero Amaltea tiene otro lugar en el cielo: la brillante estrella Capella, en la constelación del Cochero, cuyo nombre significa «cabrita», es la que la representa.",
"Capricornio se ve en las noches de otoño en el cielo del sur. Está formado por estrellas tenues y parece un gran triángulo o una boca sonriente. Con las luces de la ciudad puede costar distinguirlo, pero en una noche oscura se encuentra justo al este de Sagitario.",
"Capricornio también ha dejado su nombre en los mapas del mundo. En la Antigüedad, el Sol pasaba por delante de esta constelación el día más corto del año. Por eso la línea más al sur en la que el Sol puede quedar justo en lo alto se llama trópico de Capricornio. En los textos otomanos, el signo se llama Cedy, que también significa «cabrito», la cría de la cabra.",
"La transformación a medias de un dios que se lanzó al agua presa del pánico lleva miles de años en el cielo. Quizá lo más bello de esta historia sea que hasta el momento más agitado puede convertirse en una forma serena entre las estrellas.",
"Para quienes nacen en Capricornio, el signo cuenta la historia de encontrar una salida en medio de las prisas."]},
{id:"k_kova",t:"Acuario: el copero de los dioses",k:"Ganímedes, un joven de Troya, es llevado al Olimpo por el águila de Zeus y se convierte en el copero que sirve la bebida en la mesa de los dioses.",m:[
"El rey Tros, uno de los fundadores de Troya, tenía un hijo: Ganímedes. Los relatos lo describen como el joven más hermoso que vivió entre los mortales. Llevaba a pastar los rebaños de su padre por las laderas del monte Ida, el mismo que hoy en Turquía se llama Kaz Dağları, los montes Kaz.",
"Un día, el águila de Zeus bajó del cielo planeando, tomó al joven entre sus alas y lo llevó al Olimpo. Allí Ganímedes se convirtió en el copero de los dioses. Era él quien llevaba a su mesa el néctar, la bebida de la inmortalidad.",
"Tros sufrió mucho por la desaparición repentina de su hijo. Para aliviar la pena del padre, Zeus le envió caballos veloces como el viento y le hizo saber que su hijo estaba ahora entre los inmortales. Al oírlo, el padre encontró consuelo.",
"El cántaro del que Ganímedes vierte el agua da nombre a la constelación de Acuario. En el cielo también puedes ver el águila que lo llevó: la constelación del Águila está justo al noroeste de Acuario, con su brillante estrella Altair.",
"En los dibujos antiguos, el agua que cae del cántaro de Acuario baja por el cielo como un arroyo y llega a la boca del Pez Austral. La estrella que brilla en la boca de ese pez se llama Fomalhaut. El nombre viene del árabe y significa exactamente «la boca del pez».",
"Hay quien cuenta la historia de Acuario con otros héroes. Para algunos es Deucalión, que volvió a poner en marcha a la humanidad después del gran diluvio. Pero la historia más conocida es la del joven pastor de Troya.",
"Acuario se ve en las noches de otoño en el cielo del sur. Como sus estrellas son tenues, encontrarlo pide paciencia. A su alrededor hay otras constelaciones relacionadas con el agua: la Ballena, Piscis y el Pez Austral.",
"Una de las estrellas más brillantes de Acuario se llama Sadalsuud. El nombre viene del árabe y suele traducirse como «la más afortunada de las afortunadas». Los antiguos creían que, cuando esta estrella salía junto con el Sol, los días más duros del invierno quedaban atrás y empezaban las lluvias. En los textos otomanos, el signo se llama Delv, que también significa «cubo».",
"Un joven que cuidaba rebaños en la ladera de un monte y acaba convertido en una figura que reparte agua por el cielo: por eso Acuario es una de las historias más serenas del zodíaco.",
"Si naciste en Acuario, la historia de tu signo habla de alguien que sirve agua a todos en la mesa: de alguien que comparte."]},
{id:"k_balik",t:"Piscis: dos peces unidos por un cordón",k:"Huyendo de Tifón, Afrodita y su hijo Eros saltan a un río y se convierten en dos peces para no perderse el uno al otro.",m:[
"Esta historia, como la de Capricornio, ocurre el día en que apareció Tifón, el monstruo al que temían hasta los dioses.",
"Afrodita, diosa del amor y la belleza, paseaba con su hijo Eros por la orilla de un río. Algunos relatos dicen que ese río era el Éufrates. De repente, Tifón apareció muy cerca. No había ningún otro lugar adonde huir.",
"Afrodita tomó la mano de su hijo y juntos saltaron al río. En cuanto tocaron el agua, los dos se convirtieron en peces. Así desaparecieron de la vista del monstruo y se alejaron a salvo bajo el agua.",
"Según algunos relatos, fueron dos peces los que los llevaron. Se cuente de una forma o de otra, al final dos peces fueron colocados en el cielo para recordar aquel momento.",
"En los dibujos antiguos, los dos peces están atados por la cola con un cordón. Una de las estrellas de la constelación se llama Alrescha, que en árabe significa «el cordón». Marca, como un nudo, el lugar donde se unen los dos peces. Quienes aman esta historia ven en ese cordón el deseo de una madre y un hijo de no perderse en el agua.",
"Piscis también tiene un lugar especial en la astronomía. El punto en el que el Sol cruza el ecuador cada primavera, el punto vernal, está hoy dentro de esta constelación. Hace miles de años ese punto estaba en Aries. A medida que el cielo se desplazó lentamente, pasó a Piscis.",
"Puedes ver Piscis en las noches de otoño. Está formado por estrellas tenues. Uno de los peces nada bajo el gran cuadrado de Pegaso; el otro, hacia el nordeste, en dirección a Andrómeda.",
"En los textos otomanos, el signo de Piscis se llama Hût, una palabra que significa «pez grande». Hasta la estrella más brillante de la constelación es bastante tenue y se pierde con las luces de la ciudad. Pero en una noche oscura, si encuentras el pequeño anillo de estrellas que hay bajo el gran cuadrado, habrás encontrado la cabeza del pez del oeste.",
"Para quienes nacen en Piscis, el signo cuenta la historia de no soltar la mano de quien quieres, ni siquiera en el momento más difícil.",
"En esta historia nadie es vencido y nadie es castigado; solo hay dos que huyen y se protegen. La historia de estos dos, que no se soltaron de la mano ni siquiera mientras huían de un monstruo, cierra el círculo del zodíaco. El signo siguiente vuelve a ser Aries, y las historias empiezan de nuevo desde allí."]}
];

/* ---- Yedi Gök: where does our name come from? ---- */
K.YEDIGOK={id:"k_yedigok",t:"Yedi Gök: ¿de dónde viene nuestro nombre?",k:"En la astronomía antigua, siete planetas, de la Luna a Saturno, giraban cada uno en su propio cielo; el nombre de la aplicación, Yedi Gök (Siete cielos), viene de ese orden.",m:[
"Los astrónomos de antaño imaginaban el cielo como capas transparentes, unas dentro de otras. En los textos árabes y otomanos, estas capas se llaman «felek», esferas. La Tierra estaba en el centro, y los siete cuerpos celestes que se ven a simple vista giraban cada uno en su propia capa, a su propio ritmo.",
"El orden era este (entre paréntesis, los antiguos nombres turcos): en el primer cielo, el más bajo, la Luna; en el segundo, Mercurio (Utarid); en el tercero, Venus (Zühre); en el cuarto, justo en el centro, el Sol (Şems); en el quinto, Marte (Merih); en el sexto, Júpiter (Müşteri); y en el séptimo cielo, el más exterior, Saturno (Zühal). Por encima estaba la esfera de las estrellas fijas y de los signos del zodíaco, y más allá de todo, la novena esfera, que hacía girar a todas las demás.",
"Los siete se ven a simple vista. Urano y Neptuno, en cambio, se descubrieron mucho más tarde con el telescopio, por eso no tienen sitio en el orden antiguo. Yedi Gök también los calcula, pero a ellos no les corresponde ningún día de la semana.",
"Los poetas del diván, los poetas clásicos del mundo otomano, describían estos siete planetas como si fueran personas. Mercurio era el escribano del cielo; Venus, quien tocaba la música. El Sol era el sultán sentado en el trono, y Marte, el comandante. Júpiter era el juez que impartía justicia, y Saturno, el guardián del piso más alto.",
"En la tradición antigua, los siete días de la semana también estaban ligados a estos siete planetas. El domingo era el día del Sol; el lunes, de la Luna; el martes, de Marte; el miércoles, de Mercurio; el jueves, de Júpiter; el viernes, de Venus; y el sábado, de Saturno. Por eso, en «La rueda del día», cada día tiene su propio planeta.",
"En el Marifetname, que escribió en 1757, Erzurumlu İbrahim Hakkı describe estos cielos con dibujos. Según una parte del libro, cada esfera produce su propio sonido al girar y con ese sonido recuerda al Creador. También se cuenta que los músicos antiguos sacaron de estos sonidos sus makams, los modos de la música clásica turca.",
"Hay algo más que hace interesante a İbrahim Hakkı. En su libro, después de describir las esferas antiguas, escribe también sobre la nueva astronomía que acababa de llegar de Occidente: la Tierra es redonda y gira tanto sobre sí misma como alrededor del Sol.",
"Yedi Gök (Siete cielos) también intenta unir las dos miradas. Hace sus cálculos con la precisión de la astronomía actual. Su nombre, en cambio, lo toma de los siete cielos de la vieja tradición que miraba las estrellas y les daba un sentido."]};

/* ---- La rueda del día: the heaven of the weekday (getDay order: 0 Sunday … 6 Saturday) ---- */
K.GOK=[
{id:"gk_gunes",t:"El cuarto cielo",m:"En la tradición antigua, el domingo es el día del Sol. En la astronomía antigua, el Sol gira en el cuarto cielo, justo en el centro de los siete. Los poetas del diván lo llamaban el sultán del cielo: tres planetas por debajo, tres por encima, y él sentado en el trono, en medio de todos."},
{id:"gk_ay",t:"El primer cielo",m:"En la tradición antigua, el lunes es el día de la Luna. En la astronomía antigua, la Luna se mueve en el más bajo de los siete cielos, el más cercano a nosotros. El Marifetname llama también a esta capa «el cielo del mundo». Con su rostro cambiante, es ella la que más acerca el cielo a la tierra."},
{id:"gk_mars",t:"El quinto cielo",m:"En la tradición antigua, el martes es el día de Marte. En la astronomía antigua, Marte (Merih, como lo llamaban antiguamente en turco) gira en el quinto cielo. Los poetas del diván lo describían como el comandante del cielo; su color rojizo se distingue fácilmente."},
{id:"gk_merkur",t:"El segundo cielo",m:"En la tradición antigua, el miércoles es el día de Mercurio. En la astronomía antigua, Mercurio (Utarid, como lo llamaban antiguamente en turco) gira en el segundo cielo. Los poetas del diván lo llamaban el escribano del cielo: alguien con la pluma en la mano que lo anota todo."},
{id:"gk_jupiter",t:"El sexto cielo",m:"En la tradición antigua, el jueves es el día de Júpiter. En la astronomía antigua, Júpiter (Müşteri, como lo llamaban antiguamente en turco) gira en el sexto cielo. Los poetas del diván lo veían como el juez del cielo; en los textos antiguos también se lo llama «la gran fortuna»."},
{id:"gk_venus",t:"El tercer cielo",m:"En la tradición antigua, el viernes es el día de Venus. En la astronomía antigua, Venus (Zühre, como la llamaban antiguamente en turco) gira en el tercer cielo. Los poetas del diván la imaginaban como una música que con su instrumento llenaba el cielo de alegría."},
{id:"gk_saturn",t:"El séptimo cielo",m:"En la tradición antigua, el sábado es el día de Saturno. En la astronomía antigua, Saturno (Zühal, como lo llamaban antiguamente en turco) gira en el séptimo cielo, el más alto. Los poetas del diván lo llamaban el guardián y el tesorero del cielo; en el borde exterior de los siete cielos, es el que camina más despacio."}];

/* ---- Tefviz-name: Turkish lines unchanged; Spanish meanings only ---- */
K.TEFVIZ={id:"k_tefviz",t:"Tefviz-name: «Neylerse güzel eyler» (todo lo que Él hace, lo hace hermoso)",k:"El poema de consuelo de İbrahim Hakkı, que busca algo bueno en todo lo que nos pasa.",
 giris:[
 "Erzurumlu İbrahim Hakkı nació en 1703 en Hasankale, la actual Pasinler, cerca de Erzurum, en el este de Turquía. De joven se fue a Tillo, un pueblo cercano a Siirt, y allí se formó junto a su maestro, İsmâil Fakîrullah. Murió en 1780 y fue enterrado en Tillo, en el mausoleo de su maestro.",
 "Su obra más conocida es el Marifetname, que terminó en 1757. Es una gran recopilación que reúne muchos temas, del cielo al cuerpo humano, del saber a los estados del corazón. El Tefviz-name es un poema que forma parte de este libro.",
 "«Tefvîz» significa que, después de hacer todo lo que está en tu mano, dejas tus asuntos en manos de Dios: confías en Él y te entregas. Cada estrofa del poema termina con las mismas palabras: «Mevlâ görelim neyler, neylerse güzel eyler». Dicho de forma sencilla: veamos qué hará el Señor; todo lo que Él hace, lo hace hermoso.",
 "Este poema no es una profecía, sino un consuelo. Desde hace siglos se lee en los días difíciles."],
 nakarat:["Mevlâ görelim neyler","Neylerse güzel eyler"],
 bent:[
 ["Hak şerleri hayr eyler","Zannetme ki gayr eyler","Ârif anı seyr eyler"],
 ["Sen Hakk'a tevekkül kıl","Tefvîz id ü râhat bul","Sabreyle ve râzı ol"],
 ["Hallâk-ı Rahîm oldur","Rezzâk-ı Kerîm oldur","Fa‘‘âl-i Hakîm oldur"],
 ["Bil kâdı-i hâcâtı","Kıl ana münâcâtı","Terk eyle murâdâtı"],
 ["Bir işi murâd etme","Olduysa ‘inâd etme","Hakk'dandır o reddetme"],
 ["Hakk'ın olacak işler","Boşdur gam ü teşvişler","Ol hikmetini işler"],
 ["Hep işleri fâyıkdır","Birbirine lâyıkdır","Neylerse muvâfıkdır"],
 ["Mü'min işi reng olmaz","Âkil huyu ceng olmaz","Ârif dili teng olmaz"],
 ["Hôş sabr-ı cemîlimdir","Takdîr kefîlimdir","Allâh ki vekîlimdir"],
 ["Her dilde anın adı","Her cânda anın yâdı","Her kuladır imdâdı"],
 ["Nâçâr olacak yerde","Nâgâh açar ol perde","Dermân eder ol derde"],
 ["Her kuluna her anda","Geh kahr ü geh ihsânda","Her anda o bir şânda"],
 ["Geh kalbini boş eyler","Geh hulkunu hôş eyler","Geh ‘aşkına dûş eyler"],
 ["Az ye az uyu az iç","Ten mezbelesinden geç","Dil gülşenine gel göç"],
 ["Geçmişle geri kalma","Müstakbele hem dalma","Hâl ile dahi olma"],
 ["Gel hayrete dal bir yol","Kendin unut anı bul","Koy gafleti hâzır ol"],
 ["Hep remz ü işâretdir","Hep gamz ü beşâretdir","Hep ‘ayn-ı ‘inâyetdir"],
 ["Bil elsine-i halkı","Aklâm-ı Hakk ey Hakkî","Öğren edeb ü hulkı"]],
 son:["Vallâhi güzel etmiş","Billâhi güzel etmiş","Tallâhi güzel etmiş","Allâh görelim n'etmiş","N'etmişse güzel etmiş"],
 not:"El número de estrofas, su orden y algunas palabras cambian de una edición a otra. Aquí se recogen las 19 estrofas cuyas palabras coinciden en distintas fuentes, con la grafía que usan esas fuentes. Las líneas en español dan el significado en palabras sencillas; no son una traducción poética.",
 /* lines that come in turn on hard days; meanings written fresh for this app */
 dize:[
 {d:"Hak şerleri hayr eyler",a:"Incluso de algo que parece malo puede salir algo bueno; el poeta lo ve como obra de Dios."},
 {d:"Sabreyle ve râzı ol",a:"Hoy no tienes que arreglarlo todo enseguida; esperar con paciencia también es un camino."},
 {d:"Nâgâh açar ol perde",a:"Donde parece que no hay salida, el velo puede descorrerse en el momento menos pensado."},
 {d:"Dermân eder ol derde",a:"El poeta confía en que quien da la pena dará también su remedio."},
 {d:"Ol hikmetini işler",a:"No te angusties en vano; lo que está pasando puede tener un sentido que todavía no vemos."},
 {d:"Olduysa ‘inâd etme",a:"Resistirse con terquedad a lo que ya ha pasado cansa; aceptarlo aligera la carga."},
 {d:"Birbirine lâyıkdır",a:"Al final, las piezas de la vida encajan; también la piedra de hoy encontrará su lugar."},
 {d:"Geçmişle geri kalma",a:"Darle vueltas al ayer te quita el hoy; deja en el pasado lo que ya pasó."},
 {d:"Müstakbele hem dalma",a:"Tampoco te hundas en las preocupaciones del mañana; mira el presente que tienes entre las manos."},
 {d:"Geh hulkunu hôş eyler",a:"El corazón a veces se encoge y a veces vuelve a ensancharse; el peso de hoy también pasará."},
 {d:"Her kuladır imdâdı",a:"Para el poeta, la ayuda llega a todos; nadie queda del todo solo."},
 {d:"Gel hayrete dal bir yol",a:"Detente un momento y mira con asombro todo lo que pasa; cuando te olvidas de ti, la carga pesa menos."},
 {d:"Hep ‘ayn-ı ‘inâyetdir",a:"El poeta ve en todo lo que sucede la huella de una gracia."},
 {d:"Takdîr kefîlimdir",a:"Lo que ha de ser es mi garantía, dice el poeta; saberlo da paz al corazón."},
 {d:"Neylerse güzel eyler",a:"Las palabras que vuelven en cada estrofa: todo lo que Él hace, lo hace hermoso."}],
 /* EXTRA KEY (as in kutuphane_en.js / kutuphane_ru.js): plain meanings, one per stanza (same order as bent), plus the refrain and the closing lines */
 anlam:{
  lead:"Debajo de cada estrofa, su significado en palabras sencillas. Es una explicación, no una traducción poética.",
  nakarat:"Significado del estribillo: veamos qué hará el Señor; todo lo que Él hace, lo hace hermoso.",
  bent:[
  "Significado: Dios convierte el mal en bien; no pienses que hace otra cosa. Quien de verdad conoce, simplemente contempla cómo sucede.",
  "Significado: Pon tu confianza en Dios; déjale tus asuntos y encuentra descanso. Ten paciencia y vive en paz con lo que llega.",
  "Significado: Él es el Creador compasivo, el Proveedor generoso, el Sabio que todo lo lleva a cabo.",
  "Significado: Reconoce quién atiende todas las necesidades; ábrele tu corazón en oración y suelta el apego a tus propios deseos.",
  "Significado: No te empeñes en un solo resultado. Si algo ya ha pasado, no te resistas; viene de Dios, no lo rechaces.",
  "Significado: Lo que ha de pasar está en manos de Dios; la pena y la inquietud son en vano. Él va obrando su sabiduría.",
  "Significado: Todas sus obras son excelentes; encajan unas con otras, y todo lo que hace es lo justo.",
  "Significado: Lo que hace el creyente no tiene doblez, la naturaleza de quien es sensato no es pelear, y a la lengua de quien conoce a Dios no le faltan buenas palabras.",
  "Significado: La paciencia hermosa es mi consuelo, el destino es mi garantía y Dios es en quien me apoyo.",
  "Significado: Su nombre está en todas las lenguas, su recuerdo en todas las almas, y su ayuda llega a cada uno de sus siervos.",
  "Significado: Justo donde parece que no hay salida, de pronto Él descorre el velo y pone remedio a esa pena.",
  "Significado: A cada uno de sus siervos, en cada momento, a veces con dureza y a veces con bondad: en cada instante Él está en una obra nueva.",
  "Significado: A veces vacía tu corazón, a veces suaviza tu carácter, a veces te hace caer en su amor.",
  "Significado: Come poco, duerme poco, bebe poco; deja atrás el peso del cuerpo y ven, múdate al jardín de rosas del corazón.",
  "Significado: No te quedes en el pasado, no te hundas tampoco en el futuro, y ni siquiera te pierdas en el instante presente.",
  "Significado: Ven, déjate llevar una vez por el asombro; olvídate de ti y encuéntralo a Él. Deja a un lado la distracción y vive con plena atención.",
  "Significado: Todo son signos y señales, miradas discretas y buenas noticias; todo es el rostro mismo de la gracia.",
  "Significado: Sabe, oh Hakkı, que las lenguas de la gente son las plumas de Dios; aprende buenos modales y buen carácter."],
  son:"Significado: Por Dios, lo ha hecho hermoso (se dice tres veces, con tres fórmulas de juramento). Veamos qué ha hecho Dios: todo lo que ha hecho, lo ha hecho hermoso."}};

/* ---- the Moon's 28 mansions (list and intro come from TUT_ES.MZ) ---- */
K.MENZIL={id:"m_intro",t:"Las 28 mansiones lunares (manāzil)",k:"Las 28 estaciones donde la Luna se detiene cada noche en el cielo, con sus nombres, sus estrellas y los significados que les daban los antiguos."};

/* ---- V0.7.4: the seven planets (shown once, at the first encounter in the daily reading; "Los siete planetas" shelf in the Library) ---- */
K.UI.shelf.gezegen="Los siete planetas";
K.UI.shelfSub.gezegen="Los siete planetas de la astronomía antigua: sus nombres antiguos, sus leyendas y su sentido en tu carta";
K.UI.gezHead="La historia del planeta";
K.UI.gezMore="Los siete planetas están en la Biblioteca";
K.GEZEGEN=[
{id:"p_gunes",n:"Sol",t:"El Sol: Şems",k:"La estrella a la que los textos antiguos llamaban «la luz mayor».",m:"En el turco antiguo, el Sol tenía muchos nombres: Şems, Mihr, Hurşid, Âftâb. Los textos antiguos lo llaman «la luz mayor», y a la Luna, «la luz menor». Tanto el día como el año se miden por su ritmo. En tu carta, el Sol habla de tu esencia: del calor que llevas dentro, de la luz que te hace ser quien eres."},
{id:"p_ay",n:"Luna",t:"La Luna: Kamer",k:"Nuestra vecina, que toma su luz del Sol y cuenta el tiempo con su rostro.",m:"Kamer es el antiguo nombre turco de la Luna. La poesía del diván la considera el visir del Sol; y es verdad que recibe su luz del Sol. En turco, «ay» es a la vez el nombre de esta luz del cielo y el de un mes de treinta días; durante mucho tiempo, la gente contó el tiempo por sus fases. En tu carta, la Luna habla de tus emociones: de lo que te tranquiliza y de lo que necesitas."},
{id:"p_merkur",n:"Mercurio",t:"Mercurio: Utarid",k:"El planeta más rápido, que lleva el nombre del mensajero de los dioses.",m:"Utarid es el antiguo nombre turco de Mercurio. Los romanos le dieron el nombre del veloz mensajero de los dioses; los griegos, el de Hermes. Da la vuelta al Sol en 88 días: es el más rápido de los planetas. Los antiguos creían que, al encontrarse con otro planeta, tomaba su carácter. En tu carta, Mercurio muestra cómo piensas y cómo te expresas."},
{id:"p_venus",n:"Venus",t:"Venus: Zühre",k:"La estrella del pastor, que es a la vez lucero del alba y lucero de la tarde.",m:"Zühre es el antiguo nombre turco de Venus; la gente del campo la llama también «la estrella del pastor». En los textos antiguos es a la vez el lucero del alba y el de la tarde, y también «la pequeña fortuna». Los romanos le dieron el nombre de su diosa del amor y la belleza; es el único planeta que lleva el nombre de una diosa. En tu carta, Venus habla de lo que amas y de cómo amas."},
{id:"p_mars",n:"Marte",t:"Marte: Merih",k:"El planeta de luz roja que los antiguos miraban con respeto y con algo de recelo.",m:"Merih es el antiguo nombre turco de Marte; en persa también se lo llamaba Behram, y en árabe, «el rojo». Los romanos dieron a esta luz roja el nombre de su dios de la guerra; los griegos, el de Ares. La tradición antigua lo miraba con cierto recelo; pero esa misma fuerza es también la fuente del valor que te pone en camino. En tu carta, Marte muestra tu energía, tu valor y cómo te esfuerzas por lo que quieres."},
{id:"p_jupiter",n:"Júpiter",t:"Júpiter: Müşteri",k:"El planeta más grande, que lleva el nombre del rey de los dioses.",m:"Müşteri es el antiguo nombre turco de Júpiter; también se lo llamaba Hürmüz. Los romanos le dieron el nombre del rey de los dioses, y los griegos, el de Zeus; además, es el planeta más grande del sistema solar. Un antiguo poema narrativo, Mihr ü Müşteri, cuenta la historia de dos amigos del alma que llevan los nombres del Sol y de Júpiter. En tu carta, Júpiter muestra dónde creces y por qué puerta te llega la suerte."},
{id:"p_saturn",n:"Saturno",t:"Saturno: Zühal",k:"El planeta paciente, que lleva el nombre del dios del tiempo.",m:"Zühal es el antiguo nombre turco de Saturno; los romanos le dieron el nombre de su dios de la agricultura y del tiempo. Da la vuelta al Sol en unos 29 años; de los planetas que se ven a simple vista, es el de paso más lento. Los antiguos astrólogos lo consideraban un planeta pesado; pero su lentitud habla de paciencia, y su peso, de un esfuerzo que perdura. En tu carta, Saturno muestra las lecciones que aprendes con el tiempo y lo que construyes para que dure."}];
return K})();
if(typeof module!=="undefined")module.exports=KUT_ES;
/* Yedi Gök (Siete cielos) — Spanish texts (V0.8.2). Same keys as lang_tr.js; translated from the Turkish, warm V0.7.4 tone, «tú».
   Every sentence addressed to the reader is gender-neutral (no «cansado/a»).
   Planet, sign and point names arrive as Turkish data keys and are rendered here (PN, PL[..].n, A()/As() add the article: «el Sol», «la Luna»).
   MON holds the month WITH «de» ("de diciembre"), because reading.js glues "day + MON" («17 de diciembre»);
   MONN holds the bare names for headings ("Diciembre"). Other packs that get MON can strip it: m.replace(/^de /,"").
   SIGNT[i][0] are FEMININE adjectives (they agree with «naturaleza», «forma», «manera», «energía», «imagen», «actitud», «rutina», «disciplina»);
   SIGNT[i][1] are infinitive phrases (after «lo que te mueve es…», «con ganas de…»). KT agrees with «carácter» (masc.). ANIT are noun phrases. */
var LANG_ES=(function(){
const cap=s=>String(s).charAt(0).toLocaleUpperCase("es")+String(s).slice(1);
const lc=s=>String(s).charAt(0).toLocaleLowerCase("es")+String(s).slice(1);
const nl=l=>l.length>1?l.slice(0,-1).join(", ")+" y "+l[l.length-1]:l.join("");
/* contraction after «de» / «a»: «de el Sol» → «del Sol» */
const de=s=>("de "+s).replace(/^de el /,"del "),al=s=>("a "+s).replace(/^a el /,"al ");
const MON=["de enero","de febrero","de marzo","de abril","de mayo","de junio","de julio","de agosto","de septiembre","de octubre","de noviembre","de diciembre"];
const MONN=["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
const WD=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
const SIGNS=["Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Libra","Escorpio","Sagitario","Capricornio","Acuario","Piscis"];
const LOC=SIGNS.map(s=>"en "+s),DAT=SIGNS.map(s=>"a "+s),ABL=SIGNS.map(s=>"desde "+s);
const PN={"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Uranüs":"Urano","Neptün":"Neptuno","Plüton":"Plutón","Kuzey Düğüm":"Nodo Norte","Yükselen":"Ascendente","MC":"MC","Rahu":"Rahu","Ketu":"Ketu"};
const pn=p=>PN[p]||p;
/* name with article, from a Turkish key or a Spanish name: «el Sol», «la Luna», «Marte»; As() for the start of a sentence */
const ARTP={"Sol":"el","Luna":"la","Nodo Norte":"el","Ascendente":"el","MC":"el"};
const A=p=>{const n=pn(p);return ARTP[n]?ARTP[n]+" "+n:n},As=p=>cap(A(p));
/* natal point as an object: «tu Venus natal», «tu Ascendente», «tu MC» */
const natN=p=>{const n=pn(p);return n==="Ascendente"||n==="MC"?"tu "+n:`tu ${n} natal`};
const ASPN={"kavuşum":"conjunción","altmışlık":"sextil","kare":"cuadratura","üçgen":"trígono","karşıt":"oposición"};
const ASPL={"kavuşum":"en conjunción con","altmışlık":"en sextil con","kare":"en cuadratura con","üçgen":"en trígono con","karşıt":"en oposición a"};
const aspL=t=>ASPL[t]||t;
/* DOM: houses 1–12. None begins with «el», so «de …» / «a través de …» need no contraction */
const DOM=["tu persona, tu imagen y los nuevos comienzos","tu dinero, tus ingresos y lo que valoras","la comunicación, los trayectos cortos, los hermanos y los vecinos","tu hogar, tu familia y tu paz interior","la vida amorosa, el disfrute, la creatividad y los hijos","tu trabajo diario, tu rutina y tus hábitos de salud","las relaciones, las sociedades y los acuerdos","las finanzas compartidas, las deudas y los sentimientos profundos","los lugares lejanos, los estudios, las creencias y el panorama general","tu carrera, tu reputación y tus metas","las amistades, tu círculo, los equipos y las esperanzas","tu descanso, tu mundo interior y los cierres"];
const MH=["La Luna está en tu propia casa: tus emociones están claras y tu energía, en su sitio. Dedícate tiempo y cuida un poco tu imagen; empieza algo nuevo, aunque sea pequeño. Hoy la gente te nota con más facilidad.",
"Hoy tu mente está en el dinero, la comodidad y lo que valoras. Revisa tus gastos, ahorra un poco o cómprate algo que te haga bien. Hoy tu seguridad interior se alimenta, en parte, de tener un poco de holgura en el bolsillo.",
"Un día movido y conversador. Destacan los mensajes, los trayectos cortos y los asuntos con hermanos y vecinos. Escribir, llamar y terminar las respuestas pendientes resulta fácil. Tu mente va rápido; solo procura no dispersarte.",
"Un día para mirar hacia dentro y hacia tu hogar. La familia, las tareas de la casa y el descanso van primero; hoy no toca dar pasos atrevidos hacia fuera. Pasa la tarde en casa con calma, junto a tus seres queridos o a solas contigo.",
"Un día de disfrute, amor y creatividad. El ambiente es ideal para coquetear, para tus pasatiempos, para jugar y para expresarte. Mímate un poco; tu alegría también llega a quienes te rodean.",
"Un día de trabajo y orden. Termina lo acumulado, simplifica tu lista y vuelve a tus hábitos saludables. Hoy los pasos pequeños pero constantes te dan mucho alivio.",
"Hoy el foco está en los demás. Destacan las conversaciones cara a cara, las sociedades y las relaciones; llegar a un acuerdo es más fácil que de costumbre. Escuchar a la otra persona te dará más que contar tus propias preocupaciones.",
"Un día de emociones profundas y sensibles. Puede surgir un tema de dinero compartido, deudas o algo que te inquieta por dentro; no corras grandes riesgos. No te agotes y descansa temprano; mañana todo se verá más ligero.",
"Un día para ampliar horizontes. Ideal para aprender, hacer planes, conectar con lugares lejanos y tener conversaciones con sentido. Sal un poco de la rutina diaria y mira el panorama completo; te hará bien.",
"Un día de carrera y visibilidad. Concéntrate en tus metas; ocúpate de tus superiores, de los trámites oficiales y de tu reputación. Hoy se nota el trabajo que haces: muestra lo mejor de ti.",
"Un día sociable y lleno de esperanza. Las amistades, el trabajo en equipo y los contactos nuevos te sientan bien. Escribe a alguien con quien no hablas desde hace tiempo o únete a un grupo.",
"Un día tranquilo, hacia dentro. Descansa, recoge lo que quedó a medias y quédate a solas contigo. Si tu energía está baja, es muy normal; hoy hacer poco y descansar bien es la mejor elección."];
const MHS=["tiempo para ti","dinero y comodidad","comunicación","hogar y familia","disfrute y amor","trabajo y rutina","relaciones","día sensible","horizontes amplios","carrera","vida social","descanso"];
const PH=["Luna nueva","Luna creciente","Cuarto creciente","Gibosa creciente","Luna llena","Gibosa menguante","Cuarto menguante","Luna balsámica"];
const PHT=["Tiempo de sembrar: fija tu intención y empieza algo nuevo.","Dale fuerza a lo que empezaste; los primeros pasos ya se vuelven más fáciles.","Tiempo de decidir y actuar; el obstáculo que aparece te pone en marcha.","Tiempo de ajustes finos y paciencia; te acercas al resultado.","Las emociones están a flor de piel y tu esfuerzo se hace visible. Un buen momento para completar y celebrar.","Tiempo de compartir; transmite a otras personas lo que aprendiste.","Tiempo de revisar y soltar; deja ir lo que ya te pesa.","Tiempo de descanso y cierre; reúne fuerzas antes del nuevo ciclo."];
const QN=["Luna nueva","Cuarto creciente","Luna llena","Cuarto menguante"];
/* n: Spanish name. np/ng mirror the Turkish grammar keys (report.js passes PL[natal] to other packs): np = object form («tu Venus natal»), ng = «de tu Venus natal». */
const PL={"Güneş":{n:"Sol",np:"tu Sol natal",ng:"de tu Sol natal",acc:"tu identidad y tu confianza",tk:"la atención y la vitalidad",pv:"esta área es ahora tu foco."},
"Ay":{n:"Luna",np:"tu Luna natal",ng:"de tu Luna natal",acc:"tus emociones y tu vida en casa",tk:"las emociones y el estado de ánimo",pv:"tus emociones se reúnen en esta área."},
"Merkür":{n:"Mercurio",np:"tu Mercurio natal",ng:"de tu Mercurio natal",acc:"tu mente y tu forma de comunicarte",tk:"las conversaciones, las noticias y las decisiones",pv:"en esta área destacan los mensajes, los planes y las decisiones."},
"Venüs":{n:"Venus",np:"tu Venus natal",ng:"de tu Venus natal",acc:"tus relaciones y tus placeres",tk:"el amor, el disfrute y el dinero",pv:"en esta área hay disfrute, armonía y suerte con el dinero."},
"Mars":{n:"Marte",np:"tu Marte natal",ng:"de tu Marte natal",acc:"tu voluntad y tu energía",tk:"la energía, el valor y la competencia",pv:"tu energía está alta en esta área; no te apresures ni entres en discusiones."},
"Jüpiter":{n:"Júpiter",np:"tu Júpiter natal",ng:"de tu Júpiter natal",acc:"tus creencias y tus oportunidades",tk:"el crecimiento y las oportunidades",pv:"esta área crece; recibe con los brazos abiertos las oportunidades que lleguen."},
"Satürn":{n:"Saturno",np:"tu Saturno natal",ng:"de tu Saturno natal",acc:"tus responsabilidades y tu orden",tk:"la responsabilidad y la paciencia",pv:"esta área te pide responsabilidad y paciencia."},
"Uranüs":{n:"Urano",np:"tu Urano natal",ng:"de tu Urano natal",acc:"tu necesidad de libertad",tk:"el cambio repentino y la liberación",pv:"en esta área hay sorpresas y cambios."},
"Neptün":{n:"Neptuno",np:"tu Neptuno natal",ng:"de tu Neptuno natal",acc:"tus sueños y tu intuición",tk:"la inspiración y la incertidumbre",pv:"en esta área hay inspiración, aunque cuesta verlo todo con claridad."},
"Plüton":{n:"Plutón",np:"tu Plutón natal",ng:"de tu Plutón natal",acc:"los temas de poder y control",tk:"la transformación y la renovación profundas",pv:"en esta área avanza una transformación profunda y lenta."},
"Kuzey Düğüm":{n:"Nodo Norte",np:"tu Nodo Norte natal",ng:"de tu Nodo Norte natal",acc:"el rumbo de tu vida"},
"Yükselen":{n:"Ascendente",np:"tu Ascendente",ng:"de tu Ascendente",acc:"tu forma de presentarte y tus nuevos comienzos"},
"MC":{n:"MC",np:"tu MC",ng:"de tu MC",acc:"tu carrera y tu reputación"}};
/* tk values are all plural («x y y»), so the second sentence takes a plural verb */
function aspSentence(tr,nat,type){const a=PL[tr],b=PL[nat],tk=cap(a.tk),T=As(tr),N=natN(nat);
 if(type==="kavuşum")return `${T} pasa sobre ${N}. ${tk} influyen directamente en ${b.acc}.`;
 if(type==="üçgen")return `${T} forma un trígono con ${N}. ${tk} apoyan con facilidad ${b.acc}.`;
 if(type==="altmışlık")return `${T} forma un sextil con ${N}. ${tk} te ofrecen una pequeña oportunidad de cuidar ${b.acc}.`;
 if(type==="kare")return `${T} forma una cuadratura con ${N}. ${tk} ponen un poco a prueba ${b.acc}; si usas bien esa tensión, te hará avanzar.`;
 return `${T} está en oposición a ${N}. Necesitas equilibrar dos cosas: ${a.tk}, por un lado, y ${b.acc}, por otro; esto suele llegarte a través de otra persona.`}
/* SIGNT[i][0]: feminine adjectives; [1]: infinitive phrase */
const SIGNT=[["valiente, directa y rápida","pasar a la acción y abrir camino"],["tranquila, paciente y firme","tener seguridad, comodidad y resultados que se puedan tocar"],["curiosa, ágil y conversadora","aprender, conversar y vivir la variedad"],["sensible, protectora y leal","pertenecer y proteger a tus seres queridos"],["cálida, orgullosa y generosa","brillar, recibir reconocimiento y crear"],["meticulosa, analítica y servicial","ser útil y poner todo en orden"],["amable, justa y armoniosa","buscar el equilibrio, la belleza y las buenas relaciones"],["intensa, profunda y decidida","ir a lo profundo y crear vínculos verdaderos"],["optimista, libre y franca","explorar, aprender y encontrar sentido"],["seria, disciplinada y ambiciosa","construir algo sólido y alcanzar tus metas"],["independiente, innovadora y original","mantener tu libertad y pensar distinto"],["sensible, intuitiva y soñadora","sentir, soñar y conectar"]];
/* Vedic */
const TARAT=["El día de tu propia estrella: las emociones son intensas y el cuerpo está sensible. La tradición védica lo considera un día para volver a ti; no apresures los asuntos importantes. Mucha agua, un ritmo tranquilo y acostarte temprano te harán bien.",
"La estrella de la abundancia. Un día con apoyo para el dinero, las compras y los nuevos proyectos. Pide ese pago que tenías pendiente o toma esa pequeña decisión de dinero que venías aplazando.",
"La estrella de los obstáculos. Un día en que las cosas pueden trabarse o retrasarse; si puedes, aplaza las grandes decisiones, las firmas y los viajes. Si tu plan se traba, no insistas; espera al día siguiente.",
"La estrella de la paz y la sanación. Un buen día para descansar, ocuparte de la casa y cuidarte. Tu cuerpo y tu mente quieren recuperarse; permíteselo.",
"La estrella de la resistencia. Pueden surgir roces y terquedades con la gente. No entres en discusiones; aunque tengas razón, no levantes la voz. Avanzar con tus cosas en silencio, por tu cuenta, rinde más.",
"La estrella del éxito. El trabajo orientado a una meta da frutos; un día fuerte para terminar o empezar algo importante. Prepárate para ver la recompensa de tu esfuerzo.",
"La estrella pesada. Hoy el cansancio puede llegar rápido; cuida lo que tienes. No empieces nada nuevo ni corras riesgos. La tradición védica aconseja mantener la calma este día y hacerle un favor a alguien.",
"La estrella amiga. Destacan la ayuda mutua y las buenas relaciones; buen día para colaborar, reunirte con alguien y hacer las paces. Hoy la gente se acerca a ti con más calidez.",
"La estrella más amiga. Apoyo, armonía y suerte; en el calendario védico, uno de los mejores días para dar pasos importantes. Si vas a pedir algo o a hacer una propuesta, hazlo hoy."];
const TARATR=["nacimiento","abundancia","obstáculo","paz","resistencia","éxito","dificultad","amiga","gran amiga"];
const CHANDRA="Chandrashtama: la Luna está en la casa 8 contando desde tu signo lunar. La tradición védica considera este día sensible para las emociones y propenso a que las cosas se traben; aplaza los comienzos importantes y descansa.";
const VARA=["Día del Sol: liderazgo y trámites oficiales.","Día de la Luna: emociones, familia y descanso.","Día de Marte: valor y tareas que terminar; no entres en discusiones.","Día de Mercurio: mensajes, comercio y aprendizaje.","Día de Júpiter: estudios, consejo y buenas obras.","Día de Venus: amor, arte y disfrute.","Día de Saturno: disciplina, trabajo duro y paciencia."];
const GOCH={"Güneş":["facilidad con tu reputación, tu energía y los trámites oficiales.","el cansancio puede llegar rápido; cuidado con los roces con la autoridad."],"Mars":["valor, ventaja sobre los rivales y fuerza para terminar las cosas.","no te apresures; cuidado con las discusiones y los descuidos."],"Merkür":["éxito en el comercio, los mensajes y el aprendizaje.","puede haber malentendidos y retrasos; revisa tus documentos."],"Venüs":["disfrute en el amor, la comodidad y el dinero.","puede haber algo de frialdad en la relación o gastos innecesarios."],"Jüpiter":["crecimiento, suerte y gente de buena voluntad.","las expectativas son altas y los resultados pueden tardar; no te excedas."],"Satürn":["la recompensa de tu esfuerzo y ganancias duraderas.","hay peso y retrasos; un periodo que pide paciencia."],"Rahu":["oportunidades fuera de lo común y frutos de tu ambición.","hay confusión y deseos excesivos; mantén los pies en la tierra."]};
const DTH={"Ketu":"la introspección, el desapego y la espiritualidad","Venüs":"las relaciones, la comodidad, el arte y el dinero","Güneş":"la autoridad, la carrera y la visibilidad","Ay":"las emociones, el hogar, el trato con el público y los cambios","Mars":"la energía, el valor, las propiedades y la competencia","Rahu":"la ambición, lo extranjero y lo inusual, y los cambios rápidos","Jüpiter":"el conocimiento, el crecimiento, los maestros y la suerte","Satürn":"la disciplina, el esfuerzo, la responsabilidad y lo que se construye para durar","Merkür":"la inteligencia, el comercio, la comunicación y el aprendizaje"};
/* NAKT agrees with «estrella» (feminine) */
const NAKT=["rápida y sanadora, la estrella de los nuevos comienzos","intensa y portadora de cargas, la estrella de la transformación y la responsabilidad","afilada y purificadora, una valiente estrella de fuego","atractiva, fértil, creativa y con sentido de la belleza","curiosa, buscadora, de alma viajera","tormentosa e inteligente, derriba lo viejo para construir de nuevo","optimista, la estrella del regreso a casa y de la renovación","nutricia y protectora, la más bendita de todas","intuitiva, estratégica, profunda y misteriosa","noble, fiel a sus raíces, la estrella del liderazgo","alegre y creativa, la estrella del amor y el descanso","leal y servicial, la estrella de las alianzas duraderas","hábil, práctica, crea con sus manos","brillante, diseñadora de cosas bellas","independiente, flexible, libre como el viento","ambiciosa, decidida, enfocada en la meta","amistosa, leal, con éxito en lugares lejanos","protectora y fuerte, asume responsabilidades","investigadora que va a la raíz, la estrella del cambio profundo","invencible, persuasiva y purificadora","la victoria duradera, con principios y honesta","escucha, aprende y transmite el saber","rítmica, rica, musical y sociable","sanadora, misteriosa, de pensamiento independiente","apasionada, idealista y transformadora","profunda, paciente, sabia y serena","guía de los viajeros, compasiva, cierra el ciclo"];
/* Chinese */
const TGT=["Tiempo de apoyarte en tu propia fuerza. Trabajar con independencia y unirte a tus pares te hace bien; también pueden crecer la competencia y la terquedad. Toma tus propias decisiones, pero respeta también el espacio de los demás.",
"Tiempo de compartir y de rivalidad. Tu energía social está alta; con el dinero y lo que te corresponde, en cambio, ten cuidado. Protege tu parte en las sociedades y no te dejes llevar por gastos innecesarios. No prestes dinero; cuida bien tu bolsillo.",
"Tiempo de disfrute y creatividad. Ideal para crear, para la buena comida, los pasatiempos y expresarte con libertad. En esta etapa, actuar como te nace te trae suerte.",
"Tiempo de expresión e ideas nuevas. Tus ideas brillan y tus palabras son afiladas. No discutas con la autoridad ni fuerces las reglas. Pon tu creatividad a trabajar y suaviza lo que vayas a decir.",
"Tiempo de oportunidades y movimiento. Bueno para ganancias inesperadas, el comercio y los contactos sociales. Aprovecha la oportunidad, pero recuerda que el dinero que llega rápido también puede irse rápido.",
"Tiempo de ingresos estables y responsabilidad. Recibes la recompensa de tu esfuerzo; bueno para el presupuesto, la planificación y los pasos firmes. La paciencia y el orden salen ganando.",
"Tiempo de presión y desafío. Una etapa que pide valor; quizá tengas que enfrentar una situación difícil. No te exijas de más, conoce tus límites y no dejes que el conflicto crezca.",
"Tiempo de orden y prestigio. Bueno para trámites oficiales, normas, jefes y responsabilidades. Actuar con rectitud y honestidad te trae un respeto duradero.",
"Tiempo de intuición y de mirar hacia dentro. Bueno para investigar, para saberes poco comunes y para trabajar a solas. Aléjate un poco del bullicio y escucha tu voz interior.",
"Tiempo de apoyo y aprendizaje. Bueno para mentores, mayores de la familia, papeleo y descanso. No dudes en pedir ayuda; en esta etapa el apoyo llega con facilidad."];
/* RELT: reading.js puts the animal name in front of a lower-cased copy ("Cerdo choca con…") and also shows it alone, so each starts with a verb */
const RELT={clash:["Choca con tu rama del día (冲): pueden surgir cambios repentinos, movimiento y algún roce en las relaciones. Aplaza las decisiones importantes.","Choca con tu rama del año: puede haber cambios inesperados en tu entorno, tu familia o tus planes sociales."],combine:["Forma una amistad secreta con tu rama del día (六合): armonía, acuerdo y cercanía.","Forma una amistad secreta con tu rama del año: apoyo de tu entorno."],harm:["Tiene un roce oculto con tu rama del día (害): pueden aparecer pequeños disgustos y malentendidos.","Tiene un roce oculto con tu rama del año: pueden surgir pequeños disgustos en tu entorno."],harmony:["Forma una triple armonía con tu rama del día (三合): colaboración y fluidez.","Forma una triple armonía con tu rama del año: buena sintonía con tu entorno."],same:["Repite tu rama del día (伏吟): viejos temas pueden volver a aparecer.","Repite tu rama del año: un viejo asunto puede regresar."]};
const STAR={peach:["Flor de Durazno","crecen el encanto, la atención y el romance."],noble:["Noble Benefactor","apoyo inesperado y gente dispuesta a ayudar."],horse:["Caballo Viajero","movimiento, viajes y cambios."],acad:["Estrella Académica","suerte para estudiar, los exámenes y la escritura."]};
const DMT=["un gran árbol: erguido, con ganas de crecer, pionero y con principios","enredadera y flor: flexibles, adaptables, crecen a través de los vínculos","el sol: cálido, generoso, ilumina a todos y se deja ver","la luz de una vela: sincera, intuitiva, concentrada e inspiradora","una montaña: firme, confiable, protectora y paciente","la tierra del jardín: nutricia, fértil, práctica y armoniosa","espada y acero: decididos, valientes, justos y afilados","una joya: elegante, meticulosa, estética y valiosa","océano y río: poderosos, libres, siempre en movimiento y de mente amplia","lluvia y rocío: intuitivos, silenciosos, nutricios e inteligentes"];
/* ANIT: noun phrases (gender-neutral) */
const ANIT=["inteligencia, rapidez y olfato para las oportunidades","constancia, paciencia y confiabilidad","valor, pasión y liderazgo","amabilidad, diplomacia y elegancia","fuerza, carisma y determinación","sabiduría, intuición y estrategia","libertad, energía y sociabilidad","creatividad, compasión y sentido estético","ingenio, humor y versatilidad","meticulosidad, honestidad y dedicación al trabajo","lealtad, sentido de la justicia y protección","generosidad, buen corazón y gusto por los placeres de la vida"];
/* Japanese (Kyusei Kigaku, Nueve Estrellas Ki); KT agrees with «carácter» (masculine) */
const KT=["","flexible, intuitivo y adaptable; como el agua, se amolda a las condiciones difíciles.","trabajador, paciente y solidario; la tierra que hace crecer las cosas con esfuerzo.","enérgico, rápido e innovador; el árbol joven que da el primer paso.","armonioso, confiable y buen comunicador; vínculos que se extienden como el viento.","fuerte y central, con madera de liderazgo; la tierra que lo transforma todo.","honorable, responsable y enfocado en sus metas; el cielo que mira desde lo alto.","sociable, alegre y conversador; el metal que disfruta de la vida.","decidido, ahorrador y capaz de dar rumbo a los cambios; firme como una montaña.","brillante, intuitivo y estético; el fuego al que le gusta que lo vean."];
const PALT=["Palacio del Centro («las ocho direcciones cerradas»): quietud y revisión. Mejor cuidar y preparar que empezar cosas grandes.","Palacio del Noroeste: una etapa activa y ambiciosa; apoyo de tus superiores y suerte en el trabajo.","Palacio del Oeste: cosecha, dinero, disfrute y amor; mantén tus gastos con medida.","Palacio del Noreste: cambio y punto de inflexión; hogar, propiedades y reconstrucción.","Palacio del Sur: la cima; atención, honores y visibilidad. También pueden salir a la luz secretos y separaciones.","Palacio del Norte: descanso y energía baja; tiempo de sembrar para el nuevo ciclo.","Palacio del Suroeste: preparación y esfuerzo; tiempo de poner bases con paciencia.","Palacio del Este: comienzo y avance; proyectos nuevos y progresos rápidos.","Palacio del Sureste: confianza, contactos, conversaciones de matrimonio y lugares lejanos; las cosas se encarrilan."];
const KRT={gen:["te nutre","La estrella del día te nutre: un día de apoyo y suerte. Puedes dar hoy un paso importante; las cosas fluirán más fácil de lo que esperas."],same:["comparte tu elemento","La estrella del día comparte tu elemento: un día armonioso y tranquilo. Cuando actúas siendo tú, todo encaja."],drain:["toma de tu energía","Hoy te toca dar energía: un día para ayudar y servir. Apoya a los demás sin agotarte y reserva la noche para descansar."],ctrlByMe:["está bajo tu influencia","Tú llevas el timón del día, pero hace falta esfuerzo. Si no te empecinas y no dejas las cosas a medias, verás resultados."],ctrlMe:["te exige un poco","La estrella del día te exige un poco: ve con cuidado y aplaza las tareas grandes. Hoy dar un paso atrás no es debilidad, es una elección sabia."]};
/* Numerology: [keyword, day, month, year (short), life path] */
const NUM={1:["comienzo","Empieza algo nuevo, da el primer paso. Hoy toma la delantera; no necesitas la aprobación de nadie.","Mes de nuevos comienzos: da el primer paso. La primera mitad del mes es especialmente buena para arrancar un proyecto que venías aplazando.","Primer año de un nuevo ciclo de nueve años: tiempo de sembrar.","Liderazgo e iniciativa: abrir tu propio camino."],
2:["cooperación","Ten paciencia, colabora, escucha. Hoy adaptarte rinde más que forzar; los gestos pequeños abren puertas grandes.","Mes de relaciones y cooperación: no te apresures. Destacan las sociedades y los vínculos cercanos; la paciencia da frutos.","Año de alianzas y paciencia.","Diplomacia: armonía, cooperación e intuición."],
3:["expresión","Habla, escribe, sal a compartir; deja ver tu creatividad. Tu alegría es contagiosa; un encuentro o algo que compartas le dará vida al día.","Un mes sociable y creativo. Aumentan las invitaciones, los encuentros y las ocasiones de expresarte.","Año de expresión, creatividad y vida social.","Expresión: creatividad, comunicación y alegría."],
4:["orden","Planifica, organiza, termina tu trabajo. Hoy la disciplina da frutos; cerrar lo pendiente te deja en paz.","Mes de trabajo y orden: pon bases. Bueno para ordenar el hogar, el trabajo y la salud; agotador pero productivo.","Año de mucho trabajo y de poner bases.","Construcción: orden, esfuerzo y confiabilidad."],
5:["cambio","Sé flexible; ábrete a las sorpresas y a las experiencias nuevas. Salir de la rutina te sienta bien, pero cuidado con las decisiones repentinas.","Un mes movido: viajes y cambios. Ábrete a lo imprevisto; la flexibilidad da frutos.","Año de cambio, libertad y movimiento.","Espíritu libre: cambio, experiencia y movimiento."],
6:["responsabilidad","Dedica tiempo a tu hogar, a tu familia y a tus seres queridos. Hoy apoyar a alguien o cuidar tu casa te da paz.","Mes de responsabilidad y relaciones. La familia y el hogar están en primer plano; quizá alguien necesite tu apoyo.","Año de hogar, familia, responsabilidad y compromiso.","Protección: familia, responsabilidad y compasión."],
7:["introspección","Piensa, investiga, pasa un rato a solas; no decidas con prisa. Hoy el silencio te susurra la respuesta correcta.","Mes de introspección e investigación. No esperes resultados rápidos; buen mes para aprender y reflexionar.","Año de investigación, introspección y especialización.","Búsqueda: profundidad, conocimiento e introspección."],
8:["poder","Día de decisiones y resultados en dinero y trabajo. Usa tu fuerza y negocia, pero no pierdas el equilibrio.","Mes de poder y resultados: destacan el trabajo y el dinero. Es momento de pedir lo que vale tu esfuerzo y de tomar decisiones importantes.","Año de cosecha, dinero y poder.","Gestión: poder, dinero y resultados."],
9:["cierre","Termina, suelta, limpia; no empieces nada nuevo. El mejor día para dejar atrás algo que te desgasta.","Mes de cierre: suelta lo viejo. Termina lo pendiente y haz espacio; guarda los nuevos comienzos para el mes que viene.","Último año del ciclo: completar y soltar.","Humanismo: cierre, compasión y visión amplia."],
11:["intuición","Confía en tu intuición; un día de inspiración. Anota las ideas que te lleguen; hoy tu intuición va más rápido que tu lógica.","Mes de inspiración. Tu intuición está fuerte; destacan los trabajos creativos y espirituales.","Año maestro 11: inspiración e intuición.","Número maestro 11: intuición, inspiración y guía."],
22:["gran construcción","Piensa en grande, construye firme. Un día fuerte para poner las bases de un plan a largo plazo.","Mes de grandes obras. Una etapa fuerte para construir cosas duraderas.","Año maestro 22: año de levantar grandes estructuras.","Número maestro 22: el arte de levantar grandes obras que perduran."],
33:["enseñanza","Comparte y enseña. Transmitir a alguien lo que sabes también te hará bien a ti.","Mes de enseñanza. Una etapa que crece cuanto más compartes.","Año maestro 33.","Número maestro 33: enseñanza y sanación."]};
/* standalone labels; «Occidental», «Védica», «China», «Japonesa» agree with «astrología» */
const PERS={ay:"Signo lunar",yuk:"Signo ascendente",bati:"Occidental",vedik:"Védica",cin:"China",japon:"Japonesa",num:"Numerología",hepsi:"Todo en uno"};
const TOP={ask:"Amor",is:"Trabajo",para:"Dinero",sag:"Energía"};
const TOPS={ask:"Amor",is:"Trabajo",para:"Dinero",sag:"Energía"};
/* topic name (any case) → with article: «el amor», «la salud» */
const TART={"amor":"el amor","trabajo":"el trabajo","dinero":"el dinero","salud":"la salud","salud y energía":"la salud y la energía","energía":"la energía"};
const tA=t=>TART[String(t).toLocaleLowerCase("es")]||lc(t);
/* 5 levels (1–5 dots), 2–3 sentences each; the first sentence is also shown alone, so it stands on its own */
const TLVL={
 ask:["En el amor se siente algo de tensión. Pueden aparecer con facilidad la susceptibilidad, los malentendidos y una sensación de distancia. Deja las conversaciones grandes y las decisiones importantes para un día más tranquilo; ahora los gestos pequeños y cálidos dicen mucho más que las palabras.",
  "En el amor hay un clima sensible; quizá las expectativas no se cumplan y surjan pequeños roces. Ten paciencia y escucha primero a la otra persona. Si vas a dar un paso importante, espera a los días con apoyo.",
  "En el amor hay un clima tranquilo y habitual; no se esperan grandes altibajos. Un buen momento para cuidar tu relación y planear pequeños placeres en pareja. No hay un impulso especial para conocer a alguien nuevo, pero tampoco obstáculos.",
  "En el amor hay un clima cálido y con apoyo; es fácil acercarte y decir lo que sientes. Planea una cita y suma pequeñas sorpresas a tu relación. Si no tienes pareja, en los ambientes sociales te notarán más.",
  "Una etapa con mucho apoyo para el amor: tu encanto está alto y es muy probable que te correspondan. El mejor momento para coquetear, dar el primer paso, tener una conversación importante o avanzar en tu relación. No dejes pasar la oportunidad."],
 is:["En el trabajo el clima está difícil: pueden surgir retrasos, roces y obstáculos inesperados. Si puedes, aplaza las decisiones críticas, las firmas y los nuevos comienzos. En esta etapa, proteger lo que tienes importa más que hacerlo crecer.",
  "En el trabajo toca avanzar con prudencia. Revisa los detalles dos veces, escribe con claridad y piensa antes de prometer. Sigue con tu rutina; deja los grandes movimientos para los días con apoyo.",
  "En el trabajo hay un ritmo habitual; las tareas de rutina van bien. Bueno para planificar, poner orden y terminar lo pendiente. No hay un viento especial a favor, pero tampoco obstáculos.",
  "Una etapa productiva para el trabajo: puedes llevar tus planes a la práctica y ver la recompensa de tu esfuerzo. Buena para reuniones, propuestas y tareas nuevas. No temas hacerte visible.",
  "Una etapa muy fuerte para el trabajo: tiempo de visibilidad, apoyo y resultados. Uno de los mejores momentos para conversaciones importantes, una propuesta, un ascenso o empezar un trabajo nuevo. Pon tus metas en grande."],
 para:["En el dinero, una etapa que pide atención: puede surgir un gasto inesperado o un pago que se retrasa. Mantente lejos de las grandes compras y ventas, de prestar dinero y de los negocios arriesgados. En esta etapa, proteger tu presupuesto es tu mayor ganancia.",
  "Una etapa para ir con prudencia en el dinero. Sé fiel a tu presupuesto y aplaza las compras impulsivas. Revisa con atención los pagos y los contratos.",
  "En el dinero hay un clima equilibrado y habitual. Revisa tus ingresos y tus gastos y ahorra un poco. No se ve ni una gran oportunidad ni un gran aprieto.",
  "Una etapa con apoyo para el dinero: son posibles las ganancias, las buenas compras y los acuerdos útiles. Pide lo que te deben, habla de precios, vende. Aprovecha las oportunidades, pero con medida.",
  "Una etapa muy fuerte para el dinero: destacan las ganancias, las oportunidades y los buenos acuerdos. Uno de los momentos con más apoyo para una venta, una nueva fuente de ingresos o una compra importante. Aun así, decide con cálculo."],
 sag:["Tu energía está baja en esta etapa: quizá sientas cansancio, duermas mal o te falten ganas. Prioriza el descanso, no te exijas y aligera tu agenda. Ahora lo mejor es moverte poco, pero con regularidad.",
  "Tu energía sube y baja en esta etapa; un día te sientes bien y al siguiente notas el cansancio. Cuida tu sueño, tus comidas y tu rutina diaria. Reparte las agendas pesadas entre los días con apoyo.",
  "Tu energía está en su nivel habitual. Basta con mantener tu rutina; no se ve una gran subida ni una gran bajada. Las caminatas cortas y el sueño regular mantienen el equilibrio.",
  "Tu energía está bien en esta etapa; moverte, hacer deporte y pasar tiempo al aire libre te resulta fácil. Un buen momento para reforzar hábitos saludables. También puedes usar esta energía para terminar lo que venías aplazando.",
  "Tu energía está muy alta en esta etapa: tu vitalidad y tu entusiasmo son fuertes. El momento ideal para empezar un deporte o una rutina de salud. Solo cuida de no excederte."]};
const SAGNOT="El apartado de energía describe tu ritmo de descanso y movimiento; no es una predicción médica. Para cualquier decisión de salud, consulta a tu médico.";
/* a planet passing through a house: short effect phrase (houses 1–12); report.js adds the full stop */
const HT={
 "Güneş":["vitalidad y confianza en alza","el dinero y los ingresos en el foco","mensajes, trayectos cortos y aprendizaje ágiles","el hogar y la familia primero","brillan el disfrute, el amor y la creatividad","el orden del trabajo y los hábitos de salud en el foco","las relaciones y las sociedades en el foco","el dinero compartido y los temas profundos en agenda; la energía puede bajar","estudios, viajes y grandes planes","carrera y visibilidad en su punto más alto","amistades, equipo y oportunidades de ganar","descanso y mundo interior; energía baja"],
 "Venüs":["crecen el encanto y la armonía","apoyo para el dinero y las compras agradables","palabras dulces y encuentros agradables","paz en casa y ganas de embellecerla","apoyo para el amor, el coqueteo y el disfrute","armonía y pequeños placeres en el trabajo","armonía y cercanía en las relaciones","la intimidad se profundiza; apoyo del dinero compartido","disfrute en lugares lejanos o de viaje","simpatía y apoyo en el trabajo","conocer gente y ganancias entre amistades","sentimientos ocultos y romance silencioso"],
 "Mars":["energía alta, pero cuidado con la prisa y los arrebatos","los gastos se aceleran","palabras afiladas y tráfico; habla con calma","tensión en casa o energía para reformas","crece la pasión, y también la rivalidad","mucho trabajo; ojo con el cansancio","cuidado con las discusiones en la relación","negocios arriesgados y cansancio; ve con prudencia","planes audaces y viajes","impulso y competencia en la carrera","movimiento y metas comunes en el equipo","energía hacia dentro; date tiempo para descansar"],
 "Jüpiter":["crecimiento personal y optimismo","ganancias y crecimiento material","oportunidades a través del aprendizaje, la escritura y tu entorno cercano","crecimiento en el hogar, la familia y las propiedades","suerte en el amor, el disfrute y la creatividad","apoyo en el trabajo, recuperación en la salud","suerte en las relaciones y las sociedades","apoyo de los recursos compartidos y del crédito","estudios, el extranjero y el panorama general","ascenso en la carrera","crecen tu círculo, tu equipo y tus ingresos","paz interior y una protección que no se ve"],
 "Satürn":["la responsabilidad pesa más; cuida tu descanso","tiempo de presupuesto ajustado","seriedad y esfuerzo en la comunicación","más responsabilidad en el hogar y la familia","seriedad en el amor, menos caprichos","aumenta la carga de trabajo; no agotes tu cuerpo","prueba y compromiso en las relaciones","prudencia con las deudas y el dinero compartido","disciplina en los estudios y las creencias","ascenso a base de esfuerzo en la carrera","selectividad en tu círculo; ganancias a largo plazo","cansancio y retiro; date permiso para descansar"]};
/* why-texts */
const PNAT={"Güneş":"El Sol lleva luz y atención al área donde está; esos temas se colocan solos en el centro de tu vida.",
 "Venüs":"Venus lleva armonía, disfrute y encanto al área que recorre; allí las cosas fluyen con más dulzura y facilidad.",
 "Mars":"Marte trae energía y velocidad al área que recorre; pone las cosas en marcha, pero también puede traer prisa, roces y cansancio.",
 "Jüpiter":"Júpiter agranda y abre puertas; durante cerca de un año, la casa donde está es el lugar por donde llegan las oportunidades.",
 "Satürn":"Saturno frena y pone a prueba; en su casa pide esfuerzo, paciencia y responsabilidad, y su recompensa llega tarde pero dura."};
const PTOP={
 "Güneş":{ask:["En el amor es más fácil hacerte notar y expresarte; no dudes en dar el primer paso.","En la relación, cuidado con los choques de orgullo; elige el acuerdo antes que tener la razón."],is:["En el trabajo aumenta tu visibilidad; bueno para mostrar tu esfuerzo y hablar con tus superiores.","En el trabajo tu atención puede dispersarse; simplifica tus prioridades."],para:["Prestas más atención al dinero; buen momento para revisar ingresos y gastos.","No pierdas de vista los gastos; aplaza las compras grandes."],sag:["La vitalidad está alta; el deporte y el tiempo al aire libre te sientan bien.","Como la luz del Sol se vuelve hacia dentro, tu energía puede bajar; prioriza el sueño y el descanso."]},
 "Venüs":{ask:["Tu encanto crece; una etapa preciosa para citas, coqueteo y para endulzar la relación.","Tus sentimientos miran hacia dentro; para mostrar tu amor funcionan mejor los gestos pequeños y silenciosos."],is:["En el trabajo hay armonía y simpatía; bueno para colaborar y negociar.","En el trabajo el disfrute puede pasar al primer plano; no descuides la disciplina."],para:["En el dinero hay oportunidades agradables y buenas compras; eso sí, también pueden aumentar los gastos por placer.","Cuidado con los gastos por placer."],sag:["Bueno para cuidarte, disfrutar de buena comida y descansar.","Que la comodidad no se convierta en pereza."]},
 "Mars":{ask:["Crecen la pasión y el valor; te dan el impulso para abrirte con quien te gusta.","Puede haber discusiones e impaciencia en la relación; evita las palabras duras."],is:["En el trabajo tu energía y tu capacidad de competir están altas; bueno para terminar tareas difíciles.","La prisa y los roces pueden estropear las cosas; no entres en discusiones."],para:["Hay ocasión de moverte rápido con el dinero, pero no corras riesgos innecesarios.","Pueden aumentar los gastos repentinos e impulsivos; sé fiel a tu presupuesto."],sag:["Tu energía está alta; ideal para el deporte, pero sin excesos.","Puede haber cansancio y tensión; ve con cuidado y no descuides el descanso."]},
 "Merkür":{ask:["Los mensajes y las charlas alimentan la relación; bueno para abrir tu corazón.","Puede haber malentendidos; ten las conversaciones importantes cara a cara."],is:["Los mensajes, las reuniones y los acuerdos se vuelven más fáciles.","Puede haber fallos de comunicación y retrasos; revisa tus documentos."],para:["Bueno para el comercio, la negociación y las compras.","Lee con atención las facturas y los contratos."],sag:["La mente está despierta; las caminatas y el movimiento suave te sientan bien.","Tu mente puede cansarse y el sueño puede costar; reduce el tiempo frente a la pantalla."]},
 "Jüpiter":{ask:["La puerta de la suerte está abierta para el amor: se favorecen los nuevos encuentros y el crecimiento de la relación.","Las expectativas son altas; no exageres en la relación."],is:["En el trabajo hay crecimiento, ascensos u ofertas nuevas; aparece gente que te apoya.","No asumas demasiado trabajo; cuida las promesas que haces."],para:["Una de las áreas con más apoyo para las ganancias y el crecimiento material.","El exceso de optimismo puede aumentar los gastos."],sag:["Hay apoyo para recuperarte y sanar; empezar hábitos saludables resulta más fácil.","Cuida de no excederte: con la comida, el trabajo o los gastos."]},
 "Satürn":{ask:["La relación gana seriedad y compromiso; bueno para dar pasos duraderos.","En el amor puede haber distancia, frialdad o una prueba; la paciencia y hablar con franqueza ayudan."],is:["En el trabajo logras resultados duraderos con esfuerzo; bueno para planes a largo plazo.","En el trabajo hay carga y retrasos; divide tus tareas en partes pequeñas."],para:["Se favorecen el ahorro a largo plazo y los ingresos estables.","Etapa de presupuesto ajustado; recorta los gastos innecesarios."],sag:["Una rutina diaria disciplinada te sienta bien.","Puede haber cansancio y sensación de pesadez; cuida tus horarios de sueño y descanso."]}};
const DSTX=["","Un día de 1 Agua Blanca: trae la energía de la intuición, la cercanía y el descanso. Bueno para conversaciones profundas y tareas tranquilas.","Un día de 2 Tierra Negra: trae la energía del esfuerzo y el apoyo. Bueno para el trabajo paciente, las tareas de la casa y ayudar a los demás.","Un día de 3 Madera Jade: trae la energía de los comienzos y la rapidez. Empezar algo nuevo y ponerte en marcha resulta fácil.","Un día de 4 Madera Verde: trae la energía de la confianza y los vínculos. Bueno para las relaciones, los acuerdos y el contacto con lugares lejanos.","Un día de 5 Tierra Amarilla: trae una energía fuerte pero pesada. No hagas grandes cambios; ordena lo que ya tienes entre manos.","Un día de 6 Metal Blanco: trae la energía de la responsabilidad y el liderazgo. Bueno para reuniones importantes y trámites oficiales.","Un día de 7 Metal Rojo: trae la energía del disfrute, el dinero y la conversación. Bueno para encuentros, compras y celebraciones.","Un día de 8 Tierra Blanca: trae la energía del cambio y la acumulación. Bueno para propiedades, ahorro y reorganizar.","Un día de 9 Fuego Púrpura: trae la energía de la visibilidad y la intuición. Es fácil llamar la atención, pero también pueden salir a la luz discusiones y separaciones."];
const VARAX=["Día del Sol (domingo): día de liderazgo, trámites oficiales y visibilidad. En la tradición védica, hoy resultan más fáciles los asuntos con la autoridad.","Día de la Luna (lunes): destacan las emociones, la familia y el descanso. Bueno para cuidar las relaciones cercanas y las tareas de la casa.","Día de Marte (martes): energía de valor y de terminar tareas. Bueno para el trabajo físico y la competencia, pero cuidado con las discusiones.","Día de Mercurio (miércoles): día de mensajes, comercio y aprendizaje. Los acuerdos, las compras y el papeleo resultan más fáciles.","Día de Júpiter (jueves): día de estudios, consejo y buenas obras. Bueno para dar pasos en temas de dinero y crecimiento.","Día de Venus (viernes): día de amor, arte y disfrute. El día más propicio de la semana para una cita, un regalo o dedicar tiempo a las cosas bellas.","Día de Saturno (sábado): día de disciplina, trabajo duro y paciencia. Bueno para tareas a largo plazo, pesado para planes de ocio."];
const LOVEX={E:"En la tradición china, en la carta de un hombre las estrellas de la riqueza (偏財, 正財) representan a la pareja. Los días y meses en que llega esta estrella, el amor se aviva y es más fácil conocer a alguien y acercarse.",K:"En la tradición china, en la carta de una mujer las estrellas de autoridad (七殺, 正官) representan a la pareja. Los días y meses en que llega esta estrella, el amor se aviva y es más fácil conocer a alguien y acercarse."};
const NUMT={1:{ask:"En el amor, da tú el primer paso; buen momento para conocer a alguien nuevo.",is:"Una energía fuerte para empezar un proyecto o un trabajo nuevo.",para:"Bueno para poner en marcha una nueva idea de ingresos; decidir por tu cuenta resulta fácil.",sag:"Bueno para empezar un deporte o un hábito de salud."},
2:{ask:"En el amor, la suavidad y la escucha dan frutos; una energía armoniosa para la relación.",is:"Destacan el trabajo en equipo y la colaboración; no te apresures.",para:"Las sociedades y lo compartido están en agenda; deja que las grandes decisiones esperen.",sag:"La sensibilidad emocional puede reflejarse en el cuerpo; un ritmo tranquilo te sienta bien."},
3:{ask:"Una energía sociable y alegre; buena para coquetear y para citas divertidas.",is:"Brillas en presentaciones, textos y comunicación.",para:"Pueden aumentar los gastos por placer; de los ambientes sociales pueden salir oportunidades.",sag:"La alegría y el movimiento elevan tu energía; procura no dispersarte."},
4:{ask:"En el amor destacan la confianza y la estabilidad; más pasos firmes que romance.",is:"El trabajo planificado y disciplinado da frutos.",para:"Bueno para hacer un presupuesto y ahorrar con regularidad.",sag:"Muy bueno para crear una rutina regular; cuidado con el exceso de trabajo."},
5:{ask:"Una energía movida y llena de sorpresas; muchas posibilidades de conocer gente nueva.",is:"Hacen falta cambio y flexibilidad; ábrete a las oportunidades inesperadas.",para:"Cuidado con los gastos repentinos y las decisiones arriesgadas.",sag:"El movimiento y los viajes te sientan bien; el desorden puede cansarte."},
6:{ask:"Destacan el hogar, la familia y el compromiso; una energía cálida y protectora para la relación.",is:"Tiempo de asumir responsabilidades y apoyar a los demás.",para:"Pueden aparecer gastos para la casa y la familia.",sag:"Dale a tu propio cuidado la misma importancia que al cuidado de los demás."},
7:{ask:"Una energía introspectiva; tus ganas de estar a solas pueden sentirse como distancia en la relación.",is:"Bueno para investigar, aprender y pensar a fondo; no esperes resultados rápidos.",para:"No tomes decisiones de dinero con prisa; investiga y espera.",sag:"El descanso, el sueño y el silencio son la medicina de este número."},
8:{ask:"Una energía fuerte y decidida; cuidado con las ganas de controlar en la relación.",is:"Una energía fuerte para lograr resultados, dirigir y tomar decisiones importantes.",para:"El número más fuerte para las decisiones de dinero y de negocios; oportunidad de ganancias y acuerdos.",sag:"Un ritmo alto puede cansarte; usa tu fuerza con equilibrio."},
9:{ask:"Energía de cierre y perdón; buena para cerrar un tema del pasado.",is:"Termina lo pendiente; no empieces trabajos nuevos.",para:"Tiempo de limpiar lo viejo; no es buen momento para nuevas inversiones.",sag:"Energía de soltar y limpiar; el cansancio es normal, descansa."}};
NUMT[11]=NUMT[2];NUMT[22]=NUMT[4];NUMT[33]=NUMT[6];
const GOCHX=(p,h,g)=>`${cap(GOCH[p][g?0:1])} En la tradición védica, ${A(p)} en la casa ${h} contando desde el signo lunar se considera ${g?"favorable":"desafiante"}.`;
/* summary paragraph templates */
const SUM={pos:(t,lab)=>`El mayor apoyo para ${tA(t)}: ${lab}.`,neg:lab=>`Lo que pone un poco a prueba: ${lab}.`,none:"En este tema no hay ahora una influencia fuerte; todo sigue su curso habitual.",
 bestD:d=>`Tus días con más apoyo: ${d}.`,hardD:d=>`Días para ir con más cuidado: ${d}.`,bestM:m=>`Tus mejores meses: ${m}.`,hardM:m=>`Meses para ir con más cuidado: ${m}.`,next:d=>`En los próximos días, tu mejor día para esto es el ${lc(d)}.`,
 tip:{ask:"Si planeas una cita o una conversación importante, elige un momento con apoyo.",is:"Pon las reuniones, las propuestas y los comienzos importantes en momentos con apoyo.",para:"Deja las compras y ventas, los cobros y las conversaciones de precio para los momentos con apoyo.",sag:"Reparte las agendas intensas en los momentos con apoyo; en los más difíciles, prioriza el descanso."}};
const ord=n=>"º";
/* short reason labels: no colon inside the first part (reading.js brief() cuts the label at the first ":" ";" "·") */
const R_={moonH:h=>`Luna en la casa ${h} (${MHS[h-1]})`,plH:(p,h)=>`${pn(p)} en la casa ${h}: ${HT[p][h-1]}`,asp:(tr,nat,type)=>`${pn(tr)} ${aspL(type)} ${natN(nat)}`,
 tara:(ta,nm)=>`Luna en la tara ${nm} (${TARATR[ta]})`,chandra:"Día de Chandrashtama",goch:(p,h,g)=>`${pn(p)} en la casa ${h} desde tu signo lunar (${g?"favorable":"desafiante"})`,vara:wd=>VARA[wd].split(":")[0],sadeSati:"Periodo de Sade Sati",tg:(nm,zh)=>`Influencia de ${nm} (${zh})`,
 rel:(r,y)=>`${{clash:"Choque",combine:"Amistad secreta",harm:"Roce oculto",harmony:"Triple armonía",same:"Repetición"}[r]} con tu rama del ${y?"año":"día"}`,star:k=>STAR[k][0],kr:k=>`La estrella del día ${KRT[k][0]}`,ds:nm=>`La estrella del día es ${nm}`,
 pal:(p,y)=>`Palacio ${de("el "+p)} este ${y?"año":"mes"}`,num:(lbl,n)=>`${{"gün":"Día","ay":"Mes","yıl":"Año"}[lbl]||cap(lbl)} personal ${n} (${NUM[n]?NUM[n][0]:""})`,sysTop:(sys,txt)=>`${sys}: ${txt}`};
/* yearly texts */
const NUMY={1:"Comienza un nuevo ciclo de nueve años. Las semillas que siembres ahora marcan los años que vienen: el año justo para un trabajo nuevo, hábitos nuevos y un rumbo nuevo. Muévete con independencia y da el paso que venías aplazando.",
2:"Año de paciencia y cooperación. Lo que empezaste el año pasado crece despacio; destacan las relaciones, las sociedades y los detalles. Escuchar rinde más que forzar.",
3:"Año de expresión y vida social. Bueno para escribir, hablar, crear y hacerte visible. Procura no dispersarte; reúne tu energía en unos pocos proyectos.",
4:"Año de trabajo y de poner bases. Ideal para el orden, el presupuesto, una rutina de salud y construir algo sólido. Es agotador, pero da resultados duraderos.",
5:"Año de cambio y libertad. Viajes, mudanzas, gente nueva y oportunidades inesperadas. Sé flexible, pero no tomes decisiones dispersas.",
6:"Año de responsabilidad, hogar y relaciones. Destacan la familia, la vida en casa, el compromiso y el apoyo a los demás. Las relaciones se vuelven más serias.",
7:"Año de introspección y especialización. Investigar, estudiar, buscar sentido y escucharte. Un año de profundidad más que de ganancias rápidas.",
8:"Año de poder, dinero y resultados. La recompensa de tu esfuerzo, ascensos, grandes trabajos y decisiones financieras. Usa tu fuerza con equilibrio.",
9:"Año de cierre del ciclo. Termina lo que tiene que terminar, haz limpieza de cosas y de relaciones, y haz espacio. Guarda los grandes comienzos para el año que viene.",
11:"Año maestro 11: año de inspiración e intuición. Lleva la paciencia del 2, pero con una vibración más alta; cuida tus nervios.",
22:"Año maestro 22: año de levantar grandes estructuras. Lleva el esfuerzo del 4, pero a mayor escala; propicio para una obra duradera.",
33:"Año maestro 33: año de enseñanza y sanación."};
const TAISUI={same:"El año de tu propio signo (本命年): un año de cambios y pruebas; la tradición aconseja prudencia y sencillez este año.",clash:"Un año que choca con tu signo (沖太歲): puede haber mudanzas, cambios de trabajo o cambios inesperados en las relaciones; cuidado con las decisiones repentinas.",harm:"Un año de roce oculto con tu signo (害太歲): cuidado con los pequeños disgustos y los chismes.",combine:"Un año de amistad secreta con tu signo (六合): un año de apoyo y armonía.",harmony:"Un año de triple armonía con tu signo (三合): apoyo y fluidez de tu entorno.",none:"El animal del año es neutral con tu signo: no hay un choque ni una armonía especiales."};
const YRELT={same:"La rama del año coincide con tu rama del día: vuelven viejos temas.",clash:"La rama del año choca con tu rama del día: un año de cambios en el hogar, en las relaciones o en tu forma de vivir.",harm:"La rama del año tiene un roce oculto con tu rama del día: pequeños disgustos en las relaciones cercanas.",combine:"La rama del año es amiga secreta de tu rama del día: armonía y apoyo en las relaciones cercanas.",harmony:"La rama del año está en triple armonía con tu rama del día: las cosas avanzan con fluidez."};
const ECL={"Güneş":"se abre la puerta a un nuevo comienzo","Ay":"un cierre, un resultado o un punto culminante emocional"};
/* masculine: they agree with «eclipse» and go after the noun («eclipse solar total») */
const ETYPE={total:"total",annular:"anular",partial:"parcial",penumbral:"penumbral",hybrid:"híbrido"};
const BRIEF_ABL={ay:"tu lectura del signo lunar",yuk:"tu lectura del signo ascendente",bati:"tu carta occidental",vedik:"tu carta védica",cin:"tu carta china",japon:"tu carta de las Nueve Estrellas Ki",num:"tus números"};
/* fdw() dates arrive capitalised («Jueves, 17 de diciembre», for headings): lc() inside running text */
const BRIEF={title:"En resumen",
 mood:{gun:["Hoy es un día un poco pesado; ve despacio y con cuidado.","Hoy es un día equilibrado y tranquilo.","Hoy la corriente está de tu lado."],hafta:["Esta semana pide paciencia; da tus pasos despacio.","Esta semana se presenta equilibrada y tranquila.","Esta semana la corriente está de tu lado."],ay:["Este mes pide paciencia; no te exijas de más.","Este mes se presenta equilibrado y tranquilo.","Este mes la corriente está de tu lado."],yil:["Este año pide esfuerzo y paciencia.","Este año se presenta equilibrado; los altibajos se quedan en una medida normal.","Este año la corriente está, en general, de tu lado."]},
 best:t=>`Tu área más luminosa es ${tA(t)}.`,why:f=>`La razón: ${f}.`,whyP:k=>`Esto también se apoya en ${BRIEF_ABL[k]}.`,
 worst:t=>`${cap(tA(t))} pide un poco de cuidado.`,whyN:f=>`Detrás de esto: ${f}.`,whyNP:k=>`También se ve en ${BRIEF_ABL[k]}.`,
 calm:{gun:"No se ve nada que te ponga a prueba; vive el día a tu ritmo.",hafta:"No se ve nada que te ponga a prueba; vive la semana a tu ritmo.",ay:"No se ve nada que te ponga a prueba; vive el mes a tu ritmo.",yil:"No se ve nada que te ponga a prueba; vive el año a tu ritmo."},
 mild:t=>`Puede haber pequeños vaivenes en ${tA(t)}, pero nada serio.`,
 use:x=>`Aprovecha la ocasión: ${x}.`,
 bestAct:{ask:"dedica tiempo a tus seres queridos, abre tu corazón, planea una cita",is:"termina una tarea importante, presenta tu propuesta, déjate ver",para:"revisa tu presupuesto, pide lo que te deben, negocia bien",sag:"muévete un poco, duerme bien, cuida tu cuerpo"},
 worstAct:{ask:"No hagas grande un pequeño disgusto; deja ir la susceptibilidad.",is:"No apresures las grandes decisiones ni las firmas.",para:"No te dejes llevar por los gastos impulsivos y no prestes dinero.",sag:"No te agotes y no aplaces el descanso."},
 flat:"Ningún área destaca; sigue tu rutina y avanza a pasos pequeños.",
 days:(b,w)=>`Tu mejor día es el ${lc(b)}${w?`, y el día para ir con más cuidado, el ${lc(w)}`:""}.`,months:(b,w)=>`Tus mejores meses: ${b}${w?`; los meses para ir con más cuidado: ${w}`:""}.`};
const UI={kinds:{gun:"Diario",hafta:"Semanal",ay:"Mensual",yil:"Anual",dogum:"Carta natal"},
 yearMood:"El clima del año",topics:"Amor, trabajo, dinero, energía",why:"¿Por qué?",summary:"Resumen",best:"Con más apoyo",hard:"Con cuidado",bestDays:"Días con más apoyo",hardDays:"Días para ir con cuidado",bestMonths:"Meses con más apoyo",hardMonths:"Meses para ir con cuidado",
 monthly:"Mes a mes",general:"General",showGeneral:"Mostrar también la lectura general",yearFx:"Las influencias principales del año",slow:"Planetas lentos",eclipses:"Eclipses",retro:"Retrogradaciones",sr:"Revolución solar (carta de cumpleaños)",prof:"Casa del año (profección)",outer:"Grandes tránsitos",
 dasha:"Periodos dasha",goch:"Júpiter, Saturno y Rahu",yearPillar:"El pilar del año",luck:"Periodo de suerte de 10 años",monthPillars:"Pilares de los meses",palYear:"El palacio del año",palMonths:"Los palacios de los meses",pYear:"Tu año personal",pMonths:"Meses personales",
 noTimeYuk:s=>`Como no hay hora de nacimiento, en lugar del signo ascendente se usó tu signo solar, ${s}.`,rangeY:"todo el año",tpMood:t=>`El clima ${de(tA(t))}`,
 noNatalTopic:p=>`La perspectiva «${p}» no tiene una lectura natal por temas. Puedes elegir Occidental, Signo ascendente, China o Todo en uno; o elegir un periodo para ver los temas desde esta mirada.`,
 calNote:"En los calendarios chino y japonés el año empieza alrededor del 4 de febrero; enero sigue bajo la influencia del año anterior.",
 luckNeedsSex:"Para los periodos de suerte de 10 años, puedes elegir un género en el formulario de la izquierda (opcional).",
 yukNote:"En la vista del signo ascendente, las casas se cuentan signo por signo: tu signo ascendente es la casa 1 y el signo siguiente, la casa 2. Es el método de los horóscopos clásicos de los periódicos."};
/* names used by the Eastern systems (keys as in eastern.js) */
const ANI=["Rata","Buey","Tigre","Conejo","Dragón","Serpiente","Caballo","Cabra","Mono","Gallo","Perro","Cerdo"];
const ANITR=["Fare","Öküz","Kaplan","Tavşan","Ejderha","Yılan","At","Keçi","Maymun","Horoz","Köpek","Domuz"];
const EL=["Madera","Fuego","Tierra","Metal","Agua"];
const NAKL=["Ashwini","Bharani","Krittika","Rohini","Mrigashira","Ardra","Punarvasu","Pushya","Ashlesha","Magha","Purva Phalguni","Uttara Phalguni","Hasta","Chitra","Swati","Vishakha","Anuradha","Jyeshtha","Mula","Purva Ashadha","Uttara Ashadha","Shravana","Dhanishta","Shatabhisha","Purva Bhadrapada","Uttara Bhadrapada","Revati"];
const TARL=["Janma","Sampat","Vipat","Kshema","Pratyari","Sadhaka","Vadha","Mitra","Param Mitra"];
const NM={pl:PN,yy:["Yang","Yin"],ani:ANI,
 stn:["Madera Yang","Madera Yin","Fuego Yang","Fuego Yin","Tierra Yang","Tierra Yin","Metal Yang","Metal Yin","Agua Yang","Agua Yin"],
 el:EL,
 tg:["Amigo","Robo de Riqueza","Dios de la Comida","Oficial Herido","Riqueza Indirecta","Riqueza Directa","Siete Asesinos","Oficial Directo","Recurso Indirecto","Recurso Directo"],
 kn:["","1 Agua Blanca","2 Tierra Negra","3 Madera Jade","4 Madera Verde","5 Tierra Amarilla","6 Metal Blanco","7 Metal Rojo","8 Tierra Blanca","9 Fuego Púrpura"],
 pal:["Centro","Noroeste","Oeste","Noreste","Sur","Norte","Suroeste","Este","Sureste"],
 dir:{"Kuzey":"norte","Güney":"sur","Doğu":"este","Batı":"oeste","Kuzeydoğu":"noreste","Güneybatı":"suroeste","Kuzeybatı":"noroeste","Güneydoğu":"sureste","Merkez":"centro"},
 nak:NAKL,tara:TARL};
/* article helpers: animal («la Rata», «el Buey»; Turkish names accepted), element («la Madera», «el Agua»), star («la Flor de Durazno») */
const ANIF=["Rata","Serpiente","Cabra"];
const artA=a=>{let s=String(a);const i=ANITR.indexOf(s);if(i>=0)s=ANI[i];return ANI.indexOf(s)<0?s:(ANIF.indexOf(s)>=0?"la ":"el ")+s};
const artE=e=>{const s=String(e);return s==="Madera"||s==="Tierra"?"la "+s:EL.indexOf(s)>=0?"el "+s:s};
const STF=["Flor de Durazno","Estrella Académica"],STM=["Noble Benefactor","Caballo Viajero"];
const artS=n=>STF.indexOf(n)>=0?"la "+n:STM.indexOf(n)>=0?"el "+n:n;
const delP=p=>de("el "+p);/* «del Noroeste», «del Centro» */
const yrs=a=>a===1?"a 1 año":`a los ${a} años`;
/* V0.8: sentence templates used inside the reading engine (reading.js). Planet and sign names arrive as Turkish keys;
   dasha lords, rulers and similar arrive already as Spanish names (pn), A() accepts both. */
const TX={
 yukAsc:"tu signo ascendente",yukSun:"tu signo solar",lblMoon:"tu signo lunar",
 loveE:"Estrella de la riqueza (la estrella de la pareja en la carta de un hombre)",loveK:"Estrella de autoridad (según la regla antigua, la estrella de la pareja en la carta de una mujer)",
 annM:a=>` (mes ${de(artA(a))})`,annY:a=>` (año ${de(artA(a))})`,
 moonIng:(t,to,h2,mhs)=>`La Luna pasa ${DAT[to]} a las ${t}; en la segunda mitad del día destaca el tema de la casa ${h2} (${mhs}).`,
 own1Moon:"La Luna recorre tu propio signo lunar: un día de renovación emocional; escucha tu voz interior.",own1Sun:"La Luna recorre tu signo: un día para volver a ti y renovarte.",
 mhHead:(loc,lbl,mh,mhs)=>`Luna ${loc}, en la casa ${mh} contando desde ${lbl}: ${mhs}`,
 batiMoon:(h,dom)=>`Hoy la Luna recorre la casa ${h} de tu carta natal (${dom}).`,batiMoon2:(h,dom)=>`La Luna recorre la casa ${h} de tu carta natal (${dom}).`,
 bg:"De fondo: ",slowAsp:(tr,nat,type)=>`${pn(tr)} ${aspL(type)} ${natN(nat)}`,batiHead:(h,mhs)=>`Luna en tu casa ${h}: ${mhs}`,
 vedMoon:(nk,n,tara,tr)=>`Hoy la Luna está en el nakshatra ${nk}; contando desde tu estrella natal, es la tara ${n}, ${tara} (${tr}).`,vedMoon2:(nk,n)=>`Hoy la Luna está en el nakshatra ${nk}; contando desde tu estrella natal, es la tara ${n}.`,
 dayPl:t=>`Planeta del día: ${t}`,dasha:(a,b,c,f1,f2)=>`Periodo: periodo mayor ${de(A(a))}, subperiodo ${de(A(b))}, periodo corto ${de(A(c))} (${f1} – ${f2}).`,
 vedHead:(tara,tr,ch)=>`Tara ${tara} (${tr})${ch?" · Chandrashtama":""}`,
 cinDay:(pil,stn,ani,tg,tgz)=>`El pilar del día es ${pil} (${ani} de ${stn}). Para ti, su tallo celestial es ${tg} (${tgz}):`,cinDay2:(pil,tg)=>`El pilar del día es ${pil}; para ti, su tallo celestial es ${tg}.`,
 dayAnimal:a=>`El animal del día es ${artA(a)}.`,
 starDay:(n,t)=>`Día ${de(artS(n))}: ${t}`,monthMood:t=>`El clima general del mes: ${t}`,cinHead:(pil,ani,tg,cl)=>`Día ${pil} (${ani}): ${tg}${cl?" · choque":""}`,
 jpStar:(ks,kn,me)=>`La estrella del día es ${ks} (${kn}); tu estrella es ${me}.`,jpStar2:(kn,me)=>`La estrella del día es ${kn}; tu estrella es ${me}.`,thisMonth:t=>`El clima de este mes: ${t}`,jpHead:(ks,t)=>`Estrella del día ${ks}: ${t}`,
 numHead:(n,k)=>`Día personal ${n}: ${k}`,numDay:n=>`Tu día personal es el ${n}.`,numPMY:(pm,a,py,b)=>`Mes personal ${pm} (${a}), año personal ${py} (${b}).`,
 headK:(kind,pers)=>`${kind} · ${pers}`,
 noMove:"En esta etapa no hay ningún movimiento que influya claramente en este tema; todo sigue su curso habitual.",
 kGun:"Diario",kHafta:"Semanal",kAy:"Mensual",dayMoodAll:"El clima general del día",dayMood:"El clima del día",weekMood:"El clima de la semana",monthMoodT:"El clima del mes",nextDays:"Los próximos días",strongest:p=>`Señal más fuerte, ${p}:`,
 bgRow:(p,loc,h)=>`${pn(p)} ${loc}, casa ${h}`,bgChg:(p,lb,h,dom,pv)=>`${As(p)} entró en la casa ${h}${lb?" contando desde "+lb:""} (${dom}): ${pv}`,dayBg:"El fondo del día",
 thDay:"Día",thAll:"General",wkBest:(a,b)=>`Día con más apoyo: <b>${lc(a)}</b>. Día para ir con más cuidado: <b>${lc(b)}</b>.`,qLine:(qn,loc,h,dom)=>`${qn} ${loc}, en tu casa ${h} (${dom}).`,
 ingH:(p,s,h)=>`${As(p)} pasa ${DAT[s]}, a tu casa ${h}.`,ing:(p,s)=>`${As(p)} pasa ${DAT[s]}.`,stat:(p,r)=>`${As(p)} ${r?"empieza su movimiento retrógrado":"vuelve al movimiento directo"}`,mercWarn:". Cuidado con los retrasos en mensajes, contratos y tecnología",
 chDays:l=>`Días de Chandrashtama: ${l}. No pongas comienzos importantes en estos días.`,dashaW:(a,b,c,t)=>`Periodo: ${a} / ${b} / ${c}. Destacan ${t}.`,
 clashDays:l=>`Días de choque: ${l}.`,nobleDays:l=>`Días del Noble Benefactor: ${l}.`,jpDays:l=>`Días en que tu estrella recibe apoyo: ${l}.`,numWeek:(pm,t)=>`Esta semana, mes personal ${pm}: ${t}`,wkHl:"Lo más destacado de la semana",
 moBest:(a,b)=>`Días con más apoyo: ${a}. Días para ir con cuidado: ${b}.`,
 moSun:(lb,h1,d1,h2,d2,pv)=>`A principios de mes el Sol está en la casa ${h1} contando desde ${lb} (${d1})${h2?`, y desde mediados de mes, en la casa ${h2} (${d2})`:""}: ${pv}`,plInH:(p,h,dom,pv)=>`${pn(p)} en la casa ${h} (${dom}): ${pv}`,
 moLun:(qn,h,isNew,dom)=>`${qn} en la casa ${h}. ${isNew?`Una semilla de nuevo comienzo para ${dom}.`:`Un resultado o un punto culminante en temas de ${dom}.`}`,
 moThemes:"Los temas principales del mes",mo8:l=>` Días sensibles, cuando la Luna pasa por la casa 8: ${l}.`,days:"Días",secMoonSign:"Signo lunar",
 moSunB:(s1,s2,dom,pv)=>`Este mes el Sol recorre tu casa ${s1}${s2?` y pasa a tu casa ${s2}`:""} (${dom}): ${pv}`,moLunB:(qn,loc,h,ct)=>`${qn} ${loc}, en tu casa ${h}${ct.length?`, sobre ${nl(ct.map(natN))}`:""}.`,
 eclH:(k,h)=>`Eclipse ${k==="Güneş"?"solar":"lunar"} en tu casa ${h}. Los eclipses son comienzos y cierres fuertes que se despliegan a lo largo de seis meses.`,
 moMoves:"Los movimientos principales del mes",persTr:"Tránsitos personales",bigBg:"Las grandes influencias de fondo",secBati:"Occidental",
 moDasha0:(m,dm,a,da,span)=>`Periodo: subperiodo ${de(A(a))} (${da}) dentro del periodo mayor ${de(A(m))} (${dm}), ${span}`,moShort:pr=>`. Periodos cortos de este mes: ${pr}.`,
 gocharaT:"Los planetas contados desde tu signo lunar (gochara)",dashaSat:"Dasha y Saturno",chDays2:l=>` Días de Chandrashtama: ${l}.`,secVed:"Védica",
 moPil:(pil,stn,ani,tg,t)=>`Pilar del mes ${pil} (${ani} de ${stn}), para ti ${tg}: ${t}`,cinMonthNote:"En el calendario chino los meses cambian con los términos solares, por eso el pilar cambia a mitad de mes (hacia los días 4 a 8).",
 yrPil:(pil,stn,ani,tg)=>`Pilar del año ${pil} (${ani} de ${stn}), para ti ${tg}.`,peachDays:l=>`Días de la Flor de Durazno: ${l}.`,moEnergy:"La energía del mes",secCin:"China",
 moJp:(ks,me,pal,t)=>`La estrella central de este mes es ${ks}; tu estrella, ${me}, está este mes en el palacio ${delP(pal)}. ${t}`,yrJp:(pal,t)=>`El clima general del año (${pal}): ${t}`,moPalace:"El palacio del mes",jpFed:l=>`Días en que tu estrella se nutre: ${l}.`,careDays:l=>`Días para ir con cuidado: ${l}.`,secJp:"Japonesa",
 pmT:(n,t)=>`Tu mes personal es el ${n}: ${t}`,pyT:(n,t)=>`Tu año personal es el ${n}: ${t}`,moNum:"El número del mes",d1:l=>`Tus días de comienzo (día personal 1): ${l}.`,d8:l=>`Tus días de dinero y decisiones (día personal 8): ${l}.`,secNum:"Numerología",secAll:"General",
 allYear:"Todo el año",fromStart:"Desde principios de año",toEnd:"fin de año",
 prof:(h,sg,a,dom,lord)=>`Año de la casa ${h} (${sg}, ${yrs(a)}): destacan ${dom}. El regente del año es ${A(lord)}; los movimientos de este planeta se sienten con más fuerza durante todo el año.${h===1?" Empieza un nuevo ciclo de 12 años.":""}`,before:f=>`Antes del ${f}. `,after:f=>`Después del ${f}. `,
 hMoon:"Las casas se cuentan desde tu signo lunar.",hAsc:"Las casas se cuentan desde tu signo ascendente.",hNat:sys=>`Las casas son las de tu carta natal (${sys}).${sys==="Porphyry"?" Dentro del círculo polar no se puede calcular Placidus, por eso se usó Porphyry.":""}`,hSun:"Como no hay hora de nacimiento, las casas se cuentan desde tu signo solar.",
 slowH:(p,loc,h,dom)=>`${pn(p)} ${loc}, en tu casa ${h} (${dom})`,inH:(h,t)=>`en la casa ${h} (${t})`,jupSum:a=>`Júpiter ${a.join(", luego ")}.`,
 sr1:(f,y,t)=>`El ${f} de ${y}, a las ${t}, el Sol vuelve a la posición que tenía cuando naciste (calculado para tu lugar de nacimiento). La carta de ese momento describe el clima de los 12 meses que siguen a tu cumpleaños.`,sr2:(sg,t)=>`El ascendente del año es ${sg}: este año te muestras con una actitud ${t}.`,sr3:(h,dom)=>`Sol en la casa ${h}: el año tiene su escenario principal en ${dom}.`,sr4:(h,dom)=>`Luna en la casa ${h}: tu foco emocional está en ${dom}.`,srSum:(h,dom)=>` En tu revolución solar, el Sol está en la casa ${h} (${dom}).`,
 exact:l=>`Aspecto exacto: ${l}.`,eclY:(ty,k,loc,h,dom,t)=>`Eclipse ${k==="Güneş"?"solar":"lunar"} ${lc(ty)} ${loc}, en tu casa ${h} (${dom}): ${t}.`,retroY:(p,r,loc,h,dom)=>`${pn(p)} retrógrado: ${r}, ${loc}, en tu casa ${h}: revisión, retrasos y vuelta al pasado en temas de ${dom}.`,
 shortP:pr=>`Periodos cortos: ${pr}.`,dashaSum:(a,b,t)=>`Periodo ${a} / ${b}: ${t}.`,gochY:(p,loc,h,ok,t)=>`${pn(p)} ${loc} (védico), en la casa ${h} contando desde tu signo lunar, ${ok?"favorable":"desafiante"}: ${t}`,yrEnd:t=>` Hacia fin de año: ${t}`,
 cinYr:(y,pil,stn,ani,f,tg,tgz,t)=>`El año ${y} es ${pil} (${ani} de ${stn}) a partir del ${f}. Para ti, su tallo celestial es ${tg} (${tgz}): ${t}`,starYr:(n,t)=>`Año ${de(artS(n))}: ${t}`,cinSum:(pil,ani,tg,t)=>`Para ti, el año ${pil} (${ani}) es ${tg}. ${t}.`,
 luckCur:(pil,stn,ani,y1,y2,tg,tgz,t)=>`${pil} (${ani} de ${stn}), ${y1} – ${y2}: para ti, ${tg} (${tgz}). ${t}`,luckNext:(f,pil)=>`El ${f} entras en un nuevo periodo de 10 años: ${pil}.`,luckDir:(fw,a)=>`Tus periodos de suerte avanzan en sentido ${fw?"directo":"inverso"} y comenzaron ${yrs(a)}.`,
 moPilL:(pil,ani,tg)=>`Mes ${pil} (${ani}) · ${tg}`,yrJpC:(y,ks,kn,me,pal,t)=>`La estrella central de ${y} es ${ks} (${kn}). Este año tu estrella, ${me}, está en el palacio ${delP(pal)}. ${t}`,jpSum:(p,r)=>`Tu estrella está en el palacio ${delP(p)}:${r}`,palM:(p,r)=>`Palacio ${delP(p)} ·${r}`,
 uniY:(n,k)=>`Año universal ${n}: un tema de ${k} para todos.`,pyS:(n,t)=>`Año personal ${n}: ${t}`,pmL:(n,t)=>`mes personal ${n} · ${t}`,thMonth:"Mes",
 nwVen:(l,t)=>`<b>Venus ${l}:</b> en el amor tienes una naturaleza ${t[0]}; en una relación, lo que más quieres es ${t[1]}.`,nwMarsL:(l,t)=>`<b>Marte ${l}:</b> muestras tu pasión de forma ${t[0]}.`,nw7:(s,t)=>`<b>Tu casa 7 empieza en ${s}:</b> te atraen las parejas de naturaleza ${t[0]}.`,nwVenH:(h,d)=>`<b>Venus en tu casa ${h}:</b> el amor y el disfrute te llegan sobre todo a través de ${d}.`,
 nwMC:(s,t)=>`<b>MC en ${s}:</b> en tu carrera destacas con una manera ${t[0]}; lo que te llena es ${t[1]}.`,nwSunH:(h,d)=>`<b>Sol en tu casa ${h}:</b> pones la mayor parte de tu energía en ${d}.`,nwSatH:(h,d)=>`<b>Saturno en tu casa ${h}:</b> con esfuerzo y tiempo ganas terreno en ${d}.`,
 nwSunL:(l,t)=>`<b>Sol ${l}:</b> en el trabajo tienes una manera ${t[0]}; lo que te motiva es ${t[1]}.`,nwSatL:(l,t)=>`<b>Saturno ${l}:</b> tu disciplina es ${t[0]}.`,nw2:(s,t)=>`<b>Tu casa 2 empieza en ${s}:</b> manejas el dinero de forma ${t[0]}.`,nwJupH:(h,d)=>`<b>Júpiter en tu casa ${h}:</b> la suerte y la abundancia te llegan sobre todo a través de ${d}.`,
 nwJupL:(l,t)=>`<b>Júpiter ${l}:</b> la abundancia crece cuando se une a tu deseo de ${t[1]}.`,nwVenP:(l,t)=>`<b>Venus ${l}:</b> tu forma de gastar es ${t[0]}.`,nwAsc:(s,t)=>`<b>Ascendente en ${s}:</b> transmites una energía ${t[0]}.`,nw6:(s,t)=>`<b>Tu casa 6 empieza en ${s}:</b> te sienta bien una rutina diaria ${t[0]}.`,nwMarsE:(l,t)=>`<b>Marte ${l}:</b> gastas tu energía de forma ${t[0]}.`,
 ncQ:n=>n===0?"no aparece en tu carta":`aparece ${n} ${n===1?"vez":"veces"} en tu carta`,
 ncWealth:(e,q,n)=>`<b>Tu elemento de riqueza es ${artE(e)}</b> (el elemento que domina tu Maestro del Día); ${q}. ${n===0?"El dinero no te llega hecho; tú sales a buscar las oportunidades. Los años y periodos en que se fortalece tu elemento de riqueza abren la puerta.":n>=3?"Las oportunidades de dinero abundan; el verdadero trabajo es conservarlas.":"El dinero llega de forma equilibrada; los ingresos estables te sientan bien."}`,
 ncCareer:(e,q,n)=>`<b>Tu elemento de carrera y autoridad es ${artE(e)}</b>; ${q}. ${n===0?"Te va mejor trazar tu propio camino que seguir moldes llenos de reglas.":n>=3?"Hay mucha responsabilidad y presión; te llegan roles de mando, así que no olvides descansar.":"Tienes una relación equilibrada con las instituciones y las reglas."}`,
 ncOut:(e,q,n)=>`<b>Tu elemento de creación y talento es ${artE(e)}</b>; ${q}: ${n>=2?"ganas creando y expresándote.":"hacer visibles tus talentos requiere un esfuerzo consciente."}`,
 ncPartner:(e,sex,q,n)=>`<b>Tu estrella de pareja es ${artE(e)}</b> (${sex==="E"?"el elemento de la riqueza en la carta de un hombre":"el elemento de autoridad en la carta de una mujer"}); ${q}. ${n===0?"Las relaciones tienden a abrirse con los años y los periodos: los años en que este elemento se fortalece abren la puerta al amor.":n>=3?"Hay mucho interés; elegir bien es importante.":"Tu energía para las relaciones está equilibrada."}`,
 ncNoSex:"Tradicionalmente, la estrella de pareja se lee según el género (el elemento de la riqueza en un hombre, el de autoridad en una mujer). Si quieres, puedes elegir un género en el formulario de la izquierda.",ncPeach:a=>`<b>Tu animal de la Flor de Durazno es ${artA(a)}:</b> tu encanto crece en sus años, meses y días.`,
 ncBal:(l,mx,mn)=>`<b>Tu equilibrio de elementos:</b> ${l}. El más fuerte, ${mx}; el más débil, ${mn}. La tradición recomienda colores, direcciones y hábitos que alimenten el elemento más débil.`,ncRes:(e,q,n)=>`<b>Tu elemento de recurso es ${artE(e)}</b> (el que te nutre); ${q}: ${n>=2?"tus fuentes de apoyo y descanso son fuertes.":"dedica tiempo consciente a descansar y a dejarte apoyar."}`,
 nbSun:(s,t)=>`<b>Sol en ${s}.</b> En esencia tienes una naturaleza ${t[0]}. Lo que te da vida es ${t[1]}.`,nbMoon:(s,t)=>`<b>Luna en ${s}.</b> En lo emocional reaccionas de forma ${t[0]}. Lo que te reconforta es ${t[1]}.`,nbAsc:(s,t)=>`<b>Ascendente en ${s}.</b> A primera vista transmites una imagen ${t[0]}. Afrontas las situaciones nuevas con ganas de ${t[1]}.`,nbSunH:(h,d)=>`<b>Sol en la casa ${h}:</b> tu vida tiene su escenario principal en ${d}.`,threeLayers:"Tres capas esenciales",
 nyAsc:(has,s,t)=>`<b>${has?"Ascendente":"Sol"} en ${s}.</b> ${has?"A primera vista transmites una imagen":"En esencia tienes una naturaleza"} ${t[0]}. Afrontas las situaciones nuevas con ganas de ${t[1]}.`,nyRuler:(p,l,h,d)=>`<b>El regente de tu carta es ${A(p)}:</b> ${l}, en la casa ${h} contando signo por signo. El rumbo de tu vida toma forma sobre todo a través de ${d}.`,
 nyRow:(h,s,d,pls)=>`<b>Casa ${h} en ${s}</b> (${d})${pls.length?": "+pls.join(", "):""}`,nyHead:(has,s)=>`${has?"Tu signo ascendente":"Tu signo solar"} es ${s}`,signHouses:"Casas de signo entero",
 naHead:s=>`Tu signo lunar es ${s}`,na1:t=>`En lo emocional reaccionas de forma ${t[0]}. Lo que te reconforta es ${t[1]}.`,na2:(h,d)=>`La Luna está en la casa ${h} de tu carta natal: tu equilibrio emocional se apoya sobre todo en ${d}.`,na2no:"Como no hay hora de nacimiento, no se calculó la casa de la Luna.",na3:p=>`Cuando naciste, la Luna estaba en fase de ${String(p).toLocaleLowerCase("es")}.`,na4:"Las lecturas diarias, semanales y mensuales del signo lunar toman este signo como tu casa 1.",
 nvLagna:s=>`Tu ascendente védico (lagna) es ${s}.`,nvMoon:(s,nk,pd,t,l)=>`La Luna está en ${s}, en el pada ${pd} del nakshatra ${nk}: ${t}. El regente del nakshatra es ${A(l)}.`,nvSun:s=>`En tu carta védica, el Sol está en ${s}.`,nvHead:"Tu carta natal védica",nvNow:l=>`Ahora estás en el periodo mayor ${de(A(l))}`,nvMaha:(l,span,t)=>`Periodo mayor ${de(A(l))}, ${span}: ${t}.`,
 pil:{h:"Hora",d:"Día",m:"Mes",y:"Año"},you:"tú",hidden:h=>`oculto: ${h}`,ncDM:(st,stn)=>`Tu Maestro del Día es ${st}, ${stn}`,ncSign:(e,a,t)=>`Tu signo chino es ${artA(a)} de ${e}: ${t}.`,ncElems:l=>`Equilibrio visible de elementos: ${l}.`,
 ncStars:(p,n,h)=>`Tu animal de la Flor de Durazno (encanto) es ${artA(p)}, tus Nobles Benefactores son ${nl(n.map(artA))} y tu Caballo Viajero es ${artA(h)}.`,ncSolar:t=>`El pilar de la hora usa la hora solar verdadera: ${t}.`,ncNoHour:"Como no hay hora de nacimiento, no hay pilar de la hora.",
 njHead:(ks,kn)=>`Tu estrella principal es ${ks}, ${kn}`,njOut:t=>`Tu carácter hacia fuera: ${t}`,njIn:(ks,kn,t)=>`Tu estrella del mes es ${ks} (${kn}); tu carácter interior: ${t}`,njYears:"Tu palacio, año por año",
 nnLP:n=>`Tu camino de vida es el ${n}`,nnBD:(n,k)=>`Tu número de cumpleaños es el ${n}: ${k}.`,nnName:"Los números de tu nombre",nnEx:(n,t)=>`Expresión (todas las letras) ${n}: ${t}`,nnSu:(n,t)=>`Impulso del alma (vocales) ${n}: ${t}.`,nnPe:(n,t)=>`Personalidad (consonantes) ${n}: ${t}.`,nnPY:"Años personales",
 nhW:(a,b,c)=>`Occidental: Sol en ${a}, Luna en ${b}${c?`, ascendente en ${c}`:""}.`,nhV:(nk,a,b)=>`Védica: Luna en el nakshatra ${nk}; ahora, periodo ${a}/${b}.`,nhC:(st,stn,e,a)=>`China: tu Maestro del Día es ${st} ${stn}; tu signo es ${artA(a)} de ${e}.`,nhJ:(ks,kn)=>`Japonesa: tu estrella principal es ${ks} ${kn}.`,nhN:n=>`Numerología: tu camino de vida es el ${n}.`,nhHead:"Todos los sistemas de un vistazo",
 kNatal:"Carta natal",bySys:"Por sistema",noEff:"No hay una influencia clara.",dayByDay:"Día a día",noCare:"Este mes no hay un día claro para ir con cuidado en este tema.",
 goch:(p,h,g,t)=>`${pn(p)} en la casa ${h} contando desde tu signo lunar, ${g?"favorable":"desafiante"}: ${t}`,gochR:(h,g,t)=>`Rahu en la casa ${h}, ${g?"favorable":"desafiante"}: ${t}`,
 ss12:"Estás en la fase ascendente de Sade Sati: los gastos pueden aumentar, y tu sueño y tu energía pueden bajar; suelta las cargas innecesarias.",ss1:"Estás en el punto culminante de Sade Sati: crecen la responsabilidad y la presión; un tiempo de maduración emocional. Cuida tu descanso.",ss2:"Estás en la fase descendente de Sade Sati: últimos ajustes en el dinero y la vida familiar; el peso disminuye.",ss4:"Saturno está en la casa 4 contando desde tu signo lunar (el pequeño periodo de Saturno): pesan más el hogar y la paz interior.",ss8:"Saturno está en la casa 8 contando desde tu signo lunar (Ashtama Shani): cuidado con los obstáculos inesperados; no te apresures.",ssNo:h=>`Saturno está en la casa ${h} contando desde tu signo lunar; no estás en Sade Sati.`,healthNote:"El apartado de energía describe tu ritmo de descanso y movimiento; no es una predicción médica."
};
return {MON,WD,SIGNS,LOC,DAT,ABL,DOM,MH,MHS,PH,PHT,QN,PL,SIGNT,TARAT,TARATR,CHANDRA,VARA,GOCH,DTH,NAKT,TGT,RELT,STAR,DMT,ANIT,KT,PALT,KRT,NUM,PERS,aspSentence,
 TOP,TOPS,TLVL,SAGNOT,HT,R_,NUMY,TAISUI,YRELT,ECL,ETYPE,UI,PNAT,PTOP,DSTX,VARAX,LOVEX,GOCHX,SUM,NUMT,BRIEF,BRIEF_ABL,TX,NM,PN,ASPN,ord,LC:"es",
 WDF:(w,d)=>`${cap(w)}, ${d}`,/* «Jueves, 17 de diciembre» (reading.js fdw; also used as h2 heading). Running-text templates here lower-case it. */
 /* Spanish extras for other packs: bare month names, article helpers */
 YS:" de ",/* mes y año: «diciembre de 2026» (reading.js, report.js) */
 MONN,A,natN,artA,artE,tA};
})();
if(typeof module!=="undefined")module.exports=LANG_ES;
/* Yedi Gök — Cuentos para dormir (V0.8.2), Spanish. The fifth shelf of the Library (Biblioteca).
   Twelve original bedtime stories for adults, one for each sign: calm, hopeful, ending in peace. Written for this app;
   no sentences taken from known tales, books or songs. Spanish versions of masal_tr.js: same stories, scenes and order.
   Turkish names and places are kept in Turkish spelling; old planet names (Kamer, Utarid, Zühre, Merih, Müşteri, Zühal) are glossed at first mention.
   Reader is addressed with "tú", gender-neutral. Ids m_koc … m_balik (story memory "gokyuzu_hikaye"). s: sign order (0 Aries … 11 Pisces), w: Spanish word count.
   Each story ends with "Buenas noches." */
var MASAL_ES=(function(){const M={};
M.UI={
 shelf:"Cuentos para dormir",
 shelfSub:"Doce cuentos para los doce signos, escritos para personas adultas. Lee uno antes de dormir, en voz alta o en silencio; cada uno dura unos cuatro o cinco minutos.",
 mine:n=>"El cuento de tu signo",
 dk:n=>`Cuento de ${n} minutos`,
 back:"Volver a la Biblioteca",
 end:"Buenas noches",
 invite:n=>`Un cuento para esta noche: ${n}`,
 why:{ilk:"Una lectura breve antes de dormir",dolunay:"Esta noche hay luna llena",yeniay:"Esta noche hay luna nueva",dogum:"¡Feliz cumpleaños!"}
};

M.L=[
{id:"m_koc",s:0,n:"El cuento de Aries",t:"El fuego de la colina",k:"Nermin, siempre la primera en correr, cuida el fuego de la colina en la noche más larga del año y aprende el secreto de las brasas.",w:639,m:[
"En una aldea de montaña, donde en invierno la nieve pasaba de la rodilla, vivía una mujer llamada Nermin. Pasara lo que pasara, ella corría primero. Si el arroyo se desbordaba, era la primera en calzarse las botas. Si crujía una viga, la primera en traer la escalera. Si una vaca iba a parir de noche, la primera en llamar a la puerta.",
"Los vecinos la querían. «Con Nermin aquí, no tenemos miedo», decían, y a ella le gustaba oírlo. Pero últimamente no dormía. En cuanto se acostaba, su mente recorría la aldea: ¿qué tejado goteaba?, ¿a quién le faltaba leña?, ¿qué había que hacer primero mañana? Su cuerpo estaba cansado, pero su corazón iba siempre un paso por delante.",
"Según una vieja costumbre, en la noche más larga del año ardía un fuego en lo alto de la colina hasta el amanecer, para guiar a los viajeros perdidos en la nieve. Cuando preguntaron quién lo cuidaría, Nermin se levantó antes de que nadie hablara. «Yo», dijo.",
"La vieja partera, la abuela Saniye, la miró largo rato. «Al menos esta noche, siéntate, hija». Nermin se rió. «Me sentaré junto al fuego, abuela». Pero las dos lo sabían: Nermin nunca había aprendido a sentarse.",
"Al anochecer subió a la colina. Arriba el cielo se abría entero, y las estrellas parecían al alcance de la mano. Los antiguos decían que había siete cielos y que en cada uno vivía un planeta, pero Nermin no tuvo tiempo de mirarlos. Amontonó ramas secas, golpeó el pedernal y echó leña sin parar; cuanto más subían las llamas, más tranquila se sentía. Pero antes de la medianoche ya se había ido la mitad de la leña. «A este paso no llegará al amanecer», pensó, inquieta.",
"Justo entonces, un viajero anciano con un caftán rojo se sentó al otro lado del fuego. Su cara brillaba como el cobre. Se calentó las manos y sonrió. «Me llamo Merih», dijo, y Nermin recordó que así llamaban antiguamente a Marte en turco. «Vengo del quinto cielo. Me gusta el fuego, y el tuyo también. Pero lo estás haciendo correr».",
"«¿Cómo se hace correr a un fuego?», preguntó Nermin.",
"Merih apartó las llamas con una rama: debajo ardían brasas muy rojas. «La llama es vistosa; todos la ven», dijo. «Pero lo que calienta hasta la mañana son las brasas. No gritan ni tienen prisa: calientan en silencio a quien se sienta a su lado. Llevas años siendo llama. Esta noche, prueba a ser brasa».",
"Nermin se quedó callada. Luego dejó de echar leña, puso dos troncos gruesos sobre las brasas y cubrió los bordes con ceniza. El fuego bajó, pero no se apagó: siguió ardiendo con una luz naranja y paciente. Para un viajero lejano, bastaba.",
"Se quedaron en silencio. Abajo, los tejados dormían bajo la nieve y de las chimeneas subían hilos de humo. Por primera vez, Nermin miró la aldea sin querer arreglar nada. Cada cual estaba en su casa, llevando su propia noche. Al pensarlo, se le quitó un peso de los hombros.",
"«Así que el mundo sigue girando aunque yo no corra», dijo.",
"Merih se rió. «Sigue girando. Y si descansas un poco, mañana correrás mejor».",
"Al rato, Nermin levantó la cabeza. Merih se había ido. Cerca del este, solo una estrella rojiza brillaba con calma. Nermin la saludó.",
"Luego se envolvió en su chal y apoyó la espalda en una roca tibia. Las brasas crepitaban despacio, como un corazón, y su respiración se acompasó con ellas. Aspiró el aire frío y limpio. Mañana volvería a madrugar; quizá volvería a correr la primera. Pero esta noche no había nada que hacer. El fuego ardía, la aldea dormía, los viajeros encontraban su camino. Suelta tú también los hombros. Hoy ya has corrido bastante. Lo de mañana, que espere; las brasas siguen calientes hasta el amanecer. Buenas noches."]}
,

{id:"m_boga",s:1,n:"El cuento de Tauro",t:"El pan de la molinera",k:"Cuando el arroyo se hiela y su molino se detiene, Gülsüm Hanım recuerda, a la luz del lucero de la tarde, que descansar también es un trabajo.",w:632,m:[
"A orillas del arroyo Ilgın, entre sauces, había un viejo molino de agua. Lo llevaba Gülsüm Hanım desde que murió su marido. Le encantaba el sonido de la muela: aquel zumbido hondo y regular le daba paz. Los aldeanos, al recoger su harina, siempre decían: «El pan de tu harina es otra cosa».",
"Gülsüm Hanım lo hacía todo con paciencia. Molía sin prisa, pasaba la harina por el tamiz fino y ataba los sacos uno por uno. Pero había algo que no soportaba: detenerse. Si el molino se paraba, le parecía que se paraba todo.",
"Su vecina Nebahat bromeaba a menudo: «Gülsüm, si te sientas una hora, el molino no se va a caer». Gülsüm Hanım se reía, pero no se sentaba. Hasta la mañana de fiesta contaba los sacos. Quería que la piedra girara, que la harina corriera, que todo siguiera en su sitio. Lo que no cambiaba le daba seguridad.",
"Aquel invierno el frío llegó pronto. Una mañana vio que el arroyo se había helado. El agua no llegaba a la rueda, y la piedra calló. Gülsüm Hanım revisó la rueda, limpió el canal, intentó romper el hielo. Pero el arroyo hacía lo que quería. Al caer la tarde estaba agotada, y el silencio del molino le zumbaba en los oídos.",
"Esa noche no pudo dormir. Bajó a la cocina, encendió el fuego y, para tener las manos ocupadas, se puso a amasar. Harina en el barreño, agua tibia, una pizca de sal. Amasando, se acordó de su marido, que adoraba el pan. Después de amasar, él hacía siempre lo mismo: cubría la masa con un paño limpio, dejaba el barreño junto al fuego y decía: «Ahora, a esperar».",
"«¿A esperar qué?», preguntaba Gülsüm.",
"«A que la masa descanse», decía él. «Sin descanso no sube. Por mucho que la amases, la fuerza la junta mientras descansa».",
"Gülsüm Hanım cubrió el barreño y miró por la ventana. El cielo estaba despejado. Al oeste, sobre la montaña, brillaba una estrella. Los aldeanos la llamaban la estrella del pastor; los antiguos, Zühre, el viejo nombre turco de Venus. Cada tarde aparecía antes que ninguna, y nunca parecía tener prisa. De niña, le pedía deseos junto a su madre, en el patio. Ahora, al mirarla, sintió que algo dentro de ella iba más despacio.",
"Al rato levantó un poco el paño. La masa había subido en silencio. Nadie la había tocado ni forzado: solo había esperado, solo había descansado. Gülsüm Hanım sonrió y pensó en el molino. Quizá la piedra era igual. Quizá el arroyo también. Cuando el hielo se derritiera, el agua volvería y la piedra giraría otra vez. Hasta entonces, el molino también descansaría.",
"A la mañana siguiente, los niños de la aldea llamaron a la puerta: habían olido el pan. Gülsüm Hanım les dio a cada uno un pedazo de hogaza caliente. Nevaba. El molino callaba. Pero la cocina estaba caliente, el pan estaba rico, y eso también era una manera de girar.",
"Todo el invierno, cada noche, amasó, cubrió la masa y esperó. Aprendió a esperar. En primavera el hielo se derritió y el arroyo volvió a correr. La primera vez que giró la piedra, a Gülsüm Hanım le pareció que sonaba un poco más hondo. Quizá también había descansado.",
"Ese día, Nebahat pasó por el molino y encontró a Gülsüm Hanım sentada ante la puerta con un vaso de té. «¿Pasa algo, Gülsüm?». «Nada», dijo ella. «Aquí sentada, escuchando la piedra».",
"Ahora piensa tú también en este día como en una masa. La amasaste e hiciste lo que pudiste. Ya puedes cubrirla. Que la noche haga el resto. Afloja los hombros, deja las manos sobre la manta. Toma aire despacio, suéltalo despacio. Mientras descansas, lo bueno que llevas dentro subirá en silencio. Por la mañana lo verás. Buenas noches."]}
,

{id:"m_ikizler",s:2,n:"El cuento de Géminis",t:"El escribano del caravasar",k:"Tarık escribe las cartas de todos. Una noche, junto a Utarid (Mercurio), escribe por primera vez tres líneas para sí mismo y cierra el tintero.",w:632,m:[
"En el camino de Konya había un gran caravasar de muros de piedra. En su patio se echaban los camellos, en sus establos relinchaban los caballos y en sus cuartos se alojaban viajeros de todas las lenguas. Junto a la puerta, en una mesita, se sentaba Tarık, que escribía cartas.",
"La mayoría de los viajeros no sabía leer ni escribir. Uno quería escribir a su madre en Alepo; otro, reclamar una deuda a su socio de Bursa; otro, mandar dos palabras bonitas a un amor lejano. Tarık los escuchaba a todos y ponía sus palabras en el papel. Una hora escribía las cuentas de un mercader; la siguiente, la nostalgia de una recién casada. Su pluma nunca se detenía.",
"A Tarık le gustaba su oficio. Era muy curioso: cada viajero tenía una historia y él quería conocerlas todas. Pero de noche había un problema. Al acostarse, todas las voces del día seguían hablando en su cabeza. Las cifras del mercader, las palabras de la recién casada, las indicaciones de un pastor, el verso a medias de un poeta. Todo se mezclaba. Tarık daba vueltas en la cama contando pensamientos hasta el amanecer.",
"Una noche tampoco pudo dormir. Se levantó, salió al patio y se sentó a su mesa. El cielo estaba limpísimo. Cerca del horizonte, donde se había puesto el sol, vio una lucecita temblorosa. No era muy brillante, pero no se estaba quieta.",
"«¿Tú tampoco puedes dormir?», dijo una voz.",
"Tarık levantó la cabeza. Al otro lado de la mesa se sentaba un hombre delgado, pluma en mano y estuche de escribano al cinto, con los ojos brillantes de curiosidad.",
"«Soy Utarid», dijo el hombre, y Tarık supo que era el viejo nombre turco de Mercurio. «Los antiguos me llaman el escribano del cielo. Vivo en el segundo cielo y escribo todas las noticias de las estrellas».",
"«Entonces nunca dormirás», dijo Tarık. «¡Todas las noticias del cielo! A mí ya me marean las palabras de unos pocos viajeros».",
"Utarid se rió. «Sí duermo», dijo. «Pero antes hago una cosa. Cada noche escribo una última carta, de tres líneas, para mí. Después cierro el tintero. Mientras el tintero sigue abierto, la pluma no descansa».",
"«¿Y qué escribes en tres líneas?»",
"«En la primera, algo bonito que he aprendido hoy. En la segunda, algo que hoy me ha hecho sonreír. En la tercera, la tarea que dejo para mañana. Si lo escribo, mi mente ya no tiene que sujetarlo: lo sujeta el papel».",
"Tarık tomó una hoja y pensó. En la primera línea escribió: «Un anciano de Erzurum me ha enseñado que la nieve tiene veinte nombres». En la segunda: «La recién casada Saliha lloró mientras escuchaba su carta, y luego se rió». En la tercera: «Mañana temprano volveré a sumar las cuentas del mercader».",
"Luego cerró la tapa del tintero. Sonó un pequeño clic. Aquel sonido diminuto resonó dentro de él como una puerta que se cierra.",
"Cuando levantó la cabeza, Utarid se había ido. La lucecita del horizonte estaba a punto de ponerse. Tarık la saludó, se guardó la hoja doblada y volvió a su cuarto.",
"Esa noche, al acostarse, las voces volvieron. Pero esta vez llegaban de lejos, más suaves, como si ya estuvieran escritas y cada una tuviera su sitio. Tarık no las echó. Solo las escuchó y las dejó ir. En el patio suspiró un camello; la fuente murmuraba.",
"Escribe tú también esta noche tres líneas para ti. En un papel o solo en tu mente. Algo que has aprendido hoy, algo que te ha hecho sonreír, una tarea que dejas para mañana. Después cierra la tapa del tintero. Tu curiosidad seguirá ahí mañana. Ahora, que los pensamientos se retiren uno a uno a sus cuartos. Que tu respiración se haga lenta y tu pluma descanse. Buenas noches."]},

{id:"m_yengec",s:3,n:"El cuento de Cáncer",t:"La lámpara de la ventana",k:"Con sus hijos lejos, Saadet Hanım descubre que la misma Luna se asoma también a sus ventanas.",w:629,m:[
"En la costa del Egeo, en un pueblito donde los olivares bajaban hasta el mar, había una casa de piedra con postigos azules y una vieja higuera en el patio. Allí vivía Saadet Hanım.",
"Aquella casa había estado llena de gente. Allí crecieron tres hijos: corrieron por las escaleras, treparon a la higuera, hicieron los deberes en la mesa de la cocina. Saadet Hanım daba de comer a todos, arropaba a todos, escuchaba las penas de todos. La casa era su caparazón, y cuidar lo que había dentro era su tarea.",
"Luego los hijos crecieron. Una se fue a Estambul, otro a Esmirna y el más pequeño, al otro lado del mar. La casa se quedó en silencio. Aun así, Saadet Hanım lo mantuvo todo en su sitio. Aireaba los cuartos, estiraba las camas y cada noche cocinaba una olla de más. Por si alguien venía.",
"Los jueves bajaba al mercado y elegía los mejores tomates. «¿Quién se va a comer todo eso, Saadet Abla?», bromeaban los vendedores. «A lo mejor vienen», decía ella. Si no venían, lo repartía entre los vecinos. Las manos de una madre no se están quietas.",
"Por las noches ponía una lamparita en la ventana. Antes la encendía para que los niños vieran el camino si volvían tarde. Ahora nadie volvía tarde, pero la lámpara seguía encendida. Saadet Hanım se sentaba a su luz, miraba el mar y pensaba en sus hijos. ¿Habrán comido? ¿Tendrán frío? ¿Estarán solos? La añoranza se le asentaba en el pecho como una piedra.",
"Una tarde de otoño, la Luna llena salió sobre el mar. Junto a la lámpara, Saadet Hanım vio cómo la luz entraba en el cuarto y caía sobre la mesa, sobre las viejas fotos de los niños, sobre las hojas de la higuera. Se quedó mirándola largo rato.",
"De niña, su madre le había dicho: «La Luna se asoma a todas las ventanas a la vez. Cuando la miras, alguien lejos puede estar mirándola también». Saadet Hanım lo había olvidado hacía años. Ahora lo recordó.",
"Tomó el teléfono y llamó a su hija, en Estambul. Acababa de volver del trabajo y tenía la voz cansada.",
"«Mamá, ¿pasa algo?»",
"«Nada, hija. Asómate a la ventana. ¿Ves la Luna?»",
"Hubo un silencio. Luego la oyó reír. «La veo, mamá. Estoy en el balcón. Es enorme».",
"Un rato miraron la misma Luna sin hablar. Una tenía delante el Egeo; la otra, las luces de la ciudad. Pero la Luna era la misma. Y Saadet Hanım entendió algo. Su caparazón no era solo esa casa de piedra. Era lo que sus hijos llevaban dentro: las canciones que les enseñó, las oraciones de la mesa, el olor de las tardes de invierno. Fueran adonde fueran, la casa iba con ellos.",
"Al colgar, guardó en un recipiente la comida de más. Por la mañana se la llevaría a su vecina Emine. El hijo de Emine también estaba lejos; también ella miraba por la ventana cada noche. Quizá en la próxima luna llena la mirarían juntas.",
"Luego apagó la lámpara. Ya no hacía falta. En el cielo estaba la Luna, y haría guardia toda la noche ante cada ventana: aquí, en Estambul y al otro lado del mar.",
"Saadet Hanım se acostó. La luz de la Luna caía sobre la manta. El rumor del mar llegaba de lejos, muy suave. La piedra del pecho pesaba un poco menos.",
"Piensa tú también esta noche en quienes quieres, pero sin preocupación. Están bajo el mismo cielo. Confíaselos a la Luna; ella se asoma a todas las ventanas. Tu caparazón viaja con ellos, junto con tu cariño. Ahora vuelve a tu propio nido. Súbete la manta hasta los hombros, respira hondo y suelta el aire despacio. El mar duerme, la Luna hace guardia. Buenas noches."]}
,

{id:"m_aslan",s:4,n:"El cuento de Leo",t:"El narrador que perdió la voz",k:"Sadık Efendi, la voz más brillante del café, pierde la voz una noche; la Luna le recuerda que también el Sol descansa.",w:630,m:[
"En la vieja Estambul, en una calle estrecha que bajaba hacia Kadırga, había un pequeño café. Las noches de invierno se llenaba de gente, y todos esperaban a la misma persona: Sadık Efendi, el meddah, el narrador del café.",
"Sadık Efendi se echaba el pañuelo al hombro, golpeaba el suelo con su bastón y empezaba. Su voz tronaba como la de un pachá o se afinaba como la de un gorrión. Hacía reír y llorar a todos. En el barrio decían: «Aunque se apagaran los faroles, su voz iluminaría la sala».",
"Repartía esa luz con generosidad. Contaba cuentos a la puerta de un niño enfermo y cantaba en los días de fiesta para una viuda que vivía sola. Pero guardaba un miedo que no había confesado a nadie. «Si un día no puedo contar, nadie me mirará», pensaba. «No soy más que mi voz».",
"Una mañana de invierno despertó sin voz. «Es un resfriado», dijo el médico. «Si callas unos días, se pasará». Anduvo por la casa de arriba abajo. Abrió la boca ante el espejo y solo salió un ronquido. Para él, aquellos pocos días eran una eternidad. Al anochecer, sin poder ir al café ni quedarse en casa, se puso el abrigo y bajó a la orilla.",
"Las calles estaban vacías. Junto a la fuente dormía un gato hecho un ovillo. De la panadería salía olor a pan caliente. Los pocos que pasaban ni se volvían a mirarlo. Por primera vez pensó en lo que era ser invisible. Y se sorprendió: no dolía tanto como creía.",
"El mar estaba en calma. El último rojo del horizonte ya se había apagado. Se sentó en una barca varada y miró al cielo. Subía la Luna, llena y blanca, tendiendo sobre el agua un camino de plata.",
"Al rato, por ese camino llegó una voz suave: «¿Por qué estás tan triste?»",
"Sadık Efendi se quedó asombrado. Era la Luna quien hablaba: Kamer, como la llamaban antiguamente en turco, la luz del primer cielo.",
"No pudo responder, pero Kamer no necesitaba voz para escucharlo. «Crees que has perdido tu luz», dijo. «Dime, ¿dónde está el Sol esta noche? Descansando. Me ha dejado su luz; esta plata que ves es en realidad suya. Nadie dice que el Sol nos ha olvidado: todos saben que volverá al amanecer. Yo también adelgazo cada mes y durante tres noches nadie me ve. Luego vuelvo, y nadie se enfada conmigo».",
"Y siguió: «Tú eres igual. La gente no va al café solo por tus historias. Va a verte a ti. Mientras tu voz descansa, tu cariño sigue en su sitio. Deja que otros brillen un poco. Y escucha tú un poco».",
"Sadık Efendi cerró los ojos. Las olas lamían las piedras. A lo lejos alguien tocaba el ney, la flauta de caña. Un perro ladró y se calló. ¡Cuántos sonidos no había escuchado nunca, de tanto contar!",
"De vuelta a casa pasó por delante del café. La puerta estaba entornada. Dentro, su aprendiz Hasan, con manos temblorosas, contaba una historia aprendida de él, y todos escuchaban en silencio. Alguien lo vio en la puerta y, sin decir nada, le acercó una silla; los demás lo saludaron con la cabeza. Se sentó, y un té tibio le calentó las manos. Por primera vez en su vida escuchó una historia desde la última fila, feliz.",
"Esa noche, al acostarse, la luz de la Luna entraba por la ventana. Tenía el pecho ligero. Quizá la voz tampoco volvería mañana, ni pasado. Pero ya sabía que su luz seguía ahí. Tú tampoco tienes que brillar esta noche. Confíale tu luz a la Luna por una noche. Afloja los hombros, alarga la respiración. No tienes que hacer nada para que te quieran. Descansa como el Sol; mañana volverás a salir. Buenas noches."]}
,

{id:"m_basak",s:5,n:"El cuento de Virgo",t:"La margarita que nadie plantó",k:"Nurten ve cada fallo de su huerto, hasta que unas margaritas silvestres le enseñan que no hace falta ser perfecta.",w:633,m:[
"Al pie del Kazdağı, en una aldea que olía a tomillo, vivía una mujer llamada Nurten. Detrás de su casa tenía un pequeño huerto donde crecían menta, salvia, tilo, manzanilla y muchas hierbas más. Nurten las secaba, las metía en saquitos y se las daba a quien las necesitara: tilo para el niño con tos, manzanilla para el anciano que no dormía, melisa para la madre cansada.",
"Los vecinos confiaban en ella. Nurten lo hacía todo con esmero. Recogía las hierbas a la hora justa, las secaba a la sombra justa y escribía el nombre en cada saquito. Conocía cada palmo de su huerto. Pero tenía una costumbre: siempre veía lo que faltaba. Si entre mil hojas había una amarilla, sus ojos iban a ella. Si entre cien cosas bien hechas había una a medias, su mente se quedaba enganchada ahí.",
"Un día, Elvan, la hija de la vecina, le preguntó: «Tía, ¿por qué tus hierbas huelen tan bien?». Nurten sonrió, pero por dentro pensó: «Podrían oler mejor». Nunca se decía «ya está».",
"Por las tardes recorría el huerto contando tareas. Esta hilera sin escardar. Este plantón torcido. Este saquito con la costura corrida. Al acostarse, la lista seguía sin terminar. Nurten miraba al techo, pensando en mañana. Su huerto era para ella un examen que nunca acababa.",
"Una noche de verano tampoco pudo dormir. Tomó su farol y salió al huerto. La media luna daba una luz suave. Paseando entre las hileras, pensó en la partera Hayriye, que de niña le enseñó el oficio. El huerto de Hayriye nunca fue perfecto: las hierbas se mezclaban y un lado de la cerca siempre estaba torcido. Pero media aldea había encontrado remedio en él.",
"Una vez, la pequeña Nurten quiso arrancar unas malas hierbas. Hayriye la detuvo. «Espera», le dijo. «Primero mira qué es». Lo que quería arrancar resultó ser hipérico, de flores amarillas. Hayriye se rió. «Un huerto no es bonito por ser perfecto, hija. Es bonito por el cariño que se le pone. Y a veces, porque lo dejas crecer a su manera».",
"Nurten dejó el farol en el suelo y, por primera vez, miró el huerto sin contar, solo mirando. A la luz de la luna, las hojas de menta parecían de plata. Sobre la salvia se encendía y se apagaba una luciérnaga. Al pie de la cerca, donde nunca había plantado nada, había brotado un grupito de margaritas. Las habría traído el viento. Nadie les había abierto surco ni las había regado. Pero estaban ahí, y eran preciosas.",
"Nurten se agachó y las tocó. No las iba a arrancar. Luego miró el plantón torcido. Torcido, sí, pero había echado hojas. Miró la costura corrida del saquito. Corrida, sí, pero el tilo que guardaba había curado a un niño.",
"Esa noche, en vez de añadir algo a la lista, quitó algo. Luego otra cosa. Cuanto más se acortaba la lista, más se le aflojaban los hombros. El huerto no era perfecto. Pero vivía, olía y curaba. Eso bastaba; era incluso de sobra.",
"Volviendo a casa, cortó un puñado de menta. En la cocina se preparó una infusión de tilo. Casi todas las noches la preparaba para otros; esta noche era para ella. Sostuvo el vaso entre las manos y aspiró el vapor. El calor le subió de la punta de los dedos a las muñecas. Sus manos olían a menta.",
"Deja tú también de contar esta noche lo que quedó pendiente. No hacía falta que todo lo de hoy fuera perfecto. Le pusiste cariño, y basta. El plantón un poco torcido también crece. La margarita que brota sola también es bonita. Ahora cierra la lista, cierra los ojos. Piensa en el olor del tilo, en un vaso tibio entre las manos. Inspira, espira. El huerto también crece de noche. Buenas noches."]}
,

{id:"m_terazi",s:6,n:"El cuento de Libra",t:"Los dos platillos",k:"Leman Hanım, una costurera que no sabe decir que no, aprende a orillas del Haliç (el Cuerno de Oro) a ponerse también en la balanza.",w:638,m:[
"A orillas del Haliç, el Cuerno de Oro, en la planta baja de una de las casas de colores de Balat, había un pequeño taller de costura. En el cristal decía «Taller de Leman». Dentro, una máquina de coser, una plancha, un espejo grande y rollos de tela por todas partes.",
"Leman Hanım cosía todos los vestidos de novia del barrio, y también la ropa de fiesta, los uniformes escolares, el único traje de un abuelo. Pero la gente no iba solo por la costura: se sentaba y le contaba sus penas. Leman Hanım escuchaba a todos y a todos les daba la razón. Calmaba a los enfadados y reconciliaba a los peleados. «Lo que diga Leman Hanım», decían los vecinos.",
"Leman Hanım no sabía decir que no. Si alguien pedía un vestido dos días antes de la fiesta, cosía hasta medianoche. Si alguien decía «te pago luego», no protestaba. Si alguien no sabía elegir un color, elegía en su lugar y se callaba su propia opinión. No quería herir a nadie. Cuando todos estaban contentos, ella también lo estaba. O eso creía.",
"Una tarde, al cerrar, se vio en el espejo. Llevaba años probando vestidos ajenos en ese espejo, y ya no tenía ninguno suyo. Vestía siempre la misma chaqueta gris. Tenía la cara cansada. Por un momento no se reconoció.",
"Cerró con llave y caminó hasta la orilla. El agua del Cuerno de Oro se había oscurecido y en la otra orilla las luces se encendían una a una. A lo lejos sonó la sirena de un vapor. Las gaviotas daban su última vuelta y se retiraban a los tejados. Al oeste brillaba una estrella, sola, la primera de todas.",
"Leman Hanım se sentó en un banco. A su lado se sentó una mujer elegante, con un chal del color del cielo al atardecer. Su sonrisa le resultaba conocida.",
"«Soy Zühre», dijo la mujer, y Leman recordó que así llamaban antiguamente a Venus en turco. «Cada tarde soy la primera en aparecer. Me has visto mil veces desde tu taller, pero nunca te has parado a mirarme».",
"«No he tenido tiempo», dijo Leman Hanım.",
"Zühre asintió. «Lo sé. Tú sostienes la balanza de todos. Pero una balanza tiene dos platillos. En uno pusiste a todo el mundo y el otro lo dejaste vacío. Así, siempre se inclina hacia un lado».",
"«¿Y qué pongo en el otro platillo?»",
"«A ti», dijo Zühre. «Tu cansancio, el color que te gusta, los noes que quieres decir. También tienen que pesar. No temas: nadie te querrá menos por eso. Una balanza equilibrada pesa con más justicia para todos».",
"Leman Hanım se quedó callada un buen rato. Luego se rió. Recordó que desde niña quería un vestido azul noche. Nunca se lo había cosido: siempre apartaba esa tela para otra.",
"A la mañana siguiente abrió el taller una hora más tarde. Bajó del estante la tela azul noche y cortó primero su propio vestido. Las tijeras no le temblaron en la mano; hacía años que no se sentía tan segura. Por la tarde, una clienta le pidió un vestido para la fiesta. Leman Hanım sonrió con amabilidad. «Para después de la fiesta, sí», dijo. La clienta se sorprendió, y luego dijo: «Está bien». El mundo no se hundió. Al salir, se volvió en la puerta: «Felices fiestas también a ti, Leman Hanım».",
"Esa tarde se miró en el espejo con su vestido nuevo. Esta vez sí se reconoció.",
"Esta noche, ponte tú también en el otro platillo. ¿En quién pensaste hoy? ¿A quién intentaste contentar? Todo eso está bien. Ahora te toca a ti. Que pesen también tu cansancio y tus deseos. Un no amable también es una forma de cariño. Suelta los hombros, equilibra la respiración. Igual al tomar aire que al soltarlo. Los platillos se van igualando. Buenas noches."]}
,

{id:"m_akrep",s:7,n:"El cuento de Escorpio",t:"Las estrellas del pozo",k:"Kadir lleva años cargando una vieja herida como una piedra. Una noche la deja caer en el pozo de la aldea, y las estrellas vuelven a su sitio.",w:634,m:[
"En medio de la estepa, en una aldea donde hasta el viento se cansaba y se detenía, había un pozo antiguo. Siglos de manos habían alisado su brocal de piedra. De día, los aldeanos sacaban agua y charlaban en el borde. Pero pasada la medianoche solo iba Kadir.",
"Kadir hablaba poco y miraba hondo. La gente le confiaba sus secretos y él los guardaba todos; el suyo no lo contaba. Llevaba años con una herida en el pecho: alguien en quien había confiado mucho lo había dejado a mitad del camino. Desde entonces, un muro silencioso rodeaba su corazón.",
"Esa herida era para él como una piedra: pequeña, pero muy pesada. De día, con el trabajo, la olvidaba; de noche volvía a posársele en el pecho. Desvelado, se levantaba y se iba al pozo.",
"Aquella noche helaba, y el cielo estaba limpísimo. Kadir apoyó los codos en el brocal y miró el agua oscura. Las estrellas brillaban también en el fondo, como si dentro de la tierra se hubiera abierto un segundo cielo.",
"Kadir miró largo rato. Luego sacó del bolsillo una piedra de verdad. La había recogido a un lado del camino años atrás, el día de aquella herida. No sabía por qué. Quizá para no olvidar. Quizá para saber algún día qué hacer con ella. Estaba fría y siempre pesaba lo mismo.",
"A lo lejos ladró un perro y se calló. En el establo se movió una vaca. Kadir giró la piedra en la mano. «¿Hasta cuándo te voy a llevar?», susurró. Su voz cayó al pozo, resonó y se apagó despacio.",
"Y Kadir se dio cuenta de algo. Llevar esa piedra no lo había protegido. El muro no había dejado a nadie fuera; solo lo había dejado a él dentro. La herida le hacía revivir cada noche un día que había terminado hacía mucho. Aquella persona ya estaba lejos. Solo Kadir seguía parado a un lado de aquel camino.",
"Perdonar, pensó, no era hacer como si nada hubiera pasado. Había pasado, y había dolido. Pero no tenía por qué llevar ese dolor en el bolsillo cada noche. Soltar no era olvidar; era solo dejar la carga en el suelo. Podía hacerlo por sí mismo. Nadie lo sabría, salvo el pozo y el cielo.",
"Extendió la mano sobre el pozo y la mantuvo así un rato. La palma no quería abrirse; los dedos llevaban años apretando esa piedra. Kadir no tuvo prisa. Respiró hondo. Otra vez. Luego aflojó los dedos uno a uno.",
"La piedra cayó. Por un instante no se oyó nada. Luego, muy abajo, sonó un chapoteo suave. Las estrellas del agua se deshicieron, temblaron, y la luz golpeó en anillos las paredes del pozo. Kadir contuvo el aliento. Los anillos se fueron achicando y el agua se aquietó. Y las estrellas volvieron una a una a su sitio. No se había perdido ninguna. El cielo seguía allí, más brillante que antes.",
"Kadir se puso la mano en el pecho. Sentía una ligereza. Quizá la herida no se había ido del todo, pero ya no pesaba como una piedra, sino como una hoja. Se podía llevar. Quizá con el tiempo se iría volando.",
"Por el este aún no había señal del alba; la noche era larga todavía. Kadir volvió a casa. Se tapó con la manta y, por primera vez en años, se acostó boca arriba, con los brazos a los lados. Respiraba tranquilo.",
"Piensa tú también esta noche en alguna piedra que llevas. Quizá una herida a la que ni siquiera has puesto nombre. No tienes que soltarla ahora. Solo afloja un poco la mano. Abre los dedos uno a uno. El agua del pozo lo recibe todo en silencio, y las estrellas vuelven a su sitio. Toma aire, suéltalo despacio. Que el pecho se te aligere. Buenas noches."]}
,

{id:"m_yay",s:8,n:"El cuento de Sagitario",t:"La última caravana",k:"En la última noche de su último viaje, Yusuf Ağa, guía de caravanas durante cuarenta años, oye de Müşteri (Júpiter) que un camino no se recorre solo con los pies.",w:638,m:[
"Yusuf Ağa llevaba cuarenta años guiando caravanas. De Alepo a Bursa, de Tabriz a Konya, por montañas, llanuras y bordes de desiertos. Había posadas que reconocían de lejos sus campanillas, y bazares que lo esperaban. El camino era su casa. Si pasaba más de tres noches en un sitio, se agobiaba y no dejaba de mirar al horizonte.",
"Pero los años pasaban: sus rodillas ya no eran las de antes y le costaba subir a la silla. Su hijo Selim ya conocía los caminos, y esta vez iría él al frente. Yusuf Ağa se quedaría en su casa del pueblo.",
"La última noche de la última caravana pararon en el patio de un caravasar. Alrededor del fuego, los viajeros charlaban; uno tocaba el saz, otro contaba una vieja historia. Yusuf Ağa escuchó un rato y luego subió por la escalera de piedra a la azotea.",
"Arriba, el cielo se extendía como una alfombra sin fin. Se sentó contra la piedra y buscó enseguida aquella luz conocida. Ahí estaba: Müşteri, como llamaban antiguamente a Júpiter en turco, la gran estrella amarillenta del sexto cielo, que avanza despacio. Durante cuarenta años la había mirado cada noche. Cuando se perdía, le preguntaba el camino.",
"«Viejo amigo», dijo Yusuf Ağa en voz baja, «ya no volveré a partir».",
"El viento susurró, y a Yusuf Ağa le pareció que la estrella grande y paciente le respondía. «Yo tampoco paso cada noche por el mismo camino», dijo la voz. «Camino despacio: doy una vuelta al cielo cada doce años. Algunas noches parece que retrocedo. Pero siempre estoy en camino. Un camino no se recorre solo con los pies».",
"Yusuf Ağa se rió. «¿Y qué viaje hace un viejo en su casa?»",
"«Has recorrido el mundo durante cuarenta años», dijo la voz. «Ahora es tiempo de recorrer lo que has visto. Cada posada es una historia; cada bazar, un libro. Nadie los conoce como tú. Cuéntalos: a tus nietos, a los vecinos, a los jóvenes del café. Cuando se cuenta una historia, quien la escucha también se pone en camino».",
"Yusuf Ağa cerró los ojos. Primero le vino el olor a especias del bazar de Alepo. Luego una noche en la meseta de Erzurum, con la luz de la luna sobre la nieve. El té que le ofreció un alfombrero en Tabriz. El sol saliendo al borde de un desierto. Nada se había perdido; lo llevaba todo dentro. No era la carga de cuarenta años: era su tesoro.",
"Desde abajo llegó la voz de Selim, que revisaba los camellos y daba órdenes para mañana. Era una voz tranquila, segura. Yusuf Ağa oyó en ella su propia juventud y sintió una punzada, que despacio se volvió orgullo. El camino no se acababa. Solo cambiaba de manos.",
"Selim subió a la azotea y se sentó junto a su padre. «¿No duermes, padre?»",
"«Hablaba con un viejo amigo», dijo él, señalando el cielo. «Mira, esa estrella grande. Si alguna vez te pierdes, mírala. Siempre camina despacio, pero siempre está en camino».",
"Selim miró, y callaron un rato. El humo del fuego subía en una cinta fina. El saz había callado; los viajeros dormían envueltos en sus mantas. Los camellos respiraban hondo.",
"A Yusuf Ağa le pesaban los párpados. Esa noche el sueño era como llegar a una posada: había bajado la carga, se había quitado los zapatos, había apoyado la espalda en una pared tibia. Mañana la caravana partiría sin él, y eso era lo más natural del mundo.",
"Imagina tú también esta noche que haces un alto en el camino. Baja tu carga. Estira los pies. Los lugares que has visto y la gente que conoces siguen dentro de ti. En el cielo hay una estrella que camina despacio y nunca tiene prisa. Tú tampoco la tengas. Toma aire, suéltalo. El camino seguirá ahí mañana. Buenas noches."]}
,

{id:"m_oglak",s:9,n:"El cuento de Capricornio",t:"La bajada de los pastos altos",k:"Şerife, la pastora, baja el rebaño sano y salvo de los pastos altos y, mirando a Zühal (Saturno), el viajero más lento, aprende a dejar la carga en el suelo.",w:640,m:[
"En los pastos altos del Kaçkar, donde terminaban los árboles, Şerife tenía una cabaña de piedra. Pasaba allí todo el verano con el rebaño de la aldea: doscientas ovejas, treinta cabras y Karabaş, el viejo perro pastor. Se levantaba antes que el sol y se acostaba con las estrellas. Cada tarea tenía su hora, y cada hora su tarea.",
"Los aldeanos confiaban en ella. «Si el rebaño está con Şerife, estamos tranquilos», decían. Si se perdía un cordero, Şerife lo encontraba. Si se acercaba un lobo, lo presentía. Si venía tormenta, lo sabía un día antes. Nunca se quejaba; parecía no cansarse nunca. Pero se cansaba. Solo que no lo decía.",
"Aquel año el otoño llegó pronto. Una mañana vio la primera escarcha sobre la hierba: era hora de bajar. El descenso a la aldea llevaba tres días de laderas, senderos y arroyos. Şerife cerró bien la cabaña y echó a andar tras el rebaño.",
"Caminó tres días sin parar. Delante, Karabaş; detrás, Şerife. El rebaño bajaba la ladera como un río. Un cordero se enredó en las zarzas, y Şerife lo sacó. Una cabra trepó a las rocas, y Şerife la bajó. Por las noches, aun dormitando junto al fuego, tenía un oído en el rebaño.",
"Al final de la tercera jornada llegaron a la aldea. Todos habían salido a sus puertas. Los niños contaban los corderos; las mujeres le traían sopa caliente. No faltaba ni uno. El jefe de la aldea le estrechó la mano. «Gracias, hija», le dijo. «Otra vez, todos sanos y salvos».",
"Esa noche Şerife se acostó en su propia cama, pero el sueño no llegaba. Como tantas otras veces, subió a la azotea. Tenía las manos vacías, y eso le resultaba extraño. Buscaba algo que hacer: una oveja que contar, una cerca que arreglar, una puerta que revisar.",
"El cielo estaba despejado. Las estrellas no estaban tan cerca como arriba, en los pastos, pero allí estaban. Al oeste, justo sobre las montañas, brillaba una luz pálida y amarillenta: Zühal, el viejo nombre turco de Saturno. Su padre se la había enseñado de niña. «Es el piso más alto», le dijo, «el séptimo cielo. Es el viajero más lento: tarda veintinueve años en dar la vuelta al cielo».",
"Şerife miró aquella luz pálida. Veintinueve años: casi su propia edad. Un viajero que avanzaba sin prisa y sin queja. Y por primera vez se preguntó: ¿se detendría Zühal alguna vez? Cada año, durante unos meses, parecía ir hacia atrás; eso contaba su padre. Quizá descansaba. Quizá miraba el camino recorrido.",
"Una brisa le acarició el pelo. Y a Şerife le pareció oír un pensamiento que llegaba de aquella luz lenta: llevar la carga es un trabajo. Dejarla en el suelo también lo es. Y lo segundo es más difícil.",
"Solo entonces notó lo tensos que tenía los hombros. No desde hacía tres días: quizá desde hacía años. Estaba tan acostumbrada a cargarlo todo que no sabía qué hacer sin carga. Pero el rebaño estaba en el redil. El perro dormía ante la puerta. Nadie esperaba nada de ella esa noche.",
"Bajó despacio los hombros. Puso las manos sobre las rodillas, con las palmas hacia arriba. Palmas vacías. Por primera vez, ese vacío no le pareció una falta, sino un regalo.",
"Desde el redil llegó el balido de un cordero, y luego la respuesta tranquila de su madre. Después, silencio. Şerife sonrió. Todos estaban allí. Todos a salvo. Ella también.",
"Deja tú también esta noche tu carga en el suelo por un momento. Hoy hiciste lo que tenías que hacer; lo que no pudiste puede esperar a mañana. Baja los hombros. Vuelve las palmas hacia arriba. En el cielo, hasta el viajero más lento se detiene a descansar. Toma aire, suéltalo despacio. El rebaño está en el redil, la puerta cerrada, el fuego casi apagado. Buenas noches."]}
,

{id:"m_kova",s:10,n:"El cuento de Acuario",t:"El reloj del barrio",k:"Ekrem, el relojero, siempre se ha sentido un poco al margen, hasta que una noche, junto a la fuente, oye que él es el tiempo de todo el barrio.",w:633,m:[
"En Kuzguncuk, a media cuesta, había una vieja fuente de barrio, de pila de mármol gastada y caño de cobre labrado. Enfrente, en el piso alto de una casa de madera, vivía Ekrem, el relojero. Arreglaba relojes estropeados, brújulas paradas y viejas cajas de música que nadie más sabía reparar.",
"En el barrio querían a Ekrem, aunque lo encontraban un poco raro. Trabajaba cuando todos se acostaban y dormía cuando todos se levantaban. En el café, entre charlas de fútbol, él hablaba de la distancia de las estrellas. En las bodas se quedaba en un rincón mirando a la gente. Lo respetaban, pero a veces Ekrem se sentía dentro de una campana de cristal: veía y oía a todos, pero no llegaba a tocar a nadie.",
"Una noche de invierno estaba en su taller, ante el banco de trabajo, con una cajita de música que le había traído un niño. Al abrir la tapa debía girar una bailarina, pero no giraba. Ekrem se puso la lupa y examinó uno a uno los engranajes diminutos. Ninguno estaba roto. Solo uno se había movido un pelo de su sitio.",
"Lo colocó en su lugar y abrió la tapa. La bailarina giró y una melodía fina llenó el cuarto. Ekrem sonrió y miró por la ventana: la calle estaba desierta. Las farolas dibujaban círculos amarillos en la acera. De la fuente llegaba un hilo de agua.",
"Entonces le vino una idea. Cada engranaje de aquella cajita era distinto: unos grandes, otros pequeños; unos giraban deprisa, otros despacio. Pero si faltaba uno solo, la bailarina no giraba. Ser distinto no quería decir estar fuera de lugar.",
"Ekrem se puso el abrigo y bajó. En la fuente, se lavó la cara con agua fría. Al levantar la cabeza vio el cielo. Las nubes se habían ido, y las estrellas estaban esparcidas sobre el Bósforo.",
"Ekrem conocía los nombres de las estrellas por libros antiguos. A diferencia de los planetas, las estrellas fijas nunca cambiaban de sitio. Estaban lejísimos unas de otras, a cien o a mil años luz, y ninguna tocaba a otra. Pero juntas formaban constelaciones, y quien las miraba de lejos las veía como un todo: un cántaro, una balanza, un arco. Cada una brillaba en su sitio, y todas juntas dibujaban una figura.",
"A su espalda chirrió una puerta. De la casa de la esquina salió la vieja tía Melek con un cántaro. «Ekrem, hijo, ¿qué haces aquí a estas horas?»",
"«Miraba las estrellas», dijo Ekrem.",
"La tía Melek puso el cántaro bajo el caño. «El mes pasado me arreglaste el reloj», dijo. «Un reloj de cuarenta años, de mi difunto marido. Cada mañana, cuando suena, me acuerdo de ti. Y en este barrio todos igual. El reloj de mi puerta, el de pared de la tienda de Hüseyin, el timbre de la escuela: todos los arreglaste tú. Tú eres el tiempo de este barrio, hijo. ¿No lo sabías?»",
"Ekrem no supo qué decir. La tía Melek llenó el cántaro, le deseó buenas noches y se fue. Él se quedó junto a la fuente. Era como si en la campana de cristal se hubiera abierto una grieta fina por la que entraba un aire tibio.",
"De vuelta en el taller, abrió otra vez la cajita y bajó la luz del banco. El tictac de decenas de relojes llenaba el cuarto. Cada uno latía con su propio sonido, pero todos juntos, como una lluvia tranquila.",
"Piensa tú también esta noche en los lugares donde te sientes diferente. Esa diferencia no te separa; te pone en tu sitio. Quien mira desde lejos te ve dentro del conjunto. Las estrellas del cielo dibujan una figura sin tocarse. Respira. Escucha el tictac de los relojes, el agua de la fuente. Tú también formas parte de esa figura. Buenas noches."]}
,

{id:"m_balik",s:11,n:"El cuento de Piscis",t:"Lo que guarda el mar",k:"Dilek se lleva dentro las penas de todos. Una noche, meciéndose en su barca, ve que el mar lo carga todo y no se aferra a nada.",w:635,m:[
"En una islita del Egeo, al final del puerto, había amarrada una barca pintada de azul. Era de Dilek, que de día enseñaba dibujo en la escuelita de la isla y al atardecer salía al mar. No pescaba: solo escuchaba el agua. Los isleños la llamaban «la hija del mar», porque nadie conocía como ella los silencios del mar antes de la tormenta y su respiración después de la lluvia.",
"Dilek sentía las penas ajenas como propias. Si un alumno estaba triste, no se le iba de la cabeza en todo el día. Si a un vecino se le estropeaba la barca, ella perdía el sueño. Si había una desgracia en un país lejano, pensaba en esa gente durante días. Su corazón era como una esponja: lo absorbía todo y no sabía soltar nada.",
"Aquel había sido uno de esos días. En la escuela, una niña había llorado porque su madre estaba enferma. En el mercado, un viejo pescador le había hablado de sus redes rotas. En el café, alguien le había confiado su soledad. Dilek lo había escuchado y guardado todo. Ahora el pecho se le desbordaba.",
"Soltó la barca y salió del puerto, hundiendo los remos sin ruido. El farolito de la proa trazaba sobre el agua un camino de oro tembloroso. El mar estaba en calma. Ni ola ni viento. Solo la respiración suave del agua bajo la barca.",
"Cuando las luces del puerto se hicieron pequeñas, metió los remos. La barca empezó a mecerse sola, muy despacio, como una cuna. Dilek se tumbó, con la cabeza en la popa. La Vía Láctea se extendía sobre ella de un extremo a otro, como un velo blanco.",
"Dejó la mano en el agua tibia, que le corría entre los dedos como seda. Y Dilek pensó en todo lo que llevaba aquel mar: barcos hundidos, anillos perdidos, lluvias, lágrimas, todo lo que traen los ríos, el cansancio de todas las orillas. Y aun así estaba en calma. Tan quieto que reflejaba las estrellas.",
"El mar lo cargaba todo, pero no retenía nada. Lo que llegaba se quedaba un tiempo y luego bajaba a lo hondo, se mezclaba con la sal y la luz y se volvía otra cosa. El mar no rechazaba ninguna pena. Pero tampoco se aferraba a ninguna.",
"Dilek respiró hondo y pensó en lo que le llenaba el pecho. La niña que lloraba. Las redes rotas. El hombre solo. Recordó a cada uno con cariño. Luego los fue soltando despacio, como si los dejara en el agua bajo su mano. No para olvidarlos, sino para poder llevarlos. Mañana volvería a escuchar y a acompañar. Pero esta noche podía confiarlo todo al mar.",
"A lo lejos cantó un pájaro nocturno. Un pez saltó y se hundió, dejando un anillo de plata. El farol crujió suavemente. Dilek cerró los ojos. La barca se mecía. A un lado, al otro. A un lado, al otro. Como cuando su madre la mecía en brazos.",
"Había salido la Luna, un creciente fino sobre el mar: Kamer, como la llamaban antiguamente en turco, el cielo más cercano, la viajera que más se parece a la tierra. Tendió sobre el agua un camino de plata, y a Dilek le pareció que le decía: «Tú también te pareces al mar. Puedes cargarlo todo. Pero no te aferres».",
"Dilek se quedó así largo rato. Luego tomó los remos y volvió al puerto. Sentía el pecho más ligero. Seguía lleno, pero ya no se desbordaba. Era hondo, como el mar.",
"Piensa tú también esta noche en todo lo que has recogido hoy: la tristeza de otros, tu propio cansancio. Déjalo todo un rato en el agua. No se perderá; solo descansará. Siente cómo se mece la barca. A un lado, al otro. Toma aire, suéltalo. El mar te sostiene. Buenas noches."]}

];
return M})();
if(typeof module!=="undefined")module.exports=MASAL_ES;
/* Mi informe del cielo (Gökyüzü Raporum) — Spanish texts (V0.8.2). Same keys as rapor_tr.js.
   Planet names that arrive as Turkish keys (e.g. the chart ruler) are rendered through PN; houses are written «en la casa 7».
   CARD.* receive SIGNT[s][0] from lang_es (feminine adjectives, «valiente, directa y rápida»), so every frame uses a feminine noun
   («tu naturaleza es …», «de una manera …», «una actitud …»); SIGNT[s][1] and DOM[] always follow a colon,
   so they can be any noun or infinitive phrase. Reader addressed with «tú», gender-neutral sentences. */
var RAPOR_ES=(function(){
const PN={"Güneş":"el Sol","Ay":"la Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Uranüs":"Urano","Neptün":"Neptuno","Plüton":"Plutón"};
const pn=p=>PN[p]||p;
const SECS={harita:"Carta",yillar:"Los próximos 3 años",sayilar:"Números",dogu:"La mirada de Oriente",uyum:"Compatibilidad"};
const SECD={harita:"Tu carta natal, sus cinco firmas y tu carácter, capa por capa",
 yillar:"Amor, trabajo, dinero y energía año por año; eventos con fecha y días para marcar en el calendario",
 sayilar:"El ciclo de vida, los años personales, los números principales y la Matriz del Destino",
 dogu:"Los años en que coinciden cuatro sistemas, BaZi, tu carta védica y las Nueve Estrellas Ki",
 uyum:"Tu compatibilidad con otro perfil: la puntuación común de siete sistemas, sinastría occidental, los 36 puntos védicos, China, las Nueve Estrellas Ki y numerología"};
const PK={"Güneş":"la identidad y la voluntad","Ay":"las emociones y las necesidades","Merkür":"la mente y la comunicación","Venüs":"el amor, el placer y los valores","Mars":"la energía y el valor","Jüpiter":"el crecimiento y el optimismo","Satürn":"la responsabilidad y los límites","Uranüs":"la libertad y los cambios repentinos","Neptün":"la imaginación y la intuición","Plüton":"el poder y la transformación","Kuzey Düğüm":"la dirección de crecimiento","Yükselen":"la imagen y la primera impresión","MC":"la carrera y tu lugar en el mundo"};
const AK={"kavuşum":"se entrelazan: cuando uno se activa, también se activa el otro","üçgen":"fluyen con facilidad: es uno de los talentos naturales de tu carta","altmışlık":"se abren puertas entre sí: una oportunidad que aparece con un poco de esfuerzo","kare":"rozan entre sí: esa tensión cansa, pero te hace crecer","karşıt":"se miran de frente: te enseñan a encontrar el equilibrio entre dos extremos"};
/* CORN[i][0] follows «a 3° de tu …» in ui_mod_es rap.sigAngP; CORN[i][1] follows «a través de» (start it without «el», or ui_mod_es contracts it to «del») */
const CORN=[["Ascendente","tu imagen, tu cuerpo y tu forma de encarar la vida"],null,null,["Fondo del Cielo (IC)","tu hogar, tu familia y tus raíces"],null,null,["Descendente","las relaciones y las sociedades"],null,null,["Medio Cielo (MC)","la carrera y tu lugar en el mundo"]];
/* headings: by the sign's element [fire, earth, air, water] */
const HL={"Güneş":["Alguien que enciende su luz con valentía","Alguien que construye despacio, pero firme","Alguien que vive de ideas y de vínculos","Alguien que se orienta por lo que siente"],
 "Ay":["Tormentas rápidas, sinceras y breves","Un corazón que busca seguridad y orden","Un mundo interior que se alivia hablando","Emociones profundas y protectoras"],
 "Yükselen":["Una primera impresión enérgica y directa","Una presencia serena que inspira confianza","Un aire relajado, sociable y curioso","Un trato suave, intuitivo y atento"],
 "Merkür":["Una mente rápida y directa","Una mente práctica y metódica","Una mente curiosa que lo conecta todo","Una mente intuitiva, de buena memoria"],
 "Venüs":["Un amor apasionado y abierto","Un amor fiel y sensual","Un amor amistoso y libre","Un amor profundo y tierno"],
 "Mars":["Una energía que arranca rápido","Una energía paciente y resistente","Una energía que despiertan las ideas","Una energía que crece con las emociones"],
 "Jüpiter":["La suerte llega con valentía","La suerte llega con esfuerzo y paciencia","La suerte llega a través de personas e ideas","La suerte llega con intuición y ternura"],
 "Satürn":["Un fuego que la paciencia educa","Una disciplina que pone cimientos firmes","Una responsabilidad que ordena las ideas","Una fuerza que nace de la madurez emocional"]};
const CARD={
 sun:(a,n,h,dom)=>`En esencia, tu naturaleza es ${a}. Lo que te llena de vida: ${n}.${h?` El Sol está en tu casa ${h}; ahí está el escenario principal de tu vida: ${dom}.`:""}`,
 moon:(a,n,h,dom)=>`En lo emocional, tu manera de reaccionar es ${a}. Lo que te da calma por dentro: ${n}.${h?` La Luna está en tu casa ${h}; tu equilibrio emocional se construye sobre todo a través de estos temas: ${dom}.`:""}`,
 asc:(a,n)=>`A primera vista, tu presencia parece ${a}. A lo nuevo te acercas con este deseo: ${n}.`,
 ruler:(rl,loc,h,dom)=>` El regente de tu carta, ${pn(rl)}, está ${loc}, en la casa ${h}; el rumbo de tu vida se define sobre todo por estos temas: ${dom}.`,
 merc:(a,n,h,dom)=>`Tu manera de pensar es ${a}. Lo que más alimenta tu mente: ${n}.${h?` Mercurio está en tu casa ${h}; tu mente se ocupa sobre todo de estos temas: ${dom}.`:""}`,
 ven:(a,n,h,dom)=>`En el amor, tu forma de querer es ${a}. Lo que te hace feliz: ${n}.${h?` Venus está en tu casa ${h}; el placer, la armonía y las ganancias llegan sobre todo por aquí: ${dom}.`:""}`,
 mars:(a,n,h,dom)=>`Usas tu energía de una manera ${a}. Lo que te pone en marcha: ${n}.${h?` Marte está en tu casa ${h}; das tu lucha principal en este terreno: ${dom}.`:""}`,
 jup:(a,n,h,dom)=>`Aprovechas las oportunidades con una actitud ${a}. Lo que te hace crecer: ${n}.${h?` Júpiter está en tu casa ${h}; las puertas se abren sobre todo por aquí: ${dom}.`:""}`,
 sat:(a,n,h,dom)=>`Con el tiempo, la vida te enseña a tener una actitud ${a}; esta lección pide paciencia.${h?` Saturno está en tu casa ${h}; el esfuerzo y la responsabilidad se concentran en este terreno: ${dom}. Con el tiempo, aquí encontrarás tu suelo más firme.`:""}`,
 nodes:(loc,h,dom,h2,dom2)=>`El Nodo Norte de la Luna está ${loc}${h?`, en la casa ${h}`:""}: en esta vida, tu dirección de crecimiento apunta ${h?`hacia estos temas: ${dom}`:"hacia los temas de este signo"}.${h2?` El Nodo Sur está en el extremo opuesto, en la casa ${h2}: ${dom2}. Ese es el terreno que ya conoces y donde te sientes a gusto. No te apoyes demasiado en él; da pasos hacia el norte.`:""}`,
 phase:(ph,pht)=>`Cuando naciste, la Luna estaba en la fase de ${ph}. ${pht}`,
 fort:(loc,h,dom)=>` La Parte de la Fortuna está ${loc}, en la casa ${h}; las cosas fluyen solas sobre todo en este terreno: ${dom}.`};
const CARDK={sun:"Sol",moon:"Luna",asc:"Ascendente",merc:"Mercurio",ven:"Venus",mars:"Marte",jup:"Júpiter",sat:"Saturno"};
/* years: 5 levels (hard → very supported) */
const LV={genel:["Prueba y paciencia","Lento y con cuidado","Equilibrado y normal","Con apoyo y fluido","Impulso y expansión"],
 ask:["Claridad y prueba","Con altibajos, pide paciencia","Tranquilo y normal","Cálido y con apoyo","Brillante para el amor"],
 is:["Carga y reorganización","Avance lento","Estable","Productivo y visible","Arranque y ascenso"],
 para:["Prudencia y ahorro","Con altibajos, cuida el presupuesto","Equilibrado","Ganancias con apoyo","Año de crecimiento"],
 sag:["El descanso, primero","Ajusta el ritmo","Normal","Con energía","Vital y fuerte"]};
/* report.js uses YWF for the section title ("2027: año de prueba, 2028: año de equilibrio") */
const YW=["Año de prueba","Año de paciencia","Año de equilibrio","Año de construcción","Año de impulso"],YWF=(y,w)=>`${y}: ${w.toLocaleLowerCase("es")}`;
const DO={ask:["No alargues la incertidumbre: di con claridad lo que quieres. Deja las grandes decisiones para después de los meses más difíciles del año.","Dedica tiempo a tu relación con regularidad; este año, los gestos pequeños y constantes marcan una gran diferencia.","Mantén el corazón abierto: es un año que favorece los encuentros y los grandes pasos. Aprovecha tus mejores meses."],
 is:["En lugar de lanzarte a algo nuevo, afianza lo que ya tienes. Lee los contratos con atención y reparte la carga.","Avanza con constancia; es un buen año para desarrollar una habilidad o poner orden en tu rutina.","Empieza este año ese proyecto nuevo; déjate ver en los meses de más apoyo y usa tus contactos."],
 para:["Guarda un poco de dinero y no intentes crecer a base de deudas. Deja las compras grandes para más adelante.","Revisa tu presupuesto y piensa en diversificar tus fuentes de ingresos.","Las puertas del dinero están abiertas: es un buen año para crear una nueva fuente de ingresos. Aun así, deja las sociedades por escrito."],
 sag:["Pon el descanso en tu agenda: el sueño, el agua y el movimiento son lo que más bien te hará este año. No dejes pasar tu revisión médica anual.","Mantén un ritmo equilibrado; después de las semanas intensas, regálate descanso.","Tienes mucha energía: es un buen año para el deporte y para hábitos nuevos. Solo evita los excesos."]};
const HTOP={1:["sag"],2:["para"],3:["is"],4:["sag"],5:["ask"],6:["is","sag"],7:["ask"],8:["para"],9:["is"],10:["is"],11:["para"],12:["sag"]};
const RTOP={"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"]};
const LTOP={"Venüs":["ask","para"],"Jüpiter":["para","ask"],"Güneş":["is"],"Satürn":["is","sag"],"Mars":["sag","is"],"Ay":["ask","sag"],"Merkür":["is"],"Rahu":["is"],"Ketu":["sag"]};
const TGTOP=[["para"],["para"],["is"],["is"],["para"],["para"],["is"],["is"],["sag"],["sag"]];
/* what each of the Ten Gods means in the birth chart (period texts are in TGT) */
const TGN=["la independencia, los iguales y la solidaridad","la competencia, el valor y el saber compartir","el disfrute, la creación y expresarse con libertad","el talento, la innovación y cuestionar las reglas","las oportunidades, la iniciativa y el dinero en movimiento","el dinero estable que se gana con esfuerzo, y la lealtad","la fuerza bajo presión, el valor y la disciplina","el deber, el orden, la reputación y la responsabilidad","la intuición, los saberes poco comunes y aprender por cuenta propia","el apoyo, el estudio, los documentos y los mentores"];
const PTOP={"Güneş":["is","sag"],"Ay":["ask","sag"],"Merkür":["is"],"Venüs":["ask","para"],"Mars":["sag","is"],"Jüpiter":["para"],"Satürn":["is"],"Yükselen":["sag","ask"],"MC":["is"],"Uranüs":["is"],"Neptün":["sag"],"Plüton":["para"]};
const SSP={12:"ascenso",1:"cumbre",2:"descenso"};
const NOTE={para:"Son tendencias simbólicas; basa tus decisiones de dinero en tus propias cuentas.",sag:"El apartado de energía no es un pronóstico médico: es una lectura simbólica de tu necesidad de descanso y movimiento. Si algo te preocupa, consulta a tu médico."};
/* numbers */
const PIN={1:"valerte por ti, abrir camino y construir desde cero",2:"la colaboración, la paciencia y la diplomacia",3:"la expresión, la creatividad y la vida social",4:"el trabajo, el orden y unos cimientos firmes",5:"la libertad, el cambio y la experiencia",6:"el hogar, la familia, la responsabilidad y la comunidad",7:"la investigación, la introspección y el dominio de un saber",8:"el poder, la autoridad y la cosecha del esfuerzo",9:"cerrar ciclos, soltar y ver el panorama completo",11:"la inspiración, la intuición y guiar a otras personas",22:"construir a gran escala, la maestría",33:"enseñar, sanar y proteger"};
const CHL={0:"la libertad de elegir: no hay una lección fija, todo está en tus manos",1:"mostrarte tal como eres y no quedarte a la sombra de nadie",2:"la sensibilidad excesiva y depender de la aprobación ajena",3:"el miedo a expresarte o la dispersión",4:"la rigidez, el exceso de trabajo o el desorden",5:"la impaciencia y el equilibrio entre libertad y responsabilidad",6:"cargar con la responsabilidad de todo el mundo",7:"la duda y la sensación de soledad",8:"construir una relación sana con el dinero y el poder"};
const KAR={1:"tomar tus propias decisiones y la iniciativa",2:"la paciencia, la cooperación y la delicadeza",3:"expresarte y la alegría",4:"el orden, la disciplina y el esfuerzo",5:"abrirte al cambio y saber adaptarte",6:"asumir responsabilidades y mostrar el cariño",7:"mirar hacia dentro, profundizar y confiar",8:"hacer las paces con el orden material y la autoridad",9:"cerrar ciclos, perdonar y soltar"};
const NUMH={lp:"Camino de vida",bd:"Día de nacimiento",ex:"Expresión · nombre completo",su:"Impulso del alma · vocales",pe:"Personalidad · consonantes",ma:"Número de madurez",hp:"Pasión oculta",kl:"Lecciones kármicas"};
/* the East */
const ELX=[{dir:"este",col:"verde",alan:"la educación, la edición, el diseño y todo lo que hace crecer"},{dir:"sur",col:"rojo y naranja",alan:"la visibilidad, la energía, los medios y el escenario"},{dir:"centro y noreste",col:"tonos tierra y amarillo",alan:"la propiedad, la construcción, la intermediación y la estabilidad"},{dir:"oeste",col:"blanco y plateado",alan:"las máquinas, la ingeniería, la tecnología y las finanzas"},{dir:"norte",col:"negro y azul marino",alan:"el comercio, la logística, los viajes y la comunicación"}];
const SEASON={yaz:"Una carta nacida en verano necesita, ante todo, agua que equilibre el calor.",kis:"Una carta nacida en invierno necesita, ante todo, fuego que dé calor.",diger:"La estación está equilibrada; lo que más falta es el elemento más débil."};
/* y arrives as a list of years («2027 y 2030»), n as a number word from ui_mod_es rap.nn («dos», «tres») */
const CONV={hard:(y,n)=>`En ${y}, ${n} sistemas a la vez lo marcan como un tiempo difícil. Entonces, en lugar de grandes comienzos, afianza lo que tienes y descansa.`,good:(y,n)=>`En ${y}, ${n} sistemas a la vez lo marcan como un tiempo de apoyo: la mejor ventana para dar grandes pasos.`,none:"Los sistemas no coinciden en ningún año concreto; más abajo encontrarás el consejo de cada uno."};
const UI={make:"Crear mi informe",making:"Calculando…",pdf:"Guardar como PDF",file:"Compartir como archivo",fileDl:"Descargar como archivo",close:"Volver a la selección",start:"Año de inicio",need:"Para crear el informe, primero elige o crea un perfil.",
 intro:"Una lectura a fondo de tu carta natal: elige los apartados y el informe estará listo en este teléfono en pocos segundos. Si quieres, guárdalo como PDF para conservarlo o compartirlo.",
 noTime:"Como no se conoce la hora de nacimiento, no se muestran el ascendente, las casas ni la rueda; tampoco se calcularon los pasos por las casas ni la revolución solar.",
 foot:"La astrología y la numerología son sistemas simbólicos, no métodos de predicción probados por la ciencia. Este informe es una lectura agradable y un espejo para pensar en ti.",
 calc:"Cálculo: Astronomy Engine (verificado frente a Swiss Ephemeris), zodiaco tropical, nodo lunar verdadero. En el apartado védico, ayanamsa Lahiri."};
/* ---- V0.6.5 compatibility ---- */
const UY={REL:{ask:"Pareja",arkadas:"Amistad",aile:"Familia",is:"Trabajo"},
 SYS:{bati:"Sinastría occidental",vedik:"36 puntos védicos",cin:"BaZi chino",japon:"Nueve Estrellas Ki",num:"Numerología",el:"Elementos"},
 W:{ask:{bati:.35,vedik:.25,cin:.15,japon:.1,num:.1,el:.05},arkadas:{bati:.4,vedik:.05,cin:.15,japon:.1,num:.15,el:.15},aile:{bati:.35,vedik:.1,cin:.2,japon:.15,num:.1,el:.1},is:{bati:.4,vedik:.05,cin:.2,japon:.1,num:.15,el:.1}},
 V:[["Un vínculo exigente, pero que enseña","Sus ritmos son muy distintos; la paciencia y hablar con franqueza sostienen este vínculo."],["Una compatibilidad que pide esfuerzo","Las diferencias se notan; cuanto más construyan un lenguaje común, más cerca estarán."],["Una compatibilidad equilibrada","Lo fácil y lo difícil están en equilibrio; el rumbo de la relación depende de lo que ustedes elijan."],["Una compatibilidad fuerte","Se entienden y se complementan con facilidad."],["Una compatibilidad muy fuerte","La mayoría de los sistemas dice lo mismo: se hacen bien."]],
 PAIR:{"Güneş|Ay":["Una persona es luz; la otra, hogar: una de las firmas clásicas de la compatibilidad. Se complementan de forma natural.","El carácter y las emociones se entienden sin esfuerzo; estar en compañía les da calma, como estar en casa.","Lo que quieren y lo que necesitan choca de vez en cuando; esa tensión también mantiene viva la relación."],
  "Venüs|Mars":["Una atracción fuerte: la pasión y el romanticismo se encuentran en el mismo punto.","La atracción fluye fácil y natural; la cercanía no cuesta.","Hay chispa de sobra, pero también roces; aprendan a hablar antes de que la pasión se convierta en pelea."],
  "Ay|Ay":["Su ritmo emocional es el mismo; se entienden sin palabras.","Sus necesidades emocionales encajan; en compañía encuentran calma.","Reaccionan de forma distinta en lo emocional; lo que una persona necesita puede resultarle excesivo a la otra."],
  "Venüs|Venüs":["Sus gustos y su lenguaje del amor se parecen mucho.","Se ponen de acuerdo con facilidad sobre lo que les parece bonito.","Muestran el amor de formas distintas; aprendan el lenguaje de la otra persona."],
  "Merkür|Merkür":["Hablan el mismo idioma; sus ideas se alimentan entre sí.","Conversar y hacer planes en común resulta fácil.","Piensan de manera distinta; la claridad ayuda a evitar malentendidos."],
  "Güneş|Güneş":["Caracteres parecidos: miran en la misma dirección.","Aprecian la esencia de la otra persona.","Dos voluntades fuertes: hablen desde el principio de quién lleva el timón."],
  "Ay|Venüs":["La ternura y el amor se encuentran en el mismo punto: se miman mutuamente.","El amor y la ternura fluyen con facilidad.","Esperan el amor de formas distintas; tiendan puentes con pequeños gestos."],
  "Güneş|Venüs":["Admiración y amor: cada quien ve lo mejor de la otra persona.","Se hacen bien y disfrutan en compañía.","Entre la admiración y las expectativas pueden surgir pequeños resentimientos."],
  "Mars|Mars":["Se mueven al mismo ritmo; a la par sacan las cosas adelante.","Sus energías se apoyan entre sí.","Dos energías ardientes: que la competencia no termine en discusión."],
  "Ay|Mars":["Un vínculo protector y estimulante; las emociones suben rápido.","Una persona impulsa y la otra acoge.","Las emociones y el enfado pueden encenderse rápido; aprendan a mantener la calma."],
  "Güneş|Mars":["Se impulsan a actuar; se contagian valentía.","La energía y la voluntad están en sintonía.","Puede haber choque de voluntades; en lugar de competir, elijan una meta común."],
  "Merkür|Ay":["Comparten sus emociones hablando de ellas.","Escucharse resulta fácil.","Puede haber malentendidos entre lo que se dice y lo que se siente."],
  "Satürn":["Compromiso y responsabilidad: un vínculo serio y duradero que a veces puede pesar.","Un vínculo que da confianza y estabilidad; con el tiempo se fortalece.","Una de las dos personas puede sentirse limitada por la otra; hablen con claridad de lo que esperan."],
  "Jüpiter":["Generosidad y crecimiento: se traen suerte mutuamente.","Se apoyan y se animan mutuamente.","No inflen las expectativas; la buena voluntad ya predomina."]},
 PPOS:{"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Yükselen":"Ascendente","MC":"MC"},
 EL:["fuego","tierra","aire","agua"],ELC:{same:"el mismo elemento: se entienden con facilidad",good:"elementos que se nutren entre sí",mid:"elementos distintos, pero complementarios",hard:"elementos opuestos: ritmos distintos, pide paciencia"},
 KOOTA:["Varna (nivel de afinidad)","Vashya (atracción)","Tara (fortuna)","Yoni (intimidad)","Graha Maitri (afinidad mental)","Gana (temperamento)","Bhakoot (familia y bienestar)","Nadi (salud y descendencia)"],
 GUNA:[[18,"En la tradición védica se considera una unión débil; hay temas en los que tendrán que trabajar en equipo."],[24,"Una unión aceptable."],[30,"Una buena unión."],[37,"Una unión muy buena."]],
 DOSHA:{nadi:"Nadi dosha: el mismo nadi. La tradición védica lo considera un punto que pide cuidado en temas de salud y descendencia.",bhakoot:"Bhakoot dosha: la distancia entre sus signos lunares (2/12, 5/9 o 6/8). Según la tradición, pide esfuerzo para entenderse en lo material y lo familiar."},
 CIN:{combine:"Amistad secreta (六合): cercanía natural y entendimiento.",harmony:"Triple armonía (三合): del mismo equipo; en conjunto tienen fuerza.",clash:"Choque (冲): ritmos distintos, propensos a roces; pide esfuerzo.",harm:"Roce oculto (害): pueden acumularse pequeños resentimientos.",same:"El mismo animal: actitudes parecidas, una energía conocida.",none:"Neutral: ni una atracción especial ni un choque."},
 DM:{stemc:"Sus caracteres celestes se combinan (合): una de las firmas de compatibilidad más fuertes del BaZi.",same:"El mismo elemento: se entienden con facilidad, pero pueden querer lo mismo a la vez.",gen:(a,b)=>`Relación de nutrición, ${a} → ${b}: una parte da y la otra crece.`,ctrl:(a,b)=>`Relación de control, ${a} → ${b}: una parte dirige y la otra puede sentirse limitada.`},
 AK:{"kavuşum":"se entrelazan: cuando uno se activa, también se activa el otro","üçgen":"fluyen con facilidad: se entienden sin esfuerzo","altmışlık":"se abren puertas entre sí: con un poco de esfuerzo, logran cosas bonitas en común","kare":"rozan entre sí: crea tensión, pero los hace crecer","karşıt":"se miran de frente: les enseña a encontrar el equilibrio"},
 KIG:{same:"Estrellas del mismo elemento: una compatibilidad cómoda y conocida.",gen:"Una de sus estrellas nutre a la otra: un vínculo que sostiene.",ctrl:"Una de sus estrellas presiona a la otra: un vínculo que pide esfuerzo."},
 NUM:{same:"El mismo camino de vida: miran la vida con ojos parecidos.",group:"Números de la misma familia: sus ritmos encajan.",diff:"Ritmos distintos: pueden complementarse, pero pide paciencia."},
 DO:{ask:"Usen sus fortalezas de manera consciente y conviertan los aspectos difíciles en motivo de conversación, no de pelea. Un ritual compartido (una cita semanal, un paseo compartido) es lo que más fortalece el vínculo.",
  arkadas:"Los intereses comunes y tener noticias mutuas con regularidad sostienen esta amistad. En los aspectos difíciles basta con hablar claro, sin ofenderse.",
  aile:"En el vínculo familiar, la paciencia y el respeto mutuo son decisivos. Aceptar los ritmos distintos acerca más que intentar cambiarlos.",
  is:"Aclaren por escrito, desde el principio, los papeles y las expectativas. Trabajar en conjunto donde encajan y repartir responsabilidades donde cuesta más aumenta el rendimiento."}};
/* ---- V0.6.5 Destiny Matrix (core points) ---- */
const MX={title:"Matriz del Destino",intro:"La Matriz del Destino es un sistema muy querido en Rusia y Europa del Este que lee la fecha de nacimiento a través de los 22 Arcanos Mayores (el método de Natalia Ladini). Aquí se muestran los puntos principales de la matriz.",
 P:{a:["Personalidad","Día: cómo te ve la gente la primera vez"],b:["Talento","Mes: tu recurso interior y tu forma de expresarte"],c:["Mundo material","Año: el dinero, el trabajo y las metas terrenales"],d:["Tarea kármica","La lección que te toca trabajar en esta vida"],e:["Centro","Tu zona de confort y tu esencia; el corazón de la matriz"],sky:["Línea del cielo","Propósito espiritual: el crecimiento interior"],earth:["Línea de la tierra","Propósito terrenal: el crecimiento material y social"],pur:["Propósito personal","El tema principal que aprender, más o menos hasta los 40 años"]},
 U:"La energía central de la relación (la suma de los dos centros)"};
return {title:"Mi informe del cielo",UY,MX,TGN,PTOP,SECS,SECD,PK,AK,CORN,HL,CARD,CARDK,LV,YW,YWF,DO,HTOP,RTOP,LTOP,TGTOP,SSP,NOTE,PIN,CHL,KAR,NUMH,ELX,SEASON,CONV,UI};
})();
if(typeof module!=="undefined")module.exports=RAPOR_ES;
/* Tarot — Spanish texts (V0.8.2). Same skeleton as tarot_tr.js / tarot_en.js / tarot_ru.js. Card: [upright keywords, reversed keywords, upright meaning, reversed meaning, love, work, money, yes/no (1 yes, 0 unclear, -1 no)].
   tarot.js puts the FIRST sentence of a meaning (and of the love/work/money lines, and REVT) lower-cased after a colon into story sentences,
   and shows each meaning under cards in every position (also "the other person"), so those first sentences start with no proper noun and use no abbreviations with a dot.
   Gender-neutral for the reader (no cansado/cansada): nouns, present tense, imperatives. Card names never appear in their own texts (the summary counts name repeats).
   Card names: rank + "de" + suit via adFn ("As de Copas", "Reina de Oros"). Templates say "la carta {C}" so that majors (with article) and minors (without) both read well;
   "invertida" always agrees with "la carta", never with the card's own gender. */
var TAROT_ES=(function(){
const MAJ_N=["El Loco","El Mago","La Sacerdotisa","La Emperatriz","El Emperador","El Sumo Sacerdote","Los Enamorados","El Carro","La Fuerza","El Ermitaño","La Rueda de la Fortuna","La Justicia","El Colgado","La Muerte","La Templanza","El Diablo","La Torre","La Estrella","La Luna","El Sol","El Juicio","El Mundo"];
const ROMAN=["0","I","II","III","IV","V","VI","VII","VIII","IX","X","XI","XII","XIII","XIV","XV","XVI","XVII","XVIII","XIX","XX","XXI"];
const MAJ=[
["nuevos comienzos, libertad, valentía","descuido, postergar, lanzarse sin plan","Un primer paso hacia lo desconocido: curiosidad, libertad y el valor de empezar desde cero. Aunque no lo tengas todo calculado, tu intención es sincera; una nueva aventura te espera.","Un salto sin plan, o un paso que se sigue posponiendo. Un poco de cuidado y un poco de valor: juntos te abren el camino.","En el amor llega un comienzo nuevo y emocionante; ligero, juguetón y sin reglas.","En el trabajo, un camino nuevo, un proyecto o una oportunidad inesperada llama a la puerta.","En lo económico asoma una nueva idea para ganar; aun así, gasta con la cabeza fría.",1],
["voluntad, habilidad, pasar a la acción","energía dispersa, talento sin usar, manipulación","Cada herramienta necesaria ya está en tus manos: es momento de convertir la intención en acción. Si te enfocas, puedes construir lo que quieres.","El talento está, pero se gasta de forma dispersa. Puede haber distancia entre lo que se dice y lo que se hace; no entres en el juego de nadie.","En el amor hay una energía atractiva y persuasiva; buen momento para dar el primer paso.","En el trabajo destacan la habilidad y la iniciativa; una carta fuerte para presentaciones, emprendimientos y proyectos nuevos.","Una oportunidad de ganar dinero con tu propia habilidad; tus ideas pueden convertirse en ingresos.",1],
["intuición, secretos, voz interior","intuición ignorada, información oculta, superficialidad","La respuesta no está afuera, sino adentro: confía en la intuición y no te apresures. Hay cosas que todavía no han salido a la luz; observa en silencio.","La voz interior queda sin escuchar, o alguien guarda algo. Las conversaciones superficiales te confunden.","En el amor hay sentimientos sin decir; la otra persona quizá se guarda lo que siente.","En el trabajo, guarda para ti lo que sabes y observa; todavía no todo está sobre la mesa.","En lo económico, confía en tu intuición, pero no decidas antes de tener toda la información.",0],
["abundancia, ternura, crecimiento","descuido personal, dependencia, creatividad bloqueada","Una carta de abundancia, amor y fertilidad: lo que sembraste está creciendo. Cuanto más te cuidas y cuidas a quienes quieres, más crece la abundancia.","Descuidarse o apoyarse demasiado en los demás. La creatividad y el disfrute pueden estar un poco bloqueados.","En el amor llega una etapa cálida y nutritiva; la relación crece y se hace más profunda.","En el trabajo brillan los proyectos creativos; el esfuerzo da sus frutos.","En lo económico, una etapa cómoda; también pueden aumentar los gastos en bienestar.",1],
["orden, autoridad, estabilidad","rigidez, exceso de control, choques con la autoridad","Estructura, disciplina y responsabilidad: es momento de poner bases sólidas. Si actúas con decisión y con un plan, las riendas están en tus manos.","Exceso de control, terquedad o roces con la autoridad. Las reglas quizá te aprietan en lugar de protegerte.","En el amor hay confianza y compromiso; solo cuida que no aparezcan el control ni la distancia.","En el trabajo destacan el liderazgo y el orden; hay buena relación con quienes dirigen y es un momento ideal para planificar.","En lo económico, una gestión disciplinada y seguridad a largo plazo.",1],
["tradición, guía, fe","moldes rígidos, rebeldía, dogma","El camino conocido y probado funciona: la tradición, las instituciones y quienes enseñan. Hay algo importante que vas a aprender de alguien.","Encerrarse en viejos moldes o ir contra toda regla. La verdad de otra persona puede no ser la tuya.","En el amor hay intenciones serias, compromiso y pasos tradicionales: formalizar la relación o conocer a la familia.","En el trabajo te ayudan las estructuras establecidas, la formación y la guía de alguien con experiencia.","En lo económico, ve por caminos conocidos y seguros; por ahora, mantén distancia de las novedades sin probar.",1],
["amor, armonía, una elección del corazón","desarmonía, indecisión, choque de valores","Un vínculo profundo o una elección que nace del corazón. Cuando eliges lo que va con tus valores, tu relación se fortalece.","Un tira y afloja entre el corazón y la cabeza; indecisión. Quizá estés evitando una elección.","Una de las cartas más fuertes para el amor: atracción mutua, armonía y una decisión importante en la relación.","En el trabajo, sociedad y cooperación; es momento de elegir el trabajo que va con tus valores.","En lo económico, una decisión entre dos opciones; las decisiones compartidas cuentan.",1],
["victoria, determinación, avance","pérdida de rumbo, falta de control, obstáculos","Una carta para superar obstáculos con voluntad y enfoque: la victoria llega con determinación. Si mantienes en equilibrio las fuerzas opuestas, avanzarás rápido.","Un rumbo perdido o un control que se escapa. Muchas cosas tiran de ti a la vez; primero aclara tu rumbo.","En el amor se da un paso decidido; también importa quién marca la dirección.","En el trabajo es tiempo de avanzar rápido y de adelantarse a la competencia.","En lo económico, ganancias gracias a movimientos decididos; con disciplina, la meta está a tu alcance.",1],
["fortaleza interior, paciencia, compasión","dudas sobre ti, enojo, falta de energía","La verdadera fortaleza está en la suavidad: con paciencia y compasión puedes manejar una situación difícil. El valor nace de adentro.","Dudas sobre ti o un enojo difícil de contener. Vuelve a encontrar tu fortaleza interior; sigue ahí.","En el amor hay un vínculo que se afianza con paciencia y ternura; pasión y comprensión van de la mano.","En el trabajo puedes superar una situación difícil con calma y constancia.","En lo económico, sé paciente y firme; no hace falta correr.",1],
["introspección, búsqueda, sabiduría","demasiada soledad, encierro, desconexión","Es momento de retirarse y escucharse: las respuestas están en el silencio. El tiempo a solas te mostrará el camino.","Demasiado encierro, alejarse de la gente. Pasado cierto punto, la soledad ya no te nutre.","En el amor hace falta algo de distancia o de tiempo a solas; conócete sin prisa.","En el trabajo destacan la investigación, la especialización y el trabajo individual; más profundidad que visibilidad.","En lo económico, ahorra y ve con cautela; todavía es pronto para grandes pasos.",0],
["ciclos, suerte, punto de inflexión","contratiempos, resistencia al cambio, un ciclo que se repite","Todo da un giro: un cambio inesperado, un punto de inflexión con suerte. Si fluyes con lo que llega, atraparás la oportunidad.","Un contratiempo fuera de tu control o un error que se repite. Cuanto más te resistes al cambio, más se complican las cosas.","En el amor interviene el destino: un encuentro inesperado o una nueva etapa en la relación.","En el trabajo se abre una puerta de suerte; prepárate para el cambio.","En lo económico hay altibajos; es una etapa con suerte, pero ve con cuidado para que dure.",1],
["equilibrio, equidad, consecuencias","injusticia, desequilibrio, eludir responsabilidades","Cosechas lo que siembras: la honestidad y el equilibrio traen el resultado justo. Una carta clara para acuerdos y decisiones.","Una sensación de injusticia o una parte que no se ve. Algo se desequilibró; corregirlo está en tus manos.","En el amor importan la igualdad y la honestidad; mira si lo que das y lo que recibes están en equilibrio.","En el trabajo, contratos, trámites oficiales y evaluaciones justas; recibes lo que mereces.","En lo económico, busca el equilibrio; mantén claras las deudas, los cobros y los acuerdos.",0],
["espera, entrega, otra mirada","espera inútil, sacrificio sin respuesta, dar largas","Hace falta detenerse, esperar y mirar las cosas desde otro ángulo. Cuando dejas de forzar, la solución aparece sola.","Una espera inútil o un sacrificio que no recibe nada a cambio. Ya es momento de decidir.","En el amor hay una situación en suspenso; no te apresures y cambia tu forma de mirar.","En el trabajo hay retrasos y esperas; mira tu proyecto desde otro ángulo.","En lo económico, esperar trae beneficio; ahora no es momento de grandes movimientos.",0],
["final, transformación, página nueva","resistencia al cambio, no poder soltar, estancamiento","Una etapa se cierra y deja su lugar a otra; esta carta no habla del final de una vida, sino de transformación. Honra lo que termina y abre espacio a la página nueva.","Aferrarse a algo que debe terminar, resistirse al cambio. Lo que no logras soltar te frena.","En el amor hay un cambio profundo: o una relación termina, o la relación actual entra en una etapa totalmente distinta.","En el trabajo termina una etapa y empieza otra; es momento de dejar atrás los métodos viejos.","En lo económico, el orden antiguo termina; empieza el paso hacia una nueva fuente de ingresos.",0],
["moderación, armonía, paciencia","excesos, desequilibrio, impaciencia","Es momento de encontrar el punto medio y de mezclar con paciencia. Cuando unes los opuestos con armonía, llega la sanación.","Por un lado sobra, por otro falta; el equilibrio se perdió. La impaciencia lo complica todo.","En el amor hay armonía y calma; van al mismo ritmo, despacio pero con firmeza.","En el trabajo, un ritmo equilibrado y cooperación; avanza con pasos medidos.","En lo económico, gasta con mesura; evita los excesos.",1],
["apego, pasión, ataduras","liberación, romper cadenas, toma de conciencia","Hay un hábito, una pasión o una relación que te ata. Las cadenas están más flojas de lo que crees; darte cuenta es el primer paso.","Liberarse de algo que desgasta. La libertad empieza.","En el amor hay una pasión y una atracción intensas; no te dejes llevar por los celos ni por la dependencia.","En el trabajo puede haber una rutina que te desgasta, o un empleo que sigues solo por el dinero.","En lo económico, revisa tus gastos y tus deudas; que el dinero no te gobierne.",-1],
["cambio repentino, sacudida, la verdad sale a la luz","cambio postergado, miedo, salvarse por poco","Algo se sacude, sí. Pero lo que cae es una estructura que ya no te sostenía. Cuando se asiente el polvo, verás con más claridad qué es real; y el camino también se abrirá.","Posponer un cambio inevitable, o atravesarlo con una sacudida pequeña. Eso que temes quizá ya no te sostenía.","En el amor puede haber una ruptura repentina o una verdad que sale a la luz; después de la sacudida llega la claridad.","En el trabajo puede haber cambios inesperados; los planes toman otra forma.","En lo económico puede surgir un gasto inesperado; guarda un pequeño margen aparte.",-1],
["esperanza, inspiración, sanación","desesperanza, pérdida de fe, desconexión","Tras la tormenta llega la esperanza: puedes mirar el futuro con confianza. La inspiración y el poder de sanar están muy altos.","Sentir que se perdió la esperanza o la fe en ti. La luz sigue ahí; solo que ahora cuesta verla.","En el amor hay esperanza y sinceridad; las heridas antiguas sanan.","En el trabajo la inspiración está alta; confía en tus metas a largo plazo.","En lo económico, una recuperación lenta pero esperanzadora.",1],
["incertidumbre, ilusión, inquietud","la niebla se disipa, un secreto revelado, el miedo disminuye","No todo es lo que parece; una etapa de incertidumbre e inquietud. Confía en tu intuición, pero no decidas sin tener certeza.","La niebla se disipa: algo oculto sale a la luz y los miedos disminuyen. La claridad llega poco a poco.","En el amor hay señales confusas; puede haber cosas sin decir o sentimientos ocultos.","En el trabajo falta información; antes de contratos y decisiones, revísalo todo dos veces.","En lo económico no todo está claro; no caigas en ofertas tentadoras pero dudosas.",0],
["alegría, éxito, claridad","nubes pasajeras, éxito con retraso, optimismo exagerado","La carta más positiva del tarot: éxito, alegría y claridad. Sabes lo que quieres, y la luz está sobre ti.","El éxito se retrasa un poco o la alegría queda tapada por nubes pasajeras. Aun así, el rumbo general es bueno.","En el amor hay felicidad, calidez y cariño abierto; muy positivo para la relación.","En el trabajo hay éxito, reconocimiento y visibilidad.","En lo económico, abundancia y éxito; recibes el fruto de tu esfuerzo.",1],
["despertar, llamada interior, segunda oportunidad","juzgarse con dureza, no oír la llamada, postergar","Hay un despertar y una llamada: es momento de mirar el pasado y dar el paso hacia una vida nueva. La segunda oportunidad llama a la puerta.","Juzgarse con demasiada dureza o ignorar la llamada que viene de adentro. Sigues posponiendo una decisión.","En el amor vuelve alguien del pasado o una segunda oportunidad; temas antiguos se hablan de nuevo.","En el trabajo hay una decisión importante y una nueva vocación en tu carrera.","En lo económico se ven los resultados de decisiones pasadas; es momento de reevaluar.",1],
["plenitud, totalidad, logro","asuntos a medias, retraso, un ciclo sin cerrar","Un ciclo se completa con éxito: totalidad, celebración y llegada a la meta. Se abre para ti un viaje nuevo y más grande.","Algo no se cerró del todo; cuesta dar el último paso. Hace falta un poco más de esfuerzo para terminar.","En el amor hay plenitud y armonía; la relación llega a una etapa importante.","En el trabajo se completa un proyecto; también pueden llegar oportunidades de lejos.","En lo económico, la meta se alcanza.",1]];
const RANKN=["As","Dos","Tres","Cuatro","Cinco","Seis","Siete","Ocho","Nueve","Diez","Sota","Caballero","Reina","Rey"];
/* name: suit as used in the card name by adFn ("As de Copas"); plural: dictionary header ("Arcanos Menores · Copas") */
const SUITS=[
{key:"kupa",name:"Copas",plural:"Copas",el:"Agua",cards:[
["sentimientos nuevos, amor, un corazón que se abre","sentimientos reprimidos, vacío, un corazón que se cierra","El corazón se abre a un sentimiento nuevo: amor, ternura y un comienzo emocional. Tus sentimientos están a punto de desbordarse.","Sentimientos reprimidos o un vacío por dentro. Ahora te cuesta abrir el corazón.","Un comienzo precioso para el amor: una relación nueva o sentimientos que se renuevan.","En el trabajo hay inspiración creativa y una oportunidad que vas a disfrutar.","En lo económico, una ganancia que alivia el corazón; no te dejes llevar por gastos emocionales.",1],
["reciprocidad, unión, atracción","relación desigual, desconexión, malentendidos","Atracción mutua y equilibrio entre dos personas: se está formando un vínculo fuerte. Muy favorable para asociaciones y acuerdos.","El equilibrio de la relación se rompió; una parte da más. A medida que la comunicación se corta, el vínculo se debilita.","En el amor hay cariño mutuo; los sentimientos van en las dos direcciones.","En el trabajo llama a la puerta una sociedad fuerte o una buena colaboración.","En lo económico, asociación y reparto justo.",1],
["celebración, amistad, alegría compartida","excesos, chismes, terceros que se interponen","Celebraciones, encuentros y alegría compartida con amistades. Tu círculo social te apoya.","La diversión puede pasarse de la raya, y pueden circular chismes. Puede haber malentendidos a tu alrededor; no agrandes lo que se dice.","En el amor hay encuentros divertidos; no dejes que nadie se interponga.","En el trabajo hay un logro para celebrar en equipo.","En lo económico pueden subir los gastos de ocio; también pueden llegar oportunidades a través de tu entorno.",1],
["insatisfacción, desinterés, introspección","toma de conciencia, interés nuevo, pasar a la acción","Tanto aburrimiento o encierro que no se ven las oportunidades que hay delante. Piensa un momento qué es lo que falta.","Salir del estancamiento: empieza a despertar el interés por algo nuevo. Vuelves a ver las oportunidades.","En el amor hay desinterés o aburrimiento; no pases por alto el cariño que te ofrecen.","En el trabajo las ganas están bajas; pero puede haber una oferta que se te escapa.","En lo económico, una etapa quieta; mira bien a tu alrededor para no perder oportunidades.",0],
["pérdida, arrepentimiento, desilusión","aceptación, sanación, mirar hacia adelante","Centrarse en lo perdido y en la desilusión. Pero detrás todavía quedan copas en pie; no todo se fue.","El final del duelo: aceptar y volver a mirar hacia adelante. La sanación empieza.","En el amor hay dolor, pena por una separación o arrepentimiento; no te quedes en el pasado.","En el trabajo, una desilusión; pero puedes sacar una lección y seguir.","En lo económico puede haber una pequeña pérdida; céntrate en lo que te queda.",-1],
["nostalgia, inocencia, viejas amistades","quedarse en el pasado, no poder soltar, madurar","Recuerdos dulces del pasado, una vieja amistad o una calidez que viene de la infancia. Sentimientos puros y sinceros.","Aferrarse demasiado al pasado. Para vivir el presente, hace falta soltar lo viejo.","En el amor puede aparecer una expareja o alguien conocido del pasado; un vínculo inocente y dulce.","En el trabajo te sirven los contactos y la experiencia de antes.","En lo económico, pequeños regalos, apoyo de la familia o una deuda antigua que te devuelven.",1],
["opciones, sueños, espejismos","claridad, decisión realista, enfoque","Hay muchas opciones delante, pero no todas son reales. Hace falta distinguir los sueños de la realidad.","La niebla se disipa: llega el momento de una elección realista. Viene la claridad.","En el amor no te dejes llevar por fantasías; mira a la otra persona tal como es.","En el trabajo hay muchas opciones y poco enfoque; elige la que sea realista.","En lo económico no te fíes de ganancias imaginarias ni de ofertas atractivas pero inciertas.",0],
["partida, búsqueda, dejar atrás","quedarse por miedo, indecisión, volver atrás","Dejar atrás algo que ya no llena y buscar algo con más sentido. Un camino difícil pero necesario.","No poder soltar lo que debe irse, o quedarse por miedo. Quizá quieras darle otra oportunidad a lo antiguo.","En el amor hay un alejamiento emocional o el deseo de dejar una relación que no llena.","En el trabajo puede haber ganas de dejar un empleo que ya no tiene sentido.","En lo económico es momento de soltar lo viejo y buscar una nueva dirección.",-1],
["deseo cumplido, satisfacción, felicidad","insatisfacción, vanidad, un deseo que llega de forma inesperada","La carta de los deseos: lo que quieres se está cumpliendo. Satisfacción, disfrute y paz contigo.","Por fuera todo parece ir bien, pero por dentro hay insatisfacción. Los deseos quizá no lleguen de la forma que esperas.","En el amor hay felicidad y plenitud emocional; tu deseo se cumple.","En el trabajo hay metas alcanzadas y satisfacción.","En lo económico, una etapa cómoda y abundante.",1],
["felicidad familiar, armonía, paz","tensión en la familia, desconexión, armonía rota","Paz, armonía y felicidad duradera en la familia y en la relación. Una carta de plenitud emocional.","Puede haber tensión en la familia, o la imagen feliz que esperas quizá no se dé. Quizá los valores de ambas partes no coincidan.","En el amor, felicidad a largo plazo, un futuro en común y el sueño de formar una familia.","En el trabajo hay un equipo bien avenido y un buen equilibrio entre trabajo y vida personal.","En lo económico, seguridad y tranquilidad para la familia.",1],
["noticia emocional, sensibilidad, creatividad","fragilidad, sentimientos inmaduros, fantasías","Una noticia emocional, una sorpresa dulce o una idea creativa. Escucha a la infancia que llevas dentro.","Fragilidad emocional o reacciones infantiles. No te dejes llevar demasiado por las fantasías.","En el amor, un mensaje dulce, un coqueteo o una sorpresa romántica.","En el trabajo, una idea creativa o una propuesta para empezar algo nuevo.","En lo económico, una noticia pequeña pero agradable.",1],
["romanticismo, propuesta, seguir al corazón","promesas vacías, sentimientos cambiantes, juegos emocionales","Una propuesta romántica o una noticia que llega con emoción. Una energía amable que sigue al corazón.","Hay promesas poco realistas o sentimientos que van y vienen. Las palabras no van acompañadas de hechos.","En el amor, propuestas románticas, cortejo y apertura emocional.","En el trabajo, una propuesta atractiva; pero revisa los detalles.","En lo económico, no decidas con el corazón; evalúa las propuestas con realismo.",1],
["compasión, intuición, madurez emocional","hipersensibilidad, agotamiento emocional, falta de límites","Una energía compasiva, intuitiva y madura en lo emocional. Comprender y apoyar a los demás es tu fuerza.","Cargar demasiado con las emociones ajenas y descuidarte. Hace falta poner límites emocionales.","En el amor hay compasión profunda y comprensión; una pareja que sostiene en lo emocional.","En el trabajo, dirigir con empatía e intuición; tareas de asesoría y de cuidado.","En lo económico puedes confiar en tu intuición; no te dejes llevar por gastos emocionales.",1],
["equilibrio emocional, madurez, diplomacia","reprimir emociones, frialdad, manipulación","Una energía serena y madura que sabe manejar las emociones. Incluso en momentos difíciles mantienes el equilibrio.","Reprimir las emociones o manejar a otros a través de ellas. Puede haber reacciones frías o incoherentes.","En el amor, una pareja madura, confiable y con equilibrio emocional.","En el trabajo, diplomacia, mediación y un liderazgo sereno.","En lo económico, una gestión equilibrada y tranquila.",1]]},
{key:"asa",name:"Bastos",plural:"Bastos",el:"Fuego",cards:[
["inspiración, nuevo proyecto, pasión","retraso, falta de motivación, entusiasmo que se apaga","La chispa de una idea nueva, de una pasión o de un proyecto. La energía está alta; es momento de actuar.","Hay ganas pero no dirección, o el comienzo se retrasa. Hace falta recuperar la motivación.","En el amor hay una chispa nueva y una atracción fuerte.","En el trabajo, un comienzo potente para un proyecto o emprendimiento nuevo.","En lo económico, una nueva fuente de ingresos o una oportunidad de emprender.",1],
["planificación, visión, decisión","indecisión, falta de plan, miedo a lo desconocido","Es momento de planear el futuro y de abrirse a horizontes nuevos. Tienes poder en las manos; decide hacia dónde ir.","Un plan incompleto o miedo a lo desconocido. No te quedes en la zona segura.","En el amor hay planes para el futuro; quizá haga falta elegir entre la relación y las metas personales.","En el trabajo destacan los planes a largo plazo y los campos nuevos.","En lo económico es momento de hacer un plan con la vista en el futuro.",1],
["expansión, progreso, oportunidades lejanas","retraso, obstáculos, un resultado que no llega","Los pasos que diste empiezan a dar frutos; el horizonte se amplía. Pueden llegar oportunidades de lejos.","Los planes se retrasan o el resultado esperado no llega. Ten paciencia y revisa tu plan.","En el amor, distancia o mirar juntos hacia el futuro; tu relación se amplía.","En el trabajo hay crecimiento; ganan peso los contactos externos y los lugares lejanos.","En lo económico, el esfuerzo empieza a tener recompensa.",1],
["celebración, hogar, estabilidad","etapa de transición, tensión en casa, celebración aplazada","Celebración, hogar y paz: llegaste a una etapa sólida. Alegría compartida con familia y amistades.","En casa o en tu entorno hay un desequilibrio pasajero. La celebración puede aplazarse, pero la base es firme.","En el amor, formar un hogar juntos, un compromiso o una celebración.","En el trabajo se completa con éxito una etapa y el equipo lo celebra.","En lo económico, estabilidad y gastos bonitos para la casa.",1],
["competencia, conflicto, diferencias de opinión","evitar el conflicto, acuerdo, inquietud interior","Competencia, discusiones y choques de ideas. La tensión es alta, pero en el fondo también puede ser una prueba o un juego.","El fin del conflicto o la evasión de la discusión. La inquietud interior puede seguir ahí.","En el amor puede haber discusiones y pequeñas luchas de poder.","En el trabajo hay competencia y diferencias de opinión; haz oír tu voz.","En lo económico, un ambiente competitivo; para ganar hace falta esfuerzo.",-1],
["victoria, reconocimiento, éxito","reconocimiento tardío, soberbia, éxito pasajero","Victoria y reconocimiento público: tu éxito se ve. Es tiempo de confianza en ti y de destacar.","El reconocimiento tarda o el éxito queda en algo pasajero. No te dejes llevar por la soberbia.","En el amor, una relación que enorgullece; el entorno también la aprueba.","En el trabajo están sobre la mesa ascensos, premios y reconocimiento.","En lo económico, recibes la recompensa de tu éxito.",1],
["defensa, resistencia, lucha","agobio, rendirse, retroceder","Hace falta resistir para proteger lo conseguido. Si tienes razón, no retrocedas.","Agobio bajo presión, cerca de rendirse. Elige en qué batallas entrar.","En el amor, defender la relación o los límites; puede haber presiones de fuera.","En el trabajo, defiende tu lugar frente a la competencia.","En lo económico, mantén la firmeza para proteger tus ganancias.",1],
["velocidad, noticias, avance rápido","retraso, errores por prisa, espera","Las cosas se aceleran: noticias, viajes y avances rápidos. Lo que se esperaba desde hace tiempo se pone en marcha.","Retrasos o errores por la prisa. Baja un poco el ritmo.","En el amor, avances rápidos, mensajes y un interés que se enciende de golpe.","En el trabajo, avance rápido, noticias y viajes de trabajo.","En lo económico, el dinero se mueve rápido; pueden llegar los pagos que esperas.",1],
["resistencia, recta final, cautela","agotamiento, defensa constante, rendirse","El cansancio pesa, pero ya casi llegas: un último esfuerzo. Las experiencias pasadas te enseñaron a ir con cautela.","Agotamiento o vivir siempre a la defensiva. Seguir sin descansar es difícil.","En el amor queda una cautela que dejaron heridas pasadas; confiar cuesta.","En el trabajo, resistencia en la recta final; no te rindas.","En lo económico se acerca el final de una etapa difícil.",0],
["carga, responsabilidad, sobrecarga","soltar la carga, delegar, agotamiento","Demasiadas responsabilidades y una carga pesada: lo llevas todo a solas. La meta está cerca, pero aprende a compartir.","Soltar cargas o llegar al punto de no poder más. Reparte las tareas.","En el amor, cargar a solas con el peso de la relación; las responsabilidades están desequilibradas.","En el trabajo, exceso de tareas; reparte las responsabilidades.","En lo económico, las obligaciones y las deudas pueden pesar.",-1],
["entusiasmo, exploración, noticias","dispersión, impaciencia, entusiasmo que se apaga","Una noticia emocionante, una curiosidad nueva o ganas de explorar. Una energía valiente y curiosa.","Un entusiasmo que se apaga rápido o un movimiento sin plan. También puede llegar una noticia molesta.","En el amor, un mensaje coqueto y un comienzo emocionante.","En el trabajo, una idea nueva o una oportunidad de aprender.","En lo económico, una oportunidad pequeña pero emocionante.",1],
["pasión, aventura, audacia","precipitación, inconstancia, ira","Una energía apasionada, valiente y rápida. La aventura y el cambio llaman a la puerta.","Lanzarse sin pensar, no poder contener la ira. Intenta mantener la coherencia.","En el amor, un interés apasionado y emocionante, aunque quizá breve.","En el trabajo hay movimientos rápidos; ten valor, pero no pierdas la paciencia.","En lo económico hay decisiones impulsivas; no gastes con prisa.",1],
["confianza en ti, calidez, carisma","celos, pérdida de confianza, exigencia","Una energía segura, cálida y carismática. Inspiras a la gente y das vida a lo que tocas.","Una confianza en ti que se tambalea, o celos. Tu energía quizá esté apagando a los demás.","En el amor, una energía atractiva, segura y apasionada.","En el trabajo, liderazgo, espíritu emprendedor y visibilidad.","En lo económico, ganancias que llegan con la confianza en ti.",1],
["visión, liderazgo, emprendimiento","impaciencia, prepotencia, expectativas excesivas","Una energía de liderazgo con visión, valiente e inspiradora. Piensa en grande y dirige.","Impaciencia, dureza y expectativas poco realistas. Suaviza un poco lo que esperas.","En el amor, una pareja apasionada, protectora y con alma de líder.","En el trabajo, emprendimiento, liderazgo y grandes proyectos.","En lo económico pueden llegar ganancias de emprendimientos valientes.",1]]},
{key:"kilic",name:"Espadas",plural:"Espadas",el:"Aire",cards:[
["claridad, verdad, una idea poderosa","confusión, decisión equivocada, palabras afiladas","Claridad mental y la verdad que sale a la luz. Con una idea o una decisión firme, cortas la niebla.","Confusión o una verdad distorsionada. Tus palabras cortan; elígelas con cuidado.","En el amor, una conversación abierta y sincera trae claridad.","En el trabajo, una idea brillante, una decisión clara y un nuevo comienzo mental.","En lo económico, cuentas claras y decisiones lógicas.",1],
["indecisión, punto muerto, evasión","llega la decisión, la información sale a la luz, agobio","Hay dos opciones y te quedas entre ellas, con los ojos cerrados. Evitar la decisión congela la situación.","El punto muerto se resuelve, o la carga de información agobia. Ya hace falta decidir.","En el amor, indecisión; cerrarse a los sentimientos y evitar enfrentarlos.","En el trabajo hay una elección difícil; cuanto más se pospone, más se traba todo.","En lo económico, no poder decidir; escribe las opciones y compáralas.",0],
["corazón roto, pena, una verdad dolorosa","sanación, perdón, el dolor disminuye","Un corazón roto y una verdad dolorosa. Reconocer la herida es el primer paso para sanar.","El dolor se alivia: empieza el proceso de sanar y perdonar.","En el amor hay dolor o pena por una separación; quizá alguien se interpuso.","En el trabajo puede haber una desilusión o una crítica dura.","En lo económico puede haber una pérdida triste o un gasto inesperado.",-1],
["descanso, recuperación, pausa","agotamiento, inquietud, no poder descansar","Es momento de descansar y recuperarse: una pausa te fortalece. El silencio sana.","Hace falta descansar, pero no hay pausa; el cansancio se acumula. Quizá ya sea hora de volver de la pausa.","En el amor, algo de distancia y calma; la relación respira.","En el trabajo, tómate una pausa, pide unos días o rehaz el plan.","En lo económico, espera y revisa; por ahora es mejor no moverse.",0],
["conflicto, victoria vacía, palabras que hieren","reconciliación, arrepentimiento, dejar atrás","Hay cosas que se pierden por querer ganar: una discusión hiriente y una victoria vacía. Tener razón no siempre vale la pena.","Tras el conflicto llegan la reconciliación o el arrepentimiento. Es momento de dejar atrás la discusión.","En el amor puede haber discusiones hirientes y luchas de poder.","En el trabajo hay competencia, chismes o juegos poco limpios.","En lo económico, cuidado con la competencia desleal; lleva bien tus cuentas.",-1],
["transición, alejarse, aguas más tranquilas","el pasado que no suelta, transición retrasada","Pasas de una etapa difícil a aguas más tranquilas. Un viaje o un cambio te traerá alivio.","La transición se complica o las cargas del pasado no te sueltan.","En el amor, calma después de una etapa difícil; una página nueva.","En el trabajo, cambio, mudanza o el paso a un entorno mejor.","En lo económico, una recuperación lenta pero real.",1],
["estrategia, secreto, cosas ocultas","confesión, salir a la luz, conciencia","Hay movimientos secretos; algunas cosas se ocultan. No todo está a la vista; mantén los ojos abiertos.","Lo oculto sale a la luz, o pesa la conciencia. Es tiempo de honestidad.","En el amor puede haber problemas de confianza o cosas sin decir.","En el trabajo hace falta estrategia, pero cuida tu línea ética; puede haber maniobras a tus espaldas.","En lo económico, atención a los gastos ocultos y a las ofertas demasiado buenas.",-1],
["restricción, sensación de impotencia, autosabotaje","liberación, una mirada nueva, una salida","Sientes que no hay salida, pero las ataduras no son tan firmes como parecen. La mayoría de los obstáculos están en la mente.","Salida de la jaula mental: se ven caminos de solución.","En el amor, sensación de restricción o no poder dar un paso por miedo.","En el trabajo puede haber impotencia; tienes más opciones de las que crees.","En lo económico, sensación de no tener margen; busca una solución creativa.",-1],
["ansiedad, insomnio, preocupación","la ansiedad disminuye, pedir apoyo, esperanza","Las inquietudes de la noche: las preocupaciones crecen en la mente. Lo que temes suele ser más pequeño en la realidad.","La ansiedad disminuye, o te abres a alguien y recibes apoyo.","En el amor hay inquietud y temores; un asunto te quita el sueño.","En el trabajo hay estrés y ansiedad; enfrenta las cosas sin agrandarlas.","En lo económico hay preocupación; un plan concreto reduce la ansiedad.",-1],
["final, tocar fondo, cierre definitivo","recuperación, lo peor ya pasó","Algo termina de forma definitiva: el punto más bajo. Pero el momento más oscuro ya pasó; desde aquí, todo es subir.","Lo peor queda atrás; la recuperación llega poco a poco.","En el amor puede haber un final definitivo o una desilusión profunda.","En el trabajo termina un proyecto o un empleo; se abre espacio para una página nueva.","En lo económico estás en el punto más bajo; desde aquí empieza la recuperación.",-1],
["curiosidad, observación, ideas nuevas","chismes, sarcasmo, palabras precipitadas","Una mente curiosa, atenta y abierta a aprender. Destacan las noticias, la información y la observación.","No te dejes llevar por chismes ni por comentarios sarcásticos; no hables sin pensar.","En el amor hay curiosidad y preguntas; a veces se analiza demasiado.","En el trabajo, investigación, aprendizaje e ideas nuevas.","En lo económico, reúne información e investiga; los detalles importan.",0],
["rapidez, determinación, franqueza","precipitación, rudeza, imprudencia","Una energía que avanza con rapidez y determinación hacia la meta. Directa y clara.","Atacar sin pensar, palabras rudas. La prisa trae errores.","En el amor, un enfoque rápido y directo; no pases por alto lo que siente la otra persona.","En el trabajo, decisiones rápidas e impulso; pero no pases por encima de nadie.","En lo económico hay movimientos rápidos; no comprometas dinero con prisa.",0],
["claridad, independencia, franqueza","frialdad, dureza, corazón cerrado","Una energía de pensamiento claro, independiente y honesta. Equilibras las emociones con la razón.","Una actitud demasiado dura o fría; quizá viejos dolores cerraron el corazón.","En el amor, independencia y límites claros; a veces, distancia.","En el trabajo, pensamiento analítico, comunicación clara y profesionalidad.","En lo económico, decisiones racionales y claras.",0],
["razón, autoridad, justicia","manipulación, rigidez, abuso de poder","Lógica, justicia y una autoridad basada en el conocimiento. Es momento de decidir más con la razón que con las emociones.","La inteligencia se usa para manipular, o la autoridad se vuelve rígida y fría. Usa tu poder con justicia.","En el amor, una pareja racional y confiable, pero con distancia emocional.","En el trabajo, opiniones expertas, temas legales y liderazgo estratégico.","En lo económico, toma decisiones lógicas y medidas; si hace falta, pide asesoría profesional.",1]]},
{key:"tilsim",name:"Oros",plural:"Oros",el:"Tierra",cards:[
["oportunidad, abundancia, un comienzo sólido","oportunidad perdida, mala planificación, un comienzo sin base","Una oportunidad nueva y sólida en lo material: un comienzo fuerte para el trabajo, el dinero o el cuerpo.","Una oportunidad que se escapa o un plan incompleto. La base del comienzo puede ser débil.","En el amor hay un comienzo sólido y confiable; se dan pasos concretos.","En el trabajo, un empleo nuevo, una oferta o una oportunidad concreta.","Una de las cartas más positivas para el dinero: nuevos ingresos y abundancia.",1],
["equilibrio, adaptación, muchas tareas","desequilibrio, desorden, sobrecarga","Mantienes en equilibrio varias tareas y responsabilidades. Destacan la flexibilidad y la capacidad de adaptarse.","El equilibrio se rompe: demasiadas cosas a la vez. Define tus prioridades.","En el amor, equilibrar la relación con otras responsabilidades.","En el trabajo, tareas variadas y gestión del tiempo.","En lo económico, equilibra ingresos y gastos; sigue de cerca el flujo de caja.",0],
["colaboración, maestría, reconocimiento","equipo sin armonía, trabajo descuidado, esfuerzo que no se ve","Trabajo en equipo y maestría: tu esfuerzo y tu habilidad reciben reconocimiento.","Hay desarmonía en el equipo o un trabajo descuidado. Cada quien va por su lado.","En el amor, construir algo juntos; proyectos en común.","En el trabajo, colaboración, especialización y un esfuerzo que se valora.","En lo económico, ganancias que llegan con tu esfuerzo.",1],
["ahorro, control, seguridad","tacañería, no poder soltar, gasto sin control","Sujetar con fuerza lo que se tiene: seguridad y ahorro. Pero el exceso de control puede detener el flujo.","O una tacañería excesiva, o soltar el control y derrochar. Revisa tu relación con el dinero.","En el amor, posesividad o cerrarse en lo emocional.","En el trabajo hay estabilidad, pero también poca apertura al cambio.","En lo económico hay ahorro y respaldo; pero no te aferres demasiado.",0],
["dificultad, carencia, quedarse fuera","recuperación, encontrar ayuda, el fin de la dificultad","Una etapa difícil en lo material o en lo emocional; la sensación de quedarse fuera. La ayuda está cerca, pero hace falta pedirla.","El fin de la etapa difícil: recuperación y apoyo.","En el amor, sensación de soledad o una dificultad que se vive en pareja.","En el trabajo puede haber preocupaciones o condiciones difíciles.","En lo económico los recursos son limitados; no dudes en pedir apoyo.",-1],
["generosidad, compartir, ayuda","dar sin equilibrio, deudas, ayudar esperando algo a cambio","El equilibrio entre dar y recibir: generosidad, ayuda y compartir. Recibes apoyo o lo das.","Lo que das y lo que recibes no están en equilibrio; puede haber una deuda o una ayuda que pide algo a cambio.","En el amor hay generosidad y apoyo mutuo; mira si el equilibrio es parejo.","En el trabajo pueden llegar apoyo, un bono o ayuda.","En lo económico, ayuda, donaciones o un reparto justo; mantén claras las deudas.",1],
["paciencia, inversión, evaluación","impaciencia, esfuerzo perdido, mala inversión","Esperas a que crezcan las semillas que sembraste; paciencia y largo plazo. Detente y evalúa lo que hiciste.","Impaciencia o un esfuerzo que no rinde. Quizá haga falta cambiar de dirección.","En el amor, una relación que se construye con el tiempo y pide paciencia.","En el trabajo, esfuerzo a largo plazo; los resultados llegan despacio.","En lo económico, piensa a largo plazo; no te apresures.",0],
["maestría, dedicación, crecimiento","perfeccionismo, desgana, esfuerzo mal dirigido","Maestría y esfuerzo: te concentras en una habilidad y te perfeccionas. El cuidado del detalle da frutos.","Perfeccionismo excesivo o desgana con la tarea. Puede que tu esfuerzo vaya en la dirección equivocada.","En el amor, poner esfuerzo y cuidado en la relación.","En el trabajo, dedicación, formación y especialización.","En lo económico, ingresos que crecen con el esfuerzo.",1],
["independencia, abundancia, comodidad","ostentación, gastar de más, dependencia material","Abundancia e independencia ganadas con tu propio esfuerzo. Comodidad y autosuficiencia.","Gastar por aparentar, o que la seguridad material dependa de otra persona.","En el amor, una postura autosuficiente, independiente y selectiva.","En el trabajo, éxito y los frutos de trabajar de forma independiente.","En lo económico, abundancia, comodidad e independencia financiera.",1],
["riqueza duradera, familia, herencia","problemas de dinero en la familia, una base que tiembla, pérdida","Abundancia duradera, familia y seguridad entre generaciones. Una carta de éxito a largo plazo.","Puede haber desacuerdos por dinero en la familia, o la base material tiembla.","En el amor, compromiso a largo plazo, formar una familia y un futuro en común.","En el trabajo, una institución con raíces, un éxito duradero o un negocio familiar.","En lo económico, riqueza duradera, herencia o bienes inmuebles.",1],
["aprendizaje, oportunidad, meta","postergar, falta de enfoque, plan poco realista","Aprender una habilidad nueva o la primera noticia de una oportunidad concreta. Un comienzo serio y con ganas.","Postergar o no poder enfocarse en las metas.","En el amor, un interés lento pero sincero; intenciones serias.","En el trabajo, formación, prácticas o una nueva oportunidad laboral.","En lo económico, una oportunidad pequeña pero sólida; empieza a ahorrar.",1],
["estabilidad, constancia, responsabilidad","estancamiento, demasiada rutina, desgana","Avance lento pero firme: una energía confiable, trabajadora y paciente.","La rutina pesa demasiado; hay estancamiento y desgana.","En el amor, una relación confiable y leal, aunque avanza algo despacio.","En el trabajo, constancia y responsabilidad.","En lo económico, ahorro constante; no ganancias repentinas, sino un aumento regular.",1],
["abundancia, sentido práctico, cuidado","descuido, desequilibrio entre trabajo y hogar, materialismo","Una energía práctica, generosa y protectora: manejas bien tanto la casa como el trabajo.","Descuidarte o descuidar la casa; el equilibrio entre trabajo y hogar está roto.","En el amor, una pareja cálida, atenta y que da seguridad.","En el trabajo, gestión práctica y buen uso de los recursos.","En lo económico, una gestión inteligente y comodidad.",1],
["riqueza, éxito, confiabilidad","codicia, terquedad, obsesión por el estatus","Éxito material, confiabilidad y un liderazgo sólido. Tu esfuerzo se convierte en abundancia.","Centrarse demasiado en el dinero o en el estatus, y terquedad. Recuerda qué es lo que de verdad importa.","En el amor, una pareja generosa, estable y que da seguridad.","En el trabajo, éxito en los negocios y puestos de dirección.","Muy positivo para el dinero: abundancia y un orden sólido.",1]]}];
/* topic hint for a reversed card (tarot.js puts it first, then the first sentence of the reversed meaning) */
const REVT={maj:{ask:"En el amor, la energía de esta carta está bloqueada; la relación pasa por una etapa de introspección.",is:"En el trabajo, esta energía llega con retraso o funciona al revés; no te apresures.",para:"En lo económico, el poder de esta carta es débil; avanza con cautela."},
 kupa:{ask:"En el amor, los sentimientos se reprimen o la respuesta es débil.",is:"En el trabajo faltan motivación y disfrute.",para:"En lo económico, no decidas por impulso emocional; podrías arrepentirte después."},
 asa:{ask:"En el amor, el entusiasmo y la atracción se apagaron o fluyen hacia el lugar equivocado.",is:"En el trabajo, la energía está dispersa; los proyectos se retrasan.",para:"En lo económico hay decisiones apresuradas y gastos dispersos."},
 kilic:{ask:"En el amor, la comunicación se traba; hay cosas sin decir o palabras que hieren.",is:"En el trabajo hay confusión y mala comunicación.",para:"En lo económico puede haber un error de cálculo; revisa dos veces tus decisiones."},
 tilsim:{ask:"En el amor, la confianza y la estabilidad pueden tambalearse un poco.",is:"En el trabajo, los resultados concretos se retrasan.",para:"En lo económico puede faltar liquidez; ordena tus gastos."}};

/* advice for each card (upright); no card names inside (tarot.js counts name repeats in the summary) */
const ADV_MAJ=["No le des tantas vueltas; da un primer paso pequeño pero valiente y aprende el resto por el camino.","Cuenta lo que tienes: talento, contactos, tiempo. Dirígelo todo hacia una sola meta y empieza hoy.","No te apresures; observa unos días, escucha tu voz interior y espera antes de hablar.","Cuídate; cuanto más tiempo das a lo que te nutre, más crece todo a tu alrededor.","Haz un plan, aclara tus límites y cumple tu palabra.","Consulta a alguien con experiencia; esta vez, el camino conocido es el más seguro.","Elige la opción en la que tu corazón y tus valores señalan lo mismo; evita las decisiones a medias.","Fija tu rumbo y deja a un lado por un tiempo todo lo que te distrae.","Puedes ser fuerte sin levantar la voz; acércate con paciencia y ternura.","Regálate un tiempo a solas; la respuesta no está en el ruido, sino en el silencio.","No te resistas al cambio; mientras todo gira, prepárate para atrapar la oportunidad.","Actúa con honestidad y lleva cuentas claras; cuando obras con equidad, el resultado también llega con equidad.","Deja de forzar, espera y mira el asunto desde un ángulo completamente distinto.","Cierra lo que debe terminar; una página nueva solo se abre cuando la anterior se cierra.","Busca el punto medio; evita los extremos y avanza sin prisa.","Ponle nombre a lo que te ata; en cuanto lo ves, la cadena empieza a aflojarse.","No mires hacia lo que se fue; concéntrate en construir algo más sólido en su lugar.","Mantén viva la esperanza; suma hoy un pequeño paso a tu sueño a largo plazo.","No decidas sin tener certeza; reúne información hasta que se disipe la niebla.","Muéstrate y comparte tu alegría; ahora mismo la luz está sobre ti.","Toma las lecciones del pasado y responde a la llamada que sientes dentro.","Celebra lo que terminaste; después, ponte una meta nueva y más grande."];
const ADV_SUIT={
 kupa:["Abre tu corazón; muestra lo que sientes, aunque sea con un pequeño gesto.","Construye con la otra persona una base igualitaria y honesta; que la relación se alimente desde los dos lados.","Reúnete con la gente que quieres; la alegría compartida te fortalece.","Vuelve a mirar las oportunidades que tienes delante; que el aburrimiento no te haga perder algo bueno.","Céntrate en lo que te queda, no en lo que perdiste; el duelo también es parte de sanar.","Retoma un vínculo bonito del pasado; pero no olvides vivir el presente.","Pon tus sueños por escrito y elige entre ellos los realistas.","No temas dejar lo que ya no te llena; algo con más sentido te espera.","Di tu deseo en voz alta; saber lo que quieres es la mitad del camino.","Dedica tiempo a la familia y a tus seres queridos; la paz crece sobre todo ahí.","Escucha a la infancia que llevas dentro; expresa lo que sientes jugando, escribiendo o creando.","Da un paso romántico, pero respalda tus palabras con hechos.","Mientras comprendes a los demás, protege también tus propios límites.","Maneja tus emociones, pero no las entierres; mantén la calma y habla con claridad."],
 asa:["Empieza mientras la idea está caliente; posponer el primer paso apaga la chispa.","Dibuja el panorama completo y planea tu primer movimiento.","Mantén amplio el horizonte; prepárate para oportunidades que llegan de lejos.","Celebra la etapa a la que llegaste; compartir la alegría fortalece los lazos.","Convierte la discusión en una competencia amistosa; usa tu energía para crear, no para pelear.","Reconoce tu éxito, pero mantén la humildad.","No retrocedas donde tienes razón; defiende tu límite con claridad.","La velocidad juega a tu favor; responde los mensajes pendientes y deja que las cosas fluyan.","Estás en la recta final; aguanta un poco más y después descansa sin falta.","Comparte tu carga; no tienes que llevarlo todo a solas.","Sigue tu curiosidad; empieza a aprender algo nuevo.","Ten valor, pero no saltes sin pensar; dirige tu velocidad.","Confía en ti y déjate ver; tu calidez atrae a la gente.","Comparte tu visión e inspira a otros; toma la iniciativa."],
 kilic:["Di la verdad abiertamente; la claridad lo facilita todo.","Abre los ojos y decide; posponerlo solo aprieta más el nudo.","No ignores tu dolor; acéptalo, compártelo y dale tiempo a la sanación.","Haz una pausa; descansar también es una acción.","¿Quieres tener razón o tener paz? Apártate de la discusión que hiere.","Elige la salida de la etapa difícil; navega hacia aguas más tranquilas.","No tienes que mostrar todas tus cartas, pero no renuncies a tu honestidad.","Date cuenta de que lo que te ata son tus pensamientos; rompe el círculo con un pequeño paso.","Escribe tus preocupaciones y compártelas con alguien; los miedos que crecen en la oscuridad se encogen a la luz.","Acepta que lo terminado ya terminó; después de tocar fondo, el único camino es hacia arriba.","Pregunta e investiga; pero no difundas enseguida lo que oyes.","Ten rapidez y claridad, pero no pases por encima de nadie.","Habla con franqueza y pon tus límites; la claridad unida a la amabilidad tiene mucho poder.","Decide con lógica y, si hace falta, pide una opinión experta."],
 tilsim:["Da un paso concreto; un comienzo pequeño es la primera piedra de una base sólida.","Ordena tus prioridades; no intentes cargar con todo a la vez.","Colabora; suma tu habilidad a la del equipo.","Protege tu seguridad, pero deja también que el dinero circule.","No dudes en pedir ayuda; las épocas difíciles pesan menos cuando se comparten.","Cuida el equilibrio entre dar y recibir.","Ten paciencia; la semilla está creciendo bajo la tierra.","Invierte en tu habilidad; perfecciónala un poco cada día.","Disfruta los frutos de tu propio esfuerzo; protege tu independencia.","Piensa a largo plazo; invierte en la familia y en lo que perdura.","Empieza a aprender una habilidad nueva o a ahorrar un poco.","Avanza despacio pero con paso firme; la constancia da frutos.","Cuida tanto tu trabajo como tu hogar; busca soluciones prácticas.","Administra tus recursos con sabiduría y con generosidad."]};
const REVADV={maj:"La carta salió invertida; la energía está bloqueada o fluye hacia el lugar equivocado. Primero nota qué te está frenando.",kupa:"No reprimas lo que sientes; habla con sinceridad contigo y con la otra persona.",asa:"Reúne tu energía; lleva tus entusiasmos dispersos hacia una sola meta.",kilic:"Baja el ruido de tu mente; piénsalo una vez más antes de dar un veredicto final.",tilsim:"Revisa tus pasos concretos y tu presupuesto; no amplíes nada antes de afianzar la base."};
/* opening sentences by the role of the position: {C} card, {K} keywords, {P} position.
   ROLE is looked up by the DISPLAYED position name (tarot.js: T.ROLE[c.pos[0]]), so it keeps the Turkish keys (same skeleton as tarot_tr.js) and adds the Spanish (and English) position names below.
   "Tema del mes" / "Tema del año" must match ui_mod_es.js tarot.monthTheme / yearTheme.
   Templates say "la carta {C}" (majors carry their own article, minors none) and "la carta {C} invertida" (agrees with "carta"). */
const ROLE={"Günün kartı":"now","Cevap":"now","Durum":"now","Şu anki durum":"now","Şimdi":"now","Şimdiki durum":"now","Ayın teması":"theme","Yılın teması":"theme","Geçmiş":"past","Neden bitti":"root","Temel":"root","Gizli etkiler":"hidden","Umutlar ve korkular":"hidden","Gelecek":"future","Yakın gelecek":"future","Sonuç":"out","Olası sonuç":"out","A'nın sonucu":"out","B'nin sonucu":"out","Geri dönüş ihtimali":"out","Engel":"block","Tavsiye":"adv","Hazırlık":"adv","Sen":"self","Senin hislerin":"self","Şu anki enerjin":"self","Güçlü yanın":"self","O":"other","Onun sana bakışı":"other","Ne düşünüyor":"other","Ne hissediyor":"other","Ne yapmak istiyor":"other","Onun şimdiki hisleri":"other","Kimi çekiyorsun":"other","Aranızdaki bağ":"bond","Çevre":"env",
 "Carta del día":"now","Respuesta":"now","Situación":"now","Situación actual":"now","Presente":"now","Dónde estás ahora":"now","Tema del mes":"theme","Tema del año":"theme","Pasado":"past","Por qué terminó":"root","Base":"root","Influencias ocultas":"hidden","Esperanzas y temores":"hidden","Futuro":"future","Futuro cercano":"future","Resultado":"out","Resultado probable":"out","Resultado de A":"out","Resultado de B":"out","Posibilidad de volver":"out","Obstáculo":"block","Consejo":"adv","Preparación":"adv","Tú":"self","Tus sentimientos":"self","Tu energía ahora":"self","Tu punto fuerte":"self","La otra persona":"other","Cómo te ve":"other","Qué piensa":"other","Qué siente":"other","Qué quiere hacer":"other","Lo que siente ahora":"other","A quién atraes":"other","El vínculo entre ustedes":"bond","Entorno":"env",
 /* English position names too (never shown in Spanish; kept so the pack matches tarot_en.js key for key) */
 "Card of the day":"now","Answer":"now","Situation":"now","Current situation":"now","Present":"now","Where you are now":"now","Theme of the month":"theme","Theme of the year":"theme","Past":"past","Why it ended":"root","Foundation":"root","Hidden influences":"hidden","Hopes and fears":"hidden","Future":"future","Near future":"future","Outcome":"out","Likely outcome":"out","Outcome of A":"out","Outcome of B":"out","Chance of a return":"out","Obstacle":"block","Advice":"adv","Preparation":"adv","You":"self","Your feelings":"self","Your energy now":"self","Your strength":"self","Them":"other","Their view of you":"other","What they think":"other","What they feel":"other","What they want to do":"other","Their feelings now":"other","Who you attract":"other","The bond between you":"bond","Surroundings":"env"};
const ROLET={now:["La carta {C} describe el momento actual: {K}.","El momento actual muestra la carta {C} invertida: {K}."],theme:["El tema principal de este periodo es la carta {C}: {K}.","El tema de este periodo es la carta {C} invertida: {K}. Hacer las paces con esta energía es la lección de este tiempo."],
 past:["En el pasado está la carta {C}; lo que trae este asunto hasta hoy es {K}.","En el pasado está la carta {C} invertida; todavía se nota su huella: {K}."],root:["En la raíz oculta está la carta {C}: {K}.","En la raíz está la carta {C} invertida: {K}. Quizá el verdadero asunto esté aquí."],
 hidden:["En el lado que no se ve está la carta {C}: {K}.","En el lado que no se ve está la carta {C} invertida: {K}. Puede influirte sin que lo notes."],future:["En el tiempo que viene llega la carta {C}: {K}.","El futuro cercano trae la carta {C} invertida: {K}. Prepararte con tiempo te hará las cosas más fáciles."],
 out:["Si todo sigue así, te espera la carta {C}: {K}.","En la posición del resultado sale la carta {C} invertida: {K}. El resultado aún no está escrito; tus pasos pueden cambiarlo."],block:["Lo que se interpone en tu camino es la carta {C}: {K}. Por ahora, esta energía frena un poco tu paso.","En la posición del obstáculo sale la carta {C} invertida: {K}."],
 adv:["Las cartas te aconsejan a través de la carta {C}: {K}.","En la posición del consejo sale la carta {C} invertida; no caigas en trampas como estas: {K}."],self:["De tu lado está la carta {C}: {K}.","De tu lado está la carta {C} invertida: {K}."],other:["Del lado de la otra persona está la carta {C}: {K}.","Del lado de la otra persona está la carta {C} invertida: {K}."],
 bond:["La carta {C} describe la energía entre ustedes: {K}.","En el vínculo entre ustedes está la carta {C} invertida: {K}. Este es el lado de la relación en el que vale la pena trabajar juntos."],env:["A tu alrededor está la carta {C}: {K}.","A tu alrededor está la carta {C} invertida: {K}."],
 time:["Para {P} sale la carta {C}: {K}.","Para {P} sale la carta {C} invertida: {K}."],pos:["En la posición «{P}» está la carta {C}: {K}.","En la posición «{P}» está la carta {C} invertida: {K}."]};
const DAYT={kupa:"El tema principal de hoy son los sentimientos y las relaciones: una charla, un mensaje o un pequeño gesto pueden marcar el tono del día.",asa:"El tema principal de hoy es la energía en movimiento: dentro de ti hay una chispa para empezar algo o hacerlo avanzar.",kilic:"El tema principal de hoy es la mente y sus decisiones: pensar con claridad y hablar con honestidad te facilitará las cosas.",tilsim:"El tema principal de hoy es lo concreto: el trabajo, el dinero y el cuerpo. Pasos pequeños, prácticos y tangibles hacen que el día rinda.",
 major:"Salió una carta de los Arcanos Mayores: hoy no es un día cualquiera. Un hecho que parece pequeño, o algo de lo que te das cuenta, puede ser parte de un proceso más grande.",court:"Es una carta de la corte: hoy una persona (quizá tú, quizá alguien de tu entorno) puede dar color al día.",
 rev:"La carta salió invertida: la energía está, pero bloqueada o vuelta hacia adentro. Hoy basta con darte cuenta; no hace falta forzar nada.",shadow:"Durante el día, no te dejes atrapar por estas sombras:"};
const STORY={open:(nm,q)=>{const s=q?`para tu pregunta «${q}», las cartas cuentan esta historia.`:"en esta tirada, las cartas cuentan esta historia.";return nm?`${nm}, ${s}`:s.charAt(0).toUpperCase()+s.slice(1)},start:(c,t)=>`Al principio está la carta ${c}: ${t}`,block:(c,t)=>`El obstáculo que tienes delante es la carta ${c}: ${t}`,adv:(c,t)=>`Las cartas te orientan a través de la carta ${c}: ${t}`,end:(c,t)=>`Y al final llega la carta ${c}: ${t}`,
 close:{pos:"En pocas palabras, el viento sopla a tu favor. Si aprovechas sin demora las oportunidades que muestran las cartas, este buen rumbo se hará aún más fuerte.",mix:"En pocas palabras, el resultado depende en gran parte de tus propios pasos. Apóyate en las cartas que te sostienen y escucha también lo que dicen las que te ponen a prueba.",neg:"En pocas palabras, ahora es tiempo de ir con cautela. Las cartas difíciles no son un final; muestran dónde hace falta cuidado. Si das tus pasos con eso en mente, el panorama puede cambiar."}};

const CATS=[["gunluk","Día a día"],["ask","Amor"],["is","Trabajo y dinero"],["karar","Decisiones"],["zaman","Tiempo"],["derin","En profundidad"]];
const SPREADS={
 gunun:{cat:"gunluk",name:"Carta del día",short:"1 carta",desc:"Se mantiene igual todo el día: la energía de hoy.",daily:true,pos:[["Carta del día","La energía que más te concierne hoy."]]},
 evet:{cat:"gunluk",name:"Sí / No",short:"1 carta",desc:"Una respuesta de una sola carta a una pregunta clara.",pos:[["Respuesta","La respuesta a tu pregunta está en esta carta."]]},
 evet3:{cat:"gunluk",name:"Sí / No · 3 cartas",short:"3 cartas",desc:"Decide la mayoría de tres cartas.",pos:[["Situación","Cómo está hoy tu pregunta."],["Influencia","Lo que influye en el resultado."],["Dirección","El camino hacia el resultado."]]},
 deat:{cat:"gunluk",name:"Situación · Obstáculo · Consejo",short:"3 cartas",desc:"Una hoja de ruta breve y clara.",pos:[["Situación","El panorama de ahora."],["Obstáculo","La dificultad que tienes delante."],["Consejo","Qué te conviene hacer."]],adv:2},
 iliski:{cat:"ask",name:"Tirada de la relación",short:"7 cartas",desc:"Tú, la otra persona y el vínculo entre ustedes.",topic:"ask",pos:[["Tú","Cómo estás ahora en esta relación."],["La otra persona","Cómo está ahora la otra persona."],["Cómo te ve","Lo que siente y piensa sobre ti."],["El vínculo entre ustedes","La energía que hay entre ustedes."],["Obstáculo","La dificultad que tienen delante."],["Consejo","Lo que las cartas te proponen."],["Resultado probable","Adónde lleva todo si sigue así."]],out:6,adv:5},
 onun:{cat:"ask",name:"Su mente y su corazón",short:"3 cartas",desc:"¿Qué piensa, qué siente, qué hará?",topic:"ask",pos:[["Qué piensa","Lo que piensa de ti."],["Qué siente","Lo que siente por ti."],["Qué quiere hacer","Su intención y el paso que podría dar."]]},
 eski:{cat:"ask",name:"Expareja",short:"5 cartas",desc:"¿Por qué terminó, qué siente ahora, hay vuelta atrás?",topic:"ask",pos:[["Por qué terminó","La raíz de la separación."],["Lo que siente ahora","Lo que siente hoy por ti."],["Tus sentimientos","Lo que pasa dentro de ti."],["Posibilidad de volver","La energía de volver a estar juntos."],["Consejo","Lo mejor en este asunto."]],out:3,adv:4},
 yeniask:{cat:"ask",name:"Amor nuevo",short:"5 cartas",desc:"¿A quién atraes y cómo será el encuentro?",topic:"ask",pos:[["Tu energía ahora","Cuánta apertura tienes al amor."],["A quién atraes","La energía de la persona que puede entrar en tu vida."],["Dónde y cómo","El lugar o la forma del encuentro."],["Obstáculo","Lo que te frena a ti o a esa persona."],["Consejo","Qué hacer para atraer el amor."]],adv:4},
 kariyer:{cat:"is",name:"Carrera",short:"5 cartas",desc:"¿Dónde estás, cuál es tu punto fuerte, qué hay por delante?",topic:"is",pos:[["Dónde estás ahora","Dónde te encuentras hoy en el trabajo."],["Tu punto fuerte","Tu mayor fortaleza."],["Obstáculo","Lo que te frena."],["Oportunidad","Una puerta que puede abrirse."],["Resultado","Si todo sigue así."]],out:4},
 para:{cat:"is",name:"Flujo del dinero",short:"4 cartas",desc:"¿De dónde viene el dinero y adónde va?",topic:"para",pos:[["Ingresos","De dónde llega el dinero."],["Gastos","Por dónde se escapa el dinero."],["Oportunidad","Una posibilidad que vale la pena aprovechar."],["Consejo","El paso correcto con el dinero."]],adv:3},
 gorusme:{cat:"is",name:"Entrevista u oferta",short:"3 cartas",desc:"La preparación, el clima de la reunión, el resultado.",topic:"is",pos:[["Preparación","Cómo prepararte para la reunión."],["La reunión","El clima de la reunión."],["Resultado","El resultado probable."]],out:2},
 uclu:{cat:"karar",name:"Pasado · Presente · Futuro",short:"3 cartas",desc:"De dónde viene un asunto y hacia dónde va.",pos:[["Pasado","Las influencias que trajeron este asunto hasta hoy."],["Presente","La situación y la energía de ahora."],["Futuro","El desarrollo probable si todo sigue así."]],out:2},
 ikiyol:{cat:"karar",name:"Dos caminos",short:"6 cartas",desc:"Pon dos opciones una al lado de la otra.",pos:[["Situación actual","El momento de elegir."],["Camino A","La energía de la primera opción."],["Resultado de A","El resultado probable si eliges la primera opción."],["Camino B","La energía de la segunda opción."],["Resultado de B","El resultado probable si eliges la segunda opción."],["Consejo","Lo que proponen las cartas."]],adv:5},
 hafta:{cat:"zaman",name:"Los próximos 7 días",short:"7 cartas",desc:"Una carta para cada día.",dyn:"hafta"},
 ay:{cat:"zaman",name:"Las próximas 4 semanas",short:"5 cartas",desc:"El tema del mes y la energía semana a semana.",dyn:"ay"},
 yil:{cat:"zaman",name:"Los próximos 12 meses",short:"13 cartas",desc:"El tema del año y la energía mes a mes.",dyn:"yil"},
 kelt:{cat:"derin",name:"Cruz celta",short:"10 cartas",desc:"La mirada más completa sobre un asunto.",pos:[["Situación actual","El centro del asunto."],["Obstáculo","Lo que bloquea o se cruza en tu camino."],["Base","La raíz del asunto, las causas ocultas."],["Pasado","Una influencia que se está quedando atrás."],["Meta","Tu objetivo consciente, lo mejor que podría pasar."],["Futuro cercano","La influencia que llega en las próximas semanas."],["Tú","Tu actitud ante este asunto."],["Entorno","Las personas y las circunstancias que te rodean."],["Esperanzas y temores","Las expectativas y las preocupaciones que llevas dentro."],["Resultado","El resultado probable si todo sigue así."]],out:9},
 atnali:{cat:"derin",name:"Herradura",short:"7 cartas",desc:"Del pasado al resultado, con las influencias ocultas.",pos:[["Pasado","La influencia que quedó atrás."],["Presente","La situación de hoy."],["Influencias ocultas","Factores que no ves."],["Obstáculo","La dificultad que tienes delante."],["Entorno","Las personas que te rodean."],["Consejo","Lo que proponen las cartas."],["Resultado","El resultado probable."]],out:6,adv:5},
 bzr:{cat:"derin",name:"Cuerpo · Mente · Espíritu",short:"3 cartas",desc:"Una mirada a ti en tres capas.",pos:[["Cuerpo","Tu cuerpo, tu energía y tu ritmo diario."],["Mente","Tus pensamientos y tus decisiones."],["Espíritu","Tu mundo interior y tu búsqueda de sentido."]]}};
const MAJ_EN=["The Fool","The Magician","The High Priestess","The Empress","The Emperor","The Hierophant","The Lovers","The Chariot","Strength","The Hermit","Wheel of Fortune","Justice","The Hanged Man","Death","Temperance","The Devil","The Tower","The Star","The Moon","The Sun","Judgement","The World"];
const RANK_EN=["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"],SUIT_EN={kupa:"Cups",asa:"Wands",kilic:"Swords",tilsim:"Pentacles"};
const ASTRO=["Elemento aire (Urano)","Mercurio","Luna","Venus","Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Júpiter","Libra","Elemento agua (Neptuno)","Escorpio","Sagitario","Capricornio","Marte","Acuario","Piscis","Sol","Elemento fuego (Plutón)","Saturno"];
const SIGNCARD=[4,5,6,7,8,9,11,13,14,15,17,18],PLANETCARD={"Güneş":19,"Ay":2,"Merkür":1,"Venüs":3,"Mars":16,"Jüpiter":10,"Satürn":21};
const SUITX={kupa:"Las Copas son el palo del agua: sentimientos, relaciones, intuición y asuntos del corazón.",asa:"Los Bastos son el palo del fuego: pasión, energía, iniciativa y creatividad.",kilic:"Las Espadas son el palo del aire: pensamiento, comunicación, decisiones y conflictos.",tilsim:"Los Oros son el palo de la tierra: dinero, trabajo, cuerpo y resultados concretos."};
const QS=[["¿Qué siente de verdad por mí?","onun","ask"],["¿Volverá mi ex?","eski","ask"],["¿Qué me espera esta semana?","hafta","genel"],["¿Qué camino debería elegir?","ikiyol","genel"],["¿En qué debería centrarme en mi carrera?","kariyer","is"],["¿Qué me traerá el próximo año?","yil","genel"],["¿Por qué no consigo ahorrar?","para","para"],["Un solo mensaje para hoy","gunun","genel"]];
const SYN={
 maj0:"En esta tirada no hay Arcanos Mayores: el asunto se mueve dentro del día a día y toma forma sobre todo con tus propias decisiones.",
 maj1:(n)=>`El único Arcano Mayor de la tirada es ${n}: el tema central del asunto se reúne en esta carta.`,
 majMany:(k,t)=>`En esta tirada, ${k} de las ${t} cartas son Arcanos Mayores: este asunto forma parte de una etapa importante de tu vida. Los hechos avanzan en parte fuera de tu control, llevados por una corriente más grande.`,
 suit:{kupa:"Predominan las Copas: en el corazón del asunto están los sentimientos, las relaciones y los afectos.",asa:"Predominan los Bastos: destacan la energía, la pasión y las ganas de actuar.",kilic:"Predominan las Espadas: los pensamientos, las decisiones y quizá cierta tensión mental marcan el tono.",tilsim:"Predominan los Oros: el dinero, el trabajo y los resultados concretos están en el centro del asunto."},
 noCupLove:"En esta tirada no hay ninguna carta de Copas: en esta pregunta de amor pesan más la razón, las circunstancias y las decisiones que los sentimientos.",
 noPentMoney:"En esta tirada no hay ninguna carta de Oros: en lo económico todavía no se dieron pasos concretos, o hay otros factores que deciden.",
 revMany:"La mayoría de las cartas salieron invertidas: la energía está vuelta hacia adentro y el proceso se retrasa o se bloquea. Primero hace falta claridad por dentro.",
 revNone:"No hay cartas invertidas: la energía está abierta y fluye.",
 courts:"Hay varias cartas de la corte: otras personas tienen un papel y una influencia grandes en este asunto.",
 aces:"Hay varios Ases: una etapa fuerte para nuevos comienzos.",
 rank:{2:"Se repiten los Doses: destacan la elección, la sociedad y el equilibrio.",3:"Se repiten los Treses: crecimiento, cooperación y primeros resultados.",4:"Se repiten los Cuatros: hay estabilidad; solo cuida que no se vuelva estancamiento.",5:"Se repiten los Cincos: conflicto, cambio y una transición exigente.",6:"Se repiten los Seises: armonía, ayuda y un paso hacia algo mejor.",7:"Se repiten los Sietes: reflexión, paciencia y una prueba.",8:"Se repiten los Ochos: movimiento, maestría y cambio.",9:"Se repiten los Nueves: te acercas a la etapa final.",10:"Se repiten los Dieces: un ciclo se completa."},
 tone:{pos:"el rumbo general es positivo: la mayoría de las cartas apunta hacia algo que te sostiene.",mix:"el panorama es mixto: hay fuerzas que ayudan y fuerzas que ponen a prueba; tus pasos decidirán el resultado.",neg:"el rumbo parece exigente. El tarot no dicta un destino fijo; muestra hacia dónde van las cosas ahora, y cambiar el rumbo está en tus manos."},
 link:(a,b,t)=>`La energía del comienzo, ${a}, se une con la carta del resultado, ${b}, y ${t==="pos"?"llega a buen puerto":t==="neg"?"desemboca en un punto exigente":"llega a un punto que aún no está claro"}.`,
 advice:(c,txt,rev)=>rev?`En la posición del consejo sale la carta ${c}, como una advertencia suave: ${txt}`:`El consejo de las cartas llega con la carta ${c}: ${txt}`,
 love:(a,b)=>`De tu lado está la carta ${a}; del lado de la otra persona, la carta ${b}.`,
 yn3:(y,n,b)=>`De las tres cartas, ${y} ${y===1?"dice":"dicen"} que sí, ${n} ${n===1?"dice":"dicen"} que no y ${b} ${b===1?"queda":"quedan"} en duda.`,
 path:(a,b,d)=>d>0.5?`El camino A (${a}) parece tener más apoyo; el camino B (${b}) es más exigente.`:d<-0.5?`El camino B (${b}) parece tener más apoyo; el camino A (${a}) es más exigente.`:`Los dos caminos traen una energía parecida; la decisión depende de tus prioridades. En el camino A: ${a}. En el camino B: ${b}.`,
 timeBest:(p,c)=>`El momento con más apoyo es ${p}: ${c}.`,timeHard:(p,c)=>`El momento que pide más cuidado es ${p}: ${c}.`,theme:(c)=>`El tema de este periodo es la carta ${c}.`,
 mind:(a,b,c)=>`En sus pensamientos está la carta ${a}; en sus sentimientos, ${b}; en sus intenciones, ${c}.`,
 back:(c,v)=>`En la posición del regreso está la carta ${c}: ${v>0?"la puerta no está cerrada del todo; si se dan las condiciones, es posible volver a acercarse.":v<0?"volver a estar juntos parece difícil; la energía apunta más bien al cierre y a seguir adelante.":"por ahora no hay una señal clara; depende de los pasos de ambas partes."}`,
 daily:"La carta del día se mantiene igual todo el día; mañana llega una carta nueva.",
 yn:{1:["SÍ","La carta es favorable: la respuesta se inclina hacia el sí."],0:["INCIERTO","La carta no da una respuesta clara: las condiciones aún no están dadas, o la respuesta depende en gran parte de tus propios pasos."],"-1":["NO","La carta no es favorable: por ahora, la respuesta se inclina hacia el no."]}};
const UI={title:"Tarot",cats:CATS,rev:"invertida",up:"al derecho",cards:"Carta por carta",whole:"La tirada completa",question:"Tu pregunta",noQ:"No escribiste ninguna pregunta; las cartas se leen en general.",
 birth:(nm,list)=>`${nm?nm+", tu":"Tu"} carta de nacimiento es ${list}.`,note:"El tarot es una herramienta simbólica; las cartas salen al azar, y las lecturas son para entretenerte y reflexionar sobre ti.",
 topicLbl:{genel:"General",ask:"Amor",is:"Trabajo",para:"Dinero"},kw:"Palabras clave",tapHint:"Toca las cartas para abrirlas una por una.",openAll:"Abrir todas",advice:"Consejo"};
/* Spanish card names: rank + "de" + suit ("Caballero de Copas", "As de Bastos"; Turkish puts the suit first: "Kupa Şövalyesi") */
const adFn=(s,r)=>`${r} de ${s}`;
return {adFn,ADV_MAJ,ADV_SUIT,REVADV,ROLE,ROLET,STORY,DAYT,MAJ_N,ROMAN,MAJ,RANKN,SUITS,REVT,SPREADS,SYN,UI,CATS,MAJ_EN,RANK_EN,SUIT_EN,ASTRO,SIGNCARD,PLANETCARD,SUITX,QS};
})();
if(typeof module!=="undefined")module.exports=TAROT_ES;
/* Yedi Gök — Eclipses and lunar mansions (V0.8.2), Spanish. Same keys as tutulma_tr.js.
   Story rule: the long version of a story comes only at the first encounter and on special days; the phone remembers, then the short version comes.
   Mansion names and their places in the sky follow the Moon chapter of the Marifetname (Erzurumlu İbrahim Hakkı, 1757);
   "what it is good for" was gathered from older Arabic electional sources of the same tradition. Every sentence is fresh Spanish written for this app.
   Mansion names (n) are kept exactly as in tutulma_tr.js / tutulma_en.js (Şerateyn, Buteyn …).
   tutulma.js passes some pieces built by ui_mod_*.js (percent, clock time, duration, weekday + time) and the sign phrase LANG.LOC;
   the small helpers below accept the Turkish, English, Russian or Spanish form and return Spanish, so the page reads well whichever helper pack is active (see notes).
   The reader is addressed with «tú», always in gender-neutral wording. */
var TUT_ES=(function(){
const NB="\u00a0";
/* "%59'u" / "59%" / "59 %" / 59 / 59.5 -> "59 %" (decimal comma, no-break space) */
const P=x=>{const m=/(\d+(?:[.,]\d+)?)/.exec(String(x));return m?m[1].replace(".",",")+NB+"%":String(x)};
/* "6 dakika 23 saniye" / "6 minutes 23 seconds" / "6 минут 23 секунды" / "6 minutos y 23 segundos" -> "6 minutos y 23 segundos" */
const pl=(n,one,many)=>`${n} ${+n===1?one:many}`;
const D=x=>{const s=String(x),a=/(\d+)\s*(?:dakika|minut|min|минут)/i.exec(s),b=/(\d+)\s*(?:saniye|second|segund|sec|seg|секунд)/i.exec(s);
 if(!a&&!b)return s;const M=a?pl(a[1],"minuto","minutos"):"",S=b?pl(b[1],"segundo","segundos"):"";return M&&S?`${M} y ${S}`:M||S};
/* clock time with its article: "1:05" -> "la 1:05", "14:05" -> "las 14:05" */
const la=t=>(/^0?1:\d{2}$/.test(String(t))?"la ":"las ")+t;
/* weekday + time -> "el jueves a las 14:05"
   (accepts "Perşembe 14:05'te", "Thursday at 14:05", "в четверг в 14:05", "jueves a las 14:05", "el jueves, 14:05" …) */
const WD={"domingo":"domingo","lunes":"lunes","martes":"martes","miércoles":"miércoles","miercoles":"miércoles","jueves":"jueves","viernes":"viernes","sábado":"sábado","sabado":"sábado",
 "pazar":"domingo","pazartesi":"lunes","salı":"martes","çarşamba":"miércoles","perşembe":"jueves","cuma":"viernes","cumartesi":"sábado",
 "sunday":"domingo","monday":"lunes","tuesday":"martes","wednesday":"miércoles","thursday":"jueves","friday":"viernes","saturday":"sábado",
 "воскресенье":"domingo","понедельник":"lunes","вторник":"martes","среда":"miércoles","среду":"miércoles","четверг":"jueves","пятница":"viernes","пятницу":"viernes","суббота":"sábado","субботу":"sábado"};
const W=x=>{const s=String(x).replace(/['’](?:te|ta|de|da)\b/g,"").trim(),tm=/(\d{1,2}:\d{2})/.exec(s);
 const words=s.toLowerCase().split(/[^a-zçğıöşüáéíóúñа-яё]+/i).filter(Boolean);let wd=null;for(const w of words)if(WD[w]){wd=WD[w];break}
 if(!tm)return wd?`el ${wd}`:s;return `${wd?`el ${wd} `:""}a ${la(tm[1])}`};
/* degrees with a decimal comma */
const DG=o=>String(o).replace(".",",");
/* sign phrase from LANG.LOC -> "en Aries" (accepts "en Aries", "in Aries", "Koç'ta", "Aries") */
const SG={"Koç":"Aries","Boğa":"Tauro","İkizler":"Géminis","Yengeç":"Cáncer","Aslan":"Leo","Başak":"Virgo","Terazi":"Libra","Akrep":"Escorpio","Yay":"Sagitario","Oğlak":"Capricornio","Kova":"Acuario","Balık":"Piscis",
 "Taurus":"Tauro","Gemini":"Géminis","Cancer":"Cáncer","Scorpio":"Escorpio","Sagittarius":"Sagitario","Capricorn":"Capricornio","Aquarius":"Acuario","Pisces":"Piscis"};
const LO=s=>{s=String(s==null?"":s).trim();if(/^en\s/i.test(s))return s;const k=s.replace(/^in\s+/i,"").replace(/['’].*$/,"");return "en "+(SG[k]||k)};
const T={
 title:"Eclipses",
 intro:"Los encuentros más antiguos del cielo: la Luna pasa por delante del Sol o entra en la sombra de la Tierra. ¿Cuándo es el próximo eclipse, cómo se verá desde tu ciudad y qué toca en tu carta?",
 nextSolar:"El próximo eclipse solar",nextLunar:"El próximo eclipse lunar",
 left:(d,h)=>d>0?`${d===1&&!(h>0)?"falta":"faltan"} ${pl(d,"día","días")}${h>0?` y ${pl(h,"hora","horas")}`:""}`:h>0?`${h===1?"falta":"faltan"} ${pl(h,"hora","horas")}`:"falta muy poco",
 now:"Está ocurriendo ahora",
 KIND:{
  "Güneş":{total:"Eclipse solar total",annular:"Eclipse solar anular",partial:"Eclipse solar parcial"},
  "Ay":{total:"Eclipse lunar total",partial:"Eclipse lunar parcial",penumbral:"Eclipse lunar penumbral"}},
 KDESC:{
  "Güneş":{total:"La Luna tapa el Sol por completo. Durante unos minutos el día se vuelve noche, los pájaros se callan y aparecen estrellas en el cielo.",
   annular:"La Luna se ve un poco más pequeña que el Sol; el centro se oscurece y en el borde queda un fino anillo de fuego.",
   partial:"La Luna tapa una parte del Sol; el Sol parece haber recibido un mordisco."},
  "Ay":{total:"La Luna entra por completo en la sombra de la Tierra y se vuelve de color rojo cobrizo. Esa luz es la de todos los amaneceres y atardeceres de la Tierra, que llega hasta la Luna.",
   partial:"La sombra de la Tierra cae sobre una parte de la Luna; uno de sus lados se oscurece poco a poco y luego vuelve a iluminarse.",
   penumbral:"La Luna solo atraviesa la penumbra de la Tierra. Palidece un poco y su luz se suaviza; la mayoría de la gente no lo nota, pero quien mira con atención lo ve."}},
 /* how it looks from the chosen city */
 here:"Desde aquí",place:"Lugar",placeChange:"Cambiar de ciudad",placeHint:"¿Desde qué ciudad vas a ver el eclipse? Escribe el nombre de la ciudad.",placeReset:"Volver a mi lugar de nacimiento",placeDef:"Estambul",
 solVis:(pc,a,b,c)=>`Se cubrirá aproximadamente el <b>${P(pc)}</b> del Sol. Empieza a ${la(a)}, alcanza su punto máximo a ${la(b)} y termina a ${la(c)}.`,
 solTot:(a,b,m)=>`Esta ciudad está dentro de la franja de totalidad: la oscuridad irá de ${a} a ${b} y durará aproximadamente ${D(m)}.`,
 solAnn:(a,b,m)=>`Desde esta ciudad se verá el anillo: de ${a} a ${b}, durante aproximadamente ${D(m)}.`,
 solLow:"A esa hora el Sol estará cerca del horizonte; busca un lugar con buena vista hacia el este o el oeste.",
 solRise:"El eclipse empieza antes de que salga el Sol; el Sol saldrá ya eclipsado.",
 solSet:"El Sol se pone antes de que termine el eclipse; la última parte ocurrirá por debajo del horizonte.",
 solNo:"Este eclipse no se ve desde esta ciudad.",
 solNextHere:(d,k,pc)=>`El próximo eclipse solar visible desde esta ciudad: <b>${d}</b>, un ${String(k).toLocaleLowerCase("es")}; se cubrirá aproximadamente el ${P(pc)} del Sol.`,
 lunVis:(a,b,c)=>`La parte bien visible del eclipse va de ${a} a ${c}; el momento de mayor oscuridad es a ${la(b)}.`,
 lunPen:(a,b,c)=>`La Luna está en la penumbra de ${a} a ${c}; el momento más oscuro es a ${la(b)}.`,
 lunAll:"La Luna estará sobre el horizonte durante todo el eclipse: si el cielo está despejado, podrás verlo de principio a fin.",
 lunPart:"Desde esta ciudad se ve una parte del eclipse; durante un rato, la Luna estará por debajo del horizonte.",
 lunRise:t=>`La Luna saldrá ya eclipsada, hacia ${la(t)}.`,
 lunSet:t=>`La Luna se pondrá hacia ${la(t)}, cuando el eclipse todavía no haya terminado.`,
 lunNo:"En esta ciudad, la Luna estará por debajo del horizonte durante todo el eclipse, así que no se verá desde aquí. La otra mitad del mundo sí podrá verlo.",
 safe:"Nunca mires al Sol a simple vista, ni con lentes de sol, ni a través de la cámara del teléfono. Usa lentes especiales para eclipses (ISO 12312-2) o proyecta la imagen en el suelo a través de un agujerito hecho en un cartón. Solo durante esos pocos minutos de totalidad, cuando el Sol está completamente tapado, se puede mirar a simple vista.",
 lunSafe:"Puedes mirar un eclipse de Luna a simple vista sin ningún peligro; con binoculares verás aún mejor los cambios en la cara de la Luna.",
 /* map */
 mapHead:"Dónde se ve en el mundo",
 mapSol:"La zona amarilla muestra dónde se verá el eclipse como parcial; la línea oscura es el recorrido aproximado de la sombra total de la Luna.",
 mapSolP:"La zona amarilla muestra dónde se verá el eclipse. En este eclipse, la sombra total de la Luna no llega a tocar la Tierra.",
 mapLun:"La zona iluminada muestra dónde está la Luna en el cielo en el momento de mayor oscuridad del eclipse: quienes estén allí lo verán.",
 mapNote:"El mapa es aproximado: las costas están simplificadas y los recorridos se calcularon minuto a minuto.",
 cityDot:"Tu ciudad",
 /* the house in your chart */
 houseHead:"En tu carta",
 houseNeed:"Para ver en qué casa de tu carta natal cae el eclipse, primero completa tus datos de nacimiento.",
 houseSol:(h,t,s)=>`Este eclipse cae ${LO(s)}, en la <b>casa ${h}</b> de tu carta natal: ${t}. Los eclipses solares abren una página nueva; en los próximos meses te hará bien plantar una pequeña semilla en esta parte de tu vida.`,
 houseLun:(h,t,s)=>`En este eclipse la Luna está ${LO(s)}, en la <b>casa ${h}</b> de tu carta natal: ${t}. Los eclipses lunares hacen madurar algo y lo llevan a su fin; es un buen momento para soltar una carga que ya no necesitas llevar.`,
 houseNoTime:"Como no se conoce tu hora de nacimiento, las casas se cuentan a partir de tu signo solar.",
 conj:(p,o)=>`El eclipse cae muy cerca de tu ${p} natal (${DG(o)}°): este eclipse te toca un poco más de cerca.`,
 HT:["tu persona, tu imagen y los nuevos comienzos","el dinero, el esfuerzo y lo que valoras","los hermanos, tu entorno cercano, los mensajes y los trayectos cortos","el hogar, la familia y las raíces","el amor, los hijos, la creatividad y el disfrute","las tareas diarias, el orden y el cuidado que le das a tu cuerpo","las relaciones, las sociedades y el matrimonio","las cargas compartidas, el dinero en común y los lazos profundos","los caminos lejanos, el aprendizaje y aquello en lo que crees","el trabajo, el camino al que dedicas tu esfuerzo y tus metas","los amigos, la comunidad y tus esperanzas","tu mundo interior, el descanso y los capítulos que se cierran"],
 PGEN:{"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno","Uranüs":"Urano","Neptün":"Neptuno","Plüton":"Plutón","Kuzey Düğüm":"Nodo Norte","Yükselen":"Ascendente","MC":"Medio Cielo"},
 /* list */
 listHead:"Próximos eclipses",listVis:pc=>`${P(pc)} desde aquí`,listLun:"visible desde aquí",listLunP:"visible en parte desde aquí",listNo:"no visible desde aquí",
 /* stories */
 storyHead:"Cuentos del cielo: ¿cómo recibía la gente un eclipse?",
 storyMore:"Seguir leyendo",
 storyNote:"Ya leíste estas historias una vez completas; ahora aparecen en su versión corta. Puedes abrirlas y volver a leerlas cuando quieras.",
 /* 2 August 2027 */
 hookHead:"2 de agosto de 2027: el eclipse del siglo",
 hook:"La Luna tapará el Sol durante mucho tiempo: la franja de totalidad va del océano Atlántico al estrecho de Gibraltar, y desde allí recorre el norte de África hasta Egipto, Arabia y Yemen. Es uno de los eclipses totales más largos que se verán desde tierra firme en este siglo.",
 hookLuxor:m=>`En Luxor, el día se hará noche durante más de seis minutos.`,
 hookHere:(c,pc)=>`${c}: se cubrirá aproximadamente el ${P(pc)} del Sol.`,
 hookTrip:"Para quien sueñe con ver la totalidad, Egipto o el sur de España pueden ser un buen motivo para viajar: esos pocos minutos son de los que se cuentan toda la vida.",
 /* La rueda del día and home-page line */
 teaser:(k,d,n)=>`${k}: ${d}${n>0?` · ${n===1?"falta 1 día":`faltan ${n} días`}`:n===0?" · hoy":""}`,
 today:"Hoy hay un eclipse en el cielo",
 todayLink:"Abrir la página de Eclipses",
 /* before a clock time */
 at:"a las",atT:t=>(/^0?1:/.test(t)?"a la ":"a las ")+t /* «a la 01:15», «a las 16:04» */
};
/* ---------- eclipse stories from around the world ---------- */
T.STORIES=[
 {id:"t_anadolu",t:"Anatolia: el ruido de las latas",
  k:"En Anatolia, cuando había un eclipse de Luna, todo el pueblo salía a la calle y golpeaba latas y calderos para llamar a la Luna de vuelta.",
  m:"La noche en que se eclipsaba la Luna, nadie dormía en los pueblos de Anatolia. Alguien gritaba desde un tejado, otro llamaba a la puerta del vecino, y al poco rato todo el pueblo estaba en la calle. Unos golpeaban calderos de cobre, otros latas; sonaban los tambores y los niños gritaban con todas sus fuerzas. Se creía que un dragón o un yinn, un genio, había atrapado a la Luna, y que el ruido lo asustaría y lo haría huir. Hoy sabemos que aquel ruido no salvaba a la Luna. Pero cada vez lograba algo: cuando caía la oscuridad, la gente se llamaba entre sí. Y la luz volvía."},
 {id:"t_cin",t:"China: el perro del cielo",
  k:"En la antigua China se creía que un perro del cielo mordía el Sol, y lo ahuyentaban con tambores y gongs.",
  m:"En la antigua China, cuando el Sol empezaba a oscurecerse, la gente pensaba que un perro del cielo, Tiangou, le estaba dando un mordisco. Todos golpeaban lo que tenían a mano, tambores, gongs, ollas, para que el perro se asustara y soltara su bocado. La tarea más importante de los astrónomos de la corte era anunciar el eclipse con antelación; se cuenta que a quienes no lo conseguían les iba muy mal. Cada vez, el perro soltó el Sol. Quizá nunca quiso tragárselo; quizá solo necesitaba un poco de luz."},
 {id:"t_hint",t:"India: la persecución de Rahu",
  k:"En el relato indio, Rahu, cuya cabeza fue separada del cuerpo, persigue al Sol y a la Luna; cuando se los traga, la luz vuelve a salir por su garganta.",
  m:"Según el relato indio, mientras los dioses se repartían la amrita, el elixir de la inmortalidad, un asura llamado Rahu se disfrazó, se mezcló entre ellos y bebió un sorbo. El Sol y la Luna se dieron cuenta y avisaron a Visnú, que en un instante separó la cabeza de Rahu de su cuerpo. Pero el elixir ya había pasado por su garganta, y la cabeza quedó inmortal. Desde entonces, Rahu persigue al Sol y a la Luna, que lo delataron, y cuando los atrapa, se los traga. Pero como no tiene cuerpo, la luz se escapa por su garganta y vuelve a salir. En la carta védica, Rahu y Ketu son los nodos de la órbita de la Luna; y es verdad que los eclipses siempre ocurren cerca de estos puntos. Quizá eso sea lo más bello del relato: ninguna oscuridad puede retener la luz para siempre."},
 {id:"t_viking",t:"Los vikingos: Sköll y Hati",
  k:"En el relato nórdico, dos lobos persiguen a los astros, Sköll al Sol y Hati a la Luna; cuando se acercan, la luz se oscurece.",
  m:"En los relatos nórdicos, Sól lleva el Sol por el cielo y su hermano Máni lleva la Luna. Dos lobos los persiguen: Sköll va tras el Sol, y Hati, tras la Luna. Cuando un lobo se acerca, la luz se oscurece, y la gente gritaba y hacía ruido para ahuyentarlo. El relato dice que un día los lobos los alcanzarán; pero ese día todavía no ha llegado. En cada eclipse, el Sol vuelve a escapar, y la carrera por el cielo continúa."},
 {id:"t_kusuf",t:"Las oraciones de küsuf y husuf",
  k:"En la tradición islámica, el eclipse de Sol se llama küsuf y el de Luna, husuf; el momento del eclipse se considera un tiempo de oración y de bondad.",
  m:"En la tradición islámica, el eclipse de Sol se llama küsuf y el eclipse de Luna, husuf. El día en que murió Ibrahim, el hijo del profeta Muhammad, hubo un eclipse de Sol, y la gente lo relacionó con la muerte del niño. Pero el Profeta dijo que el Sol y la Luna son signos de Dios y que no se eclipsan por la muerte ni por el nacimiento de nadie; y llamó a la gente a la oración, a la súplica y a la limosna. Desde entonces, el momento del eclipse no se considera un tiempo de miedo, sino de reflexión y de bondad. La oración de küsuf se hace en la mezquita, en comunidad; la de husuf, casi siempre en casa."}
];
/* ---------- lunar mansions (Marifetname) ---------- */
T.MZ={
 head:"Mansión lunar",sub:"del Marifetname",
 now:(n,i)=>`Hoy la Luna está en la <b>mansión ${i}: ${n}</b>`,
 until:t=>`Pasará a la siguiente mansión ${W(t)}.`,
 since:t=>`Entró en esta mansión ${W(t)}.`,
 suits:"Propicio para",wait:"Mejor esperar para",mid:"Neutral para",
 intro:"Cuando Erzurumlu İbrahim Hakkı escribió el Marifetname en 1757, también describió el cielo: la Luna completa su camino deteniéndose una noche en cada una de sus 28 estaciones. Cada estación (en turco, menzil; son las mansiones lunares, manāzil en árabe) tiene un nombre, unas cuantas estrellas y un carácter propio. Los antiguos organizaban sus asuntos según estas estaciones: esta noche se emprende el viaje, esta noche se planta un arbolito, esta noche no se hacen promesas. Aquí te mostraremos dónde descansa hoy la Luna.",
 nota:"Una nota desde al-Ándalus. Hacia 1256, Alfonso X el Sabio mandó traducir al castellano un libro árabe de magia astral, el Ghāyat al-ḥakīm, que describe las veintiocho mansiones de la Luna; algunos estudiosos lo atribuyen a un autor andalusí. La versión castellana se ha perdido, pero de ella nació la traducción latina conocida como Picatrix. Muchas estrellas conservan todavía su nombre árabe: Aldebarán viene de al-Dabarān, «el que sigue», porque sale detrás de las Pléyades; es la estrella de la cuarta mansión, Deberan.",
 note:"Los nombres de las mansiones vienen del capítulo sobre la Luna del Marifetname; para qué es propicia cada una se reunió de fuentes antiguas de la misma tradición. Cada mansión mide unos 12°51′ y se cuenta en partes iguales desde el comienzo de Aries.",
 /* V0.7.5 (A6): an honest note on how they are counted */
 sayimBas:"¿Cómo se cuentan las mansiones?",
 sayim:"Aquí las mansiones se cuentan como en los viejos libros de astrología árabe y europea (por ejemplo, el Ghāyat al-Ḥakīm): 28 partes iguales a partir de 0° de Aries. Las estrellas que dieron nombre a las mansiones, en cambio, están hoy unos 24° más adelante, porque el cielo se desplaza lentamente a lo largo de miles de años (precesión); por ejemplo, las dos estrellas de Şerateyn están ahora cerca de los 4° de Tauro. Así que, cuando la Luna está «en Şerateyn», puede que no esté junto a esas estrellas: una mansión no es una región del cielo, sino un tramo del camino de la Luna. Los nakshatras de la tradición india, en cambio, se cuentan a partir de las propias estrellas (zodíaco sideral).",
 adVeren:y=>`estrellas que le dan nombre: ${y}`,
 nasil:"¿Cómo se lee?",
 newOne:"Es tu primer encuentro con esta mansión:",
 L:[
 {n:"Şerateyn",a:"las dos señales",y:"las dos estrellas brillantes de los cuernos de Aries",
  u:["emprender un viaje","cuidarte y descansar","ir de compras"],b:["compromiso y matrimonio","formar una sociedad","prometer una nueva amistad"],
  h:"Los antiguos árabes sabían que había llegado la primavera cuando estas dos estrellas salían al amanecer; su nombre significa «las dos señales». Con ellas empieza el año, y también el camino de 28 estaciones de la Luna."},
 {n:"Buteyn",a:"el pequeño vientre",y:"tres estrellas tenues en el vientre de Aries",
  u:["sembrar, plantar brotes","emprender un viaje"],b:["compromiso y matrimonio","empezar un trabajo nuevo"],
  h:"Está formada por tres estrellas tenues que solo descubre quien mira con atención. Los antiguos reservaron esta estación para las cosas que crecen con paciencia, en silencio."},
 {n:"Süreyya (Ülker)",a:"la pequeña abundancia",y:"el cúmulo de las Pléyades, en el lomo de Tauro",
  u:["hacer un favor a alguien","viajar por tierra","dar un hogar a un ser vivo"],b:["compromiso y matrimonio","una sociedad desigual","sembrar la tierra"],
  h:"El Ülker de Anatolia, las Siete Hermanas de los griegos. Pastores y campesinos calculaban las estaciones del año mirando dónde estaban las Pléyades en el cielo. Este pequeño cúmulo, que titila como si guiñara un ojo, recuerda siempre la abundancia de su nombre."},
 {n:"Deberan",a:"el que sigue",y:"el ojo rojo de Tauro, Aldebarán",
  u:["montar un negocio, dar trabajo a alguien","construir y reparar","dar un paso hacia el ahorro o hacia una nueva responsabilidad"],b:["compromiso y matrimonio","un viaje largo"],
  h:"Su nombre significa «el que sigue», porque cada noche sale detrás de las Pléyades. A esta estrella roja que las sigue con paciencia se la consideró la estación del esfuerzo y la constancia."},
 {n:"Hak'a",a:"la mancha blanca",y:"el pequeño cúmulo de estrellas de la cabeza de Orión (Cebbar)",
  u:["compromiso y matrimonio","empezar a aprender algo","sanar, cuidarte","emprender un viaje","cortarte el pelo"],b:["formar una sociedad de negocios"],
  h:"Una pequeña mancha de luz brumosa en la cabeza del gigantesco cazador del cielo. Los antiguos la contaban entre los comienzos más dulces que puede tener un mes."},
 {n:"Hen'a",a:"la marca",y:"las estrellas de los pies de Géminis",
  u:["defender tus derechos, una conversación justa","una sociedad","emprender un viaje"],b:["sembrar la tierra","pedir prestado","dejar algo en depósito"],
  h:"A los antiguos, las estrellas de los pies de los Gemelos les recordaban la marca que se ponía a los camellos. Es la estación de dejar tu señal y decir con claridad lo que quieres decir."},
 {n:"Zirâ'",a:"el brazo",y:"las dos cabezas de Géminis, Cástor y Pólux",
  u:["hacer las paces, reconciliarte con alguien","limpiar y purificar","trabajos de la tierra"],b:["comprar una casa o un terreno"],
  h:"Los antiguos árabes veían en las dos estrellas brillantes de Géminis el brazo extendido de un león gigante del cielo. Un brazo que se tiende: la noche más bonita para hacer las paces."},
 {n:"Nesre",a:"la punta de la nariz",y:"el cúmulo brumoso del centro de Cáncer (la Colmena)",
  u:["sanar, descansar","conseguir algo para la casa","viajar"],b:["compromiso y matrimonio","una sociedad","cambiar de trabajo"],
  h:"Una nube de luz en el centro de Cáncer, difícil de distinguir a simple vista. Los antiguos la veían como la nariz del león del cielo: una estación que olfatea el aire y presiente lo que viene."},
 {n:"Tarf",a:"la mirada",y:"los ojos de Leo",
  u:["asegurar tu casa y tu puerta","poner límites"],b:["empezar una construcción nueva","sembrar la tierra","una sociedad","viajar"],
  h:"Los ojos del León. La estación de una mirada atenta: no es para empezar cosas nuevas, sino para proteger lo que ya tienes."},
 {n:"Cebhe",a:"la frente",y:"la frente y el corazón de Leo, Régulo",
  u:["compromiso y matrimonio","una sociedad","construir"],b:["viajar","prestar dinero"],
  h:"En la frente del León brilla Régulo; su nombre significa «pequeño rey». La estación de los pasos dignos y firmes."},
 {n:"Zübre",a:"la melena",y:"la melena de Leo",
  u:["sembrar y construir","una sociedad","lo que pide valor"],m:["viajar","el comercio"],b:[],
  h:"La espesa melena del León. Una estación que los antiguos apreciaban para reunir fuerzas y lanzarse hacia delante."},
 {n:"Sarfe",a:"el giro",y:"la cola de Leo, Denébola",
  u:["construir, alquilar","trabajos de la tierra","compromiso y matrimonio","estrenar ropa"],b:["viajar","cambiar de trabajo"],
  h:"Su nombre significa «el giro»: se decía que, cuando esta estrella aparecía al amanecer, el calor daba la vuelta y el aire empezaba a refrescar. La estación de cambiar el rumbo de algo."},
 {n:"Avvâ",a:"la que llama",y:"las estrellas del hombro de Virgo",
  u:["sembrar","emprender un viaje","compromiso y matrimonio","sanar","pedir un favor a alguien mayor que tú","cortarte el pelo"],b:[],
  h:"Estrellas que llaman desde el hombro de Virgo. Los antiguos consideraban esta estación abierta a casi todo: una buena noche para llamar a una puerta."},
 {n:"Simâk",a:"la que se eleva",y:"la espiga de Virgo, Spica",
  u:["compromiso y matrimonio","sanar","trabajos de la tierra","el trabajo y las sociedades","un viaje por mar"],b:["un viaje largo por tierra"],
  h:"La espiga que Virgo tiene en la mano, Spica. Es una estrella de cosecha; los antiguos creían que los pasos dados en esta estación darían fruto."},
 {n:"Gafr",a:"el velo",y:"tres estrellas tenues en el borde de la falda de Virgo",
  u:["trabajos con agua y pozos","mudarte","comprar y vender","el trabajo"],b:["viajar","una sociedad","compromiso y matrimonio"],
  h:"Tres estrellas tenues que parecen esconderse; su nombre significa «el velo». La estación del trabajo que no se ve, de preparar los cimientos y el agua."},
 {n:"Zübânâ",a:"las pinzas",y:"las pinzas del Escorpión, hoy los platillos de la balanza de Libra",
  u:["trabajar, buscar trabajo"],b:["viajar","un gran acuerdo","sembrar la tierra","compromiso y matrimonio","una sociedad"],
  h:"Dos estrellas que antes se consideraban las pinzas del Escorpión y que hoy son los dos platillos de Libra. La estación de sopesar las cosas y esperar sin prisa."},
 {n:"İklîl",a:"la corona",y:"tres estrellas en fila, como una corona, en la frente de Escorpio",
  u:["estrenar ropa","construir","mostrar cariño","sanar","emprender un viaje","dar un hogar a un ser vivo"],b:["una sociedad","cambiar de trabajo"],
  h:"En la frente del Escorpión, tres estrellas se alinean como una corona. La estación de adornar las cosas con cariño y de mostrarle a alguien cuánto vale para ti."},
 {n:"Kalb",a:"el corazón",y:"el corazón rojo de Escorpio, Antares",
  u:["construir, una casa o un terreno","pedir un ascenso","sembrar","sanar"],b:["una sociedad","cambiar de trabajo"],
  h:"Antares, el corazón rojo del Escorpión. En las noches de verano arde en el sur como una brasa. La estación de escuchar a tu corazón y empezar algo sólido."},
 {n:"Şevle",a:"la cola alzada",y:"el aguijón de Escorpio",
  u:["defender tus derechos","viajar por tierra","plantar árboles"],b:["una sociedad","cambiar de trabajo","un viaje por mar"],
  h:"El aguijón del Escorpión, alzado en el aire. La estación de mantenerse firme y decir lo que hay que decir."},
 {n:"Na'âim",a:"los avestruces",y:"ocho estrellas de Sagitario",
  u:["dar un hogar a un ser vivo"],m:["viajar"],b:["una sociedad"],
  h:"Los antiguos comparaban estas ocho estrellas con avestruces que bajan a beber a la orilla de la Vía Láctea y luego vuelven. La estación de ir y volver, de regresar a tu lugar."},
 {n:"Belde",a:"la llanura desierta",y:"una zona vacía, con pocas estrellas, sobre Sagitario",
  u:["construir","sembrar","una compra grande"],b:["cambiar de trabajo"],
  h:"Un trozo de cielo vacío, con pocas estrellas; su nombre significa «la llanura desierta». El vacío también tiene su lugar: deja espacio para construir algo nuevo."},
 {n:"Sa'd-ı Zâbih",a:"la fortuna del que sacrifica",y:"las estrellas de los cuernos de Capricornio",
  u:["sanar","emprender un viaje","una sociedad"],b:["compromiso y matrimonio","cambiar de trabajo"],
  h:"La primera de las cuatro estaciones de la «fortuna». Los antiguos creían que, al pasar por ellas, la fortuna se iba abriendo poco a poco."},
 {n:"Sa'd-ı Bül'a",a:"la fortuna del que traga",y:"las estrellas de la cabeza de Acuario",
  u:["estrenar ropa","una sociedad","sanar"],b:["compromiso y matrimonio","viajar","dejar algo en depósito"],
  h:"Su nombre viene de una estrella que parece tragarse a su vecina. La estación de asimilar algo, de dejar que se asiente y de recuperar la calma."},
 {n:"Sa'd-ı Su'ûd",a:"la fortuna de las fortunas",y:"el hombro de Acuario",
  u:["sanar","trabajar","librarte de una carga"],m:["viajar"],b:["compromiso y matrimonio","una sociedad"],
  h:"Su nombre significa «la más afortunada de las afortunadas». Se decía que, cuando salía, el invierno se suavizaba y las lluvias traían abundancia."},
 {n:"Sa'd-ı Ahbiye",a:"la fortuna de las tiendas",y:"el cántaro de Acuario",
  u:["asegurar tu casa","un viaje lento pero seguro"],b:["compromiso y matrimonio","sembrar","una sociedad","cambiar de trabajo"],
  h:"Se contaba que, cuando salían estas estrellas, los animales que viven bajo tierra salían de sus madrigueras; su nombre viene de las tiendas de campaña. La estación de pensar en tu propio techo, en tu propio nido."},
 {n:"Ferg-i Mukaddem",a:"la primera boca del cubo",y:"dos estrellas del caballo alado (Pegaso)",
  u:["trabajar","construir","emprender un viaje"],b:["compromiso y matrimonio","una sociedad"],
  h:"La boca del gran cubo del cielo. Los antiguos pensaban que en esta estación había llegado el momento de ponerse a trabajar y dejar fluir el esfuerzo."},
 {n:"Ferg-i Muahhar",a:"la segunda boca del cubo",y:"las estrellas donde se unen Pegaso y Andrómeda",
  u:["sembrar","el comercio","compromiso y matrimonio"],b:["viajar","cambiar de trabajo","prestar o pedir prestado"],
  h:"La otra boca del cubo. El lugar donde el agua que corre llega a la tierra: una buena estación para que arraigue lo que siembras."},
 {n:"Reşâ",a:"la cuerda del pozo",y:"en Andrómeda, el vientre del pez (Batnü'l-Hût)",
  u:["el comercio","sembrar","sanar","compromiso y matrimonio"],m:["viajar"],b:["prestar o pedir prestado","una sociedad"],
  h:"La última estación de la Luna; su nombre significa «la cuerda del pozo», y su otro nombre, «el vientre del pez». Después de ella, la Luna vuelve a Şerateyn y el ciclo se completa. Como la cuerda que saca agua del pozo, su final está atado a un comienzo."}
 ]};
return T})();
if(typeof module!=="undefined")module.exports=TUT_ES;
/* Yedi Gök — interface text (V0.8.2), Spanish. Same keys as ui_tr.js; see the notes there.
   LC: casing rules (toLocaleUpperCase), LOC: date and time format (toLocaleDateString).
   Reader addressed with «tú»; neutral international Spanish; gender-neutral sentences («Perfil de Ana guardado», «Te damos la bienvenida»).
   Button and tab labels kept short for the 320 px phone view. */
var UI_ES=(function(){
const low=s=>String(s==null?"":s).toLocaleLowerCase("es");
const cap=s=>{s=String(s==null?"":s);return s.charAt(0).toLocaleUpperCase("es")+s.slice(1)};
const pl=(n,one,other)=>n===1?one:other;
return {LC:"es",LOC:"es-ES",
/* ---- fixed text on the page ---- */
dom:{
 h1:"Yedi Gök",
 sub:"Yedi Gök (Siete cielos): tu carta natal, lecturas del día y del año, y tarot. Su nombre viene de los siete cielos de la astronomía antigua. Todos los cálculos se hacen en este navegador; nada de lo que escribes se envía a ninguna parte.",
 nav_label:"Sección",
 gok:"☉︎ Mapa del cielo",
 gun:"☼︎ La rueda del día",
 tut:"◐︎ Eclipses",
 kut:"§ Biblioteca",
 tarot:"✦ Tarot",
 rapor:"☷ Mi informe del cielo",
 tnav_fal:"Tirar las cartas",
 tnav_senin:"Tus cartas",
 tnav_sozluk:"Diccionario de cartas",
 tnav_gecmis:"Tiradas anteriores",
 tnav_album:"Álbum de cartas",
 step_1_tv_fal:"1 · ¿Qué quieres preguntar a las cartas?",
 tq_placeholder:"Escribe tu pregunta o déjala en blanco. Las cartas también se leen sin pregunta.",
 tqs_sum:"Preguntas de ejemplo",
 step_2_tv_fal:"2 · Tirada",
 step_3_tv_fal:"3 · ¿Qué tema?",
 ttop_genel:"General",
 ttop_ask:"Amor",
 ttop_is:"Trabajo",
 ttop_para:"Dinero",
 trev:" También pueden salir cartas invertidas",
 tshuf:"Barajar",
 tundo:"Deshacer",
 tauto:"Elige por mí",
 tout_empty:"Escribe tu pregunta (o déjala en blanco), elige la tirada y el tema, y pulsa <b>Barajar</b>. Las 78 cartas se extienden ante ti: elige las tuyas pensando en tu pregunta y luego dales la vuelta una a una.",
 tss_placeholder:"Busca una carta en español o en inglés (p. ej. torre, tower)",
 gecmis_h:"Tiradas anteriores",
 thclr:"Borrar todo",
 rsel_h:"Mi informe del cielo",
 lbl_rpart:"¿Con quién?",
 lbl_rrel:"Relación",
 rrel_ask:"Pareja",
 rrel_arkadas:"Amistad",
 rrel_aile:"Familia",
 rrel_is:"Trabajo",
 lbl_ry0:"¿Desde qué año empezamos?",
 rmake:"Crear mi informe",
 rpdf:"Guardar como PDF",
 rfile:"Compartir como archivo",
 rshare:"✧ Tarjeta de compatibilidad",
 rback:"← Volver a los apartados",
 skt:"Tarjeta para compartir",
 skx:"Cerrar",
 skf_story:"Historia 9:16",
 skf_post:"Publicación 4:5",
 sknl:"Mostrar mi nombre",
 sks:"Compartir",
 skd:"Guardar imagen",
 gneed_h:"La rueda del día",
 gneed_p:"Las horas de suerte, el color del día y «¿para qué es bueno hoy?» se adaptan a tus datos de nacimiento. Primero escribe tus datos en la sección Mapa del cielo o prueba con el ejemplo.",
 gneed_gok:"Escribir mis datos",
 gneed_ornek:"Probar con el ejemplo",
 step_1_f:"1 · ¿Para quién?",
 lbl_ad:"Nombre",
 lbl_soyad:"Apellido",
 lbl_tarih:"Fecha de nacimiento",
 lbl_saat:"Hora de nacimiento",
 saatyok:" No sé mi hora de nacimiento (se usan las 12:00; no se calculan el ascendente ni las casas)",
 lbl_yer:"Lugar de nacimiento",
 yer_placeholder:"Escribe una ciudad o un distrito, p. ej. madrid",
 yerinfo:"Aún sin elegir",
 manual_sum:"¿No está en la lista? Escribe las coordenadas a mano",
 lbl_lat:"Latitud (norte +)",
 lbl_lon:"Longitud (este +)",
 lbl_tz:"Zona horaria",
 lbl_cins:"Sexo (opcional)",
 cins_bos:"Prefiero no decirlo",
 cins_K:"Mujer",
 cins_E:"Hombre",
 cins_not:"Solo se usa en el sistema chino, para la estrella de pareja y los periodos de suerte de diez años.",
 submit:"Ver mi lectura",
 kaydet:"Guardar como perfil",
 ornek:"Ejemplo: Deniz",
 sil:"Borrar perfil",
 yedek_sum:"Copia de seguridad",
 yedek_p:"Los perfiles y el historial de tiradas se guardan solo en este navegador. Para pasarlos a otro dispositivo, expórtalos a un archivo e impórtalo allí.",
 disa:"Exportar",
 iceb:"Importar",
 kodin_placeholder:"Pega el enlace o el código de un perfil",
 kodekle:"Añadir con código",
 paylasd_sum:"Compartir · pasar a otro dispositivo",
 ayard_sum:"Configuración",
 quick_h:"Menú rápido",
 qedit:"Editar",
 qadd:"+ Añadir la selección actual",
 step_2_m_gok:"2 · ¿Qué quieres leer?",
 kinds_gun:"Hoy",
 kinds_yarin:"Mañana",
 kinds_hafta:"Esta semana",
 kinds_ay:"Este mes",
 kinds_yil:"Este año",
 kinds_gelecek:"El año que viene",
 kinds_dogum:"Carta natal",
 lbl_seldate:"Otra fecha:",
 step_3_m_gok:"3 · ¿Desde qué mirada?",
 persps_ay:"Signo lunar",
 persps_ay2:"El horóscopo clásico según tu signo lunar",
 persps_yuk:"Ascendente",
 persps_yuk2:"El horóscopo clásico según tu ascendente",
 persps_bati:"Occidental",
 persps_bati2:"Tu carta natal y los tránsitos de los planetas",
 persps_vedik:"Védica (India)",
 persps_vedik2:"Nakshatra, tara y periodos dasha",
 persps_cin:"China",
 persps_cin2:"BaZi: los pilares del día y del mes",
 persps_japon:"Japonesa",
 persps_japon2:"Nueve Estrellas Ki: la estrella del día y tu palacio",
 persps_num:"Numerología",
 persps_num2:"Tus números personales del día, del mes y del año",
 persps_hepsi:"Todo a la vez",
 persps_hepsi2:"Todos los sistemas en una pantalla, con puntuación para cada día",
 step_4_m_gok:"4 · ¿Qué tema?",
 topics_genel:"General",
 topics_ask:"Amor",
 topics_is:"Trabajo",
 topics_para:"Dinero",
 topics_sag:"Energía",
 out_empty:"Escribe a la izquierda los datos de la persona y pulsa <b>Ver mi lectura</b>. Para probar, usa el botón <b>Ejemplo: Deniz</b>. Después de la primera lectura, si cambias el periodo o la mirada, la lectura se actualiza al instante.",
 footer:"La astrología y la numerología son sistemas simbólicos; estas lecturas son para disfrutar y para pensar en ti. El apartado de energía no es un pronóstico médico. Motor de cálculo: Astronomy Engine (licencia MIT, Don Cross). Datos de ciudades: GeoNames (CC BY 4.0). Mapa del mundo: Natural Earth (dominio público). Mansiones lunares, los siete cielos y el Tefviz-name: Erzurumlu İbrahim Hakkı, Marifetname (1757, dominio público); las explicaciones están reescritas. Historias de los signos: reescritas a partir de los relatos antiguos que transmitieron Arato, Eratóstenes e Higino. Zodiaco tropical, casas Placidus (Porphyry dentro del círculo polar), nodo lunar verdadero. La zona horaria y el historial del horario de verano salen de la base de datos de zonas horarias del navegador. Imágenes del tarot: la baraja Rider–Waite–Smith, 1909, dibujada por Pamela Colman Smith (dominio público; escaneos de Steve P., steve-p.org). Fondos, reverso de las cartas e icono: creados con inteligencia artificial.",
 totop_label:"Volver arriba",
 totop_title:"Volver arriba"
},
/* ---- main script (app.html) ---- */
app:{
 /* date and number formats: «17 de diciembre de 2026», «85 %» (RAE style, non-breaking space) */
 tarih:(d,ay,y)=>`${d} de ${low(ay)} de ${y}`,
 tarihNum:iso=>iso.split("-").reverse().join("/"),
 yuzde:n=>`${n}\u00a0%`,
 /* place of birth search */
 listedenSec:"Elige de la lista",
 /* birth chart and tables */
 big3:["Sol","Luna","Ascendente"],
 ev:n=>`Casa ${n}`,
 ayBelirsiz:"hora desconocida, puede variar ±6°",
 doguUfku:"horizonte este",
 haritaH:"Carta y tablas",
 saatYok12:"(hora desconocida, 12:00)",
 saatYokNot:"Como no se conoce la hora de nacimiento, no se muestran el ascendente, las casas ni la rueda. Los signos de los planetas y los aspectos sí son válidos.",
 cark:"Rueda de la carta natal",
 gezegenler:"Planetas",
 thCisim:"Cuerpo celeste",
 thBurc:"Signo",
 thDerece:"Grado",
 thEv:"Casa",
 evBaslari:"Cúspides de las casas",
 acilar:"Aspectos",
 /* form checks */
 errAd:"Falta el nombre.",
 errTarih:"Falta la fecha de nacimiento.",
 errSaat:"Falta la hora de nacimiento (si no la sabes, marca la casilla).",
 errYer:"Elige el lugar de nacimiento de la lista o escribe las coordenadas a mano.",
 yorumHata:m=>`No se pudo calcular la lectura: ${m}`
,
 /* profile form and profile buttons */
 secilmedi:"Aún sin elegir",
 yeniKisi:"+ Persona nueva",
 profSil:"Borrar perfil",
 silTekrar:"Pulsa otra vez para borrar",
 kaydetDegis:"Guardar los cambios",
 kaydetProf:"Guardar como perfil",
 kayitYok:"El navegador no permitió guardar; el perfil solo se mantendrá durante esta sesión.",
 hesapHata:m=>`No se pudo calcular: ${m}`,
 yeniKisiBos:"Escribe los datos de la persona nueva y pulsa <b>Ver mi lectura</b>. Para conservarlos, pulsa <b>Guardar como perfil</b>.",
 degisKaydedildi:"Cambios guardados.",
 kaydedildi:ad=>`Perfil de ${ad} guardado. La próxima vez, la app empezará directamente con su lectura.`,
 silindi:ad=>`Perfil de ${ad} borrado.`,
 farkli:"Los datos no coinciden con el perfil guardado. Para conservarlos, pulsa Guardar los cambios.",
 /* quick menu (shortcuts) */
 kisayolYok:"Aún no hay atajos. Abajo, elige periodo, mirada y tema, y pulsa «Añadir la selección actual».",
 bitti:"Listo",
 duzenle:"Editar",
 kisaVar:"Este atajo ya existe.",
 kisaMax:"Puedes añadir 12 atajos como máximo.",
 eklendi:k=>`Añadido: ${k}`,
 /* profile backup */
 profYok:"Aún no hay perfiles guardados.",
 yedekBaslik:"Copia de seguridad de Yedi Gök",
 yedekPaylasildi:"Copia compartida. En el otro dispositivo, ábrela en Perfil → Copia de seguridad → Importar.",
 disaOk:n=>`${n} ${pl(n,"perfil exportado","perfiles exportados")} a un archivo (carpeta de descargas).`,
 iceOk:(a,u,s,f)=>`${a} ${pl(a,"perfil añadido","perfiles añadidos")}, ${u} ${pl(u,"actualizado","actualizados")}${s?`, ${s} ${pl(s,"omitido","omitidos")} (datos incompletos o dañados)`:""}${f?`, ${f} ${pl(f,"tirada añadida","tiradas añadidas")}`:""}.`,
 kodHata:"No se pudo leer el código. Pega el enlace o el código completo.",
 profEk:(ad,guncel)=>guncel?`Perfil de ${ad} actualizado.`:`Perfil de ${ad} añadido.`,
 /* Profile → Share: sharing the app and the profile */
 shr:{
  appH:"Compartir la app",
  appP:"Que la otra persona escanee este código con la cámara de su teléfono: se abre la app y desde ahí puede añadirla a la pantalla de inicio. O envía el enlace por mensaje.",
  qrApp:"Código QR de la app",
  gonder:"Enviar el enlace",
  kopyala:"Copiar el enlace",
  profH:"Pasa tu perfil a otro dispositivo",
  profP:"Para pasarlo a otro teléfono o dispositivo, escanéalo con la cámara del otro aparato. Los datos viajan en la parte # de la dirección y no se envían a ningún servidor.",
  qrGoster:"Mostrar el QR del perfil",
  qrGizle:"Ocultar el QR del perfil",
  profGonder:"Enviar el enlace del perfil",
  kodKopyala:"Copiar el código",
  profOnce:"Primero guarda un perfil; luego podrás pasarlo desde aquí a otro dispositivo.",
  appTitle:"Yedi Gök · Siete cielos",
  appText:"Carta natal desde siete miradas, lecturas diarias y tarot. Se instala en el teléfono y funciona sin internet.",
  /* p: shared, k: copied */
  bagOk:{p:"Enlace compartido.",k:"Enlace copiado."},
  profBagOk:{p:"Enlace del perfil compartido.",k:"Enlace del perfil copiado."},
  kopyaYok:url=>`No se pudo copiar; la dirección es: ${url}`,
  profTitle:"Perfil de Yedi Gök",
  profText:ad=>`Perfil de ${ad}: al abrir este enlace, se añade a la app.`,
  kodOk:"Código copiado. En el otro dispositivo, pégalo en Perfil → Copia de seguridad → Añadir con código.",
  kopyalanamadi:"No se pudo copiar."
 },
 /* window for a profile link opened at start (#p=…); the name arrives HTML-escaped in eklendiH */
 pi:{
  hataH:"No se pudo abrir el enlace del perfil",
  hataP:"Puede que el enlace se haya copiado incompleto o dañado. Pide a quien te lo envió que lo mande otra vez.",
  tamam:"Aceptar",
  geldiH:"Nuevo perfil recibido",
  soru:"¿Lo añadimos a este dispositivo? Los datos se guardan solo aquí.",
  ekle:"Añadir",
  vazgec:"Cancelar",
  kopyalandi:"Copiado ✓",
  kopyalanamadi:"No se pudo copiar",
  eklendiH:ad=>`Perfil de ${ad} añadido`,
  iosP:"Si usas la app instalada en la pantalla de inicio, añádelo también allí: copia el código y, en la app, pégalo en <b>Perfil → Copia de seguridad → Añadir con código</b>."
 },
 /* tarot: reading */
 gununKarti:"Ver la carta del día",
 karistir:"Barajar",
 kart:n=>`Carta ${n}`,
 tSec:(n,k)=>`Elige ${n} ${pl(n,"carta","cartas")} pensando en tu pregunta · ${k}/${n}`,
 tHazir:"Tus cartas están listas…",
 yenidenCek:"Volver a tirar",
 yeniSoru:"Nueva pregunta",
 /* tarot: your cards; the name arrives HTML-escaped in seninH */
 seninBos:"Esta sección funciona con tu perfil guardado. Escribe tus datos en la sección <b>Mapa del cielo</b> y pulsa <b>Guardar como perfil</b>.",
 seninRk:"Tus cartas",
 seninH:ad=>`${ad}, las cartas del tarot que hablan de ti`,
 seninP:"Tu fecha de nacimiento, tus signos y el número personal de este año, con sus cartas del tarot. Toca una carta para abrirla en el diccionario.",
 /* tarot: dictionary filter (order: all, major arcana, cups, wands, swords, pentacles) */
 sf:["Todas","Arcanos Mayores","Copas","Bastos","Espadas","Oros"]
,
 /* tarot: dictionary and past readings */
 kartYok:"Ninguna carta coincide con esta búsqueda.",
 onceki:"← Anterior",
 sonraki:"Siguiente →",
 ters:" (invertida)",
 silAria:"Borrar",
 falYok:"Aún no hay tiradas guardadas. Cada tirada que hagas se guarda aquí (solo en este navegador).",
 tumunuSil:"Borrar todo",
 /* My Sky Report */
 uyumOnce:"Para la compatibilidad, primero añade un segundo perfil (Perfil → Persona nueva, o con un código QR).",
 saatBilinmiyor:"hora desconocida",
 bolumSec:"Elige al menos un apartado.",
 uyumKim:"Para la compatibilidad, elige con quién.",
 raporHata:m=>`No se pudo preparar el informe: ${m}`,
 yazdirHata:"No se pudo abrir la impresión; guárdalo con Compartir como archivo e imprímelo desde el navegador.",
 yazdirIos:"Si no se abre la impresión, usa Compartir como archivo → Abrir en Safari → Compartir → Imprimir.",
 yazdirPdf:"En la ventana de impresión, elige «Guardar como PDF» como destino.",
 raporDosya:"informe",          /* report file name: yedigok_<this>_<name>_<date>.html */
 raporIndi:"Informe descargado: puedes abrirlo en el navegador para leerlo, compartirlo o imprimirlo.",
 /* short dates: card album (first three letters of the month), share card */
 gunAyK:(d,ay)=>`${d} ${low(ay).slice(0,3)}`,
 gunAy:(d,ay)=>`${d} de ${low(ay)}`,
 gunHafta:(gunAy,hg)=>`${cap(low(hg))}, ${gunAy}`,
 /* Wheel of the Day, eclipses, Library; the message arrives HTML-escaped in the error texts */
 dogumYerin:"tu lugar de nacimiento",
 istanbul:"Estambul",
 gunHata:m=>`No se pudo calcular La rueda del día: ${m}`,
 tutHata:m=>`No se pudieron calcular los eclipses: ${m}`,
 kutHata:m=>`No se pudo abrir la Biblioteca: ${m}`,
 /* Settings: language choice (written in two languages so anyone can find it) */
 dilH:"Idioma · Language"
},
/* ---- phone view (mobile.js) ---- */
mob:{
 geri:"Atrás",
 bolumler:"Secciones",
 /* bottom tabs (keep short: 5 tabs on a 320 px screen) */
 tab:{ana:"Inicio",yorum:"Lectura",tarot:"Tarot",profil:"Perfil",paylas:"Compartir"},
 /* screen titles (the order is the screens' order, do not change) */
 T:{ana:"Yedi Gök",zaman:"¿Cuándo?",aci:"¿Qué mirada?",konu:"¿Qué tema?",yorum:"Lectura",tmenu:"Tarot",tsoru:"¿Qué quieres preguntar a las cartas?",tacilim:"Tirada",tkonu:"Tema",tdeste:"Elige tus cartas",tfal:"Tu tirada",tsenin:"Tus cartas",tsozluk:"Diccionario de cartas",tgecmis:"Tiradas anteriores",profil:"Perfil",paylas:"Compartir",rapor:"Mi informe del cielo",gun:"La rueda del día",talbum:"Tu álbum de cartas",tut:"Eclipses",kut:"Biblioteca"},
 /* reading steps */
 needP:"Para las lecturas, primero hacen falta tus datos de nacimiento.",
 profOlustur:"Crear tu perfil",
 ornekDene:"Probar con el ejemplo",
 ileri:"Siguiente →",
 yorumGoster:"Ver la lectura →",
 /* tarot menu: [title, subtitle]; order: read the cards, card of the day, your cards, dictionary, album, past readings */
 tmenu:[["Tirar las cartas","Pregunta, tirada y tus cartas"],["Carta del día","La misma durante todo el día"],["Tus cartas","Tus cartas de nacimiento y de tus signos"],["Diccionario de cartas","El significado de las 78 cartas"],["Tu álbum de cartas","Reúne las cartas de 21 días"],["Tiradas anteriores","Las tiradas que has hecho"]],
 dmBuyuk:"Arcanos Mayores",
 dmTum:"Toda la baraja",
 dhint:"← Desliza: aquí están las 78 cartas →",
 /* profile summary; the name arrives HTML-escaped in duzenliyorsun */
 duzenle:"Editar datos",
 duzenliyorsun:ad=>`Estás editando los datos de <b>${ad}</b>. Cuando termines, pulsa <b>Guardar los cambios</b>.`,
 vazgec:"Cancelar",
 yeniKisi:"Persona nueva",
 yeniKisiP:"Escribe tus datos de nacimiento y pulsa <b>Guardar como perfil</b>; la app empezará siempre con tu lectura.",
 /* add-to-home-screen hint */
 iosH:"Instalar en el iPhone",
 iosP:"Pulsa el botón <b>Compartir</b> (el cuadrado con la flecha hacia arriba) y elige en la lista <b>Añadir a pantalla de inicio</b> (o <b>Agregar a inicio</b>). La app se abre con su propio icono y funciona también sin internet. Después de instalarla, crea tu perfil dentro de la app: los datos de Safari no pasan a ella.",
 kurH:"Instalar en el teléfono",
 kurP:"Añade la app a la pantalla de inicio: se abre con su propio icono y funciona también sin internet.",
 yukle:"Instalar la app",
 gizle:"Ocultar",
 /* home tiles: [title, subtitle]; order: Wheel of the Day, Report, Sky events, Library, New reading, Card of the day, Read the cards, Share */
 ana:[["La rueda del día","Horas de suerte, el color del día, para qué es bueno hoy y el calendario lunar"],["Mi informe del cielo","Tu carta, los próximos 3 años, los números y la mirada de Oriente; guárdalo como PDF"],["Eventos del cielo","Planetas retrógrados, lunas llenas, cambios de estación y eclipses; en qué casa de tu carta caen"],["Biblioteca","Historias de los signos, cuentos del cielo y textos del Marifetname"],["Nueva lectura","Elige periodo, mirada y tema"],["Carta del día","Una sola carta para hoy"],["Tirar las cartas","Haz tu pregunta y elige tus cartas"],["Compartir","Envía la app o tu perfil"]],
 hosH:"Te damos la bienvenida",
 hosP:"Escribe tus datos de nacimiento una sola vez y la app empezará siempre con tu lectura del día. Todos los cálculos se hacen en este teléfono; tus datos no se envían a ninguna parte.",
 bugunTum:"Toda la lectura de hoy →"
},
/* ---- share cards (share.js) ---- */
share:{
 /* top and bottom line of the card; head is drawn letter-spaced in capitals */
 head:"✦  YEDI GÖK  ✦",
 foot:"Yedi Gök · el cielo desde siete miradas",
 /* compatibility percentage: «85 %» */
 yuzde:n=>`${n}\u00a0%`
},
/* ---- profiles (profiles.js) ---- */
prof:{
 /* period name of a quick-menu shortcut (key: period + offset) */
 kc:{gun0:"Hoy",gun1:"Mañana",hafta0:"Esta semana",ay0:"Este mes",yil0:"Este año",yil1:"El año que viene",dogum0:"Carta natal"},
 /* errors when importing a backup file */
 errJson:"No se pudo leer el archivo (no es JSON).",
 errBos:"No se encontró ningún perfil en este archivo."
}
}})();
if(typeof module!=="undefined")module.exports=UI_ES;
/* Yedi Gök — interface text inside the modules (V0.8.2), Spanish. Same keys as ui_mod_tr.js; see the notes there.
   Turkish suffix helpers are replaced by Spanish ones: dates «17 de diciembre», «jueves, 17 de diciembre», headings «Diciembre de 2027»;
   planet names get their article where Spanish needs it («el Sol», «la Luna», «día de Marte», «hora del Sol»);
   «y» becomes «e» before an /i/ sound («Ana e Isabel»). Reader addressed with «tú», gender-neutral sentences.
   Month and weekday names may arrive from lang_es in any case: they are lower-cased here and capitalised only at the start of a heading. */
var UIM_ES=(function(){
const low=s=>String(s==null?"":s).toLocaleLowerCase("es");
const mo=s=>low(s).replace(/^de /,""); /* lang_es MON lleva «de» («de diciembre»); aquí se quita */
const cap=s=>{s=String(s==null?"":s);return s.charAt(0).toLocaleUpperCase("es")+s.slice(1)};
/* «y» → «e» before a word that starts with the sound /i/ (i-, hi-, but not hie-/hia-) */
const yE=w=>/^h?[iíIÍ](?![aeouáéóúAEOU])/.test(String(w).replace(/^<[^>]*>/,""))?" e ":" y ";
const ve=(a,b)=>`${a}${yE(b)}${b}`;
const list=a=>a.length>1?a.slice(0,-1).join(", ")+yE(a[a.length-1])+a[a.length-1]:a.join("");
const pct=n=>`${n}\u00a0%`;
const gen=w=>w;          /* Spanish needs no suffix; sentences put «de» before the name themselves (see own, skyTitle) */
const dat=w=>w;          /* the caller writes «hasta el …» itself */
/* planet names (Spanish or Turkish key, with or without article) */
const bare=p=>String(p==null?"":p).replace(/^(?:de la|del|de|el|la)\s+/i,"");
const PFEM={"Luna":1,"Ay":1};
const PSUN={"Sol":1,"Güneş":1,"Nodo Norte":1,"Ascendente":1,"Medio Cielo":1};
const PES={"Güneş":"Sol","Ay":"Luna","Merkür":"Mercurio","Venüs":"Venus","Mars":"Marte","Jüpiter":"Júpiter","Satürn":"Saturno"};
const nm=p=>{const b=bare(p);return PES[b]||b};
/* «el Sol», «la Luna», «Marte» */
const art=p=>{const b=bare(p),n=nm(p);return PFEM[b]?`la ${n}`:PSUN[b]?`el ${n}`:n};
/* «del Sol», «de la Luna», «de Marte» */
const deP=p=>{const b=bare(p),n=nm(p);return PFEM[b]?`de la ${n}`:PSUN[b]?`del ${n}`:`de ${n}`};
/* Chinese animals: «del Caballo», «de la Rata» */
const AFEM=/^(rata|serpiente|cabra|oveja)$/i;
const deA=a=>AFEM.test(String(a))?`de la ${a}`:`del ${a}`;
/* natal point from LANG.PL[x] (expected np: «tu Sol natal») */
const NP=P=>{if(!P)return "";const s=String(P.np||(P.n?`tu ${P.n} natal`:"")).replace(/^(?:a|al|con)\s+/i,"");return s};
/* «a la 1:05», «a las 16:04» */
const aLas=t=>/^0?1[:.]/.test(String(t))?`a la ${t}`:`a las ${t}`;
const yrs=n=>n===1?"año":"años";
/* «de» + phrase with the «del» contraction: «del amor…», «de la identidad…» */
const deX=x=>("de "+String(x==null?"":x)).replace(/^de el\s/,"del ");
return {
LC:"es",Q:["«","»"],
dec:",",
pct,ve,list,gen,dat,
merhaba:ad=>`Hola, ${ad}`,   /* home screen title on the phone */
asp:{"kavuşum":"conjunción","altmışlık":"sextil","kare":"cuadratura","üçgen":"trígono","karşıt":"oposición"},
MON:["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"],
WD:["domingo","lunes","martes","miércoles","jueves","viernes","sábado"],          /* getDay() order */
WDS:["Lu","Ma","Mi","Ju","Vi","Sá","Do"],                                            /* calendar header, from Monday */
dayMon:(d,mon)=>`${d} de ${mo(mon)}`,              /* «15 de marzo» */
monYear:(mon,y)=>`${cap(mo(mon))} de ${y}`,        /* «Marzo de 2027» (stands alone as a heading) */

/* ================= TAROT (tarot.js) ================= */
tarot:{
 /* work and money words, filtered out of a card's keywords in love readings (match the words used in tarot_es.js) */
 ISW:/equipo|presupuest|ascenso|ascender|jef[ea]|cobro|cobrar|inversi|invertir|factura|lugar de trabajo|oficina|en el trabajo|de trabajo|compañer[oa]s? de trabajo|colega|carrera profesional|carrera|salario|sueldo|negocio|empresa|cliente/i,
 /* health question: if the user's question contains these, no yes/no answer is given */
 SAGQ:/\bsalud\b|enferm|\bdoctor(?:a|es|as)?\b|\bm[ée]dic[oa]s?\b|hospital(?!idad)|cl[íi]nica|embarazad|\bembarazos?\b|encinta|un beb[ée]|el beb[ée]|mi beb[ée]|dar a luz|\bparto\b|\boperaci[óo]n|cirug|tratamiento|diagn[óo]stic|an[áa]lisis de sangre|an[áa]lisis cl[íi]nic|resultados m[ée]dicos|medicament|medicina|pastilla|c[áa]ncer|tumor|\bcurar|\bcuraci[óo]n|\bsanar|recuperarme|me recuperar[ée]|se recuperar[áa]/i,
 /* positions of the time spreads; «Tema del mes» and «Tema del año» must also stand in TAROT.ROLE under the "theme" key */
 posDay:(wd,dm)=>`${cap(low(wd))}, ${dm}`,
 todayE:"La energía de hoy.",dayE:"La energía de este día.",
 monthTheme:"Tema del mes",monthThemeD:"La energía general de las próximas cuatro semanas.",
 week:(k,a,b)=>`Semana ${k} · ${a}–${b}`,weekE:"La energía de esta semana.",
 yearTheme:"Tema del año",yearThemeD:"La energía general de los próximos 12 meses.",
 monthE:"La energía de este mes.",
 /* reading */
 revTag:" (invertida)",
 rk:s=>`Tarot · ${s}`,
 cardAria:(i,p)=>`Carta ${i}: ${p}`,
 dayCard:(n,c)=>`${n?n+", t":"T"}u carta del día es ${c}`,
 theirView:(c,t)=>` ${c} cuenta cómo te ve esa persona: ${t}`,
 inShort:t=>` En resumen: ${t}`,
 /* card dictionary */
 elOf:e=>`Elemento: ${low(e)}`,
 major:"Arcanos Mayores",minor:"Arcanos Menores · ",
 up:"Al derecho",rev:"Invertida",byTopic:"Por temas",love:"Amor:",work:"Trabajo:",money:"Dinero:",
 yn:(a,b)=>`Sí / No: al derecho, ${a}; invertida, ${b}.`,
 /* your cards */
 SIGNS:["Aries","Tauro","Géminis","Cáncer","Leo","Virgo","Libra","Escorpio","Sagitario","Capricornio","Acuario","Piscis"],
 bcT:"Tu carta de nacimiento",bcW:l=>`Al sumar las cifras de tu fecha de nacimiento sale ${l.join(" → ")}. Es la energía principal que te acompaña toda la vida.`,
 bc2T:"Tu segunda carta de nacimiento",bc2W:"La carta que sale al reducir a una sola cifra el número de tu carta de nacimiento: el apoyo interior de tu energía principal.",
 sunT:s=>`Tu signo solar: ${s}`,sunW:"Lo que corresponde a tu signo en el tarot: la carta de tu esencia y de tu rumbo principal en la vida.",
 moonT:s=>`Tu signo lunar: ${s}`,moonW:"La carta de tus necesidades emocionales y de tu mundo interior.",
 ascT:s=>`Tu ascendente: ${s}`,ascW:"La carta de la energía que proyectas y de la primera impresión que das.",
 pyT:y=>`La carta del año ${y}`,pyW:n=>`Tu número de año personal es el ${n}: la lección y el tema principales de este año.`
},

/* ================= LA RUEDA DEL DÍA (gun.js) ================= */
gun:{
 /* joins the "good for / not good for" reasons; mixed: one positive, one negative (two reasons at most) */
 joinWhy:(a,mixed)=>mixed?a.join(", pero "):list(a),
 /* day heading: «Martes, 15 de diciembre» */
 gdate:(d,mon,wd)=>`${cap(low(wd))}, ${d} de ${mo(mon)}`,
 dayAria:(d,mon,ph,loc)=>`${d} de ${mo(mon)}: ${ph}, Luna ${loc}`,
 atTime:(n,t)=>`${n}, ${aLas(t)}.`,
 placePh:"p. ej. madrid",
 /* colour of the day: «Martes, día de Marte»; gen: GUN.GEN form (planet name, with or without «de») */
 wdOf:(wd,gen)=>`${cap(low(wd))}, día ${deP(gen)}`,
 /* current planetary hour: «hora de Venus (14:05–15:02)» */
 hourOf:(gen,a,b)=>`hora ${deP(gen)} (${a}–${b})`,
 /* angel numbers */
 DN:["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"],
 rep:n=>` Repetido ${n} veces, el mensaje se refuerza.`,
 sumDigit:(dn,t)=>`El ${dn} de la suma: ${t}`
},

/* ================= BIBLIOTECA (kutuphane.js) ================= */
kut:{
 END:/\s*¡?Buenas noches[.!…]?\s*$/,      /* the closing «Buenas noches» of a bedtime story (the reader puts it on its own line) */
 title:(n,t)=>`${n}: ${t}`,
 gezArt:"(?:(?:el|la|El|La)\\s)?",          /* optional article before a planet name in the daily reading («: el Sol», «: Venus») */
 gezEnd:"(?=[\\s'’.,:;)»—<])"
},

/* ================= ECLIPSES Y EVENTOS DEL CIELO (tutulma.js) ================= */
tut:{
 /* coverage, bare: «59 %» (the sentence adds «el» itself) */
 pcA:n=>pct(n),
 /* time: «a las 16:04» («a la 1:04») */
 tmL:(t,h,m)=>h===1?`a la ${t}`:`a las ${t}`,
 /* «martes, 15 de diciembre de 2026» (used inside sentences too, so the weekday stays lower case) */
 fdate:(d,mon,y,wd)=>`${low(wd)}, ${d} de ${mo(mon)} de ${y}`,
 dmy:(d,mon,y)=>`${d} de ${mo(mon)} de ${y}`,
 /* duration: «2 minutos 14 segundos» */
 dur:(m,s)=>m?`${m} ${m===1?"minuto":"minutos"}${s?` ${s} ${s===1?"segundo":"segundos"}`:""}`:`${s} ${s===1?"segundo":"segundos"}`,
 placePh:"p. ej. madrid",
 /* «Luna llena en Leo»: event name + LANG.LOC */
 nameIn:(n,loc)=>`${n} ${loc}`,
 /* «el martes a las 14:05» */
 wdTime:(wd,tm)=>`el ${low(wd)} ${tm}`,
 storyOf:n=>`${n}: su historia`
},

/* ================= INFORME (report.js) ================= */
rap:{
 /* --- Chart: five signatures --- */
 sigStel:(loc,n,h)=>`${n} planetas ${loc}${h?`, en la casa ${h}`:""}`,
 sigStelP:(names,center)=>`${cap(list(names.map(art)))} se reúnen en el mismo signo. Aquí está el centro de gravedad de tu vida: ${center}. Los temas de estos planetas se mezclan y se refuerzan entre sí.`,
 sigAng:p=>`${nm(p)} angular`,
 sigAngP:(p,cn,o,pk)=>`${cap(art(p))} está a ${o}° de tu ${cn[0]}. Los planetas cercanos a los ángulos son de lo más visible en una carta: en tu vida, el tema ${deX(pk)} sale a la luz una y otra vez, a través ${deX(cn[1])}.`,
 /* two planet meanings and the aspect meaning (RAPOR.AK / RAPOR.UY.AK) */
 pairS:(a,b,ak)=>`${a}, de un lado, y ${b}, del otro, ${ak}.`,
 /* --- Chart: cards --- */
 house:h=>`Casa ${h}`,
 nodesK:(a,b)=>`Nodos lunares · ${a} – ${b}`,
 nodesH:"La dirección de crecimiento en esta vida",
 /* --- Chart: section --- */
 wheelCap:"A la izquierda, el ascendente (AC); arriba, el MC. Las líneas coral marcan aspectos tensos; las lila, aspectos armónicos.",
 sigH:"Las cinco firmas de tu carta",
 calcH:"¿Cómo se calculó esta carta?",
 porph:"Dentro del círculo polar no se puede calcular Placidus, así que las casas se calcularon con Porphyry.",
 placidus:"Casas en el sistema Placidus.",
 thBody:"Cuerpo celeste",thSign:"Signo",thDeg:"Grado",thHouse:"Casa",
 charH:"Carácter: capa por capa",
 /* --- Years: events --- */
 /* tr: transiting planet (display name), P: LANG.PL[natal], type: aspect key, at: aspect display name */
 shortAsp:(tr,P,type,at)=>`${cap(art(tr))} ${type==="kavuşum"?"en conjunción con":type==="karşıt"?"en oposición a":`en ${at} con`} ${NP(P)}`,
 ingL:(p,h)=>`${cap(art(p))} entra en tu casa ${h}`,
 ingT:(p,h,first,dom,ht)=>`${cap(art(p))} ${first?`en tu casa ${h}`:`entra en tu casa ${h}`} (${dom}): ${ht}`,
 /* lasts from the start of the year; end: last day (none: until the end of the year) */
 fromYS:end=>`Desde el inicio del año${end?` hasta el ${end}`:""}`,
 /* eclipse; kind: "Güneş" or "Ay" (data key), et: eclipse type adjective (LANG.ETYPE), P: LANG.PL[natal] or null */
 eclL:(et,kind,P)=>`Eclipse ${low(et)} ${kind==="Güneş"?"de Sol":"de Luna"}${P?` sobre ${NP(P)}`:""}`,
 eclT:(et,kind,loc,h,dom,ecl,P,o)=>`Eclipse ${low(et)} ${kind==="Güneş"?"de Sol":"de Luna"} ${loc}, en tu casa ${h} (${dom}): ${ecl}.${P?` Cae a ${o}° de ${NP(P)}: su efecto es fuerte y se despliega en un plazo de 6 a 12 meses.`:""}`,
 retL:p=>`${nm(p)} retrógrado`,
 retT:(p,loc,h,dom,merc)=>`${nm(p)} está retrógrado ${loc}, en tu casa ${h}. En estos temas (${dom}) es tiempo de revisar, de retrasos y de volver a lo de antes.${merc?" Revisa dos veces los contratos.":""}`,
 dashaL:l=>`Comienza el periodo mayor védico ${deP(l)}`,
 dashaT:(l,y,t)=>`Comienza el periodo mayor védico ${deP(l)} (termina en ${y}): ${t}.`,
 subL:(a,b)=>`Comienza el periodo védico ${nm(a)}/${nm(b)}`,
 subT:(a,b,end,t)=>`Comienza el subperiodo védico ${nm(a)}/${nm(b)} (termina en ${end}): ${t}.`,
 ssL:ph=>`Sade Sati: fase de ${ph}`,
 ssEndL:"Termina la Sade Sati",
 ssEndT:"Saturno se aleja de tu signo lunar: termina la Sade Sati de siete años y medio, y la carga se aligera de forma notable.",
 /* cj: Chinese pillar (甲子), el: element, ani: animal, tg: Ten Gods name, tgt: its meaning */
 baziT:(cj,el,ani,tg,tgt)=>`BaZi: el año ${cj} (${ani} de ${el}) es para ti ${tg}. ${tgt}`,
 /* --- Years: heading tags --- */
 tagPY:n=>`Año personal ${n}`,
 tagTarot:n=>`Tarot: ${n}`,
 tagBazi:(cj,el,ani,own)=>`BaZi: ${cj} ${ani} de ${el}${own?", tu propio año":""}`,
 tagKig:p=>`Kigaku: ${p}`,
 tagVed:(a,b)=>`Védico: ${nm(a)}/${nm(b)}`,
 tagSS:ph=>`Sade Sati: ${ph}`,
 /* solar return paragraph (HTML); o.d arrives as day + month from reading.js fd */
 sunRet:o=>`<b>Revolución solar (${o.d} de ${o.y} – ${o.d} de ${o.y+1}):</b> el ascendente del año es ${o.sign} y cae en la casa ${o.hN} de tu carta natal; el tema del año: ${o.dN}. El Sol está en la casa ${o.sH}; el escenario del año: ${o.dS}. Júpiter te apoya desde la casa ${o.jH} (${o.dJ}) y Saturno pide esfuerzo en la casa ${o.tH} (${o.dT}).`,
 /* --- Years: section --- */
 genel:"General",
 yearsLead:"Tránsitos occidentales, eclipses, revolución solar, periodos védicos y Sade Sati, años del BaZi, las Nueve Estrellas Ki japonesas, numerología y tarot, todo a la vez. Se destacan los puntos en los que más de un sistema señala lo mismo.",
 lgP:"Favorable",lgM:"Mixto",lgC:"Exigente",
 noEvent:"Este año ningún gran evento del cielo toca este tema; todo sigue su curso habitual.",
 doH:"Qué hacer:",
 calH:"Marca en el calendario",
 /* --- Numbers --- */
 pinH:i=>`Ahora estás en el ${["primer","segundo","tercer","cuarto"][i]} pináculo de tu ciclo de vida`,
 pinLead:(n,t)=>`En la numerología pitagórica, la vida se divide en cuatro periodos llamados «pináculos». Tu pináculo actual es el ${n}: ${t}.`,
 ageFrom:a=>`Desde los ${a} ${yrs(a)}`,
 ageRng:(a,b)=>`De ${a} a ${b} años`,
 todayAge:n=>`Hoy · ${n} ${yrs(n)}`,
 thPin:"Pináculo",thYears:"Años",thNum:"Número",thChl:"Reto",thRead:"Lectura",
 yrAfter:y=>`Después de ${y}`,
 chl:t=>`Reto: ${t}.`,
 hereNow:"Ahora estás aquí.",
 pyH:"Años personales",
 pyNote:"Año personal = mes y día de nacimiento + las cifras de ese año. Cada año avanza un paso en un ciclo de nueve: el 1 es un año de comienzos; el 9, un año de cierre.",
 suT:a=>`Lo que más deseas por dentro: ${a}`,
 peT:(t,a)=>`Así te ven desde fuera: ${t}. ${cap(a)}`,
 maT:t=>`La suma de tu camino de vida y tu número de expresión; se hace más visible a partir de los 35–40 años. ${t}`,
 hpT:a=>`${a.length>1?"Los números que más se repiten":"El número que más se repite"} en tu nombre: pasión por ${list(a)}.`,
 klT:a=>`En tu nombre no hay letras con estos valores. Lo que esta vida te invita a aprender: ${a.join("; ")}.`,
 klNone:"Tu nombre tiene letras de todos los valores del 1 al 9: no hay lecciones kármicas.",
 coreH:"Números principales",
 /* Destiny Matrix */
 mxAria:"Matriz del Destino",
 mxH:(t,n,c)=>`${t}: tu centro es el ${n}, ${c}`,
 mxCap:"A la izquierda, el día; arriba, el mes; a la derecha, el año; abajo, la tarea kármica; en el medio, el centro.",
 /* --- Compatibility --- */
 /* «Sol de Ana»: RAPOR.UY.PPOS form + name */
 own:(n,p)=>`${p} de ${n}`,
 uyNote:(rel,b,v)=>`La puntuación total es una media ponderada según el tipo de relación (en una relación de ${rel}: sinastría occidental ${pct(b)}, védica ${pct(v)}).`,
 goodK:"Sus fortalezas",goodH:"Vínculos que fluyen",noGood:"No hay un vínculo fácil que destaque; la armonía se construye con esfuerzo.",
 hardK:"A tener en cuenta",hardH:"Vínculos que piden esfuerzo",noHard:"No hay ningún aspecto difícil que destaque.",
 synH:"Sinastría occidental",synLead:"Los aspectos entre los planetas de las dos cartas. Los siete vínculos más fuertes:",
 thBond:"Vínculo",thAsp:"Aspecto",
 elH:"Elementos:",
 vedH:t=>`Compatibilidad védica: ${t} / 36`,
 thKoota:"Koota",thPts:"Puntos",
 vedMoons:(a,nka,sa,b,nkb,sb)=>`${a}: Luna en la nakshatra ${nka}, ${sa} (védico). ${b}: Luna en la nakshatra ${nkb}, ${sb}.`,
 gunaScale:"En la tradición védica, 18 puntos o más se consideran aceptables, y 24 o más, buenos.",
 gunaNote:"El Ashtakoota (Guna Milan) se creó para la compatibilidad matrimonial; en la amistad y en el trabajo pesa menos. Los puntos de Yoni y Vashya se calculan con tablas simplificadas.",
 cinK:"BaZi chino",yrAnimals:"Animales del año:",
 spouseP:(a,b)=>`Palacios de la pareja (ramas del día: ${a}${yE(b)}${b}):`,
 dmP:(a,b)=>`Maestros del Día (${a}${yE(b)}${b}):`,
 kigK:"Nueve Estrellas Ki",
 numK:"Numerología",
 lpH:(a,b)=>`Caminos de vida ${a} y ${b}`,
 relNum:(n,t)=>`El número de la relación es el ${n}: ${t}`,
 relCardK:"La carta de la relación",
 relCardP:"La suma de las dos cartas de nacimiento.",
 /* --- The East --- */
 sys:{bati:"Occidental",vedik:"Védico",cin:"Chino",japon:"Japonés"},
 calmYear:"Año tranquilo",
 vedLab:(a,b,ss)=>`${nm(a)}/${nm(b)}${ss?`, Sade Sati: ${ss}`:""}`,
 cinLab:(ani,tg)=>`Año ${deA(ani)} · ${tg}`,
 palLab:p=>`Palacio: ${p}`,
 /* how many systems meet: goes into RAPOR.CONV.hard/good */
 nn:["","uno","dos","tres","cuatro"],
 dH:"Cuatro sistemas, año por año",
 dLead:"La astrología occidental, la astrología védica, el BaZi chino y las Nueve Estrellas Ki japonesas se calculan de forma independiente. Aquí ves dónde coinciden en los próximos siete años (los colores muestran la diferencia entre los años dentro de cada sistema):",
 /* BaZi */
 pil:{saat:"Hora",gun:"Día",ay:"Mes",yil:"Año"},
 pilYou:" · tú",
 dmName:"Maestro del Día",
 hidden:h=>`Ocultos: ${h}`,
 nextYrs:a=>` En los próximos años: ${list(a)}.`,
 baziH:(cj,yy,el)=>`BaZi: ${cj}, ${el} ${yy}`,
 elCap:"Equilibrio de los elementos, con los troncos ocultos incluidos (principal 1, medio 0,5, residual 0,3).",
 dmBold:(st,yy,el)=>`Tu Maestro del Día es ${st}, ${el} ${yy}.`,
 domBold:tg=>`Energía dominante: ${tg}.`,
 domP:t=>`El tema que más se repite en tu carta: ${t}.`,
 yearAni:(el,ani)=>`Tu signo chino es ${ani} de ${el}:`,
 noHour:"Como no se conoce la hora de nacimiento, falta el pilar de la hora.",
 usefulK:"Elemento útil",
 usefulP:(season,el,dir,col,alan,el2,alan2)=>`${season} Para el elemento ${low(el)}: dirección ${dir}, colores ${col}; sus ámbitos son ${alan}. Segundo apoyo, ${low(el2)}: ${alan2}.`,
 spouseK:(br,ani)=>`Palacio de la pareja · ${br} ${ani}`,
 spouseH:"Lo que buscas en una relación",
 spouseTx:(ani,tg,tgn)=>`El carácter inferior del pilar del día es el palacio de la pareja. El tuyo es ${ani}; el tronco principal que guarda es, para ti, ${tg}. En una relación buscas ${tgn}; junto a alguien que lleve esa energía te sientes en casa.`,
 starsK:"Estrellas especiales",starsH:"Flor del amor, noble benefactor, caballo viajero",
 luckH:"Pilares de suerte de diez años",
 luckP:m=>`La vida avanza por pilares de diez años que se derivan del momento de tu nacimiento. Los tuyos cambian cada diez años, hacia ${low(m)}.`,
 luckNow:"Ahora",luckNext:"El siguiente",
 luckCard:(tg,t)=>`El carácter celeste es, para ti, ${tg}: ${t}`,
 luckNeedSex:"Para ver los pilares de suerte de diez años, elige el sexo en el perfil (es opcional).",
 yyH:(a,b)=>`Año por año: ${a}–${b}`,
 thYear:"Año",thPillar:"Pilar",thForYou:"Para ti",
 /* Vedic */
 vedH2:(asc,nk)=>`Tu carta védica: ${asc?`ascendente ${asc}, `:""}Luna en la nakshatra ${nk}`,
 vedLead:"La astrología india se calcula según las estrellas reales; sus signos quedan unos 24° por detrás de los occidentales. Por eso tu carta védica puede verse distinta.",
 thNak:"Nakshatra",thHouseMoon:"Casa desde la Luna",
 nakB:(nk,pada)=>`Luna en el pada ${pada} de la nakshatra ${nk}:`,
 nakLord:l=>`Regente de la nakshatra: ${nm(l)}.`,
 dashaNowB:l=>`Ahora estás en el periodo mayor ${deP(l)}`,
 subNow:(l,t)=>`Subperiodo ${deP(l)}: ${t}.`,
 dashaH:"Periodos dasha",
 today:"Hoy",
 thSub:"Subperiodo",thDate:"Fecha",
 /* Sade Sati heading; ph: current phase (or null), y: year the next one starts */
 ssH:(inNow,ph,y)=>`Sade Sati: ${inNow?(ph?`ahora estás en la fase de ${ph}`:"ahora estás en ella"):`la próxima empieza en ${y}`}`,
 ssGen:"Es un tiempo de responsabilidad, de madurar y de soltar lo que sobra.",
 ssP:(x,runs)=>`La Sade Sati son los cerca de siete años y medio en que Saturno recorre el signo anterior a tu signo lunar, el propio signo y el siguiente; es el periodo más comentado de la astrología védica. ${x} En la mayoría de las lecturas, de esta etapa se sale con una estructura más firme.${runs?` Los periodos de Sade Sati de tu vida: ${runs}.`:""}`,
 /* Japanese */
 kigH:"La mirada de Japón: Nueve Estrellas Ki",
 kigLead:"El Kyusei Kigaku asocia el año y el mes de nacimiento con una de las nueve estrellas del cuadrado Lo Shu. Cada año, las estrellas pasan a otro palacio del cuadrado; el palacio en el que están marca el clima de ese año.",
 honB:(ks,kn)=>`Tu estrella principal es ${ks}, ${kn}:`,
 getB:(ks,kn)=>`Tu estrella del mes es ${ks}, ${kn}:`,
 getP:"tu carácter interior.",
 thPalace:"Palacio",thAir:"El clima del año",
 /* Tarot */
 tarH:n=>`Tu carta del tarot: ${n}`,
 tarP:l=>`Tu carta de nacimiento es ${l}. Sale de la suma de todas las cifras de tu fecha de nacimiento y te acompaña toda la vida.`,
 tarYH:"Las cartas de los años",
 tarYNote:"Carta del año = mes y día de nacimiento + ese año. Cambia en cada cumpleaños.",
 /* --- Report shell --- */
 noTime:"hora desconocida",
 uyTitle:(a,b,rel)=>`${ve(a,b)}: compatibilidad de ${low(rel)}`,
 skyTitle:n=>n?`El cielo de ${n}`:"Tu cielo",
 made:d=>`Preparado el ${d.toLocaleDateString("es-ES",{day:"numeric",month:"long",year:"numeric"})}`,
 tabsAria:"Apartados del informe",
 brand:"Yedi Gök · Siete cielos · sshankssl.github.io/gokyuzu"
}
}})();
if(typeof module!=="undefined")module.exports=UIM_ES;
