---
title: "Database: CH6: ER模型"
date: "2025-11-14T05:59:25.000Z"
updated: "2025-11-14T05:59:25.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/ch6/
source_file: junior_first/Database/CH6.md
---

## ER模型

---

### 1. 定義

ER模型是一種概念數據模型，可用於概念模型的設計，其使用圖形化的方法來描述**entity、attributes、relationship**。可理解為設計藍圖



*名詞解析*：

- **entity**：現實存在且可區分的事物
- **attributes**：（包含了composite和simple）entity所擁有的特性，反應了entity的某个方面
- **relationship**：反映了兩个entity set之間的關係（可以是相同的entity）

（entity set是指同類型的entity的集合，且具有相同的特點）

（entity set與entity set之間也可attribute來進行關联）





### 2. 約束

在數據庫中大多數數據都是二元關係，即一个entity set對應另一entity set。

對於二元關係，映射基數必須是以下幾種的

1. one to one
2. one to many 

<img src="/images/junior_first/Database/1.png" style="zoom:15%;" />

3. many to one

4. many to many

<img src="/images/junior_first/Database/2.png" style="zoom:15%;" />



### 3. weak entity set

無法使用自己任一attribute作主鍵，依賴強實體集存在，並且借用強實體集的主鍵來形成自己的唯一標識。



### 4. ER-圖像

- **entity set**使用**矩形**，里面是attributes，主鍵帶下划線
- **relationship set**（可帶attribute）使用**菱形**
- **有向**線表示 **"一个"**，無向表示**多个**
- 雙線表示完全參與，即不存在沒有對應的情況
  - 畫圖時，問一下自己A無B成立嗎，若不成立則A是雙線的
  - weak entity和雙菱形間必須是雙線

- l..h表示最小與最大的對應情況（l為1表示全部參與，h為1表示one to one）

<img src="/images/junior_first/Database/%E5%BD%B1%E5%83%8F11-14-25%2013.57.png" style="zoom:25%;" />

Mapping = [$h_b, h_a$]

constaints == > la=0 partial, la=1 full

- **weak entity set**使用**雙矩形框**
- 雙菱形框表示了weak entity set的標識關係，該框不作任何操作
- 關係集上的屬性用虛線加方框表示



***ER圖與關係模型的轉換***

1. **強實體集**：直接轉換為表
2. **weak實體集**：轉換為表，主鍵是**其辨別屬性**（用虛線標記的屬性）＋依賴的鍵
3. **關係集**

**one to one --＞** 將一表的主鍵作外鍵加到另一表中，雙線的那邊優先被加

<img src="/images/junior_first/Database/CH6-4.png" style="zoom:25%;" />

**one to many -->**  將『1』的主鍵作外鍵加到『n』作外鍵，關係集本身若有屬性也一同加入。

若有雙線，則是1端主鍵加入n端

<img src="/images/junior_first/Database/CH6-5.png" style="zoom:25%;" />

**many to many -->** 與两邊實體的主鍵都選作為自己的屬性

<img src="/images/junior_first/Database/CH6-6.png" style="zoom:25%;" />



三个及以上的實體

<img src="/images/junior_first/Database/CH6-7.png" style="zoom:25%;" />

4. **多值屬性**

創建新表，由原實體集的主鍵（在新表作外鍵）與多值屬性組成，該表的主鍵由上述两个列來組成。



5. **特化與泛化**

- 方法一：創建超類表與子類表，子類表中引入超類的主鍵作為外鍵
- 方法二：創建子類表，每个子類表中包含繼承的超類屬性以及自己的屬性



**ER圖的符號**

<img src="/images/junior_first/Database/CH6-8.png" style="zoom:25%;" />

<img src="/images/junior_first/Database/CH6-9.png" style="zoom:25%;" />

"必包含至少1"使用雙線



### 5. 其他概念

1. Specialization（特化）：用於將一個較高層次的實體集分解為一個或多個較低層次的**子實體集**。

例如可將人分為男人或女人。

子實體集是自動繼承父實體集的所有**屬性**和**聯繫**



2. generalization（泛化）：自底向上



**特化的約束**

- Disjointness Constraint：一個實體實例**是否能同時屬於多個子實體集**
- Completeness Constraint：父實體集中的一個實例**是否必須**屬於至少一個子實體集



2. Aggregation ： 將**一個聯繫集 (Relationship Set)** 連同所有**參與該聯繫的實體集 (Entity Sets)** 一起，**視為一個高層次的、單獨的抽象實體**

即將relationship set升級為entity set



### 6. 數據庫設計

<img src="/images/junior_first/Database/3.png" style="zoom:25%;" />





















