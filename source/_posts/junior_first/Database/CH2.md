---
title: "Database: CH2: Relation Model"
date: "2025-10-25T03:28:15.000Z"
updated: "2025-10-25T03:28:15.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/ch2/
source_file: junior_first/Database/CH2.md
---

## Relation Model
---
### Relation Data Structure
---
1. **Relation**
   在資料數據庫中，就是一張表   

   

2. **Relation Schema（關係模式）**
   表示關係的結構, $R(A_1, A_2, A_3...A_n)$ A為表中屬性
   e.g *學生(學號,姓名,年齡,系別)*

   

3. **Relation instance**
   關係中的內容

   

4. **super key（超鍵）**
   由一个/多个屬性組成的集合，該集合可唯一的表示一行數據    
   e.g
    -*{學號}：因為學號是唯一的，所以它是超鍵。*

    -*{學號,姓名}：只要學號能唯一識別，加上其他屬性也依然是超鍵。*

    -*{學號,姓名,年齡,系別}：包含所有屬性的集合也一定是超鍵。*

   

5. **candidate key（候選鍵）**
   最小的超鍵, 即從候選鍵中移除任何一個屬性，它就不再是超鍵了
   e.g
    -*{學號}：如果學號是唯一的，它是最小的，所以是候選鍵。*

    -*{姓名,系別}：假設在我們的學校裡，不會有兩個學生同名且同系，那麼這個組合也是一個候選鍵*

   

6. **primary key（主鍵）**
   所有候選鍵中，被資料庫設計者選定出來，用來唯一識別該關係中元組的鍵。
   唯一且非空

   

7. **Key Attribute（關鍵字）**
   任何候選鍵的成員屬性都稱為關鍵字，以5為例，姓名，系別，學號都是關鍵字

   

8. **Foreign Key（外鍵）**
   該屬性來自於被參考表且真實存在

   

9. **完整性約束 （Integrity Constraint）**
   - 實體完整性約束 (Entity Integrity Constraint)：主鍵不能為空

   - 參考完整性約束 (Referential Integrity Constraint)：外鍵需滿足（該值必須在它所參考的主鍵關係中存在）/（若引用，則必須合法，不引用，可置空）

   - 用戶定義完整性約束 (User-Defined Integrity Constraint)：自定義約束

     
### Relational Algebla Operation
---
1. **Selection**
    從一個關係中垂直地選取滿足特定條件的元組（行）
    $\sigma_p(R) ＝ 集合A，A中每个元素滿足條件P且屬於R中$

    

2. **Projection**
   從一個關係中水平地選取指定的屬性（列）。結果會自動消除重複的元組
   $R_{Project} = \pi_{A_i}(R)$ 從R中提取屬性Ai的列，列里的重复元素會被去掉

   

3. **Union**
   將两个相容的關係合并為一个關係
   相容性：具有相同數量的屬性，且對應列的資料類別相同，即屬性一模一樣

   

4. **Difference**
   在两个關係相容的情況下，找出R1中存在但在R2中不存在的元組（行）

   

5. **Cartesian Product**
   將兩個關係中的所有元組進行兩兩組合
   ![1](/images/junior_first/Database/images/1.png)

   

6. **Intersection**
   在两个相容的關係中找出相同的元組

   

7. **Natural Join**
   根據兩個關係中所有同名、同型別的屬性（即公共屬性）進行等值連接，並自動消除重複的列，即按公共屬性來橫向拼起新的表

   

8. **Division**
   找出完全滿足另一個關係所有條件的元組。通常用於表達「所有」或「全部」的查詢需求
   ![2](/images/junior_first/Database/images/2.png)
    先找出所有R1中的候選人，若候選人的公共屬性的集合是R2的全集時符合