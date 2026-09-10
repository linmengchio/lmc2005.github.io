---
title: "OS: Implementing File System"
date: "2025-12-27T14:14:12.000Z"
updated: "2025-12-27T14:14:12.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch11--implementingfilesystem/
source_file: junior_first/OS/CH11--ImplementingFileSystem.md
---

# Implementing File System

---

## 11.1 File System Structure

#### Layered File System

<img src="/images/junior_first/OS/CH11-1.png" style="zoom:33%;" />

- logical file system：提供給用戶訪問文件的接口，定義文件屬性、操作等
- File organization module：將logical block映射為physical block，disk空閑空間分配與管理
- Basic file system：生成指令發送至驅動硬件去完成read/write等操作
- IO Control：接收指令與物理地址，并完成對應的操作



*Linux系統下的文件系統*：

- 虚拟文件系统(VFS)：提供API
- 映射層：利用 inode 確定數據在磁盤上的邏輯地址
- 通用块層
- IO調度層
- 块设备驱动层



## 11.2 Implementation

系統在磁盤（On-disk）和內存（In-memory）中維護不同的結構：

1. **磁盤結構 (On-disk)**：

   - **引導控制塊 (Boot Control Block)**：存儲引導 OS 所需的信息（如 UFS 的 Boot block, NTFS 的 Partition boot sector）。
   - **卷控制塊 (Volume Control Block)**：存儲分區詳細信息（如塊大小、空閒塊指針），UFS 中稱為 Superblock。**目錄結構**：組織文件。
   - **FCB (文件控制塊)**：存儲文件詳細屬性（權限、位置等），在 Unix/Linux 中稱為 **Inode**。

   

2. **內存結構 (In-memory)**：用於緩存和管理運行時信息。

   - **掛載表 (Mount table)**。
   - **目錄結構緩存**。
   - **系統打開文件表 (System-wide open-file table)**：所有進程打開的文件的 FCB 副本
   - **進程打開文件表 (Per-process open-file table)**：指向系統表的指針，包含當前文件偏移量 (Current File Offset)。

   

3. **文件的打開 (Open) 與 讀取**：

   - open()：查找文件，將 FCB 複製到系統打開文件表，並在進程表中建立條目，返回**文件描述符 (File Descriptor/Handle)**。
   - read()：使用文件描述符直接索引，不再需要搜索目錄。



*當open時，系统会遍历系統打开文件表，检查该文件是否已被其他进程占用。*

*若存在占用情况，操作系统会在进程级打开文件表中创建条目，该条目不仅指向系統打开文件，还包含指向文件当前读写位置的指针。*

*若未被占用，则将找到的文件 FCB 复制到内存中的系統打开文件表。*



<img src="/images/junior_first/OS/CH11-2.png" style="zoom:33%;" />



## 11.3 Directory Implementation

1. **線性列表 (Linear List)**：編程簡單，但查找文件需要線性搜索，速度慢。
2. **哈希表 (Hash Table)**：通過哈希函數定位，查找速度快，但需處理哈希衝突 (Collisions)。

<img src="/images/junior_first/OS/CH11-3.png" style="zoom:33%;" />

<img src="/images/junior_first/OS/CH11-4.png" style="zoom:33%;" />



## 11.4 分配方法

指的是disk如何為文件分配

一个盤块就是一个block就是一个file block

1. **Contiguous Allocation**

   - 被分配的文件在disk中占一系列連續的內存块，每个連續的內存块稱為extent，它的大小是固定的
     - extent間不一定是連續的，但extent內一定是連續的
   - 支持順序、隨機訪問

   <img src="/images/junior_first/OS/CH11-6.png" style="zoom:25%;" />

2. **Linked Allocation**

   - 用一个鏈表將所有块都串起來
   - 只支持順序訪問

   <img src="/images/junior_first/OS/CH11-7.png" style="zoom:25%;" />

   - 引入FAT作優化，優化後可支持隨機訪問
     - 相當於用一个表存下disk中所有鍵表的起始地址，但仍然需要從頭開始找（但是該表是在內存中的，所以順序找很快就能找到，普通沒有FAT的需要在disk中去遍歷，需要多次IO）

   <img src="/images/junior_first/OS/CH11-5.png" style="zoom:33%;" />

3. **Indexed Allocation**

   - 將所有塊指針集中在一個**索引塊 (Index Block)** 中
     - 索引block保存了所有block所在disk中的索引
   
   
   <img src="/images/junior_first/OS/CH11-8.png" style="zoom:25%;" />

多級索引

