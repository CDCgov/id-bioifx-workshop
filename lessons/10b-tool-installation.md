---
layout: page
title: Bioinformatic Tool Installation
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/10b-tool-installation/
---

<p class="content-credit">Content developed by Jared Johnson</p>

## Module Objectives

- Install Nextstrain
- Install all other tools used in later modules into a single Micromamba environment

---

## Nextstrain

Install Nextstrain following the `Conda` runtime instructions on the [Nextstrain installation docs page](https://docs.nextstrain.org/en/latest/install.html#installation-steps).

---

## Other Software

### Install

Use the command below to create a new environment with `micromamba` and install the *other* software that will be used in future lessons.

```bash
micromamba create -n flu_env \
  -c bioconda \
  -c conda-forge \
  -c defaults \
  "sra-tools=3.4.1" \
  "samtools=1.1" \
  "nextflow=26.04.1" \
  --yes
```

### Verify

```bash
# activate the environment
micromamba activate flu_env

# check for installed tools
fasterq-dump -v
samtools
nextflow version -v

# deactivate the environment
micromamba deactivate
```
