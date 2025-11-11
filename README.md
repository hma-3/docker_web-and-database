# Docker Web Service and Database

This project contains a Node.js web service and PostgreSQL database, organized using Docker Compose.

## Project Structure

- `app/` - Node.js web service (Express)
  - `config/` - database configuration
  - `db/` - database initialization
  - `routes/` - API routes
  - `server.js` - main application file
- `docker-compose.yml` - Docker Compose configuration
- `.env` - environment variables (create from `.env.dist`)
- `.env.dist` - example environment variables file

## Requirements

- Docker
- Docker Compose

## Running the Project

1. Clone the repository or navigate to the project directory

2. Create `.env` file from `.env.dist`:

```bash
cp .env.dist .env
```

3. Start the containers:

```bash
docker-compose up --build
```

4. Open your browser and navigate to:
   - http://localhost:3000 - main page
   - http://localhost:3000/users - list of users from the database

## Stopping the Project

```bash
docker-compose down
```

To also remove volumes (database data):

```bash
docker-compose down -v
```

## Implementation Features

✅ **Dockerfile** for web service with optimizations  
✅ **Official PostgreSQL image** for the database  
✅ **Shared Docker network** for container communication  
✅ **Environment variables** via `.env` file for configuration  
✅ **Volume** for database data persistence (pgdata)  
✅ **Healthcheck** for both web and database containers  
✅ **/users endpoint** returns a list of users from the database  
✅ **Automatic initialization** of tables and test data

## Viewing Container Logs

To view logs from all containers:

```bash
docker-compose logs
```

To view logs from a specific container:

```bash
docker-compose logs web
docker-compose logs db
```

To follow logs in real-time:

```bash
docker-compose logs -f
```

To view logs with timestamps:

```bash
docker-compose logs -t
```

## Technologies

- **Node.js** 18 (Alpine)
- **Express.js** - web framework
- **PostgreSQL** 15 (Alpine) - database
- **pg** - PostgreSQL client for Node.js
- **ES6 Modules** - modern JavaScript module system

## Database Structure

`users` table:

- `id` (SERIAL PRIMARY KEY)
- `name` (VARCHAR(100) NOT NULL)

Test users are automatically added on first run: Alice, Bob, Charlie.
