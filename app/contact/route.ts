import { enquiryScreen } from '@/lib/screens'

export function GET(request: Request) {
  return enquiryScreen('contact', new URL(request.url).searchParams.get('result') ?? '')
}
