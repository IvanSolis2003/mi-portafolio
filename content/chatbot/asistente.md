# Cómo está construido este asistente (el chatbot de este portafolio)
Las preguntas sobre la tecnología de este asistente son preguntas sobre el trabajo de Iván: él lo diseñó y construyó, y es una muestra de lo que hace con n8n e IA.

## Resumen
Iván lo construyó con Next.js 16, React 19, TypeScript y Tailwind CSS en la web, n8n como cerebro de la conversación, Google Gemini como modelo de IA y PostgreSQL en Neon para los registros. Lo desarrolló con apoyo de Claude Code.

## Recorrido de una pregunta
1. El widget del sitio envía la pregunta a una ruta propia de Next.js, desplegada en Vercel.
2. Esa ruta valida la entrada, revisa el origen, limita la cantidad de mensajes y reenvía a un webhook de n8n protegido.
3. En n8n, un flujo valida los datos y pide el perfil actualizado de Iván al propio sitio.
4. Un nodo AI Agent con Gemini (modelo gemini-3.5-flash-lite) redacta la respuesta, con memoria de los últimos mensajes de la sesión.
5. Un formato de salida estructurado obliga a devolver respuesta, proyectos, preguntas sugeridas y acción.
6. n8n responde a la web y guarda la conversación en PostgreSQL.
7. La web dibuja el texto, las tarjetas de proyectos y los botones de contacto o CV.

## Qué hace n8n aquí
- Flujo de conversación: webhook, validación con código, condicionales, petición HTTP, agente de IA con memoria, salida estructurada, respuesta al webhook, registro en Postgres y ruta de error.
- Flujo de eventos: recibe el formulario de contacto y los votos de las respuestas, los valida y los guarda, y una tarea programada diaria borra los datos antiguos (conversaciones a los 90 días, contactos a los 365).
- No guarda las ejecuciones correctas, para conservar menos datos.
- La instancia de n8n es propia (autoalojada) en Oracle Cloud, creada con Terraform y publicada con HTTPS mediante Caddy.

## Decisiones de diseño
- No usa base de datos vectorial: el perfil es pequeño y se entrega completo al modelo.
- El conocimiento se arma desde el código del portafolio y archivos de texto, así que al publicar cambios en el sitio el asistente se actualiza.
- La web nunca habla directo con n8n ni con Gemini: las claves quedan en el servidor.
- Protecciones: secreto en el webhook, límites de mensajes por visitante, validación en la web y en n8n, campo trampa contra bots en el formulario e instrucciones para no revelar su configuración.
- No está disponible en el Espacio Económico Europeo, Suiza ni Reino Unido, por las condiciones del plan gratuito de Gemini.
- La interfaz está en español e inglés y tiene pruebas automáticas.
