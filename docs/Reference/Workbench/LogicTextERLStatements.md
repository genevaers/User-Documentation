---
title: "Extract-Phase Record Logic (ERL)"
parent: "Reference"
nav_order: 6
has_children: true
has_toc: false
---
# Extract-Phase Record Logic (ERL)

## Introduction

Extract-Phase Record Logic is used to override the default WRITE for a view. If there are no WRITE statements in any column's Extract-Phase Column Logic, there must be at least one WRITE statement in the Extract-Phase Record Logic.

How to edit the Extract-Phase Record Logic is described in [Create Extract-only view](../../AdvancedFeatures/MetaData/CreateExtractView.md#output-destinations).

## Language Constructs

[COL.nnn](./LogicText/ColnnnStatementERL.md)  
[IF statements](./LogicText/IFstatementsERL.md)

## Arithmetic Operators

\+  
\-  
\*  
/  

## Cast Operators

[Cast Operators ](./LogicText/Cast-operators.md)

## Comparision Operators

[BEGINS_WITH](./LogicText/BEGINS-WITH-Comparison.md)  
[CONTAINS](./LogicText/CONTAINS-Comparison.md)  
[ENDS_WITH](./LogicText/ENDS-WITH-Comparison.md)  
\<  
\>  
\=  
\<=  
\>=  
\<>  

## Functions

[ALL()](./LogicText/Function-All.md)  
[CURRENT()](./LogicText/Function-CURRENT.md)  
[DATE()](./LogicText/Function-DATE.md)  
[DAYSBETWEEN()](./LogicText/Function-DAYSBETWEEN.md)  
[FISCALDAY()](./LogicText/Function-FISCALDAY.md)  
[FISCALMONTH()](./LogicText/Function-FISCALMONTH.md)  
[FISCALYEAR()](./LogicText/Function-FISCALYEAR.md)  
[ISFOUND()](./LogicText/Function-ISFOUND.md)  
[ISNOTFOUND()](./LogicText/Function-ISNOTFOUND.md)  
[ISNOTNULL()](./LogicText/Function-ISNOTNULL.md)  
[ISNOTNUMERIC()](./LogicText/Function-ISNOTNUMERIC.md)  
[ISNOTSPACES()](./LogicText/Function-ISNOTSPACES.md)  
[ISNULL()](./LogicText/Function-ISNULL.md)  
[ISNUMERIC()](./LogicText/Function-ISNUMERIC.md)  
[ISSPACES()](./LogicText/Function-ISSPACES.md)  
[MONTHSBETWEEN()](./LogicText/Function-MONTHSBETWEEN.md)  
[PRIOR()](./LogicText/Function-PRIOR.md)  
[REPEAT()](./LogicText/Function-REPEAT.md)  
[RUNDAY()](./LogicText/Function-RUNDAY.md)  
[RUNMONTH()](./LogicText/Function-RUNMONTH.md)  
[RUNYEAR()](./LogicText/Function-RUNYEAR.md)  
[YEARSBETWEEN()](./LogicText/Function-YEARSBETWEEN.md)  

[WRITE()](./LogicText/WRITEstatementsERL.md)  

## Logical Operators

AND  
NOT  
OR  

## Lookup Paths

[Lookup Paths](./LogicText/LookupPaths.md)