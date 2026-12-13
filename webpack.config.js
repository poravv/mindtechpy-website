const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = (env, argv) => {
  const isProduction = argv.mode === 'production';

  return {
    // webpack >=5.110 minifica el HTML por su cuenta y quita comillas de atributos;
    // el HTML ya lo minifica HtmlWebpackPlugin
    experiments: { html: false },
    entry: {
      index: './src/pages/index.js',
      'web-express': './src/pages/web-express.js',
      'staff-augmentation': './src/pages/staff-augmentation.js',
      gifthub: './src/pages/gifthub.js',
      legal: './src/pages/legal.js',
    },
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProduction ? 'js/[name].[contenthash:8].bundle.js' : 'js/[name].bundle.js',
      publicPath: '/',
      clean: true,
      assetModuleFilename: 'images/[name][ext]'
    },
    devtool: isProduction ? 'source-map' : 'eval-source-map',
    module: {
      rules: [
        {
          test: /\.(css|scss)$/,
          use: [
            {
              loader: MiniCssExtractPlugin.loader,
              options: {
                publicPath: '../',
              },
            },
            'css-loader',
            'sass-loader'
          ]
        },
        {
          test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
          type: 'asset/resource',
          generator: {
            filename: 'images/[name][ext]'
          }
        }
      ]
    },
    plugins: [
      new CopyPlugin({
        patterns: [
          { from: 'public/images', to: 'images' },
          { from: 'public/ads.txt', to: '[name][ext]' },
          { from: 'public/favicon.ico', to: '[name][ext]' },
          { from: 'public/robots.txt', to: '[name][ext]' },
          { from: 'public/llms.txt', to: '[name][ext]' },
          { from: 'public/sitemap.xml', to: '[name][ext]' }
        ],
      }),
      new MiniCssExtractPlugin({
        filename: isProduction ? 'css/[name].[contenthash:8].css' : 'css/[name].css',
      }),
      new HtmlWebpackPlugin({
        template: './src/pages/index.html',
        filename: 'index.html',
        chunks: ['index'],
        minify: isProduction ? {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
        } : false,
      }),
      new HtmlWebpackPlugin({
        template: './src/pages/web-express.html',
        filename: 'web-express.html',
        chunks: ['web-express'],
        minify: isProduction ? {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
        } : false,
      }),
      new HtmlWebpackPlugin({
        template: './src/pages/staff-augmentation.html',
        filename: 'staff-augmentation.html',
        chunks: ['staff-augmentation'],
        minify: isProduction ? {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
        } : false,
      }),
      new HtmlWebpackPlugin({
        template: './src/pages/gifthub.html',
        filename: 'gifthub.html',
        chunks: ['gifthub'],
        minify: isProduction ? {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
        } : false,
      }),
      // Las paginas legales comparten el chunk `legal`
      ...['privacidad', 'terminos', 'eliminacion-de-datos', 'cookies', 'privacidad-redmine-estilo-jira'].map((page) => new HtmlWebpackPlugin({
        template: `./src/pages/${page}.html`,
        filename: `${page}.html`,
        chunks: ['legal'],
        minify: isProduction ? {
          collapseWhitespace: true,
          removeComments: true,
          removeRedundantAttributes: true,
          useShortDoctype: true,
        } : false,
      })),
    ],
    performance: {
      hints: isProduction ? 'warning' : false,
      maxAssetSize: 512000,
      maxEntrypointSize: 512000,
    }
  };
};
