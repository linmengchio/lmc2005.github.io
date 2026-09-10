---
title: "Algorithm: 算法期末複習筆記"
date: "2025-12-28T12:17:29.000Z"
updated: "2025-12-28T12:17:29.000Z"
categories:
  - junior_first
  - Algorithm
permalink: junior-first/algorithm/final_note/
source_file: junior_first/Algorithm/FINAL_NOTE.md
---

### CH1 Time complexity prove

1. 證大O

   > [!IMPORTANT]
   >
   > 定義：若$f(n)=O(g(n))$，則必然存在$n_0$以及常數C，當$n>n_0$時有$0<=f(n)<=Cg(n)$
   >
   > 
   >
   >
   > 證明步驟
   >
   > - 寫出定義
   > - 將$g(n)$放縮為只有最高次，且將其分割為與$f(n)$對應的系數
   > - 對於上面的不等式，當n>=1時不等式成立
   > - 故可取C＝上面放縮完的系數和，以及$n_0=1$，當滿足C以及n0時$f(n)<=C(g(n))$
   > - 所以$f(n)=O(g(n))$成立

   

2. 證大$\Omega$

   > [!IMPORTANT]
   >
   > 定義：若$f(n)=\Omega(g(n))，則必存在n_0以及常數C，使得當n>=n_0時有0<=Cg(n)<=f(n)$
   >
   > 
   >
   > 證明步驟：
   >
   > - 寫出定義
   > - 取定C值，C值必須使得C(g(n))可去掉f(n)的最高次，并可以與其低一次的進行系數抵消
   > - 解出n值範圍
   > - 取C、n0并寫出滿足這兩值時定義成立，所以得證



3. master theory

> [!IMPORTANT]
>
> - 先求$n^{log_ba}$（b為分母，a為系數）
> - 若$n^{log_ba}=f(n)$，直接得出Time complexity是$$n^{log_ba}logn$$
> - 若$n^{log_ba}>f(n)$，則需找出一个 $\epsilon $ 使得 $n^{log_ba - \epsilon} \ge f(n)$即可，time complexity為$n^{log_na}$
> - 若$n^{log_ba}<f(n)$，則需找出一个 $\epsilon $ 使得 $n^{log_ba + \epsilon} \le f(n)$即可，time complexity為$f(n)$



4. 齐次線性方程組求解

- 令$a_n=r^n$，并全式除以r最低的次冪得出特征方程
- 解特征方程
  - 無重根
    - 解形式為$a_n=c_1(r_1)^n+c_2(r_2)^n$
    - 代入$a_0, a_1$解出常數
  - 有重根
    - 解形式為$ a_n = c_1 (r)^n + c_2 \cdot n \cdot (r)^n $
    - 代入$a_0, a_1$解出常數
  - 重根＋單根
    - $ a_n = \underbrace{c_1 (2)^n + c_2 n (2)^n}_{\text{針對重根 2}} + \underbrace{c_3 (5)^n}_{\text{針對單根 5}} $



### CH 2 分治递归

