# Youngwan Lee’s academic homepage

The site builds with Jekyll and GitHub Pages. Install the dependencies with `bundle install`, then run `bundle exec jekyll serve` for a local preview or `bundle exec jekyll build` to generate `_site/`.

## Updating the homepage

- Edit the biography and research interests in [_pages/about.md](_pages/about.md). Set `last_modified_at` there to the date of the latest content change (YYYY-MM-DD). The portrait, profile links and CV path live in [_config.yml](_config.yml).
- Add news to [_data/news.yml](_data/news.yml), newest first. A Markdown link such as `[MultihopSpatial](#C18)` jumps to the corresponding publication.
- Add papers to [_data/publications.yml](_data/publications.yml), newest first. Use a unique BibTeX key and the next number for each type (C for conference, J for journal, W for workshop, P for preprint). Existing IDs are also link targets.
- Separate author names with a comma and space. Append `*` for equal contribution or `†` for correspondence. The citation template removes these marks. The `topic`, `keywords` and `year` fields feed the search and filters. Optional resources such as Code, Project and Dataset go under `links`.
- Edit awards and service in [_includes/service.html](_includes/service.html). Layout and interactions live in [assets/css/main.scss](assets/css/main.scss) and [assets/js/home.js](assets/js/home.js).

The [publication audit](docs/publication-audit.md) lists the sources used to check each paper. Keep publisher metadata in `citation`. Cite uses the displayed author names and venue, including the conference acronym. List case-sensitive names and acronyms in `citation.protect` (for example, `[MPViT, Vision Transformer]`). Use `citation.year` when the proceedings appeared in a different year.

Conference and published workshop entries contain only title, author, booktitle and year. Journals retain volume, issue, pages and DOI when available. Use `entry: misc` under `citation` for workshop presentations without proceedings. These and preprints include an arXiv identifier or a paper URL.

## Visitor map

The public homepage uses the [MapMyVisitors globe](https://mapmyvisitors.com/) for approximate visitor locations. Select the globe or its statistics link to see traffic totals. MapMyVisitors receives a request from each visitor's browser. The script loads only on the production homepage at `https://youngwanlee.github.io/` or `/index.html`. Local builds, offline copies and forks do not load the widget.

The `globe_key` in [_data/visitors.yml](_data/visitors.yml) is the public `d` parameter of the generated globe embed. Keep credentials and individual visitor data out of the repository. To use the local [Natural Earth](https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/) map instead, clear the key and supply `total` and `countries` (two-letter ISO codes mapped to visit counts). With no key or manual data, production omits the section.

DM Sans and Newsreader are served locally. Both licenses are in `assets/fonts/`.

<details>
<summary>Original AcadHomepage template documentation</summary>


<h1 align="center">
AcadHomepage
</h1>

<div align="center">

[![](https://img.shields.io/github/stars/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/forks/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/issues/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io)
[![](https://img.shields.io/github/license/RayeRen/acad-homepage.github.io)](https://github.com/RayeRen/acad-homepage.github.io/blob/main/LICENSE)  | [中文文档](./docs/README-zh.md) 
</div>

<p align="center">A Modern and Responsive Academic Personal Homepage</p>

<p align="center">
    <br>
    <img src="docs/screenshot.png" width="100%"/>
    <br>
</p>

Some examples:
- [Demo Page](https://rayeren.github.io/acad-homepage.github.io/)
- [Personal Homepage of the author](https://rayeren.github.io/)

## Key Features
- **Automatically update google scholar citations**: using the google scholar crawler and github action, this REPO can update the author citations and publication citations automatically.
- **Support Google analytics**: you can trace the traffics of your homepage by easy configuration.
- **Responsive**: this homepage automatically adjust for different screen sizes and viewports.
- **Beautiful and Simple Design**: this homepage is beautiful and simple, which is very suitable for academic personal homepage.
- **SEO**: search Engine Optimization (SEO) helps search engines find the information you publish on your homepage easily, then rank it against similar websites.

## Quick Start

1. Fork this REPO and rename to `USERNAME.github.io`, where `USERNAME` is your github USERNAME.
1. Configure the google scholar citation crawler:
    1. Find your google scholar ID in the url of your google scholar page (e.g., https://scholar.google.com/citations?user=SCHOLAR_ID), where `SCHOLAR_ID` is your google scholar ID.
    1. Set GOOGLE_SCHOLAR_ID variable to your google scholar ID in `Settings -> Secrets -> Actions -> New repository secret` of the REPO website with `name=GOOGLE_SCHOLAR_ID` and `value=SCHOLAR_ID`.
    1. Click the `Action` of the REPO website and enable the workflows by clicking *"I understand my workflows, go ahead and enable them"*. This github action will generate google scholar citation stats data `gs_data.json` in `google-scholar-stats` branch of your REPO. When you update your main branch, this action will be triggered. This action will also be trigger 08:00 UTC everyday.
1. Generate favicon using [favicon-generator](https://redketchup.io/favicon-generator) and download all generated files to `REPO/images`.
1. Modify the configuration of your homepage `_config.yml`:
    1. `title`: the title of your homepage
    1. `description`: the description of your homepage
    1. `repository`: USER_NAME/REPO_NAME  
    1. `google_analytics_id` (optional): google analytics ID
    1. SEO Related keys (optional): get these keys from search engine consoles (e.g. Google, Bing and Baidu) and paste here.
    1. `author`: the author information of this homepage, including some other websites, emails, city and univeristy.
    1. More configuration details are described in the comments.
1. Add your homepage content in `_pages/about.md`.
    1. You can use html+markdown syntax just same as jekyll.
    1. You can use a `<span>` tag with class `show_paper_citations` and attribute `data` to display the citations of your paper. Set the data to the google scholar paper ID. For
        ```html
        <span class='show_paper_citations' data='DhtAFkwAAAAJ:ALROH1vI_8AC'></span>
        ``` 
        > Q: How to get the google scholar paper ID?   
        > A: Enter your google scholar homepage and click the paper name. Then you can see the paper ID from `citation_for_view=XXXX`, where `XXXX` is the required paper ID.
1. Your page will be published at `https://USERNAME.github.io`.

## Debug Locally

1. Clone your REPO to local using `git clone`.
1. Install Jekyll building environment, including `Ruby`, `RubyGems`, `GCC` and `Make` following [the installation guide](https://jekyllrb.com/docs/installation/#requirements).
1. Run `bash run_server.sh` to start Jekyll livereload server.
1. Open http://127.0.0.1:4000 in your browser.
1. If you change the source code of the website, the livereload server will automatically refresh.
1. When you finish the modification of your homepage, `commit` your changings and `push` to your remote REPO using `git` command.

# Acknowledges

- AcadHomepage incorporates Font Awesome, which is distributed under the terms of the SIL OFL 1.1 and MIT License.
- AcadHomepage is influenced by the github repo [mmistakes/minimal-mistakes](https://github.com/mmistakes/minimal-mistakes), which is distributed under the MIT License.
- AcadHomepage is influenced by the github repo [academicpages/academicpages.github.io](https://github.com/academicpages/academicpages.github.io), which is distributed under the MIT License.

</details>
