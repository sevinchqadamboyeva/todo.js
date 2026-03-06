let vazifalar = ["Kitob o‘qish", "Dars qilish", "Sport qilish"];

console.log("Bugungi vazifalar:");

for (let i = 0; i < vazifalar.length; i++) {
  console.log((i + 1) + ". " + vazifalar[i]);
}

let yangi = "Kod yozish";
vazifalar.push(yangi);

console.log("Yangi vazifa qo‘shildi:");
console.log(vazifalar);

console.log("Jami vazifalar soni:", vazifalar.length);
console.log("Ro'yxat tugadi");