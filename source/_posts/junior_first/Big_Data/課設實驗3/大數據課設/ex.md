---
title: "Big_Data: 实验3 SparkMachineLearning"
date: "2025-11-12T05:51:31.000Z"
updated: "2025-11-12T05:51:31.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/課設實驗3/大數據課設/ex/
source_file: junior_first/Big_Data/課設實驗3/大數據課設/ex.md
---

## 实验3 SparkMachineLearning

一、实验环境配置

1. 配置spark以及Scala，將`spark-2.4.8-bin-hadoop2.7.tgz`以及`scala-2.11.12.tgz`上傳至服務器0并解壓至`/opt/module`里。
2. 修改`/etc/profile.d/hadoopenv.sh`文件的內容，加入以下配置

```sh
export SCALA_HOME=/opt/module/scala-2.11.12
export PATH=$PATH:$SCALA_HOME/bin
```

之後使用source命令使其生效

3. 使用rsync命令將Scala的安裝及配置同步到另外两台服務器上
4. 在服務器0上修改`spark-env.sh`配置，加入以下內容

```sh
export JAVA_HOME=/opt/module/jdk1.8.0_341
YARN_CONF_DIR=/opt/module/hadoop-2.7.7/etc/hadoop
```

5. 檢查`/opt/module/hadoop-2.7.7/etc/hadoop/yarn-site.xml`中是否有如下配置

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F11-12-25%2013.18.png" style="zoom:25%;" />

6. 創建`/etc/profile.d/sparkenv.sh`文件，并加入以下內容

~~~sh
export SPARK_HOME=/opt/module/spark-2.4.8
export PATH=$PATH:$SPARK_HOME/bin::$SPARK_HOME/sbin
~~~

保存退出後使用source命令使其生效



二、实验代碼編輯

1. 在IDEA中新建一个spark_ml的項目
2. 配置pom文件的依賴

