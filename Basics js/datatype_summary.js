// 1. Symbol check (same value hone ke bawajood dono unique hain)
const id = Symbol("123");
const another_id = Symbol("123");
console.log("Symbol match:", id === another_id); // false

// 2. BigInt
const big_number = 3456543576654356754n;

// 3. Reference types
const machines = ["Sulzer Loom", "CNC Milling", "Embroidery"];

const user_profile = {
  name: "Hasham",
  role: "Web Learner"
};

const show_message = function () {
  console.log("JS Summary complete!");
};

// 4. typeof checks
console.log("big_number:", typeof big_number);     // bigint
console.log("machines:", typeof machines);         // object
console.log("user_profile:", typeof user_profile); // object
console.log("show_message:", typeof show_message); // function
console.log("null type:", typeof null);            // object