// Кодогенерация клиента API из swagger веб-сервиса NestJS: npm run generate-api
// Веб-сервис должен быть запущен (swagger: http://localhost:3000/swagger-json)
import path from 'node:path'
import { generateApi } from 'swagger-typescript-api'

const output = process.argv[2] ?? path.resolve(process.cwd(), 'src/api')

await generateApi({
  url: 'http://localhost:3000/swagger-json',
  output,
  fileName: 'Api.ts',
  httpClientType: 'axios', // HttpClient создаётся через axios.create
  moduleNameIndex: 1,      // /api/attack_vectors -> api.attackVectors, /api/users -> api.users
  extractRequestBody: true,
  unwrapResponseData: false,
  hooks: {
    // имена методов по теме: AttackVectorsController_list -> list (api.attackVectors.list)
    onFormatRouteName: (routeInfo) => {
      const name = routeInfo.operationId.replace(/^\w+Controller_?/, '')
      return name.charAt(0).toLowerCase() + name.slice(1)
    },
  },
})
