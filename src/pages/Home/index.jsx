import React from 'react';
import styles from './home.module.css';
import Navbar from '../../components/Navbar';
import Hero from '../../components/Hero';
import About from '../../components/About';
import Skills from '../../components/Skills';
import Projects from '../../components/Projects';
import Contact from '../../components/Contact';
import Footer from '../../components/Footer';

export default function Home() {
  return <div className={styles.home}><Navbar /><main><Hero /><About /><Skills /><Projects /><Contact /></main><Footer /></div>;
}
