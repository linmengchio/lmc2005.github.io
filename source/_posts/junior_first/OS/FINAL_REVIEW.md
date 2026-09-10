---
title: "OS: 操作系統期末複習"
date: "2026-01-05T07:35:25.000Z"
updated: "2026-01-05T07:35:25.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/final_review/
source_file: junior_first/OS/FINAL_REVIEW.md
---



---

## Operator System

---

######  1   Basic Concept

###### 1.1   Definition

​	opertor system is a **basic system software**, it is a **system resource manager**

###### 1.2   Service

​	OS provide a **interface between user and physical hardware**

1. CLI
2. GUI

###### 1.3   Structure

1. **Multiprogramming**
2. Time-Sharing system

###### 1.4   operation

1. Interrupt
   1. software
      1. system call
      2. trap
      3. Exception

   2. hardware

2. Dual-mode

   switch mode between kernel and user



###### 2   Process

###### 2.1   Process concept

###### 2.1.1   Definition

​	Process is a **running program**, and it is smallest **unit of resource allocation**

**Process entity = PCB + code segment + data**

###### 2.1.2   PCB

​	PCB is the **unique identification** of Process, if a process was killed, the following PCB also killed.

###### 2.2   States of Process *

​	There has five states, including **new**, **ready**, **waiting**, **running**, **terminated**

<img src="/images/junior_first/OS/images/CH3-2.png" style="zoom:25%;" />

###### 2.3   Process Switch

​	Save current process into PCB (running -> waiting), and reload others process (waiting -> running)

###### 2.4   Process Schedule *

###### 2.4.1   the queue of process scheduling

​	we will preserve 3 queue, including **job**, **device**, **ready queue**.

###### 2.4.2   Multiple programming degree

​	The **maxmium** numbers of **process** that was **admitted in memory**

###### 2.4.3   LTS

​	LTS decide who can **put into** the **ready queue from job queue**

When $M < MMPD$, LTS is working, it will put a process into ready queue from job queue head

=> $M=m+\text{ready\_queue}+\text{device\_queue}$   *(m is the number of process which is allocated CPU)*

###### 2.4.4   STS

​	STS deicde which can **put into the CPU from ready queue**

<img src="/images/junior_first/OS/images/CH3-3.png" style="zoom:30%;" />

###### 2.5   Operations of Process

1. fork : create a new process,  return **value = 0 signify it is a son process** else if > 0 that is father process.
2. wait : father process is waiting his son process finished, it will return state and pid (son process).
3. exec : loading new data into memory
4. abort : father kill the son process
5. exit : father kill itself

*Zombie, Orphan are the two state of son process*

###### 2.6   Interprocess Communication (IPC) *

1. Shared memory**(in user mode)**
2. Massage passing**(in kernel mode)**
   1. OS must provide ***send()*** and ***receive()***  methods for every process to communicate



###### 3   CPU scheduling

###### 3.1   CPU criteria *

1. CPU utilization : $\frac{user_{process} + complie_{time}}{T} * 100\%$
2. Throughout : the number of processes completed over the time
3. Turnarround time : a process lifecycle
4. response time : the arrival time until the time of the first CPU is allocated
5. waiting time : there is the sum of no CPU allocated time

###### 3.2   Scheduling algorithm *

1. FCFS

2. SRTF(preemptive)/SJF

   always distribute CPU to a process **which has a smallest burst**

3. Priority

4. Round Robin

   average distribute, one by one. fixed time quantum

5. MLQ

6. MLFQ

   the queues can realize differently algorithm

7. HRRF

   propogation of response = 1 ＋waiting time/CPU burst

   the **higher propogation** of response has a **higher priority**

###### 3.3   Real-System

- Hardware real time : system promise it can finish the task before the deadline.
- Software real time : system don't promise it can finish.



###### 4   Synchronization *

###### 4.1   Bounded Buffer Problem

~~~c
semaphore mutex = 1
semaphore empty = n # 空位數量
semaphore full = 0 # 已占的位的數量

void producer(){
  do{
    wait(empty);
    wait(mutex);

    # produce

    signal(mutex);
    signal(full);    
  }while(1)
}

void comsumer(){
  do{
    wait(full);
    wait(mutex);

    # consume

    signal(mutex);
    signal(empty); 
  }while(1)
}
~~~

###### 4.2   Reader-Writer Problem

~~~c
semaphore mutex = 1; #  讀讀互斥
semaphore wrt = 1;  # 讀寫互斥
int readercount = 0;

