# CAMM Static Website

[![Read the CAMM website handbook](https://img.shields.io/badge/docs-handbook-FF8200)](https://camm-utk.github.io/utcamm_www_static/)

This folder is a standalone Hugo site. It includes CAMM’s page content, editor records, layouts, styles, scripts, and media, including the IAMM headquarters film.

## Preview the site

For editing or playing the embedded YouTube videos from a fresh clone, double-click **open_preview.command** on macOS or run `./open_preview.command` from the repository root in Terminal. It opens <http://localhost:1313/> in your default browser. Leave that Terminal window open, save your edits, and refresh the page. Control-C stops the preview. To inspect a static build locally without a server, run `hugo` and open `public/index.html`.

The source builds with standard Hugo 0.170.0 or newer. On a Mac with MacPorts, the installation command is `sudo port install hugo`. To preview from a terminal on any platform, run this from this folder.

```sh
hugo server --buildDrafts --renderToMemory --disableLiveReload --openBrowser
```

## Edit with a browser

**Pages CMS** is the staff editing interface. For example, open **Website pages → Research → Research → Opening feature → Caption** to change the line under the glass-board photograph. Open **Website pages → Education & Outreach → Onboarding videos** to edit a video title or paste a YouTube URL. Under **People**, one person’s record supplies their directory entries and any homepage feature. The writing fields have a formatting toolbar and a Markdown source view.

Under **Website pages → Education & Outreach**, use **University course tiles** to add a course or attach a flyer for another term to an existing course number. The records live in [data/education_courses.yaml](data/education_courses.yaml). The original flyers and tile artwork are in [static/assets/courses](static/assets/courses/). Each education page has its own editable program text and outcomes. When updating a figure, include the reporting period and keep any qualifier such as “about.”

The editor works with GitHub. To enable it, put the contents of this folder at the root of a GitHub repository, sign in to Pages CMS as a manager, allow its GitHub App access to that repository, and select the branch you want to edit. Pages CMS reads `.pages.yml` and displays the forms. Managers can invite staff by email. [Pages CMS quick start](https://pagescms.org/docs/quick-start/) · [Collaborators, saving, and publishing](https://pagescms.org/docs/how-it-works/)

**Save** commits the source change to the selected branch on GitHub. If someone made a browser edit, pull that commit into the local copy before previewing it. A maintainer publishes the chosen revision by pushing `main` to the Opalstack production remote. You can also edit the local files directly.

## Where the content lives

To give a standalone Markdown link the site's orange arrow, put `{.action-links}` on the line immediately below the link. The same marker works below a row of resource links. Links inside running text keep their usual underline.

Page content lives in Markdown files. A file can contain both ordinary Markdown paragraphs and named fields at the top between two lines of `---`. These fields hold things such as a hero photograph, a linked card, an image caption or a list of videos. In the browser editor, each has a label. Hugo’s layouts determine the placement, fonts, colors and spacing.

Use descriptive filenames, such as `content/pages/event-directory.md`. Its `url` field sets the public address to `/event-directory.html`. When renaming an existing page, update its path in `.pages.yml`, any template that looks up the page by filename, and links to its address.

| To update | Edit | What uses it |
| --- | --- | --- |
| Homepage and videos | `content/_index.md` | The opening feature, IAMM film and caption, Inside CAMM YouTube player and homepage section links |
| A landing page or subpage | `content/pages/*.md` | For example, `research.md` contains the Research hero, its IRG links and supporting sections |
| A research thrust | `content/pages/research-focus.md` | IRG headings, thrust descriptions, illustrations and research highlights |
| Onboarding videos | `content/pages/onboarding.md` | A title and YouTube URL generate each player and its fallback link |
| Facilities | `content/pages/facilities.md` | The facility categories, searchable cards, photos and investigator links |
| A person | One YAML file in `data/people/` | Directory entries, plus any assigned homepage or People-page feature |
| Leadership order | `content/pages/leadership.md` | The `rosters` list sets section order. In each person's directory membership, `order` sorts that person within the section, lowest first. |
| An alum | One YAML file in `data/people/` | In Pages CMS, open **People**, select or add the person, and add an **Alumni** directory membership with `currently` (e.g. Retired), `formerly` (their CAMM roles), and an optional `bio`. |
| A publication | One YAML file in `data/publications/` | IRG lists, year groups, counts, search, citations and figures |
| A news story | One Markdown file in `content/news/` | Story, teasers, topic archives and site index |
| IRG1 Seminar | One Markdown file per semester in `content/irg1-seminars/` | The current schedule and linked semester archives |
| Friday IRG1 Meeting | One Markdown file per academic year in `content/irg1-meetings/` | The Friday meeting schedule and its annual archives |
| IRG meeting introductions | `content/pages/irg1-meeting.md` and `content/pages/irg2-meeting.md` | The meeting pages under News & Events |
| Recurring events and IRG schedule links | `content/pages/event-directory.md` | Tea Time, the hackathon, schedule links and the directory’s two photo features |
| Center Events | One Markdown file per academic year in `content/center-events/` | The current year on the Event directory and its linked archives |
| TEAMS summit editions | One Markdown file per year in `content/summits/` | The latest summit, earlier summit programs and the News & Events feature |
| Shared TEAMS artwork | `content/pages/teams.md` | Summit logos and the landing-page photo gallery |
| Menus, directory links and footer | `data/navigation.yaml`, `data/people_directories.yaml` and `data/site.yaml` | Sitewide navigation, People directory cards, contact details and funding acknowledgment |
| A seed project | One Markdown file per award in `content/seed-projects/` | The project card on Research → Seed Projects |
| Seed funding overview and annual call links | `content/pages/seed.md` | Get Involved → Seed funding |

Photographs, documents, illustrations, and the film live in `static/`. Hugo uses the templates in `layouts/` and the stylesheets in `static/` to turn source content into the finished pages in `public/`. The editor reads the same Markdown, YAML and media files that you can open in a text editor.

For a new person or paper, copy a similar record, give the file a unique name, and update its fields. Keep an existing person’s filename when changing their display name so incoming profile links continue to work. For a paper shared by both IRGs, select both groups on one record. For a new portrait, put the image in `static/assets/portraits/` and use a path such as `assets/portraits/jane-smith.jpg`. Upload the original photograph. Hugo creates a smaller display copy for the Scholars directory when the site builds.

For a new story, run `hugo new content news/my-story.md`, fill in the headline, date, summary, topics, and story, then set `draft: false` when it is ready. An optional short title controls the homepage teaser. Hugo publishes the story at `/my-story.html` unless the record specifies a different `url`. Future-dated stories appear after their date when the site is rebuilt.

For a story drawn from the national highlights archive, enter its original URL in **Original NSF MRSEC highlight** and use the archive’s posting date. Put the date of the event in the story if known. The optional **Story graphic** supplies the news-list thumbnail and the full image on the article. It accepts an image, alt text, caption, and credit. Local news graphics live in `static/assets/news/`. Use **open_preview.command** to review drafts before publishing.

## Update Seed Projects

In Pages CMS, open **Website pages → Research → Seed project cards** to add or edit an award. For a local edit, copy an existing project in `content/seed-projects/` to a new Markdown file. Enter the full award title, investigators and a one-sentence summary. A short heading makes long award titles easier to scan. The full title, Markdown body and any keywords appear under **Project details**.

Each investigator credited on a seed project also appears under **People → Investigators → Seed Investigators**. Match the investigator’s name to their display name in **People** to include their portrait and university profile. A person credited on multiple awards has one card linking to all their projects.

Use `weight` to set display order, with lower numbers first. You can add an IRG and a project image with alt text and a caption or credit. Clear **Keep as draft** when the card is ready. The next build includes it on the page automatically. Edit the introduction separately in **Seed Projects page**.

## Update the IRG1 Seminar schedule

In Pages CMS, choose **Website pages → News & Events → IRG1 Seminar schedules** and open a semester. Add or edit a dated entry with its speaker and institution. You can also enter a talk title or a note about a special time or room. Remove a canceled talk from the list. The website displays the newest seminar first.

To start a semester, create a schedule, enter its name and start date, and fill in the usual meeting time and location. Keep **Keep as draft** checked while preparing it. Once you clear that checkbox and the site rebuilds, the published semester with the latest start date appears at `irg1-seminar.html`. Earlier semesters automatically appear in the archive. Each semester keeps its own link. To edit the files directly, copy an existing semester in `content/irg1-seminars/` to a new filename such as `spring-2027.md`, update its fields and replace the seminar entries.

## Update the Friday IRG1 Meeting schedule

Open **Website pages → News & Events → Friday IRG1 Meeting schedules** in Pages CMS. Each academic year runs from August 1 through July 31. Enter the time, room and lunch details once for the academic year. Each meeting can have speakers, an affiliation, a title or topic, a category, and a short note. Use the spreadsheet’s **IRG 1 Theme** for the category. For 2027, add a meeting once the responsible group or presenter is named. Omit canceled meetings. The website displays the newest meeting first.

To prepare a new year locally, copy a file in `content/irg1-meetings/` to a new filename such as `ay-2027-2028.md`, update the title and `year_start` to the new August 1 date, and replace the entries. Keep `draft: true` while preparing the year. Publishing it makes the newest year appear at `irg1-meeting.html` and adds the previous year to the archive.

## Update the Event directory

In Pages CMS, open **Website pages → News & Events → Event directory → Page sections → Recurring events** to change Tea Time or the hackathon. The **IRG schedules** field in the same form controls the three links below them. To edit a center-wide event with a specific date, open **Website pages → News & Events → Center Events by academic year**, choose the year and add or edit an entry under **Center Events**.

Each academic year runs from August 1 through July 31. For example, a July 2026 event belongs in `content/center-events/ay-2025-2026.md`. This is an example year file containing one event.

```yaml
---
title: AY 2025–2026
year_start: "2025-08-01"
draft: false
events:
  - title: SMaRT Evening Social
    date: "2026-07-10"
    time: 2:30 pm – 3:00 pm
    location: IAMM 300
    description: A social gathering for SMaRT participants and CAMM community members.
    tags: [SMaRT, Community]
---
```

Use a title, a date and a short public description. Add `end_date` for a multiday event. Include the time, location, categories (`tags`), and any permanent event URL (`link` and `link_text`, such as an agenda, announcement, or recap) when available. For a time-limited signup form, use `registration_url` and `registration_label` instead; a rebuild after the final day hides that registration link automatically. When only the month or season is known, omit `date` and use a `date_label` such as `July 2026` or `Summer 2026`. If you know the month, add `sort_month: "2026-07"` so the entry appears after the precisely dated July events. When adding events from an email summary, keep any details already published in the directory and summarize new entries in a sentence or two.

To start the next year, create a new record or copy an existing year to a filename such as `ay-2027-2028.md`. Set the title, set `year_start` to `"2027-08-01"`, and replace the events. Set `draft: true` while editing. After you publish and rebuild, the directory shows the year with the latest published start date, with the newest events first. Previous years remain available from the academic-year links.

## Update the TEAMS summit

In Pages CMS, open **Website pages → News & Events → TEAMS summit editions**. Choose an edition to update its program, or create one for the next summit. For example, enter `TEAMS 2027` as the edition title and `2027` as the year. Locally, the corresponding file is `content/summits/2027.md`.

Keep **Keep as draft** checked while preparing the announcement. Add the headline, an overview, and available dates and venue details. You can add the program file, poster, photographs and session descriptions as they become available. To show a registration link, enter the summit dates and a registration URL. A rebuild after the final summit day removes the link. Clear the URL if registration closes early. The News & Events feature uses the latest edition’s overview and can display its feature image and caption.

Clear **Keep as draft** (or set `draft: false` in the Markdown) and rebuild to publish. The highest published year appears at `teams.html`, including an upcoming summit whose first day is still in the future. Each edition also has a permanent link, such as `teams-2026.html`. For the logos and shared photo gallery, use **Website pages → News & Events → TEAMS landing page**. The latest edition uses the shared gallery until you add photos to its own record.

## Publish

The Opalstack release command is `git push production main`. The server builds with Hugo and publishes to its static application. See the [production deployment guide](docs/deployment.md) for first-time setup, syncing Pages CMS edits, retrying a build and changing the public hostname.

For a manual upload from this folder, build for the destination URL. The following uses an example address.

```sh
hugo --cleanDestinationDir --baseURL https://example.org/camm/
```

Upload the **contents of `public/`** to the static host. Only generated files belong there because the clean build removes stale output.

The MRFN Guest Research Program accepts applications by email. In the browser editor, open **Website pages → Facilities → MRFN Guest Research Program** to update the checklist, submission instructions or receiving address. [MRFN page source](content/pages/mrfn-guest-research-program.md)

Embedded YouTube players need an internet connection and an HTTP or HTTPS page. The IAMM film is served from this site.
