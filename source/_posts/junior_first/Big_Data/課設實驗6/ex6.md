---
title: "Big_Data: Kafka部署以及Spark Streaming：实时计算Kafka数据"
date: "2025-11-19T06:45:08.000Z"
updated: "2025-11-19T06:45:08.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/課設實驗6/ex6/
source_file: junior_first/Big_Data/課設實驗6/ex6.md
---

## Kafka部署以及Spark Streaming：实时计算Kafka数据

---

### Kafka部署

1. 进入服务器0的`/opt/software`目录并使用wget命令下载Kafka安装包
2. 使用tar命令将安装包解压至`/opt/module`目录中
3. 执行`mkdir /opt/module/kafka-2.4.1/logs`来创建一个日志目录
4. 修改`/opt/module/kafka-2.4.1/config/server.properties`中的內容，內容如下

~~~properties
broker.id=0
#删除topic功能使能,当前版本此配置默认为true，已从配置⽂件移除
delete.topic.enable=true
#处理⽹络请求的线程数量
num.network.threads=1
#⽤来处理磁盘IO的线程数量
num.io.threads=1
#发送套接字的缓冲区⼤⼩
socket.send.buffer.bytes=102400
#接收套接字的缓冲区⼤⼩
socket.receive.buffer.bytes=102400
#请求套接字的缓冲区⼤⼩
socket.request.max.bytes=104857600
#kafka运⾏⽇志存放的路径
log.dirs=/opt/module/kafka-2.4.1/logs
#topic在当前broker上的分区个数
num.partitions=1
#⽤来恢复和清理data下数据的线程数量
num.recovery.threads.per.data.dir=1
#segment⽂件保留的最⻓时间，超时将被删除
log.retention.hours=168
#配置连接Zookeeper集群地址
zookeeper.connect=lmc-0-2023211248:2181,lmc-1-2023211248:2181,lmc-2-2023211248:2181
~~~



5. 使用`rsync`命令将配置同步至另外两台服务器中

6. 修改服务器1以及服务器2中的`/opt/module/kafka-2.4.1/config/server.properties`配置, 修改block_id

7. 在所有服务器上使用`zkServer.sh start`启动zookeeper以及进入`/opt/module/kafka-2.4.1`目录并使用`bin/kafka-server-start.sh -daemon config/server.properties`命令来启动Kafka

8. 在服务器0中测试生产者，结果如下

![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/2.png)

9. 在服务器0中测试消费者，结果如下

![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/3.png)

10. 使用`bin/kafka-server-stop.sh stop`关闭所有服务器的Kafka集群



### Spark Streaming：实时计算Kafka数据

1. 创建一个名为spark_streaming的Scala Maven项⽬，archetype配置如下

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/1.png" style="zoom:25%;" />

2. 修改pom依賴，內容如下

~~~pom
<project xmlns="http://maven.apache.org/POM/4.0.0" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 http://maven.apache.org/maven-v4_0_0.xsd">
  <modelVersion>4.0.0</modelVersion>
  <groupId>org.bupt.lmc2023211248</groupId>
  <artifactId>spark_streaming</artifactId>
  <version>1.0-SNAPSHOT</version>
  <name>${project.artifactId}</name>
  <description>My wonderfull scala app</description>
  <inceptionYear>2010</inceptionYear>
  <licenses>
    <license>
      <name>My License</name>
      <url>http://....</url>
      <distribution>repo</distribution>
    </license>
  </licenses>

  <properties>
    <maven.compiler.source>1.5</maven.compiler.source>
    <maven.compiler.target>1.5</maven.compiler.target>
    <encoding>UTF-8</encoding>
    <scala.version>2.8.0</scala.version>
  </properties>


  <repositories>
    <repository>
      <id>scala-tools.org</id>
      <name>Scala-Tools Maven2 Repository</name>
      <url>http://scala-tools.org/repo-releases</url>
    </repository>
  </repositories>

  <pluginRepositories>
    <pluginRepository>
      <id>scala-tools.org</id>
      <name>Scala-Tools Maven2 Repository</name>
      <url>http://scala-tools.org/repo-releases</url>
    </pluginRepository>
  </pluginRepositories>

  <dependencies>
    <dependency>
      <groupId>org.scala-lang</groupId>
      <artifactId>scala-library</artifactId>
      <version>${scala.version}</version>
    </dependency>

    <!-- Test -->
    <dependency>
      <groupId>junit</groupId>
      <artifactId>junit</artifactId>
      <version>4.8.1</version>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>org.scala-tools.testing</groupId>
      <artifactId>specs_${scala.version}</artifactId>
      <version>1.6.5</version>
      <scope>test</scope>
    </dependency>
    <dependency>
      <groupId>org.scalatest</groupId>
      <artifactId>scalatest</artifactId>
      <version>1.2</version>
      <scope>test</scope>
    </dependency>
  </dependencies>

  <build>
    <sourceDirectory>src/main/scala</sourceDirectory>
    <testSourceDirectory>src/test/scala</testSourceDirectory>
    <plugins>
      <plugin>
        <groupId>org.scala-tools</groupId>
        <artifactId>maven-scala-plugin</artifactId>
        <version>2.15.0</version>
        <executions>
          <execution>
            <goals>
              <goal>compile</goal>
              <goal>testCompile</goal>
            </goals>
            <configuration>
              <args>
                <arg>-make:transitive</arg>
                <arg>-dependencyfile</arg>
                <arg>${project.build.directory}/.scala_dependencies</arg>
              </args>
            </configuration>
          </execution>
        </executions>
      </plugin>
      <plugin>
        <groupId>org.apache.maven.plugins</groupId>
        <artifactId>maven-surefire-plugin</artifactId>
        <version>2.6</version>
        <configuration>
          <useFile>false</useFile>
          <disableXmlReport>true</disableXmlReport>
          <!-- If you have classpath issue like NoDefClassError,... -->
          <!-- useManifestOnlyJar>false</useManifestOnlyJar -->
          <includes>
            <include>**/*Test.*</include>
            <include>**/*Suite.*</include>
          </includes>
        </configuration>
      </plugin>
    </plugins>
  </build>
