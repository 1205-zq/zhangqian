<!--
姓名：张乾  学号：24002120504
时间：2026-12-11 | 大模型：DeepSeek-V4.1-Flash
说明：接口记录文件，每次创建或修改接口后按时间追加
-->

# zq_interface

## 2026-12-11 13:45:47 资料列表接口

- 接口路径：`/api/zq_documents`
- HTTP 方法：`GET`
- 请求参数（均可选）：

| 参数 | 说明 | 示例 |
| --- | --- | --- |
| category | 资料分类 | 本校真题 |
| subject | 学科 | 大学英语 |
| school | 学校 | 清华大学 |
| year | 年份 | 2022 |
| keyword | 标题关键词 | 大学英语 |

请求示例：`GET http://localhost:8504/api/zq_documents?category=本校真题&subject=大学英语`

- 响应格式：

```json
{
  "code": 0,
  "msg": "获取成功",
  "data": {
    "list": [
      {
        "id": 1,
        "title": "清华大学《大学英语》2022-2023学年第一学期期末考试试卷",
        "school": "清华大学",
        "subject": "大学英语",
        "year": 2022,
        "category": "本校真题",
        "views": "10.0w",
        "downloads": "2618"
      }
    ],
    "total": 1
  }
}
```

## 2026-12-11 13:45:47 资料详情接口

- 接口路径：`/api/zq_documents/:id`
- HTTP 方法：`GET`
- 请求参数：

| 参数 | 位置 | 说明 | 示例 |
| --- | --- | --- | --- |
| id | path | 资料编号 | 1 |

请求示例：`GET http://localhost:8504/api/zq_documents/1`

- 响应格式：

```json
{
  "code": 0,
  "msg": "获取成功",
  "data": {
    "document": {
      "id": 1,
      "title": "清华大学《大学英语》2022-2023学年第一学期期末考试试卷",
      "school": "清华大学",
      "subject": "大学英语",
      "year": 2022,
      "category": "本校真题",
      "views": "10.0w",
      "downloads": "2618",
      "pages": [
        {
          "no": 1,
          "html": "<div class=\"zq_exam-head\">...</div>"
        }
      ],
      "pageCount": 9
    }
  }
}
```

- 资料不存在：HTTP 404

```json
{ "code": 404, "msg": "资料不存在", "data": null }
```

## 2026-12-16 新增：用户接口（注册 / 登录 / 个人信息 / 用户列表）

> 统一响应格式：`{ "code": 0, "msg": "...", "data": {...} }`；code=0 成功，非 0 失败。鉴权接口需在请求头携带 `Authorization: Bearer <token>`。JWT 密钥取 `backend/.env` 的 `JWT_SECRET`（缺省时使用内置默认值），token 有效期 7 天。密码使用 bcrypt 哈希存储，数据库中不落明文。

### 1. 用户注册

- 接口路径：`/api/user/register`
- HTTP 方法：POST
- 请求参数（JSON Body）：`zqPhone`（手机号，必填，11 位 1 开头）、`zqPassword`（密码，必填，≥6 位）
- 请求示例：

```json
{ "zqPhone": "13900000002", "zqPassword": "123456" }
```

- 响应格式：

```json
{
  "code": 0,
  "msg": "注册成功",
  "data": {
    "zqToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "zqUser": {
      "zqId": 10,
      "zqPhone": "13900000002",
      "zqNickname": null,
      "zqRole": "user",
      "zqStatus": 1
    }
  }
}
```

- 失败示例：`{ "code": 1, "msg": "该手机号已注册", "data": null }`
- 修改时间：2026-12-16

### 2. 用户登录

- 接口路径：`/api/user/login`
- HTTP 方法：POST
- 请求参数（JSON Body）：`zqPhone`、`zqPassword`
- 请求示例：

```json
{ "zqPhone": "13900000002", "zqPassword": "123456" }
```

- 响应格式：同注册成功，返回 `zqToken` 与 `zqUser`
- 失败示例：`{ "code": 1, "msg": "账号或密码错误", "data": null }`
- 修改时间：2026-12-16

### 3. 获取当前登录用户信息

- 接口路径：`/api/user/profile`
- HTTP 方法：GET
- 请求头：`Authorization: Bearer <token>`
- 响应格式：

```json
{
  "code": 0,
  "msg": "获取成功",
  "data": {
    "zqId": 10,
    "zqPhone": "13900000002",
    "zqNickname": null,
    "zqRole": "user",
    "zqStatus": 1,
    "zqCreatedAt": "2026-12-16T06:55:00.000Z"
  }
}
```

- 未登录：HTTP 401 `{ "code": 401, "msg": "登录已过期，请重新登录", "data": null }`
- 修改时间：2026-12-16

### 4. 用户列表（仅管理员，后端用户管理）

- 接口路径：`/api/user/list`
- HTTP 方法：GET
- 请求头：`Authorization: Bearer <admin token>`（需 admin 角色）
- 请求参数（Query）：`zqPage`（页码，默认 1）、`zqPageSize`（每页条数，默认 10，上限 50）、`zqKeyword`（可选，按手机号/昵称模糊搜索）
- 请求示例：`/api/user/list?zqPage=1&zqPageSize=20`
- 响应格式：

```json
{
  "code": 0,
  "msg": "获取用户列表成功",
  "data": {
    "total": 9,
    "list": [
      { "zqId": 10, "zqPhone": "13900000002", "zqNickname": null, "zqRole": "user", "zqStatus": 1, "zqCreatedAt": "2026-12-16T06:55:00.000Z" },
      { "zqId": 8, "zqPhone": "13800000008", "zqNickname": "管理员", "zqRole": "admin", "zqStatus": 1, "zqCreatedAt": "2026-12-16T06:50:00.000Z" }
    ]
  }
}
```

- 非管理员访问：HTTP 403 `{ "code": 403, "msg": "无权限访问", "data": null }`
- 测试账号：管理员 `13800000008` / `123456`；普通用户见 `zq_database.md`（密码均为 `123456`）
- 修改时间：2026-12-16

- 启动方式：`cd backend && node server.js`（JWT 密钥取 `.env` 中 `JWT_SECRET`，缺省使用内置值）
