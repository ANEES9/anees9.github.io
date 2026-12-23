# Portfolio website: Muhammed Anees

Plain HTML, CSS and JavaScript. No build step and no paid services.

## Files

- `index.html`: all the text and sections
- `style.css`: colours, fonts and layout
- `script.js`: menu, skills list, hero drawing and contact form
- `fonts/`: two free fonts used by the site

Keep them in one folder with the same names.

## Run it on your computer

Double-click `index.html`. In VS Code, you can also install the Live Server
extension, right-click `index.html` and choose "Open with Live Server".

## Edit the content

- Text: change it in `index.html`. Each section has a comment above it.
- Skills: change the list at the top of `script.js`.
- Colours: change the values under "Colours" in `style.css`.

## Add a profile photo

1. Create a folder called `images` and save a square photo as `images/profile.jpg`.
2. In `index.html`, find "To add a photo".
3. Remove the comment marks around the `<img>` line.

## Put it online with GitHub Pages

1. On GitHub, create a public repository named `anees9.github.io`.
2. Choose "Add file", then "Upload files". Upload everything in this folder,
   including `fonts`.
3. Open Settings, then Pages. Choose the `main` branch and save.
4. After a few minutes, open https://anees9.github.io

## Or use Netlify

1. Sign in at https://app.netlify.com/drop
2. Drag this folder onto the page. Netlify gives you a link.

## Make the contact form send messages by itself

The form opens the visitor's email app. To receive messages directly:

1. Create a free form at https://formspree.io and copy its address.
2. In `script.js`, replace the `location.href = ...` line with:

```js
fetch('https://formspree.io/f/YOUR_ID', {
  method: 'POST',
  headers: { Accept: 'application/json' },
  body: new FormData(form)
}).then(res => {
  formStatus.textContent = res.ok ? 'Message sent.' : `Not sent. Please write to ${myEmail}.`
}).catch(() => {
  formStatus.textContent = `Not sent. Please write to ${myEmail}.`
})
```

3. Remove the `formStatus.textContent` line below it. Change the button text and
   the note under the form in `index.html`.
