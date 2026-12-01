---
iacontent: true
title: File format specs
---
# Vista file specification

Vista uses a custom file format to store your diagrams data.  
This file format adopts the same logic as the Open Document Format, based on XML packed in ZIP archives.  
This documentation describes the file format to help you create tools to read and write this format.


## Archive composition

The archive file is a ZIP archive containing the following files:

```text
file.vdox
 |- meta.xml
 |- theme.xml
 |- pages/
   |- page0.xml
   |- page1.xml
 |- medias/
   |- icon1.svg
   |- icon2.svg
 |- types/
   |- type1.xml
   |- type2.xml
 |- datasources/
   |- source1.xml
   |- source2.xml
 |- scripts/
   |- macro1.js
   |- macro2.js
```

## General Specification

| Specs name                              |                                         |
|-----------------------------------------|-----------------------------------------|
| Metadata file (`/meta.xml`)             | [Read format specs](meta-specs.md)      |
| Theme file (`/theme.xml`)               | [Read format specs](theme-specs.md)     |
| Pages files (`/pages/*.xml`)            | [Read format specs](page-specs.md)      |
| Types files (`/types/*.xml`)            | [Read format specs](type-specs.md)      |
| Data sources files (`/datasources/*.xml`)| [Read format specs](datasource-specs.md)|

## Other references

This section references classes and enums used in the file format.

| Specs name                               |                                         |
|------------------------------------------|-----------------------------------------|
| ArrowHeadType Enum                       | [Read specs](arrowheadtype-enum.md)     |
| BadgesPosition Enum                      | [Read specs](badgesposition-enum.md)    |
| BadgeType Enum                           | [Read specs](badgetype-enum.md)         |
| Color Class                              | [Read specs](color-class.md)            |
| ConnectionStyle Enum                     | [Read specs](connectionstyle-enum.md)   |
| LineStyle Enum                           | [Read specs](linestyle-enum.md)         |
| MarkerStyle / IncrementationSymbol Enum  | [Read specs](markertype-enum.md)        |
| StencilFillType Enum                     | [Read specs](stencil-fill.md)           |
| Thickness Class                          | [Read specs](thickness-class.md)        |
