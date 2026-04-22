Project Overview

This project is a full stack web application for Travlr Getaways. Over the course of development, 
I built both customer-facing and administrative features using multiple frontend approaches and 
a backend built with Node.js, Express, MongoDB, and authentication. In the final iteration, I added 
an Angular-based admin application with secure login functionality so administrators could manage 
trip data through protected routes instead of editing static content manually

Architecture

One of the most important lessons from this project was seeing how different frontend approaches 
serve different purposes. At the beginning of the project, I used Express HTML and static pages 
from the public folder to create the customer-facing site. I also used server-side rendering with 
Handlebars in the app_server folder, where Express routes rendered views such as the home page. 
In the final version, I added an Angular single-page application (SPA) in app_admin, which included 
routes for viewing trips, adding trips, editing trips, and logging in. Comparing these approaches 
showed me that static HTML is simple and fast for basic content, Handlebars is useful when the server 
needs to generate views dynamically, and an SPA is the most efficient option for interactive admin 
tools because it can update content without reloading the entire page.

The backend used a NoSQL MongoDB database because the application stores trip information as flexible 
JSON-like documents. The Trip schema includes fields such as code, name, length, start date, resort, 
price, image, and description, which fit naturally into a document model. MongoDB also worked well with 
Node.js and Express through Mongoose, making it easier to connect the database to API routes and the 
Angular admin application.

Functionality

JSON is different from JavaScript because JSON is a lightweight text format for storing and transferring 
data, while JavaScript is a full programming language used to create application logic. In this project, 
JSON connected the frontend and backend because the Angular admin app used HttpClient to send and receive 
trip and login data from the Express API, and the backend returned trip records and authentication responses 
in JSON format. This made it possible for the frontend, backend, and database layers to communicate in a 
consistent way.

As the project evolved, I refactored the application to improve efficiency and maintainability. Instead of 
relying only on static pages, I moved trip management into reusable Angular pieces such as the TripsListing 
component, the TripCard component, the shared TripDataService, and the AuthenticationService. I also used 
Angular forms with validation in the add-trip and edit-trip views. The benefit of reusable UI components 
is that they reduce duplicated code, make updates easier, improve consistency across the interface, and 
separate display logic from business logic.

Testing

This project helped me better understand methods, endpoints, and security testing in a full stack application. 
The API exposes routes for registering and logging in users, retrieving trips, retrieving a trip by code, 
adding a trip, and updating a trip. The GET routes allow data retrieval, while protected POST and PUT routes 
require a valid JWT. Security added another layer to testing because it was no longer enough to test whether 
an endpoint returned data; I also had to verify whether the request included the correct authorization token 
and whether unauthorized requests were rejected. On the Angular side, the JWT interceptor automatically attaches 
the Bearer token to protected requests, which also had to be tested.

For this project, the most important testing approach was API and functional testing. I would describe testing 
in terms of verifying successful login, rejecting invalid login attempts, confirming that public GET endpoints 
return trip data correctly, and confirming that protected POST and PUT endpoints only work when a valid token 
is present. I would also mention validating form input on the Angular side for trip creation and editing. 
One thing to avoid claiming is a large automated test suite, because the root project package.json still shows 
no configured test script

Reflection

This course helped me move closer to my professional goal of becoming a full-stack developer because it gave 
me experience across the entire application stack instead of only one layer. Through this project, I strengthened 
my skills in Express routing, server-side rendering, RESTful API development, MongoDB and Mongoose, Angular 
component design, form validation, and JWT-based authentication. I also learned how frontend, backend, database, 
and security features must work together as one system. That experience makes me a stronger and more marketable 
candidate because I can speak not only about building interfaces, but also about managing data, protecting 
endpoints, and structuring a full application from end to end








