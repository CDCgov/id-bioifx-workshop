---
layout: page
title: Sequence Alignment Overview
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/12-sequence-alignment/
---

<p class="content-credit">Content developed by Kristine Lacek</p>

## Module Objectives

- Compare global and local alignment
- Perform multiple sequence alignments using MAFFT
- Extend the NGS processing pipeline beyond assembly into by-segment and by-subtype MSAs in preparation for the phylogenetics module

{% capture slides_note %}Slides for this module are part of the [Genome Assembly and MIRA-NF]({{ site.baseurl }}/lessons/11-genome-assembly/) deck.{% endcapture %}
{% include note.html content=slides_note %}

---

## Global Sequence Alignment

- Aligns sequences end to end
- Forces alignment across the full length of both sequences
- Best for similar-length, closely related sequences
  - Whole genes or full genomes
- Penalizes gaps and mismatches across entire sequence
  - Missing regions reduce overall score
- Classic algorithm: **Needleman–Wunsch**
- **Used for:** multiple sequence alignment (multi-FASTA in, aligned multi-FASTA out)

---

## Local Sequence Alignment

- Aligns the best matching regions only
- Finds high-similarity subsequences
- Best for sequences of different lengths
  - Reads vs reference, conserved domains
- Ignores poorly matching regions
  - Unaligned ends are not penalized
- Classic algorithm: **Smith–Waterman**
- **Used for:** genome assembly, mapping reads to a reference (FASTQ in, consensus FASTA out)

---

## Pairwise Sequence Alignment

- Compares two sequences at a time
- Identifies similarity and differences
- Determines optimal alignment
- Accounts for matches, mismatches, and gaps
- Can be global or local:
  - **Global &rarr;** full-length comparison
  - **Local &rarr;** best matching region only
- Used for:
  - Comparing a read to a reference
  - Gene-to-gene comparisons
  - Similarity scoring

---

## Multiple Sequence Alignment

- Aligns three or more sequences simultaneously
- Identifies conserved and variable regions
- Used to study evolutionary relationships
  - Compare strains, species, or gene families
- Highlights mutations and conserved motifs
  - Detect SNPs, insertions, deletions
- Common tools:
  - **MAFFT**
  - **MUSCLE**
  - **Clustal Omega**
- Practical uses:
  - Compare viral genomes across samples
  - Build phylogenetic trees
  - Identify conserved primer or target regions

MAFFT takes an unaligned multi-FASTA file and writes the alignment to standard output:

```bash
mafft input.fasta > aligned.fasta
```

---

## References

- **What is a reference?**
  - A reference sequence serves as a standardized baseline for sequence comparisons.
- A reference can be:
  - An **assembly reference** (the sequence reads are mapped against)
  - A **multiple sequence alignment reference**
  - A **mutation reference** (the sequence mutations are numbered against)

---

## Coordinate Space

- **Coordinate space** is very important for discussing alignments. It defines the positioning and boundaries of a sequence, allowing researchers to pinpoint exactly where mutations, genes, or other features are located relative to a reference.
- Amino acid position 300 in one genome can be a different residue than position 300 in another genome
- Insertions and deletions shift these position numbers
- Always specify the reference when reporting mutations

---

## Multiple Sequence Alignment Practical

Practice extracting segments from MIRA's `amended_consensus.fasta`, aligning them with MAFFT, and adding the alignment steps to your MIRA pipeline script in the [Genome Assembly Practical]({{ site.baseurl }}/lessons/11b-genome-assembly-practical/) (Exercises 8 and 9).

