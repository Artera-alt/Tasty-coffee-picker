import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingBag } from 'lucide-react';
import { usePicker } from '../PickerContext';

export default function Header({ searchQuery, onSearchChange }) {
  const { compareList, totalPacks } = usePicker();
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    onSearchChange(e.target.value);
    if (location.pathname !== '/results') {
      navigate('/results');
    }
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" onClick={() => onSearchChange('')}>
          <span className="logo-badge">TC</span>
          <span className="logo-text">TASTY COFFEE</span>
        </Link>

        <nav className="picker-nav">
          <NavLink to="/" end className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
            Подбор
          </NavLink>
          <NavLink to="/results" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
            Каталог
          </NavLink>
          <NavLink to="/compare" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
            Сравнение {compareList.length > 0 && `(${compareList.length})`}
          </NavLink>
          <NavLink to="/set" className={({ isActive }) => `nav-pill ${isActive ? 'active' : ''}`}>
            Мой набор {totalPacks > 0 && `(${totalPacks})`}
          </NavLink>
        </nav>

        <div className="header-right">
          <div className="header-search compact">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Поиск сорта..."
              value={searchQuery}
              onChange={handleSearch}
            />
          </div>

          <Link to="/set" className="cart-btn green-btn">
            <ShoppingBag size={17} />
            <span>Набор</span>
            <span className="cart-badge">{totalPacks}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}