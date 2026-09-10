---
title: "Database: 实验六 创建和管理存储过程、触发器"
date: "2025-12-14T10:00:18.000Z"
updated: "2025-12-14T10:00:18.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/experiment/
source_file: junior_first/Database/experiment.md
---

# 实验六 创建和管理存储过程、触发器

## 一、实验目的

1. 通过实验让学生熟悉并了解GaussDB数据库的基本机制与操作。
2. 通过创建和管理存储过程操作，让学生熟悉并了解DAS环境下如何使用GaussDB。

## 二、实验内容

本实验通过对存储过程/触发器管理等操作，让学生熟悉并了解DAS环境下如何使用GaussDB创建和调用及管理存储过程或触发器。

## 三、实验环境说明

1. **设备名称**：数据库
2. **设备型号**：GaussDB 8 核 | 64 GB
3. **软件版本**：GaussDB 2020主备版
4. **Schema**：`bupt2023211248`

## 四、实验步骤与要求

### 1. 预备工作：基础测试数据准备

<img src="/images/junior_first/Database/ex2.png" style="zoom:33%;" />

### 2. 创建并测试存储过程

#### 1) 批量更新商品价格

创建存储过程：

在库管理的对象列表中选择存储过程并新增名为`sp_update_product_price`的存储过程

~~~sql
CREATE OR REPLACE PROCEDURE bupt2023211248.sp_update_product_price(
    IN p_category_id INT,
    IN p_rate NUMERIC
)
AS  DECLARE 
BEGIN
    UPDATE "bupt2023211248"."商品基本信息表"
    SET price = price * p_rate,
        update_time = current_timestamp
    WHERE category_id = p_category_id;

    UPDATE "bupt2023211248"."商品基本信息表"
    SET price = price * p_rate,
        update_time = current_timestamp
    WHERE category_id IN (
           SELECT category_id 
           FROM "bupt2023211248"."商品分类基本信息表" 
           WHERE parent_id = p_category_id
       );
END;
/
~~~



![](/images/junior_first/Database/ex1.png)

场景A：更新二级分类（面食）打8折

```sql
SELECT price FROM "bupt2023211248"."商品基本信息表" WHERE product_id = 101;
CALL "bupt2023211248"."sp_update_product_price"(10, 0.8);
SELECT price FROM "bupt2023211248"."商品基本信息表" WHERE product_id = 101;
```

![](/images/junior_first/Database/ex3.png)

场景B：更新一级分类（食品）涨价50%

```sql
CALL "bupt2023211248"."sp_update_product_price"(1, 1.5);
SELECT price FROM "bupt2023211248"."商品基本信息表" WHERE product_id = 101;
```

![](/images/junior_first/Database/ex4.png)

#### 2) 用户注册

创建存储过程：

在库管理的对象列表中选择存储过程并新增名为``sp_user_register``的存储过程

~~~sql
CREATE OR REPLACE PROCEDURE bupt2023211248.sp_user_register(
    IN p_username VARCHAR,
    IN p_password VARCHAR,
    IN p_email VARCHAR
)
AS 
DECLARE
    v_count INT;
    v_new_id INT;
BEGIN
    SELECT COUNT(*) INTO v_count FROM "bupt2023211248"."用户基本信息表" WHERE username = p_username;
    
    IF v_count > 0 THEN
        RAISE NOTICE '用户名 % 已存在', p_username;
    ELSE
        SELECT COALESCE(MAX(user_id), 0) + 1 INTO v_new_id FROM "bupt2023211248"."用户基本信息表";
        
        INSERT INTO "bupt2023211248"."用户基本信息表" (user_id, username, password, email, create_time, update_time)
        VALUES (v_new_id, p_username, p_password, p_email, current_timestamp, current_timestamp);
    END IF;
END;
/
~~~

场景A：注册已存在的用户

```sql
CALL "bupt2023211248"."sp_user_register"('test_user', '123', 'fail@test.com');
```

