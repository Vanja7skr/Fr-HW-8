// 1
const friends = ["Mango", "Poly", "Kiwi", "Ajax"];
let string = "";

// for
for (let i = 0; i < friends.length; i++) {
  string += friends[i];
  if (i < friends.length - 1) {
    string += ", ";
  }
}
console.log(string);

//join()
string = friends.join(", ");
console.log(string);

// 2
const cards = ["Card-1", "Card-2", "Card-3", "Card-4", "Card-5"];

console.log(cards);

// 3 - Видалити
const cardsForRemove = [...cards];
const cardToRemove = "Card-3";
const indexToRemove = cardsForRemove.indexOf(cardToRemove);

if (indexToRemove !== -1) {
  cardsForRemove.splice(indexToRemove, 1);
}
console.log(cardsForRemove);

// 4 - Додати
const cardsForInsert = [...cards];
const cardToInsert = "Card-6";

cardsForInsert.push(cardToInsert);
console.log(cardsForInsert);

// 5 - Оновити
const cardsForUpdate = [...cards];
const cardToUpdate = "Card-4";
const updateIndex = cardsForUpdate.indexOf(cardToUpdate);

if (updateIndex !== -1) {
  cardsForUpdate.splice(updateIndex, 1, "Updated-Card-4");
}
console.log(cardsForUpdate);
