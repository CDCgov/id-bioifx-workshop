---
layout: page
title: Genomic Epidemiology
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/16-genomic-epi/
---

<p class="content-credit">Content developed by Norman Hassell with slides adapted from presentations by Rebecca Kondor</p>

## Module Objectives

- Define genomic (molecular) epidemiology
- Describe the goals of global influenza genomic surveillance
- Understand HA genetic groups, clades, and subclades and how their nomenclature has evolved
- Explain how sampling strategy and sample size affect confidence in detecting genetic diversity
- Describe how genetic and antigenic data are integrated (genotype to phenotype)
- Summarize the goals and current limitations of predictive models for influenza
- Follow a real-world example of genomic epidemiology: the subclade K candidate vaccine virus (CVV) timeline

---

## Slides

{% include slides.html src="/presentations/Genomic_Epi.pdf" type="pdf" %}

---

## What Is Genomic Epidemiology?

**Genomic epidemiology** (also called **molecular epidemiology**) is the use of genetic sequence data to study the distribution, transmission, and evolution of diseases in populations.

---

## Goals of Global Influenza Genomic Surveillance

The overarching goal is to understand circulating viral diversity: where it occurs and to what extent.

- Create quality sequences of viruses and share the data publicly
- **Molecular epidemiology:**
  - Multiple sequence alignment with relevant sequences of viruses/reference viruses for your question
  - Create phylogenetic tree(s): maximum likelihood and time-scaled
- **Data integration:**
  - Correlate genetic change with metadata such as phenotypic, proteomic, and epidemiological data
- Analysis is retrospective and a moving window by season, so timeliness of data is critical for situational awareness

Reference: Klimov et al., *Vaccine*. 2012 Oct 5;30(45):6461-71.

---

## HA Genetic Groups, Clades, and Subclades

- A classification mechanism to compare between WHO Collaborating Centre (CC) labs
- In general, genetic groups are clades of the phylogenetic tree that share specific amino acid changes
- Viruses in a genetic group share similar amino acid changes and should generally have similar antigenic profiles

### Nomenclature Timeline

| Period | Naming approach | Examples |
|---|---|---|
| Pre-2012 | General naming by strain | `A/Brisbane/10/2007` |
| 2012 | Alphanumeric designations annotated the strain name | `6B`, `6B.1`, `6B.1A` (H1); `3C.2`, `3C.2a`, `3C.2a.1` (H3); `V`, `V1`, `V1.A` (B) |
| 2020 | Subclades, described for both HA and NA proteins | `G.1.1.2` (H3N2), `C.1.7.2` (H1pdm09), `C.5.6` (B/Victoria) |

Subclades do not necessarily represent distinct phenotypes. They are meant to help discuss the genetic diversity and frequency dynamics of co-circulating viral variants without distinct properties. See the influenza-clade-nomenclature project on GitHub for the designations.

---

## Nextstrain

