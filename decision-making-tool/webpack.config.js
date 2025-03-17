import { resolve as _resolve, dirname } from "path";
import { fileURLToPath } from "url";
import HtmlWebpackPlugin from "html-webpack-plugin";
import MiniCssExtractPlugin from "mini-css-extract-plugin";
import { CleanWebpackPlugin } from "clean-webpack-plugin";
import CopyWebpackPlugin from "copy-webpack-plugin";
import path from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export default {
  entry: "./src/index.ts", // Точка входа

  mode: "development", // Режим разработки
  devtool: "inline-source-map", // Сборка с отладочными сообщениями
  resolve: {
    extensions: [".ts", ".js"], // Поддержка TypeScript и JavaScript
    alias: {
      "@assets/*": _resolve(__dirname, "src/assets"), //assets путь
      "@controller": _resolve(__dirname, "src/app/controller"), // Алиас для папки src
      "@util": _resolve(__dirname, "src/app/util"), // Алиас для папки src
      "@router": _resolve(__dirname, "src/app/router"), // Алиас для папки src
      "@component": _resolve(__dirname, "src/app/view/component"), // Алиас для папки src
      "@view": _resolve(__dirname, "src/app/view"), // Алиас для папки view
    },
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
      // Обработка SVG
      // {
      //   test: /\.svg$/,
      //   use: [
      //     {
      //       loader: "file-loader",
      //       options: {
      //         name: "[name].[hash].[ext]",
      //         outputPath: "assets/svg",
      //       },
      //     },
      //   ],
      // },
    ],
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    publicPath: "/",
    filename: "[name].bundle.js",
  },
  plugins: [
    new CleanWebpackPlugin(), // Очистка папки dist перед сборкой
    new HtmlWebpackPlugin({
      template: "./src/index.html", // Шаблон HTML
    }),
    new MiniCssExtractPlugin({
      filename: "styles.css", // Имя выходного CSS-файла
    }),
    new CopyWebpackPlugin({
      patterns: [{ from: "src/assets/svg", to: "assets/svg" }],
    }),
  ],
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    compress: true,
    port: 3000,
    historyApiFallback: true,
  },
};