</project>

~~~

同步maven依賴

3. 刪除Test文件，并新建一个名為App的Object類，內容如下

~~~java
package org.bupt.lmc2023211248

import org.apache.kafka.common.serialization.StringDeserializer
import org.apache.spark.streaming.{Seconds, StreamingContext}
import org.apache.spark.SparkConf
import org.apache.spark.streaming.dstream.{DStream, InputDStream}
import org.apache.spark.streaming.kafka010._
import org.apache.kafka.clients.consumer._

object App {
  def main(args: Array[String]): Unit = {
    // 中创建本地的 sparkconf 对象，包含 2 个执⾏线程，APP 名字命名为“kafka_streaming”
    val conf = new SparkConf().setAppName("kafka_streaming").setMaster("local[2]")
    // 创建本地的 StreamingContext 对象，第⼀参数为上⼀步创建 sparkconf 对象， 第⼆个参数为处理的 时间⽚间隔时间，设置为 3 秒
    val ssc = new StreamingContext(conf, Seconds(3))
    // Kafka 消费者配置
    val kafkaParams = Map[String, Object](
      "bootstrap.servers" -> "lmc-0-2023211248:9092", // 此处需要修改为⾃⼰的主机名称
      "key.deserializer" -> classOf[StringDeserializer],
      "value.deserializer" -> classOf[StringDeserializer],
      "group.id" -> "lmc-2023211248", // 此处需要修改为⾃⼰的 姓名缩写-学号
      "auto.offset.reset" -> "latest",
      "enable.auto.commit" -> (false: java.lang.Boolean)
    )
    // Kafka 主题设置
    val topics: Set[String] = List("test_kafka").toSet
    // 创建 DStream，返回接收到的输⼊数据
    val stream: InputDStream[ConsumerRecord[String, String]] =
      KafkaUtils.createDirectStream[String, String](ssc, LocationStrategies.PreferConsistent,
        ConsumerStrategies.Subscribe[String, String](topics, kafkaParams))
    // 每⼀个 stream 都是⼀个 ConsumerRecord，获取每⼀个 stream 的 value
    var lines: DStream[String] = stream.map((record: ConsumerRecord[String, String]) =>
    {
      record.value()
    })
    // 使⽤ flatMap 和 Split 对收到的字符串进⾏分割
    val words: DStream[String] = lines.flatMap(line => line.split(" "))
    // map 操作将独⽴的单词映射到(word，1)元组，reduceByKey 操作对 pairs 执⾏ reduce 操作获得 单词，词频）元组
    val wordcounts = words.map(word => (word, 1)).reduceByKey((c1, c2) => c1 + c2)
    // 打印结果
    wordcounts.print()
    // Streaming 启动的流程，调⽤ start()函数启动，awaitTermination()函数 表示等待处理结束的信 号。
    ssc.start()
    ssc.awaitTermination()
  }
}

~~~

将其打成jar包并上传至服务器0中

