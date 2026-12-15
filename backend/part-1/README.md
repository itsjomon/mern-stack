# Node.js

[Node.js](https://nodejs.org/en) is a free, open-source JavaScript runtime environment that executes JavaScript code outside of a web browser.

## Node REPL

The Node.js REPL (Read-Eval-Print Loop) is an interactive command-line tool that lets you write, run, and test JavaScript code immediately without creating a file.

### How to access it:

1. Open your **Terminal** (Mac/Linux) or **Command Prompt / PowerShell** (Windows).
2. Type `node` and press Enter.
3. You will see a > prompt, meaning you can start typing JavaScript code directly.

## Node Files

To run your JavaScript file, first open your terminal and navigate to the current working directory where the file is saved using cd path/to/folder, then execute the file by typing `node filename.js` (replacing `filename.js` with your actual file name).

## Process

- `process`: A built-in global object in Node.js that provides information about, and control over, the currently running Node.js program (such as environment variables, system info, and exit controls).
- `process.argv`: A property on the `process` object that returns an array of strings containing the command-line arguments passed when the Node.js script was launched.

## module.exports

- `require()`: A synchronous built-in function that reads a JavaScript file, executes it, and returns the exact value stored in that file's `module.exports` object.
- `module.exports`: A special object included in every Node.js file by default. Whatever you assign to `module.exports` such as functions, objects, classes, or variables becomes the public interface of that file.

## NPM

[npm](https://www.npmjs.com/) is the default package manager for Node.js and JavaScript, pairing a command-line tool with the massive online npm Registry to install, share, and manage code packages.

### Installing packages

```bash
npm install packageName
```

- `node_modules`: The actual folder where all the downloaded library code is stored locally on your computer for your app to run.
- `package-lock.json`: The exact receipt that records the precise version and download source of every installed library (and their sub-libraries) so everyone gets an identical setup.
- `package.json`: The project manifest that lists your app's metadata, scripts, and the general versions of libraries it needs.
- `npm init` initializes a new Node.js project by creating a package.json file in your current directory. This file tracks your project's metadata, scripts, and installed dependencies.
- **Local Installation** (`npm install <package>`): Installs the package inside your current project's node_modules folder and logs it in package.json so you can import and use it directly in your project's code.
- **Global Installation** (`npm install -g <package>`): Installs the package system-wide on your computer so you can run it as a command-line tool from any folder in your terminal.
- **Global Linking** (`npm link <package>`): Creates a local shortcut inside your current folder to a globally installed package, allowing your code to import and use it without generating a `package.json` or full `node_modules` setup.

## require v/s import

We can't selectively load only the pieces we need with require but with import, we can selectively load only the pieces we need, which can save memory.

Loading is synchronous for `require` but can be asynchronous for `import`.
