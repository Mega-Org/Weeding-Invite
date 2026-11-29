/* Isolated color study: the invitation's source and behavior remain unchanged. */
(async () => {
  const palettes = {
    original: { label: 'الأصلي · زيتوني وذهبي', colors: ['#424a3d','#646654','#f5f0e7','#ddd2bd','#a08453','#7c8b6f','#faf7f0','#eae9df'] },
    sage: { label: 'سيج وعاجي', colors: ['#304f46','#536a5e','#f1f4ee','#cdd9cb','#847049','#78917e','#fafbf6','#e3ebe1'] },
    rose: { label: 'وردي ترابي ولؤلؤي · اختيارك', colors: ['#623e47','#795c64','#f8f0ef','#e3cdd0','#946b53','#a47c82','#fff9f6','#f0e3e4'] },
    navy: { label: 'كحلي وشامبين', colors: ['#2f425b','#56657a','#f2f3f5','#d1d7e0','#887044','#8191a6','#fafaf9','#e4e8ee'] }
  };
  const tokens = ['mocha','cocoa','cream','sand','gold','sage','surface','couple-bg'];
  const sourceColors = palettes.original.colors;
  const css = await Promise.all(['base','sections','intro'].map(async name => {
    const response = await fetch(`assets/preview/${name}-original.css`);
    if (!response.ok) throw new Error(`Unable to load ${name}`);
    return response.text();
  }));
  function themedCSS(key) {
    const values = palettes[key].colors;
    let sheet = css.join('\n').replace(/^@import.*$/gm, '').replaceAll("../img/", 'assets/img/');
    // Preserve alpha, gradients, geometry, timings, and every non-color rule.
    sheet = sheet.replace(/#[\da-f]{6}(?:[\da-f]{2})?\b/gi, hex => {
      const index = sourceColors.indexOf(hex.slice(0,7).toLowerCase());
      return index < 0 ? hex : values[index] + hex.slice(7);
    });
    const rgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
    sheet = sheet.replace(/rgba\(\s*(\d+),\s*(\d+),\s*(\d+),\s*([\d.]+)\)/g, (match,r,g,b,a) => {
      const index = sourceColors.findIndex(hex => rgb(hex).join(',') === [r,g,b].join(','));
      return index < 0 ? match : `rgba(${rgb(values[index]).join(',')},${a})`;
    });
    return sheet + '\n:root{' + tokens.map((token,i) => `--${token}:${values[i]}`).join(';') + '}';
  }
  let selected = 'rose';
  let compare = false;
  let mobile = false;
  const main = document.getElementById('previews');
  const controls = document.getElementById('palettes');
  for (const [key,palette] of Object.entries(palettes)) {
    const button = document.createElement('button');
    button.dataset.theme = key;
    button.innerHTML = `<span class="swatches" aria-hidden="true">${[0,2,4].map(i=>`<i style="background:${palette.colors[i]}"></i>`).join('')}</span>${palette.label}`;
    button.onclick = () => { selected = key; compare = false; render(); };
    controls.append(button);
  }
  function render(showIntro = false) {
    main.replaceChildren();
    main.className = `${compare ? 'compare' : ''} ${mobile ? 'mobile' : ''}`;
    document.getElementById('compare').setAttribute('aria-pressed', compare);
    document.getElementById('mobile').setAttribute('aria-pressed', mobile);
    controls.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', !compare && b.dataset.theme === selected));
    for (const key of compare ? ['sage','rose','navy'] : [selected]) {
      const article = document.createElement('article');
      const title = document.createElement('h2');
      title.textContent = palettes[key].label;
      const frame = document.createElement('iframe');
      frame.title = `معاينة الدعوة — ${palettes[key].label}`;
      frame.src = 'index.html';
      frame.onload = () => {
        const doc = frame.contentDocument;
        {
          const style = doc.createElement('style');
          style.textContent = themedCSS(key);
          doc.head.append(style);
          doc.querySelector('meta[name="theme-color"]').content = palettes[key].colors[2];
        }
        if (!showIntro) doc.getElementById('intro-skip').click();
      };
      article.append(title,frame);
      main.append(article);
    }
  }
  document.getElementById('compare').onclick = () => { compare = !compare; render(); };
  document.getElementById('mobile').onclick = () => { mobile = !mobile; compare = false; render(); };
  document.getElementById('intro').onclick = () => render(true);
  render();
})().catch(error => {
  document.getElementById('previews').textContent = 'تعذّر تحميل المعاينة. افتح الصفحة من السيرفر المحلي وأعد المحاولة.';
  console.error(error);
});
