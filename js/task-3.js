// Переводимо повідомлення в нижній регістр,
// щоб не злякатися великих літер типу SPAM чи sAlE

const checkForSpam = (message) => {
  const normalizedMessage = message.toLowerCase();

  // Шукаємо заборонені слова — якщо знайшли, значить, хтось хоче нас надурити
  return normalizedMessage.includes("spam") || normalizedMessage.includes("sale");
}


// Новини технологій — звучить безпечно.
console.log(checkForSpam("Latest technology news")); 
// false

// Просто розсилка — теж норм.
console.log(checkForSpam("JavaScript weekly newsletter")); 
// false

// О, тут уже хтось щось продає — підозріло.
console.log(checkForSpam("Get best sale offers now!")); 
// true

// SALE з дивним регістром — але ми не поведемось.
console.log(checkForSpam("Amazing SalE, only tonight!")); 
// true

// Класика жанру — "це не спам", ага, ми вже бачили таке.
console.log(checkForSpam("Trust me, this is not a spam message")); 
// true

// Подвійний удар: і spam, і sale — ну тут точно шахраї.
console.log(checkForSpam("Get rid of sPaM emails. Our book in on sale!")); 
// true

// Коли слово SPAM кричить на нас у квадратних дужках — ми теж не сліпі.
console.log(checkForSpam("[SPAM] How to earn fast money?")); 
// true
