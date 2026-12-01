---
title: Introduction to Finko
order: 1
---
# Introduction to Finko

Finko is a free software to manage personal finances for Windows and Linux.  
This product was created with the nostalgia of Money 2003.

<product-hero image="/images/home_finko.png" image-alt="Finko" tone="green" clip="/images/finko/finko_split.png" clip-alt="Split an operation" />


## Key features

<feature-cards cols="4">

<feature-card title="Account statement export" img="/images/finko-statement.svg" description="Generate and export comprehensive, publication-ready PDF bank account statements for any month." readmore-url="export-account-statement.md"></feature-card>

<feature-card title="Account insight panel" img="/images/finko-insights.svg" description="Real-time visual monthly dashboard featuring income and expense comparisons, category breakdowns, and cash flow forecasts." readmore-url="account-insights.md"></feature-card>

<feature-card title="Budget management" img="/images/finko-budget.svg" description="Track monthly budgets at a glance with visual gauges and progress bars to monitor category spending thresholds."></feature-card>

<feature-card title="Investment management" img="/images/finko-investments.svg" description="Track investment portfolios, stock market holdings, asset allocation, and capital performance over time." readmore-url="export-investment-report.md"></feature-card>

</feature-cards>


## Get Finko 


<downloadblock downloadcenter-url="https://dlc.coho-apps.dev/product/finko" languages="FR;EN;IT;ES" license-url="/about/license">

<plateform type="windows" text="Windows Store">

The recommended way to download Finko on Windows 10 (and later) is to use the Microsoft Store using the link below:

<a href="https://apps.microsoft.com/detail/9NRHDWBCSJPC" class="btn btn-primary btn-lg" target="_blank" rel="noopener noreferrer"><i class="bi bi-windows me-1"></i>Download from Windows Store</a>

</plateform>

<plateform type="linux" url="" text="Linux via APT">

We provide a Debian package for Linux, distributed through
the [Finko APT repository](https://sebbouez.github.io/Finko-APT/).  
You can install Finko using the following commands:

```bash
# Download the public GPG key
curl -fsSL https://sebbouez.github.io/Finko-APT/finko.asc | sudo gpg --dearmor -o /etc/apt/keyrings/finko.gpg

# Add the repository with the GPG key verification
echo "deb [signed-by=/etc/apt/keyrings/finko.gpg] https://sebbouez.github.io/Finko-APT/ stable main" | sudo tee /etc/apt/sources.list.d/finko.list

sudo apt update && sudo apt install finko
```

</plateform>

</downloadblock>
