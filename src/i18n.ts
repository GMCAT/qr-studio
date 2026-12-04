import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: { translation: {
    badge: 'FREE QR CODE GENERATOR', title: 'Make your link', titleAccent: 'scan-able.',
    subtitle: 'Turn any website URL into a beautiful QR code. Customize it, make it yours, and download in seconds.',
    urlLabel: 'Website URL', urlPlaceholder: 'https://example.com', generate: 'Generate QR code',
    preview: 'Live preview', ready: 'Your QR code is ready', previewHint: 'Your QR code will appear here',
    customize: 'Make it yours', foreground: 'QR color', background: 'Background', logo: 'Center logo',
    uploadLogo: 'Upload image', removeLogo: 'Remove logo', logoHint: 'PNG, JPG or WebP · up to 5 MB',
    download: 'Download QR code', png: 'Download PNG', svg: 'Download SVG', pngHint: 'Best for web & sharing', svgHint: 'Best for print & design',
    secure: 'Private by design', secureText: 'Your link and logo never leave this device.',
    invalid: 'Please enter a valid http:// or https:// URL.', tooLong: 'This URL is too long to create a reliable QR code.',
    logoInvalid: 'Choose a PNG, JPEG or WebP image under 5 MB.', reset: 'Reset colors',
    captionLabel: 'Text below QR code (optional)', captionPlaceholder: 'Add a title, note, or instructions?', captionHint: 'This text will appear below the QR code in downloaded files.',
    footer: 'Made for links worth sharing.', privacy: 'Your data stays on your device',
    scanTip: 'Tip: test your QR code with a phone before printing.',
  }},
  th: { translation: {
    badge: 'เครื่องมือสร้าง QR CODE ฟรี', title: 'เปลี่ยนลิงก์ให้', titleAccent: 'สแกนได้ทันที',
    subtitle: 'แปลง URL เว็บไซต์เป็น QR Code ที่สวยงาม ปรับแต่งในแบบของคุณ แล้วดาวน์โหลดได้ภายในไม่กี่วินาที',
    urlLabel: 'URL เว็บไซต์', urlPlaceholder: 'https://example.com', generate: 'สร้าง QR Code',
    preview: 'ตัวอย่าง QR Code', ready: 'QR Code พร้อมใช้งาน', previewHint: 'QR Code ของคุณจะแสดงที่นี่',
    customize: 'ปรับแต่ง QR Code', foreground: 'สี QR Code', background: 'สีพื้นหลัง', logo: 'โลโก้ตรงกลาง',
    uploadLogo: 'อัปโหลดรูปภาพ', removeLogo: 'ลบโลโก้', logoHint: 'PNG, JPG หรือ WebP · ไม่เกิน 5 MB',
    download: 'ดาวน์โหลด QR Code', png: 'ดาวน์โหลด PNG', svg: 'ดาวน์โหลด SVG', pngHint: 'เหมาะสำหรับเว็บและแชร์', svgHint: 'เหมาะสำหรับงานพิมพ์และออกแบบ',
    secure: 'เป็นส่วนตัวตั้งแต่การออกแบบ', secureText: 'ลิงก์และโลโก้ของคุณจะไม่ถูกส่งออกจากอุปกรณ์นี้',
    invalid: 'กรุณากรอก URL ที่ถูกต้อง โดยขึ้นต้นด้วย http:// หรือ https://', tooLong: 'URL ยาวเกินไป ไม่สามารถสร้าง QR Code ที่เชื่อถือได้',
    logoInvalid: 'กรุณาเลือกไฟล์ PNG, JPEG หรือ WebP ขนาดไม่เกิน 5 MB', reset: 'คืนค่าสีเริ่มต้น',
    footer: 'สร้างขึ้นเพื่อลิงก์ที่ควรค่าแก่การแบ่งปัน', privacy: 'ข้อมูลของคุณอยู่บนอุปกรณ์นี้เท่านั้น',
    scanTip: 'แนะนำ: ทดลองสแกน QR Code ด้วยโทรศัพท์ก่อนนำไปพิมพ์',
  }},
}

void i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
