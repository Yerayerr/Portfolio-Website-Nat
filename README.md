# Natasha Vania: portfolio

A static [Astro](https://astro.build) site, deployed on Vercel. Every push to the production branch redeploys it.

## Adding a project

Pick whichever is easiest:

1. **Pages CMS (no code).** Go to <https://app.pagescms.org>, sign in with GitHub, and open this repository. Choose **Projects → Add an entry**, fill in the form, and save. Saving commits to GitHub, and Vercel redeploys in about a minute.
2. **GitHub website.** Open `src/content/projects/`, choose **Add file → Create new file**, name it `my-project.md`, and copy the layout of `weekly-report-automation.md`.
3. **Locally.** Add a Markdown file to `src/content/projects/`, then commit and push.

Project fields:

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | |
| `summary` | yes | One or two sentences for the list. |
| `date` | yes | `YYYY-MM-DD`. Newest shows first. |
| `category` | yes | One of: Data analysis, Automation, Research, Dashboard, Systems analysis, Business plan, UI/UX. |
| `role`, `tools`, `outcome`, `link` | no | |
| `cover` | no | e.g. `/uploads/cover.png`. Without one, a chart cover is drawn from the title. |
| `coverPosition` | no | Which part of a wide cover to keep in the arch, e.g. `78% center`. |
| `linkLabel` | no | Text for the link button. Defaults to "View the project". |
| `featured` | no | The newest featured project gets the large spot on the homepage. |
| `draft` | no | `true` hides it from the site. |

Put images in `public/uploads/` and reference them as `/uploads/name.png`.

## Editing everything else

| What | File |
| --- | --- |
| Name, headline, email, LinkedIn, CV link | `src/data/profile.json` |
| Jobs, education, awards, toolkit, hero chart heights | `src/data/experience.json` |
| Fun facts, song card, "Right now", designer/analyst toggle | `src/data/about.json` |

All three are editable in Pages CMS too.

## Running locally

```bash
npm install
npm run dev
```

## Deploying

The Vercel project is linked to this GitHub repository. Pushes to the production branch go live; pushes to any other branch get a preview URL.
