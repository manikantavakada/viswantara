import { footerStylesheetHref, sharedFooter } from '@/lib/screens/footer'

export default function Missing() {
  return <>
    <link rel="stylesheet" href={footerStylesheetHref}/>
    <main className="intro"><div className="label">404</div><h1>Page <i>unavailable.</i></h1><a className="button" href="/">Return home</a></main>
    <div style={{display:'contents'}} dangerouslySetInnerHTML={{__html:sharedFooter()}}/>
  </>
}
