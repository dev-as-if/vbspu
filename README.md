# VBSPU results demo

An independent, static demonstration of a university-style result lookup. VBSPU website or result service, and its displayed record is an official academic record.
The lookup and CAPTCHA run entirely in the browser and are not security controls.

## Run locally on Windows

Open PowerShell and run:

```powershell
Set-Location "C:\Users\safet\OneDrive\Desktop\VBSPU2"
python -m http.server 8765
```

Then open <http://localhost:8765/> and click a semester. To open the supported lookup
directly, use <http://localhost:8765/result.html?SemesterType=Even&Session=2025-26>.
Stop the server with `Ctrl+C`.

## GitHub Pages

The `Deploy to GitHub Pages` workflow publishes the repository root when changes are pushed to `main`.
After the first successful workflow run, the default site URL is