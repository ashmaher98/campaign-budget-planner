# Campaign Budget Planner

Plan, track and reconcile marketing expenditure in one simple, private dashboard.

A lightweight, dependency-free tool for small marketing teams, community organisations and independent practitioners who need straightforward reporting without specialised software.

**Status:** Initial release (v0.1.0). Sample data is fictional; no claims about existing usage, downloads or contributors are made.

## Features

- Set an approved budget and campaign name.
- Record planned and actual spend against editable categories.
- Track remaining budget, unallocated funds, utilisation and variance.
- Visualise planned category allocations and export editable CSV records.

## Metric definitions

Remaining = approved budget − actual. Unallocated = approved budget − planned. Variance = planned − actual; a negative amount means overspend. Utilisation = actual ÷ approved budget × 100 (undefined if approved budget is zero).

## Quick start

1. Download or clone this repository.
2. Open `index.html` directly in a modern browser.
3. Explore the fictional example, then clear it and enter your own figures.
4. Export CSV for sharing or reporting.

No installation, backend, API key or external service is needed. Browser local storage retains edits where supported. CSV exports are local downloads. Currency selection changes the display, not the underlying quantities; it does not convert currencies.

## Development and tests

The interface uses plain HTML, CSS and JavaScript. The calculations are separated into `metrics.js` and tested with Node's built-in test runner:

```sh
node --test metrics.test.js
```

Use Node.js 18 or newer to run tests. The browser application itself does not require Node.js.

## Roadmap

- Accessible keyboard navigation improvements and screen reader testing
- CSV import with validation and mapping
- Multiple saved projects and shareable report exports
- Additional real-world examples and contribution guides

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Feedback from marketers, developers and community organisations is welcome.

## Licence

MIT — see [LICENSE](LICENSE).