void reader(){
  wait(mutex);
  readercount++;
  
  if (readercount == 1){
    wait(wrt);
  }
  signal(mutex);
  
  # READ DATA
  .
  .
  .
  # Finisher READ DATA
  
  wait(mutex);
  readcount--;
  
  if (readcount == 0){
    signal(wrt);
  }
     siganl(mutex);
}

void writer(){
  wait(wrt);
  # WRITE DATA
  siganl(wrt);
}

~~~

###### 4.3   Dining Philosophers Problem

~~~c
enum{thinking, eating, hungry} state[N];	//每个哲學家所处的狀態
semaphore mutex;	//控制桌上任一時刻只能有一人拿或放
semaphore self[N];	//判斷哲學家是否兩邊餐具都拿起，可以吃飯了

for (i=0; i<N; i++){
      self[i] = 0
      state[N] = thinking
}

void pickup(int i){
    wait(mutex);
    state[i] = hungry;
    test(i);
    signal(mutex);
    wait(self[i]);
}

void test(int i){
        if (state[(i+N-1) % N] != eating && state[(i+1) % N] != eating && state[i] == hungry){
        state[i] = eating;
        signal(self[i]);
    }
}

void putdown(int i){
      wait(mutex);
      state[i] = thinking;
    
    test((i+N-1) % N);
    test((i+1) % N);
    signal(mutex);
}

void philosopher(int i){
      while(true){
      thinking();
      pickup(i);
      eating();
      putdown(i);
   }
}
~~~

###### 4.4   Sleeping Barber Problem

~~~C
semaphore mutex = 1;
semaphore customer = 0;
semaphore barber = 0;
int cus_count = 0;

void customer(int N){
      wait(mutex);
      if (cus_count < N){
          cus_count++;
          signal(customer);
        signal(mutex);

          wait(barber);
    }
      else{
          signal(mutex);
    }
}

void barber(){
      wait(customer);
      
      wait(mutex);
      cus_count--;
      signal(mutex);
  
      signal(barber);
}
~~~



###### 5   Deadlock

###### 5.1   the four conditions of deadlock

1. **mutual exclusive**
2. **Non-preemptive**
3. **holding and waiting**
4. **circular wait**

###### 5.2   Avoidance of deadlock

###### 5.2.1   Resource allocation graph algorithm

only applys to the resource which has only one instance

進程以圓形表示，資源以矩形表示，圖中需畫出資源分配情況以及未來可能請求的資源（模擬）（用虛線），若存在環則說明可能會導致deadlock，所以系統會reject請求從而避免了deadlock的發生

###### 5.2.2   Banker's Algorithm *

1. Safety algorithm：

   Step1: 定义 Work (可用资源) 和 Finish (进程是否已结束) 向量。初始化 Work=Available（当前系统空闲/可用资源）；初始化所有 Finish[i]=false。

   

   Step2: **循环**寻找一个进程 $P_i$ 满足以下**两个条件**

   ​	(a) Finish[i]=false（进程 $P_i$ 尚未结束）

   ​	(b) Needi≤Work（$P_i$ 尚需要的资源 ≤ 当前可用资源）

   如果找不到这样的 i，则跳到 Step 4。

   

   Step3: **如果找到 $P_i$**，则

   ​	Work=Work+$Allocation_i$；（**模拟 Pi 结束并释放其占有的资源**）

   ​	Finish[i]=true；

   返回 Step 2。（**继续考察其他未结束的进程**）

   

   Step4: 如果**所有** Finish[i]==true（即所有进程都能安全地完成执行），那么系统处于 **安全状态**；否则，系统处于**不安全状态**。

   即找出了一个执行顺序，使得所有进程都能完成。

2. Resource request algorithm：

   $Request_i[j] = k$ 進程i請求k个資源類型為j的實例

   Step1: check $Request_i[j]$ <= Need[i, j] if yes, keep going. if not, return 

   Step2: check $Request_i[j]$ <= Available[j] if yes, keep going. If not, return

   Step3: 給j分配資源，Available[j] = Available[j] - $Request_i[j]$

   ​				 Allocation[i, j] = Allocation[i, j] + $Request_i[j]$

   ​				 Need[i, j] = Need[i, j] - $Request_i[j]$

   Step4: use safety algorithm to check the state. if the state is safety, allocate resources, else P_i must wait and restored the old resource-allocation state.

###### 5.3   Detection of deadlock

###### 5.3.1   for one instance in recource

​	Recource allocation graph change to **waiting graph**, if the waiting graph exists a cycle, that is deadlock.

