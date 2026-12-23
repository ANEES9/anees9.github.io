// Tells the CSS that JavaScript is running, so reveal effects can be used
document.documentElement.classList.add('js')

// ===== Skills: edit this list to change the section =====
const skills = [
  { group: 'Test automation', items: ['Playwright', 'TypeScript', 'JavaScript', 'Selenium WebDriver', 'Java', 'TestNG', 'Maven', 'Page Object Model'] },
  { group: 'API and database', items: ['Postman', 'SQL', 'REST API testing', 'Playwright API', 'Data validation'] },
  { group: 'Manual testing', items: ['Functional', 'Regression', 'Smoke', 'Sanity', 'Exploratory', 'Integration', 'End-to-end', 'Cross-browser', 'Mobile devices', 'Localization', 'Internationalization'] },
  { group: 'Accessibility and performance', items: ['axe DevTools', 'Lighthouse', 'ChromeVox', 'VoiceOver', 'Narrator', 'Magnifier', 'Chrome DevTools', 'JMeter (basic)'] },
  { group: 'CI/CD and version control', items: ['GitLab CI/CD', 'Docker', 'Git', 'Docker Compose'] },
  { group: 'Test management and reporting', items: ['Testmo', 'Jira', 'Allure Reports', 'Buganizer'] },
  { group: 'AI-assisted testing', items: ['Claude', 'Playwright MCP', 'Playwright CLI'] },
  { group: 'Ways of working', items: ['Agile/Scrum', 'SDLC', 'STLC', 'BDD fundamentals', 'Gherkin'] }
]

document.getElementById('skillList').innerHTML = skills.map(({ group, items }) => `
  <div>
    <dt>${group}</dt>
    <dd>${items.map(s => `<span>${s}</span>`).join('')}</dd>
  </div>`).join('')

// ===== Mobile menu =====
const menuButton = document.getElementById('menuButton')
const nav = document.getElementById('siteNav')

function setMenu(open) {
  nav.classList.toggle('open', open)
  menuButton.setAttribute('aria-expanded', open)
  menuButton.textContent = open ? 'Close' : 'Menu'
}
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')))
nav.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false) })
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false)
    menuButton.focus()
  }
})

// ===== Active navigation link and back-to-top button =====
const navLinks = [...nav.querySelectorAll('a')]
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')))
const toTop = document.getElementById('toTop')

function onScroll() {
  const line = innerHeight * 0.35
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4
  let current = sections.filter(s => s.getBoundingClientRect().top <= line).at(-1)
  if (atEnd) current = sections.at(-1)
  navLinks.forEach((link, i) => {
    if (sections[i] === current) link.setAttribute('aria-current', 'true')
    else link.removeAttribute('aria-current')
  })
  toTop.classList.toggle('show', scrollY > innerHeight * 0.8)
}
addEventListener('scroll', onScroll, { passive: true })
addEventListener('resize', onScroll)
onScroll()

// ===== Scroll reveal =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return
    entry.target.classList.add('seen')
    revealObserver.unobserve(entry.target)
  })
}, { rootMargin: '0px 0px -6% 0px' })
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el))

// ===== Hero drawing: before and after the fix =====
const demo = document.getElementById('demo')
const demoResult = document.getElementById('demoResult')
const demoText = {
  before: 'A user in A could read the employee data of B.',
  after: 'The same request is now refused.'
}
demo.querySelectorAll('[data-set]').forEach(button => {
  button.addEventListener('click', () => {
    const state = button.dataset.set
    demo.classList.add('reset')          // move the token back to the start
    demo.dataset.state = state
    demo.getBoundingClientRect()         // apply the start position first
    demo.classList.remove('reset')       // then let it travel
    demoResult.textContent = demoText[state]
    demo.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b === button))
  })
})

// ===== Copy email =====
const myEmail = 'hasan.anees45@gmail.com'
const copyButton = document.getElementById('copyEmail')
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(myEmail)
    copyButton.textContent = 'Email address copied'
  } catch {
    copyButton.textContent = 'Select the address above to copy it'
  }
  setTimeout(() => { copyButton.textContent = 'Copy email address' }, 2500)
})

// ===== Contact form =====
// It opens the visitor's email app. To send from the page itself, connect a
// form service such as Formspree (see README.md).
const form = document.getElementById('contactForm')
const formStatus = document.getElementById('formStatus')

function check(field) {
  const value = field.value.trim()
  let error = ''
  if (!value) error = `Enter your ${field.name}`
  else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Enter a full email address, like name@company.com'
  document.getElementById(`${field.id}Error`).textContent = error
  field.setAttribute('aria-invalid', Boolean(error))
  return !error
}

const fields = [...form.querySelectorAll('input, textarea')]
fields.forEach(field => field.addEventListener('input', () => {
  if (field.getAttribute('aria-invalid') === 'true') check(field)
}))

form.addEventListener('submit', event => {
  event.preventDefault()
  formStatus.textContent = ''
  const bad = fields.filter(field => !check(field))
  if (bad.length) return bad[0].focus()

  const { name, email, subject, message } = Object.fromEntries(new FormData(form))
  const body = `${message}\n\n${name}\n${email}`
  location.href = `mailto:${myEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  formStatus.textContent = `Your email app should open now. If it doesn't, write to ${myEmail}.`
})

document.getElementById('year').textContent = new Date().getFullYear()
