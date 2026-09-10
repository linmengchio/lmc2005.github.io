---
title: "Big_Data: 大數據技術基礎 期末考試卷（C卷 - 深度自測版）"
date: "2026-01-06T12:26:58.000Z"
updated: "2026-01-06T12:26:58.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/test3/
source_file: junior_first/Big_Data/test3.md
---

太棒了！既然你已經完成了學習並希望進行深度自測，這份試卷（C卷）將被設計為**「深度掌握與綜合應用篇」**。

這份試卷的特點是：
1.  **題量加大**：覆蓋了更多細節。
2.  **簡答題比例大幅提升**：共有 **10 道深度簡答題**，不僅考察「是什麼」，更考察「為什麼」和「過程細節」。
3.  **場景化與機制分析**：減少純記憶性題目，增加機制對比和架構設計類題目。

---

# 大數據技術基礎 期末考試卷（C卷 - 深度自測版）

**說明：** 本試卷旨在檢驗對大數據各技術組件內部原理的掌握程度。建議先閉卷作答，再對照詳細解析。

---

### 一、單項選擇題（每題 2 分，共 30 分）

1.  **關於大數據計算模式的分類，下列對應關係錯誤的是？**   D 錯！應該選B，因為Flume是日志收集工具，不是計算引擎
    A. 批處理計算：MapReduce, Spark
    B. 流式計算：Storm, Flume
    C. 圖計算：Pregel, GraphX
    D. 查詢分析計算：Cassandra, Hive, HBase

2.  **在HDFS的容錯設計中，如果NameNode發現某個DataNode長時間未發送心跳，它會如何處理？**   B
    A. 立即重啟該DataNode
    B. 認為該節點死亡，並在其他存活節點上重構丟失的數據塊
    C. 進入安全模式並等待管理員手動修復
    D. 將該DataNode的數據塊標記為只讀

3.  **關於HBase的HFile，下列描述正確的是？**   C
    A. HFile是存儲在內存中的數據結構
    B. HFile直接存儲在本地Linux文件系統中
    C. HFile是HBase使用的底層存儲格式，物理上保存在HDFS中
    D. HFile不支持索引，只能全表掃描

4.  **在MapReduce的Shuffle階段，Partition（分區）的主要作用是？**  B
    A. 對數據進行排序
    B. 決定數據發送給哪個Reducer
    C. 減少網絡傳輸量
    D. 備份數據以防丟失

5.  **Spark RDD的 `groupByKey` 操作屬於哪種類型的依賴？**  ？
    A. 窄依賴 (Narrow Dependency)
    B. 寬依賴 (Wide Dependency)
    C. 循環依賴 (Circular Dependency)
    D. 管道依賴 (Pipeline Dependency)

6.  **關於CAP理論中的「分區容錯性（P）」，下列理解正確的是？**   B
    A. 系統不允許網絡分區的發生
    B. 當網絡發生故障導致節點間無法通信時，系統仍能對外提供服務
    C. 系統必須將所有數據存儲在一個分區內
    D. 系統在擴容時不需要重新分區

7.  **Zookeeper 的 ZAB 協議主要用於解決什麼問題？**   B
    A. 數據庫的死鎖問題
    B. 分佈式環境下主從副本之間的數據一致性問題
    C. 網絡帶寬的擁塞控制
    D. 磁盤I/O的調度優化

8.  **在YARN中，ApplicationMaster (AM) 與 ResourceManager (RM) 的交互主要目的是？**  A
    A. 申請資源（Container）
    B. 請求啟動任務腳本
    C. 匯報單個任務的執行進度
    D. 下載Jar包

9.  **關於流式計算，Storm的「Acker機制」如果發現某條消息超時未處理，會觸發什麼操作？**   B
    A. 丟棄該消息
    B. 通知Spout重新發送該消息
    C. 自動修復該消息的數據錯誤
    D. 暫停整個拓撲結構

10. **Pregel圖計算模型中，"Barrier"（柵欄同步）的作用是？**   B
    A. 阻止數據寫入磁盤
    B. 強制所有頂點完成當前超步（Superstep）的計算後，才能進入下一個超步
    C. 過濾掉不需要計算的頂點
    D. 將圖切分成多個子圖

