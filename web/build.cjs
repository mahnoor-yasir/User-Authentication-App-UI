require("../auth-feedback/prepare.cjs");
const fs = require('node:fs');
const esbuild = require('esbuild');
const result = esbuild.buildSync({
  entryPoints:['web/main.jsx'], bundle:true, minify:true, write:false,
  alias:{'react-native':'react-native-web',react:'react','react-dom':'react-dom','react-native-safe-area-context':'react-native-safe-area-context'},
  loader:{'.js':'jsx'}, mainFields:['module','main'],
  resolveExtensions:['.web.js','.js','.jsx','.json'],
  define:{__DEV__:'false','process.env.NODE_ENV':'"production"'}
});
const code = result.outputFiles[0].text.replaceAll('<script>', '\\x3cscript>').replace(/<\/script/gi,'<\\/script');
fs.mkdirSync('docs',{recursive:true});
fs.writeFileSync('docs/authapp.html', `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>AuthApp · Authentication demo</title>
<style>
body{margin:0;background:#eef3fa}
#root{display:flex;flex-direction:column;height:100vh;height:100dvh;max-width:510px;margin:auto;background:white;box-shadow:0 8px 48px #14213d14}
.back{align-self:flex-start;padding:16px 24px;background:white;border:0;color:#1f4e8c;font:600 15px system-ui;cursor:pointer}
:focus-visible{outline:2px solid #1f4e8c;outline-offset:2px}
</style></head><body><div id="root"></div><script>${code}</script></body></html>`);
