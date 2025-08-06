## Sort-Algo-Visualize
### 简介
Sort-Algo-Visualize 是一个交互式的网页应用，旨在帮助你直观地理解各种经典排序算法的工作原理。通过生动的动画，你可以清晰地看到数据是如何在排序过程中移动和比较的，让抽象的算法变得具体而有趣。

### 展示图
![show case](./public/showcase.gif)

### 核心功能
 * 支持多种算法： 目前支持六种主流排序算法的可视化，包括：
   * 冒泡排序 (Bubble Sort)
   * 选择排序 (Selection Sort)
   * 插入排序 (Insertion Sort)
   * 归并排序 (Merge Sort)
   * 快速排序 (Quick Sort)
   * 堆排序 (Heap Sort)

 * 灵活的控制选项： 你可以自定义和控制整个可视化过程：
   * 数组设置： 自由设置初始数组的大小。
   * 动画速度： 调整动画的播放速度，以便更好地观察细节。
   * 操作按钮： 支持 开始 (Sort)、暂停 (Pause)、继续 (Continue)、重置 (Reset) 等多种操作。
 * 逐步演示： 特别提供了下一步 (Next Step) 功能，让你可以精确地一步一步地观察算法的执行过程。
 * 随机新数组： 一键生成新的随机数组，方便你测试不同情况下的排序表现。

### 如何运行
你可以通过以下简单的步骤，在本地快速运行该项目：
 * 克隆仓库：
  ```bash
  git clone https://github.com/justtio/sort-algo-visualize.git

  cd sort-algo-visualize
  ```

 * 安装依赖：
 ```bash
  npm install
 ```

 * 启动应用：
 ```bash
  npm run dev
 ```