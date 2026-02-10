# 1. ベースとなるNodeイメージを指定
FROM node:20-slim

# 2. コンテナ内の作業ディレクトリを設定
WORKDIR /app

# 3. パッケージ定義ファイルをコピー
COPY package*.json ./

# 4. 依存関係をインストール
RUN npm install

# 5. プロジェクトの全ファイルをコピー
COPY . .

# 6. Viteのデフォルトポートを開放
EXPOSE 5173

# 7. 開発サーバーを起動（--host 0.0.0.0 が重要）
CMD ["npm", "run", "dev", "--", "--host"]