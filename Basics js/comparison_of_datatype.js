let scores = 10;

scores += 5;
// matlb kjo score 10 ha us mai is score 5 ko jamaa kerna ha .ooper jo score let kiya ha wo variable ha or neechy score += 5      wala operation ha k score waly variable k saath ye karo .  
// ye score = score + 5       likhny ka short tareeqa ha. Isi Tarah Ke Baqi Short Operators - , * , or / .
console.log(scores);

let number = 14;

number -= 12;

console.log(number);

// EX...
let score = 10;

score += 5;  // Iska matlab hai: score = score + 5  (Result: 15)
score -= 3;  // Iska matlab hai: score = score - 3  (Result: 12)
score *= 2;  // Iska matlab hai: score = score * 2  (Result: 24)
score /= 4;  // Iska matlab hai: score = score / 4  (Result: 6)
// ye sab aik doosry se connected hain. pehly scor 5 + huwa ha to result 15 aya ha phir us main se -3 kiya gya ha or phir jo jawaab aya usy 2 se zarab di gayi phir jo jawaab aya usy 4 se taqseem kiya jaey ga.
console.log(score);

// now 
console.log('operations shuru yaha se');


let first = 10
let second = 4

let is_greater                                    = first > second
let is_smaller                                    = first < second
let is_equal                                      = first == second
let is_Bara_ya_barabar                            = first >= second
let is_smaller_equal                              = first <= second
let is_Loose_Equal_sirf_value_check               = first == second
let is_Strict_Equal_value_or_data_type_dono_check = first === second
let is_Loose_Not_Equal                            = first != second
let is_Strict_Not_Equal_value_ya_type_alag_ho     = first !== second

console.log(is_greater);
console.log(is_smaller);
console.log(is_equal);
console.log(is_Bara_ya_barabar);
console.log(is_smaller_equal);
console.log(is_Loose_Equal_sirf_value_check);
console.log(is_Strict_Equal_value_or_data_type_dono_check);
console.log(is_Loose_Not_Equal);
console.log(is_Strict_Not_Equal_value_ya_type_alag_ho);

// Chhota Sa Naming Tip
// Aapke variables ka snake_case style acha hai—bas aage chal kar variable names itne lambe rakhne ke bajaye thore mukhtasar rakhein (is_strict_eq, is_not_eq) to parhne mein aur aasan rahenge.

//   == ye sirf value check kerta ha k baraber ha ya nahi .ager aik value ki type change hui to ye khud ba khud isko change kr deta ha is liy hamesha === triple equal to use kerna chahiye == ki bajaey.

console.log(null > 0);   // false
console.log(null == 0);  // false
console.log(null >= 0);  // true    >= aik number comparison operator hai, is liye woh null ko pehle number 0 mein badal deta hai.phir check kerti ha k 0 bara ya baraber ha 0 k to baraber hony ki waja se true aa jaata ha.

console.log(undefined == 0); // false
console.log(undefined > 0);  // false

// wesy undefined or null jesi values k comparison ko avoid hi kiya jaata ha chai or code ne bhi yehi kaha ha or gemini ne bhi.


// logical operator now
console.log('logical operator now');


let is_work_finish = false
let is_pay_payment = true

console.log('AND wala =', is_work_finish && is_pay_payment);
// dono variables k beech rakhna hota ha kio k ye dono kpo aps main jorta ha phir batata ha. 
console.log('OR =' , is_pay_payment || is_work_finish);
// dono variables k beech rakhna hota ha kio k ye dono kpo aps main jorta ha phir batata ha.
console.log('NOT =' , is_pay_payment, ! is_work_finish);
// wesy is ka ye tareeqa likhna theek nahi ha aisy ! is not ka kaam jawaab ko ulta kerna ha per wo jis k saath laga hoga wo usko hi ulta kr raha ha ye ynary operator ha sirf aik k saath hi use hota ha .do variables ko apas main jorta nahi ha.is ko aisy likh sakty hain sahee tareeqa ,ager dono per lagana ha 
// console.log('NOT pay =', !is_pay_payment);   // false (true ka ulta)
// console.log('NOT work =', !is_work_finish); // true (false ka ulta)
// ya usi k ander bhi dono k saath laga k kr sakty hain lekin zahir ha readabillity is k saath zyada achi ha.


