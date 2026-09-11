# Glen Ma - Personal Website

这是 Glen Ma 的个人网站，支持多版本内容切换功能。

## 🌟 特性

- **多版本切换**：通过顶部选择器轻松切换不同页面内容
- **纯静态网站**：无需后端服务器，托管在 GitHub Pages
- **响应式设计**：自适应桌面和移动设备
- **易于维护**：简单的文件结构，方便添加新内容

## 📁 项目结构

```
glen-ma-site/
├── index.html              # 主入口页面
├── versions/               # 版本文件夹
│   ├── default.html        # 默认主页
│   ├── about.html          # 关于页面
│   └── portfolio.html      # 作品集页面
├── css/
│   └── main.css           # 全局样式
├── js/
│   └── switcher.js        # 版本切换逻辑
└── README.md              # 本文档
```

## 🚀 如何添加新版本

### 方法 1：通过 Git（推荐）

1. 创建新的 HTML 文件到 `versions/` 文件夹：
   ```bash
   # 例如：创建博客页面
   # 将您的 blog.html 放入 versions/ 文件夹
   ```

2. 编辑 `js/switcher.js`，在 `versions` 数组中添加新条目：
   ```javascript
   const versions = [
       { file: 'default.html', name: '默认页面' },
       { file: 'about.html', name: '关于我' },
       { file: 'portfolio.html', name: '作品集' },
       { file: 'blog.html', name: '博客' }  // 新增这一行
   ];
   ```

3. 提交并推送：
   ```bash
   git add versions/blog.html js/switcher.js
   git commit -m "Add blog page"
   git push
   ```

4. 等待 1-2 分钟，GitHub Pages 自动部署完成

### 方法 2：通过 GitHub 网页界面

1. 在 GitHub 仓库页面，进入 `versions/` 文件夹
2. 点击 "Add file" → "Upload files"
3. 上传您的 HTML 文件
4. 同样需要编辑 `js/switcher.js` 添加版本信息
5. 提交更改

## 🎨 自定义样式

- 修改 `css/main.css` 可以调整全局样式
- 每个版本的 HTML 文件都有独立的 `<style>` 标签，可以单独定制

## 📝 修改内容

所有页面内容都是占位符，您可以：
- 直接编辑 `versions/` 下的 HTML 文件
- 替换文本、图片、链接等
- 添加自己的样式和脚本

## 🌐 访问网站

部署完成后，访问地址为：
```
https://[你的GitHub用户名].github.io/glen-ma-site/
```

## 🔧 技术栈

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

## 📄 许可

© 2026 Glen Ma. All rights reserved.
