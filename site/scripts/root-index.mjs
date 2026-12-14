#!/usr/bin/env node
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Accessibility Observatory</title>
<link rel="alternate" hreflang="x-default" href="https://accessibility-observatory.github.io/en/">
<script>
(function(){
  var k='obs-locale',s=localStorage.getItem(k);
  if(s==='fr'||s==='pt'||s==='en'){location.replace('/'+s+'/');return;}
  var n=(navigator.language||'en').toLowerCase();
  if(n.indexOf('fr')===0)location.replace('/fr/');
  else if(n.indexOf('pt')===0)location.replace('/pt/');
  else location.replace('/en/');
})();
</script>
</head>
<body>
<p><a href="/en/">Accessibility Observatory (English)</a></p>
</body>
</html>
`;
writeFileSync(join(dist, 'index.html'), html, 'utf8');