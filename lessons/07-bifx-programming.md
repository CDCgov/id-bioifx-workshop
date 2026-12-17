---
layout: page
title: Intro to Bioinformatics Programming
sidebar: workshop_sidebar
topnav: topnav
permalink: /lessons/07-bifx-programming/
---

<p class="content-credit">Content developed by Kristine Lacek</p>

## Module Objectives

- Trainees will learn scripting basics applicable to any programming language or infrastructure: variables, loops, logic gates, functions, and shebang lines
- Trainees will be able to write simple Bash scripts and customize their shell environment by setting variables, using conditional statements (if/fi), and leveraging loops and aliases for automation and efficiency
- Trainees will understand parallel processing and its utility in optimizing runtime
- Trainees will learn pipe, pipelining, and how it applies to productionalized bioinformatics and ad hoc analyses

---

## Slides

{% include slides.html src="/presentations/Presentation4_BifxProgramming.pdf" type="pdf" %}

Hands-on practicals for this module are on the [Bioinformatics Programming Exercises]({{ site.baseurl }}/lessons/08-bifx-programming-exercises/) page.

---

## Bash Scripting

- Commands can be run **interactively**
    - Enter commands one at a time directly in the terminal
- Commands can be saved in a **script** file
    - A script is a text file (e.g., `.sh`) containing multiple commands
    - Scripts can be executed as a program
    - Make executable with `chmod +x script.sh` (permissions!) and run with `./script.sh`
- `echo`: print text to screen
- **Shebang line:** the first line of a script (e.g., `#!/bin/bash`); tells the computer how to interpret the script

```bash
chmod +x script.sh
./script.sh
```

![Bash scripting example 1]({{ site.baseurl }}/assets/images/presentation4-img02.png){: width="75%"}

![Bash scripting example 2]({{ site.baseurl }}/assets/images/presentation4-img04.png){: width="75%"}

---

## Vim

