const escape = (value: string) => value.replace(/[&"<>]/g, c => ({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]!))

export function navigation(section: string, logo = '/images/logo.png') {
  const links = [['home','Home','/'],['about','Company','/about'],['products','Portfolio','/products'],['brand','Vishvanta','/vishvanta'],['contact','Connect','/contact']]
  return `<header class="site-head shared-navigation">
    <a class="main-logo ${logo === '/images/logo.png' ? 'original-logo' : ''}" href="/" aria-label="Vishwvantara home"><img src="${escape(logo)}" width="250" height="75" alt="Vishwvantara Exports Private Limited"></a>
    <nav id="links" aria-label="Main">${links.map(([key,label,url])=>`<a href="${url}" ${key===section?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <a class="main-quote" href="/vishvanta#enquiry">Trade Enquiry</a>
    <button class="main-menu" aria-label="Toggle navigation" aria-controls="links" aria-expanded="false"></button>
  </header>`
}
