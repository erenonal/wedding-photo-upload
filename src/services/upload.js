import { config } from '../config'

export async function uploadPhotos(files, onProgress) {
  const formData = new FormData()
  files.forEach((file) => formData.append('photos', file))

  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest()
    xhr.open('POST', `${config.apiUrl}/api/upload/photos`)

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onProgress) {
        onProgress(Math.round((event.loaded / event.total) * 100))
      }
    }

    xhr.onload = () => {
      try {
        const data = JSON.parse(xhr.responseText)
        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data)
        } else {
          reject(new Error(data.error || 'Yükleme başarısız'))
        }
      } catch {
        reject(new Error('Yükleme başarısız'))
      }
    }

    xhr.onerror = () => reject(new Error('Bağlantı hatası'))
    xhr.send(formData)
  })
}

export function buildWhatsAppUrl(number, message) {
  const cleaned = number.replace(/\D/g, '')
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${cleaned}?text=${encoded}`
}
