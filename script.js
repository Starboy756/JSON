//JSON = JavaScriptObjectNotation data interchange format used for exchanging Data
//      between a server nad web application
//      JSON files {key:value} or [value1,value2,value3]

//       JSON.stringify() = converts JS objects to JS strings
//       JSON.parse() = converts JS string to JS object

// const names = ["SpongeBob", "Patrick", "Squidward", "Sandy"];
// const person = {
//   name: "SpongeBob",
//   age: 30,
//   isEmplyed: true,
//   hobbies: ["Jellyfishing", "Karate", "Cooking"],
// };

// const people = [
//   {
//     name: "SpongeBob",
//     age: 30,
//     isEmplyed: true,
//   },
//   {
//     name: "Patrick",
//     age: 34,
//     isEmplyed: true,
//   },
//   {
//     name: "Squidward",
//     age: 50,
//     isEmplyed: true,
//   },
//   {
//     name: "Sandy",
//     age: 27,
//     isEmplyed: false,
//   },
// ];

// const jsonString = JSON.stringify(people);

// console.log(jsonString);

// const jsonNames = `["SpongeBob", "Patrick", "Squidward", "Sandy"]`;
// const jsonPerson = `{"name": "SpongeBob","age": 30,"isEmplyed": true,"hobbies": ["Jellyfishing", "Karate", "Cooking"]}`;
// const jsonPeople = `[{"name": "SpongeBob",age: 30,"isEmplyed": true},
//                 {"name": "Patrick","age": 34,"isEmplyed": true},
//                 {"name": "Squidward","age": 50,"isEmplyed": true},
//                 {"name": "Sandy","age": 27,"isEmplyed": false}]`;

// const parsedData = JSON.parse(jsonPerson);

// console.log(parsedData);


fetch("names.json")
  .then(response => response.json())
  .then(value => console.log(value))
