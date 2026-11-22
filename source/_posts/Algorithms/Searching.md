---
title: "Algorithms -- Searching"
date: 2026-11-22 11:35:00
categories:
  - Algorithms
tags:
  - Algorithm
  - Searching
  - DFS
  - BFS
description: DFS 與 BFS 搜索算法的核心原理、C++ 模板、核心對比與典型應用場景總結。
---

## 搜索算法概述

基礎的搜索方式主要有兩種：

1. **DFS（Depth-First Search，深度優先搜索）**
   - 核心策略是「沿一條路徑盡可能深入，走不通再退回上一個分岔口嘗試其他分支」。
   - 主要用於**遍歷完整解空間、枚舉所有可行解、路徑探索與連通性判斷**，並常結合**回溯與剪枝**求解最優解（如全排列、從 $N$ 個數中選 $K$ 個數的所有組合、N 皇后）。
   - *注意*：單純 DFS 首次找到的解**不保證是最短路徑**；若要找最優解，通常需遍歷所有有效分支（配合剪枝加速）並維護全局最優值。
2. **BFS（Breadth-First Search，廣度優先搜索）**
   - 核心策略是「由近及遠按層向外擴張，先訪問距離起點近的節點」。
   - 主要用於在**無權圖（或邊權全部相等的圖）**中以**最少步數 / 最短路徑**找到目標解（如迷宮最短出口、最少轉換次數）。
   - *注意*：若圖的邊權不相等（帶權圖），普通 BFS 無法保證最優解，需改用 **0-1 BFS**（邊權僅 0 或 1）、**Dijkstra**（非負權）或 **Bellman-Ford / A\*** 等算法。

## Depth-First Search (DFS)

### 核心要點

- 通常透過**遞歸**實現（本質是系統調用棧），也可用顯式 `std::stack` 改寫為迭代；在樹結構上的遍歷順序類似前序遍歷。
- **狀態傳遞與回溯（恢復現場）**：
  - 當狀態透過**值傳遞的形參**（如 `int index, int curSum`）模擬下一步結果時，子調用不會改動當前層的局部變量，返回後無需手動還原。
  - 當使用**共享變量或引用容器**記錄狀態（如路徑 `vector<int> path`、棋盤或 `visited[]` 數組）時，進入遞歸前修改狀態，**無論該分支是否找到符合條件的解，遞歸返回後都必須手動撤銷修改（回溯，例如 `path.pop_back()`）**，以免污染其他兄弟分支的搜索現場。
- **返回值**：DFS 既可以是 `void`（配合全局或引用變量記錄結果），也可以有返回值（例如返回子樹節點數、`bool` 判定是否可達，或配合記憶化搜索返回子問題最優值）。
- **防環與剪枝**：在圖或網格中做 DFS 時，須維護 `visited` 標記避免走環死循環；在組合搜索中，盡早加入**剪枝條件（Pruning）**可顯著降低搜索樹規模。

### 模板（C++：選 / 不選回溯框架）

```cpp
#include <vector>
using namespace std;

vector<int> nums;
vector<int> path;        // 記錄當前選擇路徑
vector<vector<int>> ans; // 記錄所有符合條件的解

// 以「對每個元素決定選或不選，找出和為 target 的所有組合」為例
void DFS(int index, int curSum, int target) {
    // 1. 終止條件（到達邊界）
    if (index == (int)nums.size()) {
        if (curSum == target) {
            ans.push_back(path); // 記錄符合要求的解
        }
        return;
    }

    // 2. 分支一：不選 nums[index]（值傳遞參數無需手動恢復現場）
    DFS(index + 1, curSum, target);

    // 3. 分支二：選 nums[index]（可在此加入剪枝條件 pruning）
    if (curSum + nums[index] <= target) { // 假設 nums 均為正數時的剪枝
        path.push_back(nums[index]);      // 做出選擇
        DFS(index + 1, curSum + nums[index], target);
        path.pop_back();                  // 撤銷選擇（回溯，恢復現場）
    }
}

int main() {
    nums = {2, 3, 5, 7};
    DFS(0, 0, 7);
    return 0;
}
```

## Breadth-First Search (BFS)

### 核心要點

