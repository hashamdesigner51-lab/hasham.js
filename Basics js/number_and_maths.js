console.log('ye pehly 4 answer string k topic k hain.');

let raza = '45'
let hasham = '50'

console.log(`raza k paas ${raza} rupees hain or hasham k paas ${hasham} rupees hain.`);

let channel = "   Social Defender   "

console.log(channel.trim().toUpperCase()); 
// is main hum ne console.log main string ki properties ko lagaya ha .

// ya is ka ye tareea bhi ho sakta ha .yani k variable k saath hi string ki properties laga dee'n .
const clean_channel = channel.trim().toUpperCase();
console.log(clean_channel); // "SOCIAL DEFENDER"

let ali = "sulzer-loom-cnc"

console.log(ali.split('-'));


//******************************* */ now number and maths *******************************
console.log('*************************** */ now number and maths **************************');

const balance = new Number(200)
// yaha pe new ki waja se iska typeof object aa raha ha warna new k bagair ager likhain gy to    let balance = 200 bhi likh sakty hain or jo casually use hota ha .new wala tareeqa use nahi kerna chahiye kio k baad main === etc main masla aaye ga kio k iski type number nahi rahy gi.
// wesy ager = number (200)bhi likhain to bhi galat nahi but zaroorat nahi kio k ye to convert kerny k liy use hota ha number main to yaha to pehly se hi number ha.
console.log(balance);
console.log(typeof balance);

console.log(balance.toString());

let shah = 400.3478

console.log(shah.toFixed(2));
// isny shah ki value ko decimal yani point k baad fixed kr diya jitny hum chahty hain yaha hum ne 2 diya hain jo k casuall ha .or us ne roundoff bhi kr diya.
console.log(shah.toPrecision(2));
// isky point se pehly 3 characters hain or hum ne precision yani total values 2 show hon ye kaha ha to aisy wo 4.0e+2 is tarha scientific tareeqy se hi phir show kary ga.

let rupees = 2500000000

console.log(rupees.toLocaleString());
// ye is main commas lagata ha american style main 
console.log(rupees.toLocaleString('en-In'));
// or ye south asian style se commas lagata ha. jo bracket main likha ha bus wahi xtra ha ooper waly se . or usy qouts main likhna ha .



// *****************************************  MATH   *********************************************
console.log('********************MATH********************');


// 1. Math.round(num) — Normal Rounding
// Kya karta hai: .5 ya usse upar ho to aage (up), warna neeche (down).
let syed = 12.1224
console.log(Math.round(syed));
// ye point k baad .5 se bara hoga ya baraber to 12 ko 13 ker dega warna 12 hi rahy ga.


// 2. Math.floor(num) — Neeche Round Karna (Floor)
// Kya karta hai: Hamesha neeche wale integer par le jata hai. Positive numbers mein decimal gira deta hai; negative mein aur neeche jata hai.
// matlb hamesha point or agy wala khatam kerta ha or ager value negative main ho to ager -300.76 ha to -301 kr dega point wala bhi khatam or 1 neechy bhi , kio k minus main ginti ulti hoti ha.
let sha = -300.76
console.log(Math.floor(sha),'               Math.floor');
let raz = 45.45
console.log(Math.round(raz),'               Math.round');

// 3. Math.ceil(num) — Upar Round Karna (Ceiling)
// Kya karta hai: Agar decimal mein thora sa bhi hissa ho to agle integer par le jata hai (jaise shipping boxes ya pages count karne mein).
let sye = 4.167
console.log(Math.ceil(sye),'                math.floor');


// 4. Math.random() — 0 Se 1 Ke Darmiyan Random Decimal
// Kya karta hai: 0 aa sakta hai, lekin 1 kabhi nahi aata (max 0.999999... tak).
let hash = 55.555
console.log(Math.random(hash));
// ye mainy let kiya to ha but ye variable hash wala beqaar ha kio k math.random jo ha wo input nahi leta or ager koi input do to error to nahi deta but usy ignore ker data ha .or hamesha 0 se 1 k dermiyaan ki value deta ha or hamesha different hi deta ha.

// sahi tareeqa ye ha 
const rand_num = Math.random();
console.log(rand_num); // har run mein alag decimal
// ya ye is tarha seedha hi 
console.log(Math.random());


// Part 2
//  Kam Use Hone Wale (Lekin Khaas Jagah Kaam Aane Wale)
//  Method s1. Math.trunc(num) — Sirf Decimal Kaatna (Sign Ke Saath)Kya karta hai: Math.floor() se farq yeh hai ke negative mein bhi bas decimal gira deta hai (-4.9 $\rightarrow$ -4).

console.log(Math.trunc(-4.9)); // -4
//minus wali value mai ye sirf point or baad wali value ko khatam kerta ha ,math.floor ki tarha value ko neechy nahi girata .


// 2. Math.abs(num) — Positive Banane Wala (Absolute)
// Kya karta hai: Difference ya distance nikalte waqt minus sign hata deta hai.
// or ager akeli value maslun -100 di hogi tousy bhi 100 kr dega but ye minus ko to plus kerta ha but plus ko minus nahi kerta .

const diff_val = 400 - 950;
console.log(Math.abs(diff_val)); // 550


// 3. Math.pow(base, exp) — Power (** Ka Purana Roop)
// Kya karta hai: Aajkal 2 ** 3 zyada chalta hai, lekin purane code mein Math.pow(2, 3) dikhta hai.
console.log(Math.pow(2, 3)); // 8



// 4. Math.sqrt(num) — Square Root
// Kya karta hai: Kisi number ka under-root nikalta hai.
console.log(Math.sqrt(81)); // 9


// farmula for dice (ludo)
console.log('farmula');
let max = 6
let min = 1

let dice_num = Math.floor(Math.random() * (6 - 1 + 1)) + 1;
// chahy is tarha un ki values likh lain 
console.log(dice_num);

// ya ye tareeqa farmula ka . dono aik hi kaam kerty hain.
const dice = Math.floor(Math.random() * (max - min + 1)) + min;
// ya chahy is tarha i k variables k naam likh lain
console.log(dice);

// task
// Math.random() ke golden formula se 1000 se 9999 ke beech ek 4-digit random OTP number generate karein!

let hs = 1000
let rz = 9999

// let sh = Math.floor(Math.random() * (rz - hs + 1) + hs)
let sh = Math.floor(Math.random() * (rz - hs + 1)) + hs;

console.log(sh);

// aik or self example
let min_otp = 300;
let max_otp = 99993;

let otp_num = Math.floor(Math.random() * (max_otp - min_otp + 1)) + min_otp;
console.log(otp_num);