import { registerHooks } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

// SSR component checks without adding a browser or a test framework.
// Image optimization and CSS layout remain covered by the Next.js build/browser QA.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === 'next/image') {
      return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(
        'import {createElement} from "react"; export default function Image({fill, ...props}) { return createElement("img", props); }'
      ) };
    }
    if (specifier === 'react' && context.parentURL?.startsWith('data:')) {
      return nextResolve(specifier, { ...context, parentURL: import.meta.url });
    }
    if (specifier.startsWith('.') && context.parentURL?.startsWith('file:')) {
      const url = new URL(specifier, context.parentURL);
      for (const extension of ['.tsx', '.ts']) {
        if (existsSync(fileURLToPath(url) + extension)) return { url: url.href + extension, shortCircuit: true };
      }
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.endsWith('.module.css')) {
      return { format: 'module', shortCircuit: true, source: 'export default new Proxy({}, {get: (_, key) => key});' };
    }
    if (url.startsWith('file:') && /\.tsx?$/.test(url)) {
      return { format: 'module', shortCircuit: true, source: ts.transpileModule(readFileSync(fileURLToPath(url), 'utf8'), {
        compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX },
      }).outputText };
    }
    return nextLoad(url, context);
  },
});
