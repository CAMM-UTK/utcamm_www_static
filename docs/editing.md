# Edit website content

Open Pages CMS, choose the CAMM website repository and select the branch your team uses for website edits. The editor saves changes to the same Markdown and YAML files you can edit locally.

## Update a person

Open **People**, find the person by name, and edit their record. Under **Directory memberships**, add an entry for each directory where they belong. One person can appear in both Leadership and Investigators. Enter their display name without “Dr.” and use **Family name for sorting** for a compound surname such as Del Maestro.

When someone leaves CAMM, replace their former active memberships with **Alumni**. Enter their current position in **Currently (alumni)** and their previous CAMM role in **Formerly (alumni)** when known. Keep the person’s existing filename so profile links continue to work. Local records are in `data/people/`. New portraits go in `static/assets/portraits/`.

## Add a publication

Open **Publications** and add the title, authors in published order, journal and publication year. Mark CAMM investigators with paired asterisks in the author line, for example `**Jane Smith**`. Enter the DOI as an identifier such as `10.1103/PhysRevX.13.031037`. For a collaboration between the two IRGs, select both under **Research groups** on the same record. You can add a figure, alt text and a caption. Local records are in `data/publications/`.

The publication year determines which dropdown contains the paper. Enter its first online publication date under **Publication date** to sort it newest first within that year. If only the month is known, enter `YYYY-MM`.

## Publish a news story

1. Open **News stories** and create a record. For a local edit, run `hugo new content news/my-story.md` from the repository root.
2. Enter the headline, date, short summary and story body. Select the relevant topics. Under **Story graphic**, choose an image and add its description, caption and credit. Use **Short title** if the homepage teaser needs a shorter headline.
3. Save with **Draft** checked while preparing the story. To preview a browser edit locally, pull the latest commit, then run `hugo server --buildDrafts` and open `http://localhost:1313/`. On macOS you can also use **open_preview.command**.
4. When ready, clear **Draft** (or set `draft: false` in `content/news/`) and save. The story appears when the CAMM website host deploys a build on or after its publication date.

## Change page copy or a photograph

Under **Website pages**, choose the site section and page. For example, the caption below the glass-board photograph is under **Research → Research → Opening feature → Caption**. For a new photograph, give it a description for screen readers and preview the crop at phone width. For file edits, the homepage is `content/_index.md` and the other landing pages are in `content/pages/`. Reference uploaded files with paths such as `assets/portraits/jane-smith.jpg`.

[Handbook home](./)