![](/images/junior_first/Database/ex5.png)

场景B：注册新用户

```sql
DELETE FROM "bupt2023211248"."用户基本信息表" WHERE username = 'new_user_2024';
CALL "bupt2023211248"."sp_user_register"('new_user_2024', '123456', 'new@test.com');
SELECT * FROM "bupt2023211248"."用户基本信息表" WHERE username = 'new_user_2024';
```

![](/images/junior_first/Database/ex6.png)

#### 3) 添加到购物车

创建存储过程：

在库管理的对象列表中选择存储过程并新增名为``add_to_cart``的存储过程

~~~sql
CREATE PROCEDURE "bupt2023211248"."add_to_cart"(
    IN p_user_id INT,
    IN p_product_id INT,
    IN p_quantity INT
)
AS
DECLARE
    v_cart_id INT;
BEGIN
    SELECT cart_id INTO v_cart_id 
    FROM "bupt2023211248"."购物车基本信息表"
    WHERE user_id = p_user_id AND product_id = p_product_id;
    
    IF v_cart_id IS NOT NULL THEN
        UPDATE "bupt2023211248"."购物车基本信息表"
        SET quantity = quantity + p_quantity
        WHERE cart_id = v_cart_id;
    ELSE
        SELECT COALESCE(MAX(cart_id), 0) + 1 INTO v_cart_id FROM "bupt2023211248"."购物车基本信息表";
        
        INSERT INTO "bupt2023211248"."购物车基本信息表"(cart_id, user_id, product_id, quantity, create_time)
        VALUES (v_cart_id, p_user_id, p_product_id, p_quantity, current_timestamp);
    END IF;
END;
/
~~~

场景A：首次添加商品以及再次添加相同商品

```sql
DELETE FROM "bupt2023211248"."购物车基本信息表" WHERE user_id = 1;
CALL "bupt2023211248"."add_to_cart"(1, 101, 1);
SELECT * FROM "bupt2023211248"."购物车基本信息表" WHERE user_id = 1;
CALL "bupt2023211248"."add_to_cart"(1, 101, 2);
SELECT * FROM "bupt2023211248"."购物车基本信息表" WHERE user_id = 1;
```

![](/images/junior_first/Database/ex7.png)



#### 4) 删除超时未支付订单

创建存储过程：

在库管理的对象列表中选择存储过程并新增名为```sp_delete_expired_orders```的存储过程

~~~sql
CREATE OR REPLACE PROCEDURE bupt2023211248.sp_delete_expired_orders(
    IN p_days INT
)
AS 
DECLARE
    v_cutoff_time TIMESTAMP;
BEGIN
    v_cutoff_time := current_timestamp - (p_days || ' days')::INTERVAL;

    DELETE FROM "bupt2023211248"."订单明细基本信息表"
    WHERE order_id IN (
        SELECT order_id FROM "bupt2023211248"."订单基本信息表"
        WHERE total_amount = 0 AND create_time < v_cutoff_time
    );

    DELETE FROM "bupt2023211248"."订单基本信息表"
    WHERE total_amount = 0 AND create_time < v_cutoff_time;
END;
/
~~~



~~~sql
INSERT INTO "bupt2023211248"."订单基本信息表" (order_id, user_id, total_amount, create_time, update_time) VALUES (999, 1, 0, now() - interval '60 days', now()) ON CONFLICT (order_id) DO NOTHING;
CALL "bupt2023211248"."sp_delete_expired_orders"(30);
SELECT * FROM "bupt2023211248"."订单基本信息表" WHERE order_id = 999;
~~~

![](/images/junior_first/Database/ex8.png)

#### 5) 更新默认地址

创建存储过程：

在库管理的对象列表中选择存储过程并新增名为```update_default_address```的存储过程