11. **（擴展）在HBase設計中，RowKey的設計至關重要，下列哪種設計容易導致「熱點問題」（數據傾斜）？**  ？
    A. 將RowKey進行散列（Hashing）
    B. 使用反轉的時間戳作為RowKey前綴
    C. 使用單調遞增的數字（如訂單ID）作為RowKey
    D. 結合業務ID和隨機數生成RowKey

12. **下列哪個組件屬於Hadoop生態圈中的「關係型數據」導入導出工具？**   B
    A. Flume
    B. Sqoop
    C. Kafka
    D. Pig

13. **Spark相比於Hadoop MapReduce，速度更快的主要原因不包括？**   A 錯  應是D
    A. 基於內存的計算模式
    B. 採用DAG執行引擎，優化了執行路徑
    C. 減少了中間結果寫入磁盤的次數
    D. Spark完全不使用磁盤，數據絕不落地

14. **在資源管理系統中，Mesos與YARN的一個主要區別是Mesos採用了什麼機制？**   D 錯，應是B
    A. 集中式調度
    B. 資源邀約（Resource Offer）機制
    C. 狀態共享機制
    D. 靜態資源分配

15. **（擴展）關於「數據湖（Data Lake）」與「數據倉庫（Data Warehouse）」的區別，下列說法通常正確的是？**   ？
    A. 數據湖只存結構化數據，數據倉庫存非結構化數據
    B. 數據湖存儲原始數據（Schema-on-read），數據倉庫存儲處理後的數據（Schema-on-write）
    C. 數據倉庫比數據湖更廉價
    D. 兩者是完全互斥的技術，不能共存

---

### 二、多項選擇題（每題 3 分，共 15 分）

1.  **下列關於 NoSQL 數據庫的 BASE 理論，描述正確的有？**  ABC
    A. Basically Available（基本可用）：允許損失部分可用性
    B. Soft State（軟狀態）：允許系統存在中間狀態
    C. Eventual Consistency（最終一致性）：經過一段時間後數據達到一致
    D. Acid（原子性）：保證事務強一致性

2.  **Spark Streaming 的工作原理包含以下哪些步驟？**   ABD
    A. 接收實時輸入數據流
    B. 將數據流切分成 Batch（微批）
    C. Spark 引擎處理這些 Batch
    D. 實時逐條更新數據庫

3.  **在HBase中，影響讀寫性能的緩存機制包括？**   AB
    A. MemStore (寫緩存)
    B. BlockCache (讀緩存)
    C. SecondaryNameNode
    D. Shuffle Cache

4.  **Google的三駕馬車是指？**   A
    A. GFS (Google File System)
    B. MapReduce
    C. BigTable
    D. Android

5.  **下列屬於分佈式協調服務 Zookeeper 應用場景的有？**  ？
    A. 統一命名服務
    B. 配置管理
    C. 分佈式鎖 / 集群管理
    D. 海量圖片存儲

---

### 三、深度簡答題（每題 5 分，共 50 分）
**（這部分是你重點要求的，請嘗試詳細回憶每一個環節）**

1.  **【Kafka架構】** Kafka 為什麼要將 Topic 分為多個 Partition（分區）？這對負載均衡和並發度有什麼意義？

    ？

2.  **【HDFS機制】** 為什麼 HDFS 不適合存儲海量的小文件？（請從元數據管理的角度分析 NameNode 的瓶頸）。

    ？

3.  **【HBase寫入】** 請詳細描述 HBase 的寫數據流程（從 Client 發起請求到數據最終落地的完整路徑），並解釋 WAL 的作用。

    首先會將源數據寫到WAL日志文件中，之後再將數據寫到MemStore中，最後將MemStore更新到HFile中。

    WAL是一个日志文件，用於將一些寫到MemStore但未能持久化的數據進行一个回滾

    

4.  **【MapReduce原理】** 什麼是「推測執行（Speculative Execution）」？它主要解決什麼問題？在什麼情況下它可能不起作用或需要關閉？

    推測執行是說當節點出現故障時，會启動其副本進程來運行

5.  **【Spark調度】** Spark 是如何根據 RDD 的依賴關係劃分 Stage 的？請區分「寬依賴」和「窄依賴」並舉例說明。

    ？