Nextstrain displays seasonal influenza trees in both **divergence** and **time-scaled** views, for example the [12-year A(H3N2) HA build](https://nextstrain.org/seasonal-flu/h3n2/ha/12y).

---

## Sampling Strategies

Determine the type of analysis and the confidence levels needed in order to set sampling strategies (for example, random sampling of specimens from influenza-like illness (ILI) surveillance).

US sample goals:

| Subtype/lineage | Goal per week | Goal per season |
|---|---|---|
| B/Victoria | 100 | 3,300 |
| A(H1N1) | 100 | 3,300 |
| A(H3N2) | 150 | 4,950 |
| **Total** | **350** | **11,550** |

---

## Understanding Genetic Diversity in an Epidemic

- Track the predominant clade/subclade and HA sequence by geography; confidence depends on sample size
- Ask: what is the minimum proportion we are likely (confidence = 95%) to detect with a given sample size? The goal is to identify emerging genetic variants early
- Track changes in clade/subclade and HA sequence over time

---

## Genotype to Phenotype

- Create phenotypic data representing the circulating genetic diversity:
  - Prioritize viruses by their HA sequence and global observance
  - Create a testing goal per HA sequence
- Determine molecular determinants of antigenic change through genetic and antigenic data integration
  - For example, amino acid positions N158K and K189R are associated with decreased antibody recognition using post-infection ferret antisera
- Identify genetic and antigenic lineages for additional analysis using human sera

### Inferred Antigenic Characterization

Antigenic characterization can be inferred for HA proteins that have met testing and result quality thresholds. This allows more of the genetic variation seen within a season to have actionable antigenic results in time for the vaccine selection meetings (comparing test results alone with test plus inferred results).

---

## Predictive Models

**Goal:** predict the clade that will continue to circulate in the next 6 months to 1 year.

- **NextFlu:** Richard Neher and Trevor Bedford
- **Previr:** Marta Luksza and Michael Lässig

Clade fitness models draw on:

- **Sequence data from GISAID:**
  - Clade frequency
  - Mutational load
  - Epitope sites
- **Antigenic data** from HI or neutralization assays
- Corresponding metadata
- Correlated epidemiological data

References:

- Luksza M, Lässig M. *Nature*. 2014 Mar 6;507(7490):57-61.
- Neher RA, Bedford T. *Bioinformatics*. 2015 Nov 1;31(21):3546-8.
- Huddleston J, et al. *eLife* 9:e60067.

### Current State of Predictive Modeling

There is still a lot of work to do. Current models are:

- Unable to predict which clade will predominate, but can give confidence that it will persist
- Unable to predict which new clades will emerge
- Unable to predict which A subtype or B lineage will predominate

Open challenges include:

- Virus phenotype changes
- Geographic and temporal differences in clade proportions
- Differences in clade turnover rate
- Influenza B and A(H1N1)pdm09: need to assess how models based on A(H3N2) work for other subtypes

---

## Future Landscape of Influenza Genomics

- Improved lab-epi data integration:
  - Automated electronic lab reporting
  - Data lake approach
  - Cloud computing
- Synthetic genomics:
  - Rapidly generated viruses from sequence data
  - Use of genetic data to design and synthesize candidate vaccine viruses
- New vaccine strategies may require different data analysis for recommendations

---

## Genomic Epi in Action: Subclade K CVV Generation Timeline

Events in approximate order (the slide timeline is not to scale):

| Approximate timing | Event | Details |
|---|---|---|
| Jun to Jul | **Specimen collection** | First K specimens collected through CDC National Influenza Surveillance and Traveler-Based Genomic Surveillance |
| Aug | **Detection** | Sequence analysis highlighted J.2.4 viruses with ten amino acid changes relative to the vaccine; antigenic characterization was promptly performed, showing evidence of antigenic drift |
| Aug to Sep | **CVV initiation** | Initial isolation attempts via provision of respiratory specimens from National Influenza Surveillance |
| Sep | **Collaborators notified** | CDC notified other GISRS collaborating centers of its findings for the newly emerging subclade of J.2.4 viruses |
| Sep | **CVVs generated** | Egg and cell reference viruses generated for the newly emerging subclade of J.2.4 viruses |
| Late Sep (VCM) | **2026 SH vaccine recommendation** | Report noted J.2.4 viruses, including those with notable additional HA substitutions S144N (a potential addition of an N-glycosylation site), N158D, I160K, and Q173R, which had recently emerged |
| Oct | **Subclade naming** | The emerging subclade of J.2.4 viruses with specific amino acid substitutions was designated J.2.4.1 and then given the alias K |
| Nov | **Reference ferret antisera** | Ferret antisera generated to K reference viruses and tested |
| Nov | **CVV distribution** | Reference viruses for subclade K distributed to collaborators and reassorting laboratories |
| Jan | **Reassortants** | High-growth reassortants for subclade K started to arrive at CDC |
| Feb (VCM) | **2026-27 NH vaccine recommendation** | Subclade K viruses recommended as the A(H3N2) component |

Source: pre-print, Interim US 2025-26 Season (SSRN).