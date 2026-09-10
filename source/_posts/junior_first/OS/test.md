---
title: "OS: 操作系統自測題"
date: "2026-01-02T13:41:47.000Z"
updated: "2026-01-02T13:41:47.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/test/
source_file: junior_first/OS/test.md
---

**Part I: Multiple Choice Questions (20 Marks)**

*(Select the best answer. Each question is worth 2 marks.)*

1.  **Which of the following transitions is NOT possible in a standard process state diagram?**	B
    A. Running -> Ready
    B. Waiting -> Running
    C. Running -> Waiting
    D. New -> Ready

2.  **What is the main advantage of user-level threads over kernel-level threads?**   ~~C~~ **B**
    A. They can take advantage of multiprocessors.
    B. Context switching is faster as it does not require kernel intervention.
    C. If one thread blocks, the entire process does not block.
    D. The kernel can schedule them independently.

3.  **A counting semaphore was initialized to 10. Then 6 P (wait) operations and 4 V (signal) operations were completed on this semaphore. The resulting value of the semaphore is:**   B
    A. 0
    B. 8
    C. 10
    D. 12

4.  **Which of the following scheduling algorithms can result in starvation?**   C
    A. First-Come, First-Served (FCFS)
    B. Round Robin (RR)
    C. Shortest Job First (SJF)
    D. Non-preemptive Priority Scheduling (with aging)

5.  **In a system with a Translation Lookaside Buffer (TLB), if the TLB access time is 20ns and the main memory access time is 100ns, what is the effective memory access time (EMAT) if the hit ratio is 90%?**    B
    A. 120ns
    B. 130ns
    C. 140ns
    D. 110ns

6.  **Which necessary condition for deadlock cannot be broken by spooling?**   ~~A~~  D
    A. Mutual Exclusion
    B. Hold and Wait
    C. No Preemption
    D. Circular Wait

7.  **In the Linux file system, the `inode` contains all of the following information EXCEPT:**   C
    A. File owner and permissions
    B. File size
    C. The file name
    D. Pointers to data blocks

8.  **What problem is the "Working Set Model" designed to solve?**   B
    A. External fragmentation
    B. Thrashing
    C. Deadlock
    D. Priority inversion

9.  **Which disk scheduling algorithm ensures the most uniform wait time (fairness) but may not provide the fastest seek time?**   C
    A. SSTF
    B. SCAN
    C. C-SCAN
    D. FCFS

10. **DMA (Direct Memory Access) is primarily used to:**   ~~A~~  B
    A. Allow the CPU to handle I/O interrupts more frequently.
    B. Avoid the CPU copying data byte-by-byte between device and memory.
    C. Implement virtual memory paging.
    D. Schedule disk arm movements.

---

### **Part II: Comprehensive Questions (80 Marks)**

#### **Question 1: CPU Scheduling (15 Marks)**
Consider the following set of processes, with the length of the CPU burst given in milliseconds. The processes are assumed to have arrived in the order $P_1, P_2, P_3, P_4, P_5$ all at time 0.

