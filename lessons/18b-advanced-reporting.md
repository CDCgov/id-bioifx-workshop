---
layout: page
title: "Advanced Reporting: Automation with Quarto"
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/18b-advanced-reporting/
---

<p class="content-credit">Content developed by Jared Johnson</p>

## Module Objectives

- Understand how to automate report generation with Quarto
- Explore the structure and components of an example genomic surveillance report

---

## Slides

{% include slides.html src="/presentations/Presentation18b_Advanced_Reporting.html" %}

---

## What is Quarto?

[Quarto](https://quarto.org) is an open-source publishing system that extends Markdown with the ability to **execute code inside the document at render time**.

- A Quarto document (`.qmd`) is a Markdown file with embedded Python, R, or Bash chunks
- When Quarto renders the document, it runs each chunk and inserts the computed output directly into the report
- Output includes summary statistics, tables, and plots

---

## Rendering Reports

### Rendering Options

- **VS Code:** the Quarto extension provides a preview button and render command directly in the editor
- **RStudio:** built-in Quarto support, including a visual editor and **Render** button
- **Command line:**

  ```bash
  quarto render document.qmd --to html,pdf
  ```

---

## Front Matter

### Document Formatting

Document formatting can be applied globally or to specific document types (HTML, PDF, etc.):

```yaml
---
# applied to all formats (global)
toc: true
callout-appearance: simple

# applied to specific formats
format:
  html:
    theme: cosmo
  pdf:
    documentclass: report
    margin-left: 1in
---
```

### Code Chunk Execution

Code chunk parameters can be defined globally in the front matter. These are used as defaults unless overridden in an individual code chunk:

```yaml
---
execute:
  echo: false
  warning: false
  cache: true
---
```

### Custom Parameters

Use `params` to parameterize inputs — useful when the same report is run against different datasets:

```yaml
---
params:
  tree_file: /path/to/tree.nwk
  mira_summary: /path/to/mira-summary.csv
---
```

- Reference parameters in code chunks via `params$tree_file` (R) or `params['tree_file']` (Python)
- Override them from the command line using an external config file: `quarto render document.qmd -M config.yml`

---

## Code Chunks

### Anatomy of a Code Chunk

The key difference between a **code block** and a **code chunk** is the curly brackets (`{}`) around the language:

````markdown
```{python}
#| echo: false
#| output: true

print("Bioinformaticians rule!")
```
````

Execution settings can be set inside the `{}` or using the `#|` format shown above.

### Common Execution Settings

| Option    | Behavior                     |
|-----------|------------------------------|
| `eval`    | Run code                     |
| `echo`    | Show code                    |
| `output`  | Show code result             |
| `include` | Run code but hide all output |
| `warning` | Show code warnings           |
| `message` | Show code messages           |
| `error`   | Show code errors             |
| `cache`   | Cache execution result       |

### Execution Engines

- **R and Bash** → [Knitr](https://yihui.org/knitr/) (default)
- **Python** → [Jupyter](https://jupyter.org) (default)
- **Python via Knitr** → [reticulate](https://rstudio.github.io/reticulate/) R package

With `reticulate`, R and Python chunks can share objects:

````markdown
```{r}
# step 1: create object in R
df <- readr::read_csv("results.csv")
```

```{python}
# step 2: access in Python via reticulate
df.head()
```
````

### Importing Packages and Modules

Consolidate all imports into a single "dependency chunk" at the top of the document. Once imported, dependencies are available to all subsequent code chunks:

````markdown
```{python}
#| include: false
import numpy as np
import pandas as pd
```
````

{% include warning.html content="**Bash scope:** Bash chunks are executed as independent subprocesses — variables defined in one Bash chunk are **not** available to subsequent Bash chunks." %}

---

## Common Usage

### Dataframes and Tables

**R:**

````markdown
```{r}
df <- read.csv("data.csv")
knitr::kable(df)
```
````

**Python:**

````markdown
```{python}
import pandas as pd

df = pd.read_csv("data.csv")
df
```
````

**Example output:**

| sample_id | organism    | coverage | qc_pass |
|-----------|-------------|----------|---------|
| SRR001    | Influenza A | 142.3    | TRUE    |
| SRR002    | Influenza B | 98.7     | TRUE    |
| SRR003    | SARS-CoV-2  | 34.1     | FALSE   |
| SRR004    | SARS-CoV-2  | 201.5    | TRUE    |

### Figures

**R:**

````markdown
```{r}
plot(df$x, df$y)

ggplot(df, aes(x = x, y = y)) +
  geom_point()
```
````

**Python:**

````markdown
```{python}
import plotly.express as px

fig = px.scatter(df, x="x", y="y")
fig.show()
```
````

{% include tip.html content="Alternatively, export a figure (e.g., `ggsave()`) and embed it with standard Markdown: `![](path/to/figure.jpg)`" %}

### Inline Text

Integrate computed values directly into narrative text:

| Language | Syntax |
|----------|--------|
| Python   | `` `{python} len(df)` `` |
| R        | `` `r nrow(df)` `` |

{% include note.html content="Python requires curly brackets for inline references; R does not." %}

**Example:**

```markdown
This report includes `{python} len(df)` samples.
```

**Rendered:**

> This report includes 100 samples.

---

## Example Report

Below is an example influenza genomic surveillance report generated using Quarto. The report is parameterized, meaning the same `.qmd` template can be reused across surveillance periods by updating a single config file.

<div style="border: 2px solid #015CAE; border-radius: 6px; overflow: hidden; margin-bottom: 1em;">
<iframe
  src="{{ site.baseurl }}/practical/advanced_reporting/genome_report.html"
  width="100%"
  height="700px"
  frameborder="0"
  allowfullscreen>
</iframe>
</div>

---

## How the Report Was Created

The report is rendered from a Quarto markdown file (`genome_report.qmd`) using a separate config file (`config.yml`) that supplies run-specific parameters such as the reporting period, input data paths, and narrative content. This separation allows the report template to remain static while only the config is updated each run.

### Report File Descriptions

The full set of files used to create this report can be found on [GitHub](https://github.com/CDCgov/id-bioifx-workshop/blob/main/practical/advanced_reporting/).

```text
├── config.yml              # Run-specific parameters (updated each run)
├── genome_report.qmd       # Quarto report template
├── genome_report.html      # Rendered HTML output
├── data/
│   ├── mira/
│   │   ├── mira_output-1.csv
│   │   └── mira_output-2.csv
│   ├── h1.nwk
│   └── samplesheet.csv
└── src/
    └── report/
        ├── __init__.py
        ├── config.py
        ├── data.py
        ├── display.py
        ├── io_ops.py
        ├── map.py
        ├── timeline.py
        └── tree.py
```

| File / Directory | Description |
| - | - |
| [`genome_report.html`]({{ site.baseurl }}/practical/advanced_reporting/genome_report.html) | Rendered HTML output — the final report that would be distributed. |
| [`genome_report.qmd`](https://github.com/CDCgov/id-bioifx-workshop/blob/main/practical/advanced_reporting/genome_report.qmd) | Quarto report template containing markdown narrative, code chunks, and static front matter. Relies on `data/`, `src/`, and `config.yml`. |
| [`config.yml`](https://github.com/CDCgov/id-bioifx-workshop/blob/main/practical/advanced_reporting/config.yml) | Run-specific config file supplying parameters such as reporting period, input data paths, and narrative content. Updated each run and passed to Quarto via `-M config.yml`. |
| [`data/`](https://github.com/CDCgov/id-bioifx-workshop/blob/main/practical/advanced_reporting/data/) | Sample input data: samplesheet, MIRA output CSVs, and a phylogenetic tree file. These files are updated each reporting period. |
| [`src/`](https://github.com/CDCgov/id-bioifx-workshop/blob/main/practical/advanced_reporting/src/) | Custom Python module imported within `genome_report.qmd`. Contains helper functions for data loading, visualization, tree rendering, and display logic. |

### Render Command

```bash
quarto render genome_report.qmd -M config.yml
```

The `-M` flag merges the metadata in `config.yml` into the document's front matter at render time, overriding any matching keys defined in `genome_report.qmd`.