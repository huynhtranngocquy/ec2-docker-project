# Dockerfile
FROM node:20-alpine

# Tạo thư mục làm việc
WORKDIR /app

# Copy file package trước để tận dụng cache layer
COPY package*.json ./

# Cài dependencies
RUN npm install

# Copy toàn bộ source
COPY . .

# Expose port backend
EXPOSE 8000

# Chạy app
CMD ["node", "main.js"]