---
title: "Database: CH7: Relational DataBase Design"
date: "2025-12-25T11:57:49.000Z"
updated: "2025-12-25T11:57:49.000Z"
categories:
  - junior_first
  - Database
permalink: junior-first/database/ch7/
source_file: junior_first/Database/CH7.md
---

## Relational DataBase Design

---

#### 1. function dependency

<img src="/images/junior_first/Database/CH7-1.png" style="zoom:33%;" />

e.g

ID -> name 當且仅當 

t1(ID) = t2(ID) => t1(name) = t2(name)



**使用函數依賴來定義超鍵、候選鍵**

1. 超鍵：K是超鍵當且仅當 K->R

   即K的屬性集可唯一决定一个元組。包含超鍵的集合也是超鍵

   

2. 候選鍵（最小的超鍵）：

   <img src="/images/junior_first/Database/CH7-2.png" style="zoom:25%;" />

即K的屬性集可唯一决定一个元組，且其屬性集的所有子集都無法决定一个元組



*依賴具有可傳遞性*



#### 2. trivial dependency 平凡依賴

<img src="/images/junior_first/Database/CH7-3.png" style="zoom:35%;" />

左右兩邊都存在同樣的屬性時



#### 3. 部分依賴

<img src="/images/junior_first/Database/CH7-4.png" style="zoom:33%;" />



#### 4. 函數依賴閉包

<img src="/images/junior_first/Database/CH7-5.png" style="zoom:50%;" />

***邏輯推導 :***

<img src="/images/junior_first/Database/CH7-6.png" style="zoom:33%;" />

<img src="/images/junior_first/Database/CH7-8.png" style="zoom:33%;" />



e.g

<img src="/images/junior_first/Database/CH7-7.png" style="zoom:33%;" />



#### 5. 屬性集閉包

<img src="/images/junior_first/Database/CH7-9.png" style="zoom:33%;" />

***計算屬性集閉包 $$\alpha^+$$***

Step1: 將$\alpha$加入到$\alpha^+$中

Step2: 當$\alpha^+$有變化時進行循環，遍歷F中的每个依賴 β→γ , 若β包含在$\alpha^+$中則把γ也加入到$\alpha^+$中。當完整遍歷每个F後$\alpha^+$都沒變則停止。

e.g

<img src="/images/junior_first/Database/CH7-10.png" style="zoom:33%;" />

**屬性集閉包的作用**

1. 判斷一个屬性集是否是超鍵

   若$\alpha$為超鍵，則$\alpha^+$應包含了R中的所有屬性

   

2. 判斷函數依賴

​	若存在一个函數依賴β→γ, 則$β^+$中必然要包含γ，否則依賴不成立

3. 計算F的閉包

​	對於R中的每个屬性，計算其對應的閉包，每个屬性和其閉包中的每个元素中存在函數依賴關係



#### 6. Canonical Cover /Minimal Cover

**規範覆蓋 (Canonical Cover)** $F_c$ 是一個**「最小」**的函數依賴集合，它與原始的函數依賴集合 F **等價 (equivalent)**

這里的等價指的是兩者的***閉包等價***

<img src="/images/junior_first/Database/CH7-11.png" style="zoom:33%;" />

RHS指的是右側冗余



***由F計算出$F_c$***

<img src="/images/junior_first/Database/CH7-15.png" style="zoom:33%;" />



e.g

<img src="/images/junior_first/Database/CH7-16.png" style="zoom:50%;" />

#### 7. 無關屬性Extraneous Attributes

<img src="/images/junior_first/Database/CH7-12.png" style="zoom:50%;" />

e.g

<img src="/images/junior_first/Database/CH7-13.png" style="zoom:50%;" />

若$(AD)^+$中包含B則代表從原F中可由其他依賴（未被刪的依賴）推出新的依賴AD->B，證明原F邏輯蘊含了F'，所以C是無關屬性



判斷算法：

<img src="/images/junior_first/Database/CH7-14.png" style="zoom:50%;" />



#### 8. NF（important）

*鍵屬性指的是包含在候選鍵中的任一屬性*



**多屬性依賴集的候選鍵的求法**

Step 1: 將R的所有屬性分為L、R、N（函數依賴的兩邊都沒出現）、LR（兩邊都出現）。并令X代表LUN。Y代表LR。

Step 2: 求$X^+$，若包含R的所有屬性，則X為唯一候選鍵，結束算法，否則繼續。

Step 3: 在Y中取一屬性A，求$(XA)^+$，若包含所有屬性則進入下一步，否則換一屬性A并重覆該Step，直至試完所有Y中的屬性。

Step 4: 若已找出所有的候選關鍵字則結束，否則從Y中取2、3...个屬性重覆Step3的方法



##### 1NF

1. **所有屬性**都必須是**原子性**的
2. 表格中**沒有多值屬性**或**複合屬性**

判斷：檢查表格中**每個儲存格**是否只包含一個單一、不可再分的原子值



##### 2NF

1. 滿足 **1NF**
2. **所有非鍵屬性**都必須**完全函數依賴**於**整個候選鍵**。 (即非主鍵屬性不能只依賴於候選鍵的**部分**屬性)

