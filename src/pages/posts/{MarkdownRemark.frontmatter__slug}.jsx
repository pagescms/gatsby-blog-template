import * as React from 'react'
import { graphql, Link } from 'gatsby'
import '../../blog.css'

export const query = graphql`
  query Post($id: String!) {
    markdownRemark(id: {eq: $id}) {
      frontmatter { title author cover date(formatString: "D MMMM YYYY") }
      html
    }
  }
`

export const Head = ({ data }) => <title>{data.markdownRemark.frontmatter.title}</title>

export default function Post({ data }) {
  const { frontmatter: post, html } = data.markdownRemark
  return (
    <>
      <header><Link to="/">Field notes</Link></header>
      <main>
        <article>
          <h1>{post.title}</h1>
          <p>{post.date}{post.author && ' · ' + post.author}</p>
          {post.cover && <img src={post.cover} alt="" />}
          <div dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </main>
    </>
  )
}
