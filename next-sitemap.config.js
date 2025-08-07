/** @type {import('next-sitemap').IConfig} */
const axios = require('axios');
module.exports = {
    siteUrl: 'https://epicred.in',
    generateRobotsTxt: true,
    generateIndexSitemap: false,
    exclude: [
        '/dont-do-this',
        '/success',
        '/blog/create',
        '/abroad-study-loan',
        '/admin/*',
        '/admin',
        '/dashboard/*',
        '/dashboard',
        '/validating',
        '/auth/*',
        '/auth',
        '/verify',
        '/create-career',
    ],

    transform: async (config, path) => {
        const priority = path === '/' ? 1.0 : 0.8;
        return {
            loc: `${config.siteUrl}${path}`,
            changefreq: 'weekly',
            priority,
            lastmod: new Date().toISOString(),
        };
    },

    additionalPaths: async (config, path) => {
        const paths = [];

        try {
            // Example: Blogs
            const response = await axios.get('https://api.epicred.in/api/v1/blog/get-all-blogs');
            const blogs = response.data
            blogs.data.forEach((blog) => {
                paths.push({
                    loc: `${config.siteUrl}/blog/${blog.slug_url}`,
                    changefreq: 'weekly',
                    priority: 0.8,
                    lastmod: new Date(blog.updatedAt || blog.createdAt).toISOString() || new Date().toISOString(),
                });
            });

            // Example: Scholarships
            const normalize = (str) =>
                str
                    .replace(/[\u2018\u2019\u201A\u201B\u2032\u2035]/g, "'")
                    .replace(/&/g, 'and')
                    .split(' ')
                    .join('-')
                    .toLowerCase();
            const scholarshipsResponse = await axios.get('https://api.epicred.in/api/v1/services/get-all-scholarships');
            const scholarships = scholarshipsResponse.data;
            scholarships.data.forEach((item) => {
                paths.push({
                    loc: `${config.siteUrl}/scholarships/${normalize(item.title)}`,
                    changefreq: 'weekly',
                    priority: 0.8,
                    lastmod: new Date(item.updatedAt || item.createdAt).toISOString(),
                });
            });

            // // Add country pages
            // const countriesResponse = await axios.get('https://api.epicred.in/api/v1/services/get-country-page-data');
            // const countries = countriesResponse.data;
            // countries.data.forEach((item) => {
            //     paths.push({
            //         loc: `${config.siteUrl}/abroad-education-loan/${item.title.split(' ').join('-').toLowerCase()}`,
            //         changefreq: 'weekly',
            //         priority: 0.8,
            //         lastmod: new Date(item.updatedAt || item.createdAt).toISOString(),
            //     });
            // });

            // // Add bank pages
            // const banksResponse = await axios.get('https://api.epicred.in/api/v1/services/get-bank-page-data');
            // const banks = banksResponse.data;
            // banks.data.forEach((item) => {
            //     paths.push({
            //         loc: `${config.siteUrl}/bank/${item.title.split(' ').join('-').toLowerCase()}`,
            //         changefreq: 'weekly',
            //         priority: 0.8,
            //         lastmod: new Date(item.updatedAt || item.createdAt).toISOString(),
            //     });
            // });

        } catch (error) {
            console.error('Failed to fetch additional sitemap paths:', error);
        }

        return paths;
    }
};
