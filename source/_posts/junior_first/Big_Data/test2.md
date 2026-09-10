---
title: "Big_Data: 大數據技術基礎 期末考試卷（B卷）"
date: "2026-01-06T12:00:23.000Z"
updated: "2026-01-06T12:00:23.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/test2/
source_file: junior_first/Big_Data/test2.md
---

這是一份**大數據技術基礎 期末考試卷（B卷）**。

這份試卷的側重點與A卷有所不同，旨在覆蓋教學內容中A卷未涉及的知識點（如數據產生階段、序列化、Storm可靠性機制、Spark運行模式、NoSQL具體類型等），同時保留了核心架構的考核。同樣包含15%的擴展內容。

---

# 大數據技術基礎 期末考試卷（B卷）

**課程名稱：** 大數據技術基礎
**適用專業：** 計算機科學與技術 / 數據科學
**考試時間：** 120分鐘
**學生姓名：** \_\_\_\_\_\_\_\_\_\_  **學號：** \_\_\_\_\_\_\_\_\_\_

---

### 一、單項選擇題（每題 2 分，共 20 分）

1.  **在大數據產生的三個階段中，數據伴隨運營活動產生，被動記錄在數據庫中的階段是？**   B	錯！ A才是被動的，用戶是主動的
    A. 運營式系統階段
    B. 用戶原創內容 (UGC) 階段
    C. 感知式系統階段
    D. 認知智能階段

2.  **科學研究的第四範式（The 4th Paradigm）是指？**  D
    A. 實驗科學 (Empirical)
    B. 理論科學 (Theoretical)
    C. 計算科學 (Computational)
    D. 數據密集型科學發現 (Data Exploration)

3.  **關於Kafka的架構設計，Consumer（消費者）獲取數據的方式是？**   B
    A. Broker 主動 Push 給 Consumer
    B. Consumer 主動從 Broker Pull
    C. NameNode 調度分配
    D. 兩者通過 Zookeeper 同步複製

4.  **在Spark中，下列哪個操作屬於Transformation（轉換）算子，且具有「惰性執行」的特點？**   C
    A. reduce
    B. saveAsTextFile
    C. filter
    D. count

5.  **Google提出的資源管理系統發展歷程中，第三代（Shared State）架構的代表是？**   C
    A. Borg
    B. Mesos
    C. Omega
    D. Kubernetes

6.  **關於HDFS的NameNode，下列描述錯誤的是？**   B
    A. 管理文件系統的命名空間（元數據）
    B. 存儲實際的數據塊（Data Block）
    C. 處理客戶端的讀寫請求
    D. 維護文件到數據塊的映射關係

7.  **Storm為了保證數據的可靠性，採用了什麼機制來追蹤消息是否被完整處理？**   C
    A. 寫前日誌 (WAL)
    B. Checkpoint 機制
    C. Acker 機制 (異或校驗)
    D. 副本複製機制

8.  **（擴展內容）在大數據架構中，Kudu 數據庫的主要定位是？**    C
    A. 替代 Redis 做緩存
    B. 替代 HDFS 做文件存儲
    C. 介於 HDFS（高吞吐）和 HBase（隨機讀寫）之間，支持快速掃描和更新
    D. 專門用於存儲圖數據

9.  **NoSQL數據庫中，MongoDB 屬於哪種數據模型？**   C
    A. 鍵值存儲 (Key-Value)
    B. 列族存儲 (Key-Column)
    C. 文檔存儲 (Key-Document)
    D. 圖存儲 (Graph)

10. **Spark Streaming 與 Storm 的主要區別在於 Spark Streaming 採用了什麼處理模式？**  B
    A. 單條記錄實時處理
    B. 微批處理 (Micro-batch)
    C. 離線批處理
    D. 存儲過程處理

---

### 二、多項選擇題（每題 4 分，共 20 分，多選、錯選不得分）

1.  **大數據帶來的思維轉變主要體現在哪些方面？**   ABC
    A. 全樣而非抽樣
    B. 效率而非精確
    C. 相關而非因果
    D. 存儲而非計算

2.  **MapReduce 框架為了解決分佈式環境下的性能和可靠性問題，引入了哪些關鍵技術？**   AB
    A. 數據本地性 (Data Locality)
    B. 推測執行 (Speculative Execution)
    C. 內存計算 (In-Memory Computing)
    D. 實時流處理

3.  **下列哪些屬於常用的數據序列化框架？**   ABC
    A. Thrift
    B. Protocol Buffers
    C. Avro
    D. Log4j

