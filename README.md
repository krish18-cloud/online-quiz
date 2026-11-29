# Online Quiz Application

An interactive multiple-choice quiz web application built with HTML, CSS, and JavaScript, and hosted as a static website on Amazon S3.

## Live Demo
- **Live Website:** http://onelinequiz-app-krish-2026.s3-website-ap-southeast-2.amazonaws.com

## Objective
Create an interactive multiple-choice quiz for students to test their knowledge across different categories and difficulty levels.

## Technologies & AWS Services Used
- **Frontend:** HTML5, CSS3, JavaScript (DOM manipulation, arrays, objects, event handling)
- **Version Control:** Git & GitHub
- **Cloud Hosting:** Amazon S3 (Static Website Hosting)

## Main Features
- Custom quiz setup (student name, category, and difficulty selection)
- Multiple-choice questions with Next and Previous navigation
- Instant correct/incorrect feedback and score calculation
- Restart button to retake the quiz

## How to Run Locally
1. Clone or download this repository.
2. Open the project folder and double-click `index.html` to launch it in any web browser.

## Deployment Instructions (Amazon S3)
1. Created a dedicated S3 bucket (`onelinequiz-app-krish-2026`) and disabled "Block all public access".
2. Uploaded `index.html`, `style.css`, and `script.js` to the bucket root.
3. Enabled **Static website hosting** with `index.html` as the index document.
4. Applied a bucket policy granting public `s3:GetObject` read access.

## Future Improvements
- Add a leaderboard backed by AWS EC2 and Amazon RDS.
- Support fetching dynamic quiz questions from an external trivia API.
-