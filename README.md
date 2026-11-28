# hmax SOC Lab

Browser-based SOC training lab hosted by Harrison Smith.

**Live site:** https://lab.hmax.space/

This repository starts with a snapshot of the working site. It is based on [Axis SOC Lab](https://github.com/axissecuritylabs/axis-security-soc-lab), created by Axis Security Solutions. The original simulator, scenarios, and interface come from that project. This is an independently hosted deployment and a starting point for my own teaching and interface improvements.

## What students can practice

- Review simulated security alerts and supporting logs.
- Investigate accounts, endpoints, and network activity.
- Record evidence and make triage decisions.
- Explore incident response, threat hunting, and detection engineering exercises.

All activity shown in the simulator is training data. This is not a live production SIEM.

## Current baseline

The initial import is recorded in [docs/BASELINE.md](docs/BASELINE.md). The customized interface now includes larger, clearer text; an optional beginner section within the full queue; a compact alert-facts view with expandable evidence; a short orientation; and hmax branding with original credits in About.

Case-data fixes prevent enrichment and notes from carrying over between alerts, constrain parsed fields to explicit log keys, and align the first sign-in case with its Finance Director profile. The original scenario IDs and browser storage keys are retained. See [docs/CHANGES.md](docs/CHANGES.md) for validation and scope.

## Run locally

No build step is required. From the repository directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser. The production site serves these static files with Nginx.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | App layout, original base styles, and social metadata |
| `assets/simulator.js` | Upstream simulator logic and scenario data, with targeted fixes |
| `assets/hmax-lab.css` | Readability and layout changes |
| `assets/hmax-lab.js` | Alert-facts presentation, case profile context, and keyboard navigation |
| `tests/` | Regression checks for case isolation and parsing |
| `favicon.svg` | Browser tab icon |
| `og-soc-training-v1.jpg` | Social sharing preview |
| `docs/upstream-README.md` | Original project documentation |
| `docs/BASELINE.md` | Source revision and initial import checksums |
| `LICENSE` | Original CC0 1.0 license |

## Checks

Requires Node.js; no npm installation is needed:

```sh
node --check assets/simulator.js
node --check assets/hmax-lab.js
node --test tests/case-isolation.test.cjs
```

## Attribution and license

Original project: [Axis SOC Lab by Axis Security Solutions](https://github.com/axissecuritylabs/axis-security-soc-lab).

The original CC0 1.0 license is retained without modification. See [LICENSE](LICENSE) and the [original documentation](docs/upstream-README.md).

The initial snapshot includes only public website files. Host configuration, credentials, security service configuration, and server logs are not included.
