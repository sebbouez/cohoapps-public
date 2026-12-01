---
title: Using Document Classification
appliesTo:
  - PowerDocs 26.9 and later
---

# Document Classification in Enterprise Environments

**Document Classification** is a foundational information governance practice in corporate and enterprise environments.
It involves categorizing documents according to their sensitivity level, business value, and potential impact on the
organization if disclosed without authorization.

PowerDocs provides native document classification tools, enabling enterprise teams to standardize document handling,
ensure compliance, and automatically stamp security labels onto exported PDF files.


## Why Enterprise Document Classification Matters

Modern organizations handle vast amounts of sensitive technical data, financial reports, employee records, and
intellectual property. Implementing document classification serves several critical functions:

### Data Security & Risk Mitigation

- **Prevents Unauthorized Sharing**: Clear classification tags inform employees and contractors how a document should be
  handled, stored, or distributed.
- **Protects Intellectual Property**: Prevents accidental leakage of trade secrets, architectural designs, and
  proprietary source code.
- **Access Control Enforcement**: Assists automated systems (such as Data Loss Prevention / DLP tools) in identifying
  restricted content leaving corporate boundaries.

### Regulatory Compliance & Auditing

Enterprise compliance frameworks require clear information security policies:

- **ISO/IEC 27001**: Mandates information classification guidelines (Control A.8.2) to ensure asset protection
  proportional to its sensitivity.
- **GDPR & HIPAA**: Requires strict protection and labeling of Personally Identifiable Information (PII) and Protected
  Health Information (PHI).
- **SOC 2 & NIST**: Requires enterprise data governance policies to define confidentiality tiers for internal and
  customer documents.

### Visual Awareness & Operational Clarity

- Immediately informs readers of document confidentiality requirements directly in PDF headers, footers, cover pages,
  and watermarks.
- Eliminates ambiguity regarding whether a draft, specification, or report can be shared externally.


## PowerDocs Classification Tiers

PowerDocs defines five standard classification levels tailored for enterprise document workflows:

| Classification Code     | Level               | Description & Handling Instructions                                       | Typical Use Cases                                                      |
|:------------------------|:--------------------|:--------------------------------------------------------------------------|:-----------------------------------------------------------------------|
| **None / Unclassified** | Unclassified        | Default state; no explicit restriction applied.                           | General notes, template drafts, scratchpads.                           |
| **C0**                  | Public              | Information cleared for unrestricted public distribution.                 | Marketing material, public API docs, press releases.                   |
| **C1**                  | Internal            | Content restricted to company employees and authorized partners.          | Standard operating procedures, internal guides, team wikis.            |
| **C2**                  | Confidential        | Sensitive business or technical data restricted to specific roles/teams.  | Financial forecasts, system architecture, HR policies.                 |
| **C3**                  | Secret / Restricted | Top-tier confidential information with strictly enforced access controls. | Executive strategy, legal contracts, pending patents, security audits. |


## Setting Document Classification in PowerDocs

You can assign a classification level to any document plan using the **Document Plan Editor**:

1. Open your document plan (`.yml`) in PowerDocs.
2. In the **Plan Structure** tab, locate the **Global Metadata** section.
3. Select the appropriate classification tier (`C0`, `C1`, `C2`, or `C3`) from the **Classification** dropdown.
4. Save the plan.

When you compile or preview the PDF document, PowerDocs embeds the selected classification level into:

- The PDF document properties / metadata fields.
- Running headers or footers (if referenced using dynamic variables or global template rules).
- Document cover page metadata summaries.


## Enterprise level configuration

PowerDocs supports Enterprise features to control the **Document Classification** behavior.  

# [Windows](#tab/onwindows)

PowerDocs for Windows supports Enterprise configuration by design with GPO.  
Read the [**Enforce Document Classification via Group Policy**](/kb/powerdocs/gpo-enforce-document-classification) article to learn more about this feature.

# [Linux](#tab/onlinux)

Enterprise level configuration is not available in PowerDocs for Linux.

---

