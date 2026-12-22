// Keep GitHub Pages self-contained and portable under any repository path.
const fs = require("node:fs");
const html = fs.readFileSync("dist/index.html", "utf8");
const tag = /<script src="\/(\_expo\/static\/js\/web\/[^"]+\.js)" defer><\/script>/;
const parts = html.match(tag);
if (!parts) throw new Error("Unexpected Expo export format");
const code = fs.readFileSync("dist/" + parts[1],"utf8").replace(/<\/script/gi,"<\\/script");
// Protect literal script tags in React strings from HTML preview parsers.
const bundle = code.replaceAll("<script>", "\\x3cscript>");
fs.mkdirSync("docs",{recursive:true});
fs.writeFileSync("docs/index.html", html.replace(tag,()=>"<script>\n"+bundle+"\n</script>"));
