const assert = require('node:assert/strict');
const path = require('node:path');
const { test } = require('node:test');
const Hexo = require('hexo');

test('Markdown math renders before emphasis parsing and preserves code', async () => {
  const hexo = new Hexo(path.join(__dirname, '..'), { silent: true });
  await hexo.init();
  try {
    const render = text => hexo.render.render({ text, engine: 'md' });
    const formula = String.raw`Loss = -\frac{1}{N}\sum_{i=1}^{N}[y_i\log(\hat{y}_i) + (1-y_i)\log(1-\hat{y}_i)]`;
    const inline = await render(`Loss: $${formula}$`);
    assert.match(inline, /class="katex"/);
    assert.ok(inline.includes(formula));
    assert.doesNotMatch(inline, /katex-error|katex-display|<em>/);

    const bold = await render(String.raw`Before **bold $x_i * y_i$ tail** after`);
    assert.match(bold, /Before <strong>bold <span class="katex">.* tail<\/strong> after/s);
    assert.doesNotMatch(bold, /katex-error|katex-display|<em>|\*\*|\$/);

    const formulaOnlyBold = await render(String.raw`Kernel **$5 \times 5$**, Stride **1**`);
    assert.match(formulaOnlyBold, /<strong><span class="katex">.*<\/strong>, Stride <strong>1<\/strong>/s);
    assert.doesNotMatch(formulaOnlyBold, /katex-error|katex-display|\*\*|\$/);

    const italic = await render('*$b_r$ blocks*');
    assert.match(italic, /<em><span class="katex">.* blocks<\/em>/s);
    assert.doesNotMatch(italic, /katex-error|katex-display|\$/);

    const display = await render('$$\n' + String.raw`\sum_{i=1}^{N} x_i` + '\n$$');
    assert.match(display, /class="katex-display"/);
    assert.doesNotMatch(display, /katex-error/);

    const adjacentBlock = await render('Before\n$$\nx_i + y_i\n$$\nAfter');
    assert.match(adjacentBlock, /class="katex-display"/);
    assert.doesNotMatch(adjacentBlock, /\$\$/);

    const quotedList = await render('> - $h_i$ lookups\n> - $$\n>   x_i + y_i\n>   $$');
    assert.match(quotedList, /<blockquote>\s*<ul>\s*<li><span class="katex">/);
    assert.equal((quotedList.match(/class="katex-display"/g) || []).length, 1);
    assert.doesNotMatch(quotedList, /katex-error|\$/);

    const adjacent = await render('before$x_i$after');
    assert.match(adjacent, /class="katex"/);

    const code = await render('`$x_i$`\n\n```text\n$x_i$\n```');
    assert.doesNotMatch(code, /class="katex"/);
    assert.match(code, /\$x_i\$/);

    const ordinary = await render(String.raw`**bold** and *italic* and \$5`);
    assert.match(ordinary, /<strong>bold<\/strong>/);
    assert.match(ordinary, /<em>italic<\/em>/);
    assert.doesNotMatch(ordinary, /class="katex"/);
  } finally {
    await hexo.exit();
  }
});
