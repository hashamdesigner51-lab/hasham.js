let score = 72

console.log(score);
// ye simple value ka pata laganay k liy k score ki kya value ha 
console.log(typeof score);
// or ye score ki value ka type jann-ny k liy 

let value_in_String = String(score)
// baraaber k agay jis bhi type main convert kerna ha us ka pehla haraf barra hi hona ha kio k ye built in ha yani pehly se hi is ko banaya jaa chuka ha .
// ye conversion ho raha ha yani hum ne let kiya aagy variable ka naam khud se dena ha one word or more then = and then jis datatype main convert kerna ha and then panthesis main doosra let jis ki value ko convert kerna ha . 
// is se node.js ne score ki value ko string main badal ker nayi value create ki ha or usy is variable main daal diya ha . ab console.log(value_in_String); ye likhny se 

console.log(value_in_String);
// ab is main value_in_string main bhi 72 value chali gayi thi ti iski value bhi 72 hi show hogi.
console.log(typeof value_in_String);
// or iska typeof string main conver ho gayi thi ooper wala let se yani                               let value_in_String = String(score)           s  is se

// now 
let hasham = 12

let raza = Boolean(hasham)
// is ne yaha pe hasham ki value ko boolean kr diya ha or raza main wahi value 12 ko new create ker diya ha .

console.log(raza);
console.log(typeof raza)

// now 
let hashams = 120

// let razas = null(hashams)    ye terminol mai error de rahi thi is liy commit kiya ha.

// // ager hum aisa karain gy to error aye ga kio k null koi function nahi ha wo khud aik value ha 
// // null or undefined main nahi convert ker sakty .

// console.log(razas);
// console.log(typeof razas)

// now 
let syed = 20

let shah = BigInt(syed)
// ye conversion ha. number ko bigint main convert kiya

console.log(shah);
console.log(typeof shah )

// now 
let syeds = '200hasham'

let shahs = Number(syeds)
// ye conversion ha. mainy akeli value 200 likhi to    console.log(shahs); se shahs ka result 200 hi aya tha but
// jab saath hasham bhi likh diya to iska       console.log(shahs);   se result NaN aya ha .
// ISKI TYPE dekhi to number hi dikhata ha but jab uski value dekhi to NaN dikha raha ha yani
// value NaN    OR       typeof  number

console.log(shahs);
console.log(typeof shahs )


// now

let value = null
// null ki value zero aati ha.
let neg_value = -null
// iska result -0  aya ha.
console.log(neg_value)
console.log('this is type of negValue =>', typeof neg_value);

// ********************************** OPERATIONS **************************************
let values = 5
let negValue = -5

console.log('---ye pehla operation ha---');

console.log(negValue)


console.log(2+2);
console.log(2-2);
console.log(2*2);
console.log(2/2);
console.log(2**4);
console.log(25%24);
// iska jawaab 1 aye ga remainder jo bachta ha .
// ye remainder dikhaye ga yani jo in dono ko taqseem kerny k baad baqi bachta ha .is main pehli raqam ko ander rakhna ha devide k or doosri raqam ko bahir rakhna ha .or jab ander wali raqam choti ho bahir wali se to bahir wali rbari raqam ko 0 zero se zarab di jaati ha kio k 1 se zarab se bhi ander wali choti raqam k neechy nahi aa sakti kio k bari ha.   to jawaab  wo choti raqam wala hi aa jata ha wahi bach jaata ha 

console.log('ye hasham or raza ko jory ga per yaha pe trick use ho gayi ha');


let string1 = hasham
let string2 = raza
let string3 = (string1 + string2)     
console.log(string3);
// iska jawaab 13 aa raha ha kio k node.js usy ooper line 19 or 21 se le rahi ha .
// Yeh concept JavaScript mein ("Implicit Type Coercion") kehlata hai—jahan + operator number aur boolean ko dekhte hi boolean ko 1 ya 0 bana kar jama kar deta hai.     aisy is ne kiya ha neechy walay committs dekho

// let hasham = 12        line 19
// let raza = Boolean(hasham)    line 21
// yaha pe hasham =12 ne to saaf saaf neechy waly hasham ko 12 value de di or jab hasham ko moolean main convert kr k raza main kiya to true aya or true ma matlb hota ha 1 jesy false ka matlb hota ha 0 ,so is liy end main us ne hasham or raza ko mila k jawaab 13 diya ha 


let string10 = 'syed'
let string11 = ' shah'
let string12 = (string10 + string11)     
console.log(string12);

// let now = 14

console.log('now');
// yaha pe wesy now  ko mainy qout k begair likjha tha per us ne error diya kio k qout k saath wo string ban jaata ha yani text ager qout k begair likhain to node.js usay variable, keyword, ya value samajhti ha. ager aisa kio variable pehly se nahi bataya gya to phir error aata ha .
// matlb: Variable ka naam (let, const, var ke baad ya kisi expression mein): Jaise hasham, raza, ya now—JS samajhti hai ke yeh koi dabba/variable hai jiske andar pehle se koi value rakhi gayi hai. Agar aisa koi variable pehle nahi bana, to ReferenceError aata hai.

