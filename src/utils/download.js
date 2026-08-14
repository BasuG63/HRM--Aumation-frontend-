export function downloadBlob(response, filename) {
  let blob
  if (response instanceof Blob) blob = response
  else if (response.data instanceof Blob) blob = response.data
  else blob = new Blob([response.data], { type: response.headers?.['content-type'] || 'application/pdf' })

  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}