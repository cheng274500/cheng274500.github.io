# Shuai Cheng — Personal Academic Website (`cheng274500.github.io`)

静态零依赖个人学术主页（纯 HTML / CSS / JS，含暗色/亮色一键切换、移动端自适应、论文分类筛选与 PDF 简历下载），无需配置 Jekyll / Ruby 环境，推送至 GitHub 即可直接上线。

## 1. 本地预览
双击打开本文件夹里的 `index.html` 即可在浏览器直接预览所有页面（`About`、`Research`、`Publications`、`Talks & Data`、`CV`）。

## 2. 30 秒更换头像与补充链接
- **更换您的证件照/生活职业照**：把照片命名为 `avatar.jpg`，放入 `assets/img/avatar.jpg` 即可自动替换全站头像（无需改任何代码；推荐正面居中、背景简洁的半身照）。
- **添加 Google Scholar / ResearchGate**：建好账号后，在 5 个 `.html` 文件左侧栏的 `<!-- Optional: uncomment ... -->` 注释处填入链接并取消注释即可。
- **更新简历 PDF**：以后更新简历时，覆盖替换 `assets/files/Shuai_Cheng_CV.pdf` 即可。

## 3. 免费上线到 `https://cheng274500.github.io`

### 方法 A：命令行推送（推荐，1 分钟上线）
1. 登录您的 GitHub 账号 **`cheng274500`**，新建一个 **Public** 仓库，仓库名必须精确填为：**`cheng274500.github.io`**（不要勾选 README）。
2. 在终端进入本文件夹并执行：
   ```bash
   cd "/Users/chenggong/Documents/找工作/cheng274500.github.io"
   git init -b main
   git add .
   git commit -m "Initial academic homepage"
   git remote add origin https://github.com/cheng274500/cheng274500.github.io.git
   git push -u origin main
   ```
3. 等待 1–2 分钟，访问 **`https://cheng274500.github.io`** 即可看到正式网站（可在仓库 `Settings → Pages` 确认分支为 `main` / `/ (root)`）。

### 方法 B：网页直接拖拽上传（不用敲命令）
1. 在 GitHub 新建名为 `cheng274500.github.io` 的 **Public** 仓库；
2. 点击页面上的 **uploading an existing file**，把本文件夹里的全部文件和子文件夹（`index.html`, `research.html`, `publications.html`, `talks.html`, `cv.html`, `.nojekyll`, `assets/`）拖进去点 **Commit changes**；
3. 等待 1–2 分钟即可打开 `https://cheng274500.github.io`。
