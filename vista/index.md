---
title: Introduction to Vista
order: 1
product: VISTA
---

# Introduction to Vista

Vista is a free software to build diagrams for Windows and Linux.  

<product-hero image="/images/home_vista.png" image-alt="Vista" tone="blue" clip="/images/home_clip_vista.png" clip-alt="Annotation properties" />


## Key features

<feature-cards cols="4">

<feature-card title="Macros and Scripts" img="/images/vista-macros.svg" description="Automate diagram creation, batch edit shapes, and run custom JavaScript scripts directly within the integrated editor." readmore-url="macros.md"></feature-card>

<feature-card title="Annotations" img="/images/vista-annotations.svg" description="Display contextual metadata, live metrics, status checks, and data gauges directly alongside shapes in your diagram." readmore-url="annotations.md"></feature-card>

<feature-card title="Spotlight" img="/images/vista-spotlight.svg" description="Identify critical paths and incoming or outgoing dependencies between connected shapes in large, complex architecture diagrams." readmore-url="spotlight.md"></feature-card>

<feature-card title="Markers" img="/images/vista-markers.svg" description="Tag shapes and call out numbered process steps, milestones, and sequences with colorful numbered markers." readmore-url="markers.md"></feature-card>

<feature-card title="Shape libraries" img="/images/vista-shape-libraries.svg" description="Browse, download and update community shape libraries from online repositories, and use them right away in the shapes panel." readmore-url="shape-libraries.md"></feature-card>

</feature-cards>


## Get Vista

<downloadblock downloadcenter-url="https://dlc.coho-apps.dev/product/vista" languages="FR;EN;IT;ES" license-url="/about/license">

<plateform type="windows" text="Windows Store">

The recommended way to download Vista on Windows 10 (and later) is to use the Microsoft Store using the link below:

<a href="https://apps.microsoft.com/detail/9nr6jml9nnnk" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer"><i class="bi bi-windows me-1"></i>Download from Windows Store</a>

</plateform>

<plateform type="linux" url="" text="Linux via APT">

We provide a Debian package for Linux, distributed through
the [Vista APT repository](https://sebbouez.github.io/Vista-APT/).  
You can install Vista using the following commands:

```bash
# Download the public GPG key
curl -fsSL https://sebbouez.github.io/Vista-APT/vista.asc | sudo gpg --dearmor -o /etc/apt/keyrings/vista.gpg

# Add the repository with the GPG key verification
echo "deb [signed-by=/etc/apt/keyrings/vista.gpg] https://sebbouez.github.io/Vista-APT/ stable main" | sudo tee /etc/apt/sources.list.d/vista.list

sudo apt update && sudo apt install vista
```

</plateform>

</downloadblock>




