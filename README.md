# 🚆 RRB AutoFill Assistant

A Chrome Extension built using **Manifest v3** that automates repetitive
login form interactions on the RRB examination portal.

------------------------------------------------------------------------

## 📌 Project Overview

RRB Exam Portal Assistant simplifies the process of logging into the RRB
portal by:

-   Providing a clean Popup UI for user input
-   Securely storing user details using `chrome.storage.sync`
-   Automatically filling Registration Number
-   Automatically selecting Date of Birth (Day / Month / Year)
-   Opening the RRB login page with a single click

Captcha entry remains manual to respect portal security mechanisms.

------------------------------------------------------------------------

## 🔧 Features

-   Popup-based user interface
-   Persistent data storage using Chrome Storage API
-   Dynamic DOM manipulation for dropdown handling
-   Async logic for waiting on page load
-   One-click RRB portal access

------------------------------------------------------------------------

## 🛠 Tech Stack

-   JavaScript (ES6+)
-   Chrome Extension (Manifest v3)
-   Chrome Storage API
-   DOM Manipulation

------------------------------------------------------------------------

## ⚙ Installation

1.  Extract the ZIP file\
2.  Open Chrome and navigate to: `chrome://extensions/`\
3.  Enable **Developer Mode**\
4.  Click **Load Unpacked**\
5.  Select the extracted folder

------------------------------------------------------------------------

## ⚠ Disclaimer

This extension does **NOT** bypass captcha or authentication
mechanisms.\
It is intended purely for automating repetitive manual form entry for
productivity purposes.

------------------------------------------------------------------------

## 💼 Author

Developed as a practical productivity tool and portfolio project
demonstrating Chrome Extension development and client-side automation.
