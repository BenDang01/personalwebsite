# Benjamin Dang: personal website

A one-page portfolio site.

## Tech stack

| Tool | What it does here |
|---|---|
| React | Builds the page from small pieces, one per section |
| Vite | Runs the site on your computer and packages it for the web |
| CSS | Controls how the site looks |
| GitHub Actions | Rebuilds the site every time you push |
| GitHub Pages | Hosts the site for free |

## Where things are

    src/
      content.js        all the words on the site (edit this most)
      styles.css        colours, fonts, spacing
      App.jsx           the order of the sections
      main.jsx          starting point
      components/
        NavBar.jsx      top bar with icons
        Header.jsx      large name
        About.jsx       photo, intro, email button
        Cards.jsx       three clickable cards
        Experience.jsx  job timeline
        Projects.jsx    selected projects
        Footer.jsx      copyright line
      icons/, logos/    images
      photo.jpg         your photo
    .github/workflows/deploy.yml   publishing steps

## Run it on your computer

Needs Node 22 or later.

    npm install      # first time only
    npm run dev      # then open the address it prints

## Common changes

- **Change wording:** edit `src/content.js`.
- **Change your photo:** replace `src/photo.jpg` with a square image.

## Put it online

1. In the GitHub repository, go to Settings → Pages and set Source to "GitHub Actions".
2. Push to the `main` branch.
