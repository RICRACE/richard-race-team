# Richard Race Team

A static virtual motorsport website. It needs no installation or build step.

## Step 03 — interactive crew photo list

- The original red-and-black logo lives at `assets/images/branding/richard-race-team-logo.png` and is used in the header, the full home banner and the footer.
- The CAR navigation button opens the garage and shows the Nissan GT-R NISMO GT3. Press CAR again to hide it. The garage's own CAR control also opens and closes the same car.
- The TEAM section now has a clickable list: Joan, Mama, Opa, Papa, Richard, Tim and Uros, using their original crew image files.
- Team Gala and Team Winter have their own photo entries. Select an entry to display its photo; select it again to hide the photo. Modern browsers close the previous entry automatically when another is opened.
- The logo, garage CAR toggle, championship and results sections are preserved.

## How to update GitHub

1. Extract this ZIP into a new local folder. Open `index.html` for a local preview.
2. Go to [RICRACE/richard-race-team](https://github.com/RICRACE/richard-race-team) and sign in.
3. From the repository root, choose **Add file → Upload files**. Drag the extracted `index.html`, `README.md`, `css`, `js`, and `assets` folders/files (not the ZIP or the enclosing folder). Preserve their paths; overwrite same-name files.
4. Commit to main (or merge a pull request if main is protected). Suggested message: "Step 03: add clickable crew photos".
5. Wait for GitHub Pages to finish the deployment, then visit https://ricrace.github.io/richard-race-team/ and refresh.
6. Test: TEAM → select a crew name → photo appears → select the name again → photo disappears. Check the two team photos, the top and bottom logos, and the CAR show/hide control.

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

Do not upload the garage reference documents or the private-team folder from the original ZIP. They are unchanged in the original attachment and in the separate reference package from the previous step. GitHub's browser upload does not automatically delete old files or apply the local gitignore, so check that no private material is in the public repository. The remaining car photos are staged for future steps. Confirm that all images and displayed names are approved for publication.
