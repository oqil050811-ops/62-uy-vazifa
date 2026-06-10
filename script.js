 const surname = prompt('ismingiz nima')
 const name = prompt('ismingiz nechida')
 const age =prompt('yoshingiz nechida')
 const admin = prompt("1 - son tanlisanmi yoki, 2 - son tanlisanmi");

 document.querySelector('#surname').textContent = surname;
 document.querySelector('#name').textContent = name;
 document.querySelector('#age').textContent = age;

 const surnameEl = document.querySelector('#surname');
 const nameEl = document.querySelector('#name');
 
 
 if( admin == 1){
   document.querySelector('#surname').textContent = surname.toUpperCase();
   document.querySelector('#name').textContent = name.toUpperCase();
 }else if( admin == 1){
   document.querySelector('#name').textContent = surname.toUpperCase();
 }