---
title: "OS: Virtual Memory"
date: "2025-12-17T02:23:48.000Z"
updated: "2025-12-17T02:23:48.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch9--virtualmemory/
source_file: junior_first/OS/CH9--VirtualMemory.md
---

# Virtual Memory

---

## 9.1 background

WHAT：

​	它將邏輯內存和物理內存（以及硬碟）連接起來，為程式提供了“記憶體無限量”的幻象。

WHY：

​	虛擬內存是用於解决內存不足以容納多个進程的問題，比如16G的內存如何能容納得了一个32G的進程。

HOW：

​	只將某進程當前需要用的數據從disk load進內存中



**虛擬內存的工作原理**：當運行一个進程時，只會load入部分必要的數據，隨後CPU在執行進程時遇到了个邏輯地址便會去查頁表，若該頁的有效位為1則到物理內存中調入，若為0則會報缺頁異常（即該數據不在物理內存當中）。

當物理內存要滿的時候，會把不常用的頁面換到disk中。



<img src="/images/junior_first/OS/CH9-1.png" style="zoom:33%;" />



## 9.2 Demand Paging（請求分頁管理）

~~~mermaid
flowchart LR
    A[程式嘗試訪問<br>一個邏輯地址] --> B{MMU查詢頁表}
    B --> C{該頁是否<br>在物理記憶體中?}
    C -- 是 --> D[直接訪問<br>流程繼續]
    C -- 否<br>（發生缺頁） --> E[觸發缺頁異常<br>CPU控制權移交操作系統]
    E --> F[操作系統從disk<br>載入所需頁面到內存]
    F --> G[更新頁表映射關係]
    G --> H[重新執行剛才<br>導致缺頁的指令]
    H --> D
~~~

***缺頁異常***是通過**頁表**中的**有效位**來判斷的，當缺頁後要從disk調入內存而內存空間又不足時，會通過**page replacement**來換出不常用的頁來騰出空間



<img src="/images/junior_first/OS/CH9-2.png" style="zoom:50%;" />



##### 缺頁处理

當頁表中的有效位為0時，系統會去处理 page fault **trap** ，处理流程如下：

1. 判斷該地址是否合法（基於PCB的內部表）
2. 不合法直接terminated該進程，合法則進行接下來的換頁操作
3. 若內存中還有空間，則直接將數據從disk中換入內存。否則執行page replacement來換出頁面并換入需要的頁
4. 更新頁表映射
5. 重新執行導致缺頁的指令

<img src="/images/junior_first/OS/CH9-3.png" style="zoom:33%;" />



**性能指標**：EAT = (1 - *p*) ╳ memory access + *p* ╳T

T為平均頁缺失的处理時間，即(page fault overhead\+ swap page out\+ swap page in\+ restart overhead)



## 9.3 Page Replacement

#### replacement algorithm

1. FIFO

   維護一个與page frames長度相同的隊列，當隊列滿的時候，時head（最早來的）的頁換出，并把需要的頁換到隊尾，整體隊列往前挪一个位

   <img src="/images/junior_first/OS/CH9-4.png" style="zoom:33%;" />

   *缺點 ：*無法避免**Belady’s Anomaly**（即增加內存frame反而導致缺頁率上升）

   

2. OPT

   換掉一些在將來不會再被用到或很久才會被用到的頁。

   *該算法**不會出現Belady’s Anomaly**但很難實現，因為無法預測些頁是未來不會被用到的*

   **在做題時主要看當前框中所有頁哪个頁最晚被用，就換走它**

   

3. **LRU** 

​	將過去一段時間中**最長時間沒被用到的頁**換出

<img src="/images/junior_first/OS/CH9-5.png" style="zoom:33%;" />

1被替換為3是因為，它最久沒被用，0在它之前被用一過一次

*可使用counter或Stack來實現*



4. **Second Chance Algorithm（第二次机会页面置换算法）**

​	維護一个FIFO隊列，隊列中的每个page有一个**访问标志位**，當該頁已在內存中且被再次訪問時標志位會被設為1（第一次load到內存中時標志位為0），當需要換出一个頁時，查看隊頭，若其標志位為1則設為0并加到隊尾，不斷檢查新的隊頭，若有隊頭元素標志位為0則直接被換出。

