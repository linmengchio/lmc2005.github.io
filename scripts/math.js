'use strict';

const fs = require('node:fs');
const path = require('node:path');
const markedKatex = require('marked-katex-extension');

let registered = false;
hexo.extend.filter.register('marked:use', function(use) {
  if (registered) return;
  const extension = markedKatex({ nonStandard: true, throwOnError: false, strict: false });
  // Let display math interrupt a paragraph even without a preceding blank line.
  extension.extensions.find(item => item.name === 'blockKatex').start = src => {
    const match = /(?:^|\n)\$\$\n/.exec(src);
    return match ? match.index + (match[0].startsWith('\n') ? 1 : 0) : undefined;
  };
  use(extension);
  registered = true;
});

// Publish assets from the installed KaTeX version, including its matching fonts.
hexo.extend.generator.register('math-assets', function() {
  const dist = path.dirname(require.resolve('katex'));
  const files = ['katex.min.css', ...fs.readdirSync(path.join(dist, 'fonts')).map(name => `fonts/${name}`)];
  return files.map(file => ({
    path: `lib/katex/${file}`,
    data: () => fs.createReadStream(path.join(dist, file))
  }));
});
