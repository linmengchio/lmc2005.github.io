---
title: "Big_Data: 实验3 MAPREDUCE 编程单词计数"
date: "2025-11-12T05:30:13.000Z"
updated: "2025-11-12T05:30:13.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/課設實驗3/大數據課設/experiment3/
source_file: junior_first/Big_Data/課設實驗3/大數據課設/experiment3.md
---

## 实验3 MAPREDUCE 编程单词计数

一、实验环境配置

1. 使用学校邮箱在jetbrain官网申请学生试用权利，并下载企业版的Intellij IDEA

2. 在创建项目中新建Maven并选择下载JDK1.8，并将项目命名为WordCount，项目结构如图

   <img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.02.png" alt="1" style="zoom:25%;" />

二、实验步骤

1. 添加pom依赖文件，內容如下

~~~xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>

    <groupId>org.bupt.lmc_2023211248</groupId>
    <artifactId>WordCount</artifactId>
    <version>1.0-SNAPSHOT</version>

    <!-- 配置阿里云仓库  -->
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

    <properties>
        <maven.compiler.source>8</maven.compiler.source>
        <maven.compiler.target>8</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding> </properties>
    <dependencies>


        <dependency>
            <groupId>junit</groupId>
            <artifactId>junit</artifactId>
            <version>4.13.2</version>
            <scope>test</scope>
        </dependency>
        <dependency>
            <groupId>org.apache.logging.log4j</groupId> <artifactId>log4j-slf4j-impl</artifactId>
            <version>2.19.0</version>
        </dependency>

        <dependency>
            <groupId>org.apache.hadoop</groupId>
            <artifactId>hadoop-client</artifactId> <version>2.7.7</version>
        </dependency> </dependencies>
</project>
~~~

随后点右边的"m"进行同步依赖包

检查所需的依赖包是否都已成功导入

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.09.png" alt="2" style="zoom:25%;" />

2. 在java文件中新建名为org.bupt.lmc_2023211248.wordcount的包，并在包中新建三个java类，分别是WordCountMapper, WordCountReducer, WordCountDriver, 代码如下：

~~~java
// WordCountMapper
package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.LongWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Mapper;

import java.io.IOException;
public class WordCountMapper extends Mapper<Object, Text, Text, IntWritable> {
    private final Text keyWord = new Text("");
    private final IntWritable valueOne = new IntWritable(1);

    @Override
    protected void map(Object key, Text value, Mapper<Object, Text, Text,
            IntWritable>.Context context) throws IOException, InterruptedException {
// split text line to words list
        String[] words = value.toString().trim().split("[^a-zA-Z]+");

// generate <word, count> tuples stream
        for (String word : words) {
            if (word.length() > 1){
                keyWord.set(word.toLowerCase());
                context.write(keyWord, valueOne);
            }
        }
    }
}
~~~

~~~java
// WordCountReducer
package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Reducer;

import java.io.IOException;
import java.util.Iterator;

public class WordCountReducer extends Reducer<Text, IntWritable, Text,
        IntWritable> {

    @Override
    protected void reduce(Text key, Iterable<IntWritable> values, Reducer<Text,
            IntWritable, Text, IntWritable>.Context context) throws IOException,
            InterruptedException {

// reading List<<word, count>> by iterator
        Iterator<IntWritable> iter = values.iterator();
        int sum = 0;

// compute the sum of all count of Tuple <word,, count>
        while (iter.hasNext()) {
            sum += iter.next().get();
        }
        context.write(key, new IntWritable(sum));

    }
}
~~~

~~~java
// WordCountDriver
package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;


import java.io.IOException;

public class WordCountDriver {

    public static void main(String[] args) throws IOException,
            InterruptedException, ClassNotFoundException {

        Configuration conf = new Configuration();

// wordcount job
        Job job = Job.getInstance(conf);

// set Entry Class and Mapper/Reducer class
        job.setJarByClass(WordCountDriver.class);
        job.setMapperClass(WordCountMapper.class);
        job.setReducerClass(WordCountReducer.class);

// set Mapper Task output format
        job.setMapOutputKeyClass(Text.class);
        job.setMapOutputValueClass(IntWritable.class);

// set job output format
        job.setOutputKeyClass(Text.class);
        job.setOutputValueClass(IntWritable.class);

// reading target file path from command arguments
        FileInputFormat.setInputPaths(job, new Path(args[0]));

// output file
        FileOutputFormat.setOutputPath(job, new Path(args[1]));

// waiting for job to finish and output log during job running
        job.waitForCompletion(true);
    }
}
~~~

3. 完成java类的代码编写后，使用Maven来进行打包，点击右边的"m"中Lifecycle的package来进行打包，控制台此时会打印日志，由图可见文件已打包成功

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2012.55.png" alt="4" style="zoom:20%;" />

4. 在文件目录的target文件夹中检查是否存在后缀为.jar的包，存在即代表已成功打包。
5. 启动华为云的3台服务器，并使用scp命令将jar包以及jianai文件传送到服务器0的root目录下

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.23.png" alt="5" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.25.png" alt="6" style="zoom:25%;" />

