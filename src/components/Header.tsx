export default function Header({ path }: { path: string }) {
  const isContact = path === '/contact'
  return (
    <header className={`studio-header absolute inset-x-0 top-0 z-10 ${isContact ? 'text-[#2d2926]' : 'text-[#fffaf2]'}`}>
      <a className="sr-only focus:not-sr-only" href="#main">Skip to content</a>
      <a className="studio-wordmark" href={path === '/' ? '#top' : '/'} aria-label="Intiro home">INTIRO</a>
      <nav aria-label="Main navigation" className="flex justify-end gap-[5.3cqw]">
        <a href="/works" aria-current={path === '/works' ? 'page' : undefined}>Works</a>
        <a href="/contact" aria-current={isContact ? 'page' : undefined}>Contact</a>
      </nav>
    </header>
  )
}
