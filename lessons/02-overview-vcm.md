---
layout: page
title: "GISRS and WHO Collaborating Centre Work at CDC"
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/02-overview-vcm/
---

<p class="content-credit">Content developed by Becky Kondor, Norman Hassell, and Ben Rambo-Martin</p>

## Module Objectives

This module introduces the Global Influenza Surveillance and Response System (GISRS) and the work of the WHO Collaborating Centre at CDC: how data from National Influenza Centres (NICs) feed global influenza vaccine decisions. Trainees should be able to:

- Describe GISRS and how NIC surveillance data flow to WHO Collaborating Centres such as CDC
- Explain why influenza vaccines must be updated (antigenic drift and shift) and when vaccine strains are chosen
- Outline the WHO vaccine composition meeting decision process
- Interpret the genetic and antigenic data WHO Collaborating Centres generate (phylogenetics, HI assays, antigenic cartography, human serology, antiviral susceptibility)
- Follow CDC guidelines for shipping seasonal influenza specimens

---

## Slides

{% include slides.html src="/presentations/Presentation1_TrainingOverviewVCM.html" %}

---

## Influenza Basics

### What Is Influenza?

- RNA virus in the family **Orthomyxoviridae**
- Four types: **A, B, C, D**; Type A is the most clinically significant
- Causes seasonal epidemics and occasional pandemics
- Infects the respiratory tract; spreads via droplets and aerosols

![Introduction to influenza viruses]({{ site.baseurl }}/assets/images/presentation1_influenza_intro.png){: width="75%"}

{% include note.html content="Type A infects humans, birds, pigs, and more, giving it broad pandemic potential." %}

### The Annual Global Burden of Influenza

**Morbidity and Mortality**

| Metric | Estimate |
|--------|----------|
| Total infections | ~1 billion/year |
| Severe illness cases | 3–5 million/year |
| Respiratory deaths | 290,000–650,000/year |
| US hospitalizations | 120,000–710,000/year |
| US deaths | 6,300–52,000/year |

*Sources: WHO (2024); CDC (2025)*

**Economic Impact (US)**

| Cost Category | Estimate |
|---------------|----------|
| Direct medical costs | ~$3.2–3.7 billion/year |
| Lost productivity | ~$8.0–16.3 billion/year |
| Total societal burden | up to ~$87 billion/year |
| 2023–24 season alone | ~$29 billion |

*Sources: Molinari et al. (2007); Putri et al. (2018); GHLF/AVAC (2024)*

{% include warning.html content="**High-risk groups:** Adults 65 and older account for the majority of deaths; mortality rates are **26x higher** in this group than in those under 65. Burden is also disproportionately high in low- and middle-income countries, where 99% of severe influenza in children under 5 occurs." %}

Further reading:

