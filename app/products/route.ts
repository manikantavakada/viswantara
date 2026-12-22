import { productScreen } from '@/lib/screens'

export const dynamic = 'force-static'

export function GET() {
  return productScreen('products')
}
