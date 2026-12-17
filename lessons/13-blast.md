---
layout: page
title: BLAST Fundamentals
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/13-blast/
---

<p class="content-credit">Content developed by Kristine Lacek</p>

## Module Objectives

- Use BLAST on the web for ad hoc analysis
- Run BLAST on the command line against a custom BLAST database

{% capture slides_note %}Slides for this module are part of the [Genome Assembly and MIRA-NF]({{ site.baseurl }}/lessons/11-genome-assembly/) deck.{% endcapture %}
{% include note.html content=slides_note %}

---

## BLAST (Basic Local Alignment Search Tool)

- Finds regions of similarity between sequences
- Compares a query sequence to a database
- Identifies closest matches
- Uses local alignment
  - Finds the best matching regions, not full-length alignment
- Widely used in bioinformatics
  - Gene identification
  - Species confirmation
  - Contamination checks

---

## Different BLAST Programs

| Program | Query vs database |
|---|---|
| `blastn` | Nucleotide vs nucleotide database |
| `blastp` | Protein vs protein database |
| `blastx` | Translated nucleotide vs protein database |
| `tblastn` | Protein vs translated nucleotide database |
| `megablast` | Optimized for highly similar sequences |

---

## Databases

- NCBI BLAST
- GISAID BLAST
- Custom BLAST database (CLI)

![NCBI BLAST home page with Nucleotide BLAST, blastx, tblastn, and Protein BLAST options]({{ site.baseurl }}/assets/blast-71-1.png){: width="75%"}

![GISAID EpiFlu analysis tools page including BLAST]({{ site.baseurl }}/assets/blast-71-2.png){: width="75%"}

---

## BLAST Databases Search Considerations

- **NCBI GenBank:** open source, INSDC database
- **GISAID:** access control, but ingests INSDC samples
- For a more complete set of flu samples, which BLAST is better?
- When might an open-source BLAST search be better?

---

## Interpreting BLAST Output

- **Percent Identity:** how similar the aligned region is
- **E-value:** probability the match occurred by chance
  - Lower = more significant
- **Bit Score:** alignment strength (higher = better)
- **Alignment Length:** how much of the query matched

![BLAST Table]({{ site.baseurl }}/assets/blast-73-5.png){: width="75%"}

---

## Running BLAST from the CLI

- BLAST+ is the command-line version
  - Installed locally for large datasets or automation
  - More reproducible than web BLAST
  - Exact parameters and databases can be recorded
- Common workflow
  - Prepare database → run BLAST → interpret output

Example command:

```bash
blastn -query query.fasta \
       -db nt \
       -out results.txt
```

---

## Creating and Using Local Databases

**1. Download or prepare a reference FASTA.** Example: novel influenza genomes for diagnostics efficacy.

**2. Create a BLAST database:**

```bash
makeblastdb -in reference.fasta \
            -dbtype nucl
```

**3. Run BLAST against the local database:**

```bash
blastn -query sample.fasta \
       -db reference.fasta \
       -out results.txt
```

- Faster and ideal for targeted analysis
- Especially useful in viral genomics

---

## Useful CLI Options

| Purpose | Option | Effect |
|---|---|---|
| Control output format | `-outfmt 6` | Tabular format (easy to parse) |
| Limit results | `-max_target_seqs 5` | Keep at most 5 target sequences |
| Adjust sensitivity | `-evalue 1e-5` | E-value threshold for reporting hits |
| Set number of threads | `-num_threads 8` | Run on 8 CPU threads |

---

## BLAST Practical

Use NCBI BLAST and GISAID BLAST to find which season and region each of your HA segments most closely matches, and discuss what might influence the results, in the [Genome Assembly Practical]({{ site.baseurl }}/lessons/11b-genome-assembly-practical/) (Exercise 10).

