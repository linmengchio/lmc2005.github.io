---
title: "Database: 实验三  数据查询实验"
date: "2025-11-02T06:16:27.000Z"
updated: "2025-11-02T06:16:27.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/數據庫實驗二-三/experiment_3/
source_file: junior_first/Database/數據庫實驗二、三/experiment_3.md
---

## 实验三  数据查询实验

### 一、 实验目的

通过对实验二建立的数据库关系表的各种查询的操作，加深对SQL语言和PostgreSQL查询语言的了解，掌握相关查询语句的语法及使用方法。

### 二、 实验内容

**1. **单表查询

1-1 查询所有订单的创建日期。

1-2 查询每个订单明细的商品总价。

1-3 查询订单基本信息表中2023年3月的所有订单。

1-4 查询用户基本信息表中用户名以"张"或"李"开头的用户。

1-5 查询全部的订单信息，先按照用户编号升序排序，再按照订单总金额降序排序

1-6 统计每个用户的订单数量，最大订单金额，最小订单金额，平均订单金额以及总订单金额。

1-7 查找购物车中商品数量超过5的用户。

1-8 统计每个年龄段的人数（人群按照年龄划分，未成年<18,18<=青壮年<60, 老年>=60）

1-9 获取价格最高的前5个商品。



**2.** 多表查询与嵌套查询：

2-1 根据用户基本信息表和订单基本信息表，查询所有用户的所有订单信息。

2-2 根据商品分类基本信息表查询每个分类的父分类名称

2-3 查询所有用户和购物车记录的完整信息（包括查询没有购物车信息的用户）。 

2-4 查询所有包含商品编号为10的订单信息。

2-5 查询订单总金额大于平均订单金额的所有订单信息。

2-6 查询订单总金额大于任意一个用户的最小订单金额的订单信息。

2-7 查询订单总金额大于所有用户的平均订单金额的所有订单信息。 

2-8 使用EXISTS谓词查询至少购买过一次商品的用户信息。

2-9 查询每个商品分类的名称及其总销售额。



**3. ** 集合查询：

3-1  查询所有购买了商品10或商品20的订单（包括重复订单）。

3-2  查询所有同时购买了商品10和商品20的订单。

3-3  查询购买了商品10但没有购买商品20的订单



### 三、 实验步驟與結果

进入华为云登陆数据库后在SQL窗口执行以下语句来得到对应的结果

1-1

~~~sql
SELECT create_time FROM "订单基本信息表";
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-1.png" alt="1-1" style="zoom:25%;" />

1-2

~~~sql
SELECT price FROM "订单明细基本信息表";
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-2.png" alt="1-2" style="zoom:25%;" />

1-3

~~~sql
SELECT * FROM "订单基本信息表"
WHERE create_time LIKE "2023-03-% %:%:%";
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-3.png" alt="1-3" style="zoom:25%;" />

1-4

~~~sql
SELECT * FROM "用户基本信息表" 
WHERE username LIKE "张%" OR username LIKE "李%";
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-4.png" alt="1-4" style="zoom:25%;" />

1-5

~~~sql
SELECT * FROM "订单基本信息表"
ORDER BY 
    user_id ASC,
    total_amount DESC;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-5.png" alt="1-5" style="zoom:25%;" />

1-6

~~~sql
SELECT COUNT(*) AS 订单数量,
  MAX(total_amount) AS 最大订单金额,       
  MIN(total_amount) AS 最小订单金额,          
  AVG(total_amount) AS 平均订单金额,    
  SUM(total_amount) AS 总订单金额
FROM "订单基本信息表"
GROUP BY user_id;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-6.png" alt="1-6" style="zoom:25%;" />

1-7

~~~sql
SELECT
    user_id,
    COUNT(product_id) AS 商品数量
FROM
    "购物车基本信息表" 
GROUP BY
    user_id
HAVING
    COUNT(product_id) > 5;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-7.png" alt="1-7" style="zoom:25%;" />

1-8

~~~sql
SELECT
    CASE
        WHEN age < 18 THEN '未成年'
        WHEN age >= 18 AND age < 60 THEN '青壮年'
        WHEN age >= 60 THEN '老年'
        ELSE '未知/数据错误' 
    END AS 年龄段,

    COUNT(*) AS 人数
FROM
    "用户基本信息表"
GROUP BY
    年龄段;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-8.png" alt="1-8" style="zoom:25%;" />

1-9

~~~sql
SELECT * FROM "商品基本信息表" 
ORDER BY
    price DESC
LIMIT 5;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/1-9.png" alt="1-9" style="zoom:25%;" />



2-1

~~~sql
SELECT
    T1.*
FROM 
    "用户基本信息表" AS T1
LEFT JOIN
    "订单基本信息表" AS T2
