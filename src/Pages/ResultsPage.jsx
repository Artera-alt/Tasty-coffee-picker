import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { fetchFilters, fetchProducts } from '../Api';
import { usePicker } from '../PickerContext';
import PickerCard from '../Components/PickerCard';

const BUDGET_MAP = {
  under1000: { max_price: 1000 },
  '1000-2000': { min_price: 1000, max_price: 2000 },
  over2000: { min_price: 2000 },
};

const LABELS = {
  espresso: 'Эспрессо',
  v60: 'Фильтр',
  turka: 'Турка',
  'french-press': 'Френч-пресс',
  'chocolate-nuts': 'Шоколад и орехи',
  'fruits-berries': 'Фрукты и ягоды',
  'flowers-citrus': 'Цветы и цитрусы',
  'sweet-spicy': 'Сладкие и пряные',
  '1': 'Низкая кислотность',
  '2': 'Средняя кислотность',
  '3': 'Высокая кислотность',
  light: 'Светлая обжарка',
  medium: 'Средняя обжарка',
  dark: 'Тёмная обжарка',
  under1000: 'До 1 000 ₽',
  '1000-2000': '1 000 – 2 000 ₽',
  over2000: 'От 2 000 ₽',
};

export default function ResultsPage({ searchQuery }) {
  const { answers, resetAnswers } = usePicker();
  const [dictionaries, setDictionaries] = useState(null);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [sort, setSort] = useState('popular');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFilters().then(setDictionaries).catch(() => {});
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);

    const budgetParams = BUDGET_MAP[answers.budget] || {};

    fetchProducts({
      q: searchQuery.trim(),
      brew_method: answers.brew_method,
      flavor_group: answers.flavor_group,
      acidity: answers.acidity,
      roast: answers.roast,
      sort,
      limit: 24,
      ...budgetParams,
    })
      .then((res) => {
        if (!active) return;
        setProducts(res.items);
        setTotal(res.total);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [answers, searchQuery, sort]);

  const activeTags = Object.values(answers)
    .filter(Boolean)
    .map((val) => LABELS[val] || val);

  return (
    <div className="container page-content">
      <div className="prefs-banner">
        <div>
          <div className="prefs-title">
            <SlidersHorizontal size={16} />
            <span>Ваши предпочтения</span>
          </div>
          <div className="prefs-tags">
            {activeTags.length > 0 ? (
              activeTags.map((tag) => (
                <span key={tag} className="pref-tag">
                  {tag}
                </span>
              ))
            ) : (
              <span className="muted-text">Параметры не выбраны — показан весь ассортимент</span>
            )}
          </div>
        </div>

        <div className="prefs-actions">
          <Link to="/" className="btn-outline">
            Изменить ответы
          </Link>
          {activeTags.length > 0 && (
            <button type="button" className="text-muted-btn" onClick={resetAnswers}>
              <RotateCcw size={15} />
              <span>Сбросить</span>
            </button>
          )}
        </div>
      </div>

      <div className="results-toolbar">
        <h2>Найдено вариантов: {total}</h2>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="popular">По популярности</option>
          <option value="price_asc">Сначала дешевле</option>
          <option value="price_desc">Сначала дороже</option>
          <option value="rating">По рейтингу</option>
        </select>
      </div>

      {loading ? (
        <div className="state-box">Подбираем идеальный кофе...</div>
      ) : products.length === 0 ? (
        <div className="state-box">
          <h3>Ничего не нашли по заданным критериям</h3>
          <p className="muted-text">Попробуйте смягчить фильтры или сбросить ответы опроса.</p>
          <div className="row-center">
            <button type="button" className="btn-green" onClick={resetAnswers}>
              Показать весь кофе
            </button>
            <Link to="/" className="btn-outline">
              Пройти подбор заново
            </Link>
          </div>
        </div>
      ) : (
        <div className="products-grid-4">
          {products.map((product) => (
            <PickerCard key={product.id} product={product} dictionaries={dictionaries} />
          ))}
        </div>
      )}
    </div>
  );
}