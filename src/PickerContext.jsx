import { createContext, useContext, useState, useEffect } from 'react';

const PickerContext = createContext(null);

const KEYS = {
  ANSWERS: 'tc_picker_answers_v1',
  COMPARE: 'tc_picker_compare_v1',
  SET: 'tc_picker_set_v1',
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function PickerProvider({ children }) {
  const [answers, setAnswers] = useState(() =>
    loadState(KEYS.ANSWERS, {
      brew_method: '',
      flavor_group: '',
      acidity: '',
      roast: '',
      budget: '',
    })
  );

  const [compareList, setCompareList] = useState(() => loadState(KEYS.COMPARE, []));
  const [coffeeSet, setCoffeeSet] = useState(() => loadState(KEYS.SET, []));

  useEffect(() => localStorage.setItem(KEYS.ANSWERS, JSON.stringify(answers)), [answers]);
  useEffect(() => localStorage.setItem(KEYS.COMPARE, JSON.stringify(compareList)), [compareList]);
  useEffect(() => localStorage.setItem(KEYS.SET, JSON.stringify(coffeeSet)), [coffeeSet]);

  const setAnswer = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
  };

  const resetAnswers = () => {
    setAnswers({ brew_method: '', flavor_group: '', acidity: '', roast: '', budget: '' });
  };

  const toggleCompare = (product) => {
    setCompareList((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) return prev.filter((item) => item.id !== product.id);
      if (prev.length >= 3) {
        alert('Можно сравнивать не более 3 сортов кофе одновременно');
        return prev;
      }
      return [...prev, product];
    });
  };

  const removeFromCompare = (productId) => {
    setCompareList((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCompare = () => setCompareList([]);
  const addToSet = (product, variant) => {
    const v = variant || product.variants?.find((x) => x.weight === 250) || product.variants?.[0];
    if (!v) return;
    const key = `${product.id}_${v.id}`;

    setCoffeeSet((prev) => {
      const found = prev.find((item) => item.key === key);
      if (found) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { key, product, variant: v, quantity: 1 }];
    });
  };

  const updateSetQty = (key, delta) => {
    setCoffeeSet((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromSet = (key) => {
    setCoffeeSet((prev) => prev.filter((item) => item.key !== key));
  };

  const clearSet = () => setCoffeeSet([]);

  const totalPacks = coffeeSet.reduce((sum, item) => sum + item.quantity, 0);
  const rawPrice = coffeeSet.reduce((sum, item) => sum + item.variant.price * item.quantity, 0);
  const discountPercent = totalPacks >= 5 ? 10 : totalPacks >= 3 ? 5 : 0;
  const discountSum = Math.round((rawPrice * discountPercent) / 100);
  const finalSetPrice = rawPrice - discountSum;

  return (
    <PickerContext.Provider
      value={{
        answers,
        setAnswer,
        resetAnswers,
        compareList,
        toggleCompare,
        removeFromCompare,
        clearCompare,
        coffeeSet,
        addToSet,
        updateSetQty,
        removeFromSet,
        clearSet,
        totalPacks,
        rawPrice,
        discountPercent,
        discountSum,
        finalSetPrice,
      }}
    >
      {children}
    </PickerContext.Provider>
  );
}

export const usePicker = () => useContext(PickerContext);