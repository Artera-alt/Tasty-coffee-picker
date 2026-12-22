import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { usePicker } from '../PickerContext';

export default function SetCheckout() {
  const { coffeeSet, clearSet, totalPacks, finalSetPrice } = usePicker();
  const [createdOrder, setCreatedOrder] = useState(null);

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: '',
    address: '',
    comment: '',
    agree: false,
  });
  const [errors, setErrors] = useState({});

  if (createdOrder) {
    return (
      <div className="container page-content">
        <div className="state-box">
          <CheckCircle2 size={52} color="#116a4c" strokeWidth={1.6} />
          <h1>НАБОР СОЗДАН!</h1>
          <p className="empty-title">Заказ №{createdOrder.number} успешно оформлен</p>
          <p className="muted-text">
            В наборе: {createdOrder.packs} пач. на сумму {createdOrder.total} ₽. Мы отправим трек-номер на {createdOrder.email}.
          </p>
          <Link to="/" className="btn-green">
            Вернуться к подбору
          </Link>
        </div>
      </div>
    );
  }

  if (coffeeSet.length === 0) {
    return <Navigate to="/set" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};
    if (!form.name.trim()) next.name = 'Укажите имя и фамилию';
    if (form.phone.replace(/\D/g, '').length < 10) next.phone = 'Укажите корректный телефон';
    if (!form.email.includes('@')) next.email = 'Укажите корректный email';
    if (!form.city.trim()) next.city = 'Укажите город';
    if (!form.address.trim()) next.address = 'Укажите адрес доставки';
    if (!form.agree) next.agree = 'Необходимо согласие с условиями';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setCreatedOrder({
      number: Math.floor(10000 + Math.random() * 90000),
      packs: totalPacks,
      total: finalSetPrice,
      email: form.email,
    });
    clearSet();
  };

  return (
    <div className="container page-content">
      <h1>ОФОРМЛЕНИЕ НАБОРА</h1>

      <form className="set-layout" onSubmit={handleSubmit} noValidate>
        <div className="form-section">
          <h3>Контактные данные и адрес</h3>

          <div className="field">
            <label>Имя и фамилия *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            {errors.name && <span className="err-text">{errors.name}</span>}
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label>Телефон *</label>
              <input
                type="tel"
                placeholder="+7 (999) 000-00-00"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
              {errors.phone && <span className="err-text">{errors.phone}</span>}
            </div>

            <div className="field">
              <label>Email *</label>
              <input
                type="email"
                placeholder="name@example.ru"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && <span className="err-text">{errors.email}</span>}
            </div>
          </div>

          <div className="form-grid-2">
            <div className="field">
              <label>Город *</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
              />
              {errors.city && <span className="err-text">{errors.city}</span>}
            </div>

            <div className="field">
              <label>Улица, дом, квартира *</label>
              <input
                type="text"
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
              />
              {errors.address && <span className="err-text">{errors.address}</span>}
            </div>
          </div>

          <div className="field">
            <label>Пожелания к помолу или доставке</label>
            <textarea
              rows={2}
              value={form.comment}
              onChange={(e) => setForm({ ...form, comment: e.target.value })}
            />
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.agree}
              onChange={(e) => setForm({ ...form, agree: e.target.checked })}
            />
            <span>Согласен с условиями оформления набора и офертой *</span>
          </label>
          {errors.agree && <span className="err-text">{errors.agree}</span>}
        </div>

        <aside className="summary-card">
          <h3>Состав вашего набора</h3>
          <div className="summary-rows">
            {coffeeSet.map((item) => (
              <div key={item.key} className="sum-row">
                <span>
                  {item.product.name} × {item.quantity}
                </span>
                <span>{item.variant.price * item.quantity} ₽</span>
              </div>
            ))}
            <div className="sum-row total">
              <span>К оплате</span>
              <span>{finalSetPrice} ₽</span>
            </div>
          </div>

          <button type="submit" className="btn-green full-width">
            Создать набор
          </button>
        </aside>
      </form>
    </div>
  );
}