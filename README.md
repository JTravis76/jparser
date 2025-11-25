# JParse
A utility to parse JSON objects using query commands into a data grid. Using the simple editor, queries written in JavaScript can shape the data using `filter()` and/or `map()` functions.
There is also an advance editor (WIP), that can query the data with LINQ style commands. This editor provides rich user experience by using IntelliSense. 

This project is built on an Electron framework using [Van.js](https://vanjs.org/) and TypeScript.

## Building and Running the Application
There are a few components to building and running the application. 

> Be sure to run 'npm install' to download the Node packages.

To compile the Typescript files, there are two different methods that are required; Electron files and Project source files.

## To build the electron files
Run the following command at the root of the project directory.

```
> tsc -p ./tsconfig.electron.json
```

If application fails to launch, try adjusting the target in the `tsconfig.electron.json` from "es2020" to "es2017".
```json
{
  ...
  "target": "es2020",
  ...
}
```

## Building the project source files
I attempted to use Rollup.JS to bundle the TypeScripts file. But something is not converting or bundling correctly.
Using [bun.exe](https://bun.sh/) along with a watch command for better development experience.
```
bun build ./src/app.ts --outdir ./dist --watch
```

## Running the application.
Launch the 'Main + render' in the Run and Debug screen.

![load JSON](./docs/load-json.png)

![simple editor](./docs/simple-editor.png)

![advance editor](./docs/adv-editor.png)