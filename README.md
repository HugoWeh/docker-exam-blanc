# Application Express.js (/ et /user)

Application Node.js avec Express, PostgreSQL et Docker.

## Installation

### 1. Créer le fichier .env

Créez un fichier `.env` à la racine du projet avec les variables suivantes :

```env
POSTGRES_USER=postgres
POSTGRES_PASSWORD=password
POSTGRES_DB=myapp
```

### 2. Démarrer l'application

Avec Docker Compose (recommandé) :
```bash
docker-compose up -d
```

Ou avec Docker uniquement :
```bash
docker build -t node-app .
docker run -p 3000:3000 node-app
```

## Endpoints disponibles

- `GET /` - Page d'accueil (index.html)
- `GET /user` - Retourne les informations utilisateur en JSON

## Accès aux services

- **Application** : http://localhost:3000
- **PostgreSQL** : localhost:5432
  - User: postgres
  - Password: password
  - Database: myapp

## Arrêter l'application

```bash
docker-compose down
```

Pour supprimer également les volumes :
```bash
docker-compose down -v
```