<img src="/images/junior_first/OS/CH7-7.png" style="zoom:50%;" />

###### 5.3.2   for many instances in resource *

​	Step1: initialize Work = Available

​	Step2: **循環**找出所有Finish[i] = false && $Request_i$ <= Work

​	Step3: 更新Work以及Finish

​	Step4: 若存在一个Finish[i] 為false，則系統处於死鎖狀態

若找不出一个序列使用所有Finish都為True，則系統就是deadlock了

***本質上與安全狀態檢測算法一樣，差別在於一个用Need，一个用Request***

***死鎖檢測是事已發生，檢查當前是否已死鎖。死鎖避免是模似分配資源，預測是否分配後是安全狀態，是預測***



###### 6   Memory Management

###### 6.1   Memory Allocation Methods

1. fixed size allocation 
2. MVT(可變分區)：以hole為unit來分配

###### 6.2   Dynamic Storage-Allocation Problem

1. First-fit：遇到第一个可用的hole就給它分
2. Best-fit：遍歷所有的hole，選一个能滿足需求且容量最小的
3. Worst-fit：遍歷所有hole，選一个滿足需求且最大的

*優劣分析：*

1. **First-fit** 雖然會留下較大的剩餘碎片，但其搜尋成本最低。

2. **Best-fit** 雖然搜尋成本較高（通常），但它能最小化每次分配後的浪費，使記憶體使用更緊湊。

3. **Worst-fit** 策略的本意雖好，但在實踐中往往導致記憶體被分割成太多難以利用的中等大小碎片，且每次都需要完整的搜尋，效率最低。

###### 6.3   Paging *

​	允許一个進程的物理空間可以是不連續的。將物理memory分割成固定大小的塊，稱為**頁框**，Logical Memory（即進程的空間）被分割成與頁框大小相同的塊，稱為**頁 (pages)**

**邏輯地址與物理地址間的轉換（由MMU負責）**

CPU 產生 (p, d) → 使用 p 查頁表（轉換為10進制，找其對應的index） → 得到頁框號 f → 物理地址 = f＋d

<img src="/images/junior_first/OS/CH8-1.png" style="zoom:33%;" />

######  6.3.1   慢表與快表（TLB）

​	慢表是存儲在memory中，而TLB是存儲在CPU中的，查詢的速度要比慢表快得多，為加快查詢效率而引入的。

在查一个頁的頁框號時，會**先查TLB**，若**命中則直接**可以拿到頁框號去**訪問內存**了，**否則**才去**查慢表**再去內存找數據

###### 6.3.2   性能評估

**EAT（有效訪問時間）**

TLB命中：總存取時間 ＝ TLB 查詢時間 ϵ + 實際數據/指令的memory access

TLB未命中：總存取時間 ＝ TLB 查詢時間 ϵ + 頁表memory access + 實際數據/指令memory access

*EAT=(α×命中用時)+((1−α)×未命中用時)*

###### 6.3.3   二級頁表

​	一級頁表中的內容就是二級頁表所在的地方，從二級頁表中得到的內容才是真正的頁框號。先算**二級、一級頁表的條目數**來推出所占的位數，之後將CPU給出的邏輯地址按位數分割成三个部分  **（一級頁表index｜二級頁表index｜offset）**，一級頁表index中的**內容為二級頁表**，在**二級頁表上使用二級頁表index**得出真正的**頁框號**，將頁框號和offset拼接得到物理內存地址

<img src="/images/junior_first/OS/F-1.png" style="zoom:45%;" />

###### 6.4   Virtual Memory *

​	當運行一个進程時，只會**load入部分**必要的數據，隨後CPU在執行進程時遇到了个邏輯地址便會去查頁表，若該頁的**有效位為1則到物理內存中調入**，若**為0則會報缺頁異常**（即該數據不在物理內存當中，要到disk中調）

*當內存要滿時會將不常用的換出*

###### 6.4.1   page fault trap

​	當頁表中的有效位為0時，系統會去处理 page fault **trap** ，处理流程如下：

1. 判斷該地址是否合法（基於PCB的內部表）
2. 不合法直接terminated該進程，合法則進行接下來的換頁操作
3. 若**內存中還有空間**，則直接將**數據從disk中換入內存**。**否則執行page replacement**來換出頁面并換入需要的頁
4. **更新頁表映射**
5. **重新執行**導致缺頁的指令

###### 6.4.2   page replacement

​	***頁替換算法***：

