// Локальный центр сертификации и сертификат для HTTPS сервера разработки: npm run cert
// Создаёт cert/ca.crt, cert/ca.key, cert/cert.crt, cert/cert.key (папка в .gitignore).
// ca.crt нужно установить в доверенные корневые сертификаты на ПК и телефоне.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { createCA, createCert } from 'mkcert'

const dir = path.resolve(process.cwd(), 'cert')
fs.mkdirSync(dir, { recursive: true })

// IPv4-адреса ноутбука в локальной сети — по ним открывается приложение с телефона
const lanIps = Object.values(os.networkInterfaces())
  .flat()
  .filter((n) => n && n.family === 'IPv4' && !n.internal)
  .map((n) => n.address)

const domains = ['localhost', '127.0.0.1', ...lanIps]

const caFiles = [path.join(dir, 'ca.key'), path.join(dir, 'ca.crt')]
const ca = fs.existsSync(caFiles[0])
  ? { key: fs.readFileSync(caFiles[0], 'utf8'), cert: fs.readFileSync(caFiles[1], 'utf8') }
  : await createCA({
      organization: 'Web RIP Frontend Dev CA', // только символы PrintableString: без «_»
      countryCode: 'RU',
      state: 'Moscow',
      locality: 'Moscow',
      validity: 365,
    })
fs.writeFileSync(caFiles[0], ca.key)
fs.writeFileSync(caFiles[1], ca.cert)

const cert = await createCert({ ca, domains, validity: 365 })
fs.writeFileSync(path.join(dir, 'cert.key'), cert.key)
fs.writeFileSync(path.join(dir, 'cert.crt'), cert.cert)

console.log('Сертификат создан для:', domains.join(', '))
