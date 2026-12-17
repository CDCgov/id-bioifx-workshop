---
layout: page
title: Containers and Registries
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/10-containers-registries/
---

<p class="content-credit">Content developed by Ben Rambo-Martin</p>

## Module Objectives

- Understand what software containers are
- Know why containers are important in bioinformatics
- Recognize common container registries

---

## Slides

{% include slides.html src="/presentations/Presentation6_container_registries.html" %}

---

## Why Containers?

### The Problem

Bioinformatics often involves:

- Predominantly Linux-based tools
- Complex software stacks
- Conflicting dependencies
- Version mismatches
- "Works on my machine" issues

The result is hard-to-reproduce analyses and time lost debugging environments. The [Computer Environments]({{ site.baseurl }}/lessons/09-computer-environments/) module showed how `venv` and Conda help, but both are still restricted to the base operating system.

### What Is a Container?

A **container** is a lightweight, portable environment that includes the software, its dependencies, and the runtime. Think of it as *a self-contained package that runs the same anywhere*.

Containerization is a way to allocate resources on a system in a very compartmentalized way. Unlike `venv` or Conda environments, a container lets you specify whatever **operating system** you would like to use inside the container, whether or not it matches the host system.

### Containers vs Virtual Machines

| | Containers | Virtual machines |
|---|---|---|
| Size | Lightweight | Heavier |
| Startup | Fast | Slower |
| Operating system | Share the host operating system kernel | Full operating system per instance |
| Isolation | Individual software with dependencies included | A hypervisor partitions the host machine |

![Diagram comparing containers, which share the host kernel, with virtual machines, which each run a full guest operating system on a hypervisor]({{ site.baseurl }}/assets/images/containers-vs-vm.png){: width="75%"}

### Why Containers in Bioinformatics?

- Reproducibility across systems
- Easier sharing of tools and workflows
- Fewer dependency conflicts
- Usable on HPC, cloud, and local machines

---

## How Containers Work

### Key Definitions

- **Kernel:** The core of an operating system; manages processes, memory, files, networking, and hardware. Containers share the host's kernel, which is why they are lightweight. Linux containers need a Linux kernel (macOS and Windows use a hidden Linux VM).
- **Daemon:** A background process that runs continuously, waiting for requests. Docker runs a daemon (`dockerd`); Podman and Apptainer are *daemonless* and run containers directly.
- **Runtime:** The software that actually starts and runs a container.
  - **High-level runtime** (e.g., containerd): manages the full lifecycle (pulling images, storage, networking), then delegates to a low-level runtime
  - **Low-level runtime** (e.g., runc, crun, Apptainer runtime): talks to the kernel to create the isolated container process

### Core Components of a Container System

| Layer | Role | Examples |
|---|---|---|
| **Container engine** | User-facing CLI / API | Docker, Podman, Apptainer |
| **High-level runtime** | Daemon managing the lifecycle (pull, store, run) | containerd (used by Docker), Podman (daemonless) |
| **Low-level runtime** | Spawns the actual container process | runc, crun, Apptainer runtime |
| **Linux VM layer** (macOS / Windows only) | Provides the Linux kernel containers need | Lima, Docker Desktop VM, Podman Machine, WSL2 |

![Layers of a container system: engine, high-level runtime, low-level runtime, and Linux VM layer]({{ site.baseurl }}/assets/images/containers-compnent-layers.png){: width="50%"}

### Images vs Containers

- **Image:** A blueprint; a binary snapshot of the software and its environment
- **Container:** A running instance of an image

{% include tip.html content="You *run* containers from images." %}

![Pulling a container image from a registry]({{ site.baseurl }}/assets/images/containers-images-pull.png){: width="75%"}

![A container image stored locally]({{ site.baseurl }}/assets/images/containers-images.png){: width="75%"}

![A running container created from an image]({{ site.baseurl }}/assets/images/containers-images-container.png){: width="75%"}

### Popular Container Tools

| Tool | Notes |
|---|---|
| **Docker** | Requires root (admin) access |
| **Podman** | Rootless "drop-in" replacement for Docker |
| **Singularity / Apptainer** | Designed for HPC; works on shared systems |

There are advantages and disadvantages to each. Depending on the IT and security restrictions at your site, access to certain container software may be limited, so one tool may be a better fit for your organization than another. Other options exist as well, such as Amazon ECR for cloud-hosted images.

