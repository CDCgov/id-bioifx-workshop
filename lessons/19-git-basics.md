---
layout: page
title: Git Basics with VS Code
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/19-git-basics/
---

<p class="content-credit">Content developed by Ben Rambo-Martin</p>

This exercise walks you through the basic Git workflow using VS Code's **Source Control** tab and GitHub's web interface. By the end, you will have cloned a repository, created a branch, made changes, and merged them back.

## Module Objectives

- Introduce VS Code
- Introduce version control and Git
- Introduce Markdown for note taking
- Distribute the [Markdown Cheat Sheet (PDF)]({{ site.baseurl }}/assets/pdfs/Markdown%20Cheat%20Sheet.pdf)
- Windows users: install WSL (see [Computer Setup: WSL]({{ site.baseurl }}/lessons/04-computer-setup-wsl/))
- Install VS Code and complete a full Git workflow: clone, branch, edit, commit, push, and merge

---

## Slides

{% include slides.html src="/presentations/Presentation0_git-vscode-markdown-FINAL.pdf" type="pdf" %}

---

## VS Code

Professional programmers often use an **Integrated Development Environment (IDE)** to write code, browse files, and run programs all in the same window.

- **Visual Studio Code (VS Code)** is a free application from Microsoft
- Runs on Windows, Mac, and Linux — Windows users will run it on WSL
- Supports all popular coding languages
- Additional plugins (extensions) expand functionality
- As you write code, VS Code offers suggestions, catches errors, and highlights your code in color to make it easier to read and understand
- VS Code is one of the most widely used IDEs ([Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/technology#1-dev-id-es))

---

## Git

**Git** is version control software running on your local machine. It tracks changes to files over time.

- Designed for collaboration
  - Multiple people can work on the same codebase
  - Features like issues and milestones allow collaborators to share to-dos and track problems
  - Think of it like a shared document (Microsoft Office, Google Docs)
- Keeps a history of your work: see what changed, when, and why
- Common in bioinformatics: pipelines, scripts, documentation, and workflows
- GitLab and GitHub are the most common cloud repositories

### Core Git Concepts

| Concept | Description |
|---------|-------------|
| **Repository (repo)** | A project tracked by Git |
| **Commit** | A saved snapshot of changes with a message |
| **Branch** | A parallel version of the code for development or testing |
| **Remote repository** | Shared copy on platforms like GitHub or GitLab |

### Common Git Commands

**Create or get a repository:**

```bash
git init              # start a repo
git clone <repo>      # copy an existing repo
```

**Track and save changes:**

```bash
git status                # see changes
git add <file>            # stage changes
git commit -m "message"   # save snapshot
```

**Sync with others:**

```bash
git pull   # get updates
git push   # share your changes
```

**Merge or pull request:** combine your changes with the `main` branch. In this workshop, pull requests are created on the GitHub website (see the hands-on steps below).

### Git Issues and Milestones

**Issues** (on the GitHub/GitLab website) are a to-do list. You can:

- Search
- Assign
- Label
- Leave comments and hold a conversation
- `@` other users
- "Close" an issue when complete

**Milestones** are a collection of issues. Use them to:

- Bin related issues
- Track overall progress

---

## Markdown

**Markdown** is a simple way to format text using plain, readable symbols like asterisks and hashtags.

- No special software needed — it can be written in any basic text editor
- Very easy to learn, with a minimal set of rules
- Used widely across the web, including GitHub, blogs, and note-taking apps
- Automatically converts into clean, formatted web pages or documents when rendered
- Markdown files end with the extension `.md`

### Markdown Syntax

| Syntax | Result |
|--------|--------|
| `# Heading 1`, `## Heading 2`, `### Heading 3` | Headings (more pound signs = smaller; 1 is biggest) |
| `**bold text**` | **bold text** |
| `*italicized text*` | *italicized text* |
| `> blockquote` | Indented quote block |
| `- bullet point` | Bulleted list |
| `1.` `2.` `3.` at the start of lines | Ordered list |
| `` `inline code` `` | `inline code` |
| ```` ``` ```` on its own line | Opens and closes a fenced code block |
| `[link text](url)` | A clickable link |
| `![alt text](image.jpg)` | An embedded image (same as a link, but with `!`) |
| `---` | A horizontal dividing line |

See the [Markdown Cheat Sheet (PDF)]({{ site.baseurl }}/assets/pdfs/Markdown%20Cheat%20Sheet.pdf) for a printable reference.

### Markdown in VS Code

- Open a `.md` file in VS Code
- Click the preview icon (magnifying glass) in the top-right of the editor to render a preview

### Git Renders Markdown

GitHub and GitLab render Markdown automatically in:

- README files
- Git issues
- Comments
- Documentation
- Even the website for this course was written in Markdown!

### Note-Taking with Markdown

- This week, take notes in VS Code with Markdown
- It is worthwhile practice for future reporting
- A cleaner way to write notes about code and commands
- You can commit notes to Git, where they can be backed up daily
- Collaborate on and combine notes with others from your lab
- In the practical, open a new file called `Day1_notes.md`

---

## Hands-on: Git Workflow in VS Code

### Prerequisites

- [VS Code](https://code.visualstudio.com/) installed (if you are on a Windows machine without WSL (Ubuntu), have a trainer help you through the install)
- [Git](https://git-scm.com/) installed
- A GitHub account with access to your institute's repository

### 1. Clone the Repository

1. Open VS Code.
2. Click the **Source Control** tab in the left sidebar (the icon that looks like a branching graph).

   ![VS Code Source Control tab on the left sidebar displaying the Clone Repository button, with the interface ready for repository cloning]({{ site.baseurl }}/assets/images/vscode-git-source-control.png){: width="80%"}
3. If no folder is open, you will see a **Clone Repository** button. Click it.

   ![VS Code Source Control tab showing the Clone Repository button]({{ site.baseurl }}/assets/images/vscode-git-source-control-clone.png){: width="80%"}
4. Paste your institute's repository URL (e.g., `https://github.com/cdcent/your-repo.git`) into the input box that appears at the top of the window.

   ![Repository URL pasted into the VS Code clone input box at the top of the window]({{ site.baseurl }}/assets/images/vscode-git-source-control-clone-repo.png){: width="80%"}
5. Choose a local folder to clone into and click **Select as Repository Destination**. Below, I have created a folder on my Desktop called `github-repos` to store all my cloned repositories.

   ![Folder picker with a github-repos folder selected as the repository destination]({{ site.baseurl }}/assets/images/vscode-git-source-control-clone-repo-location.png){: width="80%"}
6. When prompted, click **Open** to open the cloned repository in VS Code. It will ask you if you trust the publisher of the repository — click **Yes, I trust the authors**.

   ![Cloned repository opened in VS Code]({{ site.baseurl }}/assets/images/vscode-git-source-control-clone-repo-landing.png){: width="80%"}

### 2. Create a Branch

1. In the **Source Control** tab, click the "branch" icon beside "main" at the top of the **REPOSITORIES** panel.

   ![Branch icon beside main in the REPOSITORIES panel of the Source Control tab]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch.png){: width="80%"}
2. Your cursor will move to the input box at the top of the window. Type in a name for your new branch, hit `Enter`.

   ![Input box at the top of VS Code for entering a new branch name]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-create.png){: width="80%"}
