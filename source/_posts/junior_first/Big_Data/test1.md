---
title: "Big_Data: 大數據技術基礎 期末考試卷"
date: "2026-01-06T11:35:47.000Z"
updated: "2026-01-06T11:35:47.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/test1/
source_file: junior_first/Big_Data/test1.md
---

這是一份為大數據技術基礎課程設計的期末考試卷。

本試卷總分100分，考試時間120分鐘。試卷內容分佈如下：**85%** 來自您提供的核心教學內容，**15%** 為基於核心內容的技術擴展（如具體的調度細節、新興架構概念等）。

---

# 大數據技術基礎 期末考試卷

**課程名稱：** 大數據技術基礎
**適用專業：** 計算機科學與技術 / 數據科學
**考試時間：** 120分鐘
**學生姓名：** \_\_\_\_\_\_\_\_\_\_  **學號：** \_\_\_\_\_\_\_\_\_\_

---

### 一、單項選擇題（每題 2 分，共 20 分）

1. **關於大數據的4V特徵，下列描述錯誤的是？** D
   A. Volume 代表數據量巨大
   B. Variety 代表數據類型多樣化
   C. Velocity 代表處理速度快
   D. Value 代表數據的價值密度極高，隨便挖掘都能產生高價值

2. **在大數據思維轉變中，我們更傾向於關注數據之間的什麼關係？**  B
   A. 因果關係
   B. 相關關係
   C. 邏輯關係
   D. 排他關係

3. **下列哪項技術主要用於解決「非關係型數據（如日誌）」的流式收集？**  B
   A. Sqoop
   B. Flume
   C. HDFS
   D. Oozie

4. **在HBase的寫入流程中，數據會首先被寫入到哪裡以保證數據不丟失？**  C
   A. MemStore
   B. HFile
   C. WAL (Write Ahead Log)
   D. BlockCache

5. **關於Spark的RDD操作，下列屬於Action（動作）算子的是？**   D
   A. map
   B. filter
   C. groupByKey
   D. count

6. **根據CAP理論，HBase和Redis通常被歸類為哪種系統？**  **B**
   A. CA (一致性 + 可用性)
   B. CP (一致性 + 分區容錯性)
   C. AP (可用性 + 分區容錯性)
   D. AA (高可用性)

7. **為什麼ZooKeeper集群的節點數量建議設置為奇數？**  C
   A. 因為奇數個節點可以節省成本
   B. 因為偶數個節點無法選舉Leader
   C. 對於2N+1和2N+2個節點，其容忍的故障節點數都是N，奇數更具性價比
   D. 為了保證數據存儲的負載均衡

8. **（擴展內容）在Flink流計算中，若要處理「事件發生的時間」而非「數據到達系統的時間」，應使用哪種時間語義？**  C
   A. Processing Time (處理時間)
   B. Ingestion Time (攝入時間)
   C. Event Time (事件時間)
   D. Window Time (窗口時間)

9. **在MapReduce編程模型中，負責將Mapper輸出的中間結果進行分片，以決定數據發送給哪個Reducer的組件是？**   C
   A. InputFormat
   B. OutputFormat
   C. Partitioner
   D. Combiner

10. **YARN架構中，負責單個節點資源管理與任務監控的組件是？**   B
    A. ResourceManager
    B. NodeManager
    C. ApplicationMaster
    D. Zookeeper

---

### 二、多項選擇題（每題 4 分，共 20 分，多選、錯選不得分）

1. **大數據的產生經歷了哪幾個階段？**  ABC
   A. 運營式系統階段
   B. 用戶原創內容 (UGC) 階段
   C. 感知式系統階段
   D. 認知智能階段

2. **下列屬於列式存儲文件格式的有？**  CD
   A. Text File
   B. Sequence File
   C. ORC
   D. Parquet

3. **關於Spark與Hadoop MapReduce的區別，下列說法正確的有？**   ABD
   A. Spark基於內存計算，MapReduce基於磁盤迭代
   B. Spark採用DAG執行引擎，比MapReduce更靈活
   C. Spark不依賴HDFS，可以完全脫離Hadoop生態獨立存儲數據
   D. Spark的資源管理和任務調度是分離的，支持多種資源管理器

4. **NoSQL數據庫的常見模型包括？**  ABCD
   A. Key-Value 鍵值對
   B. Key-Column 列族
   C. Key-Document 文檔
   D. Graph 圖模型

