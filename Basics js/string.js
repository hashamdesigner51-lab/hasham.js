let hasham = 5
const raza = 12

// avoid kerny wala tareeqa
console.log('hasham ki ',hasham + ' or raza ki ', raza, ' repositories hain.',);

// ye moderen method ha .
console.log(`hasham ki kam hain repositories bus ${hasham} or raza ki zyada hain lekin hain abhi sirf ${raza}`);

// pehly backticks lagani hain us main apna text likhain or jo show karwana ha or jaha show kerwana ha waha pe $ or {} curly braces main wo variable likhna ha jo waha pe show kerwana ha .
// saath jo bhi likhna ha likh sakty hain aisy

console.log(hasham , raza , 'repositories');
// ye bhi hum kr sakty hain .hasham or raza ko to define kiya gya ha ooper variable main lekin jo saath ager kuch or bhi show kerwana ha wo saath likh sakty hain.

// Now Strings methods....
console.log('.....Now Strings methods .....');


// .trim() — Shuru Aur Aakhir Ki Extra Spaces Hatana
 let my_email = '  hashamdesigner51@gmail.com  '
const after_trim = my_email.trim()

console.log(after_trim , '   trim ka baad');
console.log(my_email , '     origininal trim k begair');

// 2. .toLowerCase() aur .toUpperCase() — Case Badalna
// 
 let for_lc = 'HASHAMDESIGNER51@gmail.com'
let lc      = for_lc.toLowerCase()

console.log(lc ,     '    to lowercase');

 let for_uc = 'hashamdesigner51@gmail.com'
let uc      = for_lc.toUpperCase()

console.log(uc ,     '    to uppercase');


// 3. .includes(text) — Check Karta ha Ke Hissa Mojood Hai Ya Nahi. case sensitive ha choty barry chracter ka bhi farq aata ha .
let workshop = 'bukhari engineering'
console.log(workshop.includes('Engineering') ,'         includes(text)');
console.log(workshop.includes('engineering') ,'         includes(text)');


// 4. .slice(start, end) — Text Ka Hissa Kaat Kar Nikalna
// ye 0 se ginta ha or akhir wala jo likha hota ha wo chorr deta ha .yani yaha pe 6 ko skip kary ga.
const shah = '12-raza-51214'

console.log(shah.slice(0,6),'       slice');
console.log(shah.slice(-6), '       slice');

// 5. .replace(old_val, new_val) aur .replaceAll(old_val, new_val) — Badalna
// Kya karta hai: .replace() sirf pehla match badalta hai; .replaceAll() sab matches badalta hai.
let syed = 'a_b_c-d-e-f'
let syed_s = 'aaabbbfffhhh-raza'
console.log(syed.replace('a_b_c' , 'b-a-c'),'         replace(old_val, new_val)');
// us ne ye to convert kiya saath main baqi syed ki value bhi show karwai ha.
console.log(syed_s.replace('aaabbbfffhhh', 'ggghhhttrrrchange_ker_di'),'         replace(old_val, new_val)');
console.log(syed_s.replace('-raza', '-ggghhhttrrrchange_ker_di'),'         replace(old_val, new_val)');
// old value same to same honi chahiye ager space ya dash etc shamil ha is tarha aaabbbfffhhh-jhfvcke to alag alag word ginny jain gy un words main se koi bhi change ker sakty hain but ager aaabbbfffhhhhbceiu is tarha aik lamba word ha to beech main se koi character skip nahi ker sakty or ager kiya to node.js usy ignore ker de ga koi error nahi dega balqy old variable ki value hi show kerwa dega.



// 6. .split(separator) — String Ko Array Banana
// Kya karta hai: Diye gaye separator (-, ,, space) ke hisaab se text ko tor kar array bana deta hai.
let badshah = '72-156-786,555,666'

console.log(badshah.split(','),'         split()');
// [ '72-156-786', '555', '666' ] ye jawaab aisy aya ha k jo comma waly thy us ne unhain aik large bracket main alag alag string bana diya or aik bracket main kai strings hon to usy array kehty hain.
// wesy sirf string nahi boolean,number etc ya mix bhi ho sakti hain.

// Do Choti Si Baatein Yaad Rakhein

// Bracket ka naam: Yeh [ ] (square brackets) hone chahiye. Agar { } hon to object hota hai, aur ( ) ho to grouping ya function call.
// Andar sirf strings zaroori nahi: Array mein numbers, booleans, objects, ya mix values bhi ho sakti hain—maslan ['sulzer', 2026, true].


// 7. .length — Total Lambai (Yeh Method Nahi, Property Hai)
let ali = 'raza-badshah ha'

console.log(ali.length , '          length');

// jo zara kum use hoty hain

// 1. .startsWith(text) aur .endsWith(text) — Shuru Ya Aakhir Check Karna
// Kya karta hai: Check karta hai ke string kisi prefix/suffix se shuru ya khatam hoti hai ya nahi (true / false).
let boy = 'ttt-yyy+++ggg'

console.log(boy.startsWith('yyy'),'         start/endWith(text)');
console.log(boy.startsWith('t'),'         start/endWith(text)');
console.log(boy.startsWith('ttt'),'         start/endWith(text)');
console.log(boy.endsWith('yyy'),'         start/endWith(text)');
console.log(boy.endsWith('ggg'),'         start/endWith(text)');


