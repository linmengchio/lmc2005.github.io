---
title: "Big_Data: 实验4MapReduce：文件合并、去重与排序"
date: "2025-12-17T08:21:18.000Z"
updated: "2025-12-17T08:21:18.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/課設實驗4/experiment/
source_file: junior_first/Big_Data/課設實驗4/experiment.md
---

## 实验4MapReduce：文件合并、去重与排序

### 一、实验介绍

1. 关于本实验
    本实验在Hadoop集群的基础上，使用HDFS存储文件数据，并使用MapReduce框架编写代码实现文件内容合并、去重与排序任务

2. 实验目的

   - 了解MapReduce框架的数据分析功能和工作流程

   - 了解Mapper组件、Reducer组件的功能和Java API使用

   - 掌握使用Java语言调用MapReduce接口实现文件内容去重及自定义输出排序的功能

     

### 二、实验内容
通过编写Java代码调用MapReduce API，实现多份日志文件的内容合并 、去重以及排序功能。



### 三、实验步骤

1. 创建新的JAVA项目，修改pom文件为如下的配置

~~~xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <!-- 根据自己项目名修改 -->
    <groupId>org.bupt.lmc2023211248</groupId>
    <artifactId>MapreduceExp</artifactId>
    <version>1.0-SNAPSHOT</version>
    <properties>
        <maven.compiler.source>8</maven.compiler.source>
        <maven.compiler.target>8</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
    </properties>
    <!-- 配置阿⾥云仓库 -->
    <repositories>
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
            <groupId>org.apache.logging.log4j</groupId>
            <artifactId>log4j-core</artifactId>
            <version>2.19.0</version>
        </dependency>
        <!-- hdfs 程序需要的依赖-->
        <dependency>
            <groupId>org.apache.hadoop</groupId>
            <artifactId>hadoop-client</artifactId>
            <version>2.7.7</version>
        </dependency>
    </dependencies>
</project>
~~~

修改完依赖后同步一下maven来导入依赖所需的包



2. 在mapreduce包中创建一个名为MapreduceTest的类，类中内容如下

~~~java
package org.bupt.lmc2023211248.mapreduce;
import	org.apache.hadoop.conf.Configuration;
import	org.apache.hadoop.fs.Path;
import	org.apache.hadoop.io.*;
import	org.apache.hadoop.mapreduce.Job;
import	org.apache.hadoop.mapreduce.Mapper;
import	org.apache.hadoop.mapreduce.Reducer;
import	org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import	org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;
import	java.io.IOException;

public class MapreduceTest {
    // Mapper
    private static class MapreduceTestMapper extends Mapper<LongWritable,
            Text, Text, NullWritable>{
        private final NullWritable outV = NullWritable.get();
        @Override
        protected void map(LongWritable key, Text value, Context context) throws
                IOException, InterruptedException {
            context.write(value, outV);
        }
    }
    // Reducer
    private static class MapreduceTestReducer extends Reducer<Text,
            NullWritable, Text, NullWritable>{
        private final Text outK = new Text();
        private final NullWritable outV = NullWritable.get();
        @Override
        protected void reduce(Text key, Iterable<NullWritable> values, Context
                context) throws IOException, InterruptedException { String s = key.toString();
            String record = s.replaceAll(" ", "\t");
            outK.set(record);
            context.write(outK, outV);
        }
    }
    // 自定义排序逻辑
    private static class MyDateComparator extends WritableComparator {
        public MyDateComparator() {
            super(Text.class, true);
        }
        @Override
        public int compare(byte[] b1, int s1, int l1, byte[] b2, int s2, int l2)
        {
            return super.compare(b1, s1, l1, b2, s2, l2);
        }
        @Override
        public int compare(WritableComparable a, WritableComparable b) { String[] aRecord = a.toString().split(" ");



            String aDate = aRecord[0];
            String aRank = aRecord[1];
            String[] aItem = aDate.split("-");
            int aYear = Integer.parseInt(aItem[0]);
            int aMonth = Integer.parseInt(aItem[1]);
            int aDay = Integer.parseInt(aItem[2]);
            String[] bRecord = b.toString().split(" ");
            String bDate = bRecord[0];
            String bRank = bRecord[1];
            String[] bItem = bDate.split("-");
            int bYear = Integer.parseInt(bItem[0]);
            int bMonth = Integer.parseInt(bItem[1]);
            int bDay = Integer.parseInt(bItem[2]);
            if (aYear != bYear){
                return Integer.compare(aYear, bYear);
            }
            if (aMonth != bMonth){
                return Integer.compare(aMonth, bMonth);
            }
            if (aDay != bDay){
                return Integer.compare(aDay, bDay);
            }
            return aRank.compareTo(bRank);
        }
    }
    public static void main(String[] args) throws IOException,
            ClassNotFoundException, InterruptedException { String inputPath = args[0];
        String outputPath = args[1];
        Configuration conf = new Configuration(); // 去重job
        Job job = Job.getInstance(conf, "file de-duplication"); job.setJarByClass(MapreduceTest.class);
        job.setMapperClass(MapreduceTestMapper.class);
        job.setReducerClass(MapreduceTestReducer.class);
        job.setSortComparatorClass(MyDateComparator.class);
        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(NullWritable.class);
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(NullWritable.class);
        FileInputFormat.setInputPaths(job, new Path(inputPath)); FileOutputFormat.setOutputPath(job, new Path(outputPath)); boolean result = job.waitForCompletion(true);
        System.exit(result ? 0 : 1);
    }
}
~~~



3. 使用maven的lifecycle中的package来将文件打成jar包，由控制台输出可见打包成功

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/%E5%BD%B1%E5%83%8F12-17-25%2013.26.png" style="zoom:25%;" />

