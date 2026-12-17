---
layout: page
title: "Basic Reporting: Markdown and Pandoc"
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/18-basic-reporting/
---

<p class="content-credit">Content developed by Jared Johnson and Ben Rambo-Martin</p>

## Module Objectives

- Write report content using basic Markdown syntax
- Render Markdown documents to HTML and PDF using `pandoc`
- Understand how Quarto extends Markdown with code chunks, front matter, and parameters to automate reports

---

## Slides

{% include slides.html src="/presentations/Presentation11_Intro_Quarto.pdf" type="pdf" %}

---

## Markdown Basics

**Markdown** formats media (text, images, etc.) using plain text. Markdown is converted to HTML by Pandoc:

```text
Markdown  -->  Pandoc  -->  HTML
```

| Markdown | HTML |
|----------|------|
| `# This is a header` | `<h1>This is a header</h1>` |
| `## This is a subheader` | `<h2>This is a subheader</h2>` |
| `![This is an image](image.jpg)` | `<img src="image.jpg" alt="This is an image">` |

A printable reference is available: [Markdown Cheat Sheet (PDF)]({{ site.baseurl }}/assets/pdfs/Markdown%20Cheat%20Sheet.pdf). Markdown is also introduced in [Git Basics with VS Code]({{ site.baseurl }}/lessons/19-git-basics/).

### Plain HTML

Plain HTML can be used in place of Markdown. These two lines render the same:

```markdown
## These are the same

<h2>These are the same</h2>
```

### Headers, Simple Text, and Lists

```markdown
# Influenza
## A / B
### Subtypes / Lineages

Flu A and B use different classification schemes:

- **Flu A** uses *subtypes* (e.g., H5N1)
- **Flu B** uses *lineages* (e.g., Yamagata)
```

### Tables and Figures

```markdown
| Species     | Subtype  |
|-------------|----------|
| Influenza A | H1N1     |
| Influenza A | H3N2     |
| Influenza B | Yamagata |
| Influenza B | Victoria |

![](https://www.cdc.gov/bird-flu/media/images/2024/05/flu-virus.jpg)
```

### Block Quotes and Callouts

```markdown
#### Block Quote
> Influenza B Yamagata may be *extinct*!

#### Callout
::: {.callout-note}
Influenza B Yamagata may be *extinct*!
:::
```

Callouts (`::: {.callout-note}`) are a Quarto feature; plain Pandoc renders them as a generic block.

### Code Blocks

A fenced code block is wrapped in triple backticks; adding a language name enables syntax highlighting. In Quarto, wrapping the language name in curly brackets turns the block into an executable **chunk**:

````markdown
#### Without brackets
```python
print("Bioinformaticians rule, epis drool!")
```

#### With brackets (a "chunk")
```{python}
print("Bioinformaticians rule, epis drool!")
```
````

Without brackets the code is only displayed. With brackets, the code is executed and the result is rendered.

---

## What is Pandoc?