// 2. .indexOf(text) aur .lastIndexOf(text) — Index Dhoondhna
// Kya karta hai: Pehli ya aakhri baar text kahan mila uska index deta hai; na mile to -1.
// dhoondta ha k word konsy number per ha or zero se start hoti ha numbering.
const email = 'raza-badshah-@_gmail.com'

console.log(email.indexOf('@'),'         indexof(text)');
console.log(email.indexOf('_'),'         indexof(text)');
console.log(email.indexOf('.'),'         indexof(text)');



// 3. .charAt(index) aur .at(index) — Aik Character Nikalna
// isy hum paranthesis main number dain gy or ye us number wala character nikaal kr dega.
// Yeh dono methods kisi string mein se sirf ek character nikalne ke liye use hote hain (counting 0 se shuru hoti hai), lekin negative index (peeche se ginti) par inka behavior alag hai.
// Farq Kya Hai?
// .charAt(index) — sirf positive/0 index samajhta hai; negative index (jaise -1) par empty string "" deta hai.
// .at(index) — positive ke sath negative index bhi samajhta hai (-1 = aakhri character, -2 = doosra aakhri).
let haider = '55-405_90,raza'

console.log(haider.charAt('-'),'            .charAt(index)');
// isy number chahiye hot ha but mainy - diya to js ne usy 0 samjh liya is liy 0 pe character 5 tha to us ne 5 hi show kerwa diya.
console.log(haider.charAt('8'),'            .charAt(index)');
console.log(haider.at('9'),'            .at(index)');
console.log(haider.at('-4'),'            .at(index)');
console.log(haider.charAt(-5),'            .charAt(index)');
// is main jaha paranthesis main index likhna ha wo number main hona chahiye qoutes daal kr mainy kiya but js usy khud hi string ko number main convert kr deta ha .but achi aadat ha k qouts daal k string nahi number main value likhi jaey.


// 4. .substring(start, end) — .slice() Ka Purana/Mehtood Cousin . ye bus purany code main ya quiz main hi nazer aata ha slice hi use kerna chahiye.
//.substring(start, end) bhi string mein se hissa kaat kar nikalta hai, lekin iske do khaas rules hain jo .slice() se alag hain:
// Negative numbers = 0: Agar aap -3 ya -5 denge to woh usay 0 maan lega (peeche se ginti nahi karega).
// Auto-swap: Agar start > end ho (maslan substring(6, 2)), to JS khud hi dono ko badal kar substring(2, 6) bana deta hai.
const part_code = "CNC-SLZ-405";

// Normal kaam
console.log(part_code.substring(0, 3));  // "CNC"
console.log(part_code.slice(0, 3));      // "CNC"

// Negative number ka farq
console.log(part_code.substring(-3));    // "CNC-SLZ-405" (-3 -> 0 ban gaya)
console.log(part_code.slice(-3));        // "405" (aakhri 3 characters)

// Swap ka farq
console.log(part_code.substring(7, 4));  // "SLZ" (4, 7 ho gaya)
console.log(part_code.slice(7, 4));      // "" (khali string) matlb jo nahi ha usko slice epmty dikhata ha.



// Ab aate hain 5. .padStart() aur .padEnd() ki taraf. Yeh donon string ki length ko ek fixed target length tak pohanchane ke liye shuru ya aakhir mein extra characters (jaise '0', spaces, ya symbols) bhar dete hain.
// Farq Kya Hai?
// .padStart(target_length, pad_text) — string ke shuru (left) mein text bharta hai.
// .padEnd(target_length, pad_text) — string ke aakhir (right) mein text bharta hai.
// Agar string ki length pehle se hi target_length ke barabar ya us se bari ho, to kuch add nahi hota (waisi hi string wapas aati hai).
const part_no = "42";
const invoice_no = "85";

console.log(part_no.padStart(5, "0"));      // "00042" (Bukhari Engineering part IDs)start wala us number se pehly add kerta ha 
console.log(invoice_no.padEnd(6, "-"));     // "85----" end wala us number k baad main
console.log("09".padStart(2, "0"));         // "09" (clock format) us ne 0 ko add nahi kiya kio k target number pehly se hi do thy.
console.log("123456".padStart(4, "0"));     // "123456" (pehle se lamba hai)yaha bhi 0 ko add nahi kiya kio k target number hum ne "123456" in number se chotta de diya ha .



// 6. .trimStart() aur .trimEnd() — Sirf Aik Taraf Ki Space Hatana
// Kya karta hai: Jab aap sirf left ya sirf right side clean karna chahein.
// achain ka aisa hota ha k chahy variable declare kr k console,log kr lain ya seedha show kerwany k liy bhi variable consider k begair console.log use ker sakty hain.3
console.log("  hi  ".trimStart()); // "hi  "
console.log("  hi  ".trimEnd());   // "  hi"



// 7. .repeat(count) — Text Repeat Karna
// Kya karta hai: Aik hi string ko count dafa jorr kar naya text banata hai (jaise dividers ya pattern).
const divider = "-".repeat(25);
const star_rating = "★".repeat(4);
    let    repeat = 'raza_'

console.log(divider);            // -------------------------
console.log(star_rating);        // ★★★★
console.log("CNC ".repeat(3));    // "CNC CNC CNC "
console.log("abc".repeat(0));     // "" (khali string)

console.log(repeat.repeat(5));

