import React, { useState } from 'react';
const links = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  return <header className="site-header wrap">
    <a className="brand" href="#home" aria-label="Zahir Sadiqov home"><span className="brand-mark">ZS</span><span className="brand-name">Zahir Sadiqov</span></a>
    <button className="menu-toggle" aria-label={isOpen ? 'Menyunu bağla' : 'Menyunu aç'} aria-expanded={isOpen} onClick={() => setIsOpen(!isOpen)}><span /><span /></button>
    <nav className={`nav-links${isOpen ? ' open' : ''}`} aria-label="Əsas menyu">
      {links.map(([label, href]) => <a className={label === 'Contact' ? 'nav-contact' : undefined} href={href} key={href} onClick={() => setIsOpen(false)}>{label}{label === 'Contact' && <span>↗</span>}</a>)}
    </nav>
  </header>;
}
