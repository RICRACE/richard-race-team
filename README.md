# Richard Race Team

A static virtual motorsport website. It needs no installation or build step.

## Step 04 — full GT3 garage

- The original red-and-black logo lives at `assets/images/branding/richard-race-team-logo.png` and is used in the header, the full home banner and the footer.
- The CAR navigation button opens the garage and shows all five GT3 cars in the order of the supplied garage document. Press CAR again to hide the list. The garage's own CAR control does the same.
- Porsche 911 GT3 R — Uros
- Ferrari 296 GT3 Evo — Joan
- Nissan GT-R NISMO GT3 — Papa
- Mercedes-AMG GT3 — Tim
- Aston Martin Vantage GT3 — Richard
- Each car shows its photo, assigned driver, class, engine, horsepower, top speed and weight. Select **More technical specifications** for the remaining parameters from the supplied garage document. The values are as provided, not independently verified; actual race specifications depend on BoP and setup.
- The five repository car images match the supplied Word document; the original repository has higher-resolution copies of three of the photos.
- The TEAM section has a clickable list: Joan, Mama, Opa, Papa, Richard, Tim and Uros, using their original crew image files.
- Team Gala and Team Winter have their own photo entries. Select an entry to display its photo; select it again to hide the photo. Modern browsers close the previous entry automatically when another is opened.
- The logo, garage CAR toggle, championship and results sections are preserved.

## How to update GitHub

1. Extract this ZIP into a new local folder. Open `index.html` for a local preview.
2. Go to [RICRACE/richard-race-team](https://github.com/RICRACE/richard-race-team) and sign in.
3. From the repository root, choose **Add file → Upload files**. Drag the extracted `index.html`, `README.md`, `css`, `js`, and `assets` folders/files (not the ZIP or the enclosing folder). Preserve their paths; overwrite same-name files.
4. Commit to main (or merge a pull request if main is protected). Suggested message: "Step 04: add five GT3 cars and drivers".
5. Wait for GitHub Pages to finish the deployment, then visit https://ricrace.github.io/richard-race-team/ and refresh.
6. Test: CAR → five cars appear with their correct driver names. Open and close the additional specifications on each car, then press CAR again to hide the garage. The TEAM photo controls and top and bottom logos should still work.

The root-level duplicate `rrt logo.png` is no longer used. If it exists in the online repository, you can remove the duplicate after verifying the new branding image works.

## Folder structure

```
index.html
README.md
css/style.css
js/main.js
assets/images/branding/richard-race-team-logo.png
assets/images/cars/
assets/images/crew/
```

Do not upload the garage reference documents or the private-team folder from the original ZIP. They are unchanged in the original attachment and in the separate reference package from the previous step. GitHub's browser upload does not automatically delete old files or apply the local gitignore, so check that no private material is in the public repository. Confirm that all images and displayed names are approved for publication.
