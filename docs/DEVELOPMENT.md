# Development Guide

## Prerequisites

### Required Software
- **Node.js 20+** (LTS recommended)
- **npm 10+** (comes with Node.js)
- **Java 17** (OpenJDK or Oracle JDK)
- **Maven 3.9+** (or use wrapper `./mvnw`)
- **Docker & Docker Compose** (for databases and services)
- **Angular CLI 17**: `npm install -g @angular/cli@17`
- **Ionic CLI 7**: `npm install -g @ionic/cli@7`

### IDE Recommendations
- **IntelliJ IDEA** (Ultimate) - Best for Spring Boot
- **VS Code** - Best for Angular/Ionic
  - Extensions: Angular Essentials, ESLint, Prettier, Docker

---

## Getting Started

### 1. Clone and Setup

```bash
# Navigate to project root
cd pfe

# Install all frontend dependencies
npm run install:all
```

### 2. Start Infrastructure

```bash
# Start databases and supporting services
cd infrastructure/docker
docker-compose up -d mysql redis

# Verify services are healthy
docker-compose ps
docker-compose logs mysql
```

### 3. Start Backend Services

```bash
# Terminal 1 - Backend Core
cd services/backend-core
./mvnw spring-boot:run

# Terminal 2 - Photo Service
cd services/photo-service
./mvnw spring-boot:run
```

### 4. Start Frontend Applications

```bash
# Terminal 3 - Main Web App
cd apps/frontend-web
npm start

# Terminal 4 - Mobile App (Web Preview)
cd apps/mobile-v3
ionic serve
```

---

## Project Structure Deep Dive

### Backend Core (`services/backend-core`)

```
src/main/java/com/pfe/isante/
├── config/           # Security, Swagger, Web configs
├── controller/       # REST Controllers
├── dto/              # Data Transfer Objects
├── entity/           # JPA Entities
├── exception/        # Custom exceptions & handlers
├── repository/       # Spring Data Repositories
├── security/         # JWT, UserDetails, Filters
├── service/          # Business logic
└── util/             # Helpers, constants
```

#### Key Configuration Files
- `application.yml` - Main config
- `application-dev.yml` - Development overrides
- `application-prod.yml` - Production overrides
- `application-docker.yml` - Docker environment

#### Running Tests
```bash
./mvnw test                    # Unit tests
./mvnw verify                  # Integration tests
./mvnw jacoco:report           # Coverage report
```

### Photo Service (`services/photo-service`)

```
src/main/java/com/pfe/photoservice/
├── controller/       # Photo upload/download endpoints
├── entity/           # PhotoMetadata entity
├── repository/       # Spring Data JPA
├── service/          # File storage, processing
└── config/           # Multipart, storage config
```

### Frontend Web (`apps/frontend-web`)

```
src/app/
├── core/             # Auth, HTTP interceptors, guards
├── shared/           # Shared components, pipes, directives
├── features/         # Feature modules
│   ├── appointments/
│   ├── patients/
│   ├── doctors/
│   └── dashboard/
├── layout/           # Header, sidebar, footer
└── pages/            # Page components
```

### Mobile v3 (`apps/mobile-v3`)

```
src/app/
├── tabs/             # Tab-based navigation
├── pages/            # Page components
├── services/         # API, storage, auth services
└── components/       # Reusable UI components

android/              # Capacitor Android project
capacitor.config.ts   # Capacitor configuration
```

---

## Development Workflows

### Backend Development

#### Hot Reload (Spring Boot DevTools)
```bash
# Already enabled in dev profile
# Changes to Java classes auto-restart
# Changes to static resources auto-refresh
```

#### Debug Mode
```bash
# IntelliJ: Create Spring Boot run configuration with debug
# VS Code: Use "Java: Debug" extension

# Or run with JVM debug args:
./mvnw spring-boot:run -Dspring-boot.run.jvmArguments="-agentlib:jdwp=transport=dt_socket,server=y,suspend=n,address=*:5005"
```

#### Database Migrations
```bash
# Hibernate auto-ddl (dev only)
# For production, use Flyway/Liquibase:
./mvnw flyway:migrate
```

### Frontend Development

#### Code Generation
```bash
# Generate component
ng generate component features/appointments/components/appointment-card

# Generate service
ng generate service features/appointments/services/appointment

# Generate module
ng generate module features/appointments --routing
```

#### State Management
- Use **NgRx** for complex state (if added)
- Use **Signals** (Angular 17+) for local component state
- Services with `BehaviorSubject` for shared state

