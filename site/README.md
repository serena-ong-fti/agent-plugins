# Landing page

A single, dependency-free landing page for Agent Plugins for AWS.

- `index.html` contains all markup, CSS, and JavaScript inline — there is no build step.
- Preview it by opening `site/index.html` in a browser, or serve it locally:

```bash
python3 -m http.server --directory site 8000
```

When plugins are added or removed in `.claude-plugin/marketplace.json`, update the plugin cards,
filters, and stat counters in `index.html` to match.
