// ONLY JS - Make your app suggest the user an activity

// const activities = ["walk", "play chess", "push-ups", "eat", "watching netflix", "study coding"]

// // 1. Select the elements (button, h2)
// const button = document.querySelector("#inspire-me");
// const result = document.querySelector("#activity");


// // 2. Listen to an event (click on the button)
// button.addEventListener("click", () => {
//   // 3. Change the DOM
//   // get a random activity from the array
//   const randomIndex = Math.floor(Math.random() * activities.length);
//   const randomActivity = activities[randomIndex];
//   result.innerText = randomActivity;
// });






// TODO: Fetch an activity with the Bored API - Let's pseudocode!


// JS + API - Get activities from an API


const url = "https://bored.api.lewagon.com/api/activity/";



// 1. Select Elements (button, h2)
const button = document.querySelector("#inspire-me");
const result = document.querySelector("#activity");

const insertActivity = (data) => {
  result.innerText = data.activity
}


// 2. Listen to the event (click on the button)
button.addEventListener("click", () => {
  // 2.5 Call the API
  fetch(url)
  .then(response => response.json())
  .then(data => {
    // console.log(data.activity);  
    // 3. Change the DOM
    insertActivity(data)
  })
});






// const url = "https://api.github.com/users/noemi-ashizuka";



// STATUS CODES

// 200/300 OK

// 4xx Client Error

// 401 Not authorized
// 403 Forbidden
// 404 NOT FOUND

// 5xx Server error

// 500 Internal Server Error
// 503 Service unavailable


// GET https://www.lewagon.com/campuses

// VERB

// GET Read
// POST Create
// PUT/PATCH Update
// DELETE Delete

// URL

// scheme: https
// host www.lewagon.com
// path /campuses
// query string ?program=&program=data_analytics


// https://www.airbnb.com/rooms/1460809894270704884