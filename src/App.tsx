import { useEffect, useRef, useState } from 'react'
import QRCodeStyling from 'qr-code-styling'
import { useTranslation } from 'react-i18next'
import { ArrowDown, ArrowUpRight, Check, ChevronDown, Download, Globe2, ImagePlus, Languages, Link2, LockKeyhole, Palette, QrCode, RotateCcw, Sparkles, Upload, X } from 'lucide-react'
import { validateLogo, validateUrl } from './utils'

type QRInstance = InstanceType<typeof QRCodeStyling>
const currentYear = new Date().getFullYear()

export default function App() {
  const { t, i18n } = useTranslation()
  const [url, setUrl] = useState('')
  const [generatedUrl, setGeneratedUrl] = useState('')
  const [error, setError] = useState('')
  const [foreground, setForeground] = useState('#172554')
  const [background, setBackground] = useState('#FFFFFF')
  const [logo, setLogo] = useState<File | null>(null)
  const [logoUrl, setLogoUrl] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)
  const qrHost = useRef<HTMLDivElement>(null)
  const qrRef = useRef<QRInstance | null>(null)
  const fileRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    return () => { if (logoUrl) URL.revokeObjectURL(logoUrl) }
  }, [logoUrl])

  useEffect(() => {
    if (!generatedUrl || !qrHost.current) return
    const options = {
      width: 640,
      height: 640,
      type: 'svg' as const,
      data: generatedUrl,
      margin: 28,
      qrOptions: { errorCorrectionLevel: 'H' as const, mode: 'Byte' as const },
      dotsOptions: { color: foreground, type: 'rounded' as const },
      cornersSquareOptions: { color: foreground, type: 'extra-rounded' as const },
      cornersDotOptions: { color: foreground, type: 'dot' as const },
      backgroundOptions: { color: background },
      image: logoUrl || undefined,
      imageOptions: { hideBackgroundDots: true, imageSize: 0.18, margin: 8, crossOrigin: 'anonymous' as const },
    }
    if (!qrRef.current) {
      qrRef.current = new QRCodeStyling(options)
      qrHost.current.innerHTML = ''
      qrRef.current.append(qrHost.current)
    } else {
      qrRef.current.update(options)
    }
  }, [generatedUrl, foreground, background, logoUrl])

  const createQR = () => {
    const result = validateUrl(url)
    if (!result.valid) { setError(result.reason); setGeneratedUrl(''); return }
    setError('')
    setGeneratedUrl(result.value)
  }

  const download = async (extension: 'png' | 'svg') => {
    if (!qrRef.current || !generatedUrl) return
    setBusy(true)
    try {
      await qrRef.current.download({ name: 'qr-studio', extension })
    } finally {
      setBusy(false)
    }
  }

  const changeLogo = (file?: File) => {
    if (!file) return
    if (!validateLogo(file)) { setError('logoInvalid'); return }
    setError('')
    setLogo(file)
    setLogoUrl(URL.createObjectURL(file))
  }

  const switchLanguage = () => {
    void i18n.changeLanguage(i18n.language === 'en' ? 'th' : 'en')
  }

  const copyUrl = async () => {
    if (!generatedUrl) return
    try {
      await navigator.clipboard.writeText(generatedUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch { setError('invalid') }
  }

  const resetColors = () => { setForeground('#172554'); setBackground('#FFFFFF') }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="QR Studio home">
          <span className="brand-mark"><QrCode size={21} strokeWidth={2.3} /></span>
          <span>qr<span className="brand-light">studio</span><span className="brand-period">.</span></span>
        </a>
        <div className="top-actions">
          <span className="privacy-chip"><LockKeyhole size={13} /> {t('privacy')}</span>
          <button className="language-button" onClick={switchLanguage} aria-label="Switch language">
            <Languages size={16} /><span>{i18n.language === 'en' ? 'ไทย' : 'EN'}</span><ChevronDown size={13} />
          </button>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="eyebrow"><Sparkles size={13} /> {t('badge')}</div>
          <h1>{t('title')}<br /><span>{t('titleAccent')}</span></h1>
          <p>{t('subtitle')}</p>
        </section>

        <section className="workspace" aria-label="QR code generator">
          <div className="editor-column">
            <div className="panel url-panel">
              <div className="section-heading"><span className="step-number">01</span><div><h2>{t('urlLabel')}</h2><p>Paste the link you want to share</p></div></div>
              <div className="url-field">
                <Link2 size={18} />
                <input value={url} onChange={(event) => { setUrl(event.target.value); setError('') }} onKeyDown={(event) => { if (event.key === 'Enter') createQR() }} placeholder={t('urlPlaceholder')} type="url" inputMode="url" autoComplete="url" />
                {url && <button className="clear-button" onClick={() => { setUrl(''); setGeneratedUrl(''); setError('') }} aria-label="Clear URL"><X size={16} /></button>}
              </div>
              {error && <p className="error-message">{t(error)}</p>}
              <button className="primary-button" onClick={createQR}><QrCode size={17} /> {t('generate')} <ArrowUpRight size={16} /></button>
            </div>

            <div className="panel customize-panel">
              <div className="section-heading"><span className="step-number">02</span><div><h2>{t('customize')}</h2><p>Small details. Big difference.</p></div><button className="reset-button" onClick={resetColors}><RotateCcw size={13} /> {t('reset')}</button></div>
              <div className="color-grid">
                <label className="color-control"><span>{t('foreground')}</span><span className="color-input-wrap"><input type="color" value={foreground} onChange={(e) => setForeground(e.target.value)} /><code>{foreground.toUpperCase()}</code></span></label>
                <label className="color-control"><span>{t('background')}</span><span className="color-input-wrap"><input type="color" value={background} onChange={(e) => setBackground(e.target.value)} /><code>{background.toUpperCase()}</code></span></label>
              </div>
              <div className="logo-control">
                <div className="logo-copy"><span className="logo-icon"><ImagePlus size={17} /></span><span><strong>{t('logo')}</strong><small>{t('logoHint')}</small></span></div>
                {logo ? <button className="upload-button uploaded" onClick={() => { setLogo(null); setLogoUrl('') }}><Check size={15} /> {logo.name.length > 15 ? logo.name.slice(0, 12) + '…' : logo.name}<X size={14} /></button> : <button className="upload-button" onClick={() => fileRef.current?.click()}><Upload size={15} /> {t('uploadLogo')}</button>}
                <input ref={fileRef} className="visually-hidden" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => changeLogo(e.target.files?.[0])} />
              </div>
            </div>
          </div>

          <div className="preview-column">
            <div className="panel preview-panel">
              <div className="preview-heading"><div><span className="step-number">03</span><h2>{t('preview')}</h2></div><span className={generatedUrl ? 'status-pill ready' : 'status-pill'}><span />{generatedUrl ? t('ready') : 'Awaiting link'}</span></div>
              <div className="qr-stage">
                {generatedUrl ? <div className="qr-render" ref={qrHost} /> : <div className="empty-state"><div className="empty-qr"><QrCode size={54} strokeWidth={1.2} /></div><strong>{t('previewHint')}</strong><span>Enter a URL to get started</span></div>}
              </div>
              {generatedUrl && <div className="preview-url"><Globe2 size={14} /><span>{generatedUrl}</span><button onClick={copyUrl} aria-label="Copy URL">{copied ? <Check size={14} /> : <ArrowDown size={14} />}</button></div>}
              <div className="download-area">
                <div className="download-title"><h3>{t('download')}</h3><span>2 FORMATS</span></div>
                <div className="download-grid">
                  <button className="download-card" disabled={!generatedUrl || busy} onClick={() => void download('png')}><span className="file-icon png">PNG</span><span><strong>{t('png')}</strong><small>{t('pngHint')}</small></span><Download size={17} /></button>
                  <button className="download-card" disabled={!generatedUrl || busy} onClick={() => void download('svg')}><span className="file-icon svg">SVG</span><span><strong>{t('svg')}</strong><small>{t('svgHint')}</small></span><Download size={17} /></button>
                </div>
              </div>
            </div>
            <div className="scan-tip"><Sparkles size={14} /><span>{t('scanTip')}</span></div>
          </div>
        </section>

        <section className="trust-strip"><div><span className="trust-icon"><LockKeyhole size={17} /></span><span><strong>{t('secure')}</strong><small>{t('secureText')}</small></span></div><div><span className="trust-icon"><Palette size={17} /></span><span><strong>Made to be yours</strong><small>Personalize every detail, instantly.</small></span></div><div><span className="trust-icon"><Download size={17} /></span><span><strong>Ready for anywhere</strong><small>Export crisp PNG and SVG files.</small></span></div></section>
      </main>

      <footer className="footer"><a className="brand footer-brand" href="#"><span className="brand-mark"><QrCode size={17} /></span><span>qr<span className="brand-light">studio</span><span className="brand-period">.</span></span></a><span>{t('footer')}</span><span className="footer-right">© {currentYear} QR Studio</span></footer>
    </div>
  )
}
