import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, Package } from 'lucide-react';
import { getImageUrl } from '../Api';
import { usePicker } from '../PickerContext';

export default function SetPage() {
  const {
    coffeeSet,
    updateSetQty,
    removeFromSet,
    clearSet,
    totalPacks,
    rawPrice,
    discountPercent,
    discountSum,
    finalSetPrice,
  } = usePicker();

  const navigate = useNavigate();

  if (coffeeSet.length === 0) {
    return (
      <div className="container page-content">
        <h1>МОЙ НАБОР КОФЕ</h1>
        <div className="state-box">
          <Package size={44} strokeWidth={1.5} color="#116a4c" />
          <h3>Ваш набор пока пуст</h3>
          <p className="muted-text">
            Соберите свой индивидуальный набор из 3 и более пачек и получите скидку до 10%.
          </p>
          <Link to="/results" className="btn-green">
            Выбрать кофе в набор
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-content">
      <div className="row-between">
        <h1>МОЙ НАБОР КОФЕ</h1>
        <button type="button" className="text-danger-btn" onClick={clearSet}>
          Очистить набор
        </button>
      </div>

      <div className="set-layout">
        <div className="set-list">
          {coffeeSet.map((item) => (
            <div key={item.key} className="set-item-card">
              <img src={getImageUrl(item.product.image)} alt={item.product.name} />
              <div className="set-item-info">
                <h3>{item.product.name}</h3>
                <span className="muted-text">
                  Фасовка: {item.variant.units ? `${item.variant.units} шт.` : `${item.variant.weight} г`}
                </span>
              </div>

              <div className="qty-control">
                <button type="button" onClick={() => updateSetQty(item.key, -1)}>
                  <Minus size={14} />
                </button>
                <span>{item.quantity}</span>
                <button type="button" onClick={() => updateSetQty(item.key, 1)}>
                  <Plus size={14} />
                </button>
              </div>

              <div className="set-item-price">
                <strong>{item.variant.price * item.quantity} ₽</strong>
              </div>

              <button
                type="button"
                className="icon-action"
                title="Удалить"
                onClick={() => removeFromSet(item.key)}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>

        <aside className="summary-card">
          <h3>Итог набора</h3>

          <div className="discount-hint">
            {totalPacks < 3
              ? `Добавьте ещё ${3 - totalPacks} пач. для скидки 5%`
              : totalPacks < 5
              ? `Скидка 5% активна! Ещё ${5 - totalPacks} пач. — и будет 10%`
              : 'Максимальная скидка 10% за набор активна!'}
          </div>

          <div className="summary-rows">
            <div className="sum-row">
              <span>Пачек в наборе</span>
              <span>{totalPacks} шт.</span>
            </div>
            <div className="sum-row">
              <span>Стоимость без скидки</span>
              <span>{rawPrice} ₽</span>
            </div>
            {discountSum > 0 && (
              <div className="sum-row green-text">
                <span>Скидка за набор ({discountPercent}%)</span>
                <span>−{discountSum} ₽</span>
              </div>
            )}
            <div className="sum-row total">
              <span>Итого к оплате</span>
              <span>{finalSetPrice} ₽</span>
            </div>
          </div>

          <button
            type="button"
            className="btn-green full-width"
            onClick={() => navigate('/checkout')}
          >
            <span>Оформить набор</span>
            <ArrowRight size={16} />
          </button>
        </aside>
      </div>
    </div>
  );
}