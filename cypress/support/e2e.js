Cypress.on('uncaught:exception', (err, runnable) => {
  // Ignore DemoQA cross-origin script error
  if (err.message.includes('Script error')) {
    return false
  }
})



Cypress.on('window:before:load', (win) => {
  const style = win.document.createElement('style')
  style.innerHTML = `
    *, *::before, *::after {
      transition: none !important;
      animation: none !important;
    }
  `
  win.document.head.appendChild(style)
})
