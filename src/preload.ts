import { img, SHOTS } from './data'
import { DOWNLOAD_STEPS } from './tour/steps'

// نحتفظ بالمراجع حتى لا يتخلص المتصفح من الصور قبل استخدامها
const keep: HTMLImageElement[] = []

function load(url: string) {
  const i = new Image()
  i.decoding = 'async'
  i.src = url
  keep.push(i)
}

// تحميل مسبق لصور الموقع فور الدخول، فتظهر فورية داخل الدليل والمعرض
export function preloadAll() {
  // 1) صور دليل التحميل أولاً (الأهم)
  DOWNLOAD_STEPS.flatMap(s => s.images ?? []).forEach(i => load(img(`download-guide/${i.file}`)))

  // 2) بقية الصور وقت الفراغ، ما لم يكن المستخدم في وضع توفير البيانات
  const conn = (navigator as unknown as { connection?: { saveData?: boolean } }).connection
  if (conn?.saveData) return
  const rest = () => { load(img('logo.jpg')); SHOTS.forEach(s => load(img(s.file))) }
  const w = window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }
  if (w.requestIdleCallback) w.requestIdleCallback(rest, { timeout: 2000 })
  else window.setTimeout(rest, 800)
}
