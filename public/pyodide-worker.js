// Runs puzzle solutions (Python) in the browser via Pyodide, off the main thread.
importScripts("https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js")

let pyodidePromise = null

function getPyodide() {
    if (!pyodidePromise) {
        pyodidePromise = loadPyodide().then(async (py) => {
            await py.loadPackage("numpy")
            return py
        })
    }
    return pyodidePromise
}

self.onmessage = async ({data}) => {
    const {code, files, api} = data
    try {
        postMessage({type: "status", text: "Loading Python runtime..."})
        const py = await getPyodide()
        postMessage({type: "status", text: "Running..."})

        py.setStdout({batched: (text) => postMessage({type: "out", text})})
        py.setStderr({batched: (text) => postMessage({type: "err", text})})

        // Fresh working directory per run containing the puzzle's input files.
        const dir = "/work"
        py.runPython(`
import os, shutil, sys
shutil.rmtree("${dir}", ignore_errors=True)
os.makedirs("${dir}/aoc")
os.chdir("${dir}")
if "${dir}" not in sys.path:
    sys.path.insert(0, "${dir}")
`)
        py.FS.writeFile(dir + "/aoc/__init__.py", "")
        py.FS.writeFile(dir + "/aoc/api.py", api)
        for (const [name, content] of Object.entries(files)) {
            py.FS.writeFile(dir + "/" + name, content)
        }
        py.globals.set("user_code", code)
        const started = performance.now()
        try {
            py.runPython(`
globals_ = {"__name__": "__main__", "__file__": "puzzle.py"}
exec(compile(user_code, "puzzle.py", "exec"), globals_)
`)
            postMessage({type: "done", ms: performance.now() - started})
        } catch (e) {
            postMessage({type: "err", text: String(e.message ?? e)})
            postMessage({type: "done", ms: performance.now() - started, failed: true})
        }
    } catch (e) {
        postMessage({type: "err", text: "Could not start Python: " + String(e.message ?? e)})
        postMessage({type: "done", failed: true})
    }
}
