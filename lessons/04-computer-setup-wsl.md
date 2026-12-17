---
layout: page
title: Computer Setup (WSL)
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/04-computer-setup-wsl/
---

<p class="content-credit">Content developed by Ben Rambo-Martin and Kristine Lacek</p>

## Prerequisites

### 1.1 Check Your Windows Version

Select <kbd>⊞ Win</kbd> + <kbd>R</kbd>, type `winver`, and click **OK**.

{% include important.html content="**Requirement:** Windows 10 version 2004+ (Build 19041+) or Windows 11. Update via **Start → Settings → Windows Update → Check for updates** if needed." %}

### 1.2 What Is WSL?

WSL (Windows Subsystem for Linux) lets you run a full Linux environment directly on Windows without a virtual machine or dual-boot setup. **WSL2** is the recommended version — it uses a real Linux kernel and offers full system-call compatibility.

Key benefits:
- Run Linux command-line tools (bash, grep, sed, awk, etc.)
- Install and run bioinformatics software natively
- Access the Windows filesystem from Linux and vice-versa

---

## Install WSL2 and Ubuntu

### 2.1 Open PowerShell as Administrator

Right-click the **Start** button and select **Windows PowerShell (Admin)** or **Terminal (Admin)**.

![Open PowerShell as Administrator](https://cdcgov.github.io/MIRA/articles/images/powershell_open.png){: width="75%"}

### 2.2 Install WSL

Run the following command in PowerShell:

```powershell
wsl --install
```

{% include tip.html content="To paste into a terminal, use **right-click** instead of <kbd>Ctrl</kbd>+<kbd>V</kbd>." %}

{% include important.html content="If this command errors out, you may need to enable [virtualization](https://cdcgov.github.io/MIRA/articles/troubleshooting.html#virtualization-error)." %}

### 2.3 Restart Your Computer

Restart now before continuing to the next step.

### 2.4 Install Ubuntu 20.04

Reopen PowerShell **as Administrator** and run:

```powershell
wsl --set-default-version 2
wsl --install -d Ubuntu-20.04
```

{% include important.html content="If either command errors out, see the [WSL troubleshooting guide](https://cdcgov.github.io/MIRA/articles/troubleshooting.html#wsl-install-error)." %}

An Ubuntu terminal should open automatically:

![Ubuntu setup prompt](https://cdcgov.github.io/MIRA/articles/images/ubuntu_setub_1.png){: width="75%"}

---

## User Account Setup

### 3.1 Create Your WSL User Account

When the Ubuntu terminal opens for the first time:

1. Enter a **username** (exclusive to WSL) and press <kbd>Enter</kbd>.
2. Enter a **password** and press <kbd>Enter</kbd>.

{% include warning.html content="Choose a memorable password. If you forget it, you will need to reinstall Ubuntu." %}

A prompt will appear similar to:

![WSL command prompt](https://cdcgov.github.io/MIRA/articles/images/commandprompt_wsl.png){: width="75%"}

where `nbx0` is replaced by your username and `L349232` by your computer name.

### 3.2 Restart Your Computer

Restart one more time to finalize the setup.

---

## Post-Install Verification

### 4.1 Open Ubuntu

Search for **Ubuntu** in the Windows taskbar and click the app icon:

![Open Ubuntu from taskbar](https://cdcgov.github.io/MIRA/articles/images/ubuntu_open.png){: width="75%"}

### 4.2 Verify Your Installation

Run the following commands to confirm everything is working:

```bash
# Check Ubuntu version
lsb_release -a

# Check your username
whoami

# Check WSL version from PowerShell (open a separate PowerShell window)
# wsl --list --verbose
```

### 4.3 Verify Linux Mount in File Explorer

Windows 11 (and updated Windows 10) should automatically mount Linux in File Explorer.

![Linux in File Explorer](https://cdcgov.github.io/MIRA/articles/images/linux_file_explorer.png){: width="75%"}

{% include note.html content="If you **do not** see **Linux** in File Explorer, you need to [map the WSL network drive](https://cdcgov.github.io/MIRA/articles/troubleshooting.html#map-network-drive)." %}

### 4.4 Understanding Your File System

Inside WSL you have two main locations:

| Path | Description |
|------|-------------|
| `/home/<username>/` | Your Linux home directory (fast, native Linux filesystem) |
| `/mnt/c/` | Your Windows C: drive mounted inside Linux |

{% include tip.html content="**Best practice:** Store project files in your Linux home directory (`~/`) for best performance. Access Windows files via `/mnt/c/` when needed." %}

### 4.5 Useful References

- [Microsoft WSL Install Guide](https://docs.microsoft.com/en-us/windows/wsl/install)
- [WSL Troubleshooting](https://cdcgov.github.io/MIRA/articles/troubleshooting.html)
- [WSL FAQ](https://learn.microsoft.com/en-us/windows/wsl/faq)

