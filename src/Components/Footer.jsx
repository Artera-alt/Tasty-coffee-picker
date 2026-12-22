import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <div className="logo-text light">TASTY COFFEE · ПОДБОР</div>
          <p className="footer-note">Персональный подбор свежеобжаренного кофе и сборка наборов.</p>
        </div>
        <div className="footer-links">
          <Link to="/">Подбор</Link>
          <Link to="/results">Результаты</Link>
          <Link to="/compare">Сравнение</Link>
          <Link to="/set">Мой набор</Link>
        </div>
        <div className="footer-copy">© 2026 Tasty Coffee Picker</div>
      </div>
    </footer>
  );
}