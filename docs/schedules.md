# Update schedules and events

In Pages CMS, open **Website pages → News & Events**. To correct an entry, open the collection below and select its semester, academic year, or summit edition. To start a new period, create a separate record so the previous schedule keeps its archive link.

## Wednesday seminars

In **IRG1 Seminar schedules**, enter the semester, its start date, and the usual time and room. Add a date, speaker, and institution for each seminar. Use **Schedule note** for a one-time room or time change. Omit canceled talks. The seminar page opens to the published semester with the latest start date and lists talks newest first.

## Friday meetings

In **Friday IRG1 Meeting schedules**, enter the academic year, starting August 1 and ending July 31. Set the room, time, and lunch information once for the year. For each meeting, enter the date and presenter. Use CAMM for an internal speaker or enter the visitor’s institution. Copy the spreadsheet’s **IRG1 Theme** into **Category** when known. For 2027, add a slot once the presenter or responsible group is named.

## Event directory

- **Recurring events.** Edit **Event directory → Page sections → Recurring events** for Tea Time or the hackathon. The neighboring **IRG schedules** field controls the links to seminar and meeting pages.
- **Dated events.** Open **Center Events by academic year**. Add the event’s title, date, and short description to the year containing the event. July 2027 belongs to AY 2026–2027. Add a permanent program or recap link if available. A separate registration link expires on the first rebuild after the event ends.

## TEAMS Summit

In **TEAMS summit editions**, create an edition with its four-digit year. Add the overview, dates, venue, and available program or photos. The highest published year appears on the summit landing page, including an upcoming edition.

## Preview and publish

For file edits, the collections live in `content/irg1-seminars/`, `content/irg1-meetings/`, `content/center-events/`, and `content/summits/`. Copy a previous Markdown record and replace its dates and entries.

Select **Keep as draft** while preparing a new record. To preview a browser edit locally, save it, pull the change, and run `hugo server --buildDrafts` from the repository root. To publish, clear **Keep as draft**, save, and rebuild the website. The landing page and archive links update together.

[Handbook home](./)
