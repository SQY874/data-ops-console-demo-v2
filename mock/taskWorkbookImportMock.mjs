// Generated from mock/任务.xlsx. Do not hand-edit row data.
export const taskWorkbookImportSheets = [
  {
    "name": "任务总表",
    "type": "summary",
    "rows": 9,
    "fields": [
      "行标签",
      "计数项:描述"
    ],
    "status": "不导入",
    "note": "汇总表，只用于核对场景数量。"
  },
  {
    "name": "已分配A",
    "type": "task",
    "rows": 509,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "标准任务明细表，可直接按表头映射。"
  },
  {
    "name": "未分配B",
    "type": "task",
    "rows": 278,
    "fields": [
      "空间",
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "需确认",
    "note": "按表头映射，但导入前需要确认字段含义。"
  },
  {
    "name": "餐厅",
    "type": "task",
    "rows": 29,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "厨房A",
    "type": "task",
    "rows": 46,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "客厅A",
    "type": "task",
    "rows": 46,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "卫生间A",
    "type": "task",
    "rows": 36,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "阳台A",
    "type": "task",
    "rows": 4,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "书房A",
    "type": "task",
    "rows": 9,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  },
  {
    "name": "卧室A",
    "type": "task",
    "rows": 42,
    "fields": [
      "场景",
      "任务名称",
      "描述",
      "任务目标"
    ],
    "status": "可导入",
    "note": "场景明细表，真实表头在第 3 行。"
  }
];

export const taskWorkbookImportRows = [
  {
    "id": "vn-import-000001",
    "sourceSheet": "已分配A",
    "rowNumber": 2,
    "group": "material",
    "space": "阳台",
    "taskName": "检查配电箱柜门",
    "description": "检查配电箱柜门关闭并清理柜门前杂物。",
    "taskGoal": "1) 配电箱柜门完全关闭；2) 柜门前方区域无堆放物品且无散落物；3) 周边地面无散落杂物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000001",
      "title": "检查配电箱柜门",
      "description": "检查配电箱柜门关闭并清理柜门前杂物。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "配电箱柜门"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000002",
    "sourceSheet": "已分配A",
    "rowNumber": 3,
    "group": "ready",
    "space": "阳台",
    "taskName": "关上阳台门",
    "description": "把阳台门关闭并复位到完全闭合状态。",
    "taskGoal": "1）门完全闭合且门缝不可见；2）门口区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000002",
      "title": "关上阳台门",
      "description": "把阳台门关闭并复位到完全闭合状态。",
      "material": "阳台门",
      "sop": ""
    },
    "materialCandidates": [
      "阳台门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000003",
    "sourceSheet": "已分配A",
    "rowNumber": 4,
    "group": "ready",
    "space": "阳台",
    "taskName": "擦拭阳台栏杆",
    "description": "把阳台栏杆擦拭干净并去除可见灰尘。",
    "taskGoal": "1）栏杆表面无可见灰尘或污渍；2）阳台地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000003",
      "title": "擦拭阳台栏杆",
      "description": "把阳台栏杆擦拭干净并去除可见灰尘。",
      "material": "阳台栏杆",
      "sop": ""
    },
    "materialCandidates": [
      "阳台栏杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000004",
    "sourceSheet": "已分配A",
    "rowNumber": 5,
    "group": "ready",
    "space": "阳台",
    "taskName": "打开窗帘和窗户",
    "description": "把窗帘拉开并把窗户打开。",
    "taskGoal": "1) 窗帘处于拉开状态；2) 窗户处于打开状态；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000004",
      "title": "打开窗帘和窗户",
      "description": "把窗帘拉开并把窗户打开。",
      "material": "窗帘、窗户",
      "sop": ""
    },
    "materialCandidates": [
      "窗帘",
      "窗户"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000005",
    "sourceSheet": "已分配A",
    "rowNumber": 6,
    "group": "ready",
    "space": "卧室",
    "taskName": "合上收纳箱",
    "description": "把收纳箱的盒盖合拢并把收纳箱对齐摆放到置物架上。",
    "taskGoal": "1) 所有收纳箱盒盖完全合拢；2) 收纳箱在置物架上对齐摆放且不超出架面；3) 置物架表面无散落物且无多余物体残留；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000005",
      "title": "合上收纳箱",
      "description": "把收纳箱的盒盖合拢并把收纳箱对齐摆放到置物架上。",
      "material": "合上收纳箱",
      "sop": ""
    },
    "materialCandidates": [
      "合上收纳箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000006",
    "sourceSheet": "已分配A",
    "rowNumber": 7,
    "group": "ready",
    "space": "卧室",
    "taskName": "对齐摆放鞋盒",
    "description": "把鞋盒放回鞋柜并整齐对齐摆放。",
    "taskGoal": "1) 所有鞋盒均放入鞋柜内且对齐摆放；2) 鞋柜门完全关闭；3) 玄关地面无散落鞋盒与杂物且无散落物；4) 鞋柜外无鞋盒残留。",
    "normalized": {
      "taskId": "vn-import-000006",
      "title": "对齐摆放鞋盒",
      "description": "把鞋盒放回鞋柜并整齐对齐摆放。",
      "material": "鞋盒",
      "sop": ""
    },
    "materialCandidates": [
      "鞋盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000007",
    "sourceSheet": "已分配A",
    "rowNumber": 8,
    "group": "ready",
    "space": "卧室",
    "taskName": "擦拭门把手",
    "description": "把门把手表面的指印或污渍擦干净。",
    "taskGoal": "1) 目标门把手表面无可见指印或污渍；2) 门附近可接触表面无散落小物且无杂物堆积；3) 作业区域地面无散落物；4) 清洁用品未遗留在门把手可接触范围内。",
    "normalized": {
      "taskId": "vn-import-000007",
      "title": "擦拭门把手",
      "description": "把门把手表面的指印或污渍擦干净。",
      "material": "门手",
      "sop": ""
    },
    "materialCandidates": [
      "门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000008",
    "sourceSheet": "已分配A",
    "rowNumber": 9,
    "group": "ready",
    "space": "卧室",
    "taskName": "合上药箱",
    "description": "把药箱盒盖合上并放回指定置物架。",
    "taskGoal": "1) 药箱盒盖完全闭合；2) 药箱位于置物架指定位置且摆放对齐；3) 置物架表面无散落物品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000008",
      "title": "合上药箱",
      "description": "把药箱盒盖合上并放回指定置物架。",
      "material": "药箱",
      "sop": ""
    },
    "materialCandidates": [
      "药箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000009",
    "sourceSheet": "已分配A",
    "rowNumber": 10,
    "group": "ready",
    "space": "卧室",
    "taskName": "擦拭窗台托盘",
    "description": "把窗台托盘擦干净并把物品放回托盘内。",
    "taskGoal": "1) 托盘表面无可见灰尘或水渍；2) 托盘内物品均位于托盘内部；3) 窗台无散落物品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000009",
      "title": "擦拭窗台托盘",
      "description": "把窗台托盘擦干净并把物品放回托盘内。",
      "material": "窗台托盘",
      "sop": ""
    },
    "materialCandidates": [
      "窗台托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000010",
    "sourceSheet": "已分配A",
    "rowNumber": 11,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理储物柜",
    "description": "把储物柜抽屉推回关闭并清理柜顶散物。",
    "taskGoal": "1) 抽屉完全关闭；2) 柜顶散放物品均收纳到抽屉内且不外露；3) 柜顶表面无散落物且无散落物品；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000010",
      "title": "整理储物柜",
      "description": "把储物柜抽屉推回关闭并清理柜顶散物。",
      "material": "储物柜",
      "sop": ""
    },
    "materialCandidates": [
      "储物柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000011",
    "sourceSheet": "已分配A",
    "rowNumber": 12,
    "group": "ready",
    "space": "卧室",
    "taskName": "推回橱柜拉篮",
    "description": "把橱柜拉篮推回并关上柜门。",
    "taskGoal": "1) 拉篮完全推回橱柜内部；2) 橱柜门完全关闭；3) 拉篮内物品摆放整齐且不外露；4) 柜外台面与地面无散落物。",
    "normalized": {
      "taskId": "vn-import-000011",
      "title": "推回橱柜拉篮",
      "description": "把橱柜拉篮推回并关上柜门。",
      "material": "推回橱柜拉篮",
      "sop": ""
    },
    "materialCandidates": [
      "推回橱柜拉篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000012",
    "sourceSheet": "已分配A",
    "rowNumber": 13,
    "group": "ready",
    "space": "卧室",
    "taskName": "叠放桌游盒",
    "description": "把桌游盒叠放到柜子里并关上柜门。",
    "taskGoal": "1) 所有桌游盒均叠放在柜内且摆放稳定；2) 柜门完全关闭；3) 地面与茶几表面无散落桌游盒与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000012",
      "title": "叠放桌游盒",
      "description": "把桌游盒叠放到柜子里并关上柜门。",
      "material": "叠放桌游盒",
      "sop": ""
    },
    "materialCandidates": [
      "叠放桌游盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000013",
    "sourceSheet": "已分配A",
    "rowNumber": 14,
    "group": "ready",
    "space": "卧室",
    "taskName": "叠放枕头",
    "description": "把枕头叠放到床头并对齐摆放。",
    "taskGoal": "1) 所有枕头均位于床头区域且叠放对齐；2) 地面无散落枕头与小物且无散落物；3) 床面无多余物体残留；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000013",
      "title": "叠放枕头",
      "description": "把枕头叠放到床头并对齐摆放。",
      "material": "叠放枕头",
      "sop": ""
    },
    "materialCandidates": [
      "叠放枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000014",
    "sourceSheet": "已分配A",
    "rowNumber": 15,
    "group": "ready",
    "space": "卧室",
    "taskName": "归位床下收纳箱",
    "description": "把床下收纳箱推回床下并把盒盖合上。",
    "taskGoal": "1) 收纳箱完全推回床下指定位置且对齐摆放；2) 收纳箱盒盖完全闭合；3) 床边地面无散落杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000014",
      "title": "归位床下收纳箱",
      "description": "把床下收纳箱推回床下并把盒盖合上。",
      "material": "归位床下箱",
      "sop": ""
    },
    "materialCandidates": [
      "归位床下箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000015",
    "sourceSheet": "已分配A",
    "rowNumber": 16,
    "group": "ready",
    "space": "卧室",
    "taskName": "归位堆叠瓶装水",
    "description": "把瓶装水堆叠放入储物柜并关上柜门。",
    "taskGoal": "1) 瓶装水位于储物柜内且堆叠整齐不倾倒；2) 储物柜门完全关闭；3) 地面与台面无散落瓶装水与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000015",
      "title": "归位堆叠瓶装水",
      "description": "把瓶装水堆叠放入储物柜并关上柜门。",
      "material": "归位堆叠瓶装水",
      "sop": ""
    },
    "materialCandidates": [
      "归位堆叠瓶装水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000016",
    "sourceSheet": "已分配A",
    "rowNumber": 17,
    "group": "ready",
    "space": "卧室",
    "taskName": "摆好拖鞋",
    "description": "把拖鞋对齐摆放在床边指定位置。",
    "taskGoal": "1）所有拖鞋均对齐放置在床边区域且朝向一致；2）床边地面除拖鞋外无其他散落物。",
    "normalized": {
      "taskId": "vn-import-000016",
      "title": "摆好拖鞋",
      "description": "把拖鞋对齐摆放在床边指定位置。",
      "material": "摆好拖鞋",
      "sop": ""
    },
    "materialCandidates": [
      "摆好拖鞋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000017",
    "sourceSheet": "已分配A",
    "rowNumber": 18,
    "group": "ready",
    "space": "卧室",
    "taskName": "摆好枕头",
    "description": "把枕头整理并摆放到床头位置。",
    "taskGoal": "1）所有枕头均位于床头区域且摆放整齐；2）床面无枕头以外的散落物影响床面平整。",
    "normalized": {
      "taskId": "vn-import-000017",
      "title": "摆好枕头",
      "description": "把枕头整理并摆放到床头位置。",
      "material": "摆好枕头",
      "sop": ""
    },
    "materialCandidates": [
      "摆好枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000018",
    "sourceSheet": "已分配A",
    "rowNumber": 19,
    "group": "material",
    "space": "卧室",
    "taskName": "整理空衣架",
    "description": "把空衣架收纳摆放到收纳盒内。",
    "taskGoal": "1）所有空衣架均位于收纳盒内部且不外露；2）地面无空衣架残留。",
    "normalized": {
      "taskId": "vn-import-000018",
      "title": "整理空衣架",
      "description": "把空衣架收纳摆放到收纳盒内。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "空衣架"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000019",
    "sourceSheet": "已分配A",
    "rowNumber": 20,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理衣物",
    "description": "把散放的衣物折叠并收纳进抽屉内。",
    "taskGoal": "1）所有衣物折叠后位于抽屉内部且不外露；2）抽屉关闭到位；3）原放置衣物的表面无衣物残留。",
    "normalized": {
      "taskId": "vn-import-000019",
      "title": "整理衣物",
      "description": "把散放的衣物折叠并收纳进抽屉内。",
      "material": "衣物",
      "sop": ""
    },
    "materialCandidates": [
      "衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000020",
    "sourceSheet": "已分配A",
    "rowNumber": 21,
    "group": "ready",
    "space": "卧室",
    "taskName": "更换枕套",
    "description": "把枕套更换到枕头上并整理平整。",
    "taskGoal": "1）枕套完整包覆枕头且开口收拢；2）枕套表面无明显翻折或扭转；3）床面无枕套散落部件。",
    "normalized": {
      "taskId": "vn-import-000020",
      "title": "更换枕套",
      "description": "把枕套更换到枕头上并整理平整。",
      "material": "枕套",
      "sop": ""
    },
    "materialCandidates": [
      "枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000021",
    "sourceSheet": "已分配A",
    "rowNumber": 22,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理床单角",
    "description": "把床单边角拉平并整理到床垫边缘处。",
    "taskGoal": "1）床单边角展开平整且贴合床垫边缘；2）床面无明显床单卷起影响平整度。",
    "normalized": {
      "taskId": "vn-import-000021",
      "title": "整理床单角",
      "description": "把床单边角拉平并整理到床垫边缘处。",
      "material": "床单角",
      "sop": ""
    },
    "materialCandidates": [
      "床单角"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000022",
    "sourceSheet": "已分配A",
    "rowNumber": 23,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理抽屉物品",
    "description": "把抽屉内散乱物品整理并把抽屉合上。",
    "taskGoal": "1）抽屉内物品按指定区域分区摆放且不夹住抽屉轨道；2）抽屉完全关闭到位；3）抽屉外表面无散落物。",
    "normalized": {
      "taskId": "vn-import-000022",
      "title": "整理抽屉物品",
      "description": "把抽屉内散乱物品整理并把抽屉合上。",
      "material": "抽屉物品",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉物品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000023",
    "sourceSheet": "已分配A",
    "rowNumber": 24,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理遥控器",
    "description": "把遥控器归位摆放到收纳托盘里。",
    "taskGoal": "1）遥控器位于托盘内部且摆放稳定；2）桌面无遥控器残留。",
    "normalized": {
      "taskId": "vn-import-000023",
      "title": "整理遥控器",
      "description": "把遥控器归位摆放到收纳托盘里。",
      "material": "遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000024",
    "sourceSheet": "已分配A",
    "rowNumber": 25,
    "group": "ready",
    "space": "卧室",
    "taskName": "更换遥控器电池",
    "description": "把遥控器电池拆封更换并合上电池盖。",
    "taskGoal": "1）遥控器已装入电池且电池盖合上到位；2）旧电池与包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000024",
      "title": "更换遥控器电池",
      "description": "把遥控器电池拆封更换并合上电池盖。",
      "material": "遥控器电池",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000025",
    "sourceSheet": "已分配A",
    "rowNumber": 26,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理数据线束",
    "description": "把散乱的数据线整理成一束并用绑带固定。",
    "taskGoal": "1）线缆整理成束且绑带固定到位；2）线束放置在指定区域且不横跨通道；3）地面无散乱线段。",
    "normalized": {
      "taskId": "vn-import-000025",
      "title": "整理数据线束",
      "description": "把散乱的数据线整理成一束并用绑带固定。",
      "material": "数据线束",
      "sop": ""
    },
    "materialCandidates": [
      "数据线束"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000026",
    "sourceSheet": "已分配A",
    "rowNumber": 27,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理折叠桌",
    "description": "把折叠桌合拢并靠墙收纳到指定位置。",
    "taskGoal": "1）折叠桌处于合拢状态且放置在指定位置；2）收纳区域地面无阻挡物。",
    "normalized": {
      "taskId": "vn-import-000026",
      "title": "整理折叠桌",
      "description": "把折叠桌合拢并靠墙收纳到指定位置。",
      "material": "整理折叠桌",
      "sop": ""
    },
    "materialCandidates": [
      "整理折叠桌"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000027",
    "sourceSheet": "已分配A",
    "rowNumber": 28,
    "group": "ready",
    "space": "卧室",
    "taskName": "放回床头水杯",
    "description": "把水杯归位摆放到杯垫上。",
    "taskGoal": "1）所有水杯均位于杯垫上且直立稳定；2）床头柜台面除指定摆放物外无散落物。",
    "normalized": {
      "taskId": "vn-import-000027",
      "title": "放回床头水杯",
      "description": "把水杯归位摆放到杯垫上。",
      "material": "床头水杯",
      "sop": ""
    },
    "materialCandidates": [
      "床头水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000028",
    "sourceSheet": "已分配A",
    "rowNumber": 29,
    "group": "ready",
    "space": "卧室",
    "taskName": "放回眼镜盒",
    "description": "把眼镜盒归位放入抽屉内。",
    "taskGoal": "1）所有眼镜盒均位于抽屉内部且不外露；2）抽屉关闭到位；3）桌面无眼镜盒残留。",
    "normalized": {
      "taskId": "vn-import-000028",
      "title": "放回眼镜盒",
      "description": "把眼镜盒归位放入抽屉内。",
      "material": "眼镜盒",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000029",
    "sourceSheet": "已分配A",
    "rowNumber": 30,
    "group": "ready",
    "space": "卧室",
    "taskName": "放回衣帽架",
    "description": "把衣帽架摆正并归位到指定位置。",
    "taskGoal": "1）衣帽架位于指定位置且竖直稳定；2）衣帽架周边通道无阻挡物。",
    "normalized": {
      "taskId": "vn-import-000029",
      "title": "放回衣帽架",
      "description": "把衣帽架摆正并归位到指定位置。",
      "material": "衣帽架",
      "sop": ""
    },
    "materialCandidates": [
      "衣帽架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000030",
    "sourceSheet": "已分配A",
    "rowNumber": 31,
    "group": "ready",
    "space": "卧室",
    "taskName": "放回卷起被子",
    "description": "把卷起的被子归位放到收纳架上。",
    "taskGoal": "1）被子位于收纳架指定区域且不掉落；2）床面或椅面无被子残留。",
    "normalized": {
      "taskId": "vn-import-000030",
      "title": "放回卷起被子",
      "description": "把卷起的被子归位放到收纳架上。",
      "material": "卷起被子",
      "sop": ""
    },
    "materialCandidates": [
      "卷起被子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000031",
    "sourceSheet": "已分配A",
    "rowNumber": 32,
    "group": "ready",
    "space": "卧室",
    "taskName": "放回床边凳",
    "description": "把床边凳归位推到床边指定位置。",
    "taskGoal": "1）床边凳位于指定区域且对齐摆放；2）床边通道无凳子阻挡。",
    "normalized": {
      "taskId": "vn-import-000031",
      "title": "放回床边凳",
      "description": "把床边凳归位推到床边指定位置。",
      "material": "床边凳",
      "sop": ""
    },
    "materialCandidates": [
      "床边凳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000032",
    "sourceSheet": "已分配A",
    "rowNumber": 33,
    "group": "ready",
    "space": "卧室",
    "taskName": "拧紧保温杯杯盖",
    "description": "把保温杯杯盖旋紧并把保温杯放回指定位置。",
    "taskGoal": "1）杯盖旋紧到位且无松动；2）保温杯位于指定位置且直立稳定；3）台面无杯盖相关散落部件。",
    "normalized": {
      "taskId": "vn-import-000032",
      "title": "拧紧保温杯杯盖",
      "description": "把保温杯杯盖旋紧并把保温杯放回指定位置。",
      "material": "保温杯杯盖",
      "sop": ""
    },
    "materialCandidates": [
      "保温杯杯盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000033",
    "sourceSheet": "已分配A",
    "rowNumber": 34,
    "group": "ready",
    "space": "卧室",
    "taskName": "套上枕套",
    "description": "把枕头重新套上枕套并抚平褶皱。",
    "taskGoal": "1) 枕套完全覆盖枕头且开口收拢；2) 枕套表面无明显翻卷或大褶皱；3) 床面无枕套以外的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000033",
      "title": "套上枕套",
      "description": "把枕头重新套上枕套并抚平褶皱。",
      "material": "套上枕套",
      "sop": ""
    },
    "materialCandidates": [
      "套上枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000034",
    "sourceSheet": "已分配A",
    "rowNumber": 35,
    "group": "ready",
    "space": "卧室",
    "taskName": "装入首饰托盘",
    "description": "把散放的首饰集中放入首饰托盘中。",
    "taskGoal": "1) 目标首饰全部位于首饰托盘内；2) 台面无目标首饰残留；3) 托盘内不包含非首饰杂物。",
    "normalized": {
      "taskId": "vn-import-000034",
      "title": "装入首饰托盘",
      "description": "把散放的首饰集中放入首饰托盘中。",
      "material": "装入首饰托盘",
      "sop": ""
    },
    "materialCandidates": [
      "装入首饰托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000035",
    "sourceSheet": "已分配A",
    "rowNumber": 36,
    "group": "material",
    "space": "卧室",
    "taskName": "复位抽屉关闭",
    "description": "把打开的抽屉推回并关到完全闭合。",
    "taskGoal": "1) 抽屉完全闭合且不露缝；2) 抽屉把手处无遮挡；3) 抽屉前方通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000035",
      "title": "复位抽屉关闭",
      "description": "把打开的抽屉推回并关到完全闭合。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "复位抽屉"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000036",
    "sourceSheet": "已分配A",
    "rowNumber": 37,
    "group": "ready",
    "space": "卧室",
    "taskName": "擦拭门闩把手",
    "description": "把门闩和门把上的污渍擦干净。",
    "taskGoal": "1) 门闩与门把无可见污渍；2) 门附近无清洁布残留；3) 门口通行区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000036",
      "title": "擦拭门闩把手",
      "description": "把门闩和门把上的污渍擦干净。",
      "material": "门闩手",
      "sop": ""
    },
    "materialCandidates": [
      "门闩手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000037",
    "sourceSheet": "已分配A",
    "rowNumber": 38,
    "group": "ready",
    "space": "卧室",
    "taskName": "折叠收纳T恤",
    "description": "把散乱的T恤折叠好并放入抽屉。",
    "taskGoal": "1) 所有T恤均被折叠整齐并位于抽屉内; 2) 床面或椅面上无散落衣物残留",
    "normalized": {
      "taskId": "vn-import-000037",
      "title": "折叠收纳T恤",
      "description": "把散乱的T恤折叠好并放入抽屉。",
      "material": "T恤",
      "sop": ""
    },
    "materialCandidates": [
      "T恤"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000038",
    "sourceSheet": "已分配A",
    "rowNumber": 39,
    "group": "ready",
    "space": "卧室",
    "taskName": "更换整理枕套",
    "description": "把枕头套上干净枕套并放回床头。",
    "taskGoal": "1) 枕套完整包覆枕头且开口收拢; 2) 枕头放回床头区域并对齐; 3) 床面无散落枕套或布料残留",
    "normalized": {
      "taskId": "vn-import-000038",
      "title": "更换整理枕套",
      "description": "把枕头套上干净枕套并放回床头。",
      "material": "枕套",
      "sop": ""
    },
    "materialCandidates": [
      "枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000039",
    "sourceSheet": "已分配A",
    "rowNumber": 40,
    "group": "ready",
    "space": "卧室",
    "taskName": "整理收纳首饰",
    "description": "把首饰分类放入首饰盒并合上盒盖。",
    "taskGoal": "1) 首饰按类别放入首饰盒内且盒盖闭合; 2) 梳妆台台面无散落首饰残留",
    "normalized": {
      "taskId": "vn-import-000039",
      "title": "整理收纳首饰",
      "description": "把首饰分类放入首饰盒并合上盒盖。",
      "material": "首饰",
      "sop": ""
    },
    "materialCandidates": [
      "首饰"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000040",
    "sourceSheet": "已分配A",
    "rowNumber": 41,
    "group": "ready",
    "space": "卧室",
    "taskName": "擦拭床头板",
    "description": "把床头板表面的灰尘和手印擦掉。",
    "taskGoal": "1) 床头板表面无可见灰尘和手印；2) 床边区域无清洁布等额外物体残留；3) 床边可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000040",
      "title": "擦拭床头板",
      "description": "把床头板表面的灰尘和手印擦掉。",
      "material": "床头板",
      "sop": ""
    },
    "materialCandidates": [
      "床头板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000041",
    "sourceSheet": "已分配A",
    "rowNumber": 42,
    "group": "ready",
    "space": "卧室",
    "taskName": "关闭插线板开关",
    "description": "按下插线板的大开关并保持关闭。",
    "taskGoal": "1) 插线板处于关闭状态；2) 开关处于关闭位置；3) 通行区域无多余线缆拖曳。",
    "normalized": {
      "taskId": "vn-import-000041",
      "title": "关闭插线板开关",
      "description": "按下插线板的大开关并保持关闭。",
      "material": "插线板开关",
      "sop": ""
    },
    "materialCandidates": [
      "插线板开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000042",
    "sourceSheet": "已分配A",
    "rowNumber": 43,
    "group": "ready",
    "space": "卧室",
    "taskName": "清理床边纸屑",
    "description": "把床边纸屑拾起并投放到垃圾桶。",
    "taskGoal": "1) 纸屑全部位于垃圾桶内；2) 床边地面无纸屑残留；3) 垃圾桶周围地面无纸屑散落。",
    "normalized": {
      "taskId": "vn-import-000042",
      "title": "清理床边纸屑",
      "description": "把床边纸屑拾起并投放到垃圾桶。",
      "material": "床边纸屑",
      "sop": ""
    },
    "materialCandidates": [
      "床边纸屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000043",
    "sourceSheet": "已分配A",
    "rowNumber": 44,
    "group": "ready",
    "space": "卧室",
    "taskName": "扣好衬衫纽扣",
    "description": "把衬衫纽扣扣好并把衬衫挂到衣架上。",
    "taskGoal": "1) 衬衫纽扣扣合且衣领与前襟平整；2) 衬衫挂在衣架上且不滑落；3) 床面或椅面无目标衬衫残留。",
    "normalized": {
      "taskId": "vn-import-000043",
      "title": "扣好衬衫纽扣",
      "description": "把衬衫纽扣扣好并把衬衫挂到衣架上。",
      "material": "衬衫纽扣",
      "sop": ""
    },
    "materialCandidates": [
      "衬衫纽扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000044",
    "sourceSheet": "已分配A",
    "rowNumber": 45,
    "group": "ready",
    "space": "卧室",
    "taskName": "折叠长袖衣物",
    "description": "把长袖衣物折叠后放到床尾一侧。",
    "taskGoal": "1) 衣物折叠整齐并位于床尾一侧；2) 床面无目标衣物残留；3) 床面主要可用区域无多余物体占用。",
    "normalized": {
      "taskId": "vn-import-000044",
      "title": "折叠长袖衣物",
      "description": "把长袖衣物折叠后放到床尾一侧。",
      "material": "长袖衣物",
      "sop": ""
    },
    "materialCandidates": [
      "长袖衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000045",
    "sourceSheet": "已分配A",
    "rowNumber": 46,
    "group": "ready",
    "space": "卧室",
    "taskName": "拧紧香水瓶盖",
    "description": "旋开香水瓶盖检查后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 香水瓶保持直立稳定；3) 梳妆台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000045",
      "title": "拧紧香水瓶盖",
      "description": "旋开香水瓶盖检查后再拧紧。",
      "material": "香水瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "香水瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000046",
    "sourceSheet": "已分配A",
    "rowNumber": 47,
    "group": "ready",
    "space": "卧室",
    "taskName": "贴好抽屉标签",
    "description": "把标签贴贴到抽屉正面指定位置。",
    "taskGoal": "1) 标签贴平整贴合且不翘边；2) 背纸被移除且不留在台面或地面；3) 抽屉正面无多余贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000046",
      "title": "贴好抽屉标签",
      "description": "把标签贴贴到抽屉正面指定位置。",
      "material": "抽屉标签",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000047",
    "sourceSheet": "已分配A",
    "rowNumber": 48,
    "group": "ready",
    "space": "卫生间",
    "taskName": "补充卷纸",
    "description": "把备用卷纸整齐放入卫生间置物篮并把篮盖合上。",
    "taskGoal": "1) 所有备用卷纸均放入置物篮内且摆放整齐；2) 置物篮盖完全合上；3) 卫生间台面与置物架无散落卷纸或相关物体且无散落物；4) 其他可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000047",
      "title": "补充卷纸",
      "description": "把备用卷纸整齐放入卫生间置物篮并把篮盖合上。",
      "material": "补充卷纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充卷纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000048",
    "sourceSheet": "已分配A",
    "rowNumber": 49,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭镜面",
    "description": "把浴室镜面上的水渍或指印擦干净。",
    "taskGoal": "1) 镜面无可见水渍或指印；2) 洗手台台面无多余清洁工具或杂物且无散落物；3) 周边可开合容器均关闭；4) 镜面前方地面或台面无遗留清洁用具与零散物品。",
    "normalized": {
      "taskId": "vn-import-000048",
      "title": "擦拭镜面",
      "description": "把浴室镜面上的水渍或指印擦干净。",
      "material": "镜面",
      "sop": ""
    },
    "materialCandidates": [
      "镜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000049",
    "sourceSheet": "已分配A",
    "rowNumber": 50,
    "group": "ready",
    "space": "卫生间",
    "taskName": "对齐摆放浴室拖鞋",
    "description": "把浴室拖鞋摆回地垫旁并对齐摆放。",
    "taskGoal": "1) 拖鞋成对放在地垫旁且摆放对齐；2) 地面无散落拖鞋与零散小物且无散落物；3) 地垫周边可使用区域无多余物体残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000049",
      "title": "对齐摆放浴室拖鞋",
      "description": "把浴室拖鞋摆回地垫旁并对齐摆放。",
      "material": "浴室拖鞋",
      "sop": ""
    },
    "materialCandidates": [
      "浴室拖鞋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000050",
    "sourceSheet": "已分配A",
    "rowNumber": 51,
    "group": "ready",
    "space": "卫生间",
    "taskName": "挂放花洒软管",
    "description": "把花洒软管挂回支架并把沐浴收纳盒盖上。",
    "taskGoal": "1) 花洒软管挂回支架且不缠绕；2) 沐浴收纳盒盖完全闭合；3) 淋浴区边缘无散落用品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000050",
      "title": "挂放花洒软管",
      "description": "把花洒软管挂回支架并把沐浴收纳盒盖上。",
      "material": "挂放花洒软管",
      "sop": ""
    },
    "materialCandidates": [
      "挂放花洒软管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000051",
    "sourceSheet": "已分配A",
    "rowNumber": 52,
    "group": "ready",
    "space": "卫生间",
    "taskName": "挂放毛巾",
    "description": "把毛巾挂回毛巾架并对齐整理。",
    "taskGoal": "1) 所有毛巾均挂在毛巾架上且下边缘对齐；2) 洗手台与地面无散落毛巾或杂物且无散落物；3) 毛巾架区域无多余物体残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000051",
      "title": "挂放毛巾",
      "description": "把毛巾挂回毛巾架并对齐整理。",
      "material": "挂放毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "挂放毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000052",
    "sourceSheet": "已分配A",
    "rowNumber": 53,
    "group": "material",
    "space": "卫生间",
    "taskName": "摆好漱口杯",
    "description": "把漱口杯倒扣放到置物架上并对齐摆放。",
    "taskGoal": "1) 所有漱口杯均倒扣位于置物架上且摆放对齐；2) 置物架上不包含除漱口杯以外的无关物体；3) 洗手台台面无散落漱口杯与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000052",
      "title": "摆好漱口杯",
      "description": "把漱口杯倒扣放到置物架上并对齐摆放。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "摆好漱口杯"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000053",
    "sourceSheet": "已分配A",
    "rowNumber": 54,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭并放回皂盒",
    "description": "把皂盒擦干净并放回托盘上。",
    "taskGoal": "1) 皂盒表面无可见水渍或皂渍；2) 皂盒位于托盘内且摆放稳定；3) 抹布放回收纳位；4) 洗手台台面无散落物品且无散落物并且周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000053",
      "title": "擦拭并放回皂盒",
      "description": "把皂盒擦干净并放回托盘上。",
      "material": "皂盒",
      "sop": ""
    },
    "materialCandidates": [
      "皂盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000054",
    "sourceSheet": "已分配A",
    "rowNumber": 55,
    "group": "ready",
    "space": "卫生间",
    "taskName": "盖上马桶盖",
    "description": "把马桶盖放下并把卫生间垃圾桶盖合上。",
    "taskGoal": "1) 马桶盖完全关闭；2) 垃圾桶盖完全关闭；3) 马桶周边地面无散落纸屑与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000054",
      "title": "盖上马桶盖",
      "description": "把马桶盖放下并把卫生间垃圾桶盖合上。",
      "material": "盖上马桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盖上马桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000055",
    "sourceSheet": "已分配A",
    "rowNumber": 56,
    "group": "ready",
    "space": "卫生间",
    "taskName": "放回马桶刷座",
    "description": "把马桶刷放回刷座并把刷座推到墙边位置。",
    "taskGoal": "1) 马桶刷位于刷座内且刷柄不外露；2) 刷座位于墙边固定位置且对齐摆放；3) 地面无散落马桶刷与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000055",
      "title": "放回马桶刷座",
      "description": "把马桶刷放回刷座并把刷座推到墙边位置。",
      "material": "马桶刷座",
      "sop": ""
    },
    "materialCandidates": [
      "马桶刷座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000056",
    "sourceSheet": "已分配A",
    "rowNumber": 57,
    "group": "ready",
    "space": "卫生间",
    "taskName": "整理淋浴收纳架",
    "description": "把淋浴收纳架的滑门关上并把瓶子对齐放在架内。",
    "taskGoal": "1) 瓶子在收纳架内对齐摆放且不外溢；2) 收纳架滑门完全关闭；3) 淋浴区边缘无散落用品且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000056",
      "title": "整理淋浴收纳架",
      "description": "把淋浴收纳架的滑门关上并把瓶子对齐放在架内。",
      "material": "淋浴架",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000057",
    "sourceSheet": "已分配A",
    "rowNumber": 58,
    "group": "ready",
    "space": "卫生间",
    "taskName": "摆好护肤品瓶身",
    "description": "把护肤品瓶身对齐摆放在梳妆台上。",
    "taskGoal": "1）所有护肤品瓶身按指定区域对齐摆放且不倾倒；2）梳妆台台面无护肤品以外的杂物残留。",
    "normalized": {
      "taskId": "vn-import-000057",
      "title": "摆好护肤品瓶身",
      "description": "把护肤品瓶身对齐摆放在梳妆台上。",
      "material": "摆好护肤品瓶身",
      "sop": ""
    },
    "materialCandidates": [
      "摆好护肤品瓶身"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000058",
    "sourceSheet": "已分配A",
    "rowNumber": 59,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "盖上马桶盖",
    "description": "把马桶盖合上并复位到完全闭合状态。",
    "taskGoal": "1）马桶盖完全闭合且无缝隙；2）马桶周边地面无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000058",
      "title": "盖上马桶盖",
      "description": "把马桶盖合上并复位到完全闭合状态。",
      "material": "盖上马桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盖上马桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000059",
    "sourceSheet": "已分配A",
    "rowNumber": 60,
    "group": "ready",
    "space": "卫生间",
    "taskName": "摆好沐浴露瓶身",
    "description": "把沐浴露等瓶身对齐摆放到置物架上。",
    "taskGoal": "1）所有瓶身对齐摆放且不倾倒；2）置物架上无瓶身以外的杂物占用空间。",
    "normalized": {
      "taskId": "vn-import-000059",
      "title": "摆好沐浴露瓶身",
      "description": "把沐浴露等瓶身对齐摆放到置物架上。",
      "material": "摆好沐浴露瓶身",
      "sop": ""
    },
    "materialCandidates": [
      "摆好沐浴露瓶身"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000060",
    "sourceSheet": "已分配A",
    "rowNumber": 61,
    "group": "ready",
    "space": "卫生间",
    "taskName": "补充厕纸",
    "description": "把厕纸拆包并补充到厕纸收纳处。",
    "taskGoal": "1）厕纸已补充到收纳处且取用方便；2）外包装不残留在地面或台面上。",
    "normalized": {
      "taskId": "vn-import-000060",
      "title": "补充厕纸",
      "description": "把厕纸拆包并补充到厕纸收纳处。",
      "material": "补充厕纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充厕纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000061",
    "sourceSheet": "已分配A",
    "rowNumber": 62,
    "group": "ready",
    "space": "卫生间",
    "taskName": "更换牙膏",
    "description": "把牙膏更换到牙膏位并合上牙膏盖。",
    "taskGoal": "1）牙膏放入指定牙膏位且盖子合上到位；2）台面无旧牙膏或包装残留。",
    "normalized": {
      "taskId": "vn-import-000061",
      "title": "更换牙膏",
      "description": "把牙膏更换到牙膏位并合上牙膏盖。",
      "material": "牙膏",
      "sop": ""
    },
    "materialCandidates": [
      "牙膏"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000062",
    "sourceSheet": "已分配A",
    "rowNumber": 63,
    "group": "ready",
    "space": "卫生间",
    "taskName": "收纳吹风机电源线",
    "description": "把吹风机电线整理缠绕并固定在机身上。",
    "taskGoal": "1）电线缠绕整齐且线头固定；2）吹风机放回指定位置；3）台面无散乱线段。",
    "normalized": {
      "taskId": "vn-import-000062",
      "title": "收纳吹风机电源线",
      "description": "把吹风机电线整理缠绕并固定在机身上。",
      "material": "吹风机电源线",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机电源线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000063",
    "sourceSheet": "已分配A",
    "rowNumber": 64,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭淋浴玻璃门",
    "description": "把淋浴玻璃门擦拭干净并去除可见水渍。",
    "taskGoal": "1）玻璃门无可见水渍或皂垢痕迹；2）淋浴区地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000063",
      "title": "擦拭淋浴玻璃门",
      "description": "把淋浴玻璃门擦拭干净并去除可见水渍。",
      "material": "淋浴玻璃门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴玻璃门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000064",
    "sourceSheet": "已分配A",
    "rowNumber": 65,
    "group": "ready",
    "space": "卫生间",
    "taskName": "放回卫生间凳子",
    "description": "把凳子归位摆放到墙边指定位置。",
    "taskGoal": "1）凳子位于指定区域且摆放稳定；2）卫生间通道无凳子阻挡。",
    "normalized": {
      "taskId": "vn-import-000064",
      "title": "放回卫生间凳子",
      "description": "把凳子归位摆放到墙边指定位置。",
      "material": "卫生间凳子",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间凳子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000065",
    "sourceSheet": "已分配A",
    "rowNumber": 66,
    "group": "ready",
    "space": "卫生间",
    "taskName": "关上淋浴房门",
    "description": "把淋浴房门关闭并复位到完全闭合状态。",
    "taskGoal": "1）淋浴房门完全闭合且门缝不可见；2）门口区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000065",
      "title": "关上淋浴房门",
      "description": "把淋浴房门关闭并复位到完全闭合状态。",
      "material": "淋浴房门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴房门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000066",
    "sourceSheet": "已分配A",
    "rowNumber": 67,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭卧室镜面",
    "description": "把镜子上的水渍和手印擦掉。",
    "taskGoal": "1) 镜面无可见水渍和手印；2) 镜前区域无清洁布等额外物体；3) 镜前区域的日用品集中在一处且不遮挡可用区域。",
    "normalized": {
      "taskId": "vn-import-000066",
      "title": "擦拭卧室镜面",
      "description": "把镜子上的水渍和手印擦掉。",
      "material": "卧室镜面",
      "sop": ""
    },
    "materialCandidates": [
      "卧室镜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000067",
    "sourceSheet": "已分配A",
    "rowNumber": 68,
    "group": "ready",
    "space": "卫生间",
    "taskName": "装入脏衣篮",
    "description": "把散落的衣物集中放入脏衣篮。",
    "taskGoal": "1) 散落衣物全部位于脏衣篮内；2) 地面或椅子上无目标衣物残留；3) 脏衣篮开口处无遮挡且篮外无多余衣物堆放。",
    "normalized": {
      "taskId": "vn-import-000067",
      "title": "装入脏衣篮",
      "description": "把散落的衣物集中放入脏衣篮。",
      "material": "装入脏衣篮",
      "sop": ""
    },
    "materialCandidates": [
      "装入脏衣篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000068",
    "sourceSheet": "已分配A",
    "rowNumber": 69,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭卧室门把手",
    "description": "把门把手上的污渍擦拭干净。",
    "taskGoal": "1) 门把手无可见污渍；2) 门把手附近无清洁布等额外物体；3) 门附近可通行区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000068",
      "title": "擦拭卧室门把手",
      "description": "把门把手上的污渍擦拭干净。",
      "material": "卧室门手",
      "sop": ""
    },
    "materialCandidates": [
      "卧室门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000069",
    "sourceSheet": "已分配A",
    "rowNumber": 70,
    "group": "material",
    "space": "卫生间",
    "taskName": "关上水龙头把手",
    "description": "把水龙头把手旋转到完全关闭。",
    "taskGoal": "1) 水龙头出水停止且无持续滴水；2) 把手处于关闭位置；3) 水槽周围无多余物体遮挡操作区域。",
    "normalized": {
      "taskId": "vn-import-000069",
      "title": "关上水龙头把手",
      "description": "把水龙头把手旋转到完全关闭。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头手"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000070",
    "sourceSheet": "已分配A",
    "rowNumber": 71,
    "group": "ready",
    "space": "卫生间",
    "taskName": "刮干台面水渍",
    "description": "把台面水渍刮干并清理掉水痕。",
    "taskGoal": "1) 台面无可见积水和水痕；2) 台面无刮水器残留；3) 台面可用区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000070",
      "title": "刮干台面水渍",
      "description": "把台面水渍刮干并清理掉水痕。",
      "material": "刮干台面水渍",
      "sop": ""
    },
    "materialCandidates": [
      "刮干台面水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000071",
    "sourceSheet": "已分配A",
    "rowNumber": 72,
    "group": "ready",
    "space": "卫生间",
    "taskName": "关上淋浴混水阀",
    "description": "把淋浴混水阀旋转到完全关闭。",
    "taskGoal": "1) 出水停止且无持续滴水；2) 阀门处于关闭位置；3) 淋浴区周围无遮挡影响阀门操作。",
    "normalized": {
      "taskId": "vn-import-000071",
      "title": "关上淋浴混水阀",
      "description": "把淋浴混水阀旋转到完全关闭。",
      "material": "淋浴混水阀",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴混水阀"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000072",
    "sourceSheet": "已分配A",
    "rowNumber": 73,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭马桶",
    "description": "把马桶外侧表面的污渍擦干净。",
    "taskGoal": "1) 马桶外侧无可见污渍；2) 马桶周围地面无清洁用品散落；3) 马桶附近可通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000072",
      "title": "擦拭马桶",
      "description": "把马桶外侧表面的污渍擦干净。",
      "material": "马桶",
      "sop": ""
    },
    "materialCandidates": [
      "马桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000073",
    "sourceSheet": "已分配A",
    "rowNumber": 74,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭毛巾架横杆",
    "description": "把毛巾架横杆上的水渍擦干。",
    "taskGoal": "1) 横杆无可见水渍；2) 横杆上无清洁布残留；3) 毛巾架周围地面无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000073",
      "title": "擦拭毛巾架横杆",
      "description": "把毛巾架横杆上的水渍擦干。",
      "material": "毛巾架横杆",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾架横杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000074",
    "sourceSheet": "已分配A",
    "rowNumber": 75,
    "group": "ready",
    "space": "卫生间",
    "taskName": "归位马桶刷",
    "description": "把马桶刷放回刷桶内并摆正刷桶位置。",
    "taskGoal": "1) 马桶刷置于刷桶内且刷桶竖直摆放; 2) 地面无刷具相关滴水或杂物残留",
    "normalized": {
      "taskId": "vn-import-000074",
      "title": "归位马桶刷",
      "description": "把马桶刷放回刷桶内并摆正刷桶位置。",
      "material": "归位马桶刷",
      "sop": ""
    },
    "materialCandidates": [
      "归位马桶刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000075",
    "sourceSheet": "已分配A",
    "rowNumber": 76,
    "group": "ready",
    "space": "卫生间",
    "taskName": "刮净窗台水渍",
    "description": "把窗台上的水渍刮干并擦掉水痕。",
    "taskGoal": "1) 窗台表面无可见积水和水痕；2) 窗台上无刮水器或抹布残留；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000075",
      "title": "刮净窗台水渍",
      "description": "把窗台上的水渍刮干并擦掉水痕。",
      "material": "刮净窗台水渍",
      "sop": ""
    },
    "materialCandidates": [
      "刮净窗台水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000076",
    "sourceSheet": "已分配A",
    "rowNumber": 77,
    "group": "ready",
    "space": "卫生间",
    "taskName": "擦拭百叶窗",
    "description": "把百叶窗叶片上的灰尘擦掉。",
    "taskGoal": "1) 叶片表面无可见灰尘；2) 窗边无清洁工具残留；3) 窗台可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000076",
      "title": "擦拭百叶窗",
      "description": "把百叶窗叶片上的灰尘擦掉。",
      "material": "百叶窗",
      "sop": ""
    },
    "materialCandidates": [
      "百叶窗"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000077",
    "sourceSheet": "已分配A",
    "rowNumber": 78,
    "group": "ready",
    "space": "卫生间",
    "taskName": "清理台面垃圾",
    "description": "把台面的垃圾收集后倒入垃圾桶。",
    "taskGoal": "1) 目标垃圾全部位于垃圾桶内；2) 台面无目标垃圾残留；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000077",
      "title": "清理台面垃圾",
      "description": "把台面的垃圾收集后倒入垃圾桶。",
      "material": "台面垃圾",
      "sop": ""
    },
    "materialCandidates": [
      "台面垃圾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000078",
    "sourceSheet": "已分配A",
    "rowNumber": 79,
    "group": "ready",
    "space": "卫生间",
    "taskName": "刮净水槽积水",
    "description": "把水槽边缘的积水刮干并擦掉水痕。",
    "taskGoal": "1) 水槽边缘无可见积水和水痕；2) 水槽边缘无刮水器或抹布残留；3) 台面主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000078",
      "title": "刮净水槽积水",
      "description": "把水槽边缘的积水刮干并擦掉水痕。",
      "material": "刮净水槽积水",
      "sop": ""
    },
    "materialCandidates": [
      "刮净水槽积水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000079",
    "sourceSheet": "已分配A",
    "rowNumber": 80,
    "group": "ready",
    "space": "卫生间",
    "taskName": "拖净卫生间地面",
    "description": "用拖把把卫生间地面局部污渍拖干净。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无明显积水；3) 通行区域无拖把或清洁用品占用。",
    "normalized": {
      "taskId": "vn-import-000079",
      "title": "拖净卫生间地面",
      "description": "用拖把把卫生间地面局部污渍拖干净。",
      "material": "卫生间地面",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间地面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000080",
    "sourceSheet": "已分配A",
    "rowNumber": 81,
    "group": "ready",
    "space": "卫生间",
    "taskName": "清理浴室杂物",
    "description": "把地面杂物拾起并投放到垃圾桶。",
    "taskGoal": "1) 杂物全部位于垃圾桶内；2) 地面无目标杂物残留；3) 垃圾桶周围地面无杂物散落。",
    "normalized": {
      "taskId": "vn-import-000080",
      "title": "清理浴室杂物",
      "description": "把地面杂物拾起并投放到垃圾桶。",
      "material": "浴室杂物",
      "sop": ""
    },
    "materialCandidates": [
      "浴室杂物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000081",
    "sourceSheet": "已分配A",
    "rowNumber": 82,
    "group": "ready",
    "space": "卫生间",
    "taskName": "打开马桶大冲水键",
    "description": "按下马桶的大冲水键完成冲水。",
    "taskGoal": "1) 冲水完成且水流停止；2) 冲水键回到正常位置；3) 马桶周围地面无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000081",
      "title": "打开马桶大冲水键",
      "description": "按下马桶的大冲水键完成冲水。",
      "material": "马桶大冲水键",
      "sop": ""
    },
    "materialCandidates": [
      "马桶大冲水键"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000082",
    "sourceSheet": "已分配A",
    "rowNumber": 83,
    "group": "ready",
    "space": "卫生间",
    "taskName": "整理吹风机线缆",
    "description": "把吹风机线缆绕到固定扣上并卡住。",
    "taskGoal": "1) 线缆被固定扣卡住且不散开；2) 线缆不下垂到通行区域；3) 台面或地面无线缆拖曳。",
    "normalized": {
      "taskId": "vn-import-000082",
      "title": "整理吹风机线缆",
      "description": "把吹风机线缆绕到固定扣上并卡住。",
      "material": "吹风机线缆",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机线缆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000083",
    "sourceSheet": "已分配A",
    "rowNumber": 84,
    "group": "ready",
    "space": "书房",
    "taskName": "合上眼镜盒",
    "description": "把眼镜放入眼镜盒并扣合闭合。",
    "taskGoal": "1) 眼镜位于眼镜盒内；2) 眼镜盒处于闭合状态且扣合到位；3) 台面无目标眼镜残留。",
    "normalized": {
      "taskId": "vn-import-000083",
      "title": "合上眼镜盒",
      "description": "把眼镜放入眼镜盒并扣合闭合。",
      "material": "眼镜盒",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000084",
    "sourceSheet": "已分配A",
    "rowNumber": 85,
    "group": "ready",
    "space": "书房",
    "taskName": "拖净地面污渍",
    "description": "用拖把把地面局部污渍拖干净。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无明显积水；3) 通行区域无拖把或清洁用品占用。",
    "normalized": {
      "taskId": "vn-import-000084",
      "title": "拖净地面污渍",
      "description": "用拖把把地面局部污渍拖干净。",
      "material": "地面污渍",
      "sop": ""
    },
    "materialCandidates": [
      "地面污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000085",
    "sourceSheet": "已分配A",
    "rowNumber": 86,
    "group": "ready",
    "space": "书房",
    "taskName": "收纳地面玩具",
    "description": "把地面玩具拾起并放入玩具箱中。",
    "taskGoal": "1) 目标玩具全部位于玩具箱内；2) 地面无目标玩具残留；3) 玩具箱周围地面无玩具散落。",
    "normalized": {
      "taskId": "vn-import-000085",
      "title": "收纳地面玩具",
      "description": "把地面玩具拾起并放入玩具箱中。",
      "material": "地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000086",
    "sourceSheet": "已分配A",
    "rowNumber": 87,
    "group": "material",
    "space": "书房",
    "taskName": "擦拭开关面板",
    "description": "把墙面大开关面板上的污渍擦掉。",
    "taskGoal": "1) 开关面板无可见污渍；2) 面板周围无清洁布残留；3) 面板前方通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000086",
      "title": "擦拭开关面板",
      "description": "把墙面大开关面板上的污渍擦掉。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "开关面板"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000087",
    "sourceSheet": "已分配A",
    "rowNumber": 88,
    "group": "ready",
    "space": "书房",
    "taskName": "折叠报纸",
    "description": "把展开的报纸折叠后放到桌角一侧。",
    "taskGoal": "1) 报纸折叠整齐并位于桌角一侧；2) 茶几主要可用区域无遮挡；3) 茶几台面无报纸碎片或散页残留。",
    "normalized": {
      "taskId": "vn-import-000087",
      "title": "折叠报纸",
      "description": "把展开的报纸折叠后放到桌角一侧。",
      "material": "报纸",
      "sop": ""
    },
    "materialCandidates": [
      "报纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000088",
    "sourceSheet": "已分配A",
    "rowNumber": 89,
    "group": "ready",
    "space": "书房",
    "taskName": "清扫地面碎屑",
    "description": "用扫把把地面碎屑扫入撮箕并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见碎屑；2) 碎屑位于垃圾桶内；3) 通行区域无扫把或撮箕占用。",
    "normalized": {
      "taskId": "vn-import-000088",
      "title": "清扫地面碎屑",
      "description": "用扫把把地面碎屑扫入撮箕并倒入垃圾桶。",
      "material": "清扫地面碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "清扫地面碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000089",
    "sourceSheet": "已分配A",
    "rowNumber": 90,
    "group": "ready",
    "space": "书房",
    "taskName": "拧紧护手霜盖",
    "description": "拧开护手霜盖检查后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000089",
      "title": "拧紧护手霜盖",
      "description": "拧开护手霜盖检查后再拧紧。",
      "material": "护手霜盖",
      "sop": ""
    },
    "materialCandidates": [
      "护手霜盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000090",
    "sourceSheet": "已分配A",
    "rowNumber": 91,
    "group": "ready",
    "space": "书房",
    "taskName": "收纳眼罩",
    "description": "把眼罩装入收纳袋并扣合闭合。",
    "taskGoal": "1) 眼罩位于收纳袋内；2) 收纳袋扣合闭合且不松脱；3) 床面无目标眼罩残留。",
    "normalized": {
      "taskId": "vn-import-000090",
      "title": "收纳眼罩",
      "description": "把眼罩装入收纳袋并扣合闭合。",
      "material": "眼罩",
      "sop": ""
    },
    "materialCandidates": [
      "眼罩"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000091",
    "sourceSheet": "已分配A",
    "rowNumber": 92,
    "group": "ready",
    "space": "书房",
    "taskName": "擦拭音箱",
    "description": "把音箱表面的灰尘擦掉。",
    "taskGoal": "1) 音箱表面无可见灰尘；2) 音箱保持放置稳定；3) 架子或柜面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000091",
      "title": "擦拭音箱",
      "description": "把音箱表面的灰尘擦掉。",
      "material": "音箱",
      "sop": ""
    },
    "materialCandidates": [
      "音箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000092",
    "sourceSheet": "已分配A",
    "rowNumber": 93,
    "group": "ready",
    "space": "客厅",
    "taskName": "清洁门口地垫",
    "description": "把门口地垫表面清理干净并放回门口对齐位置。",
    "taskGoal": "1) 地垫表面无可见灰尘或碎屑；2) 地垫位于门口且对齐摆放；3) 门口地面无散落杂物且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000092",
      "title": "清洁门口地垫",
      "description": "把门口地垫表面清理干净并放回门口对齐位置。",
      "material": "清洁门口地垫",
      "sop": ""
    },
    "materialCandidates": [
      "清洁门口地垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000093",
    "sourceSheet": "已分配A",
    "rowNumber": 94,
    "group": "ready",
    "space": "客厅",
    "taskName": "擦拭杯垫托盘",
    "description": "把杯垫托盘擦干净并把杯垫叠放回托盘。",
    "taskGoal": "1) 托盘表面无可见水渍；2) 所有杯垫叠放在托盘内且摆放整齐；3) 餐桌表面无散落杯垫与杂物且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000093",
      "title": "擦拭杯垫托盘",
      "description": "把杯垫托盘擦干净并把杯垫叠放回托盘。",
      "material": "杯垫托盘",
      "sop": ""
    },
    "materialCandidates": [
      "杯垫托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000094",
    "sourceSheet": "已分配A",
    "rowNumber": 95,
    "group": "ready",
    "space": "客厅",
    "taskName": "收纳玩具",
    "description": "把地面散落的玩具收集到收纳箱并盖上箱盖。",
    "taskGoal": "1) 所有玩具均位于收纳箱内且不外溢；2) 收纳箱盖完全闭合；3) 地面无散落玩具与杂物且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000094",
      "title": "收纳玩具",
      "description": "把地面散落的玩具收集到收纳箱并盖上箱盖。",
      "material": "玩具",
      "sop": ""
    },
    "materialCandidates": [
      "玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000095",
    "sourceSheet": "已分配A",
    "rowNumber": 96,
    "group": "ready",
    "space": "客厅",
    "taskName": "对齐摆放钥匙",
    "description": "把钥匙放入玄关托盘并把托盘对齐放到指定位置。",
    "taskGoal": "1) 所有钥匙均位于托盘内；2) 托盘位于指定位置且对齐摆放；3) 玄关台面无散落钥匙与杂物且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000095",
      "title": "对齐摆放钥匙",
      "description": "把钥匙放入玄关托盘并把托盘对齐放到指定位置。",
      "material": "钥匙",
      "sop": ""
    },
    "materialCandidates": [
      "钥匙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000096",
    "sourceSheet": "已分配A",
    "rowNumber": 97,
    "group": "ready",
    "space": "客厅",
    "taskName": "擦拭小家电托盘",
    "description": "把小家电托盘擦干净并把小家电放回托盘上。",
    "taskGoal": "1) 托盘表面无可见水渍或碎屑；2) 小家电位于托盘上且摆放对齐；3) 台面无散落杂物且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000096",
      "title": "擦拭小家电托盘",
      "description": "把小家电托盘擦干净并把小家电放回托盘上。",
      "material": "小家电托盘",
      "sop": ""
    },
    "materialCandidates": [
      "小家电托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000097",
    "sourceSheet": "已分配A",
    "rowNumber": 98,
    "group": "ready",
    "space": "客厅",
    "taskName": "对齐摆放收纳篮",
    "description": "把收纳篮对齐摆放到储物柜内并关上柜门。",
    "taskGoal": "1) 所有收纳篮均位于储物柜内且对齐摆放；2) 储物柜门完全关闭；3) 柜外地面与台面无散落收纳篮与杂物且无散落物；4) 柜内无与收纳篮无关的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000097",
      "title": "对齐摆放收纳篮",
      "description": "把收纳篮对齐摆放到储物柜内并关上柜门。",
      "material": "对齐摆放收纳",
      "sop": ""
    },
    "materialCandidates": [
      "对齐摆放收纳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000098",
    "sourceSheet": "已分配A",
    "rowNumber": 99,
    "group": "ready",
    "space": "客厅",
    "taskName": "收纳咖啡胶囊",
    "description": "把咖啡胶囊放入抽屉收纳盒并把抽屉关上。",
    "taskGoal": "1) 所有咖啡胶囊均位于收纳盒内且摆放整齐；2) 抽屉完全关闭；3) 台面无散落咖啡胶囊与相关杂物且无散落物；4) 周边柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000098",
      "title": "收纳咖啡胶囊",
      "description": "把咖啡胶囊放入抽屉收纳盒并把抽屉关上。",
      "material": "咖啡胶囊",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡胶囊"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000099",
    "sourceSheet": "已分配A",
    "rowNumber": 100,
    "group": "ready",
    "space": "客厅",
    "taskName": "收纳吹风机",
    "description": "把吹风机放入浴室柜并关上柜门。",
    "taskGoal": "1) 吹风机位于浴室柜内且摆放稳定；2) 浴室柜门完全关闭；3) 洗手台台面无散落吹风机与小物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000099",
      "title": "收纳吹风机",
      "description": "把吹风机放入浴室柜并关上柜门。",
      "material": "吹风机",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000100",
    "sourceSheet": "已分配A",
    "rowNumber": 101,
    "group": "ready",
    "space": "客厅",
    "taskName": "整理吹风机电源线",
    "description": "把吹风机电源线整理成圈放入收纳盒并盖上盒盖。",
    "taskGoal": "1) 电源线整理成圈且完全放入收纳盒内；2) 收纳盒盒盖完全闭合；3) 收纳盒位于固定位置且摆放对齐；4) 台面与地面无散落线缆与杂物且无散落物。",
    "normalized": {
      "taskId": "vn-import-000100",
      "title": "整理吹风机电源线",
      "description": "把吹风机电源线整理成圈放入收纳盒并盖上盒盖。",
      "material": "吹风机电源线",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机电源线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000101",
    "sourceSheet": "已分配A",
    "rowNumber": 102,
    "group": "ready",
    "space": "客厅",
    "taskName": "复位地毯",
    "description": "把地毯对齐摆放并把翘起的边角压平。",
    "taskGoal": "1) 地毯位于指定区域且对齐摆放；2) 地毯边角平整贴合地面且无明显翘起；3) 地毯周边地面无散落小物与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000101",
      "title": "复位地毯",
      "description": "把地毯对齐摆放并把翘起的边角压平。",
      "material": "复位地毯",
      "sop": ""
    },
    "materialCandidates": [
      "复位地毯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000102",
    "sourceSheet": "已分配A",
    "rowNumber": 103,
    "group": "ready",
    "space": "客厅",
    "taskName": "整理香水瓶盖",
    "description": "把香水瓶盖旋紧并把香水瓶放回指定位置。",
    "taskGoal": "1）香水瓶盖旋紧到位且无松动；2）香水瓶位于指定位置且直立稳定；3）台面无香水相关散落部件。",
    "normalized": {
      "taskId": "vn-import-000102",
      "title": "整理香水瓶盖",
      "description": "把香水瓶盖旋紧并把香水瓶放回指定位置。",
      "material": "香水瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "香水瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000103",
    "sourceSheet": "已分配A",
    "rowNumber": 104,
    "group": "material",
    "space": "客厅",
    "taskName": "整理充电线",
    "description": "把充电线整理缠绕并固定成整齐的线圈。",
    "taskGoal": "1）充电线缠绕成紧凑线圈且线头固定；2）线圈放置在指定区域；3）桌面无散乱线段影响使用区域。",
    "normalized": {
      "taskId": "vn-import-000103",
      "title": "整理充电线",
      "description": "把充电线整理缠绕并固定成整齐的线圈。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "充电线"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000104",
    "sourceSheet": "已分配A",
    "rowNumber": 105,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好杯垫",
    "description": "把杯垫对齐摆放在桌面指定位置。",
    "taskGoal": "1）所有杯垫位于指定位置且对齐摆放；2）桌面无杯垫以外的散落物影响摆放区域。",
    "normalized": {
      "taskId": "vn-import-000104",
      "title": "摆好杯垫",
      "description": "把杯垫对齐摆放在桌面指定位置。",
      "material": "摆好杯垫",
      "sop": ""
    },
    "materialCandidates": [
      "摆好杯垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000105",
    "sourceSheet": "已分配A",
    "rowNumber": 106,
    "group": "ready",
    "space": "客厅",
    "taskName": "整理玩具收纳盒",
    "description": "把玩具收纳盒摆放归位到墙边位置。",
    "taskGoal": "1）玩具收纳盒位于指定墙边位置且摆放稳定；2）玩具散落区域地面无玩具残留。",
    "normalized": {
      "taskId": "vn-import-000105",
      "title": "整理玩具收纳盒",
      "description": "把玩具收纳盒摆放归位到墙边位置。",
      "material": "玩具盒",
      "sop": ""
    },
    "materialCandidates": [
      "玩具盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000106",
    "sourceSheet": "已分配A",
    "rowNumber": 107,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好入口拖鞋",
    "description": "把入口处拖鞋对齐摆放成一排。",
    "taskGoal": "1）所有拖鞋对齐成排且朝向一致；2）入口地面除拖鞋外无其他散落物。",
    "normalized": {
      "taskId": "vn-import-000106",
      "title": "摆好入口拖鞋",
      "description": "把入口处拖鞋对齐摆放成一排。",
      "material": "摆好入口拖鞋",
      "sop": ""
    },
    "materialCandidates": [
      "摆好入口拖鞋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000107",
    "sourceSheet": "已分配A",
    "rowNumber": 108,
    "group": "ready",
    "space": "客厅",
    "taskName": "整理托盘",
    "description": "把托盘整理并归位到柜内指定位置。",
    "taskGoal": "1）托盘位于柜内指定位置且放置稳定；2）台面无托盘残留。",
    "normalized": {
      "taskId": "vn-import-000107",
      "title": "整理托盘",
      "description": "把托盘整理并归位到柜内指定位置。",
      "material": "托盘",
      "sop": ""
    },
    "materialCandidates": [
      "托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000108",
    "sourceSheet": "已分配A",
    "rowNumber": 109,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好水壶",
    "description": "把水壶对齐摆放到杯垫或托盘上。",
    "taskGoal": "1）水壶位于指定承接物上且直立稳定；2）台面无水壶以外的杂物占用指定区域。",
    "normalized": {
      "taskId": "vn-import-000108",
      "title": "摆好水壶",
      "description": "把水壶对齐摆放到杯垫或托盘上。",
      "material": "摆好水壶",
      "sop": ""
    },
    "materialCandidates": [
      "摆好水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000109",
    "sourceSheet": "已分配A",
    "rowNumber": 110,
    "group": "ready",
    "space": "客厅",
    "taskName": "装入棉签",
    "description": "把棉签拆包并装入棉签盒中。",
    "taskGoal": "1）棉签已装入棉签盒且取用顺畅；2）外包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000109",
      "title": "装入棉签",
      "description": "把棉签拆包并装入棉签盒中。",
      "material": "装入棉签",
      "sop": ""
    },
    "materialCandidates": [
      "装入棉签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000110",
    "sourceSheet": "已分配A",
    "rowNumber": 111,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好音箱",
    "description": "把音箱对齐摆放到电视柜指定位置。",
    "taskGoal": "1）音箱位于指定区域且对齐摆放；2）电视柜台面无音箱以外的散落物占用区域。",
    "normalized": {
      "taskId": "vn-import-000110",
      "title": "摆好音箱",
      "description": "把音箱对齐摆放到电视柜指定位置。",
      "material": "摆好音箱",
      "sop": ""
    },
    "materialCandidates": [
      "摆好音箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000111",
    "sourceSheet": "已分配A",
    "rowNumber": 112,
    "group": "ready",
    "space": "客厅",
    "taskName": "擦拭电视柜台面",
    "description": "把电视柜台面擦拭干净并清理可见灰尘。",
    "taskGoal": "1）电视柜台面无可见灰尘或污渍；2）电视柜指定区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000111",
      "title": "擦拭电视柜台面",
      "description": "把电视柜台面擦拭干净并清理可见灰尘。",
      "material": "电视柜台面",
      "sop": ""
    },
    "materialCandidates": [
      "电视柜台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000112",
    "sourceSheet": "已分配A",
    "rowNumber": 113,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好落地靠枕",
    "description": "把落地靠枕摆放归位到墙边。",
    "taskGoal": "1）靠枕位于墙边指定区域且竖放稳定；2）地面无靠枕残留影响通行。",
    "normalized": {
      "taskId": "vn-import-000112",
      "title": "摆好落地靠枕",
      "description": "把落地靠枕摆放归位到墙边。",
      "material": "摆好落地靠枕",
      "sop": ""
    },
    "materialCandidates": [
      "摆好落地靠枕"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000113",
    "sourceSheet": "已分配A",
    "rowNumber": 114,
    "group": "ready",
    "space": "客厅",
    "taskName": "放回积木盒",
    "description": "把积木盒归位放到置物架上。",
    "taskGoal": "1）积木盒位于置物架指定位置且不掉落；2）原散放区域无积木盒残留。",
    "normalized": {
      "taskId": "vn-import-000113",
      "title": "放回积木盒",
      "description": "把积木盒归位放到置物架上。",
      "material": "积木盒",
      "sop": ""
    },
    "materialCandidates": [
      "积木盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000114",
    "sourceSheet": "已分配A",
    "rowNumber": 115,
    "group": "ready",
    "space": "客厅",
    "taskName": "放回路由器",
    "description": "把路由器摆放归位到置物架指定位置。",
    "taskGoal": "1）路由器位于指定位置且摆放稳定；2）置物架周边无多余杂物占用区域。",
    "normalized": {
      "taskId": "vn-import-000114",
      "title": "放回路由器",
      "description": "把路由器摆放归位到置物架指定位置。",
      "material": "路由器",
      "sop": ""
    },
    "materialCandidates": [
      "路由器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000115",
    "sourceSheet": "已分配A",
    "rowNumber": 116,
    "group": "ready",
    "space": "客厅",
    "taskName": "摆好高脚杯",
    "description": "把高脚杯对齐摆放到柜内杯架上。",
    "taskGoal": "1）高脚杯位于杯架指定位置且直立稳定；2）台面无高脚杯残留。",
    "normalized": {
      "taskId": "vn-import-000115",
      "title": "摆好高脚杯",
      "description": "把高脚杯对齐摆放到柜内杯架上。",
      "material": "摆好高脚杯",
      "sop": ""
    },
    "materialCandidates": [
      "摆好高脚杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000116",
    "sourceSheet": "已分配A",
    "rowNumber": 117,
    "group": "ready",
    "space": "客厅",
    "taskName": "擦掉地面污渍",
    "description": "把地面局部污渍擦掉并不留清洁用品在地上。",
    "taskGoal": "1) 地面污渍区域无可见污渍；2) 地面无清洁布或纸巾残留；3) 可通行区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000116",
      "title": "擦掉地面污渍",
      "description": "把地面局部污渍擦掉并不留清洁用品在地上。",
      "material": "地面污渍",
      "sop": ""
    },
    "materialCandidates": [
      "地面污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000117",
    "sourceSheet": "已分配A",
    "rowNumber": 118,
    "group": "ready",
    "space": "客厅",
    "taskName": "扎紧束口袋",
    "description": "把束口袋的抽绳拉紧并打结固定。",
    "taskGoal": "1) 束口袋开口被拉紧并保持闭合；2) 袋内物品不外露；3) 袋外周围区域无散落物体。",
    "normalized": {
      "taskId": "vn-import-000117",
      "title": "扎紧束口袋",
      "description": "把束口袋的抽绳拉紧并打结固定。",
      "material": "扎紧束口袋",
      "sop": ""
    },
    "materialCandidates": [
      "扎紧束口袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000118",
    "sourceSheet": "已分配A",
    "rowNumber": 119,
    "group": "ready",
    "space": "客厅",
    "taskName": "插好手机充电源线",
    "description": "把充电线插入手机并接到插座上。",
    "taskGoal": "1) 充电线已插入手机接口；2) 充电线已连接到电源插座；3) 床头区域无多余线缆散落在可用台面上。",
    "normalized": {
      "taskId": "vn-import-000118",
      "title": "插好手机充电源线",
      "description": "把充电线插入手机并接到插座上。",
      "material": "插好手机充电源线",
      "sop": ""
    },
    "materialCandidates": [
      "插好手机充电源线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000119",
    "sourceSheet": "已分配A",
    "rowNumber": 120,
    "group": "ready",
    "space": "客厅",
    "taskName": "收纳充电线",
    "description": "把充电线绕成小圈并用理线夹固定。",
    "taskGoal": "1) 充电线被绕成小圈并被理线夹固定；2) 台面上无多余线缆散落；3) 理线夹未夹住非目标物体。",
    "normalized": {
      "taskId": "vn-import-000119",
      "title": "收纳充电线",
      "description": "把充电线绕成小圈并用理线夹固定。",
      "material": "充电线",
      "sop": ""
    },
    "materialCandidates": [
      "充电线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000120",
    "sourceSheet": "已分配A",
    "rowNumber": 121,
    "group": "material",
    "space": "客厅",
    "taskName": "擦拭电视柜",
    "description": "把电视柜表面的灰尘擦掉。",
    "taskGoal": "1) 电视柜可擦拭区域无可见灰尘；2) 装饰物或设备放置稳定且不遮挡可用区域；3) 电视柜表面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000120",
      "title": "擦拭电视柜",
      "description": "把电视柜表面的灰尘擦掉。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "电视柜"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000121",
    "sourceSheet": "已分配A",
    "rowNumber": 122,
    "group": "ready",
    "space": "客厅",
    "taskName": "捡起地面碎屑",
    "description": "把地面的较大碎屑拾起并投放到垃圾桶中。",
    "taskGoal": "1) 目标碎屑全部位于垃圾桶内；2) 地面无目标碎屑残留；3) 垃圾桶周围地面无碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000121",
      "title": "捡起地面碎屑",
      "description": "把地面的较大碎屑拾起并投放到垃圾桶中。",
      "material": "捡起地面碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "捡起地面碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000122",
    "sourceSheet": "已分配A",
    "rowNumber": 123,
    "group": "ready",
    "space": "客厅",
    "taskName": "拉上靠垫套拉链",
    "description": "把靠垫套的拉链拉合到完全闭合。",
    "taskGoal": "1) 拉链完全闭合且拉头到位；2) 内芯无外露；3) 沙发上无多余布料或内芯部件散落。",
    "normalized": {
      "taskId": "vn-import-000122",
      "title": "拉上靠垫套拉链",
      "description": "把靠垫套的拉链拉合到完全闭合。",
      "material": "拉上靠垫套拉链",
      "sop": ""
    },
    "materialCandidates": [
      "拉上靠垫套拉链"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000123",
    "sourceSheet": "已分配A",
    "rowNumber": 124,
    "group": "ready",
    "space": "客厅",
    "taskName": "收纳遥控器",
    "description": "把电池装入遥控器并盖回电池盖。",
    "taskGoal": "1) 电池正确装入电池仓且接触稳定；2) 电池盖完全闭合；3) 周围台面无散落电池或电池盖。",
    "normalized": {
      "taskId": "vn-import-000123",
      "title": "收纳遥控器",
      "description": "把电池装入遥控器并盖回电池盖。",
      "material": "遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000124",
    "sourceSheet": "已分配A",
    "rowNumber": 125,
    "group": "ready",
    "space": "客厅",
    "taskName": "关闭化妆品瓶盖",
    "description": "把化妆品瓶盖旋紧并关好。",
    "taskGoal": "1) 瓶盖旋紧且无松动；2) 瓶身保持直立稳定；3) 洗手台面无瓶盖或内容物残留。",
    "normalized": {
      "taskId": "vn-import-000124",
      "title": "关闭化妆品瓶盖",
      "description": "把化妆品瓶盖旋紧并关好。",
      "material": "化妆品瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "化妆品瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000125",
    "sourceSheet": "已分配A",
    "rowNumber": 126,
    "group": "ready",
    "space": "客厅",
    "taskName": "绑扎整理充电线",
    "description": "把充电线盘好并用魔术贴绑带固定后放到收纳位。",
    "taskGoal": "1) 充电线被盘绕且绑带固定; 2) 充电线放到指定收纳位; 3) 桌面无散落线材残留",
    "normalized": {
      "taskId": "vn-import-000125",
      "title": "绑扎整理充电线",
      "description": "把充电线盘好并用魔术贴绑带固定后放到收纳位。",
      "material": "绑扎充电线",
      "sop": ""
    },
    "materialCandidates": [
      "绑扎充电线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000126",
    "sourceSheet": "已分配A",
    "rowNumber": 127,
    "group": "ready",
    "space": "客厅",
    "taskName": "拉好枕套拉链",
    "description": "把枕套拉链拉合到完全闭合。",
    "taskGoal": "1) 拉链完全闭合且拉头到位；2) 枕芯无外露；3) 床面无枕套部件散落。",
    "normalized": {
      "taskId": "vn-import-000126",
      "title": "拉好枕套拉链",
      "description": "把枕套拉链拉合到完全闭合。",
      "material": "拉好枕套拉链",
      "sop": ""
    },
    "materialCandidates": [
      "拉好枕套拉链"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000127",
    "sourceSheet": "已分配A",
    "rowNumber": 128,
    "group": "ready",
    "space": "客厅",
    "taskName": "擦拭空调外壳",
    "description": "把空调出风口外壳的灰尘擦掉。",
    "taskGoal": "1) 出风口外壳无可见灰尘；2) 出风口前方无遮挡；3) 地面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000127",
      "title": "擦拭空调外壳",
      "description": "把空调出风口外壳的灰尘擦掉。",
      "material": "空调外壳",
      "sop": ""
    },
    "materialCandidates": [
      "空调外壳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000128",
    "sourceSheet": "已分配A",
    "rowNumber": 129,
    "group": "ready",
    "space": "客厅",
    "taskName": "系紧充电线束带",
    "description": "把充电线缆盘好并用束带系紧固定。",
    "taskGoal": "1) 线缆被束带固定且不散开；2) 线缆不侵占通行区域；3) 地面无线缆拖曳。",
    "normalized": {
      "taskId": "vn-import-000128",
      "title": "系紧充电线束带",
      "description": "把充电线缆盘好并用束带系紧固定。",
      "material": "系紧充电线束带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧充电线束带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000129",
    "sourceSheet": "已分配A",
    "rowNumber": 130,
    "group": "ready",
    "space": "客厅",
    "taskName": "扣好手柄电池盖",
    "description": "把游戏手柄电池盖扣合闭合。",
    "taskGoal": "1) 电池盖扣合到位且不松动；2) 电池仓不外露；3) 茶几或台面无电池盖散放。",
    "normalized": {
      "taskId": "vn-import-000129",
      "title": "扣好手柄电池盖",
      "description": "把游戏手柄电池盖扣合闭合。",
      "material": "手柄电池盖",
      "sop": ""
    },
    "materialCandidates": [
      "手柄电池盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000130",
    "sourceSheet": "已分配A",
    "rowNumber": 131,
    "group": "ready",
    "space": "厨房",
    "taskName": "收纳烹饪工具",
    "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
    "taskGoal": "1) 所有烹饪工具均放入抽屉收纳格内且不伸出抽屉外；2) 抽屉完全关闭；3) 台面无散落烹饪工具且无多余物体残留并无散落物；4) 周边柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000130",
      "title": "收纳烹饪工具",
      "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
      "material": "烹饪工具",
      "sop": ""
    },
    "materialCandidates": [
      "烹饪工具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000131",
    "sourceSheet": "已分配A",
    "rowNumber": 132,
    "group": "ready",
    "space": "厨房",
    "taskName": "立放锅盖",
    "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
    "taskGoal": "1) 所有锅盖竖直放入锅盖收纳架内且稳定不倒；2) 橱柜门完全关闭；3) 台面无散落锅盖且无多余物体残留并无散落物；4) 其他可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000131",
      "title": "立放锅盖",
      "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
      "material": "立放锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "立放锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000132",
    "sourceSheet": "已分配A",
    "rowNumber": 133,
    "group": "ready",
    "space": "厨房",
    "taskName": "插放切菜板",
    "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
    "taskGoal": "1) 所有切菜板均插入切菜板架的槽位且竖直分隔；2) 切菜板架位于台面预留收纳区域且摆放对齐；3) 台面无散落切菜板及相关物体且无多余物体残留并无散落物；4) 周边柜门抽屉及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000132",
      "title": "插放切菜板",
      "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
      "material": "插放切菜板",
      "sop": ""
    },
    "materialCandidates": [
      "插放切菜板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000133",
    "sourceSheet": "已分配A",
    "rowNumber": 134,
    "group": "ready",
    "space": "厨房",
    "taskName": "对齐摆放调味罐",
    "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
    "taskGoal": "1) 所有调味罐均位于调味收纳架上且摆放对齐；2) 台面无散落调味罐或相关物体且无散落物；3) 调味收纳架上不包含除调味罐以外的其他物体；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000133",
      "title": "对齐摆放调味罐",
      "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000134",
    "sourceSheet": "已分配A",
    "rowNumber": 135,
    "group": "ready",
    "space": "厨房",
    "taskName": "叠放食品密封盒",
    "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
    "taskGoal": "1) 所有食品密封盒与对应盒盖均叠放在橱柜内且不外露；2) 橱柜门完全关闭；3) 台面无散落密封盒或盒盖且无散落物；4) 橱柜内不包含除密封盒以外的其他无关物体。",
    "normalized": {
      "taskId": "vn-import-000134",
      "title": "叠放食品密封盒",
      "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
      "material": "叠放食品密封盒",
      "sop": ""
    },
    "materialCandidates": [
      "叠放食品密封盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000135",
    "sourceSheet": "已分配A",
    "rowNumber": 136,
    "group": "ready",
    "space": "厨房",
    "taskName": "更换垃圾袋",
    "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
    "taskGoal": "1) 垃圾桶内已更换为新的垃圾袋且袋口包覆桶沿；2) 旧垃圾袋不在垃圾桶内且不留在可使用区域；3) 垃圾桶盖完全关闭；4) 周边地面与台面无散落物。",
    "normalized": {
      "taskId": "vn-import-000135",
      "title": "更换垃圾袋",
      "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
      "material": "垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000136",
    "sourceSheet": "已分配A",
    "rowNumber": 137,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理盘子",
    "description": "把盘子堆叠整齐放在指定台面区域。",
    "taskGoal": "1) 盘子在预留区域内堆叠整齐且不倾斜；2) 台面无散落盘子与零散餐具且无散落物；3) 预留区域外无盘子残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000136",
      "title": "整理盘子",
      "description": "把盘子堆叠整齐放在指定台面区域。",
      "material": "盘子",
      "sop": ""
    },
    "materialCandidates": [
      "盘子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000137",
    "sourceSheet": "已分配A",
    "rowNumber": 138,
    "group": "material",
    "space": "厨房",
    "taskName": "对齐摆放杯子",
    "description": "把杯子倒扣放到沥水架上并对齐摆放。",
    "taskGoal": "1) 所有杯子均倒扣位于沥水架杯位且摆放对齐；2) 台面无散落杯子与清洁工具且无散落物；3) 沥水架上不包含除杯子以外的无关物体；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000137",
      "title": "对齐摆放杯子",
      "description": "把杯子倒扣放到沥水架上并对齐摆放。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "杯子"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000138",
    "sourceSheet": "已分配A",
    "rowNumber": 139,
    "group": "ready",
    "space": "厨房",
    "taskName": "对齐摆放调料瓶",
    "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
    "taskGoal": "1) 所有调料瓶均位于托盘内且摆放整齐；2) 托盘位于指定位置且对齐摆放；3) 台面无散落调料瓶且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000138",
      "title": "对齐摆放调料瓶",
      "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
      "material": "调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000139",
    "sourceSheet": "已分配A",
    "rowNumber": 140,
    "group": "ready",
    "space": "厨房",
    "taskName": "叠放锅具",
    "description": "把锅具堆叠放入橱柜并关上柜门。",
    "taskGoal": "1) 所有锅具均在橱柜内堆叠整齐且不外露；2) 橱柜门完全关闭；3) 台面无散落锅具且无散落物；4) 橱柜内无与锅具无关的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000139",
      "title": "叠放锅具",
      "description": "把锅具堆叠放入橱柜并关上柜门。",
      "material": "叠放锅具",
      "sop": ""
    },
    "materialCandidates": [
      "叠放锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000140",
    "sourceSheet": "已分配A",
    "rowNumber": 141,
    "group": "ready",
    "space": "厨房",
    "taskName": "补充冷水壶",
    "description": "把水倒入冷水壶并把壶盖合上。",
    "taskGoal": "1) 冷水壶内有新增的水且未溢出；2) 冷水壶壶盖完全闭合；3) 装水水壶位于指定放置区且摆放稳定；4) 台面无散落杯具与杂物且无散落物并且周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000140",
      "title": "补充冷水壶",
      "description": "把水倒入冷水壶并把壶盖合上。",
      "material": "补充冷水壶",
      "sop": ""
    },
    "materialCandidates": [
      "补充冷水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000141",
    "sourceSheet": "已分配A",
    "rowNumber": 142,
    "group": "ready",
    "space": "厨房",
    "taskName": "收纳电热水壶",
    "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
    "taskGoal": "1) 电热水壶位于底座上且摆放对齐；2) 电源线位于线缆收纳槽内且不横跨台面；3) 台面无散落线缆与杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000141",
      "title": "收纳电热水壶",
      "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000142",
    "sourceSheet": "已分配A",
    "rowNumber": 143,
    "group": "ready",
    "space": "厨房",
    "taskName": "对齐摆放油醋瓶",
    "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
    "taskGoal": "1) 所有油醋瓶均位于托盘内且直立放置；2) 托盘位于台面角落预留位置且对齐摆放；3) 台面无散落油醋瓶与相关杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000142",
      "title": "对齐摆放油醋瓶",
      "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
      "material": "油醋瓶",
      "sop": ""
    },
    "materialCandidates": [
      "油醋瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000143",
    "sourceSheet": "已分配A",
    "rowNumber": 144,
    "group": "ready",
    "space": "厨房",
    "taskName": "对齐摆放硅胶铲",
    "description": "把硅胶铲放到灶台托架上并对齐摆放。",
    "taskGoal": "1) 硅胶铲位于托架上且摆放对齐；2) 托架位于灶台旁固定位置且摆放平整；3) 灶台周边台面无散落厨具与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000143",
      "title": "对齐摆放硅胶铲",
      "description": "把硅胶铲放到灶台托架上并对齐摆放。",
      "material": "硅胶铲",
      "sop": ""
    },
    "materialCandidates": [
      "硅胶铲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000144",
    "sourceSheet": "已分配A",
    "rowNumber": 145,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理调味罐",
    "description": "把调味罐摆放归位到调味托盘里。",
    "taskGoal": "1）所有调味罐位于托盘内部且摆放稳定；2）台面无调味罐残留。",
    "normalized": {
      "taskId": "vn-import-000144",
      "title": "整理调味罐",
      "description": "把调味罐摆放归位到调味托盘里。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000145",
    "sourceSheet": "已分配A",
    "rowNumber": 146,
    "group": "ready",
    "space": "厨房",
    "taskName": "擦拭灶台台面",
    "description": "把灶台台面擦拭干净并清理可见油渍。",
    "taskGoal": "1）灶台台面无可见油渍或碎屑；2）灶台周边仅保留指定摆放物且其余杂物已移除。",
    "normalized": {
      "taskId": "vn-import-000145",
      "title": "擦拭灶台台面",
      "description": "把灶台台面擦拭干净并清理可见油渍。",
      "material": "灶台台面",
      "sop": ""
    },
    "materialCandidates": [
      "灶台台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000146",
    "sourceSheet": "已分配A",
    "rowNumber": 147,
    "group": "ready",
    "space": "厨房",
    "taskName": "摆好锅盖",
    "description": "把锅盖对齐摆放到锅盖架上。",
    "taskGoal": "1）所有锅盖位于锅盖架指定位置且对齐摆放；2）台面无锅盖残留。",
    "normalized": {
      "taskId": "vn-import-000146",
      "title": "摆好锅盖",
      "description": "把锅盖对齐摆放到锅盖架上。",
      "material": "摆好锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "摆好锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000147",
    "sourceSheet": "已分配A",
    "rowNumber": 148,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理平底锅",
    "description": "把平底锅归位放到指定收纳位置。",
    "taskGoal": "1）平底锅位于指定收纳位置且放置稳定；2）台面无平底锅残留占用区域。",
    "normalized": {
      "taskId": "vn-import-000147",
      "title": "整理平底锅",
      "description": "把平底锅归位放到指定收纳位置。",
      "material": "平底锅",
      "sop": ""
    },
    "materialCandidates": [
      "平底锅"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000148",
    "sourceSheet": "已分配A",
    "rowNumber": 149,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理清洁刷",
    "description": "把清洁刷收纳放回清洁用品收纳筒。",
    "taskGoal": "1）清洁刷位于收纳筒内且摆放稳定；2）水槽周边台面无清洁刷残留。",
    "normalized": {
      "taskId": "vn-import-000148",
      "title": "整理清洁刷",
      "description": "把清洁刷收纳放回清洁用品收纳筒。",
      "material": "清洁刷",
      "sop": ""
    },
    "materialCandidates": [
      "清洁刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000149",
    "sourceSheet": "已分配A",
    "rowNumber": 150,
    "group": "ready",
    "space": "厨房",
    "taskName": "摆好调料瓶",
    "description": "把调料瓶对齐摆放到调料托盘里。",
    "taskGoal": "1）调料瓶位于托盘内且对齐摆放不倾倒；2）台面无调料瓶残留。",
    "normalized": {
      "taskId": "vn-import-000149",
      "title": "摆好调料瓶",
      "description": "把调料瓶对齐摆放到调料托盘里。",
      "material": "摆好调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "摆好调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000150",
    "sourceSheet": "已分配A",
    "rowNumber": 151,
    "group": "ready",
    "space": "厨房",
    "taskName": "拧紧调味瓶盖",
    "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
    "taskGoal": "1）所有调味瓶盖旋紧到位且无松动；2）调味瓶位于指定收纳区且直立稳定；3）台面无调味瓶残留。",
    "normalized": {
      "taskId": "vn-import-000150",
      "title": "拧紧调味瓶盖",
      "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
      "material": "调味瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000151",
    "sourceSheet": "已分配A",
    "rowNumber": 152,
    "group": "ready",
    "space": "厨房",
    "taskName": "挂好围裙系带",
    "description": "把围裙系带整理并挂放到指定挂钩上。",
    "taskGoal": "1）围裙系带整理不缠绕且围裙挂在指定挂钩；2）台面无围裙残留。",
    "normalized": {
      "taskId": "vn-import-000151",
      "title": "挂好围裙系带",
      "description": "把围裙系带整理并挂放到指定挂钩上。",
      "material": "挂好围裙系带",
      "sop": ""
    },
    "materialCandidates": [
      "挂好围裙系带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000152",
    "sourceSheet": "已分配A",
    "rowNumber": 153,
    "group": "ready",
    "space": "厨房",
    "taskName": "装上打蛋器头",
    "description": "把打蛋器头装到手柄上并卡扣到位。",
    "taskGoal": "1）打蛋器头与手柄连接到位且不松动；2）打蛋器放回指定收纳位置；3）台面无散落部件。",
    "normalized": {
      "taskId": "vn-import-000152",
      "title": "装上打蛋器头",
      "description": "把打蛋器头装到手柄上并卡扣到位。",
      "material": "打蛋器头",
      "sop": ""
    },
    "materialCandidates": [
      "打蛋器头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000153",
    "sourceSheet": "已分配A",
    "rowNumber": 154,
    "group": "ready",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜门关闭并复位到完全闭合状态。",
    "taskGoal": "1）柜门完全闭合且门缝不可见；2）柜门前区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000153",
      "title": "关上餐边柜门",
      "description": "把餐边柜门关闭并复位到完全闭合状态。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000154",
    "sourceSheet": "已分配A",
    "rowNumber": 155,
    "group": "material",
    "space": "厨房",
    "taskName": "放回电热水壶底座",
    "description": "把电热水壶底座归位摆放到台面角落。",
    "taskGoal": "1）底座位于指定区域且放置稳定；2）台面无底座以外的散落物占用区域。",
    "normalized": {
      "taskId": "vn-import-000154",
      "title": "放回电热水壶底座",
      "description": "把电热水壶底座归位摆放到台面角落。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶底座"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000155",
    "sourceSheet": "已分配A",
    "rowNumber": 156,
    "group": "ready",
    "space": "厨房",
    "taskName": "放回刀座",
    "description": "把刀座摆放归位到台面指定位置。",
    "taskGoal": "1）刀座位于指定位置且直立稳定；2）刀座周边台面无多余杂物。",
    "normalized": {
      "taskId": "vn-import-000155",
      "title": "放回刀座",
      "description": "把刀座摆放归位到台面指定位置。",
      "material": "刀座",
      "sop": ""
    },
    "materialCandidates": [
      "刀座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000156",
    "sourceSheet": "已分配A",
    "rowNumber": 157,
    "group": "ready",
    "space": "厨房",
    "taskName": "拧紧玻璃罐密封盖",
    "description": "把玻璃罐盖旋紧并放回储物区。",
    "taskGoal": "1）盖子旋紧到位且无松动；2）玻璃罐位于指定储物区且直立稳定；3）台面无玻璃罐残留。",
    "normalized": {
      "taskId": "vn-import-000156",
      "title": "拧紧玻璃罐密封盖",
      "description": "把玻璃罐盖旋紧并放回储物区。",
      "material": "玻璃罐密封盖",
      "sop": ""
    },
    "materialCandidates": [
      "玻璃罐密封盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000157",
    "sourceSheet": "已分配A",
    "rowNumber": 158,
    "group": "ready",
    "space": "厨房",
    "taskName": "装入烘焙纸卷",
    "description": "把烘焙纸拆封并装入烘焙纸盒。",
    "taskGoal": "1）烘焙纸卷装入到位且可顺畅抽取；2）外包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000157",
      "title": "装入烘焙纸卷",
      "description": "把烘焙纸拆封并装入烘焙纸盒。",
      "material": "装入烘焙纸卷",
      "sop": ""
    },
    "materialCandidates": [
      "装入烘焙纸卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000158",
    "sourceSheet": "已分配A",
    "rowNumber": 159,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜的柜门推到完全闭合。",
    "taskGoal": "1) 柜门完全闭合且缝隙一致；2) 柜门把手处无遮挡；3) 柜前通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000158",
      "title": "关上餐边柜门",
      "description": "把餐边柜的柜门推到完全闭合。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000159",
    "sourceSheet": "已分配A",
    "rowNumber": 160,
    "group": "ready",
    "space": "厨房",
    "taskName": "倒入调味料",
    "description": "把调味小袋拆封后倒入调味罐中。",
    "taskGoal": "1) 调味内容物已倒入调味罐且无明显外溢；2) 空包装不留在桌面或地面；3) 桌面无调味粉末残留。",
    "normalized": {
      "taskId": "vn-import-000159",
      "title": "倒入调味料",
      "description": "把调味小袋拆封后倒入调味罐中。",
      "material": "调味料",
      "sop": ""
    },
    "materialCandidates": [
      "调味料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000160",
    "sourceSheet": "已分配A",
    "rowNumber": 161,
    "group": "ready",
    "space": "厨房",
    "taskName": "拧紧调味瓶",
    "description": "旋开调味瓶盖并加入调味料后再拧紧。",
    "taskGoal": "1) 调味料被加入瓶内且无明显外溢；2) 瓶盖最终拧紧；3) 台面无调味料残留。",
    "normalized": {
      "taskId": "vn-import-000160",
      "title": "拧紧调味瓶",
      "description": "旋开调味瓶盖并加入调味料后再拧紧。",
      "material": "调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000161",
    "sourceSheet": "已分配A",
    "rowNumber": 162,
    "group": "ready",
    "space": "厨房",
    "taskName": "撒盐",
    "description": "把盐捻取后撒入锅中并不洒落到台面。",
    "taskGoal": "1) 盐被加入锅内；2) 台面无可见盐粒散落；3) 盐罐或盐碗保持直立稳定。",
    "normalized": {
      "taskId": "vn-import-000161",
      "title": "撒盐",
      "description": "把盐捻取后撒入锅中并不洒落到台面。",
      "material": "撒盐",
      "sop": ""
    },
    "materialCandidates": [
      "撒盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000162",
    "sourceSheet": "已分配A",
    "rowNumber": 163,
    "group": "ready",
    "space": "厨房",
    "taskName": "开合餐厅窗户",
    "description": "把餐厅窗户打开后再关到完全闭合。",
    "taskGoal": "1) 窗户完成一次打开与关闭且最终完全闭合；2) 窗锁处于闭合位置；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000162",
      "title": "开合餐厅窗户",
      "description": "把餐厅窗户打开后再关到完全闭合。",
      "material": "开合餐厅窗户",
      "sop": ""
    },
    "materialCandidates": [
      "开合餐厅窗户"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000163",
    "sourceSheet": "已分配A",
    "rowNumber": 164,
    "group": "ready",
    "space": "厨房",
    "taskName": "收纳干净餐具",
    "description": "把干净的餐具收纳放入橱柜。",
    "taskGoal": "1) 所有目标餐具位于橱柜指定层架上且摆放稳定; 2) 台面与沥水区无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000163",
      "title": "收纳干净餐具",
      "description": "把干净的餐具收纳放入橱柜。",
      "material": "干净餐具",
      "sop": ""
    },
    "materialCandidates": [
      "干净餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000164",
    "sourceSheet": "已分配A",
    "rowNumber": 165,
    "group": "ready",
    "space": "厨房",
    "taskName": "收纳摆放餐具",
    "description": "把散放的餐具收纳放入餐具筒。",
    "taskGoal": "1) 所有目标餐具位于餐具筒内且按同一方向插放; 2) 台面上无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000164",
      "title": "收纳摆放餐具",
      "description": "把散放的餐具收纳放入餐具筒。",
      "material": "餐具",
      "sop": ""
    },
    "materialCandidates": [
      "餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000165",
    "sourceSheet": "已分配A",
    "rowNumber": 166,
    "group": "ready",
    "space": "厨房",
    "taskName": "旋开果酱瓶盖",
    "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
    "taskGoal": "1) 果酱瓶盖重新旋紧且瓶身放回收纳位; 2) 台面上无散落瓶盖或黏附残留",
    "normalized": {
      "taskId": "vn-import-000165",
      "title": "旋开果酱瓶盖",
      "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
      "material": "果酱瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "果酱瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000166",
    "sourceSheet": "已分配A",
    "rowNumber": 167,
    "group": "ready",
    "space": "厨房",
    "taskName": "收纳锅具",
    "description": "把锅具放回锅架或下柜指定位置。",
    "taskGoal": "1) 所有目标锅具放在锅架或下柜指定区域且摆放稳定; 2) 台面操作区域无锅具残留",
    "normalized": {
      "taskId": "vn-import-000166",
      "title": "收纳锅具",
      "description": "把锅具放回锅架或下柜指定位置。",
      "material": "锅具",
      "sop": ""
    },
    "materialCandidates": [
      "锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000167",
    "sourceSheet": "已分配A",
    "rowNumber": 168,
    "group": "ready",
    "space": "厨房",
    "taskName": "归位摆放调味瓶",
    "description": "把调味瓶归位摆放到餐边柜上。",
    "taskGoal": "1) 所有调味瓶位于指定调味区且摆放稳定; 2) 台面无散落调味瓶残留",
    "normalized": {
      "taskId": "vn-import-000167",
      "title": "归位摆放调味瓶",
      "description": "把调味瓶归位摆放到餐边柜上。",
      "material": "归位调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "归位调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000168",
    "sourceSheet": "已分配A",
    "rowNumber": 169,
    "group": "ready",
    "space": "厨房",
    "taskName": "绑带收纳围裙",
    "description": "把围裙系好折整并挂到挂钩上。",
    "taskGoal": "1) 围裙绑带整理不打结且围裙挂在挂钩上; 2) 地面或台面无散落围裙残留",
    "normalized": {
      "taskId": "vn-import-000168",
      "title": "绑带收纳围裙",
      "description": "把围裙系好折整并挂到挂钩上。",
      "material": "绑带围裙",
      "sop": ""
    },
    "materialCandidates": [
      "绑带围裙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000169",
    "sourceSheet": "已分配A",
    "rowNumber": 170,
    "group": "ready",
    "space": "厨房",
    "taskName": "开启电热水壶",
    "description": "按下电热水壶的大开关使其开启。",
    "taskGoal": "1) 水壶处于开启状态且指示为开启；2) 开关处于开启位置；3) 台面无多余物体遮挡水壶周围可用区域。",
    "normalized": {
      "taskId": "vn-import-000169",
      "title": "开启电热水壶",
      "description": "按下电热水壶的大开关使其开启。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000170",
    "sourceSheet": "已分配A",
    "rowNumber": 171,
    "group": "ready",
    "space": "厨房",
    "taskName": "贴调味罐标签",
    "description": "把标签背纸剥离后贴到调味罐上。",
    "taskGoal": "1) 标签贴平整贴合且不翘边；2) 背纸被移除且不留在桌面或地面；3) 调味罐外表无多余贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000170",
      "title": "贴调味罐标签",
      "description": "把标签背纸剥离后贴到调味罐上。",
      "material": "贴调味罐标签",
      "sop": ""
    },
    "materialCandidates": [
      "贴调味罐标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000171",
    "sourceSheet": "已分配A",
    "rowNumber": 172,
    "group": "material",
    "space": "厨房",
    "taskName": "关闭炉灶旋钮",
    "description": "旋转炉灶的大旋钮到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 炉灶处于关闭状态；3) 炉灶周围操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000171",
      "title": "关闭炉灶旋钮",
      "description": "旋转炉灶的大旋钮到关闭位置。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶旋钮"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000172",
    "sourceSheet": "已分配A",
    "rowNumber": 173,
    "group": "ready",
    "space": "厨房",
    "taskName": "开启抽油烟机",
    "description": "按下抽油烟机的大开关使其开启。",
    "taskGoal": "1) 抽油烟机处于开启状态且指示为开启；2) 开关处于开启位置；3) 抽油烟机下方区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000172",
      "title": "开启抽油烟机",
      "description": "按下抽油烟机的大开关使其开启。",
      "material": "抽油烟机",
      "sop": ""
    },
    "materialCandidates": [
      "抽油烟机"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000173",
    "sourceSheet": "已分配A",
    "rowNumber": 174,
    "group": "ready",
    "space": "厨房",
    "taskName": "打开厨房水龙头",
    "description": "旋转水龙头把手开启出水。",
    "taskGoal": "1) 水龙头出水正常且把手处于开启位置；2) 水槽周围台面无多余物体遮挡；3) 水槽内无非目标物体残留。",
    "normalized": {
      "taskId": "vn-import-000173",
      "title": "打开厨房水龙头",
      "description": "旋转水龙头把手开启出水。",
      "material": "厨房水龙头",
      "sop": ""
    },
    "materialCandidates": [
      "厨房水龙头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000174",
    "sourceSheet": "已分配A",
    "rowNumber": 175,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理炉灶周边碎屑",
    "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
    "taskGoal": "1) 炉灶周边无可见碎屑；2) 碎屑位于垃圾桶内；3) 灶台操作区域无遮挡且无清洁工具残留。",
    "normalized": {
      "taskId": "vn-import-000174",
      "title": "整理炉灶周边碎屑",
      "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
      "material": "炉灶周边碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶周边碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000175",
    "sourceSheet": "已分配A",
    "rowNumber": 176,
    "group": "ready",
    "space": "厨房",
    "taskName": "整理保鲜膜卷",
    "description": "把保鲜膜卷装入分配盒并盖合。",
    "taskGoal": "1) 保鲜膜卷位于分配盒内且安装到位；2) 分配盒盖处于闭合状态；3) 台面无分配盒部件或包装残留。",
    "normalized": {
      "taskId": "vn-import-000175",
      "title": "整理保鲜膜卷",
      "description": "把保鲜膜卷装入分配盒并盖合。",
      "material": "保鲜膜卷",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜膜卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000176",
    "sourceSheet": "已分配A",
    "rowNumber": 177,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦拭餐椅坐垫托盘",
    "description": "把餐椅坐垫托盘擦干净并把坐垫叠放回托盘。",
    "taskGoal": "1) 托盘表面无可见灰尘；2) 坐垫叠放在托盘内且摆放整齐；3) 地面与椅面无散落坐垫且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000176",
      "title": "擦拭餐椅坐垫托盘",
      "description": "把餐椅坐垫托盘擦干净并把坐垫叠放回托盘。",
      "material": "餐椅坐垫托盘",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐垫托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000177",
    "sourceSheet": "已分配A",
    "rowNumber": 178,
    "group": "ready",
    "space": "餐厅",
    "taskName": "叠放餐垫",
    "description": "把餐垫叠放到抽屉内并关上抽屉。",
    "taskGoal": "1) 所有餐垫均叠放在抽屉内且摆放整齐；2) 抽屉完全关闭；3) 餐桌表面无散落餐垫与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000177",
      "title": "叠放餐垫",
      "description": "把餐垫叠放到抽屉内并关上抽屉。",
      "material": "叠放餐垫",
      "sop": ""
    },
    "materialCandidates": [
      "叠放餐垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000178",
    "sourceSheet": "已分配A",
    "rowNumber": 179,
    "group": "ready",
    "space": "餐厅",
    "taskName": "整理地毯边缘",
    "description": "把地毯边缘拉直并对齐到地面边界。",
    "taskGoal": "1）地毯边缘对齐且表面平整无明显褶皱；2）地毯上无阻挡物压住边缘。",
    "normalized": {
      "taskId": "vn-import-000178",
      "title": "整理地毯边缘",
      "description": "把地毯边缘拉直并对齐到地面边界。",
      "material": "地毯边缘",
      "sop": ""
    },
    "materialCandidates": [
      "地毯边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000179",
    "sourceSheet": "已分配A",
    "rowNumber": 180,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦拭餐椅坐面",
    "description": "把餐椅坐面擦拭干净并清理可见碎屑。",
    "taskGoal": "1）餐椅坐面无可见碎屑或污渍；2）餐桌周边地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000179",
      "title": "擦拭餐椅坐面",
      "description": "把餐椅坐面擦拭干净并清理可见碎屑。",
      "material": "餐椅坐面",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000180",
    "sourceSheet": "已分配A",
    "rowNumber": 181,
    "group": "ready",
    "space": "餐厅",
    "taskName": "拧紧饭盒内盖",
    "description": "把饭盒内盖旋紧并把饭盒合盖到位。",
    "taskGoal": "1）内盖旋紧到位且无松动；2）外盖合上到位；3）台面无饭盒部件散落残留。",
    "normalized": {
      "taskId": "vn-import-000180",
      "title": "拧紧饭盒内盖",
      "description": "把饭盒内盖旋紧并把饭盒合盖到位。",
      "material": "饭盒内盖",
      "sop": ""
    },
    "materialCandidates": [
      "饭盒内盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000181",
    "sourceSheet": "已分配A",
    "rowNumber": 182,
    "group": "ready",
    "space": "餐厅",
    "taskName": "套上垃圾袋",
    "description": "把新垃圾袋拆封后套入垃圾桶内。",
    "taskGoal": "1) 新垃圾袋已套入垃圾桶并包覆桶口；2) 垃圾袋边缘不下滑且桶口无遮挡；3) 垃圾桶周围地面无包装残留。",
    "normalized": {
      "taskId": "vn-import-000181",
      "title": "套上垃圾袋",
      "description": "把新垃圾袋拆封后套入垃圾桶内。",
      "material": "套上垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "套上垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000182",
    "sourceSheet": "已分配A",
    "rowNumber": 183,
    "group": "ready",
    "space": "餐厅",
    "taskName": "套好垃圾袋",
    "description": "把垃圾袋套入垃圾桶并固定在桶口。",
    "taskGoal": "1) 垃圾袋已套入垃圾桶并包覆桶口；2) 垃圾袋边缘固定不下滑；3) 垃圾桶周围地面无包装残留。",
    "normalized": {
      "taskId": "vn-import-000182",
      "title": "套好垃圾袋",
      "description": "把垃圾袋套入垃圾桶并固定在桶口。",
      "material": "套好垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "套好垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000183",
    "sourceSheet": "已分配A",
    "rowNumber": 184,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦掉餐椅坐垫污渍",
    "description": "把餐椅坐垫上的局部污渍擦掉。",
    "taskGoal": "1) 坐垫污渍区域无可见污渍；2) 坐垫上无清洁布残留；3) 餐椅周围地面无清洁用品散落。",
    "normalized": {
      "taskId": "vn-import-000183",
      "title": "擦掉餐椅坐垫污渍",
      "description": "把餐椅坐垫上的局部污渍擦掉。",
      "material": "餐椅坐垫污渍",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐垫污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000184",
    "sourceSheet": "已分配A",
    "rowNumber": 185,
    "group": "ready",
    "space": "餐厅",
    "taskName": "倒入饮用水",
    "description": "把饮用水倒入水壶中并不外溢。",
    "taskGoal": "1) 水壶内液位升高且水壶保持直立；2) 台面无可见水滴残留；3) 水壶周围无多余物体遮挡可用区域。",
    "normalized": {
      "taskId": "vn-import-000184",
      "title": "倒入饮用水",
      "description": "把饮用水倒入水壶中并不外溢。",
      "material": "饮用水",
      "sop": ""
    },
    "materialCandidates": [
      "饮用水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000185",
    "sourceSheet": "已分配A",
    "rowNumber": 186,
    "group": "ready",
    "space": "餐厅",
    "taskName": "晾干餐垫",
    "description": "把餐垫取下并挂起或平铺晾干。",
    "taskGoal": "1) 餐垫位于晾晒位置且不折叠成团；2) 桌面无餐垫残留且桌面可用区域清空；3) 地面无水滴或餐垫拖地。",
    "normalized": {
      "taskId": "vn-import-000185",
      "title": "晾干餐垫",
      "description": "把餐垫取下并挂起或平铺晾干。",
      "material": "晾干餐垫",
      "sop": ""
    },
    "materialCandidates": [
      "晾干餐垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000186",
    "sourceSheet": "已分配A",
    "rowNumber": 187,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦拭餐具架",
    "description": "把餐具架表面的水渍擦干。",
    "taskGoal": "1) 餐具架表面无可见水渍；2) 餐具架上餐具放置稳定；3) 餐具架周围台面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000186",
      "title": "擦拭餐具架",
      "description": "把餐具架表面的水渍擦干。",
      "material": "餐具架",
      "sop": ""
    },
    "materialCandidates": [
      "餐具架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000187",
    "sourceSheet": "已分配A",
    "rowNumber": 188,
    "group": "ready",
    "space": "餐厅",
    "taskName": "拧紧玻璃罐盖",
    "description": "拧开玻璃罐盖后再拧回并关紧。",
    "taskGoal": "1) 罐盖完成一次打开与关闭且最终拧紧；2) 罐体保持直立稳定；3) 桌面无罐盖或内容物残留。",
    "normalized": {
      "taskId": "vn-import-000187",
      "title": "拧紧玻璃罐盖",
      "description": "拧开玻璃罐盖后再拧回并关紧。",
      "material": "玻璃罐盖",
      "sop": ""
    },
    "materialCandidates": [
      "玻璃罐盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000188",
    "sourceSheet": "已分配A",
    "rowNumber": 189,
    "group": "material",
    "space": "餐厅",
    "taskName": "扣好保鲜盒",
    "description": "把保鲜盒盖扣合并确保四周闭合。",
    "taskGoal": "1) 保鲜盒盖四周扣合且无缝隙；2) 盒体外侧无食物残留；3) 桌面无保鲜盒盖以外的多余部件。",
    "normalized": {
      "taskId": "vn-import-000188",
      "title": "扣好保鲜盒",
      "description": "把保鲜盒盖扣合并确保四周闭合。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000189",
    "sourceSheet": "已分配A",
    "rowNumber": 190,
    "group": "ready",
    "space": "餐厅",
    "taskName": "扣好食品盒盖",
    "description": "把食品盒盖扣合并确保闭合。",
    "taskGoal": "1) 盒盖扣合且无缝隙；2) 盒体外侧无食材残留；3) 台面无盒盖以外的多余部件。",
    "normalized": {
      "taskId": "vn-import-000189",
      "title": "扣好食品盒盖",
      "description": "把食品盒盖扣合并确保闭合。",
      "material": "食品盒盖",
      "sop": ""
    },
    "materialCandidates": [
      "食品盒盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000190",
    "sourceSheet": "已分配A",
    "rowNumber": 191,
    "group": "ready",
    "space": "餐厅",
    "taskName": "倒空垃圾桶",
    "description": "把垃圾桶内垃圾倒入垃圾袋中并清空桶内。",
    "taskGoal": "1) 垃圾桶内无垃圾残留；2) 垃圾被装入垃圾袋中；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000190",
      "title": "倒空垃圾桶",
      "description": "把垃圾桶内垃圾倒入垃圾袋中并清空桶内。",
      "material": "垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000191",
    "sourceSheet": "已分配A",
    "rowNumber": 192,
    "group": "ready",
    "space": "餐厅",
    "taskName": "棉签到盒",
    "description": "把棉签拆封后装入棉签盒中。",
    "taskGoal": "1) 棉签被装入棉签盒且盒盖可关闭；2) 空包装不留在台面或地面；3) 洗手台面无棉签散落。",
    "normalized": {
      "taskId": "vn-import-000191",
      "title": "棉签到盒",
      "description": "把棉签拆封后装入棉签盒中。",
      "material": "棉签",
      "sop": ""
    },
    "materialCandidates": [
      "棉签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000192",
    "sourceSheet": "已分配A",
    "rowNumber": 193,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦拭餐边柜面",
    "description": "把餐边柜台面的灰尘和水渍擦掉。",
    "taskGoal": "1) 台面无可见灰尘和水渍；2) 台面物品放置稳定且不遮挡可用区域；3) 台面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000192",
      "title": "擦拭餐边柜面",
      "description": "把餐边柜台面的灰尘和水渍擦掉。",
      "material": "餐边柜面",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000193",
    "sourceSheet": "已分配A",
    "rowNumber": 194,
    "group": "ready",
    "space": "餐厅",
    "taskName": "分开一次性手套",
    "description": "把连在一起的一次性手套分离开并放到取用区。",
    "taskGoal": "1) 手套已分离且放在取用区；2) 取用区无包装残留；3) 台面无手套散落。",
    "normalized": {
      "taskId": "vn-import-000193",
      "title": "分开一次性手套",
      "description": "把连在一起的一次性手套分离开并放到取用区。",
      "material": "分开一次性手套",
      "sop": ""
    },
    "materialCandidates": [
      "分开一次性手套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000194",
    "sourceSheet": "已分配A",
    "rowNumber": 195,
    "group": "ready",
    "space": "餐厅",
    "taskName": "摆放归位杯垫",
    "description": "把杯垫叠放整齐并放入杯垫收纳位。",
    "taskGoal": "1) 杯垫整齐叠放在收纳位内; 2) 茶几台面无散落杯垫残留",
    "normalized": {
      "taskId": "vn-import-000194",
      "title": "摆放归位杯垫",
      "description": "把杯垫叠放整齐并放入杯垫收纳位。",
      "material": "归位杯垫",
      "sop": ""
    },
    "materialCandidates": [
      "归位杯垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000195",
    "sourceSheet": "已分配A",
    "rowNumber": 196,
    "group": "ready",
    "space": "餐厅",
    "taskName": "压平地毯边缘",
    "description": "把卷起或移位的地毯边缘拉平并对齐。",
    "taskGoal": "1) 地毯边缘平整且与地面边线对齐; 2) 地毯周围通道无卷边阻挡",
    "normalized": {
      "taskId": "vn-import-000195",
      "title": "压平地毯边缘",
      "description": "把卷起或移位的地毯边缘拉平并对齐。",
      "material": "压平地毯边缘",
      "sop": ""
    },
    "materialCandidates": [
      "压平地毯边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000196",
    "sourceSheet": "已分配A",
    "rowNumber": 197,
    "group": "ready",
    "space": "餐厅",
    "taskName": "归位放置水壶",
    "description": "把水壶放回底座或指定台面位置。",
    "taskGoal": "1) 水壶位于底座或指定位置且放置稳定; 2) 台面无散落水壶相关物体残留",
    "normalized": {
      "taskId": "vn-import-000196",
      "title": "归位放置水壶",
      "description": "把水壶放回底座或指定台面位置。",
      "material": "归位放置水壶",
      "sop": ""
    },
    "materialCandidates": [
      "归位放置水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000197",
    "sourceSheet": "已分配A",
    "rowNumber": 198,
    "group": "ready",
    "space": "餐厅",
    "taskName": "系紧固定鞋带",
    "description": "把鞋带系紧并打结固定。",
    "taskGoal": "1) 鞋带系紧且结固定不松开；2) 鞋放置在同一处且不占用通行区域；3) 地面无散落鞋带拖曳。",
    "normalized": {
      "taskId": "vn-import-000197",
      "title": "系紧固定鞋带",
      "description": "把鞋带系紧并打结固定。",
      "material": "系紧固定鞋带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧固定鞋带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000198",
    "sourceSheet": "已分配A",
    "rowNumber": 199,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦净桌下污渍",
    "description": "把餐桌下的局部污渍擦掉。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无清洁布残留；3) 地面无明显积水残留。",
    "normalized": {
      "taskId": "vn-import-000198",
      "title": "擦净桌下污渍",
      "description": "把餐桌下的局部污渍擦掉。",
      "material": "擦净桌下污渍",
      "sop": ""
    },
    "materialCandidates": [
      "擦净桌下污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000199",
    "sourceSheet": "已分配A",
    "rowNumber": 200,
    "group": "ready",
    "space": "餐厅",
    "taskName": "擦拭柜门把手",
    "description": "把餐边柜把手上的污渍擦干净。",
    "taskGoal": "1) 把手无可见污渍；2) 把手周围无清洁布残留；3) 柜前通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000199",
      "title": "擦拭柜门把手",
      "description": "把餐边柜把手上的污渍擦干净。",
      "material": "柜门手",
      "sop": ""
    },
    "materialCandidates": [
      "柜门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000200",
    "sourceSheet": "已分配A",
    "rowNumber": 201,
    "group": "ready",
    "space": "餐厅",
    "taskName": "倒入糖罐",
    "description": "把糖包拆封后倒入糖罐中。",
    "taskGoal": "1) 糖进入糖罐且无明显外溢；2) 糖罐盖最终关闭；3) 空包装不留在桌面或地面。",
    "normalized": {
      "taskId": "vn-import-000200",
      "title": "倒入糖罐",
      "description": "把糖包拆封后倒入糖罐中。",
      "material": "糖罐",
      "sop": ""
    },
    "materialCandidates": [
      "糖罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000201",
    "sourceSheet": "已分配A",
    "rowNumber": 202,
    "group": "ready",
    "space": "餐厅",
    "taskName": "关上餐边柜柜门",
    "description": "把餐边柜柜门推到完全闭合。",
    "taskGoal": "1) 柜门完全闭合且无明显缝隙；2) 柜门不突出到通行区域；3) 柜门前方无遮挡。",
    "normalized": {
      "taskId": "vn-import-000201",
      "title": "关上餐边柜柜门",
      "description": "把餐边柜柜门推到完全闭合。",
      "material": "餐边柜柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000202",
    "sourceSheet": "已分配A",
    "rowNumber": 203,
    "group": "ready",
    "space": "餐厅",
    "taskName": "扣好便当盒卡扣",
    "description": "把便当盒卡扣扣合并闭合盒盖。",
    "taskGoal": "1) 盒盖闭合且卡扣全部扣合到位；2) 盒盖无明显缝隙且内容物不外露；3) 台面无便当盒卡扣部件散落。",
    "normalized": {
      "taskId": "vn-import-000202",
      "title": "扣好便当盒卡扣",
      "description": "把便当盒卡扣扣合并闭合盒盖。",
      "material": "便当盒卡扣",
      "sop": ""
    },
    "materialCandidates": [
      "便当盒卡扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000203",
    "sourceSheet": "已分配A",
    "rowNumber": 204,
    "group": "ready",
    "space": "餐厅",
    "taskName": "整理酱料",
    "description": "把挤压瓶里的酱料挤到盘中。",
    "taskGoal": "1) 酱料位于盘中且无明显外溢；2) 挤压瓶保持直立稳定；3) 台面无酱料滴落残留。",
    "normalized": {
      "taskId": "vn-import-000203",
      "title": "整理酱料",
      "description": "把挤压瓶里的酱料挤到盘中。",
      "material": "酱料",
      "sop": ""
    },
    "materialCandidates": [
      "酱料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000204",
    "sourceSheet": "已分配A",
    "rowNumber": 205,
    "group": "ready",
    "space": "餐厅",
    "taskName": "倒空废水杯",
    "description": "把废水杯里的水倒入下水口并把杯子放稳。",
    "taskGoal": "1) 杯内无废水残留；2) 废水被倒入下水口且无明显外溢；3) 洗手台面无积水残留且杯子直立稳定。",
    "normalized": {
      "taskId": "vn-import-000204",
      "title": "倒空废水杯",
      "description": "把废水杯里的水倒入下水口并把杯子放稳。",
      "material": "废水杯",
      "sop": ""
    },
    "materialCandidates": [
      "废水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000205",
    "sourceSheet": "已分配A",
    "rowNumber": 206,
    "group": "material",
    "space": "已分配",
    "taskName": "整理浴盐",
    "description": "把浴盐拆封后倒入浴缸中。",
    "taskGoal": "1) 浴盐已倒入浴缸且无明显外溢到地面；2) 空包装不留在地面；3) 浴缸周围地面无浴盐颗粒残留。",
    "normalized": {
      "taskId": "vn-import-000205",
      "title": "整理浴盐",
      "description": "把浴盐拆封后倒入浴缸中。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "浴盐"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000206",
    "sourceSheet": "已分配A",
    "rowNumber": 207,
    "group": "ready",
    "space": "已分配",
    "taskName": "系紧浴帘绑带",
    "description": "把浴帘绑带系紧并固定在挂钩上。",
    "taskGoal": "1) 绑带系紧并固定在挂钩上；2) 绑带不垂落到地面通行区域；3) 浴帘边缘不遮挡通行区域。",
    "normalized": {
      "taskId": "vn-import-000206",
      "title": "系紧浴帘绑带",
      "description": "把浴帘绑带系紧并固定在挂钩上。",
      "material": "系紧浴帘绑带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧浴帘绑带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000207",
    "sourceSheet": "已分配A",
    "rowNumber": 208,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧指甲油瓶盖",
    "description": "旋开指甲油瓶盖检查后再旋紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000207",
      "title": "拧紧指甲油瓶盖",
      "description": "旋开指甲油瓶盖检查后再旋紧。",
      "material": "指甲油瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "指甲油瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000208",
    "sourceSheet": "已分配A",
    "rowNumber": 209,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭镜面水渍",
    "description": "把镜面上的水渍和指印擦掉。",
    "taskGoal": "1) 镜面无可见水渍与指印；2) 洗手台面无清洁布残留；3) 镜面前方可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000208",
      "title": "擦拭镜面水渍",
      "description": "把镜面上的水渍和指印擦掉。",
      "material": "镜面水渍",
      "sop": ""
    },
    "materialCandidates": [
      "镜面水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000209",
    "sourceSheet": "已分配A",
    "rowNumber": 210,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理浴室角落毛发",
    "description": "把浴室角落的毛发扫起并倒入垃圾桶。",
    "taskGoal": "1) 角落地面无可见毛发；2) 毛发位于垃圾桶内；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000209",
      "title": "整理浴室角落毛发",
      "description": "把浴室角落的毛发扫起并倒入垃圾桶。",
      "material": "浴室角落毛发",
      "sop": ""
    },
    "materialCandidates": [
      "浴室角落毛发"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000210",
    "sourceSheet": "已分配A",
    "rowNumber": 211,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开排风扇",
    "description": "按下排风扇的大开关完成一次开合。",
    "taskGoal": "1) 排风扇完成一次开启与关闭且最终处于关闭状态；2) 开关回到关闭状态；3) 开关区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000210",
      "title": "打开排风扇",
      "description": "按下排风扇的大开关完成一次开合。",
      "material": "排风扇",
      "sop": ""
    },
    "materialCandidates": [
      "排风扇"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000211",
    "sourceSheet": "已分配A",
    "rowNumber": 212,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理毛巾架滑杆",
    "description": "把毛巾架滑杆推拉到指定位置。",
    "taskGoal": "1) 滑杆到达目标位置标记；2) 滑杆不回弹且保持固定；3) 毛巾架周围无遮挡影响操作。",
    "normalized": {
      "taskId": "vn-import-000211",
      "title": "整理毛巾架滑杆",
      "description": "把毛巾架滑杆推拉到指定位置。",
      "material": "毛巾架滑杆",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾架滑杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000212",
    "sourceSheet": "已分配A",
    "rowNumber": 213,
    "group": "ready",
    "space": "已分配",
    "taskName": "更换牙刷刷头",
    "description": "把马桶刷旧刷头取下并装上新刷头。",
    "taskGoal": "1) 新刷头安装到位且不松动；2) 旧刷头不留在地面或台面；3) 马桶刷放置稳定且不倒伏。",
    "normalized": {
      "taskId": "vn-import-000212",
      "title": "更换牙刷刷头",
      "description": "把马桶刷旧刷头取下并装上新刷头。",
      "material": "牙刷刷头",
      "sop": ""
    },
    "materialCandidates": [
      "牙刷刷头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000213",
    "sourceSheet": "已分配A",
    "rowNumber": 214,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭厨房水槽边缘",
    "description": "把水槽边缘的水渍和污垢擦掉。",
    "taskGoal": "1) 水槽边缘无可见水渍与污垢；2) 台面无清洁布残留；3) 水槽周边主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000213",
      "title": "擦拭厨房水槽边缘",
      "description": "把水槽边缘的水渍和污垢擦掉。",
      "material": "厨房水槽边缘",
      "sop": ""
    },
    "materialCandidates": [
      "厨房水槽边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000214",
    "sourceSheet": "已分配A",
    "rowNumber": 215,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理谷物",
    "description": "把谷物从包装倒入密封罐中。",
    "taskGoal": "1) 谷物位于密封罐内且无明显外溢；2) 密封罐最终闭合且不漏开；3) 台面无谷物散落残留。",
    "normalized": {
      "taskId": "vn-import-000214",
      "title": "整理谷物",
      "description": "把谷物从包装倒入密封罐中。",
      "material": "谷物",
      "sop": ""
    },
    "materialCandidates": [
      "谷物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000215",
    "sourceSheet": "已分配A",
    "rowNumber": 216,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭油烟机外壳",
    "description": "把油烟机外壳的油渍和指印擦掉。",
    "taskGoal": "1) 外壳无可见油渍和指印；2) 灶台周围无清洁布残留；3) 油烟机下方操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000215",
      "title": "擦拭油烟机外壳",
      "description": "把油烟机外壳的油渍和指印擦掉。",
      "material": "油烟机外壳",
      "sop": ""
    },
    "materialCandidates": [
      "油烟机外壳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000216",
    "sourceSheet": "已分配A",
    "rowNumber": 217,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开垃圾处理器",
    "description": "按下垃圾处理器的大开关使其开启。",
    "taskGoal": "1) 垃圾处理器处于开启状态且指示为开启；2) 开关处于开启状态；3) 开关区域无遮挡且周围无多余物体。",
    "normalized": {
      "taskId": "vn-import-000216",
      "title": "打开垃圾处理器",
      "description": "按下垃圾处理器的大开关使其开启。",
      "material": "垃圾处理器",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾处理器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000217",
    "sourceSheet": "已分配A",
    "rowNumber": 218,
    "group": "ready",
    "space": "已分配",
    "taskName": "关掉燃气灶",
    "description": "旋转燃气灶的大旋钮到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 灶台处于关闭状态且无工作指示；3) 灶台操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000217",
      "title": "关掉燃气灶",
      "description": "旋转燃气灶的大旋钮到关闭位置。",
      "material": "关掉燃气灶",
      "sop": ""
    },
    "materialCandidates": [
      "关掉燃气灶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000218",
    "sourceSheet": "已分配A",
    "rowNumber": 219,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理菜叶",
    "description": "把台面上的菜叶碎屑收集并倒入厨余桶。",
    "taskGoal": "1) 台面无可见菜叶碎屑；2) 菜叶碎屑位于厨余桶内；3) 台面主要可用区域无遮挡且无碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000218",
      "title": "整理菜叶",
      "description": "把台面上的菜叶碎屑收集并倒入厨余桶。",
      "material": "菜叶",
      "sop": ""
    },
    "materialCandidates": [
      "菜叶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000219",
    "sourceSheet": "已分配A",
    "rowNumber": 220,
    "group": "ready",
    "space": "已分配",
    "taskName": "吸尘地毯局部碎屑",
    "description": "用吸尘器把地毯局部的碎屑吸走。",
    "taskGoal": "1) 地毯局部无可见碎屑；2) 地毯表面无吸尘器残留；3) 通行区域无电源线占用。",
    "normalized": {
      "taskId": "vn-import-000219",
      "title": "吸尘地毯局部碎屑",
      "description": "用吸尘器把地毯局部的碎屑吸走。",
      "material": "吸尘地毯局部碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "吸尘地毯局部碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000220",
    "sourceSheet": "已分配A",
    "rowNumber": 221,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦掉餐椅手印",
    "description": "把餐椅靠背上的手印擦掉。",
    "taskGoal": "1) 靠背无可见手印；2) 椅子周围无清洁布残留；3) 地面无水渍或污渍残留。",
    "normalized": {
      "taskId": "vn-import-000220",
      "title": "擦掉餐椅手印",
      "description": "把餐椅靠背上的手印擦掉。",
      "material": "餐椅手印",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅手印"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000221",
    "sourceSheet": "已分配A",
    "rowNumber": 222,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理果汁",
    "description": "把果汁从瓶中倒入水壶中。",
    "taskGoal": "1) 果汁位于水壶内且无明显外溢；2) 水壶与果汁瓶保持直立稳定；3) 桌面无果汁滴落残留。",
    "normalized": {
      "taskId": "vn-import-000221",
      "title": "整理果汁",
      "description": "把果汁从瓶中倒入水壶中。",
      "material": "果汁",
      "sop": ""
    },
    "materialCandidates": [
      "果汁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000222",
    "sourceSheet": "已分配A",
    "rowNumber": 223,
    "group": "material",
    "space": "已分配",
    "taskName": "擦拭床头插座面板",
    "description": "把插座面板上的灰尘和指印擦掉。",
    "taskGoal": "1) 面板无可见灰尘与指印；2) 面板周围无清洁布残留；3) 插座区域无遮挡且可正常使用。",
    "normalized": {
      "taskId": "vn-import-000222",
      "title": "擦拭床头插座面板",
      "description": "把插座面板上的灰尘和指印擦掉。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "床头插座面板"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000223",
    "sourceSheet": "已分配A",
    "rowNumber": 224,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳湿巾",
    "description": "把湿巾拆封后装入随身盒并盖合。",
    "taskGoal": "1) 湿巾位于随身盒内；2) 随身盒处于闭合状态；3) 空包装不留在桌面或地面。",
    "normalized": {
      "taskId": "vn-import-000223",
      "title": "收纳湿巾",
      "description": "把湿巾拆封后装入随身盒并盖合。",
      "material": "湿巾",
      "sop": ""
    },
    "materialCandidates": [
      "湿巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000224",
    "sourceSheet": "已分配A",
    "rowNumber": 225,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧饮水瓶旋盖",
    "description": "拧开饮水瓶旋盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 桌面无瓶盖散放或部件残留。",
    "normalized": {
      "taskId": "vn-import-000224",
      "title": "拧紧饮水瓶旋盖",
      "description": "拧开饮水瓶旋盖后再拧紧。",
      "material": "饮水瓶旋盖",
      "sop": ""
    },
    "materialCandidates": [
      "饮水瓶旋盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000225",
    "sourceSheet": "已分配A",
    "rowNumber": 226,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理糖包",
    "description": "把糖包撕开后倒入杯中。",
    "taskGoal": "1) 糖位于杯内且无明显外溢；2) 空包装不留在桌面或地面；3) 桌面无糖颗粒残留。",
    "normalized": {
      "taskId": "vn-import-000225",
      "title": "整理糖包",
      "description": "把糖包撕开后倒入杯中。",
      "material": "糖包",
      "sop": ""
    },
    "materialCandidates": [
      "糖包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000226",
    "sourceSheet": "已分配A",
    "rowNumber": 227,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "关上水龙头把手",
    "description": "检查水龙头并把把手复位到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 水龙头无出水；3) 水槽周围台面无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000226",
      "title": "关上水龙头把手",
      "description": "检查水龙头并把把手复位到关闭位置。",
      "material": "水龙头手",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000227",
    "sourceSheet": "已分配A",
    "rowNumber": 228,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理卫生间杂物",
    "description": "把地漏周围的杂物清理掉并保持地漏通畅。",
    "taskGoal": "1) 地漏周围无可见杂物与毛发；2) 地漏开口无遮挡；3) 地面无杂物残留且通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000227",
      "title": "整理卫生间杂物",
      "description": "把地漏周围的杂物清理掉并保持地漏通畅。",
      "material": "卫生间杂物",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间杂物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000228",
    "sourceSheet": "已分配A",
    "rowNumber": 229,
    "group": "ready",
    "space": "已分配",
    "taskName": "吸尘踢脚线边",
    "description": "用吸尘器把踢脚线边缘的灰尘和碎屑吸走。",
    "taskGoal": "1) 踢脚线边缘无可见灰尘与碎屑；2) 地面无吸尘器或电源线占用通行区域；3) 边缘区域无碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000228",
      "title": "吸尘踢脚线边",
      "description": "用吸尘器把踢脚线边缘的灰尘和碎屑吸走。",
      "material": "吸尘踢脚线边",
      "sop": ""
    },
    "materialCandidates": [
      "吸尘踢脚线边"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000229",
    "sourceSheet": "已分配A",
    "rowNumber": 230,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理咖啡渣盒",
    "description": "把咖啡渣盒里的残渣倒入垃圾桶。",
    "taskGoal": "1) 渣盒内无可见残渣；2) 残渣位于垃圾桶内；3) 台面无咖啡渣散落残留。",
    "normalized": {
      "taskId": "vn-import-000229",
      "title": "整理咖啡渣盒",
      "description": "把咖啡渣盒里的残渣倒入垃圾桶。",
      "material": "咖啡渣盒",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡渣盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000230",
    "sourceSheet": "已分配A",
    "rowNumber": 231,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理电视线束",
    "description": "把电视柜后方线束整理到理线夹里并固定住。",
    "taskGoal": "1) 线束位于理线夹内且不脱出；2) 线束不下垂到通行区域；3) 地面无线束拖曳。",
    "normalized": {
      "taskId": "vn-import-000230",
      "title": "整理电视线束",
      "description": "把电视柜后方线束整理到理线夹里并固定住。",
      "material": "电视线束",
      "sop": ""
    },
    "materialCandidates": [
      "电视线束"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000231",
    "sourceSheet": "已分配A",
    "rowNumber": 232,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上抽屉锅铲",
    "description": "把抽屉拉开取出锅铲后放回并关上抽屉。",
    "taskGoal": "1) 锅铲位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 台面与地面无锅铲残留。",
    "normalized": {
      "taskId": "vn-import-000231",
      "title": "关上抽屉锅铲",
      "description": "把抽屉拉开取出锅铲后放回并关上抽屉。",
      "material": "抽屉锅铲",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉锅铲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000232",
    "sourceSheet": "已分配A",
    "rowNumber": 233,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上橱柜储物盒",
    "description": "把储物盒放入橱柜后把柜门关上。",
    "taskGoal": "1) 储物盒位于橱柜内且放置稳定；2) 橱柜门完全闭合且无明显缝隙；3) 台面主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000232",
      "title": "关上橱柜储物盒",
      "description": "把储物盒放入橱柜后把柜门关上。",
      "material": "橱柜储物盒",
      "sop": ""
    },
    "materialCandidates": [
      "橱柜储物盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000233",
    "sourceSheet": "已分配A",
    "rowNumber": 234,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上淋浴阀门把手",
    "description": "检查淋浴阀门并把把手复位到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 花洒无出水；3) 淋浴区操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000233",
      "title": "关上淋浴阀门把手",
      "description": "检查淋浴阀门并把把手复位到关闭位置。",
      "material": "淋浴阀门手",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴阀门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000234",
    "sourceSheet": "已分配A",
    "rowNumber": 235,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理切配食材",
    "description": "把切好的食材分装进保鲜盒并盖合。",
    "taskGoal": "1) 食材位于保鲜盒内且无明显散落；2) 保鲜盒盖完全闭合且不翘起；3) 台面无食材碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000234",
      "title": "整理切配食材",
      "description": "把切好的食材分装进保鲜盒并盖合。",
      "material": "切配食材",
      "sop": ""
    },
    "materialCandidates": [
      "切配食材"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000235",
    "sourceSheet": "已分配A",
    "rowNumber": 236,
    "group": "ready",
    "space": "已分配",
    "taskName": "更换垃圾桶垃圾袋",
    "description": "把旧垃圾袋取出并换上新垃圾袋后系紧袋口。",
    "taskGoal": "1) 新垃圾袋套在垃圾桶上且边缘不滑落；2) 旧垃圾袋不留在地面通行区域；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000235",
      "title": "更换垃圾桶垃圾袋",
      "description": "把旧垃圾袋取出并换上新垃圾袋后系紧袋口。",
      "material": "垃圾桶垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾桶垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000236",
    "sourceSheet": "已分配A",
    "rowNumber": 237,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理卷纸",
    "description": "把新卷纸装到纸巾架上并固定到位。",
    "taskGoal": "1) 新卷纸位于纸巾架上且可顺畅转动；2) 纸巾架固定到位且不松脱；3) 地面无包装残留。",
    "normalized": {
      "taskId": "vn-import-000236",
      "title": "整理卷纸",
      "description": "把新卷纸装到纸巾架上并固定到位。",
      "material": "卷纸",
      "sop": ""
    },
    "materialCandidates": [
      "卷纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000237",
    "sourceSheet": "已分配A",
    "rowNumber": 238,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理新海绵",
    "description": "把新海绵拆封后放到清洁架上。",
    "taskGoal": "1) 海绵位于清洁架上且放置稳定；2) 空包装不留在台面或地面；3) 水槽周边台面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000237",
      "title": "整理新海绵",
      "description": "把新海绵拆封后放到清洁架上。",
      "material": "新海绵",
      "sop": ""
    },
    "materialCandidates": [
      "新海绵"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000238",
    "sourceSheet": "已分配A",
    "rowNumber": 239,
    "group": "ready",
    "space": "已分配",
    "taskName": "贴门缝防水条",
    "description": "把防水胶条背纸剥离后贴到浴室门缝处。",
    "taskGoal": "1) 胶条贴合平整且不翘边；2) 背纸被移除且不留在地面或台面；3) 门可正常开合且胶条不脱落。",
    "normalized": {
      "taskId": "vn-import-000238",
      "title": "贴门缝防水条",
      "description": "把防水胶条背纸剥离后贴到浴室门缝处。",
      "material": "贴门缝防水条",
      "sop": ""
    },
    "materialCandidates": [
      "贴门缝防水条"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000239",
    "sourceSheet": "已分配A",
    "rowNumber": 240,
    "group": "material",
    "space": "已分配",
    "taskName": "拉好羽绒袋拉链",
    "description": "把羽绒服收纳袋拉链拉合到完全闭合。",
    "taskGoal": "1) 拉链完全闭合且拉头到位；2) 袋口无明显缝隙且衣物不外露；3) 床面无收纳袋部件散落。",
    "normalized": {
      "taskId": "vn-import-000239",
      "title": "拉好羽绒袋拉链",
      "description": "把羽绒服收纳袋拉链拉合到完全闭合。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "拉好羽绒袋拉链"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000240",
    "sourceSheet": "已分配A",
    "rowNumber": 241,
    "group": "ready",
    "space": "已分配",
    "taskName": "系紧围裙颈带",
    "description": "把围裙颈带系紧并打结固定。",
    "taskGoal": "1) 颈带系紧且结固定不松开；2) 带子不拖地且不影响通行区域；3) 地面无带子拖曳。",
    "normalized": {
      "taskId": "vn-import-000240",
      "title": "系紧围裙颈带",
      "description": "把围裙颈带系紧并打结固定。",
      "material": "系紧围裙颈带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧围裙颈带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000241",
    "sourceSheet": "已分配A",
    "rowNumber": 242,
    "group": "ready",
    "space": "已分配",
    "taskName": "扣好香料罐翻盖",
    "description": "把香料罐翻盖扣合闭合。",
    "taskGoal": "1) 翻盖完全闭合且不弹开；2) 罐口无明显缝隙且香料不外露；3) 台面无香料颗粒散落。",
    "normalized": {
      "taskId": "vn-import-000241",
      "title": "扣好香料罐翻盖",
      "description": "把香料罐翻盖扣合闭合。",
      "material": "香料罐翻盖",
      "sop": ""
    },
    "materialCandidates": [
      "香料罐翻盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000242",
    "sourceSheet": "已分配A",
    "rowNumber": 243,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧蜂蜜挤压嘴盖",
    "description": "拧开蜂蜜挤压嘴盖后再拧紧。",
    "taskGoal": "1) 瓶嘴盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无蜂蜜滴落残留。",
    "normalized": {
      "taskId": "vn-import-000242",
      "title": "拧紧蜂蜜挤压嘴盖",
      "description": "拧开蜂蜜挤压嘴盖后再拧紧。",
      "material": "蜂蜜挤压嘴盖",
      "sop": ""
    },
    "materialCandidates": [
      "蜂蜜挤压嘴盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000243",
    "sourceSheet": "已分配A",
    "rowNumber": 244,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "整理床单角",
    "description": "把床单角塞入床垫下并拉平固定。",
    "taskGoal": "1) 床单角塞入床垫下且不滑出；2) 床单表面无明显褶皱堆叠；3) 床边通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000243",
      "title": "整理床单角",
      "description": "把床单角塞入床垫下并拉平固定。",
      "material": "床单角",
      "sop": ""
    },
    "materialCandidates": [
      "床单角"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000244",
    "sourceSheet": "已分配A",
    "rowNumber": 245,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理洗衣凝珠",
    "description": "把凝珠补充包装撕开后倒入收纳盒并盖合。",
    "taskGoal": "1) 凝珠位于收纳盒内且无明显散落；2) 收纳盒处于闭合状态且不弹开；3) 空包装不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000244",
      "title": "整理洗衣凝珠",
      "description": "把凝珠补充包装撕开后倒入收纳盒并盖合。",
      "material": "洗衣凝珠",
      "sop": ""
    },
    "materialCandidates": [
      "洗衣凝珠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000245",
    "sourceSheet": "已分配A",
    "rowNumber": 246,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上擦手巾",
    "description": "把擦手巾折叠后放入抽屉并关上抽屉。",
    "taskGoal": "1) 擦手巾折叠后位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 台面无擦手巾残留。",
    "normalized": {
      "taskId": "vn-import-000245",
      "title": "关上擦手巾",
      "description": "把擦手巾折叠后放入抽屉并关上抽屉。",
      "material": "擦手巾",
      "sop": ""
    },
    "materialCandidates": [
      "擦手巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000246",
    "sourceSheet": "已分配A",
    "rowNumber": 247,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理淋浴玻璃水渍",
    "description": "用刮水器把淋浴玻璃上的水渍刮干净。",
    "taskGoal": "1) 玻璃表面无可见水渍与水痕；2) 玻璃下沿与地面无积水残留；3) 刮水器不留在通行区域。",
    "normalized": {
      "taskId": "vn-import-000246",
      "title": "整理淋浴玻璃水渍",
      "description": "用刮水器把淋浴玻璃上的水渍刮干净。",
      "material": "淋浴玻璃水渍",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴玻璃水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000247",
    "sourceSheet": "已分配A",
    "rowNumber": 248,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上烤箱烤盘",
    "description": "把烤盘放入烤箱后把烤箱门关上。",
    "taskGoal": "1) 烤盘位于烤箱内且放置稳定；2) 烤箱门完全闭合且无明显缝隙；3) 烤箱前方区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000247",
      "title": "关上烤箱烤盘",
      "description": "把烤盘放入烤箱后把烤箱门关上。",
      "material": "烤箱烤盘",
      "sop": ""
    },
    "materialCandidates": [
      "烤箱烤盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000248",
    "sourceSheet": "已分配A",
    "rowNumber": 249,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理加湿器水箱",
    "description": "把加湿器水箱加水后装回加湿器底座。",
    "taskGoal": "1) 水箱内有水且无明显外溢；2) 水箱安装在底座上且放置稳定；3) 地面与台面无积水残留。",
    "normalized": {
      "taskId": "vn-import-000248",
      "title": "整理加湿器水箱",
      "description": "把加湿器水箱加水后装回加湿器底座。",
      "material": "加湿器水箱",
      "sop": ""
    },
    "materialCandidates": [
      "加湿器水箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000249",
    "sourceSheet": "已分配A",
    "rowNumber": 250,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭电视屏幕指印",
    "description": "把电视屏幕上的指印擦掉。",
    "taskGoal": "1) 屏幕无可见指印与污渍；2) 电视柜表面无清洁布残留；3) 屏幕前方主要可视区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000249",
      "title": "擦拭电视屏幕指印",
      "description": "把电视屏幕上的指印擦掉。",
      "material": "电视屏幕指印",
      "sop": ""
    },
    "materialCandidates": [
      "电视屏幕指印"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000250",
    "sourceSheet": "已分配A",
    "rowNumber": 251,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理油烟机拉板",
    "description": "把油烟机拉板拉出后再推回到位。",
    "taskGoal": "1) 拉板完成一次拉出与收回且最终到位；2) 拉板不外伸到通行区域；3) 灶台前方操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000250",
      "title": "整理油烟机拉板",
      "description": "把油烟机拉板拉出后再推回到位。",
      "material": "油烟机拉板",
      "sop": ""
    },
    "materialCandidates": [
      "油烟机拉板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000251",
    "sourceSheet": "已分配A",
    "rowNumber": 252,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理黄瓜",
    "description": "把黄瓜切成片并装入盘中。",
    "taskGoal": "1) 黄瓜被切成片且片状黄瓜位于盘中；2) 砧板上无未切整段黄瓜残留；3) 台面无黄瓜碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000251",
      "title": "整理黄瓜",
      "description": "把黄瓜切成片并装入盘中。",
      "material": "黄瓜",
      "sop": ""
    },
    "materialCandidates": [
      "黄瓜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000252",
    "sourceSheet": "已分配A",
    "rowNumber": 253,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理胡萝卜",
    "description": "把胡萝卜切成丁并分装进保鲜盒后盖合。",
    "taskGoal": "1) 胡萝卜被切成丁且胡萝卜丁位于保鲜盒内；2) 保鲜盒盖完全闭合且不翘起；3) 台面与砧板无胡萝卜碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000252",
      "title": "整理胡萝卜",
      "description": "把胡萝卜切成丁并分装进保鲜盒后盖合。",
      "material": "胡萝卜",
      "sop": ""
    },
    "materialCandidates": [
      "胡萝卜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000253",
    "sourceSheet": "已分配A",
    "rowNumber": 254,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理燕麦袋",
    "description": "把燕麦袋撕开后倒入密封罐并盖合。",
    "taskGoal": "1) 燕麦位于密封罐内且无明显外溢；2) 密封罐盖完全闭合且不松开；3) 台面无燕麦散落与包装残留。",
    "normalized": {
      "taskId": "vn-import-000253",
      "title": "整理燕麦袋",
      "description": "把燕麦袋撕开后倒入密封罐并盖合。",
      "material": "燕麦袋",
      "sop": ""
    },
    "materialCandidates": [
      "燕麦袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000254",
    "sourceSheet": "已分配A",
    "rowNumber": 255,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开保鲜袋口",
    "description": "把保鲜袋盒的抽取口撕开并让保鲜袋可抽取。",
    "taskGoal": "1) 抽取口已打开且保鲜袋可顺畅抽取；2) 撕下的包装不留在台面或地面；3) 台面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000254",
      "title": "打开保鲜袋口",
      "description": "把保鲜袋盒的抽取口撕开并让保鲜袋可抽取。",
      "material": "保鲜袋口",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜袋口"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000255",
    "sourceSheet": "已分配A",
    "rowNumber": 256,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧橄榄油瓶盖",
    "description": "拧开橄榄油瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无油滴残留。",
    "normalized": {
      "taskId": "vn-import-000255",
      "title": "拧紧橄榄油瓶盖",
      "description": "拧开橄榄油瓶盖后再拧紧。",
      "material": "橄榄油瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "橄榄油瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000256",
    "sourceSheet": "已分配A",
    "rowNumber": 257,
    "group": "material",
    "space": "已分配",
    "taskName": "整理面包",
    "description": "把面包切成片并放入保鲜盒后盖合。",
    "taskGoal": "1) 面包被切成片且面包片位于保鲜盒内；2) 保鲜盒盖完全闭合且不翘起；3) 台面无面包屑散落。",
    "normalized": {
      "taskId": "vn-import-000256",
      "title": "整理面包",
      "description": "把面包切成片并放入保鲜盒后盖合。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "面包"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000257",
    "sourceSheet": "已分配A",
    "rowNumber": 258,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开橱柜门",
    "description": "把打开的橱柜门关到完全闭合。",
    "taskGoal": "1) 橱柜门完全闭合且无明显缝隙；2) 橱柜门不反弹打开；3) 橱柜门前区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000257",
      "title": "打开橱柜门",
      "description": "把打开的橱柜门关到完全闭合。",
      "material": "橱柜门",
      "sop": ""
    },
    "materialCandidates": [
      "橱柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000258",
    "sourceSheet": "已分配A",
    "rowNumber": 259,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理卫生间纸屑",
    "description": "把卫生间地面的纸屑扫起并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见纸屑；2) 纸屑位于垃圾桶内；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000258",
      "title": "整理卫生间纸屑",
      "description": "把卫生间地面的纸屑扫起并倒入垃圾桶。",
      "material": "卫生间纸屑",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间纸屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000259",
    "sourceSheet": "已分配A",
    "rowNumber": 260,
    "group": "ready",
    "space": "已分配",
    "taskName": "关闭浴室水龙头",
    "description": "把水龙头把手旋到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 水龙头无出水；3) 洗手台面无多余物体遮挡把手区域。",
    "normalized": {
      "taskId": "vn-import-000259",
      "title": "关闭浴室水龙头",
      "description": "把水龙头把手旋到关闭位置。",
      "material": "浴室水龙头",
      "sop": ""
    },
    "materialCandidates": [
      "浴室水龙头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000260",
    "sourceSheet": "已分配A",
    "rowNumber": 261,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上微波炉容器",
    "description": "把容器放入微波炉后把炉门关上。",
    "taskGoal": "1) 容器位于微波炉内且放置稳定；2) 炉门完全闭合且无明显缝隙；3) 微波炉前方区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000260",
      "title": "关上微波炉容器",
      "description": "把容器放入微波炉后把炉门关上。",
      "material": "微波炉容器",
      "sop": ""
    },
    "materialCandidates": [
      "微波炉容器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000261",
    "sourceSheet": "已分配A",
    "rowNumber": 262,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理青椒",
    "description": "把青椒切成丝并装入保鲜盒。",
    "taskGoal": "1) 青椒被切成丝且青椒丝位于保鲜盒内；2) 砧板上无未切整块青椒残留；3) 台面无青椒碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000261",
      "title": "整理青椒",
      "description": "把青椒切成丝并装入保鲜盒。",
      "material": "青椒",
      "sop": ""
    },
    "materialCandidates": [
      "青椒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000262",
    "sourceSheet": "已分配A",
    "rowNumber": 263,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理番茄",
    "description": "把番茄切成片并装入盘中。",
    "taskGoal": "1) 番茄被切成片且番茄片位于盘中；2) 砧板上无未切整颗番茄残留；3) 台面无番茄汁液与碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000262",
      "title": "整理番茄",
      "description": "把番茄切成片并装入盘中。",
      "material": "番茄",
      "sop": ""
    },
    "materialCandidates": [
      "番茄"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000263",
    "sourceSheet": "已分配A",
    "rowNumber": 264,
    "group": "ready",
    "space": "已分配",
    "taskName": "放入杯中茶包",
    "description": "把茶包包装撕开后把茶包放入杯中。",
    "taskGoal": "1) 茶包位于杯内；2) 空包装不留在桌面或地面；3) 桌面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000263",
      "title": "放入杯中茶包",
      "description": "把茶包包装撕开后把茶包放入杯中。",
      "material": "杯中茶包",
      "sop": ""
    },
    "materialCandidates": [
      "杯中茶包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000264",
    "sourceSheet": "已分配A",
    "rowNumber": 265,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧花生酱瓶盖",
    "description": "拧开花生酱瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无酱料滴落残留。",
    "normalized": {
      "taskId": "vn-import-000264",
      "title": "拧紧花生酱瓶盖",
      "description": "拧开花生酱瓶盖后再拧紧。",
      "material": "花生酱瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "花生酱瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000265",
    "sourceSheet": "已分配A",
    "rowNumber": 266,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理新牙刷",
    "description": "把新牙刷拆封后放入牙刷杯。",
    "taskGoal": "1) 牙刷位于牙刷杯内且放置稳定；2) 空包装不留在洗手台或地面；3) 洗手台面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000265",
      "title": "整理新牙刷",
      "description": "把新牙刷拆封后放入牙刷杯。",
      "material": "新牙刷",
      "sop": ""
    },
    "materialCandidates": [
      "新牙刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000266",
    "sourceSheet": "已分配A",
    "rowNumber": 267,
    "group": "ready",
    "space": "已分配",
    "taskName": "系紧浴袍腰带",
    "description": "把浴袍腰带系紧并打结固定。",
    "taskGoal": "1) 腰带系紧且结固定不松开；2) 腰带不拖地且不占用通行区域；3) 地面无腰带拖曳。",
    "normalized": {
      "taskId": "vn-import-000266",
      "title": "系紧浴袍腰带",
      "description": "把浴袍腰带系紧并打结固定。",
      "material": "系紧浴袍腰带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧浴袍腰带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000267",
    "sourceSheet": "已分配A",
    "rowNumber": 268,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭出风口板",
    "description": "把空调出风口面板的灰尘擦掉。",
    "taskGoal": "1) 面板无可见灰尘；2) 周围无清洁布残留；3) 出风口前方无遮挡。",
    "normalized": {
      "taskId": "vn-import-000267",
      "title": "擦拭出风口板",
      "description": "把空调出风口面板的灰尘擦掉。",
      "material": "出风口板",
      "sop": ""
    },
    "materialCandidates": [
      "出风口板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000268",
    "sourceSheet": "已分配A",
    "rowNumber": 269,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理餐厅地面米粒",
    "description": "把餐厅地面的米粒扫起并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见米粒与碎屑；2) 米粒位于垃圾桶内；3) 餐厅通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000268",
      "title": "整理餐厅地面米粒",
      "description": "把餐厅地面的米粒扫起并倒入垃圾桶。",
      "material": "餐厅地面米粒",
      "sop": ""
    },
    "materialCandidates": [
      "餐厅地面米粒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000269",
    "sourceSheet": "已分配A",
    "rowNumber": 270,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦干地面积水",
    "description": "把卫生间地面的小积水擦干。",
    "taskGoal": "1) 地面无可见积水与水痕；2) 地面无吸水布残留；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000269",
      "title": "擦干地面积水",
      "description": "把卫生间地面的小积水擦干。",
      "material": "擦干地面积水",
      "sop": ""
    },
    "materialCandidates": [
      "擦干地面积水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000270",
    "sourceSheet": "已分配A",
    "rowNumber": 271,
    "group": "ready",
    "space": "已分配",
    "taskName": "清理绒毛滤网",
    "description": "把烘干机绒毛滤网取出清理后装回。",
    "taskGoal": "1) 滤网无可见绒毛；2) 滤网安装回原位且到位；3) 地面无绒毛散落残留。",
    "normalized": {
      "taskId": "vn-import-000270",
      "title": "清理绒毛滤网",
      "description": "把烘干机绒毛滤网取出清理后装回。",
      "material": "绒毛滤网",
      "sop": ""
    },
    "materialCandidates": [
      "绒毛滤网"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000271",
    "sourceSheet": "已分配A",
    "rowNumber": 272,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上冷冻抽屉冰袋",
    "description": "把冷冻抽屉拉开取出冰袋后放回并关上抽屉。",
    "taskGoal": "1) 冰袋位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 地面与台面无冰袋残留。",
    "normalized": {
      "taskId": "vn-import-000271",
      "title": "关上冷冻抽屉冰袋",
      "description": "把冷冻抽屉拉开取出冰袋后放回并关上抽屉。",
      "material": "冷冻抽屉冰袋",
      "sop": ""
    },
    "materialCandidates": [
      "冷冻抽屉冰袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000272",
    "sourceSheet": "已分配A",
    "rowNumber": 273,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开淋浴门",
    "description": "把淋浴门打开后再关到完全闭合。",
    "taskGoal": "1) 淋浴门完成一次开启与关闭且最终完全闭合；2) 门缝无明显间隙；3) 淋浴区入口无遮挡。",
    "normalized": {
      "taskId": "vn-import-000272",
      "title": "打开淋浴门",
      "description": "把淋浴门打开后再关到完全闭合。",
      "material": "淋浴门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000273",
    "sourceSheet": "已分配A",
    "rowNumber": 274,
    "group": "material",
    "space": "已分配",
    "taskName": "擦拭餐椅坐面污渍",
    "description": "把餐椅坐面的污渍擦掉。",
    "taskGoal": "1) 坐面无可见污渍与水痕；2) 椅子周围无清洁布残留；3) 地面无滴落残留。",
    "normalized": {
      "taskId": "vn-import-000273",
      "title": "擦拭餐椅坐面污渍",
      "description": "把餐椅坐面的污渍擦掉。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐面污渍"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000274",
    "sourceSheet": "已分配A",
    "rowNumber": 275,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭房门把手指印",
    "description": "把房门把手和周围的指印擦掉。",
    "taskGoal": "1) 把手区域无可见指印；2) 门口周围无清洁布残留；3) 门前通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000274",
      "title": "擦拭房门把手指印",
      "description": "把房门把手和周围的指印擦掉。",
      "material": "房门手指印",
      "sop": ""
    },
    "materialCandidates": [
      "房门手指印"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000275",
    "sourceSheet": "已分配A",
    "rowNumber": 276,
    "group": "ready",
    "space": "已分配",
    "taskName": "关上厨房燃气阀门",
    "description": "检查燃气阀门并把大旋钮复位到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 阀门处于关闭状态且无工作指示；3) 阀门周围无遮挡。",
    "normalized": {
      "taskId": "vn-import-000275",
      "title": "关上厨房燃气阀门",
      "description": "检查燃气阀门并把大旋钮复位到关闭位置。",
      "material": "厨房燃气阀门",
      "sop": ""
    },
    "materialCandidates": [
      "厨房燃气阀门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000276",
    "sourceSheet": "已分配A",
    "rowNumber": 277,
    "group": "ready",
    "space": "已分配",
    "taskName": "开合垃圾桶盖",
    "description": "把垃圾桶翻盖打开后再扣回闭合。",
    "taskGoal": "1) 翻盖完成一次开启与闭合且最终闭合；2) 翻盖不反弹打开；3) 垃圾桶周围通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000276",
      "title": "开合垃圾桶盖",
      "description": "把垃圾桶翻盖打开后再扣回闭合。",
      "material": "开合垃圾桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "开合垃圾桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000277",
    "sourceSheet": "已分配A",
    "rowNumber": 278,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭梳妆台",
    "description": "把梳妆台表面的灰尘擦掉。",
    "taskGoal": "1) 表面无可见灰尘；2) 表面无清洁布残留；3) 主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000277",
      "title": "擦拭梳妆台",
      "description": "把梳妆台表面的灰尘擦掉。",
      "material": "梳妆台",
      "sop": ""
    },
    "materialCandidates": [
      "梳妆台"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000278",
    "sourceSheet": "已分配A",
    "rowNumber": 279,
    "group": "ready",
    "space": "已分配",
    "taskName": "装回净化器滤网",
    "description": "把空气净化器滤网取出后装回到位。",
    "taskGoal": "1) 滤网安装到位且不松动；2) 盖板处于闭合状态且无明显缝隙；3) 地面无滤网或部件残留。",
    "normalized": {
      "taskId": "vn-import-000278",
      "title": "装回净化器滤网",
      "description": "把空气净化器滤网取出后装回到位。",
      "material": "装回净化器滤网",
      "sop": ""
    },
    "materialCandidates": [
      "装回净化器滤网"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000279",
    "sourceSheet": "已分配A",
    "rowNumber": 280,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭水龙头水渍",
    "description": "把水龙头外壁的水渍和指印擦掉。",
    "taskGoal": "1) 水龙头外壁无可见水渍与指印；2) 水槽周边台面无清洁布残留；3) 水槽主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000279",
      "title": "擦拭水龙头水渍",
      "description": "把水龙头外壁的水渍和指印擦掉。",
      "material": "水龙头水渍",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000280",
    "sourceSheet": "已分配A",
    "rowNumber": 281,
    "group": "ready",
    "space": "已分配",
    "taskName": "切片苹果",
    "description": "把苹果切成片并装入盘中。",
    "taskGoal": "1) 苹果被切成片且苹果片位于盘中；2) 砧板上无未切整颗苹果残留；3) 台面无苹果碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000280",
      "title": "切片苹果",
      "description": "把苹果切成片并装入盘中。",
      "material": "切片苹果",
      "sop": ""
    },
    "materialCandidates": [
      "切片苹果"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000281",
    "sourceSheet": "已分配A",
    "rowNumber": 282,
    "group": "ready",
    "space": "已分配",
    "taskName": "切片香蕉",
    "description": "把香蕉剥皮后切成片并装入盘中。",
    "taskGoal": "1) 香蕉片位于盘中；2) 香蕉皮不留在台面或地面；3) 台面无香蕉碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000281",
      "title": "切片香蕉",
      "description": "把香蕉剥皮后切成片并装入盘中。",
      "material": "切片香蕉",
      "sop": ""
    },
    "materialCandidates": [
      "切片香蕉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000282",
    "sourceSheet": "已分配A",
    "rowNumber": 283,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充抽纸",
    "description": "把抽纸补充包装拆开并放入纸巾盒。",
    "taskGoal": "1) 抽纸位于纸巾盒内且可顺畅抽取；2) 纸巾盒处于闭合状态或盖板到位；3) 空包装不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000282",
      "title": "补充抽纸",
      "description": "把抽纸补充包装拆开并放入纸巾盒。",
      "material": "补充抽纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充抽纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000283",
    "sourceSheet": "已分配A",
    "rowNumber": 284,
    "group": "ready",
    "space": "已分配",
    "taskName": "系紧厨余袋袋口",
    "description": "把厨余袋袋口系紧后放入垃圾桶。",
    "taskGoal": "1) 袋口系紧且不松开；2) 厨余袋位于垃圾桶内；3) 地面与台面无厨余散落。",
    "normalized": {
      "taskId": "vn-import-000283",
      "title": "系紧厨余袋袋口",
      "description": "把厨余袋袋口系紧后放入垃圾桶。",
      "material": "系紧厨余袋袋口",
      "sop": ""
    },
    "materialCandidates": [
      "系紧厨余袋袋口"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000284",
    "sourceSheet": "已分配A",
    "rowNumber": 285,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳床单",
    "description": "把床单折叠后放入收纳箱并盖合。",
    "taskGoal": "1) 床单折叠后位于收纳箱内；2) 收纳箱处于闭合状态且不弹开；3) 床面与地面无床单拖曳残留。",
    "normalized": {
      "taskId": "vn-import-000284",
      "title": "收纳床单",
      "description": "把床单折叠后放入收纳箱并盖合。",
      "material": "床单",
      "sop": ""
    },
    "materialCandidates": [
      "床单"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000285",
    "sourceSheet": "已分配A",
    "rowNumber": 286,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳内衣",
    "description": "把内衣折叠后放入抽屉并关上抽屉。",
    "taskGoal": "1) 内衣折叠后位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 床面与地面无内衣残留。",
    "normalized": {
      "taskId": "vn-import-000285",
      "title": "收纳内衣",
      "description": "把内衣折叠后放入抽屉并关上抽屉。",
      "material": "内衣",
      "sop": ""
    },
    "materialCandidates": [
      "内衣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000286",
    "sourceSheet": "已分配A",
    "rowNumber": 287,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒入奶粉",
    "description": "把奶粉袋撕开后倒入储存罐并盖合。",
    "taskGoal": "1) 奶粉位于储存罐内且无明显外溢；2) 罐盖完全闭合且不松开；3) 台面无粉末散落与包装残留。",
    "normalized": {
      "taskId": "vn-import-000286",
      "title": "倒入奶粉",
      "description": "把奶粉袋撕开后倒入储存罐并盖合。",
      "material": "奶粉",
      "sop": ""
    },
    "materialCandidates": [
      "奶粉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000287",
    "sourceSheet": "已分配A",
    "rowNumber": 288,
    "group": "ready",
    "space": "已分配",
    "taskName": "贴上浴室防滑贴",
    "description": "把防滑贴背纸剥离后贴到浴室地面指定区域。",
    "taskGoal": "1) 防滑贴贴合平整且不翘边；2) 背纸不留在地面或台面；3) 地面无多余贴纸残片。",
    "normalized": {
      "taskId": "vn-import-000287",
      "title": "贴上浴室防滑贴",
      "description": "把防滑贴背纸剥离后贴到浴室地面指定区域。",
      "material": "贴上浴室防滑贴",
      "sop": ""
    },
    "materialCandidates": [
      "贴上浴室防滑贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000288",
    "sourceSheet": "已分配A",
    "rowNumber": 289,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧胡椒研磨器盖",
    "description": "拧开胡椒研磨器盖后再拧紧。",
    "taskGoal": "1) 盖子完成一次打开与关闭且最终拧紧；2) 研磨器保持直立稳定；3) 台面无调味料散落残留。",
    "normalized": {
      "taskId": "vn-import-000288",
      "title": "拧紧胡椒研磨器盖",
      "description": "拧开胡椒研磨器盖后再拧紧。",
      "material": "胡椒研磨器盖",
      "sop": ""
    },
    "materialCandidates": [
      "胡椒研磨器盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000289",
    "sourceSheet": "已分配A",
    "rowNumber": 290,
    "group": "ready",
    "space": "已分配",
    "taskName": "切丝生姜",
    "description": "把生姜切成丝并装入保鲜盒后盖合。",
    "taskGoal": "1) 生姜被切成丝且生姜丝位于保鲜盒内；2) 保鲜盒盖完全闭合且不翘起；3) 台面与砧板无生姜碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000289",
      "title": "切丝生姜",
      "description": "把生姜切成丝并装入保鲜盒后盖合。",
      "material": "切丝生姜",
      "sop": ""
    },
    "materialCandidates": [
      "切丝生姜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000290",
    "sourceSheet": "已分配A",
    "rowNumber": 291,
    "group": "material",
    "space": "已分配",
    "taskName": "剥掉洋葱外皮",
    "description": "把洋葱外皮剥掉并把洋葱放回砧板上。",
    "taskGoal": "1) 洋葱外皮被移除且不留在砧板上；2) 洋葱位于砧板上且未散落到台面；3) 洋葱皮不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000290",
      "title": "剥掉洋葱外皮",
      "description": "把洋葱外皮剥掉并把洋葱放回砧板上。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "剥掉洋葱外皮"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000291",
    "sourceSheet": "已分配A",
    "rowNumber": 292,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放能量棒",
    "description": "把能量棒包装撕开后把能量棒放到盘中。",
    "taskGoal": "1) 能量棒位于盘中；2) 空包装不留在茶几或地面；3) 茶几表面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000291",
      "title": "摆放能量棒",
      "description": "把能量棒包装撕开后把能量棒放到盘中。",
      "material": "能量棒",
      "sop": ""
    },
    "materialCandidates": [
      "能量棒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000292",
    "sourceSheet": "已分配A",
    "rowNumber": 293,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧沐浴露瓶盖",
    "description": "拧开沐浴露瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面或地面无液体滴落残留。",
    "normalized": {
      "taskId": "vn-import-000292",
      "title": "拧紧沐浴露瓶盖",
      "description": "拧开沐浴露瓶盖后再拧紧。",
      "material": "沐浴露瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "沐浴露瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000293",
    "sourceSheet": "已分配A",
    "rowNumber": 294,
    "group": "ready",
    "space": "已分配",
    "taskName": "插入吸管",
    "description": "把吸管拆封后插入饮料杯中。",
    "taskGoal": "1) 吸管插在杯中且放置稳定；2) 空包装不留在桌面或地面；3) 桌面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000293",
      "title": "插入吸管",
      "description": "把吸管拆封后插入饮料杯中。",
      "material": "插入吸管",
      "sop": ""
    },
    "materialCandidates": [
      "插入吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000294",
    "sourceSheet": "已分配A",
    "rowNumber": 295,
    "group": "ready",
    "space": "已分配",
    "taskName": "装盒熟肉片",
    "description": "把熟肉片分装进保鲜盒并盖合。",
    "taskGoal": "1) 肉片位于保鲜盒内且无明显散落；2) 保鲜盒盖完全闭合且不翘起；3) 台面无肉片残渣与汁液残留。",
    "normalized": {
      "taskId": "vn-import-000294",
      "title": "装盒熟肉片",
      "description": "把熟肉片分装进保鲜盒并盖合。",
      "material": "装盒熟肉片",
      "sop": ""
    },
    "materialCandidates": [
      "装盒熟肉片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000295",
    "sourceSheet": "已分配A",
    "rowNumber": 296,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒入咖啡粉",
    "description": "把咖啡粉袋撕开后倒入滤杯中。",
    "taskGoal": "1) 咖啡粉位于滤杯内且无明显外溢；2) 空包装不留在台面或地面；3) 台面无咖啡粉散落残留。",
    "normalized": {
      "taskId": "vn-import-000295",
      "title": "倒入咖啡粉",
      "description": "把咖啡粉袋撕开后倒入滤杯中。",
      "material": "咖啡粉",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡粉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000296",
    "sourceSheet": "已分配A",
    "rowNumber": 297,
    "group": "ready",
    "space": "已分配",
    "taskName": "折叠餐巾纸",
    "description": "把餐巾纸折叠后放入餐巾架。",
    "taskGoal": "1) 餐巾纸折叠后位于餐巾架内；2) 餐桌表面无散放餐巾纸残留；3) 餐桌主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000296",
      "title": "折叠餐巾纸",
      "description": "把餐巾纸折叠后放入餐巾架。",
      "material": "餐巾纸",
      "sop": ""
    },
    "materialCandidates": [
      "餐巾纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000297",
    "sourceSheet": "已分配A",
    "rowNumber": 298,
    "group": "ready",
    "space": "已分配",
    "taskName": "切段香肠",
    "description": "把香肠切成段并装入盘中。",
    "taskGoal": "1) 香肠被切成段且香肠段位于盘中；2) 砧板上无未切整根香肠残留；3) 台面无碎屑与汁液散落。",
    "normalized": {
      "taskId": "vn-import-000297",
      "title": "切段香肠",
      "description": "把香肠切成段并装入盘中。",
      "material": "切段香肠",
      "sop": ""
    },
    "materialCandidates": [
      "切段香肠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000298",
    "sourceSheet": "已分配A",
    "rowNumber": 299,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒入汤料",
    "description": "把汤料包撕开后倒入锅中。",
    "taskGoal": "1) 汤料位于锅内且无明显外溢；2) 空包装不留在台面或地面；3) 灶台周边无汤料散落残留。",
    "normalized": {
      "taskId": "vn-import-000298",
      "title": "倒入汤料",
      "description": "把汤料包撕开后倒入锅中。",
      "material": "汤料",
      "sop": ""
    },
    "materialCandidates": [
      "汤料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000299",
    "sourceSheet": "已分配A",
    "rowNumber": 300,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧护理液盖",
    "description": "拧开护理液瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 洗手台面无液体滴落残留。",
    "normalized": {
      "taskId": "vn-import-000299",
      "title": "拧紧护理液盖",
      "description": "拧开护理液瓶盖后再拧紧。",
      "material": "护理液盖",
      "sop": ""
    },
    "materialCandidates": [
      "护理液盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000300",
    "sourceSheet": "已分配A",
    "rowNumber": 301,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充纸巾盒",
    "description": "把未拆封的纸巾补充装拆开并放入纸巾盒。",
    "taskGoal": "1. 纸巾补充装已拆封；2. 纸巾被正确放入纸巾盒内并可正常抽取；3. 空包装已移出可使用区域。",
    "normalized": {
      "taskId": "vn-import-000300",
      "title": "补充纸巾盒",
      "description": "把未拆封的纸巾补充装拆开并放入纸巾盒。",
      "material": "补充纸巾盒",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸巾盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000301",
    "sourceSheet": "已分配A",
    "rowNumber": 302,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充茶",
    "description": "把未拆封的茶包拆开并放入收纳罐。",
    "taskGoal": "1. 茶包包装已拆封；2. 茶包被整齐放入收纳罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000301",
      "title": "补充茶",
      "description": "把未拆封的茶包拆开并放入收纳罐。",
      "material": "补充茶",
      "sop": ""
    },
    "materialCandidates": [
      "补充茶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000302",
    "sourceSheet": "已分配A",
    "rowNumber": 303,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧果酱瓶",
    "description": "把果酱瓶的盖子旋紧并封好。",
    "taskGoal": "1. 果酱瓶盖已完全旋紧；2. 果酱瓶直立放置在指定区域；3. 台面上无未封口的瓶罐。",
    "normalized": {
      "taskId": "vn-import-000302",
      "title": "拧紧果酱瓶",
      "description": "把果酱瓶的盖子旋紧并封好。",
      "material": "果酱瓶",
      "sop": ""
    },
    "materialCandidates": [
      "果酱瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000303",
    "sourceSheet": "已分配A",
    "rowNumber": 304,
    "group": "ready",
    "space": "已分配",
    "taskName": "叠放餐巾布",
    "description": "把餐巾布折叠并整齐叠放。",
    "taskGoal": "1. 所有布餐巾被折叠成统一形状并叠放整齐；2. 餐桌上无展开的餐巾残留。",
    "normalized": {
      "taskId": "vn-import-000303",
      "title": "叠放餐巾布",
      "description": "把餐巾布折叠并整齐叠放。",
      "material": "叠放餐巾布",
      "sop": ""
    },
    "materialCandidates": [
      "叠放餐巾布"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000304",
    "sourceSheet": "已分配A",
    "rowNumber": 305,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充保鲜膜",
    "description": "把未拆封的保鲜膜拆开并放入抽屉。",
    "taskGoal": "1. 保鲜膜外包装已拆封并可正常抽取；2. 保鲜膜被放入抽屉指定区域；3. 空外包装或撕下的封条已移至垃圾区；4. 抽屉处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000304",
      "title": "补充保鲜膜",
      "description": "把未拆封的保鲜膜拆开并放入抽屉。",
      "material": "补充保鲜膜",
      "sop": ""
    },
    "materialCandidates": [
      "补充保鲜膜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000305",
    "sourceSheet": "已分配A",
    "rowNumber": 306,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒入维生素软糖",
    "description": "旋开糖果罐的盖子并把维生素软糖倒入糖果罐。",
    "taskGoal": "1. 软糖补充装已拆封；2. 软糖被倒入糖果罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000305",
      "title": "倒入维生素软糖",
      "description": "旋开糖果罐的盖子并把维生素软糖倒入糖果罐。",
      "material": "维生素软糖",
      "sop": ""
    },
    "materialCandidates": [
      "维生素软糖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000306",
    "sourceSheet": "已分配A",
    "rowNumber": 307,
    "group": "ready",
    "space": "已分配",
    "taskName": "关闭插排开关",
    "description": "把电源插排开关按到关闭位置。",
    "taskGoal": "1. 插排开关已切换到关闭状态；2. 插排保持放置在原区域且无电源开关处于开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000306",
      "title": "关闭插排开关",
      "description": "把电源插排开关按到关闭位置。",
      "material": "插排开关",
      "sop": ""
    },
    "materialCandidates": [
      "插排开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000307",
    "sourceSheet": "已分配A",
    "rowNumber": 308,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "拧紧保温杯杯盖",
    "description": "把保温杯杯盖旋紧并放回原位。",
    "taskGoal": "1. 保温杯杯盖已完全旋紧；2. 保温杯直立放置在指定位置；3. 桌面无未旋紧的杯盖状态残留。",
    "normalized": {
      "taskId": "vn-import-000307",
      "title": "拧紧保温杯杯盖",
      "description": "把保温杯杯盖旋紧并放回原位。",
      "material": "保温杯杯盖",
      "sop": ""
    },
    "materialCandidates": [
      "保温杯杯盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000308",
    "sourceSheet": "已分配A",
    "rowNumber": 309,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "更换垃圾袋",
    "description": "给垃圾桶套上新的垃圾袋并整理好桶沿。",
    "taskGoal": "1. 新垃圾袋已正确套入垃圾桶并包覆桶沿；2. 垃圾袋开口平整可投入；3. 地面或台面无遗留包装。",
    "normalized": {
      "taskId": "vn-import-000308",
      "title": "更换垃圾袋",
      "description": "给垃圾桶套上新的垃圾袋并整理好桶沿。",
      "material": "垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000309",
    "sourceSheet": "已分配A",
    "rowNumber": 310,
    "group": "ready",
    "space": "已分配",
    "taskName": "撕下酸奶杯封膜",
    "description": "把酸奶杯封膜撕下并丢弃。",
    "taskGoal": "1. 酸奶杯封膜已完全撕除；2. 撕下的封膜已移至垃圾区；3. 台面上无封膜残留。",
    "normalized": {
      "taskId": "vn-import-000309",
      "title": "撕下酸奶杯封膜",
      "description": "把酸奶杯封膜撕下并丢弃。",
      "material": "撕下酸奶杯封膜",
      "sop": ""
    },
    "materialCandidates": [
      "撕下酸奶杯封膜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000310",
    "sourceSheet": "已分配A",
    "rowNumber": 311,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳毛巾",
    "description": "把毛巾折叠并整齐叠放。",
    "taskGoal": "1. 所有毛巾被折叠成统一形状并整齐叠放；2. 表面无展开毛巾残留。",
    "normalized": {
      "taskId": "vn-import-000310",
      "title": "收纳毛巾",
      "description": "把毛巾折叠并整齐叠放。",
      "material": "毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000311",
    "sourceSheet": "已分配A",
    "rowNumber": 312,
    "group": "ready",
    "space": "已分配",
    "taskName": "对齐衣架",
    "description": "把衣架方向整理一致并沿挂杆对齐。",
    "taskGoal": "1. 所有衣架朝向一致并沿挂杆对齐；2. 衣架排列整齐且无衣架歪斜挂放。",
    "normalized": {
      "taskId": "vn-import-000311",
      "title": "对齐衣架",
      "description": "把衣架方向整理一致并沿挂杆对齐。",
      "material": "衣架",
      "sop": ""
    },
    "materialCandidates": [
      "衣架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000312",
    "sourceSheet": "已分配A",
    "rowNumber": 313,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧胡椒研磨器",
    "description": "把胡椒研磨器旋紧并放回原位。",
    "taskGoal": "1. 研磨器顶部旋盖已完全旋紧；2. 研磨器直立放置在餐桌指定区域；3. 餐桌无未旋紧容器残留。",
    "normalized": {
      "taskId": "vn-import-000312",
      "title": "拧紧胡椒研磨器",
      "description": "把胡椒研磨器旋紧并放回原位。",
      "material": "胡椒研磨器",
      "sop": ""
    },
    "materialCandidates": [
      "胡椒研磨器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000313",
    "sourceSheet": "已分配A",
    "rowNumber": 314,
    "group": "ready",
    "space": "已分配",
    "taskName": "归位回形针盒",
    "description": "把回形针倒入回形针盒并合上盒盖。",
    "taskGoal": "1. 补充装已拆封；2. 回形针被倒入盒中；3. 盒盖已合上；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000313",
      "title": "归位回形针盒",
      "description": "把回形针倒入回形针盒并合上盒盖。",
      "material": "归位回形针盒",
      "sop": ""
    },
    "materialCandidates": [
      "归位回形针盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000314",
    "sourceSheet": "已分配A",
    "rowNumber": 315,
    "group": "ready",
    "space": "已分配",
    "taskName": "归位窗帘绑带",
    "description": "把窗帘绑带整理好并固定住窗帘。",
    "taskGoal": "1. 窗帘被整齐束起并用绑带固定；2. 绑带处于稳固扣合状态；3. 无松散绑带或布料垂落杂乱。",
    "normalized": {
      "taskId": "vn-import-000314",
      "title": "归位窗帘绑带",
      "description": "把窗帘绑带整理好并固定住窗帘。",
      "material": "归位窗帘绑带",
      "sop": ""
    },
    "materialCandidates": [
      "归位窗帘绑带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000315",
    "sourceSheet": "已分配A",
    "rowNumber": 316,
    "group": "ready",
    "space": "已分配",
    "taskName": "关闭水壶底座开关",
    "description": "把电热水壶底座开关按到关闭位置。",
    "taskGoal": "1. 底座开关已切换到关闭状态；2. 水壶保持放置在底座上且无开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000315",
      "title": "关闭水壶底座开关",
      "description": "把电热水壶底座开关按到关闭位置。",
      "material": "水壶底座开关",
      "sop": ""
    },
    "materialCandidates": [
      "水壶底座开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000316",
    "sourceSheet": "已分配A",
    "rowNumber": 317,
    "group": "ready",
    "space": "已分配",
    "taskName": "盘好耳机线",
    "description": "把耳机线绕好并收纳归位。",
    "taskGoal": "1. 耳机线被绕成整齐线圈并固定；2. 线圈放置在指定区域；3. 桌面无散乱线材残留。",
    "normalized": {
      "taskId": "vn-import-000316",
      "title": "盘好耳机线",
      "description": "把耳机线绕好并收纳归位。",
      "material": "盘好耳机线",
      "sop": ""
    },
    "materialCandidates": [
      "盘好耳机线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000317",
    "sourceSheet": "已分配A",
    "rowNumber": 318,
    "group": "ready",
    "space": "已分配",
    "taskName": "合上牙签盒",
    "description": "把牙签盒盖合上并放好。",
    "taskGoal": "1. 牙签盒盖已合上；2. 牙签盒放置在餐桌指定区域；3. 餐桌无打开容器状态残留。",
    "normalized": {
      "taskId": "vn-import-000317",
      "title": "合上牙签盒",
      "description": "把牙签盒盖合上并放好。",
      "material": "牙签盒",
      "sop": ""
    },
    "materialCandidates": [
      "牙签盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000318",
    "sourceSheet": "已分配A",
    "rowNumber": 319,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充纸杯",
    "description": "把未拆封的纸杯拆开并放入收纳筒。",
    "taskGoal": "1. 纸杯包装已拆封；2. 纸杯被放入收纳筒并整齐叠放；3. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000318",
      "title": "补充纸杯",
      "description": "把未拆封的纸杯拆开并放入收纳筒。",
      "material": "补充纸杯",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000319",
    "sourceSheet": "已分配A",
    "rowNumber": 320,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充垃圾桶除臭剂",
    "description": "把未拆封的垃圾桶除臭剂拆开并放入浴室垃圾桶。",
    "taskGoal": "1. 除臭剂包装已拆封并完成启用；2. 除臭剂被放置在垃圾桶指定位置；3. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000319",
      "title": "补充垃圾桶除臭剂",
      "description": "把未拆封的垃圾桶除臭剂拆开并放入浴室垃圾桶。",
      "material": "补充垃圾桶除臭剂",
      "sop": ""
    },
    "materialCandidates": [
      "补充垃圾桶除臭剂"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000320",
    "sourceSheet": "已分配A",
    "rowNumber": 321,
    "group": "ready",
    "space": "已分配",
    "taskName": "取消微波加热",
    "description": "按下微波炉取消键停止加热。",
    "taskGoal": "1. 微波炉加热/计时状态已取消并恢复待机；2. 面板不再显示运行状态残留。",
    "normalized": {
      "taskId": "vn-import-000320",
      "title": "取消微波加热",
      "description": "按下微波炉取消键停止加热。",
      "material": "取消微波加热",
      "sop": ""
    },
    "materialCandidates": [
      "取消微波加热"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000321",
    "sourceSheet": "已分配A",
    "rowNumber": 322,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧花生酱瓶",
    "description": "把花生酱瓶的盖子旋紧并封好。",
    "taskGoal": "1. 瓶盖已完全旋紧；2. 瓶子直立放置在指定区域；3. 台面无未封口瓶罐残留。",
    "normalized": {
      "taskId": "vn-import-000321",
      "title": "拧紧花生酱瓶",
      "description": "把花生酱瓶的盖子旋紧并封好。",
      "material": "花生酱瓶",
      "sop": ""
    },
    "materialCandidates": [
      "花生酱瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000322",
    "sourceSheet": "已分配A",
    "rowNumber": 323,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充口香糖",
    "description": "把未拆封的口香糖拆开并放入收纳罐。",
    "taskGoal": "1. 补充装已拆封；2. 口香糖被放入收纳罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000322",
      "title": "补充口香糖",
      "description": "把未拆封的口香糖拆开并放入收纳罐。",
      "material": "补充口香糖",
      "sop": ""
    },
    "materialCandidates": [
      "补充口香糖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000323",
    "sourceSheet": "已分配A",
    "rowNumber": 324,
    "group": "ready",
    "space": "已分配",
    "taskName": "插入扩香棒",
    "description": "旋开香薰瓶的盖子并插入扩香棒。",
    "taskGoal": "1. 香薰瓶盖已打开；2. 扩香棒已插入瓶内并直立展开；3. 瓶盖被妥善放置在指定区域；4. 桌面无散落扩香棒。",
    "normalized": {
      "taskId": "vn-import-000323",
      "title": "插入扩香棒",
      "description": "旋开香薰瓶的盖子并插入扩香棒。",
      "material": "插入扩香棒",
      "sop": ""
    },
    "materialCandidates": [
      "插入扩香棒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000324",
    "sourceSheet": "已分配A",
    "rowNumber": 325,
    "group": "material",
    "space": "已分配",
    "taskName": "关闭台灯开关",
    "description": "把台灯开关按到关闭位置。",
    "taskGoal": "1. 台灯开关已切换到关闭状态；2. 台灯保持在桌面指定位置且无开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000324",
      "title": "关闭台灯开关",
      "description": "把台灯开关按到关闭位置。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "台灯开关"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000325",
    "sourceSheet": "已分配A",
    "rowNumber": 326,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "拧紧护理液盖",
    "description": "把隐形眼镜护理液瓶盖旋紧并复位到位。",
    "taskGoal": "1. 护理液瓶盖已完全旋紧；2. 瓶子直立放置在指定区域；3. 台面无未封口液体容器残留。",
    "normalized": {
      "taskId": "vn-import-000325",
      "title": "拧紧护理液盖",
      "description": "把隐形眼镜护理液瓶盖旋紧并复位到位。",
      "material": "护理液盖",
      "sop": ""
    },
    "materialCandidates": [
      "护理液盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000326",
    "sourceSheet": "已分配A",
    "rowNumber": 327,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒入香料",
    "description": "旋开香料罐的盖子并把香料袋倒入香料罐。",
    "taskGoal": "1. 香料袋已拆封；2. 香料被倒入香料罐；3. 罐盖已重新旋紧；4. 空补充袋已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000326",
      "title": "倒入香料",
      "description": "旋开香料罐的盖子并把香料袋倒入香料罐。",
      "material": "香料",
      "sop": ""
    },
    "materialCandidates": [
      "香料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000327",
    "sourceSheet": "已分配A",
    "rowNumber": 328,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充抽纸盒",
    "description": "把未拆封的纸巾补充装拆开并放入抽取盒。",
    "taskGoal": "1. 补充装已拆封；2. 纸巾被正确放入抽取盒并可抽取；3. 盒盖已合上；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000327",
      "title": "补充抽纸盒",
      "description": "把未拆封的纸巾补充装拆开并放入抽取盒。",
      "material": "补充抽纸盒",
      "sop": ""
    },
    "materialCandidates": [
      "补充抽纸盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000328",
    "sourceSheet": "已分配A",
    "rowNumber": 329,
    "group": "ready",
    "space": "已分配",
    "taskName": "叠放购物袋",
    "description": "把可重复使用购物袋折叠并整齐叠放。",
    "taskGoal": "1. 购物袋被折叠成统一形状并叠放整齐；2. 折叠后的购物袋被放入指定收纳容器；3. 地面或台面无展开袋子残留。",
    "normalized": {
      "taskId": "vn-import-000328",
      "title": "叠放购物袋",
      "description": "把可重复使用购物袋折叠并整齐叠放。",
      "material": "叠放购物袋",
      "sop": ""
    },
    "materialCandidates": [
      "叠放购物袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000329",
    "sourceSheet": "已分配A",
    "rowNumber": 330,
    "group": "ready",
    "space": "已分配",
    "taskName": "贴上储物箱标签贴",
    "description": "撕下标签贴底纸并贴到储物箱上。",
    "taskGoal": "1. 标签贴纸已剥离并贴在收纳箱指定位置；2. 标签平整无翘边；3. 底纸已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000329",
      "title": "贴上储物箱标签贴",
      "description": "撕下标签贴底纸并贴到储物箱上。",
      "material": "贴上储物箱标签贴",
      "sop": ""
    },
    "materialCandidates": [
      "贴上储物箱标签贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000330",
    "sourceSheet": "已分配A",
    "rowNumber": 331,
    "group": "ready",
    "space": "已分配",
    "taskName": "挂上线缆标识牌",
    "description": "把线缆绕好并挂上线缆标识牌。",
    "taskGoal": "1. 标识牌已从底板剥离并固定在线缆指定位置；2. 线缆标识清晰且不易滑动；3. 底板废弃物已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000330",
      "title": "挂上线缆标识牌",
      "description": "把线缆绕好并挂上线缆标识牌。",
      "material": "挂上线缆标识牌",
      "sop": ""
    },
    "materialCandidates": [
      "挂上线缆标识牌"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000331",
    "sourceSheet": "已分配A",
    "rowNumber": 332,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧收纳罐盖",
    "description": "把收纳罐盖旋紧并整理好。",
    "taskGoal": "1. 罐盖已完全旋紧；2. 收纳罐直立放置在指定区域；3. 台面无未封口容器残留。",
    "normalized": {
      "taskId": "vn-import-000331",
      "title": "拧紧收纳罐盖",
      "description": "把收纳罐盖旋紧并整理好。",
      "material": "罐盖",
      "sop": ""
    },
    "materialCandidates": [
      "罐盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000332",
    "sourceSheet": "已分配A",
    "rowNumber": 333,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳工作手套",
    "description": "把工作手套折叠并整齐叠放。",
    "taskGoal": "1. 手套按左右配对并折叠整齐；2. 折叠后的手套放入指定收纳盒或抽屉；3. 台面无展开手套残留。",
    "normalized": {
      "taskId": "vn-import-000332",
      "title": "收纳工作手套",
      "description": "把工作手套折叠并整齐叠放。",
      "material": "工作手套",
      "sop": ""
    },
    "materialCandidates": [
      "工作手套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000333",
    "sourceSheet": "已分配A",
    "rowNumber": 334,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧紧盐罐顶盖",
    "description": "把盐罐顶盖旋紧并复位到位。",
    "taskGoal": "1. 顶盖已完全旋紧并固定；2. 盐罐直立放置在指定区域；3. 台面无未旋紧顶盖状态残留。",
    "normalized": {
      "taskId": "vn-import-000333",
      "title": "拧紧盐罐顶盖",
      "description": "把盐罐顶盖旋紧并复位到位。",
      "material": "盐罐顶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盐罐顶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000334",
    "sourceSheet": "已分配A",
    "rowNumber": 335,
    "group": "ready",
    "space": "已分配",
    "taskName": "清理胶带残留",
    "description": "把包裹上的胶带残留撕下并清理干净。",
    "taskGoal": "1. 可见的胶带残留已被移除并集中放置在垃圾区；2. 盒面与边缘无松散胶带翘起；3. 开封区域保持整洁可用。",
    "normalized": {
      "taskId": "vn-import-000334",
      "title": "清理胶带残留",
      "description": "把包裹上的胶带残留撕下并清理干净。",
      "material": "胶带残留",
      "sop": ""
    },
    "materialCandidates": [
      "胶带残留"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000335",
    "sourceSheet": "已分配A",
    "rowNumber": 336,
    "group": "ready",
    "space": "已分配",
    "taskName": "锁上喷雾瓶扳机锁",
    "description": "把喷雾瓶扳机锁拨到锁定位置。",
    "taskGoal": "1. 扳机锁已切换到锁定状态且不可按压喷射；2. 喷雾瓶直立放置在指定区域；3. 周围无未锁定喷雾瓶状态残留。",
    "normalized": {
      "taskId": "vn-import-000335",
      "title": "锁上喷雾瓶扳机锁",
      "description": "把喷雾瓶扳机锁拨到锁定位置。",
      "material": "锁上喷雾瓶扳机锁",
      "sop": ""
    },
    "materialCandidates": [
      "锁上喷雾瓶扳机锁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000336",
    "sourceSheet": "已分配A",
    "rowNumber": 337,
    "group": "ready",
    "space": "已分配",
    "taskName": "扣好量勺环扣",
    "description": "把量勺环扣扣合并复位。",
    "taskGoal": "1. 量勺环扣已扣合闭合；2. 量勺整理成一串并放置在指定区域；3. 台面无散落单个量勺残留。",
    "normalized": {
      "taskId": "vn-import-000336",
      "title": "扣好量勺环扣",
      "description": "把量勺环扣扣合并复位。",
      "material": "量勺环扣",
      "sop": ""
    },
    "materialCandidates": [
      "量勺环扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000337",
    "sourceSheet": "已分配A",
    "rowNumber": 338,
    "group": "ready",
    "space": "已分配",
    "taskName": "插回吸管",
    "description": "把吸管插回杯盖并复位到位。",
    "taskGoal": "1. 吸管已插入杯盖并到位；2. 杯盖与杯体处于可正常使用状态；3. 台面无分散吸管或杯盖配件残留。",
    "normalized": {
      "taskId": "vn-import-000337",
      "title": "插回吸管",
      "description": "把吸管插回杯盖并复位到位。",
      "material": "插回吸管",
      "sop": ""
    },
    "materialCandidates": [
      "插回吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000338",
    "sourceSheet": "已分配A",
    "rowNumber": 339,
    "group": "ready",
    "space": "已分配",
    "taskName": "挂起围裙",
    "description": "把围裙系好并挂起来收纳。",
    "taskGoal": "1. 围裙系带已整理并系结固定；2. 围裙已挂到指定挂钩并收纳整齐；3. 台面或椅背无围裙残留。",
    "normalized": {
      "taskId": "vn-import-000338",
      "title": "挂起围裙",
      "description": "把围裙系好并挂起来收纳。",
      "material": "挂起围裙",
      "sop": ""
    },
    "materialCandidates": [
      "挂起围裙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000339",
    "sourceSheet": "已分配A",
    "rowNumber": 340,
    "group": "ready",
    "space": "已分配",
    "taskName": "夹入绕线夹",
    "description": "把耳机线绕好并夹入绕线夹收纳。",
    "taskGoal": "1. 耳机线缆已解开并绕成线圈；2. 线圈用绕线夹固定且不松散；3. 耳机放置在指定区域；4. 桌面无散落线缆残留。",
    "normalized": {
      "taskId": "vn-import-000339",
      "title": "夹入绕线夹",
      "description": "把耳机线绕好并夹入绕线夹收纳。",
      "material": "夹入绕线夹",
      "sop": ""
    },
    "materialCandidates": [
      "夹入绕线夹"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000340",
    "sourceSheet": "已分配A",
    "rowNumber": 341,
    "group": "ready",
    "space": "已分配",
    "taskName": "更换夜灯电池",
    "description": "给LED小夜灯安装电池。",
    "taskGoal": "1. 纽扣电池已正确装入；2. 电池仓盖已合上并固定；3. 周围无散落电池或包装残留；4. 小夜灯处于可使用状态。",
    "normalized": {
      "taskId": "vn-import-000340",
      "title": "更换夜灯电池",
      "description": "给LED小夜灯安装电池。",
      "material": "夜灯电池",
      "sop": ""
    },
    "materialCandidates": [
      "夜灯电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000341",
    "sourceSheet": "已分配A",
    "rowNumber": 342,
    "group": "material",
    "space": "已分配",
    "taskName": "更换落地灯灯泡",
    "description": "把落地灯灯泡旋入并更换好。",
    "taskGoal": "1. 灯泡已旋入并固定到位；2. 灯具处于可正常使用状态；3. 周围无散落灯泡或包装残留。",
    "normalized": {
      "taskId": "vn-import-000341",
      "title": "更换落地灯灯泡",
      "description": "把落地灯灯泡旋入并更换好。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "落地灯灯泡"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000342",
    "sourceSheet": "已分配A",
    "rowNumber": 343,
    "group": "ready",
    "space": "已分配",
    "taskName": "贴上充电器标签",
    "description": "把充电器标签粘贴到对应位置。",
    "taskGoal": "1. 标签已贴到指定充电器或线缆上且贴合平整；2. 底纸已移至垃圾区；3. 桌面无散落标签或贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000342",
      "title": "贴上充电器标签",
      "description": "把充电器标签粘贴到对应位置。",
      "material": "贴上充电器标签",
      "sop": ""
    },
    "materialCandidates": [
      "贴上充电器标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000343",
    "sourceSheet": "已分配A",
    "rowNumber": 344,
    "group": "ready",
    "space": "已分配",
    "taskName": "拉上枕套拉链",
    "description": "把枕套拉链拉上并闭合好。",
    "taskGoal": "1. 枕套拉链已完全拉合关闭；2. 枕套边缘平整且枕芯不外露；3. 床面无打开枕套状态残留。",
    "normalized": {
      "taskId": "vn-import-000343",
      "title": "拉上枕套拉链",
      "description": "把枕套拉链拉上并闭合好。",
      "material": "拉上枕套拉链",
      "sop": ""
    },
    "materialCandidates": [
      "拉上枕套拉链"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000344",
    "sourceSheet": "已分配A",
    "rowNumber": 345,
    "group": "ready",
    "space": "已分配",
    "taskName": "折叠收纳睡衣",
    "description": "把睡衣纽扣扣好并折叠收纳。",
    "taskGoal": "1. 纽扣已扣好且衣物整理平整；2. 睡衣已折叠成统一形状并放置在指定区域；3. 床面或椅面无展开睡衣残留。",
    "normalized": {
      "taskId": "vn-import-000344",
      "title": "折叠收纳睡衣",
      "description": "把睡衣纽扣扣好并折叠收纳。",
      "material": "睡衣",
      "sop": ""
    },
    "materialCandidates": [
      "睡衣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000345",
    "sourceSheet": "已分配A",
    "rowNumber": 346,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "拧紧橄榄油瓶盖",
    "description": "把橄榄油瓶盖旋紧并封好。",
    "taskGoal": "1. 瓶盖已完全旋紧并密封；2. 油瓶直立放置在指定区域；3. 台面无未封口容器状态残留。",
    "normalized": {
      "taskId": "vn-import-000345",
      "title": "拧紧橄榄油瓶盖",
      "description": "把橄榄油瓶盖旋紧并封好。",
      "material": "橄榄油瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "橄榄油瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000346",
    "sourceSheet": "已分配A",
    "rowNumber": 347,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充餐巾纸",
    "description": "把未拆封的餐巾纸拆开并放入餐巾盒。",
    "taskGoal": "1. 补充装已拆封；2. 餐巾纸已放入餐巾盒并可抽取；3. 餐巾盒恢复关闭或复位状态；4. 空包装已移至垃圾区且台面无残留。",
    "normalized": {
      "taskId": "vn-import-000346",
      "title": "补充餐巾纸",
      "description": "把未拆封的餐巾纸拆开并放入餐巾盒。",
      "material": "补充餐巾纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充餐巾纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000347",
    "sourceSheet": "已分配A",
    "rowNumber": 348,
    "group": "ready",
    "space": "已分配",
    "taskName": "插上手机充电线",
    "description": "把手机充电线插头插入对应接口并连接好。",
    "taskGoal": "1. 充电线已插入电源端并连接到设备端口；2. 设备处于明确的充电就绪或充电状态；3. 桌面无散落插头悬空状态残留。",
    "normalized": {
      "taskId": "vn-import-000347",
      "title": "插上手机充电线",
      "description": "把手机充电线插头插入对应接口并连接好。",
      "material": "插上手机充电线",
      "sop": ""
    },
    "materialCandidates": [
      "插上手机充电线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000348",
    "sourceSheet": "已分配A",
    "rowNumber": 349,
    "group": "ready",
    "space": "已分配",
    "taskName": "扣好饼干罐扣盖",
    "description": "把饼干罐扣盖扣紧并合好。",
    "taskGoal": "1. 罐盖已合上并扣合到位；2. 罐口处于明确封闭状态；3. 桌面无半开罐子状态残留。",
    "normalized": {
      "taskId": "vn-import-000348",
      "title": "扣好饼干罐扣盖",
      "description": "把饼干罐扣盖扣紧并合好。",
      "material": "饼干罐扣盖",
      "sop": ""
    },
    "materialCandidates": [
      "饼干罐扣盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000349",
    "sourceSheet": "已分配A",
    "rowNumber": 350,
    "group": "ready",
    "space": "已分配",
    "taskName": "撕下湿巾封口贴",
    "description": "撕开湿巾封口贴并把封口贴重新贴回。",
    "taskGoal": "1. 封口贴已复贴并压实使开口封闭；2. 边缘无起翘且贴合牢固；3. 周围无散落贴纸碎片残留。",
    "normalized": {
      "taskId": "vn-import-000349",
      "title": "撕下湿巾封口贴",
      "description": "撕开湿巾封口贴并把封口贴重新贴回。",
      "material": "撕下湿巾封口贴",
      "sop": ""
    },
    "materialCandidates": [
      "撕下湿巾封口贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000350",
    "sourceSheet": "已分配A",
    "rowNumber": 351,
    "group": "ready",
    "space": "已分配",
    "taskName": "更换鼠标电池",
    "description": "给无线鼠标更换电池。",
    "taskGoal": "1. 电池已正确装入且电池盖已关闭固定；2. 鼠标处于可正常使用状态；3. 桌面无散落电池或小盖件残留。",
    "normalized": {
      "taskId": "vn-import-000350",
      "title": "更换鼠标电池",
      "description": "给无线鼠标更换电池。",
      "material": "鼠标电池",
      "sop": ""
    },
    "materialCandidates": [
      "鼠标电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000351",
    "sourceSheet": "已分配A",
    "rowNumber": 352,
    "group": "ready",
    "space": "已分配",
    "taskName": "更换纸巾卷",
    "description": "把新的纸巾卷装到纸巾架上。",
    "taskGoal": "1. 新纸巾卷已安装到纸巾架并可顺畅抽取；2. 外包装或旧纸筒已移至垃圾区；3. 台面无散落包装残留。",
    "normalized": {
      "taskId": "vn-import-000351",
      "title": "更换纸巾卷",
      "description": "把新的纸巾卷装到纸巾架上。",
      "material": "纸巾卷",
      "sop": ""
    },
    "materialCandidates": [
      "纸巾卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000352",
    "sourceSheet": "已分配A",
    "rowNumber": 353,
    "group": "ready",
    "space": "已分配",
    "taskName": "铺上垃圾袋套",
    "description": "把垃圾袋套入垃圾桶并铺好桶沿。",
    "taskGoal": "1. 垃圾袋已完整套入桶内并包覆桶沿；2. 袋口固定且不易滑落；3. 垃圾桶处于可正常使用的就绪状态。",
    "normalized": {
      "taskId": "vn-import-000352",
      "title": "铺上垃圾袋套",
      "description": "把垃圾袋套入垃圾桶并铺好桶沿。",
      "material": "铺上垃圾袋套",
      "sop": ""
    },
    "materialCandidates": [
      "铺上垃圾袋套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000353",
    "sourceSheet": "已分配A",
    "rowNumber": 354,
    "group": "ready",
    "space": "已分配",
    "taskName": "剥掉蒜瓣备菜",
    "description": "把蒜瓣剥皮并整理成备菜状态。",
    "taskGoal": "1. 蒜瓣已剥皮并集中放入碗内；2. 蒜皮已移至垃圾区；3. 台面无散落蒜皮残留。",
    "normalized": {
      "taskId": "vn-import-000353",
      "title": "剥掉蒜瓣备菜",
      "description": "把蒜瓣剥皮并整理成备菜状态。",
      "material": "剥掉蒜瓣备菜",
      "sop": ""
    },
    "materialCandidates": [
      "剥掉蒜瓣备菜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000354",
    "sourceSheet": "已分配A",
    "rowNumber": 355,
    "group": "ready",
    "space": "已分配",
    "taskName": "给盐瓶加盐",
    "description": "给盐瓶补充食盐并把瓶盖旋紧。",
    "taskGoal": "1. 盐已补充到盐瓶且无外溢；2. 盐瓶盖已旋紧或扣合到位；3. 台面无散落盐粒与包装残留。",
    "normalized": {
      "taskId": "vn-import-000354",
      "title": "给盐瓶加盐",
      "description": "给盐瓶补充食盐并把瓶盖旋紧。",
      "material": "给盐瓶加盐",
      "sop": ""
    },
    "materialCandidates": [
      "给盐瓶加盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000355",
    "sourceSheet": "已分配A",
    "rowNumber": 356,
    "group": "ready",
    "space": "已分配",
    "taskName": "撕下粘毛滚筒外层",
    "description": "撕下粘毛滚筒外层并换到新一层。",
    "taskGoal": "1. 已用外层纸已撕除并移至垃圾区；2. 滚筒表面露出新的可用层；3. 周边无散落废纸残留。",
    "normalized": {
      "taskId": "vn-import-000355",
      "title": "撕下粘毛滚筒外层",
      "description": "撕下粘毛滚筒外层并换到新一层。",
      "material": "撕下粘毛滚筒外层",
      "sop": ""
    },
    "materialCandidates": [
      "撕下粘毛滚筒外层"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000356",
    "sourceSheet": "已分配A",
    "rowNumber": 357,
    "group": "ready",
    "space": "已分配",
    "taskName": "给纸巾盒补纸",
    "description": "给纸巾盒补充纸巾并把纸巾整理好。",
    "taskGoal": "1. 新纸巾已放入纸巾盒并可顺畅抽取；2. 空包装已移至垃圾区；3. 纸巾盒处于关闭或复位状态且台面整洁。",
    "normalized": {
      "taskId": "vn-import-000356",
      "title": "给纸巾盒补纸",
      "description": "给纸巾盒补充纸巾并把纸巾整理好。",
      "material": "给纸巾盒补纸",
      "sop": ""
    },
    "materialCandidates": [
      "给纸巾盒补纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000357",
    "sourceSheet": "已分配A",
    "rowNumber": 358,
    "group": "ready",
    "space": "已分配",
    "taskName": "打结厨余垃圾袋",
    "description": "把厨余垃圾袋袋口打结封好。",
    "taskGoal": "1. 垃圾袋已打结封口且袋口不外翻；2. 袋内垃圾不外露且便于搬运；3. 周边无散落垃圾或打开袋口状态残留。",
    "normalized": {
      "taskId": "vn-import-000357",
      "title": "打结厨余垃圾袋",
      "description": "把厨余垃圾袋袋口打结封好。",
      "material": "打结厨余垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "打结厨余垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000358",
    "sourceSheet": "已分配A",
    "rowNumber": 359,
    "group": "material",
    "space": "已分配",
    "taskName": "叠放浴巾",
    "description": "把浴巾折叠并整齐叠放。",
    "taskGoal": "1. 所有浴巾已折叠成大致一致的大小；2. 折叠后的浴巾整齐叠放在置物架/台面指定区域；3. 椅子/台面上不再遗留展开的浴巾。",
    "normalized": {
      "taskId": "vn-import-000358",
      "title": "叠放浴巾",
      "description": "把浴巾折叠并整齐叠放。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "叠放浴巾"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000359",
    "sourceSheet": "已分配A",
    "rowNumber": 360,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开纸盒牛奶",
    "description": "打开纸盒牛奶的倒口。",
    "taskGoal": "1. 纸盒牛奶的倒口已打开形成可倒出的开口；2. 纸盒保持直立且结构完好，无明显破损。",
    "normalized": {
      "taskId": "vn-import-000359",
      "title": "打开纸盒牛奶",
      "description": "打开纸盒牛奶的倒口。",
      "material": "纸盒牛奶",
      "sop": ""
    },
    "materialCandidates": [
      "纸盒牛奶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000360",
    "sourceSheet": "已分配A",
    "rowNumber": 361,
    "group": "ready",
    "space": "已分配",
    "taskName": "按下遥控器",
    "description": "按下遥控器电源键。",
    "taskGoal": "1. 遥控器上的电源键已被按下；2. 被控设备进入开启或唤醒状态（如指示灯/屏幕点亮）。",
    "normalized": {
      "taskId": "vn-import-000360",
      "title": "按下遥控器",
      "description": "按下遥控器电源键。",
      "material": "遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000361",
    "sourceSheet": "已分配A",
    "rowNumber": 362,
    "group": "ready",
    "space": "已分配",
    "taskName": "挤出牙刷",
    "description": "把牙膏挤到牙刷上。",
    "taskGoal": "1. 牙刷刷毛上有适量牙膏；2. 牙膏盖已盖回并固定到位；3. 牙膏与牙刷位于洗手台上可直接取用的位置。",
    "normalized": {
      "taskId": "vn-import-000361",
      "title": "挤出牙刷",
      "description": "把牙膏挤到牙刷上。",
      "material": "挤出牙刷",
      "sop": ""
    },
    "materialCandidates": [
      "挤出牙刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000362",
    "sourceSheet": "已分配A",
    "rowNumber": 363,
    "group": "ready",
    "space": "已分配",
    "taskName": "剥皮橙子",
    "description": "把橙子剥皮并取出果肉。",
    "taskGoal": "1. 橙子外皮已被去除，果肉可直接食用；2. 果皮与残渣被集中放置在盘边或垃圾容器中；3. 果肉未与果皮混放。",
    "normalized": {
      "taskId": "vn-import-000362",
      "title": "剥皮橙子",
      "description": "把橙子剥皮并取出果肉。",
      "material": "剥皮橙子",
      "sop": ""
    },
    "materialCandidates": [
      "剥皮橙子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000363",
    "sourceSheet": "已分配A",
    "rowNumber": 364,
    "group": "ready",
    "space": "已分配",
    "taskName": "打开汽水瓶盖",
    "description": "旋开汽水瓶的瓶盖。",
    "taskGoal": "1. 汽水瓶瓶盖已旋开并与瓶口分离；2. 瓶口处于开启状态，可直接饮用或倒出；3. 瓶盖被保留并放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000363",
      "title": "打开汽水瓶盖",
      "description": "旋开汽水瓶的瓶盖。",
      "material": "汽水瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "汽水瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000364",
    "sourceSheet": "已分配A",
    "rowNumber": 365,
    "group": "ready",
    "space": "已分配",
    "taskName": "剥壳煮鸡蛋",
    "description": "把煮鸡蛋剥壳并取出鸡蛋。",
    "taskGoal": "1. 鸡蛋壳已全部剥离；2. 鸡蛋主体保持完整可食用；3. 蛋壳碎片已集中放置在纸巾或指定容器中。",
    "normalized": {
      "taskId": "vn-import-000364",
      "title": "剥壳煮鸡蛋",
      "description": "把煮鸡蛋剥壳并取出鸡蛋。",
      "material": "剥壳煮鸡蛋",
      "sop": ""
    },
    "materialCandidates": [
      "剥壳煮鸡蛋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000365",
    "sourceSheet": "已分配A",
    "rowNumber": 366,
    "group": "ready",
    "space": "已分配",
    "taskName": "挤出番茄酱包",
    "description": "把番茄酱从酱料包挤出。",
    "taskGoal": "1. 番茄酱已从小包挤出并落在盘中/小碟或食物指定区域；2. 番茄酱未大量溢出到盘外；3. 空酱包已放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000365",
      "title": "挤出番茄酱包",
      "description": "把番茄酱从酱料包挤出。",
      "material": "挤出番茄酱包",
      "sop": ""
    },
    "materialCandidates": [
      "挤出番茄酱包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000366",
    "sourceSheet": "已分配A",
    "rowNumber": 367,
    "group": "ready",
    "space": "已分配",
    "taskName": "连接乐高积木",
    "description": "把两块乐高积木拼接在一起。",
    "taskGoal": "1. 两块积木已正确对齐并牢固拼接；2. 凸点与孔位完全咬合，连接处无明显缝隙；3. 拼接后的积木保持在桌面可取用位置。",
    "normalized": {
      "taskId": "vn-import-000366",
      "title": "连接乐高积木",
      "description": "把两块乐高积木拼接在一起。",
      "material": "连接乐高积木",
      "sop": ""
    },
    "materialCandidates": [
      "连接乐高积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000367",
    "sourceSheet": "已分配A",
    "rowNumber": 368,
    "group": "ready",
    "space": "已分配",
    "taskName": "拉开易拉罐",
    "description": "拉起易拉罐拉环打开罐口。",
    "taskGoal": "1. 易拉罐拉环已拉起并打开罐口；2. 罐口完全开启且拉环仍与罐盖连接；3. 易拉罐保持直立且未明显外溢。",
    "normalized": {
      "taskId": "vn-import-000367",
      "title": "拉开易拉罐",
      "description": "拉起易拉罐拉环打开罐口。",
      "material": "易拉罐",
      "sop": ""
    },
    "materialCandidates": [
      "易拉罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000368",
    "sourceSheet": "已分配A",
    "rowNumber": 369,
    "group": "ready",
    "space": "已分配",
    "taskName": "拧干抹布",
    "description": "把抹布拧干并沥水。",
    "taskGoal": "1. 抹布被拧干至滴水显著减少；2. 抹布被放置/挂放在沥水架或指定位置；3. 水槽周边未遗留大量积水。",
    "normalized": {
      "taskId": "vn-import-000368",
      "title": "拧干抹布",
      "description": "把抹布拧干并沥水。",
      "material": "拧干抹布",
      "sop": ""
    },
    "materialCandidates": [
      "拧干抹布"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000369",
    "sourceSheet": "已分配A",
    "rowNumber": 370,
    "group": "ready",
    "space": "已分配",
    "taskName": "挤出唇膏",
    "description": "旋转唇膏底座把膏体旋出。",
    "taskGoal": "1. 唇膏膏体已旋出到可使用高度；2. 旋转机构停止稳定，膏体未过度旋出；3. 外盖被保留并放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000369",
      "title": "挤出唇膏",
      "description": "旋转唇膏底座把膏体旋出。",
      "material": "挤出唇膏",
      "sop": ""
    },
    "materialCandidates": [
      "挤出唇膏"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000370",
    "sourceSheet": "已分配A",
    "rowNumber": 371,
    "group": "ready",
    "space": "已分配",
    "taskName": "剥壳花生",
    "description": "把花生剥壳并取出花生仁。",
    "taskGoal": "1. 花生壳已被打开，花生仁完整取出；2. 花生仁被放入指定容器中；3. 花生壳碎片与花生仁分开放置并保持整洁。",
    "normalized": {
      "taskId": "vn-import-000370",
      "title": "剥壳花生",
      "description": "把花生剥壳并取出花生仁。",
      "material": "剥壳花生",
      "sop": ""
    },
    "materialCandidates": [
      "剥壳花生"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000371",
    "sourceSheet": "已分配A",
    "rowNumber": 372,
    "group": "ready",
    "space": "已分配",
    "taskName": "掰开巧克力",
    "description": "把巧克力掰成小块并取出一块。",
    "taskGoal": "1. 巧克力沿分割线掰下至少一小块；2. 掰下的巧克力块完整放置在盘中/指定区域；3. 剩余巧克力保持整齐，未碎裂成多块。",
    "normalized": {
      "taskId": "vn-import-000371",
      "title": "掰开巧克力",
      "description": "把巧克力掰成小块并取出一块。",
      "material": "掰开巧克力",
      "sop": ""
    },
    "materialCandidates": [
      "掰开巧克力"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000372",
    "sourceSheet": "已分配A",
    "rowNumber": 373,
    "group": "ready",
    "space": "已分配",
    "taskName": "拉开化妆包/笔袋",
    "description": "把化妆包/笔袋拉链拉开。",
    "taskGoal": "1. 拉链已从闭合状态拉至完全打开；2. 袋口可清晰打开并露出内部空间；3. 拉链头停在打开端位置。",
    "normalized": {
      "taskId": "vn-import-000372",
      "title": "拉开化妆包/笔袋",
      "description": "把化妆包/笔袋拉链拉开。",
      "material": "化妆包/笔袋",
      "sop": ""
    },
    "materialCandidates": [
      "化妆包/笔袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000373",
    "sourceSheet": "已分配A",
    "rowNumber": 374,
    "group": "ready",
    "space": "已分配",
    "taskName": "撕下便签本",
    "description": "把便签从便签本上撕下。",
    "taskGoal": "1. 便签本最上面一页已沿胶边完整撕下；2. 撕下的便签纸保持完整平整，可直接书写使用；3. 便签本剩余页面保持整齐，未出现明显撕裂。",
    "normalized": {
      "taskId": "vn-import-000373",
      "title": "撕下便签本",
      "description": "把便签从便签本上撕下。",
      "material": "撕下便签本",
      "sop": ""
    },
    "materialCandidates": [
      "撕下便签本"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000374",
    "sourceSheet": "已分配A",
    "rowNumber": 375,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳积木",
    "description": "把地面散放的积木收拢并放入收纳箱。",
    "taskGoal": "1）积木全部在收纳箱内且无外溢；2）地面无散落积木且可用区域无多余物体残留；3）收纳箱放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000374",
      "title": "收纳积木",
      "description": "把地面散放的积木收拢并放入收纳箱。",
      "material": "积木",
      "sop": ""
    },
    "materialCandidates": [
      "积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000375",
    "sourceSheet": "已分配A",
    "rowNumber": 376,
    "group": "material",
    "space": "已分配",
    "taskName": "摆放饮料瓶",
    "description": "把饮料瓶从桌面或冷藏区移到台面指定区域。",
    "taskGoal": "1）饮料瓶位于台面指定区域且稳定放置；2）桌面或冷藏区无遗留饮料瓶且无散落物；3）台面指定区域周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000375",
      "title": "摆放饮料瓶",
      "description": "把饮料瓶从桌面或冷藏区移到台面指定区域。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "饮料瓶"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000376",
    "sourceSheet": "已分配A",
    "rowNumber": 377,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回薯片",
    "description": "把薯片从桌面移到零食区。",
    "taskGoal": "1）薯片位于零食区且稳定放置；2）桌面无遗留薯片且无散落物；3）零食区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000376",
      "title": "放回薯片",
      "description": "把薯片从桌面移到零食区。",
      "material": "薯片",
      "sop": ""
    },
    "materialCandidates": [
      "薯片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000377",
    "sourceSheet": "已分配A",
    "rowNumber": 378,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回面包",
    "description": "把面包从桌面移到面包收纳区。",
    "taskGoal": "1）面包位于面包收纳区且稳定放置；2）桌面无遗留面包且无散落物；3）面包收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000377",
      "title": "放回面包",
      "description": "把面包从桌面移到面包收纳区。",
      "material": "面包",
      "sop": ""
    },
    "materialCandidates": [
      "面包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000378",
    "sourceSheet": "已分配A",
    "rowNumber": 379,
    "group": "ready",
    "space": "已分配",
    "taskName": "折叠摆放毛巾",
    "description": "把毛巾从椅子或台面移到毛巾架/收纳篮。",
    "taskGoal": "1）毛巾位于毛巾架/收纳篮且稳定放置；2）椅子或台面无遗留毛巾且无散落物；3）毛巾架/收纳篮周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000378",
      "title": "折叠摆放毛巾",
      "description": "把毛巾从椅子或台面移到毛巾架/收纳篮。",
      "material": "毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000379",
    "sourceSheet": "已分配A",
    "rowNumber": 380,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理鞋柜鞋子",
    "description": "把门口或鞋柜附近的鞋子整理并归位到鞋柜分区。",
    "taskGoal": "1）鞋子已按类别或分区放入鞋柜且摆放整齐；2）门口与鞋柜周边无散落鞋子且通道清空；3）鞋柜门关闭且柜内无外溢物品；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000379",
      "title": "整理鞋柜鞋子",
      "description": "把门口或鞋柜附近的鞋子整理并归位到鞋柜分区。",
      "material": "鞋柜鞋子",
      "sop": ""
    },
    "materialCandidates": [
      "鞋柜鞋子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000380",
    "sourceSheet": "已分配A",
    "rowNumber": 381,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放可乐",
    "description": "把可乐罐/瓶从桌面或冷藏区移到饮料放置区。",
    "taskGoal": "1）可乐罐/瓶位于饮料放置区且稳定放置；2）桌面或冷藏区无遗留可乐罐/瓶且无散落物；3）饮料放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000380",
      "title": "摆放可乐",
      "description": "把可乐罐/瓶从桌面或冷藏区移到饮料放置区。",
      "material": "可乐",
      "sop": ""
    },
    "materialCandidates": [
      "可乐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000381",
    "sourceSheet": "已分配A",
    "rowNumber": 382,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳美妆工具",
    "description": "把梳妆台散放的细长美妆工具（化妆刷/眉笔）收拢并放入笔筒/收纳杯。",
    "taskGoal": "1）细长美妆工具（化妆刷/眉笔）全部在笔筒/收纳杯内且无外溢；2）梳妆台无散落细长美妆工具（化妆刷/眉笔）且可用区域无多余物体残留；3）笔筒/收纳杯放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000381",
      "title": "收纳美妆工具",
      "description": "把梳妆台散放的细长美妆工具（化妆刷/眉笔）收拢并放入笔筒/收纳杯。",
      "material": "美妆工具",
      "sop": ""
    },
    "materialCandidates": [
      "美妆工具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000382",
    "sourceSheet": "已分配A",
    "rowNumber": 383,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充纸品",
    "description": "把便携卷纸/迷你抽纸从台面移到纸品收纳位。",
    "taskGoal": "1）便携卷纸/迷你抽纸位于纸品收纳位且稳定放置；2）台面无遗留便携卷纸/迷你抽纸且无散落物；3）纸品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000382",
      "title": "补充纸品",
      "description": "把便携卷纸/迷你抽纸从台面移到纸品收纳位。",
      "material": "补充纸品",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000383",
    "sourceSheet": "已分配A",
    "rowNumber": 384,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回杯子",
    "description": "把杯子（保温杯/马克杯）从桌面移到杯架/水杯区。",
    "taskGoal": "1）杯子（保温杯/马克杯）位于杯架/水杯区且稳定放置；2）桌面无遗留杯子（保温杯/马克杯）且无散落物；3）杯架/水杯区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000383",
      "title": "放回杯子",
      "description": "把杯子（保温杯/马克杯）从桌面移到杯架/水杯区。",
      "material": "杯子",
      "sop": ""
    },
    "materialCandidates": [
      "杯子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000384",
    "sourceSheet": "已分配A",
    "rowNumber": 385,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回调味瓶",
    "description": "把调味瓶从台面移到调料收纳区。",
    "taskGoal": "1）调味瓶位于调料收纳区且稳定放置；2）台面无遗留调味瓶且无散落物；3）调料收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000384",
      "title": "放回调味瓶",
      "description": "把调味瓶从台面移到调料收纳区。",
      "material": "调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000385",
    "sourceSheet": "已分配A",
    "rowNumber": 386,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回喷雾瓶",
    "description": "把便携喷雾瓶从梳妆台移到喷雾收纳位。",
    "taskGoal": "1）便携喷雾瓶位于喷雾收纳位且稳定放置；2）梳妆台无遗留便携喷雾瓶且无散落物；3）喷雾收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000385",
      "title": "放回喷雾瓶",
      "description": "把便携喷雾瓶从梳妆台移到喷雾收纳位。",
      "material": "喷雾瓶",
      "sop": ""
    },
    "materialCandidates": [
      "喷雾瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000386",
    "sourceSheet": "已分配A",
    "rowNumber": 387,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放易拉罐",
    "description": "把易拉罐饮料从桌面或冷藏区移到饮料放置区。",
    "taskGoal": "1）易拉罐饮料位于饮料放置区且稳定放置；2）桌面或冷藏区无遗留易拉罐饮料且无散落物；3）饮料放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000386",
      "title": "摆放易拉罐",
      "description": "把易拉罐饮料从桌面或冷藏区移到饮料放置区。",
      "material": "易拉罐",
      "sop": ""
    },
    "materialCandidates": [
      "易拉罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000387",
    "sourceSheet": "已分配A",
    "rowNumber": 388,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回零食盒",
    "description": "把长方形零食盒从桌面移到零食收纳区。",
    "taskGoal": "1）长方形零食盒位于零食收纳区且稳定放置；2）桌面无遗留长方形零食盒且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000387",
      "title": "放回零食盒",
      "description": "把长方形零食盒从桌面移到零食收纳区。",
      "material": "零食盒",
      "sop": ""
    },
    "materialCandidates": [
      "零食盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000388",
    "sourceSheet": "已分配A",
    "rowNumber": 389,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回药盒",
    "description": "把便携药盒从桌面移到药品收纳位。",
    "taskGoal": "1）便携药盒位于药品收纳位且稳定放置；2）桌面无遗留便携药盒且无散落物；3）药品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000388",
      "title": "放回药盒",
      "description": "把便携药盒从桌面移到药品收纳位。",
      "material": "药盒",
      "sop": ""
    },
    "materialCandidates": [
      "药盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000389",
    "sourceSheet": "已分配A",
    "rowNumber": 390,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回袋装薯片",
    "description": "把袋装薯片从桌面移到零食收纳区。",
    "taskGoal": "1）袋装薯片位于零食收纳区且稳定放置；2）桌面无遗留袋装薯片且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000389",
      "title": "放回袋装薯片",
      "description": "把袋装薯片从桌面移到零食收纳区。",
      "material": "袋装薯片",
      "sop": ""
    },
    "materialCandidates": [
      "袋装薯片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000390",
    "sourceSheet": "已分配A",
    "rowNumber": 391,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回袋装坚果",
    "description": "把袋装坚果从桌面移到零食收纳区。",
    "taskGoal": "1）袋装坚果位于零食收纳区且稳定放置；2）桌面无遗留袋装坚果且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000390",
      "title": "放回袋装坚果",
      "description": "把袋装坚果从桌面移到零食收纳区。",
      "material": "袋装坚果",
      "sop": ""
    },
    "materialCandidates": [
      "袋装坚果"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000391",
    "sourceSheet": "已分配A",
    "rowNumber": 392,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳美妆笔",
    "description": "把梳妆台散放的细杆美妆笔（眉笔/眼线笔）收拢并放入笔筒/收纳杯。",
    "taskGoal": "1）细杆美妆笔（眉笔/眼线笔）全部在笔筒/收纳杯内且无外溢；2）梳妆台无散落细杆美妆笔（眉笔/眼线笔）且可用区域无多余物体残留；3）笔筒/收纳杯放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000391",
      "title": "收纳美妆笔",
      "description": "把梳妆台散放的细杆美妆笔（眉笔/眼线笔）收拢并放入笔筒/收纳杯。",
      "material": "美妆笔",
      "sop": ""
    },
    "materialCandidates": [
      "美妆笔"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000392",
    "sourceSheet": "已分配A",
    "rowNumber": 393,
    "group": "material",
    "space": "已分配",
    "taskName": "收纳美妆蛋",
    "description": "把梳妆台散放的美妆蛋/粉扑收拢并放入化妆工具收纳盒。",
    "taskGoal": "1）美妆蛋/粉扑全部在化妆工具收纳盒内且无外溢；2）梳妆台无散落美妆蛋/粉扑且可用区域无多余物体残留；3）化妆工具收纳盒放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000392",
      "title": "收纳美妆蛋",
      "description": "把梳妆台散放的美妆蛋/粉扑收拢并放入化妆工具收纳盒。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "美妆蛋"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000393",
    "sourceSheet": "已分配A",
    "rowNumber": 394,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回桌面盆栽",
    "description": "把小盆栽（桌面绿植）从桌面移到窗台/指定位置。",
    "taskGoal": "1）小盆栽（桌面绿植）位于窗台/指定位置且稳定放置；2）桌面无遗留小盆栽（桌面绿植）且无散落物；3）窗台/指定位置周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000393",
      "title": "放回桌面盆栽",
      "description": "把小盆栽（桌面绿植）从桌面移到窗台/指定位置。",
      "material": "桌面盆栽",
      "sop": ""
    },
    "materialCandidates": [
      "桌面盆栽"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000394",
    "sourceSheet": "已分配A",
    "rowNumber": 395,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回袋装瓜子",
    "description": "把袋装瓜子从桌面移到零食收纳区。",
    "taskGoal": "1）袋装瓜子位于零食收纳区且稳定放置；2）桌面无遗留袋装瓜子且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000394",
      "title": "放回袋装瓜子",
      "description": "把袋装瓜子从桌面移到零食收纳区。",
      "material": "袋装瓜子",
      "sop": ""
    },
    "materialCandidates": [
      "袋装瓜子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000395",
    "sourceSheet": "已分配A",
    "rowNumber": 396,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回风油精",
    "description": "把小瓶风油精从桌面移到药品收纳位。",
    "taskGoal": "1）小瓶风油精位于药品收纳位且稳定放置；2）桌面无遗留小瓶风油精且无散落物；3）药品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000395",
      "title": "放回风油精",
      "description": "把小瓶风油精从桌面移到药品收纳位。",
      "material": "风油精",
      "sop": ""
    },
    "materialCandidates": [
      "风油精"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000396",
    "sourceSheet": "已分配A",
    "rowNumber": 397,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放矿泉水",
    "description": "把矿泉水水瓶从桌面移到饮用水放置区。",
    "taskGoal": "1）矿泉水水瓶位于饮用水放置区且稳定放置；2）桌面无遗留矿泉水水瓶且无散落物；3）饮用水放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000396",
      "title": "摆放矿泉水",
      "description": "把矿泉水水瓶从桌面移到饮用水放置区。",
      "material": "矿泉水",
      "sop": ""
    },
    "materialCandidates": [
      "矿泉水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000397",
    "sourceSheet": "已分配A",
    "rowNumber": 398,
    "group": "ready",
    "space": "已分配",
    "taskName": "叠放小方巾",
    "description": "把小方巾从台面整理折叠后放到毛巾叠放区。",
    "taskGoal": "1）小方巾已折叠并放在毛巾叠放区且叠放整齐；2）台面无遗留小方巾及相关物品且无散落物；3）毛巾叠放区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000397",
      "title": "叠放小方巾",
      "description": "把小方巾从台面整理折叠后放到毛巾叠放区。",
      "material": "叠放小方巾",
      "sop": ""
    },
    "materialCandidates": [
      "叠放小方巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000398",
    "sourceSheet": "已分配A",
    "rowNumber": 399,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆盘小蛋糕",
    "description": "把小蛋糕从台面移到盘子/托盘。",
    "taskGoal": "1）小蛋糕位于盘子/托盘且稳定放置；2）台面无遗留小蛋糕且无散落物；3）盘子/托盘周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000398",
      "title": "摆盘小蛋糕",
      "description": "把小蛋糕从台面移到盘子/托盘。",
      "material": "摆盘小蛋糕",
      "sop": ""
    },
    "materialCandidates": [
      "摆盘小蛋糕"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000399",
    "sourceSheet": "已分配A",
    "rowNumber": 400,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回手机到充电区",
    "description": "把手机从桌面移到充电区/固定摆放位。",
    "taskGoal": "1）手机位于充电区/固定摆放位且稳定放置；2）桌面无遗留手机且无散落物；3）充电区/固定摆放位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000399",
      "title": "放回手机到充电区",
      "description": "把手机从桌面移到充电区/固定摆放位。",
      "material": "手机、充电区",
      "sop": ""
    },
    "materialCandidates": [
      "手机",
      "充电区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000400",
    "sourceSheet": "已分配A",
    "rowNumber": 401,
    "group": "ready",
    "space": "已分配",
    "taskName": "放回小风扇",
    "description": "把便携小风扇从桌面移到固定摆放位。",
    "taskGoal": "1）便携小风扇位于固定摆放位且稳定放置；2）桌面无遗留便携小风扇且无散落物；3）固定摆放位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000400",
      "title": "放回小风扇",
      "description": "把便携小风扇从桌面移到固定摆放位。",
      "material": "小风扇",
      "sop": ""
    },
    "materialCandidates": [
      "小风扇"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000401",
    "sourceSheet": "已分配A",
    "rowNumber": 402,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放小夜灯",
    "description": "把床头小夜灯放到床头护栏或指定位置。",
    "taskGoal": "1）小夜灯位于床头护栏或指定位置且固定/放置稳定；2）床头区域无散落小夜灯及相关物品；3）床头可用区域清空且无散落物；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000401",
      "title": "摆放小夜灯",
      "description": "把床头小夜灯放到床头护栏或指定位置。",
      "material": "小夜灯",
      "sop": ""
    },
    "materialCandidates": [
      "小夜灯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000402",
    "sourceSheet": "已分配A",
    "rowNumber": 403,
    "group": "ready",
    "space": "已分配",
    "taskName": "取出酸奶到餐食区",
    "description": "把独立包装酸奶从冷藏区或台面移到餐食放置区。",
    "taskGoal": "1）独立包装酸奶位于餐食放置区且稳定放置；2）冷藏区或台面无遗留独立包装酸奶且无散落物；3）餐食放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000402",
      "title": "取出酸奶到餐食区",
      "description": "把独立包装酸奶从冷藏区或台面移到餐食放置区。",
      "material": "取出酸奶、餐食区",
      "sop": ""
    },
    "materialCandidates": [
      "取出酸奶",
      "餐食区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000403",
    "sourceSheet": "已分配A",
    "rowNumber": 404,
    "group": "ready",
    "space": "已分配",
    "taskName": "取出火腿肠",
    "description": "把独立包装火腿肠从冷藏区或台面移到餐食放置区。",
    "taskGoal": "1）独立包装火腿肠位于餐食放置区且稳定放置；2）冷藏区或台面无遗留独立包装火腿肠且无散落物；3）餐食放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000403",
      "title": "取出火腿肠",
      "description": "把独立包装火腿肠从冷藏区或台面移到餐食放置区。",
      "material": "取出火腿肠",
      "sop": ""
    },
    "materialCandidates": [
      "取出火腿肠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000404",
    "sourceSheet": "已分配A",
    "rowNumber": 405,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "收纳地面玩具",
    "description": "把地面散放的地面玩具收拢并放入收纳箱。",
    "taskGoal": "1）地面玩具全部在收纳箱内且无外溢；2）地面无散落地面玩具且可用区域无多余物体残留；3）收纳箱放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000404",
      "title": "收纳地面玩具",
      "description": "把地面散放的地面玩具收拢并放入收纳箱。",
      "material": "地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000405",
    "sourceSheet": "已分配A",
    "rowNumber": 406,
    "group": "ready",
    "space": "已分配",
    "taskName": "制作三明治",
    "description": "把面包和夹心食材组合成三明治并放到盘子上。",
    "taskGoal": "1）三明治已组合完成并放在盘子上且摆放稳定；2）夹心食材与面包的包装/容器关闭并放回指定位置；3）台面无散落食材或包装且关键可用区域清空；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000405",
      "title": "制作三明治",
      "description": "把面包和夹心食材组合成三明治并放到盘子上。",
      "material": "制作三明治",
      "sop": ""
    },
    "materialCandidates": [
      "制作三明治"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000406",
    "sourceSheet": "已分配A",
    "rowNumber": 407,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理桌面玩具",
    "description": "把桌面上散放的玩具收拢并放入桌面一侧的收纳区",
    "taskGoal": "1) 所有玩具位于收纳篮或收纳盒内或收纳区内；2) 桌面主要操作区域无散落玩具且无多余杂物；3) 收纳容器摆放平整且不遮挡桌面边缘",
    "normalized": {
      "taskId": "vn-import-000406",
      "title": "整理桌面玩具",
      "description": "把桌面上散放的玩具收拢并放入桌面一侧的收纳区",
      "material": "桌面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "桌面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000407",
    "sourceSheet": "已分配A",
    "rowNumber": 408,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放矿泉水瓶",
    "description": "把台面上散放的矿泉水瓶摆放到指定置物区",
    "taskGoal": "1) 所有矿泉水瓶位于指定置物区且直立放置；2) 台面主要操作区域无散落水瓶且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000407",
      "title": "摆放矿泉水瓶",
      "description": "把台面上散放的矿泉水瓶摆放到指定置物区",
      "material": "矿泉水瓶",
      "sop": ""
    },
    "materialCandidates": [
      "矿泉水瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000408",
    "sourceSheet": "已分配A",
    "rowNumber": 409,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放糖罐",
    "description": "把糖罐放到指定台面位置并摆正",
    "taskGoal": "1) 糖罐位于指定位置且放置稳定；2) 台面主要操作区域无散落容器且无多余杂物；3) 周边可开合容器均处于关闭状态",
    "normalized": {
      "taskId": "vn-import-000408",
      "title": "摆放糖罐",
      "description": "把糖罐放到指定台面位置并摆正",
      "material": "糖罐",
      "sop": ""
    },
    "materialCandidates": [
      "糖罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000409",
    "sourceSheet": "已分配A",
    "rowNumber": 410,
    "group": "material",
    "space": "已分配",
    "taskName": "收纳便签本",
    "description": "把台面上的便签本放入抽屉并关上抽屉",
    "taskGoal": "1) 便签本位于抽屉内且不外露；2) 抽屉完全关闭；3) 桌面主要操作区域无散落便签本且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000409",
      "title": "收纳便签本",
      "description": "把台面上的便签本放入抽屉并关上抽屉",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "便签本"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000410",
    "sourceSheet": "已分配A",
    "rowNumber": 411,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放咖啡罐",
    "description": "把咖啡罐放到指定置物区并摆正",
    "taskGoal": "1) 咖啡罐位于指定置物区且放置稳定；2) 台面主要操作区域无散落罐体且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000410",
      "title": "摆放咖啡罐",
      "description": "把咖啡罐放到指定置物区并摆正",
      "material": "咖啡罐",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000411",
    "sourceSheet": "已分配A",
    "rowNumber": 412,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放气泡水",
    "description": "把气泡水瓶放到指定置物区并摆正",
    "taskGoal": "1) 气泡水瓶位于指定置物区且直立放置；2) 台面主要操作区域无散落水瓶且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000411",
      "title": "摆放气泡水",
      "description": "把气泡水瓶放到指定置物区并摆正",
      "material": "气泡水",
      "sop": ""
    },
    "materialCandidates": [
      "气泡水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000412",
    "sourceSheet": "已分配A",
    "rowNumber": 413,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放薯片袋",
    "description": "把薯片袋放到零食收纳区并摆放整齐",
    "taskGoal": "1) 薯片袋位于零食收纳区内且放置稳定；2) 台面主要操作区域无散落零食且无多余杂物；3) 收纳区周边表面无散落物且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000412",
      "title": "摆放薯片袋",
      "description": "把薯片袋放到零食收纳区并摆放整齐",
      "material": "薯片袋",
      "sop": ""
    },
    "materialCandidates": [
      "薯片袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000413",
    "sourceSheet": "已分配A",
    "rowNumber": 414,
    "group": "ready",
    "space": "已分配",
    "taskName": "插入笔到笔筒",
    "description": "把桌面上的笔插入笔筒并摆放整齐",
    "taskGoal": "1) 所有笔位于笔筒内且插放稳定；2) 笔筒位于指定位置且摆放平整；3) 桌面主要操作区域无散落笔且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000413",
      "title": "插入笔到笔筒",
      "description": "把桌面上的笔插入笔筒并摆放整齐",
      "material": "插入笔、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "插入笔",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000414",
    "sourceSheet": "已分配A",
    "rowNumber": 415,
    "group": "ready",
    "space": "已分配",
    "taskName": "归位遥控器",
    "description": "把遥控器放回指定收纳位并摆正",
    "taskGoal": "1) 遥控器位于指定收纳位且放置稳定；2) 收纳位周边表面无散落遥控器或相关物品；3) 桌面或沙发主要区域无多余杂物",
    "normalized": {
      "taskId": "vn-import-000414",
      "title": "归位遥控器",
      "description": "把遥控器放回指定收纳位并摆正",
      "material": "归位遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "归位遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000415",
    "sourceSheet": "已分配A",
    "rowNumber": 416,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳抽纸入抽屉",
    "description": "把抽纸盒放入抽屉并关上抽屉",
    "taskGoal": "1) 抽纸盒位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落抽纸盒且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000415",
      "title": "收纳抽纸入抽屉",
      "description": "把抽纸盒放入抽屉并关上抽屉",
      "material": "抽纸入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "抽纸入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000416",
    "sourceSheet": "已分配A",
    "rowNumber": 417,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳卷纸入抽屉",
    "description": "把卷纸放入抽屉并关上抽屉",
    "taskGoal": "1) 卷纸位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落卷纸且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000416",
      "title": "收纳卷纸入抽屉",
      "description": "把卷纸放入抽屉并关上抽屉",
      "material": "卷纸入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "卷纸入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000417",
    "sourceSheet": "已分配A",
    "rowNumber": 418,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳方便面入抽屉",
    "description": "把方便面放入抽屉并关上抽屉",
    "taskGoal": "1) 方便面位于抽屉内且摆放整齐；2) 抽屉完全关闭；3) 台面主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000417",
      "title": "收纳方便面入抽屉",
      "description": "把方便面放入抽屉并关上抽屉",
      "material": "方便面入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000418",
    "sourceSheet": "已分配A",
    "rowNumber": 419,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳方便面入纸箱",
    "description": "把方便面放入纸箱并合上箱盖",
    "taskGoal": "1) 方便面位于纸箱内且不外露；2) 纸箱箱口处于关闭状态；3) 主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000418",
      "title": "收纳方便面入纸箱",
      "description": "把方便面放入纸箱并合上箱盖",
      "material": "方便面入纸箱",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入纸箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000419",
    "sourceSheet": "已分配A",
    "rowNumber": 420,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳猫粮入收纳桶",
    "description": "把猫粮包装放入收纳桶并盖好桶盖",
    "taskGoal": "1) 猫粮包装位于收纳桶内；2) 收纳桶盖完全闭合；3) 主要操作区域无散落猫粮包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000419",
      "title": "收纳猫粮入收纳桶",
      "description": "把猫粮包装放入收纳桶并盖好桶盖",
      "material": "猫粮入桶",
      "sop": ""
    },
    "materialCandidates": [
      "猫粮入桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000420",
    "sourceSheet": "已分配A",
    "rowNumber": 421,
    "group": "ready",
    "space": "已分配",
    "taskName": "挂起勺子",
    "description": "把勺子挂到挂钩上并摆正",
    "taskGoal": "1) 勺子挂在挂钩上且不滑落；2) 挂钩区域周边表面无散落餐具；3) 台面主要操作区域无多余杂物",
    "normalized": {
      "taskId": "vn-import-000420",
      "title": "挂起勺子",
      "description": "把勺子挂到挂钩上并摆正",
      "material": "挂起勺子",
      "sop": ""
    },
    "materialCandidates": [
      "挂起勺子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000421",
    "sourceSheet": "已分配A",
    "rowNumber": 422,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳方便面入橱柜",
    "description": "把方便面放入橱柜并关上柜门",
    "taskGoal": "1) 方便面位于橱柜内且摆放整齐；2) 橱柜门完全关闭；3) 台面主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000421",
      "title": "收纳方便面入橱柜",
      "description": "把方便面放入橱柜并关上柜门",
      "material": "方便面入橱柜",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入橱柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000422",
    "sourceSheet": "已分配A",
    "rowNumber": 423,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳盆具入置物区",
    "description": "把盆类放入指定置物区并叠放整齐",
    "taskGoal": "1) 盆具位于指定置物区内且摆放稳定；2) 盆具叠放或排列整齐且不外露超出边界；3) 主要操作区域无散落盆具且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000422",
      "title": "收纳盆具入置物区",
      "description": "把盆类放入指定置物区并叠放整齐",
      "material": "盆具入置物区",
      "sop": ""
    },
    "materialCandidates": [
      "盆具入置物区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000423",
    "sourceSheet": "已分配A",
    "rowNumber": 424,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳文件袋入抽屉",
    "description": "把文件袋放入抽屉并关上抽屉",
    "taskGoal": "1) 文件袋位于抽屉内且摆放平整；2) 抽屉完全关闭；3) 桌面主要操作区域无散落文件袋且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000423",
      "title": "收纳文件袋入抽屉",
      "description": "把文件袋放入抽屉并关上抽屉",
      "material": "文件袋入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "文件袋入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000424",
    "sourceSheet": "已分配A",
    "rowNumber": 425,
    "group": "ready",
    "space": "已分配",
    "taskName": "对齐摆放水杯",
    "description": "把台面上的水杯对齐并摆放成一组",
    "taskGoal": "1) 水杯位于指定区域且排列整齐；2) 台面主要操作区域无散落水杯且无多余杂物；3) 水杯放置稳定且不遮挡台面边缘",
    "normalized": {
      "taskId": "vn-import-000424",
      "title": "对齐摆放水杯",
      "description": "把台面上的水杯对齐并摆放成一组",
      "material": "水杯",
      "sop": ""
    },
    "materialCandidates": [
      "水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000425",
    "sourceSheet": "已分配A",
    "rowNumber": 426,
    "group": "ready",
    "space": "已分配",
    "taskName": "放入馒头到锅中",
    "description": "把馒头放入锅内并盖好锅盖",
    "taskGoal": "1) 馒头位于锅内且不掉落；2) 锅盖完全盖合且摆放稳定；3) 灶台周边台面无散落食物或包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000425",
      "title": "放入馒头到锅中",
      "description": "把馒头放入锅内并盖好锅盖",
      "material": "馒头、锅中",
      "sop": ""
    },
    "materialCandidates": [
      "馒头",
      "锅中"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000426",
    "sourceSheet": "已分配A",
    "rowNumber": 427,
    "group": "material",
    "space": "已分配",
    "taskName": "收纳饼干入橱柜",
    "description": "把饼干包装放入橱柜并关上柜门",
    "taskGoal": "1) 饼干包装位于橱柜内且摆放整齐；2) 橱柜门完全关闭；3) 台面主要操作区域无散落饼干包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000426",
      "title": "收纳饼干入橱柜",
      "description": "把饼干包装放入橱柜并关上柜门",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "饼干入橱柜"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000427",
    "sourceSheet": "已分配A",
    "rowNumber": 428,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳牛奶入收纳篮",
    "description": "把牛奶盒放入收纳篮并归位",
    "taskGoal": "1) 牛奶盒位于收纳篮内且放置稳定；2) 收纳篮位于指定收纳区且摆放平整；3) 台面主要操作区域无散落牛奶盒且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000427",
      "title": "收纳牛奶入收纳篮",
      "description": "把牛奶盒放入收纳篮并归位",
      "material": "牛奶入篮",
      "sop": ""
    },
    "materialCandidates": [
      "牛奶入篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000428",
    "sourceSheet": "已分配A",
    "rowNumber": 429,
    "group": "ready",
    "space": "已分配",
    "taskName": "倒水入杯",
    "description": "把水从容器倒入杯子并把容器放回原位",
    "taskGoal": "1) 杯子内有水且未溢出；2) 水壶或水瓶位于指定位置且放置稳定；3) 台面主要操作区域无散落物且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000428",
      "title": "倒水入杯",
      "description": "把水从容器倒入杯子并把容器放回原位",
      "material": "倒水入杯",
      "sop": ""
    },
    "materialCandidates": [
      "倒水入杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000429",
    "sourceSheet": "已分配A",
    "rowNumber": 430,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理清洁用品",
    "description": "把散放的清洁用品收拢并放入清洁收纳区",
    "taskGoal": "1) 清洁用品位于指定收纳区内且摆放稳定；2) 主要操作区域无散落清洁用品且无多余杂物；3) 收纳区周边表面无散落物且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000429",
      "title": "整理清洁用品",
      "description": "把散放的清洁用品收拢并放入清洁收纳区",
      "material": "清洁用品",
      "sop": ""
    },
    "materialCandidates": [
      "清洁用品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000430",
    "sourceSheet": "已分配A",
    "rowNumber": 431,
    "group": "ready",
    "space": "已分配",
    "taskName": "放入餐具到餐具槽",
    "description": "把台面上的餐具放入餐具槽并摆放整齐",
    "taskGoal": "1) 餐具位于餐具槽内且放置稳定；2) 台面主要操作区域无散落餐具且无多余杂物；3) 水槽周边台面无散落物且不遮挡使用",
    "normalized": {
      "taskId": "vn-import-000430",
      "title": "放入餐具到餐具槽",
      "description": "把台面上的餐具放入餐具槽并摆放整齐",
      "material": "餐具、餐具槽",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "餐具槽"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000431",
    "sourceSheet": "已分配A",
    "rowNumber": 432,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳零食入收纳篮",
    "description": "把零食放入收纳篮并归位",
    "taskGoal": "1) 零食位于收纳篮内且摆放整齐；2) 收纳篮位于指定收纳区且摆放平整；3) 台面主要操作区域无散落零食且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000431",
      "title": "收纳零食入收纳篮",
      "description": "把零食放入收纳篮并归位",
      "material": "零食入篮",
      "sop": ""
    },
    "materialCandidates": [
      "零食入篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000432",
    "sourceSheet": "已分配A",
    "rowNumber": 433,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理购物物品入收纳区",
    "description": "把散放的购物物品收拢并放入收纳区",
    "taskGoal": "1) 购物物品位于收纳区内且摆放稳定；2) 主要操作区域无散落购物物品且无多余杂物；3) 收纳区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000432",
      "title": "整理购物物品入收纳区",
      "description": "把散放的购物物品收拢并放入收纳区",
      "material": "购物物品入区",
      "sop": ""
    },
    "materialCandidates": [
      "购物物品入区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000433",
    "sourceSheet": "已分配A",
    "rowNumber": 434,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理枕头摆放",
    "description": "把枕头整理并摆放到指定位置",
    "taskGoal": "1) 枕头位于指定位置且摆放整齐；2) 主要操作区域无散落枕头且无多余杂物；3) 周边表面无散落物且不遮挡坐卧区域",
    "normalized": {
      "taskId": "vn-import-000433",
      "title": "整理枕头摆放",
      "description": "把枕头整理并摆放到指定位置",
      "material": "枕头",
      "sop": ""
    },
    "materialCandidates": [
      "枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000434",
    "sourceSheet": "已分配A",
    "rowNumber": 435,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳电池入橱柜",
    "description": "把电池放入橱柜收纳格并关上柜门",
    "taskGoal": "1) 电池位于收纳格内且不外露；2) 橱柜门完全关闭；3) 台面主要操作区域无散落电池且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000434",
      "title": "收纳电池入橱柜",
      "description": "把电池放入橱柜收纳格并关上柜门",
      "material": "电池入橱柜",
      "sop": ""
    },
    "materialCandidates": [
      "电池入橱柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000435",
    "sourceSheet": "已分配A",
    "rowNumber": 436,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理背包物品入背包",
    "description": "把散放的背包物品放入打开的背包并整理",
    "taskGoal": "1) 物品位于背包内且摆放稳定；2) 背包处于关闭状态；3) 主要操作区域无散落背包物品且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000435",
      "title": "整理背包物品入背包",
      "description": "把散放的背包物品放入打开的背包并整理",
      "material": "背包物品入背包",
      "sop": ""
    },
    "materialCandidates": [
      "背包物品入背包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000436",
    "sourceSheet": "已分配A",
    "rowNumber": 437,
    "group": "ready",
    "space": "已分配",
    "taskName": "插入多支笔到笔筒",
    "description": "把桌面上的笔插入笔筒并摆放整齐",
    "taskGoal": "1) 所有笔位于笔筒内且插放稳定；2) 笔筒位于指定位置且摆放平整；3) 桌面主要操作区域无散落笔且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000436",
      "title": "插入多支笔到笔筒",
      "description": "把桌面上的笔插入笔筒并摆放整齐",
      "material": "插入多支笔、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "插入多支笔",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000437",
    "sourceSheet": "已分配A",
    "rowNumber": 438,
    "group": "ready",
    "space": "已分配",
    "taskName": "拔除充电器插头",
    "description": "把充电器插头从插排上拔下并放回收纳位",
    "taskGoal": "1) 充电器插头从插排上完全拔除；2) 充电器位于指定收纳位且线缆不散落；3) 插排周边表面无多余线缆或杂物残留",
    "normalized": {
      "taskId": "vn-import-000437",
      "title": "拔除充电器插头",
      "description": "把充电器插头从插排上拔下并放回收纳位",
      "material": "拔除充电器插头",
      "sop": ""
    },
    "materialCandidates": [
      "拔除充电器插头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000438",
    "sourceSheet": "已分配A",
    "rowNumber": 439,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放玩偶到桌面",
    "description": "把玩偶放到桌面指定位置并摆正",
    "taskGoal": "1) 玩偶位于桌面指定位置且放置稳定；2) 桌面主要操作区域无散落玩偶且无多余杂物；3) 桌面边缘无物体悬空且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000438",
      "title": "摆放玩偶到桌面",
      "description": "把玩偶放到桌面指定位置并摆正",
      "material": "玩偶、桌面",
      "sop": ""
    },
    "materialCandidates": [
      "玩偶",
      "桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000439",
    "sourceSheet": "已分配A",
    "rowNumber": 440,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆放被子到桌面",
    "description": "把被子放到桌面指定位置并整理平整",
    "taskGoal": "1) 被子位于桌面指定区域且不拖地；2) 被子铺放平整且边缘不明显卷起；3) 主要操作区域无散落织物且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000439",
      "title": "摆放被子到桌面",
      "description": "把被子放到桌面指定位置并整理平整",
      "material": "被子、桌面",
      "sop": ""
    },
    "materialCandidates": [
      "被子",
      "桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000440",
    "sourceSheet": "已分配A",
    "rowNumber": 441,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳化妆品入抽屉",
    "description": "把台面上的化妆品放入抽屉并关上抽屉",
    "taskGoal": "1) 化妆品位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落化妆品且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000440",
      "title": "收纳化妆品入抽屉",
      "description": "把台面上的化妆品放入抽屉并关上抽屉",
      "material": "化妆品入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "化妆品入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000441",
    "sourceSheet": "已分配A",
    "rowNumber": 442,
    "group": "ready",
    "space": "已分配",
    "taskName": "丢弃水瓶入垃圾桶",
    "description": "把空水瓶放入垃圾桶并归位垃圾桶盖",
    "taskGoal": "1) 水瓶位于垃圾桶内且不外露；2) 垃圾桶盖完全闭合；3) 周边地面与台面无散落水瓶或包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000441",
      "title": "丢弃水瓶入垃圾桶",
      "description": "把空水瓶放入垃圾桶并归位垃圾桶盖",
      "material": "丢弃水瓶入垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "丢弃水瓶入垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000442",
    "sourceSheet": "已分配A",
    "rowNumber": 443,
    "group": "ready",
    "space": "已分配",
    "taskName": "收拾地面玩具",
    "description": "把地面散落的玩具收集并放到指定放置区。",
    "taskGoal": "1) 地面无散落玩具；2) 玩具稳定放置在指定放置区且不易倒塌；3) 同一放置区内玩具堆叠高度一致且整体有序；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000442",
      "title": "收拾地面玩具",
      "description": "把地面散落的玩具收集并放到指定放置区。",
      "material": "收拾地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "收拾地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000443",
    "sourceSheet": "已分配A",
    "rowNumber": 444,
    "group": "material",
    "space": "已分配",
    "taskName": "文具收纳",
    "description": "把散落的文具按类别收纳到指定位置。",
    "taskGoal": "1) 文具按预设类别分区放置；2) 每类文具放入对应收纳格且摆放稳定；3) 收纳区域整体整洁且无遮挡；4) 相关桌面与收纳区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000443",
      "title": "文具收纳",
      "description": "把散落的文具按类别收纳到指定位置。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "文具"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000444",
    "sourceSheet": "已分配A",
    "rowNumber": 445,
    "group": "ready",
    "space": "已分配",
    "taskName": "收拾床上衣物",
    "description": "把床上的衣物收集并放到指定位置。",
    "taskGoal": "1) 床面无散落衣物；2) 衣物放置在指定位置且摆放稳定；3) 床面可用区域无遮挡且整体整洁；4) 床边与地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000444",
      "title": "收拾床上衣物",
      "description": "把床上的衣物收集并放到指定位置。",
      "material": "收拾床上衣物",
      "sop": ""
    },
    "materialCandidates": [
      "收拾床上衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000445",
    "sourceSheet": "已分配A",
    "rowNumber": 446,
    "group": "ready",
    "space": "已分配",
    "taskName": "叠衣服",
    "description": "把衣物折叠整齐并放到指定位置。",
    "taskGoal": "1) 衣物按要求折叠且边缘对齐；2) 折叠后的衣物放在指定位置且堆叠稳定；3) 放置区域整齐且不遮挡；4) 周边台面或床面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000445",
      "title": "叠衣服",
      "description": "把衣物折叠整齐并放到指定位置。",
      "material": "叠衣服",
      "sop": ""
    },
    "materialCandidates": [
      "叠衣服"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000446",
    "sourceSheet": "已分配A",
    "rowNumber": 447,
    "group": "ready",
    "space": "已分配",
    "taskName": "堆叠积木",
    "description": "将积木堆叠成稳定的结构并保持整齐。",
    "taskGoal": "1) 积木按指定结构堆叠且稳定不倒塌；2) 积木之间对齐合理且整体整齐；3) 堆叠区域周边无散落积木；4) 相关台面或地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000446",
      "title": "堆叠积木",
      "description": "将积木堆叠成稳定的结构并保持整齐。",
      "material": "堆叠积木",
      "sop": ""
    },
    "materialCandidates": [
      "堆叠积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000447",
    "sourceSheet": "已分配A",
    "rowNumber": 448,
    "group": "ready",
    "space": "已分配",
    "taskName": "移动脏衣篓",
    "description": "将脏衣篓移动到指定位置并保持稳定摆放。",
    "taskGoal": "1) 脏衣篓移动到指定位置；2) 衣篓放置稳定且不倾倒；3) 移动路径地面无新增散落物；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000447",
      "title": "移动脏衣篓",
      "description": "将脏衣篓移动到指定位置并保持稳定摆放。",
      "material": "移动脏衣篓",
      "sop": ""
    },
    "materialCandidates": [
      "移动脏衣篓"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000448",
    "sourceSheet": "已分配A",
    "rowNumber": 449,
    "group": "ready",
    "space": "已分配",
    "taskName": "滚动毛毡",
    "description": "将毛毡从展开状态卷起并放到指定位置。",
    "taskGoal": "1) 毛毡被卷起且卷筒紧密稳定；2) 毛毡边缘卷收整齐且无明显散开；3) 卷起后的毛毡放到指定位置；4) 操作台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000448",
      "title": "滚动毛毡",
      "description": "将毛毡从展开状态卷起并放到指定位置。",
      "material": "滚动毛毡",
      "sop": ""
    },
    "materialCandidates": [
      "滚动毛毡"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000449",
    "sourceSheet": "已分配A",
    "rowNumber": 450,
    "group": "ready",
    "space": "已分配",
    "taskName": "烫衣服",
    "description": "使用熨斗烫平衣物并将衣物放到指定位置。",
    "taskGoal": "1) 衣物主要皱褶被熨平且表面平整；2) 衣物放置在指定位置且摆放整齐；3) 熨斗放回安全放置位且不接触可燃物；4) 熨烫区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000449",
      "title": "烫衣服",
      "description": "使用熨斗烫平衣物并将衣物放到指定位置。",
      "material": "烫衣服",
      "sop": ""
    },
    "materialCandidates": [
      "烫衣服"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000450",
    "sourceSheet": "已分配A",
    "rowNumber": 451,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理球类玩具",
    "description": "将球类玩具整理并放到指定位置。",
    "taskGoal": "1) 球类玩具放入指定收纳位置且不滚落；2) 球类按类型或大小分组摆放；3) 收纳区域整洁且通行区域无遮挡；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000450",
      "title": "整理球类玩具",
      "description": "将球类玩具整理并放到指定位置。",
      "material": "球类玩具",
      "sop": ""
    },
    "materialCandidates": [
      "球类玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000451",
    "sourceSheet": "已分配A",
    "rowNumber": 452,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理鞋类",
    "description": "将鞋类整理并放到指定位置。",
    "taskGoal": "1) 鞋子放在指定鞋区且摆放稳定；2) 鞋子成对归并且朝向一致；3) 鞋区整体整洁且不影响通行；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000451",
      "title": "整理鞋类",
      "description": "将鞋类整理并放到指定位置。",
      "material": "鞋类",
      "sop": ""
    },
    "materialCandidates": [
      "鞋类"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000452",
    "sourceSheet": "已分配A",
    "rowNumber": 453,
    "group": "ready",
    "space": "已分配",
    "taskName": "调整台灯的角度或高度",
    "description": "调整台灯的角度或高度到指定状态。",
    "taskGoal": "1) 台灯角度或高度调整到要求状态；2) 台灯底座摆放稳定且不滑移；3) 调整后灯体无明显倾斜或松动；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000452",
      "title": "调整台灯的角度或高度",
      "description": "调整台灯的角度或高度到指定状态。",
      "material": "调整台灯、角度或高度",
      "sop": ""
    },
    "materialCandidates": [
      "调整台灯",
      "角度或高度"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000453",
    "sourceSheet": "已分配A",
    "rowNumber": 454,
    "group": "ready",
    "space": "已分配",
    "taskName": "收拾床铺",
    "description": "整理床品并使床面恢复整洁状态。",
    "taskGoal": "1) 床单与被子铺设平整且边缘对齐；2) 枕头摆放在指定位置且朝向一致；3) 床面整体整洁且无散落床品；4) 床边地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000453",
      "title": "收拾床铺",
      "description": "整理床品并使床面恢复整洁状态。",
      "material": "收拾床铺",
      "sop": ""
    },
    "materialCandidates": [
      "收拾床铺"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000454",
    "sourceSheet": "已分配A",
    "rowNumber": 455,
    "group": "ready",
    "space": "已分配",
    "taskName": "收拾咖啡杯",
    "description": "将咖啡杯收集并放到指定位置。",
    "taskGoal": "1) 咖啡杯移至指定位置且摆放稳定；2) 杯子放置区域整齐且不遮挡；3) 原桌面或台面清空无杯子残留；4) 相关台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000454",
      "title": "收拾咖啡杯",
      "description": "将咖啡杯收集并放到指定位置。",
      "material": "收拾咖啡杯",
      "sop": ""
    },
    "materialCandidates": [
      "收拾咖啡杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000455",
    "sourceSheet": "已分配A",
    "rowNumber": 456,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理厨具",
    "description": "将厨具整理并放回指定位置。",
    "taskGoal": "1) 厨具放回对应收纳位置且摆放稳定；2) 厨具按类别或用途分组且排列有序；3) 台面清空且无遮挡；4) 厨具收纳区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000455",
      "title": "整理厨具",
      "description": "将厨具整理并放回指定位置。",
      "material": "厨具",
      "sop": ""
    },
    "materialCandidates": [
      "厨具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000456",
    "sourceSheet": "已分配A",
    "rowNumber": 457,
    "group": "ready",
    "space": "已分配",
    "taskName": "垃圾分类",
    "description": "将混放的垃圾按类别分拣并投入对应垃圾桶。",
    "taskGoal": "1) 垃圾按类别分拣并投入对应容器；2) 各类垃圾桶内垃圾不混放且投放到位；3) 投放区域地面与台面无散落垃圾；4) 垃圾桶周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000456",
      "title": "垃圾分类",
      "description": "将混放的垃圾按类别分拣并投入对应垃圾桶。",
      "material": "垃圾分类",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾分类"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000457",
    "sourceSheet": "已分配A",
    "rowNumber": 458,
    "group": "ready",
    "space": "已分配",
    "taskName": "补充纸巾和吸管",
    "description": "将纸巾和吸管补充到指定收纳位置。",
    "taskGoal": "1) 纸巾补充到纸巾盒且可顺畅抽取；2) 吸管补充到指定收纳位且摆放整齐；3) 补给物品包装与杂物不留在台面；4) 补充区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000457",
      "title": "补充纸巾和吸管",
      "description": "将纸巾和吸管补充到指定收纳位置。",
      "material": "补充纸巾、吸管",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸巾",
      "吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000458",
    "sourceSheet": "已分配A",
    "rowNumber": 459,
    "group": "ready",
    "space": "已分配",
    "taskName": "擦拭吧台桌面",
    "description": "把吧台桌面的污渍或水渍擦拭干净。",
    "taskGoal": "1) 吧台桌面无可见污渍、水渍或灰尘；2) 桌面物品摆放合理且不遮挡可用区域；3) 清洁工具放回指定位置；4) 吧台桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000458",
      "title": "擦拭吧台桌面",
      "description": "把吧台桌面的污渍或水渍擦拭干净。",
      "material": "吧台桌面",
      "sop": ""
    },
    "materialCandidates": [
      "吧台桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000459",
    "sourceSheet": "已分配A",
    "rowNumber": 460,
    "group": "ready",
    "space": "已分配",
    "taskName": "室内场景漫游行走",
    "description": "在室内完成一次漫游行走并保持通行区域整洁。",
    "taskGoal": "1) 完成室内漫游行走且到达目标区域；2) 行走过程中无碰撞、无物品被带倒或拖拽；3) 通行区域地面无新增散落物；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000459",
      "title": "室内场景漫游行走",
      "description": "在室内完成一次漫游行走并保持通行区域整洁。",
      "material": "室内场景漫游行走",
      "sop": ""
    },
    "materialCandidates": [
      "室内场景漫游行走"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000460",
    "sourceSheet": "已分配A",
    "rowNumber": 461,
    "group": "material",
    "space": "已分配",
    "taskName": "抓取砧板架上的砧板并平放入柜子中",
    "description": "将砧板从砧板架取下并平放到柜内指定位置。",
    "taskGoal": "1) 砧板从砧板架取下并平放到柜内指定位置；2) 砧板放置稳定且不倾斜卡住；3) 台面与砧板架处无砧板残留；4) 柜门状态符合要求且周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000460",
      "title": "抓取砧板架上的砧板并平放入柜子中",
      "description": "将砧板从砧板架取下并平放到柜内指定位置。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "抓取砧板架上",
      "砧板",
      "平柜子中"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000461",
    "sourceSheet": "已分配A",
    "rowNumber": 462,
    "group": "ready",
    "space": "已分配",
    "taskName": "茶叶罐放到柜子里",
    "description": "将茶叶罐放入柜内指定位置并保持可识别摆放。",
    "taskGoal": "1) 茶叶罐直立放入柜内指定位置且摆放稳定；2) 茶叶罐标签或标识朝向柜门外侧便于识别；3) 台面不保留茶叶罐与临时放置物；4) 柜内同类物品排列有序且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000461",
      "title": "茶叶罐放到柜子里",
      "description": "将茶叶罐放入柜内指定位置并保持可识别摆放。",
      "material": "茶叶罐放、柜子里",
      "sop": ""
    },
    "materialCandidates": [
      "茶叶罐放",
      "柜子里"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000462",
    "sourceSheet": "已分配A",
    "rowNumber": 463,
    "group": "ready",
    "space": "已分配",
    "taskName": "将砧板抓取并插入立式专用架",
    "description": "将砧板插入立式专用架并保持稳固。",
    "taskGoal": "1) 砧板插入指定立式槽位且稳固不倾倒；2) 砧板朝向一致且外露高度合理；3) 立式架周边无散落砧板或杂物；4) 台面与收纳区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000462",
      "title": "将砧板抓取并插入立式专用架",
      "description": "将砧板插入立式专用架并保持稳固。",
      "material": "将砧板抓取、插入立式专用架",
      "sop": ""
    },
    "materialCandidates": [
      "将砧板抓取",
      "插入立式专用架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000463",
    "sourceSheet": "已分配A",
    "rowNumber": 464,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理调料罐",
    "description": "将调料罐整理并摆放到指定位置。",
    "taskGoal": "1) 调料罐放入指定收纳区且摆放稳定；2) 调料罐按类别或用途分组且排列整齐；3) 标签或瓶身朝向一致便于识别；4) 台面与调料区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000463",
      "title": "整理调料罐",
      "description": "将调料罐整理并摆放到指定位置。",
      "material": "调料罐",
      "sop": ""
    },
    "materialCandidates": [
      "调料罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000464",
    "sourceSheet": "已分配A",
    "rowNumber": 465,
    "group": "ready",
    "space": "已分配",
    "taskName": "手持垃圾桶清理桌面垃圾",
    "description": "用手持垃圾桶收集桌面垃圾并清空桌面。",
    "taskGoal": "1) 桌面垃圾被收集并投入手持垃圾桶；2) 桌面无散落垃圾或碎屑；3) 垃圾桶口部与桌面周边无垃圾残留；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000464",
      "title": "手持垃圾桶清理桌面垃圾",
      "description": "用手持垃圾桶收集桌面垃圾并清空桌面。",
      "material": "手持垃圾桶桌面垃圾",
      "sop": ""
    },
    "materialCandidates": [
      "手持垃圾桶桌面垃圾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000465",
    "sourceSheet": "已分配A",
    "rowNumber": 466,
    "group": "duplicate",
    "space": "已分配",
    "taskName": "收纳积木",
    "description": "将散落的积木收集并放入指定收纳容器。",
    "taskGoal": "1) 所有积木放入指定收纳容器；2) 收纳容器内积木摆放稳定且不溢出；3) 收纳区域周边无散落积木；4) 相关地面或台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000465",
      "title": "收纳积木",
      "description": "将散落的积木收集并放入指定收纳容器。",
      "material": "积木",
      "sop": ""
    },
    "materialCandidates": [
      "积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000466",
    "sourceSheet": "已分配A",
    "rowNumber": 467,
    "group": "ready",
    "space": "已分配",
    "taskName": "清理桌面垃圾（桌面垃圾桶）",
    "description": "将桌面垃圾收集并投入桌面垃圾桶。",
    "taskGoal": "1) 桌面垃圾投入桌面垃圾桶且不外溢；2) 桌面无散落垃圾或碎屑；3) 垃圾桶周边桌面整洁且无残留；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000466",
      "title": "清理桌面垃圾（桌面垃圾桶）",
      "description": "将桌面垃圾收集并投入桌面垃圾桶。",
      "material": "桌面垃圾（桌面垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "桌面垃圾（桌面垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000467",
    "sourceSheet": "已分配A",
    "rowNumber": 468,
    "group": "ready",
    "space": "已分配",
    "taskName": "将两支笔插入笔筒",
    "description": "将目标笔插入笔筒并保持笔筒内有序。",
    "taskGoal": "1) 目标笔以统一方向稳固插入笔筒；2) 笔筒内笔类直立有序且可单独取用；3) 笔筒周围桌面无散落笔；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000467",
      "title": "将两支笔插入笔筒",
      "description": "将目标笔插入笔筒并保持笔筒内有序。",
      "material": "将两支笔插入笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "将两支笔插入笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000468",
    "sourceSheet": "已分配A",
    "rowNumber": 469,
    "group": "ready",
    "space": "已分配",
    "taskName": "拔起充电器",
    "description": "将充电器从插座或设备上拔出并放到指定位置。",
    "taskGoal": "1) 充电器插头从插座或设备上拔出；2) 充电器放到指定位置且摆放稳定；3) 线缆不拖地且不遮挡通行区域；4) 插座周边与台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000468",
      "title": "拔起充电器",
      "description": "将充电器从插座或设备上拔出并放到指定位置。",
      "material": "拔起充电器",
      "sop": ""
    },
    "materialCandidates": [
      "拔起充电器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000469",
    "sourceSheet": "已分配A",
    "rowNumber": 470,
    "group": "ready",
    "space": "已分配",
    "taskName": "整理并擦拭显示器区域",
    "description": "擦拭显示器区域并整理周边物品。",
    "taskGoal": "1) 显示器表面与底座区域无可见灰尘或指印；2) 周边物品摆放合理且不遮挡屏幕或底座；3) 清洁工具放回指定位置；4) 显示器区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000469",
      "title": "整理并擦拭显示器区域",
      "description": "擦拭显示器区域并整理周边物品。",
      "material": "显示器区域",
      "sop": ""
    },
    "materialCandidates": [
      "显示器区域"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000470",
    "sourceSheet": "已分配A",
    "rowNumber": 471,
    "group": "ready",
    "space": "已分配",
    "taskName": "将文具收纳进抽屉",
    "description": "将散落的文具放入抽屉并整理到指定分区。",
    "taskGoal": "1) 目标文具放入抽屉且不夹住或掉落；2) 抽屉内按分区摆放整齐且便于取用；3) 桌面无散落文具；4) 抽屉状态符合要求且桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000470",
      "title": "将文具收纳进抽屉",
      "description": "将散落的文具放入抽屉并整理到指定分区。",
      "material": "将文具进抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "将文具进抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000471",
    "sourceSheet": "已分配A",
    "rowNumber": 472,
    "group": "ready",
    "space": "已分配",
    "taskName": "将湿抹布放入烘干架或晾挂处",
    "description": "将湿抹布放到烘干架或晾挂处进行晾干。",
    "taskGoal": "1) 湿抹布放在指定烘干架或晾挂处且不滑落；2) 抹布展开或悬挂合理且不遮挡通行；3) 台面或水槽边无抹布残留；4) 晾干区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000471",
      "title": "将湿抹布放入烘干架或晾挂处",
      "description": "将湿抹布放到烘干架或晾挂处进行晾干。",
      "material": "将湿抹布放入",
      "sop": ""
    },
    "materialCandidates": [
      "将湿抹布放入"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000472",
    "sourceSheet": "已分配A",
    "rowNumber": 473,
    "group": "ready",
    "space": "已分配",
    "taskName": "高脚杯归位到玻璃柜（高位玻璃门）",
    "description": "将高脚杯放回高位玻璃柜的指定位置。",
    "taskGoal": "1) 高脚杯放入玻璃柜指定位置且摆放稳定；2) 杯体无碰撞、无倾倒且完好无损；3) 台面无高脚杯残留；4) 玻璃柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000472",
      "title": "高脚杯归位到玻璃柜（高位玻璃门）",
      "description": "将高脚杯放回高位玻璃柜的指定位置。",
      "material": "高脚杯归位、玻璃柜（高位玻璃门",
      "sop": ""
    },
    "materialCandidates": [
      "高脚杯归位",
      "玻璃柜（高位玻璃门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000473",
    "sourceSheet": "已分配A",
    "rowNumber": 474,
    "group": "ready",
    "space": "已分配",
    "taskName": "将桌面上的水果放回高处盘子里",
    "description": "将桌面水果放回高处盘子并摆放稳定。",
    "taskGoal": "1) 水果放回高处盘子且摆放稳定不滚落；2) 盘内水果摆放有序且不压坏；3) 桌面无水果残留；4) 桌面与高处放置区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000473",
      "title": "将桌面上的水果放回高处盘子里",
      "description": "将桌面水果放回高处盘子并摆放稳定。",
      "material": "将桌面上、水果高处盘子里",
      "sop": ""
    },
    "materialCandidates": [
      "将桌面上",
      "水果高处盘子里"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000474",
    "sourceSheet": "已分配A",
    "rowNumber": 475,
    "group": "ready",
    "space": "已分配",
    "taskName": "用微波炉加热剩菜",
    "description": "将装有剩菜的容器放入微波炉加热并取出放到指定位置。",
    "taskGoal": "1) 容器安全放入微波炉并完成加热流程；2) 微波炉门在运行时完全闭合且加热结束后停止运行；3) 容器取出后放到指定位置且无洒出；4) 微波炉与台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000474",
      "title": "用微波炉加热剩菜",
      "description": "将装有剩菜的容器放入微波炉加热并取出放到指定位置。",
      "material": "用微波炉加热剩菜",
      "sop": ""
    },
    "materialCandidates": [
      "用微波炉加热剩菜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000475",
    "sourceSheet": "已分配A",
    "rowNumber": 476,
    "group": "ready",
    "space": "已分配",
    "taskName": "将玩具收纳进储物箱",
    "description": "将散落的玩具收纳进储物箱。",
    "taskGoal": "1) 玩具放入储物箱且不外溢；2) 储物箱内玩具摆放稳定且不易倒塌；3) 地面或台面无玩具残留；4) 储物箱周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000475",
      "title": "将玩具收纳进储物箱",
      "description": "将散落的玩具收纳进储物箱。",
      "material": "将玩具进储物箱",
      "sop": ""
    },
    "materialCandidates": [
      "将玩具进储物箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000476",
    "sourceSheet": "已分配A",
    "rowNumber": 477,
    "group": "ready",
    "space": "已分配",
    "taskName": "将锅具从柜内取出并摆放灶台旁",
    "description": "将锅具从柜内取出并摆放到灶台旁指定位置。",
    "taskGoal": "1) 锅具从柜内取出并摆放到灶台旁指定位置；2) 锅具摆放稳定且不压到其他物品；3) 柜内与台面无锅具残留在非目标位置；4) 灶台旁台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000476",
      "title": "将锅具从柜内取出并摆放灶台旁",
      "description": "将锅具从柜内取出并摆放到灶台旁指定位置。",
      "material": "将锅具从柜内取出、灶台旁",
      "sop": ""
    },
    "materialCandidates": [
      "将锅具从柜内取出",
      "灶台旁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000477",
    "sourceSheet": "已分配A",
    "rowNumber": 478,
    "group": "material",
    "space": "已分配",
    "taskName": "将一瓶指甲油放回盒子",
    "description": "将指甲油放回盒子的指定位置。",
    "taskGoal": "1) 指甲油放入盒子指定位置且摆放稳定；2) 盒内物品排列有序且不挤压；3) 台面无指甲油残留；4) 相关台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000477",
      "title": "将一瓶指甲油放回盒子",
      "description": "将指甲油放回盒子的指定位置。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "将一瓶指甲油盒子"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000478",
    "sourceSheet": "已分配A",
    "rowNumber": 479,
    "group": "ready",
    "space": "已分配",
    "taskName": "将桌子上的化妆品台放置在化妆台（高位置物架）",
    "description": "将化妆品台从桌面移至化妆台高位物架并摆放稳定。",
    "taskGoal": "1) 化妆品台放置到高位物架指定位置且稳定；2) 放置后不倾倒且不遮挡其他物品；3) 桌面无化妆品台残留；4) 化妆台与桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000478",
      "title": "将桌子上的化妆品台放置在化妆台（高位置物架）",
      "description": "将化妆品台从桌面移至化妆台高位物架并摆放稳定。",
      "material": "将桌子上",
      "sop": ""
    },
    "materialCandidates": [
      "将桌子上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000479",
    "sourceSheet": "已分配A",
    "rowNumber": 480,
    "group": "ready",
    "space": "已分配",
    "taskName": "将调料罐放入到高柜子",
    "description": "将调料罐放入高柜指定位置并摆放稳定。",
    "taskGoal": "1) 调料罐放入高柜指定位置且直立稳定；2) 调料罐摆放不挤压且便于识别；3) 台面无调料罐残留；4) 高柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000479",
      "title": "将调料罐放入到高柜子",
      "description": "将调料罐放入高柜指定位置并摆放稳定。",
      "material": "将调料罐、高柜子",
      "sop": ""
    },
    "materialCandidates": [
      "将调料罐",
      "高柜子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000480",
    "sourceSheet": "已分配A",
    "rowNumber": 481,
    "group": "ready",
    "space": "已分配",
    "taskName": "将锅铲汤勺并挂到墙面挂杆上",
    "description": "将锅铲与汤勺挂到墙面挂杆的指定位置。",
    "taskGoal": "1) 锅铲与汤勺挂到指定挂点且不掉落；2) 悬挂后朝向合理且不互相碰撞；3) 台面无锅铲或汤勺残留；4) 挂杆周边与台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000480",
      "title": "将锅铲汤勺并挂到墙面挂杆上",
      "description": "将锅铲与汤勺挂到墙面挂杆的指定位置。",
      "material": "将锅铲汤勺、墙面挂杆上",
      "sop": ""
    },
    "materialCandidates": [
      "将锅铲汤勺",
      "墙面挂杆上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000481",
    "sourceSheet": "已分配A",
    "rowNumber": 482,
    "group": "ready",
    "space": "已分配",
    "taskName": "将水果桌面拾取装入果盘",
    "description": "将桌面水果拾取并装入果盘。",
    "taskGoal": "1) 桌面水果全部装入果盘且不滚落；2) 果盘内水果摆放稳定且不压坏；3) 桌面无水果残留；4) 桌面与果盘周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000481",
      "title": "将水果桌面拾取装入果盘",
      "description": "将桌面水果拾取并装入果盘。",
      "material": "将水果桌面拾",
      "sop": ""
    },
    "materialCandidates": [
      "将水果桌面拾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000482",
    "sourceSheet": "已分配A",
    "rowNumber": 483,
    "group": "ready",
    "space": "已分配",
    "taskName": "筷子从沥水筒入抽屉",
    "description": "将沥水筒中的筷子转移到抽屉并整理摆放。",
    "taskGoal": "1) 筷子从沥水筒取出并放入抽屉指定分区；2) 筷子在抽屉内排列整齐且不散乱；3) 沥水筒内无筷子残留；4) 台面与抽屉区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000482",
      "title": "筷子从沥水筒入抽屉",
      "description": "将沥水筒中的筷子转移到抽屉并整理摆放。",
      "material": "筷子从沥水筒入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "筷子从沥水筒入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000483",
    "sourceSheet": "已分配A",
    "rowNumber": 484,
    "group": "ready",
    "space": "已分配",
    "taskName": "低柜取出盘子放台面",
    "description": "从低柜取出盘子并放到台面指定位置。",
    "taskGoal": "1) 盘子从低柜取出并放到台面指定位置；2) 盘子放置稳定且不与其他物体碰撞；3) 柜内与台面无盘子残留在非目标位置；4) 台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000483",
      "title": "低柜取出盘子放台面",
      "description": "从低柜取出盘子并放到台面指定位置。",
      "material": "低柜取出盘子放台面",
      "sop": ""
    },
    "materialCandidates": [
      "低柜取出盘子放台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000484",
    "sourceSheet": "已分配A",
    "rowNumber": 485,
    "group": "ready",
    "space": "已分配",
    "taskName": "瓶装调料摆进台面调料架",
    "description": "将瓶装调料摆放到台面调料架的指定位置。",
    "taskGoal": "1) 瓶装调料放入调料架指定位置且直立稳定；2) 瓶身或标签朝向一致便于识别；3) 台面无瓶装调料残留；4) 调料架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000484",
      "title": "瓶装调料摆进台面调料架",
      "description": "将瓶装调料摆放到台面调料架的指定位置。",
      "material": "瓶装调料摆进",
      "sop": ""
    },
    "materialCandidates": [
      "瓶装调料摆进"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000485",
    "sourceSheet": "已分配A",
    "rowNumber": 486,
    "group": "ready",
    "space": "已分配",
    "taskName": "抓取餐刀并插入沥水架指定槽位",
    "description": "将餐刀插入沥水架的指定槽位并放置稳定。",
    "taskGoal": "1) 餐刀插入沥水架指定槽位且稳固；2) 餐刀方向合理且不外滑或倾倒；3) 台面无该餐刀残留；4) 沥水架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000485",
      "title": "抓取餐刀并插入沥水架指定槽位",
      "description": "将餐刀插入沥水架的指定槽位并放置稳定。",
      "material": "抓取餐刀、插入沥水架指定槽位",
      "sop": ""
    },
    "materialCandidates": [
      "抓取餐刀",
      "插入沥水架指定槽位"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000486",
    "sourceSheet": "已分配A",
    "rowNumber": 487,
    "group": "ready",
    "space": "已分配",
    "taskName": "不同大小盘子叠放",
    "description": "将不同大小的盘子叠放成稳定的堆叠。",
    "taskGoal": "1) 盘子按大小顺序叠放且堆叠稳定；2) 盘子边缘对齐合理且不倾倒；3) 台面无散落盘子；4) 叠放区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000486",
      "title": "不同大小盘子叠放",
      "description": "将不同大小的盘子叠放成稳定的堆叠。",
      "material": "不同大小盘子叠放",
      "sop": ""
    },
    "materialCandidates": [
      "不同大小盘子叠放"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000487",
    "sourceSheet": "已分配A",
    "rowNumber": 488,
    "group": "ready",
    "space": "已分配",
    "taskName": "高层置物架取杯放台面",
    "description": "从高层置物架取出杯子并放到台面指定位置。",
    "taskGoal": "1) 杯子从高层置物架取下并放到台面指定位置；2) 杯子放置稳定且无碰撞；3) 置物架上目标位置无杯子残留；4) 台面与置物架前方无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000487",
      "title": "高层置物架取杯放台面",
      "description": "从高层置物架取出杯子并放到台面指定位置。",
      "material": "高层置物架取杯放台面",
      "sop": ""
    },
    "materialCandidates": [
      "高层置物架取杯放台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000488",
    "sourceSheet": "已分配A",
    "rowNumber": 489,
    "group": "ready",
    "space": "已分配",
    "taskName": "台面有晾晒架的餐具换位整理",
    "description": "将晾晒架与台面上的餐具换位并整理摆放。",
    "taskGoal": "1) 餐具按要求完成换位且摆放稳定；2) 晾晒架上餐具排列有序且不互相卡住；3) 台面餐具摆放合理且不遮挡；4) 台面与晾晒架周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000488",
      "title": "台面有晾晒架的餐具换位整理",
      "description": "将晾晒架与台面上的餐具换位并整理摆放。",
      "material": "台面有晾晒架、餐具换位",
      "sop": ""
    },
    "materialCandidates": [
      "台面有晾晒架",
      "餐具换位"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000489",
    "sourceSheet": "已分配A",
    "rowNumber": 490,
    "group": "ready",
    "space": "已分配",
    "taskName": "将白板笔按颜色分类放好",
    "description": "将白板笔按颜色分类并放到指定位置。",
    "taskGoal": "1) 白板笔按颜色分组并放入指定收纳位置；2) 收纳后排列整齐且便于取用；3) 台面无散落白板笔；4) 收纳区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000489",
      "title": "将白板笔按颜色分类放好",
      "description": "将白板笔按颜色分类并放到指定位置。",
      "material": "将白板笔按颜",
      "sop": ""
    },
    "materialCandidates": [
      "将白板笔按颜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000490",
    "sourceSheet": "已分配A",
    "rowNumber": 491,
    "group": "ready",
    "space": "已分配",
    "taskName": "保鲜盒套叠整理放入高柜",
    "description": "将保鲜盒套叠整理并放入高柜指定位置。",
    "taskGoal": "1) 保鲜盒按尺寸套叠整理且堆叠稳定；2) 套叠后的保鲜盒放入高柜指定位置；3) 台面无保鲜盒残留；4) 高柜与台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000490",
      "title": "保鲜盒套叠整理放入高柜",
      "description": "将保鲜盒套叠整理并放入高柜指定位置。",
      "material": "保鲜盒套叠高柜",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒套叠高柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000491",
    "sourceSheet": "已分配A",
    "rowNumber": 492,
    "group": "ready",
    "space": "已分配",
    "taskName": "清洁用具归位（挂毛巾 / 放海绵）",
    "description": "将毛巾与海绵等清洁用具归位到指定位置。",
    "taskGoal": "1) 毛巾挂到指定挂点且不掉落；2) 海绵放入指定收纳位且摆放稳定；3) 台面与水槽边无清洁用具残留；4) 清洁区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000491",
      "title": "清洁用具归位（挂毛巾 / 放海绵）",
      "description": "将毛巾与海绵等清洁用具归位到指定位置。",
      "material": "清洁用具归位（挂毛巾、放海绵",
      "sop": ""
    },
    "materialCandidates": [
      "清洁用具归位（挂毛巾",
      "放海绵"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000492",
    "sourceSheet": "已分配A",
    "rowNumber": 493,
    "group": "ready",
    "space": "已分配",
    "taskName": "餐具摆放 (折叠餐巾)",
    "description": "折叠餐巾并将餐具摆放到指定位置。",
    "taskGoal": "1) 餐巾完成折叠且形态稳定；2) 餐具按要求摆放到指定位置且对齐合理；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000492",
      "title": "餐具摆放 (折叠餐巾)",
      "description": "折叠餐巾并将餐具摆放到指定位置。",
      "material": "餐具、餐巾",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "餐巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000493",
    "sourceSheet": "已分配A",
    "rowNumber": 494,
    "group": "ready",
    "space": "已分配",
    "taskName": "餐具摆放 (中式家宴)",
    "description": "按中式家宴摆台要求摆放餐具。",
    "taskGoal": "1) 餐具按中式摆台要求放到指定位置；2) 餐具摆放整齐且间距合理；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000493",
      "title": "餐具摆放 (中式家宴)",
      "description": "按中式家宴摆台要求摆放餐具。",
      "material": "餐具、中式家宴",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "中式家宴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000494",
    "sourceSheet": "已分配A",
    "rowNumber": 495,
    "group": "material",
    "space": "已分配",
    "taskName": "餐具摆放 (西式简餐)",
    "description": "按西式简餐摆台要求摆放餐具。",
    "taskGoal": "1) 餐具按西式摆台要求放到指定位置；2) 餐具摆放整齐且朝向一致；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000494",
      "title": "餐具摆放 (西式简餐)",
      "description": "按西式简餐摆台要求摆放餐具。",
      "material": "",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "西式简餐"
    ],
    "materialStatus": "待匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000495",
    "sourceSheet": "已分配A",
    "rowNumber": 496,
    "group": "ready",
    "space": "已分配",
    "taskName": "将调味料撒在食物上",
    "description": "将调味料撒在食物上并保持台面整洁。",
    "taskGoal": "1) 调味料被撒在目标食物上且不明显撒落到台面；2) 调味料容器放回指定位置且保持关闭状态；3) 台面无明显调味料残留；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000495",
      "title": "将调味料撒在食物上",
      "description": "将调味料撒在食物上并保持台面整洁。",
      "material": "将调味料撒在食物上",
      "sop": ""
    },
    "materialCandidates": [
      "将调味料撒在食物上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000496",
    "sourceSheet": "已分配A",
    "rowNumber": 497,
    "group": "ready",
    "space": "已分配",
    "taskName": "摆相框",
    "description": "将相框摆放到指定位置并调整到合适朝向。",
    "taskGoal": "1) 相框放到指定位置且摆放稳定；2) 相框朝向正确且不倾斜；3) 放置表面整洁且无遮挡；4) 周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000496",
      "title": "摆相框",
      "description": "将相框摆放到指定位置并调整到合适朝向。",
      "material": "摆相框",
      "sop": ""
    },
    "materialCandidates": [
      "摆相框"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000497",
    "sourceSheet": "已分配A",
    "rowNumber": 498,
    "group": "ready",
    "space": "已分配",
    "taskName": "将文具盒放入背包",
    "description": "将文具盒放入背包的指定位置。",
    "taskGoal": "1) 文具盒放入背包指定隔层且摆放稳定；2) 背包内物品不被挤压且不易掉出；3) 桌面无文具盒残留；4) 背包周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000497",
      "title": "将文具盒放入背包",
      "description": "将文具盒放入背包的指定位置。",
      "material": "将文具盒背包",
      "sop": ""
    },
    "materialCandidates": [
      "将文具盒背包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000498",
    "sourceSheet": "已分配A",
    "rowNumber": 499,
    "group": "ready",
    "space": "已分配",
    "taskName": "烤两片面包",
    "description": "将面包放入烤面包机烤制并取出放到指定位置。",
    "taskGoal": "1) 面包完成烤制流程并被安全取出；2) 烤面包机在运行后恢复到停止状态；3) 烤好的面包放到指定位置且不掉落；4) 台面与烤面包机周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000498",
      "title": "烤两片面包",
      "description": "将面包放入烤面包机烤制并取出放到指定位置。",
      "material": "烤两片面包",
      "sop": ""
    },
    "materialCandidates": [
      "烤两片面包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000499",
    "sourceSheet": "已分配A",
    "rowNumber": 500,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳眼镜",
    "description": "将眼镜放入眼镜盒或指定位置并摆放稳定。",
    "taskGoal": "1) 眼镜放入眼镜盒或指定收纳位置且不受挤压；2) 眼镜摆放稳定且镜片不接触硬物；3) 台面无眼镜残留；4) 收纳区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000499",
      "title": "收纳眼镜",
      "description": "将眼镜放入眼镜盒或指定位置并摆放稳定。",
      "material": "眼镜",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000500",
    "sourceSheet": "已分配A",
    "rowNumber": 501,
    "group": "ready",
    "space": "已分配",
    "taskName": "收纳餐具：把马克杯挂上杯架",
    "description": "将马克杯挂到杯架并保持稳定。",
    "taskGoal": "1) 马克杯挂到指定杯架位置且不掉落；2) 杯子朝向合理且不与其他杯子碰撞；3) 台面无马克杯残留；4) 杯架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000500",
      "title": "收纳餐具：把马克杯挂上杯架",
      "description": "将马克杯挂到杯架并保持稳定。",
      "material": "餐具：马克杯挂上杯架",
      "sop": ""
    },
    "materialCandidates": [
      "餐具：马克杯挂上杯架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000501",
    "sourceSheet": "已分配A",
    "rowNumber": 502,
    "group": "ready",
    "space": "已分配",
    "taskName": "台面杯子倒置入晾干架",
    "description": "将杯子倒置放入晾干架并摆放稳定。",
    "taskGoal": "1) 杯子倒置放入晾干架指定位置且稳定；2) 杯子不滑落且不压到其他餐具；3) 台面无该杯子残留；4) 晾干架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000501",
      "title": "台面杯子倒置入晾干架",
      "description": "将杯子倒置放入晾干架并摆放稳定。",
      "material": "台面杯子倒置入晾干架",
      "sop": ""
    },
    "materialCandidates": [
      "台面杯子倒置入晾干架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000502",
    "sourceSheet": "已分配A",
    "rowNumber": 503,
    "group": "ready",
    "space": "已分配",
    "taskName": "冲泡一杯速溶咖啡",
    "description": "将速溶咖啡冲泡到杯中并将杯子放到指定位置。",
    "taskGoal": "1) 速溶咖啡冲泡完成且杯中无明显干粉结块；2) 杯子放到指定位置且摆放稳定；3) 台面无明显咖啡粉或液体残留；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000502",
      "title": "冲泡一杯速溶咖啡",
      "description": "将速溶咖啡冲泡到杯中并将杯子放到指定位置。",
      "material": "冲泡一杯速溶咖啡",
      "sop": ""
    },
    "materialCandidates": [
      "冲泡一杯速溶咖啡"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000503",
    "sourceSheet": "已分配A",
    "rowNumber": 504,
    "group": "ready",
    "space": "已分配",
    "taskName": "调料盒归位 (抽屉式收纳)",
    "description": "将调料盒放回抽屉式收纳的指定位置。",
    "taskGoal": "1) 调料盒放入抽屉指定分区且摆放稳定；2) 抽屉内物品排列有序且不互相挤压；3) 台面无调料盒残留；4) 抽屉状态符合要求且台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000503",
      "title": "调料盒归位 (抽屉式收纳)",
      "description": "将调料盒放回抽屉式收纳的指定位置。",
      "material": "调料盒归位、抽屉式",
      "sop": ""
    },
    "materialCandidates": [
      "调料盒归位",
      "抽屉式"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000504",
    "sourceSheet": "已分配A",
    "rowNumber": 505,
    "group": "ready",
    "space": "已分配",
    "taskName": "将锅盖盖在锅上",
    "description": "将锅盖盖到锅上并放置到指定位置。",
    "taskGoal": "1) 锅盖与锅体正确对齐并完全盖合；2) 合盖后的锅具摆放稳定且不滑移；3) 台面无散落锅盖或锅具残留在非目标位置；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000504",
      "title": "将锅盖盖在锅上",
      "description": "将锅盖盖到锅上并放置到指定位置。",
      "material": "将锅盖盖在锅上",
      "sop": ""
    },
    "materialCandidates": [
      "将锅盖盖在锅上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000505",
    "sourceSheet": "已分配A",
    "rowNumber": 506,
    "group": "ready",
    "space": "已分配",
    "taskName": "保鲜盒入低柜",
    "description": "将保鲜盒放入低柜指定位置并摆放稳定。",
    "taskGoal": "1) 保鲜盒放入低柜指定位置且摆放稳定；2) 柜内物品排列有序且不挤压；3) 台面无保鲜盒残留；4) 低柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000505",
      "title": "保鲜盒入低柜",
      "description": "将保鲜盒放入低柜指定位置并摆放稳定。",
      "material": "保鲜盒入低柜",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒入低柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000506",
    "sourceSheet": "已分配A",
    "rowNumber": 507,
    "group": "ready",
    "space": "已分配",
    "taskName": "将白板笔盖好并放回笔筒",
    "description": "将白板笔盖好并放回笔筒。",
    "taskGoal": "1) 白板笔笔盖盖合到位且不松脱；2) 白板笔放入笔筒且摆放有序；3) 台面无散落白板笔或笔盖；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000506",
      "title": "将白板笔盖好并放回笔筒",
      "description": "将白板笔盖好并放回笔筒。",
      "material": "将白板笔盖好、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "将白板笔盖好",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000507",
    "sourceSheet": "已分配A",
    "rowNumber": 508,
    "group": "ready",
    "space": "已分配",
    "taskName": "制作一杯手冲咖啡（准备阶段）",
    "description": "准备手冲咖啡所需器具与材料并摆放到指定位置。",
    "taskGoal": "1) 手冲所需器具与材料摆放到指定位置且布局有序；2) 关键器具放置稳定且便于后续使用；3) 台面无与准备无关的散落物；4) 准备区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000507",
      "title": "制作一杯手冲咖啡（准备阶段）",
      "description": "准备手冲咖啡所需器具与材料并摆放到指定位置。",
      "material": "制作一杯手冲",
      "sop": ""
    },
    "materialCandidates": [
      "制作一杯手冲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000508",
    "sourceSheet": "已分配A",
    "rowNumber": 509,
    "group": "ready",
    "space": "已分配",
    "taskName": "将一瓶空的矿泉水瓶压扁回收",
    "description": "将空矿泉水瓶压扁并放入回收容器。",
    "taskGoal": "1) 矿泉水瓶被压扁且形态稳定；2) 压扁后的瓶子放入回收容器且不掉出；3) 操作区域无瓶子碎片或其他残留物；4) 回收区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000508",
      "title": "将一瓶空的矿泉水瓶压扁回收",
      "description": "将空矿泉水瓶压扁并放入回收容器。",
      "material": "将一瓶空、矿泉水瓶压扁回收",
      "sop": ""
    },
    "materialCandidates": [
      "将一瓶空",
      "矿泉水瓶压扁回收"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000509",
    "sourceSheet": "已分配A",
    "rowNumber": 510,
    "group": "ready",
    "space": "已分配",
    "taskName": "制作一个简易三明治",
    "description": "将食材组合成简易三明治并放到指定位置。",
    "taskGoal": "1) 三明治完成组装且结构稳定不散开；2) 成品放到指定位置且不污染台面；3) 台面无明显食材残留或散落；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000509",
      "title": "制作一个简易三明治",
      "description": "将食材组合成简易三明治并放到指定位置。",
      "material": "制作一个简易三明治",
      "sop": ""
    },
    "materialCandidates": [
      "制作一个简易三明治"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过"
  },
  {
    "id": "vn-import-000510",
    "sourceSheet": "未分配B",
    "rowNumber": 2,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理浴盐",
    "description": "把浴盐拆封后倒入浴缸中。",
    "taskGoal": "1) 浴盐已倒入浴缸且无明显外溢到地面；2) 空包装不留在地面；3) 浴缸周围地面无浴盐颗粒残留。",
    "normalized": {
      "taskId": "vn-import-000510",
      "title": "整理浴盐",
      "description": "把浴盐拆封后倒入浴缸中。",
      "material": "浴盐",
      "sop": ""
    },
    "materialCandidates": [
      "浴盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000511",
    "sourceSheet": "未分配B",
    "rowNumber": 3,
    "group": "review",
    "space": "卧室",
    "taskName": "拧紧指甲油瓶盖",
    "description": "旋开指甲油瓶盖检查后再旋紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000511",
      "title": "拧紧指甲油瓶盖",
      "description": "旋开指甲油瓶盖检查后再旋紧。",
      "material": "指甲油瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "指甲油瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000512",
    "sourceSheet": "未分配B",
    "rowNumber": 4,
    "group": "review",
    "space": "卫生间",
    "taskName": "擦拭镜面水渍",
    "description": "把镜面上的水渍和指印擦掉。",
    "taskGoal": "1) 镜面无可见水渍与指印；2) 洗手台面无清洁布残留；3) 镜面前方可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000512",
      "title": "擦拭镜面水渍",
      "description": "把镜面上的水渍和指印擦掉。",
      "material": "镜面水渍",
      "sop": ""
    },
    "materialCandidates": [
      "镜面水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000513",
    "sourceSheet": "未分配B",
    "rowNumber": 5,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理浴室角落毛发",
    "description": "把浴室角落的毛发扫起并倒入垃圾桶。",
    "taskGoal": "1) 角落地面无可见毛发；2) 毛发位于垃圾桶内；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000513",
      "title": "整理浴室角落毛发",
      "description": "把浴室角落的毛发扫起并倒入垃圾桶。",
      "material": "浴室角落毛发",
      "sop": ""
    },
    "materialCandidates": [
      "浴室角落毛发"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000514",
    "sourceSheet": "未分配B",
    "rowNumber": 6,
    "group": "review",
    "space": "卫生间",
    "taskName": "打开排风扇",
    "description": "按下排风扇的大开关完成一次开合。",
    "taskGoal": "1) 排风扇完成一次开启与关闭且最终处于关闭状态；2) 开关回到关闭状态；3) 开关区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000514",
      "title": "打开排风扇",
      "description": "按下排风扇的大开关完成一次开合。",
      "material": "排风扇",
      "sop": ""
    },
    "materialCandidates": [
      "排风扇"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000515",
    "sourceSheet": "未分配B",
    "rowNumber": 7,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理毛巾架滑杆",
    "description": "把毛巾架滑杆推拉到指定位置。",
    "taskGoal": "1) 滑杆到达目标位置标记；2) 滑杆不回弹且保持固定；3) 毛巾架周围无遮挡影响操作。",
    "normalized": {
      "taskId": "vn-import-000515",
      "title": "整理毛巾架滑杆",
      "description": "把毛巾架滑杆推拉到指定位置。",
      "material": "毛巾架滑杆",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾架滑杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000516",
    "sourceSheet": "未分配B",
    "rowNumber": 8,
    "group": "review",
    "space": "卫生间",
    "taskName": "更换牙刷刷头",
    "description": "把马桶刷旧刷头取下并装上新刷头。",
    "taskGoal": "1) 新刷头安装到位且不松动；2) 旧刷头不留在地面或台面；3) 马桶刷放置稳定且不倒伏。",
    "normalized": {
      "taskId": "vn-import-000516",
      "title": "更换牙刷刷头",
      "description": "把马桶刷旧刷头取下并装上新刷头。",
      "material": "牙刷刷头",
      "sop": ""
    },
    "materialCandidates": [
      "牙刷刷头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000517",
    "sourceSheet": "未分配B",
    "rowNumber": 9,
    "group": "review",
    "space": "厨房",
    "taskName": "擦拭厨房水槽边缘",
    "description": "把水槽边缘的水渍和污垢擦掉。",
    "taskGoal": "1) 水槽边缘无可见水渍与污垢；2) 台面无清洁布残留；3) 水槽周边主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000517",
      "title": "擦拭厨房水槽边缘",
      "description": "把水槽边缘的水渍和污垢擦掉。",
      "material": "厨房水槽边缘",
      "sop": ""
    },
    "materialCandidates": [
      "厨房水槽边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000518",
    "sourceSheet": "未分配B",
    "rowNumber": 10,
    "group": "review",
    "space": "厨房",
    "taskName": "擦拭油烟机外壳",
    "description": "把油烟机外壳的油渍和指印擦掉。",
    "taskGoal": "1) 外壳无可见油渍和指印；2) 灶台周围无清洁布残留；3) 油烟机下方操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000518",
      "title": "擦拭油烟机外壳",
      "description": "把油烟机外壳的油渍和指印擦掉。",
      "material": "油烟机外壳",
      "sop": ""
    },
    "materialCandidates": [
      "油烟机外壳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000519",
    "sourceSheet": "未分配B",
    "rowNumber": 11,
    "group": "review",
    "space": "厨房",
    "taskName": "关掉燃气灶",
    "description": "旋转燃气灶的大旋钮到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 灶台处于关闭状态且无工作指示；3) 灶台操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000519",
      "title": "关掉燃气灶",
      "description": "旋转燃气灶的大旋钮到关闭位置。",
      "material": "关掉燃气灶",
      "sop": ""
    },
    "materialCandidates": [
      "关掉燃气灶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000520",
    "sourceSheet": "未分配B",
    "rowNumber": 12,
    "group": "review",
    "space": "厨房",
    "taskName": "整理菜叶",
    "description": "把台面上的菜叶碎屑收集并倒入厨余桶。",
    "taskGoal": "1) 台面无可见菜叶碎屑；2) 菜叶碎屑位于厨余桶内；3) 台面主要可用区域无遮挡且无碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000520",
      "title": "整理菜叶",
      "description": "把台面上的菜叶碎屑收集并倒入厨余桶。",
      "material": "菜叶",
      "sop": ""
    },
    "materialCandidates": [
      "菜叶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000521",
    "sourceSheet": "未分配B",
    "rowNumber": 13,
    "group": "review",
    "space": "餐厅",
    "taskName": "擦掉餐椅手印",
    "description": "把餐椅靠背上的手印擦掉。",
    "taskGoal": "1) 靠背无可见手印；2) 椅子周围无清洁布残留；3) 地面无水渍或污渍残留。",
    "normalized": {
      "taskId": "vn-import-000521",
      "title": "擦掉餐椅手印",
      "description": "把餐椅靠背上的手印擦掉。",
      "material": "餐椅手印",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅手印"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000522",
    "sourceSheet": "未分配B",
    "rowNumber": 14,
    "group": "review",
    "space": "餐厅",
    "taskName": "整理果汁",
    "description": "把果汁从瓶中倒入水壶中。",
    "taskGoal": "1) 果汁位于水壶内且无明显外溢；2) 水壶与果汁瓶保持直立稳定；3) 桌面无果汁滴落残留。",
    "normalized": {
      "taskId": "vn-import-000522",
      "title": "整理果汁",
      "description": "把果汁从瓶中倒入水壶中。",
      "material": "果汁",
      "sop": ""
    },
    "materialCandidates": [
      "果汁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000523",
    "sourceSheet": "未分配B",
    "rowNumber": 15,
    "group": "review",
    "space": "卧室",
    "taskName": "擦拭床头插座面板",
    "description": "把插座面板上的灰尘和指印擦掉。",
    "taskGoal": "1) 面板无可见灰尘与指印；2) 面板周围无清洁布残留；3) 插座区域无遮挡且可正常使用。",
    "normalized": {
      "taskId": "vn-import-000523",
      "title": "擦拭床头插座面板",
      "description": "把插座面板上的灰尘和指印擦掉。",
      "material": "床头插座面板",
      "sop": ""
    },
    "materialCandidates": [
      "床头插座面板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000524",
    "sourceSheet": "未分配B",
    "rowNumber": 16,
    "group": "review",
    "space": "餐厅",
    "taskName": "拧紧饮水瓶旋盖",
    "description": "拧开饮水瓶旋盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 桌面无瓶盖散放或部件残留。",
    "normalized": {
      "taskId": "vn-import-000524",
      "title": "拧紧饮水瓶旋盖",
      "description": "拧开饮水瓶旋盖后再拧紧。",
      "material": "饮水瓶旋盖",
      "sop": ""
    },
    "materialCandidates": [
      "饮水瓶旋盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000525",
    "sourceSheet": "未分配B",
    "rowNumber": 17,
    "group": "review",
    "space": "厨房",
    "taskName": "关上水龙头把手",
    "description": "检查水龙头并把把手复位到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 水龙头无出水；3) 水槽周围台面无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000525",
      "title": "关上水龙头把手",
      "description": "检查水龙头并把把手复位到关闭位置。",
      "material": "水龙头手",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000526",
    "sourceSheet": "未分配B",
    "rowNumber": 18,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理卫生间杂物",
    "description": "把地漏周围的杂物清理掉并保持地漏通畅。",
    "taskGoal": "1) 地漏周围无可见杂物与毛发；2) 地漏开口无遮挡；3) 地面无杂物残留且通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000526",
      "title": "整理卫生间杂物",
      "description": "把地漏周围的杂物清理掉并保持地漏通畅。",
      "material": "卫生间杂物",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间杂物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000527",
    "sourceSheet": "未分配B",
    "rowNumber": 19,
    "group": "review",
    "space": "厨房",
    "taskName": "关上抽屉锅铲",
    "description": "把抽屉拉开取出锅铲后放回并关上抽屉。",
    "taskGoal": "1) 锅铲位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 台面与地面无锅铲残留。",
    "normalized": {
      "taskId": "vn-import-000527",
      "title": "关上抽屉锅铲",
      "description": "把抽屉拉开取出锅铲后放回并关上抽屉。",
      "material": "抽屉锅铲",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉锅铲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000528",
    "sourceSheet": "未分配B",
    "rowNumber": 20,
    "group": "review",
    "space": "卧室",
    "taskName": "关上橱柜储物盒",
    "description": "把储物盒放入橱柜后把柜门关上。",
    "taskGoal": "1) 储物盒位于橱柜内且放置稳定；2) 橱柜门完全闭合且无明显缝隙；3) 台面主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000528",
      "title": "关上橱柜储物盒",
      "description": "把储物盒放入橱柜后把柜门关上。",
      "material": "橱柜储物盒",
      "sop": ""
    },
    "materialCandidates": [
      "橱柜储物盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000529",
    "sourceSheet": "未分配B",
    "rowNumber": 21,
    "group": "review",
    "space": "卫生间",
    "taskName": "关上淋浴阀门把手",
    "description": "检查淋浴阀门并把把手复位到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 花洒无出水；3) 淋浴区操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000529",
      "title": "关上淋浴阀门把手",
      "description": "检查淋浴阀门并把把手复位到关闭位置。",
      "material": "淋浴阀门手",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴阀门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000530",
    "sourceSheet": "未分配B",
    "rowNumber": 22,
    "group": "review",
    "space": "厨房",
    "taskName": "整理切配食材",
    "description": "把切好的食材分装进保鲜盒并盖合。",
    "taskGoal": "1) 食材位于保鲜盒内且无明显散落；2) 保鲜盒盖完全闭合且不翘起；3) 台面无食材碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000530",
      "title": "整理切配食材",
      "description": "把切好的食材分装进保鲜盒并盖合。",
      "material": "切配食材",
      "sop": ""
    },
    "materialCandidates": [
      "切配食材"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000531",
    "sourceSheet": "未分配B",
    "rowNumber": 23,
    "group": "review",
    "space": "客厅",
    "taskName": "更换垃圾桶垃圾袋",
    "description": "把旧垃圾袋取出并换上新垃圾袋后系紧袋口。",
    "taskGoal": "1) 新垃圾袋套在垃圾桶上且边缘不滑落；2) 旧垃圾袋不留在地面通行区域；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000531",
      "title": "更换垃圾桶垃圾袋",
      "description": "把旧垃圾袋取出并换上新垃圾袋后系紧袋口。",
      "material": "垃圾桶垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾桶垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000532",
    "sourceSheet": "未分配B",
    "rowNumber": 24,
    "group": "review",
    "space": "厨房",
    "taskName": "整理新海绵",
    "description": "把新海绵拆封后放到清洁架上。",
    "taskGoal": "1) 海绵位于清洁架上且放置稳定；2) 空包装不留在台面或地面；3) 水槽周边台面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000532",
      "title": "整理新海绵",
      "description": "把新海绵拆封后放到清洁架上。",
      "material": "新海绵",
      "sop": ""
    },
    "materialCandidates": [
      "新海绵"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000533",
    "sourceSheet": "未分配B",
    "rowNumber": 25,
    "group": "review",
    "space": "厨房",
    "taskName": "系紧围裙颈带",
    "description": "把围裙颈带系紧并打结固定。",
    "taskGoal": "1) 颈带系紧且结固定不松开；2) 带子不拖地且不影响通行区域；3) 地面无带子拖曳。",
    "normalized": {
      "taskId": "vn-import-000533",
      "title": "系紧围裙颈带",
      "description": "把围裙颈带系紧并打结固定。",
      "material": "系紧围裙颈带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧围裙颈带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000534",
    "sourceSheet": "未分配B",
    "rowNumber": 26,
    "group": "review",
    "space": "厨房",
    "taskName": "扣好香料罐翻盖",
    "description": "把香料罐翻盖扣合闭合。",
    "taskGoal": "1) 翻盖完全闭合且不弹开；2) 罐口无明显缝隙且香料不外露；3) 台面无香料颗粒散落。",
    "normalized": {
      "taskId": "vn-import-000534",
      "title": "扣好香料罐翻盖",
      "description": "把香料罐翻盖扣合闭合。",
      "material": "香料罐翻盖",
      "sop": ""
    },
    "materialCandidates": [
      "香料罐翻盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000535",
    "sourceSheet": "未分配B",
    "rowNumber": 27,
    "group": "review",
    "space": "餐厅",
    "taskName": "拧紧蜂蜜挤压嘴盖",
    "description": "拧开蜂蜜挤压嘴盖后再拧紧。",
    "taskGoal": "1) 瓶嘴盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无蜂蜜滴落残留。",
    "normalized": {
      "taskId": "vn-import-000535",
      "title": "拧紧蜂蜜挤压嘴盖",
      "description": "拧开蜂蜜挤压嘴盖后再拧紧。",
      "material": "蜂蜜挤压嘴盖",
      "sop": ""
    },
    "materialCandidates": [
      "蜂蜜挤压嘴盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000536",
    "sourceSheet": "未分配B",
    "rowNumber": 28,
    "group": "review",
    "space": "卧室",
    "taskName": "整理床单角",
    "description": "把床单角塞入床垫下并拉平固定。",
    "taskGoal": "1) 床单角塞入床垫下且不滑出；2) 床单表面无明显褶皱堆叠；3) 床边通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000536",
      "title": "整理床单角",
      "description": "把床单角塞入床垫下并拉平固定。",
      "material": "床单角",
      "sop": ""
    },
    "materialCandidates": [
      "床单角"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000537",
    "sourceSheet": "未分配B",
    "rowNumber": 29,
    "group": "review",
    "space": "阳台",
    "taskName": "整理洗衣凝珠",
    "description": "把凝珠补充包装撕开后倒入收纳盒并盖合。",
    "taskGoal": "1) 凝珠位于收纳盒内且无明显散落；2) 收纳盒处于闭合状态且不弹开；3) 空包装不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000537",
      "title": "整理洗衣凝珠",
      "description": "把凝珠补充包装撕开后倒入收纳盒并盖合。",
      "material": "洗衣凝珠",
      "sop": ""
    },
    "materialCandidates": [
      "洗衣凝珠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000538",
    "sourceSheet": "未分配B",
    "rowNumber": 30,
    "group": "review",
    "space": "卫生间",
    "taskName": "关上擦手巾",
    "description": "把擦手巾折叠后放入抽屉并关上抽屉。",
    "taskGoal": "1) 擦手巾折叠后位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 台面无擦手巾残留。",
    "normalized": {
      "taskId": "vn-import-000538",
      "title": "关上擦手巾",
      "description": "把擦手巾折叠后放入抽屉并关上抽屉。",
      "material": "擦手巾",
      "sop": ""
    },
    "materialCandidates": [
      "擦手巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000539",
    "sourceSheet": "未分配B",
    "rowNumber": 31,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理淋浴玻璃水渍",
    "description": "用刮水器把淋浴玻璃上的水渍刮干净。",
    "taskGoal": "1) 玻璃表面无可见水渍与水痕；2) 玻璃下沿与地面无积水残留；3) 刮水器不留在通行区域。",
    "normalized": {
      "taskId": "vn-import-000539",
      "title": "整理淋浴玻璃水渍",
      "description": "用刮水器把淋浴玻璃上的水渍刮干净。",
      "material": "淋浴玻璃水渍",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴玻璃水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000540",
    "sourceSheet": "未分配B",
    "rowNumber": 32,
    "group": "review",
    "space": "餐厅",
    "taskName": "打开橱柜门",
    "description": "把打开的橱柜门关到完全闭合。",
    "taskGoal": "1) 橱柜门完全闭合且无明显缝隙；2) 橱柜门不反弹打开；3) 橱柜门前区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000540",
      "title": "打开橱柜门",
      "description": "把打开的橱柜门关到完全闭合。",
      "material": "橱柜门",
      "sop": ""
    },
    "materialCandidates": [
      "橱柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000541",
    "sourceSheet": "未分配B",
    "rowNumber": 33,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理卫生间纸屑",
    "description": "把卫生间地面的纸屑扫起并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见纸屑；2) 纸屑位于垃圾桶内；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000541",
      "title": "整理卫生间纸屑",
      "description": "把卫生间地面的纸屑扫起并倒入垃圾桶。",
      "material": "卫生间纸屑",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间纸屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000542",
    "sourceSheet": "未分配B",
    "rowNumber": 34,
    "group": "review",
    "space": "卫生间",
    "taskName": "关闭浴室水龙头",
    "description": "把水龙头把手旋到关闭位置。",
    "taskGoal": "1) 把手位于关闭位置标记；2) 水龙头无出水；3) 洗手台面无多余物体遮挡把手区域。",
    "normalized": {
      "taskId": "vn-import-000542",
      "title": "关闭浴室水龙头",
      "description": "把水龙头把手旋到关闭位置。",
      "material": "浴室水龙头",
      "sop": ""
    },
    "materialCandidates": [
      "浴室水龙头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000543",
    "sourceSheet": "未分配B",
    "rowNumber": 35,
    "group": "review",
    "space": "厨房",
    "taskName": "拧紧花生酱瓶盖",
    "description": "拧开花生酱瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无酱料滴落残留。",
    "normalized": {
      "taskId": "vn-import-000543",
      "title": "拧紧花生酱瓶盖",
      "description": "拧开花生酱瓶盖后再拧紧。",
      "material": "花生酱瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "花生酱瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000544",
    "sourceSheet": "未分配B",
    "rowNumber": 36,
    "group": "review",
    "space": "卫生间",
    "taskName": "整理新牙刷",
    "description": "把新牙刷拆封后放入牙刷杯。",
    "taskGoal": "1) 牙刷位于牙刷杯内且放置稳定；2) 空包装不留在洗手台或地面；3) 洗手台面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000544",
      "title": "整理新牙刷",
      "description": "把新牙刷拆封后放入牙刷杯。",
      "material": "新牙刷",
      "sop": ""
    },
    "materialCandidates": [
      "新牙刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000545",
    "sourceSheet": "未分配B",
    "rowNumber": 37,
    "group": "review",
    "space": "卫生间",
    "taskName": "系紧浴袍腰带",
    "description": "把浴袍腰带系紧并打结固定。",
    "taskGoal": "1) 腰带系紧且结固定不松开；2) 腰带不拖地且不占用通行区域；3) 地面无腰带拖曳。",
    "normalized": {
      "taskId": "vn-import-000545",
      "title": "系紧浴袍腰带",
      "description": "把浴袍腰带系紧并打结固定。",
      "material": "系紧浴袍腰带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧浴袍腰带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000546",
    "sourceSheet": "未分配B",
    "rowNumber": 38,
    "group": "review",
    "space": "客厅",
    "taskName": "擦拭出风口板",
    "description": "把空调出风口面板的灰尘擦掉。",
    "taskGoal": "1) 面板无可见灰尘；2) 周围无清洁布残留；3) 出风口前方无遮挡。",
    "normalized": {
      "taskId": "vn-import-000546",
      "title": "擦拭出风口板",
      "description": "把空调出风口面板的灰尘擦掉。",
      "material": "出风口板",
      "sop": ""
    },
    "materialCandidates": [
      "出风口板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000547",
    "sourceSheet": "未分配B",
    "rowNumber": 39,
    "group": "review",
    "space": "餐厅",
    "taskName": "整理餐厅地面米粒",
    "description": "把餐厅地面的米粒扫起并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见米粒与碎屑；2) 米粒位于垃圾桶内；3) 餐厅通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000547",
      "title": "整理餐厅地面米粒",
      "description": "把餐厅地面的米粒扫起并倒入垃圾桶。",
      "material": "餐厅地面米粒",
      "sop": ""
    },
    "materialCandidates": [
      "餐厅地面米粒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000548",
    "sourceSheet": "未分配B",
    "rowNumber": 40,
    "group": "review",
    "space": "卫生间",
    "taskName": "擦干地面积水",
    "description": "把卫生间地面的小积水擦干。",
    "taskGoal": "1) 地面无可见积水与水痕；2) 地面无吸水布残留；3) 卫生间通行区域畅通无阻。",
    "normalized": {
      "taskId": "vn-import-000548",
      "title": "擦干地面积水",
      "description": "把卫生间地面的小积水擦干。",
      "material": "擦干地面积水",
      "sop": ""
    },
    "materialCandidates": [
      "擦干地面积水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000549",
    "sourceSheet": "未分配B",
    "rowNumber": 41,
    "group": "review",
    "space": "厨房",
    "taskName": "关上冷冻抽屉冰袋",
    "description": "把冷冻抽屉拉开取出冰袋后放回并关上抽屉。",
    "taskGoal": "1) 冰袋位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 地面与台面无冰袋残留。",
    "normalized": {
      "taskId": "vn-import-000549",
      "title": "关上冷冻抽屉冰袋",
      "description": "把冷冻抽屉拉开取出冰袋后放回并关上抽屉。",
      "material": "冷冻抽屉冰袋",
      "sop": ""
    },
    "materialCandidates": [
      "冷冻抽屉冰袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000550",
    "sourceSheet": "未分配B",
    "rowNumber": 42,
    "group": "review",
    "space": "",
    "taskName": "打开淋浴门",
    "description": "把淋浴门打开后再关到完全闭合。",
    "taskGoal": "1) 淋浴门完成一次开启与关闭且最终完全闭合；2) 门缝无明显间隙；3) 淋浴区入口无遮挡。",
    "normalized": {
      "taskId": "vn-import-000550",
      "title": "打开淋浴门",
      "description": "把淋浴门打开后再关到完全闭合。",
      "material": "淋浴门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000551",
    "sourceSheet": "未分配B",
    "rowNumber": 43,
    "group": "review",
    "space": "",
    "taskName": "擦拭餐椅坐面污渍",
    "description": "把餐椅坐面的污渍擦掉。",
    "taskGoal": "1) 坐面无可见污渍与水痕；2) 椅子周围无清洁布残留；3) 地面无滴落残留。",
    "normalized": {
      "taskId": "vn-import-000551",
      "title": "擦拭餐椅坐面污渍",
      "description": "把餐椅坐面的污渍擦掉。",
      "material": "餐椅坐面污渍",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐面污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000552",
    "sourceSheet": "未分配B",
    "rowNumber": 44,
    "group": "review",
    "space": "",
    "taskName": "擦拭房门把手指印",
    "description": "把房门把手和周围的指印擦掉。",
    "taskGoal": "1) 把手区域无可见指印；2) 门口周围无清洁布残留；3) 门前通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000552",
      "title": "擦拭房门把手指印",
      "description": "把房门把手和周围的指印擦掉。",
      "material": "房门手指印",
      "sop": ""
    },
    "materialCandidates": [
      "房门手指印"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000553",
    "sourceSheet": "未分配B",
    "rowNumber": 45,
    "group": "review",
    "space": "",
    "taskName": "关上厨房燃气阀门",
    "description": "检查燃气阀门并把大旋钮复位到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 阀门处于关闭状态且无工作指示；3) 阀门周围无遮挡。",
    "normalized": {
      "taskId": "vn-import-000553",
      "title": "关上厨房燃气阀门",
      "description": "检查燃气阀门并把大旋钮复位到关闭位置。",
      "material": "厨房燃气阀门",
      "sop": ""
    },
    "materialCandidates": [
      "厨房燃气阀门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000554",
    "sourceSheet": "未分配B",
    "rowNumber": 46,
    "group": "review",
    "space": "",
    "taskName": "开合垃圾桶盖",
    "description": "把垃圾桶翻盖打开后再扣回闭合。",
    "taskGoal": "1) 翻盖完成一次开启与闭合且最终闭合；2) 翻盖不反弹打开；3) 垃圾桶周围通行区域畅通。",
    "normalized": {
      "taskId": "vn-import-000554",
      "title": "开合垃圾桶盖",
      "description": "把垃圾桶翻盖打开后再扣回闭合。",
      "material": "开合垃圾桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "开合垃圾桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000555",
    "sourceSheet": "未分配B",
    "rowNumber": 47,
    "group": "review",
    "space": "",
    "taskName": "擦拭梳妆台",
    "description": "把梳妆台表面的灰尘擦掉。",
    "taskGoal": "1) 表面无可见灰尘；2) 表面无清洁布残留；3) 主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000555",
      "title": "擦拭梳妆台",
      "description": "把梳妆台表面的灰尘擦掉。",
      "material": "梳妆台",
      "sop": ""
    },
    "materialCandidates": [
      "梳妆台"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000556",
    "sourceSheet": "未分配B",
    "rowNumber": 48,
    "group": "review",
    "space": "",
    "taskName": "装回净化器滤网",
    "description": "把空气净化器滤网取出后装回到位。",
    "taskGoal": "1) 滤网安装到位且不松动；2) 盖板处于闭合状态且无明显缝隙；3) 地面无滤网或部件残留。",
    "normalized": {
      "taskId": "vn-import-000556",
      "title": "装回净化器滤网",
      "description": "把空气净化器滤网取出后装回到位。",
      "material": "装回净化器滤网",
      "sop": ""
    },
    "materialCandidates": [
      "装回净化器滤网"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000557",
    "sourceSheet": "未分配B",
    "rowNumber": 49,
    "group": "review",
    "space": "",
    "taskName": "擦拭水龙头水渍",
    "description": "把水龙头外壁的水渍和指印擦掉。",
    "taskGoal": "1) 水龙头外壁无可见水渍与指印；2) 水槽周边台面无清洁布残留；3) 水槽主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000557",
      "title": "擦拭水龙头水渍",
      "description": "把水龙头外壁的水渍和指印擦掉。",
      "material": "水龙头水渍",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000558",
    "sourceSheet": "未分配B",
    "rowNumber": 50,
    "group": "review",
    "space": "",
    "taskName": "切片苹果",
    "description": "把苹果切成片并装入盘中。",
    "taskGoal": "1) 苹果被切成片且苹果片位于盘中；2) 砧板上无未切整颗苹果残留；3) 台面无苹果碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000558",
      "title": "切片苹果",
      "description": "把苹果切成片并装入盘中。",
      "material": "切片苹果",
      "sop": ""
    },
    "materialCandidates": [
      "切片苹果"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000559",
    "sourceSheet": "未分配B",
    "rowNumber": 51,
    "group": "review",
    "space": "",
    "taskName": "切片香蕉",
    "description": "把香蕉剥皮后切成片并装入盘中。",
    "taskGoal": "1) 香蕉片位于盘中；2) 香蕉皮不留在台面或地面；3) 台面无香蕉碎屑残留。",
    "normalized": {
      "taskId": "vn-import-000559",
      "title": "切片香蕉",
      "description": "把香蕉剥皮后切成片并装入盘中。",
      "material": "切片香蕉",
      "sop": ""
    },
    "materialCandidates": [
      "切片香蕉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000560",
    "sourceSheet": "未分配B",
    "rowNumber": 52,
    "group": "review",
    "space": "",
    "taskName": "补充抽纸",
    "description": "把抽纸补充包装拆开并放入纸巾盒。",
    "taskGoal": "1) 抽纸位于纸巾盒内且可顺畅抽取；2) 纸巾盒处于闭合状态或盖板到位；3) 空包装不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000560",
      "title": "补充抽纸",
      "description": "把抽纸补充包装拆开并放入纸巾盒。",
      "material": "补充抽纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充抽纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000561",
    "sourceSheet": "未分配B",
    "rowNumber": 53,
    "group": "review",
    "space": "",
    "taskName": "系紧厨余袋袋口",
    "description": "把厨余袋袋口系紧后放入垃圾桶。",
    "taskGoal": "1) 袋口系紧且不松开；2) 厨余袋位于垃圾桶内；3) 地面与台面无厨余散落。",
    "normalized": {
      "taskId": "vn-import-000561",
      "title": "系紧厨余袋袋口",
      "description": "把厨余袋袋口系紧后放入垃圾桶。",
      "material": "系紧厨余袋袋口",
      "sop": ""
    },
    "materialCandidates": [
      "系紧厨余袋袋口"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000562",
    "sourceSheet": "未分配B",
    "rowNumber": 54,
    "group": "review",
    "space": "",
    "taskName": "收纳床单",
    "description": "把床单折叠后放入收纳箱并盖合。",
    "taskGoal": "1) 床单折叠后位于收纳箱内；2) 收纳箱处于闭合状态且不弹开；3) 床面与地面无床单拖曳残留。",
    "normalized": {
      "taskId": "vn-import-000562",
      "title": "收纳床单",
      "description": "把床单折叠后放入收纳箱并盖合。",
      "material": "床单",
      "sop": ""
    },
    "materialCandidates": [
      "床单"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000563",
    "sourceSheet": "未分配B",
    "rowNumber": 55,
    "group": "review",
    "space": "",
    "taskName": "收纳内衣",
    "description": "把内衣折叠后放入抽屉并关上抽屉。",
    "taskGoal": "1) 内衣折叠后位于抽屉内；2) 抽屉完全闭合且无明显缝隙；3) 床面与地面无内衣残留。",
    "normalized": {
      "taskId": "vn-import-000563",
      "title": "收纳内衣",
      "description": "把内衣折叠后放入抽屉并关上抽屉。",
      "material": "内衣",
      "sop": ""
    },
    "materialCandidates": [
      "内衣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000564",
    "sourceSheet": "未分配B",
    "rowNumber": 56,
    "group": "review",
    "space": "",
    "taskName": "倒入奶粉",
    "description": "把奶粉袋撕开后倒入储存罐并盖合。",
    "taskGoal": "1) 奶粉位于储存罐内且无明显外溢；2) 罐盖完全闭合且不松开；3) 台面无粉末散落与包装残留。",
    "normalized": {
      "taskId": "vn-import-000564",
      "title": "倒入奶粉",
      "description": "把奶粉袋撕开后倒入储存罐并盖合。",
      "material": "奶粉",
      "sop": ""
    },
    "materialCandidates": [
      "奶粉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000565",
    "sourceSheet": "未分配B",
    "rowNumber": 57,
    "group": "review",
    "space": "",
    "taskName": "贴上浴室防滑贴",
    "description": "把防滑贴背纸剥离后贴到浴室地面指定区域。",
    "taskGoal": "1) 防滑贴贴合平整且不翘边；2) 背纸不留在地面或台面；3) 地面无多余贴纸残片。",
    "normalized": {
      "taskId": "vn-import-000565",
      "title": "贴上浴室防滑贴",
      "description": "把防滑贴背纸剥离后贴到浴室地面指定区域。",
      "material": "贴上浴室防滑贴",
      "sop": ""
    },
    "materialCandidates": [
      "贴上浴室防滑贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000566",
    "sourceSheet": "未分配B",
    "rowNumber": 58,
    "group": "review",
    "space": "",
    "taskName": "拧紧胡椒研磨器盖",
    "description": "拧开胡椒研磨器盖后再拧紧。",
    "taskGoal": "1) 盖子完成一次打开与关闭且最终拧紧；2) 研磨器保持直立稳定；3) 台面无调味料散落残留。",
    "normalized": {
      "taskId": "vn-import-000566",
      "title": "拧紧胡椒研磨器盖",
      "description": "拧开胡椒研磨器盖后再拧紧。",
      "material": "胡椒研磨器盖",
      "sop": ""
    },
    "materialCandidates": [
      "胡椒研磨器盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000567",
    "sourceSheet": "未分配B",
    "rowNumber": 59,
    "group": "review",
    "space": "",
    "taskName": "切丝生姜",
    "description": "把生姜切成丝并装入保鲜盒后盖合。",
    "taskGoal": "1) 生姜被切成丝且生姜丝位于保鲜盒内；2) 保鲜盒盖完全闭合且不翘起；3) 台面与砧板无生姜碎屑散落。",
    "normalized": {
      "taskId": "vn-import-000567",
      "title": "切丝生姜",
      "description": "把生姜切成丝并装入保鲜盒后盖合。",
      "material": "切丝生姜",
      "sop": ""
    },
    "materialCandidates": [
      "切丝生姜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000568",
    "sourceSheet": "未分配B",
    "rowNumber": 60,
    "group": "review",
    "space": "",
    "taskName": "剥掉洋葱外皮",
    "description": "把洋葱外皮剥掉并把洋葱放回砧板上。",
    "taskGoal": "1) 洋葱外皮被移除且不留在砧板上；2) 洋葱位于砧板上且未散落到台面；3) 洋葱皮不留在台面或地面。",
    "normalized": {
      "taskId": "vn-import-000568",
      "title": "剥掉洋葱外皮",
      "description": "把洋葱外皮剥掉并把洋葱放回砧板上。",
      "material": "剥掉洋葱外皮",
      "sop": ""
    },
    "materialCandidates": [
      "剥掉洋葱外皮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000569",
    "sourceSheet": "未分配B",
    "rowNumber": 61,
    "group": "review",
    "space": "",
    "taskName": "摆放能量棒",
    "description": "把能量棒包装撕开后把能量棒放到盘中。",
    "taskGoal": "1) 能量棒位于盘中；2) 空包装不留在茶几或地面；3) 茶几表面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000569",
      "title": "摆放能量棒",
      "description": "把能量棒包装撕开后把能量棒放到盘中。",
      "material": "能量棒",
      "sop": ""
    },
    "materialCandidates": [
      "能量棒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000570",
    "sourceSheet": "未分配B",
    "rowNumber": 62,
    "group": "review",
    "space": "",
    "taskName": "拧紧沐浴露瓶盖",
    "description": "拧开沐浴露瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面或地面无液体滴落残留。",
    "normalized": {
      "taskId": "vn-import-000570",
      "title": "拧紧沐浴露瓶盖",
      "description": "拧开沐浴露瓶盖后再拧紧。",
      "material": "沐浴露瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "沐浴露瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000571",
    "sourceSheet": "未分配B",
    "rowNumber": 63,
    "group": "review",
    "space": "",
    "taskName": "插入吸管",
    "description": "把吸管拆封后插入饮料杯中。",
    "taskGoal": "1) 吸管插在杯中且放置稳定；2) 空包装不留在桌面或地面；3) 桌面无包装碎片残留。",
    "normalized": {
      "taskId": "vn-import-000571",
      "title": "插入吸管",
      "description": "把吸管拆封后插入饮料杯中。",
      "material": "插入吸管",
      "sop": ""
    },
    "materialCandidates": [
      "插入吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000572",
    "sourceSheet": "未分配B",
    "rowNumber": 64,
    "group": "review",
    "space": "",
    "taskName": "装盒熟肉片",
    "description": "把熟肉片分装进保鲜盒并盖合。",
    "taskGoal": "1) 肉片位于保鲜盒内且无明显散落；2) 保鲜盒盖完全闭合且不翘起；3) 台面无肉片残渣与汁液残留。",
    "normalized": {
      "taskId": "vn-import-000572",
      "title": "装盒熟肉片",
      "description": "把熟肉片分装进保鲜盒并盖合。",
      "material": "装盒熟肉片",
      "sop": ""
    },
    "materialCandidates": [
      "装盒熟肉片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000573",
    "sourceSheet": "未分配B",
    "rowNumber": 65,
    "group": "review",
    "space": "",
    "taskName": "倒入咖啡粉",
    "description": "把咖啡粉袋撕开后倒入滤杯中。",
    "taskGoal": "1) 咖啡粉位于滤杯内且无明显外溢；2) 空包装不留在台面或地面；3) 台面无咖啡粉散落残留。",
    "normalized": {
      "taskId": "vn-import-000573",
      "title": "倒入咖啡粉",
      "description": "把咖啡粉袋撕开后倒入滤杯中。",
      "material": "咖啡粉",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡粉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000574",
    "sourceSheet": "未分配B",
    "rowNumber": 66,
    "group": "review",
    "space": "",
    "taskName": "折叠餐巾纸",
    "description": "把餐巾纸折叠后放入餐巾架。",
    "taskGoal": "1) 餐巾纸折叠后位于餐巾架内；2) 餐桌表面无散放餐巾纸残留；3) 餐桌主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000574",
      "title": "折叠餐巾纸",
      "description": "把餐巾纸折叠后放入餐巾架。",
      "material": "餐巾纸",
      "sop": ""
    },
    "materialCandidates": [
      "餐巾纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000575",
    "sourceSheet": "未分配B",
    "rowNumber": 67,
    "group": "review",
    "space": "",
    "taskName": "切段香肠",
    "description": "把香肠切成段并装入盘中。",
    "taskGoal": "1) 香肠被切成段且香肠段位于盘中；2) 砧板上无未切整根香肠残留；3) 台面无碎屑与汁液散落。",
    "normalized": {
      "taskId": "vn-import-000575",
      "title": "切段香肠",
      "description": "把香肠切成段并装入盘中。",
      "material": "切段香肠",
      "sop": ""
    },
    "materialCandidates": [
      "切段香肠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000576",
    "sourceSheet": "未分配B",
    "rowNumber": 68,
    "group": "review",
    "space": "",
    "taskName": "倒入汤料",
    "description": "把汤料包撕开后倒入锅中。",
    "taskGoal": "1) 汤料位于锅内且无明显外溢；2) 空包装不留在台面或地面；3) 灶台周边无汤料散落残留。",
    "normalized": {
      "taskId": "vn-import-000576",
      "title": "倒入汤料",
      "description": "把汤料包撕开后倒入锅中。",
      "material": "汤料",
      "sop": ""
    },
    "materialCandidates": [
      "汤料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000577",
    "sourceSheet": "未分配B",
    "rowNumber": 69,
    "group": "review",
    "space": "",
    "taskName": "拧紧护理液盖",
    "description": "拧开护理液瓶盖后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 洗手台面无液体滴落残留。",
    "normalized": {
      "taskId": "vn-import-000577",
      "title": "拧紧护理液盖",
      "description": "拧开护理液瓶盖后再拧紧。",
      "material": "护理液盖",
      "sop": ""
    },
    "materialCandidates": [
      "护理液盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000578",
    "sourceSheet": "未分配B",
    "rowNumber": 70,
    "group": "review",
    "space": "",
    "taskName": "补充纸巾盒",
    "description": "把未拆封的纸巾补充装拆开并放入纸巾盒。",
    "taskGoal": "1. 纸巾补充装已拆封；2. 纸巾被正确放入纸巾盒内并可正常抽取；3. 空包装已移出可使用区域。",
    "normalized": {
      "taskId": "vn-import-000578",
      "title": "补充纸巾盒",
      "description": "把未拆封的纸巾补充装拆开并放入纸巾盒。",
      "material": "补充纸巾盒",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸巾盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000579",
    "sourceSheet": "未分配B",
    "rowNumber": 71,
    "group": "review",
    "space": "",
    "taskName": "补充茶",
    "description": "把未拆封的茶包拆开并放入收纳罐。",
    "taskGoal": "1. 茶包包装已拆封；2. 茶包被整齐放入收纳罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000579",
      "title": "补充茶",
      "description": "把未拆封的茶包拆开并放入收纳罐。",
      "material": "补充茶",
      "sop": ""
    },
    "materialCandidates": [
      "补充茶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000580",
    "sourceSheet": "未分配B",
    "rowNumber": 72,
    "group": "review",
    "space": "",
    "taskName": "拧紧果酱瓶",
    "description": "把果酱瓶的盖子旋紧并封好。",
    "taskGoal": "1. 果酱瓶盖已完全旋紧；2. 果酱瓶直立放置在指定区域；3. 台面上无未封口的瓶罐。",
    "normalized": {
      "taskId": "vn-import-000580",
      "title": "拧紧果酱瓶",
      "description": "把果酱瓶的盖子旋紧并封好。",
      "material": "果酱瓶",
      "sop": ""
    },
    "materialCandidates": [
      "果酱瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000581",
    "sourceSheet": "未分配B",
    "rowNumber": 73,
    "group": "review",
    "space": "",
    "taskName": "叠放餐巾布",
    "description": "把餐巾布折叠并整齐叠放。",
    "taskGoal": "1. 所有布餐巾被折叠成统一形状并叠放整齐；2. 餐桌上无展开的餐巾残留。",
    "normalized": {
      "taskId": "vn-import-000581",
      "title": "叠放餐巾布",
      "description": "把餐巾布折叠并整齐叠放。",
      "material": "叠放餐巾布",
      "sop": ""
    },
    "materialCandidates": [
      "叠放餐巾布"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000582",
    "sourceSheet": "未分配B",
    "rowNumber": 74,
    "group": "review",
    "space": "",
    "taskName": "补充保鲜膜",
    "description": "把未拆封的保鲜膜拆开并放入抽屉。",
    "taskGoal": "1. 保鲜膜外包装已拆封并可正常抽取；2. 保鲜膜被放入抽屉指定区域；3. 空外包装或撕下的封条已移至垃圾区；4. 抽屉处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000582",
      "title": "补充保鲜膜",
      "description": "把未拆封的保鲜膜拆开并放入抽屉。",
      "material": "补充保鲜膜",
      "sop": ""
    },
    "materialCandidates": [
      "补充保鲜膜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000583",
    "sourceSheet": "未分配B",
    "rowNumber": 75,
    "group": "review",
    "space": "",
    "taskName": "倒入维生素软糖",
    "description": "旋开糖果罐的盖子并把维生素软糖倒入糖果罐。",
    "taskGoal": "1. 软糖补充装已拆封；2. 软糖被倒入糖果罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000583",
      "title": "倒入维生素软糖",
      "description": "旋开糖果罐的盖子并把维生素软糖倒入糖果罐。",
      "material": "维生素软糖",
      "sop": ""
    },
    "materialCandidates": [
      "维生素软糖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000584",
    "sourceSheet": "未分配B",
    "rowNumber": 76,
    "group": "review",
    "space": "",
    "taskName": "关闭插排开关",
    "description": "把电源插排开关按到关闭位置。",
    "taskGoal": "1. 插排开关已切换到关闭状态；2. 插排保持放置在原区域且无电源开关处于开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000584",
      "title": "关闭插排开关",
      "description": "把电源插排开关按到关闭位置。",
      "material": "插排开关",
      "sop": ""
    },
    "materialCandidates": [
      "插排开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000585",
    "sourceSheet": "未分配B",
    "rowNumber": 77,
    "group": "review",
    "space": "",
    "taskName": "拧紧保温杯杯盖",
    "description": "把保温杯杯盖旋紧并放回原位。",
    "taskGoal": "1. 保温杯杯盖已完全旋紧；2. 保温杯直立放置在指定位置；3. 桌面无未旋紧的杯盖状态残留。",
    "normalized": {
      "taskId": "vn-import-000585",
      "title": "拧紧保温杯杯盖",
      "description": "把保温杯杯盖旋紧并放回原位。",
      "material": "保温杯杯盖",
      "sop": ""
    },
    "materialCandidates": [
      "保温杯杯盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000586",
    "sourceSheet": "未分配B",
    "rowNumber": 78,
    "group": "review",
    "space": "",
    "taskName": "更换垃圾袋",
    "description": "给垃圾桶套上新的垃圾袋并整理好桶沿。",
    "taskGoal": "1. 新垃圾袋已正确套入垃圾桶并包覆桶沿；2. 垃圾袋开口平整可投入；3. 地面或台面无遗留包装。",
    "normalized": {
      "taskId": "vn-import-000586",
      "title": "更换垃圾袋",
      "description": "给垃圾桶套上新的垃圾袋并整理好桶沿。",
      "material": "垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000587",
    "sourceSheet": "未分配B",
    "rowNumber": 79,
    "group": "review",
    "space": "",
    "taskName": "撕下酸奶杯封膜",
    "description": "把酸奶杯封膜撕下并丢弃。",
    "taskGoal": "1. 酸奶杯封膜已完全撕除；2. 撕下的封膜已移至垃圾区；3. 台面上无封膜残留。",
    "normalized": {
      "taskId": "vn-import-000587",
      "title": "撕下酸奶杯封膜",
      "description": "把酸奶杯封膜撕下并丢弃。",
      "material": "撕下酸奶杯封膜",
      "sop": ""
    },
    "materialCandidates": [
      "撕下酸奶杯封膜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000588",
    "sourceSheet": "未分配B",
    "rowNumber": 80,
    "group": "review",
    "space": "",
    "taskName": "收纳毛巾",
    "description": "把毛巾折叠并整齐叠放。",
    "taskGoal": "1. 所有毛巾被折叠成统一形状并整齐叠放；2. 表面无展开毛巾残留。",
    "normalized": {
      "taskId": "vn-import-000588",
      "title": "收纳毛巾",
      "description": "把毛巾折叠并整齐叠放。",
      "material": "毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000589",
    "sourceSheet": "未分配B",
    "rowNumber": 81,
    "group": "review",
    "space": "",
    "taskName": "对齐衣架",
    "description": "把衣架方向整理一致并沿挂杆对齐。",
    "taskGoal": "1. 所有衣架朝向一致并沿挂杆对齐；2. 衣架排列整齐且无衣架歪斜挂放。",
    "normalized": {
      "taskId": "vn-import-000589",
      "title": "对齐衣架",
      "description": "把衣架方向整理一致并沿挂杆对齐。",
      "material": "衣架",
      "sop": ""
    },
    "materialCandidates": [
      "衣架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000590",
    "sourceSheet": "未分配B",
    "rowNumber": 82,
    "group": "review",
    "space": "",
    "taskName": "拧紧胡椒研磨器",
    "description": "把胡椒研磨器旋紧并放回原位。",
    "taskGoal": "1. 研磨器顶部旋盖已完全旋紧；2. 研磨器直立放置在餐桌指定区域；3. 餐桌无未旋紧容器残留。",
    "normalized": {
      "taskId": "vn-import-000590",
      "title": "拧紧胡椒研磨器",
      "description": "把胡椒研磨器旋紧并放回原位。",
      "material": "胡椒研磨器",
      "sop": ""
    },
    "materialCandidates": [
      "胡椒研磨器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000591",
    "sourceSheet": "未分配B",
    "rowNumber": 83,
    "group": "review",
    "space": "",
    "taskName": "归位回形针盒",
    "description": "把回形针倒入回形针盒并合上盒盖。",
    "taskGoal": "1. 补充装已拆封；2. 回形针被倒入盒中；3. 盒盖已合上；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000591",
      "title": "归位回形针盒",
      "description": "把回形针倒入回形针盒并合上盒盖。",
      "material": "归位回形针盒",
      "sop": ""
    },
    "materialCandidates": [
      "归位回形针盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000592",
    "sourceSheet": "未分配B",
    "rowNumber": 84,
    "group": "review",
    "space": "",
    "taskName": "归位窗帘绑带",
    "description": "把窗帘绑带整理好并固定住窗帘。",
    "taskGoal": "1. 窗帘被整齐束起并用绑带固定；2. 绑带处于稳固扣合状态；3. 无松散绑带或布料垂落杂乱。",
    "normalized": {
      "taskId": "vn-import-000592",
      "title": "归位窗帘绑带",
      "description": "把窗帘绑带整理好并固定住窗帘。",
      "material": "归位窗帘绑带",
      "sop": ""
    },
    "materialCandidates": [
      "归位窗帘绑带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000593",
    "sourceSheet": "未分配B",
    "rowNumber": 85,
    "group": "review",
    "space": "",
    "taskName": "关闭水壶底座开关",
    "description": "把电热水壶底座开关按到关闭位置。",
    "taskGoal": "1. 底座开关已切换到关闭状态；2. 水壶保持放置在底座上且无开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000593",
      "title": "关闭水壶底座开关",
      "description": "把电热水壶底座开关按到关闭位置。",
      "material": "水壶底座开关",
      "sop": ""
    },
    "materialCandidates": [
      "水壶底座开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000594",
    "sourceSheet": "未分配B",
    "rowNumber": 86,
    "group": "review",
    "space": "",
    "taskName": "盘好耳机线",
    "description": "把耳机线绕好并收纳归位。",
    "taskGoal": "1. 耳机线被绕成整齐线圈并固定；2. 线圈放置在指定区域；3. 桌面无散乱线材残留。",
    "normalized": {
      "taskId": "vn-import-000594",
      "title": "盘好耳机线",
      "description": "把耳机线绕好并收纳归位。",
      "material": "盘好耳机线",
      "sop": ""
    },
    "materialCandidates": [
      "盘好耳机线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000595",
    "sourceSheet": "未分配B",
    "rowNumber": 87,
    "group": "review",
    "space": "",
    "taskName": "合上牙签盒",
    "description": "把牙签盒盖合上并放好。",
    "taskGoal": "1. 牙签盒盖已合上；2. 牙签盒放置在餐桌指定区域；3. 餐桌无打开容器状态残留。",
    "normalized": {
      "taskId": "vn-import-000595",
      "title": "合上牙签盒",
      "description": "把牙签盒盖合上并放好。",
      "material": "牙签盒",
      "sop": ""
    },
    "materialCandidates": [
      "牙签盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000596",
    "sourceSheet": "未分配B",
    "rowNumber": 88,
    "group": "review",
    "space": "",
    "taskName": "补充纸杯",
    "description": "把未拆封的纸杯拆开并放入收纳筒。",
    "taskGoal": "1. 纸杯包装已拆封；2. 纸杯被放入收纳筒并整齐叠放；3. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000596",
      "title": "补充纸杯",
      "description": "把未拆封的纸杯拆开并放入收纳筒。",
      "material": "补充纸杯",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000597",
    "sourceSheet": "未分配B",
    "rowNumber": 89,
    "group": "review",
    "space": "",
    "taskName": "补充垃圾桶除臭剂",
    "description": "把未拆封的垃圾桶除臭剂拆开并放入浴室垃圾桶。",
    "taskGoal": "1. 除臭剂包装已拆封并完成启用；2. 除臭剂被放置在垃圾桶指定位置；3. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000597",
      "title": "补充垃圾桶除臭剂",
      "description": "把未拆封的垃圾桶除臭剂拆开并放入浴室垃圾桶。",
      "material": "补充垃圾桶除臭剂",
      "sop": ""
    },
    "materialCandidates": [
      "补充垃圾桶除臭剂"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000598",
    "sourceSheet": "未分配B",
    "rowNumber": 90,
    "group": "review",
    "space": "",
    "taskName": "取消微波加热",
    "description": "按下微波炉取消键停止加热。",
    "taskGoal": "1. 微波炉加热/计时状态已取消并恢复待机；2. 面板不再显示运行状态残留。",
    "normalized": {
      "taskId": "vn-import-000598",
      "title": "取消微波加热",
      "description": "按下微波炉取消键停止加热。",
      "material": "取消微波加热",
      "sop": ""
    },
    "materialCandidates": [
      "取消微波加热"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000599",
    "sourceSheet": "未分配B",
    "rowNumber": 91,
    "group": "review",
    "space": "",
    "taskName": "拧紧花生酱瓶",
    "description": "把花生酱瓶的盖子旋紧并封好。",
    "taskGoal": "1. 瓶盖已完全旋紧；2. 瓶子直立放置在指定区域；3. 台面无未封口瓶罐残留。",
    "normalized": {
      "taskId": "vn-import-000599",
      "title": "拧紧花生酱瓶",
      "description": "把花生酱瓶的盖子旋紧并封好。",
      "material": "花生酱瓶",
      "sop": ""
    },
    "materialCandidates": [
      "花生酱瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000600",
    "sourceSheet": "未分配B",
    "rowNumber": 92,
    "group": "review",
    "space": "",
    "taskName": "补充口香糖",
    "description": "把未拆封的口香糖拆开并放入收纳罐。",
    "taskGoal": "1. 补充装已拆封；2. 口香糖被放入收纳罐；3. 罐盖已重新旋紧；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000600",
      "title": "补充口香糖",
      "description": "把未拆封的口香糖拆开并放入收纳罐。",
      "material": "补充口香糖",
      "sop": ""
    },
    "materialCandidates": [
      "补充口香糖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000601",
    "sourceSheet": "未分配B",
    "rowNumber": 93,
    "group": "review",
    "space": "",
    "taskName": "插入扩香棒",
    "description": "旋开香薰瓶的盖子并插入扩香棒。",
    "taskGoal": "1. 香薰瓶盖已打开；2. 扩香棒已插入瓶内并直立展开；3. 瓶盖被妥善放置在指定区域；4. 桌面无散落扩香棒。",
    "normalized": {
      "taskId": "vn-import-000601",
      "title": "插入扩香棒",
      "description": "旋开香薰瓶的盖子并插入扩香棒。",
      "material": "插入扩香棒",
      "sop": ""
    },
    "materialCandidates": [
      "插入扩香棒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000602",
    "sourceSheet": "未分配B",
    "rowNumber": 94,
    "group": "review",
    "space": "",
    "taskName": "关闭台灯开关",
    "description": "把台灯开关按到关闭位置。",
    "taskGoal": "1. 台灯开关已切换到关闭状态；2. 台灯保持在桌面指定位置且无开启状态残留。",
    "normalized": {
      "taskId": "vn-import-000602",
      "title": "关闭台灯开关",
      "description": "把台灯开关按到关闭位置。",
      "material": "台灯开关",
      "sop": ""
    },
    "materialCandidates": [
      "台灯开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000603",
    "sourceSheet": "未分配B",
    "rowNumber": 95,
    "group": "review",
    "space": "",
    "taskName": "拧紧护理液盖",
    "description": "把隐形眼镜护理液瓶盖旋紧并复位到位。",
    "taskGoal": "1. 护理液瓶盖已完全旋紧；2. 瓶子直立放置在指定区域；3. 台面无未封口液体容器残留。",
    "normalized": {
      "taskId": "vn-import-000603",
      "title": "拧紧护理液盖",
      "description": "把隐形眼镜护理液瓶盖旋紧并复位到位。",
      "material": "护理液盖",
      "sop": ""
    },
    "materialCandidates": [
      "护理液盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000604",
    "sourceSheet": "未分配B",
    "rowNumber": 96,
    "group": "review",
    "space": "",
    "taskName": "倒入香料",
    "description": "旋开香料罐的盖子并把香料袋倒入香料罐。",
    "taskGoal": "1. 香料袋已拆封；2. 香料被倒入香料罐；3. 罐盖已重新旋紧；4. 空补充袋已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000604",
      "title": "倒入香料",
      "description": "旋开香料罐的盖子并把香料袋倒入香料罐。",
      "material": "香料",
      "sop": ""
    },
    "materialCandidates": [
      "香料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000605",
    "sourceSheet": "未分配B",
    "rowNumber": 97,
    "group": "review",
    "space": "",
    "taskName": "补充抽纸盒",
    "description": "把未拆封的纸巾补充装拆开并放入抽取盒。",
    "taskGoal": "1. 补充装已拆封；2. 纸巾被正确放入抽取盒并可抽取；3. 盒盖已合上；4. 空包装已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000605",
      "title": "补充抽纸盒",
      "description": "把未拆封的纸巾补充装拆开并放入抽取盒。",
      "material": "补充抽纸盒",
      "sop": ""
    },
    "materialCandidates": [
      "补充抽纸盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000606",
    "sourceSheet": "未分配B",
    "rowNumber": 98,
    "group": "review",
    "space": "",
    "taskName": "叠放购物袋",
    "description": "把可重复使用购物袋折叠并整齐叠放。",
    "taskGoal": "1. 购物袋被折叠成统一形状并叠放整齐；2. 折叠后的购物袋被放入指定收纳容器；3. 地面或台面无展开袋子残留。",
    "normalized": {
      "taskId": "vn-import-000606",
      "title": "叠放购物袋",
      "description": "把可重复使用购物袋折叠并整齐叠放。",
      "material": "叠放购物袋",
      "sop": ""
    },
    "materialCandidates": [
      "叠放购物袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000607",
    "sourceSheet": "未分配B",
    "rowNumber": 99,
    "group": "review",
    "space": "",
    "taskName": "贴上储物箱标签贴",
    "description": "撕下标签贴底纸并贴到储物箱上。",
    "taskGoal": "1. 标签贴纸已剥离并贴在收纳箱指定位置；2. 标签平整无翘边；3. 底纸已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000607",
      "title": "贴上储物箱标签贴",
      "description": "撕下标签贴底纸并贴到储物箱上。",
      "material": "贴上储物箱标签贴",
      "sop": ""
    },
    "materialCandidates": [
      "贴上储物箱标签贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000608",
    "sourceSheet": "未分配B",
    "rowNumber": 100,
    "group": "review",
    "space": "",
    "taskName": "挂上线缆标识牌",
    "description": "把线缆绕好并挂上线缆标识牌。",
    "taskGoal": "1. 标识牌已从底板剥离并固定在线缆指定位置；2. 线缆标识清晰且不易滑动；3. 底板废弃物已移至垃圾区。",
    "normalized": {
      "taskId": "vn-import-000608",
      "title": "挂上线缆标识牌",
      "description": "把线缆绕好并挂上线缆标识牌。",
      "material": "挂上线缆标识牌",
      "sop": ""
    },
    "materialCandidates": [
      "挂上线缆标识牌"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000609",
    "sourceSheet": "未分配B",
    "rowNumber": 101,
    "group": "review",
    "space": "",
    "taskName": "拧紧收纳罐盖",
    "description": "把收纳罐盖旋紧并整理好。",
    "taskGoal": "1. 罐盖已完全旋紧；2. 收纳罐直立放置在指定区域；3. 台面无未封口容器残留。",
    "normalized": {
      "taskId": "vn-import-000609",
      "title": "拧紧收纳罐盖",
      "description": "把收纳罐盖旋紧并整理好。",
      "material": "罐盖",
      "sop": ""
    },
    "materialCandidates": [
      "罐盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000610",
    "sourceSheet": "未分配B",
    "rowNumber": 102,
    "group": "review",
    "space": "",
    "taskName": "收纳工作手套",
    "description": "把工作手套折叠并整齐叠放。",
    "taskGoal": "1. 手套按左右配对并折叠整齐；2. 折叠后的手套放入指定收纳盒或抽屉；3. 台面无展开手套残留。",
    "normalized": {
      "taskId": "vn-import-000610",
      "title": "收纳工作手套",
      "description": "把工作手套折叠并整齐叠放。",
      "material": "工作手套",
      "sop": ""
    },
    "materialCandidates": [
      "工作手套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000611",
    "sourceSheet": "未分配B",
    "rowNumber": 103,
    "group": "review",
    "space": "",
    "taskName": "拧紧盐罐顶盖",
    "description": "把盐罐顶盖旋紧并复位到位。",
    "taskGoal": "1. 顶盖已完全旋紧并固定；2. 盐罐直立放置在指定区域；3. 台面无未旋紧顶盖状态残留。",
    "normalized": {
      "taskId": "vn-import-000611",
      "title": "拧紧盐罐顶盖",
      "description": "把盐罐顶盖旋紧并复位到位。",
      "material": "盐罐顶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盐罐顶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000612",
    "sourceSheet": "未分配B",
    "rowNumber": 104,
    "group": "review",
    "space": "",
    "taskName": "清理胶带残留",
    "description": "把包裹上的胶带残留撕下并清理干净。",
    "taskGoal": "1. 可见的胶带残留已被移除并集中放置在垃圾区；2. 盒面与边缘无松散胶带翘起；3. 开封区域保持整洁可用。",
    "normalized": {
      "taskId": "vn-import-000612",
      "title": "清理胶带残留",
      "description": "把包裹上的胶带残留撕下并清理干净。",
      "material": "胶带残留",
      "sop": ""
    },
    "materialCandidates": [
      "胶带残留"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000613",
    "sourceSheet": "未分配B",
    "rowNumber": 105,
    "group": "review",
    "space": "",
    "taskName": "锁上喷雾瓶扳机锁",
    "description": "把喷雾瓶扳机锁拨到锁定位置。",
    "taskGoal": "1. 扳机锁已切换到锁定状态且不可按压喷射；2. 喷雾瓶直立放置在指定区域；3. 周围无未锁定喷雾瓶状态残留。",
    "normalized": {
      "taskId": "vn-import-000613",
      "title": "锁上喷雾瓶扳机锁",
      "description": "把喷雾瓶扳机锁拨到锁定位置。",
      "material": "锁上喷雾瓶扳机锁",
      "sop": ""
    },
    "materialCandidates": [
      "锁上喷雾瓶扳机锁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000614",
    "sourceSheet": "未分配B",
    "rowNumber": 106,
    "group": "review",
    "space": "",
    "taskName": "扣好量勺环扣",
    "description": "把量勺环扣扣合并复位。",
    "taskGoal": "1. 量勺环扣已扣合闭合；2. 量勺整理成一串并放置在指定区域；3. 台面无散落单个量勺残留。",
    "normalized": {
      "taskId": "vn-import-000614",
      "title": "扣好量勺环扣",
      "description": "把量勺环扣扣合并复位。",
      "material": "量勺环扣",
      "sop": ""
    },
    "materialCandidates": [
      "量勺环扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000615",
    "sourceSheet": "未分配B",
    "rowNumber": 107,
    "group": "review",
    "space": "",
    "taskName": "插回吸管",
    "description": "把吸管插回杯盖并复位到位。",
    "taskGoal": "1. 吸管已插入杯盖并到位；2. 杯盖与杯体处于可正常使用状态；3. 台面无分散吸管或杯盖配件残留。",
    "normalized": {
      "taskId": "vn-import-000615",
      "title": "插回吸管",
      "description": "把吸管插回杯盖并复位到位。",
      "material": "插回吸管",
      "sop": ""
    },
    "materialCandidates": [
      "插回吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000616",
    "sourceSheet": "未分配B",
    "rowNumber": 108,
    "group": "review",
    "space": "",
    "taskName": "挂起围裙",
    "description": "把围裙系好并挂起来收纳。",
    "taskGoal": "1. 围裙系带已整理并系结固定；2. 围裙已挂到指定挂钩并收纳整齐；3. 台面或椅背无围裙残留。",
    "normalized": {
      "taskId": "vn-import-000616",
      "title": "挂起围裙",
      "description": "把围裙系好并挂起来收纳。",
      "material": "挂起围裙",
      "sop": ""
    },
    "materialCandidates": [
      "挂起围裙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000617",
    "sourceSheet": "未分配B",
    "rowNumber": 109,
    "group": "review",
    "space": "",
    "taskName": "夹入绕线夹",
    "description": "把耳机线绕好并夹入绕线夹收纳。",
    "taskGoal": "1. 耳机线缆已解开并绕成线圈；2. 线圈用绕线夹固定且不松散；3. 耳机放置在指定区域；4. 桌面无散落线缆残留。",
    "normalized": {
      "taskId": "vn-import-000617",
      "title": "夹入绕线夹",
      "description": "把耳机线绕好并夹入绕线夹收纳。",
      "material": "夹入绕线夹",
      "sop": ""
    },
    "materialCandidates": [
      "夹入绕线夹"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000618",
    "sourceSheet": "未分配B",
    "rowNumber": 110,
    "group": "review",
    "space": "",
    "taskName": "更换夜灯电池",
    "description": "给LED小夜灯安装电池。",
    "taskGoal": "1. 纽扣电池已正确装入；2. 电池仓盖已合上并固定；3. 周围无散落电池或包装残留；4. 小夜灯处于可使用状态。",
    "normalized": {
      "taskId": "vn-import-000618",
      "title": "更换夜灯电池",
      "description": "给LED小夜灯安装电池。",
      "material": "夜灯电池",
      "sop": ""
    },
    "materialCandidates": [
      "夜灯电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000619",
    "sourceSheet": "未分配B",
    "rowNumber": 111,
    "group": "review",
    "space": "",
    "taskName": "更换落地灯灯泡",
    "description": "把落地灯灯泡旋入并更换好。",
    "taskGoal": "1. 灯泡已旋入并固定到位；2. 灯具处于可正常使用状态；3. 周围无散落灯泡或包装残留。",
    "normalized": {
      "taskId": "vn-import-000619",
      "title": "更换落地灯灯泡",
      "description": "把落地灯灯泡旋入并更换好。",
      "material": "落地灯灯泡",
      "sop": ""
    },
    "materialCandidates": [
      "落地灯灯泡"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000620",
    "sourceSheet": "未分配B",
    "rowNumber": 112,
    "group": "review",
    "space": "",
    "taskName": "贴上充电器标签",
    "description": "把充电器标签粘贴到对应位置。",
    "taskGoal": "1. 标签已贴到指定充电器或线缆上且贴合平整；2. 底纸已移至垃圾区；3. 桌面无散落标签或贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000620",
      "title": "贴上充电器标签",
      "description": "把充电器标签粘贴到对应位置。",
      "material": "贴上充电器标签",
      "sop": ""
    },
    "materialCandidates": [
      "贴上充电器标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000621",
    "sourceSheet": "未分配B",
    "rowNumber": 113,
    "group": "review",
    "space": "",
    "taskName": "拉上枕套拉链",
    "description": "把枕套拉链拉上并闭合好。",
    "taskGoal": "1. 枕套拉链已完全拉合关闭；2. 枕套边缘平整且枕芯不外露；3. 床面无打开枕套状态残留。",
    "normalized": {
      "taskId": "vn-import-000621",
      "title": "拉上枕套拉链",
      "description": "把枕套拉链拉上并闭合好。",
      "material": "拉上枕套拉链",
      "sop": ""
    },
    "materialCandidates": [
      "拉上枕套拉链"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000622",
    "sourceSheet": "未分配B",
    "rowNumber": 114,
    "group": "review",
    "space": "",
    "taskName": "折叠收纳睡衣",
    "description": "把睡衣纽扣扣好并折叠收纳。",
    "taskGoal": "1. 纽扣已扣好且衣物整理平整；2. 睡衣已折叠成统一形状并放置在指定区域；3. 床面或椅面无展开睡衣残留。",
    "normalized": {
      "taskId": "vn-import-000622",
      "title": "折叠收纳睡衣",
      "description": "把睡衣纽扣扣好并折叠收纳。",
      "material": "睡衣",
      "sop": ""
    },
    "materialCandidates": [
      "睡衣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000623",
    "sourceSheet": "未分配B",
    "rowNumber": 115,
    "group": "review",
    "space": "",
    "taskName": "拧紧橄榄油瓶盖",
    "description": "把橄榄油瓶盖旋紧并封好。",
    "taskGoal": "1. 瓶盖已完全旋紧并密封；2. 油瓶直立放置在指定区域；3. 台面无未封口容器状态残留。",
    "normalized": {
      "taskId": "vn-import-000623",
      "title": "拧紧橄榄油瓶盖",
      "description": "把橄榄油瓶盖旋紧并封好。",
      "material": "橄榄油瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "橄榄油瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000624",
    "sourceSheet": "未分配B",
    "rowNumber": 116,
    "group": "review",
    "space": "",
    "taskName": "补充餐巾纸",
    "description": "把未拆封的餐巾纸拆开并放入餐巾盒。",
    "taskGoal": "1. 补充装已拆封；2. 餐巾纸已放入餐巾盒并可抽取；3. 餐巾盒恢复关闭或复位状态；4. 空包装已移至垃圾区且台面无残留。",
    "normalized": {
      "taskId": "vn-import-000624",
      "title": "补充餐巾纸",
      "description": "把未拆封的餐巾纸拆开并放入餐巾盒。",
      "material": "补充餐巾纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充餐巾纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000625",
    "sourceSheet": "未分配B",
    "rowNumber": 117,
    "group": "review",
    "space": "",
    "taskName": "插上手机充电线",
    "description": "把手机充电线插头插入对应接口并连接好。",
    "taskGoal": "1. 充电线已插入电源端并连接到设备端口；2. 设备处于明确的充电就绪或充电状态；3. 桌面无散落插头悬空状态残留。",
    "normalized": {
      "taskId": "vn-import-000625",
      "title": "插上手机充电线",
      "description": "把手机充电线插头插入对应接口并连接好。",
      "material": "插上手机充电线",
      "sop": ""
    },
    "materialCandidates": [
      "插上手机充电线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000626",
    "sourceSheet": "未分配B",
    "rowNumber": 118,
    "group": "review",
    "space": "",
    "taskName": "扣好饼干罐扣盖",
    "description": "把饼干罐扣盖扣紧并合好。",
    "taskGoal": "1. 罐盖已合上并扣合到位；2. 罐口处于明确封闭状态；3. 桌面无半开罐子状态残留。",
    "normalized": {
      "taskId": "vn-import-000626",
      "title": "扣好饼干罐扣盖",
      "description": "把饼干罐扣盖扣紧并合好。",
      "material": "饼干罐扣盖",
      "sop": ""
    },
    "materialCandidates": [
      "饼干罐扣盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000627",
    "sourceSheet": "未分配B",
    "rowNumber": 119,
    "group": "review",
    "space": "",
    "taskName": "撕下湿巾封口贴",
    "description": "撕开湿巾封口贴并把封口贴重新贴回。",
    "taskGoal": "1. 封口贴已复贴并压实使开口封闭；2. 边缘无起翘且贴合牢固；3. 周围无散落贴纸碎片残留。",
    "normalized": {
      "taskId": "vn-import-000627",
      "title": "撕下湿巾封口贴",
      "description": "撕开湿巾封口贴并把封口贴重新贴回。",
      "material": "撕下湿巾封口贴",
      "sop": ""
    },
    "materialCandidates": [
      "撕下湿巾封口贴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000628",
    "sourceSheet": "未分配B",
    "rowNumber": 120,
    "group": "review",
    "space": "",
    "taskName": "更换鼠标电池",
    "description": "给无线鼠标更换电池。",
    "taskGoal": "1. 电池已正确装入且电池盖已关闭固定；2. 鼠标处于可正常使用状态；3. 桌面无散落电池或小盖件残留。",
    "normalized": {
      "taskId": "vn-import-000628",
      "title": "更换鼠标电池",
      "description": "给无线鼠标更换电池。",
      "material": "鼠标电池",
      "sop": ""
    },
    "materialCandidates": [
      "鼠标电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000629",
    "sourceSheet": "未分配B",
    "rowNumber": 121,
    "group": "review",
    "space": "",
    "taskName": "更换纸巾卷",
    "description": "把新的纸巾卷装到纸巾架上。",
    "taskGoal": "1. 新纸巾卷已安装到纸巾架并可顺畅抽取；2. 外包装或旧纸筒已移至垃圾区；3. 台面无散落包装残留。",
    "normalized": {
      "taskId": "vn-import-000629",
      "title": "更换纸巾卷",
      "description": "把新的纸巾卷装到纸巾架上。",
      "material": "纸巾卷",
      "sop": ""
    },
    "materialCandidates": [
      "纸巾卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000630",
    "sourceSheet": "未分配B",
    "rowNumber": 122,
    "group": "review",
    "space": "",
    "taskName": "铺上垃圾袋套",
    "description": "把垃圾袋套入垃圾桶并铺好桶沿。",
    "taskGoal": "1. 垃圾袋已完整套入桶内并包覆桶沿；2. 袋口固定且不易滑落；3. 垃圾桶处于可正常使用的就绪状态。",
    "normalized": {
      "taskId": "vn-import-000630",
      "title": "铺上垃圾袋套",
      "description": "把垃圾袋套入垃圾桶并铺好桶沿。",
      "material": "铺上垃圾袋套",
      "sop": ""
    },
    "materialCandidates": [
      "铺上垃圾袋套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000631",
    "sourceSheet": "未分配B",
    "rowNumber": 123,
    "group": "review",
    "space": "",
    "taskName": "剥掉蒜瓣备菜",
    "description": "把蒜瓣剥皮并整理成备菜状态。",
    "taskGoal": "1. 蒜瓣已剥皮并集中放入碗内；2. 蒜皮已移至垃圾区；3. 台面无散落蒜皮残留。",
    "normalized": {
      "taskId": "vn-import-000631",
      "title": "剥掉蒜瓣备菜",
      "description": "把蒜瓣剥皮并整理成备菜状态。",
      "material": "剥掉蒜瓣备菜",
      "sop": ""
    },
    "materialCandidates": [
      "剥掉蒜瓣备菜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000632",
    "sourceSheet": "未分配B",
    "rowNumber": 124,
    "group": "review",
    "space": "",
    "taskName": "给盐瓶加盐",
    "description": "给盐瓶补充食盐并把瓶盖旋紧。",
    "taskGoal": "1. 盐已补充到盐瓶且无外溢；2. 盐瓶盖已旋紧或扣合到位；3. 台面无散落盐粒与包装残留。",
    "normalized": {
      "taskId": "vn-import-000632",
      "title": "给盐瓶加盐",
      "description": "给盐瓶补充食盐并把瓶盖旋紧。",
      "material": "给盐瓶加盐",
      "sop": ""
    },
    "materialCandidates": [
      "给盐瓶加盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000633",
    "sourceSheet": "未分配B",
    "rowNumber": 125,
    "group": "review",
    "space": "",
    "taskName": "撕下粘毛滚筒外层",
    "description": "撕下粘毛滚筒外层并换到新一层。",
    "taskGoal": "1. 已用外层纸已撕除并移至垃圾区；2. 滚筒表面露出新的可用层；3. 周边无散落废纸残留。",
    "normalized": {
      "taskId": "vn-import-000633",
      "title": "撕下粘毛滚筒外层",
      "description": "撕下粘毛滚筒外层并换到新一层。",
      "material": "撕下粘毛滚筒外层",
      "sop": ""
    },
    "materialCandidates": [
      "撕下粘毛滚筒外层"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000634",
    "sourceSheet": "未分配B",
    "rowNumber": 126,
    "group": "review",
    "space": "",
    "taskName": "给纸巾盒补纸",
    "description": "给纸巾盒补充纸巾并把纸巾整理好。",
    "taskGoal": "1. 新纸巾已放入纸巾盒并可顺畅抽取；2. 空包装已移至垃圾区；3. 纸巾盒处于关闭或复位状态且台面整洁。",
    "normalized": {
      "taskId": "vn-import-000634",
      "title": "给纸巾盒补纸",
      "description": "给纸巾盒补充纸巾并把纸巾整理好。",
      "material": "给纸巾盒补纸",
      "sop": ""
    },
    "materialCandidates": [
      "给纸巾盒补纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000635",
    "sourceSheet": "未分配B",
    "rowNumber": 127,
    "group": "review",
    "space": "",
    "taskName": "打结厨余垃圾袋",
    "description": "把厨余垃圾袋袋口打结封好。",
    "taskGoal": "1. 垃圾袋已打结封口且袋口不外翻；2. 袋内垃圾不外露且便于搬运；3. 周边无散落垃圾或打开袋口状态残留。",
    "normalized": {
      "taskId": "vn-import-000635",
      "title": "打结厨余垃圾袋",
      "description": "把厨余垃圾袋袋口打结封好。",
      "material": "打结厨余垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "打结厨余垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000636",
    "sourceSheet": "未分配B",
    "rowNumber": 128,
    "group": "review",
    "space": "",
    "taskName": "叠放浴巾",
    "description": "把浴巾折叠并整齐叠放。",
    "taskGoal": "1. 所有浴巾已折叠成大致一致的大小；2. 折叠后的浴巾整齐叠放在置物架/台面指定区域；3. 椅子/台面上不再遗留展开的浴巾。",
    "normalized": {
      "taskId": "vn-import-000636",
      "title": "叠放浴巾",
      "description": "把浴巾折叠并整齐叠放。",
      "material": "叠放浴巾",
      "sop": ""
    },
    "materialCandidates": [
      "叠放浴巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000637",
    "sourceSheet": "未分配B",
    "rowNumber": 129,
    "group": "review",
    "space": "",
    "taskName": "打开纸盒牛奶",
    "description": "打开纸盒牛奶的倒口。",
    "taskGoal": "1. 纸盒牛奶的倒口已打开形成可倒出的开口；2. 纸盒保持直立且结构完好，无明显破损。",
    "normalized": {
      "taskId": "vn-import-000637",
      "title": "打开纸盒牛奶",
      "description": "打开纸盒牛奶的倒口。",
      "material": "纸盒牛奶",
      "sop": ""
    },
    "materialCandidates": [
      "纸盒牛奶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000638",
    "sourceSheet": "未分配B",
    "rowNumber": 130,
    "group": "review",
    "space": "",
    "taskName": "按下遥控器",
    "description": "按下遥控器电源键。",
    "taskGoal": "1. 遥控器上的电源键已被按下；2. 被控设备进入开启或唤醒状态（如指示灯/屏幕点亮）。",
    "normalized": {
      "taskId": "vn-import-000638",
      "title": "按下遥控器",
      "description": "按下遥控器电源键。",
      "material": "遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000639",
    "sourceSheet": "未分配B",
    "rowNumber": 131,
    "group": "review",
    "space": "",
    "taskName": "挤出牙刷",
    "description": "把牙膏挤到牙刷上。",
    "taskGoal": "1. 牙刷刷毛上有适量牙膏；2. 牙膏盖已盖回并固定到位；3. 牙膏与牙刷位于洗手台上可直接取用的位置。",
    "normalized": {
      "taskId": "vn-import-000639",
      "title": "挤出牙刷",
      "description": "把牙膏挤到牙刷上。",
      "material": "挤出牙刷",
      "sop": ""
    },
    "materialCandidates": [
      "挤出牙刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000640",
    "sourceSheet": "未分配B",
    "rowNumber": 132,
    "group": "review",
    "space": "",
    "taskName": "剥皮橙子",
    "description": "把橙子剥皮并取出果肉。",
    "taskGoal": "1. 橙子外皮已被去除，果肉可直接食用；2. 果皮与残渣被集中放置在盘边或垃圾容器中；3. 果肉未与果皮混放。",
    "normalized": {
      "taskId": "vn-import-000640",
      "title": "剥皮橙子",
      "description": "把橙子剥皮并取出果肉。",
      "material": "剥皮橙子",
      "sop": ""
    },
    "materialCandidates": [
      "剥皮橙子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000641",
    "sourceSheet": "未分配B",
    "rowNumber": 133,
    "group": "review",
    "space": "",
    "taskName": "打开汽水瓶盖",
    "description": "旋开汽水瓶的瓶盖。",
    "taskGoal": "1. 汽水瓶瓶盖已旋开并与瓶口分离；2. 瓶口处于开启状态，可直接饮用或倒出；3. 瓶盖被保留并放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000641",
      "title": "打开汽水瓶盖",
      "description": "旋开汽水瓶的瓶盖。",
      "material": "汽水瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "汽水瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000642",
    "sourceSheet": "未分配B",
    "rowNumber": 134,
    "group": "review",
    "space": "",
    "taskName": "剥壳煮鸡蛋",
    "description": "把煮鸡蛋剥壳并取出鸡蛋。",
    "taskGoal": "1. 鸡蛋壳已全部剥离；2. 鸡蛋主体保持完整可食用；3. 蛋壳碎片已集中放置在纸巾或指定容器中。",
    "normalized": {
      "taskId": "vn-import-000642",
      "title": "剥壳煮鸡蛋",
      "description": "把煮鸡蛋剥壳并取出鸡蛋。",
      "material": "剥壳煮鸡蛋",
      "sop": ""
    },
    "materialCandidates": [
      "剥壳煮鸡蛋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000643",
    "sourceSheet": "未分配B",
    "rowNumber": 135,
    "group": "review",
    "space": "",
    "taskName": "挤出番茄酱包",
    "description": "把番茄酱从酱料包挤出。",
    "taskGoal": "1. 番茄酱已从小包挤出并落在盘中/小碟或食物指定区域；2. 番茄酱未大量溢出到盘外；3. 空酱包已放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000643",
      "title": "挤出番茄酱包",
      "description": "把番茄酱从酱料包挤出。",
      "material": "挤出番茄酱包",
      "sop": ""
    },
    "materialCandidates": [
      "挤出番茄酱包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000644",
    "sourceSheet": "未分配B",
    "rowNumber": 136,
    "group": "review",
    "space": "",
    "taskName": "连接乐高积木",
    "description": "把两块乐高积木拼接在一起。",
    "taskGoal": "1. 两块积木已正确对齐并牢固拼接；2. 凸点与孔位完全咬合，连接处无明显缝隙；3. 拼接后的积木保持在桌面可取用位置。",
    "normalized": {
      "taskId": "vn-import-000644",
      "title": "连接乐高积木",
      "description": "把两块乐高积木拼接在一起。",
      "material": "连接乐高积木",
      "sop": ""
    },
    "materialCandidates": [
      "连接乐高积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000645",
    "sourceSheet": "未分配B",
    "rowNumber": 137,
    "group": "review",
    "space": "",
    "taskName": "拉开易拉罐",
    "description": "拉起易拉罐拉环打开罐口。",
    "taskGoal": "1. 易拉罐拉环已拉起并打开罐口；2. 罐口完全开启且拉环仍与罐盖连接；3. 易拉罐保持直立且未明显外溢。",
    "normalized": {
      "taskId": "vn-import-000645",
      "title": "拉开易拉罐",
      "description": "拉起易拉罐拉环打开罐口。",
      "material": "易拉罐",
      "sop": ""
    },
    "materialCandidates": [
      "易拉罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000646",
    "sourceSheet": "未分配B",
    "rowNumber": 138,
    "group": "review",
    "space": "",
    "taskName": "拧干抹布",
    "description": "把抹布拧干并沥水。",
    "taskGoal": "1. 抹布被拧干至滴水显著减少；2. 抹布被放置/挂放在沥水架或指定位置；3. 水槽周边未遗留大量积水。",
    "normalized": {
      "taskId": "vn-import-000646",
      "title": "拧干抹布",
      "description": "把抹布拧干并沥水。",
      "material": "拧干抹布",
      "sop": ""
    },
    "materialCandidates": [
      "拧干抹布"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000647",
    "sourceSheet": "未分配B",
    "rowNumber": 139,
    "group": "review",
    "space": "",
    "taskName": "挤出唇膏",
    "description": "旋转唇膏底座把膏体旋出。",
    "taskGoal": "1. 唇膏膏体已旋出到可使用高度；2. 旋转机构停止稳定，膏体未过度旋出；3. 外盖被保留并放置在旁边。",
    "normalized": {
      "taskId": "vn-import-000647",
      "title": "挤出唇膏",
      "description": "旋转唇膏底座把膏体旋出。",
      "material": "挤出唇膏",
      "sop": ""
    },
    "materialCandidates": [
      "挤出唇膏"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000648",
    "sourceSheet": "未分配B",
    "rowNumber": 140,
    "group": "review",
    "space": "",
    "taskName": "剥壳花生",
    "description": "把花生剥壳并取出花生仁。",
    "taskGoal": "1. 花生壳已被打开，花生仁完整取出；2. 花生仁被放入指定容器中；3. 花生壳碎片与花生仁分开放置并保持整洁。",
    "normalized": {
      "taskId": "vn-import-000648",
      "title": "剥壳花生",
      "description": "把花生剥壳并取出花生仁。",
      "material": "剥壳花生",
      "sop": ""
    },
    "materialCandidates": [
      "剥壳花生"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000649",
    "sourceSheet": "未分配B",
    "rowNumber": 141,
    "group": "review",
    "space": "",
    "taskName": "掰开巧克力",
    "description": "把巧克力掰成小块并取出一块。",
    "taskGoal": "1. 巧克力沿分割线掰下至少一小块；2. 掰下的巧克力块完整放置在盘中/指定区域；3. 剩余巧克力保持整齐，未碎裂成多块。",
    "normalized": {
      "taskId": "vn-import-000649",
      "title": "掰开巧克力",
      "description": "把巧克力掰成小块并取出一块。",
      "material": "掰开巧克力",
      "sop": ""
    },
    "materialCandidates": [
      "掰开巧克力"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000650",
    "sourceSheet": "未分配B",
    "rowNumber": 142,
    "group": "review",
    "space": "",
    "taskName": "拉开化妆包/笔袋",
    "description": "把化妆包/笔袋拉链拉开。",
    "taskGoal": "1. 拉链已从闭合状态拉至完全打开；2. 袋口可清晰打开并露出内部空间；3. 拉链头停在打开端位置。",
    "normalized": {
      "taskId": "vn-import-000650",
      "title": "拉开化妆包/笔袋",
      "description": "把化妆包/笔袋拉链拉开。",
      "material": "化妆包/笔袋",
      "sop": ""
    },
    "materialCandidates": [
      "化妆包/笔袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000651",
    "sourceSheet": "未分配B",
    "rowNumber": 143,
    "group": "review",
    "space": "",
    "taskName": "撕下便签本",
    "description": "把便签从便签本上撕下。",
    "taskGoal": "1. 便签本最上面一页已沿胶边完整撕下；2. 撕下的便签纸保持完整平整，可直接书写使用；3. 便签本剩余页面保持整齐，未出现明显撕裂。",
    "normalized": {
      "taskId": "vn-import-000651",
      "title": "撕下便签本",
      "description": "把便签从便签本上撕下。",
      "material": "撕下便签本",
      "sop": ""
    },
    "materialCandidates": [
      "撕下便签本"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000652",
    "sourceSheet": "未分配B",
    "rowNumber": 144,
    "group": "review",
    "space": "",
    "taskName": "收纳积木",
    "description": "把地面散放的积木收拢并放入收纳箱。",
    "taskGoal": "1）积木全部在收纳箱内且无外溢；2）地面无散落积木且可用区域无多余物体残留；3）收纳箱放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000652",
      "title": "收纳积木",
      "description": "把地面散放的积木收拢并放入收纳箱。",
      "material": "积木",
      "sop": ""
    },
    "materialCandidates": [
      "积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000653",
    "sourceSheet": "未分配B",
    "rowNumber": 145,
    "group": "review",
    "space": "",
    "taskName": "摆放饮料瓶",
    "description": "把饮料瓶从桌面或冷藏区移到台面指定区域。",
    "taskGoal": "1）饮料瓶位于台面指定区域且稳定放置；2）桌面或冷藏区无遗留饮料瓶且无散落物；3）台面指定区域周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000653",
      "title": "摆放饮料瓶",
      "description": "把饮料瓶从桌面或冷藏区移到台面指定区域。",
      "material": "饮料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "饮料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000654",
    "sourceSheet": "未分配B",
    "rowNumber": 146,
    "group": "review",
    "space": "",
    "taskName": "放回薯片",
    "description": "把薯片从桌面移到零食区。",
    "taskGoal": "1）薯片位于零食区且稳定放置；2）桌面无遗留薯片且无散落物；3）零食区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000654",
      "title": "放回薯片",
      "description": "把薯片从桌面移到零食区。",
      "material": "薯片",
      "sop": ""
    },
    "materialCandidates": [
      "薯片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000655",
    "sourceSheet": "未分配B",
    "rowNumber": 147,
    "group": "review",
    "space": "",
    "taskName": "放回面包",
    "description": "把面包从桌面移到面包收纳区。",
    "taskGoal": "1）面包位于面包收纳区且稳定放置；2）桌面无遗留面包且无散落物；3）面包收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000655",
      "title": "放回面包",
      "description": "把面包从桌面移到面包收纳区。",
      "material": "面包",
      "sop": ""
    },
    "materialCandidates": [
      "面包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000656",
    "sourceSheet": "未分配B",
    "rowNumber": 148,
    "group": "review",
    "space": "",
    "taskName": "折叠摆放毛巾",
    "description": "把毛巾从椅子或台面移到毛巾架/收纳篮。",
    "taskGoal": "1）毛巾位于毛巾架/收纳篮且稳定放置；2）椅子或台面无遗留毛巾且无散落物；3）毛巾架/收纳篮周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000656",
      "title": "折叠摆放毛巾",
      "description": "把毛巾从椅子或台面移到毛巾架/收纳篮。",
      "material": "毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000657",
    "sourceSheet": "未分配B",
    "rowNumber": 149,
    "group": "review",
    "space": "",
    "taskName": "整理鞋柜鞋子",
    "description": "把门口或鞋柜附近的鞋子整理并归位到鞋柜分区。",
    "taskGoal": "1）鞋子已按类别或分区放入鞋柜且摆放整齐；2）门口与鞋柜周边无散落鞋子且通道清空；3）鞋柜门关闭且柜内无外溢物品；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000657",
      "title": "整理鞋柜鞋子",
      "description": "把门口或鞋柜附近的鞋子整理并归位到鞋柜分区。",
      "material": "鞋柜鞋子",
      "sop": ""
    },
    "materialCandidates": [
      "鞋柜鞋子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000658",
    "sourceSheet": "未分配B",
    "rowNumber": 150,
    "group": "review",
    "space": "",
    "taskName": "摆放可乐",
    "description": "把可乐罐/瓶从桌面或冷藏区移到饮料放置区。",
    "taskGoal": "1）可乐罐/瓶位于饮料放置区且稳定放置；2）桌面或冷藏区无遗留可乐罐/瓶且无散落物；3）饮料放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000658",
      "title": "摆放可乐",
      "description": "把可乐罐/瓶从桌面或冷藏区移到饮料放置区。",
      "material": "可乐",
      "sop": ""
    },
    "materialCandidates": [
      "可乐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000659",
    "sourceSheet": "未分配B",
    "rowNumber": 151,
    "group": "review",
    "space": "",
    "taskName": "收纳美妆工具",
    "description": "把梳妆台散放的细长美妆工具（化妆刷/眉笔）收拢并放入笔筒/收纳杯。",
    "taskGoal": "1）细长美妆工具（化妆刷/眉笔）全部在笔筒/收纳杯内且无外溢；2）梳妆台无散落细长美妆工具（化妆刷/眉笔）且可用区域无多余物体残留；3）笔筒/收纳杯放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000659",
      "title": "收纳美妆工具",
      "description": "把梳妆台散放的细长美妆工具（化妆刷/眉笔）收拢并放入笔筒/收纳杯。",
      "material": "美妆工具",
      "sop": ""
    },
    "materialCandidates": [
      "美妆工具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000660",
    "sourceSheet": "未分配B",
    "rowNumber": 152,
    "group": "review",
    "space": "",
    "taskName": "补充纸品",
    "description": "把便携卷纸/迷你抽纸从台面移到纸品收纳位。",
    "taskGoal": "1）便携卷纸/迷你抽纸位于纸品收纳位且稳定放置；2）台面无遗留便携卷纸/迷你抽纸且无散落物；3）纸品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000660",
      "title": "补充纸品",
      "description": "把便携卷纸/迷你抽纸从台面移到纸品收纳位。",
      "material": "补充纸品",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000661",
    "sourceSheet": "未分配B",
    "rowNumber": 153,
    "group": "review",
    "space": "",
    "taskName": "放回杯子",
    "description": "把杯子（保温杯/马克杯）从桌面移到杯架/水杯区。",
    "taskGoal": "1）杯子（保温杯/马克杯）位于杯架/水杯区且稳定放置；2）桌面无遗留杯子（保温杯/马克杯）且无散落物；3）杯架/水杯区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000661",
      "title": "放回杯子",
      "description": "把杯子（保温杯/马克杯）从桌面移到杯架/水杯区。",
      "material": "杯子",
      "sop": ""
    },
    "materialCandidates": [
      "杯子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000662",
    "sourceSheet": "未分配B",
    "rowNumber": 154,
    "group": "review",
    "space": "",
    "taskName": "放回调味瓶",
    "description": "把调味瓶从台面移到调料收纳区。",
    "taskGoal": "1）调味瓶位于调料收纳区且稳定放置；2）台面无遗留调味瓶且无散落物；3）调料收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000662",
      "title": "放回调味瓶",
      "description": "把调味瓶从台面移到调料收纳区。",
      "material": "调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000663",
    "sourceSheet": "未分配B",
    "rowNumber": 155,
    "group": "review",
    "space": "",
    "taskName": "放回喷雾瓶",
    "description": "把便携喷雾瓶从梳妆台移到喷雾收纳位。",
    "taskGoal": "1）便携喷雾瓶位于喷雾收纳位且稳定放置；2）梳妆台无遗留便携喷雾瓶且无散落物；3）喷雾收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000663",
      "title": "放回喷雾瓶",
      "description": "把便携喷雾瓶从梳妆台移到喷雾收纳位。",
      "material": "喷雾瓶",
      "sop": ""
    },
    "materialCandidates": [
      "喷雾瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000664",
    "sourceSheet": "未分配B",
    "rowNumber": 156,
    "group": "review",
    "space": "",
    "taskName": "摆放易拉罐",
    "description": "把易拉罐饮料从桌面或冷藏区移到饮料放置区。",
    "taskGoal": "1）易拉罐饮料位于饮料放置区且稳定放置；2）桌面或冷藏区无遗留易拉罐饮料且无散落物；3）饮料放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000664",
      "title": "摆放易拉罐",
      "description": "把易拉罐饮料从桌面或冷藏区移到饮料放置区。",
      "material": "易拉罐",
      "sop": ""
    },
    "materialCandidates": [
      "易拉罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000665",
    "sourceSheet": "未分配B",
    "rowNumber": 157,
    "group": "review",
    "space": "",
    "taskName": "放回零食盒",
    "description": "把长方形零食盒从桌面移到零食收纳区。",
    "taskGoal": "1）长方形零食盒位于零食收纳区且稳定放置；2）桌面无遗留长方形零食盒且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000665",
      "title": "放回零食盒",
      "description": "把长方形零食盒从桌面移到零食收纳区。",
      "material": "零食盒",
      "sop": ""
    },
    "materialCandidates": [
      "零食盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000666",
    "sourceSheet": "未分配B",
    "rowNumber": 158,
    "group": "review",
    "space": "",
    "taskName": "放回药盒",
    "description": "把便携药盒从桌面移到药品收纳位。",
    "taskGoal": "1）便携药盒位于药品收纳位且稳定放置；2）桌面无遗留便携药盒且无散落物；3）药品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000666",
      "title": "放回药盒",
      "description": "把便携药盒从桌面移到药品收纳位。",
      "material": "药盒",
      "sop": ""
    },
    "materialCandidates": [
      "药盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000667",
    "sourceSheet": "未分配B",
    "rowNumber": 159,
    "group": "review",
    "space": "",
    "taskName": "放回袋装薯片",
    "description": "把袋装薯片从桌面移到零食收纳区。",
    "taskGoal": "1）袋装薯片位于零食收纳区且稳定放置；2）桌面无遗留袋装薯片且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000667",
      "title": "放回袋装薯片",
      "description": "把袋装薯片从桌面移到零食收纳区。",
      "material": "袋装薯片",
      "sop": ""
    },
    "materialCandidates": [
      "袋装薯片"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000668",
    "sourceSheet": "未分配B",
    "rowNumber": 160,
    "group": "review",
    "space": "",
    "taskName": "放回袋装坚果",
    "description": "把袋装坚果从桌面移到零食收纳区。",
    "taskGoal": "1）袋装坚果位于零食收纳区且稳定放置；2）桌面无遗留袋装坚果且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000668",
      "title": "放回袋装坚果",
      "description": "把袋装坚果从桌面移到零食收纳区。",
      "material": "袋装坚果",
      "sop": ""
    },
    "materialCandidates": [
      "袋装坚果"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000669",
    "sourceSheet": "未分配B",
    "rowNumber": 161,
    "group": "review",
    "space": "",
    "taskName": "收纳美妆笔",
    "description": "把梳妆台散放的细杆美妆笔（眉笔/眼线笔）收拢并放入笔筒/收纳杯。",
    "taskGoal": "1）细杆美妆笔（眉笔/眼线笔）全部在笔筒/收纳杯内且无外溢；2）梳妆台无散落细杆美妆笔（眉笔/眼线笔）且可用区域无多余物体残留；3）笔筒/收纳杯放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000669",
      "title": "收纳美妆笔",
      "description": "把梳妆台散放的细杆美妆笔（眉笔/眼线笔）收拢并放入笔筒/收纳杯。",
      "material": "美妆笔",
      "sop": ""
    },
    "materialCandidates": [
      "美妆笔"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000670",
    "sourceSheet": "未分配B",
    "rowNumber": 162,
    "group": "review",
    "space": "",
    "taskName": "收纳美妆蛋",
    "description": "把梳妆台散放的美妆蛋/粉扑收拢并放入化妆工具收纳盒。",
    "taskGoal": "1）美妆蛋/粉扑全部在化妆工具收纳盒内且无外溢；2）梳妆台无散落美妆蛋/粉扑且可用区域无多余物体残留；3）化妆工具收纳盒放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000670",
      "title": "收纳美妆蛋",
      "description": "把梳妆台散放的美妆蛋/粉扑收拢并放入化妆工具收纳盒。",
      "material": "美妆蛋",
      "sop": ""
    },
    "materialCandidates": [
      "美妆蛋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000671",
    "sourceSheet": "未分配B",
    "rowNumber": 163,
    "group": "review",
    "space": "",
    "taskName": "放回桌面盆栽",
    "description": "把小盆栽（桌面绿植）从桌面移到窗台/指定位置。",
    "taskGoal": "1）小盆栽（桌面绿植）位于窗台/指定位置且稳定放置；2）桌面无遗留小盆栽（桌面绿植）且无散落物；3）窗台/指定位置周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000671",
      "title": "放回桌面盆栽",
      "description": "把小盆栽（桌面绿植）从桌面移到窗台/指定位置。",
      "material": "桌面盆栽",
      "sop": ""
    },
    "materialCandidates": [
      "桌面盆栽"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000672",
    "sourceSheet": "未分配B",
    "rowNumber": 164,
    "group": "review",
    "space": "",
    "taskName": "放回袋装瓜子",
    "description": "把袋装瓜子从桌面移到零食收纳区。",
    "taskGoal": "1）袋装瓜子位于零食收纳区且稳定放置；2）桌面无遗留袋装瓜子且无散落物；3）零食收纳区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000672",
      "title": "放回袋装瓜子",
      "description": "把袋装瓜子从桌面移到零食收纳区。",
      "material": "袋装瓜子",
      "sop": ""
    },
    "materialCandidates": [
      "袋装瓜子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000673",
    "sourceSheet": "未分配B",
    "rowNumber": 165,
    "group": "review",
    "space": "",
    "taskName": "放回风油精",
    "description": "把小瓶风油精从桌面移到药品收纳位。",
    "taskGoal": "1）小瓶风油精位于药品收纳位且稳定放置；2）桌面无遗留小瓶风油精且无散落物；3）药品收纳位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000673",
      "title": "放回风油精",
      "description": "把小瓶风油精从桌面移到药品收纳位。",
      "material": "风油精",
      "sop": ""
    },
    "materialCandidates": [
      "风油精"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000674",
    "sourceSheet": "未分配B",
    "rowNumber": 166,
    "group": "review",
    "space": "",
    "taskName": "摆放矿泉水",
    "description": "把矿泉水水瓶从桌面移到饮用水放置区。",
    "taskGoal": "1）矿泉水水瓶位于饮用水放置区且稳定放置；2）桌面无遗留矿泉水水瓶且无散落物；3）饮用水放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000674",
      "title": "摆放矿泉水",
      "description": "把矿泉水水瓶从桌面移到饮用水放置区。",
      "material": "矿泉水",
      "sop": ""
    },
    "materialCandidates": [
      "矿泉水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000675",
    "sourceSheet": "未分配B",
    "rowNumber": 167,
    "group": "review",
    "space": "",
    "taskName": "叠放小方巾",
    "description": "把小方巾从台面整理折叠后放到毛巾叠放区。",
    "taskGoal": "1）小方巾已折叠并放在毛巾叠放区且叠放整齐；2）台面无遗留小方巾及相关物品且无散落物；3）毛巾叠放区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000675",
      "title": "叠放小方巾",
      "description": "把小方巾从台面整理折叠后放到毛巾叠放区。",
      "material": "叠放小方巾",
      "sop": ""
    },
    "materialCandidates": [
      "叠放小方巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000676",
    "sourceSheet": "未分配B",
    "rowNumber": 168,
    "group": "review",
    "space": "",
    "taskName": "摆盘小蛋糕",
    "description": "把小蛋糕从台面移到盘子/托盘。",
    "taskGoal": "1）小蛋糕位于盘子/托盘且稳定放置；2）台面无遗留小蛋糕且无散落物；3）盘子/托盘周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000676",
      "title": "摆盘小蛋糕",
      "description": "把小蛋糕从台面移到盘子/托盘。",
      "material": "摆盘小蛋糕",
      "sop": ""
    },
    "materialCandidates": [
      "摆盘小蛋糕"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000677",
    "sourceSheet": "未分配B",
    "rowNumber": 169,
    "group": "review",
    "space": "",
    "taskName": "放回手机到充电区",
    "description": "把手机从桌面移到充电区/固定摆放位。",
    "taskGoal": "1）手机位于充电区/固定摆放位且稳定放置；2）桌面无遗留手机且无散落物；3）充电区/固定摆放位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000677",
      "title": "放回手机到充电区",
      "description": "把手机从桌面移到充电区/固定摆放位。",
      "material": "手机、充电区",
      "sop": ""
    },
    "materialCandidates": [
      "手机",
      "充电区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000678",
    "sourceSheet": "未分配B",
    "rowNumber": 170,
    "group": "review",
    "space": "",
    "taskName": "放回小风扇",
    "description": "把便携小风扇从桌面移到固定摆放位。",
    "taskGoal": "1）便携小风扇位于固定摆放位且稳定放置；2）桌面无遗留便携小风扇且无散落物；3）固定摆放位周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000678",
      "title": "放回小风扇",
      "description": "把便携小风扇从桌面移到固定摆放位。",
      "material": "小风扇",
      "sop": ""
    },
    "materialCandidates": [
      "小风扇"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000679",
    "sourceSheet": "未分配B",
    "rowNumber": 171,
    "group": "review",
    "space": "",
    "taskName": "摆放小夜灯",
    "description": "把床头小夜灯放到床头护栏或指定位置。",
    "taskGoal": "1）小夜灯位于床头护栏或指定位置且固定/放置稳定；2）床头区域无散落小夜灯及相关物品；3）床头可用区域清空且无散落物；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000679",
      "title": "摆放小夜灯",
      "description": "把床头小夜灯放到床头护栏或指定位置。",
      "material": "小夜灯",
      "sop": ""
    },
    "materialCandidates": [
      "小夜灯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000680",
    "sourceSheet": "未分配B",
    "rowNumber": 172,
    "group": "review",
    "space": "",
    "taskName": "取出酸奶到餐食区",
    "description": "把独立包装酸奶从冷藏区或台面移到餐食放置区。",
    "taskGoal": "1）独立包装酸奶位于餐食放置区且稳定放置；2）冷藏区或台面无遗留独立包装酸奶且无散落物；3）餐食放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000680",
      "title": "取出酸奶到餐食区",
      "description": "把独立包装酸奶从冷藏区或台面移到餐食放置区。",
      "material": "取出酸奶、餐食区",
      "sop": ""
    },
    "materialCandidates": [
      "取出酸奶",
      "餐食区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000681",
    "sourceSheet": "未分配B",
    "rowNumber": 173,
    "group": "review",
    "space": "",
    "taskName": "取出火腿肠",
    "description": "把独立包装火腿肠从冷藏区或台面移到餐食放置区。",
    "taskGoal": "1）独立包装火腿肠位于餐食放置区且稳定放置；2）冷藏区或台面无遗留独立包装火腿肠且无散落物；3）餐食放置区周边无散落物且可用区域无多余物体残留；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000681",
      "title": "取出火腿肠",
      "description": "把独立包装火腿肠从冷藏区或台面移到餐食放置区。",
      "material": "取出火腿肠",
      "sop": ""
    },
    "materialCandidates": [
      "取出火腿肠"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000682",
    "sourceSheet": "未分配B",
    "rowNumber": 174,
    "group": "review",
    "space": "",
    "taskName": "收纳地面玩具",
    "description": "把地面散放的地面玩具收拢并放入收纳箱。",
    "taskGoal": "1）地面玩具全部在收纳箱内且无外溢；2）地面无散落地面玩具且可用区域无多余物体残留；3）收纳箱放置稳定且位于指定位置；4）无散落物且无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000682",
      "title": "收纳地面玩具",
      "description": "把地面散放的地面玩具收拢并放入收纳箱。",
      "material": "地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000683",
    "sourceSheet": "未分配B",
    "rowNumber": 175,
    "group": "review",
    "space": "",
    "taskName": "制作三明治",
    "description": "把面包和夹心食材组合成三明治并放到盘子上。",
    "taskGoal": "1）三明治已组合完成并放在盘子上且摆放稳定；2）夹心食材与面包的包装/容器关闭并放回指定位置；3）台面无散落食材或包装且关键可用区域清空；4）无未关闭的容器或柜门",
    "normalized": {
      "taskId": "vn-import-000683",
      "title": "制作三明治",
      "description": "把面包和夹心食材组合成三明治并放到盘子上。",
      "material": "制作三明治",
      "sop": ""
    },
    "materialCandidates": [
      "制作三明治"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000684",
    "sourceSheet": "未分配B",
    "rowNumber": 176,
    "group": "review",
    "space": "",
    "taskName": "整理桌面玩具",
    "description": "把桌面上散放的玩具收拢并放入桌面一侧的收纳区",
    "taskGoal": "1) 所有玩具位于收纳篮或收纳盒内或收纳区内；2) 桌面主要操作区域无散落玩具且无多余杂物；3) 收纳容器摆放平整且不遮挡桌面边缘",
    "normalized": {
      "taskId": "vn-import-000684",
      "title": "整理桌面玩具",
      "description": "把桌面上散放的玩具收拢并放入桌面一侧的收纳区",
      "material": "桌面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "桌面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000685",
    "sourceSheet": "未分配B",
    "rowNumber": 177,
    "group": "review",
    "space": "",
    "taskName": "摆放矿泉水瓶",
    "description": "把台面上散放的矿泉水瓶摆放到指定置物区",
    "taskGoal": "1) 所有矿泉水瓶位于指定置物区且直立放置；2) 台面主要操作区域无散落水瓶且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000685",
      "title": "摆放矿泉水瓶",
      "description": "把台面上散放的矿泉水瓶摆放到指定置物区",
      "material": "矿泉水瓶",
      "sop": ""
    },
    "materialCandidates": [
      "矿泉水瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000686",
    "sourceSheet": "未分配B",
    "rowNumber": 178,
    "group": "review",
    "space": "",
    "taskName": "摆放糖罐",
    "description": "把糖罐放到指定台面位置并摆正",
    "taskGoal": "1) 糖罐位于指定位置且放置稳定；2) 台面主要操作区域无散落容器且无多余杂物；3) 周边可开合容器均处于关闭状态",
    "normalized": {
      "taskId": "vn-import-000686",
      "title": "摆放糖罐",
      "description": "把糖罐放到指定台面位置并摆正",
      "material": "糖罐",
      "sop": ""
    },
    "materialCandidates": [
      "糖罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000687",
    "sourceSheet": "未分配B",
    "rowNumber": 179,
    "group": "review",
    "space": "",
    "taskName": "收纳便签本",
    "description": "把台面上的便签本放入抽屉并关上抽屉",
    "taskGoal": "1) 便签本位于抽屉内且不外露；2) 抽屉完全关闭；3) 桌面主要操作区域无散落便签本且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000687",
      "title": "收纳便签本",
      "description": "把台面上的便签本放入抽屉并关上抽屉",
      "material": "便签本",
      "sop": ""
    },
    "materialCandidates": [
      "便签本"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000688",
    "sourceSheet": "未分配B",
    "rowNumber": 180,
    "group": "review",
    "space": "",
    "taskName": "摆放咖啡罐",
    "description": "把咖啡罐放到指定置物区并摆正",
    "taskGoal": "1) 咖啡罐位于指定置物区且放置稳定；2) 台面主要操作区域无散落罐体且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000688",
      "title": "摆放咖啡罐",
      "description": "把咖啡罐放到指定置物区并摆正",
      "material": "咖啡罐",
      "sop": ""
    },
    "materialCandidates": [
      "咖啡罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000689",
    "sourceSheet": "未分配B",
    "rowNumber": 181,
    "group": "review",
    "space": "",
    "taskName": "摆放气泡水",
    "description": "把气泡水瓶放到指定置物区并摆正",
    "taskGoal": "1) 气泡水瓶位于指定置物区且直立放置；2) 台面主要操作区域无散落水瓶且无多余杂物；3) 置物区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000689",
      "title": "摆放气泡水",
      "description": "把气泡水瓶放到指定置物区并摆正",
      "material": "气泡水",
      "sop": ""
    },
    "materialCandidates": [
      "气泡水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000690",
    "sourceSheet": "未分配B",
    "rowNumber": 182,
    "group": "review",
    "space": "",
    "taskName": "摆放薯片袋",
    "description": "把薯片袋放到零食收纳区并摆放整齐",
    "taskGoal": "1) 薯片袋位于零食收纳区内且放置稳定；2) 台面主要操作区域无散落零食且无多余杂物；3) 收纳区周边表面无散落物且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000690",
      "title": "摆放薯片袋",
      "description": "把薯片袋放到零食收纳区并摆放整齐",
      "material": "薯片袋",
      "sop": ""
    },
    "materialCandidates": [
      "薯片袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000691",
    "sourceSheet": "未分配B",
    "rowNumber": 183,
    "group": "review",
    "space": "",
    "taskName": "插入笔到笔筒",
    "description": "把桌面上的笔插入笔筒并摆放整齐",
    "taskGoal": "1) 所有笔位于笔筒内且插放稳定；2) 笔筒位于指定位置且摆放平整；3) 桌面主要操作区域无散落笔且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000691",
      "title": "插入笔到笔筒",
      "description": "把桌面上的笔插入笔筒并摆放整齐",
      "material": "插入笔、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "插入笔",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000692",
    "sourceSheet": "未分配B",
    "rowNumber": 184,
    "group": "review",
    "space": "",
    "taskName": "归位遥控器",
    "description": "把遥控器放回指定收纳位并摆正",
    "taskGoal": "1) 遥控器位于指定收纳位且放置稳定；2) 收纳位周边表面无散落遥控器或相关物品；3) 桌面或沙发主要区域无多余杂物",
    "normalized": {
      "taskId": "vn-import-000692",
      "title": "归位遥控器",
      "description": "把遥控器放回指定收纳位并摆正",
      "material": "归位遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "归位遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000693",
    "sourceSheet": "未分配B",
    "rowNumber": 185,
    "group": "review",
    "space": "",
    "taskName": "收纳抽纸入抽屉",
    "description": "把抽纸盒放入抽屉并关上抽屉",
    "taskGoal": "1) 抽纸盒位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落抽纸盒且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000693",
      "title": "收纳抽纸入抽屉",
      "description": "把抽纸盒放入抽屉并关上抽屉",
      "material": "抽纸入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "抽纸入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000694",
    "sourceSheet": "未分配B",
    "rowNumber": 186,
    "group": "review",
    "space": "",
    "taskName": "收纳卷纸入抽屉",
    "description": "把卷纸放入抽屉并关上抽屉",
    "taskGoal": "1) 卷纸位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落卷纸且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000694",
      "title": "收纳卷纸入抽屉",
      "description": "把卷纸放入抽屉并关上抽屉",
      "material": "卷纸入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "卷纸入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000695",
    "sourceSheet": "未分配B",
    "rowNumber": 187,
    "group": "review",
    "space": "",
    "taskName": "收纳方便面入抽屉",
    "description": "把方便面放入抽屉并关上抽屉",
    "taskGoal": "1) 方便面位于抽屉内且摆放整齐；2) 抽屉完全关闭；3) 台面主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000695",
      "title": "收纳方便面入抽屉",
      "description": "把方便面放入抽屉并关上抽屉",
      "material": "方便面入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000696",
    "sourceSheet": "未分配B",
    "rowNumber": 188,
    "group": "review",
    "space": "",
    "taskName": "收纳方便面入纸箱",
    "description": "把方便面放入纸箱并合上箱盖",
    "taskGoal": "1) 方便面位于纸箱内且不外露；2) 纸箱箱口处于关闭状态；3) 主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000696",
      "title": "收纳方便面入纸箱",
      "description": "把方便面放入纸箱并合上箱盖",
      "material": "方便面入纸箱",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入纸箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000697",
    "sourceSheet": "未分配B",
    "rowNumber": 189,
    "group": "review",
    "space": "",
    "taskName": "收纳猫粮入收纳桶",
    "description": "把猫粮包装放入收纳桶并盖好桶盖",
    "taskGoal": "1) 猫粮包装位于收纳桶内；2) 收纳桶盖完全闭合；3) 主要操作区域无散落猫粮包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000697",
      "title": "收纳猫粮入收纳桶",
      "description": "把猫粮包装放入收纳桶并盖好桶盖",
      "material": "猫粮入桶",
      "sop": ""
    },
    "materialCandidates": [
      "猫粮入桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000698",
    "sourceSheet": "未分配B",
    "rowNumber": 190,
    "group": "review",
    "space": "",
    "taskName": "挂起勺子",
    "description": "把勺子挂到挂钩上并摆正",
    "taskGoal": "1) 勺子挂在挂钩上且不滑落；2) 挂钩区域周边表面无散落餐具；3) 台面主要操作区域无多余杂物",
    "normalized": {
      "taskId": "vn-import-000698",
      "title": "挂起勺子",
      "description": "把勺子挂到挂钩上并摆正",
      "material": "挂起勺子",
      "sop": ""
    },
    "materialCandidates": [
      "挂起勺子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000699",
    "sourceSheet": "未分配B",
    "rowNumber": 191,
    "group": "review",
    "space": "",
    "taskName": "收纳方便面入橱柜",
    "description": "把方便面放入橱柜并关上柜门",
    "taskGoal": "1) 方便面位于橱柜内且摆放整齐；2) 橱柜门完全关闭；3) 台面主要操作区域无散落方便面且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000699",
      "title": "收纳方便面入橱柜",
      "description": "把方便面放入橱柜并关上柜门",
      "material": "方便面入橱柜",
      "sop": ""
    },
    "materialCandidates": [
      "方便面入橱柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000700",
    "sourceSheet": "未分配B",
    "rowNumber": 192,
    "group": "review",
    "space": "",
    "taskName": "收纳盆具入置物区",
    "description": "把盆类放入指定置物区并叠放整齐",
    "taskGoal": "1) 盆具位于指定置物区内且摆放稳定；2) 盆具叠放或排列整齐且不外露超出边界；3) 主要操作区域无散落盆具且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000700",
      "title": "收纳盆具入置物区",
      "description": "把盆类放入指定置物区并叠放整齐",
      "material": "盆具入置物区",
      "sop": ""
    },
    "materialCandidates": [
      "盆具入置物区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000701",
    "sourceSheet": "未分配B",
    "rowNumber": 193,
    "group": "review",
    "space": "",
    "taskName": "收纳文件袋入抽屉",
    "description": "把文件袋放入抽屉并关上抽屉",
    "taskGoal": "1) 文件袋位于抽屉内且摆放平整；2) 抽屉完全关闭；3) 桌面主要操作区域无散落文件袋且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000701",
      "title": "收纳文件袋入抽屉",
      "description": "把文件袋放入抽屉并关上抽屉",
      "material": "文件袋入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "文件袋入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000702",
    "sourceSheet": "未分配B",
    "rowNumber": 194,
    "group": "review",
    "space": "",
    "taskName": "对齐摆放水杯",
    "description": "把台面上的水杯对齐并摆放成一组",
    "taskGoal": "1) 水杯位于指定区域且排列整齐；2) 台面主要操作区域无散落水杯且无多余杂物；3) 水杯放置稳定且不遮挡台面边缘",
    "normalized": {
      "taskId": "vn-import-000702",
      "title": "对齐摆放水杯",
      "description": "把台面上的水杯对齐并摆放成一组",
      "material": "水杯",
      "sop": ""
    },
    "materialCandidates": [
      "水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000703",
    "sourceSheet": "未分配B",
    "rowNumber": 195,
    "group": "review",
    "space": "",
    "taskName": "放入馒头到锅中",
    "description": "把馒头放入锅内并盖好锅盖",
    "taskGoal": "1) 馒头位于锅内且不掉落；2) 锅盖完全盖合且摆放稳定；3) 灶台周边台面无散落食物或包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000703",
      "title": "放入馒头到锅中",
      "description": "把馒头放入锅内并盖好锅盖",
      "material": "馒头、锅中",
      "sop": ""
    },
    "materialCandidates": [
      "馒头",
      "锅中"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000704",
    "sourceSheet": "未分配B",
    "rowNumber": 196,
    "group": "review",
    "space": "",
    "taskName": "收纳饼干入橱柜",
    "description": "把饼干包装放入橱柜并关上柜门",
    "taskGoal": "1) 饼干包装位于橱柜内且摆放整齐；2) 橱柜门完全关闭；3) 台面主要操作区域无散落饼干包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000704",
      "title": "收纳饼干入橱柜",
      "description": "把饼干包装放入橱柜并关上柜门",
      "material": "饼干入橱柜",
      "sop": ""
    },
    "materialCandidates": [
      "饼干入橱柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000705",
    "sourceSheet": "未分配B",
    "rowNumber": 197,
    "group": "review",
    "space": "",
    "taskName": "收纳牛奶入收纳篮",
    "description": "把牛奶盒放入收纳篮并归位",
    "taskGoal": "1) 牛奶盒位于收纳篮内且放置稳定；2) 收纳篮位于指定收纳区且摆放平整；3) 台面主要操作区域无散落牛奶盒且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000705",
      "title": "收纳牛奶入收纳篮",
      "description": "把牛奶盒放入收纳篮并归位",
      "material": "牛奶入篮",
      "sop": ""
    },
    "materialCandidates": [
      "牛奶入篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000706",
    "sourceSheet": "未分配B",
    "rowNumber": 198,
    "group": "review",
    "space": "",
    "taskName": "倒水入杯",
    "description": "把水从容器倒入杯子并把容器放回原位",
    "taskGoal": "1) 杯子内有水且未溢出；2) 水壶或水瓶位于指定位置且放置稳定；3) 台面主要操作区域无散落物且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000706",
      "title": "倒水入杯",
      "description": "把水从容器倒入杯子并把容器放回原位",
      "material": "倒水入杯",
      "sop": ""
    },
    "materialCandidates": [
      "倒水入杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000707",
    "sourceSheet": "未分配B",
    "rowNumber": 199,
    "group": "review",
    "space": "",
    "taskName": "整理清洁用品",
    "description": "把散放的清洁用品收拢并放入清洁收纳区",
    "taskGoal": "1) 清洁用品位于指定收纳区内且摆放稳定；2) 主要操作区域无散落清洁用品且无多余杂物；3) 收纳区周边表面无散落物且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000707",
      "title": "整理清洁用品",
      "description": "把散放的清洁用品收拢并放入清洁收纳区",
      "material": "清洁用品",
      "sop": ""
    },
    "materialCandidates": [
      "清洁用品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000708",
    "sourceSheet": "未分配B",
    "rowNumber": 200,
    "group": "review",
    "space": "",
    "taskName": "放入餐具到餐具槽",
    "description": "把台面上的餐具放入餐具槽并摆放整齐",
    "taskGoal": "1) 餐具位于餐具槽内且放置稳定；2) 台面主要操作区域无散落餐具且无多余杂物；3) 水槽周边台面无散落物且不遮挡使用",
    "normalized": {
      "taskId": "vn-import-000708",
      "title": "放入餐具到餐具槽",
      "description": "把台面上的餐具放入餐具槽并摆放整齐",
      "material": "餐具、餐具槽",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "餐具槽"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000709",
    "sourceSheet": "未分配B",
    "rowNumber": 201,
    "group": "review",
    "space": "",
    "taskName": "收纳零食入收纳篮",
    "description": "把零食放入收纳篮并归位",
    "taskGoal": "1) 零食位于收纳篮内且摆放整齐；2) 收纳篮位于指定收纳区且摆放平整；3) 台面主要操作区域无散落零食且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000709",
      "title": "收纳零食入收纳篮",
      "description": "把零食放入收纳篮并归位",
      "material": "零食入篮",
      "sop": ""
    },
    "materialCandidates": [
      "零食入篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000710",
    "sourceSheet": "未分配B",
    "rowNumber": 202,
    "group": "review",
    "space": "",
    "taskName": "整理购物物品入收纳区",
    "description": "把散放的购物物品收拢并放入收纳区",
    "taskGoal": "1) 购物物品位于收纳区内且摆放稳定；2) 主要操作区域无散落购物物品且无多余杂物；3) 收纳区周边表面无散落物且不遮挡通行",
    "normalized": {
      "taskId": "vn-import-000710",
      "title": "整理购物物品入收纳区",
      "description": "把散放的购物物品收拢并放入收纳区",
      "material": "购物物品入区",
      "sop": ""
    },
    "materialCandidates": [
      "购物物品入区"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000711",
    "sourceSheet": "未分配B",
    "rowNumber": 203,
    "group": "review",
    "space": "",
    "taskName": "整理枕头摆放",
    "description": "把枕头整理并摆放到指定位置",
    "taskGoal": "1) 枕头位于指定位置且摆放整齐；2) 主要操作区域无散落枕头且无多余杂物；3) 周边表面无散落物且不遮挡坐卧区域",
    "normalized": {
      "taskId": "vn-import-000711",
      "title": "整理枕头摆放",
      "description": "把枕头整理并摆放到指定位置",
      "material": "枕头",
      "sop": ""
    },
    "materialCandidates": [
      "枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000712",
    "sourceSheet": "未分配B",
    "rowNumber": 204,
    "group": "review",
    "space": "",
    "taskName": "收纳电池入橱柜",
    "description": "把电池放入橱柜收纳格并关上柜门",
    "taskGoal": "1) 电池位于收纳格内且不外露；2) 橱柜门完全关闭；3) 台面主要操作区域无散落电池且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000712",
      "title": "收纳电池入橱柜",
      "description": "把电池放入橱柜收纳格并关上柜门",
      "material": "电池入橱柜",
      "sop": ""
    },
    "materialCandidates": [
      "电池入橱柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000713",
    "sourceSheet": "未分配B",
    "rowNumber": 205,
    "group": "review",
    "space": "",
    "taskName": "整理背包物品入背包",
    "description": "把散放的背包物品放入打开的背包并整理",
    "taskGoal": "1) 物品位于背包内且摆放稳定；2) 背包处于关闭状态；3) 主要操作区域无散落背包物品且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000713",
      "title": "整理背包物品入背包",
      "description": "把散放的背包物品放入打开的背包并整理",
      "material": "背包物品入背包",
      "sop": ""
    },
    "materialCandidates": [
      "背包物品入背包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000714",
    "sourceSheet": "未分配B",
    "rowNumber": 206,
    "group": "review",
    "space": "",
    "taskName": "插入多支笔到笔筒",
    "description": "把桌面上的笔插入笔筒并摆放整齐",
    "taskGoal": "1) 所有笔位于笔筒内且插放稳定；2) 笔筒位于指定位置且摆放平整；3) 桌面主要操作区域无散落笔且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000714",
      "title": "插入多支笔到笔筒",
      "description": "把桌面上的笔插入笔筒并摆放整齐",
      "material": "插入多支笔、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "插入多支笔",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000715",
    "sourceSheet": "未分配B",
    "rowNumber": 207,
    "group": "review",
    "space": "",
    "taskName": "拔除充电器插头",
    "description": "把充电器插头从插排上拔下并放回收纳位",
    "taskGoal": "1) 充电器插头从插排上完全拔除；2) 充电器位于指定收纳位且线缆不散落；3) 插排周边表面无多余线缆或杂物残留",
    "normalized": {
      "taskId": "vn-import-000715",
      "title": "拔除充电器插头",
      "description": "把充电器插头从插排上拔下并放回收纳位",
      "material": "拔除充电器插头",
      "sop": ""
    },
    "materialCandidates": [
      "拔除充电器插头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000716",
    "sourceSheet": "未分配B",
    "rowNumber": 208,
    "group": "review",
    "space": "",
    "taskName": "摆放玩偶到桌面",
    "description": "把玩偶放到桌面指定位置并摆正",
    "taskGoal": "1) 玩偶位于桌面指定位置且放置稳定；2) 桌面主要操作区域无散落玩偶且无多余杂物；3) 桌面边缘无物体悬空且不遮挡取用",
    "normalized": {
      "taskId": "vn-import-000716",
      "title": "摆放玩偶到桌面",
      "description": "把玩偶放到桌面指定位置并摆正",
      "material": "玩偶、桌面",
      "sop": ""
    },
    "materialCandidates": [
      "玩偶",
      "桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000717",
    "sourceSheet": "未分配B",
    "rowNumber": 209,
    "group": "review",
    "space": "",
    "taskName": "摆放被子到桌面",
    "description": "把被子放到桌面指定位置并整理平整",
    "taskGoal": "1) 被子位于桌面指定区域且不拖地；2) 被子铺放平整且边缘不明显卷起；3) 主要操作区域无散落织物且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000717",
      "title": "摆放被子到桌面",
      "description": "把被子放到桌面指定位置并整理平整",
      "material": "被子、桌面",
      "sop": ""
    },
    "materialCandidates": [
      "被子",
      "桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000718",
    "sourceSheet": "未分配B",
    "rowNumber": 210,
    "group": "review",
    "space": "",
    "taskName": "收纳化妆品入抽屉",
    "description": "把台面上的化妆品放入抽屉并关上抽屉",
    "taskGoal": "1) 化妆品位于抽屉内且摆放稳定；2) 抽屉完全关闭；3) 台面主要操作区域无散落化妆品且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000718",
      "title": "收纳化妆品入抽屉",
      "description": "把台面上的化妆品放入抽屉并关上抽屉",
      "material": "化妆品入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "化妆品入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000719",
    "sourceSheet": "未分配B",
    "rowNumber": 211,
    "group": "review",
    "space": "",
    "taskName": "丢弃水瓶入垃圾桶",
    "description": "把空水瓶放入垃圾桶并归位垃圾桶盖",
    "taskGoal": "1) 水瓶位于垃圾桶内且不外露；2) 垃圾桶盖完全闭合；3) 周边地面与台面无散落水瓶或包装且无多余杂物",
    "normalized": {
      "taskId": "vn-import-000719",
      "title": "丢弃水瓶入垃圾桶",
      "description": "把空水瓶放入垃圾桶并归位垃圾桶盖",
      "material": "丢弃水瓶入垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "丢弃水瓶入垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000720",
    "sourceSheet": "未分配B",
    "rowNumber": 212,
    "group": "review",
    "space": "",
    "taskName": "收拾地面玩具",
    "description": "把地面散落的玩具收集并放到指定放置区。",
    "taskGoal": "1) 地面无散落玩具；2) 玩具稳定放置在指定放置区且不易倒塌；3) 同一放置区内玩具堆叠高度一致且整体有序；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000720",
      "title": "收拾地面玩具",
      "description": "把地面散落的玩具收集并放到指定放置区。",
      "material": "收拾地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "收拾地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000721",
    "sourceSheet": "未分配B",
    "rowNumber": 213,
    "group": "review",
    "space": "",
    "taskName": "文具收纳",
    "description": "把散落的文具按类别收纳到指定位置。",
    "taskGoal": "1) 文具按预设类别分区放置；2) 每类文具放入对应收纳格且摆放稳定；3) 收纳区域整体整洁且无遮挡；4) 相关桌面与收纳区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000721",
      "title": "文具收纳",
      "description": "把散落的文具按类别收纳到指定位置。",
      "material": "文具",
      "sop": ""
    },
    "materialCandidates": [
      "文具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000722",
    "sourceSheet": "未分配B",
    "rowNumber": 214,
    "group": "review",
    "space": "",
    "taskName": "收拾床上衣物",
    "description": "把床上的衣物收集并放到指定位置。",
    "taskGoal": "1) 床面无散落衣物；2) 衣物放置在指定位置且摆放稳定；3) 床面可用区域无遮挡且整体整洁；4) 床边与地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000722",
      "title": "收拾床上衣物",
      "description": "把床上的衣物收集并放到指定位置。",
      "material": "收拾床上衣物",
      "sop": ""
    },
    "materialCandidates": [
      "收拾床上衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000723",
    "sourceSheet": "未分配B",
    "rowNumber": 215,
    "group": "review",
    "space": "",
    "taskName": "叠衣服",
    "description": "把衣物折叠整齐并放到指定位置。",
    "taskGoal": "1) 衣物按要求折叠且边缘对齐；2) 折叠后的衣物放在指定位置且堆叠稳定；3) 放置区域整齐且不遮挡；4) 周边台面或床面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000723",
      "title": "叠衣服",
      "description": "把衣物折叠整齐并放到指定位置。",
      "material": "叠衣服",
      "sop": ""
    },
    "materialCandidates": [
      "叠衣服"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000724",
    "sourceSheet": "未分配B",
    "rowNumber": 216,
    "group": "review",
    "space": "",
    "taskName": "堆叠积木",
    "description": "将积木堆叠成稳定的结构并保持整齐。",
    "taskGoal": "1) 积木按指定结构堆叠且稳定不倒塌；2) 积木之间对齐合理且整体整齐；3) 堆叠区域周边无散落积木；4) 相关台面或地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000724",
      "title": "堆叠积木",
      "description": "将积木堆叠成稳定的结构并保持整齐。",
      "material": "堆叠积木",
      "sop": ""
    },
    "materialCandidates": [
      "堆叠积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000725",
    "sourceSheet": "未分配B",
    "rowNumber": 217,
    "group": "review",
    "space": "",
    "taskName": "移动脏衣篓",
    "description": "将脏衣篓移动到指定位置并保持稳定摆放。",
    "taskGoal": "1) 脏衣篓移动到指定位置；2) 衣篓放置稳定且不倾倒；3) 移动路径地面无新增散落物；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000725",
      "title": "移动脏衣篓",
      "description": "将脏衣篓移动到指定位置并保持稳定摆放。",
      "material": "移动脏衣篓",
      "sop": ""
    },
    "materialCandidates": [
      "移动脏衣篓"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000726",
    "sourceSheet": "未分配B",
    "rowNumber": 218,
    "group": "review",
    "space": "",
    "taskName": "滚动毛毡",
    "description": "将毛毡从展开状态卷起并放到指定位置。",
    "taskGoal": "1) 毛毡被卷起且卷筒紧密稳定；2) 毛毡边缘卷收整齐且无明显散开；3) 卷起后的毛毡放到指定位置；4) 操作台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000726",
      "title": "滚动毛毡",
      "description": "将毛毡从展开状态卷起并放到指定位置。",
      "material": "滚动毛毡",
      "sop": ""
    },
    "materialCandidates": [
      "滚动毛毡"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000727",
    "sourceSheet": "未分配B",
    "rowNumber": 219,
    "group": "review",
    "space": "",
    "taskName": "烫衣服",
    "description": "使用熨斗烫平衣物并将衣物放到指定位置。",
    "taskGoal": "1) 衣物主要皱褶被熨平且表面平整；2) 衣物放置在指定位置且摆放整齐；3) 熨斗放回安全放置位且不接触可燃物；4) 熨烫区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000727",
      "title": "烫衣服",
      "description": "使用熨斗烫平衣物并将衣物放到指定位置。",
      "material": "烫衣服",
      "sop": ""
    },
    "materialCandidates": [
      "烫衣服"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000728",
    "sourceSheet": "未分配B",
    "rowNumber": 220,
    "group": "review",
    "space": "",
    "taskName": "整理球类玩具",
    "description": "将球类玩具整理并放到指定位置。",
    "taskGoal": "1) 球类玩具放入指定收纳位置且不滚落；2) 球类按类型或大小分组摆放；3) 收纳区域整洁且通行区域无遮挡；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000728",
      "title": "整理球类玩具",
      "description": "将球类玩具整理并放到指定位置。",
      "material": "球类玩具",
      "sop": ""
    },
    "materialCandidates": [
      "球类玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000729",
    "sourceSheet": "未分配B",
    "rowNumber": 221,
    "group": "review",
    "space": "",
    "taskName": "整理鞋类",
    "description": "将鞋类整理并放到指定位置。",
    "taskGoal": "1) 鞋子放在指定鞋区且摆放稳定；2) 鞋子成对归并且朝向一致；3) 鞋区整体整洁且不影响通行；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000729",
      "title": "整理鞋类",
      "description": "将鞋类整理并放到指定位置。",
      "material": "鞋类",
      "sop": ""
    },
    "materialCandidates": [
      "鞋类"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000730",
    "sourceSheet": "未分配B",
    "rowNumber": 222,
    "group": "review",
    "space": "",
    "taskName": "调整台灯的角度或高度",
    "description": "调整台灯的角度或高度到指定状态。",
    "taskGoal": "1) 台灯角度或高度调整到要求状态；2) 台灯底座摆放稳定且不滑移；3) 调整后灯体无明显倾斜或松动；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000730",
      "title": "调整台灯的角度或高度",
      "description": "调整台灯的角度或高度到指定状态。",
      "material": "调整台灯、角度或高度",
      "sop": ""
    },
    "materialCandidates": [
      "调整台灯",
      "角度或高度"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000731",
    "sourceSheet": "未分配B",
    "rowNumber": 223,
    "group": "review",
    "space": "",
    "taskName": "收拾床铺",
    "description": "整理床品并使床面恢复整洁状态。",
    "taskGoal": "1) 床单与被子铺设平整且边缘对齐；2) 枕头摆放在指定位置且朝向一致；3) 床面整体整洁且无散落床品；4) 床边地面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000731",
      "title": "收拾床铺",
      "description": "整理床品并使床面恢复整洁状态。",
      "material": "收拾床铺",
      "sop": ""
    },
    "materialCandidates": [
      "收拾床铺"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000732",
    "sourceSheet": "未分配B",
    "rowNumber": 224,
    "group": "review",
    "space": "",
    "taskName": "收拾咖啡杯",
    "description": "将咖啡杯收集并放到指定位置。",
    "taskGoal": "1) 咖啡杯移至指定位置且摆放稳定；2) 杯子放置区域整齐且不遮挡；3) 原桌面或台面清空无杯子残留；4) 相关台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000732",
      "title": "收拾咖啡杯",
      "description": "将咖啡杯收集并放到指定位置。",
      "material": "收拾咖啡杯",
      "sop": ""
    },
    "materialCandidates": [
      "收拾咖啡杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000733",
    "sourceSheet": "未分配B",
    "rowNumber": 225,
    "group": "review",
    "space": "",
    "taskName": "整理厨具",
    "description": "将厨具整理并放回指定位置。",
    "taskGoal": "1) 厨具放回对应收纳位置且摆放稳定；2) 厨具按类别或用途分组且排列有序；3) 台面清空且无遮挡；4) 厨具收纳区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000733",
      "title": "整理厨具",
      "description": "将厨具整理并放回指定位置。",
      "material": "厨具",
      "sop": ""
    },
    "materialCandidates": [
      "厨具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000734",
    "sourceSheet": "未分配B",
    "rowNumber": 226,
    "group": "review",
    "space": "",
    "taskName": "垃圾分类",
    "description": "将混放的垃圾按类别分拣并投入对应垃圾桶。",
    "taskGoal": "1) 垃圾按类别分拣并投入对应容器；2) 各类垃圾桶内垃圾不混放且投放到位；3) 投放区域地面与台面无散落垃圾；4) 垃圾桶周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000734",
      "title": "垃圾分类",
      "description": "将混放的垃圾按类别分拣并投入对应垃圾桶。",
      "material": "垃圾分类",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾分类"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000735",
    "sourceSheet": "未分配B",
    "rowNumber": 227,
    "group": "review",
    "space": "",
    "taskName": "补充纸巾和吸管",
    "description": "将纸巾和吸管补充到指定收纳位置。",
    "taskGoal": "1) 纸巾补充到纸巾盒且可顺畅抽取；2) 吸管补充到指定收纳位且摆放整齐；3) 补给物品包装与杂物不留在台面；4) 补充区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000735",
      "title": "补充纸巾和吸管",
      "description": "将纸巾和吸管补充到指定收纳位置。",
      "material": "补充纸巾、吸管",
      "sop": ""
    },
    "materialCandidates": [
      "补充纸巾",
      "吸管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000736",
    "sourceSheet": "未分配B",
    "rowNumber": 228,
    "group": "review",
    "space": "",
    "taskName": "擦拭吧台桌面",
    "description": "把吧台桌面的污渍或水渍擦拭干净。",
    "taskGoal": "1) 吧台桌面无可见污渍、水渍或灰尘；2) 桌面物品摆放合理且不遮挡可用区域；3) 清洁工具放回指定位置；4) 吧台桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000736",
      "title": "擦拭吧台桌面",
      "description": "把吧台桌面的污渍或水渍擦拭干净。",
      "material": "吧台桌面",
      "sop": ""
    },
    "materialCandidates": [
      "吧台桌面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000737",
    "sourceSheet": "未分配B",
    "rowNumber": 229,
    "group": "review",
    "space": "",
    "taskName": "室内场景漫游行走",
    "description": "在室内完成一次漫游行走并保持通行区域整洁。",
    "taskGoal": "1) 完成室内漫游行走且到达目标区域；2) 行走过程中无碰撞、无物品被带倒或拖拽；3) 通行区域地面无新增散落物；4) 相关地面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000737",
      "title": "室内场景漫游行走",
      "description": "在室内完成一次漫游行走并保持通行区域整洁。",
      "material": "室内场景漫游行走",
      "sop": ""
    },
    "materialCandidates": [
      "室内场景漫游行走"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000738",
    "sourceSheet": "未分配B",
    "rowNumber": 230,
    "group": "review",
    "space": "",
    "taskName": "抓取砧板架上的砧板并平放入柜子中",
    "description": "将砧板从砧板架取下并平放到柜内指定位置。",
    "taskGoal": "1) 砧板从砧板架取下并平放到柜内指定位置；2) 砧板放置稳定且不倾斜卡住；3) 台面与砧板架处无砧板残留；4) 柜门状态符合要求且周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000738",
      "title": "抓取砧板架上的砧板并平放入柜子中",
      "description": "将砧板从砧板架取下并平放到柜内指定位置。",
      "material": "抓取砧板架上、砧板",
      "sop": ""
    },
    "materialCandidates": [
      "抓取砧板架上",
      "砧板",
      "平柜子中"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000739",
    "sourceSheet": "未分配B",
    "rowNumber": 231,
    "group": "review",
    "space": "",
    "taskName": "茶叶罐放到柜子里",
    "description": "将茶叶罐放入柜内指定位置并保持可识别摆放。",
    "taskGoal": "1) 茶叶罐直立放入柜内指定位置且摆放稳定；2) 茶叶罐标签或标识朝向柜门外侧便于识别；3) 台面不保留茶叶罐与临时放置物；4) 柜内同类物品排列有序且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000739",
      "title": "茶叶罐放到柜子里",
      "description": "将茶叶罐放入柜内指定位置并保持可识别摆放。",
      "material": "茶叶罐放、柜子里",
      "sop": ""
    },
    "materialCandidates": [
      "茶叶罐放",
      "柜子里"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000740",
    "sourceSheet": "未分配B",
    "rowNumber": 232,
    "group": "review",
    "space": "",
    "taskName": "将砧板抓取并插入立式专用架",
    "description": "将砧板插入立式专用架并保持稳固。",
    "taskGoal": "1) 砧板插入指定立式槽位且稳固不倾倒；2) 砧板朝向一致且外露高度合理；3) 立式架周边无散落砧板或杂物；4) 台面与收纳区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000740",
      "title": "将砧板抓取并插入立式专用架",
      "description": "将砧板插入立式专用架并保持稳固。",
      "material": "将砧板抓取、插入立式专用架",
      "sop": ""
    },
    "materialCandidates": [
      "将砧板抓取",
      "插入立式专用架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000741",
    "sourceSheet": "未分配B",
    "rowNumber": 233,
    "group": "review",
    "space": "",
    "taskName": "整理调料罐",
    "description": "将调料罐整理并摆放到指定位置。",
    "taskGoal": "1) 调料罐放入指定收纳区且摆放稳定；2) 调料罐按类别或用途分组且排列整齐；3) 标签或瓶身朝向一致便于识别；4) 台面与调料区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000741",
      "title": "整理调料罐",
      "description": "将调料罐整理并摆放到指定位置。",
      "material": "调料罐",
      "sop": ""
    },
    "materialCandidates": [
      "调料罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000742",
    "sourceSheet": "未分配B",
    "rowNumber": 234,
    "group": "review",
    "space": "",
    "taskName": "手持垃圾桶清理桌面垃圾",
    "description": "用手持垃圾桶收集桌面垃圾并清空桌面。",
    "taskGoal": "1) 桌面垃圾被收集并投入手持垃圾桶；2) 桌面无散落垃圾或碎屑；3) 垃圾桶口部与桌面周边无垃圾残留；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000742",
      "title": "手持垃圾桶清理桌面垃圾",
      "description": "用手持垃圾桶收集桌面垃圾并清空桌面。",
      "material": "手持垃圾桶桌面垃圾",
      "sop": ""
    },
    "materialCandidates": [
      "手持垃圾桶桌面垃圾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000743",
    "sourceSheet": "未分配B",
    "rowNumber": 235,
    "group": "review",
    "space": "",
    "taskName": "收纳积木",
    "description": "将散落的积木收集并放入指定收纳容器。",
    "taskGoal": "1) 所有积木放入指定收纳容器；2) 收纳容器内积木摆放稳定且不溢出；3) 收纳区域周边无散落积木；4) 相关地面或台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000743",
      "title": "收纳积木",
      "description": "将散落的积木收集并放入指定收纳容器。",
      "material": "积木",
      "sop": ""
    },
    "materialCandidates": [
      "积木"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000744",
    "sourceSheet": "未分配B",
    "rowNumber": 236,
    "group": "review",
    "space": "",
    "taskName": "清理桌面垃圾（桌面垃圾桶）",
    "description": "将桌面垃圾收集并投入桌面垃圾桶。",
    "taskGoal": "1) 桌面垃圾投入桌面垃圾桶且不外溢；2) 桌面无散落垃圾或碎屑；3) 垃圾桶周边桌面整洁且无残留；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000744",
      "title": "清理桌面垃圾（桌面垃圾桶）",
      "description": "将桌面垃圾收集并投入桌面垃圾桶。",
      "material": "桌面垃圾（桌面垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "桌面垃圾（桌面垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000745",
    "sourceSheet": "未分配B",
    "rowNumber": 237,
    "group": "review",
    "space": "",
    "taskName": "将两支笔插入笔筒",
    "description": "将目标笔插入笔筒并保持笔筒内有序。",
    "taskGoal": "1) 目标笔以统一方向稳固插入笔筒；2) 笔筒内笔类直立有序且可单独取用；3) 笔筒周围桌面无散落笔；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000745",
      "title": "将两支笔插入笔筒",
      "description": "将目标笔插入笔筒并保持笔筒内有序。",
      "material": "将两支笔插入笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "将两支笔插入笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000746",
    "sourceSheet": "未分配B",
    "rowNumber": 238,
    "group": "review",
    "space": "",
    "taskName": "拔起充电器",
    "description": "将充电器从插座或设备上拔出并放到指定位置。",
    "taskGoal": "1) 充电器插头从插座或设备上拔出；2) 充电器放到指定位置且摆放稳定；3) 线缆不拖地且不遮挡通行区域；4) 插座周边与台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000746",
      "title": "拔起充电器",
      "description": "将充电器从插座或设备上拔出并放到指定位置。",
      "material": "拔起充电器",
      "sop": ""
    },
    "materialCandidates": [
      "拔起充电器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000747",
    "sourceSheet": "未分配B",
    "rowNumber": 239,
    "group": "review",
    "space": "",
    "taskName": "整理并擦拭显示器区域",
    "description": "擦拭显示器区域并整理周边物品。",
    "taskGoal": "1) 显示器表面与底座区域无可见灰尘或指印；2) 周边物品摆放合理且不遮挡屏幕或底座；3) 清洁工具放回指定位置；4) 显示器区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000747",
      "title": "整理并擦拭显示器区域",
      "description": "擦拭显示器区域并整理周边物品。",
      "material": "显示器区域",
      "sop": ""
    },
    "materialCandidates": [
      "显示器区域"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000748",
    "sourceSheet": "未分配B",
    "rowNumber": 240,
    "group": "review",
    "space": "",
    "taskName": "将文具收纳进抽屉",
    "description": "将散落的文具放入抽屉并整理到指定分区。",
    "taskGoal": "1) 目标文具放入抽屉且不夹住或掉落；2) 抽屉内按分区摆放整齐且便于取用；3) 桌面无散落文具；4) 抽屉状态符合要求且桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000748",
      "title": "将文具收纳进抽屉",
      "description": "将散落的文具放入抽屉并整理到指定分区。",
      "material": "将文具进抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "将文具进抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000749",
    "sourceSheet": "未分配B",
    "rowNumber": 241,
    "group": "review",
    "space": "",
    "taskName": "将湿抹布放入烘干架或晾挂处",
    "description": "将湿抹布放到烘干架或晾挂处进行晾干。",
    "taskGoal": "1) 湿抹布放在指定烘干架或晾挂处且不滑落；2) 抹布展开或悬挂合理且不遮挡通行；3) 台面或水槽边无抹布残留；4) 晾干区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000749",
      "title": "将湿抹布放入烘干架或晾挂处",
      "description": "将湿抹布放到烘干架或晾挂处进行晾干。",
      "material": "将湿抹布放入",
      "sop": ""
    },
    "materialCandidates": [
      "将湿抹布放入"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000750",
    "sourceSheet": "未分配B",
    "rowNumber": 242,
    "group": "review",
    "space": "",
    "taskName": "高脚杯归位到玻璃柜（高位玻璃门）",
    "description": "将高脚杯放回高位玻璃柜的指定位置。",
    "taskGoal": "1) 高脚杯放入玻璃柜指定位置且摆放稳定；2) 杯体无碰撞、无倾倒且完好无损；3) 台面无高脚杯残留；4) 玻璃柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000750",
      "title": "高脚杯归位到玻璃柜（高位玻璃门）",
      "description": "将高脚杯放回高位玻璃柜的指定位置。",
      "material": "高脚杯归位、玻璃柜（高位玻璃门",
      "sop": ""
    },
    "materialCandidates": [
      "高脚杯归位",
      "玻璃柜（高位玻璃门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000751",
    "sourceSheet": "未分配B",
    "rowNumber": 243,
    "group": "review",
    "space": "",
    "taskName": "将桌面上的水果放回高处盘子里",
    "description": "将桌面水果放回高处盘子并摆放稳定。",
    "taskGoal": "1) 水果放回高处盘子且摆放稳定不滚落；2) 盘内水果摆放有序且不压坏；3) 桌面无水果残留；4) 桌面与高处放置区无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000751",
      "title": "将桌面上的水果放回高处盘子里",
      "description": "将桌面水果放回高处盘子并摆放稳定。",
      "material": "将桌面上、水果高处盘子里",
      "sop": ""
    },
    "materialCandidates": [
      "将桌面上",
      "水果高处盘子里"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000752",
    "sourceSheet": "未分配B",
    "rowNumber": 244,
    "group": "review",
    "space": "",
    "taskName": "用微波炉加热剩菜",
    "description": "将装有剩菜的容器放入微波炉加热并取出放到指定位置。",
    "taskGoal": "1) 容器安全放入微波炉并完成加热流程；2) 微波炉门在运行时完全闭合且加热结束后停止运行；3) 容器取出后放到指定位置且无洒出；4) 微波炉与台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000752",
      "title": "用微波炉加热剩菜",
      "description": "将装有剩菜的容器放入微波炉加热并取出放到指定位置。",
      "material": "用微波炉加热剩菜",
      "sop": ""
    },
    "materialCandidates": [
      "用微波炉加热剩菜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000753",
    "sourceSheet": "未分配B",
    "rowNumber": 245,
    "group": "review",
    "space": "",
    "taskName": "将玩具收纳进储物箱",
    "description": "将散落的玩具收纳进储物箱。",
    "taskGoal": "1) 玩具放入储物箱且不外溢；2) 储物箱内玩具摆放稳定且不易倒塌；3) 地面或台面无玩具残留；4) 储物箱周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000753",
      "title": "将玩具收纳进储物箱",
      "description": "将散落的玩具收纳进储物箱。",
      "material": "将玩具进储物箱",
      "sop": ""
    },
    "materialCandidates": [
      "将玩具进储物箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000754",
    "sourceSheet": "未分配B",
    "rowNumber": 246,
    "group": "review",
    "space": "",
    "taskName": "将锅具从柜内取出并摆放灶台旁",
    "description": "将锅具从柜内取出并摆放到灶台旁指定位置。",
    "taskGoal": "1) 锅具从柜内取出并摆放到灶台旁指定位置；2) 锅具摆放稳定且不压到其他物品；3) 柜内与台面无锅具残留在非目标位置；4) 灶台旁台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000754",
      "title": "将锅具从柜内取出并摆放灶台旁",
      "description": "将锅具从柜内取出并摆放到灶台旁指定位置。",
      "material": "将锅具从柜内取出、灶台旁",
      "sop": ""
    },
    "materialCandidates": [
      "将锅具从柜内取出",
      "灶台旁"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000755",
    "sourceSheet": "未分配B",
    "rowNumber": 247,
    "group": "review",
    "space": "",
    "taskName": "将一瓶指甲油放回盒子",
    "description": "将指甲油放回盒子的指定位置。",
    "taskGoal": "1) 指甲油放入盒子指定位置且摆放稳定；2) 盒内物品排列有序且不挤压；3) 台面无指甲油残留；4) 相关台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000755",
      "title": "将一瓶指甲油放回盒子",
      "description": "将指甲油放回盒子的指定位置。",
      "material": "将一瓶指甲油盒子",
      "sop": ""
    },
    "materialCandidates": [
      "将一瓶指甲油盒子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000756",
    "sourceSheet": "未分配B",
    "rowNumber": 248,
    "group": "review",
    "space": "",
    "taskName": "将桌子上的化妆品台放置在化妆台（高位置物架）",
    "description": "将化妆品台从桌面移至化妆台高位物架并摆放稳定。",
    "taskGoal": "1) 化妆品台放置到高位物架指定位置且稳定；2) 放置后不倾倒且不遮挡其他物品；3) 桌面无化妆品台残留；4) 化妆台与桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000756",
      "title": "将桌子上的化妆品台放置在化妆台（高位置物架）",
      "description": "将化妆品台从桌面移至化妆台高位物架并摆放稳定。",
      "material": "将桌子上",
      "sop": ""
    },
    "materialCandidates": [
      "将桌子上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000757",
    "sourceSheet": "未分配B",
    "rowNumber": 249,
    "group": "review",
    "space": "",
    "taskName": "将调料罐放入到高柜子",
    "description": "将调料罐放入高柜指定位置并摆放稳定。",
    "taskGoal": "1) 调料罐放入高柜指定位置且直立稳定；2) 调料罐摆放不挤压且便于识别；3) 台面无调料罐残留；4) 高柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000757",
      "title": "将调料罐放入到高柜子",
      "description": "将调料罐放入高柜指定位置并摆放稳定。",
      "material": "将调料罐、高柜子",
      "sop": ""
    },
    "materialCandidates": [
      "将调料罐",
      "高柜子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000758",
    "sourceSheet": "未分配B",
    "rowNumber": 250,
    "group": "review",
    "space": "",
    "taskName": "将锅铲汤勺并挂到墙面挂杆上",
    "description": "将锅铲与汤勺挂到墙面挂杆的指定位置。",
    "taskGoal": "1) 锅铲与汤勺挂到指定挂点且不掉落；2) 悬挂后朝向合理且不互相碰撞；3) 台面无锅铲或汤勺残留；4) 挂杆周边与台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000758",
      "title": "将锅铲汤勺并挂到墙面挂杆上",
      "description": "将锅铲与汤勺挂到墙面挂杆的指定位置。",
      "material": "将锅铲汤勺、墙面挂杆上",
      "sop": ""
    },
    "materialCandidates": [
      "将锅铲汤勺",
      "墙面挂杆上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000759",
    "sourceSheet": "未分配B",
    "rowNumber": 251,
    "group": "review",
    "space": "",
    "taskName": "将水果桌面拾取装入果盘",
    "description": "将桌面水果拾取并装入果盘。",
    "taskGoal": "1) 桌面水果全部装入果盘且不滚落；2) 果盘内水果摆放稳定且不压坏；3) 桌面无水果残留；4) 桌面与果盘周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000759",
      "title": "将水果桌面拾取装入果盘",
      "description": "将桌面水果拾取并装入果盘。",
      "material": "将水果桌面拾",
      "sop": ""
    },
    "materialCandidates": [
      "将水果桌面拾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000760",
    "sourceSheet": "未分配B",
    "rowNumber": 252,
    "group": "review",
    "space": "",
    "taskName": "筷子从沥水筒入抽屉",
    "description": "将沥水筒中的筷子转移到抽屉并整理摆放。",
    "taskGoal": "1) 筷子从沥水筒取出并放入抽屉指定分区；2) 筷子在抽屉内排列整齐且不散乱；3) 沥水筒内无筷子残留；4) 台面与抽屉区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000760",
      "title": "筷子从沥水筒入抽屉",
      "description": "将沥水筒中的筷子转移到抽屉并整理摆放。",
      "material": "筷子从沥水筒入抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "筷子从沥水筒入抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000761",
    "sourceSheet": "未分配B",
    "rowNumber": 253,
    "group": "review",
    "space": "",
    "taskName": "低柜取出盘子放台面",
    "description": "从低柜取出盘子并放到台面指定位置。",
    "taskGoal": "1) 盘子从低柜取出并放到台面指定位置；2) 盘子放置稳定且不与其他物体碰撞；3) 柜内与台面无盘子残留在非目标位置；4) 台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000761",
      "title": "低柜取出盘子放台面",
      "description": "从低柜取出盘子并放到台面指定位置。",
      "material": "低柜取出盘子放台面",
      "sop": ""
    },
    "materialCandidates": [
      "低柜取出盘子放台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000762",
    "sourceSheet": "未分配B",
    "rowNumber": 254,
    "group": "review",
    "space": "",
    "taskName": "瓶装调料摆进台面调料架",
    "description": "将瓶装调料摆放到台面调料架的指定位置。",
    "taskGoal": "1) 瓶装调料放入调料架指定位置且直立稳定；2) 瓶身或标签朝向一致便于识别；3) 台面无瓶装调料残留；4) 调料架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000762",
      "title": "瓶装调料摆进台面调料架",
      "description": "将瓶装调料摆放到台面调料架的指定位置。",
      "material": "瓶装调料摆进",
      "sop": ""
    },
    "materialCandidates": [
      "瓶装调料摆进"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000763",
    "sourceSheet": "未分配B",
    "rowNumber": 255,
    "group": "review",
    "space": "",
    "taskName": "抓取餐刀并插入沥水架指定槽位",
    "description": "将餐刀插入沥水架的指定槽位并放置稳定。",
    "taskGoal": "1) 餐刀插入沥水架指定槽位且稳固；2) 餐刀方向合理且不外滑或倾倒；3) 台面无该餐刀残留；4) 沥水架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000763",
      "title": "抓取餐刀并插入沥水架指定槽位",
      "description": "将餐刀插入沥水架的指定槽位并放置稳定。",
      "material": "抓取餐刀、插入沥水架指定槽位",
      "sop": ""
    },
    "materialCandidates": [
      "抓取餐刀",
      "插入沥水架指定槽位"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000764",
    "sourceSheet": "未分配B",
    "rowNumber": 256,
    "group": "review",
    "space": "",
    "taskName": "不同大小盘子叠放",
    "description": "将不同大小的盘子叠放成稳定的堆叠。",
    "taskGoal": "1) 盘子按大小顺序叠放且堆叠稳定；2) 盘子边缘对齐合理且不倾倒；3) 台面无散落盘子；4) 叠放区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000764",
      "title": "不同大小盘子叠放",
      "description": "将不同大小的盘子叠放成稳定的堆叠。",
      "material": "不同大小盘子叠放",
      "sop": ""
    },
    "materialCandidates": [
      "不同大小盘子叠放"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000765",
    "sourceSheet": "未分配B",
    "rowNumber": 257,
    "group": "review",
    "space": "",
    "taskName": "高层置物架取杯放台面",
    "description": "从高层置物架取出杯子并放到台面指定位置。",
    "taskGoal": "1) 杯子从高层置物架取下并放到台面指定位置；2) 杯子放置稳定且无碰撞；3) 置物架上目标位置无杯子残留；4) 台面与置物架前方无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000765",
      "title": "高层置物架取杯放台面",
      "description": "从高层置物架取出杯子并放到台面指定位置。",
      "material": "高层置物架取杯放台面",
      "sop": ""
    },
    "materialCandidates": [
      "高层置物架取杯放台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000766",
    "sourceSheet": "未分配B",
    "rowNumber": 258,
    "group": "review",
    "space": "",
    "taskName": "台面有晾晒架的餐具换位整理",
    "description": "将晾晒架与台面上的餐具换位并整理摆放。",
    "taskGoal": "1) 餐具按要求完成换位且摆放稳定；2) 晾晒架上餐具排列有序且不互相卡住；3) 台面餐具摆放合理且不遮挡；4) 台面与晾晒架周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000766",
      "title": "台面有晾晒架的餐具换位整理",
      "description": "将晾晒架与台面上的餐具换位并整理摆放。",
      "material": "台面有晾晒架、餐具换位",
      "sop": ""
    },
    "materialCandidates": [
      "台面有晾晒架",
      "餐具换位"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000767",
    "sourceSheet": "未分配B",
    "rowNumber": 259,
    "group": "review",
    "space": "",
    "taskName": "将白板笔按颜色分类放好",
    "description": "将白板笔按颜色分类并放到指定位置。",
    "taskGoal": "1) 白板笔按颜色分组并放入指定收纳位置；2) 收纳后排列整齐且便于取用；3) 台面无散落白板笔；4) 收纳区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000767",
      "title": "将白板笔按颜色分类放好",
      "description": "将白板笔按颜色分类并放到指定位置。",
      "material": "将白板笔按颜",
      "sop": ""
    },
    "materialCandidates": [
      "将白板笔按颜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000768",
    "sourceSheet": "未分配B",
    "rowNumber": 260,
    "group": "review",
    "space": "",
    "taskName": "保鲜盒套叠整理放入高柜",
    "description": "将保鲜盒套叠整理并放入高柜指定位置。",
    "taskGoal": "1) 保鲜盒按尺寸套叠整理且堆叠稳定；2) 套叠后的保鲜盒放入高柜指定位置；3) 台面无保鲜盒残留；4) 高柜与台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000768",
      "title": "保鲜盒套叠整理放入高柜",
      "description": "将保鲜盒套叠整理并放入高柜指定位置。",
      "material": "保鲜盒套叠高柜",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒套叠高柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000769",
    "sourceSheet": "未分配B",
    "rowNumber": 261,
    "group": "review",
    "space": "",
    "taskName": "清洁用具归位（挂毛巾 / 放海绵）",
    "description": "将毛巾与海绵等清洁用具归位到指定位置。",
    "taskGoal": "1) 毛巾挂到指定挂点且不掉落；2) 海绵放入指定收纳位且摆放稳定；3) 台面与水槽边无清洁用具残留；4) 清洁区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000769",
      "title": "清洁用具归位（挂毛巾 / 放海绵）",
      "description": "将毛巾与海绵等清洁用具归位到指定位置。",
      "material": "清洁用具归位（挂毛巾、放海绵",
      "sop": ""
    },
    "materialCandidates": [
      "清洁用具归位（挂毛巾",
      "放海绵"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000770",
    "sourceSheet": "未分配B",
    "rowNumber": 262,
    "group": "review",
    "space": "",
    "taskName": "餐具摆放 (折叠餐巾)",
    "description": "折叠餐巾并将餐具摆放到指定位置。",
    "taskGoal": "1) 餐巾完成折叠且形态稳定；2) 餐具按要求摆放到指定位置且对齐合理；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000770",
      "title": "餐具摆放 (折叠餐巾)",
      "description": "折叠餐巾并将餐具摆放到指定位置。",
      "material": "餐具、餐巾",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "餐巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000771",
    "sourceSheet": "未分配B",
    "rowNumber": 263,
    "group": "review",
    "space": "",
    "taskName": "餐具摆放 (中式家宴)",
    "description": "按中式家宴摆台要求摆放餐具。",
    "taskGoal": "1) 餐具按中式摆台要求放到指定位置；2) 餐具摆放整齐且间距合理；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000771",
      "title": "餐具摆放 (中式家宴)",
      "description": "按中式家宴摆台要求摆放餐具。",
      "material": "餐具、中式家宴",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "中式家宴"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000772",
    "sourceSheet": "未分配B",
    "rowNumber": 264,
    "group": "review",
    "space": "",
    "taskName": "餐具摆放 (西式简餐)",
    "description": "按西式简餐摆台要求摆放餐具。",
    "taskGoal": "1) 餐具按西式摆台要求放到指定位置；2) 餐具摆放整齐且朝向一致；3) 桌面摆台区域整洁且无遮挡；4) 桌面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000772",
      "title": "餐具摆放 (西式简餐)",
      "description": "按西式简餐摆台要求摆放餐具。",
      "material": "餐具、西式简餐",
      "sop": ""
    },
    "materialCandidates": [
      "餐具",
      "西式简餐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000773",
    "sourceSheet": "未分配B",
    "rowNumber": 265,
    "group": "review",
    "space": "",
    "taskName": "将调味料撒在食物上",
    "description": "将调味料撒在食物上并保持台面整洁。",
    "taskGoal": "1) 调味料被撒在目标食物上且不明显撒落到台面；2) 调味料容器放回指定位置且保持关闭状态；3) 台面无明显调味料残留；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000773",
      "title": "将调味料撒在食物上",
      "description": "将调味料撒在食物上并保持台面整洁。",
      "material": "将调味料撒在食物上",
      "sop": ""
    },
    "materialCandidates": [
      "将调味料撒在食物上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000774",
    "sourceSheet": "未分配B",
    "rowNumber": 266,
    "group": "review",
    "space": "",
    "taskName": "摆相框",
    "description": "将相框摆放到指定位置并调整到合适朝向。",
    "taskGoal": "1) 相框放到指定位置且摆放稳定；2) 相框朝向正确且不倾斜；3) 放置表面整洁且无遮挡；4) 周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000774",
      "title": "摆相框",
      "description": "将相框摆放到指定位置并调整到合适朝向。",
      "material": "摆相框",
      "sop": ""
    },
    "materialCandidates": [
      "摆相框"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000775",
    "sourceSheet": "未分配B",
    "rowNumber": 267,
    "group": "review",
    "space": "",
    "taskName": "将文具盒放入背包",
    "description": "将文具盒放入背包的指定位置。",
    "taskGoal": "1) 文具盒放入背包指定隔层且摆放稳定；2) 背包内物品不被挤压且不易掉出；3) 桌面无文具盒残留；4) 背包周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000775",
      "title": "将文具盒放入背包",
      "description": "将文具盒放入背包的指定位置。",
      "material": "将文具盒背包",
      "sop": ""
    },
    "materialCandidates": [
      "将文具盒背包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000776",
    "sourceSheet": "未分配B",
    "rowNumber": 268,
    "group": "review",
    "space": "",
    "taskName": "烤两片面包",
    "description": "将面包放入烤面包机烤制并取出放到指定位置。",
    "taskGoal": "1) 面包完成烤制流程并被安全取出；2) 烤面包机在运行后恢复到停止状态；3) 烤好的面包放到指定位置且不掉落；4) 台面与烤面包机周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000776",
      "title": "烤两片面包",
      "description": "将面包放入烤面包机烤制并取出放到指定位置。",
      "material": "烤两片面包",
      "sop": ""
    },
    "materialCandidates": [
      "烤两片面包"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000777",
    "sourceSheet": "未分配B",
    "rowNumber": 269,
    "group": "review",
    "space": "",
    "taskName": "收纳眼镜",
    "description": "将眼镜放入眼镜盒或指定位置并摆放稳定。",
    "taskGoal": "1) 眼镜放入眼镜盒或指定收纳位置且不受挤压；2) 眼镜摆放稳定且镜片不接触硬物；3) 台面无眼镜残留；4) 收纳区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000777",
      "title": "收纳眼镜",
      "description": "将眼镜放入眼镜盒或指定位置并摆放稳定。",
      "material": "眼镜",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000778",
    "sourceSheet": "未分配B",
    "rowNumber": 270,
    "group": "review",
    "space": "",
    "taskName": "收纳餐具：把马克杯挂上杯架",
    "description": "将马克杯挂到杯架并保持稳定。",
    "taskGoal": "1) 马克杯挂到指定杯架位置且不掉落；2) 杯子朝向合理且不与其他杯子碰撞；3) 台面无马克杯残留；4) 杯架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000778",
      "title": "收纳餐具：把马克杯挂上杯架",
      "description": "将马克杯挂到杯架并保持稳定。",
      "material": "餐具：马克杯挂上杯架",
      "sop": ""
    },
    "materialCandidates": [
      "餐具：马克杯挂上杯架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000779",
    "sourceSheet": "未分配B",
    "rowNumber": 271,
    "group": "review",
    "space": "",
    "taskName": "台面杯子倒置入晾干架",
    "description": "将杯子倒置放入晾干架并摆放稳定。",
    "taskGoal": "1) 杯子倒置放入晾干架指定位置且稳定；2) 杯子不滑落且不压到其他餐具；3) 台面无该杯子残留；4) 晾干架周边台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000779",
      "title": "台面杯子倒置入晾干架",
      "description": "将杯子倒置放入晾干架并摆放稳定。",
      "material": "台面杯子倒置入晾干架",
      "sop": ""
    },
    "materialCandidates": [
      "台面杯子倒置入晾干架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000780",
    "sourceSheet": "未分配B",
    "rowNumber": 272,
    "group": "review",
    "space": "",
    "taskName": "冲泡一杯速溶咖啡",
    "description": "将速溶咖啡冲泡到杯中并将杯子放到指定位置。",
    "taskGoal": "1) 速溶咖啡冲泡完成且杯中无明显干粉结块；2) 杯子放到指定位置且摆放稳定；3) 台面无明显咖啡粉或液体残留；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000780",
      "title": "冲泡一杯速溶咖啡",
      "description": "将速溶咖啡冲泡到杯中并将杯子放到指定位置。",
      "material": "冲泡一杯速溶咖啡",
      "sop": ""
    },
    "materialCandidates": [
      "冲泡一杯速溶咖啡"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000781",
    "sourceSheet": "未分配B",
    "rowNumber": 273,
    "group": "review",
    "space": "",
    "taskName": "调料盒归位 (抽屉式收纳)",
    "description": "将调料盒放回抽屉式收纳的指定位置。",
    "taskGoal": "1) 调料盒放入抽屉指定分区且摆放稳定；2) 抽屉内物品排列有序且不互相挤压；3) 台面无调料盒残留；4) 抽屉状态符合要求且台面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000781",
      "title": "调料盒归位 (抽屉式收纳)",
      "description": "将调料盒放回抽屉式收纳的指定位置。",
      "material": "调料盒归位、抽屉式",
      "sop": ""
    },
    "materialCandidates": [
      "调料盒归位",
      "抽屉式"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000782",
    "sourceSheet": "未分配B",
    "rowNumber": 274,
    "group": "review",
    "space": "",
    "taskName": "将锅盖盖在锅上",
    "description": "将锅盖盖到锅上并放置到指定位置。",
    "taskGoal": "1) 锅盖与锅体正确对齐并完全盖合；2) 合盖后的锅具摆放稳定且不滑移；3) 台面无散落锅盖或锅具残留在非目标位置；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000782",
      "title": "将锅盖盖在锅上",
      "description": "将锅盖盖到锅上并放置到指定位置。",
      "material": "将锅盖盖在锅上",
      "sop": ""
    },
    "materialCandidates": [
      "将锅盖盖在锅上"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000783",
    "sourceSheet": "未分配B",
    "rowNumber": 275,
    "group": "review",
    "space": "",
    "taskName": "保鲜盒入低柜",
    "description": "将保鲜盒放入低柜指定位置并摆放稳定。",
    "taskGoal": "1) 保鲜盒放入低柜指定位置且摆放稳定；2) 柜内物品排列有序且不挤压；3) 台面无保鲜盒残留；4) 低柜门状态符合要求且柜前区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000783",
      "title": "保鲜盒入低柜",
      "description": "将保鲜盒放入低柜指定位置并摆放稳定。",
      "material": "保鲜盒入低柜",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒入低柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000784",
    "sourceSheet": "未分配B",
    "rowNumber": 276,
    "group": "review",
    "space": "",
    "taskName": "将白板笔盖好并放回笔筒",
    "description": "将白板笔盖好并放回笔筒。",
    "taskGoal": "1) 白板笔笔盖盖合到位且不松脱；2) 白板笔放入笔筒且摆放有序；3) 台面无散落白板笔或笔盖；4) 桌面区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000784",
      "title": "将白板笔盖好并放回笔筒",
      "description": "将白板笔盖好并放回笔筒。",
      "material": "将白板笔盖好、笔筒",
      "sop": ""
    },
    "materialCandidates": [
      "将白板笔盖好",
      "笔筒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000785",
    "sourceSheet": "未分配B",
    "rowNumber": 277,
    "group": "review",
    "space": "",
    "taskName": "制作一杯手冲咖啡（准备阶段）",
    "description": "准备手冲咖啡所需器具与材料并摆放到指定位置。",
    "taskGoal": "1) 手冲所需器具与材料摆放到指定位置且布局有序；2) 关键器具放置稳定且便于后续使用；3) 台面无与准备无关的散落物；4) 准备区域台面无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000785",
      "title": "制作一杯手冲咖啡（准备阶段）",
      "description": "准备手冲咖啡所需器具与材料并摆放到指定位置。",
      "material": "制作一杯手冲",
      "sop": ""
    },
    "materialCandidates": [
      "制作一杯手冲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000786",
    "sourceSheet": "未分配B",
    "rowNumber": 278,
    "group": "review",
    "space": "",
    "taskName": "将一瓶空的矿泉水瓶压扁回收",
    "description": "将空矿泉水瓶压扁并放入回收容器。",
    "taskGoal": "1) 矿泉水瓶被压扁且形态稳定；2) 压扁后的瓶子放入回收容器且不掉出；3) 操作区域无瓶子碎片或其他残留物；4) 回收区域周边无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000786",
      "title": "将一瓶空的矿泉水瓶压扁回收",
      "description": "将空矿泉水瓶压扁并放入回收容器。",
      "material": "将一瓶空、矿泉水瓶压扁回收",
      "sop": ""
    },
    "materialCandidates": [
      "将一瓶空",
      "矿泉水瓶压扁回收"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000787",
    "sourceSheet": "未分配B",
    "rowNumber": 279,
    "group": "review",
    "space": "",
    "taskName": "制作一个简易三明治",
    "description": "将食材组合成简易三明治并放到指定位置。",
    "taskGoal": "1) 三明治完成组装且结构稳定不散开；2) 成品放到指定位置且不污染台面；3) 台面无明显食材残留或散落；4) 操作区域无多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000787",
      "title": "制作一个简易三明治",
      "description": "将食材组合成简易三明治并放到指定位置。",
      "material": "制作一个简易三明治",
      "sop": ""
    },
    "materialCandidates": [
      "制作一个简易三明治"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "需确认字段映射"
  },
  {
    "id": "vn-import-000788",
    "sourceSheet": "餐厅",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "倒空废水杯",
    "description": "把废水杯里的水倒入下水口并把杯子放稳。",
    "taskGoal": "1) 杯内无废水残留；2) 废水被倒入下水口且无明显外溢；3) 洗手台面无积水残留且杯子直立稳定。",
    "normalized": {
      "taskId": "vn-import-000788",
      "title": "倒空废水杯",
      "description": "把废水杯里的水倒入下水口并把杯子放稳。",
      "material": "废水杯",
      "sop": ""
    },
    "materialCandidates": [
      "废水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000789",
    "sourceSheet": "餐厅",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "整理酱料",
    "description": "把挤压瓶里的酱料挤到盘中。",
    "taskGoal": "1) 酱料位于盘中且无明显外溢；2) 挤压瓶保持直立稳定；3) 台面无酱料滴落残留。",
    "normalized": {
      "taskId": "vn-import-000789",
      "title": "整理酱料",
      "description": "把挤压瓶里的酱料挤到盘中。",
      "material": "酱料",
      "sop": ""
    },
    "materialCandidates": [
      "酱料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000790",
    "sourceSheet": "餐厅",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "扣好便当盒卡扣",
    "description": "把便当盒卡扣扣合并闭合盒盖。",
    "taskGoal": "1) 盒盖闭合且卡扣全部扣合到位；2) 盒盖无明显缝隙且内容物不外露；3) 台面无便当盒卡扣部件散落。",
    "normalized": {
      "taskId": "vn-import-000790",
      "title": "扣好便当盒卡扣",
      "description": "把便当盒卡扣扣合并闭合盒盖。",
      "material": "便当盒卡扣",
      "sop": ""
    },
    "materialCandidates": [
      "便当盒卡扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000791",
    "sourceSheet": "餐厅",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "关上餐边柜柜门",
    "description": "把餐边柜柜门推到完全闭合。",
    "taskGoal": "1) 柜门完全闭合且无明显缝隙；2) 柜门不突出到通行区域；3) 柜门前方无遮挡。",
    "normalized": {
      "taskId": "vn-import-000791",
      "title": "关上餐边柜柜门",
      "description": "把餐边柜柜门推到完全闭合。",
      "material": "餐边柜柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000792",
    "sourceSheet": "餐厅",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "倒入糖罐",
    "description": "把糖包拆封后倒入糖罐中。",
    "taskGoal": "1) 糖进入糖罐且无明显外溢；2) 糖罐盖最终关闭；3) 空包装不留在桌面或地面。",
    "normalized": {
      "taskId": "vn-import-000792",
      "title": "倒入糖罐",
      "description": "把糖包拆封后倒入糖罐中。",
      "material": "糖罐",
      "sop": ""
    },
    "materialCandidates": [
      "糖罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000793",
    "sourceSheet": "餐厅",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦拭柜门把手",
    "description": "把餐边柜把手上的污渍擦干净。",
    "taskGoal": "1) 把手无可见污渍；2) 把手周围无清洁布残留；3) 柜前通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000793",
      "title": "擦拭柜门把手",
      "description": "把餐边柜把手上的污渍擦干净。",
      "material": "柜门手",
      "sop": ""
    },
    "materialCandidates": [
      "柜门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000794",
    "sourceSheet": "餐厅",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦净桌下污渍",
    "description": "把餐桌下的局部污渍擦掉。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无清洁布残留；3) 地面无明显积水残留。",
    "normalized": {
      "taskId": "vn-import-000794",
      "title": "擦净桌下污渍",
      "description": "把餐桌下的局部污渍擦掉。",
      "material": "擦净桌下污渍",
      "sop": ""
    },
    "materialCandidates": [
      "擦净桌下污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000795",
    "sourceSheet": "餐厅",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "系紧固定鞋带",
    "description": "把鞋带系紧并打结固定。",
    "taskGoal": "1) 鞋带系紧且结固定不松开；2) 鞋放置在同一处且不占用通行区域；3) 地面无散落鞋带拖曳。",
    "normalized": {
      "taskId": "vn-import-000795",
      "title": "系紧固定鞋带",
      "description": "把鞋带系紧并打结固定。",
      "material": "系紧固定鞋带",
      "sop": ""
    },
    "materialCandidates": [
      "系紧固定鞋带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000796",
    "sourceSheet": "餐厅",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "归位放置水壶",
    "description": "把水壶放回底座或指定台面位置。",
    "taskGoal": "1) 水壶位于底座或指定位置且放置稳定; 2) 台面无散落水壶相关物体残留",
    "normalized": {
      "taskId": "vn-import-000796",
      "title": "归位放置水壶",
      "description": "把水壶放回底座或指定台面位置。",
      "material": "归位放置水壶",
      "sop": ""
    },
    "materialCandidates": [
      "归位放置水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000797",
    "sourceSheet": "餐厅",
    "rowNumber": 12,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "压平地毯边缘",
    "description": "把卷起或移位的地毯边缘拉平并对齐。",
    "taskGoal": "1) 地毯边缘平整且与地面边线对齐; 2) 地毯周围通道无卷边阻挡",
    "normalized": {
      "taskId": "vn-import-000797",
      "title": "压平地毯边缘",
      "description": "把卷起或移位的地毯边缘拉平并对齐。",
      "material": "压平地毯边缘",
      "sop": ""
    },
    "materialCandidates": [
      "压平地毯边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000798",
    "sourceSheet": "餐厅",
    "rowNumber": 13,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "摆放归位杯垫",
    "description": "把杯垫叠放整齐并放入杯垫收纳位。",
    "taskGoal": "1) 杯垫整齐叠放在收纳位内; 2) 茶几台面无散落杯垫残留",
    "normalized": {
      "taskId": "vn-import-000798",
      "title": "摆放归位杯垫",
      "description": "把杯垫叠放整齐并放入杯垫收纳位。",
      "material": "归位杯垫",
      "sop": ""
    },
    "materialCandidates": [
      "归位杯垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000799",
    "sourceSheet": "餐厅",
    "rowNumber": 14,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "分开一次性手套",
    "description": "把连在一起的一次性手套分离开并放到取用区。",
    "taskGoal": "1) 手套已分离且放在取用区；2) 取用区无包装残留；3) 台面无手套散落。",
    "normalized": {
      "taskId": "vn-import-000799",
      "title": "分开一次性手套",
      "description": "把连在一起的一次性手套分离开并放到取用区。",
      "material": "分开一次性手套",
      "sop": ""
    },
    "materialCandidates": [
      "分开一次性手套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000800",
    "sourceSheet": "餐厅",
    "rowNumber": 15,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦拭餐边柜面",
    "description": "把餐边柜台面的灰尘和水渍擦掉。",
    "taskGoal": "1) 台面无可见灰尘和水渍；2) 台面物品放置稳定且不遮挡可用区域；3) 台面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000800",
      "title": "擦拭餐边柜面",
      "description": "把餐边柜台面的灰尘和水渍擦掉。",
      "material": "餐边柜面",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000801",
    "sourceSheet": "餐厅",
    "rowNumber": 16,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "棉签到盒",
    "description": "把棉签拆封后装入棉签盒中。",
    "taskGoal": "1) 棉签被装入棉签盒且盒盖可关闭；2) 空包装不留在台面或地面；3) 洗手台面无棉签散落。",
    "normalized": {
      "taskId": "vn-import-000801",
      "title": "棉签到盒",
      "description": "把棉签拆封后装入棉签盒中。",
      "material": "棉签",
      "sop": ""
    },
    "materialCandidates": [
      "棉签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000802",
    "sourceSheet": "餐厅",
    "rowNumber": 17,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "倒空垃圾桶",
    "description": "把垃圾桶内垃圾倒入垃圾袋中并清空桶内。",
    "taskGoal": "1) 垃圾桶内无垃圾残留；2) 垃圾被装入垃圾袋中；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000802",
      "title": "倒空垃圾桶",
      "description": "把垃圾桶内垃圾倒入垃圾袋中并清空桶内。",
      "material": "垃圾桶",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000803",
    "sourceSheet": "餐厅",
    "rowNumber": 18,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "扣好食品盒盖",
    "description": "把食品盒盖扣合并确保闭合。",
    "taskGoal": "1) 盒盖扣合且无缝隙；2) 盒体外侧无食材残留；3) 台面无盒盖以外的多余部件。",
    "normalized": {
      "taskId": "vn-import-000803",
      "title": "扣好食品盒盖",
      "description": "把食品盒盖扣合并确保闭合。",
      "material": "食品盒盖",
      "sop": ""
    },
    "materialCandidates": [
      "食品盒盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000804",
    "sourceSheet": "餐厅",
    "rowNumber": 19,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "扣好保鲜盒",
    "description": "把保鲜盒盖扣合并确保四周闭合。",
    "taskGoal": "1) 保鲜盒盖四周扣合且无缝隙；2) 盒体外侧无食物残留；3) 桌面无保鲜盒盖以外的多余部件。",
    "normalized": {
      "taskId": "vn-import-000804",
      "title": "扣好保鲜盒",
      "description": "把保鲜盒盖扣合并确保四周闭合。",
      "material": "保鲜盒",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000805",
    "sourceSheet": "餐厅",
    "rowNumber": 20,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "拧紧玻璃罐盖",
    "description": "拧开玻璃罐盖后再拧回并关紧。",
    "taskGoal": "1) 罐盖完成一次打开与关闭且最终拧紧；2) 罐体保持直立稳定；3) 桌面无罐盖或内容物残留。",
    "normalized": {
      "taskId": "vn-import-000805",
      "title": "拧紧玻璃罐盖",
      "description": "拧开玻璃罐盖后再拧回并关紧。",
      "material": "玻璃罐盖",
      "sop": ""
    },
    "materialCandidates": [
      "玻璃罐盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000806",
    "sourceSheet": "餐厅",
    "rowNumber": 21,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦拭餐具架",
    "description": "把餐具架表面的水渍擦干。",
    "taskGoal": "1) 餐具架表面无可见水渍；2) 餐具架上餐具放置稳定；3) 餐具架周围台面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000806",
      "title": "擦拭餐具架",
      "description": "把餐具架表面的水渍擦干。",
      "material": "餐具架",
      "sop": ""
    },
    "materialCandidates": [
      "餐具架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000807",
    "sourceSheet": "餐厅",
    "rowNumber": 22,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "晾干餐垫",
    "description": "把餐垫取下并挂起或平铺晾干。",
    "taskGoal": "1) 餐垫位于晾晒位置且不折叠成团；2) 桌面无餐垫残留且桌面可用区域清空；3) 地面无水滴或餐垫拖地。",
    "normalized": {
      "taskId": "vn-import-000807",
      "title": "晾干餐垫",
      "description": "把餐垫取下并挂起或平铺晾干。",
      "material": "晾干餐垫",
      "sop": ""
    },
    "materialCandidates": [
      "晾干餐垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000808",
    "sourceSheet": "餐厅",
    "rowNumber": 23,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "倒入饮用水",
    "description": "把饮用水倒入水壶中并不外溢。",
    "taskGoal": "1) 水壶内液位升高且水壶保持直立；2) 台面无可见水滴残留；3) 水壶周围无多余物体遮挡可用区域。",
    "normalized": {
      "taskId": "vn-import-000808",
      "title": "倒入饮用水",
      "description": "把饮用水倒入水壶中并不外溢。",
      "material": "饮用水",
      "sop": ""
    },
    "materialCandidates": [
      "饮用水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000809",
    "sourceSheet": "餐厅",
    "rowNumber": 24,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦掉餐椅坐垫污渍",
    "description": "把餐椅坐垫上的局部污渍擦掉。",
    "taskGoal": "1) 坐垫污渍区域无可见污渍；2) 坐垫上无清洁布残留；3) 餐椅周围地面无清洁用品散落。",
    "normalized": {
      "taskId": "vn-import-000809",
      "title": "擦掉餐椅坐垫污渍",
      "description": "把餐椅坐垫上的局部污渍擦掉。",
      "material": "餐椅坐垫污渍",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐垫污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000810",
    "sourceSheet": "餐厅",
    "rowNumber": 25,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "套好垃圾袋",
    "description": "把垃圾袋套入垃圾桶并固定在桶口。",
    "taskGoal": "1) 垃圾袋已套入垃圾桶并包覆桶口；2) 垃圾袋边缘固定不下滑；3) 垃圾桶周围地面无包装残留。",
    "normalized": {
      "taskId": "vn-import-000810",
      "title": "套好垃圾袋",
      "description": "把垃圾袋套入垃圾桶并固定在桶口。",
      "material": "套好垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "套好垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000811",
    "sourceSheet": "餐厅",
    "rowNumber": 26,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "套上垃圾袋",
    "description": "把新垃圾袋拆封后套入垃圾桶内。",
    "taskGoal": "1) 新垃圾袋已套入垃圾桶并包覆桶口；2) 垃圾袋边缘不下滑且桶口无遮挡；3) 垃圾桶周围地面无包装残留。",
    "normalized": {
      "taskId": "vn-import-000811",
      "title": "套上垃圾袋",
      "description": "把新垃圾袋拆封后套入垃圾桶内。",
      "material": "套上垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "套上垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000812",
    "sourceSheet": "餐厅",
    "rowNumber": 27,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "拧紧饭盒内盖",
    "description": "把饭盒内盖旋紧并把饭盒合盖到位。",
    "taskGoal": "1）内盖旋紧到位且无松动；2）外盖合上到位；3）台面无饭盒部件散落残留。",
    "normalized": {
      "taskId": "vn-import-000812",
      "title": "拧紧饭盒内盖",
      "description": "把饭盒内盖旋紧并把饭盒合盖到位。",
      "material": "饭盒内盖",
      "sop": ""
    },
    "materialCandidates": [
      "饭盒内盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000813",
    "sourceSheet": "餐厅",
    "rowNumber": 28,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦拭餐椅坐面",
    "description": "把餐椅坐面擦拭干净并清理可见碎屑。",
    "taskGoal": "1）餐椅坐面无可见碎屑或污渍；2）餐桌周边地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000813",
      "title": "擦拭餐椅坐面",
      "description": "把餐椅坐面擦拭干净并清理可见碎屑。",
      "material": "餐椅坐面",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000814",
    "sourceSheet": "餐厅",
    "rowNumber": 29,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "整理地毯边缘",
    "description": "把地毯边缘拉直并对齐到地面边界。",
    "taskGoal": "1）地毯边缘对齐且表面平整无明显褶皱；2）地毯上无阻挡物压住边缘。",
    "normalized": {
      "taskId": "vn-import-000814",
      "title": "整理地毯边缘",
      "description": "把地毯边缘拉直并对齐到地面边界。",
      "material": "地毯边缘",
      "sop": ""
    },
    "materialCandidates": [
      "地毯边缘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000815",
    "sourceSheet": "餐厅",
    "rowNumber": 30,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "叠放餐垫",
    "description": "把餐垫叠放到抽屉内并关上抽屉。",
    "taskGoal": "1) 所有餐垫均叠放在抽屉内且摆放整齐；2) 抽屉完全关闭；3) 餐桌表面无散落餐垫与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000815",
      "title": "叠放餐垫",
      "description": "把餐垫叠放到抽屉内并关上抽屉。",
      "material": "叠放餐垫",
      "sop": ""
    },
    "materialCandidates": [
      "叠放餐垫"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000816",
    "sourceSheet": "餐厅",
    "rowNumber": 31,
    "group": "duplicate",
    "space": "餐厅",
    "taskName": "擦拭餐椅坐垫托盘",
    "description": "把餐椅坐垫托盘擦干净并把坐垫叠放回托盘。",
    "taskGoal": "1) 托盘表面无可见灰尘；2) 坐垫叠放在托盘内且摆放整齐；3) 地面与椅面无散落坐垫且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000816",
      "title": "擦拭餐椅坐垫托盘",
      "description": "把餐椅坐垫托盘擦干净并把坐垫叠放回托盘。",
      "material": "餐椅坐垫托盘",
      "sop": ""
    },
    "materialCandidates": [
      "餐椅坐垫托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000817",
    "sourceSheet": "厨房A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理保鲜膜卷",
    "description": "把保鲜膜卷装入分配盒并盖合。",
    "taskGoal": "1) 保鲜膜卷位于分配盒内且安装到位；2) 分配盒盖处于闭合状态；3) 台面无分配盒部件或包装残留。",
    "normalized": {
      "taskId": "vn-import-000817",
      "title": "整理保鲜膜卷",
      "description": "把保鲜膜卷装入分配盒并盖合。",
      "material": "保鲜膜卷",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜膜卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000818",
    "sourceSheet": "厨房A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理炉灶周边碎屑",
    "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
    "taskGoal": "1) 炉灶周边无可见碎屑；2) 碎屑位于垃圾桶内；3) 灶台操作区域无遮挡且无清洁工具残留。",
    "normalized": {
      "taskId": "vn-import-000818",
      "title": "整理炉灶周边碎屑",
      "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
      "material": "炉灶周边碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶周边碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000819",
    "sourceSheet": "厨房A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "打开厨房水龙头",
    "description": "旋转水龙头把手开启出水。",
    "taskGoal": "1) 水龙头出水正常且把手处于开启位置；2) 水槽周围台面无多余物体遮挡；3) 水槽内无非目标物体残留。",
    "normalized": {
      "taskId": "vn-import-000819",
      "title": "打开厨房水龙头",
      "description": "旋转水龙头把手开启出水。",
      "material": "厨房水龙头",
      "sop": ""
    },
    "materialCandidates": [
      "厨房水龙头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000820",
    "sourceSheet": "厨房A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开启抽油烟机",
    "description": "按下抽油烟机的大开关使其开启。",
    "taskGoal": "1) 抽油烟机处于开启状态且指示为开启；2) 开关处于开启位置；3) 抽油烟机下方区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000820",
      "title": "开启抽油烟机",
      "description": "按下抽油烟机的大开关使其开启。",
      "material": "抽油烟机",
      "sop": ""
    },
    "materialCandidates": [
      "抽油烟机"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000821",
    "sourceSheet": "厨房A",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关闭炉灶旋钮",
    "description": "旋转炉灶的大旋钮到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 炉灶处于关闭状态；3) 炉灶周围操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000821",
      "title": "关闭炉灶旋钮",
      "description": "旋转炉灶的大旋钮到关闭位置。",
      "material": "炉灶旋钮",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶旋钮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000822",
    "sourceSheet": "厨房A",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "贴调味罐标签",
    "description": "把标签背纸剥离后贴到调味罐上。",
    "taskGoal": "1) 标签贴平整贴合且不翘边；2) 背纸被移除且不留在桌面或地面；3) 调味罐外表无多余贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000822",
      "title": "贴调味罐标签",
      "description": "把标签背纸剥离后贴到调味罐上。",
      "material": "贴调味罐标签",
      "sop": ""
    },
    "materialCandidates": [
      "贴调味罐标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000823",
    "sourceSheet": "厨房A",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开启电热水壶",
    "description": "按下电热水壶的大开关使其开启。",
    "taskGoal": "1) 水壶处于开启状态且指示为开启；2) 开关处于开启位置；3) 台面无多余物体遮挡水壶周围可用区域。",
    "normalized": {
      "taskId": "vn-import-000823",
      "title": "开启电热水壶",
      "description": "按下电热水壶的大开关使其开启。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000824",
    "sourceSheet": "厨房A",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "绑带收纳围裙",
    "description": "把围裙系好折整并挂到挂钩上。",
    "taskGoal": "1) 围裙绑带整理不打结且围裙挂在挂钩上; 2) 地面或台面无散落围裙残留",
    "normalized": {
      "taskId": "vn-import-000824",
      "title": "绑带收纳围裙",
      "description": "把围裙系好折整并挂到挂钩上。",
      "material": "绑带围裙",
      "sop": ""
    },
    "materialCandidates": [
      "绑带围裙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000825",
    "sourceSheet": "厨房A",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "归位摆放调味瓶",
    "description": "把调味瓶归位摆放到餐边柜上。",
    "taskGoal": "1) 所有调味瓶位于指定调味区且摆放稳定; 2) 台面无散落调味瓶残留",
    "normalized": {
      "taskId": "vn-import-000825",
      "title": "归位摆放调味瓶",
      "description": "把调味瓶归位摆放到餐边柜上。",
      "material": "归位调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "归位调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000826",
    "sourceSheet": "厨房A",
    "rowNumber": 12,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳锅具",
    "description": "把锅具放回锅架或下柜指定位置。",
    "taskGoal": "1) 所有目标锅具放在锅架或下柜指定区域且摆放稳定; 2) 台面操作区域无锅具残留",
    "normalized": {
      "taskId": "vn-import-000826",
      "title": "收纳锅具",
      "description": "把锅具放回锅架或下柜指定位置。",
      "material": "锅具",
      "sop": ""
    },
    "materialCandidates": [
      "锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000827",
    "sourceSheet": "厨房A",
    "rowNumber": 13,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "旋开果酱瓶盖",
    "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
    "taskGoal": "1) 果酱瓶盖重新旋紧且瓶身放回收纳位; 2) 台面上无散落瓶盖或黏附残留",
    "normalized": {
      "taskId": "vn-import-000827",
      "title": "旋开果酱瓶盖",
      "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
      "material": "果酱瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "果酱瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000828",
    "sourceSheet": "厨房A",
    "rowNumber": 14,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳摆放餐具",
    "description": "把散放的餐具收纳放入餐具筒。",
    "taskGoal": "1) 所有目标餐具位于餐具筒内且按同一方向插放; 2) 台面上无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000828",
      "title": "收纳摆放餐具",
      "description": "把散放的餐具收纳放入餐具筒。",
      "material": "餐具",
      "sop": ""
    },
    "materialCandidates": [
      "餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000829",
    "sourceSheet": "厨房A",
    "rowNumber": 15,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳干净餐具",
    "description": "把干净的餐具收纳放入橱柜。",
    "taskGoal": "1) 所有目标餐具位于橱柜指定层架上且摆放稳定; 2) 台面与沥水区无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000829",
      "title": "收纳干净餐具",
      "description": "把干净的餐具收纳放入橱柜。",
      "material": "干净餐具",
      "sop": ""
    },
    "materialCandidates": [
      "干净餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000830",
    "sourceSheet": "厨房A",
    "rowNumber": 16,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开合餐厅窗户",
    "description": "把餐厅窗户打开后再关到完全闭合。",
    "taskGoal": "1) 窗户完成一次打开与关闭且最终完全闭合；2) 窗锁处于闭合位置；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000830",
      "title": "开合餐厅窗户",
      "description": "把餐厅窗户打开后再关到完全闭合。",
      "material": "开合餐厅窗户",
      "sop": ""
    },
    "materialCandidates": [
      "开合餐厅窗户"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000831",
    "sourceSheet": "厨房A",
    "rowNumber": 17,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "撒盐",
    "description": "把盐捻取后撒入锅中并不洒落到台面。",
    "taskGoal": "1) 盐被加入锅内；2) 台面无可见盐粒散落；3) 盐罐或盐碗保持直立稳定。",
    "normalized": {
      "taskId": "vn-import-000831",
      "title": "撒盐",
      "description": "把盐捻取后撒入锅中并不洒落到台面。",
      "material": "撒盐",
      "sop": ""
    },
    "materialCandidates": [
      "撒盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000832",
    "sourceSheet": "厨房A",
    "rowNumber": 18,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧调味瓶",
    "description": "旋开调味瓶盖并加入调味料后再拧紧。",
    "taskGoal": "1) 调味料被加入瓶内且无明显外溢；2) 瓶盖最终拧紧；3) 台面无调味料残留。",
    "normalized": {
      "taskId": "vn-import-000832",
      "title": "拧紧调味瓶",
      "description": "旋开调味瓶盖并加入调味料后再拧紧。",
      "material": "调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000833",
    "sourceSheet": "厨房A",
    "rowNumber": 19,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "倒入调味料",
    "description": "把调味小袋拆封后倒入调味罐中。",
    "taskGoal": "1) 调味内容物已倒入调味罐且无明显外溢；2) 空包装不留在桌面或地面；3) 桌面无调味粉末残留。",
    "normalized": {
      "taskId": "vn-import-000833",
      "title": "倒入调味料",
      "description": "把调味小袋拆封后倒入调味罐中。",
      "material": "调味料",
      "sop": ""
    },
    "materialCandidates": [
      "调味料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000834",
    "sourceSheet": "厨房A",
    "rowNumber": 20,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜的柜门推到完全闭合。",
    "taskGoal": "1) 柜门完全闭合且缝隙一致；2) 柜门把手处无遮挡；3) 柜前通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000834",
      "title": "关上餐边柜门",
      "description": "把餐边柜的柜门推到完全闭合。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000835",
    "sourceSheet": "厨房A",
    "rowNumber": 21,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "装入烘焙纸卷",
    "description": "把烘焙纸拆封并装入烘焙纸盒。",
    "taskGoal": "1）烘焙纸卷装入到位且可顺畅抽取；2）外包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000835",
      "title": "装入烘焙纸卷",
      "description": "把烘焙纸拆封并装入烘焙纸盒。",
      "material": "装入烘焙纸卷",
      "sop": ""
    },
    "materialCandidates": [
      "装入烘焙纸卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000836",
    "sourceSheet": "厨房A",
    "rowNumber": 22,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧玻璃罐密封盖",
    "description": "把玻璃罐盖旋紧并放回储物区。",
    "taskGoal": "1）盖子旋紧到位且无松动；2）玻璃罐位于指定储物区且直立稳定；3）台面无玻璃罐残留。",
    "normalized": {
      "taskId": "vn-import-000836",
      "title": "拧紧玻璃罐密封盖",
      "description": "把玻璃罐盖旋紧并放回储物区。",
      "material": "玻璃罐密封盖",
      "sop": ""
    },
    "materialCandidates": [
      "玻璃罐密封盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000837",
    "sourceSheet": "厨房A",
    "rowNumber": 23,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "放回刀座",
    "description": "把刀座摆放归位到台面指定位置。",
    "taskGoal": "1）刀座位于指定位置且直立稳定；2）刀座周边台面无多余杂物。",
    "normalized": {
      "taskId": "vn-import-000837",
      "title": "放回刀座",
      "description": "把刀座摆放归位到台面指定位置。",
      "material": "刀座",
      "sop": ""
    },
    "materialCandidates": [
      "刀座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000838",
    "sourceSheet": "厨房A",
    "rowNumber": 24,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "放回电热水壶底座",
    "description": "把电热水壶底座归位摆放到台面角落。",
    "taskGoal": "1）底座位于指定区域且放置稳定；2）台面无底座以外的散落物占用区域。",
    "normalized": {
      "taskId": "vn-import-000838",
      "title": "放回电热水壶底座",
      "description": "把电热水壶底座归位摆放到台面角落。",
      "material": "电热水壶底座",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶底座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000839",
    "sourceSheet": "厨房A",
    "rowNumber": 25,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜门关闭并复位到完全闭合状态。",
    "taskGoal": "1）柜门完全闭合且门缝不可见；2）柜门前区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000839",
      "title": "关上餐边柜门",
      "description": "把餐边柜门关闭并复位到完全闭合状态。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000840",
    "sourceSheet": "厨房A",
    "rowNumber": 26,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "装上打蛋器头",
    "description": "把打蛋器头装到手柄上并卡扣到位。",
    "taskGoal": "1）打蛋器头与手柄连接到位且不松动；2）打蛋器放回指定收纳位置；3）台面无散落部件。",
    "normalized": {
      "taskId": "vn-import-000840",
      "title": "装上打蛋器头",
      "description": "把打蛋器头装到手柄上并卡扣到位。",
      "material": "打蛋器头",
      "sop": ""
    },
    "materialCandidates": [
      "打蛋器头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000841",
    "sourceSheet": "厨房A",
    "rowNumber": 27,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "挂好围裙系带",
    "description": "把围裙系带整理并挂放到指定挂钩上。",
    "taskGoal": "1）围裙系带整理不缠绕且围裙挂在指定挂钩；2）台面无围裙残留。",
    "normalized": {
      "taskId": "vn-import-000841",
      "title": "挂好围裙系带",
      "description": "把围裙系带整理并挂放到指定挂钩上。",
      "material": "挂好围裙系带",
      "sop": ""
    },
    "materialCandidates": [
      "挂好围裙系带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000842",
    "sourceSheet": "厨房A",
    "rowNumber": 28,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧调味瓶盖",
    "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
    "taskGoal": "1）所有调味瓶盖旋紧到位且无松动；2）调味瓶位于指定收纳区且直立稳定；3）台面无调味瓶残留。",
    "normalized": {
      "taskId": "vn-import-000842",
      "title": "拧紧调味瓶盖",
      "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
      "material": "调味瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000843",
    "sourceSheet": "厨房A",
    "rowNumber": 29,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "摆好调料瓶",
    "description": "把调料瓶对齐摆放到调料托盘里。",
    "taskGoal": "1）调料瓶位于托盘内且对齐摆放不倾倒；2）台面无调料瓶残留。",
    "normalized": {
      "taskId": "vn-import-000843",
      "title": "摆好调料瓶",
      "description": "把调料瓶对齐摆放到调料托盘里。",
      "material": "摆好调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "摆好调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000844",
    "sourceSheet": "厨房A",
    "rowNumber": 30,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理清洁刷",
    "description": "把清洁刷收纳放回清洁用品收纳筒。",
    "taskGoal": "1）清洁刷位于收纳筒内且摆放稳定；2）水槽周边台面无清洁刷残留。",
    "normalized": {
      "taskId": "vn-import-000844",
      "title": "整理清洁刷",
      "description": "把清洁刷收纳放回清洁用品收纳筒。",
      "material": "清洁刷",
      "sop": ""
    },
    "materialCandidates": [
      "清洁刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000845",
    "sourceSheet": "厨房A",
    "rowNumber": 31,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理平底锅",
    "description": "把平底锅归位放到指定收纳位置。",
    "taskGoal": "1）平底锅位于指定收纳位置且放置稳定；2）台面无平底锅残留占用区域。",
    "normalized": {
      "taskId": "vn-import-000845",
      "title": "整理平底锅",
      "description": "把平底锅归位放到指定收纳位置。",
      "material": "平底锅",
      "sop": ""
    },
    "materialCandidates": [
      "平底锅"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000846",
    "sourceSheet": "厨房A",
    "rowNumber": 32,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "摆好锅盖",
    "description": "把锅盖对齐摆放到锅盖架上。",
    "taskGoal": "1）所有锅盖位于锅盖架指定位置且对齐摆放；2）台面无锅盖残留。",
    "normalized": {
      "taskId": "vn-import-000846",
      "title": "摆好锅盖",
      "description": "把锅盖对齐摆放到锅盖架上。",
      "material": "摆好锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "摆好锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000847",
    "sourceSheet": "厨房A",
    "rowNumber": 33,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "擦拭灶台台面",
    "description": "把灶台台面擦拭干净并清理可见油渍。",
    "taskGoal": "1）灶台台面无可见油渍或碎屑；2）灶台周边仅保留指定摆放物且其余杂物已移除。",
    "normalized": {
      "taskId": "vn-import-000847",
      "title": "擦拭灶台台面",
      "description": "把灶台台面擦拭干净并清理可见油渍。",
      "material": "灶台台面",
      "sop": ""
    },
    "materialCandidates": [
      "灶台台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000848",
    "sourceSheet": "厨房A",
    "rowNumber": 34,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理调味罐",
    "description": "把调味罐摆放归位到调味托盘里。",
    "taskGoal": "1）所有调味罐位于托盘内部且摆放稳定；2）台面无调味罐残留。",
    "normalized": {
      "taskId": "vn-import-000848",
      "title": "整理调味罐",
      "description": "把调味罐摆放归位到调味托盘里。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000849",
    "sourceSheet": "厨房A",
    "rowNumber": 35,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放硅胶铲",
    "description": "把硅胶铲放到灶台托架上并对齐摆放。",
    "taskGoal": "1) 硅胶铲位于托架上且摆放对齐；2) 托架位于灶台旁固定位置且摆放平整；3) 灶台周边台面无散落厨具与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000849",
      "title": "对齐摆放硅胶铲",
      "description": "把硅胶铲放到灶台托架上并对齐摆放。",
      "material": "硅胶铲",
      "sop": ""
    },
    "materialCandidates": [
      "硅胶铲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000850",
    "sourceSheet": "厨房A",
    "rowNumber": 36,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放油醋瓶",
    "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
    "taskGoal": "1) 所有油醋瓶均位于托盘内且直立放置；2) 托盘位于台面角落预留位置且对齐摆放；3) 台面无散落油醋瓶与相关杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000850",
      "title": "对齐摆放油醋瓶",
      "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
      "material": "油醋瓶",
      "sop": ""
    },
    "materialCandidates": [
      "油醋瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000851",
    "sourceSheet": "厨房A",
    "rowNumber": 37,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳电热水壶",
    "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
    "taskGoal": "1) 电热水壶位于底座上且摆放对齐；2) 电源线位于线缆收纳槽内且不横跨台面；3) 台面无散落线缆与杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000851",
      "title": "收纳电热水壶",
      "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000852",
    "sourceSheet": "厨房A",
    "rowNumber": 38,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "补充冷水壶",
    "description": "把水倒入冷水壶并把壶盖合上。",
    "taskGoal": "1) 冷水壶内有新增的水且未溢出；2) 冷水壶壶盖完全闭合；3) 装水水壶位于指定放置区且摆放稳定；4) 台面无散落杯具与杂物且无散落物并且周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000852",
      "title": "补充冷水壶",
      "description": "把水倒入冷水壶并把壶盖合上。",
      "material": "补充冷水壶",
      "sop": ""
    },
    "materialCandidates": [
      "补充冷水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000853",
    "sourceSheet": "厨房A",
    "rowNumber": 39,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "叠放锅具",
    "description": "把锅具堆叠放入橱柜并关上柜门。",
    "taskGoal": "1) 所有锅具均在橱柜内堆叠整齐且不外露；2) 橱柜门完全关闭；3) 台面无散落锅具且无散落物；4) 橱柜内无与锅具无关的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000853",
      "title": "叠放锅具",
      "description": "把锅具堆叠放入橱柜并关上柜门。",
      "material": "叠放锅具",
      "sop": ""
    },
    "materialCandidates": [
      "叠放锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000854",
    "sourceSheet": "厨房A",
    "rowNumber": 40,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放调料瓶",
    "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
    "taskGoal": "1) 所有调料瓶均位于托盘内且摆放整齐；2) 托盘位于指定位置且对齐摆放；3) 台面无散落调料瓶且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000854",
      "title": "对齐摆放调料瓶",
      "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
      "material": "调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000855",
    "sourceSheet": "厨房A",
    "rowNumber": 41,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放杯子",
    "description": "把杯子倒扣放到沥水架上并对齐摆放。",
    "taskGoal": "1) 所有杯子均倒扣位于沥水架杯位且摆放对齐；2) 台面无散落杯子与清洁工具且无散落物；3) 沥水架上不包含除杯子以外的无关物体；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000855",
      "title": "对齐摆放杯子",
      "description": "把杯子倒扣放到沥水架上并对齐摆放。",
      "material": "杯子",
      "sop": ""
    },
    "materialCandidates": [
      "杯子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000856",
    "sourceSheet": "厨房A",
    "rowNumber": 42,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理盘子",
    "description": "把盘子堆叠整齐放在指定台面区域。",
    "taskGoal": "1) 盘子在预留区域内堆叠整齐且不倾斜；2) 台面无散落盘子与零散餐具且无散落物；3) 预留区域外无盘子残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000856",
      "title": "整理盘子",
      "description": "把盘子堆叠整齐放在指定台面区域。",
      "material": "盘子",
      "sop": ""
    },
    "materialCandidates": [
      "盘子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000857",
    "sourceSheet": "厨房A",
    "rowNumber": 43,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "更换垃圾袋",
    "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
    "taskGoal": "1) 垃圾桶内已更换为新的垃圾袋且袋口包覆桶沿；2) 旧垃圾袋不在垃圾桶内且不留在可使用区域；3) 垃圾桶盖完全关闭；4) 周边地面与台面无散落物。",
    "normalized": {
      "taskId": "vn-import-000857",
      "title": "更换垃圾袋",
      "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
      "material": "垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000858",
    "sourceSheet": "厨房A",
    "rowNumber": 44,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "叠放食品密封盒",
    "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
    "taskGoal": "1) 所有食品密封盒与对应盒盖均叠放在橱柜内且不外露；2) 橱柜门完全关闭；3) 台面无散落密封盒或盒盖且无散落物；4) 橱柜内不包含除密封盒以外的其他无关物体。",
    "normalized": {
      "taskId": "vn-import-000858",
      "title": "叠放食品密封盒",
      "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
      "material": "叠放食品密封盒",
      "sop": ""
    },
    "materialCandidates": [
      "叠放食品密封盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000859",
    "sourceSheet": "厨房A",
    "rowNumber": 45,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放调味罐",
    "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
    "taskGoal": "1) 所有调味罐均位于调味收纳架上且摆放对齐；2) 台面无散落调味罐或相关物体且无散落物；3) 调味收纳架上不包含除调味罐以外的其他物体；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000859",
      "title": "对齐摆放调味罐",
      "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000860",
    "sourceSheet": "厨房A",
    "rowNumber": 46,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "插放切菜板",
    "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
    "taskGoal": "1) 所有切菜板均插入切菜板架的槽位且竖直分隔；2) 切菜板架位于台面预留收纳区域且摆放对齐；3) 台面无散落切菜板及相关物体且无多余物体残留并无散落物；4) 周边柜门抽屉及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000860",
      "title": "插放切菜板",
      "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
      "material": "插放切菜板",
      "sop": ""
    },
    "materialCandidates": [
      "插放切菜板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000861",
    "sourceSheet": "厨房A",
    "rowNumber": 47,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "立放锅盖",
    "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
    "taskGoal": "1) 所有锅盖竖直放入锅盖收纳架内且稳定不倒；2) 橱柜门完全关闭；3) 台面无散落锅盖且无多余物体残留并无散落物；4) 其他可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000861",
      "title": "立放锅盖",
      "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
      "material": "立放锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "立放锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000862",
    "sourceSheet": "厨房A",
    "rowNumber": 48,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳烹饪工具",
    "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
    "taskGoal": "1) 所有烹饪工具均放入抽屉收纳格内且不伸出抽屉外；2) 抽屉完全关闭；3) 台面无散落烹饪工具且无多余物体残留并无散落物；4) 周边柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000862",
      "title": "收纳烹饪工具",
      "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
      "material": "烹饪工具",
      "sop": ""
    },
    "materialCandidates": [
      "烹饪工具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000863",
    "sourceSheet": "客厅A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理保鲜膜卷",
    "description": "把保鲜膜卷装入分配盒并盖合。",
    "taskGoal": "1) 保鲜膜卷位于分配盒内且安装到位；2) 分配盒盖处于闭合状态；3) 台面无分配盒部件或包装残留。",
    "normalized": {
      "taskId": "vn-import-000863",
      "title": "整理保鲜膜卷",
      "description": "把保鲜膜卷装入分配盒并盖合。",
      "material": "保鲜膜卷",
      "sop": ""
    },
    "materialCandidates": [
      "保鲜膜卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000864",
    "sourceSheet": "客厅A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理炉灶周边碎屑",
    "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
    "taskGoal": "1) 炉灶周边无可见碎屑；2) 碎屑位于垃圾桶内；3) 灶台操作区域无遮挡且无清洁工具残留。",
    "normalized": {
      "taskId": "vn-import-000864",
      "title": "整理炉灶周边碎屑",
      "description": "把炉灶周边的碎屑扫起并倒入垃圾桶。",
      "material": "炉灶周边碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶周边碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000865",
    "sourceSheet": "客厅A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "打开厨房水龙头",
    "description": "旋转水龙头把手开启出水。",
    "taskGoal": "1) 水龙头出水正常且把手处于开启位置；2) 水槽周围台面无多余物体遮挡；3) 水槽内无非目标物体残留。",
    "normalized": {
      "taskId": "vn-import-000865",
      "title": "打开厨房水龙头",
      "description": "旋转水龙头把手开启出水。",
      "material": "厨房水龙头",
      "sop": ""
    },
    "materialCandidates": [
      "厨房水龙头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000866",
    "sourceSheet": "客厅A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开启抽油烟机",
    "description": "按下抽油烟机的大开关使其开启。",
    "taskGoal": "1) 抽油烟机处于开启状态且指示为开启；2) 开关处于开启位置；3) 抽油烟机下方区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000866",
      "title": "开启抽油烟机",
      "description": "按下抽油烟机的大开关使其开启。",
      "material": "抽油烟机",
      "sop": ""
    },
    "materialCandidates": [
      "抽油烟机"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000867",
    "sourceSheet": "客厅A",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关闭炉灶旋钮",
    "description": "旋转炉灶的大旋钮到关闭位置。",
    "taskGoal": "1) 旋钮指向关闭标记；2) 炉灶处于关闭状态；3) 炉灶周围操作区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000867",
      "title": "关闭炉灶旋钮",
      "description": "旋转炉灶的大旋钮到关闭位置。",
      "material": "炉灶旋钮",
      "sop": ""
    },
    "materialCandidates": [
      "炉灶旋钮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000868",
    "sourceSheet": "客厅A",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "贴调味罐标签",
    "description": "把标签背纸剥离后贴到调味罐上。",
    "taskGoal": "1) 标签贴平整贴合且不翘边；2) 背纸被移除且不留在桌面或地面；3) 调味罐外表无多余贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000868",
      "title": "贴调味罐标签",
      "description": "把标签背纸剥离后贴到调味罐上。",
      "material": "贴调味罐标签",
      "sop": ""
    },
    "materialCandidates": [
      "贴调味罐标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000869",
    "sourceSheet": "客厅A",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开启电热水壶",
    "description": "按下电热水壶的大开关使其开启。",
    "taskGoal": "1) 水壶处于开启状态且指示为开启；2) 开关处于开启位置；3) 台面无多余物体遮挡水壶周围可用区域。",
    "normalized": {
      "taskId": "vn-import-000869",
      "title": "开启电热水壶",
      "description": "按下电热水壶的大开关使其开启。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000870",
    "sourceSheet": "客厅A",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "绑带收纳围裙",
    "description": "把围裙系好折整并挂到挂钩上。",
    "taskGoal": "1) 围裙绑带整理不打结且围裙挂在挂钩上; 2) 地面或台面无散落围裙残留",
    "normalized": {
      "taskId": "vn-import-000870",
      "title": "绑带收纳围裙",
      "description": "把围裙系好折整并挂到挂钩上。",
      "material": "绑带围裙",
      "sop": ""
    },
    "materialCandidates": [
      "绑带围裙"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000871",
    "sourceSheet": "客厅A",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "归位摆放调味瓶",
    "description": "把调味瓶归位摆放到餐边柜上。",
    "taskGoal": "1) 所有调味瓶位于指定调味区且摆放稳定; 2) 台面无散落调味瓶残留",
    "normalized": {
      "taskId": "vn-import-000871",
      "title": "归位摆放调味瓶",
      "description": "把调味瓶归位摆放到餐边柜上。",
      "material": "归位调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "归位调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000872",
    "sourceSheet": "客厅A",
    "rowNumber": 12,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳锅具",
    "description": "把锅具放回锅架或下柜指定位置。",
    "taskGoal": "1) 所有目标锅具放在锅架或下柜指定区域且摆放稳定; 2) 台面操作区域无锅具残留",
    "normalized": {
      "taskId": "vn-import-000872",
      "title": "收纳锅具",
      "description": "把锅具放回锅架或下柜指定位置。",
      "material": "锅具",
      "sop": ""
    },
    "materialCandidates": [
      "锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000873",
    "sourceSheet": "客厅A",
    "rowNumber": 13,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "旋开果酱瓶盖",
    "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
    "taskGoal": "1) 果酱瓶盖重新旋紧且瓶身放回收纳位; 2) 台面上无散落瓶盖或黏附残留",
    "normalized": {
      "taskId": "vn-import-000873",
      "title": "旋开果酱瓶盖",
      "description": "把果酱瓶盖旋开取用后再旋紧并放回台面收纳位。",
      "material": "果酱瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "果酱瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000874",
    "sourceSheet": "客厅A",
    "rowNumber": 14,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳摆放餐具",
    "description": "把散放的餐具收纳放入餐具筒。",
    "taskGoal": "1) 所有目标餐具位于餐具筒内且按同一方向插放; 2) 台面上无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000874",
      "title": "收纳摆放餐具",
      "description": "把散放的餐具收纳放入餐具筒。",
      "material": "餐具",
      "sop": ""
    },
    "materialCandidates": [
      "餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000875",
    "sourceSheet": "客厅A",
    "rowNumber": 15,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳干净餐具",
    "description": "把干净的餐具收纳放入橱柜。",
    "taskGoal": "1) 所有目标餐具位于橱柜指定层架上且摆放稳定; 2) 台面与沥水区无散落餐具残留",
    "normalized": {
      "taskId": "vn-import-000875",
      "title": "收纳干净餐具",
      "description": "把干净的餐具收纳放入橱柜。",
      "material": "干净餐具",
      "sop": ""
    },
    "materialCandidates": [
      "干净餐具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000876",
    "sourceSheet": "客厅A",
    "rowNumber": 16,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "开合餐厅窗户",
    "description": "把餐厅窗户打开后再关到完全闭合。",
    "taskGoal": "1) 窗户完成一次打开与关闭且最终完全闭合；2) 窗锁处于闭合位置；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000876",
      "title": "开合餐厅窗户",
      "description": "把餐厅窗户打开后再关到完全闭合。",
      "material": "开合餐厅窗户",
      "sop": ""
    },
    "materialCandidates": [
      "开合餐厅窗户"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000877",
    "sourceSheet": "客厅A",
    "rowNumber": 17,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "撒盐",
    "description": "把盐捻取后撒入锅中并不洒落到台面。",
    "taskGoal": "1) 盐被加入锅内；2) 台面无可见盐粒散落；3) 盐罐或盐碗保持直立稳定。",
    "normalized": {
      "taskId": "vn-import-000877",
      "title": "撒盐",
      "description": "把盐捻取后撒入锅中并不洒落到台面。",
      "material": "撒盐",
      "sop": ""
    },
    "materialCandidates": [
      "撒盐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000878",
    "sourceSheet": "客厅A",
    "rowNumber": 18,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧调味瓶",
    "description": "旋开调味瓶盖并加入调味料后再拧紧。",
    "taskGoal": "1) 调味料被加入瓶内且无明显外溢；2) 瓶盖最终拧紧；3) 台面无调味料残留。",
    "normalized": {
      "taskId": "vn-import-000878",
      "title": "拧紧调味瓶",
      "description": "旋开调味瓶盖并加入调味料后再拧紧。",
      "material": "调味瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000879",
    "sourceSheet": "客厅A",
    "rowNumber": 19,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "倒入调味料",
    "description": "把调味小袋拆封后倒入调味罐中。",
    "taskGoal": "1) 调味内容物已倒入调味罐且无明显外溢；2) 空包装不留在桌面或地面；3) 桌面无调味粉末残留。",
    "normalized": {
      "taskId": "vn-import-000879",
      "title": "倒入调味料",
      "description": "把调味小袋拆封后倒入调味罐中。",
      "material": "调味料",
      "sop": ""
    },
    "materialCandidates": [
      "调味料"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000880",
    "sourceSheet": "客厅A",
    "rowNumber": 20,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜的柜门推到完全闭合。",
    "taskGoal": "1) 柜门完全闭合且缝隙一致；2) 柜门把手处无遮挡；3) 柜前通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000880",
      "title": "关上餐边柜门",
      "description": "把餐边柜的柜门推到完全闭合。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000881",
    "sourceSheet": "客厅A",
    "rowNumber": 21,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "装入烘焙纸卷",
    "description": "把烘焙纸拆封并装入烘焙纸盒。",
    "taskGoal": "1）烘焙纸卷装入到位且可顺畅抽取；2）外包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000881",
      "title": "装入烘焙纸卷",
      "description": "把烘焙纸拆封并装入烘焙纸盒。",
      "material": "装入烘焙纸卷",
      "sop": ""
    },
    "materialCandidates": [
      "装入烘焙纸卷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000882",
    "sourceSheet": "客厅A",
    "rowNumber": 22,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧玻璃罐密封盖",
    "description": "把玻璃罐盖旋紧并放回储物区。",
    "taskGoal": "1）盖子旋紧到位且无松动；2）玻璃罐位于指定储物区且直立稳定；3）台面无玻璃罐残留。",
    "normalized": {
      "taskId": "vn-import-000882",
      "title": "拧紧玻璃罐密封盖",
      "description": "把玻璃罐盖旋紧并放回储物区。",
      "material": "玻璃罐密封盖",
      "sop": ""
    },
    "materialCandidates": [
      "玻璃罐密封盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000883",
    "sourceSheet": "客厅A",
    "rowNumber": 23,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "放回刀座",
    "description": "把刀座摆放归位到台面指定位置。",
    "taskGoal": "1）刀座位于指定位置且直立稳定；2）刀座周边台面无多余杂物。",
    "normalized": {
      "taskId": "vn-import-000883",
      "title": "放回刀座",
      "description": "把刀座摆放归位到台面指定位置。",
      "material": "刀座",
      "sop": ""
    },
    "materialCandidates": [
      "刀座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000884",
    "sourceSheet": "客厅A",
    "rowNumber": 24,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "放回电热水壶底座",
    "description": "把电热水壶底座归位摆放到台面角落。",
    "taskGoal": "1）底座位于指定区域且放置稳定；2）台面无底座以外的散落物占用区域。",
    "normalized": {
      "taskId": "vn-import-000884",
      "title": "放回电热水壶底座",
      "description": "把电热水壶底座归位摆放到台面角落。",
      "material": "电热水壶底座",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶底座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000885",
    "sourceSheet": "客厅A",
    "rowNumber": 25,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "关上餐边柜门",
    "description": "把餐边柜门关闭并复位到完全闭合状态。",
    "taskGoal": "1）柜门完全闭合且门缝不可见；2）柜门前区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000885",
      "title": "关上餐边柜门",
      "description": "把餐边柜门关闭并复位到完全闭合状态。",
      "material": "餐边柜门",
      "sop": ""
    },
    "materialCandidates": [
      "餐边柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000886",
    "sourceSheet": "客厅A",
    "rowNumber": 26,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "装上打蛋器头",
    "description": "把打蛋器头装到手柄上并卡扣到位。",
    "taskGoal": "1）打蛋器头与手柄连接到位且不松动；2）打蛋器放回指定收纳位置；3）台面无散落部件。",
    "normalized": {
      "taskId": "vn-import-000886",
      "title": "装上打蛋器头",
      "description": "把打蛋器头装到手柄上并卡扣到位。",
      "material": "打蛋器头",
      "sop": ""
    },
    "materialCandidates": [
      "打蛋器头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000887",
    "sourceSheet": "客厅A",
    "rowNumber": 27,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "挂好围裙系带",
    "description": "把围裙系带整理并挂放到指定挂钩上。",
    "taskGoal": "1）围裙系带整理不缠绕且围裙挂在指定挂钩；2）台面无围裙残留。",
    "normalized": {
      "taskId": "vn-import-000887",
      "title": "挂好围裙系带",
      "description": "把围裙系带整理并挂放到指定挂钩上。",
      "material": "挂好围裙系带",
      "sop": ""
    },
    "materialCandidates": [
      "挂好围裙系带"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000888",
    "sourceSheet": "客厅A",
    "rowNumber": 28,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "拧紧调味瓶盖",
    "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
    "taskGoal": "1）所有调味瓶盖旋紧到位且无松动；2）调味瓶位于指定收纳区且直立稳定；3）台面无调味瓶残留。",
    "normalized": {
      "taskId": "vn-import-000888",
      "title": "拧紧调味瓶盖",
      "description": "把调味瓶盖旋紧并把调味瓶放回收纳区。",
      "material": "调味瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "调味瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000889",
    "sourceSheet": "客厅A",
    "rowNumber": 29,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "摆好调料瓶",
    "description": "把调料瓶对齐摆放到调料托盘里。",
    "taskGoal": "1）调料瓶位于托盘内且对齐摆放不倾倒；2）台面无调料瓶残留。",
    "normalized": {
      "taskId": "vn-import-000889",
      "title": "摆好调料瓶",
      "description": "把调料瓶对齐摆放到调料托盘里。",
      "material": "摆好调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "摆好调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000890",
    "sourceSheet": "客厅A",
    "rowNumber": 30,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理清洁刷",
    "description": "把清洁刷收纳放回清洁用品收纳筒。",
    "taskGoal": "1）清洁刷位于收纳筒内且摆放稳定；2）水槽周边台面无清洁刷残留。",
    "normalized": {
      "taskId": "vn-import-000890",
      "title": "整理清洁刷",
      "description": "把清洁刷收纳放回清洁用品收纳筒。",
      "material": "清洁刷",
      "sop": ""
    },
    "materialCandidates": [
      "清洁刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000891",
    "sourceSheet": "客厅A",
    "rowNumber": 31,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理平底锅",
    "description": "把平底锅归位放到指定收纳位置。",
    "taskGoal": "1）平底锅位于指定收纳位置且放置稳定；2）台面无平底锅残留占用区域。",
    "normalized": {
      "taskId": "vn-import-000891",
      "title": "整理平底锅",
      "description": "把平底锅归位放到指定收纳位置。",
      "material": "平底锅",
      "sop": ""
    },
    "materialCandidates": [
      "平底锅"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000892",
    "sourceSheet": "客厅A",
    "rowNumber": 32,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "摆好锅盖",
    "description": "把锅盖对齐摆放到锅盖架上。",
    "taskGoal": "1）所有锅盖位于锅盖架指定位置且对齐摆放；2）台面无锅盖残留。",
    "normalized": {
      "taskId": "vn-import-000892",
      "title": "摆好锅盖",
      "description": "把锅盖对齐摆放到锅盖架上。",
      "material": "摆好锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "摆好锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000893",
    "sourceSheet": "客厅A",
    "rowNumber": 33,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "擦拭灶台台面",
    "description": "把灶台台面擦拭干净并清理可见油渍。",
    "taskGoal": "1）灶台台面无可见油渍或碎屑；2）灶台周边仅保留指定摆放物且其余杂物已移除。",
    "normalized": {
      "taskId": "vn-import-000893",
      "title": "擦拭灶台台面",
      "description": "把灶台台面擦拭干净并清理可见油渍。",
      "material": "灶台台面",
      "sop": ""
    },
    "materialCandidates": [
      "灶台台面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000894",
    "sourceSheet": "客厅A",
    "rowNumber": 34,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理调味罐",
    "description": "把调味罐摆放归位到调味托盘里。",
    "taskGoal": "1）所有调味罐位于托盘内部且摆放稳定；2）台面无调味罐残留。",
    "normalized": {
      "taskId": "vn-import-000894",
      "title": "整理调味罐",
      "description": "把调味罐摆放归位到调味托盘里。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000895",
    "sourceSheet": "客厅A",
    "rowNumber": 35,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放硅胶铲",
    "description": "把硅胶铲放到灶台托架上并对齐摆放。",
    "taskGoal": "1) 硅胶铲位于托架上且摆放对齐；2) 托架位于灶台旁固定位置且摆放平整；3) 灶台周边台面无散落厨具与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000895",
      "title": "对齐摆放硅胶铲",
      "description": "把硅胶铲放到灶台托架上并对齐摆放。",
      "material": "硅胶铲",
      "sop": ""
    },
    "materialCandidates": [
      "硅胶铲"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000896",
    "sourceSheet": "客厅A",
    "rowNumber": 36,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放油醋瓶",
    "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
    "taskGoal": "1) 所有油醋瓶均位于托盘内且直立放置；2) 托盘位于台面角落预留位置且对齐摆放；3) 台面无散落油醋瓶与相关杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000896",
      "title": "对齐摆放油醋瓶",
      "description": "把油醋瓶放回托盘并把托盘对齐放到台面角落。",
      "material": "油醋瓶",
      "sop": ""
    },
    "materialCandidates": [
      "油醋瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000897",
    "sourceSheet": "客厅A",
    "rowNumber": 37,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳电热水壶",
    "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
    "taskGoal": "1) 电热水壶位于底座上且摆放对齐；2) 电源线位于线缆收纳槽内且不横跨台面；3) 台面无散落线缆与杂物且无散落物；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000897",
      "title": "收纳电热水壶",
      "description": "把电热水壶放回底座并把电源线收进线缆收纳槽。",
      "material": "电热水壶",
      "sop": ""
    },
    "materialCandidates": [
      "电热水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000898",
    "sourceSheet": "客厅A",
    "rowNumber": 38,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "补充冷水壶",
    "description": "把水倒入冷水壶并把壶盖合上。",
    "taskGoal": "1) 冷水壶内有新增的水且未溢出；2) 冷水壶壶盖完全闭合；3) 装水水壶位于指定放置区且摆放稳定；4) 台面无散落杯具与杂物且无散落物并且周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000898",
      "title": "补充冷水壶",
      "description": "把水倒入冷水壶并把壶盖合上。",
      "material": "补充冷水壶",
      "sop": ""
    },
    "materialCandidates": [
      "补充冷水壶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000899",
    "sourceSheet": "客厅A",
    "rowNumber": 39,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "叠放锅具",
    "description": "把锅具堆叠放入橱柜并关上柜门。",
    "taskGoal": "1) 所有锅具均在橱柜内堆叠整齐且不外露；2) 橱柜门完全关闭；3) 台面无散落锅具且无散落物；4) 橱柜内无与锅具无关的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000899",
      "title": "叠放锅具",
      "description": "把锅具堆叠放入橱柜并关上柜门。",
      "material": "叠放锅具",
      "sop": ""
    },
    "materialCandidates": [
      "叠放锅具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000900",
    "sourceSheet": "客厅A",
    "rowNumber": 40,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放调料瓶",
    "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
    "taskGoal": "1) 所有调料瓶均位于托盘内且摆放整齐；2) 托盘位于指定位置且对齐摆放；3) 台面无散落调料瓶且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000900",
      "title": "对齐摆放调料瓶",
      "description": "把调料瓶放回托盘并把托盘对齐放到指定位置。",
      "material": "调料瓶",
      "sop": ""
    },
    "materialCandidates": [
      "调料瓶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000901",
    "sourceSheet": "客厅A",
    "rowNumber": 41,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放杯子",
    "description": "把杯子倒扣放到沥水架上并对齐摆放。",
    "taskGoal": "1) 所有杯子均倒扣位于沥水架杯位且摆放对齐；2) 台面无散落杯子与清洁工具且无散落物；3) 沥水架上不包含除杯子以外的无关物体；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000901",
      "title": "对齐摆放杯子",
      "description": "把杯子倒扣放到沥水架上并对齐摆放。",
      "material": "杯子",
      "sop": ""
    },
    "materialCandidates": [
      "杯子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000902",
    "sourceSheet": "客厅A",
    "rowNumber": 42,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "整理盘子",
    "description": "把盘子堆叠整齐放在指定台面区域。",
    "taskGoal": "1) 盘子在预留区域内堆叠整齐且不倾斜；2) 台面无散落盘子与零散餐具且无散落物；3) 预留区域外无盘子残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000902",
      "title": "整理盘子",
      "description": "把盘子堆叠整齐放在指定台面区域。",
      "material": "盘子",
      "sop": ""
    },
    "materialCandidates": [
      "盘子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000903",
    "sourceSheet": "客厅A",
    "rowNumber": 43,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "更换垃圾袋",
    "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
    "taskGoal": "1) 垃圾桶内已更换为新的垃圾袋且袋口包覆桶沿；2) 旧垃圾袋不在垃圾桶内且不留在可使用区域；3) 垃圾桶盖完全关闭；4) 周边地面与台面无散落物。",
    "normalized": {
      "taskId": "vn-import-000903",
      "title": "更换垃圾袋",
      "description": "把垃圾桶内的垃圾袋取出并换上新的垃圾袋。",
      "material": "垃圾袋",
      "sop": ""
    },
    "materialCandidates": [
      "垃圾袋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000904",
    "sourceSheet": "客厅A",
    "rowNumber": 44,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "叠放食品密封盒",
    "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
    "taskGoal": "1) 所有食品密封盒与对应盒盖均叠放在橱柜内且不外露；2) 橱柜门完全关闭；3) 台面无散落密封盒或盒盖且无散落物；4) 橱柜内不包含除密封盒以外的其他无关物体。",
    "normalized": {
      "taskId": "vn-import-000904",
      "title": "叠放食品密封盒",
      "description": "把食品密封盒整齐叠放到橱柜内并关上柜门。",
      "material": "叠放食品密封盒",
      "sop": ""
    },
    "materialCandidates": [
      "叠放食品密封盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000905",
    "sourceSheet": "客厅A",
    "rowNumber": 45,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "对齐摆放调味罐",
    "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
    "taskGoal": "1) 所有调味罐均位于调味收纳架上且摆放对齐；2) 台面无散落调味罐或相关物体且无散落物；3) 调味收纳架上不包含除调味罐以外的其他物体；4) 周边抽屉柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000905",
      "title": "对齐摆放调味罐",
      "description": "把散放的调味罐放回调味收纳架并对齐摆放。",
      "material": "调味罐",
      "sop": ""
    },
    "materialCandidates": [
      "调味罐"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000906",
    "sourceSheet": "客厅A",
    "rowNumber": 46,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "插放切菜板",
    "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
    "taskGoal": "1) 所有切菜板均插入切菜板架的槽位且竖直分隔；2) 切菜板架位于台面预留收纳区域且摆放对齐；3) 台面无散落切菜板及相关物体且无多余物体残留并无散落物；4) 周边柜门抽屉及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000906",
      "title": "插放切菜板",
      "description": "把切菜板插入立式切菜板架并把切菜板架放到指定台面位置。",
      "material": "插放切菜板",
      "sop": ""
    },
    "materialCandidates": [
      "插放切菜板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000907",
    "sourceSheet": "客厅A",
    "rowNumber": 47,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "立放锅盖",
    "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
    "taskGoal": "1) 所有锅盖竖直放入锅盖收纳架内且稳定不倒；2) 橱柜门完全关闭；3) 台面无散落锅盖且无多余物体残留并无散落物；4) 其他可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000907",
      "title": "立放锅盖",
      "description": "把锅盖竖直放入锅盖收纳架并把橱柜门关上。",
      "material": "立放锅盖",
      "sop": ""
    },
    "materialCandidates": [
      "立放锅盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000908",
    "sourceSheet": "客厅A",
    "rowNumber": 48,
    "group": "duplicate",
    "space": "厨房",
    "taskName": "收纳烹饪工具",
    "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
    "taskGoal": "1) 所有烹饪工具均放入抽屉收纳格内且不伸出抽屉外；2) 抽屉完全关闭；3) 台面无散落烹饪工具且无多余物体残留并无散落物；4) 周边柜门及可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000908",
      "title": "收纳烹饪工具",
      "description": "把散放的烹饪工具放入厨具抽屉的收纳格并把抽屉关上。",
      "material": "烹饪工具",
      "sop": ""
    },
    "materialCandidates": [
      "烹饪工具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000909",
    "sourceSheet": "卫生间A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "整理吹风机线缆",
    "description": "把吹风机线缆绕到固定扣上并卡住。",
    "taskGoal": "1) 线缆被固定扣卡住且不散开；2) 线缆不下垂到通行区域；3) 台面或地面无线缆拖曳。",
    "normalized": {
      "taskId": "vn-import-000909",
      "title": "整理吹风机线缆",
      "description": "把吹风机线缆绕到固定扣上并卡住。",
      "material": "吹风机线缆",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机线缆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000910",
    "sourceSheet": "卫生间A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "打开马桶大冲水键",
    "description": "按下马桶的大冲水键完成冲水。",
    "taskGoal": "1) 冲水完成且水流停止；2) 冲水键回到正常位置；3) 马桶周围地面无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000910",
      "title": "打开马桶大冲水键",
      "description": "按下马桶的大冲水键完成冲水。",
      "material": "马桶大冲水键",
      "sop": ""
    },
    "materialCandidates": [
      "马桶大冲水键"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000911",
    "sourceSheet": "卫生间A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "清理浴室杂物",
    "description": "把地面杂物拾起并投放到垃圾桶。",
    "taskGoal": "1) 杂物全部位于垃圾桶内；2) 地面无目标杂物残留；3) 垃圾桶周围地面无杂物散落。",
    "normalized": {
      "taskId": "vn-import-000911",
      "title": "清理浴室杂物",
      "description": "把地面杂物拾起并投放到垃圾桶。",
      "material": "浴室杂物",
      "sop": ""
    },
    "materialCandidates": [
      "浴室杂物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000912",
    "sourceSheet": "卫生间A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "拖净卫生间地面",
    "description": "用拖把把卫生间地面局部污渍拖干净。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无明显积水；3) 通行区域无拖把或清洁用品占用。",
    "normalized": {
      "taskId": "vn-import-000912",
      "title": "拖净卫生间地面",
      "description": "用拖把把卫生间地面局部污渍拖干净。",
      "material": "卫生间地面",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间地面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000913",
    "sourceSheet": "卫生间A",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "刮净水槽积水",
    "description": "把水槽边缘的积水刮干并擦掉水痕。",
    "taskGoal": "1) 水槽边缘无可见积水和水痕；2) 水槽边缘无刮水器或抹布残留；3) 台面主要可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000913",
      "title": "刮净水槽积水",
      "description": "把水槽边缘的积水刮干并擦掉水痕。",
      "material": "刮净水槽积水",
      "sop": ""
    },
    "materialCandidates": [
      "刮净水槽积水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000914",
    "sourceSheet": "卫生间A",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "清理台面垃圾",
    "description": "把台面的垃圾收集后倒入垃圾桶。",
    "taskGoal": "1) 目标垃圾全部位于垃圾桶内；2) 台面无目标垃圾残留；3) 垃圾桶周围地面无垃圾散落。",
    "normalized": {
      "taskId": "vn-import-000914",
      "title": "清理台面垃圾",
      "description": "把台面的垃圾收集后倒入垃圾桶。",
      "material": "台面垃圾",
      "sop": ""
    },
    "materialCandidates": [
      "台面垃圾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000915",
    "sourceSheet": "卫生间A",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭百叶窗",
    "description": "把百叶窗叶片上的灰尘擦掉。",
    "taskGoal": "1) 叶片表面无可见灰尘；2) 窗边无清洁工具残留；3) 窗台可用区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000915",
      "title": "擦拭百叶窗",
      "description": "把百叶窗叶片上的灰尘擦掉。",
      "material": "百叶窗",
      "sop": ""
    },
    "materialCandidates": [
      "百叶窗"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000916",
    "sourceSheet": "卫生间A",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "刮净窗台水渍",
    "description": "把窗台上的水渍刮干并擦掉水痕。",
    "taskGoal": "1) 窗台表面无可见积水和水痕；2) 窗台上无刮水器或抹布残留；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000916",
      "title": "刮净窗台水渍",
      "description": "把窗台上的水渍刮干并擦掉水痕。",
      "material": "刮净窗台水渍",
      "sop": ""
    },
    "materialCandidates": [
      "刮净窗台水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000917",
    "sourceSheet": "卫生间A",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "归位马桶刷",
    "description": "把马桶刷放回刷桶内并摆正刷桶位置。",
    "taskGoal": "1) 马桶刷置于刷桶内且刷桶竖直摆放; 2) 地面无刷具相关滴水或杂物残留",
    "normalized": {
      "taskId": "vn-import-000917",
      "title": "归位马桶刷",
      "description": "把马桶刷放回刷桶内并摆正刷桶位置。",
      "material": "归位马桶刷",
      "sop": ""
    },
    "materialCandidates": [
      "归位马桶刷"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000918",
    "sourceSheet": "卫生间A",
    "rowNumber": 12,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭毛巾架横杆",
    "description": "把毛巾架横杆上的水渍擦干。",
    "taskGoal": "1) 横杆无可见水渍；2) 横杆上无清洁布残留；3) 毛巾架周围地面无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000918",
      "title": "擦拭毛巾架横杆",
      "description": "把毛巾架横杆上的水渍擦干。",
      "material": "毛巾架横杆",
      "sop": ""
    },
    "materialCandidates": [
      "毛巾架横杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000919",
    "sourceSheet": "卫生间A",
    "rowNumber": 13,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭马桶",
    "description": "把马桶外侧表面的污渍擦干净。",
    "taskGoal": "1) 马桶外侧无可见污渍；2) 马桶周围地面无清洁用品散落；3) 马桶附近可通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000919",
      "title": "擦拭马桶",
      "description": "把马桶外侧表面的污渍擦干净。",
      "material": "马桶",
      "sop": ""
    },
    "materialCandidates": [
      "马桶"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000920",
    "sourceSheet": "卫生间A",
    "rowNumber": 14,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "关上淋浴混水阀",
    "description": "把淋浴混水阀旋转到完全关闭。",
    "taskGoal": "1) 出水停止且无持续滴水；2) 阀门处于关闭位置；3) 淋浴区周围无遮挡影响阀门操作。",
    "normalized": {
      "taskId": "vn-import-000920",
      "title": "关上淋浴混水阀",
      "description": "把淋浴混水阀旋转到完全关闭。",
      "material": "淋浴混水阀",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴混水阀"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000921",
    "sourceSheet": "卫生间A",
    "rowNumber": 15,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "刮干台面水渍",
    "description": "把台面水渍刮干并清理掉水痕。",
    "taskGoal": "1) 台面无可见积水和水痕；2) 台面无刮水器残留；3) 台面可用区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000921",
      "title": "刮干台面水渍",
      "description": "把台面水渍刮干并清理掉水痕。",
      "material": "刮干台面水渍",
      "sop": ""
    },
    "materialCandidates": [
      "刮干台面水渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000922",
    "sourceSheet": "卫生间A",
    "rowNumber": 16,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "关上水龙头把手",
    "description": "把水龙头把手旋转到完全关闭。",
    "taskGoal": "1) 水龙头出水停止且无持续滴水；2) 把手处于关闭位置；3) 水槽周围无多余物体遮挡操作区域。",
    "normalized": {
      "taskId": "vn-import-000922",
      "title": "关上水龙头把手",
      "description": "把水龙头把手旋转到完全关闭。",
      "material": "水龙头手",
      "sop": ""
    },
    "materialCandidates": [
      "水龙头手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000923",
    "sourceSheet": "卫生间A",
    "rowNumber": 17,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭卧室门把手",
    "description": "把门把手上的污渍擦拭干净。",
    "taskGoal": "1) 门把手无可见污渍；2) 门把手附近无清洁布等额外物体；3) 门附近可通行区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000923",
      "title": "擦拭卧室门把手",
      "description": "把门把手上的污渍擦拭干净。",
      "material": "卧室门手",
      "sop": ""
    },
    "materialCandidates": [
      "卧室门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000924",
    "sourceSheet": "卫生间A",
    "rowNumber": 18,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "装入脏衣篮",
    "description": "把散落的衣物集中放入脏衣篮。",
    "taskGoal": "1) 散落衣物全部位于脏衣篮内；2) 地面或椅子上无目标衣物残留；3) 脏衣篮开口处无遮挡且篮外无多余衣物堆放。",
    "normalized": {
      "taskId": "vn-import-000924",
      "title": "装入脏衣篮",
      "description": "把散落的衣物集中放入脏衣篮。",
      "material": "装入脏衣篮",
      "sop": ""
    },
    "materialCandidates": [
      "装入脏衣篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000925",
    "sourceSheet": "卫生间A",
    "rowNumber": 19,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭卧室镜面",
    "description": "把镜子上的水渍和手印擦掉。",
    "taskGoal": "1) 镜面无可见水渍和手印；2) 镜前区域无清洁布等额外物体；3) 镜前区域的日用品集中在一处且不遮挡可用区域。",
    "normalized": {
      "taskId": "vn-import-000925",
      "title": "擦拭卧室镜面",
      "description": "把镜子上的水渍和手印擦掉。",
      "material": "卧室镜面",
      "sop": ""
    },
    "materialCandidates": [
      "卧室镜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000926",
    "sourceSheet": "卫生间A",
    "rowNumber": 20,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "关上淋浴房门",
    "description": "把淋浴房门关闭并复位到完全闭合状态。",
    "taskGoal": "1）淋浴房门完全闭合且门缝不可见；2）门口区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000926",
      "title": "关上淋浴房门",
      "description": "把淋浴房门关闭并复位到完全闭合状态。",
      "material": "淋浴房门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴房门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000927",
    "sourceSheet": "卫生间A",
    "rowNumber": 21,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "放回卫生间凳子",
    "description": "把凳子归位摆放到墙边指定位置。",
    "taskGoal": "1）凳子位于指定区域且摆放稳定；2）卫生间通道无凳子阻挡。",
    "normalized": {
      "taskId": "vn-import-000927",
      "title": "放回卫生间凳子",
      "description": "把凳子归位摆放到墙边指定位置。",
      "material": "卫生间凳子",
      "sop": ""
    },
    "materialCandidates": [
      "卫生间凳子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000928",
    "sourceSheet": "卫生间A",
    "rowNumber": 22,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭淋浴玻璃门",
    "description": "把淋浴玻璃门擦拭干净并去除可见水渍。",
    "taskGoal": "1）玻璃门无可见水渍或皂垢痕迹；2）淋浴区地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000928",
      "title": "擦拭淋浴玻璃门",
      "description": "把淋浴玻璃门擦拭干净并去除可见水渍。",
      "material": "淋浴玻璃门",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴玻璃门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000929",
    "sourceSheet": "卫生间A",
    "rowNumber": 23,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "收纳吹风机电源线",
    "description": "把吹风机电线整理缠绕并固定在机身上。",
    "taskGoal": "1）电线缠绕整齐且线头固定；2）吹风机放回指定位置；3）台面无散乱线段。",
    "normalized": {
      "taskId": "vn-import-000929",
      "title": "收纳吹风机电源线",
      "description": "把吹风机电线整理缠绕并固定在机身上。",
      "material": "吹风机电源线",
      "sop": ""
    },
    "materialCandidates": [
      "吹风机电源线"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000930",
    "sourceSheet": "卫生间A",
    "rowNumber": 24,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "更换牙膏",
    "description": "把牙膏更换到牙膏位并合上牙膏盖。",
    "taskGoal": "1）牙膏放入指定牙膏位且盖子合上到位；2）台面无旧牙膏或包装残留。",
    "normalized": {
      "taskId": "vn-import-000930",
      "title": "更换牙膏",
      "description": "把牙膏更换到牙膏位并合上牙膏盖。",
      "material": "牙膏",
      "sop": ""
    },
    "materialCandidates": [
      "牙膏"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000931",
    "sourceSheet": "卫生间A",
    "rowNumber": 25,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "补充厕纸",
    "description": "把厕纸拆包并补充到厕纸收纳处。",
    "taskGoal": "1）厕纸已补充到收纳处且取用方便；2）外包装不残留在地面或台面上。",
    "normalized": {
      "taskId": "vn-import-000931",
      "title": "补充厕纸",
      "description": "把厕纸拆包并补充到厕纸收纳处。",
      "material": "补充厕纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充厕纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000932",
    "sourceSheet": "卫生间A",
    "rowNumber": 26,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "摆好沐浴露瓶身",
    "description": "把沐浴露等瓶身对齐摆放到置物架上。",
    "taskGoal": "1）所有瓶身对齐摆放且不倾倒；2）置物架上无瓶身以外的杂物占用空间。",
    "normalized": {
      "taskId": "vn-import-000932",
      "title": "摆好沐浴露瓶身",
      "description": "把沐浴露等瓶身对齐摆放到置物架上。",
      "material": "摆好沐浴露瓶身",
      "sop": ""
    },
    "materialCandidates": [
      "摆好沐浴露瓶身"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000933",
    "sourceSheet": "卫生间A",
    "rowNumber": 27,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "盖上马桶盖",
    "description": "把马桶盖合上并复位到完全闭合状态。",
    "taskGoal": "1）马桶盖完全闭合且无缝隙；2）马桶周边地面无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000933",
      "title": "盖上马桶盖",
      "description": "把马桶盖合上并复位到完全闭合状态。",
      "material": "盖上马桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盖上马桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000934",
    "sourceSheet": "卫生间A",
    "rowNumber": 28,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "摆好护肤品瓶身",
    "description": "把护肤品瓶身对齐摆放在梳妆台上。",
    "taskGoal": "1）所有护肤品瓶身按指定区域对齐摆放且不倾倒；2）梳妆台台面无护肤品以外的杂物残留。",
    "normalized": {
      "taskId": "vn-import-000934",
      "title": "摆好护肤品瓶身",
      "description": "把护肤品瓶身对齐摆放在梳妆台上。",
      "material": "摆好护肤品瓶身",
      "sop": ""
    },
    "materialCandidates": [
      "摆好护肤品瓶身"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000935",
    "sourceSheet": "卫生间A",
    "rowNumber": 29,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "整理淋浴收纳架",
    "description": "把淋浴收纳架的滑门关上并把瓶子对齐放在架内。",
    "taskGoal": "1) 瓶子在收纳架内对齐摆放且不外溢；2) 收纳架滑门完全关闭；3) 淋浴区边缘无散落用品且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000935",
      "title": "整理淋浴收纳架",
      "description": "把淋浴收纳架的滑门关上并把瓶子对齐放在架内。",
      "material": "淋浴架",
      "sop": ""
    },
    "materialCandidates": [
      "淋浴架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000936",
    "sourceSheet": "卫生间A",
    "rowNumber": 30,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "放回马桶刷座",
    "description": "把马桶刷放回刷座并把刷座推到墙边位置。",
    "taskGoal": "1) 马桶刷位于刷座内且刷柄不外露；2) 刷座位于墙边固定位置且对齐摆放；3) 地面无散落马桶刷与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000936",
      "title": "放回马桶刷座",
      "description": "把马桶刷放回刷座并把刷座推到墙边位置。",
      "material": "马桶刷座",
      "sop": ""
    },
    "materialCandidates": [
      "马桶刷座"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000937",
    "sourceSheet": "卫生间A",
    "rowNumber": 31,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "盖上马桶盖",
    "description": "把马桶盖放下并把卫生间垃圾桶盖合上。",
    "taskGoal": "1) 马桶盖完全关闭；2) 垃圾桶盖完全关闭；3) 马桶周边地面无散落纸屑与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000937",
      "title": "盖上马桶盖",
      "description": "把马桶盖放下并把卫生间垃圾桶盖合上。",
      "material": "盖上马桶盖",
      "sop": ""
    },
    "materialCandidates": [
      "盖上马桶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000938",
    "sourceSheet": "卫生间A",
    "rowNumber": 32,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭并放回皂盒",
    "description": "把皂盒擦干净并放回托盘上。",
    "taskGoal": "1) 皂盒表面无可见水渍或皂渍；2) 皂盒位于托盘内且摆放稳定；3) 抹布放回收纳位；4) 洗手台台面无散落物品且无散落物并且周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000938",
      "title": "擦拭并放回皂盒",
      "description": "把皂盒擦干净并放回托盘上。",
      "material": "皂盒",
      "sop": ""
    },
    "materialCandidates": [
      "皂盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000939",
    "sourceSheet": "卫生间A",
    "rowNumber": 33,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "摆好漱口杯",
    "description": "把漱口杯倒扣放到置物架上并对齐摆放。",
    "taskGoal": "1) 所有漱口杯均倒扣位于置物架上且摆放对齐；2) 置物架上不包含除漱口杯以外的无关物体；3) 洗手台台面无散落漱口杯与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000939",
      "title": "摆好漱口杯",
      "description": "把漱口杯倒扣放到置物架上并对齐摆放。",
      "material": "摆好漱口杯",
      "sop": ""
    },
    "materialCandidates": [
      "摆好漱口杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000940",
    "sourceSheet": "卫生间A",
    "rowNumber": 34,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "挂放毛巾",
    "description": "把毛巾挂回毛巾架并对齐整理。",
    "taskGoal": "1) 所有毛巾均挂在毛巾架上且下边缘对齐；2) 洗手台与地面无散落毛巾或杂物且无散落物；3) 毛巾架区域无多余物体残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000940",
      "title": "挂放毛巾",
      "description": "把毛巾挂回毛巾架并对齐整理。",
      "material": "挂放毛巾",
      "sop": ""
    },
    "materialCandidates": [
      "挂放毛巾"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000941",
    "sourceSheet": "卫生间A",
    "rowNumber": 35,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "挂放花洒软管",
    "description": "把花洒软管挂回支架并把沐浴收纳盒盖上。",
    "taskGoal": "1) 花洒软管挂回支架且不缠绕；2) 沐浴收纳盒盖完全闭合；3) 淋浴区边缘无散落用品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000941",
      "title": "挂放花洒软管",
      "description": "把花洒软管挂回支架并把沐浴收纳盒盖上。",
      "material": "挂放花洒软管",
      "sop": ""
    },
    "materialCandidates": [
      "挂放花洒软管"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000942",
    "sourceSheet": "卫生间A",
    "rowNumber": 36,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "对齐摆放浴室拖鞋",
    "description": "把浴室拖鞋摆回地垫旁并对齐摆放。",
    "taskGoal": "1) 拖鞋成对放在地垫旁且摆放对齐；2) 地面无散落拖鞋与零散小物且无散落物；3) 地垫周边可使用区域无多余物体残留；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000942",
      "title": "对齐摆放浴室拖鞋",
      "description": "把浴室拖鞋摆回地垫旁并对齐摆放。",
      "material": "浴室拖鞋",
      "sop": ""
    },
    "materialCandidates": [
      "浴室拖鞋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000943",
    "sourceSheet": "卫生间A",
    "rowNumber": 37,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "擦拭镜面",
    "description": "把浴室镜面上的水渍或指印擦干净。",
    "taskGoal": "1) 镜面无可见水渍或指印；2) 洗手台台面无多余清洁工具或杂物且无散落物；3) 周边可开合容器均关闭；4) 镜面前方地面或台面无遗留清洁用具与零散物品。",
    "normalized": {
      "taskId": "vn-import-000943",
      "title": "擦拭镜面",
      "description": "把浴室镜面上的水渍或指印擦干净。",
      "material": "镜面",
      "sop": ""
    },
    "materialCandidates": [
      "镜面"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000944",
    "sourceSheet": "卫生间A",
    "rowNumber": 38,
    "group": "duplicate",
    "space": "卫生间",
    "taskName": "补充卷纸",
    "description": "把备用卷纸整齐放入卫生间置物篮并把篮盖合上。",
    "taskGoal": "1) 所有备用卷纸均放入置物篮内且摆放整齐；2) 置物篮盖完全合上；3) 卫生间台面与置物架无散落卷纸或相关物体且无散落物；4) 其他可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000944",
      "title": "补充卷纸",
      "description": "把备用卷纸整齐放入卫生间置物篮并把篮盖合上。",
      "material": "补充卷纸",
      "sop": ""
    },
    "materialCandidates": [
      "补充卷纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000945",
    "sourceSheet": "阳台A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "阳台",
    "taskName": "检查配电箱柜门",
    "description": "检查配电箱柜门关闭并清理柜门前杂物。",
    "taskGoal": "1) 配电箱柜门完全关闭；2) 柜门前方区域无堆放物品且无散落物；3) 周边地面无散落杂物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000945",
      "title": "检查配电箱柜门",
      "description": "检查配电箱柜门关闭并清理柜门前杂物。",
      "material": "配电箱柜门",
      "sop": ""
    },
    "materialCandidates": [
      "配电箱柜门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000946",
    "sourceSheet": "阳台A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "阳台",
    "taskName": "关上阳台门",
    "description": "把阳台门关闭并复位到完全闭合状态。",
    "taskGoal": "1）门完全闭合且门缝不可见；2）门口区域无阻挡物影响闭合。",
    "normalized": {
      "taskId": "vn-import-000946",
      "title": "关上阳台门",
      "description": "把阳台门关闭并复位到完全闭合状态。",
      "material": "阳台门",
      "sop": ""
    },
    "materialCandidates": [
      "阳台门"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000947",
    "sourceSheet": "阳台A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "阳台",
    "taskName": "擦拭阳台栏杆",
    "description": "把阳台栏杆擦拭干净并去除可见灰尘。",
    "taskGoal": "1）栏杆表面无可见灰尘或污渍；2）阳台地面无清洁残留物。",
    "normalized": {
      "taskId": "vn-import-000947",
      "title": "擦拭阳台栏杆",
      "description": "把阳台栏杆擦拭干净并去除可见灰尘。",
      "material": "阳台栏杆",
      "sop": ""
    },
    "materialCandidates": [
      "阳台栏杆"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000948",
    "sourceSheet": "阳台A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "阳台",
    "taskName": "打开窗帘和窗户",
    "description": "把窗帘拉开并把窗户打开。",
    "taskGoal": "1) 窗帘处于拉开状态；2) 窗户处于打开状态；3) 窗台可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000948",
      "title": "打开窗帘和窗户",
      "description": "把窗帘拉开并把窗户打开。",
      "material": "窗帘、窗户",
      "sop": ""
    },
    "materialCandidates": [
      "窗帘",
      "窗户"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000949",
    "sourceSheet": "书房A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "书房",
    "taskName": "擦拭音箱",
    "description": "把音箱表面的灰尘擦掉。",
    "taskGoal": "1) 音箱表面无可见灰尘；2) 音箱保持放置稳定；3) 架子或柜面无清洁布残留。",
    "normalized": {
      "taskId": "vn-import-000949",
      "title": "擦拭音箱",
      "description": "把音箱表面的灰尘擦掉。",
      "material": "音箱",
      "sop": ""
    },
    "materialCandidates": [
      "音箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000950",
    "sourceSheet": "书房A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "书房",
    "taskName": "收纳眼罩",
    "description": "把眼罩装入收纳袋并扣合闭合。",
    "taskGoal": "1) 眼罩位于收纳袋内；2) 收纳袋扣合闭合且不松脱；3) 床面无目标眼罩残留。",
    "normalized": {
      "taskId": "vn-import-000950",
      "title": "收纳眼罩",
      "description": "把眼罩装入收纳袋并扣合闭合。",
      "material": "眼罩",
      "sop": ""
    },
    "materialCandidates": [
      "眼罩"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000951",
    "sourceSheet": "书房A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "书房",
    "taskName": "拧紧护手霜盖",
    "description": "拧开护手霜盖检查后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 瓶身保持直立稳定；3) 台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000951",
      "title": "拧紧护手霜盖",
      "description": "拧开护手霜盖检查后再拧紧。",
      "material": "护手霜盖",
      "sop": ""
    },
    "materialCandidates": [
      "护手霜盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000952",
    "sourceSheet": "书房A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "书房",
    "taskName": "清扫地面碎屑",
    "description": "用扫把把地面碎屑扫入撮箕并倒入垃圾桶。",
    "taskGoal": "1) 地面无可见碎屑；2) 碎屑位于垃圾桶内；3) 通行区域无扫把或撮箕占用。",
    "normalized": {
      "taskId": "vn-import-000952",
      "title": "清扫地面碎屑",
      "description": "用扫把把地面碎屑扫入撮箕并倒入垃圾桶。",
      "material": "清扫地面碎屑",
      "sop": ""
    },
    "materialCandidates": [
      "清扫地面碎屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000953",
    "sourceSheet": "书房A",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "书房",
    "taskName": "折叠报纸",
    "description": "把展开的报纸折叠后放到桌角一侧。",
    "taskGoal": "1) 报纸折叠整齐并位于桌角一侧；2) 茶几主要可用区域无遮挡；3) 茶几台面无报纸碎片或散页残留。",
    "normalized": {
      "taskId": "vn-import-000953",
      "title": "折叠报纸",
      "description": "把展开的报纸折叠后放到桌角一侧。",
      "material": "报纸",
      "sop": ""
    },
    "materialCandidates": [
      "报纸"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000954",
    "sourceSheet": "书房A",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "书房",
    "taskName": "擦拭开关面板",
    "description": "把墙面大开关面板上的污渍擦掉。",
    "taskGoal": "1) 开关面板无可见污渍；2) 面板周围无清洁布残留；3) 面板前方通行区域无遮挡。",
    "normalized": {
      "taskId": "vn-import-000954",
      "title": "擦拭开关面板",
      "description": "把墙面大开关面板上的污渍擦掉。",
      "material": "开关面板",
      "sop": ""
    },
    "materialCandidates": [
      "开关面板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000955",
    "sourceSheet": "书房A",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "书房",
    "taskName": "收纳地面玩具",
    "description": "把地面玩具拾起并放入玩具箱中。",
    "taskGoal": "1) 目标玩具全部位于玩具箱内；2) 地面无目标玩具残留；3) 玩具箱周围地面无玩具散落。",
    "normalized": {
      "taskId": "vn-import-000955",
      "title": "收纳地面玩具",
      "description": "把地面玩具拾起并放入玩具箱中。",
      "material": "地面玩具",
      "sop": ""
    },
    "materialCandidates": [
      "地面玩具"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000956",
    "sourceSheet": "书房A",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "书房",
    "taskName": "拖净地面污渍",
    "description": "用拖把把地面局部污渍拖干净。",
    "taskGoal": "1) 污渍区域无可见污渍；2) 地面通行区域无明显积水；3) 通行区域无拖把或清洁用品占用。",
    "normalized": {
      "taskId": "vn-import-000956",
      "title": "拖净地面污渍",
      "description": "用拖把把地面局部污渍拖干净。",
      "material": "地面污渍",
      "sop": ""
    },
    "materialCandidates": [
      "地面污渍"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000957",
    "sourceSheet": "书房A",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "书房",
    "taskName": "合上眼镜盒",
    "description": "把眼镜放入眼镜盒并扣合闭合。",
    "taskGoal": "1) 眼镜位于眼镜盒内；2) 眼镜盒处于闭合状态且扣合到位；3) 台面无目标眼镜残留。",
    "normalized": {
      "taskId": "vn-import-000957",
      "title": "合上眼镜盒",
      "description": "把眼镜放入眼镜盒并扣合闭合。",
      "material": "眼镜盒",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000958",
    "sourceSheet": "卧室A",
    "rowNumber": 3,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "贴好抽屉标签",
    "description": "把标签贴贴到抽屉正面指定位置。",
    "taskGoal": "1) 标签贴平整贴合且不翘边；2) 背纸被移除且不留在台面或地面；3) 抽屉正面无多余贴纸残留。",
    "normalized": {
      "taskId": "vn-import-000958",
      "title": "贴好抽屉标签",
      "description": "把标签贴贴到抽屉正面指定位置。",
      "material": "抽屉标签",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉标签"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000959",
    "sourceSheet": "卧室A",
    "rowNumber": 4,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "拧紧香水瓶盖",
    "description": "旋开香水瓶盖检查后再拧紧。",
    "taskGoal": "1) 瓶盖完成一次打开与关闭且最终拧紧；2) 香水瓶保持直立稳定；3) 梳妆台面无瓶盖或多余部件残留。",
    "normalized": {
      "taskId": "vn-import-000959",
      "title": "拧紧香水瓶盖",
      "description": "旋开香水瓶盖检查后再拧紧。",
      "material": "香水瓶盖",
      "sop": ""
    },
    "materialCandidates": [
      "香水瓶盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000960",
    "sourceSheet": "卧室A",
    "rowNumber": 5,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "折叠长袖衣物",
    "description": "把长袖衣物折叠后放到床尾一侧。",
    "taskGoal": "1) 衣物折叠整齐并位于床尾一侧；2) 床面无目标衣物残留；3) 床面主要可用区域无多余物体占用。",
    "normalized": {
      "taskId": "vn-import-000960",
      "title": "折叠长袖衣物",
      "description": "把长袖衣物折叠后放到床尾一侧。",
      "material": "长袖衣物",
      "sop": ""
    },
    "materialCandidates": [
      "长袖衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000961",
    "sourceSheet": "卧室A",
    "rowNumber": 6,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "扣好衬衫纽扣",
    "description": "把衬衫纽扣扣好并把衬衫挂到衣架上。",
    "taskGoal": "1) 衬衫纽扣扣合且衣领与前襟平整；2) 衬衫挂在衣架上且不滑落；3) 床面或椅面无目标衬衫残留。",
    "normalized": {
      "taskId": "vn-import-000961",
      "title": "扣好衬衫纽扣",
      "description": "把衬衫纽扣扣好并把衬衫挂到衣架上。",
      "material": "衬衫纽扣",
      "sop": ""
    },
    "materialCandidates": [
      "衬衫纽扣"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000962",
    "sourceSheet": "卧室A",
    "rowNumber": 7,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "合上收纳箱",
    "description": "把收纳箱的盒盖合拢并把收纳箱对齐摆放到置物架上。",
    "taskGoal": "1) 所有收纳箱盒盖完全合拢；2) 收纳箱在置物架上对齐摆放且不超出架面；3) 置物架表面无散落物且无多余物体残留；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000962",
      "title": "合上收纳箱",
      "description": "把收纳箱的盒盖合拢并把收纳箱对齐摆放到置物架上。",
      "material": "合上收纳箱",
      "sop": ""
    },
    "materialCandidates": [
      "合上收纳箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000963",
    "sourceSheet": "卧室A",
    "rowNumber": 8,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "对齐摆放鞋盒",
    "description": "把鞋盒放回鞋柜并整齐对齐摆放。",
    "taskGoal": "1) 所有鞋盒均放入鞋柜内且对齐摆放；2) 鞋柜门完全关闭；3) 玄关地面无散落鞋盒与杂物且无散落物；4) 鞋柜外无鞋盒残留。",
    "normalized": {
      "taskId": "vn-import-000963",
      "title": "对齐摆放鞋盒",
      "description": "把鞋盒放回鞋柜并整齐对齐摆放。",
      "material": "鞋盒",
      "sop": ""
    },
    "materialCandidates": [
      "鞋盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000964",
    "sourceSheet": "卧室A",
    "rowNumber": 9,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "擦拭门把手",
    "description": "把门把手表面的指印或污渍擦干净。",
    "taskGoal": "1) 目标门把手表面无可见指印或污渍；2) 门附近可接触表面无散落小物且无杂物堆积；3) 作业区域地面无散落物；4) 清洁用品未遗留在门把手可接触范围内。",
    "normalized": {
      "taskId": "vn-import-000964",
      "title": "擦拭门把手",
      "description": "把门把手表面的指印或污渍擦干净。",
      "material": "门手",
      "sop": ""
    },
    "materialCandidates": [
      "门手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000965",
    "sourceSheet": "卧室A",
    "rowNumber": 10,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "合上药箱",
    "description": "把药箱盒盖合上并放回指定置物架。",
    "taskGoal": "1) 药箱盒盖完全闭合；2) 药箱位于置物架指定位置且摆放对齐；3) 置物架表面无散落物品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000965",
      "title": "合上药箱",
      "description": "把药箱盒盖合上并放回指定置物架。",
      "material": "药箱",
      "sop": ""
    },
    "materialCandidates": [
      "药箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000966",
    "sourceSheet": "卧室A",
    "rowNumber": 11,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "擦拭窗台托盘",
    "description": "把窗台托盘擦干净并把物品放回托盘内。",
    "taskGoal": "1) 托盘表面无可见灰尘或水渍；2) 托盘内物品均位于托盘内部；3) 窗台无散落物品且无散落物；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000966",
      "title": "擦拭窗台托盘",
      "description": "把窗台托盘擦干净并把物品放回托盘内。",
      "material": "窗台托盘",
      "sop": ""
    },
    "materialCandidates": [
      "窗台托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000967",
    "sourceSheet": "卧室A",
    "rowNumber": 12,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理储物柜",
    "description": "把储物柜抽屉推回关闭并清理柜顶散物。",
    "taskGoal": "1) 抽屉完全关闭；2) 柜顶散放物品均收纳到抽屉内且不外露；3) 柜顶表面无散落物且无散落物品；4) 周边可开合容器均关闭。",
    "normalized": {
      "taskId": "vn-import-000967",
      "title": "整理储物柜",
      "description": "把储物柜抽屉推回关闭并清理柜顶散物。",
      "material": "储物柜",
      "sop": ""
    },
    "materialCandidates": [
      "储物柜"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000968",
    "sourceSheet": "卧室A",
    "rowNumber": 13,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "推回橱柜拉篮",
    "description": "把橱柜拉篮推回并关上柜门。",
    "taskGoal": "1) 拉篮完全推回橱柜内部；2) 橱柜门完全关闭；3) 拉篮内物品摆放整齐且不外露；4) 柜外台面与地面无散落物。",
    "normalized": {
      "taskId": "vn-import-000968",
      "title": "推回橱柜拉篮",
      "description": "把橱柜拉篮推回并关上柜门。",
      "material": "推回橱柜拉篮",
      "sop": ""
    },
    "materialCandidates": [
      "推回橱柜拉篮"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000969",
    "sourceSheet": "卧室A",
    "rowNumber": 14,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "叠放桌游盒",
    "description": "把桌游盒叠放到柜子里并关上柜门。",
    "taskGoal": "1) 所有桌游盒均叠放在柜内且摆放稳定；2) 柜门完全关闭；3) 地面与茶几表面无散落桌游盒与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000969",
      "title": "叠放桌游盒",
      "description": "把桌游盒叠放到柜子里并关上柜门。",
      "material": "叠放桌游盒",
      "sop": ""
    },
    "materialCandidates": [
      "叠放桌游盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000970",
    "sourceSheet": "卧室A",
    "rowNumber": 15,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "叠放枕头",
    "description": "把枕头叠放到床头并对齐摆放。",
    "taskGoal": "1) 所有枕头均位于床头区域且叠放对齐；2) 地面无散落枕头与小物且无散落物；3) 床面无多余物体残留；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000970",
      "title": "叠放枕头",
      "description": "把枕头叠放到床头并对齐摆放。",
      "material": "叠放枕头",
      "sop": ""
    },
    "materialCandidates": [
      "叠放枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000971",
    "sourceSheet": "卧室A",
    "rowNumber": 16,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "归位床下收纳箱",
    "description": "把床下收纳箱推回床下并把盒盖合上。",
    "taskGoal": "1) 收纳箱完全推回床下指定位置且对齐摆放；2) 收纳箱盒盖完全闭合；3) 床边地面无散落杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000971",
      "title": "归位床下收纳箱",
      "description": "把床下收纳箱推回床下并把盒盖合上。",
      "material": "归位床下箱",
      "sop": ""
    },
    "materialCandidates": [
      "归位床下箱"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000972",
    "sourceSheet": "卧室A",
    "rowNumber": 17,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "归位堆叠瓶装水",
    "description": "把瓶装水堆叠放入储物柜并关上柜门。",
    "taskGoal": "1) 瓶装水位于储物柜内且堆叠整齐不倾倒；2) 储物柜门完全关闭；3) 地面与台面无散落瓶装水与杂物且无散落物；4) 周边可开合容器均处于关闭状态。",
    "normalized": {
      "taskId": "vn-import-000972",
      "title": "归位堆叠瓶装水",
      "description": "把瓶装水堆叠放入储物柜并关上柜门。",
      "material": "归位堆叠瓶装水",
      "sop": ""
    },
    "materialCandidates": [
      "归位堆叠瓶装水"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000973",
    "sourceSheet": "卧室A",
    "rowNumber": 18,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "摆好拖鞋",
    "description": "把拖鞋对齐摆放在床边指定位置。",
    "taskGoal": "1）所有拖鞋均对齐放置在床边区域且朝向一致；2）床边地面除拖鞋外无其他散落物。",
    "normalized": {
      "taskId": "vn-import-000973",
      "title": "摆好拖鞋",
      "description": "把拖鞋对齐摆放在床边指定位置。",
      "material": "摆好拖鞋",
      "sop": ""
    },
    "materialCandidates": [
      "摆好拖鞋"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000974",
    "sourceSheet": "卧室A",
    "rowNumber": 19,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "摆好枕头",
    "description": "把枕头整理并摆放到床头位置。",
    "taskGoal": "1）所有枕头均位于床头区域且摆放整齐；2）床面无枕头以外的散落物影响床面平整。",
    "normalized": {
      "taskId": "vn-import-000974",
      "title": "摆好枕头",
      "description": "把枕头整理并摆放到床头位置。",
      "material": "摆好枕头",
      "sop": ""
    },
    "materialCandidates": [
      "摆好枕头"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000975",
    "sourceSheet": "卧室A",
    "rowNumber": 20,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理空衣架",
    "description": "把空衣架收纳摆放到收纳盒内。",
    "taskGoal": "1）所有空衣架均位于收纳盒内部且不外露；2）地面无空衣架残留。",
    "normalized": {
      "taskId": "vn-import-000975",
      "title": "整理空衣架",
      "description": "把空衣架收纳摆放到收纳盒内。",
      "material": "空衣架",
      "sop": ""
    },
    "materialCandidates": [
      "空衣架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000976",
    "sourceSheet": "卧室A",
    "rowNumber": 21,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理衣物",
    "description": "把散放的衣物折叠并收纳进抽屉内。",
    "taskGoal": "1）所有衣物折叠后位于抽屉内部且不外露；2）抽屉关闭到位；3）原放置衣物的表面无衣物残留。",
    "normalized": {
      "taskId": "vn-import-000976",
      "title": "整理衣物",
      "description": "把散放的衣物折叠并收纳进抽屉内。",
      "material": "衣物",
      "sop": ""
    },
    "materialCandidates": [
      "衣物"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000977",
    "sourceSheet": "卧室A",
    "rowNumber": 22,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "更换枕套",
    "description": "把枕套更换到枕头上并整理平整。",
    "taskGoal": "1）枕套完整包覆枕头且开口收拢；2）枕套表面无明显翻折或扭转；3）床面无枕套散落部件。",
    "normalized": {
      "taskId": "vn-import-000977",
      "title": "更换枕套",
      "description": "把枕套更换到枕头上并整理平整。",
      "material": "枕套",
      "sop": ""
    },
    "materialCandidates": [
      "枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000978",
    "sourceSheet": "卧室A",
    "rowNumber": 23,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理床单角",
    "description": "把床单边角拉平并整理到床垫边缘处。",
    "taskGoal": "1）床单边角展开平整且贴合床垫边缘；2）床面无明显床单卷起影响平整度。",
    "normalized": {
      "taskId": "vn-import-000978",
      "title": "整理床单角",
      "description": "把床单边角拉平并整理到床垫边缘处。",
      "material": "床单角",
      "sop": ""
    },
    "materialCandidates": [
      "床单角"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000979",
    "sourceSheet": "卧室A",
    "rowNumber": 24,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理抽屉物品",
    "description": "把抽屉内散乱物品整理并把抽屉合上。",
    "taskGoal": "1）抽屉内物品按指定区域分区摆放且不夹住抽屉轨道；2）抽屉完全关闭到位；3）抽屉外表面无散落物。",
    "normalized": {
      "taskId": "vn-import-000979",
      "title": "整理抽屉物品",
      "description": "把抽屉内散乱物品整理并把抽屉合上。",
      "material": "抽屉物品",
      "sop": ""
    },
    "materialCandidates": [
      "抽屉物品"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000980",
    "sourceSheet": "卧室A",
    "rowNumber": 25,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理遥控器",
    "description": "把遥控器归位摆放到收纳托盘里。",
    "taskGoal": "1）遥控器位于托盘内部且摆放稳定；2）桌面无遥控器残留。",
    "normalized": {
      "taskId": "vn-import-000980",
      "title": "整理遥控器",
      "description": "把遥控器归位摆放到收纳托盘里。",
      "material": "遥控器",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000981",
    "sourceSheet": "卧室A",
    "rowNumber": 26,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "更换遥控器电池",
    "description": "把遥控器电池拆封更换并合上电池盖。",
    "taskGoal": "1）遥控器已装入电池且电池盖合上到位；2）旧电池与包装不残留在台面上。",
    "normalized": {
      "taskId": "vn-import-000981",
      "title": "更换遥控器电池",
      "description": "把遥控器电池拆封更换并合上电池盖。",
      "material": "遥控器电池",
      "sop": ""
    },
    "materialCandidates": [
      "遥控器电池"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000982",
    "sourceSheet": "卧室A",
    "rowNumber": 27,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理数据线束",
    "description": "把散乱的数据线整理成一束并用绑带固定。",
    "taskGoal": "1）线缆整理成束且绑带固定到位；2）线束放置在指定区域且不横跨通道；3）地面无散乱线段。",
    "normalized": {
      "taskId": "vn-import-000982",
      "title": "整理数据线束",
      "description": "把散乱的数据线整理成一束并用绑带固定。",
      "material": "数据线束",
      "sop": ""
    },
    "materialCandidates": [
      "数据线束"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000983",
    "sourceSheet": "卧室A",
    "rowNumber": 28,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理折叠桌",
    "description": "把折叠桌合拢并靠墙收纳到指定位置。",
    "taskGoal": "1）折叠桌处于合拢状态且放置在指定位置；2）收纳区域地面无阻挡物。",
    "normalized": {
      "taskId": "vn-import-000983",
      "title": "整理折叠桌",
      "description": "把折叠桌合拢并靠墙收纳到指定位置。",
      "material": "整理折叠桌",
      "sop": ""
    },
    "materialCandidates": [
      "整理折叠桌"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000984",
    "sourceSheet": "卧室A",
    "rowNumber": 29,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "放回床头水杯",
    "description": "把水杯归位摆放到杯垫上。",
    "taskGoal": "1）所有水杯均位于杯垫上且直立稳定；2）床头柜台面除指定摆放物外无散落物。",
    "normalized": {
      "taskId": "vn-import-000984",
      "title": "放回床头水杯",
      "description": "把水杯归位摆放到杯垫上。",
      "material": "床头水杯",
      "sop": ""
    },
    "materialCandidates": [
      "床头水杯"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000985",
    "sourceSheet": "卧室A",
    "rowNumber": 30,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "放回眼镜盒",
    "description": "把眼镜盒归位放入抽屉内。",
    "taskGoal": "1）所有眼镜盒均位于抽屉内部且不外露；2）抽屉关闭到位；3）桌面无眼镜盒残留。",
    "normalized": {
      "taskId": "vn-import-000985",
      "title": "放回眼镜盒",
      "description": "把眼镜盒归位放入抽屉内。",
      "material": "眼镜盒",
      "sop": ""
    },
    "materialCandidates": [
      "眼镜盒"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000986",
    "sourceSheet": "卧室A",
    "rowNumber": 31,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "放回衣帽架",
    "description": "把衣帽架摆正并归位到指定位置。",
    "taskGoal": "1）衣帽架位于指定位置且竖直稳定；2）衣帽架周边通道无阻挡物。",
    "normalized": {
      "taskId": "vn-import-000986",
      "title": "放回衣帽架",
      "description": "把衣帽架摆正并归位到指定位置。",
      "material": "衣帽架",
      "sop": ""
    },
    "materialCandidates": [
      "衣帽架"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000987",
    "sourceSheet": "卧室A",
    "rowNumber": 32,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "放回卷起被子",
    "description": "把卷起的被子归位放到收纳架上。",
    "taskGoal": "1）被子位于收纳架指定区域且不掉落；2）床面或椅面无被子残留。",
    "normalized": {
      "taskId": "vn-import-000987",
      "title": "放回卷起被子",
      "description": "把卷起的被子归位放到收纳架上。",
      "material": "卷起被子",
      "sop": ""
    },
    "materialCandidates": [
      "卷起被子"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000988",
    "sourceSheet": "卧室A",
    "rowNumber": 33,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "放回床边凳",
    "description": "把床边凳归位推到床边指定位置。",
    "taskGoal": "1）床边凳位于指定区域且对齐摆放；2）床边通道无凳子阻挡。",
    "normalized": {
      "taskId": "vn-import-000988",
      "title": "放回床边凳",
      "description": "把床边凳归位推到床边指定位置。",
      "material": "床边凳",
      "sop": ""
    },
    "materialCandidates": [
      "床边凳"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000989",
    "sourceSheet": "卧室A",
    "rowNumber": 34,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "拧紧保温杯杯盖",
    "description": "把保温杯杯盖旋紧并把保温杯放回指定位置。",
    "taskGoal": "1）杯盖旋紧到位且无松动；2）保温杯位于指定位置且直立稳定；3）台面无杯盖相关散落部件。",
    "normalized": {
      "taskId": "vn-import-000989",
      "title": "拧紧保温杯杯盖",
      "description": "把保温杯杯盖旋紧并把保温杯放回指定位置。",
      "material": "保温杯杯盖",
      "sop": ""
    },
    "materialCandidates": [
      "保温杯杯盖"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000990",
    "sourceSheet": "卧室A",
    "rowNumber": 35,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "套上枕套",
    "description": "把枕头重新套上枕套并抚平褶皱。",
    "taskGoal": "1) 枕套完全覆盖枕头且开口收拢；2) 枕套表面无明显翻卷或大褶皱；3) 床面无枕套以外的多余物体残留。",
    "normalized": {
      "taskId": "vn-import-000990",
      "title": "套上枕套",
      "description": "把枕头重新套上枕套并抚平褶皱。",
      "material": "套上枕套",
      "sop": ""
    },
    "materialCandidates": [
      "套上枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000991",
    "sourceSheet": "卧室A",
    "rowNumber": 36,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "装入首饰托盘",
    "description": "把散放的首饰集中放入首饰托盘中。",
    "taskGoal": "1) 目标首饰全部位于首饰托盘内；2) 台面无目标首饰残留；3) 托盘内不包含非首饰杂物。",
    "normalized": {
      "taskId": "vn-import-000991",
      "title": "装入首饰托盘",
      "description": "把散放的首饰集中放入首饰托盘中。",
      "material": "装入首饰托盘",
      "sop": ""
    },
    "materialCandidates": [
      "装入首饰托盘"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000992",
    "sourceSheet": "卧室A",
    "rowNumber": 37,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "复位抽屉关闭",
    "description": "把打开的抽屉推回并关到完全闭合。",
    "taskGoal": "1) 抽屉完全闭合且不露缝；2) 抽屉把手处无遮挡；3) 抽屉前方通行区域无多余物体阻挡。",
    "normalized": {
      "taskId": "vn-import-000992",
      "title": "复位抽屉关闭",
      "description": "把打开的抽屉推回并关到完全闭合。",
      "material": "复位抽屉",
      "sop": ""
    },
    "materialCandidates": [
      "复位抽屉"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000993",
    "sourceSheet": "卧室A",
    "rowNumber": 38,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "擦拭门闩把手",
    "description": "把门闩和门把上的污渍擦干净。",
    "taskGoal": "1) 门闩与门把无可见污渍；2) 门附近无清洁布残留；3) 门口通行区域无多余物体堆放。",
    "normalized": {
      "taskId": "vn-import-000993",
      "title": "擦拭门闩把手",
      "description": "把门闩和门把上的污渍擦干净。",
      "material": "门闩手",
      "sop": ""
    },
    "materialCandidates": [
      "门闩手"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000994",
    "sourceSheet": "卧室A",
    "rowNumber": 39,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "折叠收纳T恤",
    "description": "把散乱的T恤折叠好并放入抽屉。",
    "taskGoal": "1) 所有T恤均被折叠整齐并位于抽屉内; 2) 床面或椅面上无散落衣物残留",
    "normalized": {
      "taskId": "vn-import-000994",
      "title": "折叠收纳T恤",
      "description": "把散乱的T恤折叠好并放入抽屉。",
      "material": "T恤",
      "sop": ""
    },
    "materialCandidates": [
      "T恤"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000995",
    "sourceSheet": "卧室A",
    "rowNumber": 40,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "更换整理枕套",
    "description": "把枕头套上干净枕套并放回床头。",
    "taskGoal": "1) 枕套完整包覆枕头且开口收拢; 2) 枕头放回床头区域并对齐; 3) 床面无散落枕套或布料残留",
    "normalized": {
      "taskId": "vn-import-000995",
      "title": "更换整理枕套",
      "description": "把枕头套上干净枕套并放回床头。",
      "material": "枕套",
      "sop": ""
    },
    "materialCandidates": [
      "枕套"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000996",
    "sourceSheet": "卧室A",
    "rowNumber": 41,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "整理收纳首饰",
    "description": "把首饰分类放入首饰盒并合上盒盖。",
    "taskGoal": "1) 首饰按类别放入首饰盒内且盒盖闭合; 2) 梳妆台台面无散落首饰残留",
    "normalized": {
      "taskId": "vn-import-000996",
      "title": "整理收纳首饰",
      "description": "把首饰分类放入首饰盒并合上盒盖。",
      "material": "首饰",
      "sop": ""
    },
    "materialCandidates": [
      "首饰"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000997",
    "sourceSheet": "卧室A",
    "rowNumber": 42,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "擦拭床头板",
    "description": "把床头板表面的灰尘和手印擦掉。",
    "taskGoal": "1) 床头板表面无可见灰尘和手印；2) 床边区域无清洁布等额外物体残留；3) 床边可用区域无多余物体遮挡。",
    "normalized": {
      "taskId": "vn-import-000997",
      "title": "擦拭床头板",
      "description": "把床头板表面的灰尘和手印擦掉。",
      "material": "床头板",
      "sop": ""
    },
    "materialCandidates": [
      "床头板"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000998",
    "sourceSheet": "卧室A",
    "rowNumber": 43,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "关闭插线板开关",
    "description": "按下插线板的大开关并保持关闭。",
    "taskGoal": "1) 插线板处于关闭状态；2) 开关处于关闭位置；3) 通行区域无多余线缆拖曳。",
    "normalized": {
      "taskId": "vn-import-000998",
      "title": "关闭插线板开关",
      "description": "按下插线板的大开关并保持关闭。",
      "material": "插线板开关",
      "sop": ""
    },
    "materialCandidates": [
      "插线板开关"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  },
  {
    "id": "vn-import-000999",
    "sourceSheet": "卧室A",
    "rowNumber": 44,
    "group": "duplicate",
    "space": "卧室",
    "taskName": "清理床边纸屑",
    "description": "把床边纸屑拾起并投放到垃圾桶。",
    "taskGoal": "1) 纸屑全部位于垃圾桶内；2) 床边地面无纸屑残留；3) 垃圾桶周围地面无纸屑散落。",
    "normalized": {
      "taskId": "vn-import-000999",
      "title": "清理床边纸屑",
      "description": "把床边纸屑拾起并投放到垃圾桶。",
      "material": "床边纸屑",
      "sop": ""
    },
    "materialCandidates": [
      "床边纸屑"
    ],
    "materialStatus": "已匹配",
    "fieldStatus": "通过",
    "duplicateHint": "疑似与已导入任务名称重复"
  }
];
