---
iacontent: true
title: Metadata XML format
---
# Vista Metadata XML Format Specification

## Overview

Stored in `meta.xml` at the root of the `.vdox` archive.

This XML file defines document-level metadata, versioning information, and revision history.

#### File Format
* Format: XML
* Encoding: UTF-8
* Root element: `Metadata`
* Location: `/meta.xml`

#### Structure
A valid metadata file contains a single root element named `Metadata`, with the following child elements:
* `Title`
* `Author`
* `Company`
* `Revision`
* `LastRevisionDate`
* `LastRevisionComment`

Example:

```xml
<?xml version="1.0" encoding="utf-8"?>
<Metadata>
  <Title>Network Infrastructure Architecture</Title>
  <Author>John Doe</Author>
  <Company>Contoso Corp</Company>
  <Revision>12</Revision>
  <LastRevisionDate>2026-09-04T18:30:00.0000000Z</LastRevisionDate>
  <LastRevisionComment>Updated firewall connections</LastRevisionComment>
</Metadata>
```

#### Element Reference

##### `Metadata`

The root element of the document.

* **Required**: Yes
* **Occurrence**: Exactly one
* **Role**: Container for all metadata fields

##### `Title`

Represents the title of the document.

* **Required**: Yes (may be empty)
* **Type**: Text string
* **Role**: Identifies the document name or title

##### `Author`

Represents the author or creator of the document.

* **Required**: Yes (may be empty)
* **Type**: Text string
* **Role**: Identifies the creator or responsible author

##### `Company`

Represents the organization or company associated with the document.

* **Required**: Yes (may be empty)
* **Type**: Text string
* **Role**: Identifies the company, team, or organization

##### `Revision`

The current revision counter of the document. Automatically incremented on each save operation.

* **Required**: Yes
* **Type**: Integer
* **Role**: Tracks document revision iteration

##### `LastRevisionDate`

Timestamp of the last save operation. Stored in ISO 8601 round-trip format (`"o"`).

* **Required**: Yes
* **Type**: ISO 8601 DateTime string (UTC or local with timezone)
* **Role**: Records when the last revision occurred

##### `LastRevisionComment`

Optional comment describing the changes made in the latest revision.

* **Required**: Yes (may be empty)
* **Type**: Text string
* **Role**: Revision history note or changelog comment

