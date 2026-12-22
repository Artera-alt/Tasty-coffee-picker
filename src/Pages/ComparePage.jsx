import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, BarChart2 } from 'lucide-react';
import { fetchFilters, getImageUrl } from '../Api';
import { usePicker } from '../PickerContext';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare, addToSet } = usePicker();
  const [dicts, setDicts] = useState(null);

  useEffect(() => {
    fetchFilters().then(setDicts).catch(() => {});
  }, []);

  if (compareList.length === 0) {
    return (
      <div className="container page-content">
        <h1>СРАВНЕНИЕ СОРТОВ</h1>
        <div className="state-box">
          <BarChart2 size={44} strokeWidth={1.5} color="#116a4c" />
          <h3>Пока нечего сравнивать</h3>
          <p className="muted-text">
            Добавьте до 3 сортов кофе из результатов подбора, чтобы сравнить их вкус и характеристики.
          </p>
          <Link to="/results" className="btn-green">
            Перейти к подбору
          </Link>
        </div>
      </div>
    );
  }

  const label = (dict, val) => {
    if (Array.isArray(val)) {
      return val.map((v) => label(dict, v)).join(', ') || '—';
    }
    const found = dicts?.[dict]?.find((x) => String(x.value) === String(val));
    return found ? found.label : val || '—';
  };

  const rows = [
    { title: 'Страна', render: (p) => label('country', p.country) },
    { title: 'Обжарка', render: (p) => label('roast', p.roast) },
    { title: 'Обработка', render: (p) => label('processing', p.processing) },
    { title: 'Вкусовой профиль', render: (p) => label('flavor_group', p.flavor_groups) },
    { title: 'Способы заваривания', render: (p) => label('brew_method', p.brew_methods) },
    { title: 'Кислотность', render: (p) => `${p.acidity_score || 5} / 10` },
    { title: 'Плотность', render: (p) => `${p.body_score || 5} / 10` },
    { title: 'Оценка Q-грейдера', render: (p) => p.cupping_label || '—' },
    { title: 'Рейтинг', render: (p) => `★ ${p.rating} (${p.reviews_count})` },
    {
      title: 'Цена (от)',
      render: (p) => <strong>{p.variants?.[0]?.price || p.price} ₽</strong>,
    },
  ];

  return (
    <div className="container page-content">
      <div className="row-between">
        <h1>СРАВНЕНИЕ ({compareList.length} из 3)</h1>
        <button type="button" className="text-danger-btn" onClick={clearCompare}>
          Очистить список
        </button>
      </div>

      <div className="compare-scroll">
        <table className="compare-table">
          <thead>
            <tr>
              <th>Параметр</th>
              {compareList.map((product) => (
                <th key={product.id} className="compare-col">
                  <div className="compare-head">
                    <button
                      type="button"
                      className="icon-action"
                      title="Убрать"
                      onClick={() => removeFromCompare(product.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                    <img src={getImageUrl(product.image)} alt={product.name} />
                    <div className="compare-name">{product.name}</div>
                    <button
                      type="button"
                      className="btn-green small-pad"
                      onClick={() => addToSet(product)}
                    >
                      <Plus size={15} />
                      <span>В набор</span>
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.title}>
                <td className="row-label">{row.title}</td>
                {compareList.map((product) => (
                  <td key={product.id}>{row.render(product)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}