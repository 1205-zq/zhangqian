# GitHub 上传规则（SSH）

从本项目 `.trae/skills/git-push-github/SKILL.md` 提取，供其他任务复用。

- **目标仓库**：`1205-zq/zhangqian`
- **认证方式**：SSH 密钥，全程不使用 token / 密码
- **本机密钥**：`~/.ssh/id_ed25519`（私钥）、`~/.ssh/id_ed25519.pub`（已添加到 GitHub 账号）
- **远程名**：`github`（不用 `origin`，便于与 Gitee 远端共存）

---

## 1. 连通性检查

```powershell
if (-not (Test-Path "$env:USERPROFILE\.ssh\id_ed25519")) { Write-Error "无 SSH 私钥，请先生成并添加到 GitHub"; return }
ssh -o StrictHostKeyChecking=accept-new -o BatchMode=yes -T -p 443 git@ssh.github.com
```

看到 `Hi 1205-zq! You've successfully authenticated, but GitHub does not provide shell access.`
即认证成功（该命令退出码为 1 属正常）。

## 2. 初始化仓库与提交身份

```powershell
if (-not (Test-Path ".git")) { git init }
git config user.email "trae-agent@local"
git config user.name  "Trae Agent"
```

## 3. 提交

```powershell
git add -A
git status --short | Out-String -Width 300
git commit -m "feat: 变更说明"
```

- 用户指定 commit message 时用用户的，否则用默认：
  `"chore($(Get-Date -Format yyyyMMdd-HHmm)): auto-commit via skill"`
- 工作区无改动时 `git commit` 会提示 nothing to commit，直接继续 push 即可。

## 4. 配置远程并推送

```powershell
git remote remove github 2>$null
git remote add github "ssh://git@github.com:22/1205-zq/zhangqian.git"
git branch -M main
git push -u github main
```

> **端口必须写 `22`**：本机 `~/.ssh/config` 将 `github.com` 指向 `ssh.github.com:443`，
> 而 443 出口在本网络会被重置/超时，因此用带 `:22` 的完整 SSH URL 覆盖 config 里的 Port。

首次连接若报 `Host key verification failed`，加一次性的宽松校验（仅影响当前会话）：

```powershell
$env:GIT_SSH_COMMAND="ssh -o StrictHostKeyChecking=accept-new -o ConnectTimeout=20"
```

## 5. 推送结果校验

```powershell
git --no-pager status -sb              # 期望：## main...github/main，无 ahead/behind
git --no-pager log --oneline -1
git ls-remote github refs/heads/main  # 远端 commit 应与本地 HEAD 一致
```

## 非 fast-forward 处理

```powershell
git pull --rebase github main
git push -u github main
```

出现冲突时停止并告知用户手动解决，**不要自动 `--force`**。

---

## 故障速查

| 报错 | 可能原因 | 处理 |
|---|---|---|
| `Connection refused` (port 22) | 22 端口被网络封锁 | 临时改走 `ssh.github.com:443` |
| `Connection reset / timed out` (port 443) | 443 出口被重置或超时 | 不改 config，远程地址改成 `ssh://git@github.com:22/<owner>/<repo>.git` |
| `Permission denied (publickey)` | 公钥未添加到 GitHub / 用错密钥 | 把 `id_ed25519.pub` 内容加到 GitHub → Settings → SSH and GPG keys |
| `Repository not found` | 仓库名错或无权限 | 核对 `owner/repo` 与账号 `1205-zq` 的写权限 |
| `rejected ... fetch first` | 远程已有新提交 | `git pull --rebase github main` 后再 push |
| `Host key verification failed` | 首次连接未记录主机指纹 | `-o StrictHostKeyChecking=accept-new` 重连一次 |
| `no argument after keyword "﻿"` / `bad configuration options` | ssh config 带 UTF-8 BOM | 用 `UTF8Encoding($false)` 重写为无 BOM |
| `not a git repository` | cwd 不对 | 确认在项目根目录；不要重复 `git init` |

## 安全红线

1. 只用 SSH，命令里不得出现 token / password。
2. 私钥文件不得读取内容输出、不得复制到工作区、不得提交到仓库。
3. push 失败不得用 `--force` 掩盖问题。
