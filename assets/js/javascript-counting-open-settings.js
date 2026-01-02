/*

Ayar Değerlerinden Açık Olanları Sayma

Bir uygulamanın ayarları aşağıdaki object içinde tutulmaktadır.

let settings = {
  notifications: true,
  darkMode: false,
  autoSave: true,
  locationAccess: false
};

Object.values() kullanarak:

    Değeri true olan ayarların sayısını bulunuz
    Sonucu console'a yazdırınız.

*/

let settings = {
  notifications: true,
  darkMode: false,
  autoSave: true,
  locationAccess: false
};

let value = Object.values(settings);

let count = 0;
for (let i = 0; i < value.length; i++) {
  if (value[i] === true) {
    count++;
  }
}
console.log(`Açık Olan Toplam Ayar Sayısı : ${count}`);