(() => {
  const picker = document.querySelector('#site-language')
  if (!picker || picker.dataset.ready) return
  picker.dataset.ready = 'true'

  const status = document.querySelector('.site-language-status')
  const supported = new Set(Array.from(picker.options, option => option.value))
  const storageKey = 'vishwvantara-language'
  const ignored = 'script, style, svg, template, noscript, textarea, pre, [translate="no"]'
  const attributes = ['placeholder', 'aria-label', 'alt', 'title']
  const originals = new WeakMap()
  const attributeRecords = new WeakMap()
  const dictionaries = new Map()
  let activeLanguage = 'en'
  let dictionary = {}
  let selection = 0

  function readPreference() {
    try {
      const saved = localStorage.getItem(storageKey)
      return supported.has(saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  }

  function translate(value, context = '') {
    let key = value.trim().replace(/\s+/g, ' ')
    if (context && Object.hasOwn(dictionary, context + key)) key = context + key
    if (!Object.hasOwn(dictionary, key)) return value
    return value.replace(/\S[\s\S]*\S|\S/, () => dictionary[key])
  }

  function translateText(node) {
    const element = node.parentElement
    if (!element || element.closest(ignored)) return
    const record = originals.get(node)
    const source = record?.rendered === node.data ? record.source : node.data
    if (!source.trim()) return

    // Forms and enquiry scripts depend on the English values of implicit options.
    if (element.tagName === 'OPTION' && !element.hasAttribute('value')) {
      element.value = element.value
    }

    const rendered = translate(source, element.closest('h1') ? 'h1:' : '')
    originals.set(node, { source, rendered })
    if (rendered !== node.data) node.data = rendered
  }

  function translateAttributes(element) {
    if (element.closest(ignored)) return
    const records = attributeRecords.get(element) || new Map()
    for (const attribute of attributes) {
      const value = element.getAttribute(attribute)
      if (!value) continue
      const record = records.get(attribute)
      const source = record?.rendered === value ? record.source : value
      const rendered = translate(source)
      records.set(attribute, { source, rendered })
      if (rendered !== value) element.setAttribute(attribute, rendered)
    }
    attributeRecords.set(element, records)
  }

  function translateBranch(root) {
    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root)
      return
    }
    if (root.nodeType !== Node.ELEMENT_NODE || root.closest(ignored)) return
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) translateText(walker.currentNode)
    translateAttributes(root)
    for (const element of root.querySelectorAll('[placeholder],[aria-label],[alt],[title]')) {
      translateAttributes(element)
    }
  }

  const observerOptions = {
    subtree: true, childList: true, characterData: true,
    attributes: true, attributeFilter: attributes,
  }
  const observer = new MutationObserver(records => {
    if (activeLanguage === 'en') return
    observer.disconnect()
    for (const record of records) {
      if (record.type === 'attributes') translateAttributes(record.target)
      if (record.type === 'characterData') translateText(record.target)
      for (const node of record.addedNodes) translateBranch(node)
    }
    observer.observe(document.documentElement, observerOptions)
  })

  async function selectLanguage(code) {
    if (!supported.has(code)) return
    const request = ++selection
    picker.setAttribute('aria-busy', 'true')
    status.textContent = ''
    try {
      if (code !== 'en' && !dictionaries.has(code)) {
        const response = await fetch('/languages/' + code + '.json?v=1')
        if (!response.ok) throw new Error('Translation unavailable')
        dictionaries.set(code, await response.json())
      }
      if (request !== selection) return
      activeLanguage = code
      dictionary = dictionaries.get(code) || {}
      observer.disconnect()
      document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
      picker.value = code
      picker.setAttribute('aria-label', translate('Language'))
      translateBranch(document.body)
      const title = document.querySelector('title')
      if (title) translateBranch(title)
      if (code !== 'en') observer.observe(document.documentElement, observerOptions)
      try { localStorage.setItem(storageKey, code) } catch {}
    } catch {
      if (request !== selection) return
      picker.value = activeLanguage
      status.textContent = translate('Translation unavailable. Please try again.')
    } finally {
      if (request === selection) picker.removeAttribute('aria-busy')
    }
  }

  picker.addEventListener('change', () => void selectLanguage(picker.value))
  const saved = readPreference()
  if (saved !== 'en') void selectLanguage(saved)
})()
