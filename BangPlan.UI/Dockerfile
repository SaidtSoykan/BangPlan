FROM node:20-alpine

WORKDIR /app

COPY package.json .

# Bağımlılıkları yükle
RUN npm install

COPY . .

# Vite development server (Host erişimi için --host şart)
CMD ["npm", "run", "dev", "--", "--host"]