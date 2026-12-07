# 天目启航科研训练看板

学生入口包含 2026 年 12 月 7 日–13 日实验清单和两个课题各自的 24 周训练路线。两组负责人为褚美仪、黄禹恺。

## 使用

- **学生**打开 `index.html`，选择周次和研究方向。展开每项任务查看交付、验收和卡住时的做法。可在组内复跑后勾选完成。
- **组长**点「填写并导出周报」，选择研究方向，补充运行命令、原始数据位置、复跑记录和下周计划。导出 JSON 并连同实验产物通过组内渠道交给导师。也可复制周报文字到邮件。
- **导师**打开「导师汇总」，导入两组的 JSON。按周核对完成项、证据和卡点。重复导入会保留同一组、同一周的最新导出版本。

勾选、草稿和导师汇总保存在各自的浏览器中。需换设备时请保留导出的 JSON；导师可在新设备上重新导入。已导入的周报是学生自报快照，导师据此抽查复跑证据。

## GitHub Pages 发布

建议仓库为 [WENLONG-YOU/Tianmu](https://github.com/WENLONG-YOU/Tianmu)，预期访问地址为 [wenlong-you.github.io/Tianmu/](https://wenlong-you.github.io/Tianmu/)。仓库管理员可将发布包解压后的网页文件放入仓库根目录，选用 `main` 分支，并在 **Settings → Pages → Build and deployment** 选择 **Deploy from a branch**、`main`、`/(root)`。保存后，以 Pages 面板显示的发布地址为准。 [GitHub Pages 官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

公开发布包只包含训练任务、资料链接和负责人姓名。周报 JSON、学生名单、学号、简历、未公开稿件和实验原始数据应通过各组约定的私下渠道传递。

## 更新任务

本期通知、任务与公开资源在 `app.js`。24 周路线在 `plan.js`，取自目录中的两份《零基础 24 周研究计划》。通知页的日期和摘要在 `index.html`。路线周次独立于日期，可按教学安排调整。更改任务文字时保留任务 ID，避免影响同一期的勾选及周报导入。
