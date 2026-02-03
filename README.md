# CAMARCO Index CAC Scraper

Automated scrapper to fetch the **Índice CAC** (Costo de la Construcción) from the [Official CAMARCO website](https://www.camarco.org.ar/) via their WP REST API.

## 🚀 Features

- **Clean Architecture**: Decoupled layers (Domain, Application, Infrastructure).
- **Node.js 24 Native**: ZERO external production dependencies. Uses native `fetch` and `node:test`.
- **Regex Extraction**: Parses HTML content to obtain:
  - Total Construction Index (Coste de Construcción).
  - Materials Index (Materiales).
  - Labor Index (Mano de Obra).
  - **Monthly Variation Percentages** (e.g., 1.3%).
- **MacOS Native Notifications**: Triggers system notifications via `osascript`.
- **Docker Ready**: Fallback to console logging when running in containers or Linux.

## 🛠 Installation

```bash
git clone https://github.com/your-username/camarco-scrapper.git
cd camarco-scrapper
npm install
```

## 📖 Usage

### Running Locally (macOS)
```bash
npm start
```

### Running Tests
```bash
npm test
```

### Running with Docker
```bash
docker build -t camarco-scrapper .
docker run --env IS_DOCKER=true camarco-scrapper
```

## 🏗 Architecture

- **Domain**: Pure business logic (Regex parsing, formatting).
- **Application**: Orchestration of use cases.
- **Infrastructure**: API clients, Notification Adapters, and Factory for environment detection.

## ⚖ License

ISC License. Feel free to use and contribute!
