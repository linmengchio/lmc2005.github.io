---
title: "Big_Data: 实验二: HDFS文件的创建和写入"
date: "2025-11-04T03:21:26.000Z"
updated: "2025-11-04T03:21:26.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/理論課實驗2/ex_2/
source_file: junior_first/Big_Data/理論課實驗2/ex_2.md
---

## 实验二: HDFS文件的创建和写入

实验时间：2025年11月4日

实验学生姓名：林明超

学生班号：2023211321

学号：2023211248

### 一. 实验介绍

1. 关于本实验--将本地磁盘的文件内容写入到HDFS上的新文件中

2. 实验目的：

​	熟悉Linux命令和CentOS操作系统

​	熟悉JavaSE基础

​	熟悉HDFS和Hadoop原理,掌握HDFS的AP使用

3. 实验环境:：

​	服务器:华为云 云服务器x3

​	操作系统: CentOS 7.8

​	Hadoop版本: Apache Hadoop 2.7.7

​	编译器: IntelliJ IDEA



### 二. 实验步骤

1. 进入华为云并开启三台服务器后，在服务器0启动hdfs，并使用jps查看进程

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/1.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/2.png" style="zoom:25%;" />

2. 打开Intellij IDEA，创建一个新项目，配置如图

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/3.png" style="zoom:25%;" />

3. 修改项目的pom文件并同步maven依赖，检查是否成功导入依赖

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/4.png" style="zoom:25%;" />

4. 在org.bupt.lmc2023211248.hdfstest包下创建名为HDFSFileWriter的类，类中的内容如下

~~~java
package org.bupt.lmc2023211248.hdfstest;
import org.apache.hadoop.conf.Configuration;
import org.apache.hadoop.fs.FSDataOutputStream;
import org.apache.hadoop.fs.FileSystem;
import org.apache.hadoop.fs.Path;
import org.apache.hadoop.io.IOUtils;
import java.io.*;
import java.net.URI;

public class HDFSFileWriter {
public static void main(String[] args) throws IOException, InterruptedException {
   String file1 = args[0]; // /root/file1.txt
   String file2 = args[1]; // hdfs://lmc-0-2023211248:9000//file2.txt
   // 创建带有缓冲的文件输入流BufferedInputStream(读取大文件时很有优势)
   InputStream in = new BufferedInputStream(new FileInputStream(file1));
   // 创建Configuration对象conf,会加载hadoop的配置文件,从而访问hdfs
   Configuration conf = new Configuration();
   // 根据file2的生成URI对象, 再利用此对象和conf对象生成FileSystem对象fs, 最后一个参数为user, root用户填"root"
   FileSystem fs = FileSystem.get(URI.create(file2),conf,"root");
   // 根据要创建的文件路径生成一个Path对象, 调用fs的create方法,将此对象作为create方法的参数,返回一个输出流
   FSDataOutputStream out = fs.create(new Path(file2));
   // 使用流拷贝工具类IOUtils的copyBytes方法,将输入流in拷贝到标准输出流out中,第1,2个参数为输入流,输出流,
   // 第三个参数为缓冲区大小. 第四个参数为是否关闭数据流
   IOUtils.copyBytes(in,out,4096,true);
   // 手动关闭输入流
   IOUtils.closeStream(in);
   // 手动关闭输出流
   IOUtils.closeStream(out);
   // 手动关闭FileSystem连接
   fs.close();
 }
}
~~~



5. 使用者maven中lifecycle的package将文件打成jar包

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/5.png" style="zoom:25%;" />

6. 在项目目录中的target里可看到打包完成的文件

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/6.png" style="zoom:25%;" />

7. 使用scp命令将jar包传送至服务器0上

![](/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/7.png)

8. 在root目录下创建一个file.txt文件，并对文件写入如下的内容

<img src="/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/8.png" style="zoom:25%;" />

9. 使用如下命令来运行Hadoop

![](/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/9.png)



10. 随后执行如下命令可见内容输出

![](/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/10.png)



### 扩展实验二

1. 创建一个新的项目，创建流程同上。在org.bupt.lmc2023211248的包下创建一个名为FileTreePrinter的类，类中的内容如下

~~~java
package org.bupt.lmc2023211248;

import java.io.File;
import java.io.FileWriter;
import java.io.IOException;
import java.io.PrintWriter;
import java.util.Arrays;

public class FileTreePrinter {

    public static void main(String[] args) {
        if (args.length < 2) {
            System.err.println("用法：hadoop jar test.jar org.bupt.lmc2023211248.FileTreePrinter <根目錄路徑> <輸出文件路徑>");
            return;
        }

        String rootPath = args[0];
        String outputPath = args[1];

        File rootFile = new File(rootPath);
        if (!rootFile.exists() || !rootFile.isDirectory()) {
            System.err.println("錯誤：指定的路徑無效或不是一個目錄：" + rootPath);
            return;
        }


        try (PrintWriter writer = new PrintWriter(new FileWriter(outputPath))) {

            writer.println("Connected successful!");
            writer.println(rootFile.getName() + "/");

            printTree(rootFile, "", writer);

            writer.println("Closed successful!");
            System.out.println("文件樹已成功寫入：" + outputPath);

        } catch (IOException e) {
            System.err.println("寫入輸出文件時發生錯誤：" + e.getMessage());
        }
    }

    private static void printTree(File currentFile, String prefix, PrintWriter writer) {
        File[] files = currentFile.listFiles();

        if (files == null) {
            return;
        }

        // 按名稱排序
        Arrays.sort(files);

        for (int i = 0; i < files.length; i++) {
            File file = files[i];

            if (file.isHidden()) {
                continue;
            }

            boolean isLast = (i == files.length - 1);

            String line = "|-- ";

            String outputLine = prefix + line + file.getName() + (file.isDirectory() ? "/" : "");
            writer.println(outputLine);

            if (file.isDirectory()) {
                String newPrefix = prefix + (isLast ? "    " : "|   ");
                printTree(file, newPrefix, writer);
            }
        }
    }
}
~~~

该文件用于格式化输出文件夹的目录



2. 和上面实验一样，将该项目打成jar包并上传到服务器0上，并将本地的directory1也上传到服务器并进行解压

![](/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/expand1.png)

可见Tree.jar与directory1



3. 执行命令运行起Hadoop，并使用cat命令来查看运行的结果

![](/images/junior_first/Big_Data/%E7%90%86%E8%AB%96%E8%AA%B2%E5%AF%A6%E9%A9%972/11/expand2.png)

由图可见成功的格式化打印出了文件的结构目录，实验完成，关闭hdfs及所有服务器