<img src="/images/junior_first/OS/CH11-9.png" style="zoom:25%;" />

**分配方法的性能評估：**

- 考慮訪問時間
- 考慮內存效率



## 11.5 空閑空間管理

通過空閑空間表來對disk中的空間進行管理

1. **bit vector/map**

   - 使用一个向量來記錄哪些block是空的，1表示空，0表示已占用

   <img src="/images/junior_first/OS/CH11-10.png" style="zoom:33%;" />

通常一个向量會由多个字組成，字中的每一位都代表著一个block

**第一个空閒的块在disk中的位置為：**每个字中所含的位數*總共有多少个位數全0的字＋第一个1所在的位置（它在字中的索引）



<img src="/images/junior_first/OS/CH11-11.png" style="zoom:33%;" />

字中的索引都是從0開始的，所以圖中第一个1所出現在字中的索引是11

*該方法會帶來額外的內存開銷*



2. linked list
   - 通過鏈表將所有空閑空間連起來
   - 鏈表頭保存在內存中

<img src="/images/junior_first/OS/CH11-12.png" style="zoom:25%;" />

*不容易分配連續的空間*



3. grouping

   - 將n个空閒的block分組，它們在disk中可能是連續的也可能是相鄰的
   - 每組的一第一个block保存其組內所有block的地址 
   - 每組的最後一个block保存了其下一組的所有block的地址

   <img src="/images/junior_first/OS/CH11-13.png" style="zoom:33%;" />

4. counting
   - 空闲空间列表中的每个条目记录该组中第一个块的地址及该组内空闲块的数量
   - 同一組的空間是連續的且分配時可連續分配

<img src="/images/junior_first/OS/CH11-14.png" style="zoom:33%;" />

​	使用first、best、worst fit等方式來進行分配



## 11.6 性能與效率

1. **效率**：依賴於分配算法和目錄算法。Unix 的 Inode 預分配機制雖然浪費部分空間但提高了效率。
2. **性能優化技術**：
   - **緩存 (Cache)**：
     - **磁盤控制器緩存**（Track buffer）。
     - **頁緩存 (Page Cache)**：基於虛擬內存技術，以頁為單位緩存文件數據。
     - **統一緩衝區緩存 (Unified Buffer Cache)**：Linux 2.4+ 採用，合併了傳統的 Buffer Cache 和 Page Cache，避免了雙重緩存 (Double Caching) 的內存浪費和數據不一致。
   - **異步寫入 (Asynchronous Write)**：數據先寫入內存緩存，適時再刷入磁盤（如 Checkpoints, Save操作）。
   - **順序訪問優化**：**Free-behind**：讀取後立即釋放不再需要的頁面。
     - **Read-ahead**：預讀後續頁面。
     - **RAM Disk**：利用內存模擬磁盤，速度極快。



> [!IMPORTANT]
>
> - 文件系統的各个layer
>   - logical file system：為用戶提供訪問文件的接口。定義文件屬性。
>   - physical file system
>     - file organization module：將logical block映射為physical block。disk空閑空間分配與管理。
>     - basic file system：生成指令以用於給硬件去驅動硬件完成讀寫等操作
> - 文件系統的實現
>   - 架構
>   - open原理
> - 目錄的實現
> - disk中block的分配方法
>   - 連續分配
>   - 鏈式分配
>     - FAT優化
>   - 索引分配
> - free-space management
>   - bit vector
>     - 使用一个向量來代表所有块的占用情況（0為占用 1為空）
>     - 首个空閒的block的块號為：每个word中的位數*位數全0的word的个數＋首个為1的位在其字中的索引
>   - Linked-list
>     - 用一个鏈表將所有的空閑空間串起，表頭存在內存中
>   - grouping 
>     - 將block分組，相鄰的或連續的分到一組
>     - 組中第一个block保存組內其他block的地址
>     - 組中最後一个block保存下一組所有block的地址
>     - 分配時一組一組分，所以可以分配到連續內存
>   - counting
>     - 空閒空間表中每个元素由起始位置以及組內block數量組成
>     - 使用鏈表將這樣的每个組串起來
>   - grouping和counting的區別在於，grouping未必是連續的內存
> - 文件系統（如 Unix UFS）在磁盤上的佈局順序
>   - `[ Boot Block ]` $\rightarrow$ `[ Superblock ]` $\rightarrow$`[Free Space Management]` $\rightarrow$`[ Inode/FCB Table ]` $\rightarrow$ `[Root Directory]`$\rightarrow$ `[ Data Blocks ]`