- Vim is a terminal-based text editor
- Common on servers, HPC systems, and remote machines
- Designed for speed and efficiency
- Keyboard-driven (mouse won't work!)
- Uses different **modes**
    - Commands behave differently depending on the mode
- Highlights syntax usefully

### Vim Commands

| Category | Command | Action |
|---|---|---|
| Start and exit | `vim file.txt` | Open a file |
| | `:w` | Save |
| | `:q` | Quit |
| | `:wq` | Save and quit |
| | `:q!` | Quit without saving |
| Modes | `i` | Insert mode (edit text) |
| | `Esc` | Return to normal mode |
| Navigation | Arrow keys or `h` `j` `k` `l` | Move the cursor |
| | `gg` | Top of file |
| | `G` | Bottom of file |
| | `:<number>` | Go to line number |
| Editing | `dd` | Delete line |
| | `yy` | Copy line |
| | `p` | Paste |
| | `u` | Undo |
| Search | `/text` | Search forward |
| | `n` | Next match |

![Vim example]({{ site.baseurl }}/assets/images/presentation4-img07.png){: width="25%"}

### Vim Practical

Download the practice script:

```bash
wget https://raw.githubusercontent.com/CDCgov/id-bioifx-workshop/refs/heads/main/practical/bash_practical_exercises/vim_practical/mem_incorrect.sh
```

Use Vim to navigate through the file, make it executable, and modify it so that it runs and produces the correct output:

1. Open `mem_incorrect.sh` in Vim
2. Fix the shebang line to run a Bash script
3. Modify the `echo` command to fix the typo
4. Delete the line that says "Delete this line"
5. Navigate to the next line and follow the instructions in the file
6. Navigate to the end of the file
7. Save the modified file
8. Make the file executable
9. Run the script

<details class="collapsible-md" markdown="1"><summary>Show possible solution</summary>

| Step | Keys or command |
|---|---|
| Open the file | `vim mem_incorrect.sh` |
| Fix the shebang | `#!/bin/MISTAKE` to `#!/bin/bash` (`i` to edit, `Esc` when done) |
| Fix the typo | `eecho` to `echo` (navigate with the arrows or `h` `j` `k` `l`, then `i`, `Esc`) |
| Delete the line | `dd` |
| Follow the instructions | Delete the `#` characters, then copy the line with `yy` |
| Go to the end of the file and paste | `G`, then `p` |
| Save and quit | `:wq`, then Enter |
| Make executable | `chmod +x mem_incorrect.sh` |
| Run | `./mem_incorrect.sh` |

</details>

**Extra practice:** use Vim to create a Bash script that lists all the files in a directory that end in `.sh` and outputs a message listing those Bash files to stdout.

---

## Syntax

- Syntax is the set of rules for writing code
    - Like grammar in a spoken language: "Strong coffee is good" and "El café fuerte es bueno" say the same thing with different rules
- Different programming languages have different syntax
    - The same task looks different in Bash, Python, R, etc.
    - The example scripts below do the exact same task
- Small differences matter
    - Symbols, spacing, and keywords must be used correctly
    - Using a text editor or Integrated Development Environment (IDE) can help detect errors
- Errors often come from syntax issues
    - Missing characters or incorrect formatting can prevent code from running

![Syntax comparison example 1]({{ site.baseurl }}/assets/images/presentation4-img08.png){: width="75%"}

![Syntax comparison example 2]({{ site.baseurl }}/assets/images/presentation4-img09.png){: width="75%"}

![Syntax comparison example 3]({{ site.baseurl }}/assets/images/presentation4-img10.png){: width="75%"}

---

## Pseudo Code

- Focuses on logic, not syntax
    - Describe what the program does without worrying about language rules
    - One pseudocode outline can be implemented in Bash, Python, R, etc.
- Helps plan before coding
    - Breaks complex problems into clear, manageable steps
- Improves communication
    - Easy to read and discuss with collaborators, even non-programmers

Pseudocode for a reverse complement:

```text
Input sequence = "my sequence"

A change to T
T change to A
G change to C
C change to G

Translate nucleotides in "my sequence"
Reverse the translated "my sequence"
Output "my sequence"
```

![Pseudocode example]({{ site.baseurl }}/assets/images/presentation4-img11.png){: width="50%"}

---

## Variables

- Variables store values like text or numbers
    - Commonly used for file names, paths, or sequences
    - In the syntax example, the variable `my_sequence` holds `"ACTGACTG"`
- Assigned without spaces: `name=value` (spaces will cause errors)
- Accessed with a `$`: use `$name` to reference the stored value
    - Good habit: quote the reference as `"$name"`
- Useful for making scripts reusable
    - Change a variable once instead of editing multiple commands

```bash
my_sequence="ACTGACTG"
echo "$my_sequence"
```

### What Variables Can Hold

- Bash variables are untyped by default: everything is treated like a string (not true for every coding language)
    - Numbers are handled through context
- **Arrays** hold multiple values (also called lists in other languages)
- Variables can even hold the output of another command, using a **subshell** `$( )`
    - Storing the current time in a variable lets the same code give different results each time it runs: the time changed!

```bash
current_time=$(date)
echo "$current_time"
```

### Naming and Variable Commands

- Choose unique variable names: if you reuse a common variable name, you'll overwrite it
- Certain variables in certain programming languages are already assigned (file, date, etc.)

| Command | Purpose |
|---|---|
| `VAR=value` | Assign a variable |
| `$VAR` | Use a variable |
| `export` | Make variable available to subshells |
| `read` | Read input from user |
| `set` | Set or unset shell options |
| `unset` | Remove variable or function |

### Safer Scripts With `set`

```bash
#!/bin/bash
set -euo pipefail
```

- `-e`: exit on error
- `-u`: error on undefined variable
- `-o pipefail`: fail if any command in a pipeline fails

![Variables example 1]({{ site.baseurl }}/assets/images/presentation4-img12.png){: width="75%"}

![Variables example 2]({{ site.baseurl }}/assets/images/presentation4-img13.png){: width="75%"}

![Variables example 3]({{ site.baseurl }}/assets/images/presentation4-img14.png){: width="75%"}

![Variables example 4]({{ site.baseurl }}/assets/images/presentation4-img15.png){: width="50%"}

![Variables example 5]({{ site.baseurl }}/assets/images/presentation4-img16.png){: width="50%"}

![Variables example 6]({{ site.baseurl }}/assets/images/presentation4-img17.png){: width="75%"}

---

## Logic: And, Or

- You can string together multiple commands using and/or logic
    - `command1 && command2`: execute `command2` only if `command1` succeeds
    - `command1 || command2`: execute `command2` only if `command1` fails; otherwise, do not execute `command2`

```bash
cd data && echo "Entered data directory" || echo "Could not enter data"
```

![And/or logic example 1]({{ site.baseurl }}/assets/images/presentation4-img18.png){: width="75%"}

![And/or logic example 2]({{ site.baseurl }}/assets/images/presentation4-img19.png){: width="75%"}

![And/or logic example 3]({{ site.baseurl }}/assets/images/presentation4-img20.png){: width="75%"}

---

## Logic: If, Then

- `if` / `then` statements are used to make decisions in a script
    - Run commands only when a condition is true
    - Based on command success or a test condition
    - Exit status `0` = true, non-zero = false

Basic structure:

```bash
if [ condition ]; then
    commands
fi
```

### Common Conditional Flags

| Type | Test | Meaning |
|---|---|---|
| File tests | `-e file` | Path exists |
| | `-f file` | Regular file exists |
| | `-d file` | Directory exists |
| | `-s file` | File exists and is not empty |
| String tests | `-z string` | String is empty |
| | `-n string` | String is not empty |
| | `string1 = string2` | Strings are equal |
| | `string1 != string2` | Strings are not equal |
| Numeric comparisons | `-eq` | Equal |
| | `-ne` | Not equal |
| | `-lt` | Less than |
| | `-le` | Less than or equal |
| | `-gt` | Greater than |
| | `-ge` | Greater than or equal |

![If/then example 1]({{ site.baseurl }}/assets/images/presentation4-img21.png){: width="75%"}

![If/then example 2]({{ site.baseurl }}/assets/images/presentation4-img22.png){: width="75%"}

---

## Logic: Else, Case

- `if` / `else` / `fi` handles yes-or-no decisions
    - Run one set of commands or another based on a condition

```bash
if [ -f data.txt ]; then
    echo "File exists"
else
    echo "File not found"
fi
```

- `case` / `esac` handles multiple choices
    - Cleaner than many `if` / `else` statements

```bash
case "$option" in
    start) echo "Starting" ;;
    stop)  echo "Stopping" ;;
    *)     echo "Unknown option" ;;
esac
```

![If/else and case example 1]({{ site.baseurl }}/assets/images/presentation4-img25.png){: width="75%"}

![If/else and case example 2]({{ site.baseurl }}/assets/images/presentation4-img26.png){: width="75%"}

---

## Math

- Bash does not do math by default
    - Arithmetic must be explicitly requested, e.g., `$(( ))`
    - Uses integers only by default
    - Can use `bc -l` for floating-point math
- Math is often used for counters
    - Loops, file counts, and simple logic

| Operator | Operation |
|---|---|
| `+` | Add |
| `-` | Subtract |
| `*` | Multiply |
| `/` | Divide |
| `%` | Remainder |

```bash
echo $(( 7 / 2 ))      # integer result: 3
echo "7 / 2" | bc -l    # floating-point result: 3.5000...
```

![Bash math example 1]({{ site.baseurl }}/assets/images/presentation4-img27.png){: width="25%"}

![Bash math example 2]({{ site.baseurl }}/assets/images/presentation4-img28.png){: width="75%"}

---

## Loops

- Loops repeat commands automatically
    - Avoid copying and pasting the same command
    - Useful for files, samples, and pipelines
    - Common in batch processing and automation
    - If you have a nanopore run of 24 samples, you want the same assembly and analysis to happen on each sample
- Run until a condition is met
    - Based on lists, counters, or logical tests

### When to Use Loops

- **Process multiple files:** run the same command on many inputs
- **Iterate over values:** sample IDs, numbers, or directories
- **Control workflow logic:** continue until a condition changes

### For Loops

`for` / `do` / `done` loops over a list of values:

```bash
for file in *.txt; do
    echo "$file"
done
```

### While Loops

`while` loops while a condition is true:

```bash
while read line; do
    echo "$line"
done < sorting_example.txt
```

```bash
i=1
while (( i <= 5 )); do
    echo "Count: $i"
    i=$((i + 1))
done
```

### Loop Pitfalls

- Loops are powerful but can cause problems
    - **Infinite loops** occur when conditions never change, e.g., `while true; do ... done`
    - Forgetting to update loop variables: counters or conditions must change inside the loop
- Easy ways to stop a runaway loop
    - `Ctrl + C` to interrupt
    - Test with `echo` before running real commands

![Loop example 1]({{ site.baseurl }}/assets/images/presentation4-img29.png){: width="25%"}

![Loop example 2]({{ site.baseurl }}/assets/images/presentation4-img30.png){: width="75%"}

![Loop example 3]({{ site.baseurl }}/assets/images/presentation4-img31.png){: width="75%"}

![Loop example 4]({{ site.baseurl }}/assets/images/presentation4-img32.png){: width="75%"}

---

## Nested Loops

- A nested loop is a loop inside another loop
- The inner loop runs completely for each iteration of the outer loop

```bash
for i in 1 2 3
do
    for j in A B
    do
        echo "$i $j"
    done
done
```

Output:

```text
1 A
1 B
2 A
2 B
3 A
3 B
```

- Outer loop runs 3 times
- Inner loop runs 2 times for each outer iteration
- Total executions: 3 x 2 = 6

---

## Functions

- Functions group related commands
    - Package repeated logic into a single unit
    - Improve script organization and make long scripts easier to read and maintain
    - Defined once, reused many times
    - Should have meaningful names to describe what the function does

### Example: Reverse Complement

```bash
reverse_complement() {
    echo "$1" | tr 'ACGT' 'TGCA' | rev
}

reverse_complement "ACTGACTG"
```

- The function is called `reverse_complement`
    - `$1` is the first argument passed to the function
    - `tr` performs base complementation
    - `rev` reverses the sequence
- Function output goes to script output, like a command
- A backslash `\` at the end of a line continues a command onto the next line: the opposite of `;`, which ends a command

![Functions example 1]({{ site.baseurl }}/assets/images/presentation4-img33.png){: width="25%"}

![Functions example 2]({{ site.baseurl }}/assets/images/presentation4-img34.png){: width="75%"}

![Functions example 3]({{ site.baseurl }}/assets/images/presentation4-img35.png){: width="75%"}

### When to Write a Function

- If you notice that you are writing the same code over and over, it can be useful to package that part as a function
    - Then replace the repeats with said function
    - **DRY** = Don't Repeat Yourself
- You define the arguments for a function, so remember the variables you have already used and make sure not to overwrite them or cause logic errors in the script
- The output of a function can be stored as a variable, printed to screen, or even used as a logic evaluation (true/false)

---

## Errors

Common Bash errors:

- **Syntax errors**
    - Missing `do`, `done`, `then`, or `fi`
    - Extra or missing brackets `[ ]`
    - Missing or extra quotes `" "` or parentheses `( )`
- **Infinite loops**
    - Loop condition never changes
    - Missing counter update or exit condition
- **Permission errors**
    - Script not executable (`chmod +x script.sh`)
    - No access to files or directories
- **Variable mistakes**
    - Using `$var` before it is set
    - Missing `$` when referencing a variable

{% include tip.html content="A good IDE can help with many of these syntax errors, because it will color code things and make suggestions about common fixes." %}

---

## Debugging Bash Scripts

- Start with pseudocode!
- Run in debug mode
    - `bash -x script.sh` shows each command as it runs
- Print values to check logic
    - Use `echo "$variable"` inside loops or conditions
- Test commands step by step
    - Run lines manually in the terminal
- Start simple and build up
    - Confirm each part works before combining commands

```bash
bash -x script.sh
```

![Debugging example]({{ site.baseurl }}/assets/images/presentation4-img36.png){: width="75%"}

---

## Standard Output and Standard Error

- **Standard output (stdout)**
    - Normal program output (results, messages)
    - File descriptor `1`
- **Standard error (stderr)**
    - Error, logging, and warning messages
    - File descriptor `2`
- Allows errors to be handled differently from results
    - Useful for scripting and debugging: redirect output and errors independently
- Both go to the terminal by default, but can be redirected separately or together

| Operator | Action |
|---|---|
| `>` | Redirect stdout |
| `2>` | Redirect stderr |
| `&>` | Redirect both stdout and stderr |
| `tee` (after a pipe) | Write standard input to standard output and to a file |

- Useful patterns
    - Save results while still seeing errors
    - Suppress errors during batch processing

```bash
command > output.txt 2> error.log
```

---

## Pipelines

- Pipelines connect commands together
    - Output of one command becomes input to the next
    - Use the pipe symbol `|`
- Pass data through a sequence of tools
    - Each tool does one job well
- Common in data processing
    - Text files, FASTQ files, and command output

### Bioinformatics Pipelines

Bioinformatics pipelines grow from this concept. Example pseudocode:

```bash
#!/bin/bash
demultiplex > fastq
genome assembly on fastq > fasta
update database with genome assembly output
curate assembly fastas
```

Pipelines within pipelines, for example genome assembly with MIRA:

```text
check inputs | combine fastqs | subsample reads | trim barcodes | trim primers | run IRMA | check IRMA output | combine output | annotate | create figures
```

![Pipeline example 1]({{ site.baseurl }}/assets/images/presentation4-img37.png){: width="75%"}

![Pipeline example 2]({{ site.baseurl }}/assets/images/presentation4-img38.png){: width="75%"}

---

## Parallel Processing

- Two common approaches
    - **Task parallelism:** same command on many inputs
    - **Data parallelism:** split one dataset into parts
- Parallelism can happen
    - Within tools (multi-threaded software)
    - Across tools (running jobs simultaneously)
- Common Bash patterns
    - Background jobs (`&`)
    - Job control with `wait`
- Common bioinformatics tools support multithreading
    - Use flags like `-t`, `-p`, or `--threads`

```bash
bwa mem -t 8 ref.fa reads.fq > aln.sam
```

---

## More Useful Tools and Shortcuts

| Command | Purpose |
|---|---|
| `history` | Show command history |
| `!!` | Repeat last command |
| `!n` | Run nth command from history |
| `alias` | Create command shortcut |
| `unalias` | Remove alias |
| `clear` | Clear terminal screen |
| `man` | Display command manual |
| `help` | Show built-in help |
| `date` | Show or set system date |
| `time` | Show the runtime of the following command |
| `dos2unix` | Convert a Windows file to a readable Unix file (remove carriage returns) |

{% include tip.html content="Press <code>Ctrl+r</code> to search your history on the command line!" %}

![Useful tools example 1]({{ site.baseurl }}/assets/images/presentation4-img39.png){: width="75%"}

![Useful tools example 2]({{ site.baseurl }}/assets/images/presentation4-img40.png){: width="75%"}

![Useful tools example 3]({{ site.baseurl }}/assets/images/presentation4-img41.png){: width="75%"}

![Useful tools example 4]({{ site.baseurl }}/assets/images/presentation4-img42.png){: width="75%"}

![Useful tools example 5]({{ site.baseurl }}/assets/images/presentation4-img43.png){: width="75%"}

![Useful tools example 6]({{ site.baseurl }}/assets/images/presentation4-img44.png){: width="75%"}

---

## Higher-Level Coding Languages

- Bash scripting differs from other coding languages
- Higher-level languages abstract away low-level details
    - Manage memory, data types, and errors automatically
    - Can be compiled into binary
- More expressive and readable
    - Fewer lines of code to perform complex tasks
- Rich ecosystems and libraries
    - Built-in tools for data analysis, visualization, and networking

---

## Object-Oriented Programming

- Group data and actions together
    - Similar to treating a file + its operations as one unit
- **Classes** act like templates
    - Define a "sample," "read set," or "experiment" once
- **Objects** represent real things
    - Each object holds its own data and methods
- Bash: "Run commands on files"
- Python/R: "Create objects, operate on data"

---

## When to Stop Using Bash

- **Logic becomes complex:** many nested loops, if/else, or long one-liners that are hard to read
- **Data structures are needed:** lists of samples, tables, dictionaries, or metadata don't fit cleanly in Bash
- **Error handling gets messy:** too many `&&`, `||`, and manual checks for failures
- **Scripts grow large:** files longer than ~100-200 lines become difficult to maintain
- **You need reproducibility and testing:** unit tests, versioned packages, and structured logging are easier in Python/R
- **Parallelization becomes necessary:** wrap the Bash in a workflow manager like Snakemake, WDL, or Nextflow
- **Visualization is needed:** better packages and libraries in Python and R
- Other coding languages or packages exist to better handle specific use cases (Biopython, etc.)

---

## Packages and Tools

- As workflows grow, reuse becomes important
    - Copy-pasting scripts leads to errors and drift
- **Packages** bundle code and functionality
    - Install once, use everywhere
- **Tools** provide standard, tested solutions
    - Avoid rewriting common tasks
    - Utilize code written by others that is optimized for a certain task
- Easier collaboration and reproducibility
    - Others can install the same package and get the same results
- Use Bash to orchestrate tools (in a pipeline)

