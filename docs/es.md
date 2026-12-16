# Moonshot Kimi

Use los modelos Kimi de [Moonshot AI](https://www.moonshot.ai) como inteligencia artificial de su asistente Gladys. Es un servicio en la nube: necesita conexión a internet y una clave de API de Moonshot.

## Instalación

1. En Gladys, abra **Integraciones** y luego la tienda de integraciones externas.
2. Busque **Moonshot Kimi** y haga clic en **Instalar**.
3. Espere a que arranque el contenedor.

## Configuración

1. Cree una clave de API en la [plataforma de Moonshot](https://platform.moonshot.ai/console/api-keys).
2. En la pestaña **Configuración** de la integración, péguela en **Clave de API** y elija la plataforma que la emitió (internacional o China).
3. Si hace falta, cambie el **modelo principal** (chat y escenas), el **modelo rápido** (dirige cada mensaje a su intención), la temperatura y el tiempo máximo.
4. Guarde y seleccione **Moonshot Kimi** como proveedor de IA en los ajustes de inteligencia artificial de Gladys.

## Uso

Una vez seleccionada, todas las peticiones de IA de Gladys pasan por Kimi: el chat, el enrutador de intenciones, la acción de escena `ai.ask` y el resumen semanal. La integración no tiene dispositivos, disparadores, acciones de escena ni widgets: solo responde a Gladys.

## Privacidad

Moonshot ve cada mensaje del chat, el historial y los estados de dispositivos necesarios para responder. Gladys nunca recurre a otro proveedor si Kimi no está disponible: la respuesta nombra el problema.

## Ayuda

¿Una pregunta o un problema? Pregunte en el [foro de la comunidad Gladys](https://community.gladysassistant.com) o abra una incidencia en el [repositorio de GitHub](https://github.com/gboulvin/gladys-moonshot-kimi/issues).
