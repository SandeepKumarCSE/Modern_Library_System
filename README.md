# LibraTech - Modern Library Management System

Backend: Spring Boot 3 + JPA/Hibernate + Supabase Postgres
Frontend: React + Vite + Tailwind

## Run backend (Supabase Session Pooler)
export SPRING_DATASOURCE_URL="jdbc:postgresql://<pooler-host>:5432/postgres?sslmode=require"
export SPRING_DATASOURCE_USERNAME="<user>"
export SPRING_DATASOURCE_PASSWORD="<password>"
export SPRING_DATASOURCE_DRIVER="org.postgresql.Driver"
export SPRING_DATASOURCE_HIKARI_MAXIMUM_POOL_SIZE=2
mvn -q -DskipTests spring-boot:run

## Run frontend
cd frontend
npm i
npm run dev