[`Pandoc`](https://pandoc.org) is a command-line tool that converts documents between a wide range of formats — including Markdown, HTML, PDF, and Word. It is the universal converter that powers Quarto, RMarkdown, and Jupyter Book under the hood, and can be used directly on its own.

For routine reporting, Pandoc lets you write a report once in plain Markdown and render it to any format you need — without reformatting or copying content between tools.

---

## Anatomy of a Pandoc Markdown Report

A Pandoc Markdown report is a plain text file (`.md`) with two parts:

### Front Matter

Front matter is a YAML block at the very top of the file, enclosed in triple dashes (`---`) that defines metadata used by Pandoc.

```yaml
---
title: "Weekly Influenza Surveillance Report"
author: "Your Name"
date: "2025-01-01"
---
```

### Markdown Content

The markdown content is the main report including the headers, paragraphs, tables, lists, code blocks, and images.

```markdown
## Executive Summary
This report summarizes influenza genomic surveillance for ...
```

### Complete Example

Below is an example of these two sections shown in the same report document:

```markdown
---
title: "Weekly Influenza Surveillance Report"
author: "Your Name"
date: "2025-01-01"
---

## Executive Summary
This report summarizes influenza genomic surveillance for ...
```

---

## Rendering Markdown with Pandoc

### Installation

We will install Pandoc by installing a related tool called Quarto.

```bash
# Create environment and install Quarto
micromamba create -n reports \
    -c conda-forge \
    quarto=1.4.550 librsvg=2.62.1 \
    -y

# Activate the environment
micromamba activate reports

# Install TinyTeX for PDF output
quarto install tinytex
```

### Rendering to HTML

```bash
pandoc genome-report.md \
  --standalone \
  --embed-resources \
  --toc \
  -o genome-report.html
```

The flags used above are described below:

| Flag                 | Description                                               |
|----------------------|-----------------------------------------------------------|
| `--standalone`       | Produce a complete HTML document (with `<html>` wrapper)  |
| `--embed-resources`  | Inline all images and CSS so the `.html` is self-contained |
| `--toc`              | Generate a table of contents from the headers             |
| `-o`                 | Output file name                                          |

`--embed-resources` is important when sharing the file: it produces a single `.html` that can be emailed or dropped into a shared drive without any accompanying `media/` folder.

### Rendering to PDF

```bash
pandoc genome-report.md \
  --pdf-engine=xelatex \
  --toc \
  -o genome-report.pdf
```

Because relative image paths are resolved from the location of the Markdown file, the same `genome-report.md` that renders to HTML will also render to PDF with no changes — Pandoc finds `media/tree.png` in both cases.

{% include tip.html content='If you get the error `xelatex not found. Please select a different --pdf-engine or install xelatex`, run `quarto check` and find the path to `xelatex` in the output. Then add that directory to your `$PATH` in your `~/.bash_profile` (e.g., `export PATH="/path/to/xelatex/directory:$PATH"`) and restart your shell session.' %}

---

## Example: The Genome Report Template

A ready-to-use surveillance report template is provided for this workshop:

- Download: [genome-report.md](https://raw.githubusercontent.com/CDCgov/id-bioifx-workshop/refs/heads/main/assets/templates/genome-report.md)

The template includes the sections you typically need in a national genomic surveillance report — executive summary, specimen collection, subtype distribution, sequencing output, clade distribution, resistance markers, phylogenetic analysis, data sharing, limitations, and conclusions — all using only the Markdown syntax covered above.

### Try It

1. Go to [https://nextstrain.org/seasonal-flu/h3n2/ha/2y](https://nextstrain.org/seasonal-flu/h3n2/ha/2y) and download figures as an SVG using **DOWNLOAD DATA** at the bottom of the page.
2. Create a new directory called `media/`.
3. Move the downloaded SVG into `media/` and rename it `tree.svg`.
4. Fill in the placeholder values for your reporting period.
5. Render to HTML and PDF:

   ```bash
   pandoc genome-report.md --standalone --embed-resources --toc \
     -o genome-report.html

   pandoc genome-report.md --pdf-engine=xelatex --toc \
     -o genome-report.pdf
   ```

6. Open the resulting files and confirm the figure appears in both.

---

## Extending Markdown with Quarto

Everything above produces a *static* report: you fill in the numbers by hand and re-render. That works well for one-off documents, but surveillance reporting is repetitive — the same tables and figures are regenerated every week, month, or season with fresh data.

[Quarto](https://quarto.org) is an open-source scientific and technical publishing system that extends Markdown with the ability to **execute code inside the document at render time**. A Quarto document (`.qmd`) is a Markdown file with embedded Python, R, or Bash chunks. When Quarto renders the document, it runs each chunk and inserts the computed output — summary statistics, tables, plots — directly into the report.

### Quarto Overview

- Create publications and reports **with code** — and the process can be automated
- One source renders to **HTML**, **PDF**, or **Word**
- Many types of media can be produced: documents (articles / reports), presentations, and websites (see the [Quarto Gallery](https://quarto.org/docs/gallery/))
- Markdown and Quarto "shortcodes" are converted to HTML via Pandoc

### From Static Tables to Code

For example, the manually filled subtype table from the template:

```markdown
| Type / Subtype      | Count | Percent |
|---------------------|------:|--------:|
| A(H1N1)pdm09        |    42 |   29.6% |
| A(H3N2)             |    87 |   61.3% |
| B/Victoria          |    13 |    9.2% |
```

...can be replaced in a Quarto document with an executable chunk that computes the same table from a CSV every time the report is rendered:

````markdown
```{python}
import pandas as pd
df = pd.read_csv("data/specimens.csv")
summary = (df["subtype"].value_counts(normalize=False)
             .rename_axis("Subtype").reset_index(name="Count"))
summary["Percent"] = (summary["Count"] / summary["Count"].sum() * 100).round(1)
summary
```
````

### Code Chunk Settings

Execution settings are added at the top of a chunk with `#|` comments. In the example below only the result is returned — no code is shown:

````markdown
```{python}
#| echo: false
#| output: true
print("Bioinformaticians rule, epis drool!")
```
````

| Option    | Behavior                   |
|-----------|----------------------------|
| `eval`    | Run code                   |
| `echo`    | Show code                  |
| `output`  | Show code result           |
| `include` | Run code but hide all      |
| `warning` | Show code warnings         |
| `message` | Show code messages         |
| `error`   | Show code errors           |
| `cache`   | Cache execution result     |

### Automation with Code Chunks

A chunk can read a results file and render it as a table every time the report is built. In R, `knitr::kable()` renders data frames to Markdown tables:

````markdown
```{r}
#| echo: false
#| warning: false
#| message: false
#| error: false
#| output: true
df <- read.csv('results.csv')
knitr::kable(df)
```
````

### Using Multiple Code Languages

Multiple languages can be used in a single document, including Python, R, Bash, and SQL.

- When R and Python are in the same document, Python is executed via R using the `reticulate` package
- Objects are shared between languages (requires `reticulate`)
- This requires configuration; turn it off with `{python, python.reticulate = FALSE}`

````markdown
```{r}
df <- readr::read_csv("results.csv")
```

```{python}
df.head()
```
````

### Quarto Front Matter

Global document configuration and metadata are defined at the start of the document in the front matter:

- **Metadata:** title, author, date, etc.
- **Global config:** `format`, `execute`, etc.
- **Params:** custom fields

{% raw %}
```markdown
---
title: "Influenza Report"
author:
  - name: Jane Doe
date: today
format:
  html:
    embed-resources: true
execute:
  echo: false
params:
  species: Influenza A
  subtype: H1N1
---

# Overview

This report is about {{< meta params.species >}} {{< meta params.subtype >}} ...
```
{% endraw %}

Use a **shortcode** (`{% raw %}{{< meta ... >}}{% endraw %}`) to reference front matter metadata in the document text.

### Report Development and Rendering

**Integrated Development Environments (IDEs)** are ideal for report development, or for reports that require manual (non-automated) edits. Options include RStudio, Positron, and Visual Studio Code.

**Command-line rendering** is ideal for automation:

```bash
quarto render report.qmd \
  -o $(date +"%Y-%m-%d")_report.html \
  --execute-params params.yml
```

- `-o $(date +"%Y-%m-%d")_report.html` adds a timestamp to the output file name
- `--execute-params params.yml` supplies document parameters from a YAML file (e.g., `input_file: "2026_results.csv"`)

Parameters supplied in the YAML file replace the defaults in the document front matter and can be referenced in code:

````markdown
---
params:
  input_file: "results.csv"
---

```{r}
df <- read_csv(params$input_file)
```
````

### Sharing Quarto Reports

- **Embed resources** so images, themes, etc. are embedded and you can share a single file:

  ```yaml
  ---
  format:
    html:
      embed-resources: true
  ---
  ```

- **Share the HTML file** (e.g., `genome_report.html`), not the local preview URL (e.g., `http://localhost:7779/genome_report.html`)

### From Template to Automated Pipeline

With Quarto, the `genome-report.md` workflow extends naturally to an automated reporting pipeline:

- **Parameterize** the report so the same template can be rendered against different countries, seasons, or input files.
- **Compute** counts, percentages, resistance frequencies, and QC metrics directly from data files — no manual copy-paste.
- **Regenerate** figures (phylogenetic trees, coverage plots) as part of the render.
- **Output** the same document as HTML, PDF, or Word without changing the source.

A fully automated Quarto version of the template (`genome_report.qmd`) is covered in [Advanced Reporting: Automation with Quarto]({{ site.baseurl }}/lessons/18b-advanced-reporting/).

Pandoc is the foundation; Quarto is what you reach for when the report needs to run itself.
