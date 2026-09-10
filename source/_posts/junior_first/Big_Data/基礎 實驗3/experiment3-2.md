---
title: "Big_Data: 实验3-2：HBase实验指导"
date: "2025-11-19T05:20:57.000Z"
updated: "2025-11-19T05:20:57.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/基礎-實驗3/experiment3-2/
source_file: junior_first/Big_Data/基礎 實驗3/experiment3-2.md
---

## 实验3-2：HBase实验指导

---

### 实验步骤

1. 在每个服务器上都运行起zookeeper
2. 在服务器0上启动hadoop以及hbase

~~~bash
start-all.sh
start-hbase.sh
~~~

3. 执行`hbase shell`來进⼊hbase shell
4. 使用`create 'student',{NAME=>'stuinfo'},{NAME=>'course'}`来创建表格，并用`describe 'student'`来查看表结构

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-1.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-2.png" style="zoom:25%;" />

3. 执行`alter 'student',{NAME=>'course',VERSIONS=>3}`来修改列结构，并再次查看表结构情况

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-3.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-4.png" style="zoom:25%;" />

4. 使用put命令向表中插⼊四条数据

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-5.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-6.png" style="zoom:25%;" />

5. 使用`scan 'student'`命令来检查插⼊结果

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-7.png" style="zoom:25%;" />

6. 执行`scan 'student', {COLUMN=>'stuinfo:sex'}`检查单列的插⼊结果是否正确

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-8.png" style="zoom:25%;" />

7. 更新数据，将englist列的值减5，使用put命令重新一条一条插⼊

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-9.png" style="zoom:25%;" />

8. 执行`get 'student','1','course'`查询第"1"⾏course列簇的信息, `get 'student','1','course:english'` 查询第"1"⾏course列簇中english列的信息，执行`get 'student','1`命令来查看第一行的结果。这里只给出第一行的查询结果

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-10.png" style="zoom:25%;" />

9. 执行`count 'student'`来查看有多少行数据

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-11.png" style="zoom:45%;" />

10. 先执行`disable 'student'`再执行`drop ''student`可把表格刪除
11. 修改主机的`/etc/hosts`的內容
12. 新建一个java项目，配置pom文件并新建一个HBaseTest类，分批执行类中的createTable以及deleteTable，pom中的内容以及类中的内容如下

~~~pom
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>org.bupt.lmc2023211248</groupId>
    <artifactId>HBaseExp</artifactId>
    <version>1.0-SNAPSHOT</version>
    <properties>
        <maven.compiler.source>8</maven.compiler.source>
        <maven.compiler.target>8</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    <!-- 配置阿⾥云仓库 --> <repositories>
    <repository>
        <id>aliyun-repos</id>
        <url>https://maven.aliyun.com/repository/public</url>
        <releases>
            <enabled>true</enabled>
        </releases>
        <snapshots>
            <enabled>false</enabled>
        </snapshots>
    </repository>
</repositories>
    <pluginRepositories>
        <pluginRepository>
            <id>aliyun-repos</id>
            <url>https://maven.aliyun.com/repository/public</url>
            <releases>
                <enabled>true</enabled>
            </releases>
            <snapshots>
                <enabled>false</enabled>
            </snapshots>
        </pluginRepository>
    </pluginRepositories>
    <dependencies>
        <dependency>
            <groupId>org.apache.hbase</groupId>
            <artifactId>hbase-client</artifactId>
            <version>2.0.6</version>
        </dependency>
    </dependencies>
</project>
~~~

~~~java
package org.bupt.lmc2023211248;

import java.io.IOException;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.hbase.HBaseConfiguration;
import org.apache.hadoop.hbase.TableName;
import org.apache.hadoop.hbase.client.*;
import org.apache.hadoop.hbase.util.Bytes;
public class HBaseTest {
    static Configuration conf = HBaseConfiguration.create();//定义配置⽂件的静态变量
    public static void createTable(String tableName, String columnFamily) throws Exception{
        Connection connection = ConnectionFactory.createConnection(conf);
        Admin admin = connection.getAdmin(); // 获取HBaseAdmin对象
        if(admin.tableExists(TableName.valueOf(tableName))){
            System.out.println(tableName + " exists!");
        }else {
// 指定表名
            TableDescriptorBuilder tableBuilder = TableDescriptorBuilder.newBuilder(TableName.valueOf(tableName));
// 构造列族名称
            ColumnFamilyDescriptor cf = ColumnFamilyDescriptorBuilder.newBuilder(Bytes.toBytes(columnFamily)).build();
            TableDescriptor table = tableBuilder.setColumnFamily(cf).build();
            admin.createTable(table);//调⽤creatTable创建表
            System.out.println(tableName + " create successfully!");//在控制台打印信息
        }
    }
    public static void deleteTable(String tableName) throws IOException{
        Connection connection = ConnectionFactory.createConnection(conf);
        Admin admin = connection.getAdmin(); // 获取HBaseAdmin对象
        if(admin.tableExists(TableName.valueOf(tableName))){
            System.out.println(tableName + " exists!");
            try {
                admin.disableTable(TableName.valueOf(tableName)); // 下线表
                admin.deleteTable(TableName.valueOf(tableName)); // 删除表
                System.out.println(tableName + " delete successfully!");
                return;
            } catch (Exception e) {
                e.printStackTrace();
                System.out.println(tableName + " delete failed!");
                return;
            }
        }
        System.out.println(tableName + " delete failed!");
    }
    public static void main(String[] args){
// 注意修改此处的IP地址, 为你三台云服务器的hostname
        conf.set("hbase.zookeeper.quorum","lmc-0-2023211248,lmc-1-2023211248,lmc-2-2023211248");
        String tableName = "test_Table";
        String columnFamily = "name";
        try{
            //HBaseTest.createTable(tableName, columnFamily);
            HBaseTest.deleteTable(tableName);
        }catch (Exception e) {
            e.printStackTrace();
        }
    }
}

~~~

13. 在hbase shell中使用list命令可见创建了一个test_Table的表

![](/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-12.png)

14. 修改java文件中调用的方法，调用deleteTable方法，再次使用list可见test_Table被删除了

![](/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2-13.png)





### 扩展实验

1. 使用put命令按表中的数据插⼊到student表中，结果如下

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/expand1.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/expand2.png" style="zoom:25%;" />

2. 使用`scan 'student', {FILTER => "SingleColumnValueFilter('course', 'english', =, 'regexstring:^9[0-9]|^100')"}`命令来查询英语⼤于等于90的学⽣

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/expand3.png" style="zoom:33%;" />

至此所有的基础以及扩展实验都已完成。

3. 关闭hbase，hdfs，zookeeper