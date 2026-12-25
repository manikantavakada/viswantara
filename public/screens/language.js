(() => {
  const picker = document.querySelector('#site-language')
  if (!picker || picker.dataset.ready) return
  picker.dataset.ready = 'true'

  const status = document.querySelector('.site-language-status')
  const trigger = picker.querySelector('summary')
  const current = picker.querySelector('.site-language-current')
  const choices = new Map(Array.from(picker.querySelectorAll('[data-language]'),
    button => [button.dataset.language, button]))
  const storageKey = 'vishwvantara-language'
  const ignored = 'script, style, svg, template, noscript, time, [translate="no"]'
  const ignoredText = ignored + ', textarea, pre, [contenteditable="true"]'
  const literal = /^(?:[\p{N}\s\p{P}\p{S}]+|\d{1,2}:\d{2}\s*(?:am|pm)|[\w.+-]+@[\w.-]+\.[\w-]+|https?:\/\/\S+)$/iu
  const protectedValues = /[\w.+-]+@[\w.-]+\.[\w-]+|https?:\/\/[^\s,;]+|\p{Nd}+(?:[.,:/-]\p{Nd}+)*/gu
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
      return choices.has(saved) ? saved : 'en'
    } catch {
      return 'en'
    }
  }

  function translate(value, context = '') {
    let key = value.trim().replace(/\s+/g, ' ')
    if (literal.test(key)) return value
    const sourceValues = key.match(protectedValues)
    if (context && Object.hasOwn(dictionary, context + key)) key = context + key
    if (!Object.hasOwn(dictionary, key)) return value
    let translation = dictionary[key]
    const translatedValues = sourceValues && translation.match(protectedValues)
    if (sourceValues && translatedValues?.length === sourceValues.length &&
        [...translatedValues].sort().join('\n') !== [...sourceValues].sort().join('\n')) {
      let index = 0
      translation = translation.replace(protectedValues, () => sourceValues[index++])
    }
    return value.replace(/\S[\s\S]*\S|\S/, () => translation)
  }

  window.vishwvantaraTranslate = translate

  function translateText(node) {
    const element = node.parentElement
    if (!element || element.closest(ignoredText)) return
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
    const choice = choices.get(code)
    if (!choice) return
    const request = ++selection
    picker.setAttribute('aria-busy', 'true')
    status.textContent = ''
    try {
      if (code !== 'en' && !dictionaries.has(code)) {
        const response = await fetch('/languages/' + code + '.json?v=2')
        if (!response.ok) throw new Error('Translation unavailable')
        dictionaries.set(code, await response.json())
      }
      if (request !== selection) return
      activeLanguage = code
      dictionary = dictionaries.get(code) || {}
      observer.disconnect()
      document.documentElement.lang = code === 'zh' ? 'zh-Hans' : code
      document.documentElement.dir = code === 'ar' ? 'rtl' : 'ltr'
      const name = choice.querySelector('bdi')
      current.textContent = name.textContent
      current.lang = name.lang
      trigger.setAttribute('aria-label', translate('Language') + ': ' + name.textContent)
      for (const button of choices.values()) {
        button.setAttribute('aria-pressed', String(button === choice))
      }
      translateBranch(document.body)
      const title = document.querySelector('title')
      if (title) translateBranch(title)
      if (code !== 'en') observer.observe(document.documentElement, observerOptions)
      try { localStorage.setItem(storageKey, code) } catch {}
    } catch {
      if (request !== selection) return
      status.textContent = translate('Translation unavailable. Please try again.')
    } finally {
      if (request === selection) picker.removeAttribute('aria-busy')
    }
  }

  for (const [code, button] of choices) {
    button.addEventListener('click', () => {
      picker.open = false
      trigger.focus()
      void selectLanguage(code)
    })
  }
  picker.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !picker.open) return
    event.stopPropagation()
    picker.open = false
    trigger.focus()
  })
  document.addEventListener('pointerdown', event => {
    if (picker.open && !picker.contains(event.target)) picker.open = false
  })
  picker.addEventListener('focusout', event => {
    if (event.relatedTarget && !picker.contains(event.relatedTarget)) picker.open = false
  })
  const saved = readPreference()
  if (saved !== 'en') void selectLanguage(saved)
})()
