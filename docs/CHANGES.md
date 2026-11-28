# Interface update: November 28, 2026

## Student experience

- Keep the complete 76-case queue and its filters. A collapsed beginner section suggests three cases without requiring a tutorial or limiting case selection.
- Replace the large initial orientation with a brief quick start. Preserve the original framework and examples in an expandable reference.
- Show account/device facts and the correlated timeline when opening an alert. Keep raw events, parsed fields, full profiles, and attack-stage reference available in expandable sections.
- Increase interface text size and contrast, reduce display-font styling and decorative animation, and retain monospace text for logs and commands.
- Use hmax SOC Lab branding and a simulated-environment label. Preserve original Axis attribution and license in About & credits.
- Replace the fabricated rotating incident ticker with a quiet status message. Direct the visible issue-reporting control to this repository, rather than the upstream feedback form.

## Targeted correctness fixes

- Clear enrichment fields, notes, and suspicious-field flags before opening a different case; restore only that case's saved data.
- Match parsed-field keys on a single line. Do not display an account string as a location or confuse MFA status with a separate event status.
- Give the first sign-in case a Finance Director profile consistent with its raw event. Explain that a 22-day interval allows travel; it is not proof of impossible travel. Correct its authentication viewer, coaching, network description, and prior-login edge.
- Initialize the portfolio filter so returning users with completed cases can load the application.
- Prevent the words "infrastructure team" from accidentally selecting an IR escalation panel.

The original simulation and its other scenarios remain upstream teaching content. This pass is not a full factual review of every scenario or generated investigation panel.

## Source organization

The original inline application script now lives in `assets/simulator.js`. The custom stylesheet and small presentation helper are separate files. There is no build step or new runtime service. Keep all assets alongside `index.html` when deploying.

Original scenario IDs and `soc2_` local-storage keys are retained. This update does not intentionally reset browser progress.

## Validation

- JavaScript syntax checks for both application scripts.
- Four Node regression tests: field/note isolation, restoration of saved values, parsed-field boundaries, and investigation-panel classification.
- Browser preview: onboarding enters the full queue; filters work; beginner cases open normally; raw evidence and profiles expand; a simulated case can be claimed, investigated, decided, and reopened after a reload with its saved notes; Quick start and About render.

The source snapshot and checksums for the initial import remain in `BASELINE.md`.