**新進來的永遠都是排隊尾，即使是隊頭的被替換，會整體往前挪後新元素才從尾進入**

<img src="/images/junior_first/OS/CH9-6.png" style="zoom:33%;" />

*Att:* 替換算法是分全局或局部的，局部是指只在該進程所拥有的頁框集合去做替換

## 9.4 Allocation of Frames

指令执行完成的前提是指令、操作数所在pages必须都在内存中，所以框的大小必須得容下這兩个

對於任意的進程來說，若給出的指令是直接地址則至少需要兩个框（指令占一个，被操作的地址占一个）才能保證在不中斷的情況下完成

若是間接接地址則需三个框

<img src="/images/junior_first/OS/CH9-7.png" style="zoom:33%;" />

所以說每个進程所用的最小框數是由指令集結構來决定的，最大框是由物理內存决定



#### Frame Allocation Algorithm

1. fixed allocation
   - 每个進程分一樣的大小
   - 按進程大小來作比例分配
2. priority allocation
   - 按進程大小以及優先權來作比例分配

<img src="/images/junior_first/OS/CH9-8.png" style="zoom:33%;" />



## 9.5 Thrasing （抖動）

**定義**：系統大部分時間都在內、外存間調換數據，導致實際沒有多少有效的工作時間

導致該問題出現的原因：**进程获得的frame空间少于其正常执行需要的最低frame数目**，导致进程陷入某条指令的“取指令-取操作 swap-in-out”循环中，指令无法正常执行结束，CPU频繁page fault进程停顿



Thrasing 和 Deadlock的區別：

Thrasing是在**running-waiting-ready**中不斷轉換，而Deadlock是長期处於**waiting**



#### 防止Thrasing

*Locality*：局部性原理（時間、空間局部）

​	時間局部：在不久前被訪問過的很快會再次被訪問

​	空間局部：被訪問的內存的附近大概率也會被訪問

1. Working-set （assumption of locality）

- **工作集** = 一個進程在過去 **τ 個時間單位（時間窗口）** 內訪問過的**頁面集合**。
- **工作集大小** = 該集合中包含的**不同頁面的數量**

<img src="/images/junior_first/OS/CH9-10.png" style="zoom:33%;" />



## 9.6 copy-on-write

<img src="/images/junior_first/OS/CH9-9.png" style="zoom:50%;" />





## 9.7 Allocating Kernel Memory

兩種方案：

方案一Buddy system：

分配单位是1个物理内存页/页框frame

<img src="/images/junior_first/OS/CH9-11.png" style="zoom:50%;" />

e.g

<img src="/images/junior_first/OS/CH9-12.png" style="zoom:33%;" />



方案二 slab＋buddy系統：

<img src="/images/junior_first/OS/CH9-13.png" style="zoom:33%;" />

**slab采用cache來存內核對象**，當需要對象時直接從cache上取并將該對象標記為使用即可。

<img src="/images/junior_first/OS/CH9-14.png" style="zoom:50%;" />



## Conclusion

> [!IMPORTANT]
>
> - 虛擬內存的工作原理
> - 缺頁处理
>   - 性能指標EAT
> - 替換算法
>   - FIFO
>   - OPT
>   - LRU
>   - 第二次機會頁面置換
> - 頁框的分配
>   - 按比例（$進程i所分到的頁框數 ＝\frac{進程i的大小}{所有進程的總大小}*總頁框數$）
>   - 每个進程所需要的最少頁框由指令集决定、最大由物理內存决定
> - 抖動
>   - 系統頻繁在換頁導致沒有多少有效工作時間
>   - **进程获得的frame**空间少于其**正常执行需要的最低frame**数目，核心還是多程序度太大導致要并發執行多个進程，所以每个進程拿不到足夠的空間
>   - 通過工作集是預估出最大的并發進程數，將多程序度設到該數即可解决
> - COW原理，了解即可
> - 內核空間分配
>   - buddy系統
>   - buddy＋slab系統

