Mast5112-gr2-mast5112-poe-gro2-troypeters19

Chef Menu Manager
Student Information
- Name: Troy Peters
- Student Number: ST10533034
- Project: Chef Menu Manager – POE

  
Project Description
Chef Menu Manager is a mobile application designed to help chefs manage their restaurant menus. The app allows chefs to add, view, edit, delete, search and filter dishes. It also displays menu statistics.
App Screens
1. Main Screen
- Displays all menu items, including their name, description, course and price.
- Displays menu statistics.
- Allows the chef to search, filter, edit and delete menu items.
2. Add Menu Item Screen
- Allows the chef to enter a dish name, description, course and price.
- Provides three course options: Starter, Main Course and Dessert.
- Validates the information before saving.
3. Edit Menu Item Screen
- Uses the same form as the Add Menu Item screen.
- Loads the selected dish's information and allows the chef to update it.
Application Functionality
Menu Management
Menu items are stored using React state. The chef can add, edit and delete dishes. A confirmation message is displayed before deleting a dish.
Search and Filter
The search bar allows the chef to search by dish name. The course filter displays dishes from a selected course. Both can be cleared to display the full menu.
Menu Statistics
The app calculates the total number of dishes, average price and number of dishes per course. These values update automatically when the menu changes.
Input Validation
All required fields must be completed. Prices must be positive numbers with up to two decimal places. Success and error messages provide feedback to the user.
Design
The app uses a simple blue-and-white colour scheme with consistent buttons, input fields and menu cards. Scrollable screens allow users to view additional content. Reusable components help reduce repeated code.
Technologies Used
- React Native
- TypeScript
- Expo
- Visual Studio Code
- GitHub
File and Folder Structure
ChefMenuManager/
├── assets/
├── App.tsx
├── index.ts
├── app.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md

Purpose of the App
The purpose of this project is to create a simple menu management application and demonstrate the use of state, arrays, functions, reusable components and input validation in React Native.

Changelog
Part 2
- Created the main screen and add menu item form.
- Added course selection, menu display and input validation.
Part 3
- Added editing, updating and deleting of menu items.
- Added search and course filtering.
- Added automatic menu statistics.
- Improved validation, feedback and code organisation.
- Added comments and code references.
Notes
Menu items are stored in memory and reset when the application restarts.

YouTube Video Demonstration link:
https://youtu.be/fiRPGUeTx_I?si=Ku-kRTfXM940Qtid

Reference List
MDN Web Docs. n.d.-a. Number.isFinite(). \(Online\). Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isFinite

MDN Web Docs. n.d.-b. Array.prototype.filter(). \(Online\). Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter

MDN Web Docs. n.d.-c. String.prototype.includes(). \(Online\). Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/includes

MDN Web Docs. n.d.-d. Array.prototype.reduce(). \(Online\). Available at: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

React. n.d.-a. useState. \(Online\). Available at: https://react.dev/reference/react/useState

React. n.d.-b. Updating Arrays in State. \(Online\). Available at: https://react.dev/learn/updating-arrays-in-state

React Native. n.d.-a. ScrollView. \(Online\). Available at: https://reactnative.dev/docs/scrollview

React Native. n.d.-b. TextInput. \(Online\). Available at: https://reactnative.dev/docs/textinput

React Native. n.d.-c. Button. \(Online\). Available at: https://reactnative.dev/docs/button

React Native. n.d.-d. StyleSheet. \(Online\). Available at: https://reactnative.dev/docs/stylesheet
