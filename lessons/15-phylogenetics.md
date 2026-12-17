---
layout: page
title: Phylogenetics
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/15-phylogenetics/
---

<p class="content-credit">Content developed by Norman Hassell</p>

## Module Objectives

- Confirm a working Nextstrain setup
- Review the basic components of a phylogenetic tree, tree rooting, tree types, and the molecular clock
- Understand clades and the seasonal influenza subclade nomenclature and proposal system
- Describe the steps of phylogenetic tree building and common software for each step
- Run a Nextstrain build and navigate its features in Auspice
- Communicate results using Nextstrain narratives
- Compare builds with different sampling strategies

---

## Slides

{% include slides.html src="/assets/html_slides/phylogenetics.html" %}

---

## Getting Started

Before starting, confirm Nextstrain is set up properly. Open a terminal and run:

```bash
nextstrain setup --set-default conda
```

You should see the following output:

```text
Checking setup…
✔ yes: operating system is supported
✔ yes: runtime data dir doesn't have spaces
✔ yes: runtime appears set up
✔ yes: snakemake is installed and runnable
✔ yes: augur is installed and runnable
✔ yes: auspice is installed and runnable

Setting default runtime to conda.

All good!  Set up of conda complete.
```

If the command returns an error, follow the [Nextstrain installation steps](https://docs.nextstrain.org/en/latest/install.html#installation-steps):

- Install the `nextstrain-cli` using the instructions for your operating system.
- For the "Set up a Nextstrain runtime" section, follow the **Conda** instructions for your operating system.

The first part of the practical covers [downloading data from GISAID](https://github.com/nhassell/seasonal-flu-demo/blob/master/demo.md#gisaid-file-custom-demo) to use in the analysis.

---

## Phylogenetic Trees

**Phylogenetics** is the study of evolutionary relationships among organisms. These relationships are typically shown graphically using a phylogenetic tree. In this module the focus is the evolution of individual influenza virus gene segments (primarily the HA gene segment of subtype H3N2).

### Basic Components of a Phylogenetic Tree

- **Tips:** the terminal nodes of the tree. They represent the input samples, the current descendant taxa being studied.
- **Nodes:** internal nodes represent a common ancestor from which two or more descendant lineages diverged.
- **Branches:** evolutionary lineages, with the length typically representing the amount of genetic change. Branches connect nodes to descendant tips and clarify groupings.
- **Root:** the last common ancestor of all taxa in the tree. Trees are typically rooted using an outgroup, a known relative that diverged earlier.

The slides draw these components with the R packages `ape` and `ggtree`, starting from a small Newick tree rooted on taxon `E`:

```r
library(ape)
library(ggtree)

tree_text <- "((A:1,B:0.5,(C:1.5,D:0.5):0.5):0.5,E:0.5);"
tree <- read.tree(text = tree_text)
tree <- ape::root(tree, "E")

base_plot <- ggtree(tree, branch.length = "branch.length") + theme_tree2()

# Tips
base_plot + geom_tiplab(offset = 0.02) +
  geom_tippoint(size = 3, shape = 21, fill = "red", colour = "black")

# Internal nodes
base_plot + geom_tiplab(offset = 0.02) +
  geom_point2(aes(subset = !isTip), size = 3.5, shape = 21, fill = "green", colour = "black")

# Branch lengths
base_plot + geom_tiplab(offset = 0.02) +
  geom_label(aes(x = branch, label = round(branch.length, 2)), color = "red")
```

### Notes on Tree Rooting

Conceptually, tree rooting should be done:

- Using a known **outgroup** (a taxon closely related to, but outside, the study group) to place the ancestor, or
- Using **midpoint rooting**, which sets the root at the midpoint of the longest path between any two taxa (useful if you are unsure of the ancestor)

Outgroup rooting provides a more robust evolutionary history and is generally preferred.

### Types of Trees

| Tree type | Branch length represents |
|---|---|
| **Divergence-scaled** (most common) | Genetic distance of samples to each other or to the tree root |
| **Time-scaled** | Estimated time of divergence; the ancestral relationships and branching are retained |

Nextstrain can show the same tree in either a divergence display or a time display.

### Molecular Clock Concept

The **molecular clock** is the core concept behind time-scaled trees: genetic mutations accumulate at a roughly constant rate over time, so the genetic difference between taxa, combined with the date of each taxon, can be used to estimate how long ago they shared a common ancestor.

| Clock model | Assumption |
|---|---|
| **Strict clock** | Constant rate across all lineages |
| **Relaxed clock** | Allows rate variation across branches |

The trees built in this module use a strict clock with rates estimated from 12-year phylogenies.

---

## Clades

**Clades** are the fundamental grouping of phylogenetic trees. A clade is a monophyletic group of taxa that includes a single common ancestor and all its descendants. Clades can be a single branch or contain numerous branches, and they are often used for tracing ancestry and epidemic spread in virology.

### Clades in Seasonal Influenza

Levels of classification for seasonal influenza:

1. **Type:** A and B
2. **Subtype / lineage:** related to the HA and NA combination of the virus
3. **Clade (genetic group):** broader genetic groupings of the HA
4. **Subclade:** finer groupings within clades

The seasonal flu research community recently implemented a [nomenclature and clade proposal system](https://onlinelibrary.wiley.com/doi/10.1111/irv.70230) for tracking important emerging clades. These correspond to the "subclade" designations in [Nextclade](https://clades.nextstrain.org/) outputs.

### Defining a Subclade in Nextstrain

Subclades are defined in Nextstrain builds (the [`augur clades`](https://docs.nextstrain.org/projects/augur/en/stable/usage/cli/clades.html) command) using a four-column, tab-separated file:

- **`clade`:** the name of the clade to be annotated
- **`gene`:** the level evaluated at the site (a specific protein, `nuc` for nucleotide, or `clade` for a parent clade)
- **`site`:** the numeric site, or the required parent clade
- **`alt`:** the nucleotide or amino acid present at the given site

In essence, this lists the required ancestry for the node that originates the subclade.

| clade | gene | site | alt |
|---|---|---|---|
| A | HA1 | 45 | N |
| A | HA1 | 48 | I |
| A | nuc | 473 | T |

Subclade K example:

| clade | gene | site | alt |
|---|---|---|---|
| K | clade | J.2.4 | |
| K | HA1 | 2 | N |
| K | HA1 | 144 | N |
| K | HA1 | 158 | D |
| K | HA1 | 160 | K |
| K | HA1 | 173 | R |

The ancestral changes defined here are reflected in the tree branching leading up to subclade K. Manual subclade definitions can also be added to highlight a non-official clade of interest in a Nextstrain build.

### Subclades vs. Pango Lineages

Influenza subclades are **not** equivalent to [Pango (SARS-CoV-2) lineages](https://web.archive.org/web/20240116214047/https://www.pango.network/how-does-the-system-work/what-are-pango-lineages/):

- The only requirement for a Pango lineage designation is a group of viruses with shared ancestry. This can be a single synonymous mutation with no effect on viral protein structure.
- Lineage proposals are through [public submission](https://github.com/cov-lineages/pango-designation/tree/master?tab=readme-ov-file).
- This unrestricted system has led to the designation of more than 5,700 lineages.

### Subclade Proposal Process

Subclade proposal criteria:

1. **Size:** large groups have a higher priority for designation.
2. **Divergence:** the more mutations accumulated relative to the break point of the parent clade, the higher the priority of a novel clade.
3. **Specific mutations:** ideally, breakpoints sit on long branches with significant mutations. Such mutations are better defined for well-studied segments/genomes and are weighted higher.

Each of these components feeds into the calculation of normalized branch scores across a phylogenetic tree, with a threshold score of 1.0. No single criterion alone triggers a new subclade, but together the threshold can be passed with a single HA1 mutation.

### Subclade Naming

The subclade naming system uses a variation of the Pango nomenclature system (see the [full publication](https://onlinelibrary.wiley.com/doi/full/10.1111/irv.70230)):

- Capital letters are used as aliases, and numbers separated by periods for the retained part of the hierarchical name.
- Names are shortened (aliased) after three hierarchical levels (for example, `D` for `C.1.1.1`).
- A new alias may be given earlier in the case of a rapid expansion or special designation.

### Example: H3N2 HA Subclades

Aliases show the full hierarchical name they replace in parentheses (marked with `*`):

```text
A (3C)
├── A.2 (3C.2)
│   ├── B (*A.2.1)
│   │   ├── B.1
│   │   │   ├── B.1.1
│   │   │   └── B.1.2
│   │   │       ├── B.1.2.1
│   │   │       │   └── D (*B.1.2.1.2)
│   │   │       └── E (*B.1.2.2)
│   │   │           ├── E.1
│   │   │           │   ├── F (*E.1.1)
│   │   │           │   │   └── F.1
│   │   │           │   │       └── F.1.1
│   │   │           │   └── G (*E.1.2)
│   │   │           │       ├── G.1
│   │   │           │       │   ├── G.1.1
│   │   │           │       │   │   ├── G.1.1.1
│   │   │           │       │   │   └── G.1.1.2
│   │   │           │       │   ├── G.1.2
│   │   │           │       │   └── G.1.3
│   │   │           │       │       ├── G.1.3.1
│   │   │           │       │       │   └── J (*G.1.3.1.1)
│   │   │           │       │       │       ├── J.1
│   │   │           │       │       │       │   └── J.1.1
│   │   │           │       │       │       ├── J.2
│   │   │           │       │       │       │   ├── J.2.1
│   │   │           │       │       │       │   ├── J.2.2
│   │   │           │       │       │       │   ├── J.2.3
│   │   │           │       │       │       │   ├── J.2.4
│   │   │           │       │       │       │   │   └── K (*J.2.4.1)
│   │   │           │       │       │       │   └── J.2.5
│   │   │           │       │       │       ├── J.3
│   │   │           │       │       │       └── J.4
│   │   │           │       │       └── G.1.3.2
│   │   │           │       ├── G.2
│   │   │           │       │   ├── G.2.1
│   │   │           │       │   └── G.2.2
│   │   │           │       ├── G.3
│   │   │           │       └── G.4
│   │   │           └── E.2
│   ├── B.2
│   ├── B.3
│   └── B.4
└── A.3 (3C.3)
    ├── C (*A.3.1)
    │   └── C.1
    └── A.3.2
```

---

## Tree Building Overview

### Phylogenetic Tree Building Steps

1. **Sequence selection and filtering:** one of the most critical steps, and often not considered as heavily as it should be. The data that is included is important.
2. **Multiple sequence alignment**
3. **Model selection:** also important for proper tree construction. An inappropriate model can produce inaccurate topologies and lead to false conclusions.
4. **Tree inference:** the algorithm used can impact the topology. Neighbor joining may be sufficient for a quick assessment, maximum likelihood gives more robust statistical support, and Bayesian methods give robust phylogenetic reconstruction and divergence time estimation.
5. **Tree evaluation and visualization:** understanding and interpreting the tree is critical to hypothesis testing and evolutionary analysis.

### Sequence Selection

A tree is ultimately a hypothesis. Using poor-quality sequences, or data not tailored to the research question, gives poor results: **garbage in, garbage out**.

When starting to build a tree, consider:

- **Consensus sequence data quality** (not just NGS coverage)
- **What question are you trying to address?**
  - Global surveillance?
  - Targeted regional analysis?
  - Country-specific questions?
  - Timing of a newly emerged variant?

{% include warning.html content="Be especially careful when estimating the timing of a newly emerged variant. This requires intensive analysis and scrutiny of dataset selection; understand the limitations of the analysis." %}

### Multiple Sequence Alignment (MSA)

After appropriate filtering and sampling, the sequences are aligned. Each MSA algorithm has its own advantages and disadvantages. Examples of MSA software:

- [CLUSTAL Omega](https://www.ebi.ac.uk/jdispatcher/msa/clustalo)
- [MAFFT](https://mafft.cbrc.jp/alignment/server/index.html) (also installed as part of the Nextstrain environment)
- [MUSCLE](https://github.com/rcedgar/muscle)
- [Nextclade aligner](https://github.com/nextstrain/nextclade?tab=readme-ov-file) (previously `nextalign`; the default aligner in Nextstrain core pathogen workflows)

In Nextstrain builds, data is generally aligned to a specific reference sequence rather than performing a true global alignment. This keeps numbering consistent relative to the reference, allowing better contextualization of the analysis.

### Model Selection

Assuming nucleotide sequence data as input, common substitution models are:

| Model | Description |
|---|---|
| **Jukes-Cantor** | Simplest model; assumes equal base frequencies and mutation rates |
| **HKY** | Distinguishes between transition and transversion rates |
| **TN93** | Distinguishes between transition and transversion rates, with its own model-specific parameters |
| **GTR** | The most general neutral, independent, finite-sites, time-reversible model; used in Nextstrain flu pipelines |

### Tree Inference Algorithms

- **Distance based:** construct trees from a matrix of pairwise evolutionary distances. Useful for quick assessments where high accuracy is not needed.
  - Neighbor joining
  - UPGMA
- **Character based:** generally preferred.
  - Maximum parsimony
  - Maximum likelihood (used in Nextstrain pipelines; a good balance between accuracy and speed with modern computing)
  - Bayesian inference (the most intensive; can take days for a medium-sized dataset)

### Tree Inference Software

- [MEGA](https://www.megasoftware.net/) (graphical user interface)
- [RAxML](https://cme.h-its.org/exelixis/web/software/raxml/)
- [FastTree](https://morgannprice.github.io/fasttree/)
- [IQ-TREE](https://iqtree.github.io/) (Nextstrain default maximum likelihood program)
- [cmaple](https://github.com/iqtree/cmaple) (standalone program, and within IQ-TREE using the `--pathogen` flag)

### Tree Evaluation and Visualization

Auspice is used to view trees in this module, but other software is useful for quick inspection, annotation, format conversion, or figure generation from tree files:

- [Nextstrain (Auspice)](https://docs.nextstrain.org/projects/auspice/en/stable/)
- [auspice.us](https://auspice.us/) (browser-based Auspice)
- [IcyTree](https://icytree.org/) (browser based)
- [FigTree](https://tree.bio.ed.ac.uk/software/figtree/)
- [iTOL](https://itol.embl.de/)
- [Dendroscope](https://uni-tuebingen.de/fakultaeten/mathematisch-naturwissenschaftliche-fakultaet/fachbereiche/informatik/lehrstuehle/algorithms-in-bioinformatics/software/dendroscope/)
- [Archaeopteryx](https://www.phylosoft.org/archaeopteryx/)

Programmatic libraries (Python and R) are helpful for publication-quality figures:

- [ETE Toolkit](https://etetoolkit.org/)
- [ggtree](https://guangchuangyu.github.io/software/ggtree/)

---

## Introduction to Nextstrain

[Nextstrain](https://docs.nextstrain.org/en/latest/learn/about.html) is an open source toolkit for analyzing and visualizing pathogen genomic data. Its two core parts are:

- **Augur:** a modular bioinformatics toolkit
- **Auspice:** browser-based visualization designed for Augur output

### Nextstrain Process Overview

```text
Inputs: sequences.fasta + metadata.tsv
            |
            v
Augur: filter -> align -> tree -> refine -> export
            |
            v
      Build dataset (JSON)
            |
            v
         Auspice
```

- **Inputs:** a sequence file in FASTA format and a columnar metadata file associated with the sequences.
- **`filter`:** samples the data by defined criteria.
- **`align`:** aligns the filtered sequences to a provided reference.
- **`tree`:** builds a tree from the alignment.
- **`refine`:** refines the tree using sequence metadata, removes outliers, and produces a time-scaled phylogeny.
- **`export`:** combines the files needed for a build into one or more JSON files. These JSON files form a build dataset that can be viewed directly in Auspice.

---

## Nextstrain Build Exercise

Follow the [build exercise](https://github.com/nhassell/seasonal-flu-demo/blob/master/demo.md#customizing-basic-build-elements) in the practical materials (see [Practical](#practical)).

After the build, explore its features in Auspice together: basic interaction, display panels, layouts, coloring, filtering, branch labels, confidence intervals, streamtrees, and the exploding tree view.

---

## Communicating Results Using Nextstrain Narratives

[Nextstrain narratives](https://docs.nextstrain.org/en/latest/tutorials/narratives-how-to-write.html) are markdown (`.md`) files that communicate results interactively in a slide-like format. For an example, see the [Twenty years of West Nile virus](https://nextstrain.org/narratives/twenty-years-of-WNV) narrative.

### Narrative Header

Open the example narrative file `profiles/gisaid/custom.md` in VS Code. At the top of the file is the narrative header, which holds the title, authors, dataset link, and abstract:

```yaml
---
title: Custom Local Hosted Narrative
authors: Norman Hassell
date: "2026-03-02"
dataset: "https://nextstrain.org/custom/h3n2/ha"
abstract: "
Custom narrative of custom build
"
---
```

For local builds, the dataset link is the prefix `https://nextstrain.org` followed by your build file name with underscores replaced by `/` (for example, the `custom_h3n2_ha.json` dataset becomes `https://nextstrain.org/custom/h3n2/ha`).

### Basic Slides

Slides are set up by providing copied links as first-level headers. Copy the end of the link from your build view and add the prefix `https://nextstrain.org/`:

```markdown
# [Custom Dataset Slide](https://nextstrain.org/custom/h3n2/ha?d=tree,map,frequencies&f_sample_type=sample&p=grid)

Example of a basic slide view.

The slide is filtered to a "Sample Type" of "sample".
```

### Animations

Timeline animations can be used by copying the link associated with the animation. The link briefly shows after clicking the "Play" button underneath the "Date Range" toolbar. This can provide an engaging illustration of a potential epidemic in a particular time period.

```markdown
# [Custom Dataset Animations](https://nextstrain.org/custom/h3n2/ha?animate=2024-06-04,2025-12-20,0,0,30000&d=map&f_sample_type=sample&p=full)

Animations can be captured.
```

### Images

Images can be embedded in the narrative sidebar or main display from direct links or [base64 conversion](https://www.base64-image.de/) (the converter output can be copied directly into the markdown image link). Markdown for the main display goes inside an `auspiceMainDisplayMarkdown` block:

````markdown
# [Image Embedding](https://nextstrain.org/custom/h3n2/ha)

Images can be embedded from the web in the side panel.

![](https://www.esrf.fr/files/live/sites/www/files/news/general-old/general-2009/Influenza-Virus.jpg)

```auspiceMainDisplayMarkdown
### Or in the main body display via the `auspiceMainDisplayMarkdown` section.

For main body markdown display.

![Flu](https://www.embl.org/news/wp-content/uploads/2020/04/INFLUENZA_EDIT.jpg)
```
````

### Other Markdown Features

Normal markdown features can be used in both the narrative side panel and the main display (the main display still requires the `auspiceMainDisplayMarkdown` block):

- Tables
- Lists
- Text formatting
- HTML embedding

### Narrative Exercise

<div class="exercise-block" markdown="1">

1. Open a new terminal in the `seasonal-flu-demo` folder and enter a new Nextstrain shell session:

   ```bash
   nextstrain shell .
   ```

2. Run a second build:

   ```bash
   nextstrain build . --configfile profiles/gisaid/custom_gisaid_global.yaml
   ```

3. Repeat for a third build: open a new terminal, enter a Nextstrain shell, and run:

   ```bash
   nextstrain build . --configfile profiles/gisaid/custom_gisaid_norefs.yaml
   ```

4. Copy the narrative file into your `auspice/` folder:

   ```bash
   cp profiles/gisaid/custom.md auspice/custom.md
   ```

5. Using your first build, focused on viruses circulating in Oceania/Australia (`custom_h3n2_ha`), modify `auspice/custom.md` to add slides addressing the following:
   - For subclade K, what is the rate estimate for the tree overall vs. the rate estimate for this subclade?
   - Are there any reagent viruses in this subclade? If so, highlight them.
   - Add another narrative slide of your choice, highlighting something you have found.
   - Close out your narrative with a summary slide.

</div>

### Narrative Exercise Answers

Copy the practical answers narrative to your `auspice/` folder:

```bash
cp profiles/gisaid/custom_practical.md auspice/custom_practical.md
```

View this narrative in the Auspice viewer launched in your browser, or upload the narrative file and build JSONs to [auspice.us](https://auspice.us/). How do your answers compare to the practical answers?

---

## Build Comparisons

Compare the three Nextstrain builds created above to address the caveats of sampling:

- **Focused country build**
- **Global context build**
- **Sample-only build without reference sequences**

---

## Practical

Content and practical materials are available in the [seasonal-flu-demo repository](https://github.com/nhassell/seasonal-flu-demo/tree/master). Clone them with:

```bash
git clone https://github.com/nhassell/seasonal-flu-demo.git
```