console.log(1+'1');
// doosry wala strig pehly waly ko bhi string bana dy ga.
console.log('1'+ 1 +2);
// ager iski tarha pehly string aa gya to js baqio ko bhi string bana kr result detri ha or ager neechy waly ki tarha pehly numbers aa agye to wo pehly number ko jamma kry gi phir aagy string ko saath milaye gi. is liy neechy waly ka result 22 aye ga .
console.log(1+ 1 +'2'); 

console.log(1+'1' +2);
// JavaScript hamesha baayein se daayein (left to right) chalti hai:
// 1 + '1': Pehla 1 number hai aur '1' string hai. String ki wajah se number 1 bhi string "1" ban jata hai, aur dono jur kar "11" (string) ban jaate hain.
// "11" + 2: Ab "11" pehle se aik string ban chuka hai, is liye aakhri number 2 bhi string "2" mein badal kar jur jata hai aur result "112" banta hai.

console.log(3+4*5%6);
// JavaScript mein * (multiplication) aur % (remainder) ki precedence (priority) + (addition) se zyada hoti hai, aur jab * aur % dono saath hon to woh baayein se daayein (left to right) chalte hain:
// Pehle 4 * 5: * aur % mein pehle 4 * 5 aata hai, to yeh 20 banega.
// Phir 20 % 6: Ab 20 ko 6 se taqseem kar ke baqiya nikalenge: 6 × 3 = 18, to baqi 2 bachega (20 - 18 = 2).
// Aakhir mein 3 + 2: Ab + ki baari aayegi aur 3 + 2 mil kar 5 ban jayega.

console.log((3 + 4) * 5 % 6);
// Pehle (3 + 4): Brackets ki priority sabse pehle hoti hai, is liye 3 + 4 jur kar 7 banega.
// Phir 7 * 5: * aur % mein baayein se daayein pehle multiplication chalegi, to 7 * 5 banega 35.
// Aakhir mein 35 % 6: 35 ko 6 se taqseem karein: 6 × 5 = 30, to baqi 5 bachega.
// Is example mein bhi 5 aaya, lekin doosre numbers mein brackets lagane se result poora badal jata hai—jaise (3 + 4) * 5 (35) vs 3 + 4 * 5 (23).
// Kya aap agla topic (++ / -- increment-decrement ya comparison operators ==, ===, <, >) shuru karna chahte hain?

console.log('then now');


console.log(true);
console.log(+true);
// console.log(+true); ka output 1 aayega.
// Unary + Kaise Kaam Karta Hai?Jab aap kisi non-number value (jaise true, false, ya "25") ke aage sirf aik + sign lagate hain, to woh unary plus operator kehlata hai—aur iska kaam us value ko number mein convert karna hota hai (bilkul Number(...) ki tarah).
// +true   $\rightarrow$ 1 (true ka numeric matlab 1 hota hai) 
// +false  $\rightarrow$ 0 (false ka numeric matlab 0 hota hai)
// +""     $\rightarrow$ 0 (khali string number mein 0 banti hai)
// +"42"   $\rightarrow$ 42 (string number mein badal jata hai)

console.log(+'badshah');
// console.log(+'badshah'); ka output NaN (Not a Number) aayega.
// Kyun NaN Aaya?
// Unary + operator 'badshah' string ko number mein convert karne ki koshish karta hai (bilkul Number('badshah') ki tarah).
// Choonke 'badshah' ke andar koi valid number digits nahi hain (balkay alphabets hain), is liye JavaScript usay kisi asli number mein nahi badal sakti aur NaN return karti hai.
// (Agar aap typeof +'badshah' check karein to woh "number" hi aayega, kyunki JavaScript mein NaN ki type number hoti hai.)

console.log('');
console.log(+'');
// (bilkul Number('') ki tarah) + bhi isy khali string ko number main convert kerny ki koshish kerta ha or JavaScript mein khali string '' ka numeric value 0 hota hai (bilkul +false ki tarah), is liye screen par 0 print hota hai—aur iski type "number" hoti hai.

let num1, num2, num3;
 num1=num2=num3=2+3;

 console.log(num2);

//  increment wala ++a   and a++ different kiya ha prefix or postfix main

console.log('prefix and postfix');

 let a = 5
 let y = ++a

 console.log(y);
 console.log(a);
//  a or y dono ki values 6 hi ho gayi hain matlb pehly ++ ne a k dabby main jaa k a ki jo value set thi usmain 1 barhaya phir a ki value ko pehly 6 kiya phir y us barhy huwy a k baraber yani 6 k aya ha .

let x = 12
const b = x++

console.log(b)
console.log(x)
// yaha pe b ki value 12 aye gi kio k b = x ha or x to 12 k baraber ha ++ ne to baad main jaa ker x main aik barhaya ha kio k yaha pe postfix yani ++ x k baad main lagy hain.

//  gemini ka task 
console.log('gemini ka task')

let price = '1200'
let tax = '200'
// in dono ko + kr k 1400 laana ha naa ki 1200200 .

let price_num = Number(price)
let tax_num = Number(tax)

console.log(price_num);
console.log(tax_num);
console.log(price_num + tax_num);
// its complete task 2 neechy

let scores = null
let number_score = Number(null)
console.log(number_score);

let boolean_score = Boolean(null)
console.log(boolean_score);
