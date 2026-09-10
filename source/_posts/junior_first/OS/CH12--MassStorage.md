---
title: "OS: Mass Storage"
date: "2025-12-28T03:21:51.000Z"
updated: "2025-12-28T03:21:51.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch12--massstorage/
source_file: junior_first/OS/CH12--MassStorage.md
---

## Mass Storage

---

### 一、 Performence Measure of Disk

磁盤 I/O 的總時間主要由三個部分組成：**尋道時間**、**旋轉延遲**、**傳輸時間**＋controller overhead

- **average seek time**（平均尋道時間）：從最外圈到最內圈所用的時間除以2
  - 通常為最壞尋道時間的一半，一般在4-10ms之間
- **rotational latency**（平均周轉時間）：旋轉一圈所用的時間除以2
  - 旋轉一圈所需時間 = $60 / \text{RPM}$  (秒)
  - RPM是轉速/分
  - 若給出的是轉/秒則分子直接是1，直接除轉/秒即可
- **Transfer Time**：＝$\frac{\text{傳輸數據量}}{\text{傳輸速率}}$
  - 這里的傳輸速率指的是內部傳輸速率





### 二、 固態硬盤 (SSD) 及其優缺點

**SSD 基於 NAND Flash 技術**，與機械硬盤（HDD）有本質區別

**其調度算法普遍使用FCFS**

#### 1. 特性

- **讀寫單位**：以 **Page** 為單位進行讀寫（通常 4KB），以 **Block** 為單位進行擦除（Erase）。
- **寫入特性**：Page 只能寫一次，必須先擦除（Erase）才能再次寫入（先擦後寫），導致寫入比讀取慢且複雜。
- **調度策略**：因為沒有機械臂移動，**尋道時間為 0**。通常使用簡單的 **FCFS**（先來先服務）策略，並合併相鄰請求（Noop/Deadline scheduler）。

#### 2. 優點

- **速度快**：無尋道時間，隨機讀取速度極快，延遲低。
- **物理特性好**：無機械運動部件，抗震、靜音、低功耗。
- **讀取時間固定**：不受磁盤碎片影響。

#### 3. 缺點 

- **壽命限制**：Flash 顆粒有擦寫次數限制。
- **成本高**：單位容量價格高於 HDD。
- **寫入放大**：因為需要「先擦後寫」，小文件的隨機寫入性能不如讀取，且易受碎片影響。
- **數據恢復難**：一旦芯片損壞或電氣失效，數據極難恢復。



### 三、 Disk Schedule

**Algorithm**

1. FCFS

   - 按schedule queue的前後順序來一个个服務

     

2. SSTF

   - 每次選擇隊列中離當前位置最近的來服務

   - 轉向多，浪費時間

     

3. SCAN

   - 往一个方向走到頭後再轉向往另一方向走到最後一个元素（沿途服務）

   - 解決了starvation的問題

   - **注意：需知道磁頭當前移動方向，以及是否需要走到磁盤邊界**

     

4. C-SCAN

   - 類似 SCAN，但到達一端後，**直接快速返回起點**（返回途中不服務），然後重新開始單向掃描

     - 一開始向左動那就是到起點後直接返回終點

     

5. Lock/C-Lock

   - **SCAN/C-SCAN 的改進版。磁頭**只移動到最遠的請求處**就折返（不需要走到磁盤物理邊界 0 或 199）**



### 四、 其他知識點

#### 1. RAID 結構 (獨立磁盤冗餘陣列)

通過**並行**使用多個磁盤來提高**可靠性**和**性能**

- **RAID 0**：
  - **條帶化 (Striping)**。無冗餘，性能最高，並行讀寫。壞一個盤數據全丟。
- **RAID 1**：
  - **鏡像 (Mirroring)**。數據寫兩份。可靠性高，寫入性能受限（取決於慢的那個），成本高（空間利用率 50%）。
- **RAID 5**：
  - **塊交錯分佈校驗 (Block-Interleaved Distributed Parity)**。校驗信息分散在所有盤。**允許壞 1 塊盤**。空間利用率 `N/(N+1)`。
- **RAID 6**：
  - **P+Q 雙校驗**。可以**允許壞 2 塊盤**。

#### 2. 磁盤管理

- **低級格式化 (Physical Formatting)**：劃分扇區，填寫頭尾信息（ECC）。通常出廠已做。

- **高級格式化 (Logical Formatting)**：創建文件系統（如 NTFS, EXT4），建立空閒表和根目錄。

- **引導塊 (Boot Block)**：存放引導程序（Bootstrap loader），用於加載 OS 內核。

  

#### 3. 交換空間 (Swap Space)

- 作為內存（DRAM）的擴展（虛擬內存）。
- 通常位於單獨的磁盤分區。
- Linux 使用 Swap map 來管理。

#### 4. 磁盤連接方式

- **Host-attached**: SATA, USB, NVMe (本地連接).
- **NAS (Network-Attached Storage)**: 通過網絡（TCP/IP）訪問，使用 NFS/CIFS 協議（文件級別）。
- **SAN (Storage-Area Network)**: 專用存儲網絡，服務器看到的是邏輯磁盤塊（塊級別）。