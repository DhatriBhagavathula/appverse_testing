FROM node:18

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy project files
COPY . .

# Default command
CMD ["npx", "wdio", "run", "wdio.conf.ts"]