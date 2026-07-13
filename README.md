# i-Sante Platform

A comprehensive healthcare platform consisting of multiple frontend applications, backend services, and supporting infrastructure.

## 🏗️ Architecture Overview

```
pfe/
├── apps/                          # Frontend Applications
│   ├── frontend-web/              # Main Angular Web Application (i-santeFront)
│   ├── frontend-web-legacy/       # Legacy Angular Web Application (I-sante)
│   ├── mobile-v3/                 # Ionic/Angular Mobile App v3 (i-santev-3)
│   └── mobile-v2/                 # Ionic/Angular Mobile App v2 (i-sante-2)
├── services/                      # Backend Services
│   ├── backend-core/              # Core Backend API (IsanteBackCrud - Spring Boot)
│   └── photo-service/             # Photo/Asset Management Service (servicePhoto - Spring Boot)
├── infrastructure/                # Infrastructure & DevOps
│   ├── docker/                    # Docker Compose & Configurations
│   └── kubernetes/                # Kubernetes Manifests (future)
├── shared/                        # Shared Libraries (future)
└── docs/                          # Documentation
```

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Node.js 20+ (for local frontend development)
- Java 17+ (for local backend development)
- Maven 3.9+ (for local backend development)

### Using Docker Compose (Recommended)

```bash
# Navigate to infrastructure directory
cd infrastructure/docker

# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Service URLs (Local Development)
| Service | URL | Description |
|---------|-----|-------------|
| Frontend Web | http://localhost:4200 | Main Angular App |
| Backend API | http://localhost:8080 | Core REST API |
| Photo Service | http://localhost:8081 | Asset Management API |
| Swagger UI | http://localhost:8080/swagger-ui.html | API Documentation |
| MySQL | localhost:3306 | Database |
| Redis | localhost:6379 | Cache/Session |

## 📱 Applications

### Frontend Web (apps/frontend-web)
- **Framework**: Angular 17 + PrimeNG
- **Port**: 4200 (dev), 80 (docker)
- **Features**: Appointment scheduling, Calendar, Charts, QR Codes, AI Integration

```bash
cd apps/frontend-web
npm install
npm start
```

### Frontend Web Legacy (apps/frontend-web-legacy)
- **Framework**: Angular 17 + PrimeNG
- **Port**: 4201 (dev)
- **Status**: Legacy - Reference only

### Mobile App v3 (apps/mobile-v3)
- **Framework**: Ionic 7 + Angular 17 + Capacitor
- **Platform**: Android/iOS
- **Features**: Native mobile capabilities, Camera, Haptics

```bash
cd apps/mobile-v3
npm install
ionic serve        # Web preview
ionic cap run android  # Android device
```

### Mobile App v2 (apps/mobile-v2)
- **Framework**: Ionic 7 + Angular 17 + Capacitor
- **Status**: Previous mobile version

## 🔧 Backend Services

### Backend Core (services/backend-core)
- **Framework**: Spring Boot 3.2.4 + Java 17
- **Port**: 8080
- **Database**: MySQL (isante_db)
- **Features**: 
  - Spring Security + JWT
  - Spring Data JPA
  - OpenAPI/Swagger
  - Email Service
  - Validation

```bash
cd services/backend-core
./mvnw spring-boot:run
```

### Photo Service (services/photo-service)
- **Framework**: Spring Boot 3.2.4 + Java 17
- **Port**: 8081
- **Database**: MySQL (photos_db)
- **Features**: File upload, Image processing, Metadata storage

```bash
cd services/photo-service
./mvnw spring-boot:run
```

## 🐳 Infrastructure

### Docker Services
```yaml
# infrastructure/docker/docker-compose.yml
services:
  mysql:        # MySQL 8.0 Database
  redis:        # Redis 7 Cache
  backend-core: # Spring Boot API :8080
  photo-service: # Spring Boot API :8081
  frontend-web: # Angular :80
  nginx:        # Reverse Proxy :80/:443 (profile: proxy)
```

### Environment Variables
Create `.env` file in `infrastructure/docker/`:
```env
MYSQL_ROOT_PASSWORD=rootpassword
MYSQL_DATABASE=isante_db
MYSQL_USER=isante_user
MYSQL_PASSWORD=isante_password

PHOTOS_DB=photos_db
PHOTOS_USER=photos_user
PHOTOS_PASSWORD=photos_password

JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRATION=86400000

SPRING_PROFILES_ACTIVE=docker
```

## 📚 API Documentation

### Backend Core API
- **Base URL**: `http://localhost:8080/api`
- **Swagger UI**: `http://localhost:8080/swagger-ui.html`
- **OpenAPI Spec**: `http://localhost:8080/api-docs`

### Photo Service API
- **Base URL**: `http://localhost:8081/api/photos`
- **Swagger UI**: `http://localhost:8081/swagger-ui.html`

## 🛠️ Development Workflow

### Backend Development
```bash
# Build all backend services
cd services/backend-core && ./mvnw clean package
cd services/photo-service && ./mvnw clean package

# Run tests
./mvnw test

# Check style
./mvnw checkstyle:check
```

### Frontend Development
```bash
# Install dependencies
cd apps/frontend-web && npm install

# Run development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Lint
npm run lint
```

### Mobile Development
```bash
cd apps/mobile-v3
npm install
ionic serve              # Browser preview
ionic cap sync           # Sync with native
ionic cap run android    # Run on Android
ionic cap run ios        # Run on iOS
```

## 📦 Building Docker Images

```bash
# Build all images
cd infrastructure/docker
docker-compose build

# Build specific service
docker-compose build backend-core
docker-compose build frontend-web
```

## 🔐 Security

- JWT-based authentication
- Spring Security configuration
- CORS configured per environment
- Password encryption (BCrypt)
- HTTPS in production (via nginx)

## 📊 Monitoring & Health

- **Actuator Endpoints**: `/actuator/health`, `/actuator/info`, `/actuator/metrics`
- **Health Checks**: Configured in docker-compose
- **Logs**: Structured JSON logging (production)

## 🚢 Deployment

### Production Checklist
- [ ] Update JWT secrets
- [ ] Configure production database
- [ ] Enable HTTPS/TLS
- [ ] Set up monitoring (Prometheus/Grafana)
- [ ] Configure log aggregation
- [ ] Set up CI/CD pipeline
- [ ] Database migrations strategy
- [ ] Backup strategy

### Kubernetes (Future)
Manifests will be in `infrastructure/kubernetes/`

## 📁 Project Conventions

### Git Branching
- `main` - Production ready
- `develop` - Integration branch
- `feature/*` - Feature branches
- `hotfix/*` - Production hotfixes

### Commit Messages
```
feat: add new appointment scheduling
fix: resolve JWT token expiration bug
docs: update API documentation
refactor: simplify photo upload service
test: add integration tests for auth
```

### Code Style
- **Java**: Google Java Format / Checkstyle
- **TypeScript/Angular**: ESLint + Prettier
- **SQL**: Lowercase keywords, snake_case tables/columns

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see [LICENSE](LICENSE) file.

## 👥 Team

- **Backend**: Spring Boot Microservices
- **Frontend**: Angular + Ionic Applications
- **DevOps**: Docker, CI/CD, Kubernetes

## 📞 Support

For questions or issues, please open a GitHub issue or contact the development team.