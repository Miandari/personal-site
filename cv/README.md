# CV

`cv.tex` is the content and `cvtalk.sty` is the template. The site serves the PDF from
`public/documents/Mostafa_Miandari_Hossein_CV.pdf`.

To update the CV, edit `cv.tex`, then build it from the root of the repository:

```sh
brew install tectonic   # once
npm run cv
```

This replaces the PDF on the site. Look at it, then commit both files.

To use Overleaf instead, upload this folder, set the compiler to XeLaTeX, and save the PDF to the
path above.

The fonts (IBM Plex Sans, Newsreader) and the Lucide icons have their licenses next to them.