6. 在服务器0对jianai文件进行解压后启动HDFS，启动命令如下：

~~~bash
start-dfs.sh
~~~

使用jps可查看启动情况

7. 在服务器0使用如下命令将jianai文件上传到HDFS文件目录

~~~bash
hdfs dfs -mkdir /data
hdfs dfs -put jianai /data/
~~~

检查文件上传情况

![7](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.35.png)

8. 在服务器0上使用Hadoop jar命令来运行jar包

运行后发现报错了，错误信息如下，是由于内存不够导致的，修改pom文件即可

![8](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.48.png)

文件內容如下

![9](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2013.55.png)

随后将配置同步到所有Node Manager上，并重启HDFS和yarn

再次执行Hadoop jar命令，执行结果如图

![9](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2014.07.png)

9. 在服务器0中执行如下命令来过滤出所有带有love的词频统计

~~~bash
hdfs dfs -cat /output/part-r-00000 | grep love
~~~

结果如图

![10](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2014.09.png)

10. 使用如下命令关闭HDFS以及YARN，实验结束。

~~~bash
stop-dfs.sh
~~~

~~~bash
stop-yarn.sh
~~~



三、进阶实验

1. 增加两个类用于进行排序，名为WordCountSortMapper, WordCountSortReducer, 并对WordCountDriver进行修改

~~~java
// WordCountSortReducer

package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Reducer;

import java.io.IOException;

public class WordCountSortReducer extends Reducer<IntWritable, Text, Text, IntWritable> {

    private final IntWritable finalCount = new IntWritable();

    @Override
    protected void reduce(IntWritable key, Iterable<Text> values, Context context) throws IOException, InterruptedException {
       
        int count = -key.get();
        finalCount.set(count);

        for (Text word : values) {
            context.write(word, finalCount);
        }
    }
}
~~~

~~~java
// WordCountSortMappper
package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Mapper;

import java.io.IOException;

public class WordCountSortMapper extends Mapper<Text, Text, IntWritable, Text> {

    private final IntWritable countAsKey = new IntWritable();
    private final Text wordAsValue = new Text();

    @Override
    protected void map(Text key, Text value, Context context) throws IOException, InterruptedException {

        wordAsValue.set(key);

        int count = Integer.parseInt(value.toString());

        countAsKey.set(-count);

        context.write(countAsKey, wordAsValue);
    }
}
~~~

~~~java
// WordCountDriver
package org.bupt.lmc_2023211248.wordcount;

import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IntWritable;
import org.apache.hadoop.io.Text;
import org.apache.hadoop.mapreduce.Job;
import org.apache.hadoop.mapreduce.lib.input.FileInputFormat;
import org.apache.hadoop.mapreduce.lib.input.KeyValueTextInputFormat;
import org.apache.hadoop.mapreduce.lib.output.FileOutputFormat;

import java.io.IOException;

public class WordCountDriver {

    public static void main(String[] args) throws IOException,
            InterruptedException, ClassNotFoundException {

        if (args.length != 3) {
            System.err.println("Usage: hadoop jar <jarname> <mainclass> <input path> <temp path> <final output path>");
            System.exit(-1);
        }

        Configuration conf = new Configuration();

        Path inputPath = new Path(args[0]);      
        Path tempPath = new Path(args[1]);      
        Path finalOutputPath = new Path(args[2]);
        Job job1 = Job.getInstance(conf, "Word Count Aggregation");

        job1.setJarByClass(WordCountDriver.class);
        job1.setMapperClass(WordCountMapper.class);
        job1.setReducerClass(WordCountReducer.class);

        job1.setMapOutputKeyClass(Text.class);
        job1.setMapOutputValueClass(IntWritable.class);

        job1.setOutputKeyClass(Text.class);
        job1.setOutputValueClass(IntWritable.class);

        FileInputFormat.setInputPaths(job1, inputPath);
        FileOutputFormat.setOutputPath(job1, tempPath);

        boolean success = job1.waitForCompletion(true);
        if (!success) {
            System.err.println("Job 1 (Word Count) failed!");
            System.exit(1);
        }

        Job job2 = Job.getInstance(conf, "Sort By Count Desc");

        job2.setJarByClass(WordCountDriver.class);
        job2.setMapperClass(WordCountSortMapper.class);
        job2.setReducerClass(WordCountSortReducer.class);

        job2.setInputFormatClass(KeyValueTextInputFormat.class);

        job2.setMapOutputKeyClass(IntWritable.class);
        job2.setMapOutputValueClass(Text.class);

        job2.setOutputKeyClass(Text.class);
        job2.setOutputValueClass(IntWritable.class);

        FileInputFormat.setInputPaths(job2, tempPath);        
        FileOutputFormat.setOutputPath(job2, finalOutputPath);  

        System.exit(job2.waitForCompletion(true) ? 0 : 1);
    }
}
~~~

随后再次将文件打成jar包并上传到服务器0上，并再运行Hadoop jar命令，得到如下结果

![11](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2014.34.png)

执行如下命令后可看到过滤并排序后的结果

![12](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F10-29-25%2014.37.png)

到此所有实验结束，关闭yarn和hdfs。
