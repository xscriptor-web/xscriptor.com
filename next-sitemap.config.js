/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://xscriptor.com', // URL base del sitio web
  generateRobotsTxt: true, // Genera automáticamente el archivo robots.txt
  sitemapSize: 10000, // Tamaño máximo de cada sitemap
  exclude: ['/api/*', '/blog/post'], // Excluye las rutas de la API y páginas query-string del sitemap
};
