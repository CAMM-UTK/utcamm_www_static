# Maintain the repository

## Preview the CAMM website

From a fresh clone, open a terminal in the directory that contains `hugo.toml`. Use Hugo 0.170.0 or later. On a Mac with MacPorts, install it with `sudo port install hugo`.

```sh
hugo server --buildDrafts
```

Open <http://localhost:1313/>. Saved changes appear in the preview. Press Control-C in the terminal to stop it. On a Mac you can also double-click **open_preview.command** in Finder or run `./open_preview.command` from the repository root in Terminal.

## Find the source for a change

| Directory or file | What you edit there |
| --- | --- |
| `content/` | Page text, news stories, seed projects, seminars, meetings, events and summits |
| `data/` | People, publications, course records, navigation and contact information |
| `static/` | Source images, videos, downloadable files and stylesheets |
| `layouts/` and `archetypes/` | Page templates and starter content for new records |
| `.pages.yml` | The fields and menus staff see in Pages CMS |
| `docs/` | This handbook |

The root `README.md` has a detailed field and file reference, including a sample Center Events record. A repository manager can connect the GitHub repository and invite editors using the [Pages CMS setup guide](https://pagescms.org/docs/quick-start/).

## Publish the CAMM website to its host

For routine releases, sync your local `main` with GitHub and run `git push production main`. The server builds the website and copies the output into the Opalstack app. [Production setup and release instructions](deployment.md)

For a manual upload, run the following from the repository root, replacing the example address with the website’s public URL.

```sh
hugo --baseURL https://example.org/ --destination public --cleanDestinationDir
```

Hugo refreshes the generated files in `public/`. Use that directory only for build output and upload its **contents** to the website host. Git already ignores it.

## Publish this handbook on GitHub Pages

1. Push the repository, including `docs/`, to GitHub.
2. In the repository, open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**.
3. Choose the branch containing the handbook (usually `main`), select **/docs**, and save.
4. When the deployment finishes, use **Visit site** in the Pages settings to open the handbook and share its address with editors.

To update the handbook, edit a Markdown file in `docs/` and commit it to the selected branch. GitHub rebuilds the guide. CAMM’s public website follows its own Hugo deployment. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

[Handbook home](./)
