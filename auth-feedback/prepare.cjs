// Assemble the demo in an ignored build directory. Never write to the original UI.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const original = path.join(root, 'Misbah-UI-Components');
const out = path.join(root, 'dist', 'AuthApp');
const native = process.argv.includes('--native');
fs.mkdirSync(out, {recursive: true});
function copy(from, to) {
  fs.cpSync(from, to, {
    recursive: true,
    filter: file => !['node_modules', 'build', '.gradle', '.git', '.cxx', 'local.properties'].includes(path.basename(file))
  });
}
if (native) {
  for (const name of ['android', 'app.json', 'babel.config.js', 'index.js', 'metro.config.js', 'package.json', 'package-lock.json']) {
    copy(path.join(original, name), path.join(out, name));
  }
  // The original entry point refers to Splash.j. Correct only the generated copy.
  const app = fs.readFileSync(path.join(original, 'App.js'), 'utf8');
  fs.writeFileSync(path.join(out, 'App.js'), app.replace("screens/Splash.j'", "screens/Splash'"));
}
copy(path.join(original, 'src'), path.join(out, 'src'));
copy(path.join(__dirname, 'src'), path.join(out, 'src'));
