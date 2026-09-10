---
title: "OS: 死鎖與銀行家算法作業"
date: "2025-11-25T09:35:49.000Z"
updated: "2025-11-25T09:35:49.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/assignment/deadlock/
source_file: junior_first/OS/Assignment/Deadlock.md
---

![](/images/junior_first/OS/Assignment/Deadlock-1.png)

![](/images/junior_first/OS/Assignment/Deadlock-2.png)

1. Can request for (3,3,0) by $P_4$ be granted?

Answer:

​	$Request_4$ = (3,3,0) < $Need_4$ = (4,3,1)

​	but $Request_4$ = (3,3,0) > Available = (2,3,0), so the request cannot be granted.



2. Can request for (0,2,0) by $P_0$ be granted?

Answer:

​	$Request_0$ = (0,2,0) < $Need_0$ = (7,4,3)

​	$Request_0$ = (0,2,0) < Available = (2,3,0)



​	Allocation	Need	Available

$P_0$	0 3 0	  7 2 3	2 1 0

$P_1$	3 0 2	  0 2 0

$P_2$	3 0 2	  6 0 0

$P_3$	2 1 1	  0 1 1

$P_4$	0 0 2	  4 3 1

Work = Available = (2,1,0)

for all i in Need, $Need_i$ > Available, so we cannot find a safety sequence.

so the request cannot be granted.





![](/images/junior_first/OS/Assignment/Deadlock-3.png)

![](/images/junior_first/OS/Assignment/Deadlock-4.png)

Answer:

Work = Available = (1,0,1)

Finish[0] = true, Work = (1,1,1)

Finish[3] = true, Work = (3,2,2)

Finish[1] = true, Work = (5,2,3)

Finish[2] = true, Work = (6,3,4)

Finish[4] = true, Work = (6,3,6)

for i in all Finish, Finish[i] = true, so the system not in a deadlock state.



​	Allocation	Request	Available

$P_0$	0 1 0	  0 0 0	   1 0 1

$P_1$	2 0 1	  2 0 2

$P_2$	1 1 1	  2 0 2

$P_3$	2 1 1	  1 0 0

$P_4$	0 0 2	  0 0 2

Work = Available = (1,0,1)

Finish[0] = true, Work = (1,1,1)

Finish[3] = true, Work = (3,2,2)

Finish[1] = true, Work = (5,2,3)

Finish[2] = true, Work = (6,3,4)

Finish[4] = true, Work = (6,3,6)

for i in all Finish, Finish[i] = true, so the system not in a deadlock state.