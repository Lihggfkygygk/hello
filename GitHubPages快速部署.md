# GitHub Pages 快速部署指南

## 工具准备

1. 下载并安装 [GitHub Desktop](https://desktop.github.com/)（免费）
2. 确保您已经有 GitHub 账号

## 步骤一：创建 GitHub Pages 仓库

1. 打开 GitHub Desktop，点击"Sign in to GitHub.com"登录
2. 点击左上角"File" → "New repository"
3. 填写仓库信息：
   - Name: `您的GitHub用户名.github.io`（必须这样命名）
   - Local path: 选择一个空文件夹
   - 勾选"Initialize this repository with a README"
   - 点击"Create repository"

## 步骤二：复制游戏文件

1. 找到您刚才创建的仓库文件夹（通过"Show in Explorer"查看）
2. 将我们的三个游戏文件（index.html、game.js、style.css）复制到这个文件夹中
3. 替换原有内容（如果有的话）

## 步骤三：上传到 GitHub

1. 返回 GitHub Desktop，您会看到右侧显示了已更改的文件
2. 在左下角"Summary"中输入"Initial commit"
3. 点击"Commit to main"
4. 点击顶部"Push origin"（可能需要先点击"Publish repository"）

## 步骤四：访问您的游戏

稍等几分钟后，打开浏览器访问：
`https://您的GitHub用户名.github.io`

现在您的游戏已经部署到公网上了！

## 步骤五：分享给微信朋友

1. 复制上面的链接
2. 打开微信，发送给您的朋友
3. 朋友可以直接点击链接，在微信浏览器中玩游戏！

## 注意事项

1. **更新游戏**：如果您修改了游戏文件，只需要在 GitHub Desktop 中重新提交并推送即可

2. **HTTPS支持**：GitHub Pages 自动支持 HTTPS，微信可以安全访问

3. **分享效果**：分享时会显示游戏标题、描述和图片

4. **加载速度**：如果游戏加载较慢，可以优化图片大小或使用CDN

## 验证部署是否成功

您可以使用手机浏览器访问链接测试，或使用微信开发者工具检查兼容性。

## 常见问题

- **链接无法访问**：可能需要等待几分钟，GitHub Pages 需要时间更新
- **游戏显示异常**：检查文件路径是否正确，确保所有文件都已上传
- **微信中无法打开**：确保链接是 HTTPS 开头的

如果遇到问题，可以查看 GitHub Pages 的官方文档或在 GitHub 社区寻求帮助。