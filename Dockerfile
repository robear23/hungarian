FROM node:18-slim

WORKDIR /app

COPY package*.json ./

RUN npm install --production

COPY . .

# Ensure the system prompt and other assets are included
# (Already handled by COPY . .)

CMD ["npm", "start"]
