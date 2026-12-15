FROM mcr.microsoft.com/playwright:v1.65.1-noble
WORKDIR /app
COPY . .
RUN npm ci
CMD ["npx", "playwright", "test"]