4.  **關於 YARN 的調度器，下列說法正確的有？**   ABC
    A. YARN 支持多租戶資源調度
    B. CapacityScheduler 是 Yahoo! 開源的，旨在最大化集群吞吐量
    C. Fair Scheduler 是 Facebook 開源的，旨在保證任務間的公平性
    D. YARN 只能調度 MapReduce 任務，不能調度 Spark 任務

5.  **（擴展內容）關於 Lambda 架構，下列描述正確的有？**   ?
    A. 包含 Batch Layer（批處理層）、Speed Layer（速度層）和 Serving Layer（服務層）
    B. 旨在同時解決高延遲的批處理和低延遲的流處理問題
    C. 缺點是需要維護兩套代碼邏輯（批處理和流處理）
    D. 完全摒棄了 Hadoop 生態系統

---

### 三、簡答題（每題 8 分，共 32 分）

1.  **請對比「行式存儲」與「列式存儲」的優缺點，並說明為什麼大數據分析（如Hive/SparkSQL）通常推薦使用列式存儲？**

    在寫方面，行式存儲通常性能要優於列式存儲，而在讀方面如果是只讀特定列則列式存儲性能更好，否則則是行式存儲更好，行式存儲的數據壓縮更低
    列式更適合查詢分析，它的效率更高，所以適合大數據

2.  **在HBase架構中，ZooKeeper扮演了什麼樣的角色？請列舉至少兩點。**

    負責HMaster和RegionServer之間的協調以及通過投票來决擇出新的HMaster

3.  **簡述Spark中RDD（彈性分佈式數據集）的「惰性執行（Lazy Execution）」機制及其好處。**

    對於transformation的操作不會觸發真正的分布式計算，而只有action操作才會觸發

4.  **在MapReduce編程模型中，`Combiner` 組件的作用是什麼？它在什麼位置執行？**

    combiner是一種可選的組件，它的作用是將Mapper的輸出結果進行一个局部聚集，以reduce數據傳輸量以及IO次數，它是在mapper後執行的

---

### 四、計算與分析題（共 28 分）

1.  **（計算題）ZooKeeper 集群可用性分析（10分）**
    ZooKeeper 採用 ZAB 協議，要求「超過半數」節點存活才能正常工作。
    (1) 若公司預算允許購買 6 台服務器部署 ZooKeeper，請問該集群最多允許幾台節點故障而保持服務可用？
    2台，因為zookeeper是由ZAB協議來實現副本一致性，ZAB協議中說明必須多數節點寫成功才算真正的寫成功，即需要4台寫成功才可以，故可以允許2台故障

    (2) 若只購買 5 台服務器，最多允許幾台節點故障？
    也是最多2台

    (3) 基於上述計算，從成本和容錯角度分析，為什麼建議部署奇數台節點？
    因為無論是部署奇數節點或是偶數節點，允許的最大節點故障數都是一樣的，選擇少節點數的能夠節省更多資源，同時也能降低網絡的延遲 

2.  **（分析題）Storm Acker 機制原理（8分）**
    Storm 使用異或（XOR, 符號 $\oplus$）運算來追蹤 Tuple 樹的完整性。異或的特性是 $A \oplus A = 0$，$A \oplus 0 = A$。
    假設 Spout 發出一個 Tuple $T1$（ID為 $V_1$），系統初始校驗值 $ack\_val = 0$。
    過程如下：
    1. Spout 發送 $T1$，`ack_val` 變為 $0 \oplus V_1 = V_1$。

       

    2. Bolt A 接收到 $T1$，處理後衍生出新的 Tuple $T2$（ID為 $V_2$）發送給 Bolt B，並向 Acker 匯報 $T1$ 處理完成。
      **請分析：**
      Bolt A 在向 Acker 匯報時，需要發送什麼值給 Acker 進行異或運算？Acker 端的 `ack_val` 最終變成 0 代表什麼含義？

      

      需要發送V2以及ack_val去進行異或。代表所有數據都正確發送和接收，中途沒有丟失

      不太對。應發送V1異或V2給Acker，因為Bolt A接收了V1并發出V2，這是兩个操作。代表所有數據都成對的被处理了

3.  **（擴展分析）HDFS 存儲容量計算（10分）**
    某大數據集群有 10 個 DataNode 節點，每個節點配置了 4TB 的硬盤空間。HDFS 默認配置副本係數（Replication Factor）為 3。
    (1) 該集群 HDFS 的物理總存儲空間是多少？

    10*4TB
    (2) 理論上用戶最多可以存入多少 TB 的實際數據文件？

    因為每个節點要存3个副本，所以剩下7个節點可存新文件，即7*4TB

    **錯！正確應是10*4TB/3**

    (3) 為了防止數據丟失，NameNode 會處於安全模式（Safe Mode）。什麼情況下 NameNode 會自動進入安全模式？

    ？

