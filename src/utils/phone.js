export const PHONE_REGEX = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/

export function formatPhone(raw) {
  let digits = raw.replace(/\D/g, '')
  if (digits.length > 0 && digits[0] === '8') digits = '7' + digits.slice(1)
  if (digits.length > 0 && digits[0] !== '7') digits = '7' + digits

  let formatted = ''
  if (digits.length > 0) formatted = '+7'
  if (digits.length > 1) formatted += ' (' + digits.slice(1, 4)
  if (digits.length >= 5) formatted += ') ' + digits.slice(4, 7)
  if (digits.length >= 8) formatted += '-' + digits.slice(7, 9)
  if (digits.length >= 10) formatted += '-' + digits.slice(9, 11)
  return formatted
}

export function validateName(value) {
  const v = value.trim()
  if (v.length < 2) return 'Введите имя (минимум 2 буквы)'
  if (!/^[А-Яа-яЁёA-Za-z\s-]+$/.test(v)) return 'Имя может содержать только буквы'
  return ''
}

export function validatePhone(value) {
  if (!PHONE_REGEX.test(value)) return 'Введите корректный номер телефона'
  return ''
}