4. 在文件的target目录中可看到打包完成的文件

5. 使用scp命令将jar包与data_input.zip文件都上传到服务器0的exp_4目录中

   ![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-1.png)

6. 使用unzip将data_input.zip解压至data_input目录中

   <img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-2.png" style="zoom:33%;" />

7. 在服务器0上使用start-dfs.sh运行起hdfs

8. 在服务器1上使用start-yarn.sh运行起yarn，并使用jps来检查是否成功运行

9. 在服务器0上运行来运行jar文件中的MapreduceTest，运行结果如下

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-3.png" style="zoom:25%;" /> 

10. 使用cat命令来检查data_output中的结果

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-4.png" style="zoom:25%;" />





## 扩展实验

1. 在org.bupt.lmc2023211248.mapreduce包中编写一个新的类，名为Mapreducextra， 内容如下

~~~java
package org.bupt.lmc2023211248.mapreduce;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.*;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.Mapper;
import org.apache.hadoop.mapreduce.Reducer;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;
import java.io.IOException;

public class MapreduceTest3 { // 新類名為 MapreduceTest3

    // Mapper：將每行輸入作為 Key 輸出
    private static class MapreduceTest3Mapper extends Mapper<LongWritable,
            Text, Text, NullWritable>{

        private final NullWritable outV = NullWritable.get();

        @Override
        protected void map(LongWritable key, Text value, Context context) throws
                IOException, InterruptedException {
            // Map 輸出 Key: 整個輸入行 (e.g., "2019-1-11 b")
            // Map 輸出 Value: NullWritable
            context.write(value, outV);
        }
    }

    // Reducer：實現去重和格式化輸出
    private static class MapreduceTest3Reducer extends Reducer<Text,
            NullWritable, Text, NullWritable>{

        private final Text outK = new Text();
        private final NullWritable outV = NullWritable.get();

        @Override
        protected void reduce(Text key, Iterable<NullWritable> values, Context
                context) throws IOException, InterruptedException {

            // 由於 Hadoop 已經對 Key (整個輸入行) 進行了排序和分組，
            // 這裡每個唯一的 Key 只會執行一次 reduce，實現去重。

            String s = key.toString();
            // 格式化輸出：將 Key 中的空格替換為製表符 (Tab)
            String record = s.replaceAll(" ", "\t");

            outK.set(record);

            // 輸出去重後的記錄。此時輸出已經是按 MyAlphabetComparator 排序的
            context.write(outK, outV);
        }
    }

    // 自定義排序邏輯：僅比較字母部分
    private static class MyAlphabetComparator extends WritableComparator {

        // 必須定義比較器作用於哪種 WritableComparable 類型 (Text)
        public MyAlphabetComparator() {
            super(Text.class, true);
        }

        @Override
        public int compare(WritableComparable a, WritableComparable b) {
            // 假設 Key 格式為 "日期 字母" (e.g., "2019-1-11 b")
            String aRecord = a.toString();
            String bRecord = b.toString();

            // --- 提取字母部分 ---
            // 獲取最後一個空格之後的部分，即字母 (e.g., 'b', 'a', 'c')
            String aRank = aRecord.substring(aRecord.lastIndexOf(' ') + 1);
            String bRank = bRecord.substring(bRecord.lastIndexOf(' ') + 1);

            // 核心邏輯：只按字母部分進行字典排序 (a, b, c, d...)
            int rankCompare = aRank.compareTo(bRank);

            if (rankCompare != 0) {
                // 如果字母不同，則按字母排序
                return rankCompare;
            }

            // 如果字母相同 (e.g., 兩個都是 'a')，則按完整的 Key 字典排序 (確保穩定性)
            // 這是為了保持 MapReduce 的穩定性，並利用默認的 Text 比較
            return aRecord.compareTo(bRecord);
        }
    }

    public static void main(String[] args) throws IOException,
            ClassNotFoundException, InterruptedException {

        if (args.length < 2) {
            System.err.println("用法：hadoop jar <jar包> " + MapreduceTest3.class.getName() + " <輸入路徑> <輸出路徑>");
            System.exit(1);
        }

        String inputPath = args[0];
        String outputPath = args[1];

        Configuration conf = new Configuration();

        Job job = Job.getInstance(conf, "Alphabet Sort");

        // 設置主類
        job.setJarByClass(MapreduceTest3.class);

        // 設置 Mapper 和 Reducer 類
        job.setMapperClass(MapreduceTest3Mapper.class);
        job.setReducerClass(MapreduceTest3Reducer.class);

        // 關鍵設置：使用自定義比較器進行排序
        job.setSortComparatorClass(MyAlphabetComparator.class);

        // Map 輸出類型
        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(NullWritable.class);

        // Final 輸出類型
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(NullWritable.class);

        // 設置輸入輸出路徑
        FileInputFormat.setInputPaths(job, new Path(inputPath));
        FileOutputFormat.setOutputPath(job, new Path(outputPath));

        // 運行 Job
        boolean result = job.waitForCompletion(true);
        System.exit(result ? 0 : 1);
    }
}
~~~

与上面基础实验类似，将文件打成jar包并上传至服务器0



2. 执行hadoop jar命令来运行Mapreducextra类

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-5.png" style="zoom:25%;" />



3. 使用cat命令来查看data_output_tra中的内容，结果如下

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%974/b-6.png" style="zoom:25%;" />

由图可见按字母顺序排了序，至此所有实验结束，使用stop-dfs.sh来关闭hdfs以及使用stop-yarn.sh来关闭yarn

最后关闭所有服务器。