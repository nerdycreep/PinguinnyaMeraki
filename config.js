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
  @import url('https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&display=swap');
  .sig-wrap{display:block;margin:28px 0 6px;text-align:center;white-space:normal;font-style:normal}
  .sig-line{display:flex;align-items:center;gap:14px;color:#9cc3e0;font-size:22px}
  .sig-line::before,.sig-line::after{content:'';flex:1;height:1px;background:linear-gradient(90deg,transparent,#b9d5ea)}
  .sig-line::after{transform:scaleX(-1)}
  .sig-line i{font-style:normal;animation:sig-beat 1.4s ease-in-out infinite}
  .sig-name{display:inline-block;margin-top:14px;padding:0 12px;font:700 50px/1.3 'Dancing Script',cursive;color:#d6648a;clip-path:inset(0 100% 0 0)}
  .sig-stroke{display:block;width:170px;height:22px;margin:-4px auto 0;fill:none;stroke:#e59ab3;stroke-width:2;stroke-linecap:round}
  .sig-stroke path{stroke-dasharray:100;stroke-dashoffset:100}
  .sig-wrap.show .sig-name{animation:sig-write 2s .3s ease forwards}
  .sig-wrap.show .sig-stroke path{animation:sig-draw 1.2s 2.1s ease forwards}
  @keyframes sig-write{to{clip-path:inset(0 0 0 0)}}
  @keyframes sig-draw{to{stroke-dashoffset:0}}
  @keyframes sig-beat{50%{transform:scale(1.35)}}
  @media (prefers-reduced-motion:reduce){
    .sig-line i{animation:none}
    .sig-wrap .sig-name{clip-path:none}
    .sig-wrap .sig-stroke path{stroke-dashoffset:0}
  }`;

  function decorate(seen) {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('script,style,textarea,.sig-wrap')) continue;
      if (!node.nodeValue.trim().endsWith(SIGN)) continue;

      const wrap = document.createElement('span');
      wrap.className = 'sig-wrap';
      wrap.innerHTML =
        '<span class="sig-line"><i>♡</i></span>' +
        '<br><span class="sig-name"></span>' +
        '<svg class="sig-stroke" viewBox="0 0 170 22"><path pathLength="100" d="M5 12C45 20 70 2 82 8c10 6-8 16-6 6 3-14 25-8 9 3 25-3 50-5 80-11"/></svg>';
      wrap.querySelector('.sig-name').textContent = SIGN.slice(1);

      node.nodeValue = node.nodeValue.slice(0, node.nodeValue.lastIndexOf(SIGN)).trimEnd();
      node.parentNode.insertBefore(wrap, node.nextSibling);
      seen.observe(wrap);
      return;
    }
  }

  function start() {
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    // animasi baru jalan pas tanda tangannya kelihatan di layar
    const seen = new IntersectionObserver(entries => {
      entries.forEach(e => e.target.classList.toggle('show', e.isIntersecting));
    }, { threshold: 0.6 });

    new MutationObserver(() => decorate(seen))
      .observe(document.body, { childList: true, subtree: true, characterData: true });
    decorate(seen);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
