# 分组发圈求生（微信 H5 静态原型）

30 秒内把朋友圈内容卡分到正确分组，扛住老板/家人/前任/同事四条风险值，冲高分并复制战绩。

## 玩法

- 点击「开始冲分」进入 30 秒对局。
- 中间会不断出现朋友圈内容卡，底部三键快速选择：
  - 所有人可见
  - 朋友可见
  - 仅自己
- 判定规则：
  - 分对：加分，连击越高倍率越高，风险小幅回落。
  - 分错：连击清零，四类风险上涨，爆表（100）会立刻翻车结算。
- 随机事件会打乱节奏：
  - 手滑公开
  - 好友截图
  - 深夜 emo
- 结算页会给出评级，并支持复制战绩文案。

## 本地运行

无需 npm、无需构建，直接静态打开即可：

1. 双击 `index.html` 用浏览器打开。
2. 或在项目目录起一个静态服务（推荐）：

```bash
python3 -m http.server 8080
```

然后访问 `http://localhost:8080`。

## 部署到 GitHub Pages

本仓库已包含 GitHub Pages Actions 工作流：`.github/workflows/deploy-pages.yml`

1. 推送到 `main` 分支。
2. 仓库 `Settings -> Pages`：
   - `Source` 选择 **GitHub Actions**
3. 等待工作流 `Deploy static site to Pages` 完成。
4. 线上试玩地址将形如：`https://<你的 GitHub 用户名>.github.io/<仓库名>/`

## 文件结构

```txt
.
├── .github/workflows/deploy-pages.yml
├── DESIGN.md
├── AGENTS.md
├── index.html
├── style.css
├── script.js
└── README.md
```

## 可继续扩展

- 增加更多内容卡和主题卡包。
- 为风险条加专属动画与音效。
- 增加左右滑动分组，提升单手操作速度。
- 增加排行榜（可接后端或云函数）。
