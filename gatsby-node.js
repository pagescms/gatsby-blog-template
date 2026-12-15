exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemark implements Node {
      frontmatter: PostFields!
    }
    type PostFields {
      title: String!
      slug: String!
      description: String
      author: String
      cover: String
      date: Date! @dateformat
    }
  `)
}