- [WHO Influenza Fact Sheet](https://www.who.int/news-room/fact-sheets/detail/influenza-(seasonal))
- [CDC Flu Burden 2010–2025](https://www.cdc.gov/flu-burden/php/about/index.html)
- [Paget et al., *J Glob Health* (2019), GLaMOR Project](https://pmc.ncbi.nlm.nih.gov/articles/PMC6815659/)
- [Molinari et al., *Vaccine* (2007)](https://pubmed.ncbi.nlm.nih.gov/17544181/)
- [Putri et al., *Vaccine* (2018)](https://pubmed.ncbi.nlm.nih.gov/29801998/)
- [GHLF/AVAC Cost of Illness Study (2026)](https://adultvaccinesnow.org/resources/influenzas-economic-burden-and-the-impact-of-adult-vaccination/)

### Virion Structure

The influenza virion has three main layers:

| Layer | Components |
|-------|------------|
| **Envelope** | Lipid bilayer (host-derived); HA, NA, M2 surface proteins |
| **Matrix** | M1 protein shell beneath the envelope |
| **Core** | 8 RNA segments + nucleoprotein (NP) + polymerase (PB1, PB2, PA) |

- **HA:** binds host cell receptors
- **NA:** releases new virions from the host cell
- **PB1/PB2/PA:** replicate and transcribe the viral genome

![Influenza virion structure diagram]({{ site.baseurl }}/assets/images/presentation1_influenza_intro_virion.svg){: width="50%"}

*Source: [ViralZone: Influenza A](https://viralzone.expasy.org/6), Swiss Institute of Bioinformatics*

### The Genome

Influenza A carries **8 segments of negative-sense, single-stranded RNA**, each encoding key proteins:

| Segment | Key Protein | Role |
|---------|-------------|------|
| 4 | **HA** | Attachment and membrane fusion |
| 6 | **NA** | Virion release (sialidase) |
| 1–3 | **PB2, PB1, PA** | RNA polymerase complex |
| 5 | NP | Encapsidates RNA |
| 7–8 | M1/M2, NS1/NEP | Matrix, ion channel, immune evasion |

{% include note.html content="Subtypes are named by their HA and NA combination, e.g., **H1N1**, **H3N2**, **H5N1**." %}

![Influenza A genome segment diagram]({{ site.baseurl }}/assets/images/presentation1_influenza_intro_genome.svg){: width="50%"}

*Source: [ViralZone: Influenza A](https://viralzone.expasy.org/6), Swiss Institute of Bioinformatics*

---

## Why Vaccines Must Be Updated

### Influenza Mutates Rapidly (Drifts) and Evades Previous Host Immunity

![Antigenic drift figure]({{ site.baseurl }}/assets/images/presentations/p1/image6.png){: width="60%"}

{% include important.html content="The vaccine antigen must be updated most years." %}

### Genetic Change: Drift vs. Shift

| | Antigenic Drift | Antigenic Shift |
|---|-----------------|-----------------|
| **Mechanism** | Gradual point mutations in HA/NA | Sudden swap of whole gene segments (**reassortment**) |
| **Cause** | Error-prone polymerase (no proofreading) | Two strains infect the **same cell** |
| **Effect** | Slow immune evasion over time | Can trigger **pandemics** (e.g., 2009 H1N1) |
| **Consequence** | Reason flu vaccines are updated **annually** | |

![Antigenic drift and shift diagram]({{ site.baseurl }}/assets/images/presentation1_influenza_intro_driftshift.png){: width="75%"}

### Vaccine Strain Is Chosen ~8 Months Before Flu Season

- **WHO** convenes technical consultations to recommend viruses for three components:
  - A(H1N1)pdm09, A(H3N2), and B/Victoria lineage
- Two recommendation tracks:
  - Egg-based vaccines
  - Cell / recombinant / nucleic acid–based vaccines
- Prototype names may differ by platform; both represent the best candidate for the subtype

{% include tip.html content="**Timing of influenza vaccine recommendations:** production, regulatory approval, and distribution of the manufactured vaccines takes **6–8 months**." %}

![Vaccine strain selection timing diagram]({{ site.baseurl }}/assets/images/presentations/p1/image7.png){: width="75%"}

---

## Influenza Vaccine Composition Meeting Decision Process

**Goal:** Identify antigens that elicit immunity against diverse / diverging future viruses.

The decision process draws on five streams of evidence:

### 1. Review Influenza Activity, Trends, Geography

*Epidemiologic and clinical data*

- Where recent epidemics are occurring
- Virus surveillance: Global Influenza Surveillance and Response System (GISRS) labs test 50–150 thousand samples per week year-round to identify influenza-positive specimens and determine type and influenza A subtype

### 2. Review Laboratory Data of Recently Collected Viruses

- **Genomic characterization:** genetic subclades that have emerged; geographic spread and proportion; forecasting predominance
- **Antigenic characterization:** level of antigenic drift from progenitors and/or vaccine references

### 3. Data Sharing and Integration Across GISRS

- Genetic and antigenic data integration
- Phylogenetics
- Phylogeography
- Fitness forecasting
- Antigenic cartography
- Antiviral susceptibility
- Human serum panels
- Candidate Vaccine Virus (CVV) reagent sharing

### 4. Human Serology Data and Vaccine Effectiveness

- **Post-vaccination and post-exposure studies:** comparative analysis of co-circulating antigenic variants to identify those that pose the greatest risk of immune escape
- **Global Influenza Vaccine Effectiveness (GIVE) Collaboration:** VE studies, previous and current season interim results

### 5. Review Candidate Vaccine Virus Availability

- Analysis of the availability and characterization status of new candidate vaccine viruses for each platform
- Review of cell or egg-adaptation mutations in CVVs
- Review of high-growth reassortants

*Sources: [VCM FAQ, WHO](https://cdn.who.int/media/docs/default-source/vcm-northern-hemisphere-recommendation-2026-2027/b.-27-feb-2026-frequently-asked-questions.pdf?sfvrsn=66208818_7); Russell, C.A. et al., Vaccine (2008) [doi.org/10.1016/j.vaccine.2008.07.078](https://doi.org/10.1016/j.vaccine.2008.07.078). Slide credit: Dr. Becky Kondor*

---

## Surveillance: It All Begins With You

### Global Influenza Surveillance and Response System (GISRS)

National Influenza Centers perform sentinel surveillance that feeds the GISRS network.

![GISRS network world map]({{ site.baseurl }}/assets/images/presentations/p1/image9.png){: width="75%"}

### Global Circulation of Seasonal Influenza Viruses Since January 2024

![Global circulation of seasonal influenza viruses since January 2024]({{ site.baseurl }}/assets/images/presentations/p1/image10.png){: width="90%"}

*Data reported to FluNet by GISRS National Influenza Centers in 135 member states. Source: [VCM Information meeting](https://www.youtube.com/@who)*

### Influenza Activity and Global Distribution of Type/Subtype

September 1, 2025 to January 31, 2026:

![Influenza activity and subtype global distribution map]({{ site.baseurl }}/assets/images/presentations/p1/image12.jpeg){: width="90%"}

*Source: [VCM Information meeting](https://www.youtube.com/@who)*

### Your Data Is Leading to More Refined Definitions of Influenza Season

Global surveillance data are being used to define influenza epidemic zones by temporal clustering:

![Influenza epidemic zones world map]({{ site.baseurl }}/assets/images/presentations/p1/image14.png){: width="75%"}

![Influenza epidemic zone seasonal patterns]({{ site.baseurl }}/assets/images/presentations/p1/image15.png){: width="60%"}

| Zone | Pattern |
|------|---------|
| **A** | Northern hemisphere pattern; peak influenza activity between October and April |
| **B** | Northern hemisphere pattern; peak influenza activity between September and March |
| **C** | Tropics; influenza activity between September and March |
| **D** | Southern hemisphere pattern; influenza activity between May and November; additional activity in other months |
| **E** | Southern hemisphere pattern; peak influenza activity between May and November |

*Source: Hassell N, et al. Defining influenza epidemic zones through temporal clustering of global surveillance data. [medRxiv](https://www.medrxiv.org/content/10.64898/2026.04.17.26351048v1), doi: 10.64898/2026.04.17.26351048*

---

## Genomic Surveillance: Nomenclature for HA and NA

**Goal:** Track the relative frequencies of co-circulating subclades.

![HA and NA nomenclature phylogenetic tree]({{ site.baseurl }}/assets/images/presentations/p1/image16.jpeg){: width="60%"}

**Criteria for subclade definition:**

- **Size and dynamics** of the subclade: larger, recently expanded groups are prioritized
- **Divergence:** more genetic changes since the parent group are given higher priority
- **Specific amino acid substitutions:** significant substitutions that may affect phenotype

New subclades and aliases are designated about **four times a year**, usually after the VCM.

*Sources: Influenza Resp Viruses 20(2), 13 Feb 2026, DOI [10.1111/irv.70230](https://doi.org/10.1111/irv.70230); [clades.nextstrain.org](https://clades.nextstrain.org/). Slide credit: Dr. Becky Kondor*

---

## Case Study: A(H3N2) Viruses in the 2025/26 Northern Hemisphere

### Number of A(H3N2) Viruses Detected by GISRS

![Number of A(H3N2) viruses detected by GISRS over time]({{ site.baseurl }}/assets/images/presentations/p1/image18.png){: width="90%"}

For the reporting period September 1, 2025 to January 31, 2026, A(H3N2) detections were substantially higher than the same period in previous years.

*Source: [VCM Information meeting](https://www.youtube.com/@who)*

### Influenza A(H3N2) Virus Activity

![A(H3N2) virus activity global map and chart]({{ site.baseurl }}/assets/images/presentations/p1/image19.jpeg){: width="90%"}

Significant A(H3N2) activity (>40% of influenza-positive specimens) was observed in all regions.

*Data source: [FluNet](https://www.who.int/tools/flunet), Global Influenza Surveillance and Response System (13 February 2026). Source: [VCM Information meeting](https://www.youtube.com/@who)*

### A(H3N2) HA Phylogeography

![A(H3N2) HA phylogeography tree colored by region]({{ site.baseurl }}/assets/images/presentations/p1/image23.png){: width="60%"}

![Region color legend: North America, South America, Europe, Africa, Middle East, Russia, E/SE Asia, Oceania]({{ site.baseurl }}/assets/images/presentations/p1/image23a.png){: width="40%"}

The vast majority of viruses circulating from 2024 to present belonged to HA subclade J.2, which diversified further into J.2.1, J.2.2, J.2.3, J.2.4, J.2.5, and K (formerly J.2.4.1).

*Figure source: University of Cambridge; [clades.nextstrain.org](https://clades.nextstrain.org/); [VCM Information Meeting](https://www.youtube.com/watch?v=JMMfQVf9rco). Slide credit: Dr. Becky Kondor*

### Global A(H3N2) HA Clade Diversity: September 2025 to January 2026

![Global A(H3N2) HA clade diversity by region donut charts]({{ site.baseurl }}/assets/images/presentations/p1/image24.png){: width="75%"}

Subclade K predominated in most regions; J.2.3 predominated in Central and South America and J.2.4 in parts of Southern Africa.

*Data source: [clades.nextstrain.org](https://clades.nextstrain.org/). Slide credit: Dr. Becky Kondor*

### A(H3N2) Extended Diversity Plot: Global View

February 2025 to January 2026:

![A(H3N2) extended diversity plot global view]({{ site.baseurl }}/assets/images/presentations/p1/image25.png){: width="90%"}

*Data source: GISAID; [clades.nextstrain.org](https://clades.nextstrain.org/). Slide credit: Dr. Becky Kondor*

### A(H3N2) Extended Diversity Plot by Geographic Region

February 2025 to February 2026. HA clade_subclade categories shown: 2a.3a_G.1.3.1, 2a.3a1_J, 2a.3a1_J.1, 2a.3a1_J.1.1, 2a.3a1_J.2, 2a.3a1_J.2.1, 2a.3a1_J.2.2, 2a.3a1_J.2.3, 2a.3a1_J.2.4, 2a.3a1_J.2.5, 2a.3a1_J.4, 2a.3a1_K.

![A(H3N2) extended diversity plot stacked by geographic region]({{ site.baseurl }}/assets/images/presentations/p1/image27.png){: width="60%"}

*Data source: GISAID; [clades.nextstrain.org](https://clades.nextstrain.org/). Slide credit: Dr. Becky Kondor*

---

## Antigenic Characterization of A(H3N2) Viruses

### Phenotyping With Ferrets and Hemagglutination Inhibition Assays

Influenza phenotyping relies heavily on ferrets and hemagglutination inhibition (HI) assays.

![Ferret HI assay illustration]({{ site.baseurl }}/assets/images/presentations/p1/image29.png){: width="60%"}

### HI Antigenic Analysis of A(H3N2) Viruses

Columns are post-infection ferret antisera (propagation and reference virus); values are HI titers.

| | Cell<br/>Cro/10136RV | Cell<br/>Neth/10685 | Cell<br/>Syd/1359 | Egg<br/>Sing/GP20238 | Cell<br/>Dar/1415 | Egg<br/>Dar/1454 |
|:----------|:---------:|:---------:|:---------:|:---------:|:---------:|:---------:|
| **HA subclade** | J.2 | J.2.3 | J.2.4 | J.2.4 | K | K |
| ***Reference virus*** | | | | | | |
| A/Croatia/10136RV/2023 (J.2) | 320 | &lt;40 | 40 | 40 | &lt;40 | &lt;40 |
| A/Netherlands/10685/2024 (J.2.3) | 80 | 640 | &lt;40 | &lt;40 | &lt;40 | &lt;40 |
| A/Sydney/1359/2024 (J.2.4) | 160 | 40 | 320 | 2560 | 640 | 640 |
| A/Singapore/GP20238/2024 (J.2.4) | 160 | 160 | 640 | 2560 | 320 | 320 |
| A/Darwin/1415/2025 (K) | 40 | 40 | 160 | 640 | 640 | 640 |
| A/Darwin/1454/2025 (K) | &lt;40 | 80 | 320 | 1280 | 1280 | 640 |
| ***Test virus*** | | | | | | |
| A/Darwin/2100/2025 (J.2.2) | 320 | &lt;40 | 40 | 40 | &lt;40 | &lt;40 |
| A/Singapore/GP14404/2025 (J.2.2) | 320 | &lt;40 | 40 | 40 | &lt;40 | &lt;40 |
| A/Victoria/2797/2025 (J.2.4) | &lt;40 | &lt;40 | 320 | 640 | 640 | 640 |
| A/Sri Lanka/69/2025 (J.2.4) | 80 | 40 | 320 | 2560 | 640 | 640 |
| A/Tasmania/1035/2025 (K) | &lt;40 | &lt;40 | 80 | 320 | 320 | 320 |
| A/Canberra/980/2025 (K) | &lt;40 | &lt;40 | 80 | 640 | 640 | 320 |
| A/Sri Lanka/111/2025 (K) | 40 | &lt;40 | 160 | 640 | 1280 | 1280 |
| A/Cambodia/IKCM250152/2025 (K) | &lt;40 | &lt;40 | 160 | 640 | 640 | 320 |
| A/New Caledonia/195/2025 (K) | &lt;40 | &lt;40 | 80 | 640 | 640 | 640 |
| A/Nepal/S3684/2025 (K) | &lt;40 | &lt;40 | 80 | 320 | 640 | 640 |

*Source: WHO CC, Australia; [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

### A(H3N2) Antigenic Cartography

- **CDC Atlanta (HINT):** A/Darwin/1415/2025-cell-like serum circle (within 8-fold of homologous titer)
- **CC Tokyo (HI):** A/Darwin/1454/2025-egg-like serum circle (within 8-fold of homologous titer)

![A(H3N2) antigenic cartography, CDC Atlanta HINT]({{ site.baseurl }}/assets/images/presentations/p1/image30.png){: width="45%"} ![A(H3N2) antigenic cartography, CC Tokyo HI]({{ site.baseurl }}/assets/images/presentations/p1/image31.png){: width="45%"}

Recently circulating J.2 viruses with additional HA amino acid changes (subclades J.2.3, J.2.4, J.2.5, and K) cluster farther from the 2025–2026 northern hemisphere vaccine reference viruses, indicating antigenic drift.

*Source: University of Cambridge; [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

### Antigenic Analysis Against Northern Hemisphere 2025–2026 Vaccine Antigens

"Low" represents titers 8-fold or more lower than the vaccine strain homologous titer.

**A/District of Columbia/27/2023-like Cell, 2a.3a.1 (J.2) by HI**

| WHO CC | Like | Low (≥ 8 fold) |
|:-------|:----:|:--------------:|
| CDC | 19 (9%) | 202 (91%) |
| CNIC | 946 (43%) | 1231 (57%) |
| FCI | 46 (18%) | 216 (82%) |
| NIID | 33 (11%) | 260 (89%) |
| VIDRL | 124 (9%) | 1329 (91%) |
| **Total** | **1168 (27%)** | **3238 (73%)** |

**A/District of Columbia/27/2023-like Cell, 2a.3a.1 (J.2) by NT**

| WHO CC | Like | Low |
|:-------|:----:|:---:|
| CDC | 14 (12%) | 104 (88%) |
| FCI | 23 (26%) | 64 (74%) |
| **Total** | **37 (18%)** | **168 (82%)** |

**A/Croatia/10136RV/2023-like Egg, 2a.3a.1 (J.2) by HI**

| WHO CC | Like | Low (≥ 8 fold) |
|:-------|:----:|:--------------:|
| CDC | 8 (4%) | 213 (96%) |
| CNIC | 520 (24%) | 1657 (76%) |
| FCI | 20 (8%) | 242 (92%) |
| NIID | 8 (3%) | 285 (97%) |
| VIDRL | 47 (3%) | 1406 (97%) |
| **Total** | **603 (14%)** | **3803 (86%)** |

**A/Croatia/10136RV/2023-like Egg, 2a.3a.1 (J.2) by NT**

| WHO CC | Like | Low |
|:-------|:----:|:---:|
| FCI | 15 (25%) | 46 (75%) |
| **Total** | **15 (25%)** | **46 (75%)** |

*Source: [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

### Antigenic Analysis Against Southern Hemisphere 2026 Vaccine Antigens

**A/Sydney/1359/2024-like Cell, 2a.3a.1 (J.2.4) by HI**

| WHO CC | Like | Low (≥ 8 fold) |
|:-------|:----:|:--------------:|
| CDC | 167 (76%) | 54 (24%) |
| CNIC | 405 (72%) | 154 (28%) |
| FCI | 102 (39%) | 160 (61%) |
| NIID | 207 (92%) | 18 (8%) |
| VIDRL | 1274 (88%) | 179 (12%) |
| **Total** | **2155 (79%)** | **565 (21%)** |

**A/Sydney/1359/2024-like Cell, 2a.3a.1 (J.2.4) by VN**

| WHO CC | Like | Low |
|:-------|:----:|:---:|
| CDC | 96 (81%) | 22 (19%) |
| FCI | 73 (84%) | 14 (16%) |
| **Total** | **169 (82%)** | **36 (18%)** |

**A/Singapore/GP20238/2024-like Egg, 2a.3a.1 (J.2.4) by HI**

| WHO CC | Like | Low (≥ 8 fold) |
|:-------|:----:|:--------------:|
| CDC | 110 (85%) | 19 (15%) |
| CNIC | 368 (22%) | 1279 (78%) |
| FCI | 115 (44%) | 147 (56%) |
| NIID | 198 (88%) | 27 (12%) |
| VIDRL | 1184 (81%) | 269 (19%) |
| **Total** | **1975 (53%)** | **1741 (47%)** |

**A/Singapore/GP20238/2024-like Egg, 2a.3a.1 (J.2.4) by VN**

| WHO CC | Like | Low |
|:-------|:----:|:---:|
| FCI | 11 (13%) | 76 (87%) |
| **Total** | **11 (13%)** | **76 (87%)** |

*Source: [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

### Human Post-Vaccination Serum Analysis of A(H3N2) Viruses (CDC Data)

![Human post-vaccination serum analysis, CDC data]({{ site.baseurl }}/assets/images/presentations/p1/image32.png){: width="90%"}

Compared with the cell-propagated vaccine reference virus A/District of Columbia/27/2023 (J.2), post-vaccination geometric mean titers (GMTs) against viruses from subclades J.2.3 and K were significantly reduced across egg, cell, and recombinant vaccine platforms.

*Slide credit: Dr. Becky Kondor*

### A(H3N2) Integrated Genotype and Phenotype Analysis

![Integrated genotype-phenotype phylogenetic tree with antigenic heatmap]({{ site.baseurl }}/assets/images/presentations/p1/image33.png){: width="60%"}

The phylogenetic tree of A(H3N2) HA genes is combined with an antigenic characterization heatmap, showing how well ferret antisera to reference viruses recognize each circulating subclade.

*Data source: GISAID; [clades.nextstrain.org](https://clades.nextstrain.org/). Slide credit: Dr. Becky Kondor*

### A(H3N2) Circulating Subclades

- Multiple subclades with additional HA substitutions are co-circulating
- Ferret antisera to **A/District of Columbia/27/2023 (J.2)** show *reduced to poor* reactivity with viruses from HA subclades **J.2.3, J.2.4, and K**
- Ferret antisera to **A/Sydney/3549/2024-like (J.2.4)** show *reduced to poor* reactivity with viruses from HA subclade **J.2.3** but recognised most **J.2.4** viruses and many **K** viruses well

| Subclade | HA Structure | Representative Virus | Vaccine | Emerged |
|----------|:------------:|----------------------|---------|---------|
| **J.2** | <img src="{{ site.baseurl }}/assets/images/presentations/p1/image36a.png" alt="J.2 subclade HA structure" width="120"/> | A/District of Columbia/27/2023 | 2025 SH and 2025-26 NH | |
| **J.2.3** | <img src="{{ site.baseurl }}/assets/images/presentations/p1/image36b.png" alt="J.2.3 subclade HA structure" width="120"/> | | | Fall 2024 |
| **J.2.4** | <img src="{{ site.baseurl }}/assets/images/presentations/p1/image36c.png" alt="J.2.4 subclade HA structure" width="120"/> | A/Sydney/3549/2024 | 2026 SH | Summer 2024 |
| **K** | <img src="{{ site.baseurl }}/assets/images/presentations/p1/image36d.png" alt="K subclade HA structure" width="120"/> | A/Darwin/1415/2025 | 2026-27 NH | Summer 2025 |

*Slide credit: Dr. Becky Kondor*

### Influenza A(H3N2): Antiviral Susceptibility

{% include note.html content="**Neuraminidase inhibitors:** Of **4,458** influenza A(H3N2) viruses examined by genetic and/or phenotypic analyses, **two viruses** showed evidence of reduced susceptibility to NAIs; both had an **NA E119V** substitution." %}

<div class="alert alert-warning" markdown="1">
**Endonuclease inhibitors:** Of **4,828** A(H3N2) viruses examined by genetic and/or phenotypic analyses, **nine viruses** showed evidence of reduced susceptibility to baloxavir marboxil:

- 3 had a **PA I38T** substitution
- 3 had a **PA I38I/T** substitution
- 2 had a **PA I38I/M** substitution
- 1 had a **PA E199E/G** substitution
</div>

*Source: [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

---

## Influenza A(H3N2) Summary

### Phylogenetics of A(H3N2) HA Genes

- The vast majority of viruses belonged to one of the **J.2 subclades**, expressing HA **N122D** and **K276E** substitutions.
- HA genes have diversified with many subclades:
  - **J.2.2:** characterized by S124N
  - **J.2.3:** characterized by N158K, K189R, and S378N
  - **J.2.4:** characterized by T135K (a potential loss of an N-glycosylation site) and K189R
  - **K** (formerly designated as J.2.4.1): characterized by K2N, S144N (a potential addition of an N-glycosylation site), N158D, I160K, Q173R, T328A, and S378N
- During this reporting period, **subclade K** viruses were detected in all regions and predominated in many countries.
- Other J.2 subclades still circulated, notably **J.2 or J.2.3** in South America and **J.2.2 or J.2.4** in Africa and Asia.

### Antigenic Characteristics of A(H3N2) Viruses

- Post-infection ferret antisera raised against cell culture-propagated **A/District of Columbia/27/2023-like** and egg-propagated **A/Croatia/10136RV/2023-like** (clade 2a.3a.1, subclade J.2) viruses, representing the A(H3N2) component for the **NH 2025-2026** influenza vaccines, showed **poor recognition** of recently circulating subclade **J.2.3** (e.g., A/Netherlands/10685/2024), **J.2.4** (e.g., A/Sydney/1359/2024), and **K** (e.g., A/Darwin/1415/2025) viruses.
- Ferret antisera raised against reference viruses from **J.2.3** subclades showed good recognition of viruses expressing HA from J.2.3, but poor recognition of other subclades.
- Post-infection ferret antisera raised against cell culture-propagated **A/Sydney/1359/2024-like** and egg-propagated **A/Singapore/GP20238/2024-like** J.2.4 viruses, representing **SH 2026** influenza vaccines, recognised most J.2.4 viruses and many subclade K viruses well.
- However, **subclade K** viruses and J.2.4 viruses with HA substitutions F79V, S144N (addition of a potential N-glycosylation site), N158D, I160K, and T328A were better recognised by post-infection ferret antisera raised against cell culture-propagated **A/Darwin/1415/2025-like** and egg-propagated **A/Darwin/1454/2025-like** (subclade K) viruses.

### Human Serology Studies

- Human serology studies were conducted using serum panels by **HI** and **virus neutralization (VN)** assays with recently circulating A(H3N2) viruses with HA genes from subclades **J.2, J.2.2, J.2.3, J.2.4, J.2.5, and K**.
- Compared with titers against cell-propagated **A/District of Columbia/27/2023-like** vaccine reference viruses, post-vaccination HI GMTs or VN GMTs against many of the recent viruses in all subclades tested were **significantly reduced** in many serum panels.

{% include important.html content="**Recommendation:** The data supported recommending a cell-propagated **A/Darwin/1415/2025 (H3N2)-like (K)** virus and an egg-propagated **A/Darwin/1454/2025 (H3N2)-like (K)** virus as the A(H3N2) vaccine antigens for the **2026-2027 northern hemisphere**." %}

*Source: [VCM Information meeting](https://www.youtube.com/@who). Slide credit: Dr. Becky Kondor*

---

## The Analysis Process Never Stops

**Goal:** Create CVVs of emerging subclades for cell-based and egg-based vaccines ahead of Vaccine Consultation Meetings.

![CVV pipeline: identify emerging subclades, obtain clinical specimens, CVV isolation, generate and assess CVVs, distribute to collaborators]({{ site.baseurl }}/assets/images/presentations/p1/image40a.png){: width="90%"}

**Prioritization process:**

- New CVVs are created as needed for each type/subtype
- **Epidemiologic and virologic surveillance data drive prioritization**

*Slide credit: Dr. Becky Kondor*

---

## Seasonal Influenza Specimen Shipping Guidelines for CDC

**CDC can support up to 4 shipments a year.** Please contact [InfluenzaVirusSurveillance@cdc.gov](mailto:InfluenzaVirusSurveillance@cdc.gov) to initiate shipments.

### Recommended Timing of Shipments

1. One shipment ensuring receipt at CDC by **December 31, 2025** (coincides with the February VCM)
2. One shipment ensuring receipt at CDC between **April and June 2026**
3. One shipment ensuring receipt at CDC by **August 1, 2026** (coincides with the September VCM)
4. One shipment ensuring receipt at CDC between **October and November 2026**

### Ideal Specimens

- Influenza positive and SARS-CoV-2 negative original clinical specimens
- CT values **&lt; 28** for either InfA or InfB
- **0.5 mL** volume
- 30 recently collected (&lt; 6 weeks):
  - 10 A(H1N1)pdm09
  - 10 A(H3N2)
  - 10 B/Victoria

{% include warning.html content="**Reminder:** If you have influenza A unsubtypeables, immediately contact [flusupport@cdc.gov](mailto:flusupport@cdc.gov) for assistance." %}

*Slide credit: Dr. Becky Kondor*
