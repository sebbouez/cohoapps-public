---
iacontent: true
appliesTo:
  - Finko 26.10 and later
---

# Export Investment Report

Finko provides dedicated reporting tools for investment portfolios, life insurance contracts, and brokerage accounts. The **Investment Report** feature generates a comprehensive PDF summary detailing portfolio valuation, asset allocation, and capital gains or losses over time.


## Opening the Investment Report Dialog

To generate an investment report:

1. In the navigation sidebar on the left, click on the desired **Investment** portfolio.
2. In the top menu bar, select **File** > **Investment report...**.
3. The **Investment Report** window opens with a real-time preview of the generated document.

## Setting the Report Timeframe

At the top of the dialog, select a timeframe from the **Period** dropdown:

| Preset Period | Description |
|---|---|
| **Last 3 months** | Analyzes performance and valuation over the last 3 months. |
| **Last 6 months** | Analyzes performance and valuation over the last 6 months. |
| **Last 12 months** | Default view; analyzes performance over the past year. |
| **All history** | Compiles valuations from the inception of the portfolio up to today. |

Whenever a new timeframe is selected, the preview updates dynamically.


## Investment Report Content

The generated PDF report provides an in-depth breakdown of your portfolio status:

### Document Header

- **Portfolio Label**: Name of the investment or portfolio.
- **Reporting Period**: Date range analyzed (`Start Date → End Date`).
- **Latest Situation Date**: Date of the most recently recorded market valuation.
- **Edition Date**: Document creation timestamp.

### Portfolio Valuation & Performance Summary Box

A consolidated performance banner at the top of the report highlights:

- **Initial Valuation**: Portfolio value at the start of the chosen period.
- **Current Valuation**: Total aggregate portfolio valuation at the end of the period.
- **Variation (€ / currency)**: Net gain or loss in currency, color-coded in green (positive) or red (negative).
- **Variation (%)**: Rate of return over the period.
- **Asset Count**: Total number of underlying assets or funds held in the portfolio.

### Asset Allocation Table

Every asset in the portfolio is listed with detailed metrics:

| Column | Description |
|---|---|
| **Asset** | Name/label of the security, fund, ETF, or stock. |
| **ISIN / Market Name** | Official ISIN code and ticker or market description. |
| **Initial Value** | Valuation of the asset at the beginning of the period. |
| **Current Value** | Latest recorded valuation for the asset. |
| **Variation (€)** | Currency amount gained or lost. |
| **Variation (%)** | Percentage change over the period. |
| **Weight** | Percentage of the portfolio value represented by this asset, accompanied by a visual distribution bar. |

A bottom **Total** row provides aggregate figures across all assets, ensuring full 100% allocation reconciliation.

## Exporting to PDF

To export your investment report:

1. Click the **Export as PDF...** button in the dialog toolbar.
2. Select a target directory and confirm the suggested filename (e.g., `Rapport_PEA_2026_03_15.pdf`).
3. Click **Save** to generate the final PDF file.
