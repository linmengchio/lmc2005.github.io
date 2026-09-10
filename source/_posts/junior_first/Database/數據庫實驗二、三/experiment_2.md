---
title: "Database: 实验二  数据库表的创建与维护实验"
date: "2025-11-01T08:21:12.000Z"
updated: "2025-11-01T08:21:12.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/數據庫實驗二-三/experiment_2/
source_file: junior_first/Database/數據庫實驗二、三/experiment_2.md
---

## 实验二  数据库表的创建与维护实验

### 一、 实验目的

1. 通过进行数据库表的建立操作，熟悉并掌握GaussDB数据库表的建立方法，理解关系型数据库表的结构，巩固PostgreSQL中关于数据库表的建立语句；
2. 通过进行数据库表数据的增加、删除和插入等维护操作，熟悉并掌握GaussDB数据库数据的操作方法，巩固PostgreSQL中关于数据维护的语句。

 

### 二、 实验内容与环境

建立相应的表并熟悉基本操作，例如建表、对表进行增、删、改、查。

### 三、 实验要求

本实验内容较多，要求同学完成全部实验并做出详尽的实验记录。

### 四、 实验步骤

1. 进入华为云控制台，在开发工具中登录后进入自己数据库的对象列表，随后导入数据列表，数据有相互约束的原因所以必须创建一个TABLE导入一次，不可一次全创建和导入。导入结果如下图

   <img src="/images/junior_first/Database/%E6%95%B8%E6%93%9A%E5%BA%AB%E5%AF%A6%E9%A9%97%E4%BA%8C%E3%80%81%E4%B8%89/%E5%BD%B1%E5%83%8F10-26-25%2022.03.png" alt="1" style="zoom:20%;" />

2. 进入"商品分类基本信息表"并在SQL窗口通过如下SQL命令来增加名为"备注"且数据类型为varchar的列

   ~~~sql
   ALTER TABLE "商品分类基本信息表" ADD COLUMN "备注" varchar(100);
   ~~~

   

3. 通过如下命令将备注的数据类型修改为INT

   ~~~sql
   ALTER TABLE "商品分类基本信息表" MODIFY COLUMN "备注" INT;
   ~~~

   

4. 删除"备注"列

   ~~~sql
   ALTER TABLE "商品分类基本信息表" DROP COLUMN "备注";
   ~~~

   

5. 删除"商品分类基本信息表"表格

   ~~~sql
   DROP TABLE "商品分类基本信息表"
   ~~~

   

 

### 五、 实验总结

​	一开始为了省事所以就一次性的把每个TABLE都创建了再导数据列表，结果就因为多个表间中有相互约束导致不断报错，随后把所有表都删去后创建一次TABLE就导入一次就解决了该问题。其他的就没有遇到什么问题了。