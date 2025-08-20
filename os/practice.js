// ==========================
// OBJECT CREATION METHODS
// ==========================

// Object literal
const obj1 = { name: "Aanchal", age: 18 };

// Using new Object()
const obj2 = new Object();
obj2.city = "Delhi";

// Using constructor function
function Person(name, age) {
  this.name = name;
  this.age = age;
}
const p1 = new Person("Aanchal", 18);

// Using class
class Student {
  constructor(name, roll) {
    this.name = name;
    this.roll = roll;
  }
}
const s1 = new Student("Aanchal", 101);

// Using Object.create()
const proto = { greet: function() { console.log("Hello!"); } };
const obj3 = Object.create(proto);
obj3.name = "Aanchal";


// ==========================
// ACCESSING & UPDATING
// ==========================
const user = { name: "Aanchal", age: 18 };

// Dot notation
console.log(user.name);  // Aanchal

// Bracket notation
console.log(user["age"]); // 18

// Add property
user.city = "Delhi";

// Update property
user.age = 19;

// Delete property
delete user.city;


// ==========================
// CHECKING PROPERTIES
// ==========================
const person = { name: "Aanchal", age: 18 };

console.log("name" in person);    // true
console.log(person.hasOwnProperty("age")); // true
console.log(Object.keys(person).includes("name")); // true


// ==========================
// LOOPING THROUGH OBJECT
// ==========================
const student = { name: "Aanchal", roll: 101, city: "Delhi" };

// for...in
for (let key in student) {
  console.log(key, student[key]);
}

// Object.keys()
Object.keys(student).forEach(key => console.log(key));

// Object.values()
console.log(Object.values(student)); // ["Aanchal", 101, "Delhi"]

// Object.entries()
for (let [key, value] of Object.entries(student)) {
  console.log(key, value);
}


// ==========================
// OBJECT METHODS
// ==========================
const obj = { a: 1, b: 2 };

// Freeze (cannot add/update/delete)
Object.freeze(obj);

// Seal (can update but not add/delete)
Object.seal(obj);

// Assign (copy properties)
const newObj = Object.assign({}, obj, { c: 3 });

// Spread operator
const spreadObj = { ...obj, d: 4 };

// Keys, values, entries
console.log(Object.keys(obj));   // ["a", "b"]
console.log(Object.values(obj)); // [1, 2]
console.log(Object.entries(obj));// [["a",1], ["b",2]]


// ==========================
// DESTRUCTURING
// ==========================
const profile = { name: "Aanchal", age: 18, city: "Delhi" };

// Basic
const { name, age } = profile;
console.log(name, age);

// Alias
const { city: location } = profile;
console.log(location);

// Default value
const { gender = "Female" } = profile;
console.log(gender);


// ==========================
// OBJECT WITH FUNCTIONS
// ==========================
const calculator = {
  add(a, b) {
    return a + b;
  },
  multiply(a, b) {
    return a * b;
  }
};

console.log(calculator.add(2, 3)); 
console.log(calculator.multiply(4, 5));


// ==========================
// NESTED OBJECTS
// ==========================
const marksheet = {
  name: "Aanchal",
  marks: {
    math: 90,
    science: 85
  }
};
console.log(marksheet.marks.math);


// ==========================
// OPTIONAL CHAINING & ?? OPERATOR
// ==========================
const account = { profile: { name: "Aanchal" } };

console.log(account?.profile?.name); // Aanchal
console.log(account?.address?.city); // undefined

let defaultAge = account.age ?? 18;
console.log(defaultAge);


// ==========================
// JSON CONVERSION
// ==========================
const objJson = { name: "Aanchal", age: 18 };

const str = JSON.stringify(objJson);  // Object → JSON
const parsed = JSON.parse(str);       // JSON → Object


// ==========================
// EXTRA USEFUL METHODS
// ==========================

// Object.fromEntries()
const arr = [["name", "Aanchal"], ["age", 18]];
const objFromArr = Object.fromEntries(arr);
console.log(objFromArr);

// Object.getOwnPropertyNames()
const objHidden = Object.create({}, {
  hidden: { value: "secret", enumerable: false },
  visible: { value: "public", enumerable: true }
});
console.log(Object.getOwnPropertyNames(objHidden)); // ["hidden", "visible"]

// Merging objects
const objA = { a: 1, b: 2 };
const objB = { b: 3, c: 4 };
const merged = { ...objA, ...objB };
console.log(merged);

// Shallow vs Deep copy
const user1 = { name: "Aanchal", address: { city: "Delhi" } };
const shallowCopy = { ...user1 };
shallowCopy.address.city = "Mumbai";
console.log(user1.address.city); // Mumbai

const deepCopy = JSON.parse(JSON.stringify(user1));
deepCopy.address.city = "Pune";
console.log(user1.address.city); // Mumbai

// Object.defineProperty()
const objDef = {};
Object.defineProperty(objDef, "secret", {
  value: "hidden data",
  writable: false,
  enumerable: false,
  configurable: false
});
console.log(objDef.secret); // hidden data
