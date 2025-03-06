import { resolve as _resolve, dirname } from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
  entry: "./src/index.ts", // Точка входа

  mode: "development", // Режим разработки
  devtool: "inline-source-map", // Сборка с отладочными сообщениями
  resolve: {
    extensions: [".ts", ".js"], // Поддержка TypeScript и JavaScript
    alias: {
      "@controller": _resolve(__dirname, "src/app/controller"), // Алиас для папки src
      "@component": _resolve(__dirname, "src/app/view/component"), // Алиас для папки src
      "@view": _resolve(__dirname, "src/app/view"), // Алиас для папки view
    },
  },
  output: {
    filename: "bundle.js",
    path: _resolve(__dirname, "dist"),
  },
  module: {
    rules: [
      // Обработка TypeScript
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/,
      },
      // Обработка SCSS/CSS
      {
        test: /\.(scss|css)$/,
        use: [
          MiniCssExtractPlugin.loader,
          {
            loader: "css-loader",
            options: {
              modules: {
                localIdentName: "[name]__[local]__[hash:base64:5]", // Настройка генерации имен классов
              },
            },
          },
          "sass-loader", // Загрузка CSS
        ],
      },
    ],
  },
  plugins: [
    new CleanWebpackPlugin(), // Очистка папки dist перед сборкой
    new HtmlWebpackPlugin({
      template: "./src/index.html", // Шаблон HTML
    }),
    new MiniCssExtractPlugin({
      filename: "styles.css", // Имя выходного CSS-файла
    }),
  ],
};
