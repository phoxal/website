# Phoxal website

[phoxal.com](https://phoxal.com/) introduces Phoxal’s vision for robots that adapt to changing environments and improve through experience, with outdoor litter collection as its first application.
Investors and strategic partners are the primary audience.
Developer workflows and downloads live on the [Studio product site](https://studio.phoxal.com/).

## Preview and hosting

From the repository root, run `python3 -m http.server 8000` and open [the local homepage](http://localhost:8000/).
Review desktop and mobile widths.
GitHub Pages serves the static files from `main` using the domain in [CNAME](CNAME).

## Visual identity

The [assets directory](assets/) owns the master Kinetic wordmark and application icon.
Preserve the wordmark's aspect ratio and the articulated X.
Keep the icon's graphite tile and transparent padding when generating app and favicon sizes.
Other repositories embed their own copies so they can render independently of this site.
The self-hosted Inter font ships with its [license](assets/inter-OFL.txt).
