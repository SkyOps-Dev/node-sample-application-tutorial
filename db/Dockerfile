FROM mysql:8.0

# Copy env file as source of configuration
COPY .env /env.mysql

# Make sure MySQL uses env file (optional)
ENV MYSQL_ROOT_PASSWORD=12345678
ENV MYSQL_DATABASE=demo

EXPOSE 3306