USING (user_id);
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-1.png" alt="2-1" style="zoom:25%;" />

2-2

~~~sql
SELECT
    C.name AS 当前分类名称, 
    P.name AS 父分类名称
FROM
    "商品分类基本信息表" AS C  
LEFT JOIN
    "商品分类基本信息表" AS P             
ON
    C.parent_id = P.category_id;     
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-2.png" alt="2-2" style="zoom:25%;" />

2-3

~~~sql
SELECT
    A.*,
    B.*
FROM
    "用户基本信息表" AS A  
LEFT JOIN
    "购物车基本信息表" AS B             
ON
    A.user_id = B.user_id;  
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-3.png" alt="2-3" style="zoom:25%;" />

2-4

~~~sql
SELECT
    T1.*, T_DETAIL.product_id
FROM
    "订单基本信息表" AS T1 
INNER JOIN
    "订单明细基本信息表"  AS T_DETAIL 
ON
    T1.order_id = T_DETAIL.order_id
WHERE
    T_DETAIL.product_id = 10;
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-4.png" alt="2-4" style="zoom:25%;" />

2-5

~~~sql
SELECT
    *
FROM
    "订单基本信息表"
WHERE
    total_amount > (
        SELECT
            AVG(total_amount)
        FROM
            "订单基本信息表"
    );
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-5.png" alt="2-5" style="zoom:25%;" />

2-6

~~~sql
SELECT
    *
FROM
    "订单基本信息表"
WHERE
    total_amount > ANY (
        SELECT
            MIN(total_amount)
        FROM
            "订单基本信息表"
        GROUP BY
              user_id
    );
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-6.png" alt="2-6" style="zoom:25%;" />

2-7

~~~sql
SELECT
    *
FROM 
    "订单基本信息表" AS T1
WHERE
    T1.total_amount > ALL (  
        SELECT 
            AVG(total_amount)
        FROM 
            "订单基本信息表" AS T2
        GROUP BY
            T2.user_id
    );
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-7.png" alt="2-7" style="zoom:25%;" />

2-8

~~~sql
SELECT
    U.*
FROM
    "用户基本信息表" AS U
WHERE
    EXISTS(
       SELECT 
          user_id
       FROM 
          "订单基本信息表" AS O
       WHERE
          U.user_id = O.user_id
      );
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-8.png" alt="2-8" style="zoom:25%;" />

2-9

~~~sql
SELECT
    C.name AS 分类名称,
    SUM(OD.quantity * OD.price) AS 总销售额
FROM
    "商品分类基本信息表" AS C
LEFT JOIN
    "商品基本信息表" AS P
    ON C.category_id = P.category_id
INNER JOIN
    "订单明细基本信息表" AS OD
    ON P.product_id = OD.product_id
GROUP BY
    C.name
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/2-9.png" alt="2-9" style="zoom:25%;" />



3-1

~~~sql
SELECT
    *
FROM
    "订单明细基本信息表"
WHERE
    product_id IN (10, 20);
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/3-2.png" alt="3-2" style="zoom:25%;" />

3-2

~~~sql
SELECT
    T2.*
FROM 
    "订单基本信息表" AS T2
WHERE T2.order_id IN (
      SELECT
           T1.order_id
      FROM
          "订单明细基本信息表" AS T1
      WHERE
          T1.product_id IN (10, 20)
      GROUP BY
          T1.order_id
      HAVING
          COUNT(DISTINCT T1.product_id) = 2
)；
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/%E5%BD%B1%E5%83%8F11-2-25%2011.38.png" alt="3-2" style="zoom:25%;" />

3-3

~~~sql
SELECT
    T2.*
FROM 
    "订单基本信息表" AS T2
WHERE T2.order_id IN (
      SELECT 
         DISTINCT order_id
      FROM
           "订单明细基本信息表"
      WHERE
          product_id = 10 
      AND
          order_id NOT IN ( 
              SELECT
                  order_id
              FROM
                   "订单明细基本信息表"
              WHERE
                  product_id = 20
          )
)；
~~~

<img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/images/%E5%BD%B1%E5%83%8F11-2-25%2011.40.png" alt="3-3" style="zoom:25%;" />



### 四、 实验总结

​	这次数据查询实验让我对 SQL 语言的功能有了实际操作的理解，完成了从单表基础查询到复杂多表联接和嵌套查询的全部内容。在用到LEFT JOIN 操作时，我发现使用ON会有重复的列出现而USING却不会。处理 GROUP BY 和 HAVING 进行分组统计时，我清晰区分了聚合函数 COUNT 在有或无分组子句时的作用范围。这次实验让我系统地掌握了 PostgreSQL 查询语句的语法和应用方法，强化了数据检索能力。