> [!CAUTION]
>
> ##### 归并排序（穩定）
>
> 1. 時間复雜度分析
>
>    由於归并排序是穩定的，對於最好、最壞、平均的递归方程都是$T(n)=2T(\frac{n-1}{2})+O(n)$
>
>    所以其**時間复雜度為$O(nlogn)$** 
>
> 1. 算法過程演算
>
>    - 一直向左递归，直到兩个子節點都是有序數組時，進行归并（左邊的數組元素會比右邊多一）
>
> 1. 代碼實現
>
>    ~~~python
>    def merge_sort(array, left, right):
>        if left < right:
>            mid = (left+right)//2
>            merge_sort(array, left, mid)
>            merge_sort(array, mid+1, right)
>            merge(array, left, mid, right)
>    
>    def merge(array, left, mid, right):
>        len_L = mid-left+1
>        len_R = right-mid
>    
>        L = [0] * len_L
>        R = [0] * len_R
>    
>        for i in range(len_L):
>            L = array[left+i]
>        for j in range(len_R);
>        	R = array[mid+1+j]
>    
>        i = 0
>        j = 0
>        k = left
>    
>        while i < len_L and j < len_R:
>            if L[i] < R[j]:
>                array[k] = L[i]
>                i += 1
>            else:
>                array[k] = R[j]
>                j += 1
>            k += 1
>        while i < len_L:
>            array[k] = L[i]
>            k += 1
>            i += 1
>        while j < len_R:
>            array[k] = R[j]
>            k += 1
>            j += 1
>    ~~~
>
> 
>
> ##### 快速排序 （不穩定）
>
> 1. **時間复雜度**分析
>    - 最好：與归并一樣$T(n)=2T(\frac{n-1}{2})+O(n)$可得time complexity為$O(nlogn)$
>    - 最壞：$T(n)=T(n-1)+cn$ 可得time complexity為$O(n^2)$
>    - 平均：递归樹高為$log_{\frac{10}{9}}n$, 每層n次，故得time complexity為$O(nlogn)$
> 1. 算法過程演算
>    - 使用數組的第一个元素作pivot，該位置就假設是一个空
>    - 初始化左右指針，右指針先走，當遇到比pivot小的，則把該元素放到上一个空里，該元素原位置變為空
>    - 之後左指針走，不斷的左右指針交替走，直到相遇，將pivot放在相遇的位置
>    - pivot放好後，下一次只处理除pivot外的左、右子數組
> 3. 代碼實現
>
> ~~~python
> def quick_sort(array, left, right):
>     if left < right:
>         pivot = partition(array, left, right)
>         quick_sort(array, left, pivot-1)
>         quick_sort(array, pivot+1, right)
> 
> def partition(array, left, right):
>     pivot = array[left]
>     i = left + 1
>     j = right
> 
>     while True:
>         while i <= j and array[i] <= pivot:
>             i += 1
>         while i <= j and array[j] > pivot:
>             j -= 1
>         if i < j:
>             array[i], array[j] = array[j], array[i]
>         else:
>             break
>     
>     # 【關鍵修正】將 pivot 交換到正確的位置 j
>     array[left], array[j] = array[j], array[left]
>     
>     return j
> ~~~
>
> 



### CH 3 動態規划