判斷：找出所有**非鍵屬性**，確保它們都依賴於**整個候選鍵**



##### 3NF

1. 滿足 **2NF**
2. **沒有非鍵屬性**可以**函數決定**另一個**非鍵屬性**。 (即不存在 A→B 且 B→C 的情況，其中 A是鍵，但 B 和 C 都是非鍵屬性)

判斷：找出所有**非鍵屬性**，確保它們之間**沒有函數依賴關係** (即它們都直接依賴於鍵，而非間接依賴於另一個非鍵屬性)



##### BCNF

如果关系模式R是1NF，且每个属性都不**部分依赖**于**候选键**也不**传递依赖**于候选键，那么称R是BC范式

**即每个非平凡依賴的左部都必須是候選鍵**





***1NF -> 2NF***

Step 1: 找出所有非鍵屬性，判斷是否部分依賴候選鍵。

Step 2: 若是則將**涉及部分依賴**的屬性單獨建一个新表，新表的主鍵是**被部分依賴的候選鍵屬性**



***2NF -> 3NF***

Step 1: 判斷是否存在A->B, B->C（A為主鍵，B、C都為非主鍵）

Step 2: 若存在則將該表一分為二，表1含A, B（主鍵為A），表2含B, C（主鍵為B）



***3NF -> BCNF***

Step 1: 有問題的函數依賴 X→Y 的兩個部分作為新表的屬性

Step 2: 從原表 R 中移除被決定屬性 Y，但保留決定因素 X 作為**外鍵**



##### Algorithm

**R --> 3NF**

Step 1: 由F計算出$F_c$

Step 2: 對於$F_c$中的每个X->Y，都創建一个$R_i$ ＝XUY 在該$R_i$中X為候選鍵。由此可得一組關係模式D＝{R1, R2, R3, ...}

Step 3: 計算原R的一个候選鍵K 

Step 4: 檢查D中是否存在某个$R_i$ 使得K包含於$R_i$，若存在則結果為D，不存在則結果為DUK（多个候選鍵的話隨便選一个加入即可）



**R --> BCNF**

Step 1: D ＝ {R}

Step 2: 從 D 中選擇一個**不滿足 BCNF** 的關係 Ri并在 Ri 的屬性上找出一個違反 BCNF 定義的**非平凡函數依賴** X→Y

Step 3: 將違反 BCNF 的關係 Ri 移除，並用兩個新的關係模式 Rnew1 和 Rnew2 取代它

​	Rnew1=X∪Y，**X 是主鍵**，部分依賴為原F中兩邊的屬性都包含在Rnew的依賴。

​	Rnew2=(Ui/Y)∪X （Ui是Ri的屬性集），**X 作為外鍵**連接到 Rnew1，主鍵繼承自上一R，部分依賴（即非平凡函數依賴）為原F中兩邊的屬性都包含在Rnew的依賴。

​	D=(D/{Ri})∪{Rnew1,Rnew2}

Step 4: 當D中沒有不滿足BCNF時停止



判斷是否BCNF：$F^+$中的所有函數依賴都要滿足BCNF

---

## Conclusion

> [!IMPORTANT]
>
> 1. 函數依賴閉包：$F^+$ = F使用所有邏輯推導的結果
>
> 2. 屬性集閉包：$\alpha^+ = \alpha+由\alpha可推導出的屬性$
>
> ​	用於判斷是否是超鍵、是否依賴成立 
>
> 3. 計算$F_c$：應用union律後去除所有無關屬性
>
>    去除無關屬性：左無關計算$(\alpha-A)^+(F)是否包含\beta$，包含則無關
>
>    右無關計算$F'=(F-\{\alpha->\beta\})U\{(\alpha->(\beta-A))\}$, 判斷$(\alpha^+)(F')中是否包含A$
>
> 4. 計算候選鍵
>
>    X＝LUN＝>$（X^+）$包含R所有元素則結束，否則將LUN的結果與Y一个一个的結合求閉包
>
>    Y＝LR
>
> 5. R-->3NF
>
>    求$F_c$對其所有依賴都創建一个新表，每个依賴的左部就是其表的候選鍵。得到D={R1, R2,...} 隨後計算原R的候選鍵，（多選其一即可）并入D即可
>
> 6. R-->BCNF
>
> ​	求候選鍵，由第一个依賴開始看是否滿足BCNF的定義，不滿足就拆成兩个表，依賴的左部為X，右部為Y。
>
> ​	新表1由X和Y組成，X為Key，Fnew為上一个F中左右都包含目前的R的依賴
>
> ​	新表2由原表中去除Y加入X來組成，Key為上一个R的Key，Fnew為上一个F中左右都包含目前的R的依賴
>
> ​	不斷重覆直至所有R都滿足BCNF
>
> 7. 判斷無損分解
>
> <img src="/images/junior_first/Database/CH7-17.png" style="zoom:50%;" />
>
> 8. 判定分解是否是函數依賴保持的
>
> <img src="/images/junior_first/Database/CH7-18.png" style="zoom:50%;" />


