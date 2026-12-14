"use strict" 
// Jab kisi JavaScript file ke sabse upar "use strict"; likha jata hai, to yeh JavaScript engine (yani aapke case mein Node.js ya web browser) ko keh raha hota hai ke is file ka code strict mode ke rules par chalaye.
// wesy ab to wo khud hi use strict likhny k begair hi strict version hi use kerta ha but ye likhna achy practise ha .
// note kerlain k use no strict jesi phir koi cheez nahi ha jab ai baar likh diya to strict hi use hoga.


// alert(3+2)    node.js alert ko qabool nahi kerta .kio k ye browser ka feature ha .ager isy alert k saath check kerna ha to kisi bhi browser main devtools inspect se ya f12 se open kr k console main yehi likh k enter karain forun notification aye ga  

console.log(4+1)
// ismain is tarha node.js main is tarha use ker sakty hain.

console.log(4+3); console.log("hasham")
// is k alawa aisy bhi nahi likhna ye acha nahi lagta .chal to gya ha but buhat buri practise ha.kio k readability should be high. alag alag line main likhna hi theek ha.

"use strict";

let score = 33;
let user_name = "hasham";
let is_logged_in = true;
let empty_value = null;
let not_assigned;

console.log(typeof score, user_name)
// mainy jab aisa likha to => typeof value ki type batata ha yani data ki type batata ha .jab aisy likha to score ki us ne type batayi or user_name ki value batai. or coma nahi lagaya tha to error aa raha tha. 

console.log(typeof score,typeof user_name)
// aisy dono ki type bata raha ha.

console.log(typeof null)

console.log(typeof undefined)

console.log(typeof empty_value)

console.log("ye null ki typeof ha:-", typeof null)




// data types notes
 
// JavaScript mein aam taur par **8** data types parhi jati hain—jin mein **7 Primitive** (buniyadi) data types hain aur **1 Non-Primitive** (`object`) category aati hai.

// ### 1. 7 Primitive Data Types

// * **Number:** Aam numbers aur decimal numbers, baghair quotes ke (jaise `33`, `99.5`).
// * **BigInt:** Bohat bare numbers ke liye jinhein aam `Number` type nahi sambhal sakti (aakhir mein `n` lagta hai, jaise `9007199254740991n`).
// * **String:** Koi bhi text ya haroof jo `'...'`, `"..."`, ya ``...`` quotes mein hon (jaise `"hasham"`).
// * **Boolean:** Sirf do values—`true` ya `false`.
// * **Undefined:** Jab variable declare ho jaye lekin usay koi value na mili ho (`let x;`).
// * **Null:** Jaan boojh kar khali value zahir karne ke liye (`let x = null;`).
// * **Symbol:** Unique value banane ke liye (jaise `Symbol("id")`).

// ### 2. 1 Non-Primitive Data Type

// * **Object:** Is mein **Objects** (`{ ... }`), **Arrays** (`[ ... ]`), aur **Functions** aatay hain—in mein ek saath kayi values ya complex data rakha ja sakta hai.

// ---

// ### Aasan Yaad Rakhne Ka Hisab

// * Shuruati seekhne aur rozmarra code mein **String**, **Number**, **Boolean**, **Undefined**, **Null**, aur **Object/Array** sabse zyada istemal hotay hain.
// * `typeof` se aap kisi bhi value ki type check kar sakte hain (jaise `typeof 33` $\rightarrow$ `"number"`).

// Kya aap agla topic (jaise **Datatype Conversion** ya `Number("33")`) `datatypes.js` mein try karne wale hain?