> [!CAUTION]
>
> ##### 最長公共子序列
>
> 1. 最優子結構證明
>
>    - 要分最後一个字符相同、不相同兩種情況來分別進行證明
>
>    - 情況1
>
>      - **假設**：假設 $Z_{k-1}$ **不是** $X_{sub}$ 和 $Y_{sub}$ 的最優解。
>      - **推論**：這意味著存在另一個公共子序列 $W$，它是 $X_{sub}$ 和 $Y_{sub}$ 的 LCS，且長度 **$|W| > |Z_{k-1}|$**。
>      - **構造矛盾**：
>        *   既然 $W$ 是子問題的公共子序列，我們可以把字符 $c$ 加到 $W$ 的後面，構成一個新的序列 $W' = W + c$。
>        *   $W'$ 必然是原序列 $X$ 和 $Y$ 的公共子序列。
>        *   其長度 $|W'| = |W| + 1 > |Z_{k-1}| + 1 = |Z|$。
>        *   **結果**：我們找到了一個比 $Z$ 更長的公共子序列 $W'$。
>      - **矛盾**：這與前提「$Z$ 是最長公共子序列」矛盾。
>
>      情況2
>
>      - **分析**：因為 $x_m \neq y_n$，所以 $Z$ 的最後一個字符不可能同時由 $x_m$ 和 $y_n$ 匹配而來。這意味著 $Z$ 必定不包含 $x_m$ **或者** 不包含 $y_n$（至少有一個沒被用到）。
>      - **假設**：假設 $Z$ 不包含 $x_m$（即 $Z$ 其實是 $X_{sub}$ 和 $Y$ 的公共子序列），但 $Z$ **不是** $X_{sub}$ 和 $Y$ 的**最優解**。
>      - **推論**：這意味著存在一個更長的序列 $W$，它是 $X_{sub}$ 和 $Y$ 的最優 LCS，且 **$|W| > |Z|$**。
>      - **構造矛盾**：
>        *   既然 $W$ 是 $X_{sub}$ 和 $Y$ 的公共子序列，那它理所當然也是 $X$（包含了 $X_{sub}$）和 $Y$ 的公共子序列。
>        *   **結果**：我們找到了一個比 $Z$ 更長的公共子序列 $W$。
>      - **矛盾**：這與前提「$Z$ 是 $X$ 和 $Y$ 的最長公共子序列」矛盾。
>
> 2. 時間复雜度
>
>    $O(m*n)$
>
> 3. 定義狀態
>
>    dp\[i][j]
>
>    X的前i个字符與Y的前j个字符的最長公共子序列
>
> 4. 狀態方程
>
>    - if str1 == str2, dp\[i][j] = 1 + dp\[i-1][j-1]
>    - Else, max(dp\[i-1][j], dp\[i][j-1])
>
> 5. 代碼實現
>
> ~~~python
> def LCS(str1, str2):
>     dp = [[0] * len(str2) for _ in len(str1)]
> 
>     for i in range(len(str1)+1);
>     	for j in range(len(str2)+1):
>             if str1[i]  == str2[j]:
>                 dp[i][j] = 1 + dp[i-1][j-1]
>             else:
>                 dp[i][j] = max(dp[i-1][j], dp[i][j-1])
> 
>     return dp
> ~~~
>
> **擴展**
>
> - 最長递减子序列
>
>   - Y為X的降序，將X和Y求LCS
>
> - 最長回文子序列
>
>   - Y為X的逆序，將X和Y求LCS
>
> - 最少插入次數構造回文串
>
>   - Y為X的逆序，將X和Y求LCS，隨後用len(X)-result
>
> 
>
>
> ##### 最大子段和
>
> 1. 最優子結構性質
>
>    - 如果 $S_i$ 不僅僅包含 $a_i$，那麼它可以被分解為兩部分：
>      $$S_i = S_{i-1} + \{a_i\}$$
>      其中 $S_{i-1}$ 是 $S_i$ 去掉最後一個元素 $a_i$ 後剩下的子段，顯然 $S_{i-1}$ 是一個以 $a_{i-1}$ 結尾的子段。
>
>      **第二步：反證**
>      假設最優子結構**不成立**。
>      這意味著：$S_{i-1}$ **不是**以 $a_{i-1}$ 結尾的最大子段和。
>      也就是說，存在另一個以 $a_{i-1}$ 結尾的子段 $S'_{i-1}$，使得：
>      $$\text{Sum}(S'_{i-1}) > \text{Sum}(S_{i-1})$$
>
>      **第三步：構造矛盾 (剪貼)**
>      我們構造一個新的以 $a_i$ 結尾的子段 $S'_i$，將 $S'_{i-1}$ 與 $a_i$ 連接：
>      $$S'_i = S'_{i-1} + \{a_i\}$$
>
>      計算新子段的和：
>      $$
>      \begin{aligned}
>      \text{Sum}(S'_i) &= \text{Sum}(S'_{i-1}) + a_i \\
>      \text{因為 } \text{Sum}(S'_{i-1}) &> \text{Sum}(S_{i-1}) \quad (\text{根據假設}) \\
>      \text{所以 } \text{Sum}(S'_{i-1}) + a_i &> \text{Sum}(S_{i-1}) + a_i \\
>      \text{即 } \text{Sum}(S'_i) &> \text{Sum}(S_i)
>      \end{aligned}
>      $$
>
> 2. 時間复雜度
>
>    $O(n)$
>
> 3. 狀態定義
>
>    dp[i]為第i个位置的最大子段和
>
> 4. 狀態方程
>
>    $dp[i] = max(nums[i] + dp[i-1], nums[i])$
>
> 5. 代碼實現
>
> ~~~python
> def max_seg_num(array):
>     n = len(array)
>     dp = [0] * n
>     start = [0] * n
>     dp[0] = 0
> 
>     max_value = dp[0]
>     max_start = 0
>     max_end = 0
> 
> 
>     for i in range(1, n):
>         if array[i] > dp[i-1] + array[i]:
>             dp[i] = array[i]
>             start[i] = i
>         else:
>             dp[i] = array[i] + dp[i-1]
>             start[i] = start[i-1]
>         if dp[i] > max_value:
>             max_value = dp[i]
>             max_start = start[i]
>             max_end = i
> 
>     return max_value, max_start, max_end
> ~~~
>
> 



### CH4 貪心算法

> [!CAUTION]
>
> Harffman tree的構造以及其算法證明
>
> 1. 構造
>
> - 每次選取頻率最低兩个分支合成
> - 合取的樹的頻率為兩个分支的相加
> - 重覆直到沒有分支
>
> 2. 證明
>
>    **1. 歸納基礎**
>    當 $n=2$ 時，算法直接合併這兩個字符。顯然，任何二進制編碼區分兩個字符至少需要 1 位，故最優。
>
>    
>
>    **2. 歸納假設**
>    假設對於規模為 $k$ ($k < n$) 的字符集，哈夫曼算法能得到最優解。
>
>    
>
>    **3. 歸納步驟**
>    考慮規模為 $n$ 的字符集 $C$。設 $x, y$ 是 $C$ 中頻率最小的兩個字符。
>    哈夫曼算法將 $x, y$ 合併為新節點 $z$，得到規模為 $n-1$ 的子問題 $C' = (C - \{x, y\}) \cup \{z\}$。
>
>    **依據貪心選擇性質（即引理 1）**：在最優前綴碼樹中，頻率最小的兩個字符$x, y$
>
>    必定處於最底層且互為兄弟。因此，哈夫曼算法第一步將它們合併是正確的選擇，這一步操作包含在全局最優解中
>
>    **依據最優子結構性質（即引理 2）：**設 $T$ 是原問題的樹，$T'$ 是子問題的樹。它們的代價關係為：$$B(T) = B(T') + f(x) + f(y)$$這意味著，要使 $B(T)$ 最小，必須保證 $B(T')$ 最小。
>
>    
>
>    根據歸納假設，算法對規模為 $n-1$ 的 $C'$ 能生成最優樹 $T'$（即 $B(T')$ 最小）。
>    結合上述代價公式，因為 $f(x)+f(y)$ 是常數，所以構造出的 $T$ 必然也是原問題 $C$ 的最優樹。
>    綜上，由數學歸納法可知，哈夫曼算法對任意規模 $n$ 均正確。



> [!CAUTION]
>
> ### CH 5 回溯
>
> *使用限界函數來進行深度優先生成的算法*
>
> 
>
> ### 0-1背包
>
> *回溯的本質就是在動態的生成解空間樹，所以最終生成的樹大概率不是完成二叉樹，生成時應用剪枝來去掉一些無用的分枝*
>
> **Time complexity**：$O(2^n)$
>
> 1. 生成搜索空間樹，即在生成過程中同時進行剪枝（物品的選擇由單位價值最大的由上往下選）
> 2. 左子樹要滿足約束函數，右子樹要滿足限界函數。否則剪掉
>    - 約束函數：是否滿足背包容量限制
>    - 限界函數：是否有希望超過當前已知的最優解
>      - rp＋cp < bestp ( rp 是下幾層裝上得到的價值 )
>      - **判斷條件**：Bound(i+1) > best_v (從下一步開始的理論最大價值 > 當前已知的全局最大價值)
>      - cw (Current Weight)：當前已裝入的重量。
>      - cp (Current Profit/Value)：當前已獲得的價值
>      - $$Bound = cp + \sum_{j=i+1}^{k-1} v_j + \underbrace{(W - (cw + \sum_{j=i+1}^{k-1} w_j)) \times \frac{v_k}{w_k}}_{\text{最後裝不下的物品裝入部分}}$$
>
> 該Bound是分數背包問題的貪心解，即該問題的最優解，若該最優解都無法優於01背包的解，則沒有必要繼續下去
>
> 
>
> ### TSP問題
>
> **Time complexity** ： $O(n!)$
>
> <img src="/images/junior_first/Algorithm/CH5-10.png" style="zoom:25%;" />
>
> - 約束函數（左）：兩點間是否連通可達
> - 限界函數（右）：$cw + w(x[i-1], x[i]) < bestw$
>   - 當前長度 + 剩餘城市的最小出邊之和，若大於 bestw 則剪枝
>



> [!IMPORTANT]
>
> ### CH6 分支限界
>
> 
>
> ### 01背包
>
> 下界由貪心第一步的結果給出
>
> 上界由理想化給出，包中全裝滿價重比最高的（$capacity*\frac{v_i}{w_i}$）
>
> **目標函數：**$ub = v+(W-w)*\frac{v_{i+1}}{w_{i+1}}$
>
> ​	v為目前已得價值，w為目前已占重量，乘以的是取下一个物品的價重比
>
> 采用上述方法得出解空間樹，注意左子樹有重量約束
>
> *每次選活點表中ub最大的進行廣度優先，直至表中存在葉結點且沒有其他結點比葉結點的ub更大時結束*
>
> 
>
> ### TSP
>
> 上界由每一步貪心後的結果得出
>
> 下界由每行最小的兩个值求和除2得出
>
> 目標函數值的計算：
>
> ​	若選擇了點1->4， 則在計算點1和點4的值時必須包含它們間的邊的值，并再選一條最短的邊
>
> <img src="/images/junior_first/Algorithm/CH5-11.png" style="zoom:25%;" />
>
> <img src="/images/junior_first/Algorithm/IMG_0405.jpeg" style="zoom:35%;" />
>
> 只有涉及被選擇的邊的兩點，才會被約束，其約束為給出的兩邊長度中必須有一條是被選擇的邊，另一條是最短的邊
>
> *每次選活點表中lb最小的進行廣度優先，直至表中存在葉結點且沒有其他結點比葉結點的lb更小時結束*

