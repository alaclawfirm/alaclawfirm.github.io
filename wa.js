/* زر واتساب الثابت – يظهر في كل صفحات الموقع */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var msg=en?'Hello, I would like a legal consultation (from alaclawfirm.com)':'السلام عليكم، أرغب في استشارة قانونية (من موقع المكتب)';
  var css='.wa-float{position:fixed;bottom:20px;'+(en?'right':'left')+':20px;z-index:999;display:flex;align-items:center;gap:8px;background:#25D366;color:#fff;text-decoration:none;font-weight:700;font-size:15px;border-radius:999px;padding:12px 18px 12px 14px;box-shadow:0 6px 18px rgba(0,0,0,.25);font-family:inherit}'+
    '.wa-float:hover{background:#1ebe5b}.wa-float svg{width:26px;height:26px;flex:none}'+
    '@media(max-width:600px){.wa-float span{display:none}.wa-float{padding:13px}}'+
    '@media print{.wa-float{display:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  var a=document.createElement('a');
  a.className='wa-float';a.href='https://wa.me/201143321585?text='+encodeURIComponent(msg);
  a.target='_blank';a.rel='noopener';a.setAttribute('aria-label',en?'Chat with us on WhatsApp':'تواصل معنا على واتساب');
  a.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="#fff" d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.6 12.7-12.6S23 3 16 3zm0 23.1c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.2 5.1 16 5.1s10.6 4.7 10.6 10.5S21.8 26.1 16 26.1zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.2-.2-.3 0-.5.1-.7l.5-.6c.2-.2.2-.4.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.5c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg><span>'+(en?'WhatsApp':'واتساب')+'</span>';
  (document.body?document.body:document.documentElement).appendChild(a);
})();

/* نافذة الدردشة المباشرة (tawk.to) – في الجهة المقابلة لزر واتساب */
(function(){
  var en=(document.documentElement.lang||'').indexOf('en')===0;
  var pos=en?'bl':'br';
  window.Tawk_API=window.Tawk_API||{};window.Tawk_LoadStart=new Date();
  Tawk_API.customStyle={visibility:{desktop:{position:pos,xOffset:20,yOffset:20},mobile:{position:pos,xOffset:10,yOffset:10}}};
  var s1=document.createElement('script'),s0=document.getElementsByTagName('script')[0];
  s1.async=true;s1.src='https://embed.tawk.to/6b206910e3d5aa4403bcd089/1k9r9kqm9';
  s1.charset='UTF-8';s1.setAttribute('crossorigin','*');
  s0.parentNode.insertBefore(s1,s0);
})();
