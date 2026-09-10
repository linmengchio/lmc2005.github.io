---
title: "OS: 內存管理作業"
date: "2025-12-02T10:58:29.000Z"
updated: "2025-12-02T10:58:29.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/assignment/memorymanagement/
source_file: junior_first/OS/Assignment/MemoryManagement.md
---

![](/images/junior_first/OS/Assignment/MM-1.png)

First-fit:

​	500KB for 212KB, P2 remain 288KB,

​	600KB for 417KB, P5 remain 183KB,

​	200KB for 112KB, P3 remain 88KB,

​	hasn't partition for 426KB

Best-fit:

​	300KB for 212KB, P4 remain 88KB,

​	500KB for 417KB, P2 remain 183KB,

​	183KB for 112KB, P2 remain 71KB,

​	600KB for 426KB, P5 remain 174KB

Worst-fit:

​	600KB for 212KB, P5 remain 388KB,

​	500KB for 417KB, P2 remain 83KB,

​	388KB for 112KB, P5 remain 276KB,

​	hasn't partition for 426KB



Best-fit has the most efficient, because it makes all process has the own partition.



<img src="/images/junior_first/OS/Assignment/MM-2.png" style="zoom:100%;" />

a. T = 2*200 =400ns

b. T = $0.75*200 + 0.25*(2*200)$ = 250ns



![](/images/junior_first/OS/Assignment/MM-3.png)

a. $1024*4096$ = $4^{20}$ = 4MB

b. $log_22^{22} = 22bit$

c. 13-1 = 12bit

d. 12 bit

e. 16MB

f.  24 bit



邏輯內存由頁號與頁offset組成，由page size可知頁offset位數，由entries可知頁數，組合起就是邏輯內存空間。

物理內存由框號和框offset組成，框offset與頁offset相同，框號大小由entries中內容的位數可知（不包含valid bit）

