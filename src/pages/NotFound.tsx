import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="wrap py-32 text-center">
      <p className="eyebrow text-maroon">Page not found</p>
      <h1 className="mt-4 text-4xl font-medium">This page is not part of the ecosystem.</h1>
      <Link to="/" className="mt-8 inline-block rounded-full bg-navy px-6 py-3 text-sm font-bold text-white">Back to ecosystem</Link>
    </section>
  )
}
