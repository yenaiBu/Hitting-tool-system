// 生成宣纸风格分享海报（Canvas 导出 PNG），用于传播拉新

function wrapLines(ctx, text, maxWidth) {
  const lines = []
  String(text || '').split('\n').forEach(paragraph => {
    let line = ''
    for (const ch of paragraph) {
      if (ctx.measureText(line + ch).width > maxWidth && line) {
        lines.push(line)
        line = ch
      } else {
        line += ch
      }
    }
    lines.push(line)
  })
  return lines
}

// 生成二维码样式的装饰矩阵（仅展示用）
function drawQrBox(ctx, x, y, size, seedText) {
  const cells = 15
  const cell = size / cells
  let seed = 0
  for (let i = 0; i < seedText.length; i++) seed = (seed * 31 + seedText.charCodeAt(i)) >>> 0
  ctx.fillStyle = '#2f3b33'
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const edge = r < 3 || c < 3 || r > cells - 4 || c > cells - 4
      seed = (seed * 1103515245 + 12345) & 0x7fffffff
      const on = edge ? ((r + c) % 2 === 0) : (seed % 3 === 0)
      if (on) ctx.fillRect(x + c * cell, y + r * cell, cell - 1, cell - 1)
    }
  }
}

export function downloadPoster({ tag, title, content, author, brand, slogan }) {
  const W = 720
  const H = 1040
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // 宣纸底色与纹理
  ctx.fillStyle = '#f6f3e7'
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = 'rgba(90, 80, 50, 0.05)'
  ctx.lineWidth = 1
  for (let y = 0; y < H; y += 4) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(W, y)
    ctx.stroke()
  }

  // 边框
  ctx.strokeStyle = 'rgba(110, 130, 95, 0.55)'
  ctx.lineWidth = 2
  ctx.strokeRect(28, 28, W - 56, H - 56)
  ctx.strokeStyle = 'rgba(110, 130, 95, 0.28)'
  ctx.lineWidth = 1
  ctx.strokeRect(42, 42, W - 84, H - 84)

  // 顶部品牌
  ctx.textAlign = 'center'
  ctx.fillStyle = '#7fa065'
  ctx.font = '20px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText(brand || '竹 林 禅 院', W / 2, 104)

  // 朱砂标签
  ctx.fillStyle = '#a8432f'
  ctx.fillRect(W / 2 - 74, 136, 148, 40)
  ctx.fillStyle = '#f8f3e4'
  ctx.font = '18px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText(tag || '今日分享', W / 2, 163)

  // 正文
  ctx.fillStyle = '#2f3b33'
  const bodyFont = content && content.length > 60 ? 30 : 36
  ctx.font = `${bodyFont}px "Kaiti SC", "STKaiti", "KaiTi", serif`
  const lines = wrapLines(ctx, content, W - 170)
  const lineHeight = bodyFont + 26
  const bodyStart = 300 - Math.min(0, (lines.length - 6) * 10)
  lines.forEach((line, i) => {
    ctx.fillText(line, W / 2, bodyStart + i * lineHeight)
  })
  const afterBodyY = bodyStart + (lines.length - 1) * lineHeight

  // 标题与作者
  if (title) {
    ctx.fillStyle = '#6f7a6d'
    ctx.font = '22px "Kaiti SC", "STKaiti", "KaiTi", serif'
    ctx.fillText(`《${title}》`, W / 2, afterBodyY + 76)
  }
  if (author) {
    ctx.fillStyle = '#7fa065'
    ctx.font = '20px "Kaiti SC", "STKaiti", "KaiTi", serif'
    ctx.fillText(`—— ${author}`, W / 2, afterBodyY + (title ? 118 : 78))
  }

  // 底部分割线
  ctx.strokeStyle = 'rgba(110, 130, 95, 0.4)'
  ctx.setLineDash([8, 8])
  ctx.beginPath()
  ctx.moveTo(90, H - 230)
  ctx.lineTo(W - 90, H - 230)
  ctx.stroke()
  ctx.setLineDash([])

  // 底部品牌区
  ctx.textAlign = 'left'
  ctx.fillStyle = '#2f3b33'
  ctx.font = 'bold 28px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText('竹院观天', 96, H - 150)
  ctx.fillStyle = '#6f7a6d'
  ctx.font = '18px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText(slogan || '打工人的每日精神补给站', 96, H - 112)
  ctx.fillStyle = '#a8432f'
  ctx.font = '16px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText('扫码体验 · 每日天气 / 语录 / 诗句 / 热榜', 96, H - 80)

  // 装饰二维码
  drawQrBox(ctx, W - 196, H - 208, 112, `${tag}|${content}`)
  ctx.strokeStyle = 'rgba(110, 130, 95, 0.5)'
  ctx.lineWidth = 1
  ctx.strokeRect(W - 204, H - 216, 128, 128)

  // 印章
  ctx.fillStyle = '#a8432f'
  ctx.fillRect(W - 120, 80, 46, 46)
  ctx.fillStyle = '#f8f3e4'
  ctx.textAlign = 'center'
  ctx.font = '24px "Kaiti SC", "STKaiti", "KaiTi", serif'
  ctx.fillText('禅', W - 97, 112)

  // 导出下载
  const link = document.createElement('a')
  link.download = `zen-poster-${Date.now()}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}
