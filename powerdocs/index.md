# Introduction to PowerDocs

PowerDocs is a high-performance document authoring and PDF publication designed for enterprise workflows.

<product-hero image="/images/home_powerdocs.png" image-alt="PowerDocs" clip="/images/powerdocs/dictionaries.png" clip-alt="Language packs" />

## Key features

Explore the following guides to learn how to create, customize, and publish professional PDF documents with PowerDocs:

<feature-cards cols="4">

<feature-card title="PDF Document Plans" img="/images/document-plan.svg" description="Combine multiple Markdown files into publication-ready PDF documents with structured plans, dynamic variables, and revision history." readmore-url="build-plans.md"></feature-card>

<feature-card title="Drawings" img="/images/drawing.svg" description="Sketch small diagrams right inside your Markdown documents: add shapes, connect them with lines, and style them to match your document." readmore-url="drawings.md"></feature-card>

<feature-card title="Spelling and grammar analysis" img="/images/spell.svg" description="PowerDocs includes a built-in spell checker that helps you catch and correct spelling errors in your documents." readmore-url="language-packs.md"></feature-card>

<feature-card title="Document classification" img="/images/classification.svg" description="Categorize documents according to security tiers (C0 to C3) and automatically stamp compliance labels onto published PDFs." readmore-url="classification.md"></feature-card>

<feature-card title="Watermarks" img="/images/watermark.svg" description="Apply semi-transparent static or dynamic watermarks across exported PDF pages for draft tracking and confidentiality enforcement." readmore-url="watermark.md"></feature-card>

</feature-cards>

## Get PowerDocs

<downloadblock downloadcenter-url="https://dlc.coho-apps.dev/product/powerdocs" languages="FR;EN;IT;ES" license-url="/about/license">

<plateform type="windows" text="Windows Store">

The recommended way to download PowerDocs on Windows 10 (and later) is to use the Microsoft Store using the link below:

<a href="https://apps.microsoft.com/detail/9N7VH974ZKLD" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer"><i class="bi bi-windows me-1"></i>
Download from Windows Store</a>

</plateform>

<plateform type="linux" url="" text="Linux via APT">

We provide a Debian package for Linux, distributed through
the [PowerDocs APT repository](https://sebbouez.github.io/Powerdocs-APT/).  
You can install PowerDocs using the following commands:

```bash
# Download the public GPG key
curl -fsSL https://sebbouez.github.io/Powerdocs-APT/powerdocs.asc | sudo gpg --dearmor -o /etc/apt/keyrings/powerdocs.gpg

# Add the repository with the GPG key verification
echo "deb [signed-by=/etc/apt/keyrings/powerdocs.gpg] https://sebbouez.github.io/Powerdocs-APT/ stable main" | sudo tee /etc/apt/sources.list.d/powerdocs.list

sudo apt update && sudo apt install powerdocs
```

</plateform>

</downloadblock>
