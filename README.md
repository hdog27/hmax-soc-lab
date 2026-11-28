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

The initial import preserves the deployed interface and existing scenarios. Deployment changes already included are the page title, sharing metadata, favicon, and social preview image. The readability, branding, optional beginner section, and evidence consistency improvements are planned work, not completed features.

## Run locally

No build step is required. From the repository directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser. The production site serves these static files with Nginx.

## Files

| Path | Purpose |
| --- | --- |
| `index.html` | Simulator application, styles, scripts, and scenario data |
| `favicon.svg` | Browser tab icon |
| `og-soc-training-v1.jpg` | Social sharing preview |
| `docs/upstream-README.md` | Original project documentation |
| `docs/BASELINE.md` | Source revision and initial import checksums |
| `LICENSE` | Original CC0 1.0 license |

## Attribution and license

Original project: [Axis SOC Lab by Axis Security Solutions](https://github.com/axissecuritylabs/axis-security-soc-lab).

The original CC0 1.0 license is retained without modification. See [LICENSE](LICENSE) and the [original documentation](docs/upstream-README.md).

The initial snapshot includes only public website files. Host configuration, credentials, security service configuration, and server logs are not included.
