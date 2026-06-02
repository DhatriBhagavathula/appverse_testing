FROM node:20

# Install Chrome
RUN apt-get update && \
    apt-get install -y wget gnupg unzip curl && \
    mkdir -p /etc/apt/keyrings && \
    curl -fsSL https://dl.google.com/linux/linux_signing_key.pub | gpg --dearmor -o /etc/apt/keyrings/google.gpg && \
    echo "deb [signed-by=/etc/apt/keyrings/google.gpg] http://dl.google.com/linux/chrome/deb/ stable main" > /etc/apt/sources.list.d/google.list && \
    apt-get update && \
    apt-get install -y google-chrome-stable && \
    apt-get clean

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

CMD ["npx", "wdio", "run", "wdio.conf.ts"]