1. FIFO：換掉目前queue中最早來的

2. OPT：將**之後最長的一段時間沒有用到**的頁換出

3. LRU：將**過去**一段時間中**最長時間沒被用到的頁**換出

4. Second Chance Algorithm：維護一个FIFO隊列，隊列中的每个page有一个**访问标志位**，當該頁已在內存中且被再次訪問時標志位會被設為1（**第一次load到內存中時標志位為0**），當需要換出一个頁時，查看隊頭，若其標志位為1則設為0并加到隊尾，不斷檢查新的隊頭，若有**隊頭元素標志位為0則直接被換出**。

   *新進來的永遠都是排隊尾，即使是隊頭的被替換，會整體往前挪後新元素才從尾進入*



###### 7   File System

###### 7.1   concept

1. File：存储在二級存储设备（如硬盘、SSD）上的**逻辑数据集合**
   1. 文件一般使用流式結構

1. File system：负责在二級存储设备（如硬盘、SSD）上以**一种高效、有序且可靠的方式**来**存储、组织、管理和检索**数据
   1. *隐藏了不同存储设备的物理差异，提供统一的访问接口（如 read, write）*

######  7.2   FCB（文件控制块）

​	FCB記錄了文件的各種信息，但**不包含文件名**

在Unix/Linux系統中，使用***inode***來實現了這个FCB，其中包含了文件的所有元數據，inode是可以共享的，即多个進程打開同一个文件

###### 7.3   目錄

​	目錄文件中存放了多个**目錄項**（Directory Entry），每个目錄項包含了**inode及其文件名**

###### 7.4   Open-file Table

​	當執行open操作時，系統為了加快讀寫效率，引入了**System-wide Open-file Table**以及**Per-process Open-file Table**

- 系統文件打開表是整个系統中只有一張，用於記錄**所有**被打開過的文件的 **inode 信息**以及其對應的**File pointer**（每个進程獨有）
  - 表中包含了**指向inode的指針**、**file pointer**、**訪問模式**、**计数**
  - 文件打开计数 (Open count)：最后一个进程关闭文件（count = 0）後從table中remove該條目
  
- 進程文件打開表則是每个進程獨有的（在PCB中），它只存一個**指針**，指向系統級表中的對應條目

###### 7.5   File pointer

​	記錄當前讀寫到了文件的第幾個字節，**它存放在系統級打開文件表中**

###### 7.6   文件的訪問方式

1. 順序訪問
2. 隨機訪問：直接跳转到文件的任意块
3. 索引訪問：先查索引再訪問

###### 7.7   文件掛载

​	文件系統必須先**掛载了才能訪問**

###### 7.8   Protection

###### 7.8.1   用戶權限

e.g **chmod 761 game**， **最高位表示onwer**、**中間位表示group**、**最低位表示public**。

​	在Linux中，4＝Read、2＝Write、1＝Execute

故chmod 761 game => **7 = 4+2+1** 所以**onwer拥有所有權限**

​		             => **6 = 4+2** 所以**group拥有對game的Read和write**

​		             => 1 = 1 所以public拥有對game的Execute

chgrp G game 表示為game文件增加一个G群



###### 8   Implement File System

###### 8.1   Layer File System

<img src="/images/junior_first/OS/CH11-1.png" style="zoom:33%;" />

- logical file system：提供給用戶訪問文件的接口，定義文件屬性、操作等
- File organization module：將logical block映射為physical block，disk空閑空間分配與管理
- Basic file system：生成指令發送至驅動硬件去完成read/write等操作
- IO Control：接收指令與物理地址，并完成對應的操作

###### 8.2   Linux下的文件系統

- 虚拟文件系统(VFS)：提供API
- 映射層：利用 inode 確定數據在磁盤上的邏輯地址
- 通用块層
- IO調度層
- 块设备驱动层

###### 8.3   文件系統的實現

###### 8.3.1   disk層面

1. BootBlock
2. Superblock
3. Inode

###### 8.3.2   memory層面

1. 系統文件打開表
2. 進程文件打開表
3. 掛载表
4. 目錄結構緩存

###### 8.4   文件在disk中的組織方式

###### 8.4.1   連續分配

​	為一个文件分配disk中一块連續的存儲空間

###### 8.4.2   鏈式分配

​	使用鏈表的方式將disk中為該文件所分配的每个block串起。

**FAT優化**：相當於用一个表存下disk中所有鍵表的起始地址，但仍然需要從頭開始找（但是該表是在內存中的，所以順序找很快就能找到，普通沒有FAT的需要在disk中去遍歷，需要多次IO），故**引入了FAT之後支持隨機訪問**

