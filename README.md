# Phoxal website

[phoxal.com](https://phoxal.com/) introduces Phoxal’s vision for robots that learn throughout their lives.
The five interactive slides explore that vision, followed by our research and publication plans.
The page uses HTML, CSS and JavaScript with no build step or external runtime dependencies.

## Preview and hosting

From the repository root, run `python3 -m http.server 8000` and open [the local homepage](http://localhost:8000/).
Review desktop and mobile widths.
Check the chapter buttons, arrow keys, pause control, reduced motion preference and [Research link](http://localhost:8000/#research).
GitHub Pages serves the static files from `main` using the domain in [CNAME](CNAME).

## Visual identity

The [assets directory](assets/) owns the master Kinetic wordmark and application icon.
Preserve the wordmark's aspect ratio and the articulated X.
Keep the icon's graphite tile and transparent padding when generating app and favicon sizes.
Other repositories embed their own copies so they can render independently of this site.
The self-hosted Inter font ships with its [license](assets/inter-OFL.txt).
