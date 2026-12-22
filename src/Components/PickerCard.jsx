import { useState } from 'react';
import { Star, BarChart2, Plus, Check } from 'lucide-react';
import { getImageUrl } from '../Api';
import { usePicker } from '../PickerContext';

export default function PickerCard({ product, dictionaries }) {
  const { compareList, toggleCompare, coffeeSet, addToSet } = usePicker();

  const variants = product.variants || [];
  const defaultVar = variants.find((v) => v.weight === 250) || variants[0];
  const [selectedVarId, setSelectedVarId] = useState(defaultVar?.id);

  const currentVar = variants.find((v) => v.id === selectedVarId) || defaultVar;
  const isCompared = compareList.some((item) => item.id === product.id);
  const inSetCount = coffeeSet
    .filter((item) => item.product.id === product.id)
    .reduce((sum, item) => sum + item.quantity, 0);

  const getLabel = (dictKey, val) => {
    const found = dictionaries?.[dictKey]?.find((x) => String(x.value) === String(val));
    return found ? found.label : val;
  };

  return (
    <article className="product-card">
      <div className="card-top-badges">
        <div className="badges-left">
          {product.roast && <span className="tag">{getLabel('roast', product.roast)} обжарка</span>}
          {product.cupping_label && <span className="tag tag-green">{product.cupping_label}</span>}
        </div>
        <button
          type="button"
          className={`icon-action ${isCompared ? 'active-green' : ''}`}
          title={isCompared ? 'Убрать из сравнения' : 'Добавить к сравнению'}
          onClick={() => toggleCompare(product)}
        >
          <BarChart2 size={18} />
        </button>
      </div>

      <div className="card-image-wrap">
        <img src={getImageUrl(product.image)} alt={product.name} loading="lazy" />
      </div>

      <div className="card-meta">
        <span>{getLabel('country', product.country)}</span>
        <span className="rating-text">
          <Star size={14} fill="#116a4c" color="#116a4c" /> {product.rating}
        </span>
      </div>

      <h3 className="card-title">{product.name}</h3>
      <p className="card-desc">{product.description}</p>

      <div className="card-scales">
        <div className="scale-row">
          <span>Кислотность</span>
          <strong>{product.acidity_score || 5}/10</strong>
        </div>
        <div className="scale-row">
          <span>Плотность</span>
          <strong>{product.body_score || 5}/10</strong>
        </div>
      </div>

      <div className="weight-pills">
        {variants.map((v) => (
          <button
            key={v.id}
            type="button"
            className={`pill-btn ${v.id === currentVar?.id ? 'active-green' : ''}`}
            onClick={() => setSelectedVarId(v.id)}
          >
            {v.units ? `${v.units} шт` : `${v.weight} г`}
          </button>
        ))}
      </div>

      <div className="card-footer">
        <div className="price-box">
          <span className="current-price">{currentVar?.price} ₽</span>
        </div>

        <button
          type="button"
          className={`btn-green ${inSetCount > 0 ? 'added' : ''}`}
          onClick={() => addToSet(product, currentVar)}
        >
          {inSetCount > 0 ? (
            <>
              <Check size={16} />
              <span>В наборе ({inSetCount})</span>
            </>
          ) : (
            <>
              <Plus size={16} />
              <span>В набор</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
}