##### 8.4.3   索引分配

​	將所有塊指針集中在一個**索引塊 (Index Block)** 中

###### 8.5   空閒空間管理 *

1. **bit vector**：使用一个一維向量來表示哪个block被占用或空閒，**1為空閒，0為已占**
   1. **第一个空閒的块在disk中的位置為：**每个字中所含的位數*總共有多少个位數全0的字＋第一个1所在的位置（它在字中的索引，由0開始）
   1. 該方法會帶來比較大的內存開銷，因為要存下這个bit vector
2. link list：用一个鏈表將所有空閒空間串起來，鏈表頭存在memory中
3. grouping：
   - 將n个空閒的block分組，它們在disk中可能是連續的也可能是相鄰的
   - 每組的一第一个block保存其組內所有block的地址 
   - 每組的最後一个block保存了其下一組的所有block的地址
4. counting：
   - 空闲空间列表中的每个条目记录该组中第一个块的地址及该组内空闲块的数量
   - 同一組的空間是連續的且分配時可連續分配
   - 使用first、best、worst fit 等的方法來分配

**文件系統（如 Unix UFS）在磁盤上的佈局順序**

- `[ Boot Block ]` $\rightarrow$ `[ Superblock ]` $\rightarrow$`[ Free Space Management ]` $\rightarrow$`[ Inode/FCB Table ]` $\rightarrow$ `[ Root Directory ]      `$\rightarrow$ `[ Data Blocks ]`



###### 9   Mass Storage

###### 9.1   Performence Measure of Disk *

​	***平均IO時間 ＝ 平均尋道時間 ＋ 平均周轉時間 ＋ 傳輸時間 ＋ controller overhead***

- **平均尋道時間**：從最外圈到最內圈所用的時間除以2
- **rotational latency**（平均周轉時間）：旋轉一圈所用的時間**除以2**
  - 旋轉一圈所需時間 = $60 / \text{RPM}$  (秒)
  - RPM是轉速/分
  - 若給出的是轉/秒則分子直接是1，直接除轉/秒即可
- **Transfer Time**：＝$\frac{\text{傳輸數據量}}{\text{傳輸速率}}$
  - 這里的傳輸速率指的是內部傳輸速率

###### 9.2   SSD的優缺點

優：速度快、物理特性好、讀取時間固定

缺：壽命限制、成本高、寫入放大、數據恢復難

###### 9.3   Disk Schedule *

1. FCFS
2. SSTF
3. SCAN
   - 往一个方向走到頭後再轉向往另一方向走到最後一个元素（沿途服務）
   - 解決了starvation的問題

   - **注意：需知道磁頭當前移動方向，以及是否需要走到磁盤邊界**
4. C-SCAN
   - 類似 SCAN，但到達一端後，**直接快速返回起點**（返回途中不服務），然後重新開始單向掃描

     - 一開始向左動那就是到起點後直接返回終點
5. Lock/C-Lock
   - **SCAN/C-SCAN 的改進版。磁頭**只移動到最遠的請求處**就折返（不需要走到磁盤物理邊界 0 或 199）**

###### 9.4   RAID結構

通過**並行**使用多個磁盤來提高**可靠性**和**性能**

- **RAID 0**：
  - **條帶化 (Striping)**。無冗餘，性能最高，並行讀寫。壞一個盤數據全丟。
- **RAID 1**：
  - **鏡像 (Mirroring)**。數據寫兩份。可靠性高，寫入性能受限（取決於慢的那個），成本高（空間利用率 50%）。
- **RAID 5**：
  - **塊交錯分佈校驗 (Block-Interleaved Distributed Parity)**。校驗信息分散在所有盤。**允許壞 1 塊盤**。空間利用率 `N/(N+1)`。
- **RAID 6**：
  - **P+Q 雙校驗**。可以**允許壞 2 塊盤**。



###### 10   經典例題

###### 10.1   文件系統例題1

​	樹狀結構求文件容量

<img src="/images/junior_first/OS/F-2.png" style="zoom:50%;" />

###### 10.2   文件系統例題2

​	樹狀結構求讀取某个字節位置所用的IO次數

<img src="/images/junior_first/OS/F-3.png" style="zoom:50%;" />

###### 10.3   文件系統例題3

​	訪問目錄中的數據所用的IO次數

<img src="/images/junior_first/OS/F-4.png" style="zoom:50%;" />
