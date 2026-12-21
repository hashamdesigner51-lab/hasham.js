// stack memory 
// Jab aap ek primitive variable ki value doosre variable mein daalte hain, toh JS uski ek alag copy bana kar Stack mein rakh deti hai:

// ye primitive values hain or ye saari stack memory main save hoti hain.
// Yeh simple, direct values hoti hain aur stack memory mein copy-by-value ke tareeqe se kaam karti hain:

// string — Text ya characters ("hasham", 'Sulzer')

// number — Integers aur decimals (10, 12.5, aur special NaN, Infinity)

// bigint — Bohat bare integers (3456543576654356754n)

// boolean — Sirf true ya false

// undefined — Variable bana hua hai, lekin abhi value assign nahi hui

// symbol — Har dafa unique identity (Symbol("123"))

// null — Jan-bojh kar rakhi gayi khali/no-value state (iska typeof purani bug ki wajah se "object" aata hai)
let hasham_score = 5
let raza_score = 12

 hasham_score = raza_score
 console.log(hasham_score)

 hasham_score = 14
 console.log(hasham_score)

// ya

let my_channel = 'hr voice'

let new_channel = my_channel

new_channel = 'social_defender'

console.log('original =' , my_channel);
console.log('copy =' , new_channel);

// ye dono stack ki misalain hain . pehly my channel ko let kiya then naye variable ko purany channel k baraber let kr liya iska matlb  new channel ko bhi my channel ki value mil gyai ha phir new channel ko let h begair nai value de di phir is se stack ka ye kaam ha k us ne new channel ki nayi(new) value ko my channel ko nahi diya yani k balqy new channel ko my channel ki value copy kr k di thi . new channel ki jab value edit ki ya badli to to us my channel ki value ko koii farq nahi parra. kio k waha pe original nahi original ki copy thi.


// heap memory

// 2. Non-Primitive / Reference Types . ye heap memory main srore hoti hain .
// Yeh complex structures hoti hain jo heap memory mein rehti hain aur variable mein unka reference/address store hota hai:

// Object — Key-value pairs ({ name: "Hasham", role: "Learner" })

// Array — Ordered list (["Sulzer", "CNC", "Embroidery"], jiska typeof "object" hota hai)

// Function — Callable code blocks (function() {} ya const fn = () => {}, jinka typeof "function" aata hai)

// Ex...

// ye object bana ha aik variable ban ha syed or curly braces se ye poora semi colon tak aik object ha jis main 3 properties hain. in ko hamesha baraber(=) nahi colon(:) lagana ha or end pe comma(,)
let syed = {
         shrn : 5,
         gm   : 12,
         hs   : 14
};

let hasham_raza = 72
// ye line yani yaha pe hasham_raza ko value pehly deni ha.pehly error aya tha nichli line k baad main deny ki waja se
// kio k  node.js line by line hi parta ha saara page . to ager usy    syed.shrn = hasham_raza   mila or hsaham_raza ko koi value nahi di thi abhi or chahy nichli line main di ha to ager us ne syed.shrn = hasham_raza ko parha or abhi value nahi mili hasham_raza ki to bhi us ne error hi dena ha neechy parhna hi nahi.
 syed.shrn = hasham_raza
// iska matlb object syed k ander wali property shrn wo baraber ha hasham_raza k .

console.log(syed.shrn)
// syed.shrn hi dena ha pehly mainy akela shrn diya to error aya tha.
console.log(hasham_raza)