~~~sql
CREATE PROCEDURE "bupt2023211248"."update_default_address"(
    IN p_user_id INT,
    IN p_address_id INT
)
AS
BEGIN
    UPDATE "bupt2023211248"."地址基本信息表"
    SET is_default = false
    WHERE user_id = p_user_id;

    UPDATE "bupt2023211248"."地址基本信息表"
    SET is_default = true
    WHERE address_id = p_address_id AND user_id = p_user_id;
END;
/
~~~



```sql
INSERT INTO "bupt2023211248"."地址基本信息表" VALUES (10, 1, '张三', '123', '地址1', NULL, '北京', '北京', '100000', '中国', false, now()) ON CONFLICT (address_id) DO NOTHING;
INSERT INTO "bupt2023211248"."地址基本信息表" VALUES (11, 1, '张三', '123', '地址2', NULL, '北京', '北京', '100000', '中国', true, now()) ON CONFLICT (address_id) DO NOTHING;
CALL "bupt2023211248"."update_default_address"(1, 10);
SELECT address_id, is_default FROM "bupt2023211248"."地址基本信息表" WHERE user_id = 1;
```

![](/images/junior_first/Database/ex9.png)

### 3. 创建并测试触发器

#### 6) 商品价格检查触发器

创建触发器：

在库管理的对象列表中选择存储过程并新增名为`func_check_product_price`的函數

```sql
CREATE OR REPLACE FUNCTION bupt2023211248.func_check_product_price()
 RETURNS trigger
 LANGUAGE plpgsql
 NOT FENCED NOT SHIPPABLE
AS $function$
BEGIN
    IF NEW.price < 0 THEN
        RAISE EXCEPTION '商品价格不能为负数: %', NEW.price;
    END IF;
    RETURN NEW;
END;
$function$;
```

随后在SQL窗口执行如下语句

~~~sql
CREATE TRIGGER product_price_trigger
BEFORE INSERT OR UPDATE ON "bupt2023211248"."商品基本信息表"
FOR EACH ROW
EXECUTE PROCEDURE func_check_product_price();
~~~



测试A：插入合法商品

```sql
INSERT INTO "bupt2023211248"."商品基本信息表" (product_id, name, price, stock, create_time, update_time) VALUES (201, '合法商品', 50.00, 10, now(), now()) ON CONFLICT (product_id) DO NOTHING;
```

![](/images/junior_first/Database/ex10.png)

测试B：更新商品价格为负数（预期报错）

```sql
UPDATE "bupt2023211248"."商品基本信息表" SET price = -10.00 WHERE product_id = 201;
```

![](/images/junior_first/Database/ex11.png)

#### 7) 库存检查触发器

创建触发器：

在库管理的对象列表中选择存储过程并新增名为`func_check_stock_cart`以及`func_check_stock_order`的函數

```sql
CREATE OR REPLACE FUNCTION bupt2023211248.func_check_stock_cart()
 RETURNS trigger
 LANGUAGE plpgsql
 NOT FENCED NOT SHIPPABLE
AS $function$
DECLARE
    v_stock INT;
BEGIN
    SELECT stock INTO v_stock FROM "bupt2023211248"."商品基本信息表" WHERE product_id = NEW.product_id;
    IF NEW.quantity > v_stock THEN
        RAISE EXCEPTION '库存不足';
    END IF;
    RETURN NEW;
END;
$function$;
```

~~~sql
CREATE OR REPLACE FUNCTION bupt2023211248.func_check_stock_order()
 RETURNS trigger
 LANGUAGE plpgsql
 NOT FENCED NOT SHIPPABLE
AS $function$
DECLARE
    v_stock INT;
BEGIN
    SELECT stock INTO v_stock FROM "bupt2023211248"."商品基本信息表" WHERE product_id = NEW.product_id;
    IF NEW.quantity > v_stock THEN
        RAISE EXCEPTION '库存不足';
    END IF;
    RETURN NEW;
END;
$function$;
~~~



随后在SQL窗口执行如下语句

