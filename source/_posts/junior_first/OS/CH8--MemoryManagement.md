---
title: "OS: Memory Management"
date: "2025-12-24T02:35:00.000Z"
updated: "2025-12-24T02:35:00.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch8--memorymanagement/
source_file: junior_first/OS/CH8--MemoryManagement.md
---

## 8.3 Contiguous Allocation 

#### Memory Allocation Methods

1. Fixed-sized partitions

   內存被分為固定的區，每个分區一个進程

   

2. MVT(可变分区法)

   由Hole（空閒的memory空間）以及allocated partitions組成。

   工作原理：來一个進程後會為其**分配**一个**足夠大的hole**，當其釋放時會與**最近的hole合併**。

   hole由partitions table來管理，用於指出memory中哪些是occupied，哪些是hole。



**Dynamic Storage-Allocation Problem**

--> 如何從空閒洞列表中，滿足一個大小為 n 的記憶體請求

solution：

- First-fit：配置**第一個**足夠大的洞
- Best-fit：配置**最小的**那個足夠大的洞
- Worst-fit：配置**最大的**那個洞

**First-fit** 和 **Best-fit** 在**速度 (speed)** 和**儲存利用率 (storage utilization)** 方面，都優於 **Worst-fit**



優劣分析：

1. **First-fit** 雖然會留下較大的剩餘碎片，但其搜尋成本最低。

2. **Best-fit** 雖然搜尋成本較高（通常），但它能最小化每次分配後的浪費，使記憶體使用更緊湊。

3. **Worst-fit** 策略的本意雖好，但在實踐中往往導致記憶體被分割成太多難以利用的中等大小碎片，且每次都需要完整的搜尋，效率最低。



連續分配會導致Fragmentation，指的是**浪費掉或不可用的記憶體區段**

- External Fragmentation：存在多個**不連續 (noncontiguous)** 的記憶體區段/分區。這些區段的**總和大小**大於一個行程的配置請求
  - 可通過Compaction來解決（compaction可被執行只有當重定向是動態的，且若Compaction時process在IO，process會被鎖在原位）
- Internal Fragmentation：浪費掉的記憶體位於**分區內部**，分頁或固定分區法常導致該問題。



## 8.5 Paging

允許進程的**實體位址空間 (physical address space)** 可以是**非連續 (non contiguous)** 的記憶體管理方案，優點在於消除了外部碎片。

實現原理：

    - 將物理memory分割成固定大小的塊，稱為 **頁框**
    - Logical Memory（即進程的空間）被分割成與頁框大小相同的塊，稱為 **頁 (pages)**

若進程的空間中被分為了多个頁，則需要多个頁框來載入整個進程



**進程的空間**

Logical Memory由**頁號 p**＋**頁偏移量 d**組成。

設Logical Memory為2的m次方，頁大小為2的n次方，則p＝m-n，d＝n



**邏輯地址與物理地址間的轉換（由MMU負責）**

CPU 產生 (p, d) → 使用 p 查頁表 → 得到頁框號 f → 物理地址 = $f*2^n + d$

<img src="/images/junior_first/OS/CH8-1.png" style="zoom:33%;" />

***使用p的10進制數作索引在頁表（慢表）中查詢對應的頁框***

如：邏輯地址為1001，且每頁的大小為4byte，即d的位數為2 => p的位數也為2. 可得p=10， 轉為10進制是2，到頁表中找索引為2所對應的頁框號，假設為110

故完整的物理地址為11001

<img src="/images/junior_first/OS/CH8-2.png" style="zoom:33%;" />



**TLB（快表）**

TLB中包含頁號以及其對應的頁框號

當一進程到了，直接查TLB，若頁號存在於TLB中，直接get它的頁框號并計算其物理地址獲得數據。

TLB可并行查以及其訪問速度遠快於頁表。

<img src="/images/junior_first/OS/CH8-3.png" style="zoom:33%;" />

**EAT（有效訪問時間）**

TLB命中：總存取時間 ＝ TLB 查詢時間 ϵ + 實際數據/指令的記憶體存取時間

TLB未命中：總存取時間 ＝ TLB 查詢時間 ϵ + 頁表記憶體存取 + 實際數據/指令的記憶體存取

*EAT=(α×命中用時)+((1−α)×未命中用時)*



#### Memory Protection

<img src="/images/junior_first/OS/CH8-4.png" style="zoom:33%;" />

采用valid-invalid bit劃定進程的**地址範圍**以及使用privilege bit來控制每個頁框的**存取方式**（唯讀、讀寫、執行）



## 8.6 Structure of Page Table

#### Hierarchical Paging

***二級頁表***

用於解决（单进程）大页表非连续存储問題

原理：將**頁框號**占的位數分為兩份，頁框號高位是外頁表，頁框號低位是內頁表。相當於通過外頁表找出內頁表的起始地址，再加上內頁offset在內頁表找出頁框號。
--> 內頁表位數＝頁大小/頁表中每條所占字節數=4096 B/4 B=1024＝10位

將原有的一級拆為兩級，拆後的第一級是外頁表，必須load到memory中的，而第二級的內頁表就只需load所需的即可，降低了對memory的占用。

<img src="/images/junior_first/OS/CH8-5.png" style="zoom:33%;" />

<img src="/images/junior_first/OS/CH8-6.png" style="zoom:33%;" />

#### Hash Page Table

頁框中包含多个頁，故在mapping時會有多个頁map到同一个頁框，所以可用Hash Table替代Page Table來完成。Hash Table中存的條目會比Page Table更少



<img src="/images/junior_first/OS/CH8-7.png" style="zoom:33%;" />