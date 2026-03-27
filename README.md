# Expo Router 受保护路由最小 Starter

这是一个可本地运行的最小 Expo Router protected-routes 示例，专门证明一个流：

`Sign in -> 进入受保护页 -> Sign out -> 立刻被重定向离开受保护页`

对应需求来源：Expo Router 相关实践中，登录态变化后路由守卫更新不稳定的问题（见 `evidence/demand.md`）。

## 目标与范围

本仓库只做一件事：提供最小、可验证、可复用的受保护路由起步模板。

- 仅 1 个公开入口：签出状态下的根路径 `/`
- 仅 1 个受保护页面：签入状态下由 `/(protected)/index` 承载的首页内容
- 仅本地内存鉴权（进程内状态）
- 使用 `Stack.Protected` 作为官方推荐守卫模式

明确不包含：注册、找回密码、社交登录、后端 API、AsyncStorage、SecureStore。

## 技术实现（最小必要）

- Expo + Expo Router + TypeScript
- 根布局 `app/_layout.tsx` 使用两段 `Stack.Protected`
  - `guard={!isAuthenticated}` 放行 `sign-in`
  - `guard={isAuthenticated}` 放行 `(protected)`
- 鉴权状态由 `src/auth-store.ts` 提供，纯内存、无持久化

## 路由结构

```text
app/
  _layout.tsx
  index.tsx
  (protected)/
    _layout.tsx
    index.tsx
```

## 本地运行

```bash
npm install
npm run start
```

## 本地验证命令

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

`npm run build` 使用 `expo export` 产出本地静态包到 `dist/`，作为可发布前的最小构建验证。

## 手动验证流程（iOS/Android 同逻辑）

1. 启动应用，默认应落在签出状态下的根路径 `/`
2. 点击 **Sign in**，根路径切换成受保护内容
3. 点击 **Sign out**，应立即离开受保护内容并回到签出状态视图
4. 刷新页面后，签出状态仍应看到公开入口，而不是受保护内容

## 证据文档

- 需求证据：`evidence/demand.md`
- QA（正向）：`evidence/qa/happy-path.md`
- QA（反向）：`evidence/qa/failure-path.md`
- 发布证据：`evidence/release.md`
