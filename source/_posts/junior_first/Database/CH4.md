---
title: "Database: CH4: Intermediate SQL"
date: "2025-10-25T03:55:58.000Z"
updated: "2025-10-25T03:55:58.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/ch4/
source_file: junior_first/Database/CH4.md
---

## Intermediate SQL
---
### JOIN
1. **natural join**
   ```sql
   #自動以名稱相同的列作為拼接
    SELECT * FROM [table1_name] NATURAL JOIN [table2_name]
   
    #on為條件，以on的條件作拼接
    SELECT * FROM [table1_name] JOIN [table2_name] ON [condition]
   ```
2. **left/right outer join （ 未匹配的元組的列置空 ）**
   ```sql
   #左表全保留，若左表的元組不能對應右表的列元素時其右表為null（即不滿足condition）
    SELECT * FROM [table1_name] LEFT JOIN [table2_name] ON [condition]
   ```
3. **inner join( 不保留未匹配的元組 )**
   ```sql
    #只返回滿足condition的元組并拼接
    SELECT * FROM [table1_name] INNER JOIN [table2_name] ON [condition]
   ```
   

### VIEW（虛擬表格）
1. 創建視圖
   ```sql
   #即該視圖表示的就是AS後面語句所返回的結果
    CREATE VIEW [view_name] AS
    SELECT * FROM [table_name] WHERE [condition]
   ```
2. 使用視圖
   ```sql
    SELECT * FROM [view_name] WHERE [condition]
   ```
   **若視圖滿足以下條件，則為可更新的**
   
   1. from子句中只含一个表
   2. select子句中只含表的屬性名，不帶有表達式、distinct或聚集或group by，having
   3. 任何沒有出現在select中的屬性允許置空
     
   

### Transactions ( 事務 )
- 事務由查詢或更新語句的序列組成
- SQL規定當一条SQL語句被執行則隱式的開始了一个事務
- 可通過COMMIT、ROLLBACK結束一个事務

e.g
```sql
-- 1. 開始一個新事務
START TRANSACTION;

-- 2. 執行操作 A：從 Alice 帳戶扣除 100
UPDATE Accounts
SET Balance = Balance - 100
WHERE UserName = 'Alice';

-- 3. 執行操作 B：向 Bob 帳戶增加 100
UPDATE Accounts
SET Balance = Balance + 100
WHERE UserName = 'Bob';

-- 4. 檢查是否有錯誤發生 (例如 Alice 餘額不足)
-- 假設檢查通過，沒有錯誤
IF @@ERROR = 0 THEN
    -- 提交事務：使兩個操作的結果都永久生效
    COMMIT;
ELSE
    -- 回滾事務：如果任何操作失敗，所有更改都撤銷
    ROLLBACK;
END IF;
```

ACID（ 事務的特性 ）
1. 原子性：要麼全完成要麼全不完成
2. 一致性：必須從一个有效狀態轉到另一个有效狀態
3. 隔離性：事務之間相互獨立
4. 持久性：事務一旦被COMMIT則永久生效



### Data Type and Schemas
#### Data Type
1. 數值類型 (Numeric Types): 
   1. INT
   2. SMALLINT
   3. DECIMAL（p, s），p為總位數，s為小數點後位數
   4. FLOAT
2. 字元/字串類型 (Character/String Types)
   1. VARCHAR（可變字長）
   2. CHAR（不可變）
   3. TEXT
3. 日期與時間類型 (Date and Time Types)
   1. DATE（年、月、日）
   2. TIME（時、分、秒）
   3. DATETIME（年、月、日、時、分、秒）
4. 其他類型
   1. BOOLEAN
5. **自定義類型**，以下是SQL的語法，在MySQL中沒有這樣的語法
   1. 結構化類型
   ```sql
   # 定義Address類型
    CREATE TYPE Address AS (
        street VARCHAR(100),
        city VARCHAR(50),
        zip_code CHAR(5)
    );
    #在MySQL中自定義類型統一用JSON表示，insert數據時以字典的形式給出
    #e.g '{"street": "123 Main St", "city": "NYC", "zip": "10001"}'
   ```
   2. 領域類型（Domain），類型與約束綁定
   ```sql
    -- 定義一個領域類型，它基於 CHAR(5)，並且要求值只能是數字
    CREATE DOMAIN US_ZipCode AS CHAR(5)
    CHECK (
        VALUE SIMILAR TO '[0-9]{5}' -- 確保是五位數字
    );
   
    -- 使用：在表格中，這個欄位不僅是 CHAR(5)，還自帶了這個 CHECK 約束
    CREATE TABLE Customers (
        customer_id INT PRIMARY KEY,
        mailing_zip US_ZipCode -- 這裡使用了自定義的領域類型
    );
   ```
#### Schemas
在SQL中指的是數據庫物件的邏輯容器，相當於庫中的不同文件夹，具有不同的權限
```sql
    -- 查詢 HR 模式下的 Employees 表
    SELECT * FROM HR.Employees;

    -- 查詢 Finance 模式下的 Employees 表
    SELECT * FROM Finance.Employees;
```
在 MySQL 中，「資料庫（Database）」和「模式（Schema）」是一樣的



### Authorization
1. GRANT（授予權限）
    ```sql
    -- 範例 1: 授予用戶 Alice 查詢 Employees 表的權限
    GRANT SELECT ON Employees TO Alice;
    
    -- 範例 2: 授予 Bob 插入和刪除 Customers 表的權限
    GRANT INSERT, DELETE ON Customers TO Bob;
    
    -- 範例 3: 授予 Analyst 角色 SELECT 權限，並允許該角色將此權限再授予他人
    GRANT SELECT ON Products TO Analyst WITH GRANT OPTION;
    ```
2. REVOKE（撤銷權限）
   ```sql
    -- 範例 1: 從 Alice 身上撤銷 UPDATE Customers 表的權限
    REVOKE UPDATE ON Customers FROM Alice;
   
    -- 範例 2: 撤銷 Analyst 角色對 Products 表的 SELECT 權限
    REVOKE SELECT ON Products FROM Analyst;
   ```
3. CREATE ROLE / DROP ROLE (⻆色創建)
   ```sql
    -- 建立一個新的角色
    CREATE ROLE FinanceManager;
   
    -- 將 SELECT 權限授予這個角色
    GRANT SELECT ON Accounts TO FinanceManager;
   
    -- 將這個角色授予用戶 Charlie
    GRANT FinanceManager TO Charlie;
   ```