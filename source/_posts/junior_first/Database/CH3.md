---
title: "Database: CH3: MySQL"
date: "2025-11-14T03:42:10.000Z"
updated: "2025-11-14T03:42:10.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/ch3/
source_file: junior_first/Database/CH3.md
---

## MySQL
---
### DDL 數據定義語言的操作（定義數據庫）
#### 數據庫操作
1. 創建數據庫
```sql
CREATE DATABASE [database_name];
```
2. 查看所有數據庫
```sql
SHOW DATABASES;
```
3. 使用數據庫
```sql
USE [database_name];
```
4. 删除数据库
```sql
DROP DATABASE [database_name];
```

#### 表操作
1. **表格的創建與查看**

   1. 創建新表

~~~sql
CREATE TABLE [table_name](
    ID char(5), #char用於固定長字符串，不夠長會補空
    name varchar(10) not null, #varchar用於變長字符串，不補空
    class char(2)
);
~~~

-> *attribute_name type ( length )  constraint,* 



​	2. 查看所有表

~~~sql
SHOW TABLES;
~~~

​	3. 查看表结构

   ```sql
   DESC [table_name];
   ```

​	4. 表重命名

~~~sql
ALTER TABLE [table_name] TO [new_table_name]
~~~



2. **表格結構的修改**

   1. 新增列
    ```sql
    ALTER TABLE [table_name] ADD COLUMN [column_name] [data_type] [data_constraint];
    ```
    2. 刪除列
    ```sql
    ALTER TABLE [table_name] DROP COLUMN [column_name];
    ```
    3. 修改列定義
    ```sql
    ALTER TABLE [table_name] MODIFY COLUMN[column_name] [new_data_type] [new_constraint];
    ```

    4. 修改列名及定義
    ```sql
    ALTER TABLE [table_name] CHANGE [column_name] [new_column_name] [new_data_type] [constraint];
    ```

    5. 添加约束
      - 添加主键:
        ```sql
        ALTER TABLE [table_name] ADD PRIMARY KEY ([column_name]);
        ```
      - 添加唯一约束:
        ```sql
        ALTER TABLE [table_name] ADD UNIQUE KEY [constraint_name] [constrainted_column]
        #屬於自定義約束，因為給這个唯一約束起了名字，也可不起名，會隨機分配
        #唯一約束指的是表中的這列值不可重複
        ```
      - 添加外键约束:
        ```sql
        ALTER TABLE [table_name] ADD CONSTRAINT [constraint_name] FOREIGN KEY ([class_id]) REFERENCES [class] ([id]);
        #外鍵名為class_id，該屬性為id且位於class表中
        ```
    6. 刪除約束：
    - 刪除外鍵：
        ```sql
        ALTER TABLE [table_name] DROP FOREIGN KEY [key_name];
        ```
    - 刪除主鍵：
        ```sql
        ALTER TABLE [table_name] DROP PRIMARY KEY;
        ```
    - 刪除唯一約束：
        ```sql
        ALTER TABLE [table_name] DROP INDEX [constraint_name];
        ```
        

### DML 數據操縱語言的操作（操作數據）
1. **插入數據**
   1. 插入一條完整數據
        ```sql
        # char或varchar需用單引號包裹 'name'
        #method-1
        INSERT INTO [table_name] VALUES ([column1_value], [column2_value], ...);
        
        #method-2
        INSERT INTO [table_name] ([column1_name], [column2_name], ...) VALUES ([column1_value], [column2_value], ...);
        ```
    2. 插入部分數據
        ```sql
        #需保證其他列有默認值或允許為NULL
        INSERT INTO [table_name] ([column1_name], [column2_name]) VALUES ([column1_value], [column2_value]);
        ```
    3. 插入多條數據
        ```sql
        INSERT INTO [table_name] ([column1_name], [column2_name], [column3_name]) VALUES
         ([column1_value1], [column2_value1], [column3_value1]),
         ([column1_value2], [column2_value2], [column3_value2]);
        ```
    4. 從其他表中复制数据
        ```sql
        # 從table1中選擇滿足WHERE條件的數據复制到table2中
        # 兩个表結構相同
        INSERT INTO [table2] ([column1_name], [column2_name])
        SELECT [column1_name], [column2_name] FROM [table1] WHERE [column1] > 20;
        ```

2. **查詢數據**
   1. 選擇所有列的數據
        ```sql
        SELECT * FROM [table_name];
        # FROM中出現多表但沒執行JOIN時，默認執行Cartesan product
        ```
    2. 選擇特定列的數據
        ```sql
        SELECT [column1_name], [column2_name] FROM [table_name];
        ```
    3. 選擇特定列數據并按特定名稱返回（不會修改原表的列名）
        ```sql
        SELECT [column1_name] AS [return_column_name] FROM [table_name];
        ```
    4. 条件筛选（ WHERE ）
        ```sql
        SELECT * FROM [table_name] WHERE [condition];
        #condition 中常用的有
        #1. BETWEEN ? AND ?（閉區間）
        #2. 模糊查询（LIKE）  WHERE Name LIKE '林%' %表示任何長度的東西
        
        #where的子查詢，子查詢的結果用來限制主查詢的返回結果，> 可替換為<, =, !=, IN, NOT IN, 
        #ANY, ALL 需與比較符號結合使用
        SELECT [column1], [column2] FROM [table_name]
        WHERE [column_i] > (SELECT AVG([column_j]) FROM [table_name])
        ```
    5. 排序（ORDER BY）
        ```sql
        SELECT * FROM [table_name] ORDER BY [column_name] DESC;  
        #按指定列降序
        #默認升序，加了DESC就是降序
        ```
    6. 限制结果集（LIMIT）
        ```sql
        SELECT * FROM [table_name] LIMIT 5 OFFSET 10;
        #跳過前10條數據後取前5條數據
        ```
    7. 聚合函数与分组（GROUP BY）
        ```sql
        SELECT COUNT(*) AS 總行數 FROM [table_name];
        
        SELECT AVG([column_name]) AS [return_name] FROM [table_name];
        #計算指定列的平均值
        
        SELECT MAX([column_name]) AS [return_name] FROM [table_name];
        
        #返回兩列數據，column_name及人數
        SELECT age, COUNT(*) AS 人數
        FROM [table_name]
        GROUP BY(age)
        HAVING COUNT(*) > 1; #過濾分組後的數據，按每个分組
        #按照age來分組，最後會得到age為18有20人，age為19有21人這樣，且最少必須多於1人
        #如果查詢中存在 GROUP BY 子句， 那麼所有聚合函數都會作用於每一個獨立的分組
        ```
    8. 去重查詢
        ```sql
        SELECT DISTINCT age FROM student;  -- 查询所有不重复的年龄
        ```
3. **更新數據**
    ```sql
    UPDATE [table_name] SET [column1] = [value1], [column2] = [value2]
    WHERE [condition]
    ```
4. **刪除數據**
    ```sql
    DELETE FROM [table_name] WHERE [condition]
    ```