5. **（擴展內容）下列關於現代數據湖架構（如Hudi、Iceberg）的描述，正確的有？**   ?
   A. 支持在分佈式文件系統上進行ACID事務操作
   B. 只能存儲結構化數據，不能存儲非結構化數據
   C. 支持數據的時間旅行（Time Travel）查詢
   D. 旨在解決傳統數據倉庫和數據湖之間的隔閡

---

### 三、簡答題（每題 8 分，共 32 分）

1. **為什麼分佈式文件系統（如HDFS）選擇「塊級別」存儲而不是「文件級別」存儲？請列舉至少兩個優點。**

   块級別的優點體現在解决了文件級別的兩个不足之处，分別是難以負載均衡以及難以并行处理。因為块級別文件系統使用固定大小的數據块來進行存儲，所以不會出現難以負載均衡的情況，而且其數據可以分布在各个節點中，多節點可同時处理文件的不同块

2. **請簡述HBase讀取數據的流程（如何利用各級緩存定位數據）。**

   首先會到zookeeper中查找hbase-meta系統表所在的RegionServer，隨後到該RegionServer中查找想要尋找的rowkey所在的RegionServer，最後再到那个RegionServer中找到想要的數據

   錯！

   數據讀取指的是先讀BlockCache，再讀MemStore，再讀HFile

3. **請解釋CAP理論中的「最終一致性」，並寫出強一致性的條件公式（W、R、N的關係）。**

   最終一致性指的是數據提交後可以不用立刻能夠訪問到，只要保證在一段時間後可以訪問到最終的數據即可。

   強一致性: W+R < N

   錯！

   強一致性是W+R>N

4. **在YARN架構中，當用戶提交一個應用程序後，ApplicationMaster (AM) 的主要職責是什麼？**

   負責向RM申請資源，并讓NM启動一个任務

---

### 四、計算與分析題（共 28 分）

1. **（簡單計算）一致性模型分析（10分）**
   假設一個分佈式數據存儲系統，數據複製份數 $N = 3$。
   (1) 如果我們要求系統滿足**強一致性**（Strong Consistency），即寫入成功的數據必須立刻能被讀出，若寫入時需要保證 $W = 2$ 個節點寫入成功，那麼讀取時至少需要從幾個節點讀取數據（$R$ 為多少）？請寫出計算過程。

   因為W+R<N, 即2+R < 3 => R<1

   

   錯！

   強一致性是W+R>N
   
   
   
   (2) 如果系統採用**最終一致性**，允許 $R = 1$ 以提高讀取性能，那麼寫入節點數 $W$ 可以是多少？
   
   W+R >=N , 即W+1 >= 3 => W >= 2
   
   
   
   錯！
   
   最終一致性即用弱一致性來算，是W+R<=N
   
   
   
2. **（圖計算分析）Pregel 模型模擬（10分）**
   在一個Pregel圖計算系統中，有3個頂點 A, B, C，它們的初始值分別為：$A=10, B=5, C=20$。
   邊的方向為：$A \to B$，$B \to C$，$C \to A$。
   **計算邏輯：** 每個頂點在每個超步（Superstep）中，將自己的當前值發送給所有出邊鄰居；頂點收到消息後，取（自己當前值, 收到消息中的最大值）作為新的值。
   **請模擬前兩個超步的計算過程：**
   *   **Superstep 0 (初始狀態):** A=10, B=5, C=20
   *   **Superstep 1:**
       *   A 收到來自 C 的值 \_\20_\_，A 更新為 \_20\_\_
       *   B 收到來自 A 的值 \_\_10\_，B 更新為 \_\_10\_
       *   C 收到來自 B 的值 \_5\_\_，C 更新為 \_\20_\_
   *   **Superstep 2:**
       *   A 更新為 \_20\_\_
       *   B 更新為 \_\_20\_
       *   C 更新為 \_20\_\_

3. **（擴展分析）Spark Stage 劃分（8分）**
   這是一段偽代碼形式的Spark程序：
   ```scala
   val rdd1 = sc.textFile("hdfs://data.txt")
   val rdd2 = rdd1.map(line => (line.split(" ")(0), 1))  // 提取單詞
   val rdd3 = rdd2.filter(pair => pair._1.length > 3)    // 過濾
   val rdd4 = rdd3.reduceByKey((a, b) => a + b)          // 聚合
   rdd4.saveAsTextFile("hdfs://output")                  // 保存
   ```
   請分析：
   (1) 哪一行代碼觸發了真正的任務執行？
   
   saveAsTextFile觸發真正的執行，因為它是RDD中的action，其他都是transformation
   
   (2) 該作業會被劃分為幾個 Stage？請說明劃分的原因（哪一步產生了寬依賴/Shuffle）。
   
   
