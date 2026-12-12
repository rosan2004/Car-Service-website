# Garage — Car Showroom & Service Website

🚗 A static automotive website for browsing featured vehicles, learning about car services, reading customer reviews, and finding contact information.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![HTML](https://img.shields.io/badge/HTML-5-orange.svg)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS](https://img.shields.io/badge/CSS-3-blue.svg)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-yellow.svg)](https://developer.mozilla.org/docs/Web/JavaScript)

## Overview

Garage is a front-end demonstration of a car showroom and service center. It brings a small vehicle catalog, service information, customer reviews, contact details, and a login-form mockup together in a set of linked web pages. The project is intended as a lightweight website example; it has no server-side application, persistent data, or connected authentication.

## Key features

- Browse an automotive-themed home page and navigate between the site's pages.
- Search the sample vehicle cards by name, filter by brand, and sort by listed price or speed.
- Read service descriptions and follow links to external service resources.
- Browse customer testimonials in a carousel with navigation dots and automatic rotation.
- View contact information and a contact form layout.
- View a login/sign-up form mockup.
- Responsive layouts and CSS animations on several pages.

## Technology

- HTML5 for page structure.
- CSS3 for styling, responsive layouts, and animation.
- Browser-native JavaScript for vehicle filtering/sorting, review-carousel controls, and scroll-reveal effects.
- Font Awesome 4.7.0 and Google Fonts (Poppins) loaded from external CDNs on pages that use them.

There are no application package dependencies. The site does not include a `package.json` or `requirements.txt`; neither is needed for this static project. Some images and fonts are also requested from third-party URLs, so those resources need an internet connection.

## Project structure

```text
.
├── images/          # Vehicle, service, and review images; also contains an audio file
├── home.html        # Landing page
├── vehicles.html    # Vehicle cards, search, brand filter, and sort controls
├── service.html     # Service information and external resource links
├── reviews.html     # Customer-review carousel
├── contact.html     # Contact details and form layout
├── login.html       # Login/sign-up form mockup
├── g.html           # Standalone salary-table HTML page
├── *.css            # Page stylesheets: home, vehicles, service, reviews, contact, login
├── vehicles.js      # Vehicle search, filtering, and sorting
├── reviews.js       # Review-carousel behavior
├── service.js       # Scroll-reveal behavior for service cards
├── README.md        # Project documentation
├── CONTRIBUTING.md  # Contribution workflow
├── LICENSE          # MIT license
└── .gitignore       # Common local and generated files to exclude from Git
```

## Prerequisites

- A modern web browser with JavaScript enabled.
- Optional: Python 3 (or another static HTTP server) to serve the pages locally.
- Internet access for externally hosted fonts, icons, and images.

No build tools or dependency installation are required.

## Installation

1. Fork the repository on GitHub, or clone it directly:

   ```sh
   git clone https://github.com/rosan2004/Car-Service-website.git
   cd Car-Service-website
   ```

2. No package installation is necessary.

3. Start a local static server from the repository root (optional, but recommended):

   ```sh
   python3 -m http.server 8000
   ```

4. Open [http://localhost:8000/home.html](http://localhost:8000/home.html) in your browser. Stop the server with `Ctrl+C`.

You can also open `home.html` directly in a browser, though serving the project over HTTP is more representative of deployment.

## Usage

Open `home.html` and use the navigation bar to visit the other pages. On the Vehicles page, type a vehicle name into the search field, choose a brand, or select a price/speed ordering. Use the arrow buttons or dots on the Reviews page to navigate between testimonials.

The vehicle controls are implemented in `vehicles.js`. For example, the page's built-in controls can be used as follows:

```text
Search: "Porsche"
Brand: Porsche
Sort: Price: Low → High
```

The login and contact forms are visual front-end examples only. They do not submit data to a backend, authenticate users, or save messages.

## Configuration and environment

There are no environment variables or configuration files. To change the sample content, edit the corresponding HTML page and its assets. External icon/font URLs are included in the HTML files.

## Screenshots and demo

> **Screenshot/demo placeholder:** Add screenshots of the Home, Vehicles, Services, and Reviews pages here, or link a live demo once one is deployed.

## API

There is no backend API. All site behavior runs in the browser, and service cards link to third-party websites.

## Testing

There is no automated test suite or configured CI workflow in this repository. For a basic manual check:

1. Start the local server using the command in [Installation](#installation).
2. Visit each HTML page and check navigation, layout, and images.
3. On `vehicles.html`, try search, brand filtering, and each sort option.
4. On `reviews.html`, test the arrows, dots, and automatic slide changes.
5. Check the browser console for loading errors.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) for the fork, branch, commit, and pull-request workflow.

## License

This project is distributed under the MIT License. See [LICENSE](LICENSE) for details.

## Author and contact

Created by [@rosan2004](https://github.com/rosan2004). For questions or suggestions, open an issue in this repository.
