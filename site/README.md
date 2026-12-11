# Landing page (demo)

A simple, responsive static landing page advertising the Agent Plugins for AWS, with a
features grid, a (made-up) pricing section, and a contact form.

Plain HTML, CSS, and a little JavaScript — no build step and no dependencies.

## Preview locally

Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server --directory site 8000
```

Then visit <http://localhost:8000>.

> The contact form only validates input client-side and shows a confirmation message; it does
> not send data anywhere.
