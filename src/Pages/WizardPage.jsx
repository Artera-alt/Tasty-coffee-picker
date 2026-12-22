import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Coffee } from 'lucide-react';
import { usePicker } from '../PickerContext';

const STEPS = [
  {
    key: 'brew_method',
    title: 'Как вы готовите кофе?',
    subtitle: 'Выберите основной способ заваривания',
    options: [
      { value: 'espresso', label: 'Эспрессо / кофемашина', desc: 'Насыщенный вкус и плотное тело' },
      { value: 'v60', label: 'Фильтр / воронка', desc: 'Чистый, яркий и многогранный букет' },
      { value: 'turka', label: 'Турка / джезва', desc: 'Густой, плотный напиток с пряными нотами' },
      { value: 'french-press', label: 'Френч-пресс / чашка', desc: 'Простой и сбалансированный способ' },
    ],
  },
  {
    key: 'flavor_group',
    title: 'Какие вкусы вам близки?',
    subtitle: 'Определим основной вкусовой профиль зерна',
    options: [
      { value: 'chocolate-nuts', label: 'Шоколад и орехи', desc: 'Классический профиль без лишней кислинки' },
      { value: 'fruits-berries', label: 'Фрукты и ягоды', desc: 'Сочные ноты ягод, персика и тропиков' },
      { value: 'flowers-citrus', label: 'Цветы и цитрусы', desc: 'Лёгкий аромат жасмина, бергамота и лимона' },
      { value: 'sweet-spicy', label: 'Сладкие и пряные', desc: 'Ноты карамели, нуги, какао и специй' },
    ],
  },
  {
    key: 'acidity',
    title: 'Какую кислотность предпочитаете?',
    subtitle: 'От мягкой сладости до яркой фруктовой искристости',
    options: [
      { value: '1', label: 'Низкая кислотность', desc: 'Мягкий, округлый и спокойный вкус' },
      { value: '2', label: 'Средняя кислотность', desc: 'Гармоничный баланс сладости и свежести' },
      { value: '3', label: 'Высокая кислотность', desc: 'Яркий, сочный и выразительный характер' },
      { value: '', label: 'Любая кислотность', desc: 'Покажите все подходящие варианты' },
    ],
  },
  {
    key: 'roast',
    title: 'Какую обжарку выбрать?',
    subtitle: 'Степень обжарки влияет на горчинку и плотность напитка',
    options: [
      { value: 'light', label: 'Светлая обжарка', desc: 'Максимум природной ароматики зерна' },
      { value: 'medium', label: 'Средняя обжарка', desc: 'Универсальный баланс для большинства способов' },
      { value: 'dark', label: 'Тёмная обжарка', desc: 'Яркая горчинка, минимум кислотности' },
      { value: '', label: 'Любая обжарка', desc: 'Не ограничивать подбор степенью обжарки' },
    ],
  },
  {
    key: 'budget',
    title: 'Какой у вас бюджет за пачку?',
    subtitle: 'Подберём лучшие сорта в комфортном диапазоне цен',
    options: [
      { value: 'under1000', label: 'До 1 000 ₽', desc: 'Отличный кофе на каждый день' },
      { value: '1000-2000', label: '1 000 – 2 000 ₽', desc: 'Редкие сорта и микролоты' },
      { value: 'over2000', label: 'От 2 000 ₽', desc: 'Эксклюзивные лоты с высокой оценкой' },
      { value: '', label: 'Без ограничений', desc: 'Показать все подходящие сорта' },
    ],
  },
];

export default function WizardPage() {
  const { answers, setAnswer } = usePicker();
  const navigate = useNavigate();
  const [stepIdx, setStepIdx] = useState(0);

  const step = STEPS[stepIdx];
  const currentValue = answers[step.key] ?? '';
  const isLast = stepIdx === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      navigate('/results');
    } else {
      setStepIdx((prev) => prev + 1);
    }
  };

  const handleSkip = () => {
    setAnswer(step.key, '');
    handleNext();
  };

  return (
    <div className="container page-content wizard-wrap">
      <div className="wizard-card">
        <div className="wizard-top">
          <span className="step-counter">
            <Coffee size={16} /> Шаг {stepIdx + 1} из {STEPS.length}
          </span>
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }}
            />
          </div>
        </div>

        <h1>{step.title}</h1>
        <p className="wizard-sub">{step.subtitle}</p>

        <div className="options-grid">
          {step.options.map((opt) => {
            const active = currentValue === opt.value;
            return (
              <button
                key={opt.label}
                type="button"
                className={`option-card ${active ? 'active' : ''}`}
                onClick={() => setAnswer(step.key, opt.value)}
              >
                <div className="option-title">{opt.label}</div>
                <div className="option-desc">{opt.desc}</div>
              </button>
            );
          })}
        </div>

        <div className="wizard-footer">
          <button
            type="button"
            className="btn-outline"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((prev) => prev - 1)}
          >
            <ArrowLeft size={16} />
            <span>Назад</span>
          </button>

          <div className="wizard-right-btns">
            <button type="button" className="text-muted-btn" onClick={handleSkip}>
              Пропустить
            </button>
            <button type="button" className="btn-green" onClick={handleNext}>
              <span>{isLast ? 'Показать кофе' : 'Далее'}</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}