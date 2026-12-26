export async function exportQr(svg: SVGSVGElement, format: 'png' | 'svg', size: number) {
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  copy.removeAttribute('class')
  const source = new Blob([new XMLSerializer().serializeToString(copy)], { type: 'image/svg+xml;charset=utf-8' })
  const svgUrl = URL.createObjectURL(source)
  let downloadUrl = svgUrl
  try {
    if (format === 'png') {
      const image = new Image()
      image.src = svgUrl
      await image.decode()
      const canvas = document.createElement('canvas')
      const modules = svg.viewBox.baseVal.width
      canvas.width = canvas.height = modules * Math.ceil(size * 3 / modules)
      const context = canvas.getContext('2d')
      if (!context) throw new Error('Canvas unavailable')
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'))
      if (!png) throw new Error('Image unavailable')
      downloadUrl = URL.createObjectURL(png)
    }
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = 'wifi-qr.' + format
    link.click()
  } finally {
    setTimeout(() => {
      URL.revokeObjectURL(svgUrl)
      if (downloadUrl !== svgUrl) URL.revokeObjectURL(downloadUrl)
    }, 1000)
  }
}
