# 桌宠花园

四只原创小宠物会住进 DeepSeek Harness，陪你在会话之间喘口气。它们完全在浏览器界面里活动，不会发起模型请求，也不会把数据发到网络。

- **云朵猫·团子**：软乎乎的橘白团子，爱摇尾巴和晒太阳。
- **桃子章鱼·啵啵**：会吐泡泡的小章鱼，触手总是闲不住。
- **薄荷小恐龙·芽芽**：头顶小嫩芽的守护者，摇摇晃晃地看着你的桌面。
- **星月兔·露露**：抱着星光的兔子，眨眨眼就治愈。

## 怎么玩

- **点一下**：宠物会蹦起来，冒出表情和专属台词。
- **按住拖动**：把它放到屏幕上喜欢的位置。用键盘聚焦宠物后，也可以用方向键微调（按住 Shift 走得更远）。
- **右键任意宠物**：打开「桌宠花园」面板，选择哪些伙伴出来陪你。
- **右下角爪印按钮**：也可以开关「桌宠花园」面板；在那里可以一键「让伙伴们回到原位」。
- 每只宠物出不出门、待在哪儿，都只保存在当前浏览器的本地存储中。关掉插件后，桌宠、面板和按钮会一起消失。

## 安装

从 npm 安装（发布后可用）：

```sh
dsh plugin --profile web add dsh-pet-garden
```

把 `--profile web` 换成你实际使用的 profile 名；DeepSeek Harness Desktop 用户也可以在 **插件** 页面添加 `dsh-pet-garden`。还没发布到 npm 时，可以从 GitHub 源码安装：

```sh
dsh plugin --profile web add github:wxp4001234567-ai/dsh-pet-garden
```

要求 DeepSeek Harness `^0.3.0-rc.4`。安装后爪子按钮会出现在右下角，四只新伙伴会一起出现。不需要填写配置，也不会申请任何账号或密钥。

## 权限与数据

- 仅使用 DSH 的公开客户端扩展点 `shell.overlay` 与 `ctx.locale`；没有 Host 路由、后台进程、工具、MCP 连接或模型请求。
- 不包含 `fetch`、`XMLHttpRequest`、`WebSocket` 或遥测。
- 只读取/写入当前页面的 `localStorage`（键 `dsh-pet-garden.v1`）：保存四只宠物的显示状态和位置。清除站点数据会恢复默认位置。
- 关闭或卸载插件后，桌宠、气泡、花园面板和爪子按钮都会随之移除。
- 四只宠物的矢量造型、动画和文案均为本项目的原创内容；代码与美术以 MIT 许可发布。

## 版本

- `1.0.0`：四只原创桌宠；点击回应、气泡与粒子反馈、拖动并记忆位置、方向键微调、花园面板、独立显示开关、一键回到原位；中文与英文界面。

## English

Four original companions live in the DeepSeek Harness Web UI: **Mochi** the cloud cat, **Bubbles** the peach octopus, **Sprout** the mint dino, and **Lulu** the moon bunny. Click for a reaction, drag to move (or focus a pet and use the arrow keys), right-click a pet or use the paw button at the bottom right to open the garden and choose who comes out to play. Positions and visibility stay in local browser storage; nothing is sent over the network.
