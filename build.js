// Build: kompilasi src/*.jsx -> js/*.js (tanpa Babel di browser).
// Jalankan: npm i typescript && node build.js
const fs = require('fs'), path = require('path');
const ts = require('typescript');
const order = fs.readFileSync(path.join(__dirname, 'order.txt'), 'utf8').split('\n').filter(Boolean);
for (const f of order) {
  const src = fs.readFileSync(path.join(__dirname, 'src', f), 'utf8');
  const out = ts.transpileModule(src, {
    compilerOptions: { jsx: ts.JsxEmit.React, target: ts.ScriptTarget.ES2019 },
    reportDiagnostics: true,
  });
  if (out.diagnostics && out.diagnostics.length) {
    out.diagnostics.forEach(d => console.error(f, ts.flattenDiagnosticMessageText(d.messageText, '\n')));
    process.exit(1);
  }
  const dest = path.join(__dirname, 'js', f.replace(/\.jsx$/, '.js'));
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, out.outputText);
}
console.log('OK', order.length, 'file');