![Popular container tools: Docker, Podman, and Singularity / Apptainer]({{ site.baseurl }}/assets/images/containers-popular-brands.png){: width="60%"}

### The Open Container Initiative (OCI)

The **OCI** defines open standards for containers:

- **Image Spec:** how images are built
- **Runtime Spec:** how containers run
- **Distribution Spec:** how registries share images

Why it matters:

- The same image works across Docker, Podman, and Apptainer
- No vendor lock-in
- Apptainer can pull images from Docker Hub because they all follow OCI

Be cautious of non-OCI formats:

- Singularity-only `.sif` files with no OCI source (hard to audit or rebuild)
- Tarball "containers" with no manifest or recipe
- VM images (`.ova`, `.vmdk`): these are virtual machines, not containers

---

## Container Registries

A **container registry** is a storage location for container images. Registries let you:

- Share tools easily
- Access pre-built environments
- Version control software stacks
- Support reproducible workflows

Common registries:

- [Docker Hub](https://hub.docker.com/)
- [Quay.io](https://quay.io/)
- GitHub Container Registry (`ghcr.io`)
- Amazon Elastic Container Registry (ECR)

### Typical Workflow

1. Find a container in a registry
2. Pull or download the image
3. Run your analysis using the container

![CDCgov container images on Docker Hub]({{ site.baseurl }}/assets/images/containers-dockerhub-cdcgov.png){: width="75%"}

### Versioning

Versions are specified in container names / tags as a convention for noting which version of a software is in that container. For example:

- `cdcgov/mira-nf:v2.1.1`
- `cdcgov/irma-core:v0.9.1`
- `cdcgov/IRMA:v1.3.2`
- `cdcgov/DAIS-ribosome:v1.7.0`
- `cdcgov/mira-oxide:v1.5.4`
- `cdcgov/nextclade:v3.21.2`

The `latest` tag is less useful than specific semantic versioning (e.g., `1.1.0`), which is easier to track and revert. `latest` must be assigned manually, and authors do not always keep it up to date, which can lead to problems downstream.

{% include warning.html content="**Avoid `latest`: pin a specific version for reproducible work.**" %}

---

## Running Containers

### How Containers Run

| Mode | Example | Description |
|---|---|---|
| **Ephemeral** (most common in bioinformatics) | `docker run --rm` | Container starts, runs a task, then is automatically removed. Ideal for pipelines: each step gets a fresh, clean environment. |
| **Interactive** | `docker run -it ubuntu bash` | Opens a shell inside the container to explore or debug. Useful for testing tools, inspecting files, or troubleshooting. |
| **Background (detached)** | `docker run -d nginx` | Container runs as a long-lived service (e.g., a database or web server) and returns you to your terminal. Less common in bioinformatics, but used for shared services like Galaxy or JupyterHub. |

In `-it`, the `i` stands for **interactive** and the `t` for a **pseudo-TTY**, which offers basic input / output. Containers can also be called with a specific command to run. Removing containers that are no longer running saves space on your system; persistent (non-removed) containers can be started again, and any changes made during a session remain.

### Volumes

By default, containers are isolated environments: data created inside a container disappear when the container does. Output written to standard out remains, but files must be captured in a **volume** that is mounted from the host system into the container:

```bash
-v $PWD:/data
```

This mounts the current working directory (`$PWD`) on the host onto `/data` inside the container. Data generated in or moved to the volume persist on the host even after the container has been deleted.

### User and Group IDs

By default, Docker containers run as the **root** user, so any files created from within the container are owned by root and the local user may not be able to do much with them. The `-u` flag sets the container's user and group based on the user and group of the local machine, resulting in the correct file ownership:

```bash
docker run --rm -v $PWD:/data -u $(id -u):$(id -g) staphb/<name-of-docker-image>:<tag> <command> <--flags --go --here>
```

### Workflow Integration

Containers are standard in modern pipelines:

- Nextflow
- Snakemake
- CWL / WDL

**Nextflow** automatically pulls containers and runs each step in its own environment.

![Containers in a workflow pipeline]({{ site.baseurl }}/assets/images/containers-workflow.png){: width="75%"}

---

## Container Security

### Why Security Matters

- Containers can run arbitrary code
- Images may include unknown or outdated software
- Risks are higher in shared environments such as HPC or cloud systems

{% include important.html content="Treat containers like executable software." %}

### Use Trusted Sources

Good sources:

- Official tool images
- BioContainers
- CDCgov Docker Hub
- Reputable institutions (e.g., StaPH-B)

{% include important.html content="Look for clear versioning, documentation, and active maintenance." %}

Red flags:

- No documentation
- Only `latest` tags
- Unknown publishers
- Images requiring unnecessary privileges

### Root vs Rootless Containers

- **Root** (default Docker): elevated privileges; risky on shared systems
- **Rootless:**
  - **Podman:** rootless by default; drop-in replacement for Docker commands
  - **Apptainer:** rootless by design; runs containers as simple user-space processes

HPC systems usually restrict root access, which is why Apptainer and Podman are preferred in research computing.

![Running whoami with and without sudo (root privileges)]({{ site.baseurl }}/assets/images/whoami-sudo.png){: width="60%"}

### Best Practices for Users

- Use trusted registries, such as CDCgov Docker Hub or BioContainers
- Prefer rootless containers on shared systems
- Pin versions; avoid `latest` tags in workflows
- Be cautious with unknown images
- Understand where your data are mounted (`--volume` or `-v` flags)

---

## Example: Running MIRA-NF with Docker

Run a trusted container with **Docker**:

```bash
docker run \
  --rm \
  -u $(id -u):$(id -g) \
  -v ${PWD}:/data \
  cdcgov/mira-nf:v2.1.1 \
  nextflow run /MIRA-NF/main.nf \
    -profile mira_nf_container \
    --input /data/samplesheet.csv \
    --runpath /data \
    --outdir /data/mira-output \
    --e Flu-Illumina \
    --nextclade true
```

| Line | Meaning |
|---|---|
| `docker run` | Run a container |
| `--rm` | Remove the container after it exits |
| `-u $(id -u):$(id -g)` | Run as your user ID; avoids root-owned output files |
| `-v ${PWD}:/data` | Mount the current directory into `/data` inside the container |
| `cdcgov/mira-nf:v2.1.1` | Pinned image version from CDCgov Docker Hub |
| `nextflow run /MIRA-NF/main.nf` | Execute the MIRA-NF Nextflow pipeline inside the container |
| Remaining lines | Pipeline arguments: samplesheet, input / output paths, assay type, and Nextclade flag |

---

## Common Bioinformatics Tools

The following common bioinformatics tools are used later in the workshop (see [Bioinformatic Tool Installation]({{ site.baseurl }}/lessons/10b-tool-installation/)):

- **bcl2fastq:** Illumina software for creating FASTQ files from BCL files (cluster images to sequence); demultiplexing
- **Dorado:** Basecalling of ONT reads from FAST5 files; demultiplexing, alignment, trimming, correction, and polishing
- **FastQC, MultiQC, and NanoPlot:** Quality control software for viewing sequencing data associated with sample quality: aggregate Q scores across reads, expected distribution of bases, visualizing adapter removal, and visual representations of sequencing quality
- **Kraken2:** Classifies reads to the most specific level of certainty within a taxonomic ranking scheme; dependent on a database
- **SRA Toolkit:** Tools and libraries for using data in the INSDC Sequence Read Archives (SRA); downloads NCBI data from the command line using SRA accession numbers (basic commands: `prefetch`, `fasterq-dump`)
- **Samtools:** A set of tools for analyzing and working with sequencing data
  - **Samtools:** reading, writing, indexing, viewing, and editing SAM, BAM, and CRAM files
  - **BCFtools:** reading and writing BCF2, VCF, and gVCF files; filtering and calling SNPs and short indels
  - **HTSlib:** a C library for reading and writing high-throughput sequencing data
- **Nextstrain:** A set of tools to create phylogenies and visualize genomic sequencing data; can build a visualization with in-house data or use a preconfigured build
  - **Augur:** filter, align, build, refine, and export trees
  - **Auspice:** visualization program for viewing trees and metadata overlays
- **Nextflow:** Runs containers in orchestrated ways to build pipelines that optimize parallelization and generate data faster and more reproducibly
  - Modular for ease of updating and changing
  - Workflow tracking for troubleshooting and quality assurance
  - Config files for maintaining pipeline variables
  - **nf-core** is a set of best practices for coding with, using, and contributing to Nextflow
- **Docker, Apptainer, Podman:** Software that runs containers; based on security restrictions, one may be a better fit for your organization

---

## Practical Exercises

These exercises walk you through installing Docker Desktop, configuring resources, running containers in different modes, and learning how volumes work.

All `docker` commands can be run from the terminal in VS Code.

### Exercise 1 — Install and Configure Docker Desktop

<div class="exercise-block" markdown="1">

#### 1.1 Install Docker Desktop

1. Download Docker Desktop from [https://www.docker.com/products/docker-desktop/](https://www.docker.com/products/docker-desktop/)
2. Run the installer.
   - **Windows:** ensure **Use WSL 2 instead of Hyper-V** is checked.
   - **macOS:** choose the correct chip (Apple Silicon or Intel).
   - **Linux:** Docker Desktop is optional — you can install the Docker Engine directly instead (see [docs.docker.com/engine/install](https://docs.docker.com/engine/install/)).
3. After installation, Docker Desktop will start automatically. On Windows you may need to log out and back in.

#### 1.2 Verify the Backend

**Click your operating system below for platform-specific instructions:**

<details class="os-select" markdown="1">
<summary><strong>Windows</strong></summary>

Open Docker Desktop → **Settings** → **General** and confirm:

- ✅ **Use the WSL 2 based engine** is enabled

Then open **Settings** → **Resources** → **WSL integration** and confirm:

- ✅ Your Ubuntu distribution is toggled **on**

</details>

<details class="os-select" markdown="1">
<summary><strong>macOS</strong></summary>

Docker Desktop on macOS uses a built-in Linux VM automatically — no extra configuration is needed. Open Docker Desktop → **Settings** → **General** and confirm it is running.

</details>

<details class="os-select" markdown="1">
<summary><strong>Linux</strong></summary>

If using Docker Engine (no Desktop), verify the daemon is running:

```bash
sudo systemctl status docker
```

If using Docker Desktop for Linux, open it and confirm it is running.

</details>

Verify from your terminal (all platforms):

```bash
docker info 2>/dev/null | grep -i "storage driver\|operating system\|server version"
```

You should see output referencing your Linux distribution (or the Docker VM) and `overlay2` storage.

#### 1.3 Allocate Resources

**Click your operating system below for platform-specific instructions:**

<details class="os-select" markdown="1">
<summary><strong>Windows (WSL2)</strong></summary>

Docker Desktop on WSL2 shares memory and CPU with the WSL2 VM.

First, check how much RAM and how many CPUs your host machine has. Open **PowerShell** and run:

```powershell
# Total physical memory (GB)
[math]::Round((Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory / 1GB)

# Total logical processors
(Get-CimInstance Win32_ComputerSystem).NumberOfLogicalProcessors
```

Use these numbers to calculate \~80% for each (e.g., 16 GB → 13 GB, 8 CPUs → 6).

Now edit (or create) the WSL config file **from PowerShell or cmd**:

```powershell
notepad %USERPROFILE%\.wslconfig
```

Add the following (replace the values with your \~80% calculations):

```ini
[wsl2]
memory=13GB
processors=6
```

For example, on a machine with 16 GB RAM and 8 CPUs, the above allocates \~80% of each.

Save the file, then restart WSL from PowerShell:

```powershell
wsl --shutdown
```

Reopen your WSL2 terminal and verify:

```bash
nproc        # available CPUs
free -g      # available memory in GB
```

</details>

<details class="os-select" markdown="1">
<summary><strong>macOS</strong></summary>

Open Docker Desktop → **Settings** → **Resources** → **Advanced**.

Set CPUs and Memory to \~80% of your system (e.g., 6 CPUs and 13 GB on a 8-core / 16 GB machine).

Click **Apply & Restart**.

Verify from your terminal:

```bash
docker info 2>/dev/null | grep -i "cpus\|memory"
```

</details>

<details class="os-select" markdown="1">
<summary><strong>Linux</strong></summary>

Docker Engine on Linux uses host resources directly — no VM layer, no resource limits by default. Your containers can access all available CPUs and memory.

Verify:

```bash
nproc        # available CPUs
free -g      # available memory in GB
```

</details>

</div>

### Exercise 2 — Running Containers: Detached, Ephemeral, and Interactive

<div class="exercise-block" markdown="1">

In this exercise you will run the same Ubuntu container three different ways and observe the differences.

#### 2.1 Check Baseline Resource Usage

Before running anything, check that Docker is running and note your resource baseline:

```bash
docker info 2>/dev/null | grep -iE "cpus|memory"
```

#### 2.2 Run a Container in Detached (Background) Mode

Start an Ubuntu container that allocates a large block of memory in the background:

```bash
docker run -d --name mem-test --shm-size=512m ubuntu:24.04 \
  bash -c "dd if=/dev/zero of=/dev/shm/blob bs=1M count=500 && sleep 300"
```

<details class="collapsible-md" markdown="1">
<summary><strong>FYI: What is <code>dd</code> and <code>--shm-size</code>?</strong></summary>

`dd` (data duplicator) copies data block-by-block. Here it reads 500 one-megabyte blocks of zeros (`if=/dev/zero`) and writes them to `/dev/shm/blob` (`of=`), a RAM-backed filesystem inside the container — effectively allocating 500 MB of memory. The container then sleeps for 5 minutes so you can observe the usage.

`--shm-size=512m` increases the container's shared memory (`/dev/shm`) from Docker's default of 64 MB to 512 MB. **You will rarely need this flag in practice** — it is only required here because we are deliberately writing a large file to `/dev/shm` to simulate memory usage. Normal bioinformatics workflows do not use `/dev/shm` and do not need this flag.

</details>

Check that the container is running:

```bash
docker ps
```

Check host resource usage again with `docker stats`:

```bash
docker stats --no-stream
```

Compare the memory usage to your baseline.

#### 2.3 Stop and Remove the Detached Container

```bash
docker stop mem-test && docker rm mem-test
```

Verify the container is gone:

```bash
docker ps -a | grep mem-test
```

Check that no containers are running:

```bash
docker ps
```

The list should be empty — only the header row is printed.

#### 2.4 Run the Same Workload Ephemerally

The `--rm` flag tells Docker to automatically delete the container when it exits. This is the most common mode in bioinformatics — no leftover containers to clean up.

```bash
docker run --rm --name mem-test-ephemeral --shm-size=512m ubuntu:24.04 \
  bash -c "dd if=/dev/zero of=/dev/shm/blob bs=1M count=500 && echo 'Done — container will self-destruct'"
```

After the command finishes, verify the container no longer exists:

```bash
docker ps -a | grep mem-test-ephemeral
```

Nothing is returned — the container was automatically removed.

#### 2.5 Run the Same Container Interactively

The `-it` flags give you an interactive terminal inside the container:

```bash
docker run --rm -it --shm-size=512m ubuntu:24.04 bash
```

You are now **inside** the container. Your prompt will look like:

```text
root@ac1d39fb4bc6:/#
```

`ac1d39fb4bc6` is a randomly generated `hostname` Docker assigned to the container. You will have a different string of characters.

Try some commands:

```bash
# Check the OS
echo "os INFORMATION:"
cat /etc/os-release | head -3
echo "------------------------"

# Run the same memory workload manually
echo "dd COMMAND OUTPUT:"
dd if=/dev/zero of=/dev/shm/blob bs=1M count=500 && echo "Done"
echo "------------------------"

# See what's in the filesystem
echo "ls COMMAND OUTPUT:"
ls /
echo "------------------------"

# Exit the container (it will be removed because of --rm)
exit
```

After exiting, verify the container is gone:

```bash
docker ps -a
```

Although the container is removed, the **image** (`ubuntu:24.04`) is still stored on your host. Docker caches images so they don't need to be downloaded again:

```bash
docker images
```

You should see `ubuntu` with tag `24.04` listed — it will be reused the next time you run a container from that image.

#### 2.6 The Docker Daemon Uses Resources Even When Idle

Even with **no containers running**, the Docker daemon (and on macOS/Windows, its Linux VM) consumes CPU and memory on your host.

Check processes on your host **with Docker Desktop running** and no containers:

<details class="os-select" markdown="1">
<summary><strong>Windows (WSL2)</strong></summary>

From **PowerShell** (not WSL):

```powershell
# Check the WSL2 VM memory usage
Get-Process vmmem -ErrorAction SilentlyContinue | Select-Object Name, @{N='Memory (MB)';E={[math]::Round($_.WorkingSet64/1MB)}}

# Check Docker Desktop processes
Get-Process *docker* | Select-Object Name, @{N='Memory (MB)';E={[math]::Round($_.WorkingSet64/1MB)}}
```

The `vmmem` process is the WSL2 VM — it often holds **several GB** of memory even when idle.

</details>

<details class="os-select" markdown="1">
<summary><strong>macOS</strong></summary>

```bash
# Check Docker VM memory usage (in MB)
ps aux | grep -i "com.docker" | grep -v grep | awk '{sum += $6} END {printf "Docker total: %d MB\n", sum/1024}'
```

</details>

<details class="os-select" markdown="1">
<summary><strong>Linux</strong></summary>

```bash
# Check dockerd and containerd memory usage
ps -eo pid,rss,comm | grep -E "dockerd|containerd" | awk '{printf "%s\t%d MB\t%s\n", $1, $2/1024, $3}'
```

</details>

**Recommendation:** When you are not using containers, quit Docker Desktop (macOS/Windows) or stop the Docker service (Linux) to free those resources:

- **macOS:** Right-click the Docker icon in the menu bar → **Quit Docker Desktop**
- **Windows:** Right-click the Docker icon in the system tray → **Quit Docker Desktop**. Then also shut down WSL2 from PowerShell — the `vmmem` process will continue holding memory even after Docker Desktop is closed:
  ```powershell
  wsl --shutdown
  ```
- **Linux:**
  ```bash
  sudo systemctl stop docker
  ```

Restart it when you need containers again.

</div>

### Exercise 3 — Understanding Volumes

<div class="exercise-block" markdown="1">

Containers are **ephemeral** by default — any files created inside a container disappear when it is removed. **Volumes** (bind mounts) let you connect a host directory to a path inside the container so data persists.

#### 3.1 Without a Volume — Data Does NOT Persist

Run a container that creates a file, then exits:

```bash
docker run --rm ubuntu:24.04 \
  bash -c "echo 'hello from inside the container' > /tmp/output.txt && cat /tmp/output.txt"
```

You will see `hello from inside the container` printed. But the file is gone — it only existed inside the container:

```bash
ls /tmp/output.txt 2>/dev/null || echo "File does not exist on host"
```

#### 3.2 With a Volume — Data Persists on the Host

Create a working directory and mount it into the container with `-v`:

```bash
mkdir -p ~/container-test

docker run --rm -v ~/container-test:/data ubuntu:24.04 \
  bash -c "echo 'hello from inside the container' > /data/output.txt && cat /data/output.txt"
```

Now check the host — the file persists:

```bash
cat ~/container-test/output.txt
```

You should see `hello from inside the container`.

#### 3.3 Writing Output to a Mounted Volume

A more realistic example — generate data inside the container and save it to the host:

```bash
docker run --rm -v ~/container-test:/data ubuntu:24.04 \
  bash -c "date > /data/timestamp.txt && hostname >> /data/timestamp.txt && echo 'Wrote timestamp and hostname'"
```

Inspect the output on the host:

```bash
cat ~/container-test/timestamp.txt
```

Notice the hostname is the **container ID**, not your host — confirming the command ran inside the container, but the output file is on your host.

#### 3.4 Interactive Exploration of Volumes

Enter a container interactively with the volume mounted:

```bash
docker run --rm -it -v ~/container-test:/data ubuntu:24.04 bash
```

Inside the container:

```bash
# See the mounted directory
echo "\`ls /data\` COMMAND OUTPUT:"
ls /data
echo "---------------"

# The files you created earlier are here
echo "\`cat /data/output.txt\` COMMAND OUTPUT:"
cat /data/output.txt
echo "---------------"

# Create another file
echo "\`echo "created interactively" > /data/interactive.txt\` COMMAND RUN"
echo "created interactively" > /data/interactive.txt
echo "---------------"

# Exit
exit
```

Verify on the host:

```bash
cat ~/container-test/interactive.txt
```

#### 3.5 Clean Up

```bash
rm -r ~/container-test
```

</div>

### Summary

| Mode | Flags | Container after exit | Use case |
|------|-------|---------------------|----------|
| Detached | `-d` | Remains (must `docker rm`) | Long-running services |
| Ephemeral | `--rm` | Automatically removed | Pipeline steps, one-off tasks |
| Interactive | `--rm -it` | Automatically removed | Debugging, exploring tools |

| Volume | Flag | Data after exit |
|--------|------|-----------------|
| No mount | *(none)* | Lost |
| Bind mount | `-v /host/path:/container/path` | Persists on host |
