---
layout: page
title: Computer Environments
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/09-computer-environments/
---

<p class="content-credit">Content developed by Jared Johnson</p>

## Module Objectives

- Understand the fundamentals of virtual environments
- Understand basic use of environment management software (`venv` and `conda` / `mamba` / `pixi`)

---

## Slides

{% include slides.html src="/presentations/Presentation5_APHL_computer_environments.pdf" type="pdf" %}

---

## Computer Environment Basics

Use the interactive diagram below to learn more about how software and their dependencies are managed in a typical computing environment.

<div style="border: 1px solid #ccc; border-radius: 6px; padding: 12px;">
  {% include comp-env/diagram-1.html %}
</div>

### Key Terms

- **Operating system:** Software that manages the computer hardware (e.g., Ubuntu)
- **Software:** One or more executable scripts that perform tasks
- **Dependencies:** Required software components (e.g., Java, Python, Python modules)
- **Library:** A collection of dependencies (often software / language specific)

### System-Wide vs User-Specific Locations

| Location | Example paths | Who can modify it |
|---|---|---|
| **System-wide** (base environment) | `/usr/bin/python`, `/usr/lib/python` | Requires root-level privileges (`sudo`) |
| **User-specific** | `/home/$USER/.local/bin/script.py`, `/home/$USER/.local/lib/python` | Can be modified by the user |

### PATH Resolution

When you run a command, the operating system searches **system-wide** locations (e.g., `/usr/bin`) first, unless explicitly told otherwise. You can change the search order by modifying the `PATH` variable so that user-specific locations are searched first:

```bash
export PATH=/home/${USER}/.local/bin/:$PATH
```

Add this line to your `.bashrc` file to make it occur on login.

### Managing Dependencies with PATH

Dependencies can be managed by editing `PATH`, but this approach has drawbacks:

{% include warning.html content="Managing dependencies through PATH can get messy fast! Software can change behavior or break when a different version of a dependency is found first." %}

### Virtual Environments

**Virtual environments** help manage complex dependencies by keeping each set of software and dependencies isolated. Common environment management programs include:

- **venv** (Python-specific)
- **Conda / Mamba / Pixi** (universal)
- **Containers** (covered in [Containers and Registries]({{ site.baseurl }}/lessons/10-containers-registries/))

Each program manages environments very differently.

---

## Environment Management Programs

Managing software, dependencies, and environments on a single machine can quickly become complex, especially when different projects require different versions of the same package. Environment management programs help by creating and maintaining isolated environments, each with their own set of dependencies, so that changes in one project do not break another.

Many environment managers are language-specific - for example, `venv` and `pip` for Python, `renv` for R, `Bundler` for Ruby, and `Maven` or `Gradle` for Java. Others are more language-agnostic and can manage dependencies across multiple ecosystems - e.g., `conda`, `mamba`, and `pixi`. This module will focus on `venv` for lightweight Python environment management, and `conda` / `mamba` / `pixi` for more flexible, cross-language environment management.

### Venv

**Venv** is a lightweight, Python-specific environment management tool that facilitates the **isolation of Python libraries, NOT the Python executable**. It is restricted to the base operating system.

As shown in the diagram below, the `venv` does not change which Python executable is used. Instead, it changes the path to the Python module library.

<div style="border: 1px solid #ccc; border-radius: 6px; padding: 12px;">
  {% include comp-env/diagram-2.html %}
</div>

A `venv` environment directory has its own `bin/` and `lib/` folders, but the `python` in `bin/` points to the **same** base Python executable; only the `site-packages/` library is **different**:

```text
Base environment                Venv environment
/                               myenv/
└── usr/                        ├── bin/
    ├── bin/                    │   ├── python      (same as base)
    │   └── python              │   ├── pip
    └── lib/                    │   ├── activate
        └── python3.11/         │   └── ...
                                ├── lib/
                                │   └── python3.11/
                                │       └── site-packages/   (different)
                                ├── include/
                                └── pyvenv.cfg
```

#### Basic Usage

The code below shows an example of basic `venv` use on the command line.

```bash
# Create and activate environment
python -m venv myenv
source myenv/bin/activate

# Install modules
pip install "numpy<2" "pandas==1.5.0"

# Run script
python script.py

# Deactivate (close) environment
deactivate
```

