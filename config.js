// Edit this part to personalize. Date: YYYY-MM-DD, or leave empty.
window.LOVE_CONFIG = {
  partner: 'Meraki',
  anniversary: '',
  nickname: 'love',
  foods: [
    {icon:'🍵',name:'Matcha',reply:'Our favorite matcha! So yummy, love!'},
    {icon:'🍓',name:'Stroberi',reply:'Sweet, but still not as sweet as you.'},
    {icon:'🍪',name:'Cookies',reply:'Yum! I’m saving one for you.'}
  ],
  chats: [
    {q:'Do you love me?',a:'Of course I do. Do you even need to ask?'},
    {q:'Do you miss me?',a:'Always, especially when we haven’t talked all day.'},
    {q:'Why are you so cute?',a:'I think I caught it from you.'},
    {q:'What do you want to say today?',a:'Thank you for always being there. I’m really happy to have you around.'}
  ],
  letter: 'Falling in love with you was not planned, but it turned out to be the most beautiful thing. I see truth in your intentions and purity in your soul. I sometimes wonder what I did to deserve you, to deserve your love. Not a single day goes by where I don’t think about you. I never thought I could feel so loved by someone, to have someone feel like home. Thank you, Meraki.\n\n\u2063Kandi'
};

// Penutup surat. SIGN harus sama persis dengan baris terakhir di letter.
(function () {
  const SIGN = '\u2063Kandi'; // \u2063 = penanda tak terlihat, cuma ada di surat

  const css = `
  .sig-wrap{display:block;margin:24px 0 0;text-align:center;white-space:normal;font-style:normal;line-height:1.4}
  .sig-line{display:flex;align-items:center;gap:12px;color:#9cc3e0;font-size:18px}
  .sig-line::before,.sig-line::after{content:'';flex:1;height:1px;background:#dde9f2}
  .sig-name{display:block;margin:18px 0 14px;font:italic 1.15em 'Noto Serif',Georgia,serif;color:#d9789a}
  .sig-heart{display:block;color:#9cc3e0;font-size:18px}`;

  function decorate() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,textarea,.sig-wrap')) continue;
      if (!node.nodeValue.trim().endsWith(SIGN)) continue;

      const wrap = document.createElement('span');
      wrap.className = 'sig-wrap';
      wrap.innerHTML =
        '<span class="sig-line">♡</span><span class="sig-name"></span><span class="sig-heart">♡</span>';
      wrap.querySelector('.sig-name').textContent = SIGN.slice(1);

      node.nodeValue = node.nodeValue.slice(0, node.nodeValue.lastIndexOf(SIGN)).trimEnd();
      node.parentNode.insertBefore(wrap, node.nextSibling);
      return;
    }
  }

  function start() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    new MutationObserver(() => decorate())
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    decorate();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
