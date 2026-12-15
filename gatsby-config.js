module.exports = {
  siteMetadata: { title: 'Field notes' },
  plugins: [
    {
      resolve: 'gatsby-source-filesystem',
      options: { name: 'posts', path: __dirname + '/content/blog' },
    },
    'gatsby-transformer-remark',
  ],
}