```sql
CREATE TRIGGER product_stock_trigger
BEFORE INSERT OR UPDATE ON "bupt2023211248"."购物车基本信息表"
FOR EACH ROW
EXECUTE PROCEDURE func_check_stock_cart();

CREATE TRIGGER order_stock_trigger
BEFORE INSERT ON "bupt2023211248"."订单明细基本信息表"
FOR EACH ROW
EXECUTE PROCEDURE func_check_stock_order();
```



测试A：库存充足

```sql
INSERT INTO "bupt2023211248"."购物车基本信息表" (cart_id, user_id, product_id, quantity, create_time) VALUES (801, 1, 101, 5, now()) ON CONFLICT (cart_id) DO NOTHING;
```

![](/images/junior_first/Database/ex12.png)

测试B：库存不足（预期报错）

```sql
INSERT INTO "bupt2023211248"."购物车基本信息表" (cart_id, user_id, product_id, quantity, create_time) VALUES (802, 1, 101, 9999, now());
```

![](/images/junior_first/Database/ex13.png)



#### 8) 商品分类删除保护触发器

创建触发器：

在库管理的对象列表中选择存储过程并新增名为`func_protect_category_delete`的函數

~~~sql
CREATE OR REPLACE FUNCTION bupt2023211248.func_protect_category_delete()
 RETURNS trigger
 LANGUAGE plpgsql
 NOT FENCED NOT SHIPPABLE
AS $function$
DECLARE
    v_product_count INT;
BEGIN
    SELECT COUNT(*) INTO v_product_count
    FROM "bupt2023211248"."商品基本信息表"
    WHERE category_id = OLD.category_id 
       OR category_id IN (SELECT category_id FROM "bupt2023211248"."商品分类基本信息表" WHERE parent_id = OLD.category_id);

    IF v_product_count > 0 THEN
        RAISE EXCEPTION '无法删除分类，因为包含商品';
    END IF;
    RETURN OLD;
END;
$function$;
~~~



测试A：删除空分类

```sql
INSERT INTO "bupt2023211248"."商品分类基本信息表" VALUES (99, '空分类', NULL, now()) ON CONFLICT (category_id) DO NOTHING;
DELETE FROM "bupt2023211248"."商品分类基本信息表" WHERE category_id = 99;
```

![](/images/junior_first/Database/ex14.png)

测试B：删除有商品的分类（预期报错）

```sql
DELETE FROM "bupt2023211248"."商品分类基本信息表" WHERE category_id = 10;
```

![](/images/junior_first/Database/ex15.png)

### 4. 管理操作

#### 1) 管理存储过程

```sql
DROP PROCEDURE "bupt2023211248"."add_to_cart";
```

刪除前：

![](/images/junior_first/Database/ex18.png)

刪除後：

![](/images/junior_first/Database/ex16.png)

#### 2) 管理触发器

```sql
DROP TRIGGER product_price_trigger ON "bupt2023211248"."商品基本信息表";
```

刪除前：

![](/images/junior_first/Database/ex19.png)

刪除後：

![](/images/junior_first/Database/ex17.png)

## 五、实验总结

在本次实验中，我完成了基于GaussDB的存储过程与触发器的设计、创建及测试

**遇到的问题及解决方案：**

1. **语法问题**：在创建存储过程时遇到编辑器解析分号错误的问题，通过使用DAS图形界面（GUI）创建对象解决
2. **数据冲突**：在测试环节，由于多次运行测试脚本导致主键冲突。我的解决方案是修改预置数据的SQL语句，添加 `ON CONFLICT DO NOTHING` ，保证了实验的可重复性
3. **触发器重复**：调试时多次创建导致触发器重名，通过 `DROP TRIGGER IF EXISTS` 清理了环境



# 实验七、数据库接口实验

## 一、实验目的

