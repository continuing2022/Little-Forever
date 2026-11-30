# Little Forever · 小永远

一个送给女朋友的互动情书网站。名字取自站里反复出现的那句 *“A little forever.”* ——
比“宇宙”小一点，也刚好是你们的故事的尺寸。

视觉与交互参考 [marylgonzalez.com](https://marylgonzalez.com/)，
内容、文案与插画全部为可替换的占位版本，正式照片和故事可以直接替换。

## 本地运行

需要 Node.js 20+。

```bash
npm install
npm run dev
```

打开 http://localhost:5180 。（开发端口固定为 5180，避免与其他项目冲突。）

生产构建：

```bash
npm run build
npm run preview   # 预览 dist
```

`dist/` 是纯静态文件，可以直接部署到 Vercel / Netlify / GitHub Pages / 任意静态服务器。

## 上线前替换成你们的真实内容

### 1. 所有文字：`src/content.ts`

这是唯一需要改文案的文件，搜索 `✎` 可以找到全部可编辑字段：

- `site`：她的名字、你的名字、纪念日、城市、落款 `u&i`
- `hero`：首屏三行标题、中文小字、按钮
- `story`：三段故事（初见 / 日常 / 以后）
- `moments`：6 个瞬间的标题、日期、描述、图片路径
- `milestones`：6 个时间节点
- `about`：关于她、三个数字、标签、引言
- `reasons`：喜欢她的三个理由
- `notes`：5 个问答
- `letter`：信的全部段落与落款
- `footer`：页脚文案、邮箱、彩蛋

### 2. 图片：`public/images/`

当前是程序生成的占位 SVG：

- `portrait.svg` — 首屏人像
- `constellation.svg` — 关于她的星座插画
- `moments/01-first-hello.svg` … `06-after.svg` — 6 张瞬间卡片

替换时保持文件名不变即可（也支持 jpg/png/webp；如果改扩展名，同时改
`src/content.ts` 里的路径）。建议人像用竖图（约 3:4），瞬间卡片用横图或方图。

### 3. 背景音乐：`public/audio/our-song.m4a`

现在使用的是你提供的 `背景音乐.mp4` 提取出的音轨（4:05，AAC）。
换成别的歌时，保持文件名，或同时修改 `src/audio.ts` 里的 `SONG_SRC`。

### 4. 字体

`public/fonts/` 内为 Fraunces（标题）与 Satoshi（正文），均为可商用字体，
中文使用系统中文字体（PingFang SC / Songti SC）。

## 交互清单

- 星空开场：加载进度、跳过、点击 / 滚动 / 回车进入
- 首屏视差、漂浮星星、轨道环、鼠标跟随
- 鼠标移动的星屑拖尾（Canvas 粒子）
- 点击 “Release the magic”：全屏星门 / 粒子星盘 / 玻璃星 / 缎带 / 紫色光球
- 滚动到宣言区后的玻璃星光带（缎带随滚动绘出、星尘与玻璃星依次点亮）
- 信件区左侧的玻璃星 + 彩色星尘拖尾，随滚动轻微漂浮
- 三段故事滚动钉住（ScrollTrigger scrub），人像左移放大、背景换色
- 瞬间横向滚动（桌面钉住横向 + 移动端原生滑动），计数与进度条同步
- 时间线悬停预览图
- 关于区图片视差、文字逐段浮现
- 三个理由卡片 3D 倾斜
- FAQ 手风琴（单开、`inert` 无障碍）
- 信纸弹窗：滚动、焦点陷阱、Esc / 背景关闭
- 音乐开关、音量滑块、环境音 + 点击音效
- 夜间 / 黎明主题切换（记忆偏好）
- 减少动效开关（记忆偏好）
- 自定义光标、磁吸按钮、复制彩蛋、Toast、回到顶部
- 响应式：≤900px 关闭钉住，改为自然滚动；≤640px 手机版式

开发时可以用 `?preview=1` 跳过开场（仅 dev 生效），方便截图和调试：

```text
http://localhost:5180/?preview=1
```

## 结构

```text
src/
  content.ts      全部文案与数据（只改这里）
  templates.ts    页面结构
  main.ts         入口、交互、弹窗、声音 UI
  animations.ts   GSAP 滚动编排（故事钉住、横向画廊）
  effects.ts      星空、光标、磁吸、视差、浮现
  magic.ts        星屑拖尾、Release the magic 星门、滚动玻璃星 / 缎带
  audio.ts        背景音乐与音效
  styles/         设计系统与响应式（magic.css 为魔法效果样式）
public/
  images/         插画与照片
  audio/          背景音乐
  fonts/          字体
scripts/gen-art.mjs  重新生成占位插画
```

## 备注

- 占位人像、星座、6 张瞬间图都是原创 SVG，不包含 Maryl Gonzalez 的受版权保护照片。
- 页面里的名字、日期、故事目前是假数据，替换 `src/content.ts` 即可。
- 背景音乐来自你提供的文件。
