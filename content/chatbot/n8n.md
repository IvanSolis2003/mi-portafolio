# Experiencia de Iván con n8n y automatización

## En proyectos personales
- IAsocial: diseñó los flujos que generan carruseles con Gemini, los convierten en imágenes con Gotenberg y los preparan para publicar en Instagram, Facebook y TikTok (borrador). La web avisa a n8n por webhook cuando hay trabajo, en vez de consultar con un reloj.
- Probó los flujos de IAsocial en una instancia real de n8n contra servicios simulados con 36 casos borde: la primera versión pasó 29 y la segunda los 36.
- Chatbot de este portafolio: un flujo de conversación con agente de IA y un flujo de eventos (contacto, votos y limpieza de datos).
- SalónApp: usa n8n en la automatización de recordatorios.
- Infraestructura: administra su propia instancia de n8n en Oracle Cloud (plan Always Free) con Terraform, SQLite y Caddy, incluida su actualización de versión. Gotenberg corre aparte en Google Cloud Run.

## En su trabajo en Hazlo Ágil
- Ha participado en un bot de pedidos por WhatsApp para un mayorista, con validación contra su sistema ERP.
- Ha trabajado en un flujo de generación de artículos con IA, desde una planilla hasta el gestor de contenidos, con agentes que planifican, redactan, auditan y corrigen.
- Creó un manejador de errores para n8n que avisa en Discord, evita alertas repetidas y se asigna automáticamente a los flujos que no lo tienen.
- Ha automatizado la facturación electrónica chilena integrando WHMCS y Odoo mediante n8n, con control de duplicados y validación de RUT.
- Ha pasado flujos y credenciales de un ambiente de pruebas a producción, con respaldo en GitHub y revisión por pull request.

## Lo que domina de n8n
- Webhooks protegidos, validación con nodos de código, condicionales y manejo de errores.
- Agentes de IA con memoria y salida estructurada, usando Gemini.
- Subflujos, tareas programadas, reintentos y control de duplicados.
- Integraciones con APIs REST, PostgreSQL, Google Sheets, Discord, WhatsApp, redes sociales y gestores de contenido.
- Operación: instancia autoalojada, credenciales, versiones publicadas, disco y registros de ejecuciones.