1. 华为的GaussDB支持基于C、Java等应用程序的开发。了解它相关的系统结构和相关概念，有助于更好地开发和使用GaussDB数据库。
2. 通过实验了解通用数据库应用编程接口ODBC/JDBC的基本原理和实现机制，熟悉连接ODBC/JDBC接口的语法和使用方法。
3. 熟练GaussDB的各种连接方式与常用工具的使用。
4. 利用C语言(或其它支持ODBC/JDBC接口的高级程序设计语言)编程实现简单的数据库应用程序，掌握基于ODBC的数据库访问基本原理和方法。

 

## 二、实验内容

1. 本实验内容通过使用ODBC/JDBC等驱动开发应用程序。
2. 连接语句访问数据库接口，实现对数据库中的数据进行操作（包括增、删、改、查等）。
3. 要求能够通过编写程序访问到华为数据库，该实验重点在于ODBC/JDBC数据源配置和高级语言(C/C++/JAVA/PYTHON)的使用。

## 三、实验环境说明

1. 本实验环境为华为云GaussDB数据库。
2. 为了满足本实验需要，实验环境采用以下配置：

●设备名称：数据库

●设备型号：GaussDB 8 核 | 64 GB

●软件版本：GaussDB 2020主备版

## 四、实验步骤

本实验我使用了JAVA应用JDBC来操作数据库，首先将GaussDB的jar包上传到项目中，随后编写如下的代码进行实验

~~~JAVA
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.Random;

public class GaussDBConnect {

    static final String JDBC_DRIVER = "com.huawei.gaussdb.jdbc.Driver";
    static final String DB_URL = "jdbc:gaussdb://110.41.182.245:8000/bupt2023211248";

    static final String USER = "bupt2023211248";
    static final String PASS = "bupt2023211248@";

    static final String TABLE_NAME = "\"用户基本信息表\"";

    static final String TEST_USERNAME = "TEST_USER_" + new Random().nextInt(10000);
    static final String TEST_PHONE = "13800001234";

    /**
     * 辅助方法：查询并打印 "用户基本信息表" 的内容。
     * @param conn 数据库连接对象
     * @param title 打印标题
     * @throws SQLException
     */
    public static void displayUsers(Connection conn, String title) throws SQLException {
        Statement stmt = null;
        ResultSet rs = null;

        System.out.println("\n=============================================");
        System.out.println(title);
        System.out.println("=============================================");

        try {
            stmt = conn.createStatement();

            String sql = "SELECT user_id, username, phone, gender, create_time, 备注 FROM " + TABLE_NAME + " ORDER BY user_id DESC LIMIT 3";
            rs = stmt.executeQuery(sql);

            System.out.printf("%-8s | %-15s | %-12s | %-6s | %-25s | %s\n",
                    "ID", "用户名", "电话", "性别", "创建时间", "备注");
            System.out.println("---------------------------------------------------------------------------------------");

            while (rs.next()) {
                int userId = rs.getInt("user_id");
                String username = rs.getString("username");
                String phone = rs.getString("phone");
                String gender = rs.getString("gender");
                String createTime = rs.getTimestamp("create_time").toString();
                String remark = rs.getString("备注");

                System.out.printf("%-8d | %-15s | %-12s | %-6s | %-25s | %s\n",
                        userId, username, phone, gender, createTime, remark);
            }
        } finally {
            if (rs != null) rs.close();
            if (stmt != null) stmt.close();
        }
    }


