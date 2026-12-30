# Daniel Kiprop Keney — Memorial Website
A responsive, frontend-only memorial website made with HTML, CSS and JavaScript.
## Preview on Windows 11
1. Download and extract `daniel_kiprop_keney_memorial.zip`.
2. Open the extracted folder.
3. Double-click `index.html` to open the website in your browser.
You can also open the folder in Visual Studio Code and use the Live Server extension.
## Personalise the website
- Open `index.html` to edit the tribute text and headings.
- Replace the gallery placeholders with family photographs. Create an `images` folder, copy your photos into it, then replace a placeholder `<div class="photo-placeholder">...</div>` with an image, for example:
```html
<div class="photo-placeholder">
  <img src="images/dad-portrait.jpg" alt="Daniel Kiprop Keney" />
</div>
```
Add this CSS rule in `style.css` so photos fit the gallery:
```css
.photo-placeholder img { width: 100%; height: 100%; object-fit: cover; }
```
- If you want to add his birth/death dates, personal history, favourite sayings, or a family-written biography, edit the relevant text in `index.html`. Those details have intentionally not been invented.
## Important note about messages
The tribute form is a frontend demonstration. It prepares and displays a message in the visitor's browser; it does not send or store messages on a server. A backend and database would be needed for a shared guestbook.
