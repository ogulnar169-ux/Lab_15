import React from 'react';
import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p>© {year} Сайт создан: Атдаева Огулнар</p>
      <p>Дата создания: 2026 год</p>
    </footer>
  );
}

export default Footer;