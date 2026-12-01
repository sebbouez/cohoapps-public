---
iacontent: true
appliesTo:
  - Finko 26.10 and later
---

# Split Account Operation

When making purchases that cover multiple categories (for example, a single receipt at a department store containing both groceries and clothing), Finko allows you to **split** the single transaction into multiple distinct sub-operations.

This ensures accurate budget tracking and categorized expenditure reporting without altering your actual bank balance.

![finko_split.png](/images/finko/finko_split.png)

## When to Use Split Operations

- **Department store / Supermarket receipts**: Splitting food items, household goods, and clothing.
- **Combined travel / expense receipts**: Splitting transport fares, meals, and accommodations.
- **Group payments**: Recording repayments received on behalf of multiple individuals or projects.

## How to Split an Operation

1. Open the target bank account from the left navigation panel.
2. In the transaction ledger, click on the operation you wish to split to select it.
3. In the toolbar above the operations grid, click the **Split** button (icon with diverging arrows).
4. The **Split operation** dialog appears.


## Configuring Sub-Operations

The **Split operation** dialog presents the original transaction at the top and allows you to define individual sub-operations:

### Original Transaction Header
Displays the original transaction date, description, and total amount to be divided.

### Sub-Operations Table

By default, the dialog pre-populates two split rows with information from the original transaction. For each sub-operation line, configure:

| Field | Description |
|---|---|
| **Description** | Specific label for this part of the expense (e.g., *Groceries* or *Office Supplies*). |
| **Category** | Assign a specific category to accurately reflect the spending. |
| **Third Party** | Select or adjust the merchant or beneficiary. |
| **Amount** | Enter the portion amount for this specific item. |
| **Delete button (Trash icon)** | Removes the corresponding sub-operation line. |

### Adding Lines
Click the **Add** button below the list to insert additional sub-operation lines as needed.

## Balance Reconciliation and Validation

To preserve ledger integrity, Finko enforces strict balance reconciliation rules before saving:

- **Total Matching**: The sum of all sub-operation amounts must equal the original transaction total.
- **Live Reconciliation Indicator**: 
  - If the sum matches the original transaction amount, the total is displayed in **Green**, and the **OK** button is enabled.
  - If there is a difference between the sum and the original amount, the total is highlighted in **Red**, and the **OK** button remains disabled.
- **Minimum Requirements**: There must be at least two valid sub-operations with non-empty descriptions and non-zero amounts.


## Finalizing the Split

1. Verify that the sum matches the original amount and that all categories are assigned correctly.
2. Click **OK**.
3. Finko will delete the original single transaction and replace it in your account register with the newly created sub-operations, all sharing the original transaction date.
