import React, { useState, useEffect } from 'react';
import './Header.css';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHeaderVisible, setIsHeaderVisible] = useState(true);
    const [lastScrollY, setLastScrollY] = useState(0);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            
            // Si on scroll vers le bas et qu'on a dépassé 100px, on cache le header
            if (currentScrollY > lastScrollY && currentScrollY > 100) {
                setIsHeaderVisible(false);
            } 
            // Si on scroll vers le haut, on montre le header
            else if (currentScrollY < lastScrollY) {
                setIsHeaderVisible(true);
            }
            
            setLastScrollY(currentScrollY);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [lastScrollY]);

    return (
        <header className={`site-header ${isHeaderVisible ? 'header-visible' : 'header-hidden'}`}>
            <div className="container">
                <h1 className="logo">
                    <a href="/">
                        <span className="logo-icon">P</span>
                        <span className="logo-text">ProjetHub</span>
                    </a>
                </h1>
                <button 
                    className="menu-toggle" 
                    aria-label="Ouvrir le menu de navigation" 
                    aria-expanded={isMenuOpen}
                    onClick={toggleMenu}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <nav 
                    className={`site-nav ${isMenuOpen ? 'nav-open' : ''}`} 
                    role="navigation" 
                    aria-label="Menu principal"
                >
                    <ul role="menubar">
                        <li role="none">
                            <a href="/" className="active" role="menuitem" aria-current="page">
                                Collaborateurs
                            </a>
                        </li>
                        <li role="none">
                            <a href="#projects" role="menuitem">Projets</a>
                        </li>
                        <li role="none">
                            <a href="#statistiques" role="menuitem">Statistiques</a>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;