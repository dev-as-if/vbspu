# VBSPU results demo

An independent static-site demo. It is not an official university website or result service.

## Run locally on Windows

Open PowerShell in this folder and start a local static web server:

```powershell
python -m http.server 8765
```

Then open <http://localhost:8765/>. The sample lookup is at <http://localhost:8765/result.html>.
Stop the server with `Ctrl+C`.

The demo lookup values are:

- Roll number: `27877211`
- DOB: `01/01/2000`
- CAPTCHA: enter the currently displayed code

## GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the repository root when changes are pushed to `main`.
After the first successful workflow run, the default site URL is
<https://dev-as-if.github.io/vbspu/>.

To add a custom domain later, first register a domain you control, then add it under the repository's
**Settings → Pages → Custom domain**. Configure the DNS records required by GitHub Pages for that
domain, wait for DNS to propagate, and enable HTTPS in the Pages settings.

## Privacy

GitHub Pages is public hosting. Every file in this repository, including `assets/sample-result.pdf`,
can be downloaded by anyone. The browser-only CAPTCHA and lookup are a demo, not access control.
Do not put real student records or private documents here.
