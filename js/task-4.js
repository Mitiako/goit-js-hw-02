
// Функція перевіряє, чи можемо ми доставити товар у вказану країну
// Якщо можемо — чемно повідомляємо ціну
// Якщо не можемо — теж чемно, але без хороших новин

const getShippingCost = (country) => {
  switch (country) {

    // Китай — доставка недорога, мабуть, дроїди самі прибігають прямо з фабрики посусідству )
    case 'China':
      return 'Shipping to China will cost 100 credits';

    // Чилі — далекувато, тому й ціна відповідна.
    case 'Chile':
      return 'Shipping to Chile will cost 250 credits';

    // Австралія — кенгуру беруть свою комісію )
    case 'Australia':
      return 'Shipping to Australia will cost 170 credits';

    // Ямайка — музика реггі включена в ціну. Обожню Реггі! One love - Bob Marley! Якщо не слухали то рекомендую No Woman No Cry - Bob Marley, це шедевр! або Three Little Birds, це теж шедевр! 
    case 'Jamaica':
      return 'Shipping to Jamaica will cost 120 credits';

    // Якщо країни немає в списку — вибачай, ми туди не їздимо.
    default:
      return 'Sorry, there is no delivery to your country';
  }
};


// Австралія — кенгуру підтвердили доставку.
console.log(getShippingCost("Australia"));

// Німеччина — вибачте, але ні.
console.log(getShippingCost("Germany"));

// Китай — швидко й недорого.
console.log(getShippingCost("China"));

// Чилі — далека, але доступна.
console.log(getShippingCost("Chile"));

// Ямайка — доставимо так швидко, що навіть Усейн Болт позаздрить. (якщо не знали, то він з Ямайки ))
console.log(getShippingCost("Jamaica"));

// Швеція — на жаль, не в списку.
console.log(getShippingCost("Sweden"));
