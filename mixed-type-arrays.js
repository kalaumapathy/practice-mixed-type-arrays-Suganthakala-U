//Task 1: 
// Create the Profile.
//  Write code to create a profile array containing the required elements.
//  Fill the array with data for one fictional user profile. 
// Remember to include all the elements (user name, age, subscription status, user’s location, user’s hobbies).


let profile = [
  "Kala Umapathy",     // User name
  28,                 // Age
  true,               // Subscription status
  "New York",         // Location
  ["Reading", "Gaming"] // Hobbies (array inside array)
];

// Task 2: Access and Log Profile Details. 
// Use console.log() to access and display the following:
// ● The user’s name.
// ● The second hobby from the hobbies array.

// Log user name
console.log("User Name:", profile[0]);  // output User Name:Kala Umapathy

// Log second hobby
console.log("Second Hobby:", profile[4][1]); // Second Hobby: Gaming


// Task 3: Modify the Profile. 
// Make the following updates:
// ● Update the user’s age to a new value.
// ● Add a new hobby to the hobbies array.

// Update age
profile[1] = 30;

// Add a new hobby
profile[4].push("Traveling");

// Task 4: Display the Updated Profile. 
// Log the entire updated profile to verify the changes.

console.log("Updated Profile:", profile);  

//output : Updated Profile:['Kala Umapathy',
 // 30,
  //true,
 // 'New York',
  //[ 'Reading', 'Gaming', 'Traveling' ]
  //]