# Mazhar Ayaz Sayed — Portfolio

A responsive, static portfolio built with HTML, CSS, and JavaScript. It has no external Python or JavaScript package dependencies. The Python virtual environment is used only to run a local preview server.

## Run from VS Code on Windows

1. Open this folder in VS Code: `D:\Mazhar\PortFolio_website`.
2. Open **Terminal → New Terminal** and use PowerShell.
3. Create the environment once:

   ```powershell
   python -m venv .venv
   ```

4. Start the site with the environment's Python:

   ```powershell
   .\.venv\Scripts\python.exe -m http.server 4173 --bind 127.0.0.1
   ```

5. Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Stop the server with **Ctrl+C** in the terminal.

To activate the environment first, run `.\.venv\Scripts\Activate.ps1`, then `python -m http.server 4173 --bind 127.0.0.1`. No `pip install` step is required.

## Update portfolio content

- Edit `content.js` to add personal projects or update skills and experience.
- Add project artwork under `assets/` and reference its path from `content.js`.
- The downloadable résumé is `public/resume.pdf`.

## Publish to GitHub from the VS Code terminal

Create an empty GitHub repository named `portfolio-website`, then connect it and push the `main` branch:

```powershell
git branch -M main
git remote add origin https://github.com/<your-username>/portfolio-website.git
git push -u origin main
```

For future updates:

```powershell
git add .
git commit -m "Update portfolio"
git push
```
