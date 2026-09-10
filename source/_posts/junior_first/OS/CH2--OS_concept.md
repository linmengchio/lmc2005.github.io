---
title: "OS: OS Concept"
date: "2026-01-04T11:52:05.000Z"
updated: "2026-01-04T11:52:05.000Z"
categories:
  - junior_first
  - OS
permalink: junior-first/os/ch2--os_concept/
source_file: junior_first/OS/CH2--OS_concept.md
---

## OS Concept

---

### Definition

OS is the management of system resource, is the most basic system software.



### Feature

1. Concurrency --> sequential
2. Shared resource
3. virtual
4. asynchronous



### Service

1. GUI
2. CLI



### Structure

1. Multiprogramming

- keep system busy
- job sceduling



2. Time-Sharing

- every process has dispensed a time fragment



### Operation

1. interuupt

- Hardware:

  - hardware interrupt

- Software:

  - trap
  - exception
  - System call


2. Dual-mode : switch between kernal mode and user mode



### 操作系統的初始化

1. **加電 (Power On)**：CPU 執行 ROM 裡的 **BIOS**。
2. **讀取 (Read)**：BIOS 將啟動盤的第一個扇區（**Boot Block**）讀入內存。
3. **執行 (Execute)**：CPU 跳轉去執行 Boot Block 裡的**引導程序 (Bootstrap Loader)**。
4. **加載內核 (Load Kernel)**：引導程序去硬盤裡找到 **操作系統內核**，把它搬到內存裡。
5. **移交 (Transfer)**：控制權交給內核，**操作系統正式啟動**