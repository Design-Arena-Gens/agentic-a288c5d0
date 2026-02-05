'use client'

import { useState } from 'react'
import styles from './page.module.css'

export default function Home() {
  const [formData, setFormData] = useState({
    university: 'جامعة الشهيد الشيخ العربي التبسي – تبسة',
    title: 'تهنئة',
    introText: 'تتقدم إدارة قسم علم الاجتماع بأحرّ التهاني والتبريكات إلى',
    recipientName: 'الأستاذ الدكتور مطلاوي ربيع',
    occasionText: 'بمناسبة الترقية إلى رتبة أستاذ التعليم العالي (بروفيسور)',
    wishesText: 'مع أطيب التمنيات بمزيد من التألق والنجاح',
    senderText: 'عن إدارة قسم علم الاجتماع',
    date: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const downloadSVG = () => {
    const svg = document.getElementById('certificate-svg')
    if (!svg) return

    const serializer = new XMLSerializer()
    const svgString = serializer.serializeToString(svg)
    const blob = new Blob([svgString], { type: 'image/svg+xml' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'certificate.svg'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>مولّد شهادات التهنئة</h1>

        <div className={styles.content}>
          <div className={styles.form}>
            <h2>تخصيص الشهادة</h2>

            <div className={styles.formGroup}>
              <label>الجامعة</label>
              <input
                type="text"
                name="university"
                value={formData.university}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>العنوان</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>النص التقديمي</label>
              <textarea
                name="introText"
                value={formData.introText}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <div className={styles.formGroup}>
              <label>اسم المستلم</label>
              <input
                type="text"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>نص المناسبة</label>
              <textarea
                name="occasionText"
                value={formData.occasionText}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <div className={styles.formGroup}>
              <label>نص التمنيات</label>
              <textarea
                name="wishesText"
                value={formData.wishesText}
                onChange={handleChange}
                rows={2}
              />
            </div>

            <div className={styles.formGroup}>
              <label>المرسل</label>
              <input
                type="text"
                name="senderText"
                value={formData.senderText}
                onChange={handleChange}
              />
            </div>

            <div className={styles.formGroup}>
              <label>التاريخ</label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                placeholder="… / … / 2026"
              />
            </div>

            <button onClick={downloadSVG} className={styles.downloadBtn}>
              تحميل الشهادة (SVG)
            </button>
          </div>

          <div className={styles.preview}>
            <h2>المعاينة</h2>
            <div className={styles.certificateContainer}>
              <svg
                id="certificate-svg"
                xmlns="http://www.w3.org/2000/svg"
                width="1080"
                height="1350"
                viewBox="0 0 1080 1350"
              >
                <defs>
                  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#081A2B" />
                    <stop offset="1" stopColor="#0E2C45" />
                  </linearGradient>

                  <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
                    <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#000000" floodOpacity="0.35" />
                  </filter>

                  <style>{`
                    .ar { font-family: "Cairo","Amiri","Noto Naskh Arabic","Arial",sans-serif; fill: #F4F1E8; }
                    .gold { fill: #D8B25A; }
                    .muted { fill: #CFC7B6; opacity: 0.95; }
                    .small { font-size: 34px; letter-spacing: 0.2px; }
                    .med { font-size: 44px; }
                    .title { font-size: 120px; font-weight: 700; }
                    .name { font-size: 78px; font-weight: 700; }
                    .sub { font-size: 44px; }
                  `}</style>
                </defs>

                <rect width="1080" height="1350" fill="url(#bg)" />

                <g opacity="0.9">
                  <path d="M90 120 H360" stroke="#D8B25A" strokeWidth="3" fill="none" opacity="0.7" />
                  <path d="M90 120 V300" stroke="#D8B25A" strokeWidth="3" fill="none" opacity="0.7" />
                  <path d="M990 1230 H720" stroke="#D8B25A" strokeWidth="3" fill="none" opacity="0.7" />
                  <path d="M990 1230 V1050" stroke="#D8B25A" strokeWidth="3" fill="none" opacity="0.7" />
                </g>

                <g transform="translate(120,120)" filter="url(#softShadow)">
                  <circle cx="0" cy="0" r="62" fill="none" stroke="#D8B25A" strokeWidth="4" />
                  <text x="0" y="110" className="ar muted" fontSize="26" textAnchor="middle">
                    مكان الشعار
                  </text>
                </g>

                <g filter="url(#softShadow)">
                  <rect x="170" y="120" rx="18" ry="18" width="740" height="78" fill="rgba(255,255,255,0.06)" stroke="#D8B25A" strokeOpacity="0.5" />
                  <text x="540" y="173" className="ar small" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.university}
                  </text>
                </g>

                <g transform="translate(0,0)">
                  <text x="540" y="430" className="ar title gold" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.title}
                  </text>

                  <text x="540" y="560" className="ar med muted" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.introText}
                  </text>

                  <text x="540" y="690" className="ar name gold" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.recipientName}
                  </text>

                  <text x="540" y="785" className="ar sub" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.occasionText}
                  </text>

                  <line x1="240" y1="860" x2="840" y2="860" stroke="#D8B25A" strokeWidth="3" opacity="0.55" />

                  <text x="540" y="970" className="ar med muted" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.wishesText}
                  </text>

                  <text x="540" y="1120" className="ar small" opacity="0.9" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    {formData.senderText}
                  </text>

                  <text x="540" y="1185" className="ar small" opacity="0.7" direction="rtl" unicodeBidi="bidi-override" textAnchor="middle">
                    التاريخ: {formData.date || '… / … / 2026'}
                  </text>
                </g>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
