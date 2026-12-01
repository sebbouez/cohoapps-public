---
iacontent: false
appliesTo:
  - Vista for Linux
  - Vista for Windows
---

# PDF export quality is sometimes insufficient with alignment problems

## Symptoms

When you export your diagram to PDF format, you may notice alignment problems between text and geometric shapes.

### Example of incorrect alignment in PDF

![](/images/vista/pdf_quality_loss.png)

### Example of correct alignment in SVG

![](/images/vista/svg_export.png)

## Causes

Vista currently uses a PDF export utility that can cause alignment problems, especially between text and geometric
shapes.

## Solutions

SVG export is often more faithful than PDF export when opened in a web browser.  
You can therefore export your diagram to SVG format then use your browser's **convert to PDF** feature to obtain a more
faithful result.

