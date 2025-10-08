# Oldagram

An Instagram style feed featuring historical art figures, built with pure HTML, CSS, and JavaScript to practice DOM manipulation and event handling.

**Live Demo:** [Oldagram](https://oldagram-vanilla-js.netlify.app/)

## About The Project

Oldagram is a mobile-first social media feed clone that dynamically renders content using vanilla JavaScript. The project was built as a solo endeavor to strengthen core front-end development skills, focusing on clean code structure, modern user interface patterns, and responsive design without the use of frameworks or libraries.

## Features

This project includes a range of features to mimic a real-world social media application:

* **Dynamic Post Rendering:** Posts are loaded dynamically from a separate `data.js` file, keeping the data layer separate from the presentation layer.
* **"Load More" Functionality:** The feed initially loads a set number of posts. Users can click the "Load More" button to append the next batch of posts to the feed.
* **Skeleton Loader:** When loading new posts, a skeleton loading animation appears, providing a better user experience by indicating that content is on its way.
* **Interactive Like System:**
    * Users can like a post by **clicking the heart icon**.
    * Users can also **double-click the post image** to like it, which triggers a large heart animation to appear over the image for visual feedback.
    * The like count updates in real-time.
* **Comment Modal:** Clicking the comment icon on any post opens a pop-up modal that displays a detailed list of all comments for that specific post.
* **Story Bubbles:** A horizontal-scrolling section at the top of the app displays story bubbles, dynamically generated from the user data.
* **Mobile-First Responsive Design:** The interface is designed for mobile screens first and includes a fixed bottom navigation bar to simulate a native app experience. The layout is also fully responsive for larger screens.
* **Permanent Dark Mode:** The app features a sleek, modern dark theme for comfortable viewing.

## Technologies Used

This project was built from scratch using only core web technologies:

* **HTML5:** For the structure and semantics of the application.
* **CSS3:** For all styling, layout, animations, and the responsive, mobile-first design.
* **Vanilla JavaScript (ES6+):** For all logic, including DOM manipulation, event handling, and dynamic content rendering.



