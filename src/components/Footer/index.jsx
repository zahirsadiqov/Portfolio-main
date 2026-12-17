import React from 'react';

export default function Footer() {
  return <footer className="site-footer wrap"><a className="brand" href="#home"><span className="brand-mark">ZS</span><span className="brand-name">Zahir Sadiqov</span></a><p>© {new Date().getFullYear()} Zahir Sadiqov</p><a href="#home">Back to top ↑</a></footer>;
}