    public static void main(String[] args) {
        Connection conn = null;
        PreparedStatement pstmt = null;
        Statement stmt = null;

        try {
            Class.forName(JDBC_DRIVER);

            System.out.println("连接数据库...");
            conn = DriverManager.getConnection(DB_URL, USER, PASS);
            System.out.println("连接成功！");
            conn.setAutoCommit(true);


            displayUsers(conn, "1. 初始查询：表格数据（最近3条）");

            System.out.println("2. 执行插入操作：插入用户 " + TEST_USERNAME);

            int nextUserId = 1;
            stmt = conn.createStatement();

            String maxIdSql = "SELECT COALESCE(MAX(user_id), 0) + 1 AS next_id FROM " + TABLE_NAME;
            ResultSet rs = stmt.executeQuery(maxIdSql);
            if (rs.next()) {
                nextUserId = rs.getInt("next_id");
            }
            rs.close();
            stmt.close();
            String insertSql = "INSERT INTO " + TABLE_NAME +
                    "(user_id, username, password, email, phone, age, gender, create_time, update_time, 备注) " +
                    "VALUES (?, ?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, ?)";

            pstmt = conn.prepareStatement(insertSql);
            pstmt.setInt(1, nextUserId);
            pstmt.setString(2, TEST_USERNAME);
            pstmt.setString(3, "initial_pass123");
            pstmt.setString(4, TEST_USERNAME.toLowerCase() + "@example.com");
            pstmt.setString(5, TEST_PHONE);
            pstmt.setInt(6, 25);
            pstmt.setString(7, "男");
            pstmt.setString(8, "测试插入记录");

            int rowsInserted = pstmt.executeUpdate();
            System.out.println("插入成功，新增行数: " + rowsInserted);
            pstmt.close();

            displayUsers(conn, "2. 插入后查询： " + TEST_USERNAME);


            System.out.println("3. 执行修改操作：修改用户 " + TEST_USERNAME + " 的性别和备注");
            String newRemark = "测试修改成功";
            String updateSql = "UPDATE " + TABLE_NAME +
                    " SET gender = ?, 备注 = ?, update_time = CURRENT_TIMESTAMP WHERE username = ?";

            pstmt = conn.prepareStatement(updateSql);
            pstmt.setString(1, "女");
            pstmt.setString(2, newRemark);
            pstmt.setString(3, TEST_USERNAME);

            int rowsUpdated = pstmt.executeUpdate();
            System.out.println("修改成功，影响行数: " + rowsUpdated);
            pstmt.close();

            displayUsers(conn, "3. 修改后查询: " + TEST_USERNAME);


            System.out.println("4. 执行删除操作：删除用户 " + TEST_USERNAME);
            String deleteSql = "DELETE FROM " + TABLE_NAME + " WHERE username = ?";

            pstmt = conn.prepareStatement(deleteSql);
            pstmt.setString(1, TEST_USERNAME);

            int rowsDeleted = pstmt.executeUpdate();
            System.out.println("删除成功，影响行数: " + rowsDeleted);
            pstmt.close();

            displayUsers(conn, "4. 删除后查询" + TEST_USERNAME);


        } catch (SQLException se) {
            se.printStackTrace();
            System.err.println("\n错误!");
        } catch (Exception e) {
            e.printStackTrace();
            System.err.println("\n错误!");
        } finally {
            try {
                if (pstmt != null) pstmt.close();
            } catch (SQLException se3) {
            }
            try {
                if (stmt != null) stmt.close();
            } catch (SQLException se4) {
            }
            try {
                if (conn != null) conn.close();
                System.out.println("\n数据库连接已关闭。");
            } catch (SQLException se) {
                se.printStackTrace();
            }
        }
    }
}
~~~

![](/images/junior_first/Database/ex2-1.png)

![](/images/junior_first/Database/ex2-2.png)

![](/images/junior_first/Database/ex2-3.png)



## 五、实验总结

​	本次实验加深了我对JDBC的理解，原来在进行后端开发的时候还能直接使用JAVA语言来操控数据库，这种直观的操作让我深刻认识到，JDBC 是连接应用逻辑层与数据持久化层的关键桥梁。我不仅掌握了基础的数据库连接，更熟练地实现了对数据的增、查、改、删操作。这次实践极大地深化了我对后端数据交互机制的理解，证明了 Java 在构建企业级应用中作为数据库操作语言的强大和灵活性，为我今后进行需要数据持久化和业务逻辑处理的后端项目开发，奠定了坚实的技术基础。

