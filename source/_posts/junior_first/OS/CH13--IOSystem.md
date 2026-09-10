---
title: "OS: IO System"
date: "2025-12-28T07:06:50.000Z"
updated: "2025-12-28T07:06:50.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch13--iosystem/
source_file: junior_first/OS/CH13--IOSystem.md
---

## IO System

---

### 一、 I/O 系统架构与概览 (Overview & Architecture)
*   **分层架构 (Layered Architecture)**：
    
    *   **用户空间 (User Space)**：应用程序发起 I/O 请求（如 `open`, `read`, `write`）。
    *   **内核 I/O 子系统 (Kernel I/O Subsystem)**：负责通用的 I/O 调度、缓冲 (Buffering)、缓存 (Caching)、错误处理等。
    *   **设备驱动程序 (Device Driver)**：隐藏特定硬件的细节，为内核提供统一接口。
    *   **设备控制器 (Device Controller)**：硬件部分，包含寄存器（状态、控制、数据输入/输出），负责控制物理设备。
    *   **物理设备 (Device)**：如磁盘、键盘、显卡。
    
* **Linux 的特点**：在 Linux 中「一切皆文件」，驱动程序在内核空间运行，通过 `/dev` 目录下的设备文件（主设备号/次设备号）与用户交互。

  

### 二、 I/O 硬件基础 (I/O Hardware)
* **通信方式**：设备通过**端口 (Port)** 或 **总线 (Bus)**（如 PCI, PCIe, SCSI, USB）与计算机通信。

*   **控制方式**：
    1.  **I/O 指令 (Direct I/O)**：CPU 使用专门指令访问设备端口。
    2.  **内存映射 I/O (Memory-mapped I/O, MMIO)**：将设备控制器的寄存器映射到内存地址空间，CPU 像读写内存一样控制设备。优点是效率高，避免多次缓存。
    
*   **数据传输控制模式**：
    1. **轮询 (Polling)**：CPU 不断检查设备状态，浪费 CPU 资源。
    
    2. **中断 (Interrupt)**：设备准备好后发送中断信号通知 CPU，效率较高。
    
    3. **DMA (直接内存访问)**：用于大数据块传输（如磁盘），设备直接与内存交换数据，减少 CPU 干预。
    
       

### 三、 I/O 设备分类与接口 (Application I/O Interface)
*   **块设备 (Block Devices)**：
    *   以块（Block）为单位传输（如硬盘）。
    *   支持随机访问 (`seek`)。
    *   支持内存映射文件。
    *   通常使用文件系统接口或原始 I/O (Raw I/O)。
    
*   **字符设备 (Character/Stream Devices)**：
    *   以字节流为单位传输（如键盘、鼠标、串口）。
    *   不支持随机访问，通常只支持顺序读写 (`get`, `put`)。
    
* **网络设备**：使用 Socket 接口（`select`, `poll`）。

* **时钟与定时器**：用于调度、缓冲区刷新等。

  

### 四、 I/O 模式 (I/O Modes)
1. **阻塞 I/O (Blocking I/O)**：进程挂起，直到 I/O 完成（大多数 OS 默认）。

2. **非阻塞 I/O (Non-blocking I/O)**：I/O 请求立即返回，进程继续执行（通常配合轮询或多线程）。

3. **异步 I/O (Asynchronous I/O)**：请求立即返回，当 I/O 完成后系统通知进程。

4. **向量 I/O (Vectored I/O)**：如 `readve()`，一个系统调用完成多个缓冲区的读写（Scatter-Gather），提高原子性和效率。

   

### 五、 内核 I/O 子系统功能 (Kernel I/O Subsystem)
这是操作系统内核处理 I/O 的核心职责：
1. **I/O 调度 (Scheduling)**：重新排列 I/O 请求顺序（如电梯算法），以提高效率和公平性。

2. **缓冲 (Buffering)**：
   *   解决设备与 CPU 的**速度不匹配**（如磁盘慢、内存快）。
   *   解决**数据传输大小不一致**（如网络分片）。
   *   维持应用程序的“复制语义”（Copy semantics）。

3. **缓存 (Caching)**：保存数据副本在高速存储中，以提高访问速度。

4. **假脱机 (Spooling)**：
   *   针对**独占设备**（如打印机）。
   *   在磁盘上建立缓冲区（虚拟设备），拦截输出形成队列，由守护进程（Daemon）控制实际打印，实现多进程“并发”使用打印机。

5. **错误处理与保护**：处理读写错误，确保 I/O 指令只能通过系统调用执行（特权指令）。

   

### 六、 I/O 请求的生命周期 (Life Cycle of An I/O Request)
描述了一个 `read()` 操作的完整流程（考点）：
1.  **用户进程**发起 `read()` 系统调用。
2.  **内核**检查权限，若数据在缓存中则直接返回。
3.  若不在缓存，**进程阻塞 (Blocking)**，请求进入等待队列。
4.  **I/O 子系统**调度请求，调用相应的**设备驱动程序**。
5.  **驱动程序**分配缓冲区，向**设备控制器**寄存器写入命令。
6.  **设备控制器**操作硬件（如磁盘读取），通过 **DMA** 将数据传入内存。
7.  传输完成后，产生**中断 (Interrupt)**。
8.  **中断处理程序**通知驱动程序，驱动通知内核 I/O 子系统。
9.  **内核**将数据从内核缓冲区复制到用户空间，将进程状态改为**就绪 (Ready)**。
10. **进程**被重新调度执行。