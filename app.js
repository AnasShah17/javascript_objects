
// Part 1: Objects

// Q 1: Create an object named car with brand, model, and year. Log each property.

// var car = { 
// brand: 'Toyota',
//  model: 'Corolla',
//  year: 2020
//  };
// console.log(car.brand);
// console.log(car.model);
// console.log(car.year);


// Q 2: Add color to car, then delete year.

// car.color = 'red';
// console.log('After add:', car);
// delete car.year;
// console.log('After delete:', car);


// Q 3: Access person object using dot and bracket notation.

// var person = { 
// name: 'Sara',
//  age: 30
//  };
// console.log(person.age);       // dot notation
// console.log(person['age']);    // bracket notation



// Q 4: Add a method showMarks() in student object.

// var student = {
//  name: 'Bilal',
//  marks: [80, 90, 75]
//  };
// student.showMarks = function()
//  {
//  console.log(this.marks); 
// };
// 
// student.showMarks();



// Q 5: Make an object inside another (nested object).

// var user = { 
// name: 'Ali',
//  address: { city: 'Lahore', zip: 54000 }
//  };
// console.log(user.address.city);
// console.log(user.address.zip);



// Q 6: Use for...in to loop through an object.

// var book = { title: 'JS Guide', author: 'Jake', pages: 250 };
// for (var key in book) {
//     if (book.hasOwnProperty(key)) {
//         console.log(key + ':', book[key]);
//     }
// }



// Q 7: Check if property exists.

// var phone = { brand: 'Nokia', price: 120 };
// console.log('camera' in phone); // false
// console.log('brand' in phone);  // true



// Q 8: Count number of properties in an object.

// var obj = { a:1, b:2, c:3 };
// var count = 0;
// for (var k in obj) { if (obj.hasOwnProperty(k)) count++; }
// console.log('Property count:', count);



// Q 9: Convert object to array of keys manually.

// var obj = { x:10, y:20, z:30 };
// var arr = [];
// for (var k in obj) 
// {
//  if (obj.hasOwnProperty(k)) 
//    {
//       arr.push(k);
//    }
// }
// console.log('Keys array:', arr);



// Q 10: Make a copy by reassigning each property manually.

// var animal = { type: 'Dog', age: 3 };
// var newAnimal = {};
// for (var k in animal) { if (animal.hasOwnProperty(k)) newAnimal[k] = animal[k]; }
// console.log('Copy:', newAnimal);
// Output in console:
// Copy: { type: 'Dog', age: 3 }





// Part 2: Constructors


// Q 1: Make a constructor Person(name, age).

// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// 
// var tmp = new Person('Test', 10);
// console.log(tmp.name, tmp.age);



// Q 2: Create three Person objects.

// var p1 = new Person('Ali', 20);
// var p2 = new Person('Sara', 22);
// var p3 = new Person('Ahmed', 25);
// console.log(p1, p2, p3);


// Q 3: Add a method inside constructor.

// function Person2(name, age) {
//     this.name = name;
//     this.age = age;
//     this.sayHi = function() { console.log('Hi, ' + this.name); };
// }
// var p = new Person2('Bilal', 30);
// p.sayHi(); // Hi, Bilal


// Q 4: Show how this refers to each object.

// var a = new Person2('A', 1);
// var b = new Person2('B', 2);
// a.sayHi(); // Hi, A
// b.sayHi(); // Hi, B


// Q 5: Set default value for age.

//  function Person3(name, age) {
//     this.name = name;
//     this.age = age || 18;   
// }
// var pDefault = new Person3('Default');
// console.log(pDefault.age); // 18


// Q 6: Add new property city from outside.

// var p1 = new Person('Hina', 28);
// p1.city = 'Karachi';
// console.log(p1.city); // Karachi


// Q 7: Use one constructor inside another.

// function Engine(type) { this.type = type; }
// function Car(brand, engineType) {
//     this.brand = brand;
//     this.engine = new Engine(engineType); // using Engine inside Car
// }
// var c = new Car('Toyota', 'V6');
// console.log(c.engine.type); // V6


// Q 8: Check if an object is from a constructor.

// var p = new Person('Zain', 21);
// console.log(p instanceof Person); // true


// Q 9: Return custom object from constructor.

// function Custom() { return { name: 'Custom' }; }
// var c = new Custom();
// console.log(c); // { name: 'Custom' }
// Note: returning an object replaces the newly created `this`.


// Q 10: Make an array of Student objects.

// function Student(name, marks) { this.name = name; this.marks = marks; }
// var students = [ new Student('Ali', 90), new Student('Sara', 85) ];
// console.log(students);





// Part 3: Prototypes


// Q 1: Add greet method using prototype.

// Person.prototype.greet = function() { console.log('Hello, ' + this.name); };
// var p = new Person('Nida', 27);
// p.greet(); // Hello, Nida


// Q 2: Show shared prototype method.

// var p1 = new Person('A',1);
// var p2 = new Person('B',2);
// console.log(p1.greet === p2.greet); // true (both reference same prototype function)


// Q 3: Add shared property species.

// Person.prototype.species = 'Human';
// var q = new Person('Q', 33);
// console.log(q.species); // Human


// Q 4: Override prototype method for one object.

// var p1 = new Person('P1', 40);
// var p2 = new Person('P2', 41);
// p1.greet = function() { console.log('Hi there! I am ' + this.name); };
// p1.greet(); // uses overridden
// p2.greet(); // uses prototype method


// Q 5: Use in to check prototype property.

// console.log('greet' in p1); // true
// console.log('species' in p1); // true (from prototype)


// Q 6: Add multiple methods to prototype.

// Person.prototype.eat = function() { console.log(this.name + ' is eating'); };
// Person.prototype.sleep = function() { console.log(this.name + ' is sleeping'); };
// var per = new Person('Rita', 29);
// per.eat(); per.sleep();


// Q 7: Add a method that uses this keyword.

// Person.prototype.getInfo = function() { return this.name + ' - ' + this.age; };
// var pe = new Person('Omar', 31);
// console.log(pe.getInfo()); // Omar - 31


// Q 8: Show that prototype methods are shared.

// var pA = new Person('A', 1);
// var pB = new Person('B', 2);
// console.log(pA.getInfo === pB.getInfo); // true


// Q 9: Add constructor property reference.

// console.log(pe.constructor === Person); // true


// Q 10: Simulate inheritance by copying prototype methods manually.

// function Animal() {}
// Animal.prototype.walk = function() { console.log('walking'); };
// function Dog() {}
// // copy Animal prototype methods to Dog.prototype
// for (var k in Animal.prototype) { if (Animal.prototype.hasOwnProperty(k)) Dog.prototype[k] = Animal.prototype[k]; }
// var d = new Dog();
// d.walk(); // walking
