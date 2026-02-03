# Scraper del Índice CAC de CAMARCO

Scraper automatizado para obtener el **Índice CAC** (Costo de la Construcción) desde el [sitio oficial de CAMARCO](https://www.camarco.org.ar/) a través de su WP REST API.

## 🚀 Características

- **Clean Architecture**: Capas desacopladas (Dominio, Aplicación, Infraestructura).
- **Node.js 24 Nativo**: CERO dependencias externas de producción. Utiliza `fetch` nativo y `node:test`.
- **Extracción vía Regex**: Procesa el contenido HTML para obtener:
  - Índice de Construcción Total.
  - Índice de Materiales.
  - Índice de Mano de Obra.
  - **Porcentajes de Variación Mensual** (ej: 1.3%).
- **Notificaciones Nativas en MacOS**: Dispara notificaciones del sistema vía `osascript`.
- **Listo para Docker**: En contenedores o Linux, el sistema recurre a logs por consola.

## 🛠 Instalación

```bash
git clone https://github.com/tu-usuario/camarco-scrapper.git
cd camarco-scrapper
npm install
```

## 📖 Uso

### Ejecutar Localmente (macOS)
```bash
npm start
```

### Ejecutar Pruebas
```bash
npm test
```

### Ejecutar con Docker
```bash
docker build -t camarco-scrapper .
docker run --env IS_DOCKER=true camarco-scrapper
```

## 🏗 Arquitectura

- **Domain**: Lógica pura de negocio (parseo con Regex, formateo).
- **Application**: Orquestación de casos de uso.
- **Infrastructure**: Clientes de API, Adaptadores de Notificación y Factory para detección de entorno.

## ⚖ Licencia

Licencia ISC. ¡Siéntete libre de usarlo y contribuir!
