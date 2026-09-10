---
title: "Big_Data: 实验3-1： HBase环境部署"
date: "2025-11-19T05:23:31.000Z"
updated: "2025-11-19T05:23:31.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/基礎-實驗3/experiment3-1/
source_file: junior_first/Big_Data/基礎 實驗3/experiment3-1.md
---

## 实验3-1： HBase环境部署

---

### 1. 实验环境

- 华为云 云服务器x3: lmc-0-2023211248, lmc-1-2023211248, lmc-2-2023211248

- 系统版本： CentOS 7.8

- JDK版本: 1.8.0_341

- Hadoop环境：
  - 版本： 2.7.7



### 2. ZOOKEEPER 3.5.10 部署

2.1:使用scp命令將文件夾中的`apache-zookeeper-3.5.10-bin.tar.gz`上传到lmc-0-2023211248服务器中，并解压至`/opt/module`中

2.2:进入zookeeper目录并执行`cp conf/zoo_sample.cfg conf/zoo.cfg`

2.3:修改conf/zoo.cfg中的配置，内容如下

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/1.png" style="zoom:25%;" />

2.4: 建立zookeeper的数据文件夹并编辑环境变量文件`/etc/profile.d/hadoopenv.sh`, 加入如下內容

~~~sh
# ZK_HOME
export ZK_HOME=/opt/module/zookeeper-3.5.10

export PATH=$PATH:$ZK_HOME/bin
~~~



2.5:使用rsync命令将配置同步到另外两台服务器，并执行source命令以重新加载环境变量

2.6:使用以下命令配置本地myid

~~~sh
# 在lmc-0-2023211248上執行
echo 0 >> /opt/module/zookeeper-3.5.10/zkData/myid

# 在lmc-1-2023211248上執行
echo 1 >> /opt/module/zookeeper-3.5.10/zkData/myid

# 在lmc-2-2023211248上執行
echo 2 >> /opt/module/zookeeper-3.5.10/zkData/myid
~~~



2.7:在三启服务器上都执行`zkServer.sh start`命令来启动zookeeper

2.8:使用`zkServer.sh status`来查看每个服务器上的启动情况，结果如下

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/2.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/3.png" style="zoom:25%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/4.png" style="zoom:25%;" />



### 3. 安装HBASE

3.1:同上，约文件上传至服务器并解压

3.2:修改`/opt/module/hbase-2.0.6/conf/hbase-env.sh`的內容，加入如下內容

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/5.png" style="zoom:25%;" />

3.3:修改`hbase-site.xml`中的內容，內容如下

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/6.png" style="zoom:25%;" />

3.4:修改regionservers中的内容，内容为三个服务器的名字

3.5:將以下內容加入`/etc/profile.d/hadoopenv.sh`中

~~~sh
# HBASE_HOME
export HBASE_HOME=/opt/module/hbase-2.0.6
export PATH=$PATH:$HBASE_HOME/bin
~~~

3.6: 同步配置到另外两台主机

3.7: 在服务器0先执行`start-dfs.sh`再执行`start-hbase.sh`，随后使用jps查看启动结果，结果如图

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/7.png" style="zoom:35%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/8.png" style="zoom:35%;" />

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/9.png" style="zoom:35%;" />



3.8: 执行`hbase shell`后执行`list`，结果如图

<img src="/images/junior_first/Big_Data/%E5%9F%BA%E7%A4%8E%20%E5%AF%A6%E9%A9%973/10.png" style="zoom:35%;" />

3.9:随后按该顺序hbase -> hdfs -> zookeeper关闭