# Frostforge

Open index.html to try the level 80 Wrath PvE planner. The initial snapshot uses public equipment and profile fields from [Search on Icecrown](https://armory.warmane.com/character/Search/Icecrown/profile). No account login is needed.

## Import

Paste a Warmane profile URL or enter a character and realm. Open the profile, view its page source (Ctrl+U in Edge), copy all, and paste into the import panel. The parser reads text locally and never inserts imported markup. Warmane markup changes, missing stats, or a challenge page can prevent import.

The displayed stats reflect the equipped profile. The two builds can share gear. Guides use the dominant talent tree and selected role, without evaluating individual talent ranks or computing caps. Gem and wrist enchant totals assume empty slots. Item names are bundled for the example gear only. Other items link by ID. Gem and enchant IDs are Warmane effect IDs.

## Hosting

Push this project to the default branch of a GitLab repository with Pages and a CI runner enabled. The Pages job publishes only the four static site files. Keep the existing GitHub origin separate.

For automatic lookup, deploy worker.js separately as a Cloudflare module worker and set proxy in app.js to its HTTPS origin without a trailing slash. The worker is public. Configure request limits before opening it to public traffic. Warmane may throttle or block requests. The manual importer remains available.

## Tests

Serve this directory locally and open test.html in a browser. The test exercises the sample, talent switches, class guides, bonus calculations and invalid input.
