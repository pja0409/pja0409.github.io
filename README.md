# Jian Park — Personal Academic Website

English personal website based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), with a customized responsive layout and the original Jekyll content structure.

Website: https://pja0409.github.io

## Edit the website

- `_config.yml`: identity, email, affiliation, GitHub account, and site URL.
- `_data/navigation.yml`: top navigation.
- `_pages/about.html`: introduction and education.
- `_pages/experience.html`: professional experience, awards, patent application, and certifications.
- `_pages/projects.html`: Data Science Salaries analysis project.
- `_pages/cv.html`: printable CV and original résumé download.
- `_publications/*.html`: paper titles, authorship roles, venues, links, and summaries. The home, publications, and CV pages read this collection automatically.
- `assets/jian/style.css` and `assets/jian/site.js`: custom design and interactions.
- `files/jian-park-resume.png`: original résumé supplied by Jian Park.

All visitor-facing content is in English. Paper roles follow the owner’s explicitly confirmed wording: **Fifth author**, **Co-author**, and **Third author**. See `CONTENT-NOTES.md` for source details.

## Preview locally

Install Ruby 3.3+ and Bundler, then run:

```sh
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. The custom layout works without a Node build step. Google Fonts has system-font fallbacks.

## Deploy

GitHub Actions builds and deploys the site on every push to `main`. In **Settings → Pages**, the source should be **GitHub Actions**.

## Credits

Based on the Academic Pages / Minimal Mistakes theme. Original theme files and the upstream MIT license are retained. Custom profile content and design were prepared for Jian Park.
