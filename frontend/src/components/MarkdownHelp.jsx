export default function MarkdownHelp() {
  return (
    <details className="text-xs text-slate-600 dark:text-slate-300">
      <summary className="cursor-pointer select-none">Markdown tips</summary>
      <ul className="list-disc ml-5 mt-2 space-y-1">
        <li>Bold: **text**</li>
        <li>Code block:
          <pre className="mt-1 p-2 bg-slate-100 dark:bg-slate-800 rounded">```js{`\n`}console.log('hi')
```</pre>
        </li>
        <li>Tables supported (GFM)</li>
      </ul>
    </details>
  );
}


