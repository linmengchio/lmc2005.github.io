---
title: "Big_Data: Flume架構"
date: "2025-10-15T13:21:16.000Z"
updated: "2025-10-15T13:21:16.000Z"
categories:
  - junior_first
  - Big_Data
permalink: junior-first/big_data/flume/
source_file: junior_first/Big_Data/Flume.md
---

### Flume架構
- Flume用於數據采集，將數據源流到HDFS中
![flume-struc](/images/junior_first/Big_Data/images/flume_struc.png)

  <br>
  
- Source：捕獲數據并傳送到一个或多个channel中
  - 監聽外部端口并將其數據轉換為Flume event（event是Flume处理數據的最小單元，由headers及Body組成）
![source](/images/junior_first/Big_Data/images/source.png)
  
  <br>
  
- Channel：用於緩存數據，隔離了 Source 和 Sink 的速度差異
  - 數據寫入 Channel（Source 事務）和數據從 Channel 讀出（Sink 事務）都是以事務方式執行的，只有兩邊都成功，數據才算真正處理完畢。
  - 常見類型：Memory channel、File channel
  
<br>

- Sink：從 Channel 中讀取 Event，並將其傳輸到配置好的外部儲存或處理系統
![Sink](/images/junior_first/Big_Data/images/Sink.png)


### Flume 使用(source netcat)
1. 配置conf文件，定義source、channel、sink
![conf](/images/junior_first/Big_Data/images/conf.png)
2. 在conf目錄下運行flume，命令如下
```bash
flume-ng agent -n a1 -c ./ -f example.conf -Dflume.root.logger=INFO,console
```
```bash
Att: 在/conf/flume-env.sh中設置（JAVA虛擬機）export JAVA_OPTS="-Dflume.root.logger=INFO,console"後只需執行
flume-ng agent -n a1 -c ./ -f example.conf 即可
```
3. 因為source是netcat類型，故需新開一个終端并使用如下使用向指定的端口發送數據
```bash
nc localhost 1105
```

### Flume 使用(source exec)監控單日志文件
1. 配置文件如下
![exec](/images/junior_first/Big_Data/images/exec_conf.png)
2. 執行启動命令

### 監控多日志文件
