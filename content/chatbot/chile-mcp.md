# chile-mcp, el servicio de datos de Chile de Iván

## Qué es
- Servicio en Rust que entrega a agentes de IA y flujos de n8n datos y cálculos de Chile: validación de RUT, indicadores económicos, conversión de montos, feriados, días hábiles y comunas.
- Es un solo binario con nueve herramientas, disponibles por MCP para agentes y por REST (con OpenAPI) para flujos. El acceso por HTTP exige token.
- Código público en GitHub: IvanSolis2003/chile-mcp. Versión 0.2.0 publicada con binarios para x86_64 y ARM64 y 97 pruebas automatizadas.

## Cómo se usa en este portafolio
- Los indicadores de la franja superior (UF, dólar, euro, UTM e IPC) se obtienen con él: la web consulta un webhook de n8n, n8n consulta chile-mcp y la respuesta se guarda una hora en Vercel.
- La web nunca conoce el token del servicio, solo el webhook.

## Decisiones y límites
- Los indicadores vienen de la API del Banco Central, con caché en memoria y respaldo en SQLite. Si la fuente cae, entrega el último valor guardado con aviso y fecha.
- Los feriados y las comunas van incluidos en el repositorio como datos propios.
- Cada respuesta correcta incluye un identificador de consulta y sus limitaciones.
- Los registros enmascaran el RUT. No incluye búsqueda de personas por RUT ni de dueños por patente, por privacidad.
- Iván lo desarrolló con Claude Code como proyecto para aprender Rust, y se encargó del producto, las fuentes, la arquitectura, la revisión, el despliegue y la integración con n8n.
- En la medición de la versión 0.1.0, sobre un servidor gratuito de 1 GB, la mediana desde la caché fue de 0,6 ms como mínimo y el percentil 95 de 2,8 ms como máximo, con 5,6 MB de memoria en reposo.