3. VS Code will create the branch and switch to it automatically. "Publish" the branch to GitHub by clicking the **Publish Branch** button that appears in the status bar at the bottom of the window.

   ![Publish Branch button in VS Code]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-publish.png){: width="80%"}

### 3. Edit the README

1. Click the **Explorer** tab in the left sidebar to view your files.
2. Click the `README.md` file to open it.
3. Make a change in the file, for example:

   ![README.md open in the VS Code editor before editing]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-edit-readme1.png){: width="80%"}

   - Line 16: "Scientist Maintainers" to "Chilean Scientists"
   - Line 23: "CDC Collaborators" to "CDC Scientists"

   ![README.md in the VS Code editor after editing the contributor headings]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-edit-readme2.png){: width="80%"}

4. Save the file (`Ctrl+S` / `Cmd+S`).

### 4. Stage, Commit, and Push Changes

1. Click the **Source Control** tab in the left sidebar.
2. You should see `README.md` listed under the **Changes** section. Clicking on this file will display a "diff" view showing your changes. Red highlights indicate removed text, and green highlights indicate added text.
3. Hover over `README.md` and click the **+** (Stage Changes) icon to move it to the **Staged Changes** section.
4. Type a commit message in the **Message** text box at the top of the Source Control panel, e.g., `updated heading of local and cdc contributors`.
5. Click the **Commit** button (checkmark icon) to commit your staged changes.

   ![Staged README.md with a commit message and the Commit button in the Source Control panel]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-commit.png){: width="80%"}
6. The blue button will now say **Sync Changes**. Click it to push your commit to GitHub. You may be prompted to sign in to GitHub if you haven't already.

   ![Sync Changes button in the Source Control panel after committing]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-commit-push.png){: width="80%"}

### 5. Create a Pull Request and Merge (GitHub Website, not VS Code)

1. Open your web browser and navigate to your repository on [github.com](https://github.com).
2. Click on the **Branches** tab, then find your branch in the list and click the three dots next to it and click **New pull request**.

   ![Branches link on the GitHub repository page]({{ site.baseurl }}/assets/images/github-branches-link.png){: width="80%"}

   ![Branch menu on GitHub with the New pull request option]({{ site.baseurl }}/assets/images/github-branches-link-pull-request.png){: width="80%"}
3. Review the changes, add a title and description if needed, then click **Create pull request**.

   ![GitHub pull request form with the Create pull request button]({{ site.baseurl }}/assets/images/github-branches-link-pull-request-create.png){: width="80%"}
4. For these workshop repos, CDC administrators will complete the merge.

### 6. Pull the Merged Changes Locally

1. Back in VS Code, click the **Source Control** tab. Click the "branch" icon at the top of the **REPOSITORIES** panel to switch branches. Select `main` to switch back to the main branch.

   ![Branch picker in VS Code with main selected]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-main.png){: width="80%"}
2. Click **Sync Changes** to pull the latest changes from GitHub, which will include the merged changes from your branch.

   ![Sync Changes button on the main branch in VS Code]({{ site.baseurl }}/assets/images/vscode-git-source-control-branch-main-sync.png){: width="80%"}

{% include tip.html content='Click the "sync" icon regularly to keep your local repository up to date with GitHub, especially if others are also making changes.' %}

You have now completed a full Git workflow — clone, branch, edit, commit, push, and merge. This is the foundation for collaborating on code with your team.
