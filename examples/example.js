(() => {
  const fd = window.FineDesign
  const root = document.querySelector('main')
  const find = selector => root.querySelector(selector)
  find('#bar').innerHTML = fd.header('Fine Design', 'Component example')
  find('#theme').innerHTML = fd.segments(['Light', 'Dark'], 0, 'Appearance')
  find('#item').innerHTML = fd.row('Orbit', 'Solar series · Study 03', true, 'Columns2')
  find('#lens').innerHTML = fd.zoom(100)
  find('#controls').innerHTML = fd.action('Review proof', 'Check')
  find('#state').innerHTML = fd.status('warning', 'Awaiting review')
  let zoom = 100

  find('#theme').addEventListener('click', event => {
    const target = event.target.closest('button')
    if (!target) return
    const dark = target.dataset.fd === 'segment-1'
    root.classList.toggle('fd-dark', dark)
    root.classList.toggle('fd-light', !dark)
    for (const button of find('#theme').querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button === target))
    }
  })

  find('#lens').addEventListener('click', event => {
    const target = event.target.closest('button')
    if (!target) return
    const name = target.dataset.fd
    zoom = name === 'center' ? 100 : zoom + (name === 'plus' ? 25 : -25)
    find('.mat svg').style.transform = 'scale(' + zoom / 100 + ')'
    find('output').textContent = zoom + '%'
    find('[data-fd="plus"]').disabled = zoom >= 200
    find('[data-fd="minus"]').disabled = zoom <= 50
    if (target.disabled) find('[data-fd="center"]').focus()
  })

  const review = find('#controls button')
  review.addEventListener('click', async () => {
    const accepted = await fd.confirmAction(root, 'Mark Orbit as reviewed?',
      'Only this local example changes.', 'Mark reviewed')
    if (!accepted) return
    find('#state').innerHTML = fd.status('ok', 'Reviewed')
    review.disabled = true
    find('#state').tabIndex = -1
    find('#state').focus()
  })
})()
