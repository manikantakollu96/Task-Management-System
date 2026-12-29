# Build stage
FROM maven:3.9.9-eclipse-temurin-21 AS build

WORKDIR /app

COPY . .

RUN for attempt in 1 2 3 4 5; do \
      mvn clean package -DskipTests && exit 0; \
      if [ "$attempt" -lt 5 ]; then \
        delay=$((attempt * 10)); \
        echo "Maven build failed; retrying in ${delay}s (attempt $((attempt + 1))/5)..."; \
        sleep "$delay"; \
      fi; \
    done; \
    exit 1

# Run stage
FROM eclipse-temurin:21-jre

WORKDIR /app

COPY --from=build /app/target/*.jar app.jar

EXPOSE 8080

ENTRYPOINT ["sh", "-c", "java -Dserver.port=${PORT:-8080} -jar app.jar"]