6.  **【YARN流程】** 簡述 YARN 中 ApplicationMaster (AM) 的生命週期（從啟動到結束）。

    首先user向RM提交應用程序，其中就包含了提交AM

    RM會分配一个container，并通知對應的NM在其中启動AM

    隨後AM向RM進行注册并準備申請資源

    AM向RM申請資源

    拿到資源後通知NM并請求启動container

    NM配置環境并寫好腳本給ContainerExecutor去運行

    隨後AM和RM通過心跳或與container汇報，實時同步狀態

    程序完成後AM向RM注銷并釋放資源

7.  **【流計算對比】** 請從「處理模式」、「延遲」和「吞吐量」三個維度，對比 Apache Storm 和 Spark Streaming。

    Storm是面向行的流計算，所以它的延遲低，但吞吐也低

    而Spark Streaming是面向微批处理的，它的延遲高，吞吐也高

8.  **【圖計算】** Pregel 計算模型中的「超步（Superstep）」包含了哪三個標準動作？

    計算，通訊，同步

9.  **【NoSQL模型】** 請解釋 Key-Value、Key-Column、Key-Document 三種 NoSQL 模型的區別，並各舉一個代表性的數據庫。

    Key-Value是基於hash map實現的，主要有Redis

    Key-Column是sparse、分布式且持久化的排序圖，HBase、Hadoop DB

    Key-Document著重於數據的類型，主要有MongoDB、CouchDB

10. **【綜合思考】** 假設你需要構建一個系統，要求：1. 能夠存儲海量日誌數據；2. 支持實時監控報警；3. 支持每天凌晨產出昨天的統計報表。請結合所學組件（如Flume, Kafka, HDFS, Spark/MR, HBase/Hive等）設計一個簡單的數據流向圖。

---

### 四、場景計算題（5 分）
**（一致性模型擴展）**
在一個分佈式存儲系統中，我們配置了 $N=5$ 個副本。
1.  為了保證**強一致性**（讀到的數據一定是最新寫入的），如果寫入時要求 $W=3$ 個節點確認，那麼讀取時 $R$ 至少要是多少？
2.  如果我們希望系統具有極高的寫入性能（$W=1$），同時又能容忍最多 2 個節點宕機而不丟失數據（$N=5$），這樣的配置能滿足強一致性嗎？為什麼？

---
---

### **【參考答案與自我檢測解析】**

#### 一、單項選擇題解析
1.  **B** (Flume 是日誌收集工具，不是流計算引擎)
2.  **B** (HDFS 的核心容錯機制，複製副本)
3.  **C** (HBase 構建在 HDFS 之上)
4.  **B** (Partitioner 決定數據去哪個 Reducer)
5.  **B** (groupByKey 需要 Shuffle，是寬依賴)
6.  **B** (P 是指網絡分區時系統仍可用)
7.  **B** (ZAB 協議保證副本一致性)
8.  **A** (RM 負責分配資源)
9.  **B** (Acker 發現超時會通知 Spout 重發)
10. **B** (同步點，所有節點完成才能進入下一步)
11. **C** (單調遞增會導致所有新數據都寫入同一個 Region，造成熱點)
12. **B** (Sqoop = SQL + Hadoop)
13. **D** (Spark 在 Shuffle 階段或內存不足時也會寫磁盤)
14. **B** (Mesos 的特點是向 Framework 發送 Resource Offer)
15. **B** (擴展知識：數據湖保留原始格式，Schema-on-read)

#### 二、多項選擇題解析
1.  **ABC** (D 是 ACID，BASE 是反 ACID 的)
2.  **ABC** (Spark Streaming 是微批處理，不是逐條)
3.  **AB** (HBase 的兩級緩存)
4.  **ABC** (Google 經典三篇論文)
5.  **ABC** (Zookeeper 不適合存儲海量數據)

#### 三、深度簡答題解析（核對你的關鍵詞）

1.  **Kafka Partition：**
    *   **原因：** 為了擴展性。單個 Broker 存儲和處理能力有限。
    *   **意義：** 分區允許將一個 Topic 的數據分散存儲在多個 Broker 上，實現**並行讀寫**。並發度由 Partition 數量決定，更多的 Partition 意味著更高的吞吐量。

