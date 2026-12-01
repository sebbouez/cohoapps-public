---
iacontent: true
appliesTo:
  - Finko 26.10 and later
---

# Account Insight Panel

The **Account Insight Panel** is an interactive financial dashboard docked directly on the right-hand side of every bank account register in Finko.

It provides instant visual analytics, month-over-month comparisons, upcoming scheduled cash flow, spending breakdowns, and budget progress for the selected account.


## Selecting the Analysis Month

At the top of the insight panel, use the **Month** dropdown to select the reporting period.

By default, the current month is selected. The dropdown provides one-click access to the past 12 months as well as the upcoming month.

Whenever you change the selection, all metrics, progress bars, and breakdown charts recalculate immediately.


## Key Dashboard Sections

The Insight panel is divided into five dedicated analytical sections:

### Monthly Totals and Comparison Tiles

At the top of the panel, two interactive summary tiles compare your current activity to the previous month:

- **Expenses Tile**: Displays total debits for the month alongside the percentage and currency difference compared to the preceding month (e.g., `-12.5% (-€150.00)` in green if lower, or `+8.2% (+€90.00)` in red if higher).
- **Incomes Tile**: Displays total credits for the month and highlights variations vs. the previous month.

> [!TIP]
> **Drill-down feature**: Click on either the Expenses or Incomes tile to open a popup window showing the complete list of matching transactions for that month.


### Upcoming Cash Flow Tiles

These tiles calculate forecast projections for the remainder of the selected month by aggregating planned transactions, recurring operations, and scheduled transfers:

- **Upcoming Expenses**: Total anticipated debits through the end of the month and count of pending operations.
- **Upcoming Incomes**: Total anticipated credits expected before the month ends.

> [!TIP]
> Clicking on an upcoming cash flow tile opens a dialog listing all forecasted transactions.


### Expenses Breakdown by Category (Top 5)

This section highlights where your money goes during the month:

- **Proportional Values Bar**: A segmented, color-coded bar displaying the share of each category relative to total spending.
- **Top 5 Categories List**: Lists the 5 largest expenditure categories with exact currency amounts, color badges, and percentages. Remaining smaller categories are grouped under **Others**.
- **Interactive Filtering**: Clicking either a category link in the list or a segment on the proportional bar opens the filtered transactions dialog for that specific category.


### Incomes Breakdown by Third Party (Top 5)

Visualizes your income sources and payees for the month:

- **Proportional Values Bar**: Color-coded segments representing revenue streams (e.g., salary, refunds, client invoices).
- **Top 5 Payees List**: Lists the top 5 income contributors with their corresponding amounts and percentage share.
- **Interactive Filtering**: Clicking any third party in the list or on the bar displays the underlying transaction history for that beneficiary.


### Monthly Budgets Summary

Provides real-time tracking of budgets associated with the current account:

- **Global Account Budget Bar**: Shows overall budget consumption (spent amount vs. total allocated budget).
- **Alert Colors**:
  - **Green / Normal**: Under 80% consumed.
  - **Orange**: Warning state between 80% and 100% consumed.
  - **Red**: Budget exceeded (over 100%).
- **Individual Budget Cards**: Each budget assigned to the account displays its own mini progress bar, spent amount, total cap, and remaining allowance.
