# Jian Park — Personal Academic Website

English personal website based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), with a customized responsive layout and the original Jekyll content structure.

Website: https://pja0409.github.io

## Edit the website

- `_config.yml`: identity, email, affiliation, GitHub account, and site URL.
- `_data/navigation.yml`: top navigation.
- `_pages/about.html`: introduction and education.
- `_pages/experience.html`: professional experience, awards, patent application, and certifications.
- `_pages/projects.html`: Yeon and Data Science Salaries project cards.
- `_pages/cv.html`: browser-local CV upload/download controls.
- `_publications/*.html`: paper titles, authorship roles, venues, links, and summaries. The home and publications pages read this collection automatically. Individual contributions and original figure credits are stored here.
- `assets/jian/style.css` and `assets/jian/site.js`: custom design and interactions.
- `files/jian-park-resume.png`: original résumé supplied by Jian Park.
- `images/jian-park.jpg`: profile and Experience portrait.
- `_config.yml` → `author.major` and `author.focus`: academic direction shown below School of Management.

All visitor-facing content is in English. Paper roles follow the owner’s explicitly confirmed wording: **Co-author**, **Co-author**, and **Third author**. See `CONTENT-NOTES.md` for source details.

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

## Project imagery and video

Project cards are configured in `_data/projects.yml`. Typographic project covers are intentional. An optional image can be added using a site-relative path in `image`. For Yeon, upload a video file and set `video_url` to its site-relative path; optionally set `video_poster` to a still image. The detail page automatically replaces “Video coming soon” with a native video player.

CV uploads stay in the visitor's browser. They do not publish files or change the site's default résumé. To replace the default public résumé, update the file link in `_pages/cv.html` and commit the new file.
