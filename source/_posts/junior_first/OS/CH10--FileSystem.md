---
title: "OS: File System"
date: "2025-12-17T09:20:57.000Z"
updated: "2025-12-17T09:20:57.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch10--filesystem/
source_file: junior_first/OS/CH10--FileSystem.md
---

# File System

---

## 10.1 File Concept

1. **File**：记录在二级存储（磁盘/SSD）上的相关信息的命名集合。它是逻辑存储的基本单位
2. **File System**：操作系统中负责管理文件存储和访问的软件组件。它提供了文件集合和目录结构



- 文件系统在用户和硬件之间提供了一层**抽象接口**
- **用户视角**：看到的是逻辑文件结构（文件名、记录）
- **OS/硬件视角**：处理物理块（Block）、扇区、磁道

***隐藏了不同存储设备的物理差异，提供统一的访问接口（如 read, write）***



## 10.2 File Concept & Attributes

- **文件属性**：

  - 包括：名称（唯一人类可读形式）、标识符（唯一数字ID）、类型、位置（磁盘指针）、大小、保护信息、时间戳（创建/访问/修改）。
  - **存储位置**：这些属性保存在**目录结构**中的**目录项**（包含 **文件名** 和 **指向 FCB 的指针**）里（維持在disk中），概念上称为 **FCB (File Control Block，其中不包含文件名屬性)**。

- **文件结构 (File Structure)**：

  - **无结构/流式 (Stream-structure)**：文件被视为字节或字（Byte/Word）的序列。**Linux/Unix** 主要采用这种结构（字节流）。

  - **简单记录结构**：包含固定长度或可变长度的记录（如数据库元组）。

  - **复杂结构**：如格式化文档、可重定位加载文件。

    *重点*：现代OS内核通常只支持简单的流式结构，复杂的结构（如数据库表、PPT幻灯片）由上层应用程序或库（如DBMS）解释



## 10.3 File Operations

- **基本操作**：Create（创建）、Write（写）、Read（读）、Reposition/Seek（重定位/寻址）、Delete（删除）、Truncate（截断/清空内容但保留属性）。

  - **Delete**：删除文件，释放磁盘空间，**删除目录项**。
  - **Truncate**：清空文件内容，释放磁盘空间，但**保留文件属性**（如所有者、权限）和目录项。

- **打开与关闭 (Open & Close)**：

  - Open($F_i$)：为了避免每次操作都去磁盘搜索目录，系统引入了**打开文件表 (Open-file table)**。用於存取被打開過的文件的FCB
  - Close($F_i$)：将内存中更新的信息写回磁盘，并从Open-file table中移除条目。

- **打开文件表中的信息**：

  - **文件指针 (File pointer)**：指向当前读写位置**（每个进程独有）**，即每个進程最後一次讀寫文件所在的位置。

    在Linux中称为 **cfo (current file offset)**。

  - 文件打开计数 (Open count)：最后一个进程关闭文件（count = 0）後從table中remove該條目

  - 文件在磁盘中的位置

  - 访问权限

- **文件锁 (File Locking)**：用于控制多进程并发访问。

  - **类型**：共享锁（Shared/Reader）、互斥锁（Exclusive/Writer）。
  - **机制**：
    - **强制 (Mandatory)**：OS强制执行锁规则（如Windows）。
    - **建议 (Advisory)**：进程需自觉检查锁状态（如Unix默认）。



## 10.4 Access Methods

- **顺序访问 (Sequential Access)**：
  - 基于**磁带**模型
  - 按顺序读取下一个字节/记录
  - 操作：read next, write next, rewind
- **直接访问 (Direct/Random Access)**：基于**磁盘**模型。允许直接跳转到文件的任意块（Block `n`）进行读写。这对于数据库等应用至关重要。
- **索引访问 (Index-based Access)**：通过索引（如B+树）查找记录位置，然后再访问数据。
- **Linux 实现**：主要通过 **lseek()** 系统调用修改 **cfo** 来实现随机访问。open() 时 cfo 默认为 0（除非是追加模式 O_APPEND）



