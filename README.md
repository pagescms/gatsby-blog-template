# Gatsby 5.16.1 blog with Pages CMS

Four Markdown stories and local cover images, ready to edit in [Pages CMS](https://app.pagescms.org/). The content and configuration live in your GitHub repository.

## Start a project

1. [Use this template](https://github.com/pagescms/gatsby-blog-template/generate) to create a GitHub repository.
2. Open [Pages CMS](https://app.pagescms.org/), sign in with GitHub and grant the GitHub App access to the new repository.
3. Choose the repository and open **Posts**. Edit **Swimming before sunrise** and save. Check the commit in `content/blog/`.

## Run locally

Use Node.js 24.22.2 or a newer 24.x release and npm. Clone your repository and run these commands from its root.

```sh
npm ci
npm run dev
```

Open [localhost:8000](http://localhost:8000/). Pull the latest commit after saving in Pages CMS.

## Edit content

- [`.pages.yml`](.pages.yml) defines the editor fields and upload locations.
- [`content/blog/`](content/blog/) contains the posts and their YAML front matter.
- [`static/uploads/`](static/uploads/) stores images. Select a cover in the editor.

Give each post a unique lowercase slug such as `lake-walk`. Pages CMS uses it to name the new file `lake-walk.md`. Gatsby reads the slug through GraphQL and builds a page at `/posts/lake-walk/`. Changing a title keeps the URL. The filesystem source and Remark plugin are configured in `gatsby-config.js`.

## Build and deploy

Run `npm run build` and publish the contents of `public/` at your domain root. Configure your host to build from your publishing branch after each push. Pages CMS commits the files to GitHub. Your host runs the build and deploys the result.

[Gatsby setup guide](https://pagescms.org/docs/integrations/gatsby/) · [Pages CMS configuration](https://pagescms.org/docs/configuration/) · [MIT license](LICENSE)
