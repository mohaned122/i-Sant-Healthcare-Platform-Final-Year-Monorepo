# i-Santé Platform - Architecture Document

## System Overview

The i-Santé platform is a healthcare management system composed of multiple frontend applications and backend microservices.

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENTS                                   │
├─────────────────┬─────────────────┬─────────────────┬───────────┤
│   Web App       │  Web Legacy     │  Mobile v3      │ Mobile v2 │
│  (Angular 17)   │  (Angular 17)   │  (Ionic 7)      │  (Ionic)  │
└────────┬────────┴────────┬────────┴────────┬────────┴─────┬────┘
         │                 │                 │              │
         └─────────────────┼─────────────────┼──────────────┘
                           │                 │
                    ┌──────▼──────┐  ┌──────▼──────┐
                    │   API GW    │  │  Direct     │
                    │  (Future)   │  │  Access     │
                    └──────┬──────┘  └──────┬──────┘
                           │                 │
         ┌─────────────────┼─────────────────┼─────────────────┐
         │                 │                 │                 │
    ┌────▼────┐      ┌─────▼─────┐    ┌─────▼─────┐    ┌──────▼────┐
    │  Backend │      │  Photo    │    │  MySQL    │    │  Redis    │
    │  Core    │      │  Service  │    │  (Primary)│    │  (Cache)  │
    │(Spring)  │      │ (Spring)  │    │           │    │           │
    └─────────┘      └───────────┘    └───────────┘    └───────────┘
```

## Technology Stack

### Frontend Applications

| Application | Framework | Version | UI Library | Target |
|-------------|-----------|---------|------------|--------|
| Frontend Web | Angular | 17.x | PrimeNG 17 | Desktop/Web |
| Frontend Web Legacy | Angular | 17.x | PrimeNG 17 | Desktop/Web (Legacy) |
| Mobile v3 | Ionic + Angular | 7.x / 17.x | Ionic Framework | Android/iOS |
| Mobile v2 | Ionic + Angular | 7.x / 17.x | Ionic Framework | Android/iOS (Legacy) |

### Backend Services

| Service | Framework | Language | Database | Port |
|---------|-----------|----------|----------|------|
| Backend Core | Spring Boot | Java 17 | MySQL | 8080 |
| Photo Service | Spring Boot | Java 17 | MySQL | 8081 |

### Infrastructure

| Component | Technology | Version |
|-----------|------------|---------|
| Database | MySQL | 8.0 |
| Cache | Redis | 7.x (Optional) |
| Containerization | Docker | 24.x |
| Orchestration | Docker Compose | 2.x |
| API Documentation | SpringDoc OpenAPI | 2.1.0 |

## Service Communication

### Backend Core (Port 8080)
- **Purpose**: Main business logic for i-Santé platform
- **API Style**: RESTful with OpenAPI/Swagger documentation
- **Authentication**: JWT-based (Spring Security)
- **Endpoints**:
  - `/api/auth/**` - Authentication
  - `/api/patients/**` - Patient management
  - `/api/appointments/**` - Appointment scheduling
  - `/api/medical/**` - Medical records
  - `/api/users/**` - User management

### Photo Service (Port 8081)
- **Purpose**: Image/photo storage and retrieval
- **API Style**: RESTful
- **Endpoints**:
  - `/api/photos/**` - Photo CRUD operations
  - `/api/photos/upload` - Upload images
  - `/api/photos/{id}` - Retrieve image

## Data Flow

### Appointment Booking Flow
```
1. User (Web/Mobile) → POST /api/appointments
2. Backend Core validates & persists
3. Backend Core → Notification Service (email/SMS)
4. Response → Client
```

### Photo Upload Flow
```
1. User (Web/Mobile) → POST /api/photos/upload (multipart)
2. Photo Service stores file (local/S3)
3. Photo Service saves metadata to MySQL
4. Response with photo ID → Client
5. Client references photo ID in other entities
```

## Security Architecture

### Authentication
- JWT tokens issued by Backend Core
- Token validation on each request
- Role-based access control (RBAC)

### Roles
- `ROLE_ADMIN` - Full system access
- `ROLE_DOCTOR` - Patient management, appointments, medical records
- `ROLE_PATIENT` - Own appointments, profile, medical history
- `ROLE_SECRETARY` - Appointment scheduling, patient registration

### CORS Configuration
- Allowed origins: `http://localhost:4200`, `http://localhost:8100`
- Allowed methods: GET, POST, PUT, DELETE, OPTIONS
- Allowed headers: Authorization, Content-Type

## Database Design

### Backend Core Schema (MySQL)
```
Key Tables:
- users (id, email, password, role, enabled)
- patients (id, user_id, first_name, last_name, dob, phone, address)
- doctors (id, user_id, specialty, license_number, schedule)
- appointments (id, patient_id, doctor_id, date_time, status, notes)
- medical_records (id, patient_id, doctor_id, diagnosis, prescription, date)
- specialties (id, name, description)
```

### Photo Service Schema (MySQL)
```
Key Tables:
- photos (id, filename, content_type, size, storage_path, uploaded_by, created_at)
```

## Deployment Architecture

### Development
```
Local Machine
├── Docker Compose (MySQL, Redis)
├── Backend Core (Spring Boot DevTools)
├── Photo Service (Spring Boot DevTools)
├── Frontend Web (ng serve)
└── Mobile (ionic serve)
```

### Production (Future)
```
Kubernetes Cluster
├── Ingress Controller (NGINX)
├── API Gateway (Spring Cloud Gateway)
├── Backend Core (Deployment, HPA)
├── Photo Service (Deployment, HPA)
├── Frontend Web (Deployment, CDN)
├── MySQL (StatefulSet / Cloud SQL)
├── Redis (StatefulSet / Cloud Redis)
└── Monitoring (Prometheus, Grafana)
```

## Scalability Considerations

1. **Stateless Services**: Both backend services are stateless, enabling horizontal scaling
2. **Database**: Read replicas for MySQL, connection pooling (HikariCP)
3. **Caching**: Redis for session storage and frequent queries
4. **File Storage**: Photo service should use S3-compatible storage in production
5. **API Gateway**: Future addition for rate limiting, auth centralization

## Monitoring & Observability

### Logging
- Structured JSON logging (Spring Boot + Logback)
- Correlation IDs for request tracing

### Metrics (Future)
- Micrometer + Prometheus
- Custom business metrics

### Health Checks
- Spring Boot Actuator endpoints
- `/actuator/health`, `/actuator/info`

## Future Improvements

1. **API Gateway** - Centralized routing, auth, rate limiting
2. **Event-Driven Architecture** - Kafka/RabbitMQ for async processing
3. **Service Mesh** - Istio for mTLS, traffic management
4. **CI/CD Pipeline** - GitHub Actions / GitLab CI
5. **Automated Testing** - Integration, contract, E2E tests
6. **Multi-tenancy** - Support multiple healthcare organizations