#### Sharing Environments

Environments can be recreated with `venv` using `pip freeze`. This creates a list of module requirements that can be reinstalled with `pip`. See the example below:

```bash
# Create sharable requirements file
pip freeze > requirements.txt

# Install via requirements file
pip install -r requirements.txt
```

Example of `requirements.txt`:

```text
numpy==1.18
pandas==1.5.0
```

### Conda / Mamba / Pixi

Conda, Mamba, and Pixi support multiple languages (Python, Java, C++, etc.) and binaries. They manage **BOTH** the executables and their dependencies, but are still restricted to the base operating system.

As shown in the diagram below, `conda` (also `mamba` and `pixi`) changes both the Python executable and module library that is used, thus providing a more *isolated* environment.

<div style="border: 1px solid #ccc; border-radius: 6px; padding: 12px;">
  {% include comp-env/diagram-3.html %}
</div>

A Conda environment has its own executables **and** its own libraries, both **different** from the base environment:

```text
Base environment                Conda environment
/                               ~/miniconda3/envs/myenv/
└── usr/                        ├── bin/            (different)
    ├── bin/                    │   ├── python
    │   └── python              │   ├── samtools
    └── lib/                    │   ├── bcftools
        └── python3.11/         │   └── ...
                                ├── lib/            (different)
                                │   ├── libpython3.11.so
                                │   ├── libz.so
                                │   ├── libssl.so
                                │   └── ...
                                ├── include/
                                ├── share/
                                └── conda-meta/
```

#### Conda vs Mamba vs Pixi

The tables below outline key differences between each management tool.

| Feature | Conda | Mamba | Pixi |
|---|---|---|---|
| Initial release date | 2012 | 2019 | 2023 |
| Ecosystem | Conda | Conda | Conda + PyPI |
| Solver speed | Slow | Fast | Fast |
| Environment scope | Global / named | Global / named | Project-local |
| Config format | environment.yml | environment.yml | pixi.toml |
| Reproducibility | Medium | Medium | High |
| Drop-in replacement for Conda | — | Sometimes | No |

| Feature | Conda | Miniconda | Mamba | Micromamba |
|---|---|---|---|---|
| Drop-in replacement for Conda | — | Yes | Yes | No |
| Packages included | 600+ | 130+ | 89 | 0 |
| Approx. install size (GB) | 9.7 | 0.9 | 0.4 | 0.05 |

Source: [Anaconda or Miniconda?](https://www.anaconda.com/docs/getting-started/concepts/anaconda-or-miniconda)

- Miniconda is Conda but with fewer base packages
- Micromamba is an executable binary of Mamba with no base packages
- **Micromamba is recommended for most applications**

#### Micromamba Shell Configuration

Conda, Mamba, and Miniconda are not compiled — they rely on a Python interpreter and run in the current shell. Micromamba, on the other hand, is a compiled binary executable that requires no interpreter and runs in a subshell. **The subshell output must be interpreted by the current shell for changes to be applied to the environment!** Micromamba solves this by wrapping the binary in shell functions.

Add this to your `.bashrc` file to make this occur on login:

```bash
eval "$(micromamba shell hook --shell bash)"
```

#### Basic Usage

The code below shows an example of basic `conda` use on the command line. The same general approach also applies for `mamba` and `pixi`.

```bash
# Create and activate environment
conda create \
    -n myenv \
    python=3.10

conda activate myenv

# Install binaries & libraries
conda install \
    -c conda-forge \
    -c bioconda \
    samtools numpy pandas

# Run script
python script.py
samtools view alignment.bam

# Deactivate (close) environment
conda deactivate
```

#### Sharing Environments

Conda environments are shared via a YAML file that outlines all conda-managed packages and dependencies.

```bash
# Create sharable environment file
conda env export -n myenv > environment.yml

# Install via environment file
conda env create -f environment.yml
```

Example of `environment.yml`:

```yaml
name: myenv
channels:
  - bioconda
  - conda-forge
dependencies:
  - samtools=1.18=hd87286a_0
  - numpy=1.26.4=py311h64a7726_0
  - pandas=2.2.3=py311h7db5c69_1
```

---

## Practical

Continue to the [Computer Environments Practical]({{ site.baseurl }}/lessons/09b-comp-env-practical/).
