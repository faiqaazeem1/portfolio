# Faiqa Azeem - Career Portfolio Website

Course: Web Technologies, UMT, Lahore
Career pathway: Full-Stack Developer

This is my individual career portfolio website. It is one page with 12 modules, in the order given in the project brief.

## How to run (setup)

1. Unzip the folder.
2. Double-click `index.html`. It opens in the browser. Nothing has to be installed.
3. In VS Code you can also right-click `index.html` and choose Open with Live Server.

The website uses plain HTML, CSS and one JavaScript file. It has no libraries and no build step.

## Files and what each one does

| File or folder | What it is |
| --- | --- |
| `index.html` | The whole website. All 12 modules and the 5 project case studies are in this file. |
| `style.css` | All the colours, layout and design, grouped by module. |
| `script.js` | All the JavaScript, grouped by module (home story, timeline, project filters, video, contact form, menu and fade-in). |
| `404.html` | The page shown for a wrong address. |
| `assets/` | My photo, the logo, the background picture, project screenshots, two diagrams, the Hope Helpers screens and the four demo videos. |
| `documents/` | My resume, CV and cover letter (PDF). |

## Reading guide

If you want to read the code, go in this order:

1. `index.html` - read it from top to bottom. Each module starts with a comment such as "Module 6: Project Gallery".
2. `style.css` - the rules are grouped under a comment for each module.
3. `script.js` - the code is grouped under a comment for each module.

## Contact form

The form sends the message to my email. It says "sent" only when the service really accepts it.
1. Open the site with VS Code Live Server (right-click index.html, Open with Live Server) or from the GitHub Pages link. A double-click (file://) often blocks the service.
2. The form already uses my Web3Forms key, so no activation is needed.
3. If FormSubmit still does not work, get a free access key at web3forms.com (enter my email, the key arrives by mail) and paste it into `const FORM_ACCESS_KEY = "";` in the Contact part of `script.js`. This works even from a double-click.
4. If a message is not sent, press F12, open Console. The reason is written there.

## Publishing

1. Create a GitHub repository and upload these files.
2. Go to Settings, then Pages, and choose Deploy from branch (main).
3. Open the Pages link and test the whole website there.

## Credits

- Fonts: Bricolage Grotesque and IBM Plex (Google Fonts, Open Font License).
- Photo, text, screenshots and videos: my own.