| Process | Burst Time | Priority (Lower # = Higher Priority) |
| :------ | :--------- | :----------------------------------- |
| $P_1$   | 10         | 3                                    |
| $P_2$   | 1          | 1                                    |
| $P_3$   | 2          | 3                                    |
| $P_4$   | 1          | 4                                    |
| $P_5$   | 5          | 2                                    |

1.  Draw the **Gantt charts** illustrating the execution of these processes using the following algorithms:
    *   **Round Robin (RR)** (Quantum $q = 1$).
    *   **Non-preemptive Priority**.
2.  Calculate the **Average Turnaround Time** for the **Non-preemptive Priority** algorithm.
3.  Calculate the **Average Waiting Time** for the **Round Robin** algorithm.

#### **Question 2: Synchronization (15 Marks)**
**The Reader-Writer Problem.**
Consider a database shared among several concurrent processes. Some processes only want to read the database (Readers), while others want to update it (Writers). To prevent data inconsistency, we must ensure:
1.  Multiple readers can read at the same time.
2.  Only one writer can write at a time.
3.  If a writer is writing, no readers may read.

Using **Semaphores** (P/wait and V/signal operations), write the pseudocode for the **Reader** process and the **Writer** process.
*   *Requirement:* You must use a `mutex` semaphore to protect the reader count and a `rw_mutex` semaphore for exclusive writing. Explain the purpose of each semaphore used.

#### **Question 3: Deadlock Avoidance (10 Marks)**
Consider the following snapshot of a system using the **Banker’s Algorithm**. There are 5 processes ($P_0$ to $P_4$) and 3 resource types (A, B, C).

**Total Resources in System:** A=10, B=5, C=7.

| Process | Allocation (A B C) | Max (A B C) |
| :------ | :----------------- | :---------- |
| $P_0$   | 0 1 0              | 7 5 3       |
| $P_1$   | 2 0 0              | 3 2 2       |
| $P_2$   | 3 0 2              | 9 0 2       |
| $P_3$   | 2 1 1              | 2 2 2       |
| $P_4$   | 0 0 2              | 4 3 3       |

1.  Calculate the content of the **Need** matrix.
2.  Determine the **Available** vector at time $T_0$.
3.  Is the system in a safe state? If yes, provide a **safe sequence**.
4.  If $P_1$ makes a request for `(1, 0, 2)`, can it be granted immediately? Show your calculation.

#### **Question 4: Page Replacement (10 Marks)**
Assume a system has **3 physical frames**. The following is a sequence of page references (Reference String):

**7, 0, 1, 2, 0, 3, 0, 4, 2, 3, 0, 3, 2, 1, 2, 0, 1, 7, 0, 1**

1.  Calculate the number of **Page Faults** using the **FIFO** algorithm. Show the frame content at each step.
2.  Calculate the number of **Page Faults** using the **LRU (Least Recently Used)** algorithm. Show the frame content at each step.
3.  Which algorithm performed better for this specific string?

#### **Question 5: Disk Scheduling (10 Marks)**
Suppose that a disk drive has **5000 cylinders**, numbered 0 to 4999. The drive is currently serving a request at cylinder **143**, and the previous request was at cylinder 125. The queue of pending requests, in FIFO order, is:

**86, 1470, 913, 1774, 948, 1509, 1022, 1750, 130**

Starting from the current head position, calculate the **total distance** (in cylinders) that the disk arm moves to satisfy all the pending requests for each of the following algorithms:
1.  **SSTF** (Shortest Seek Time First)
2.  **C-SCAN** (Circular SCAN)

#### **Question 6: File System Implementation (20 Marks)**
**Part A: Inode Structure (10 Marks)**
Consider a Unix-style file system (UFS) where:
*   Disk block size = **4 KB** (4096 bytes).
*   Block pointer address size = **4 bytes**.
*   The **inode** contains:
    *   12 Direct pointers.
    *   1 Single Indirect pointer.
    *   1 Double Indirect pointer.
    *   1 Triple Indirect pointer.

1.  Calculate the maximum file size that can be supported by the **Direct pointers** only.
2.  Calculate the maximum file size supported by the **Single Indirect pointer** only.
3.  What is the maximum file size supported by the **Double Indirect pointer** only? (Give the expression, approximate calculation is acceptable).

**Part B: Directory & I/O (10 Marks)**
Suppose the file system uses a hierarchical directory structure. The root directory is always in memory. All other directories are files stored on the disk.
The path to a file is: `/home/user/docs/report.txt`.

1.  Describe the sequence of logical steps (and I/O operations) the OS must take to map this path to the **inode of `report.txt`**.
2.  If the file system uses **Linked Allocation** for data blocks (where the directory entry points to the first block), how many disk blocks must be read to access the **10th block** of `report.txt`? (Assume the File Control Block/Inode is already in memory).
