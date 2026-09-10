---
title: "Big_Data: 大數據自測答題與訂正"
date: "2026-01-06T13:05:54.000Z"
updated: "2026-01-06T13:05:54.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/untitled/
source_file: junior_first/Big_Data/Untitled.md
---

test1

?

?

D

B

C

ABD

B

B

B

B

test2

D

B

A

A

C

D

C

C

D What is lambda架構

C

test3

C

C

B

B

D

B

**B  Shuffle 是連接 Map 和 Reduce 的橋樑，涵蓋了 Map 端的輸出分區、排序、溢寫，以及 Reduce 端的數據拉取（Copy）、合併（Merge）、排序等核心操作**

**C  Spark 常見的運行模式有 Local、Standalone、YARN、Mesos 和 Kubernetes**

**C   Map Task 的內部流程通常包括：Read（讀取）、Map（處理）、Collect（寫入環形緩衝區）、Spill（溢寫/排序）、Merge（合併/Combine）。Shuffle通常指代從 Map 輸出到 Reduce 輸入的整個數據重分發過程（或者是 Reduce 端的 Copy 階段），它不被視為 Map Task 內部的單一計算階段**

B





**1. Kafka在消息系統中，根據接收者可能收到的重複消息的次數，將消息傳遞語義分為三種模式，其中，發送者發送後立即返回，不關心接收者是否收到這種模式是（ ）**

- **答案：B. at most once**

- **解析：**

  **At most once（至多一次）：** 消息可能會丟失，但絕不會重複發送。這對應於“發送後即忘（Fire-and-forget）”的模式，生產者發送消息後不等待確認。

  **At least once（至少一次）：** 消息絕不會丟失，但可能會重複。這是 Kafka 的默認行為（配合重試機制）。

  **Exactly once（精確一次）：** 消息僅傳輸一次且不丟失。

  

**2. 在Kafka中，每條數據被稱為“消息”，每條消息表示為一個三元組，該三元組不包括（ ）**

- **答案：C. message**
- **解析：**在 Kafka 的數據模型中，一條記錄（Record）或消息通常由 **Topic（主題）**、**Key（鍵，可選）** 和 **Value（值/消息體）** 組成（當然還有時間戳等）。題目問的是三元組的構成成分。A 是所屬主題，B 是分區鍵，D 是實際數據負載。C 選項“message”通常指代這個整體對象或與 D 選項“value”混用。在這裡，既然 D（value）已經存在，那麼 C（message）作為一個獨立的組成字段名稱是不準確的，或者說它就是整體的名稱，而不是部分



**10. 以下哪項是 ZooKeeper 與 YARN 在 Hadoop 生態中的關係？（ ）**

- **答案：D. ZooKeeper為YARN提供協調與高可用能力**
- **解析：**在 YARN 的高可用（HA）架構中，ZooKeeper 用於處理 ResourceManager 的狀態存儲和 Active/Standby 選舉（Leader Election），防止單點故障。A 錯誤，YARN 數據存儲不依賴 ZK。B、C 錯誤，它們不是互相替代的關係



**圖9：關於Lambda架構的設計原理，下列哪一項描述存在錯誤？ （）**

- **答案：C. 服務層在響應查詢時，會優先使用流式處理層的結果，因為其計算能力更強，能執行更複雜的邏輯。**

- **解析：**Lambda架構的服務層（Serving Layer）在響應查詢時，是**合併**批處理層（Batch Layer）和速度層/流處理層（Speed Layer）的結果。引用流處理層結果的原因不是因為其“計算能力更強”或“邏輯更複雜”，而是因為它包含**最新**的實時數據（填補批處理的時間窗口延遲）。實際上，批處理層通常負責處理更復雜的全量歷史數據計算。

  

**圖10：關於Flume的“插拔式軟件架構”，下列哪一項描述最符合其核心含義 （）**

- **答案：B. 其核心組件（如Source、Channel、Sink）可通過配置靈活替換或擴展。**

- **解析：** “插拔式”在軟件架構中指的是組件之間的低耦合，可以通過修改配置文件輕鬆更換不同的數據源（Source）、緩衝通道（Channel）或輸出目的地（Sink），而無需修改代碼

  

Lambda 架構將系統分為三層：**Batch Layer（批處理層）**、**Speed Layer（速度層）** 和 **Serving Layer（服務層）**

假設一個電商網站要統計「某商品的總銷量」：

1. **數據進入：** 用戶下單，數據同時發送給 Batch Layer 和 Speed Layer。
2. **Batch Layer：** 每天凌晨運行一次，計算「截止到昨天24:00的歷史總銷量」，存入數據庫。
3. **Speed Layer：** 實時接收訂單，計算「今天0:00到現在這一刻的實時銷量」，存入內存或緩存。
4. **Serving Layer（用戶查詢）：** 用戶刷新頁面。系統讀取 Batch View（例如：10,000單）。系統讀取 Speed View（例如：50單）。**合併返回：** 10,050單