- 使用**隊列（`std::queue`，FIFO）**實現，確保先被發現的淺層節點優先擴展，從而按距離起點由近及遠逐層搜索。
- **起點初始化**：建立起始節點（設置初始步數 `step = 0`）並壓入隊列，同時立即標記為已入隊（`inq[start.x][start.y] = true`）。
- **入隊即標記（防重複入隊）**：必須在節點**入隊時**就標記 `inq[nx][ny] = true`，而**不能等到出隊時再標記**；否則同一節點在出隊前會被多個相鄰節點重複壓入隊列，導致記憶體暴增或超時（TLE）。
- **封裝判斷函數**：實作時建議將合法性檢查（邊界越界、障礙物、是否已入隊）獨立封裝為 `judge(x, y)` 函數，使主循環邏輯更清晰。

### 模板（C++：二維網格最短路徑）

```cpp
#include <queue>
using namespace std;

struct Node {
    int x, y;
    int step; // 距離起點的步數（層數）
};

const int MAXN = 1005;
int n, m;
char grid[MAXN][MAXN]; // 地圖（假設 '#' 表示障礙物）
bool inq[MAXN][MAXN];  // 記錄該位置是否已入過隊
int dx[4] = {-1, 1, 0, 0};
int dy[4] = {0, 0, -1, 1};

bool judge(int x, int y) {
    if (x < 0 || x >= n || y < 0 || y >= m) return false; // 越界
    if (grid[x][y] == '#') return false;                  // 障礙物
    if (inq[x][y]) return false;                          // 已入過隊
    return true;
}

int BFS(Node startNode, int targetX, int targetY) {
    queue<Node> Q;
    startNode.step = 0;
    Q.push(startNode);
    inq[startNode.x][startNode.y] = true; // 注意是賦值 '='，不是比較 '=='

    while (!Q.empty()) {
        Node top = Q.front();
        Q.pop();

        // 到達終點：按層遍歷保證首次到達即為最短步數
        if (top.x == targetX && top.y == targetY) {
            return top.step;
        }

        // 遍歷相鄰節點，將合法且未入隊的節點封裝後入隊
        for (int i = 0; i < 4; i++) {
            int nx = top.x + dx[i];
            int ny = top.y + dy[i];
            if (judge(nx, ny)) {
                Node nextNode{nx, ny, top.step + 1};
                Q.push(nextNode);
                inq[nx][ny] = true; // 入隊時立刻標記，避免重複入隊
            }
        }
    }
    return -1; // 無法到達目標
}
```

## DFS 與 BFS 核心對比

| 維度 | DFS（深度優先搜索） | BFS（廣度優先搜索） |
| :--- | :--- | :--- |
| 底層數據結構 | 遞歸調用棧 / `stack` | 隊列 `queue`（FIFO） |
| 空間複雜度 | 與搜索深度 $O(h)$ 相關（通常較省內存） | 與搜索寬度 $O(b^d)$ 相關（寬樹可能佔用較多內存） |
| 最短路徑保證 | 否（需遍歷所有有效分支取最優） | 是（僅限無權圖或邊權相等的圖） |
| 核心優勢 | 易於結合回溯與剪枝，適合窮舉與結構分析 | 按層推進，適合最短步數與多源同時擴散 |

## 典型應用場景

### DFS 應用場景

- **組合枚舉與約束滿足（回溯）**：全排列、組合、子集、N 皇后、數獨求解、網格單詞搜索。
- **圖論結構分析**：連通塊計數（島嶼數量）、圖的判環檢測、拓撲排序、強連通分量（Tarjan / Kosaraju）、割點與橋。
- **樹結構計算**：二叉樹前 / 中 / 後序遍歷、求樹的最大深度、路徑總和、最近公共祖先（LCA）。
- **記憶化搜索**：DFS 搭配緩存即為自頂向下的動態規劃。
- **實際工程應用**：操作系統文件目錄遞歸掃描、編譯器抽象語法樹（AST）遍歷、軟件包循環依賴檢測、棋類 AI 博弈樹搜索（Minimax + Alpha-Beta 剪枝）。

### BFS 應用場景

- **無權圖 / 等權圖最短路徑**：迷宮最少步數逃脫、棋盤騎士最短步數、單詞接龍（Word Ladder）。
- **多源擴散與層級模擬（多源 BFS）**：腐爛的橘子、0-1 矩陣最近距離、火勢 / 水波 / 訊號同步擴散。
- **狀態空間最少操作數**：八數碼（滑動拼圖）、打開轉盤鎖（Open the Lock）、倒水問題。
- **圖的層次與性質判定**：二叉樹層序遍歷、二分圖判定（黑白染色）、拓撲排序（Kahn 算法）。
- **實際工程應用**：社交網絡「一度 / 二度人脈」推薦、網絡爬蟲按連結層級抓取、局域網廣播與路由泛洪、垃圾回收（GC）從 Root Set 出發的對象可達性分析。
