import express from 'express'
import multer from 'multer'
import cors from 'cors'
import path from 'path'
import fs from 'fs'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

dotenv.config()

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.join(__dirname, '..')
const uploadDir = path.resolve(rootDir, process.env.UPLOAD_DIR || 'uploads')
const port = process.env.PORT || 3001

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e6)}`
    const ext = path.extname(file.originalname).toLowerCase()
    cb(null, `${unique}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif']
    if (allowed.includes(file.mimetype)) {
      cb(null, true)
    } else {
      cb(new Error('File type not allowed'))
    }
  },
})

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(uploadDir))

app.get('/api/health', (_req, res) => {
  res.json({ ok: true })
})

app.post('/api/upload/photos', upload.array('photos', 20), (req, res) => {
  if (!req.files?.length) {
    return res.status(400).json({ error: 'Fotoğraf seçilmedi' })
  }

  const files = req.files.map((file) => ({
    filename: file.filename,
    originalName: file.originalname,
    size: file.size,
    url: `/uploads/${file.filename}`,
  }))

  res.json({
    message: `${files.length} fotoğraf başarıyla yüklendi`,
    files,
  })
})

const distPath = path.join(rootDir, 'dist')
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath))
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => {
    res.sendFile(path.join(distPath, 'index.html'))
  })
}

app.use((err, _req, res, _next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Her fotoğraf 15 MB\'dan küçük olmalı' })
    }
    if (err.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({ error: 'Bir seferde en fazla 20 fotoğraf yüklenebilir' })
    }
  }

  if (err.message === 'File type not allowed') {
    return res.status(400).json({ error: 'Yalnızca JPEG, PNG ve WebP görselleri kabul edilir' })
  }

  console.error(err)
  res.status(500).json({ error: 'Yükleme başarısız' })
})

app.listen(port, () => {
  console.log(`Wedding upload server running on http://localhost:${port}`)
  console.log(`Photos saved to: ${uploadDir}`)
})
