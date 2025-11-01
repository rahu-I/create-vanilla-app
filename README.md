# Create Vanilla App

A lightweight CLI tool to quickly scaffold a basic vanilla web application with HTML, CSS, and JavaScript. Perfect for starting simple web projects without the overhead of modern frameworks. I created this to learn how to build CLI tools with JavaScript. 🙂

## What is this tool?

`create-vanilla-app` is a Node.js-based command-line tool that generates a minimal web application structure. It creates a new directory with:

- **index.html** - A basic HTML5 template with proper meta tags
- **package.json** - A package configuration file with starter scripts

## Prerequisites

Before using this tool, make sure you have:

- **Node.js** (version 12 or higher) installed on your system
- **npm** (comes with Node.js)

## Installation

### Clone the Repository

First, clone the repository to your local machine (since this package is not yet published to npm):

```bash
git clone https://github.com/yourusername/proofs-of-concepts.git
cd proofs-of-concepts/create-vanilla-app
```

### Install

Since this is a simple tool with no external dependencies, you can install it globally to use it from anywhere:

```bash
npm install -g .
```

This will make the `create-vanilla-app` command available globally on your system.

## Usage

### Basic Usage

Once installed, you can create a new vanilla web app by running:

```bash
create-vanilla-app my-project-name
```

This will create a new directory called `my-project-name` with all the necessary files.

**Note:** If you don't provide a project name, it will default to `my-app`.

## Examples

### Example Usage

```bash
create-vanilla-app my-project
cd my-project
npm start  # Opens index.html in your default browser
```

## Generated Project Structure

After running the command, your project will have the following structure:

```
my-project-name/
├── index.html      # Main HTML file with basic structure
└── package.json    # NPM package configuration
```

## Uninstalling

To uninstall the global command:

```bash
npm uninstall -g create-vanilla-app
```

## License

ISC

## Author

Rahul Agarwal

## Contributing

Feel free to submit issues or pull requests to improve this tool!