#### API Integration
```typescript
// Environment-based API URLs
// src/environments/environment.ts
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080/api',
  photoApiUrl: 'http://localhost:8081/api/photos'
};
```

### Mobile Development

#### Live Reload on Device
```bash
# Start dev server
ionic serve --external

# Find your IP
# On Mac/Linux: ifconfig | grep inet
# On Windows: ipconfig

# Access from device: http://YOUR_IP:8100
```

#### Capacitor Sync
```bash
# After web changes, sync to native
ionic cap sync android
ionic cap sync ios

# Open native IDE
ionic cap open android
ionic cap open ios
```

#### Android Debugging
```bash
# USB debugging enabled on device
# Connect device
adb devices

# Run on device
ionic cap run android -l --external
```

---

## Testing

### Backend Testing
```bash
# Unit tests
./mvnw test

# Integration tests (requires Testcontainers)
./mvnw verify -DskipITs=false

# Specific test class
./mvnw test -Dtest=AppointmentServiceTest

# With coverage
./mvnw jacoco:prepare-agent test jacoco:report
```

### Frontend Testing
```bash
# Unit tests (Karma/Jasmine)
npm test

# E2E tests (Cypress - if configured)
npm run e2e

# Watch mode
npm run test:watch
```

### Mobile Testing
```bash
# Unit tests
npm test

# E2E on device
ionic cap run android --livereload
```

---

## Code Quality

### Linting & Formatting
```bash
# Backend (Checkstyle)
./mvnw checkstyle:check
./mvnw checkstyle:format

# Frontend
npm run lint
npm run format
```

### Git Hooks (Husky - if configured)
```bash
# Install hooks
npm run prepare

# Pre-commit runs:
# - lint-staged (format staged files)
# - type checking
# - unit tests (fast)
```

---

## Common Issues & Solutions

### Port Conflicts
```bash
# Check what's using ports
lsof -i :8080
lsof -i :4200
lsof -i :8100

# Kill process
kill -9 <PID>
```

### Database Connection Issues
```bash
# Check MySQL logs
docker-compose logs mysql

# Connect to MySQL
docker-compose exec mysql mysql -u isante_user -p

# Reset database
docker-compose down -v
docker-compose up -d mysql
```

### Node Modules Issues
```bash
# Clean install
rm -rf node_modules package-lock.json
npm install

# Or use npm ci for CI environments
npm ci
```

### Maven Wrapper Issues
```bash
# Fix permissions
chmod +x mvnw

# Re-download wrapper
./mvnw -N io.takari:maven:wrapper -Dmaven=3.9.5
```

---

## Useful Commands Reference

### Docker
```bash
# View all containers
docker ps -a

# Exec into container
docker-compose exec backend-core bash
docker-compose exec mysql bash

# View logs
docker-compose logs -f backend-core

# Restart service
docker-compose restart backend-core

# Rebuild and restart
docker-compose up -d --build backend-core
```

### Database
```bash
# Backup
docker-compose exec mysql mysqldump -u root -p isante_db > backup.sql

# Restore
docker-compose exec -T mysql mysql -u root -p isante_db < backup.sql
```

### Maven
```bash
# Skip tests
./mvnw clean install -DskipTests

# Offline mode
./mvnw -o compile

# Dependency tree
./mvnw dependency:tree

# Check for updates
./mvnw versions:display-dependency-updates
```

---

## Environment-Specific Configs

### Development (Local)
- `application-dev.yml`
- `environment.ts`
- Hot reload enabled
- H2 console disabled (using MySQL)
- Swagger UI enabled

### Docker Development
- `application-docker.yml`
- Docker Compose networking
- Externalized config via env vars

### Production
- `application-prod.yml`
- External config (ConfigMap/Secrets)
- HTTPS enforced
- Actuator endpoints secured
- Logging to stdout/JSON

---

## Contributing

1. Create feature branch from `develop`
2. Write code with tests
3. Run quality checks: `npm run lint:all && npm run test:all`
4. Create PR with description
5. Code review required
6. Squash merge to `develop`

---

## Resources

- [Spring Boot Reference](https://docs.spring.io/spring-boot/docs/current/reference/html/)
- [Angular Documentation](https://angular.io/docs)
- [Ionic Framework Docs](https://ionicframework.com/docs)
- [Capacitor Docs](https://capacitorjs.com/docs)
- [Docker Compose Reference](https://docs.docker.com/compose/)