3. 在服务器0上启动hdfs，在服务器1上启动yarn，并在三台服务器上都启动zookeeper以及karfka
4. 在服务器0的`opt/module/kafka-2.4.1`目录中执行`bin/kafka-topics.sh --create --bootstrap-server localhost:9092 --replication-factor 1 --partitions 3 --topic test_kafka`来创建Kafka topic

5. 使用`spark-submit`来提交spark streaming任务

6. 开一个新的服务器0的终端，向Kafka topic中生产数据，结果如下

![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/6.png)

7. 在另一个服务器0中可见如下结果

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/7.png" style="zoom:33%;" />



### 扩展实验

1. 修改java文件，内容如下（增加了按逗号分割等的功能，原代码是只按空格来分割） 

~~~java
package org.bupt.lmc2023211248

import org.apache.kafka.common.serialization.StringDeserializer
import org.apache.spark.streaming.{Seconds, StreamingContext}
import org.apache.spark.SparkConf
import org.apache.spark.streaming.dstream.{DStream, InputDStream}
import org.apache.spark.streaming.kafka010._
import org.apache.kafka.clients.consumer._

object App {
  def main(args: Array[String]): Unit = {
    // 1. Spark 配置
    val conf = new SparkConf().setAppName("kafka_streaming_advanced").setMaster("local[2]")

    // 2. 创建 StreamingContext，每 3 秒处理一次
    val ssc = new StreamingContext(conf, Seconds(3))

    // 【重要修改】使用 updateStateByKey 必须开启 Checkpoint，用于保存历史状态
    // 请确保该目录在你的机器上有写入权限，如果报错请改为具体的绝对路径，如 "file:///tmp/ckpt"
    ssc.checkpoint("./ckpt")

    // 3. Kafka 参数配置 (保持原样)
    val kafkaParams = Map[String, Object](
      "bootstrap.servers" -> "lmc-0-2023211248:9092",
      "key.deserializer" -> classOf[StringDeserializer],
      "value.deserializer" -> classOf[StringDeserializer],
      "group.id" -> "lmc-2023211248-v2", // 修改了一下 group.id 避免与旧程序冲突
      "auto.offset.reset" -> "latest",
      "enable.auto.commit" -> (false: java.lang.Boolean)
    )
    val topics: Set[String] = List("test_kafka").toSet

    // 4. 连接 Kafka 获取数据流
    val stream: InputDStream[ConsumerRecord[String, String]] =
      KafkaUtils.createDirectStream[String, String](ssc, LocationStrategies.PreferConsistent,
        ConsumerStrategies.Subscribe[String, String](topics, kafkaParams))

    // 获取 value 部分
    val lines: DStream[String] = stream.map(_.value())

    // ==========================================
    // 修改点 1：更高级的数据解析 (Parsing)
    // ==========================================
    val words: DStream[String] = lines.flatMap(line => {
        // 使用正则 "\\W+" 分割：意味着按所有"非单词字符"（如逗号、句号、空格）分割
        // 这样 "Hello,World" 会被正确拆分为 "Hello" 和 "World"
        line.split("\\W+")
      })
      .map(_.toLowerCase) // 统一转为小写，避免 "Spark" 和 "spark" 被当成两个词
      .filter(_.nonEmpty) // 过滤掉分割产生的空字符串

    // ==========================================
    // 修改点 2：有状态的数据累加 (Accumulation)
    // ==========================================

    // 定义状态更新函数
    // currentValues: 当前批次（3秒内）某个单词出现的次数列表，例如 Spark 出现了3次，那就是 [1, 1, 1]
    // historyState: 该单词在过去所有批次中累计的总数 (Option类型，因为可能之前没出现过)
    val updateFunc = (currentValues: Seq[Int], historyState: Option[Int]) => {
      val currentCount = currentValues.sum // 计算当前批次的总数
      val historyCount = historyState.getOrElse(0) // 获取历史总数，如果没有则为0
      Some(currentCount + historyCount) // 返回新的总数
    }

    // 使用 updateStateByKey 替代 reduceByKey
    val globalWordCounts: DStream[(String, Int)] = words.map(word => (word, 1))
      .updateStateByKey(updateFunc)

    // 打印结果
    // 这里的打印结果将是"历史累计"的数据，你会发现随着时间推移，数字只会变大，不会清零
    println("-------------------------------------------")
    println("--- Global Word Counts (Accumulated) ---")
    println("-------------------------------------------")
    globalWordCounts.print()

    // 启动
    ssc.start()
    ssc.awaitTermination()
  }
}
~~~

2. 上传到服务器0并重新执行上述的操作
3. 可见结果如下图

![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/8.png)

![](/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%976/9.png)

至此实验结束，关闭hdfs，yarn，Kafka，zookeeper