## 10.5 Directory & Disk Structure

- **目录 (Directory)**：
  - 作用：将文件名转换为目录项（FCB/dentry）的符号表。
  - 操作：搜索、创建、删除、列出、重命名、遍历。
- **逻辑结构**：
  - **单级目录**：所有文件在同一目录，命名冲突问题严重。
  - **两级目录**：每个用户有自己的目录（UFD），解决了多用户命名冲突。
  - **树形结构 (Tree-Structured)**：最常用。允许子目录，便于分组管理。
  - **无环图 (Acyclic-Graph)**：允许目录共享子目录或文件（如通过链接）。
- **磁盘划分**：
  - 磁盘可划分为**分区 (Partitions)**。
  - 包含文件系统的分区称为**卷 (Volume)**。
  - 原始分区 (Raw) vs 格式化分区。



## 10.6 System Design Issues

- **文件系统挂载 (Mounting)**：
  - 文件系统必须先**挂载 (Mounted)** 才能被访问。
  - 挂载点 (Mount point) 通常是一个空目录（例如 /user）。
- **文件共享 (File Sharing)**：
  - **本地共享**：通过所有者(Owner)、组(Group)的权限控制。
  - **网络共享 (Remote File Systems)**：
    - **NFS** (Unix/Linux标准)、**CIFS** (Windows标准)。
    - 客户机-服务器 (Client-Server) 模型。
    - 分布式信息系统（如 LDAP, DNS, Active Directory）用于统一访问。



## 10.7 Protection

- **目标**：控制谁（用户/组）可以对文件做什么（操作）。
- **访问模式**：Read, Write, Execute, Append, Delete, List。
- **访问控制列表 (ACL) 与 组机制**：
  - Linux/Unix 经典权限模型（RWX）：
    - **Owner (所有者)**：例如权限 7 (111 - RWX)。
    - **Group (组)**：例如权限 6 (110 - RW)。
  - 管理命令：chmod (修改权限), chgrp (修改组)。

e.g chmod 761 game， 最高位表示onwer、中間位表示group、最低位表示public。

​	在Linux中，4＝Read、2＝Write、1＝Execute

故chmod 761 game => 7 = 4+2+1 所以onwer拥有所有權限

​		             => 6 = 4+2 所以group拥有對game的Read和write

​		             => 1 = 1 所以public拥有對game的Execute

chgrp G game 表示為game文件增加一个G群



> [!IMPORTANT]
>
> - 文件和文件系統的定義
>   - 文件系統的作用
> - 文件的屬性、FCB、結構
> - open、close等操作的原理
>   - open file table
>     - 每个進程都有
>     - 對於同一个文件、文件指針是每个進程獨立的，而文件內容共享
>     - 其中包含了文件指針、文件打開計數、文件在disk中的位置、訪問權限
> - 訪問文件的方式
>   - 順序
>     - Linux中使用cof（从文件开始处到当前位置的字节数）來表示offset
>   - 隨機（直接）
>     - Linux中通過lseek來修改cof來實現該訪問方式
>   - 索引（B＋樹）--先找索引再直接訪問
> - 目錄結構
> - chmod, chgrp

> [!WARNING]
>
> - 目录也是文件，也是用索引节点(inode)唯一标识，和普通文件不同的是，普通文件在磁盘里面保存的是文件数据，而目录文件在磁盘里面保存子目录或文件
>   - 目录是个文件，持久化存储在磁盘，而目录项是内核一个数据结构，缓存在内存
> - 目錄文件下存在多个目錄項，每个目錄項代表著文件名、索引節點號。通過索引節點號可找到索引節點，并通過該節點找到在disk中的文件數據
>
> <img src="/images/junior_first/OS/CH10-ex.png" style="zoom:25%;" />

