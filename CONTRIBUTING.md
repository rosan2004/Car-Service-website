# Contributing

Thanks for your interest in improving Garage. Changes should be focused, easy to review, and consistent with this repository's plain HTML, CSS, and JavaScript structure.

## Fork and branch

1. Fork this repository on GitHub.
2. Clone your fork and enter the project directory:

   ```sh
   git clone https://github.com/<your-username>/Car-Service-website.git
   cd Car-Service-website
   ```

3. Create a descriptive branch for your change:

   ```sh
   git switch -c feature/short-description
   ```

## Make and verify your changes

- Keep changes limited to the intended feature or fix.
- Reuse the existing page-specific files and avoid adding dependencies unless needed.
- Check the affected page(s) in a browser. For local testing, run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000/`.
- Check the browser console and confirm that local links and assets work.

## Commit

Stage only the files related to your change and use a clear commit message:

```sh
git add <changed-files>
git commit -m "Describe the change"
```

## Push and open a pull request

Push your branch to your fork:

```sh
git push -u origin feature/short-description
```

Then open a pull request against the `main` branch of `rosan2004/Car-Service-website`. In the pull request description, explain what changed, why it is useful, and how you checked it. Include screenshots for visual changes when possible, and link any related issue.

Be respectful and constructive in reviews. A maintainer may request changes before merging.
