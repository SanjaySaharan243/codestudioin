import type { CourseModule } from "./courseModuleTypes";

export const webDevCourseModules: CourseModule[] = [
  {
    id: "web-m1",
    number: 1,
    title: "Module 1: HTML Foundations and Page Structure",
    emoji: "\ud83c\udf10",
    summary: "Module 1: HTML Foundations and Page Structure",
    content: `## Module 1: HTML Foundations and Page Structure

HTML defines the structure and meaning of web page content. It is the starting point of web development because every visible page element, from headings to forms, is built with HTML tags.w3schools+1
1. What HTML Is
Definition: HTML stands for HyperText Markup Language and is the standard language used to structure web pages.w3schools
Detailed explanation: HTML does not control appearance directly; instead, it tells the browser what each piece of content is. For example, the browser reads a heading tag as a heading, a paragraph tag as text, and a link tag as a clickable link. This structure is important for accessibility, search engines, and clean page organization.developer.mozilla+1
**Code**
\`\`\`xml
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My First Page</title>
</head>
<body>
  <h1>Hello HTML</h1>
  <p>This is my first web page.</p>
</body>
</html>
\`\`\`

Example: The <h1> tag displays the main heading, while the <p> tag displays a paragraph.w3schools
Practice notes: Learn the purpose of each section first: <!DOCTYPE html>, <html>, <head>, and <body>. Then practice identifying which content belongs in the head and which belongs in the body.codewithharry+1
2. HTML Document Structure
Definition: An HTML document has a root structure made of nested elements, with <html> as the root, <head> for metadata, and <body> for visible content.codewithharry+1
Detailed explanation: The <!DOCTYPE html> declaration tells the browser to use HTML5 standards. The <head> contains information like page title, metadata, and links to CSS or JavaScript. The <body> contains everything the user sees on the page.codewithharry+1
**Code**
\`\`\`xml
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Structure</title>
</head>
<body>
  <h1>Welcome</h1>
  <p>This page follows standard HTML structure.</p>
</body>
</html>
\`\`\`

Example: In a browser tab, the title appears from <title>, and the visible content appears from <body>.w3schools
Practice notes: Create 3 pages with the same structure and change only the title and body content. This helps you memorize the skeleton faster.
3. Comments
Definition: HTML comments are notes inside the code that the browser ignores.w3schools
Detailed explanation: Comments help developers document code, explain sections, or temporarily disable content during testing. They are written using <!-- -->, and they can span one or multiple lines.
**Code**
\`\`\`xml
<!-- This is a comment -->
<p>This paragraph is visible.</p>

<!--
\`\`\`

  This block is hidden from the browser.
  Useful for notes or temporary removal.
-->
Example: You can comment out a section while debugging without deleting it.
Practice notes: Use comments to label sections like header, main content, and footer. Avoid over-commenting obvious code.
4. Headings and Paragraphs
Definition: Headings (<h1> to <h6>) represent title levels, and paragraphs (<p>) represent blocks of text.w3schools
Detailed explanation: Headings create a hierarchy from most important to least important. <h1> should usually be the main page title, and lower headings should be used for subtopics. Paragraphs are used for normal text content and are the most common text element on a page.developer.mozilla+1
**Code**
\`\`\`xml
<h1>Web Development Course</h1>
<h2>Module 1</h2>
<p>This module teaches HTML structure and basic tags.</p>
\`\`\`

Example: A blog post might use one <h1> for the article title and multiple <h2> tags for section headings.
Practice notes: Keep one main <h1> per page in most cases. Practice creating a heading hierarchy for a sample article.
5. Links
Definition: The <a> tag creates hyperlinks that connect one resource to another.w3schools
Detailed explanation: The href attribute defines the destination URL. target="_blank" opens the link in a new tab, and rel can describe the relationship or improve security when opening new tabs. Links can point to websites, email addresses, phone numbers, or messages.w3schools
**Code**
\`\`\`xml
<a href="https://quickref.me">QuickRef</a>
<a href="mailto:jack@abc.com">Email</a>
<a href="tel:+12345678">Call</a>
\`\`\`

Example: Clicking the first link takes the user to a website; clicking the email link opens the mail app.
Practice notes: Practice external links, internal links, email links, and phone links. Learn to add target="_blank" with proper rel when needed.
6. Images
Definition: The <img> tag embeds an image into a web page.w3schools
Detailed explanation: src gives the image location, and alt provides text for accessibility and fallback use. width, height, and loading help control display and performance. The image tag is an empty element, so it does not have a closing tag.w3schools
**Code**
\`\`\`xml
<img src="photo.jpg" alt="My profile photo" width="300" height="300" loading="lazy">
\`\`\`

Example: If the image fails to load, the alt text describes it to the user.
Practice notes: Always write meaningful alt text. Use loading="lazy" for below-the-fold images.
7. Text Formatting
Definition: Text formatting tags change the emphasis or presentation of text content.w3schools
Detailed explanation: Tags like <strong>, <em>, <b>, <i>, <u>, <mark>, <del>, and <ins> help communicate meaning or styling. Use semantic tags like <strong> and <em> when the meaning matters, not just the appearance.developer.mozilla
**Code**
\`\`\`xml
<p><strong>Important:</strong> Submit before the deadline.</p>
<p><em>This text is emphasized.</em></p>
<p><mark>Highlighted text</mark></p>
\`\`\`

Example: <strong> can indicate warning text, while <em> can indicate stress or emphasis.
Practice notes: Focus on semantic meaning first, visual style second. Avoid using formatting tags just to make text look different when CSS would be better.
8. Division and Layout Tags
Definition: <div> and <span> are container elements used to group content.w3schools
Detailed explanation: <div> is a block-level container, so it usually starts on a new line. <span> is inline, so it stays within a line of text. These tags are useful for grouping content for styling or scripting.
**Code**
\`\`\`xml
<div>
  <p>This is inside a div.</p>
  <span>This is inline text.</span>
</div>
\`\`\`

Example: A card layout might use one <div> for the card and one <span> for a label inside it.
Practice notes: Use semantic elements when possible before defaulting to generic containers. Use <div> for layout grouping and <span> for short inline pieces.
9. Semantic HTML5 Tags
Definition: Semantic tags describe the role of content, such as <header>, <nav>, <main>, <section>, <article>, and <footer>.developer.mozilla+1
Detailed explanation: Semantic tags make your HTML easier to read and improve accessibility and SEO. They help browsers, screen readers, and search engines understand the structure of the page. Use them to organize the page into logical regions instead of relying only on <div> elements.developer.mozilla
**Code**
\`\`\`xml
<header>
  <nav>
    <a href="/">Home</a>
    <a href="/about">About</a>
  </nav>
</header>

<main>
  <article>
    <h1>HTML Basics</h1>
    <p>HTML defines web content structure.</p>
  </article>
</main>

<footer>
  <p>© 2026 My Website</p>
</footer>
\`\`\`

Example: A news website can use <article> for each news story and <aside> for side content.
Practice notes: Redesign one old page using semantic tags only. This builds strong structure habits.
10. Lists
Definition: Lists organize related items using <ul>, <ol>, and <dl>.w3schools
Detailed explanation: <ul> creates unordered lists with bullets, <ol> creates ordered lists with numbers, and <dl> is used for term-definition pairs. Lists are common in menus, steps, features, and glossaries.
**Code**
\`\`\`xml
<ul>
  <li>HTML</li>
  <li>CSS</li>
  <li>JavaScript</li>
</ul>

<ol>
  <li>Plan</li>
  <li>Code</li>
  <li>Test</li>
</ol>
\`\`\`

Example: A to-do list is usually best represented as an ordered list if the order matters.
Practice notes: Choose ordered vs unordered based on meaning, not appearance. Practice making a glossary with <dl>.
11. Tables
Definition: Tables display data in rows and columns using <table>, <tr>, <th>, and <td>.w3schools
Detailed explanation: Tables are best for structured data, not for page layout. Use <th> for header cells and <td> for regular data cells. Add <thead>, <tbody>, and <tfoot> when the table needs better organization.
**Code**
\`\`\`xml
<table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Roberta</td>
      <td>39</td>
    </tr>
  </tbody>
</table>
\`\`\`

Example: A student marks table can list names, subjects, and scores.
Practice notes: Never use tables for page layout in modern web design. Practice adding column and row headers correctly.
12. Forms
Definition: Forms collect user input and send it to a server or process it with JavaScript.developer.mozilla+1
Detailed explanation: A form uses <form> plus controls like <input>, <textarea>, <select>, <button>, and <label>. Attributes like action, method, and enctype define how data is sent. Labels improve usability and accessibility by connecting text to input fields.w3schools
**Code**
\`\`\`xml
<form method="POST" action="/login">
  <label for="mail">Email:</label>
  <input type="email" id="mail" name="mail">

  <label for="pw">Password:</label>
  <input type="password" id="pw" name="pw">

  <input type="submit" value="Login">
</form>
\`\`\`

Example: A login form asks for email and password and sends them when the user clicks submit.
Practice notes: Always pair every important input with a label. Practice creating a registration form with text, email, password, checkbox, and submit controls.
13. Input Types and Attributes
Definition: Input types define what kind of data a field accepts, and attributes control behavior and validation.w3schools
Detailed explanation: Common input types include text, password, email, radio, checkbox, number, date, file, and search. Attributes like required, placeholder, readonly, disabled, min, max, maxlength, and pattern help control user input. These features reduce errors and improve user experience.w3schools
**Code**
\`\`\`xml
<input type="text" name="username" placeholder="Enter username" required>
<input type="email" name="email" required>
<input type="number" name="age" min="18" max="60">
\`\`\`

Example: An email input can prompt the browser to check if the entered text looks like an email address.
Practice notes: Test each input type in the browser. Try building one form field for each major input type from your cheat sheet.
14. Media and Embedded Content
Definition: HTML can embed audio, video, and external content using tags like <audio>, <video>, and <iframe>.w3schools
Detailed explanation: Video and audio elements often use <source> for better compatibility. <iframe> is used to embed another page, such as a map or video. These elements expand what can be shown directly on a page without leaving it.w3schools
**Code**
\`\`\`xml
<video controls width="400">
  <source src="video.mp4" type="video/mp4">
\`\`\`

  Sorry, your browser doesn't support video.
</video>

<audio controls src="audio.mp3">
  Your browser does not support the audio element.
</audio>
Example: A course page can embed a tutorial video or a map showing the institute location.
Practice notes: Always include fallback text. Practice creating one page with audio, one with video, and one with iframe.
15. Script, Style, and Meta
Definition: <script>, <style>, and <meta> help control behavior, presentation, and metadata.codewithharry+1
Detailed explanation: <script> adds JavaScript to the page, <style> adds internal CSS, and <meta> provides information like charset and viewport settings. The viewport meta tag is especially important for mobile-friendly design.codewithharry+1
**Code**
\`\`\`xml
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Meta Example</title>
  <style>
    h1 { color: purple; }
  </style>
</head>
<body>
  <h1>Hello</h1>
  <script>
    alert("Welcome");
  </script>
</body>
\`\`\`

Example: The page title appears in the tab, the style changes the heading color, and the script shows an alert.
Practice notes: Memorize the most important meta tags early. Use external CSS and JS files after you understand internal usage.
16. Accessibility Basics
Definition: Accessibility means making web content usable for more people, including users with disabilities.developer.mozilla
Detailed explanation: Good HTML structure helps screen readers, keyboard users, and search engines understand the page. Meaningful headings, labels, alt text, and semantic elements are key accessibility habits. Accessible HTML is usually also cleaner and easier to maintain.developer.mozilla
**Code**
\`\`\`xml
<label for="name">Name:</label>
<input id="name" type="text" name="name" aria-label="Name">
\`\`\`

Example: A properly labeled form field is easier to use with a screen reader.
Practice notes: Check whether every image has alt, every form field has a label, and every page has a logical heading order.
Module 1 Practice Plan
Build a personal profile page using headings, paragraphs, links, images, lists, and semantic tags.
Create a login form with email, password, checkbox, and submit button.
Make a table of your weekly study plan.
Add a video, audio, and iframe embed to a practice page.
Rewrite the same page using semantic HTML and compare readability.
Module 1 Revision Focus
Spend most of your time on document structure, semantic tags, forms, and input attributes because these are the most tested HTML fundamentals. After that, revise the cheat-sheet topics in small chunks until you can write them without looking.`,
    quiz: [
      {
            "q": "Which statement best describes Module 1: HTML Foundations and Page Structure?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 1: HTML Foundations and Page Structure."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 1: HTML Foundations and Page Structure) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "web-m2",
    number: 2,
    title: "Module 2: CSS Fundamentals and Styling",
    emoji: "\ud83c\udfa8",
    summary: "Module 2: CSS Fundamentals and Styling",
    content: `## Module 2: CSS Fundamentals and Styling

CSS controls how HTML looks on the page. It handles color, spacing, layout, typography, responsiveness, and animations, so it is the main tool for turning plain structure into a polished interface.developer.mozilla+1
1. What CSS Is
Definition: CSS stands for Cascading Style Sheets and is used to style HTML content.codecademy+1
Detailed explanation: CSS works by selecting HTML elements and applying visual rules to them. It does not change the structure of the content; it changes how that content is presented. The word “cascading” means that when multiple styles apply, the browser uses rules such as specificity, order, and inheritance to decide which style wins.codecademy
**Code**
\`\`\`xml
<style>
  p {
    color: blue;
    font-size: 18px;
  }
</style>

<p>This paragraph is styled with CSS.</p>
\`\`\`

Example: The paragraph appears blue and larger than default text.
Practice notes: First learn how CSS targets HTML elements, then learn how the browser decides between competing rules. This is the foundation of everything else in CSS.
2. Ways to Add CSS
Definition: CSS can be added inline, internally inside <style>, or externally using a stylesheet link.codecademy
Detailed explanation: Inline CSS goes directly inside an element’s style attribute. Internal CSS is written inside a <style> tag in the HTML file. External CSS is written in a separate .css file and linked with <link>, which is the best option for large websites because it keeps code clean and reusable.codecademy
**Code**
\`\`\`xml
<link rel="stylesheet" href="style.css">

<style>
  h1 { color: purple; }
</style>

<h1 style="text-align: center;">Centered Heading</h1>
\`\`\`

Example: A project may use an external file for shared styling and internal CSS only for quick testing.
Practice notes: Use external CSS for real projects. Practice switching the same style between inline, internal, and external forms.
3. Selectors
Definition: Selectors are patterns used to choose HTML elements that will receive CSS rules.codecademy
Detailed explanation: CSS supports element selectors, class selectors, ID selectors, attribute selectors, combinators, and pseudo-classes. Selectors decide exactly which elements are styled, so they are one of the most important parts of CSS. A class can be reused across many elements, while an ID should usually be unique.codecademy
**Code**
\`\`\`css
h1 { color: red; }
#mainTitle { font-size: 32px; }
.card { border: 1px solid #ccc; }
div > p { color: green; }
a:hover { text-decoration: underline; }
\`\`\`

Example: .card can style multiple boxes, while #mainTitle styles one specific heading.
Practice notes: Learn selectors in this order: element, class, ID, combinators, pseudo-classes, attribute selectors. That progression makes them much easier to remember.
4. Color
Definition: CSS colors define the text, background, border, and other visual colors of elements.codecademy
Detailed explanation: Colors can be written using named colors, hex values, RGB/RGBA, and HSL/HSLA forms. Hex is common in real projects, RGB is useful when working with transparency, and HSL is useful when adjusting tone or brightness. Color consistency is a key part of professional design.codecademy
**Code**
\`\`\`css
h1 { color: #2a2aff; }
p { color: rgb(34, 12, 64); }
.box { background-color: hsla(30, 100%, 50%, 0.6); }
\`\`\`

Example: A button may use a bright background color and white text for contrast.
Practice notes: Practice reading and converting hex colors. Also learn which colors are easiest to combine for readable UI.
5. Typography and Fonts
Definition: Typography in CSS controls how text looks, including font family, size, weight, spacing, alignment, and decoration.codecademy
Detailed explanation: Common text properties include font-family, font-size, font-weight, line-height, letter-spacing, text-align, text-transform, and text-decoration. Good typography improves readability and makes the interface feel more polished. A strong font system is often more important than decorative visuals.codecademy
**Code**
\`\`\`css
body {
  font-family: Arial, sans-serif;
  font-size: 16px;
  line-height: 1.6;
}

h1 {
  font-weight: bold;
  text-align: center;
}

p {
  text-transform: none;
}
\`\`\`

Example: A paragraph with proper line height is easier to read on mobile screens.
Practice notes: Compare different font sizes and line heights on the same text. Practice styling a heading, paragraph, and small note separately.
6. Units
Definition: CSS units define how sizes are measured in properties like width, height, margin, padding, and font size.codecademy
Detailed explanation: Common units include px, %, em, rem, vw, and vh. Pixels are fixed, percentages are relative to the parent, and rem is relative to the root font size. Responsive layouts often depend on relative units instead of only pixels.
**Code**
\`\`\`css
.container {
  width: 80%;
  padding: 1rem;
}

h1 {
  font-size: 2rem;
}
\`\`\`

Example: A box with width: 80% adapts to screen size instead of staying fixed.
Practice notes: Practice converting designs from pixels to relative units. This is essential for responsive UI.
7. Backgrounds
Definition: Background properties control the area behind content, including color, image, repeat behavior, and position.codecademy
Detailed explanation: CSS backgrounds can use colors, images, gradients, and shorthand combinations. background-size: cover is commonly used for full-width hero sections. Background settings help create depth and visual separation in a design.
**Code**
\`\`\`css
.hero {
  background: linear-gradient(90deg, #111, #1e90ff);
  color: white;
  padding: 40px;
}
\`\`\`

Example: A hero section can use a gradient background with white text on top.
Practice notes: Try each background property separately before using shorthand. Learn the difference between cover, contain, and repeat values.
8. Box Model
Definition: The box model describes how every element is made of content, padding, border, and margin.codecademy
Detailed explanation: The content is the actual text or image. Padding creates space inside the border, margin creates space outside the element, and the border surrounds the content and padding. Understanding the box model is essential for layout accuracy.codecademy
**Code**
\`\`\`css
.card {
  width: 300px;
  padding: 20px;
  border: 1px solid #ccc;
  margin: 16px;
}
\`\`\`

Example: A card with padding looks less cramped and easier to read.
Practice notes: Draw the box model on paper until it becomes automatic. Also learn box-sizing: border-box; because it simplifies layout calculations.
9. Display
Definition: The display property controls how an element behaves in layout.codecademy
Detailed explanation: Common values include block, inline, inline-block, none, flex, and grid. Block elements take full width by default, inline elements stay in the same line, and display: none removes the element from the layout completely. Display is one of the most important properties in CSS because it affects how elements flow.
**Code**
\`\`\`css
span {
  display: inline-block;
  padding: 8px;
}

.hidden {
  display: none;
}
\`\`\`

Example: A navigation menu may use inline-block items for horizontal layout.
Practice notes: Learn to identify block vs inline elements from HTML first. Then practice changing display values to see how layout changes.
10. Positioning
Definition: Positioning controls where an element appears in relation to the normal document flow or another reference point.codecademy
Detailed explanation: CSS provides static, relative, absolute, fixed, and sticky positioning. Relative positioning moves an element from its normal place, absolute positioning positions it inside a containing element, fixed keeps it attached to the viewport, and sticky combines scrolling behavior with normal flow. Positioning is often used for dropdowns, badges, and headers.
**Code**
\`\`\`css
.badge {
  position: absolute;
  top: 10px;
  right: 10px;
}

.navbar {
  position: sticky;
  top: 0;
}
\`\`\`

Example: A sticky navbar stays visible while scrolling down a long page.
Practice notes: Practice relative and absolute positioning together, because they are often used as a pair.
11. Flexbox
Definition: Flexbox is a one-dimensional layout system for arranging items in a row or column.codecademy
Detailed explanation: Flexbox helps align items, distribute space, and reorder content with ease. It is especially useful for navigation bars, cards, toolbars, and centered layouts. Properties like justify-content, align-items, flex-direction, and gap make layout much easier than older methods.codecademy
**Code**
\`\`\`css
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 12px;
}
\`\`\`

Example: Three buttons can sit side by side and remain centered.
Practice notes: Learn the container properties first, then child properties like flex-grow and align-self. Flexbox is one of the most practical CSS tools in real projects.
12. Grid Layout
Definition: CSS Grid is a two-dimensional layout system for rows and columns.codecademy
Detailed explanation: Grid is best when you need both horizontal and vertical structure together. It lets you define column tracks, row tracks, gaps, and named areas. Grid is ideal for page layouts, dashboards, and image galleries.codecademy
**Code**
\`\`\`css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}
\`\`\`

Example: A product gallery with three equal columns is a simple grid use case.
Practice notes: Learn when to use Grid vs Flexbox. Flexbox is best for one direction; Grid is best for full page structure.
13. Responsive Design
Definition: Responsive design makes a page adapt to different screen sizes and devices.codecademy
Detailed explanation: Responsive design uses fluid widths, media queries, flexible images, and relative units. The viewport meta tag in HTML is also important because it allows mobile browsers to scale content correctly. A responsive page should remain readable and usable on both phone and desktop.developer.mozilla+1
**Code**
\`\`\`css
.container {
  width: 90%;
}

@media (max-width: 600px) {
  .container {
    width: 100%;
  }
}
\`\`\`

Example: A two-column layout may collapse into one column on smaller screens.
Practice notes: Test layouts at mobile, tablet, and desktop widths. Practice converting fixed widths into fluid ones.
14. Variables and Reusable Styles
Definition: CSS variables store reusable values that can be shared across the stylesheet.codecademy
Detailed explanation: Variables are defined with --name and accessed using var(). They help maintain consistency for colors, spacing, and theme values. Variables are especially useful in large projects because they make global changes easier.codecademy
**Code**
\`\`\`css
:root {
  --primary: #16f;
  --space: 16px;
}

button {
  background: var(--primary);
  margin: var(--space);
}
\`\`\`

Example: Changing --primary in one place updates all matching buttons.
Practice notes: Create a small design system using 3 colors and 3 spacing variables. This is a strong habit for scalable CSS.
15. Animation and Transitions
Definition: Transitions and animations add motion to elements when their state changes or over time.codecademy
Detailed explanation: Transitions are good for simple effects like hover fades, while animations are better for repeated or more complex motion. CSS can animate properties such as color, transform, opacity, and position. Motion should support usability, not distract from it.
**Code**
\`\`\`css
button {
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #222;
  color: white;
}
\`\`\`

Example: A button smoothly changes color when hovered.
Practice notes: Start with transitions before learning @keyframes. Practice using motion only where it improves clarity.
Module 2 Practice Plan
Style a simple profile page using colors, fonts, spacing, and backgrounds.
Build a card grid with Flexbox and then rebuild it using Grid.
Create a responsive navbar that changes on small screens.
Make a button hover transition and a simple loading animation.
Build a theme using CSS variables for colors and spacing.
Module 2 Revision Focus
Revise selectors, box model, Flexbox, Grid, and responsive design first because these are the most commonly used CSS topics in real projects. Then practice typography and positioning so you can build clean and professional layouts.`,
    quiz: [
      {
            "q": "Which statement best describes Module 2: CSS Fundamentals and Styling?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 2: CSS Fundamentals and Styling."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 2: CSS Fundamentals and Styling) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "web-m3",
    number: 3,
    title: "Module 3: JavaScript Essentials",
    emoji: "\u26a1",
    summary: "Module 3: JavaScript Essentials",
    content: `## Module 3: JavaScript Essentials

JavaScript makes web pages interactive. It lets you add logic, respond to user actions, update content dynamically, and build real application behavior on top of HTML and CSS.
1. What JavaScript Is
Definition: JavaScript is a programming language used to add behavior and interactivity to web pages.
Detailed explanation: HTML gives structure and CSS gives style, but JavaScript makes the page do things. It can react to clicks, validate forms, show and hide content, fetch data from a server, and update the page without reloading. In modern web development, JavaScript is essential for almost every frontend project.
**Code**
\`\`\`xml
<script>
  alert("Hello JavaScript!");
</script>
\`\`\`

Example: When the page loads, an alert box appears.
Practice notes: Understand the role of JavaScript before syntax. Always think: “What should happen when the user interacts?”
2. Variables and Data Types
Definition: Variables store values, and data types describe what kind of value is stored.
Detailed explanation: JavaScript uses let, const, and var, though let and const are preferred in modern code. Variables can store numbers, strings, booleans, arrays, objects, null, and undefined. Good variable naming makes code easy to read.
**Code**
\`\`\`js
let name = "Aman";
const age = 21;
let isStudent = true;
\`\`\`

Example: name stores text, age stores a number, and isStudent stores true or false.
Practice notes: Use const when the value should not change. Use let when reassignment is needed.
3. Operators
Definition: Operators are symbols used to perform operations on values.
Detailed explanation: JavaScript has arithmetic operators, comparison operators, logical operators, and assignment operators. These are used for calculations, conditions, and decision-making. Learning operators well helps with conditions and loops later.
**Code**
\`\`\`js
let a = 10;
let b = 5;

let sum = a + b;
let isEqual = a === b;
let isGreater = a > b;
\`\`\`

Example: a + b gives 15, and a > b gives true.
Practice notes: Pay special attention to === versus ==. Use strict equality in most cases.
4. Conditions
Definition: Conditions control which block of code runs based on true or false expressions.
Detailed explanation: The most common condition structures are if, else if, else, and switch. They help programs make decisions. For example, you can show different messages depending on age, score, or login status.
**Code**
\`\`\`js
let marks = 85;

if (marks >= 90) {
  console.log("Excellent");
} else if (marks >= 60) {
  console.log("Good");
} else {
  console.log("Needs improvement");
}
\`\`\`

Example: The output is Good because the marks are between 60 and 89.
Practice notes: Write conditions for real-life cases like grading, pricing, or login checks. This builds strong logic.
5. Loops
Definition: Loops repeat code multiple times.
Detailed explanation: JavaScript commonly uses for, while, and do...while loops. Loops are useful when you need to process arrays, repeat actions, or generate repeated output. A loop saves you from writing the same code again and again.
**Code**
\`\`\`js
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
\`\`\`

Example: The numbers 1 to 5 are printed one by one.
Practice notes: Learn loop structure carefully: initialization, condition, and update. Most beginner mistakes happen there.
6. Functions
Definition: A function is a reusable block of code that performs a specific task.
Detailed explanation: Functions help organize logic into smaller parts. They can accept parameters and return values. Reusable functions are one of the most important concepts in programming because they reduce repetition and improve structure.
**Code**
\`\`\`js
function greet(name) {
  return "Hello " + name;
}

console.log(greet("Riya"));
\`\`\`

Example: The function returns Hello Riya.
Practice notes: Practice writing functions for tasks like adding numbers, checking even/odd, and finding the largest number.
7. Arrays
Definition: An array stores multiple values in one variable.
Detailed explanation: Arrays are ordered collections and are used to store lists of items. JavaScript arrays can hold mixed types, though it is better to keep them consistent when possible. You can access, update, add, remove, and loop through array elements.
**Code**
\`\`\`js
let fruits = ["apple", "banana", "mango"];
console.log(fruits[0]);
\`\`\`

Example: The output is apple.
Practice notes: Learn array indexing properly. Practice methods like push, pop, shift, and unshift.
8. Objects
Definition: An object stores related data as key-value pairs.
Detailed explanation: Objects are used to represent real-world entities like users, products, or students. Each key identifies a property, and each value stores the data. Objects are one of the most common data structures in JavaScript.
**Code**
\`\`\`js
let student = {
  name: "Rahul",
  age: 20,
  course: "Web Development"
};

console.log(student.name);
\`\`\`

Example: The output is Rahul.
Practice notes: Practice building objects for user profiles, books, and employee records. Learn dot notation and bracket notation.
9. Strings
Definition: Strings are sequences of characters used to represent text.
Detailed explanation: Strings are written using single quotes, double quotes, or backticks. Backticks are especially useful for template literals, which allow variable insertion inside text. Strings also have many built-in methods for searching, slicing, and modifying text.
**Code**
\`\`\`js
let city = "Ludhiana";
let message = \`I live in \${city}\`;
console.log(message);
\`\`\`

Example: The output is I live in Ludhiana.
Practice notes: Practice string methods like length, slice, toUpperCase, and includes.
10. DOM Basics
Definition: The DOM is the document object model, which represents HTML elements as objects that JavaScript can access and change.
Detailed explanation: JavaScript can select elements from the page and modify text, attributes, classes, and styles. This is how pages become interactive without reloading. DOM manipulation is a core skill for frontend development.
**Code**
\`\`\`xml
<p id="msg">Hello</p>
<script>
  document.getElementById("msg").textContent = "Updated text";
</script>
\`\`\`

Example: The paragraph text changes from Hello to Updated text.
Practice notes: Practice selecting elements by ID, class, and tag. Then change text, HTML, classes, and styles.
11. Events
Definition: Events are actions that happen in the browser, such as clicking, typing, submitting, or moving the mouse.
Detailed explanation: JavaScript can listen for events and run code when they happen. This is how buttons work, forms submit, and menus open. Events are the link between user actions and application behavior.
**Code**
\`\`\`xml
<button id="btn">Click me</button>
<script>
  document.getElementById("btn").addEventListener("click", function () {
    alert("Button clicked!");
  });
</script>
\`\`\`

Example: Clicking the button shows an alert.
Practice notes: Learn the most common events first: click, input, submit, keydown, and mouseover.
12. Form Handling
Definition: Form handling means reading, validating, and processing form input with JavaScript.
Detailed explanation: JavaScript can prevent default form submission, validate fields before sending data, and show custom error messages. This improves user experience and reduces bad input. Form handling is used in login pages, registration forms, and search forms.
**Code**
\`\`\`xml
<form id="myForm">
  <input type="text" id="name">
  <button type="submit">Submit</button>
</form>

<script>
  document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();
    alert(document.getElementById("name").value);
  });
</script>
\`\`\`

Example: The form does not reload the page and instead shows the entered value.
Practice notes: Practice using preventDefault() and .value. Build simple validation messages for empty fields.
13. JSON
Definition: JSON is a text format used to store and exchange data.
Detailed explanation: JSON looks similar to JavaScript objects, but it is a string format used in APIs and data storage. It is very common in web applications because servers often send and receive JSON. JavaScript can convert between objects and JSON using built-in methods.
**Code**
\`\`\`js
let user = { name: "Aman", age: 22 };
let jsonText = JSON.stringify(user);
let obj = JSON.parse(jsonText);
\`\`\`

Example: The object can be converted into JSON text and back into an object.
Practice notes: Learn the difference between object and JSON string. This is important for API work.
14. Error Handling
Definition: Error handling means managing problems in code so the program does not fail unexpectedly.
Detailed explanation: JavaScript uses try, catch, and finally for error handling. This is useful when parsing JSON, working with APIs, or handling unsafe input. Proper error handling makes apps more reliable.
**Code**
\`\`\`js
try {
  let data = JSON.parse("{bad json}");
} catch (error) {
  console.log("Invalid JSON");
}
\`\`\`

Example: The program catches the parsing error instead of crashing.
Practice notes: Practice wrapping risky operations in try...catch. Learn to read error messages carefully.
15. Local Storage
Definition: Local storage is a browser feature that stores key-value data permanently until cleared.
Detailed explanation: It is useful for saving theme preferences, simple settings, or user input. Data stored in local storage remains even after the browser is closed. This is often used in small frontend apps.
**Code**
\`\`\`js
localStorage.setItem("username", "Aman");
let user = localStorage.getItem("username");
\`\`\`

Example: The username can be saved and retrieved later.
Practice notes: Store only small text data. Do not use local storage for sensitive information.
Module 3 Practice Plan
Write small programs using variables, conditions, and loops.
Build a calculator using functions and operators.
Create an array of student names and loop through it.
Make a button that changes text on click.
Build a form that validates empty input.
Store and read a value using local storage.
Module 3 Revision Focus
Revise variables, functions, arrays, objects, DOM, and events first because these are the most frequently used JavaScript basics. Then practice form handling, JSON, and error handling to prepare for real projects and interviews.`,
    quiz: [
      {
            "q": "Which statement best describes Module 3: JavaScript Essentials?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 3: JavaScript Essentials."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 3: JavaScript Essentials) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "web-m4",
    number: 4,
    title: "Module 4: Advanced JavaScript and Browser APIs",
    emoji: "\ud83e\udde0",
    summary: "Module 4: Advanced JavaScript and Browser APIs",
    content: `## Module 4: Advanced JavaScript and Browser APIs

This module takes you beyond basics and teaches the JavaScript concepts that power real-world applications. You will learn how code behaves behind the scenes, how asynchronous programming works, and how to use browser APIs effectively.
1. Scope
Definition: Scope defines where a variable can be accessed in code.
Detailed explanation: JavaScript has global scope, function scope, and block scope. A variable declared inside a function cannot be used outside it, and a variable declared with let or const inside a block is limited to that block. Understanding scope helps prevent bugs and variable conflicts.
**Code**
\`\`\`js
let name = "Global";

function test() {
  let age = 20;
  console.log(name);
  console.log(age);
}
\`\`\`

Example: name is accessible inside the function, but age is not accessible outside it.
Practice notes: Draw variable scope mentally for every function or block. This is one of the most important JavaScript concepts.
2. Hoisting
Definition: Hoisting is JavaScript’s behavior of moving declarations to the top of their scope during execution.
Detailed explanation: Function declarations are hoisted in a way that allows them to be called before they appear in the code. Variables declared with var are also hoisted, but only the declaration, not the value. let and const are hoisted too, but they cannot be used before initialization due to the temporal dead zone.
**Code**
\`\`\`js
console.log(a);
var a = 10;
\`\`\`

Example: The output is undefined, not 10.
Practice notes: Learn the difference between hoisting for functions, var, let, and const. This is common in interview questions.
3. Closures
Definition: A closure is a function that remembers variables from its outer scope even after the outer function has finished.
Detailed explanation: Closures are created when an inner function keeps access to the variables of its parent function. They are widely used in callbacks, private data patterns, and function factories. Closures are a deep but essential concept in JavaScript.
**Code**
\`\`\`js
function outer() {
  let count = 0;
  return function inner() {
    count++;
    return count;
  };
}

const counter = outer();
console.log(counter());
console.log(counter());
\`\`\`

Example: The output is 1 and then 2 because the inner function remembers count.
Practice notes: Practice closures slowly and manually trace variable values. This topic becomes easier with examples.
4. this
Definition: this refers to the object that is currently calling the function.
Detailed explanation: The value of this changes depending on how a function is called. In an object method, this usually points to that object. In normal functions, the value of this depends on execution context, which can be confusing at first.
**Code**
\`\`\`js
const person = {
  name: "Aman",
  greet: function () {
    console.log(this.name);
  }
};

person.greet();
\`\`\`

Example: The output is Aman.
Practice notes: Do not memorize this as one fixed thing. Always ask: “Who is calling this function?”
5. Prototypes
Definition: Prototypes are the mechanism by which JavaScript objects inherit features from other objects.
Detailed explanation: Every object has a prototype, and JavaScript uses the prototype chain to look up properties and methods. Prototype-based inheritance is one of the core ideas behind JavaScript’s object model. Many built-in features, like array methods, come through prototypes.
**Code**
\`\`\`js
function Person(name) {
  this.name = name;
}

Person.prototype.sayHi = function () {
  return "Hi " + this.name;
};

const p1 = new Person("Ravi");
console.log(p1.sayHi());
\`\`\`

Example: The output is Hi Ravi.
Practice notes: Learn how objects inherit behavior through prototypes before moving to classes.
6. Classes
Definition: Classes are a cleaner syntax for creating objects and using inheritance in JavaScript.
Detailed explanation: Classes were introduced to make prototype-based code easier to write and read. A class can contain a constructor and methods. Under the hood, classes still use prototypes, but the syntax is more familiar for developers from other languages.
**Code**
\`\`\`js
class Student {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  introduce() {
    return \`\${this.name} is \${this.age} years old\`;
  }
}

const s1 = new Student("Neha", 21);
console.log(s1.introduce());
\`\`\`

Example: The output is Neha is 21 years old.
Practice notes: Learn classes after understanding objects and prototypes. Then practice inheritance with extends.
7. Asynchronous JavaScript
Definition: Asynchronous JavaScript allows code to continue running while waiting for tasks like network requests or timers.
Detailed explanation: Some operations take time, such as fetching data from a server or waiting for a timer. JavaScript handles these using asynchronous patterns so the page stays responsive. This is critical for real applications.
**Code**
\`\`\`js
console.log("Start");

setTimeout(() => {
  console.log("Later");
}, 1000);

console.log("End");
\`\`\`

Example: The output appears as Start, End, then Later.
Practice notes: Learn why asynchronous code does not always run in the order it appears. This is a common source of confusion.
8. Callbacks
Definition: A callback is a function passed into another function to be executed later.
Detailed explanation: Callbacks are a basic way to handle asynchronous behavior in JavaScript. They are used in event handlers, timers, and many browser APIs. However, deeply nested callbacks can become hard to manage.
**Code**
\`\`\`js
function greet(name, callback) {
  console.log("Hello " + name);
  callback();
}

greet("Aman", function () {
  console.log("Callback executed");
});
\`\`\`

Example: The callback runs after the greeting message.
Practice notes: Use callbacks carefully and understand their role before moving to promises.
9. Promises
Definition: A promise represents a value that may be available now, later, or never.
Detailed explanation: Promises simplify asynchronous code by making it easier to manage success and failure. A promise can be pending, fulfilled, or rejected. Promises are heavily used in modern JavaScript for API calls and async workflows.
**Code**
\`\`\`js
let p = new Promise((resolve, reject) => {
  let success = true;
  if (success) resolve("Done");
  else reject("Failed");
});

p.then(result => console.log(result))
 .catch(error => console.log(error));
\`\`\`

Example: The output is Done.
Practice notes: Learn .then(), .catch(), and .finally() properly. Promises are one of the most important modern JavaScript topics.
10. Async/Await
Definition: Async/await is a cleaner syntax for working with promises.
Detailed explanation: async marks a function as asynchronous, and await pauses execution until the promise resolves. This makes asynchronous code read like normal synchronous code. It is now one of the most preferred ways to write async logic.
**Code**
\`\`\`js
async function getData() {
  let result = await Promise.resolve("Hello");
  console.log(result);
}
getData();
\`\`\`

Example: The output is Hello.
Practice notes: Practice converting promise chains into async/await form. This helps you understand both styles.
11. Fetch API
Definition: The Fetch API is used to request data from servers.
Detailed explanation: fetch() is the modern browser method for making HTTP requests. It returns a promise and is commonly used to get JSON data from an API. Fetch is one of the main ways frontend apps communicate with backend servers.
**Code**
\`\`\`js
fetch("https://jsonplaceholder.typicode.com/posts/1")
  .then(response => response.json())
  .then(data => console.log(data));
\`\`\`

Example: The response data is printed as a JavaScript object.
Practice notes: Learn how to check response status and parse JSON. Also practice both promise and async/await fetch styles.
12. Event Loop
Definition: The event loop is the system that manages asynchronous tasks in JavaScript.
Detailed explanation: JavaScript runs one thing at a time, but the event loop helps coordinate callbacks, promises, and other queued work. It is the reason asynchronous code can be handled without blocking the main thread. Understanding this gives you a stronger mental model of how JavaScript actually runs.
**Code**
\`\`\`js
console.log("A");

setTimeout(() => console.log("B"), 0);

console.log("C");
\`\`\`

Example: The output is A, C, B.
Practice notes: Learn the order of synchronous code, microtasks, and macrotasks at a basic level. This is a frequent interview topic.
13. Timers
Definition: Timers let you run code after a delay or repeatedly at intervals.
Detailed explanation: setTimeout() runs once after a delay, while setInterval() repeats at regular intervals. Timers are useful for countdowns, animations, auto-save features, and periodic checks. They should be cleared when no longer needed.
**Code**
\`\`\`js
setTimeout(() => console.log("Once"), 1000);

let id = setInterval(() => console.log("Repeat"), 2000);
clearInterval(id);
\`\`\`

Example: A message can appear after one second or repeat every two seconds.
Practice notes: Practice clearing timers properly. This prevents memory leaks and unwanted behavior.
14. Debouncing
Definition: Debouncing delays a function until the user stops triggering an event for a certain time.
Detailed explanation: Debouncing is useful for search boxes, resize events, and typing-based actions. It reduces unnecessary function calls and improves performance. Instead of running on every keystroke, the function runs only after the user pauses.
**Code**
\`\`\`js
let timer;
input.addEventListener("input", function () {
  clearTimeout(timer);
  timer = setTimeout(() => {
    console.log("Search executed");
  }, 500);
});
\`\`\`

Example: A search request runs only after typing stops.
Practice notes: Learn debouncing and throttling together, because they are often compared.
15. Throttling
Definition: Throttling limits how often a function can run in a fixed time period.
Detailed explanation: Throttling is used for scroll events, mouse movements, and resize handlers. It ensures a function runs at most once in a given interval. This helps avoid performance problems.
**Code**
\`\`\`js
let allow = true;

window.addEventListener("scroll", () => {
  if (!allow) return;
  allow = false;
  setTimeout(() => {
    allow = true;
  }, 1000);
});
\`\`\`

Example: A scroll handler runs at most once per second.
Practice notes: Know when to use throttling instead of debouncing. Scroll events are the classic throttling example.
16. Browser APIs
Definition: Browser APIs are built-in features provided by the browser for interacting with the page and user environment.
Detailed explanation: Common browser APIs include localStorage, sessionStorage, history, location, geolocation, clipboard, and notification APIs. These tools let your app do more than plain JavaScript alone. They are used constantly in frontend development.
**Code**
\`\`\`js
localStorage.setItem("theme", "dark");
console.log(localStorage.getItem("theme"));
\`\`\`

Example: The browser stores a theme preference and reads it later.
Practice notes: Learn browser APIs by building small mini-projects. That is the fastest way to remember them.
Module 4 Practice Plan
Trace scope and hoisting examples by hand.
Build a counter using closures.
Create a simple class for students or products.
Make a fetch call to a public API and display data.
Add a debounced search input.
Build a scroll-based throttled handler.
Module 4 Revision Focus
First revise scope, closures, this, promises, async/await, and fetch because these are core advanced JavaScript topics. Then review event loop, timers, debouncing, throttling, and browser APIs for real project readiness.`,
    quiz: [
      {
            "q": "Which statement best describes Module 4: Advanced JavaScript and Browser APIs?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 4: Advanced JavaScript and Browser APIs."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 4: Advanced JavaScript and Browser APIs) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "web-m5",
    number: 5,
    title: "Module 5: Frontend Engineering",
    emoji: "\ud83d\udee0\ufe0f",
    summary: "Module 5: Frontend Engineering",
    content: `## Module 5: Frontend Engineering

This module connects your HTML, CSS, and JavaScript skills to real project development. It focuses on how modern frontend apps are organized, optimized, tested, and prepared for deployment.
1. Component Thinking
Definition: Component thinking means breaking a user interface into reusable, independent pieces.
Detailed explanation: Instead of designing one large page as a single block, modern frontend development organizes UI into smaller parts like headers, cards, buttons, forms, and footers. Each component should have one clear job and be easy to reuse. This makes projects easier to maintain and scale.
**Code**
\`\`\`xml
<div class="card">
  <h3>Course Title</h3>
  <p>Short description</p>
  <button>Enroll</button>
</div>
\`\`\`

Example: A product card can be reused across a homepage, search page, and recommendation section.
Practice notes: Practice turning full pages into smaller reusable sections. Ask yourself what can be shared across screens.
2. Reusable UI
Definition: Reusable UI means designing interface parts that can be used multiple times with different data.
Detailed explanation: Reusable UI saves time and keeps design consistent. A single button style, for example, can be used for submit, cancel, and navigation actions. Reuse is one of the biggest reasons modern frontend code becomes manageable.
**Code**
\`\`\`xml
<button class="btn btn-primary">Save</button>
<button class="btn btn-secondary">Cancel</button>
\`\`\`

Example: A button component can look the same across many pages while changing only its text or function.
Practice notes: Build a small design system with buttons, cards, alerts, and inputs. This improves consistency fast.
3. Routing Basics
Definition: Routing is the process of showing different views based on the current URL or navigation state.
Detailed explanation: In single-page applications, routing lets the app change content without reloading the whole page. This creates a smoother user experience and helps manage larger applications. Routes often represent pages like home, about, profile, and settings.
**Code**
\`\`\`js
function navigate(page) {
  document.getElementById("app").textContent = "Current page: " + page;
}
\`\`\`

Example: Clicking a menu item can load a different section inside the app.
Practice notes: Understand the difference between traditional page navigation and SPA routing. Then practice building small menu-driven views.
4. State Management
Definition: State management is the process of storing and updating data that controls how the UI looks and behaves.
Detailed explanation: State may include things like login status, selected filters, form values, cart items, or theme preferences. As apps grow, managing this data becomes more important. Good state management keeps the UI synchronized with application data.
**Code**
\`\`\`js
let cartCount = 0;

function addItem() {
  cartCount++;
  console.log("Cart items:", cartCount);
}
\`\`\`

Example: Clicking “Add to Cart” updates the cart count shown on the screen.
Practice notes: Start with local component state before learning larger patterns. Keep state as simple as possible.
5. Build Tools
Definition: Build tools are programs that prepare your code for production use.
Detailed explanation: Modern frontend development often uses tools that bundle files, optimize assets, and manage development workflows. They help convert source code into efficient browser-ready code. This is useful when projects become larger and more complex.
**Code**
\`\`\`bash
npm install
npm run build
\`\`\`

Example: A build command can create optimized files for deployment.
Practice notes: Learn the purpose of build tools before learning their configuration. You do not need to memorize every option at first.
6. Package Managers
Definition: Package managers install, update, and manage code libraries used in projects.
Detailed explanation: Tools like npm and similar package managers help you add external libraries, framework dependencies, and development utilities. They also keep track of versions and project requirements. Most real frontend projects use a package manager.
**Code**
\`\`\`bash
npm install axios
npm install
\`\`\`

Example: You can add a library for making HTTP requests instead of writing everything manually.
Practice notes: Understand package.json, dependencies, and scripts. These are basic project management skills.
7. Accessibility
Definition: Accessibility means making websites usable for people with different abilities and assistive technologies.
Detailed explanation: Accessible frontend design includes proper semantic HTML, labels, keyboard support, color contrast, alt text, and readable structure. Accessibility is not an extra feature; it is part of good frontend engineering. Well-built accessible interfaces are also easier for everyone to use.
**Code**
\`\`\`xml
<label for="email">Email</label>
<input id="email" type="email" />
<button aria-label="Close dialog">X</button>
\`\`\`

Example: A screen reader can understand the input field because it has a label.
Practice notes: Check whether your pages can be used with keyboard only. That is one of the fastest accessibility tests.
8. Performance
Definition: Performance means how fast and smoothly a website loads and responds.
Detailed explanation: Frontend performance depends on image size, code size, render efficiency, request count, and browser behavior. Faster sites improve user experience and reduce bounce rate. Performance is important for both usability and SEO.
**Code**
\`\`\`xml
<img src="photo.jpg" alt="Profile photo" loading="lazy">
\`\`\`

Example: Lazy loading delays image loading until it is near the screen.
Practice notes: Optimize images first, then reduce unnecessary scripts and re-renders. Small improvements add up quickly.
9. SEO Basics
Definition: SEO means search engine optimization, or making pages easier for search engines to understand and rank.
Detailed explanation: SEO basics in frontend work include proper headings, descriptive titles, meta descriptions, semantic HTML, and accessible page structure. A clean HTML structure helps search engines understand what the page is about. Good SEO and good accessibility often overlap.
**Code**
\`\`\`xml
<head>
  <title>HTML Course for Beginners</title>
  <meta name="description" content="Learn HTML with examples, practice notes, and project-based lessons.">
</head>
\`\`\`

Example: A good title and description can improve how the page appears in search results.
Practice notes: Write one clear title and one clear meta description for each page. Keep headings logical and meaningful.
10. Testing Basics
Definition: Testing means checking whether code behaves as expected.
Detailed explanation: Frontend testing can include manual testing, unit tests, integration tests, and UI checks. Testing helps catch errors early and makes code safer to change. Even simple testing habits improve code quality a lot.
**Code**
\`\`\`js
function add(a, b) {
  return a + b;
}

console.log(add(2, 3) === 5);
\`\`\`

Example: A small test verifies that the function returns the correct result.
Practice notes: Start by testing small functions and user interactions. Then gradually move to larger component behavior.
11. Debugging
Definition: Debugging is the process of finding and fixing errors in code.
Detailed explanation: Debugging involves reading errors, using console.log, checking browser dev tools, and isolating the problem step by step. Strong debugging skill saves a lot of time in real projects. It is one of the most practical engineering habits you can build.
**Code**
\`\`\`js
console.log("Value:", value);
\`\`\`

Example: Logging a variable helps confirm whether it has the expected value.
Practice notes: Avoid guessing. Debug by checking one assumption at a time.
12. Linting and Formatting
Definition: Linting checks code for style and potential errors, while formatting keeps code consistent.
Detailed explanation: Linting tools help catch common mistakes early, such as missing semicolons, unused variables, or poor patterns. Formatting tools keep indentation and spacing clean. Together they make code easier to read and review.
**Code**
\`\`\`js
const name = "Aman";
console.log(name);
\`\`\`

Example: A linter may warn if a variable is declared but never used.
Practice notes: Keep your code consistent from the beginning. Clean code is easier to debug and maintain.
13. Environment Setup
Definition: Environment setup means preparing the tools and folder structure needed to build and run a frontend project.
Detailed explanation: A good setup usually includes your editor, browser, package manager, build system, and project folders. Understanding the structure of assets, scripts, styles, and components helps you work faster. This becomes more important as projects grow.
**Code**
\`\`\`bash
project/
  src/
  public/
  package.json
\`\`\`

Example: The src folder may hold source code, while public may hold static files.
Practice notes: Learn one standard project structure well instead of many incomplete ones. Repetition builds confidence.
Module 5 Practice Plan
Break a landing page into reusable components.
Build a reusable button, card, and alert style.
Practice creating a simple route-based navigation layout.
Improve accessibility with labels, alt text, and semantic tags.
Optimize a page by compressing images and reducing clutter.
Debug a broken UI step by step using browser tools and logs.
Module 5 Revision Focus
First revise component thinking, reusable UI, accessibility, and performance because these are used in every frontend project. Then focus on routing, state management, testing, and debugging to prepare for real-world app development.`,
    quiz: [
      {
            "q": "Which statement best describes Module 5: Frontend Engineering?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 5: Frontend Engineering."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 5: Frontend Engineering) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
  {
    id: "web-m6",
    number: 6,
    title: "Module 6: Full Stack Integration and Projects",
    emoji: "\ud83d\ude80",
    summary: "Module 6: Full Stack Integration and Projects",
    content: `## Module 6: Full Stack Integration and Projects

This module connects frontend knowledge to backend systems so you can build complete web applications. It covers how browsers talk to servers, how data moves through APIs and databases, and how to turn your skills into portfolio-ready projects.
1. HTTP Basics
Definition: HTTP is the communication protocol used by browsers and servers to exchange data.
Detailed explanation: When you open a website, the browser sends an HTTP request to the server, and the server sends back a response. Requests can ask for pages, images, data, or actions like submitting forms. Understanding HTTP helps you understand how web apps really work behind the scenes.
**Code**
\`\`\`text
GET /users HTTP/1.1
Host: example.com
\`\`\`

Example: A browser requesting a webpage is sending an HTTP request.
Practice notes: Learn the basic request and response flow first. Then study common methods like GET, POST, PUT, PATCH, and DELETE.
2. REST APIs
Definition: A REST API is a way for frontend and backend systems to communicate using standard HTTP methods.
Detailed explanation: REST APIs usually expose endpoints for creating, reading, updating, and deleting data. They are a major part of modern web development because they allow frontend apps to work with server data. Good API design keeps operations predictable and organized.
**Code**
\`\`\`js
fetch("/api/products")
  .then(res => res.json())
  .then(data => console.log(data));
\`\`\`

Example: A frontend app can fetch a list of products from an API endpoint.
Practice notes: Practice mapping operations to HTTP methods. For example: GET for reading, POST for creating, DELETE for removing.
3. JSON Data Flow
Definition: JSON is the common format used to send data between frontend and backend systems.
Detailed explanation: Servers often respond with JSON because it is easy for both computers and JavaScript to read. Frontend apps parse JSON into objects, display it on the page, and sometimes send JSON back to the server. This data flow is central to API-based development.
**Code**
\`\`\`js
const user = {
  name: "Aman",
  age: 21
};

const body = JSON.stringify(user);
\`\`\`

Example: A form submission may send user data as JSON to an API.
Practice notes: Get comfortable converting between objects and JSON strings. This will help in API work and storage tasks.
4. Backend Overview
Definition: The backend is the server-side part of an application that handles logic, data, and requests.
Detailed explanation: The backend receives requests, applies business rules, talks to databases, and sends responses back to the frontend. It may also handle authentication, validation, and security. Even if you specialize in frontend, understanding backend flow makes you a better web developer.
**Code**
\`\`\`js
app.get("/hello", (req, res) => {
  res.send("Hello from server");
});
\`\`\`

Example: A server route can return a text response or JSON data.
Practice notes: Learn the difference between client-side and server-side responsibilities. This is important for full-stack understanding.
5. Databases and CRUD
Definition: A database stores data, and CRUD refers to Create, Read, Update, and Delete operations.
Detailed explanation: Most web apps need to save information such as users, products, posts, or orders. Databases make this possible. CRUD is the basic pattern used to manage stored data through forms, APIs, and admin panels.
**Code**
\`\`\`sql
SELECT * FROM users;
\`\`\`

Example: A “view profile” page reads user data from a database through the backend.
Practice notes: Practice thinking in CRUD terms when building features. Every form or table usually maps to one of these actions.
6. Authentication Basics
Definition: Authentication is the process of verifying who a user is.
Detailed explanation: Login systems usually check credentials and then create a session or token so the user remains signed in. Authentication is different from authorization, which decides what the user is allowed to do. These concepts are critical for almost every real web application.
**Code**
\`\`\`js
if (email === "test@example.com" && password === "1234") {
  console.log("Login success");
}
\`\`\`

Example: A login page verifies the email and password entered by the user.
Practice notes: Learn the difference between authentication and authorization clearly. They are often asked together in interviews.
7. Authorization Basics
Definition: Authorization is the process of deciding what an authenticated user can access.
Detailed explanation: After a user logs in, the system may allow access to certain pages or features based on their role or permissions. For example, an admin can manage users, while a normal user can only view data. Authorization is important for security and access control.
**Code**
\`\`\`js
if (user.role === "admin") {
  console.log("Access granted");
}
\`\`\`

Example: An admin dashboard is visible only to admin users.
Practice notes: Practice role-based access examples. Know how permissions differ from login.
8. Full Stack Flow
Definition: Full stack flow describes the complete path from browser input to backend processing and database storage.
Detailed explanation: A user submits a form in the browser, the frontend sends data to the server, the server validates it, the database stores it, and the response returns to the frontend. Understanding this complete chain is one of the most important steps in becoming a web developer. It helps you build better features and debug more effectively.
**Code**
\`\`\`js
// frontend -> API -> database -> response
\`\`\`

Example: A signup form sends user data to the backend, which stores it in the database and returns confirmation.
Practice notes: Trace one feature end to end, such as signup or login. This builds strong architecture understanding.
9. Project Structure
Definition: Project structure is how files and folders are organized in a web application.
Detailed explanation: A clean structure separates HTML, CSS, JavaScript, assets, components, routes, and API logic. Good structure makes projects easier to maintain, debug, and expand. It also helps team members find code quickly.
**Code**
\`\`\`text
src/
  components/
  pages/
  styles/
  utils/
\`\`\`

Example: A login page might live in a pages folder while a button component lives in components.
Practice notes: Keep the structure simple and consistent. Do not overcomplicate early projects.
10. Portfolio Projects
Definition: Portfolio projects are real or realistic projects that demonstrate your skills to employers.
Detailed explanation: A portfolio should show practical work, not just practice snippets. Strong projects include user interaction, responsive design, API integration, and clean UI. The goal is to show that you can build something useful from start to finish.
**Code**
\`\`\`xml
<div class="project-card">
  <h3>Task Manager</h3>
  <p>A simple app to manage daily tasks.</p>
</div>
\`\`\`

Example: A task manager, weather app, or course platform can be a strong portfolio project.
Practice notes: Choose projects that solve a real problem. Focus on quality over quantity.
11. Capstone Workflow
Definition: A capstone workflow is a step-by-step process for building a larger final project.
Detailed explanation: A good workflow includes planning, wireframing, component building, data modeling, API integration, testing, and deployment. Working in stages prevents overwhelm and improves code quality. This is how real products are developed in teams.
**Code**
\`\`\`text
Plan -> Design -> Build -> Test -> Deploy
\`\`\`

Example: A course website can be built module by module with progress tracking and quizzes.
Practice notes: Break one large idea into smaller milestones. Build and test each milestone before moving forward.
12. Interview Preparation
Definition: Interview preparation means reviewing concepts, coding problems, and project explanations before job interviews.
Detailed explanation: For web development interviews, you should be able to explain HTML, CSS, JavaScript, APIs, and project choices clearly. You should also practice problem-solving, debugging, and basic system thinking. Good preparation combines theory with actual implementation practice.
**Code**
\`\`\`text
Explain: What problem did I solve?
\`\`\`

Why did I choose this approach?
What would I improve next?
Example: You can describe how you built a login form, validated input, and stored session data.
Practice notes: Practice explaining every project in simple terms. Interviewers care about clarity as much as correctness.
13. Revision Roadmap
Definition: A revision roadmap is a structured plan for reviewing topics repeatedly.
Detailed explanation: Revision works best when it is divided into smaller cycles. First revise fundamentals, then build projects, then revisit advanced topics and interview questions. A structured roadmap helps you remember more and perform better in tests or interviews.
**Code**
\`\`\`text
\`\`\`

Week 1: HTML and CSS
Week 2: JavaScript
Week 3: APIs and Projects
Week 4: Revision and Mock Interview
Example: A weekly review plan keeps your preparation organized.
Practice notes: Use short revision sessions often instead of only long sessions. Repetition with practice is the best way to retain concepts.
Module 6 Practice Plan
Build a login and signup flow with frontend validation.
Create a simple REST-style mock API integration page.
Make a CRUD-style task manager.
Add authentication UI with role-based access behavior.
Prepare a capstone project plan from idea to deployment.
Write interview explanations for one project in your own words.
Module 6 Revision Focus
Focus first on HTTP, REST APIs, JSON flow, and CRUD because they are the backbone of full stack apps. Then revise authentication, project structure, and portfolio planning so you can confidently build and explain complete projects.`,
    quiz: [
      {
            "q": "Which statement best describes Module 6: Full Stack Integration and Projects?",
            "options": [
                  "A general skill",
                  "A specific programming concept covered in this module",
                  "Unrelated to programming",
                  "A hardware feature"
            ],
            "answer": 1,
            "explanation": "This module focuses on Module 6: Full Stack Integration and Projects."
      },
      {
            "q": "What is the recommended way to reinforce this module?",
            "options": [
                  "Skip the code samples",
                  "Read once and move on",
                  "Practice by writing and running the code examples",
                  "Only memorize keywords"
            ],
            "answer": 2,
            "explanation": "Hands-on practice cements the concepts."
      },
      {
            "q": "Why does clean structure matter in code?",
            "options": [
                  "It doesn't",
                  "It helps readability, debugging and interviews",
                  "Only for large projects",
                  "Only for teams"
            ],
            "answer": 1,
            "explanation": "Clean code helps everywhere, especially in interviews."
      }
],
    drill: [
      "Re-implement the main example from this module (Module 6: Full Stack Integration and Projects) without looking.",
      "Modify one example to change its behaviour and explain what changes.",
      "Write 3 short programs that use the module's core idea.",
      "Explain a concept from this module out loud in 60 seconds.",
      "Note the trickiest part of the module in your revision journal."
],
  },
];
