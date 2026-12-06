// Applies the visitor's saved colour theme before the page paints. It is a separate file because
// the Content-Security-Policy does not allow inline scripts. See src/lib/theme.ts.
;(function () {
  var theme = 'navy'
  try {
    if (localStorage.getItem('sg2-theme') === 'light') theme = 'light'
  } catch {
    // Storage can be unavailable; the default theme still applies.
  }
  document.documentElement.setAttribute('data-theme', theme)
  var meta = document.querySelector('meta[name="theme-color"]')
  if (meta && theme === 'light') meta.setAttribute('content', '#ede9e1')
})()
