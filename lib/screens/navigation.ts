const escape = (value: string) => value.replace(/[&"<>]/g, c => ({'&':'&amp;','"':'&quot;','<':'&lt;','>':'&gt;'}[c]!))

export function navigation(section: string, logo = '/images/logo.png') {
  const links = [['home','Home','/'],['about','Company','/about'],['products','Portfolio','/products'],['brand','Vishvanta','/vishvanta'],['contact','Connect','/contact']]
  const languages = [
    ['en', 'English'], ['ar', 'العربية'], ['hi', 'हिन्दी'], ['es', 'Español'],
    ['fr', 'Français'], ['zh', '简体中文'], ['ta', 'தமிழ்'], ['si', 'සිංහල'],
    ['ms', 'Bahasa Melayu'], ['ml', 'മലയാളം'],
  ]
  return `<header class="site-head shared-navigation">
    <a class="main-logo ${logo === '/images/logo.png' ? 'original-logo' : ''}" href="/" aria-label="Vishwvantara home"><img src="${escape(logo)}" width="250" height="75" alt="Vishwvantara Exports Private Limited"></a>
    <nav id="links" aria-label="Main">${links.map(([key,label,url])=>`<a href="${url}" ${key===section?'aria-current="page"':''}>${label}</a>`).join('')}
      <div class="site-language" translate="no">
        <details id="site-language">
          <summary aria-label="Language: English">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>
            <bdi class="site-language-current" lang="en">English</bdi>
            <svg class="site-language-chevron" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          </summary>
          <ul class="site-language-options">
            ${languages.map(([code,label])=>`<li><button type="button" data-language="${code}" aria-pressed="${code === 'en'}"><bdi lang="${code === 'zh' ? 'zh-Hans' : code}">${label}</bdi><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="m3 8 3 3 7-7"/></svg></button></li>`).join('')}
          </ul>
        </details>
        <span class="site-language-status" role="status"></span>
      </div>
    </nav>
    <a class="main-quote" href="/vishvanta#enquiry">Trade Enquiry</a>
    <button class="main-menu" aria-label="Toggle navigation" aria-controls="links" aria-expanded="false"></button>
  </header>`
}
