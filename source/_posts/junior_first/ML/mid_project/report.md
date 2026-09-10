---
title: "ML: 機器學習期中項目：房價預測"
date: "2025-11-17T10:49:32.000Z"
updated: "2025-11-17T10:49:32.000Z"
categories:
  - junior_first
  - ML
permalink: junior-first/ml/mid_project/report/
source_file: junior_first/ML/mid_project/report.md
---

## 实验报告：基于机器学习的房价预测与模型分析

### 1. 实验目的与方法



#### 实验目的

1. 总结一个基于实际数据集进行机器学习的完整过程，并解释各阶段操作的目的。
2. 探讨在多层神经网络中，不删除高相关性特征对模型结果的影响。
3. 通过调整 MLPRegressor 的训练迭代次数，模拟并观察模型由良好拟合转为过拟合的过程，并记录其性能指标。



#### 实验方法

实验基于提供的 `HousePrice.py` 源代码，使用Scikit-learn 的 `MLPRegressor` 模块，并通过以下方式进行修改和观察：



1. 特征选择实验：修改 `DeleteFeaturesWithHighCorrelation` 方法，保留原本会被删除的高相关特征，重新执行预处理和 MLP 模型训练。
2. 过拟合实验：固定 MLPRegressor 的网络结构（`hidden_layer_sizes=(50, 20)`），分三次设定不同的最大迭代次数（`max_iter`），记录每次训练后训练集和验证集的均方根误差。



### 2. 机器学习关键流程总结 



1. 数据理解与清洗
   - 了解数据结构、目标变量分布、识别和删除缺失值过多的特征，确保数据质量
2. 数据预处理与特征工程
   - 处理剩余缺失值，对偏态数据进行对数变换，将类别特征进行One-Hot 编码，并进行标准化，使数据格式适应模型输入
3. 特征选择
   - 找出并删除与其他特征高度相关的冗余特征，以防止多重共线性，并降低模型复杂度
4. 模型训练、融合与评估
   - 训练多种单一模型，使用模型融合提升泛化能力，并透过验证集上的 RMSE 和 R2 评估模型性能



### 3. 特征选择对 MLPRegressor 的影响

#### 实验设定

- 原流程 (已选择特征)：已删除高相关性特征（如 `TotRmsAbvGrd`, `GarageCars`, `1stFlrSF`, `GarageYrBlt`），输入特征维度 D原=195。
- 新实验 (未选择特征)：注释掉 `DeleteFeaturesWithHighCorrelation` 中删除高度相关特征的代码。输入特征维度 D新=304 (保留了高相关特征)。



#### 实验结果

| 实验组           | 输入维度 | 训练集 RMSE | 验证集 RMSE | 验证集 R2 |
| ---------------- | -------- | ----------- | ----------- | --------- |
| 已删除高相关特征 | 195      | 0.01        | 0.16        | 0.83      |
| 未删除高相关特征 | 304      | 0.04        | 0.18        | 0.79      |

![](/images/junior_first/ML/mid_project/1.png)

​												已删除高相关特征



![](/images/junior_first/ML/mid_project/2.png)

​												未删除高相关特征

#### 结果分析

若不进行特征选择对 MLPRegressor 造成的影响可以总结为以下三点：

1. 泛化能力显著恶化：
   - 验证集性能下降：验证集 RMSE 从 0.16 恶化至 0.18，同时 R2 从 0.83 下降到 0.79。
   - 原因： 增加的 109 维冗余特征和噪声，使得模型难以在新数据上做出准确预测。
2. 过拟合程度轻微缓解：
   - 训练集性能下降： 训练集 RMSE 从极度过拟合的 0.01 上升至 0.04



### 4. MLPRegressor 过拟合实验 



通过调整 `MLPRegressor` 的 `max_iter` 参数，观察模型性能变化。



#### 实验设定

- 模型：MLPRegressor (`hidden_layer_sizes=(50, 20)`)
- 数据集：使用原流程（已删除高相关特征，维度 195）的标准化数据。



#### 实验结果

​												**max_iter=5 -- 欠拟合**

![](/images/junior_first/ML/mid_project/3.png)

​												**max_iter=500 -- 过拟合**

![](/images/junior_first/ML/mid_project/4.png)

​												**max_iter=5000 -- 过拟合**

![](/images/junior_first/ML/mid_project/5.png)



#### 结果分析

1. 欠拟合：当迭代次数过少（5 次）时，训练集和验证集 RMSE 都较高，这表明模型尚未充分学习数据中的模式。
2. 过拟合：当迭代次数过多（500次）时，训练集 RMSE和验证集 RMSE差距很大，发生了典型的过拟合。