~~~xml
<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0
http://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <groupId>org.bupt.lmc2023211248</groupId>
    <artifactId>spark_ml</artifactId>
    <version>1.0-SNAPSHOT</version>
    <properties>
        <maven.compiler.source>8</maven.compiler.source>
        <maven.compiler.target>8</maven.compiler.target>
        <project.build.sourceEncoding>UTF-8</project.build.sourceEncoding>
        <spark.version>2.4.8</spark.version>
        <scala.version>2.11.12</scala.version>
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
    <dependencies>
        <dependency>
            <groupId>org.scala-lang</groupId>
            <artifactId>scala-library</artifactId>
            <version>${scala.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.spark</groupId>
            <artifactId>spark-core_2.11</artifactId>
            <version>${spark.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.spark</groupId>
            <artifactId>spark-sql_2.11</artifactId>
            <version>${spark.version}</version>
        </dependency>
        <dependency>
            <groupId>org.apache.spark</groupId>
            <artifactId>spark-mllib_2.11</artifactId>
            <version>${spark.version}</version>
        </dependency>
    </dependencies>
    <build>
        <plugins>
            <plugin>
                <groupId>org.scala-tools</groupId>
                <artifactId>maven-scala-plugin</artifactId>
                <version>2.15.2</version>
                <executions>
                    <execution>
                        <goals>
                            <goal>compile</goal>
                            <goal>testCompile</goal>
                        </goals>
                    </execution>
                </executions>
            </plugin>
        </plugins>
    </build>
</project>
~~~



3. 同步maven後，在plugins中安裝Scala
4. 在main目錄下創建名為scala的文件夾，并使其為資源根目錄
5. 在Project structure Libraies中新增一个Scala SDK，并下載其2.11.12版本

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F11-12-25%2012.36%20(1).png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F11-12-25%2012.37.png" style="zoom:25%;" />

6. 在scala目錄下創建一个名為org.bupt.lmc2023211248的目錄，并創建一个名為App的Object類
7. 類中內容如下

~~~java
package org.bupt.lmc2023211248

import org.apache.spark.{SparkConf, SparkContext}
import org.apache.spark.ml.Pipeline
import org.apache.spark.ml.classification.LogisticRegression
import org.apache.spark.ml.feature.{IndexToString, StringIndexer, VectorIndexer}
import org.apache.spark.ml.linalg.{Vector, Vectors}
import org.apache.spark.sql.{Row, SQLContext}
object App {
  // ⽤case class定义⼀个数据类Iris，包含特征向量和标签两个部分
  case class Iris(features: org.apache.spark.ml.linalg.Vector, label: String)
  def main(args: Array[String]): Unit = {
    val conf = new SparkConf().setMaster("local[*]").setAppName("ml_classification")
    // 直接通过 Spark Context 对象 sc，创建本地的SQLContext对象
    val sc = new SparkContext(conf)
    val sqlContext = new SQLContext(sc)
    import sqlContext.implicits._
    // 读取⽂本⽂件，定义⼀个Iris模式的RDD并转换为DataFrame，并显示
    val data =
      sc.textFile("file:///opt/software/iris.txt").map(_.split(",")).map(p =>
        Iris(Vectors
          .dense(p(0).toDouble, p(1).toDouble,
            p(2).toDouble, p(3).toDouble), p(4))).toDF()
    data.show()
    // 获取标签列和特征列，进⾏索引并重命名，StringIndexer()可以对⼀列类别型的特征（或标签） 进⾏编码，使其数值化
    val labelIndexer = new
        StringIndexer().setInputCol("label").setOutputCol("indexedLabel").fit(data)
    val featureIndexer = new
        VectorIndexer().setInputCol("features").setOutputCol("indexedFeatures").fit(data
    )
    // 设置LogisticRegression算法参数。这⾥设置迭代次数为500，规范化项为0.3，混合参数α为 0.8（为0是l2惩罚项，为1是l1惩罚项）
    val lr = new
        LogisticRegression().setLabelCol("indexedLabel").setFeaturesCol("indexedFeatures").setMaxIter(500).setRegParam(0.3).setElasticNetParam(0.8)
    // 设置IndexToString转换器，把预测的类别重新转换为字符型
    val labelConverter = new
        IndexToString().setInputCol("prediction").setOutputCol("predictedLabel")
      .setLabels(labelIndexer.labels)
    // 设置机器学习流⽔线，上⼀个阶段输出是本阶段的输⼊
    val lrPipeline = new Pipeline().setStages(Array(labelIndexer, featureIndexer, lr,
      labelConverter))
    // 随机划分训练集和测试集，训练集占⽐70%，并进⾏数据训练和测试
    val Array(trainingData, testData) = data.randomSplit(Array(0.7, 0.3))
    val model = lrPipeline.fit(trainingData)
    val lrPredictions = model.transform(testData)
    lrPredictions.select("predictedLabel", "label", "features",
      "probability").collect().foreach { case Row(predictedLabel: String, label: String,
    features: Vector, prob: Vector) => println(s"($label, $features) --> prob=$prob, predicted Label=$predictedLabel") }
    }
  }

~~~

隨後打成jar包并上傳至服務器0

8. 启動hdfs以及yarn
9. 使用`spark-submit --class org.bupt.lmc2023211248.App --master yarn --deploy-mode client spark_ml-1.0-SNAPSHOT.jar`命令運行spark，可得最終實驗結果

<img src="/images/junior_first/Big_Data/%E8%AA%B2%E8%A8%AD%E5%AF%A6%E9%A9%973/%E5%A4%A7%E6%95%B8%E6%93%9A%E8%AA%B2%E8%A8%AD/%E5%BD%B1%E5%83%8F11-12-25%2013.27.png" style="zoom:25%;" />



### 擴展實驗

可以考慮優化特征工程來提升模型對於特征的捕獲能力，比如對特征進行归一化、標準化等的操作。

也可加入L1，L2正則化來使模型訓練更早的停止，有助於防止模型過擬合，也能夠提升在測試集上的準確率。