2.  **HDFS 小文件問題：**
    *   **瓶頸：** NameNode 把所有文件元數據（文件名、權限、塊列表）加載在**內存**中。
    *   **分析：** 每個文件（無論大小）都會佔用 NameNode 內存（約150字節）。海量小文件會耗盡 NameNode 內存，而 DataNode 的存儲空間卻沒用到多少，導致集群利用率極低。

3.  **HBase 寫入流程：**
    *   **流程：** Client -> ZooKeeper (找Meta表) -> 獲取 RegionServer 地址 -> 寫入 **WAL** (日誌) -> 寫入 **MemStore** (內存) -> 返回成功。
    *   **WAL作用：** 預寫日誌。防止 RegionServer 宕機導致 MemStore 中還未持久化到磁盤的數據丟失。

4.  **推測執行 (Speculative Execution)：**
    *   **定義：** 當一個任務執行速度明顯慢於平均水平（拖後腿）時，Master 會在另一個節點啟動相同的備份任務。誰先做完就用誰的結果。
    *   **解決問題：** "長尾任務"或節點性能波動問題。
    *   **關閉情況：** 如果任務是非冪等的（執行兩次會有副作用），或數據有嚴重傾斜時，推測執行可能浪費資源。

5.  **Spark Stage 劃分：**
    *   **依據：** DAGScheduler 根據 **Shuffle**（寬依賴）切分 Stage。
    *   **窄依賴：** 父 RDD 的一個分區只給子 RDD 的一個分區（如 map, filter）。不切分。
    *   **寬依賴：** 父 RDD 的一個分區要分發給子 RDD 的多個分區（如 groupByKey, reduceByKey）。這就是 Shuffle，需要切分 Stage。

6.  **YARN AM 生命周期：**
    *   RM 在 NM 上啟動 AM -> AM 向 RM 註冊 -> AM 輪詢向 RM 申請資源 -> 獲取資源後通知 NM 啟動 Container -> 監控任務 -> 任務結束，AM 向 RM 註銷並釋放資源。

7.  **Storm vs Spark Streaming：**
    *   **處理模式：** Storm 是面向行（單條實時）；Spark Streaming 是面向微批（Micro-batch）。
    *   **延遲：** Storm 低延遲（毫秒級）；Spark Streaming 相對高（秒級）。
    *   **吞吐量：** Storm 吞吐量較低；Spark Streaming 吞吐量高。

8.  **Pregel 超步動作：**
    1.  **局部計算：** 每個頂點處理接收到的消息。
    2.  **通訊：** 給其他頂點發送消息。
    3.  **柵欄同步 (Barrier)：** 等待所有頂點完成。

9.  **NoSQL 模型區別：**
    *   **Key-Value:** 簡單哈希表，內容不透明。ex: Redis。
    *   **Key-Column:** 分佈式多維圖，列存儲，適合稀疏數據。ex: HBase。
    *   **Key-Document:** 存儲 JSON/XML，有內部結構。ex: MongoDB。

10. **綜合設計（參考）：**
    *   **數據採集：** Flume (收集日誌)
    *   **數據緩衝：** -> Kafka (削峰填谷)
    *   **分支1（實時）：** -> Storm/Spark Streaming (實時計算) -> 報警系統
    *   **分支2（離線）：** -> HDFS (存儲) -> MapReduce/Spark/Hive (每天凌晨跑批) -> 報表。

#### 四、場景計算題解析
1.  **強一致性計算：**
    $N=5, W=3$。
    根據公式 $W + R > N \Rightarrow 3 + R > 5 \Rightarrow R > 2$。
    所以 $R$ 至少為 **3**。

2.  **一致性判斷：**
    $N=5, W=1$。
    若要強一致性，需 $1 + R > 5 \Rightarrow R > 4$，即 $R$ 必須為 5（讀所有節點）。
    **能不能滿足？** 理論上如果 $R=5$ 可以滿足。
    **但是：** 題目問是否「能容忍 2 個節點宕機」。
    如果 2 個節點宕機，系統只剩 3 個節點可用。此時無法完成 $R=5$ 的讀取操作（讀操作會失敗）。
    **結論：** 在 $W=1$ 且 $N=5$ 的情況下，無法同時滿足「強一致性」和「容忍2個節點宕機」。要容忍節點宕機，必須降低 $R$，這會導致 $W+R \le N$，從而降級為最終一致性。