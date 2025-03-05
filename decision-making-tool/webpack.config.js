import { resolve as _resolve, join } from "path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";

export default {
  mode: "development", // Режим разработки
  devtool: "inline-source-map", // Сборка с отладочными сообщениями
  resolve: {
    extensions: [".ts", ".js"], // Поддержка TypeScript и JavaScript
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
          MiniCssExtractPlugin.loader, // Извлечение CSS в отдельные файлы
          "css-loader", // Загрузка CSS
          "sass-loader", // Компиляция SCSS в CSS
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


