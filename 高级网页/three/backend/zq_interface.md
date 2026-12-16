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

- 启动方式：`cd backend && node server.js`
