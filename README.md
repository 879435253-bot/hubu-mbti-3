# 湖北大学 · MBTI 浪漫测评（v3 · 移动端完整显示修复）
- 采用 `--vh` 实际视口高度修复，彻底解决 100vh 在手机上显示不全/被遮挡问题
- 测评弹层改为 **CSS Grid：header / body / actions** 三段布局，正文可独立滚动，不会被按钮挡住
- 文案自动换行、选项单列，小屏不拥挤；iOS 启用 `-webkit-overflow-scrolling: touch`
- 进度文案改为 `当前题/总题` ，更清晰
