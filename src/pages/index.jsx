import * as React from 'react'
import { graphql, Link } from 'gatsby'
import '../blog.css'

export const query = graphql`
  query Stories {
    allMarkdownRemark(sort: {frontmatter: {date: DESC}}) {
      nodes { frontmatter { title slug description cover } }
    }
  }
`

export const Head = () => <title>Field notes</title>

export default function Index({ data }) {
  return (
    <>
      <header><Link to="/">Field notes</Link></header>
      <main>
        <h1>Latest stories</h1>
        <div className="posts">
          {data.allMarkdownRemark.nodes.map(({ frontmatter: post }) => (
            <article key={post.slug}>
              {post.cover && <img src={post.cover} alt="" />}
              <h2><Link to={'/posts/' + post.slug + '/'}>{post.title}</Link></h2>
              <p>{post.description}</p>
            </article>
          ))}
        </div>
      </main>
    </>
  )
}
