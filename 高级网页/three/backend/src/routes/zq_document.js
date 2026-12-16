/*
姓名：张乾  学号：24002120504
时间：2026-12-09 | 大模型：DeepSeek-V4.1-Flash
说明：资料接口路由，挂载在 /api 下
*/

const express = require('express');
const zqDocumentController = require('../controllers/zq_document');

const zqRouter = express.Router();

zqRouter.get('/zq_documents', zqDocumentController.zqList);
zqRouter.get('/zq_documents/:id', zqDocumentController.zqDetail);

module.exports = zqRouter;
