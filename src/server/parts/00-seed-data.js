var Ye = {
  templates: [{
    id: "tpl-docs",
    title: "\u6536\u96C6\u62A4\u7167\u3001\u6210\u7EE9\u5355\u4E0E\u8BED\u8A00\u6210\u7EE9\u5355",
    category: "materials",
    scope: "student",
    cond: "all",
    offset: -35,
    effect: "",
    after: [],
    active: !0
  }, {
    id: "tpl-account",
    title: "\u6CE8\u518C\u7533\u8BF7\u5E73\u53F0\u8D26\u53F7\u5E76\u6838\u5BF9\u4E2A\u4EBA\u4FE1\u606F",
    category: "submission",
    scope: "submission",
    cond: "all",
    offset: -40,
    effect: "",
    after: [],
    active: !0
  }, {
    id: "tpl-ref",
    title: "\u9080\u8BF7\u63A8\u8350\u4EBA\u5E76\u8DDF\u8FDB\u63D0\u4EA4",
    category: "materials",
    scope: "submission",
    cond: "all",
    offset: -21,
    effect: "",
    after: [],
    active: !0
  }, {
    id: "tpl-submit",
    title: "\u590D\u6838\u7533\u8BF7\u8868\u5E76\u6B63\u5F0F\u63D0\u4EA4",
    category: "submission",
    scope: "submission",
    cond: "all",
    offset: -5,
    effect: "submission:submitted",
    after: ["tpl-account", "tpl-ref", "tpl-docs"],
    active: !0
  }, {
    id: "tpl-received",
    title: "\u786E\u8BA4\u5B66\u6821\u5DF2\u6536\u5230\u7533\u8BF7",
    category: "submission",
    scope: "submission",
    cond: "all",
    offset: 10,
    effect: "submission:received",
    after: ["tpl-submit"],
    active: !0
  }, {
    id: "tpl-rep",
    title: "\u786E\u5B9A\u672C\u6821\u66F2\u76EE / \u4F5C\u54C1\u5E76\u5B89\u6392\u5F55\u5236",
    category: "audition",
    scope: "application",
    cond: "media",
    offset: -30,
    effect: "",
    after: [],
    active: !0
  }, {
    id: "tpl-teacher",
    title: "\u4E13\u4E1A\u8001\u5E08\u5BA1\u6838\u672C\u6821\u5F55\u50CF / \u4F5C\u54C1\uFF08\u987E\u95EE\u767B\u8BB0\u610F\u89C1\uFF09",
    category: "audition",
    scope: "application",
    cond: "media",
    offset: -14,
    effect: "",
    after: ["tpl-rep"],
    active: !0
  }, {
    id: "tpl-upload",
    title: "\u4E0A\u4F20\u672C\u6821\u5F55\u50CF / \u4F5C\u54C1\u96C6",
    category: "audition",
    scope: "application",
    cond: "media",
    offset: -3,
    effect: "round:submitted",
    after: ["tpl-teacher"],
    active: !0
  }, {
    id: "tpl-live",
    title: "\u51C6\u5907\u73B0\u573A / \u7EBF\u4E0A\u8003\u8BD5\uFF08\u884C\u7A0B\u3001\u4F34\u594F\u3001\u5F69\u6392\uFF09",
    category: "audition",
    scope: "application",
    cond: "live",
    offset: -10,
    effect: "",
    after: [],
    active: !0
  }, {
    id: "tpl-offer",
    title: "\u8DDF\u8FDB\u5F55\u53D6\u7ED3\u679C\u4E0E Offer \u6761\u4EF6",
    category: "offer",
    scope: "application",
    cond: "all",
    offset: 75,
    effect: "",
    after: [],
    active: !0
  }],
  reqdb: {
    "format": "fantasme-reqdb",
    "version": 2,
    "exportedAt": "2026-10-17",
    "taxonomy": {
      "version": 3,
      "levels": [
        {
          "id": "UG",
          "zh": "本科",
          "en": "Undergraduate"
        },
        {
          "id": "PG",
          "zh": "研究生",
          "en": "Postgraduate"
        }
      ],
      "countries": [
        {
          "id": "UK",
          "zh": "英国",
          "en": "United Kingdom"
        },
        {
          "id": "US",
          "zh": "美国",
          "en": "United States"
        },
        {
          "id": "DE",
          "zh": "德国",
          "en": "Germany"
        },
        {
          "id": "AT",
          "zh": "奥地利",
          "en": "Austria"
        },
        {
          "id": "IT",
          "zh": "意大利",
          "en": "Italy"
        }
      ],
      "groups": [
        {
          "id": "classical",
          "zh": "古典",
          "en": "Classical"
        },
        {
          "id": "jazz",
          "zh": "爵士",
          "en": "Jazz"
        },
        {
          "id": "pop",
          "zh": "流行 / 当代",
          "en": "Popular & Contemporary"
        },
        {
          "id": "other",
          "zh": "其他方向",
          "en": "Other Fields"
        }
      ],
      "majors": [
        {
          "id": "piano",
          "group": "classical",
          "zh": "古典钢琴",
          "en": "Piano"
        },
        {
          "id": "voice",
          "group": "classical",
          "zh": "古典声乐",
          "en": "Classical Voice"
        },
        {
          "id": "violin",
          "group": "classical",
          "sub": "strings",
          "zh": "小提琴",
          "en": "Violin"
        },
        {
          "id": "viola",
          "group": "classical",
          "sub": "strings",
          "zh": "中提琴",
          "en": "Viola"
        },
        {
          "id": "cello",
          "group": "classical",
          "sub": "strings",
          "zh": "大提琴",
          "en": "Cello"
        },
        {
          "id": "doublebass",
          "group": "classical",
          "sub": "strings",
          "zh": "低音提琴",
          "en": "Double Bass"
        },
        {
          "id": "collab",
          "group": "classical",
          "zh": "钢琴伴奏 / 艺术指导",
          "en": "Collaborative Piano"
        },
        {
          "id": "composition",
          "group": "classical",
          "zh": "古典作曲",
          "en": "Composition"
        },
        {
          "id": "jazzvoice",
          "group": "jazz",
          "zh": "爵士演唱",
          "en": "Jazz Voice"
        },
        {
          "id": "jazzinst",
          "group": "jazz",
          "zh": "爵士器乐",
          "en": "Jazz Instruments"
        },
        {
          "id": "popvoice",
          "group": "pop",
          "zh": "流行演唱",
          "en": "Popular Voice"
        },
        {
          "id": "popinst",
          "group": "pop",
          "zh": "流行器乐",
          "en": "Popular Instruments"
        },
        {
          "id": "songwriting",
          "group": "pop",
          "zh": "词曲创作",
          "en": "Songwriting"
        },
        {
          "id": "production",
          "group": "pop",
          "zh": "音乐制作",
          "en": "Music Production"
        },
        {
          "id": "musictech",
          "group": "pop",
          "zh": "音乐科技",
          "en": "Music Technology"
        },
        {
          "id": "filmscoring",
          "group": "other",
          "zh": "电影音乐",
          "en": "Film Scoring"
        },
        {
          "id": "musicaltheatre",
          "group": "other",
          "zh": "音乐剧",
          "en": "Musical Theatre"
        },
        {
          "id": "musiced",
          "group": "other",
          "zh": "音乐教育",
          "en": "Music Education"
        },
        {
          "id": "musicbiz",
          "group": "other",
          "zh": "音乐商业",
          "en": "Music Business"
        }
      ],
      "cats": [
        {
          "id": "academic",
          "zh": "学术要求",
          "en": "Academic Entry Requirements"
        },
        {
          "id": "english",
          "zh": "语言要求",
          "en": "English Language Requirements"
        },
        {
          "id": "audition",
          "zh": "考试要求",
          "en": "Audition Requirements"
        },
        {
          "id": "portfolio",
          "zh": "作品集要求",
          "en": "Portfolio Requirements"
        },
        {
          "id": "process",
          "zh": "申请流程与截止",
          "en": "Application & Deadlines"
        },
        {
          "id": "fees",
          "zh": "学费与费用",
          "en": "Tuition & Fees"
        }
      ],
      "stages": [
        {
          "id": "all",
          "zh": "各轮通用",
          "en": "All rounds"
        },
        {
          "id": "pre",
          "zh": "第一轮 · 预审提交",
          "en": "Round 1 · Pre-screening"
        },
        {
          "id": "rec",
          "zh": "录像考试",
          "en": "Recorded audition"
        },
        {
          "id": "live",
          "zh": "现场考试",
          "en": "In-person audition"
        },
        {
          "id": "online",
          "zh": "线上考试 / 面试",
          "en": "Online audition / interview"
        }
      ],
      "platforms": [
        {
          "id": "ucas_conservatoires",
          "name": "UCAS Conservatoires",
          "zh": "英国音乐学院主网申",
          "kind": "shared",
          "url": "https://www.ucas.com/conservatoires",
          "hint": ""
        },
        {
          "id": "ucas_ug",
          "name": "UCAS Undergraduate",
          "zh": "英国综合大学本科",
          "kind": "shared",
          "url": "https://www.ucas.com",
          "hint": ""
        },
        {
          "id": "common_app",
          "name": "Common App",
          "zh": "美国本科通用网申",
          "kind": "shared",
          "url": "https://apply.commonapp.org",
          "hint": ""
        },
        {
          "id": "acceptd",
          "name": "Acceptd",
          "zh": "音乐预审与作品集平台",
          "kind": "media",
          "url": "https://app.getacceptd.com",
          "hint": ""
        },
        {
          "id": "slideroom",
          "name": "SlideRoom",
          "zh": "艺术与音乐作品集平台",
          "kind": "media",
          "url": "https://www.slideroom.com",
          "hint": ""
        },
        {
          "id": "embark",
          "name": "Embark",
          "zh": "院校预审与面试系统",
          "kind": "media",
          "url": "https://app.embark.com",
          "hint": ""
        },
        {
          "id": "decision_desk",
          "name": "DecisionDesk",
          "zh": "院校媒体评审平台",
          "kind": "media",
          "url": "https://www.decisiondesk.com",
          "hint": ""
        },
        {
          "id": "school_portal",
          "name": "学校官网网申",
          "zh": "院校自有申请系统",
          "kind": "direct",
          "url": "",
          "hint": ""
        },
        {
          "id": "direct",
          "name": "学校直申",
          "zh": "院校官网直申",
          "kind": "direct",
          "url": "",
          "hint": ""
        },
        {
          "id": "other",
          "name": "其他平台",
          "zh": "其他申请渠道",
          "kind": "other",
          "url": "",
          "hint": ""
        }
      ]
    },
    "schools": [
      {
        "id": "rcm",
        "order": 1,
        "country": "UK",
        "abbr": "RCM",
        "zh": "皇家音乐学院",
        "en": "Royal College of Music",
        "city_zh": "伦敦",
        "city_en": "London",
        "web": "https://www.rcm.ac.uk",
        "system": "UCAS Conservatoires · Acceptd",
        "china": "北京、上海设现场考点（2027 入学：上海 2026 年 10 月 30–31 日，北京 11 月 3–4 日）",
        "verified": "2026-09-21",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "notOffered": {
          "UG:collab": "本科阶段不设钢琴伴奏方向，仅研究生开设 Collaborative Piano。",
          "ALL:@pop": "RCM 为纯古典音乐学院，本科与研究生均未开设流行 / 当代方向；声乐系明确不接受流行曲目。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ]
      },
      {
        "id": "ram",
        "order": 2,
        "country": "UK",
        "abbr": "RAM",
        "zh": "英国皇家音乐学院",
        "en": "Royal Academy of Music",
        "city_zh": "伦敦",
        "city_en": "London",
        "web": "https://www.ram.ac.uk",
        "system": "UCAS Conservatoires · Acceptd",
        "china": "无中国大陆现场考点，中国考生走视频申请",
        "verified": "2026-09-21",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "notOffered": {
          "UG:collab": "本科阶段不设钢琴伴奏方向；研究生阶段开设，RAM 称为 Ensemble Piano。",
          "ALL:@pop": "RAM 未开设流行 / 商业声乐、词曲创作、音乐制作、音乐科技学位；仅有 Jazz Voice（爵士声乐），属爵士方向。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "@strings"
            ],
            "d": "2026-10-02"
          },
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ]
      },
      {
        "id": "guildhall",
        "order": 3,
        "country": "UK",
        "abbr": "Guildhall",
        "zh": "市政厅音乐与戏剧学院",
        "en": "Guildhall School of Music & Drama",
        "city_zh": "伦敦",
        "city_en": "London",
        "web": "https://www.gsmd.ac.uk",
        "system": "Guildhall 自有直申系统（非 UCAS）",
        "china": "青岛现场考点（2026 年 11 月 14 日，梅纽因学校），另有香港、首尔、东京",
        "verified": "2026-09-21",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "songwriting",
            "jazzvoice",
            "jazzinst"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "songwriting",
            "jazzvoice",
            "jazzinst"
          ]
        },
        "related": {
          "UG": [
            "musictech"
          ],
          "PG": [
            "musictech"
          ]
        },
        "notOffered": {
          "UG:collab": "本科阶段不设钢琴伴奏方向，仅研究生（MMus / MPerf、Advanced Certificate、Advanced Artist Diploma）开设。",
          "ALL:popvoice": "无流行 / 商业声乐学位；爵士声乐（Jazz Vocals）在 Jazz 方向，见“爵士演唱”。",
          "ALL:popinst": "无流行器乐学位；爵士器乐在 Jazz 方向，见“爵士器乐”。",
          "ALL:musictech": "无独立音乐科技学位；相关内容在 Electronic & Produced Music 方向中。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "production",
              "songwriting",
              "musictech"
            ],
            "d": "2027-01-05",
            "p": "Electronic & Produced Music",
            "pen": "Electronic & Produced Music"
          },
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ],
        "updated": "2026-10-17"
      },
      {
        "id": "rncm",
        "order": 4,
        "country": "UK",
        "abbr": "RNCM",
        "zh": "皇家北方音乐学院",
        "en": "Royal Northern College of Music",
        "city_zh": "曼彻斯特",
        "city_en": "Manchester",
        "web": "https://www.rncm.ac.uk",
        "system": "UCAS Conservatoires · Acceptd",
        "china": "无中国大陆现场考点，以录像 + 线上面试为主",
        "verified": "2026-09-21",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "popvoice",
            "popinst",
            "songwriting",
            "production"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "popvoice",
            "popinst",
            "songwriting",
            "production"
          ]
        },
        "notOffered": {
          "UG:collab": "本科阶段不设钢琴伴奏方向，仅研究生开设（Collaborative Piano / Répétiteurs）。",
          "UG:musictech": "无独立音乐科技学位；录音、制作相关内容在 BMus Popular Music 的 Production 主修中。",
          "PG:musictech": "无独立音乐科技学位；可考虑 Popular Music 研究生的 Production 方向。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ]
      },
      {
        "id": "rcs",
        "order": 5,
        "country": "UK",
        "abbr": "RCS",
        "zh": "苏格兰皇家音乐学院",
        "en": "Royal Conservatoire of Scotland",
        "city_zh": "格拉斯哥",
        "city_en": "Glasgow",
        "web": "https://www.rcs.ac.uk",
        "system": "UCAS Conservatoires (R58) · Acceptd",
        "china": "青岛现场考点（2026 年 11 月 18–20 日）",
        "verified": "2026-09-21",
        "cycle": "2027/28 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "notOffered": {
          "UG:collab": "本科阶段不设钢琴伴奏方向，仅研究生开设 MMus / MA Collaborative Piano（另有 Repetiteurship）。",
          "ALL:@pop": "RCS 未开设流行声乐、词曲创作、音乐制作或音乐科技学位；当代相关方向只有 Jazz 与苏格兰传统音乐，Musical Theatre 属戏剧学院。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "piano",
              "collab"
            ],
            "d": "2026-10-01",
            "p": "键盘 / 钢琴伴奏统一截止",
            "pen": "Keyboard / Collaborative Piano"
          },
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "国际申请者；参加青岛 / 新加坡 / 首尔考点须于 2026 年 10 月 1 日前提交预审录像",
            "pen": "International applicants; for the Qingdao / Singapore / Seoul centres the pre-screening video is due 1 October 2026"
          }
        ]
      },
      {
        "id": "rbc",
        "order": 6,
        "country": "UK",
        "abbr": "RBC",
        "zh": "伯明翰皇家音乐学院",
        "en": "Royal Birmingham Conservatoire",
        "city_zh": "伯明翰",
        "city_en": "Birmingham",
        "web": "https://www.bcu.ac.uk/conservatoire",
        "system": "UCAS Conservatoires (B34) · YouTube/Vimeo 录像",
        "china": "官网提及中国大陆现场审核点，场次以官网通知为准；也可线上审核",
        "verified": "2026-09-21",
        "cycle": "2027/28 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "musictech",
            "jazzvoice",
            "jazzinst"
          ],
          "PG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "musictech",
            "jazzvoice",
            "jazzinst"
          ]
        },
        "related": {
          "UG": [
            "songwriting"
          ],
          "PG": [
            "collab",
            "songwriting"
          ]
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏方向。",
          "PG:collab": "无独立 MMus Collaborative Piano；仅在 Post-Masters 的 AdvPgDip Professional Performance 下设 Collaborative Piano 与 Opera Répétiteurship 专修方向。",
          "ALL:songwriting": "无词曲创作学位；最接近的是 Composition（作曲）主修，任意风格作品集。",
          "ALL:popvoice": "无流行声乐学位；声乐系为纯古典 / 歌剧路线，爵士声乐在 Jazz 系，见“爵士演唱”。",
          "ALL:popinst": "无流行器乐学位；爵士器乐在 Jazz 系，见“爵士器乐”。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01",
            "p": "平等考虑截止",
            "pen": "Equal consideration"
          }
        ],
        "updated": "2026-10-17"
      },
      {
        "id": "trinity",
        "order": 7,
        "country": "UK",
        "abbr": "Trinity Laban",
        "zh": "圣三一拉邦音乐舞蹈学院",
        "en": "Trinity Laban Conservatoire of Music and Dance",
        "city_zh": "伦敦",
        "city_en": "London",
        "web": "https://www.trinitylaban.ac.uk",
        "system": "UCAS Conservatoires (T75) · Embark",
        "china": "无中国大陆现场考点，以录像（Embark）为主",
        "verified": "2026-09-21",
        "cycle": "2027/28 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "songwriting"
          ]
        },
        "related": {
          "UG": [
            "popvoice",
            "popinst",
            "songwriting",
            "production",
            "musictech"
          ],
          "PG": []
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏方向；研究生 MMus 设 Collaborative Piano pathway。",
          "UG:@pop": "无单独的流行声乐、词曲创作、制作或音乐科技本科；统一通过 BA (Hons) Music Performance and Industry 入学，课程融合演出、制作、唱作与音乐产业。",
          "PG:popvoice": "研究生阶段无流行声乐学位。",
          "PG:popinst": "研究生阶段无流行器乐学位。",
          "PG:production": "无独立音乐制作研究生学位。",
          "PG:musictech": "无独立音乐科技研究生学位。"
        },
        "deadlines": [
          {
            "lv": "PG",
            "mj": [
              "songwriting"
            ],
            "d": "",
            "p": "MA Songwriting 时间线独立，待官网公布",
            "pen": "MA Songwriting: separate timeline, to be announced"
          },
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ]
      },
      {
        "id": "rwcmd",
        "order": 8,
        "country": "UK",
        "abbr": "RWCMD",
        "zh": "威尔士皇家音乐与戏剧学院",
        "en": "Royal Welsh College of Music & Drama",
        "city_zh": "卡迪夫",
        "city_en": "Cardiff",
        "web": "https://www.rwcmd.ac.uk",
        "system": "UCAS Conservatoires (R59) · Acceptd",
        "china": "上海、成都、广州、北京现场考点（2026 年 10 月 24 日–11 月 6 日）",
        "verified": "2026-09-21",
        "cycle": "2027/28 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "related": {
          "UG": [
            "musictech"
          ],
          "PG": [
            "musictech"
          ]
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏方向；研究生开设 MMus Collaborative Piano。",
          "ALL:musictech": "无独立音乐科技学位；Composition and Creative Music Technology 是作曲学位下的教学方向，须走作曲申请通道（作品集 + 线上面试）。",
          "ALL:production": "无音乐制作学位；MA Sound Design & Production 属剧场声音设计方向，不对口流行音乐制作。",
          "ALL:popvoice": "无流行声乐学位；仅有 BMus / MA Jazz 作为背景参考。",
          "ALL:popinst": "无流行器乐学位；仅有 BMus / MA Jazz 作为背景参考。",
          "ALL:songwriting": "无词曲创作学位。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-10-01"
          }
        ]
      },
      {
        "id": "leeds",
        "order": 9,
        "country": "UK",
        "abbr": "Leeds Conservatoire",
        "zh": "利兹音乐学院",
        "en": "Leeds Conservatoire",
        "city_zh": "利兹",
        "city_en": "Leeds",
        "web": "https://www.leedsconservatoire.ac.uk",
        "system": "UCAS Conservatoires / UCAS Undergraduate · Acceptd",
        "china": "无中国大陆现场考点，以线上提交 / 面试为主；考试免费",
        "verified": "2026-09-21",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "collab",
            "popvoice",
            "popinst",
            "songwriting",
            "production",
            "musictech"
          ],
          "PG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "popvoice",
            "popinst",
            "songwriting",
            "production",
            "musictech"
          ]
        },
        "notOffered": {
          "PG:collab": "MA Music (Classical) 考试指南只列 Performer 与 Conductor，未见 Repetiteur / 钢琴伴奏条款，研究生是否开设须向招生办确认（hello@leedsconservatoire.ac.uk）。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "",
            "p": "官网未公布 2027/28 截止日期，以 UCAS 日历为准",
            "pen": "Not yet published; follow the UCAS calendar"
          }
        ]
      },
      {
        "id": "juilliard",
        "order": 1,
        "country": "US",
        "abbr": "Juilliard",
        "zh": "茱莉亚学院",
        "en": "The Juilliard School",
        "city_zh": "纽约",
        "city_en": "New York",
        "web": "https://www.juilliard.edu",
        "system": "Juilliard 自有申请系统（apply.juilliard.edu）· 预审录像在申请系统内上传",
        "china": "无中国考点：所有本库专业须先交预审录像，通过后只在纽约校园现场考试，不接受录像考试（Video auditions are not accepted）。天津茱莉亚（Tianjin Juilliard）为独立的研究生项目，另行申请，未收入本条。",
        "verified": "2026-10-17",
        "cycle": "Fall 2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "jazzinst"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "jazzvoice",
            "jazzinst"
          ]
        },
        "related": {
          "UG": [],
          "PG": []
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏；Collaborative Piano 只开设研究生阶段的 MM、Graduate Diploma、Artist Diploma、DMA（MM 与 GD 分器乐、声乐两个方向）。",
          "UG:jazzvoice": "本科没有爵士声乐；Jazz Voice 只开设研究生阶段的 MM 和 Artist Diploma。",
          "ALL:popvoice": "无流行 / 商业声乐学位。爵士声乐 Jazz Voice（研究生 MM / Artist Diploma）见“爵士演唱”。",
          "ALL:popinst": "无流行器乐学位。爵士器乐 Jazz Studies（BM / MM / Artist Diploma）见“爵士器乐”。",
          "ALL:songwriting": "无词曲创作学位；有 Composition（作曲）专业，见“古典作曲”（资料待收录）。",
          "ALL:production": "无音乐制作学位。官网提到 Center for Innovation in the Arts 教学生用新技术创作和演出，但不是学位专业。",
          "ALL:musictech": "无音乐科技学位。官网提到 Center for Innovation in the Arts 教学生用新技术创作和演出，但不是学位专业。"
        },
        "deadlines": [
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "UG",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "BM · 申请与预审录像同日截止",
            "pen": "BM; application and prescreening due the same day"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "MM / Graduate Diploma / Artist Diploma · 申请与预审录像同日截止",
            "pen": "MM / Graduate Diploma / Artist Diploma; application and prescreening due the same day"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "*"
            ],
            "d": "2026-12-02",
            "p": "DMA：项目页写 12 月 2 日，招生总页写所有音乐学位 12 月 1 日 ⚠️存疑，建议按 12 月 1 日提交",
            "pen": "DMA: program pages say December 2; the admissions overview says December 1 for all music degrees"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "voice"
            ],
            "d": "2026-11-02",
            "p": "Artist Diploma in Opera Studies（歌剧艺术家文凭）",
            "pen": "Artist Diploma in Opera Studies"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "voice"
            ],
            "d": "2026-12-01",
            "p": "MM / Graduate Diploma 声乐",
            "pen": "MM / Graduate Diploma Voice"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "voice"
            ],
            "d": "2026-12-02",
            "p": "DMA 声乐：项目页写 12 月 2 日，招生总页写 12 月 1 日 ⚠️存疑",
            "pen": "DMA Voice: program page says December 2; admissions overview says December 1"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2026-12-01",
            "p": "Jazz Studies MM / Artist Diploma · 申请与预审录像同日截止",
            "pen": "Jazz Studies MM / Artist Diploma; application and prescreening due the same day"
          }
        ]
      },
      {
        "id": "nec",
        "order": 3,
        "country": "US",
        "abbr": "NEC",
        "zh": "新英格兰音乐学院",
        "en": "New England Conservatory",
        "city_zh": "波士顿",
        "city_en": "Boston",
        "web": "https://necmusic.edu",
        "system": "NEC 自有申请系统（apply.necmusic.edu）· 预审录像在申请系统内上传",
        "china": "无中国考点：所有专业先交预审录像（12 月 1 日截止）；通过后到波士顿 NEC 现场考试，或在部分项目中提交最终录像考试——录像考试只对居住地距 NEC 500 英里以外的申请人开放（在中国居住即满足距离条件），2027 年 2 月 1 日截止。声乐、DMA（弦乐等）与 Artist Diploma 页面未提供录像考试选项。",
        "verified": "2026-10-17",
        "cycle": "Fall 2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "jazzvoice",
            "jazzinst"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "jazzvoice",
            "jazzinst"
          ]
        },
        "related": {
          "UG": [
            "popvoice",
            "popinst",
            "songwriting"
          ],
          "PG": [
            "popvoice",
            "popinst",
            "songwriting"
          ]
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏专业；钢琴本科生可走 5 年制 Piano + Collaborative Piano 双学位（BM 钢琴 + MM 钢琴伴奏），须先以普通钢琴专业申请、被钢琴系录取，并在申请中注明意向、附一段说明视频。",
          "ALL:production": "无音乐制作学位。本科生可在主修之外选修 Music Technology Concentration（含录音 / 混音等方向的自选课程组合），不是独立专业。",
          "ALL:musictech": "无音乐科技学位。本科生可在主修之外选修 Music Technology Concentration（电子与多媒体演出、新媒体配乐、合成、录音 / 混音、算法音乐等），由学生与导师共同设计，不是独立专业；研究生阶段未见该方向。"
        },
        "deadlines": [
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "UG",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "BM / 本科文凭 / 本科表演证书 · 网申与预审录像截止",
            "pen": "Application and prescreening video due"
          },
          {
            "k": "rec",
            "lv": "UG",
            "mj": [
              "*"
            ],
            "d": "2027-02-01",
            "p": "最终录像考试截止（仅部分项目、通过预审且居住 500 英里外者）",
            "pen": "Video auditions due for approved applicants (certain programs, applicants living outside a 500-mile radius)"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "MM / GD / GPC / AD / DMA · 网申与预审录像截止",
            "pen": "Application and prescreening video due"
          },
          {
            "k": "rec",
            "lv": "PG",
            "mj": [
              "*"
            ],
            "d": "2027-02-01",
            "p": "最终录像考试截止（仅部分项目、通过预审且居住 500 英里外者；DMA 弦乐与 AD 不接受录像）",
            "pen": "Video auditions due for approved applicants (certain programs only)"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "UG",
            "mj": [
              "voice"
            ],
            "d": "2026-12-01",
            "p": "声乐 · 网申与预审录像截止（声乐页面未提供录像考试选项）",
            "pen": "Application and prescreening video due"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "voice"
            ],
            "d": "2026-12-01",
            "p": "声乐 · 网申与预审录像截止（声乐页面未提供录像考试选项）",
            "pen": "Application and prescreening video due"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "UG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2026-12-01",
            "p": "Jazz Studies · 网申与预审录像截止",
            "pen": "Jazz Studies: application and prescreening due"
          },
          {
            "k": "rec",
            "lv": "UG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2027-02-01",
            "p": "最终录像考试截止（受邀者；招生日程统一写 2 月 1 日，本科爵士页面未单独写）",
            "pen": "Video auditions due for approved applicants (key-dates list)"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2026-12-01",
            "p": "Jazz Studies · 网申与预审录像截止",
            "pen": "Jazz Studies: application and prescreening due"
          },
          {
            "k": "rec",
            "lv": "PG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2027-02-03",
            "p": "Jazz 研究生最终录像考试截止：爵士页面写 2 月 3 日，招生日程写 2 月 1 日 ⚠️存疑，建议按 2 月 1 日",
            "pen": "Jazz graduate final recorded auditions: the Jazz page says February 3; the key-dates list says February 1"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "UG",
            "mj": [
              "popvoice",
              "popinst",
              "songwriting"
            ],
            "d": "2026-12-01",
            "p": "CMA（相近方向）· 网申与预审录像截止",
            "pen": "CMA (related): application and prescreening due"
          },
          {
            "k": "rec",
            "lv": "UG",
            "mj": [
              "popvoice",
              "popinst",
              "songwriting"
            ],
            "d": "2027-02-01",
            "p": "CMA 最终录像考试截止（受邀者）",
            "pen": "CMA final recorded audition due"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "popvoice",
              "popinst",
              "songwriting"
            ],
            "d": "2026-12-01",
            "p": "CMA（相近方向）· 网申与预审录像截止",
            "pen": "CMA (related): application and prescreening due"
          },
          {
            "k": "rec",
            "lv": "PG",
            "mj": [
              "popvoice",
              "popinst",
              "songwriting"
            ],
            "d": "2027-02-01",
            "p": "CMA 最终录像考试截止（受邀者）",
            "pen": "CMA final audition video recordings due February 1"
          }
        ]
      },
      {
        "id": "berklee",
        "order": 21,
        "country": "US",
        "abbr": "Berklee",
        "zh": "伯克利音乐学院（波士顿本校）",
        "en": "Berklee College of Music",
        "city_zh": "波士顿",
        "city_en": "Boston",
        "web": "https://college.berklee.edu",
        "system": "Berklee 自有申请系统（berklee.edu/apply）· 不接受 Common App · 本科入学不分专业",
        "china": "本科有中国考点：香港 2026 年 12 月 4、5、6 日；上海 2027 年 1 月 7、8、10 日。另有亚洲时段线上考试（Zoom，美东时间晚 8:00–12:00）：2026 年 8 月 6 日、11 月 12 日、12 月 3 日，2027 年 1 月 7 日、2 月 11 日、2 月 25 日、3 月 4 日。线上与现场录取、奖学金权重相同。研究生：Global Jazz MM 为作品集录像 + 受邀面试；Music Education MM 为 Kira 自录预审面试 + 线上考试与面试。",
        "verified": "2026-10-17",
        "cycle": "Fall 2027 Entry",
        "offers": {
          "UG": [
            "popvoice",
            "popinst",
            "songwriting",
            "production",
            "musictech",
            "jazzvoice",
            "jazzinst",
            "composition",
            "filmscoring",
            "musiced",
            "musicbiz"
          ],
          "PG": [
            "jazzvoice",
            "jazzinst",
            "musiced"
          ]
        },
        "related": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": []
        },
        "notOffered": {
          "UG:collab": "无钢琴伴奏专业。Berklee 专业列表中没有古典演奏 / 钢琴伴奏专业；钢琴可作为主修乐器（principal instrument）在 Performance 等专业学习。",
          "UG:musicaltheatre": "BM / BA 专业列表中没有音乐剧专业。",
          "PG:@classical": "伯克利音乐学院波士顿本校的研究生只开设 Global Jazz（MM）和 Music Education（MM / 研究生证书），没有古典演奏或作曲研究生项目。同属 Berklee 的 Boston Conservatory at Berklee 是独立申请的学校（本库第 09 所，另行收录）。",
          "PG:popvoice": "波士顿本校研究生不设流行演唱；爵士演唱见 MM in Global Jazz（“爵士演唱”）。",
          "PG:popinst": "波士顿本校研究生不设流行器乐；爵士器乐见 MM in Global Jazz（“爵士器乐”）。",
          "PG:filmscoring": "波士顿本校研究生不设。瓦伦西亚校区有 MM in Scoring for Film, Television, and Video Games，作为独立学校另行收录；Berklee Online 的线上硕士不收录。",
          "PG:musicaltheatre": "波士顿本校研究生不设。纽约校区 MA in Creative Media and Technology 有 Writing and Design for Musical Theater 方向，作为独立学校另行收录。",
          "PG:musicbiz": "波士顿本校研究生不设。瓦伦西亚校区有 MA in Global Entertainment and Music Business，作为独立学校另行收录；Berklee Online 的线上硕士 / MBA 不收录。",
          "PG:songwriting": "波士顿本校研究生不设。Berklee 纽约校区有 MA in Creative Media and Technology（Songwriting and Production 等方向），按 Chris 的安排作为独立学校另行收录；Berklee Online 的线上硕士不收录。",
          "PG:production": "波士顿本校研究生不设。Berklee 纽约校区（MA Creative Media and Technology：Songwriting and Production / Live Music Production and Design 方向）和西班牙瓦伦西亚校区（MM in Music Production, Technology, and Innovation 等）有相关项目，作为独立学校另行收录；Berklee Online 不收录。",
          "PG:musictech": "波士顿本校研究生不设。瓦伦西亚校区有 MM in Music Production, Technology, and Innovation，纽约校区有 MA in Creative Media and Technology，作为独立学校另行收录。"
        },
        "deadlines": [
          {
            "k": "app",
            "lv": "UG",
            "mj": [
              "*"
            ],
            "d": "2026-11-01",
            "p": "BM / 专业文凭 / BA · Early Action（非约束）网申与材料截止；1 月 31 日前出结果；11 月 1 日前申请秋季，申请费减半",
            "pen": "Early Action (nonbinding): application and supporting documents due; decisions by January 31"
          },
          {
            "k": "app",
            "lv": "UG",
            "mj": [
              "*"
            ],
            "d": "2027-01-15",
            "p": "BM / 专业文凭 / BA · Regular Action 网申与材料截止；3 月 31 日前出结果",
            "pen": "Regular Action: application and supporting documents due; decisions by March 31"
          },
          {
            "k": [
              "app",
              "pre"
            ],
            "lv": "PG",
            "mj": [
              "jazzvoice",
              "jazzinst"
            ],
            "d": "2027-01-15",
            "p": "MM in Global Jazz · 网申与作品集（视为考试）截止（无 Early Action）；3 月 31 日前出结果",
            "pen": "MM in Global Jazz: application deadline January 15 (no early action); decisions by March 31"
          },
          {
            "k": "app",
            "lv": "PG",
            "mj": [
              "musiced"
            ],
            "d": "2026-11-01",
            "p": "MM in Music Education · Early Action 网申截止（材料与预审面试 11 月 9 日；1 月 15 日前出结果）",
            "pen": "Music Education, early action: online application form due November 1"
          },
          {
            "k": [
              "pre",
              "doc"
            ],
            "lv": "PG",
            "mj": [
              "musiced"
            ],
            "d": "2026-11-09",
            "p": "Early Action · 补充材料截止（预审面试、成绩单、语言成绩等）；12 月 6 日线上考试与面试",
            "pen": "Early action: supporting documents (pre-screen, transcripts, language scores, etc.) due November 9"
          },
          {
            "k": "app",
            "lv": "PG",
            "mj": [
              "musiced"
            ],
            "d": "2027-02-15",
            "p": "MM in Music Education · Regular 网申截止（材料与预审面试 2 月 22 日）",
            "pen": "Music Education, regular admission: online application form due February 15"
          },
          {
            "k": [
              "pre",
              "doc"
            ],
            "lv": "PG",
            "mj": [
              "musiced"
            ],
            "d": "2027-02-22",
            "p": "Regular · 补充材料截止（预审面试、成绩单、语言成绩等）；3 月 27、28 日线上考试与面试；结果日期两处写法不一（3 月 31 日 / 4 月 7 日）⚠️",
            "pen": "Regular admission: supporting documents due February 22; decision date given as March 31 on the program page and April 7 on the graduate deadlines page"
          }
        ]
      },
      {
        "id": "msm",
        "order": 13,
        "country": "US",
        "abbr": "MSM",
        "zh": "曼哈顿音乐学院",
        "en": "Manhattan School of Music",
        "city_zh": "纽约",
        "city_en": "New York",
        "web": "https://www.msmnyc.edu",
        "system": "MSM Admissions Portal",
        "china": "初审提交预审视频，复试于纽约本校举行（2 月底至 3 月初 Audition Week）",
        "verified": "2026-10-15",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "related": {
          "UG": [
            "popvoice",
            "popinst",
            "songwriting"
          ],
          "PG": [
            "popvoice",
            "popinst",
            "songwriting"
          ]
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏方向，仅研究生开设 MM / PSD in Collaborative Piano。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "网申与预审视频统一截止",
            "pen": "Application & Prescreening Deadline"
          }
        ]
      },
      {
        "id": "curtis",
        "order": 14,
        "country": "US",
        "abbr": "Curtis",
        "zh": "柯蒂斯音乐学院",
        "en": "Curtis Institute of Music",
        "city_zh": "费城",
        "city_en": "Philadelphia",
        "web": "https://www.curtis.edu",
        "system": "Curtis Application · Acceptd",
        "china": "全部录取学生享全额学费奖学金；通过预审录像后须赴费城本校参加现场复试",
        "verified": "2026-10-15",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ],
          "PG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass"
          ]
        },
        "notOffered": {
          "ALL:@pop": "柯蒂斯为纯古典精英表演音乐学院，未开设任何流行、词曲或音乐制作专业。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-12-03",
            "p": "网申与预审视频截止",
            "pen": "Application & Prescreening Deadline"
          }
        ]
      },
      {
        "id": "peabody",
        "order": 15,
        "country": "US",
        "abbr": "Peabody",
        "zh": "约翰霍普金斯皮博迪音乐学院",
        "en": "Peabody Institute of The Johns Hopkins University",
        "city_zh": "巴尔的摩",
        "city_en": "Baltimore",
        "web": "https://peabody.jhu.edu",
        "system": "Peabody JHU Portal · Acceptd",
        "china": "初审提交预审视频 / 作品集，复试于巴尔的摩校区或指定线上安排进行",
        "verified": "2026-10-15",
        "cycle": "2027 Entry",
        "offers": {
          "UG": [
            "piano",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "musictech"
          ],
          "PG": [
            "piano",
            "collab",
            "voice",
            "violin",
            "viola",
            "cello",
            "doublebass",
            "production",
            "musictech"
          ]
        },
        "related": {
          "UG": [
            "popinst",
            "songwriting"
          ],
          "PG": [
            "popinst",
            "songwriting"
          ]
        },
        "notOffered": {
          "UG:collab": "本科不设钢琴伴奏方向，仅研究生开设 MM / DMA Ensemble Arts。"
        },
        "deadlines": [
          {
            "lv": "ALL",
            "mj": [
              "*"
            ],
            "d": "2026-12-01",
            "p": "常规申请与预审材料截止",
            "pen": "Regular Decision & Prescreening Deadline"
          }
        ]
      }
    ],
    "records": [
      {
        "id": "rcm-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons)",
        "zh": "- 无强制 UCAS Tariff 分数，录取以考试表现为核心依据\n- 英国学历最低线：2 门 A-level 达 E 级及以上；或 1 门 A-level（E）+ 2 门 AS-level（D、E 及以上）\n- 亦接受：3 门苏格兰 Higher（D+）、Cambridge Pre-U、BTEC Level 3 National Diploma、IB 文凭（24 分以上）、Welsh Bacc、RSL Level 3 等；国际学历有对照表，个案可咨询招生办\n- 录取者演奏水平通常相当于 ABRSM 8 级优秀（Distinction）或更高，但考级证书不是硬性前置条件；无独立乐理笔试",
        "en": "Candidates require two A levels at grade E or above, or one A Level at grade E or above and two AS levels, one at grade D and grade E and above.\nThree Scottish Higher grade passes at grade D or above; Cambridge Pre-U certificate in at least two principal subjects at P3 level or above; BTEC Level 3 National Diploma; International Baccalaureate Diploma (at least 24 points); Welsh Baccalaureate (accepted as equivalent to one A Level); RSL Level 3 Diploma for Music Practitioners; RSL Level 3 Diploma in Creative Music Industries.\nAll offers for performers and composers are made on the basis of their performance at audition, or portfolio and interview for composers.\nSuccessful applicants tend to be at a standard equivalent to distinction at ABRSM grade 8 and those who have developed further. We don't use ABRSM or other graded exams as a prerequisite for our BMus(Hons) course, as they are not available to all applicants.",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/bmus",
          "https://www.rcm.ac.uk/media/UG-Applicant-Guide-2026.pdf"
        ],
        "school": "rcm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcm-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MMus in Performance / MPerf / Artist Diploma",
        "zh": "- 须持有本科学位或国际同等学历，通常为音乐专业；非常规背景可个案考虑\n- **MMus**：另交两篇近期英文长篇写作样本（如论文 / 文章），用于评估学术英语写作\n- **MPerf**（纯演奏）：无写作样本要求",
        "en": "Candidates require an undergraduate degree or an equivalent international qualification, usually in music.\n(MMus) two recent examples of extended written work in English, such as essays. (Not required for MPerf.)\nThe RCM welcomes applicants from all backgrounds and alternative qualifications may be considered.",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/courses/postgraduate/mmusperformance/"
        ],
        "school": "rcm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcm-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus (Hons) · CEFR B2",
        "zh": "- CEFR B2（四项均达标），即 **IELTS 总分 5.5，各单项不低于 5.5**\n- TOEFL iBT：新计分制总分 4.0、各单项 4.0（2026 年 1 月 21 日起）；旧制 72 分（阅读 18 / 听力 17 / 口语 20 / 写作 17）\n- PTE Academic 59（各单项 59）；Cambridge FCE / CAE 160+；LanguageCert 各单项 60；Trinity ISE II 四项通过\n- 四项须在同一次考试中达标；**不接受 Duolingo**",
        "en": "The requirement for this course is to speak English to B2 standard on the Common European Framework of Reference for Languages (CEFR) in all four components (reading, writing, speaking, listening). This is equivalent to an overall IELTS score of 5.5 in all four components.\nAll applicants must pass all four components of their test (reading, writing, speaking and listening) in a single sitting.",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/apply/englishlanguagerequirements/"
        ],
        "school": "rcm",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus",
            "pen": "BMus",
            "o": "5.5",
            "m": "5.5",
            "n": "不接受 Duolingo",
            "nen": "Duolingo not accepted"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcm-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MMus (C1) / MPerf · GradDip · Artist Diploma (B2)",
        "zh": "## MMus in Performance（C1）\n- **IELTS 总分 7.0，各单项不低于 5.5**\n- TOEFL iBT 新制 5.0（各单项 5.0）/ 旧制 95 分；PTE 76（各单项 59）；Cambridge CAE 180+；Trinity ISE III\n## MPerf、Graduate Diploma in Vocal Performance、Artist Diploma（Performance / Opera）（B2）\n- **IELTS 总分 5.5，各单项不低于 5.5**\n- TOEFL iBT 新制 4.0 / 旧制 72；PTE 59\n四项须一次考出；**不接受 Duolingo**。TOEFL 2026 年 1 月 21 日起改用新计分制，临界成绩请向 admissions@rcm.ac.uk 确认。",
        "en": "B2 level required for: Bachelor of Music(Hons), Graduate Diploma in Vocal Performance, Master of Performance, Master of Composition, Artist Diploma in Performance, Artist Diploma in Composition, Artist Diploma in Opera — equivalent to an overall IELTS score of 5.5 in all four components.\nC1 level required for: Master of Music in Performance, Master of Music in Composition, Master of Science in Performance Science, Artist Diploma in Conducting, PhD — equivalent to an overall IELTS score of 7.0, with a minimum of 5.5 in all four components.\nAll applicants must pass all four components of their test (reading, writing, speaking and listening) in a single sitting.",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/apply/englishlanguagerequirements/"
        ],
        "school": "rcm",
        "country": "UK",
        "ielts": [
          {
            "p": "MMus in Performance",
            "pen": "MMus in Performance",
            "o": "7.0",
            "m": "5.5"
          },
          {
            "p": "MPerf / Graduate Diploma / Artist Diploma",
            "pen": "MPerf / Graduate Diploma / Artist Diploma",
            "o": "5.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcm-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/keyboard/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/auditionlocation/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "rec",
              "live"
            ],
            "zh": "- 三首自选作品，背谱演奏，总时长不少于 15 分钟\n- 须体现不同风格、时期与性格",
            "en": "Applicants should present a programme of three works of their own choice, played from memory. Duration should be a minimum of 15 minutes, with a variety of style, period and character.",
            "enType": "original",
            "t": "曲目要求（预审、视频试听与现场相同）",
            "ten": "Repertoire (pre-screening, video and live auditions)"
          },
          {
            "k": "pre",
            "zh": "- 海外考点为两阶段：先交预审录像，通过后受邀参加该考点现场考试\n- 曲目同上；录像不得剪辑、不得加特效\n- 截止：北京、上海考点 2026 年 10 月 1 日（与申请截止相同）",
            "en": "Overseas centres use a two-stage process: a pre-screening video first, then an invitation to the live audition at that centre. Same repertoire; recordings must not be edited or have effects added. Beijing and Shanghai deadline: 1 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（北京、上海等海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "rec",
            "zh": "- 以完整录像代替现场考试，曲目同上\n- 申请截止 2026 年 10 月 1 日，录像提交截止 10 月 26 日",
            "en": "The recording replaces the live audition; same repertoire. Application deadline 1 October 2026, recording deadline 26 October 2026.",
            "enType": "summary",
            "t": "视频试听路线（不参加现场）",
            "ten": "Video audition route (no live audition)"
          },
          {
            "k": "live",
            "zh": "- 评委可能只选听其中两首\n- 全程约 15–20 分钟，含视奏与简短面试（音乐动机、发展方向）\n- 建议携带近期公开演出或比赛的证明",
            "en": "In live auditions the panels reserve the right to select only two of the pieces to hear. The audition lasts about 15–20 minutes and includes sight-reading and a short interview; bring evidence of recent performances.",
            "enType": "summary",
            "t": "现场考试（伦敦或海外考点）",
            "ten": "Live audition (London or overseas centre)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Piano · Artist Diploma",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/keyboard/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "rec",
              "live"
            ],
            "zh": "- 50 分钟风格多样的节目单，背谱演奏，须含一首高级练习曲\n- Contemporary Piano 当代钢琴方向（MMus / MPerf 内）：须含一首梅西安《节奏练习曲》或利盖蒂钢琴练习曲第一 / 二册中的一首，鼓励加入 1990 年后作品",
            "en": "Applicants should prepare a varied programme of 50 minutes, played from memory, which should include an advanced étude.\n        (Contemporary Piano specialism, within the MMus and MPerf courses) Candidates are required to include one of the following Etudes: any ONE of the Etudes de rythme (Messiaen) or any ONE Etude from Books 1 or 2 (Ligeti); candidates are encouraged to include one or more works written after 1990.",
            "enType": "original",
            "t": "曲目要求（预审、视频试听与现场相同）",
            "ten": "Repertoire (pre-screening, video and live auditions)"
          },
          {
            "k": [
              "pre",
              "rec"
            ],
            "zh": "- 须完整录制全部 50 分钟曲目（不是节选），并在提交前 6 个月内录制\n- 另附曲目演奏顺序文件与演出证明\n- Artist Diploma 不接受录像，只能现场考试",
            "en": "Video auditions should contain the full 50 minute programme, recorded within six months before submission, with a separate running order and evidence of performances. It is no longer possible to audition for Artist Diploma by video.",
            "enType": "summary",
            "t": "录像（海外考点预审 / 视频试听路线）",
            "ten": "Recording (overseas pre-screening / video route)"
          },
          {
            "k": "live",
            "zh": "- 评委从节目单中最多选听 20 分钟\n- 含视奏与简短面试",
            "en": "In live auditions the panels will select up to 20 minutes of the programme to hear. Includes sight-reading and a short interview.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Collaborative Piano · Artist Diploma",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.rcm.ac.uk/keyboard/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 三首风格迥异的作品，须涵盖器乐与声乐合作曲目\n- 须自带独唱 / 独奏搭档；要求极高的钢琴水平与流利视奏",
            "en": "Three contrasting works covering instrumental and vocal partnership repertoire, performed with your own soloist. An exceptionally high standard of piano playing and fluent sight-reading are expected.",
            "enType": "summary",
            "t": "曲目（MMus / MPerf；预审与现场相同）",
            "ten": "Repertoire (MMus / MPerf; pre-screening and live audition)"
          },
          {
            "k": "pre",
            "zh": "- 录像须附单独的曲目顺序文件，并在提交前 6 个月内录制\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "Video submissions need a separate running order and must be recorded within six months before submission. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 录像初审",
            "ten": "Round 1 · Video review"
          },
          {
            "k": "online",
            "zh": "- 录像初审入围者须参加视频面试，面试中可能包含视奏",
            "en": "Applicants shortlisted from the video review take a video interview, which may include sight-reading.",
            "enType": "summary",
            "t": "入围后视频面试",
            "ten": "Video interview (if shortlisted)"
          },
          {
            "k": "live",
            "zh": "- 含视奏测试\n- 伦敦考点无法自带搭档时，学院可提供搭档，但只限以下曲目：贝多芬《魔笛》\"Bei Männern\"主题七段变奏（大提琴与钢琴）；R. 施特劳斯《万灵节》Op.10 No.8（降 E 调）；布里顿《On this Island》中\"Let the florid music praise!\"\n- 海外考点不提供搭档，须自行携带",
            "en": "Live auditions include a sight-reading test. At London auditions the RCM can provide a partner only for these set works: Beethoven 7 Variations on 'Bei Männern' (cello and piano); R. Strauss Allerseelen op.10 no.8 (E flat); Britten 'Let the florid music praise!' from On this Island. Partners cannot be provided at overseas venues.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "live",
            "zh": "- 仅接受现场考试；20 分钟合作曲目（器乐二重奏、室内乐、艺术歌曲、歌剧或组合）\n- 提交曲目清单与至少 5 场公开合作演出证明；须自带搭档",
            "en": "Artist Diploma: live audition only; 20 minutes of collaborative repertoire, a repertoire list and evidence of at least five public collaborative performances; bring your own partner.",
            "enType": "summary",
            "t": "Artist Diploma in Performance（仅现场）",
            "ten": "Artist Diploma (live only)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/vocal/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 三首风格迥异的曲目，须含一首英语作品与一首意大利语作品\n- 其中一首须为歌剧或清唱剧咏叹调（尽量附宣叙调）\n- 可另加最多一首音乐剧选段（须能体现表演潜力）；流行曲目不予考虑",
            "en": "Three contrasting pieces including one in English and one in Italian. One piece must be an operatic or oratorio aria (with recitative if possible).\n        Whilst we train singers for the classical repertoire we will accept a maximum of one piece of musical theatre should this offer a particular insight into their potential as performers. Pieces selected from popular music repertoire would not be considered for the purpose of this audition.",
            "enType": "original",
            "t": "曲目要求（预审与现场相同）",
            "ten": "Repertoire (pre-screening and live audition)"
          },
          {
            "k": "pre",
            "zh": "- 海外考点申请人的第一轮评估，曲目同上；通过者才会受邀参加现场考试\n- 截止：北京、上海考点 2026 年 10 月 1 日；伦敦 / 视频路线录像 10 月 26 日",
            "en": "For overseas-centre applicants the video is the first-round assessment (same repertoire); only those who pass are invited to the live audition. Beijing/Shanghai deadline 1 October 2026; London/video route recordings 26 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "live",
            "zh": "- 约 15 分钟，评委可能只听两首；含简短面试\n- 伦敦现场为两轮（初试 + 复试），进入复试是获得有竞争力结果的前提\n- 学院提供伴奏，也可自带",
            "en": "About 15 minutes; the panel may hear only two pieces; short interview. London live auditions have two rounds (first round and recall) — reaching the recall is needed for a competitive outcome. An accompanist is provided, or bring your own.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Masters · Graduate Diploma · Artist Diploma in Opera",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/vocal/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/",
          "https://www.rcm.ac.uk/apply/auditions/auditionlocation/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 三首风格迥异的曲目，须含一首英语与一首意大利语作品，其中一首须为歌剧或清唱剧咏叹调（尽量附宣叙调）\n- 音乐剧与流行曲目均不予考虑",
            "en": "Three contrasting pieces including one in English and one in Italian. One piece must be an operatic or oratorio aria (with recitative if possible). Pieces selected from musical theatre and popular music repertoire would not be considered for the purpose of this audition.",
            "enType": "original",
            "t": "曲目（Masters / Graduate Diploma；预审与现场相同）",
            "ten": "Repertoire (Masters / Graduate Diploma; pre-screening and live audition)"
          },
          {
            "k": "all",
            "zh": "- 四首风格各异、语种多样的歌剧咏叹调，至少一首用英语或英译版本演唱",
            "en": "Four contrasting operatic arias in a variety of languages, one of which must be sung in English or English translation.",
            "enType": "original",
            "t": "曲目（Artist Diploma in Opera）",
            "ten": "Repertoire (Artist Diploma in Opera)"
          },
          {
            "k": "pre",
            "zh": "- 海外考点申请人的第一轮评估；只有通过者才进入现场考试\n- 伦敦 / 视频路线录像截止 2026 年 10 月 26 日；北京、上海考点 10 月 1 日\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "First-round assessment for overseas-centre applicants; only those who pass go on to the live audition. London/video route recordings due 26 October 2026; Beijing/Shanghai 1 October 2026. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "live",
            "zh": "- 约 15 分钟，评委可能只听两首；含简短面试",
            "en": "About 15 minutes; the panel may hear only two pieces; short interview.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "Artist Diploma in Opera 的曲目仍标为“通用”：RCM 考点页注明该项目不接受海外考点考试，而预审录像只针对海外考点（伦敦现场考生不需要交预审录像），所以 AD in Opera 一般不涉及预审；能否走视频试听官网未写明，请向招生办确认。",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/strings/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/whattoexpect/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "rec",
              "live"
            ],
            "zh": "- 一首协奏曲的第一乐章（或其他重要乐章），或原为该独奏乐器与乐队而写的作品\n- 另加一首风格对比的自选曲",
            "en": "Violin / Viola / Cello: First (or significant) movement of a concerto, or a work written originally for the instrument and orchestra + A contrasting piece of your own choice.",
            "enType": "original",
            "t": "曲目要求（预审、视频试听与现场相同）",
            "ten": "Repertoire (pre-screening, video and live auditions)"
          },
          {
            "k": "pre",
            "zh": "- 仅海外考点申请人需要，通过后参加该考点现场考试\n- 北京、上海考点截止 2026 年 10 月 1 日\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "Only overseas-centre applicants submit a pre-screening video; those who pass attend the live audition at the centre. Beijing/Shanghai deadline 1 October 2026. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "rec",
            "zh": "- 以录像代替现场：申请截止 2026 年 10 月 1 日，录像截止 10 月 26 日",
            "en": "The recording replaces the live audition: application deadline 1 October 2026, recording deadline 26 October 2026.",
            "enType": "summary",
            "t": "视频试听路线",
            "ten": "Video audition route"
          },
          {
            "k": "live",
            "zh": "- 约 20 分钟；评委指定演奏顺序与段落，曲目须完整准备，但可能只听部分\n- 视奏 + 简短面试（学习动机、音乐兴趣、待提升方向）\n- 可能加试音阶、琶音或技术练习",
            "en": "About 20 minutes; the panel chooses the order and sections, so prepare complete works. Includes sight-reading and a short interview; scales, arpeggios or technical exercises may be requested.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/strings/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "rec",
              "live"
            ],
            "zh": "- 两首风格对比的作品（无强制协奏曲要求）",
            "en": "Double Bass: Two contrasting pieces.",
            "enType": "original",
            "t": "曲目要求（预审、视频试听与现场相同）",
            "ten": "Repertoire (pre-screening, video and live auditions)"
          },
          {
            "k": "pre",
            "zh": "- 仅海外考点申请人需要，通过后参加该考点现场考试\n- 北京、上海考点截止 2026 年 10 月 1 日\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "Only overseas-centre applicants submit a pre-screening video; those who pass attend the live audition at the centre. Beijing/Shanghai deadline 1 October 2026. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "rec",
            "zh": "- 以录像代替现场：申请截止 2026 年 10 月 1 日，录像截止 10 月 26 日",
            "en": "The recording replaces the live audition: application deadline 1 October 2026, recording deadline 26 October 2026.",
            "enType": "summary",
            "t": "视频试听路线",
            "ten": "Video audition route"
          },
          {
            "k": "live",
            "zh": "- 约 20 分钟；评委指定演奏顺序与段落，曲目须完整准备，但可能只听部分\n- 视奏 + 简短面试（学习动机、音乐兴趣、待提升方向）\n- 可能加试音阶、琶音或技术练习",
            "en": "About 20 minutes; the panel chooses the order and sections, so prepare complete works. Includes sight-reading and a short interview; scales, arpeggios or technical exercises may be requested.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/strings/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 一首 19 或 20 世纪重要协奏曲的第一乐章（或其他重要乐章）\n- 另加一首风格对比的自选曲",
            "en": "Violin / Viola / Cello: First (or significant) movement from a major concerto from the 19th or 20th century + A contrasting piece of your own choice.",
            "enType": "original",
            "t": "曲目要求（预审与现场相同）",
            "ten": "Repertoire (pre-screening and live audition)"
          },
          {
            "k": "pre",
            "zh": "- 仅海外考点申请人需要，通过后参加该考点现场考试；北京、上海截止 2026 年 10 月 1 日\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "Only overseas-centre applicants submit a pre-screening video; Beijing/Shanghai deadline 1 October 2026. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "live",
            "zh": "- 约 20 分钟，含视奏、面试，可能加试音阶 / 技巧",
            "en": "About 20 minutes, with sight-reading, an interview and possibly scales or technical work.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-pg-aud-doublebass",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcm.ac.uk/strings/auditionrequirements/",
          "https://www.rcm.ac.uk/apply/auditions/prescreening/"
        ],
        "school": "rcm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 两首风格对比的作品",
            "en": "Double Bass: Two contrasting pieces.",
            "enType": "original",
            "t": "曲目要求（预审与现场相同）",
            "ten": "Repertoire (pre-screening and live audition)"
          },
          {
            "k": "pre",
            "zh": "- 仅海外考点申请人需要，通过后参加该考点现场考试；北京、上海截止 2026 年 10 月 1 日\n- 曲目与现场考试相同（RCM 预审说明页：预审考生须准备与现场考生相同的曲目）",
            "en": "Only overseas-centre applicants submit a pre-screening video; Beijing/Shanghai deadline 1 October 2026. Candidates should prepare the same repertoire as candidates auditioning in person.",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考点）",
            "ten": "Round 1 · Pre-screening video (overseas centres)"
          },
          {
            "k": "live",
            "zh": "- 约 20 分钟，含视奏、面试，可能加试音阶 / 技巧",
            "en": "About 20 minutes, with sight-reading, an interview and possibly scales or technical work.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rcm-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires（本科与多数授课型研究生）；预审录像通过 Acceptd / 官方入口提交\n## 2027 年入学截止\n- **申请截止：2026 年 10 月 1 日**\n- 伦敦现场：11 月中旬至 12 月中旬考试\n- 视频试听路线：录像截止 2026 年 10 月 26 日\n- **北京、上海考点：申请与预审录像均于 2026 年 10 月 1 日截止**；上海考试 10 月 30–31 日，北京 11 月 3–4 日\n- 香港、新加坡、曼谷、纽约、多伦多考点：2026 年 11 月 1 日截止\n## 录像规则\n- 不得剪辑、不得加特效\n## 费用\n- UCAS Conservatoires 申请费约 £34.50\n- 本科考试评估费：单主修 £115，联合主修 £165；研究生 £50–£165\n## 奖学金\n- 参加考试（含视频）即自动进入奖学金评估，无需另行申请",
        "en": "Applications through UCAS Conservatoires. 2027 entry: application deadline 1 October 2026; London live auditions mid-November to mid-December; video audition route recording deadline 26 October 2026; Beijing and Shanghai venues: application and pre-screening deadline 1 October 2026 (Shanghai 30–31 October, Beijing 3–4 November 2026). Hong Kong, Singapore, Bangkok, New York and Toronto: deadline 1 November 2026.\nRecordings must not be edited or have effects added.\nFees: UCAS Conservatoires about £34.50; BMus audition assessment fee £115 (single) / £165 (joint principal study); postgraduate £50–£165.\nAll auditioned applicants are automatically considered for scholarships.",
        "enType": "summary",
        "src": [
          "https://www.rcm.ac.uk/apply/",
          "https://www.rcm.ac.uk/apply/auditions/auditionlocation/"
        ],
        "school": "rcm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) · 4 years",
        "zh": "- 2 门 GCE A-level（A2）；或 3 门苏格兰 Highers（D 及以上）；或 BTEC / UAL / RSL Level 3、T-Level、Access to HE；IB 文凭 24 分\n- 国际学生按本国高中毕业证书个案评估\n- 须展现职业演奏潜力、扎实的综合音乐素养与良好听觉反应\n- 录取者演奏水平通常至少相当于 8 级优秀（Distinction）\n- 建议具备 6 级乐理（ABRSM / Trinity）；非钢琴主修建议钢琴 5 级（声乐主修豁免）",
        "en": "Two GCE A-levels (A2) certificate examinations. A pass at AS-level counts as half an A-level for matriculation, except when the subject is the same as an A-level already gained.\n3 Highers at Grade D or above (Scotland). BTEC/UAL/RSL Level 3 National/International Diploma or National/International Extended Diploma (PPP). International Baccalaureate: Diploma (24 points) or IBCP (12 points).\nFor all applications, we require evidence of professional performing potential or a high standard of composition, sound general musicianship and a good aural response. Successful performance candidates will usually be at a level equivalent to at least distinction at Grade 8.\nWe recommend gaining knowledge of Music Theory at Grade 6 level (ABRSM or Trinity College London). ABRSM or Trinity College London Grade 5 minimum (or equivalent) in piano is desirable.",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/entry-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MA (Performance) / MMus (Performance) / PGCert",
        "zh": "- 本科学位（任何学科，RQF Level 6）达二等二级荣誉（2:2）或以上；国际学历个案评估\n- **MMus** 另交：1,000–2,000 字音乐主题学术文章 + 项目提案（研究计划、结构及与演奏的关联）；MA 无需书面材料\n- MMus 申请者会自动同时被考虑 MA\n- **Ensemble Piano MA**：通常须持 BMus 或以音乐为核心内容的学士学位\n- **Postgraduate Certificate**：无学术学历要求，面向演奏达到专业文凭水平但无荣誉学位者",
        "en": "A Bachelor degree in any discipline (RQF Level 6) at lower second-class honours, or higher.\n(Ensemble Piano MA) You will usually hold a Bachelor of Music (BMus) degree, a university Bachelor's degree containing music as a core component, or an international equivalent qualification.\n(Postgraduate Certificate) There are no academic requirements for the Postgraduate Certificate.",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/entry-requirements",
          "https://www.ram.ac.uk/courses/ensemble-piano-ma-performance"
        ],
        "school": "ram",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus",
        "zh": "- **BMus 一年级入学**：IELTS Academic 总分 5.5，各单项不低于 5.5\n- BMus 插班二 / 三年级：IELTS 总分 6.0，各单项不低于 5.5\n- TOEFL iBT（2026 年 1 月 21 日起新计分）：总分 4，各单项 4\n- PTE Academic：总分 59，各单项 59\n- Cambridge C1 Advanced：总分 162",
        "en": "IELTS Academic: 5.5 overall with at least 5.5 for reading, writing, listening and speaking (BMus Year 1); 6.0 overall with at least 5.5 for reading, writing, listening and speaking (BMus Year 2/3).\nTOEFL iBT (from 21 January 2026): 4 overall with at least 4 for reading, writing, listening and speaking (BMus Year 1).\nPTE Academic: Overall 59 for BMus Year 1, with at least 59 in each component.\nCambridge C1 Advanced: Overall 162 for BMus Year 1.",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/entry-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus 一年级入学",
            "pen": "BMus (Year 1 entry)",
            "o": "5.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MA / PGCert / MMus",
        "zh": "## MA (Performance) / Postgraduate Certificate\n- IELTS Academic 总分 5.5，各单项不低于 5.5\n- TOEFL iBT 总分 4，各单项 4；PTE 59；Cambridge C1 162\n## MMus (Performance)\n- **IELTS Academic 总分 7.0，各单项不低于 5.5**\n- TOEFL iBT 总分 5，各单项不低于 4；PTE 76（各单项 59）；Cambridge C1 188（各单项 162）",
        "en": "IELTS Academic: 5.5 overall with at least 5.5 for reading, writing, listening and speaking (MA, PGCert); 7.0 overall with at least 5.5 for reading, writing, listening and speaking (MMus, MPhil/PhD).\nTOEFL iBT (from 21 January 2026): 4 overall with at least 4 in each skill (MA, PGCert); 5 overall with at least 4 in each skill (MMus, MPhil/PhD).\nPTE Academic: Overall 59 for MA or PGCert, with at least 59 in each component; Overall 76 for MMus or MPhil/PhD, with at least 59 in each component.\nCambridge C1 Advanced: Overall 162 for MA or PGCert; Overall 188 for MMus or MPhil/PhD, with at least 162 in each component.",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/entry-requirements"
        ],
        "note": "知识库中文摘要写 MA 与 MMus 均为 IELTS 7.0，与官网英文原文不一致；本条按原文录入（MA 5.5，MMus 7.0），用前建议再核对官网。",
        "school": "ram",
        "country": "UK",
        "ielts": [
          {
            "p": "MA (Performance) / PGCert",
            "pen": "MA (Performance) / PGCert",
            "o": "5.5",
            "m": "5.5"
          },
          {
            "p": "MMus (Performance)",
            "pen": "MMus (Performance)",
            "o": "7.0",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/piano/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 自选钢琴独奏节目单（不含协奏曲），至少 2 首作品，总时长不少于 30 分钟\n- 建议涵盖古典 / 巴洛克风格、浪漫派、20 世纪或当代作品\n- 须背谱；复杂的当代作品可看谱",
            "en": "You should offer a free-choice programme of solo piano music (not concerto repertoire) with a minimum of two works, a minimum of 30 minutes long for undergraduate candidates, including music in a classical or Baroque style; a romantic work; and something 20th century or contemporary. Your programme should be played from memory, though complex contemporary music may be played from the score.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 一段完整、未剪辑的全部曲目录像（可演奏乐章而非全曲），Acceptd 上传\n- 截止：中国大陆及所有视频申请者 2026 年 10 月 2 日 18:00（英国时间）",
            "en": "Video candidates must upload one unedited video of the complete audition programme (Acceptd). Deadline for mainland China and all video applicants: 2 October 2026, 6pm UK time.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 评委从提交的曲目中选听，不必全部演奏",
            "en": "The panel selects what to hear from your programme.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 可能安排与本科学术老师的后续面试（钢琴系页面注明可为在线面试），讨论学习计划\n- 可能就一段短乐谱提问，并加试听力：视唱、和弦、音程、节奏视奏",
            "en": "You may be asked to have a subsequent interview with one of the undergraduate academic staff... As part of the interview you may be asked some questions about a short extract of music, and be asked to take some aural skills assessments.",
            "enType": "original",
            "t": "后续面试（现场或线上）",
            "ten": "Follow-up interview (in person or online)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MA / MMus Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/piano/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 自选钢琴独奏节目单（不含协奏曲），至少 2 首作品，总时长不少于 40 分钟，风格多样\n- 须背谱；复杂当代作品可看谱",
            "en": "A free-choice programme of solo piano music (not concerto repertoire) with a minimum of two works, 40 minutes long for postgraduate candidates. Played from memory, though complex contemporary music may be played from the score.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 一段完整未剪辑的全部曲目录像；截止 2026 年 10 月 2 日 18:00（英国时间）",
            "en": "One unedited video of the complete programme; deadline 2 October 2026, 6pm UK time.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 评委从节目单中选听",
            "en": "The panel selects what to hear.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 可能与研究生导师面试，讨论学习方向\n- 研究生无视唱练耳测试",
            "en": "You may be asked to have a subsequent interview with one of the postgraduate programme tutors where you can discuss your study plans. (No aural tests are mentioned for postgraduates.)",
            "enType": "summary",
            "t": "后续面试（现场或线上）",
            "ten": "Follow-up interview (in person or online)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Ensemble Piano · PGCert / MA / MMus",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/courses/ensemble-piano-ma-performance",
          "https://www.ram.ac.uk/courses/ensemble-piano-postgraduate-certificate"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 自选的高阶原创合作钢琴曲目，总时长不少于 40 分钟\n- 至少 20 分钟声乐合作曲目（艺术歌曲、德奥艺术歌曲等）+ 至少 20 分钟器乐合作曲目（二重奏奏鸣曲、室内乐乐章等）\n- 风格须多样，建议涵盖古典、浪漫派、20 世纪或当代作品",
            "en": "Your complete prepared performance programme must last at least 40 minutes. The selection must include a balanced mix of collaborative genres, featuring: At least 20 minutes of vocal repertoire (art songs, lieder, etc.) [and] At least 20 minutes of instrumental music (duo sonatas, chamber movements, etc.). We suggest including music in a classical style, a Romantic work, and something 20th-century or contemporary.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- CV、英语口语自我介绍录音、完整 40 分钟节目单录像（Acceptd 上传）",
            "en": "Video applicants upload a CV, a recorded spoken English introduction and the complete 40-minute programme to Acceptd.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 加试视奏，考察即时合作反应\n- 伦敦现场，另设国际考点",
            "en": "In-person auditions include a sight-reading test to demonstrate your spontaneous collaborative reactivity. Held in London, with international venues.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/vocal-studies/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 三首风格与情绪对比的曲目，其中一首须展现声音的灵活与敏捷\n- 尽量有一首含宣叙调\n- 至少一首用非母语的外语演唱",
            "en": "You should offer three items in contrasting styles and moods, one of which must demonstrate vocal agility. One item should include a recitative if possible. One item must be sung in a language foreign to you.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 不必一镜到底，但须来自同一录制场次\n- Acceptd 另交 CV 与英语口语自我介绍（音乐背景与目标）\n- 截止 2026 年 10 月 2 日 18:00（英国时间）",
            "en": "For candidates submitting a video, the recordings do not have to be in a single 'take' but should be from the same recording session. Also upload a CV and a spoken English introduction. Deadline 2 October 2026, 6pm UK time.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 考生自选第一首，评委再选后续曲目\n- 伦敦现场提供伴奏",
            "en": "For an in-person audition you will choose the first item to sing and we will select any further items we wish to hear. An accompanist is provided in London.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 可能安排后续面试，讨论学习计划并就短乐谱提问\n- 听力测试：视唱，以及和弦、音程、节奏视奏、边唱边打拍的协调练习中的若干项",
            "en": "You may be asked to have a subsequent interview with one of the undergraduate academic staff, during which you can discuss your study plans... and be asked to take some aural skills assessments consisting of a sight-singing test and other exercises (chords, intervals, rhythm, coordination).",
            "enType": "summary",
            "t": "后续面试（现场或线上）",
            "ten": "Follow-up interview (in person or online)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MA / MMus Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/vocal-studies/audition-requirements",
          "https://www.ram.ac.uk/study/departments/opera/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 共 4 首：一首歌剧咏叹调 + 一首清唱剧咏叹调 + 两首艺术歌曲\n- 至少一首用英语或英译版本演唱",
            "en": "An operatic aria, an oratorio aria, two art songs. One item must be sung in English or English translation.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 不必一镜到底，但须来自同一录制场次\n- **截止 2026 年 10 月 31 日中午（英国时间）**",
            "en": "For candidates submitting a video, the recordings do not have to be in a single 'take' but should be from the same recording session. Deadline 31 October 2026, noon UK time.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 考生自选首曲，评委再选后续曲目",
            "en": "For an in-person audition you will choose the first item to sing and we will select any further items we wish to hear.",
            "enType": "original",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 可能与研究生导师面试（线上或现场）讨论学习计划；无视唱练耳测试",
            "en": "You may be asked to have a subsequent interview with one of the postgraduate programme tutors (online or in person) where you can discuss your study plans.",
            "enType": "original",
            "t": "后续面试（线上或现场）",
            "ten": "Follow-up interview (online or in person)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/strings/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首古典时期协奏曲第一乐章（含华彩），建议作曲家：海顿、莫扎特、霍夫迈斯特、施塔米茨；选其他作曲家须为同一时期\n- 另加一首风格对比的自选曲\n- 不要求背谱；鼓励选择较少被演奏的作曲家作品",
            "en": "First movement (with cadenza) of a Classical concerto, suggested composers include Haydn, Mozart, Hoffmeister and Stamitz. Other composers' works, if chosen, should be of this period. In addition, a contrasting piece of your own choice. There is no requirement to perform from memory in your audition.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 演奏部分须一镜到底、不剪辑、曲目间不中断（确有困难可分开录制各曲目）\n- 可用 minus-one 伴奏音轨，无需现场伴奏；可用谱架（不得遮挡演奏）\n- UCAS 申请截止 2026 年 10 月 2 日 18:00；Acceptd 录像（含英语口语自我介绍）截止 10 月 27 日",
            "en": "The performance element of your video submission must be in one take i.e. not edited and with no breaks between items. Minus-one backing tracks and a music stand are allowed. UCAS deadline 2 October 2026, 6pm; upload recordings (including the spoken English introduction) to Acceptd by 27 October 2026.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 曲目同上\n- 可能面试并讨论一段音乐节选；听力测试：视唱、和弦、音程、节奏视奏",
            "en": "Same repertoire; you may be interviewed about a short extract of music and take aural tests (sight-singing, chords, intervals, rhythm).",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-aud-doublebass",
        "level": "ALL",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus / MA / MMus Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/strings/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首自选独奏曲 + 两段自选管弦乐片段\n- 不要求背谱",
            "en": "Double Bass: One solo piece and two orchestral excerpts of your own choice. There is no requirement to perform from memory.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 演奏部分须一镜到底、不剪辑、曲目间不中断（确有困难可分开录制各曲目）\n- 可用 minus-one 伴奏音轨，无需现场伴奏；可用谱架（不得遮挡演奏）\n- UCAS 申请截止 2026 年 10 月 2 日 18:00；Acceptd 录像（含英语口语自我介绍）截止 10 月 27 日",
            "en": "The performance element of your video submission must be in one take i.e. not edited and with no breaks between items. Minus-one backing tracks and a music stand are allowed. UCAS deadline 2 October 2026, 6pm; upload recordings (including the spoken English introduction) to Acceptd by 27 October 2026.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 曲目同上\n- 本科可能加试视唱练耳；研究生为导师面试",
            "en": "Same repertoire; undergraduates may take aural tests, postgraduates have a tutor interview.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MA / MMus Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.ram.ac.uk/study/departments/strings/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首 1800 年以后重要协奏曲的第一乐章\n- 另加一首风格对比的自选曲\n- 不要求背谱",
            "en": "First movement of a major post-1800 concerto, and a contrasting piece of your own choice. There is no requirement to perform from memory.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 演奏部分须一镜到底、不剪辑、曲目间不中断（确有困难可分开录制各曲目）\n- 可用 minus-one 伴奏音轨，无需现场伴奏；可用谱架（不得遮挡演奏）\n- UCAS 申请截止 2026 年 10 月 2 日 18:00；Acceptd 录像（含英语口语自我介绍）截止 10 月 27 日",
            "en": "The performance element of your video submission must be in one take i.e. not edited and with no breaks between items. Minus-one backing tracks and a music stand are allowed. UCAS deadline 2 October 2026, 6pm; upload recordings (including the spoken English introduction) to Acceptd by 27 October 2026.",
            "enType": "summary",
            "t": "录像考试（视频申请者）",
            "ten": "Recorded audition (video candidates)"
          },
          {
            "k": "live",
            "zh": "- 曲目同上\n- 可能与研究生导师面试讨论学习计划；无视唱练耳测试",
            "en": "Same repertoire; you may be interviewed by a postgraduate tutor about your study plans. No aural tests.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027/28 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires 提交申请 + Acceptd 上传录像、曲目单、CV、书面材料、英语口语自我介绍\n## 截止日期（英国时间）\n- **同等考虑截止**：钢琴、声乐、Ensemble Piano 为 2026 年 10 月 1 日 18:00；弦乐 UCAS 为 10 月 2 日 18:00\n- Acceptd 材料：钢琴 / 声乐本科 10 月 2 日 18:00；声乐研究生 10 月 31 日中午；弦乐 10 月 27 日；歌剧 10 月 25 日中午\n- 纽约现场考点：普遍 2027 年 1 月 13 日 18:00\n- 逾期申请可能受理，但不保证同等考虑\n## 费用\n- 申请费 £100（各专业统一）",
        "en": "Apply through UCAS Conservatoires, then upload recordings, repertoire list, CV, written work and a spoken English introduction to Acceptd.\nEqual consideration deadline: 1 October 2026, 6pm UK time (piano, voice, Ensemble Piano); strings UCAS deadline 2 October 2026, 6pm. Acceptd deadlines vary by department (piano/voice UG 2 October; voice PG 31 October noon; strings 27 October; opera 25 October noon). New York auditions: 13 January 2027. Late applications may be accepted without guaranteed consideration.\nApplication fee: £100.",
        "enType": "summary",
        "src": [
          "https://www.ram.ac.uk/study/entry-requirements",
          "https://www.ram.ac.uk/study/departments/strings/audition-requirements"
        ],
        "school": "ram",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026/27 Tuition (for reference)",
        "zh": "- BMus 国际学生：£30,850 / 年（英国本地生 £10,050）\n- 以上为 2026/27 公布数字，入学年可能上调；就读期间学费也可能上涨",
        "en": "BMus: £30,850 per year for international students (UK £10,050). 2026/27 published figures; fees may increase during studies.",
        "enType": "summary",
        "src": [
          "https://www.ram.ac.uk/courses/piano-bmus"
        ],
        "school": "ram",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026/27 Tuition (for reference)",
        "zh": "- MA / MMus Performance（以声乐为例）国际学生：£36,850 / 年（英国 £18,100）\n- Ensemble Piano 国际学生：£31,200 / 年（英国 £15,350）\n- 各专业可能略有差异，以课程页为准；入学年可能上调",
        "en": "MA/MMus Performance (voice as example): £36,850 per year for international students (UK £18,100). Ensemble Piano: £31,200 per year international (UK £15,350). Figures vary by programme and may increase.",
        "enType": "summary",
        "src": [
          "https://www.ram.ac.uk/courses/voice-mmus-performance",
          "https://www.ram.ac.uk/courses/ensemble-piano-ma-performance"
        ],
        "school": "ram",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons)",
        "zh": "- 不设科目限制，任何科目组合均可；不设 UCAS Tariff 分数线，以考试 / 面试为核心录取依据\n- 2 门 A-Level 通过（A*–E）；BTEC National Extended Diploma PPP 或 National Diploma PP\n- IB 文凭 24 分；Access to HE Diploma Pass；T Level Pass（核心 D 或 E）；RSL Level 3 Pass\n- 中国高中学历未单列对照，按国际学历个案审核（music.applications@gsmd.ac.uk）",
        "en": "We do not have subject requirements for entry to these courses. We will accept any subjects from suitable qualifications and with the required grades.\n2 A-Levels (GCE Advanced A2) — Pass (grades A*-E); BTEC (QCF) National Extended Diploma — PPP; BTEC (QCF) National Diploma — PP; International Baccalaureate (IB) Diploma — 24 points; Access to HE Diploma — Pass; T Level - overall grade — Pass (D or E on the core); RSL Level 3 Diploma for Music Practitioners — Pass.",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/apply-to-guildhall/academic-entry-criteria"
        ],
        "school": "guildhall",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MMus / MPerf / MComp · Advanced Artist Diploma",
        "zh": "- **MMus / MPerf / MComp**：通常须持荣誉学士学位或国际同等学历；不设学位等级线，未达学历者按既往学术与专业经历综合评估\n- 主修水平暂未达硕士入学标准者，可能获得延长课程（extended programme）的录取\n- **Advanced Artist Diploma**：通常须已完成两年全日制音乐硕士或国际同等学历",
        "en": "MMus, MPerf, MComp: Applicants should normally have obtained a Bachelor's degree with Honours, or an international equivalent.\nArtist Diploma: Applicants should normally have obtained a two-year full-time Masters of Music Degree or international equivalent.\nApplicants may be offered a place on the extended programme if their Principal Study is not yet at Masters entry level.",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/apply-to-guildhall/academic-entry-criteria",
          "https://www.gsmd.ac.uk/study-with-guildhall/music/mmusmperf-in-performance-guildhall-artist"
        ],
        "school": "guildhall",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-english",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus · MMus · MPerf · MComp · Advanced Certificate",
        "zh": "音乐类本科与硕士为同一档：\n- **IELTS Academic 总分 5.5，各单项不低于 5.5**\n- TOEFL iBT：2026 年 1 月 20 日前考试总分 72（阅读 18 / 听力 17 / 口语 20 / 写作 17）；1 月 21 日起新计分制总分 4，各单项 4\n- PTE Academic 总分 59，各单项 59；Cambridge B2 First / C1 Advanced 160；LanguageCert 60；Trinity ISE II 四项通过；Oxford ELLT 5\n- **不接受 Duolingo**\n- 更高档：MA Opera Making & Writing、博士等为 IELTS 7.0（单项 6.0）；MA Music Therapy 为 7.0（单项 5.5）",
        "en": "Music programmes (BMus, MMus, MPerf/MComp, Artist Diploma, Short Term Music Programme, Advanced Certificate):\nIELTS Academic: Overall score of 5.5, with a minimum of 5.5 in all four skills.\nTOEFL iBT (tests taken 20 January 2026 or earlier): Overall score of 72, with minimums of Reading 18, Listening 17, Speaking 20, Writing 17. TOEFL iBT (tests taken 21 January 2026 onwards): Overall score of 4, with a minimum of 4 in all four skills.\nPTE Academic: Overall score of 59, with a minimum of 59 in all four components. Cambridge B2 First/C1 Advanced: Overall score of 160 and no less than 160 in any component. Trinity College London ISE II/III/IV: Pass in all 4 components. LanguageCert Academic: Overall score of 60 with a minimum of 60 in each component score. Oxford ELLT: Overall score of 5 with a minimum of 5 in each component score.",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/apply-to-guildhall/academic-entry-criteria/english-language-entry-criteria"
        ],
        "school": "guildhall",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus / MMus / MPerf / MComp",
            "pen": "BMus / MMus / MPerf / MComp",
            "o": "5.5",
            "m": "5.5",
            "n": "不接受 Duolingo",
            "nen": "Duolingo not accepted"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Keyboard (Piano)",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/keyboard-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 三首风格对比的自选曲目，全部背谱演奏\n- 现场与录像要求相同，无单独预审环节",
            "en": "Three contrasting pieces of your own choice are to be played from memory. The same requirements apply to live and recorded auditions; there is no separate pre-screening.",
            "enType": "summary"
          },
          {
            "k": "live",
            "zh": "- 伦敦 2026 年 11–12 月；海外考点：青岛 11 月 14 日（梅纽因学校）、香港 11 月 9–11 日、首尔 11 月 16 日、东京 11 月 17 日，海外现场须自备伴奏",
            "en": "London, November–December 2026; overseas venues: Qingdao 14 November (Yehudi Menuhin School), Hong Kong 9–11 November, Seoul 16 November, Tokyo 17 November.",
            "enType": "summary",
            "t": "现场考试（伦敦或海外考点）",
            "ten": "Live audition (London or overseas)"
          },
          {
            "k": "rec",
            "zh": "- 录像上传截止 2026 年 10 月 23 日（主申请截止 10 月 1 日）",
            "en": "Recorded audition upload deadline 23 October 2026 (application deadline 1 October 2026).",
            "enType": "summary",
            "t": "录像考试",
            "ten": "Recorded audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Keyboard · Advanced Artist Diploma",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/keyboard-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 60 分钟多样化独奏会节目单，全部背谱",
            "en": "A varied recital programme of 60 minutes (to be played from memory).",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 考官从节目单中选段\n- 须携带近两年演出曲目的书面清单",
            "en": "The audition panel will choose extracts. Bring a printed list of repertoire performed in the last two years.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 提交能体现 60 分钟节目单的录像 + 近两年曲目清单\n- 截止 2026 年 10 月 23 日",
            "en": "Submit video recording(s) demonstrating a varied recital programme of 60 minutes, with a repertoire list; deadline 23 October 2026.",
            "enType": "summary",
            "t": "录像考试",
            "ten": "Recorded audition"
          },
          {
            "k": "all",
            "zh": "- 第一阶段同 MMus / MPerf 要求，但演奏标准更高\n- 第二阶段：艺术家 CV + 近一年录像作品\n- 第三阶段：提交 Context and Development Plan（CDP），作为 offer 条件",
            "en": "First Stage requirements are comparable to MMus/MPerf, but the expected standard of performance at Advanced Artist Diploma level is higher. Second Stage: artist CV and recent recordings. Third Stage: a Context and Development Plan as a condition of offer.",
            "enType": "summary",
            "t": "Advanced Artist Diploma（三阶段）",
            "ten": "Advanced Artist Diploma (three stages)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Collaborative Piano · Repetiteur Studies",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/keyboard-auditions",
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/opera-studies-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 一首自选独奏曲\n- 一首器乐合作曲目：贝多芬小提琴奏鸣曲（从学校指定选项中选）\n- 两首声乐合作曲目：List A（德彪西）选一首 + List B（施特劳斯 / 马勒，指定调性）选一首\n- 视奏 + 简短面试；伦敦现场学校可提供搭档，海外考生须自带",
            "en": "One solo piece; one instrumental work (a Beethoven violin sonata from the School's list); two songs, one from List A (Debussy) and one from List B (Strauss/Mahler, in specified keys); sight-reading and a short interview. Partners are provided in London; overseas candidates bring their own.",
            "enType": "summary",
            "t": "Collaborative Piano · 现场考试（伦敦，暂定 2026-11-26）",
            "ten": "Collaborative Piano · Live audition (London, provisionally 26 Nov 2026)"
          },
          {
            "k": "rec",
            "zh": "- 提交与声乐 / 器乐搭档合作演出的录像 + 已学合作曲目清单\n- 截止 2026 年 10 月 23 日",
            "en": "Video of the set repertoire with your partners plus a list of collaborative repertoire studied; deadline 23 October 2026.",
            "enType": "summary",
            "t": "Collaborative Piano · 第一轮录像",
            "ten": "Collaborative Piano · Round 1 recording"
          },
          {
            "k": "online",
            "zh": "- 录像初审通过者参加远程视频复试，含屏幕共享视奏",
            "en": "Applicants who pass the recording review take a remote video recall including screen-shared sight-reading.",
            "enType": "summary",
            "t": "Collaborative Piano · 线上复试",
            "ten": "Collaborative Piano · Online recall"
          },
          {
            "k": "all",
            "zh": "- 60 分钟曲目，以合作曲目为主（独奏不超过 30 分钟），现场或录像；含视奏与面试\n- 录像路线之后有远程复试（屏幕共享视奏）；再审 CV 与录像作品，最后提交 CDP",
            "en": "60 minutes of mainly collaborative repertoire (solo no more than 30 minutes), live or recorded, with sight-reading and interview; remote recall for recorded route; then CV/recording review and a CDP.",
            "enType": "summary",
            "t": "Advanced Artist Diploma（Collaborative Piano）",
            "ten": "Advanced Artist Diploma (Collaborative Piano)"
          },
          {
            "k": "live",
            "zh": "- 弹唱两首对比的歌剧选段（自选，至少一首为重唱段落）\n- 歌剧声乐谱视奏；跟随指挥手势演奏；法、德、意语音测试",
            "en": "Play and sing two contrasting operatic excerpts (at least one ensemble), vocal score sight-reading, following a conductor, and French/German/Italian language tests.",
            "enType": "summary",
            "t": "Repetiteur · 现场考试（约 2027 年 1–2 月）",
            "ten": "Repetiteur · Live audition (around Jan–Feb 2027)"
          },
          {
            "k": "rec",
            "zh": "- 录像体现上述两首歌剧选段；截止 2027 年 1 月 4 日",
            "en": "Recording of the two operatic excerpts; deadline 4 January 2027.",
            "enType": "summary",
            "t": "Repetiteur · 录像第一轮",
            "ten": "Repetiteur · Round 1 recording"
          },
          {
            "k": "online",
            "zh": "- 线上实时复试：视奏、跟随指挥、语音测试",
            "en": "Live online recall with sight-reading, conductor-following and language tests.",
            "enType": "summary",
            "t": "Repetiteur · 线上第二轮",
            "ten": "Repetiteur · Online round 2"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Vocal Studies",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/vocal-studies-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 三首语言与风格对比的曲目（可含一首音乐剧或跨界曲目）\n- 一段简短独白、诗歌或散文\n- 全部背谱；系里以古典声乐职业训练为主（艺术歌曲、清唱剧、轻歌剧与歌剧）",
            "en": "Three contrasting pieces in a variety of languages and styles (which may include one piece of musical theatre or crossover if you wish). A short monologue, poem or piece of prose. Everything should be performed from memory.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 第一轮：考生自选第一首，考官选定第二首\n- 第二轮：考生自选一首，考官从余下曲目选一首，并面试",
            "en": "Round 1: you choose the first piece and the panel chooses the second. Round 2: you choose one piece, the panel chooses one from the remainder, followed by an interview.",
            "enType": "summary",
            "t": "现场考试（两轮）",
            "ten": "Live audition (two rounds)"
          },
          {
            "k": "rec",
            "zh": "- 曲目同现场；截止 2026 年 10 月 23 日\n- 在声学条件良好的空间录制，视频中标注曲名、歌剧 / 歌集名与作曲家；不要求专业录音棚",
            "en": "Same repertoire; deadline 23 October 2026. Record in a good acoustic, caption each title, opera/song cycle and composer; professional recordings are not required.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 录像通过者进入线上面试，安排在 2026 年 11 月 23 日当周",
            "en": "Recorded applicants who pass are invited to an online interview in the week of 23 November 2026.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf / Advanced Certificate Vocal Studies",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/vocal-studies-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 四首语言与风格各异的曲目，须至少含一首歌剧咏叹调与一首艺术歌曲\n- 一段简短独白、诗歌或散文；全部背谱",
            "en": "Four pieces in a variety of languages and styles. This must include at least one operatic aria and one art song. Plus a short monologue, poem or piece of prose. All material performed from memory.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 第一轮：考生自选首曲，考官定第二首\n- 第二轮：考官从余下曲目选（可能含朗诵）+ 简短面试",
            "en": "Round 1: you choose the first piece and the panel the second. Round 2: the panel selects from the remaining material (possibly the spoken text) and a short interview.",
            "enType": "summary",
            "t": "现场考试（两轮）",
            "ten": "Live audition (two rounds)"
          },
          {
            "k": "rec",
            "zh": "- 曲目同现场；截止 2026 年 10 月 23 日",
            "en": "Same repertoire; deadline 23 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 第二轮线上面试，2026 年 11 月 23 日当周",
            "en": "Round 2 online interview in the week of 23 November 2026.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          },
          {
            "k": "all",
            "zh": "- 五首语言与风格各异的曲目，全部背谱 + 面试\n- 之后提交艺术家 CV 与近一年录像，最后提交 CDP",
            "en": "Five pieces in a variety of languages and styles, all from memory, plus interview; then an artist CV and recent recordings, and a CDP.",
            "enType": "summary",
            "t": "Advanced Artist Diploma",
            "ten": "Advanced Artist Diploma"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-opera",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Opera Studies · Joint Vocal/Opera (PG only)",
        "zh": "仅研究生（MMus、Advanced Certificate、Advanced Artist Diploma）；海外考点不考歌剧方向。",
        "en": "Postgraduate only; opera is not auditioned at overseas venues.",
        "enType": "summary",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/opera-studies-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 两首风格对比的歌剧咏叹调，其中一首须为英语",
            "en": "Two contrasting operatic arias, one in English.",
            "enType": "summary",
            "t": "现场第一轮（2026-12-07 至 12-14）",
            "ten": "Live round 1 (7–14 Dec 2026)"
          },
          {
            "k": "live",
            "zh": "- 另外两首风格对比的咏叹调（至少一首与第一轮不同）\n- 30 分钟形体与戏剧工作坊（穿便于活动的服装）",
            "en": "Two further contrasting arias (at least one different from round 1) and a 30-minute movement and drama workshop.",
            "enType": "summary",
            "t": "现场第二轮（2026-12-15 至 12-16）",
            "ten": "Live round 2 (15–16 Dec 2026)"
          },
          {
            "k": "rec",
            "zh": "- **三首**风格对比的歌剧咏叹调，其中一首须为英语",
            "en": "Three contrasting operatic arias, one in English.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 通过视频会议参加在线工作坊（12 月 15–16 日）",
            "en": "Online workshop by video conference (15–16 December 2026).",
            "enType": "summary",
            "t": "第二轮 · 线上工作坊",
            "ten": "Round 2 · Online workshop"
          },
          {
            "k": "all",
            "zh": "- 共准备三首：两首歌剧咏叹调（其一为英语）+ 一首艺术歌曲；另备独白 / 诗歌 / 散文\n- 第一轮唱 2–3 首（考生选第一首）；第二轮由考官决定进入声乐、歌剧或两条路径\n- 声乐路径：朗诵 + 面试；歌剧路径：两首对比咏叹调（其一须为新曲目）+ 30 分钟工作坊，故须再备第三首咏叹调",
            "en": "Three pieces (two operatic arias, one in English, and one art song) plus a monologue, poem or prose. Round 1: two or three prepared pieces. In round 2 the panel decides between the vocal and/or opera pathway: vocal — spoken text and interview; opera — two contrasting arias (one new) and the workshop, so prepare a third aria.",
            "enType": "summary",
            "t": "联合 Vocal / Opera 申请",
            "ten": "Joint Vocal / Opera application"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/strings-harp-guitar-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首标准曲库协奏曲的第一乐章（适当时含华彩）\n- 一首风格对比的自选曲",
            "en": "Violin/Viola/Cello: 1. The first movement from a concerto in the standard repertoire with cadenza where appropriate / 2. One contrasting piece of your own choice.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 伦敦 2026 年 11–12 月；海外考点：青岛 11 月 14 日（梅纽因学校）、香港 11 月 9–11 日、首尔 11 月 16 日、东京 11 月 17 日，海外现场须自备伴奏",
            "en": "London, November–December 2026, or overseas venues (Qingdao 14 November, Hong Kong, Seoul, Tokyo).",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 曲目与现场完全相同；录像截止 2026 年 10 月 23 日",
            "en": "Same repertoire as the live audition; recording deadline 23 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 录像初审通过者受邀与系主任 / 教师线上面试",
            "en": "Applicants who pass the recording review are invited to an online interview with the department.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/strings-harp-guitar-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首风格对比的曲目",
            "en": "Double Bass: 1. Two contrasting pieces.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 伦敦 2026 年 11–12 月；海外考点：青岛 11 月 14 日（梅纽因学校）、香港 11 月 9–11 日、首尔 11 月 16 日、东京 11 月 17 日，海外现场须自备伴奏",
            "en": "London, November–December 2026, or overseas venues (Qingdao 14 November, Hong Kong, Seoul, Tokyo).",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 曲目与现场完全相同；录像截止 2026 年 10 月 23 日",
            "en": "Same repertoire as the live audition; recording deadline 23 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 录像初审通过者受邀与系主任 / 教师线上面试",
            "en": "Applicants who pass the recording review are invited to an online interview with the department.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Advanced Instrumental Studies",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/strings-harp-guitar-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首标准曲库协奏曲的第一乐章（适当时含华彩）\n- 一首 1800 年后创作、与钢琴合作的二重奏奏鸣曲第一乐章（贝多芬奏鸣曲均可）\n- 考官从中选段",
            "en": "The first movement of a concerto from the standard repertoire with cadenza where appropriate / The first movement of a duo sonata (with piano) written after 1800 (all Beethoven Sonatas can be accepted).",
            "enType": "original",
            "t": "Advanced Instrumental Studies"
          },
          {
            "k": "live",
            "zh": "- 学校鼓励尽量参加现场考试：现场音乐互动、结识系里教师",
            "en": "The School encourages live auditions for real musical interaction and to meet key staff.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 按现场同等要求提交录像；截止 2026 年 10 月 23 日",
            "en": "Pre-recorded video to the same requirements; deadline 23 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 录像通过者获线上面试邀请",
            "en": "Applicants who pass are invited to an online interview.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          },
          {
            "k": "all",
            "zh": "- 两首对比的自选曲 + 指定乐队片段",
            "en": "You should prepare two contrasting pieces of your choice, and orchestral excerpts as listed here.",
            "enType": "original",
            "t": "Orchestral Artistry（与 LSO 合办）",
            "ten": "Orchestral Artistry (LSO)"
          },
          {
            "k": "all",
            "zh": "- 60 分钟多样化独奏会节目单 + 近两年曲目清单与音乐 CV",
            "en": "You should prepare a varied recital programme of 60 minutes, from which the audition panel will choose extracts. A repertoire list of the works played in the last two years is required, along with a musical CV.",
            "enType": "original",
            "t": "Advanced Artist Diploma"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-pg-aud-doublebass",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/strings-harp-guitar-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首标准曲库协奏曲的第一乐章（适当时含华彩）\n- 一首与钢琴合作的二重奏奏鸣曲第一乐章",
            "en": "The first movement of a concerto from the standard repertoire with cadenza where appropriate / The first movement of a duo sonata (with piano).",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 伦敦现场或海外考点",
            "en": "London or overseas venue.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 按现场同等要求提交录像；截止 2026 年 10 月 23 日",
            "en": "Pre-recorded video to the same requirements; deadline 23 October 2026.",
            "enType": "summary",
            "t": "第一轮 · 录像考试",
            "ten": "Round 1 · Recorded audition"
          },
          {
            "k": "online",
            "zh": "- 录像通过者获线上面试邀请",
            "en": "Applicants who pass are invited to an online interview.",
            "enType": "summary",
            "t": "第二轮 · 线上面试",
            "ten": "Round 2 · Online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-aud-jazz",
        "level": "ALL",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Jazz (incl. Jazz Vocals) · BMus / MMus / MPerf",
        "zh": "Jazz（含爵士声乐 Jazz Vocals），本科与研究生考试流程相同。",
        "en": "Jazz (incl. Jazz Vocals). Same process for BMus and MMus/MPerf.",
        "enType": "summary",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/jazz-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 两首爵士标准曲：一首中速或中快摇摆，另一首速度 / 律动对比，均须含即兴；提供 concert pitch 主题谱（lead sheet）\n- 一段自己扒谱的独奏片段，至少 32 小节（歌手与有音高乐器配原录音）\n- 一首自己创作的曲目谱 + 分析，或扒谱记谱 + 简短分析\n- 面试，可能含视奏与听力；现场提供钢琴、贝斯、鼓伴奏；提前约 35 分钟到场，20–25 分钟热身",
            "en": "Perform two jazz standards, one as a medium or medium/up swing and the other in a contrasting tempo/feel. Both should involve improvisation. Performance of an excerpt (minimum 32 bars) of a solo you have transcribed. A score or lead sheet of a piece you have composed (with analysis), or notation of your transcription together with a short analysis of it. Interview. Accompaniment provided: piano, bass & drums.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 两段视频（每段不超过 4 分钟）展示两首标准曲\n- 另附扒谱与记谱 PDF；录音质量不是重点，手机录制即可\n- 截止 2026 年 10 月 23 日",
            "en": "Two videos (max 4 minutes each) of the standards, plus PDFs of the transcription and notation; a phone recording is perfectly adequate. Deadline 23 October 2026.",
            "enType": "summary",
            "t": "录像考试",
            "ten": "Recorded audition"
          },
          {
            "k": "all",
            "zh": "- Jazz Composition / Arranging 另交三份风格对比、含即兴段落的作品集\n- 海外考点不考爵士鼓与 Jazz Composition",
            "en": "Jazz Composition/Arranging: a portfolio of three contrasting works including improvised sections. Jazz drums and composition are not auditioned overseas.",
            "enType": "summary",
            "t": "补充说明",
            "ten": "Notes"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "gsmd-port-epm",
        "level": "ALL",
        "majors": [
          "production",
          "songwriting",
          "musictech"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "Electronic & Produced Music · BMus / MMus / MComp",
        "zh": "方向涵盖电子音乐、影视配乐、声音艺术、游戏音频、现场电子、流行音乐制作、词曲创作等，入学选一个主方向，可跨修。本科与研究生流程相同；海外考生无现场考试。",
        "en": "Covers electronic music, film music, sonic arts, game audio, live electronics, popular music production and songwriting. Same process for BMus, MMus, MComp and Advanced Certificate; no live audition for overseas applicants.",
        "enType": "original",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-auditions-interviews/electronic-produced-music-auditions"
        ],
        "school": "guildhall",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 申请截止 **2027 年 1 月 5 日**，作品集截止 **2027 年 1 月 12 日**（Dropbox）\n- CV、EPK 或其他说明创作 / 制作经历的文件\n- 5–10 分钟作品样例（总长不超过 10 分钟；质量、创造力与多样性比长度更重要）\n- 作品说明：创作背景、合作中的角色、创作侧重与完成时间",
            "en": "Between 5 and 10 minutes of media examples of this experience, plus a résumé/CV, EPK, or other document, which details your experience in Electronic & Produced Music to date, and a portfolio commentary explaining the pieces' context and/or your creative processes. Application deadline 5 January 2027; materials by no later than 12 January 2027.",
            "enType": "summary",
            "t": "第一轮 · 作品集",
            "ten": "Round 1 · Portfolio"
          },
          {
            "k": "online",
            "zh": "- 创意测试：面试前两周收到任务，用自己的设备在 3 小时内制作约 2 分钟音乐，一周内上传\n- 线上面试（2027 年春季）：讨论创作经历、创意测试与职业方向\n- 面试后最多 6 周出结果",
            "en": "A short creative exercise to be completed on electronic instruments/equipment of your own choice, requiring production of a piece of music of approximately two minutes in length that should take no longer than three hours to complete. Online interview (spring 2027) to discuss your work, the creative exercise and future aspirations.",
            "enType": "summary",
            "t": "第二轮 · 创意测试 + 线上面试",
            "ten": "Round 2 · Creative exercise + online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "gsmd-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027 Entry",
        "zh": "## 申请系统\n- Guildhall 自有在线直申系统（不走 UCAS Conservatoires）：resources.gsmd.ac.uk/gsmdapp/music27.html\n## 截止日期（英国时间 16:30）\n- **BMus / MMus / MPerf / Advanced Certificate：2026 年 10 月 1 日**\n- 录像上传：2026 年 10 月 23 日；伦敦现场考试 11–12 月\n- **亚洲海外考点（含青岛）：2026 年 10 月 1 日报名**；青岛 11 月 14 日，香港 11 月 9–11 日，首尔 11 月 16 日，东京 11 月 17 日\n- Electronic & Produced Music：2027 年 1 月 5 日（作品集 1 月 12 日）\n- 纽约考点：2026 年 12 月 1 日\n## 海外考点限制\n- 不考歌剧、Repetiteur、EPM、作曲、爵士鼓、Jazz Composition 等；海外现场须自带伴奏\n## 费用\n- 申请费 £129，申请时缴纳、不退；符合条件可通过 Supported Application Scheme 减免",
        "en": "Guildhall uses its own online application system, not UCAS Conservatoires. Deadline for BMus/MMus/MPerf/Advanced Certificate: 1 October 2026 (4.30pm UK); recorded audition upload: 23 October 2026. Asian overseas auditions (incl. Qingdao, 14 November 2026): apply by 1 October 2026. Electronic & Produced Music: 5 January 2027 (portfolio 12 January 2027). New York: 1 December 2026.\nApplication fee £129, payable at application and non-refundable; the Supported Application Scheme can reduce or waive it.",
        "enType": "summary",
        "src": [
          "https://www.gsmd.ac.uk/study-with-guildhall/music/music-department-application-deadlines",
          "https://www.gsmd.ac.uk/study-with-guildhall/apply-to-guildhall/auditions-and-interviews/music-auditions-overseas"
        ],
        "school": "guildhall",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-academic-classical",
        "level": "UG",
        "majors": [
          "@classical"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) · 4-year / 3-year direct entry",
        "zh": "- 入学当年 12 月 31 日前年满 18 周岁\n- **4 年制**：GCE A-level 至少 2 门达 E 级及以上（通常含音乐），另有 3 门不同科目 GCSE 达 A*–C / 9–4，或同等学历\n- **3 年制（直入二年级）**：A-level 3 门达 AAB（通常含音乐），并须取得 HE Level 4 音乐表演文凭（如 DipABRSM 或 ATCL）\n- 须通过 RNCM 考试，演奏水平至少相当于 ABRSM 8 级",
        "en": "All applicants must be at least 18 years of age on 31 December in the year of entry.\nAll applicants must have passes at GCE A level (A2) in a minimum of two subjects at grade E or above, normally including music, and passes in three different subjects at GCSE level (grades A*-C/9-4) or acceptable equivalent.\nAll applicants must pass an RNCM audition in the year prior to entry, demonstrating a high standard of performance (or composition ability for composers) and potential, of at least ABRSM Grade 8 standard or equivalent.\n(BMus 3-year, direct entry to Year 2) All applicants must have passes at GCE A level (or equivalent) in at least three different subjects, normally including music, at grades AAB. All applicants must pass a HE Level 4 diploma in music performance (such as DipABRSM or ATCL).",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/entrance-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-academic-pop",
        "level": "UG",
        "majors": [
          "@pop"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) Popular Music · UCAS 201F",
        "zh": "- 入学当年 12 月 31 日前年满 18 周岁\n- 2 门 A-level，或 Rockschool Level 3 / BTEC National Diploma（音乐相关），或国际同等学历\n- 4 门 GCSE 达 A*–C（须含数学与英语）\n- 乐理水平相当于 ABRSM 5 级乐理\n- 须通过 RNCM 考试，演奏水平相当于 ABRSM / Rockschool / Trinity 8 级\n- 主修领域四选一：Performance 表演 / Composition 创作 / Production 制作 / Artist Development 艺人发展",
        "en": "All applicants must be at least 18 years of age on 31 December in the year of entry.\nAll applicants must pass an RNCM audition in the year prior to entry, demonstrating a high standard of performing ability, equivalent to ABRSM, Rockschool or Trinity Grade 8.\nAll applicants must have a level of theoretical ability equivalent to ABRSM Grade 5 theory.\nAll applicants must achieve 2 A levels, Rockschool Level 3 Music Practitioner or Creative Music Industry qualification, or BTEC National Diploma in a music related subject, or international equivalent.\nAll applicants must achieve 4 passes (A*- C) at GCSE including Maths and English.",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/what-you-can-study/undergraduate/bachelor-of-music-popular-music/"
        ],
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "Master of Music (MMus) / Master of Performance (MPerf)",
        "zh": "## Master of Music（MMus）\n- 须持有良好等级的本科学位或同等资历（通常为音乐专业，FHEQ Level 6）\n- 须通过 RNCM 考试\n- 提交学术写作样本，最多 1000 字，须体现规范的学术引用格式\n## Master of Performance（MPerf）\n- 通常须持有良好本科学位或同等资历，本科专业不限，或具备同等专业水准\n- 须通过 RNCM 考试",
        "en": "Master of Music: All applicants must pass an RNCM audition and hold a good degree or equivalent (normally in Music: FHEQ Level 6).\nMaster of Performance: All MPerf entrants must pass an RNCM audition and normally hold a good degree or equivalent (or be of equivalent professional standing).",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/entrance-requirements/",
          "https://www.rncm.ac.uk/study-here/what-you-can-study/graduate/master-of-music/"
        ],
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus (Hons) / BMus Popular Music",
        "zh": "- **BMus 4 年制**：IELTS 各单项均不低于 5.5（CEFR B2）\n- **BMus 3 年制直入二年级**：IELTS 各单项均不低于 7.0（CEFR C1）\n- **BMus Popular Music**：IELTS 各单项均不低于 5.5（CEFR B2）\n- 可接受考试：IELTS Academic、PTE Academic、Trinity ISE、剑桥英语；官网未列出 TOEFL / Duolingo，持此类成绩须先向招生办确认\n- 对照：IELTS 5.5 ≈ PTE 59+ ≈ Trinity ISE II Pass ≈ Cambridge 162",
        "en": "Bachelor of Music with Honours (4 years): IELTS 5.5 or equivalent in each and every component (CEFR B2 in each and every component).\nBachelor of Music with Honours (3 years with direct entry to Year 2): IELTS 7.0 or equivalent in each and every component (CEFR C1 in each and every component).\nBachelor of Music with Honours in Popular Music: IELTS 5.5 or equivalent in each and every component (CEFR B2 in each and every component).",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/international-students/english-language-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus 4 年制",
            "pen": "BMus (4 years)",
            "o": "5.5",
            "m": "5.5",
            "mj": [
              "@classical"
            ]
          },
          {
            "p": "BMus 3 年制（直入二年级）",
            "pen": "BMus (3 years, direct entry to Year 2)",
            "o": "7.0",
            "m": "7.0",
            "mj": [
              "@classical"
            ]
          },
          {
            "p": "BMus Popular Music",
            "pen": "BMus Popular Music",
            "o": "5.5",
            "m": "5.5",
            "mj": [
              "@pop"
            ]
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MMus / MPerf",
        "zh": "- **MMus（1 年 / 2 年）**：IELTS 总分 6.0，各单项不低于 5.5；部分方向可能要求 6.5 或 7.0（官网未逐一列明，须按具体方向向招生办确认）\n- **Master of Performance**：IELTS 各单项均不低于 5.5（CEFR B2）\n- 可接受考试：IELTS Academic、PTE Academic、Trinity ISE、剑桥英语；官网未列出 TOEFL / Duolingo",
        "en": "Master of Music (2 years or 1 year): IELTS 6.0, with no less than 5.5 in each component (or equivalent as defined by UKVI).\nMaster of Performance (2 year or 1 year): IELTS 5.5 or equivalent in each and every component (CEFR B2 in each and every component).",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/international-students/english-language-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "ielts": [
          {
            "p": "MMus",
            "pen": "MMus",
            "o": "6.0",
            "m": "5.5",
            "n": "部分方向可能要求 6.5 / 7.0",
            "nen": "Some pathways may require 6.5 / 7.0"
          },
          {
            "p": "Master of Performance",
            "pen": "Master of Performance",
            "o": "5.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus (Hons) Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-keyboard-studies-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 三首风格对比的自选曲目，总时长约 15–20 分钟，至少一首背谱\n- 另交约 6 分钟问答视频：诠释理念、既往曲目、偏好作曲家、室内乐经验、听音习惯等\n- 考官从提交曲目中选听；截止 2026 年 10 月 1 日",
            "en": "You should prepare THREE contrasting pieces of your choice lasting about 15 – 20 minutes, ONE of which must be played from memory. Also record a question-and-answer video (around six minutes). Deadline 1 October 2026 (Acceptd).",
            "enType": "summary",
            "t": "第一轮 · 预审录像（海外考生，Acceptd）",
            "ten": "Round 1 · Pre-recorded audition (Acceptd)"
          },
          {
            "k": "live",
            "zh": "- 曲目要求同上，无需提前交录像\n- 当天加试视奏",
            "en": "Same repertoire; no recording needed in advance; sight-reading on the day.",
            "enType": "summary",
            "t": "现场考试（曼彻斯特）",
            "ten": "Live audition (Manchester)"
          },
          {
            "k": "online",
            "zh": "- Zoom 面试，讨论求学意愿与院校匹配度\n- 快速识谱（quick study）曲目会提前邮件发送",
            "en": "Zoom interview about your motivation and fit; a quick-study piece is emailed in advance.",
            "enType": "summary",
            "t": "线上面试（录像入围者）",
            "ten": "Online interview (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Piano (Solo)",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-keyboard-studies-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 40 分钟风格对比的节目单，考官从中选听约 15 分钟\n- 除自选的当代曲目外均须背谱；尽量一镜到底\n- 另交 6 分钟问答视频 + 300–500 字书面陈述（研究生学习目标）",
            "en": "Please prepare 40 MINUTES of repertoire by way of a contrasting programme. The panel will choose approximately 15 minutes from this repertoire. The programme should be played from memory, except for contemporary repertoire at the candidate's choosing, and should be recorded in one take if possible. Submit a 300-500 word written statement outlining your goals for postgraduate study.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 曲目同上；当天加试视奏",
            "en": "Same programme; sight-reading on the day.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- 快速识谱与视奏曲目会提前邮件发送",
            "en": "Quick-study and sight-reading material is emailed in advance.",
            "enType": "summary",
            "t": "线上面试（入围者）",
            "ten": "Online interview (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "PG Piano (Collaborative) / Répétiteurs",
        "zh": "RNCM 有两个相关方向，细节略有差异，申请前请向招生办确认归属。",
        "en": "RNCM lists two related routes with slightly different details; confirm with admissions before applying.",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-keyboard-studies-audition-requirements/",
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-vocal-studies-and-opera-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 45 分钟节目单：一首完整的二重奏奏鸣曲 + 一部完整的艺术歌曲套曲或一组歌曲 + 一首钢琴独奏（≤5 分钟）\n- 不接受协奏曲、歌剧或清唱剧咏叹调及其他管弦乐改编谱\n- 另交 6 分钟问答视频与 300–500 字书面陈述",
            "en": "Please prepare a programme of 45 minutes including a complete duo sonata and a complete song cycle or group of songs (no concertos, operatic or oratorio arias, or other orchestral reductions) and one solo piano piece. The solo piano piece should not exceed 5 minutes.",
            "enType": "original",
            "t": "Collaborative Piano · 预审录像",
            "ten": "Collaborative Piano · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 视奏与快速识谱；须自备合作搭档",
            "en": "Sight-reading and quick study; bring your own duo partner.",
            "enType": "summary",
            "t": "Collaborative Piano · 现场考试",
            "ten": "Collaborative Piano · Live audition"
          },
          {
            "k": "pre",
            "zh": "- 一首早期浪漫派或浪漫派钢琴独奏（≤5 分钟，须展示技巧）\n- 两段含多个角色的歌剧选段（合计≤10 分钟）\n- 2 分钟自我介绍",
            "en": "Please prepare, of your own choice, ONE piano solo (maximum five minutes) from the Early Romantic or Romantic period that demonstrates a level of virtuosity, and TWO operatic excerpts (maximum 10 minutes in total) containing more than one character.",
            "enType": "original",
            "t": "Répétiteurs · 预审录像",
            "ten": "Répétiteurs · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 同样曲目 + 现场视奏 + 面试",
            "en": "Same repertoire plus sight-reading and an interview.",
            "enType": "summary",
            "t": "Répétiteurs · 现场考试",
            "ten": "Répétiteurs · Live audition"
          },
          {
            "k": "online",
            "zh": "- 一首浪漫派钢琴独奏（≤5 分钟）\n- **两段对比的歌剧场景**（最好是重唱或多角色场景，合计≤10 分钟），可自愿参与演唱\n- 可能加视奏与简短面试",
            "en": "ONE piano solo of your own choice (ideally from the romantic period, lasting no longer than five minutes) and TWO contrasting operatic scenes of your own choice (ideally ensemble scenes or scenes which involve multiple characters, last no longer than 10 minutes in total).",
            "enType": "original",
            "t": "Répétiteurs · 线上考试（入围者）",
            "ten": "Répétiteurs · Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-aud-voice",
        "level": "ALL",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Vocal Studies and Opera · UG & PG",
        "zh": "本科与研究生要求相同。注意：线上考试曲目数量少于预审。",
        "en": "Same for undergraduate and postgraduate. Note the online round uses fewer pieces than the pre-screening.",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-vocal-studies-and-opera-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- **三首**时期与风格对比的自选曲目，总时长不超过 12 分钟，须背谱\n- 每首前简单报幕（曲名 + 作曲家）\n- 2 分钟自我介绍（可单独录制）\n- 一段英语朗读（散文、诗歌或报刊节选均可）",
            "en": "Please select THREE pieces of your own choice (maximum 12 minutes in total) to be sung from memory, contrasting in period and style. Your recording should also include a two-minute introduction. Applicants should also prepare a short spoken passage in English which can be either prose or poetry, or, indeed, an extract from a newspaper article.",
            "enType": "original",
            "t": "第一轮 · 预审录像（Acceptd）",
            "ten": "Round 1 · Pre-recorded audition (Acceptd)"
          },
          {
            "k": "live",
            "zh": "- 同样三首曲目（考官可能不听完全部）\n- 英语朗读（考察音高、节奏、能量、共鸣）\n- 面试",
            "en": "The same three pieces (the panel may not hear all), the spoken English passage and an interview.",
            "enType": "summary",
            "t": "现场考试（英国境内到场，无需交预审录像）",
            "ten": "Live audition (no pre-recording needed)"
          },
          {
            "k": "online",
            "zh": "- **两首**对比的自选曲目，合计不超过 10 分钟，可与预审曲目重复\n- Zoom 现场演唱 + 简短面试",
            "en": "Please select TWO contrasting pieces of your own choice (maximum 10 minutes in total), that you think best demonstrate your skills and ability. Sung live over Zoom, with a short interview.",
            "enType": "summary",
            "t": "线上考试（入围的海外考生，Zoom）",
            "ten": "Online audition (shortlisted overseas applicants, Zoom)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-aud-violin",
        "level": "UG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus (Hons) Violin",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-strings-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 指定曲目一选一：莫扎特任一小提琴协奏曲第 1 或第 3 乐章；海顿 C 大调协奏曲第 1 或第 3 乐章；巴赫无伴奏奏鸣曲 / 组曲或有伴奏奏鸣曲（BWV 1014–9、BWV 1020–5）中两个对比乐章；泰勒曼无伴奏幻想曲中两个对比乐章\n- 另加一首与指定曲目时期、风格对比的自选曲",
            "en": "You should choose ONE set piece from: W A Mozart – movement 1 or 3 from any Violin Concerto; Joseph Haydn – movement 1 or 3 from Concerto in C; J S Bach – two contrasted movements from the solo Sonatas or Partitas or the accompanied Sonatas (BWV 1014 – 9 or BWV 1020 – 5); Georg Telemann – two contrasted movements from the solo Fantasias AND A piece of your own choice, which contrasts in period and style with your first choice.",
            "enType": "original",
            "t": "曲目（预审与现场相同）",
            "ten": "Repertoire (pre-recorded and live)"
          },
          {
            "k": "pre",
            "zh": "- 录像总时长不超过 15 分钟（含 2 分钟自我介绍）\n- 曲目 / 乐章在 15 分钟内尽量完整录制",
            "en": "Please record your chosen pieces/movements in their entirety where they fit within 15 minutes of recorded material. Your submission should also include a two-minute introduction.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 面试，可能加快速识谱（quick study）",
            "en": "Your audition will also include an interview. You may also be asked to perform a quick study.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- **另一首** ABRSM 8 级及以上曲目，不超过 5 分钟（不同于预审曲目）\n- 快速识谱曲目与面试安排会提前发送",
            "en": "Here you should perform a different piece of ABRSM Grade 8 standard or above lasting no longer than five minutes. Quick-study material and interview details are sent in advance.",
            "enType": "summary",
            "t": "线上考试（入围者）",
            "ten": "Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rncm-ug-aud-viola",
        "level": "UG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus (Hons) Viola",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-strings-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 指定曲目一选一：霍夫迈斯特 D 大调协奏曲第 1 或第 3 乐章；霍夫迈斯特降 B 大调协奏曲第 1 乐章；施塔米茨 D 大调协奏曲第 1 乐章；巴赫第 2–6 号大提琴组曲中提琴改编版中两个对比乐章（须含前奏曲）\n- 另加一首与指定曲目时期、风格对比的自选曲",
            "en": "You should choose ONE set piece from: Franz Anton Hoffmeister movement 1 from Concerto in D; Franz Anton Hoffmeister movement 3 from Concerto in D; Franz Anton Hoffmeister movement 1 from Concerto in Bb; Carl Stamitz movement 1 from Concerto in D; J S Bach – two contrasted movements from a viola transcription of Bach Cello Suites 2 – 6, to include a Prelude. AND A piece of your own choice, which contrasts in period and style with your first choice.",
            "enType": "original",
            "t": "曲目（预审与现场相同）",
            "ten": "Repertoire (pre-recorded and live)"
          },
          {
            "k": "pre",
            "zh": "- 录像总时长不超过 15 分钟（含 2 分钟自我介绍）\n- 曲目 / 乐章在 15 分钟内尽量完整录制",
            "en": "Please record your chosen pieces/movements in their entirety where they fit within 15 minutes of recorded material. Your submission should also include a two-minute introduction.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 面试，可能加快速识谱（quick study）",
            "en": "Your audition will also include an interview. You may also be asked to perform a quick study.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- **另一首** ABRSM 8 级及以上曲目，不超过 5 分钟（不同于预审曲目）\n- 快速识谱曲目与面试安排会提前发送",
            "en": "Here you should perform a different piece of ABRSM Grade 8 standard or above lasting no longer than five minutes. Quick-study material and interview details are sent in advance.",
            "enType": "summary",
            "t": "线上考试（入围者）",
            "ten": "Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rncm-ug-aud-cello",
        "level": "UG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus (Hons) Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-strings-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 指定曲目一选一：海顿 C 大调或 D 大调协奏曲第 1 或第 3 乐章；C.P.E. 巴赫 A 大调协奏曲（Salabert 版 EMS 5391）；巴赫第 2–6 号组曲中两个对比乐章（须含前奏曲）；博凯里尼降 B 大调或 G 大调协奏曲第 1 乐章\n- 另加一首与指定曲目时期、风格对比的自选曲",
            "en": "You should choose ONE set piece from: Joseph Haydn – movement 1 or 3 from Concerto in C or D; C P E Bach Concerto in A (edition Salabert (EMS 5391)); J S Bach – two contrasted movements from Suites 2 – 6, to include a Prelude; Luigi Boccherini – movement 1 from Concerto in B flat or G AND A piece of your own choice, which contrasts in period and style with your first choice.",
            "enType": "original",
            "t": "曲目（预审与现场相同）",
            "ten": "Repertoire (pre-recorded and live)"
          },
          {
            "k": "pre",
            "zh": "- 录像总时长不超过 15 分钟（含 2 分钟自我介绍）\n- 曲目 / 乐章在 15 分钟内尽量完整录制",
            "en": "Please record your chosen pieces/movements in their entirety where they fit within 15 minutes of recorded material. Your submission should also include a two-minute introduction.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 面试，可能加快速识谱（quick study）",
            "en": "Your audition will also include an interview. You may also be asked to perform a quick study.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- **另一首** ABRSM 8 级及以上曲目，不超过 5 分钟（不同于预审曲目）\n- 快速识谱曲目与面试安排会提前发送",
            "en": "Here you should perform a different piece of ABRSM Grade 8 standard or above lasting no longer than five minutes. Quick-study material and interview details are sent in advance.",
            "enType": "summary",
            "t": "线上考试（入围者）",
            "ten": "Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rncm-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus (Hons) Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-strings-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 指定曲目一选一：奇马多罗 G 大调协奏曲第 1 乐章；博泰西尼 a 小调协奏曲第 1 乐章；迪特斯多夫第 2 协奏曲第 1 乐章；或从维瓦尔第大提琴奏鸣曲（Zimmermann 改编）、马尔切洛奏鸣曲 Op.2、德费施 G 大调奏鸣曲中选两个对比乐章\n- 另加一首与指定曲目时期、风格对比的自选曲",
            "en": "You should choose ONE from: Giambattista Cimador – movement 1 from Concerto in G; Giovanni Bottesini – movement 1 from Concerto in A minor; Carl Ditters von Dittersdorf – movement 1 from Concerto No 2 Or TWO contrasted movements from: Antonio Vivaldi – (trans Zimmermann) Cello Sonatas; Benedetto Marcello Sonatas Op 2 OR Willem De Fesch Sonata in G AND A piece of your own choice, which contrasts in period and style with your first piece.",
            "enType": "original",
            "t": "曲目（预审与现场相同）",
            "ten": "Repertoire (pre-recorded and live)"
          },
          {
            "k": "pre",
            "zh": "- 录像总时长不超过 15 分钟（含 2 分钟自我介绍）\n- 曲目 / 乐章在 15 分钟内尽量完整录制",
            "en": "Please record your chosen pieces/movements in their entirety where they fit within 15 minutes of recorded material. Your submission should also include a two-minute introduction.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 面试，可能加快速识谱（quick study）",
            "en": "Your audition will also include an interview. You may also be asked to perform a quick study.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- **另一首** ABRSM 8 级及以上曲目，不超过 5 分钟（不同于预审曲目）\n- 快速识谱曲目与面试安排会提前发送",
            "en": "Here you should perform a different piece of ABRSM Grade 8 standard or above lasting no longer than five minutes. Quick-study material and interview details are sent in advance.",
            "enType": "summary",
            "t": "线上考试（入围者）",
            "ten": "Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rncm-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Strings",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/rncm-school-of-strings-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 两首风格对比的作品，其中一首须为巴洛克或古典时期（四种弦乐器相同）",
            "en": "Applicants for postgraduate study should perform TWO contrasting works, one of which should be from the baroque/classical period.",
            "enType": "original",
            "t": "曲目（预审与现场相同）",
            "ten": "Repertoire (pre-recorded and live)"
          },
          {
            "k": "pre",
            "zh": "- 录像总时长不超过 15 分钟（含 2 分钟自我介绍）\n- 曲目 / 乐章在 15 分钟内尽量完整录制",
            "en": "Please record your chosen pieces/movements in their entirety where they fit within 15 minutes of recorded material. Your submission should also include a two-minute introduction.",
            "enType": "original",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-recorded audition"
          },
          {
            "k": "live",
            "zh": "- 面试，可能加快速识谱（quick study）",
            "en": "Your audition will also include an interview. You may also be asked to perform a quick study.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "online",
            "zh": "- **另一首** ABRSM 8 级及以上曲目，不超过 5 分钟（不同于预审曲目）\n- 快速识谱曲目与面试安排会提前发送",
            "en": "Here you should perform a different piece of ABRSM Grade 8 standard or above lasting no longer than five minutes. Quick-study material and interview details are sent in advance.",
            "enType": "summary",
            "t": "线上考试（入围者）",
            "ten": "Online audition (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rncm-ug-aud-popvoice",
        "level": "UG",
        "majors": [
          "popvoice",
          "songwriting"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Popular Music · Voice / Singer-Songwriter",
        "zh": "词曲创作（Composition 主修）官网未单列预审要求，唱作人通常按本路径准备，建议向招生办确认。",
        "en": "No separate pre-screening is listed for the Composition (songwriting) pathway; singer-songwriters usually follow this route — confirm with admissions.",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/popular-music-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 一首自选曲目（不可使用考级曲目）\n- 指定曲目二选一：Get Here（Jessie J & Jools Holland）或 Human（Rag'n'Bone Man）\n- 2 分钟自我介绍（可单独录制或放在主录像中）",
            "en": "You should perform ONE piece of your own choice (excluding graded examination pieces) plus a set piece: Get Here – Jessie J and Jools Holland OR Human – Rag'n'Bone Man. All applicants should include a two-minute introduction.",
            "enType": "original",
            "t": "Stage 1 · 预审录像（Acceptd）",
            "ten": "Stage 1 · Pre-recorded audition (Acceptd)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 演奏预审曲目或新曲目，不超过 5 分钟\n- 声乐技术考核：元音练习、音程、和弦演唱\n- 面试：个人背景与学习意愿",
            "en": "Perform the same two pieces you submitted as part of your initial recording, or a new piece, lasting no longer than five minutes, followed by musicianship tests and an interview. Vocal tests include vowel exercises, intervals and chord singing.",
            "enType": "summary",
            "t": "Stage 2 · 现场或线上",
            "ten": "Stage 2 · In person or online"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-aud-popinst",
        "level": "UG",
        "majors": [
          "popinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Popular Music · Instruments",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/popular-music-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 一首自选曲目（不可使用考级曲目）+ 按乐器的指定曲目：\n- 贝斯：Animal Spirits（Vulfpeck）\n- 鼓：Stand Up（The PB Underground）\n- 电吉他：Beat It（Michael Jackson）\n- 键盘：Rosanna（Toto）\n- 其他乐器：两首风格对比的流行风格曲目，至少一首有伴奏\n- 2 分钟自我介绍",
            "en": "You should perform ONE piece of your own choice (excluding graded examination pieces) plus a set piece: Bass Guitar — Animal Spirits – Vulfpeck; Drum Kit — Stand Up – The PB Underground; Electric Guitar — Beat It – Michael Jackson; Keyboards — Rosanna – Toto. (Other instrumentalists) submit a recording of two contrasting pop influenced pieces, at least one accompanied. Include a two-minute introduction.",
            "enType": "original",
            "t": "Stage 1 · 预审录像（Acceptd）",
            "ten": "Stage 1 · Pre-recorded audition (Acceptd)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 演奏预审曲目或新曲目，不超过 5 分钟\n- 技术考核：吉他 / 贝斯 / 键盘考音阶、调式、琶音、和弦排列；鼓考双跳滚奏、基本功与律动\n- 面试：个人背景与学习意愿",
            "en": "Perform the same two pieces you submitted as part of your initial recording, or a new piece, lasting no longer than five minutes, followed by musicianship tests and an interview. Tests cover scales, modes, arpeggios and voicings (guitar/bass/keys) or double-stroke rolls, rudiments and grooves (drums).",
            "enType": "summary",
            "t": "Stage 2 · 现场或线上",
            "ten": "Stage 2 · In person or online"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-port-production",
        "level": "UG",
        "majors": [
          "production"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "BMus Popular Music · Production",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/popular-music-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 两首风格对比的作品，须在 DAW 中制作完成\n- 同时提交音频与实时录屏视频，展示制作过程\n- 2 分钟自我介绍",
            "en": "(Music Production) submit two contrasting pieces recorded on a DAW with audio and real time video. All applicants should include a two-minute introduction.",
            "enType": "original",
            "t": "Stage 1 · 作品提交（Acceptd）",
            "ten": "Stage 1 · Submission (Acceptd)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 演奏预审曲目或新曲目，不超过 5 分钟\n- 作品展示 + 音乐素养考核\n- 面试：个人背景与学习意愿",
            "en": "Perform the same two pieces you submitted as part of your initial recording, or a new piece, lasting no longer than five minutes, followed by musicianship tests and an interview. Present your work alongside musicianship tests.",
            "enType": "summary",
            "t": "Stage 2 · 现场或线上",
            "ten": "Stage 2 · In person or online"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-aud-pop",
        "level": "PG",
        "majors": [
          "popvoice",
          "popinst",
          "songwriting"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MPerf Popular Music",
        "zh": "研究生阶段未单列词曲创作的提交要求，建议向招生办确认。",
        "en": "No separate songwriting submission is listed at postgraduate level; confirm with admissions.",
        "enType": "original",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/popular-music-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- **三首**风格对比的曲目 / 歌曲，须体现研究生水平的技术与音乐挑战\n- 2 分钟自我介绍",
            "en": "THREE contrasting pieces/songs that demonstrate a range of technical and musical challenges appropriate to postgraduate-level study, plus a two-minute introduction.",
            "enType": "original",
            "t": "Stage 1 · 预审录像（Acceptd）",
            "ten": "Stage 1 · Pre-recorded audition (Acceptd)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 演奏预审曲目或新曲目，不超过 5 分钟\n- 乐理 / 技术考核，形式同本科、难度按研究生水平\n- 面试：个人背景与学习意愿",
            "en": "Perform the same two pieces you submitted as part of your initial recording, or a new piece, lasting no longer than five minutes, followed by musicianship tests and an interview. Format as for undergraduates, adjusted to postgraduate level.",
            "enType": "summary",
            "t": "Stage 2 · 现场或线上",
            "ten": "Stage 2 · In person or online"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-port-production",
        "level": "PG",
        "majors": [
          "production"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "MMus / MPerf Popular Music · Production",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/popular-music-audition-requirements/"
        ],
        "school": "rncm",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 两首风格对比的 DAW 制作作品，附实时录屏视频\n- 2 分钟自我介绍",
            "en": "Two contrasting pieces produced on a DAW with audio and real-time screen video, plus a two-minute introduction.",
            "enType": "summary",
            "t": "Stage 1 · 作品提交",
            "ten": "Stage 1 · Submission"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 演奏预审曲目或新曲目，不超过 5 分钟\n- 作品展示 + 考核\n- 面试：个人背景与学习意愿",
            "en": "Perform the same two pieces you submitted as part of your initial recording, or a new piece, lasting no longer than five minutes, followed by musicianship tests and an interview. Present your work alongside musicianship tests.",
            "enType": "summary",
            "t": "Stage 2 · 现场或线上",
            "ten": "Stage 2 · In person or online"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires 提交申请；所有申请人（含现场考生）都须在 Acceptd 注册并提交材料\n## 2027 年入学时间线\n- 申请开放：2026 年 7 月 9 日\n- **申请截止：2026 年 10 月 1 日**（预审录像同步提交）\n- 考试期：2026 年 11–12 月\n- Offer 发放：2026 年 12 月 24 日前\n- 多数课程接受逾期申请（GRNCM/MusB 联合课程、IAD、指挥除外）\n## 录像规范\n- 仅 MP4；机位固定，能看清手部与面部\n- 演奏部分一镜到底、不得剪辑，同一场地同一天录制\n## 费用\n- UCAS Conservatoires 申请费 £34.50\n- RNCM 考试费：单主修 £80，双主修 £120\n## 考点\n- 鼓励到曼彻斯特现场考试；海外考生可交录像，入围后通过 Zoom / Teams 线上面试；无中国大陆现场考点",
        "en": "Applications are made through UCAS Conservatoires; all applicants must also create an Acceptd account and submit materials there.\n2027 entry: applications open 9 July 2026; deadline 1 October 2026 (pre-recorded submissions due at the same time); auditions November–December 2026; offers by 24 December 2026. Late applications are accepted for most programmes except the GRNCM/MusB joint course, IAD and Conducting.\nRecordings: MP4 only, fixed camera, performance recorded in one unedited take, same venue and day.\nFees: UCAS Conservatoires application fee £34.50; RNCM audition fee £80 (single principal study) or £120 (joint principal study).",
        "enType": "summary",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/",
          "https://www.rncm.ac.uk/study-here/make-an-application/your-audition/your-audition-faqs/"
        ],
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027-28 Tuition",
        "zh": "- BMus（各年级）国际学生：£30,700 / 年\n- 英国本地学生：£10,050 / 年（供参考）\n- 学费每年审查，可能调整",
        "en": "BMus (all years): £30,700 per year for international students (UK students £10,050). Fees are reviewed annually and may change.",
        "enType": "summary",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/fees/tuition-fees/"
        ],
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rncm-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027-28 Tuition",
        "zh": "国际学生学费：\n- MMus 1 年制：£39,100\n- MMus 2 年制：£33,100 / 年\n- MPerf 1 年制：£40,500\n- MPerf 2 年制：£33,300 / 年\n- Advanced PGDip：£31,500\n- 学费每年审查，可能调整",
        "en": "International tuition fees 2027-28: MMus 1-year £39,100; MMus 2-year £33,100 per year; MPerf 1-year £40,500; MPerf 2-year £33,300 per year; Advanced PGDip £31,500. Fees are reviewed annually and may change.",
        "enType": "summary",
        "src": [
          "https://www.rncm.ac.uk/study-here/make-an-application/fees/tuition-fees/"
        ],
        "note": "MPerf 英国本地生学费数字异常偏高，做费用规划前建议书面向 RNCM 确认。",
        "school": "rncm",
        "country": "UK",
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) Performance",
        "zh": "- Scottish Highers 3 门通过，或 A-Level 2 门通过\n- IB 总分至少 24 分，其中 3 门 Higher Level\n- 建议科目：音乐与英语（Higher / Advanced Higher / A-Level 或同等）\n- 主修水平通常至少相当于 ABRSM 8 级优秀（Distinction）；未达者也会考虑，不设硬性 Tariff 分数线\n- 接受分多年、多次考出的 Highers 成绩",
        "en": "Scottish Highers — 3 passes. A Levels — 2 passes. International Baccalaureate — minimum score of 24 with 3 subjects at Higher Level.\nMusic at Higher, Advanced Higher or Advanced level or equivalent. English at Higher, Advanced Higher or Advanced level or equivalent.\nSuccessful applicants will normally be of a standard at least equivalent to Grade 8 with Distinction of the Associated Board of the Royal School of Music in their Principal Study.\nWe offer a flexible approach to students taking Higher over more than one academic year and/or who achieve their qualifications in more than one sitting.",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/bmus-hons-performance/"
        ],
        "school": "rcs",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MMus / MA Performance · Collaborative Piano",
        "zh": "- 通常须持有至少 2:2 荣誉学位或海外同等学历，专业须与所申课程相关\n- Collaborative Piano：建议具备与歌手 / 器乐演奏者合作演出的经验，熟悉相关伴奏曲目",
        "en": "Candidates for both the MMus and MA are normally expected to hold a good honours (at least 2:2) degree, or its overseas equivalent, in a subject area relevant to the demands of the programme.",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/mmus-ma-performance/",
          "https://rcs.ac.uk/courses/mmus-ma-accompaniment"
        ],
        "school": "rcs",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-english",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus · MA / MMus Music · Artist Diploma",
        "zh": "本科与研究生音乐类要求相同：\n- **IELTS Academic 总分 6.0，各单项不低于 5.5**\n- TOEFL iBT 总分 80（阅读 18 / 听力 17 / 口语 20 / 写作 17）\n- PTE Academic 总分 59，各单项 59\n- Cambridge English 总分 169，各单项 162\n- **不接受 IELTS Academic Online 与 TOEFL iBT Home Edition**\n- 成绩须在课程开学前 2 年内取得",
        "en": "Bachelor of Music (Honours) and MA/MMus Music, Advanced Postgraduate Diploma in Music, Artist Diploma: IELTS Academic 6.0 with no component below 5.5; TOEFL iBT Overall score of 80, with minimum scores of: Reading – 18, Listening -17, Speaking -20, Writing -17; PTE Academic Overall score of 59 with a minimum of 59 in all components (reading, listening, speaking, writing); Cambridge English Overall score of 169 with a minimum of 162 in all components.\nTests must be taken within two years of the start date of the chosen programme.",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/study/international-students/english-requirements/"
        ],
        "school": "rcs",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus / MMus / MA",
            "pen": "BMus / MMus / MA",
            "o": "6.0",
            "m": "5.5",
            "n": "不接受 IELTS Online",
            "nen": "IELTS Academic Online not accepted"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Keyboard (Piano)",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/bmus-with-honours/keyboard/",
          "https://portal.rcs.ac.uk/som-auditions/pre-audition-information/som-undergraduate/ug-keyboard-audition-requirements/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 约 3 分钟英语口语自我介绍：姓名、音乐背景、志向、申请 RCS 的原因\n- 演奏视频**曲目不限**（不必是正式考试曲目）\n- 青岛 / 新加坡 / 首尔考点截止 2026 年 10 月 1 日（北美考点 12 月 1 日）；Acceptd 提交",
            "en": "International applicants submit a spoken video introduction in English (around 3 minutes: name, musical background, aspirations, reasons for applying) and a performance video with repertoire of their choice. Qingdao/Singapore/Seoul centres: by 1 October 2026 (North America 1 December).",
            "enType": "summary",
            "t": "第一轮 · 预审录像（仅国际申请者）",
            "ten": "Round 1 · Pre-screening (international applicants)"
          },
          {
            "k": "live",
            "zh": "- **三首**风格对比的作品，程度约 8 级或以上\n- 考前 20 分钟热身；含面试\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Performance of three contrasting works which should be of approximately Grade 8 standard or beyond. All in-person auditions will be given a twenty-minute warm up slot prior to their audition. An interview will form part of your audition.",
            "enType": "original",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法到海外考点者可交录像替代，截止 2026 年 10 月 1 日",
            "en": "Applicants unable to attend an overseas centre may submit a recording instead, by 1 October 2026.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          },
          {
            "k": "online",
            "zh": "- 学院可能另安排线上考试 / 面试",
            "en": "The Conservatoire may arrange an online audition or interview.",
            "enType": "summary",
            "t": "线上考试 / 面试（视情况安排）",
            "ten": "Online audition / interview (if arranged)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MA Performance Keyboard",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://rcs.ac.uk/postgraduate/masters-music-mmus/keyboard"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 约 3 分钟英语口语自我介绍：姓名、音乐背景、志向、申请 RCS 的原因\n- 演奏视频**曲目不限**（不必是正式考试曲目）\n- 青岛 / 新加坡 / 首尔考点截止 2026 年 10 月 1 日（北美考点 12 月 1 日）；Acceptd 提交",
            "en": "International applicants submit a spoken video introduction in English (around 3 minutes: name, musical background, aspirations, reasons for applying) and a performance video with repertoire of their choice. Qingdao/Singapore/Seoul centres: by 1 October 2026 (North America 1 December).",
            "enType": "summary",
            "t": "第一轮 · 预审录像（仅国际申请者）",
            "ten": "Round 1 · Pre-screening (international applicants)"
          },
          {
            "k": "live",
            "zh": "- 背谱演奏不少于**三首**风格对比的作品，总时长约 25 分钟\n- 考前 20 分钟热身；含面试；格拉斯哥 2026 年 11 月 2 日当周",
            "en": "Performance of a programme from memory, comprising not less than three contrasting works (total playing time 25 minutes). Twenty-minute warm up; an interview will form part of your audition.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MA Collaborative Piano",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://rcs.ac.uk/courses/mmus-ma-accompaniment"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": [
              "rec"
            ],
            "zh": "- 一首古典小提琴奏鸣曲乐章\n- 一首德国艺术歌曲（Lied）\n- 一首为女高音而作的法国艺术歌曲\n- 提交截止日确定后，学校会提前两周把具体曲目告知申请人",
            "en": "A movement from a classical violin sonata, a German Lied, and a French song for soprano. Once a submission deadline date has been set, repertoire details will be provided to the applicant two weeks prior.",
            "enType": "summary",
            "t": "录像考试 · 指定曲目",
            "ten": "Recorded audition · set repertoire"
          },
          {
            "k": [
              "rec"
            ],
            "zh": "- 不超过 3 分钟英语口语自我介绍\n- 演奏录像须**自行找**歌手 / 器乐搭档合作录制；截止 2026 年 10 月 1 日",
            "en": "A spoken English introduction (up to 3 minutes) and a performance video recorded with your own singer/instrumentalist, by 1 October 2026.",
            "enType": "summary",
            "t": "录像考试 · 提交要求（自备搭档）",
            "ten": "Recorded audition · submission (own partners)"
          },
          {
            "k": "live",
            "zh": "- 学院**提供**歌手与器乐搭档\n- 视奏测试 + 面试（曲目知识、风格认知、演出经验与艺术态度）；考前 20 分钟热身\n- 格拉斯哥 2026 年 11 月 2 日当周\n- ⚠️ 官网把上面的指定曲目写在录像提交部分，没有写明现场考试演奏哪些曲目，请以学校通知为准",
            "en": "Singers and instrumentalists are provided; sight-reading test and interview; twenty-minute warm-up. Glasgow, week of 2 November 2026. The page lists the set repertoire under recorded submissions; it does not state the repertoire for in-person auditions.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "官网把录像称为 recorded audition（录像考试，须自备歌手和器乐搭档），是现场考试（学院提供搭档）之外的另一种方式，没有称为预审（pre-screening），因此 2026-10-17 起从“预审”改标为“录像”。",
        "updated": "2026-10-17"
      },
      {
        "id": "rcs-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Vocal Performance",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/vocal-performance-undergraduate/",
          "https://portal.rcs.ac.uk/som-auditions/pre-audition-information/som-undergraduate/ug-voice-audition-requirements/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 三首风格与情绪对比的古典曲目，至少一首英语、一首外语，全部背谱\n- 一段英语诗歌或散文朗读，不超过 2 分钟\n- 典型组合：英语艺术歌曲或民歌改编 + 意大利古典歌曲（Arie Antiche）+ 德国或法国艺术歌曲 + 英语短诗",
            "en": "Three pieces in contrasting styles and moods, at least one of which should be in English and one in a foreign language (to be sung from memory). A short poetry or prose reading in English lasting no longer than 2 minutes. A typical programme may include an English art song or Folksong setting, an Arie Antiche and a German Lied or French mélodie; and a short poem in English.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 当天两轮；考生自选首曲，评委再选一到两首\n- 可能有简单乐感测试（模唱短旋律、无伴奏唱音阶或琶音），不提供样题\n- 考前 20 分钟热身；**海外考点须自带钢琴伴奏**\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Two rounds on the day; you choose the first piece and the panel chooses one or two more. Candidates may be asked to respond to some simple aural skills tests. Twenty-minute warm-up; bring your own pianist at overseas centres.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法现场考试者可交录像：3 分钟英语口语自我介绍 + 规定曲目",
            "en": "If you cannot attend, submit a 3-minute spoken English introduction and the required repertoire on video.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MA Vocal Performance · Opera",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/vocal-performance-postgraduate/",
          "https://portal.rcs.ac.uk/som-auditions/pre-audition-information/som-postgraduate/opera-vocalstudies-audition-requirements/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 四首风格对比的古典曲目，至少一首英语、一首外语\n- 其中一首为歌剧或清唱剧咏叹调（最好含宣叙调），一首为德国艺术歌曲或法国艺术歌曲\n- 一段英语诗歌或散文朗读，不超过 2 分钟",
            "en": "Candidates should prepare: Four contrasting classical pieces, at least one of which should be in English and one in a foreign language, plus a short poetry or prose reading in English lasting no longer than 2 minutes. One of the items should be an aria from an oratorio or opera, preferably with the recitative; another should be a German Lied or French mélodie.",
            "enType": "original",
            "t": "Vocal Studies（MMus / MA）"
          },
          {
            "k": "live",
            "zh": "- 考生自选首曲，评委再选一到两首；考前 20 分钟热身\n- 面试：对课程的理解、曲目知识、表演实践、演出经验与职业志向",
            "en": "Candidates will be asked to choose their first piece, and the panel will then choose a further one or two pieces. An interview will explore your understanding of the demands of the programme, knowledge of repertoire, aspects of performance practice, performance experience and attitudes, and professional aspirations.",
            "enType": "original",
            "t": "Vocal Studies · 现场考试",
            "ten": "Vocal Studies · Live audition"
          },
          {
            "k": "live",
            "zh": "- 准备三首风格对比的歌剧或清唱剧咏叹调\n- 第一轮：从三首中唱两首",
            "en": "Prepare three contrasting operatic or oratorio arias; round one: sing two of them.",
            "enType": "summary",
            "t": "Opera · 现场第一轮（同日）",
            "ten": "Opera · Live round 1 (same day)"
          },
          {
            "k": "live",
            "zh": "- 小组表演工作坊 + 再唱一首 + 评审面试",
            "en": "Group acting workshop, a further aria and a panel interview.",
            "enType": "summary",
            "t": "Opera · 现场第二轮（同日）",
            "ten": "Opera · Live round 2 (same day)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Strings · Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/strings-undergraduate/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首标准协奏曲的第一乐章（适用时含华彩）\n- 一首风格对比的自选作品：可选标准曲目，也可来自任何流派或文化背景",
            "en": "Violin/Viola/Cello: First movement from a standard concerto (with cadenza where applicable); A contrasting work of your choice. This can be from the standard repertoire or from any genre or cultural background that reflects your interests as an artist.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 考前 20 分钟热身；含面试（音乐背景与未来志向）\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Twenty-minute warm-up; an interview will form part of your audition.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法现场考试者可交录像（Acceptd）：3 分钟以内英语口语自我介绍 + 规定曲目",
            "en": "If you cannot attend, submit a spoken English introduction (up to 3 minutes) and the required repertoire via Acceptd.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Strings · Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/strings-undergraduate/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首风格对比的自选作品：可选标准曲目，也可来自任何流派或文化背景",
            "en": "Double Bass: Two contrasting works of your choice. This can be from the standard repertoire or from any genre or cultural background that reflects your interests as an artist.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 考前 20 分钟热身；含面试（音乐背景与未来志向）\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Twenty-minute warm-up; an interview will form part of your audition.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法现场考试者可交录像（Acceptd）：3 分钟以内英语口语自我介绍 + 规定曲目",
            "en": "If you cannot attend, submit a spoken English introduction (up to 3 minutes) and the required repertoire via Acceptd.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MA Strings · Violin / Viola / Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.rcs.ac.uk/courses/strings-postgraduate/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首**重要**协奏曲的第一乐章（适用时含华彩）\n- 一首风格对比的自选作品（标准曲目或任何流派 / 文化背景）",
            "en": "Violin/Viola/Cello: First movement from a major concerto (with cadenza where applicable); A contrasting work of your choice. This can be from the standard repertoire or from any genre or cultural background that reflects your interests as an artist.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 考前 20 分钟热身；含面试（音乐背景与未来志向）\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Twenty-minute warm-up; an interview will form part of your audition.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法现场考试者可交录像（Acceptd）：3 分钟以内英语口语自我介绍 + 规定曲目",
            "en": "If you cannot attend, submit a spoken English introduction (up to 3 minutes) and the required repertoire via Acceptd.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-aud-doublebass",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / MA Strings · Double Bass",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.rcs.ac.uk/courses/strings-postgraduate/"
        ],
        "school": "rcs",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 一首标准协奏曲的第一乐章（适用时含华彩）\n- 一首风格对比的自选作品",
            "en": "Double Bass: First movement from a standard concerto (with cadenza where applicable), plus a contrasting work of your choice.",
            "enType": "summary"
          },
          {
            "k": "live",
            "zh": "- 考前 20 分钟热身；含面试（音乐背景与未来志向）\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月",
            "en": "Twenty-minute warm-up; an interview will form part of your audition.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 无法现场考试者可交录像（Acceptd）：3 分钟以内英语口语自我介绍 + 规定曲目",
            "en": "If you cannot attend, submit a spoken English introduction (up to 3 minutes) and the required repertoire via Acceptd.",
            "enType": "summary",
            "t": "录像替代",
            "ten": "Recorded alternative"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027/28 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires（R58）或 UCAS Undergraduate（R68）\n- 第二步须注册 Acceptd（app.getacceptd.com/rcs），否则无法安排考试\n## 截止日期\n- **键盘（钢琴）与 Collaborative Piano：所有申请者统一 2026 年 10 月 1 日**\n- 弦乐、声乐等其他方向：英国申请者 2026 年 10 月 1 日；**国际申请者 2026 年 12 月 1 日**\n- 青岛 / 新加坡 / 首尔考点预审录像：2026 年 10 月 1 日\n- 开学：2027 年 9 月 20 日\n## 考点\n- 格拉斯哥 2026 年 11 月 2–6 日；青岛 11 月 18–20 日；新加坡 11 月 14 日；首尔 11 月 22 日（暂定）；北美 2027 年 1 月\n## 费用\n- UCAS 申请费 £34.50；RCS 考试评估费 £65 / 项目（经济困难可减免）\n官网 How to Apply 总览页仍显示上一周期日期，以上按各系页面录入。",
        "en": "Apply via UCAS Conservatoires (R58) or UCAS Undergraduate (R68), then register on Acceptd to be scheduled for audition.\nDeadlines: Keyboard and Collaborative Piano — 1 October 2026 for all applicants; other performance areas — UK applicants 1 October 2026, international applicants 1 December 2026. Pre-screening for Qingdao/Singapore/Seoul centres: 1 October 2026. Programmes start 20 September 2027.\nAuditions: Glasgow 2–6 November 2026; Qingdao 18–20 November 2026; Singapore 14 November; Seoul 22 November (provisional); North America January 2027.\nFees: UCAS £34.50; RCS audition administration fee £65 per programme (waivers available).",
        "enType": "summary",
        "src": [
          "https://www.rcs.ac.uk/study/how-to-apply/ug-pgt/",
          "https://www.rcs.ac.uk/courses/keyboard-undergraduate/",
          "https://www.rcs.ac.uk/courses/strings-undergraduate/"
        ],
        "school": "rcs",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026/27 Tuition (for reference)",
        "zh": "- BMus 国际学生（含欧盟）：£29,786 / 年\n- 苏格兰本地生 £1,820 / 年；英国其他地区 / 爱尔兰 £9,790 / 年（供参考）",
        "en": "BMus: £29,786 per year for international (including EU) students; Scotland £1,820; RUK/ROI £9,790 (2026/27).",
        "enType": "summary",
        "src": [
          "https://www.rcs.ac.uk/courses/bmus-hons-performance/"
        ],
        "school": "rcs",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rcs-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026/27 Tuition (for reference)",
        "zh": "国际学生：\n- MMus（2 年制）：£29,786 / 年\n- MA（1 年制）：£37,372\n声乐方向本地生学费单独定价（MMus £14,861 / 年，MA £20,595），国际生费率以官网当期为准。\n生活费官方估算：£11,200–£15,300 / 年。",
        "en": "International: MMus (2 years) £29,786 per year; MA (1 year) £37,372 (2026/27). Living costs estimated at £11,200–£15,300 per year.",
        "enType": "summary",
        "src": [
          "https://www.rcs.ac.uk/courses/mmus-ma-performance/",
          "https://rcs.ac.uk/courses/mmus-ma-accompaniment"
        ],
        "school": "rcs",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) Music · UCAS 300F",
        "zh": "- UCAS Tariff 最低 32 分（A-level 约 EE；AS-level 须与 A-level 科目不同；最多计三门）\n- IB 总分至少 24 分\n- 苏格兰 Advanced Highers DDD，或 2 门 Advanced Higher（DD）+ 2 门 Higher（DD）\n- 亦接受 BTEC、Access to HE、T Level、爱尔兰毕业证书等；未列出的学历联系招生办\n- 另须通过考试（Audition）+ 面谈（Interview）+ 音乐测试（综合乐理与音乐素养，含和声与听力）\n- 主修方向：Performance / Composition / Music Technology",
        "en": "32 UCAS Tariff points. A Level: 32 UCAS Tariff points / EE (or equivalent). AS Level: Must be in a different subject to A Levels. A maximum of three subjects will be considered.\nObtain a minimum of 24 points overall (International Baccalaureate).\nApplicants will also need to complete an audition for this course, together with a test of general musical knowledge and musicianship skills, including harmony and aural.",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/courses/music-bmus-honours-2026-27",
          "https://www.ucas.com/explore/courses/035f0b4f-dbf6-ec59-f618-b7e6732e2d7d/course?studyYear=2027"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MMus / PgDip / PgCert · AdvPgDip",
        "zh": "## MMus / PgDip Performance\n- 英国学生通常须有荣誉学位；国际学生须有学士学位或同等文凭（最好但不必须是音乐专业）\n- 无学位但有突出专业演出经历、考试表现优异者也可能被考虑\n- 须通过考试 + 面谈\n## AdvPgDip Professional Performance（Post-Masters）\n- 须有研究生学历（最好是硕士），通常为表演方向，或有可核实的专业级公开演出经历\n- 申请时提交个人简历与演出清单",
        "en": "MMus/PgDip: an honours degree (UK) or a bachelor's degree or equivalent diploma (international), ideally but not necessarily in music; applicants without a degree but with outstanding professional experience and audition may be considered.\nAdvPgDip: A postgraduate qualification (preferably Masters level), normally (but not necessarily) specialising in performance and/or substantial, verifiable public performance experience at a professional level. You will need to demonstrate that you're able to perform at a professional level and should submit a biography and list of performances at the time of application.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/courses/performance-mmus-pgdip-2026-27",
          "https://www.bcu.ac.uk/conservatoire/courses/professional-performance-adv-pgdip-2026-27"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus (Hons)",
        "zh": "- **IELTS Academic 总分 6.0，各单项不低于 5.5**\n- 接受 UKVI 认可的 SELT；TOEFL / PTE / Duolingo 等未列换算分，须向招生办确认\n- 未达标可读 6 周或 10 周语言预科（Pre-Sessional English）",
        "en": "IELTS Minimum overall score of 6.0, with no less than 5.5 in each band.\nA minimum of IELTS 5.5 or equivalent is required in all four skills areas to secure a student visa. 6- or 10-week Pre-Sessional English courses are available.",
        "enType": "original",
        "src": [
          "https://www.ucas.com/explore/courses/035f0b4f-dbf6-ec59-f618-b7e6732e2d7d/course?studyYear=2027",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/english-language-requirements"
        ],
        "school": "rbc",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus (Hons)",
            "pen": "BMus (Hons)",
            "o": "6.0",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MMus · PgDip · AdvPgDip",
        "zh": "- **MMus（2 年全日制 / 3 年非全日制）**：IELTS 总分 6.0，各单项不低于 5.5\n- **MMus 1 年制强化**：IELTS 总分 7.0\n- PgDip / AdvPgDip：IELTS 总分 6.0\n- （参考）MA Musicology 7.0，各单项 6.5\n- 签证最低要求：四项均不低于 5.5；其他考试换算须向招生办确认",
        "en": "Two-year full time or three-year part-time study - IELTS: overall score 6 (course page: no less than 5.5 in each band).\nOne-year Intensive study - IELTS: overall score 7.0.\nIELTS: overall score 6.0 (BMus (Hons), PgDip, AdvPgDip).\nA minimum of IELTS 5.5 or equivalent is required in all four skills areas to secure a student visa.",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/international-students/english-language-requirements",
          "https://www.ucas.com/explore/courses/c67adc90-218d-c151-4a83-e55212616d8e/course?studyYear=2027"
        ],
        "school": "rbc",
        "country": "UK",
        "ielts": [
          {
            "p": "MMus（2 年全日制）",
            "pen": "MMus (2 years full-time)",
            "o": "6.0",
            "m": "5.5"
          },
          {
            "p": "MMus（1 年强化）",
            "pen": "MMus (1-year intensive)",
            "o": "7.0",
            "m": "—",
            "n": "官网未列单项",
            "nen": "Component scores not stated"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Performance · Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/submitting-an-audition-recording"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 三首（或乐章）不同风格与时期的作品，**总时长至少 20 分钟**\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Please perform a programme three pieces (or movements) of different styles and periods of your own choice. The programme should be at least 20 minutes in length, and must be recorded in one single take. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 三首（或乐章）不同风格与时期的自选作品\n- 可能加试视奏\n- 面谈：音乐兴趣、经历、想在课程中探索的内容与毕业后目标\n- 可在本校、中国大陆现场审核点或线上进行",
            "en": "You will be asked to perform three pieces (or movements) of different styles and periods of your own choice. You may be asked to sight-read. A conversational interview follows. Auditions can be held in Birmingham, at a China Mainland venue or virtually.",
            "enType": "summary",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / PgDip Performance · Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/submitting-an-audition-recording"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 不同风格或时期的作品（或乐章），**总时长至少 40 分钟**\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Please perform a programme of pieces (or movements) of different styles or periods of your own choice. The programme should be at least 40 minutes in length, and must be recorded in one single take. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 至少 40 分钟不同风格或时期的作品\n- 须通过考试 + 面谈",
            "en": "A programme of at least 40 minutes of different styles or periods, plus an interview.",
            "enType": "summary",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Piano Accompaniment · AdvPgDip Collaborative Piano",
        "zh": "- 考试要求页列出研究生钢琴伴奏（Piano Accompaniment）：准备 40 分钟多样化曲目，考官未必全部听完\n- AdvPgDip 的 Collaborative Piano / Opera Répétiteurship 细化曲目要求官网未公开，须联系声乐与歌剧系或招生办（Conservatoire.International@bcu.ac.uk）确认",
        "en": "(Piano Accompaniment, postgraduate) You should prepare a varied programme of 40 minutes, not all of which may be heard.\nAdvPgDip pathways: Instrumental Performance, Vocal Performance, Jazz Performance, Collaborative Piano, Organ Performance, Chamber Music Performance, Opera Repetiteurship or Choral Conducting.",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/courses/professional-performance-adv-pgdip-2026-27"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Performance · Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/submitting-an-audition-recording"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 背谱演唱三首古典艺术歌曲、咏叹调或音乐会作品，**总时长约 20 分钟**\n- 至少一首使用英语和拉丁语以外的语言\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Please prepare and perform three classical art songs, arias, or concert works from memory. At least one of these selections should be in a language other than English or Latin. The program should be approximately 20 minutes in duration. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 背谱演唱三首，至少一首非英语 / 拉丁语\n- 考官可能就表演做简短的工作坊式指导，考察可塑性",
            "en": "Please perform three classical art songs, arias or concert works from memory. At least one of these should be in a language other than English or Latin. Be prepared for the panel to workshop elements of your performance briefly with you.",
            "enType": "original",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus / PgDip Vocal Performance",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/submitting-an-audition-recording"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 背谱演唱四首古典艺术歌曲、咏叹调或音乐会作品，**总时长约 25 分钟**，一镜到底\n- 至少两首使用英语和拉丁语以外的语言\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Please prepare and perform four classical art songs, arias, or concert works from memory. At least two of these selections should be in a language other than English or Latin. The program should be approximately 25 minutes in duration and recorded in a single take. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 背谱演唱四首，至少两首非英语 / 拉丁语\n- 须通过考试 + 面谈",
            "en": "Please perform four classical art songs, arias or concert works from memory. At least two of these should be in a language other than English or Latin. Interview.",
            "enType": "summary",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-aud-strings",
        "level": "ALL",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus / MMus Strings · Violin / Viola / Cello",
        "zh": "本科与研究生曲目时长相同，按学位层级评判程度。注意现场与录像时长不同。",
        "en": "Same length for UG and PG, judged at the relevant level. Live and recorded durations differ.",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/music/international-students/submitting-an-audition-recording"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- **约 20 分钟**，两首（或乐章）不同风格与时期的作品\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Approximately 20 minute programme recorded in one single take, featuring two pieces (or movements) of different styles and periods of their own choice. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- **10–15 分钟**节目单：两首（或乐章）不同风格与时期的自选作品\n- 准备两个大调、两个小调的音阶与琶音（三个八度）\n- 简短视奏；学院安排官方伴奏并可排练",
            "en": "Candidates are asked to play a 10-15 minute programme of two pieces (or movements) of different styles and periods. All candidates will be asked to prepare two major and two minor scales and arpeggios (three octaves). The audition will also include a short sight-reading test. An official accompanist will be arranged.",
            "enType": "summary",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-aud-doublebass",
        "level": "ALL",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus / MMus Strings · Double Bass",
        "zh": "本科与研究生曲目时长相同，按学位层级评判程度。注意现场与录像时长不同。",
        "en": "Same length for UG and PG, judged at the relevant level. Live and recorded durations differ.",
        "enType": "original",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- **约 20 分钟**，两首（或乐章）不同风格与时期的作品\n- 申请提交后**两周内**提交；片头口头介绍姓名、课程、曲目；一镜到底、不得剪辑拼接\n- 上传 YouTube 或 Vimeo，公开链接填入考试表单（不接受邮件发送链接）",
            "en": "Approximately 20 minute programme recorded in one single take, featuring two pieces (or movements) of different styles and periods of their own choice. Submit within two weeks of applying; introduce yourself, the course and the pieces on camera; one single unedited take; public YouTube/Vimeo link entered in the audition form (links sent by email are not accepted).",
            "enType": "summary",
            "t": "录像提交（居住在英国境外的申请人）",
            "ten": "Audition recording (applicants living outside the UK)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- **10–15 分钟**节目单：两首（或乐章）不同风格与时期的自选作品\n- 准备两个大调、两个小调的音阶与琶音（**两个八度**）\n- 简短视奏；学院安排官方伴奏并可排练",
            "en": "Candidates are asked to play a 10-15 minute programme of two pieces (or movements) of different styles and periods. All candidates will be asked to prepare two major and two minor scales and arpeggios (two octaves). The audition will also include a short sight-reading test. An official accompanist will be arranged.",
            "enType": "summary",
            "t": "现场或线上审核",
            "ten": "In-person or virtual audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-port-musictech",
        "level": "ALL",
        "majors": [
          "production",
          "musictech"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "BMus / MMus · PgDip · PgCert Music Technology",
        "zh": "Music Technology 面向创意音乐制作人，结合录音、制作与表演项目。学术与英语要求按 BMus / MMus 通用标准，专属课程页未单列，用前建议向招生办确认。",
        "en": "Music Technology is aimed at the creative music producer. Academic and English requirements follow the general BMus/MMus standards.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/departments/music-technology",
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 电子作品集，至少三部作品：录音、制作、创作或影像配乐 / 声音设计均可",
            "en": "Submit an electronic portfolio of at least three works — recordings, productions, compositions or soundtrack/sound design.",
            "enType": "summary",
            "t": "第一轮 · 作品集",
            "ten": "Round 1 · Portfolio"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 15–25 分钟作品集面谈",
            "en": "A 15–25 minute portfolio interview.",
            "enType": "summary",
            "t": "作品集面谈（现场或线上）",
            "ten": "Portfolio interview (in person or virtual)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-port-composition",
        "level": "ALL",
        "majors": [
          "songwriting"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "Composition (BMus / MMus)",
        "zh": "RBC 无词曲创作学位，最接近的是作曲主修。",
        "en": "RBC has no songwriting degree; Composition is the closest option.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements",
          "https://www.bcu.ac.uk/conservatoire/courses/composition-mmus-pgdip-2026-27"
        ],
        "school": "rbc",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 作品集至少三部作品，风格不限，尽量附录音",
            "en": "A portfolio of at least three works in any style, with recordings where possible.",
            "enType": "summary",
            "t": "第一轮 · 作品集",
            "ten": "Round 1 · Portfolio"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 面谈：艺术影响与职业目标",
            "en": "Interview about artistic influences and career goals.",
            "enType": "summary",
            "t": "面谈（现场或线上）",
            "ten": "Interview (in person or virtual)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-aud-jazz",
        "level": "ALL",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Jazz (BMus / MMus)",
        "zh": "- 演奏 / 演唱两首风格对比的爵士标准曲\n- 非鼓手、非歌手须准备移调谱例；歌手须展示一定的键盘和声弹奏能力",
        "en": "Jazz: perform two contrasting standards; non-drummers/vocalists prepare transposition examples; vocalists demonstrate basic keyboard harmony.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/auditions/requirements"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "id": "rbc-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027/28 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires（院校代码 B34）；推荐人须能评价学术或音乐能力，不接受家人朋友\n## 截止日期\n- **平等考虑截止：2026 年 10 月 1 日**\n- 逾期申请视名额可考虑至次年 8 月底，须先联系招生办\n- 考试轮次参考上一周期：11 月第一轮、次年 2 月第二轮、之后临时安排（2027/28 具体日期待官网公布）\n## 录像\n- 国际申请人申请后两周内上传 YouTube / Vimeo 公开链接；一镜到底、不剪辑\n## 费用\n- UCAS Conservatoires 申请费 £28.95\n- 考试费（交 RBC）：单主修 £80，联合主修 £120，不退；线下、中国大陆现场与线上审核收费相同",
        "en": "Apply through UCAS Conservatoires (institution code B34). Equal consideration deadline: 1 October 2026; late applications may be considered until the end of August subject to places.\nInternational applicants upload a single-take, unedited recording (public YouTube/Vimeo link) within two weeks of applying.\nFees: UCAS Conservatoires £28.95; audition fee paid to RBC £80 (single principal study) or £120 (joint), non-refundable, the same for in-person, China Mainland and virtual auditions.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/music/how-to-apply",
          "https://www.bcu.ac.uk/conservatoire/music/auditions"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition",
        "zh": "- BMus 2027/28 入学：国际学生 £29,460 / 年（英国 £10,050）\n- BMus 2026/27 入学：国际学生 £28,460 / 年（供参考）",
        "en": "BMus (Hons) 2027/28 entry: £29,460 per year international (UK £10,050). 2026/27: £28,460 international.",
        "enType": "summary",
        "src": [
          "https://www.ucas.com/explore/courses/035f0b4f-dbf6-ec59-f618-b7e6732e2d7d/course?studyYear=2027"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rbc-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026/27 Tuition (2027/28 TBC)",
        "zh": "- MMus / PgDip Performance：国际学生 £28,460 / 年（英国 £12,880）\n- AdvPgDip Professional Performance：国际学生 £28,460（12 个月全日制）\n- PgCert（非全日制）：£2,147 / 20 学分模块\n- 2027/28 学费待定",
        "en": "MMus/PgDip Performance 2026/27: £28,460 per year international (UK £12,880). AdvPgDip: £28,460 international. 2027/28 fees to be confirmed.",
        "enType": "summary",
        "src": [
          "https://www.bcu.ac.uk/conservatoire/courses/performance-mmus-pgdip-2026-27",
          "https://www.bcu.ac.uk/conservatoire/courses/professional-performance-adv-pgdip-2026-27"
        ],
        "school": "rbc",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-academic",
        "level": "UG",
        "majors": [
          "@classical"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) Music Composition / Performance / Jazz",
        "zh": "- 主修乐器 / 声乐达到 8 级水平\n- 3 门 GCSE 达 C 及以上（含英语语言）\n- 2 门 A-level 通过（通常其中一门为音乐），或同等学历（如 BTEC Extended Diploma）；Highers 与 Advanced Highers 组合也会考虑\n- 不设 UCAS Tariff 分数线，以考试选拔为准\n- 考试当天有简短的音乐素养诊断测试",
        "en": "Grade 8 standard in Principal Study.\n3 GCSEs (including English Language) at Grade C or above.\nTwo A level passes (of which one should normally be Music) or equivalent qualifications.\nEntry to the programme is dependent upon selection at audition.\nA short diagnostic test will be administered on the day of your audition. This will be to test your musicianship level.",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/bmus-hons-music-composition-performance-jazz/",
          "https://www.ucas.com/explore/courses/a7fe73c4-7f3f-22fc-16af-63e2097f594c/course"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-academic-mpi",
        "level": "UG",
        "majors": [
          "@pop"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BA (Hons) Music Performance and Industry",
        "zh": "面向唱作人、嘻哈制作人、电子音乐人、民谣音乐人等，融合演出、制作、词曲创作与版权 / 出版 / 授权等产业技能。\n- 2 门 A-level 通过（通常一门为音乐），或 BTEC Extended Diploma MMM / BTEC Level 3 Diploma D*D*\n- 相关实践经验（乐队、演出、制作）也会纳入考量",
        "en": "Two A level passes (one normally Music), or BTEC Extended Diploma MMM / BTEC Level 3 Diploma D*D*; relevant practical experience is also considered. The programme combines performance, production, songwriting and music-industry skills.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/bmus-hons-music-performance-and-industry/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-academic",
        "level": "PG",
        "majors": [
          "@classical"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "Master of Music (MMus)",
        "zh": "- 通常须持 BMus (Hons) 2:1 或以上，或同等学历\n- 也接受高级演奏文凭，如 LTCL、LRAM、LRSM、ARCM\n- 无正式学位但有充分专业经验者可通过先前学习认定（RPL）个案评估\n- 以考试 / 作品集 + 面试为核心录取依据",
        "en": "Normally a BMus (Hons) at 2:1 or above, or equivalent; advanced performance diplomas such as LTCL, LRAM, LRSM or ARCM are also accepted. Applicants without a formal degree but with relevant professional experience may be considered through Recognition of Prior Learning.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/master-of-music-mmus/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-academic-songwriting",
        "level": "PG",
        "majors": [
          "songwriting"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MA Songwriting (online, part-time)",
        "zh": "- 通常须持 BA / BMus (Hons) 良好成绩或同等学历\n- 无学位者可通过先前学习认定（RPL）申请，须证明具备研究生学习准备\n- 须在近 3 年内有专业唱作或表演经验\n- 线上兼读 2 年，期间参加一次 7 月线下暑期集中班（一周）",
        "en": "Normally a good pass in a BA/BMus (Hons) or equivalent; applicants without a degree may apply through Recognition of Prior Learning. Applicants should have professional songwriting or performance experience within the last three years. Online, part-time over two years, with one in-person summer intensive week in July.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/ma-songwriting/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus / BA",
        "zh": "- **IELTS Academic 总分 5.5，各单项不低于 5.5**；或 Trinity ISE II 及以上\n- Cambridge C1 Advanced / B2 First：总分 162，各单项 162\n- PTE Academic：总分 59，各单项 59\n- TOEFL iBT：总分 4，各单项 4（新计分制；数值表述不清，建议向招生办确认）\n- 官网未列 Duolingo；成绩须在开学前 2 年内取得",
        "en": "Undergraduate degree level: IELTS (Academic) Overall score of 5.5, with a minimum of 5.5 in all four components. Cambridge C1 Advanced / B2 First: Overall score of 162 and no less than 162 in any component. Pearson PTE Academic: Overall score of 59, with a minimum of 59 in all four components. TOEFL iBT: Overall score of 4, with a minimum of 4 in all four skills.",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/english-language-requirements/"
        ],
        "school": "trinity",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus / BA",
            "pen": "BMus / BA",
            "o": "5.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MMus · MA · Professional / Artist Diploma",
        "zh": "## MMus、MA、Professional Diploma、Artist Diploma\n- **IELTS Academic 总分 6.5，各单项不低于 5.5**\n- Cambridge 176（各单项 162）；PTE 65（各单项 59）；TOEFL iBT 4.5（各单项 4）\n## Graduate Diploma（过渡档）\n- IELTS 总分 6.0，各单项 5.5；Cambridge 169；PTE 59；TOEFL iBT 4.5",
        "en": "Postgraduate programmes (MMus, MA, Professional Diploma, Artist Diploma): IELTS (Academic) Overall score of 6.5, with at least 5.5 in all four components; Cambridge C1 Advanced / B2 First Overall score of 176, with no less than 162 in any component; Pearson PTE Academic Overall score of 65, with a minimum of 59 in all four components; TOEFL iBT Overall score of 4.5, with a minimum of 4 in all four skills.\nGraduate Diploma (Music): IELTS Overall score of 6.0, with a minimum of 5.5 in all four components.",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/english-language-requirements/"
        ],
        "school": "trinity",
        "country": "UK",
        "ielts": [
          {
            "p": "MMus / MA",
            "pen": "MMus / MA",
            "o": "6.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两到三首风格与技术对比的钢琴作品，总时长不超过 15 分钟\n- 至少一首须背谱",
            "en": "Applicants should prepare two to three pieces showing contrasting styles and techniques, written for your principal study instrument, and lasting no longer than 15 minutes in total. At least one of these pieces should be played from memory.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- Embark 上传：不超过 3 分钟的自我介绍口播（姓名、学习背景、志向、报考原因）+ 演奏\n- MP4 / MOV / WMV，手机录制即可，音画须清晰；上传失败可用 YouTube / Vimeo 链接\n- 截止 2026 年 10 月 23 日 18:00",
            "en": "Upload to Embark: a spoken introduction of up to 3 minutes plus your performance; MP4/MOV/WMV, phone recordings are fine if clear; YouTube/Vimeo links if upload fails. Deadline 23 October 2026, 6pm.",
            "enType": "summary",
            "t": "录像考试（Embark）",
            "ten": "Recorded audition (Embark)"
          },
          {
            "k": "live",
            "zh": "- 古典类 2026 年 11 月 16–27 日，伦敦 King Charles Court\n- 提供约 10 分钟伴奏排练；考后简短交流（学习经历、成就与志向）",
            "en": "Classical auditions 16–27 November 2026 at King Charles Court, London; about 10 minutes of rehearsal with the accompanist; a short conversation afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-aud-piano",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Performance · Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 风格对比、难度相称的节目单，总时长不超过 30 分钟\n- 至少一首须背谱",
            "en": "Applicants should prepare a contrasting and suitably demanding programme of no more than 30 minutes in total. At least one of these pieces should be played from memory.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 两位考官（系主任 + 专业考官）评审，之后简短面试",
            "en": "Two panel members (Head of Department and a specialist) and a short interview afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Collaborative Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 不需要独奏曲目；考官更希望听到室内乐合作（二重奏、三重奏、四重奏等）与歌手合作\n- 准备最多三首风格对比的曲目，考官通常从更长的节目单中听 15–20 分钟\n- 如需学校协助安排合作伙伴，须至少提前 3 周联系",
            "en": "If you are applying for the collaborative piano programme, you will not need to present a solo piece. The panel prefer to hear chamber music for piano with other instruments (duos, trios, quartets etc.) and also collaboration with a singer. You will need to prepare up to three contrasting pieces for your audition. The panel will typically hear 15-20 minutes of a much longer programme.",
            "enType": "original"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两到三首风格与情绪对比的自选曲目\n- 建议至少一首用非母语的外语演唱\n- 时长官网未统一规定，建议向招生办索取当年声乐详细要求",
            "en": "You should prepare two or three pieces of your choice in contrasting styles and moods. At least one piece should be in a language foreign to you.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- Embark 上传：不超过 3 分钟的自我介绍口播（姓名、学习背景、志向、报考原因）+ 演奏\n- MP4 / MOV / WMV，手机录制即可，音画须清晰；上传失败可用 YouTube / Vimeo 链接\n- 截止 2026 年 10 月 23 日 18:00",
            "en": "Upload to Embark: a spoken introduction of up to 3 minutes plus your performance; MP4/MOV/WMV, phone recordings are fine if clear; YouTube/Vimeo links if upload fails. Deadline 23 October 2026, 6pm.",
            "enType": "summary",
            "t": "录像考试（Embark）",
            "ten": "Recorded audition (Embark)"
          },
          {
            "k": "live",
            "zh": "- 古典类 2026 年 11 月 16–27 日，伦敦 King Charles Court\n- 提供约 10 分钟伴奏排练；考后简短交流（学习经历、成就与志向）",
            "en": "Classical auditions 16–27 November 2026 at King Charles Court, London; about 10 minutes of rehearsal with the accompanist; a short conversation afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Performance · Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两到三首风格与情绪对比的自选曲目，建议至少一首用非母语的外语演唱\n- 官网未给出研究生声乐时长细则；声乐 MMus 另收 vocal premium",
            "en": "You should prepare two to three pieces of your choice in contrasting styles and moods. At least one piece should be in a language foreign to you.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 两位考官（系主任 + 专业考官）评审，之后简短面试",
            "en": "Two panel members (Head of Department and a specialist) and a short interview afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus Strings",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首风格与技术对比的作品，总时长不超过 15 分钟\n- 四种弦乐器要求相同",
            "en": "Applicants should prepare two contrasting pieces which together should last no longer than 15 minutes. The two works should demonstrate contrasting style and techniques.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- Embark 上传：不超过 3 分钟的自我介绍口播（姓名、学习背景、志向、报考原因）+ 演奏\n- MP4 / MOV / WMV，手机录制即可，音画须清晰；上传失败可用 YouTube / Vimeo 链接\n- 截止 2026 年 10 月 23 日 18:00",
            "en": "Upload to Embark: a spoken introduction of up to 3 minutes plus your performance; MP4/MOV/WMV, phone recordings are fine if clear; YouTube/Vimeo links if upload fails. Deadline 23 October 2026, 6pm.",
            "enType": "summary",
            "t": "录像考试（Embark）",
            "ten": "Recorded audition (Embark)"
          },
          {
            "k": "live",
            "zh": "- 古典类 2026 年 11 月 16–27 日，伦敦 King Charles Court\n- 提供约 10 分钟伴奏排练；考后简短交流（学习经历、成就与志向）",
            "en": "Classical auditions 16–27 November 2026 at King Charles Court, London; about 10 minutes of rehearsal with the accompanist; a short conversation afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-aud-strings",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Performance · Strings",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 风格对比、难度相称、能展示多种技术与音乐挑战的节目单，总时长不超过 20 分钟",
            "en": "Applicants should prepare a contrasting and suitably demanding programme demonstrating a variety of technical and musical challenges. The programme should last no longer than 20 minutes in total.",
            "enType": "original"
          },
          {
            "k": "live",
            "zh": "- 两位考官（系主任 + 专业考官）评审，之后简短面试",
            "en": "Two panel members (Head of Department and a specialist) and a short interview afterwards.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-aud-mpi",
        "level": "UG",
        "majors": [
          "popvoice",
          "popinst",
          "songwriting",
          "production",
          "musictech"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BA Music Performance and Industry",
        "zh": "流行 / 当代方向本科统一入口，采用面试而非传统试演。",
        "en": "The single undergraduate entry route for popular and contemporary music; assessed by interview rather than a traditional audition.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/bmus-hons-music-performance-and-industry/",
          "https://www.trinitylaban.ac.uk/music-auditions/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- Embark 提交：自我介绍口播 + 作品或演奏片段\n- 秋季截止 2026 年 11 月 2 日 18:00；春季补交 2027 年 2 月 15 日",
            "en": "Submit a spoken introduction and work or performance samples via Embark. Autumn deadline 2 November 2026; spring deadline 15 February 2027.",
            "enType": "summary",
            "t": "第一轮 · 材料提交（Embark）",
            "ten": "Round 1 · Submission (Embark)"
          },
          {
            "k": "all",
            "zh": "- 25 分钟面试，含简短音乐素养测评：节奏、和声、听辨（音程 / 和弦听辨、节奏练习、围绕一段音乐的讨论）\n- 官网未说明面试为现场或线上",
            "en": "A 25-minute interview including a short musicianship assessment (rhythm, harmony, aural skills). The website does not state whether it is in person or online.",
            "enType": "summary",
            "t": "面试（25 分钟）",
            "ten": "Interview (25 minutes)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-port-songwriting",
        "level": "PG",
        "majors": [
          "songwriting"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "MA Songwriting (online, part-time)",
        "zh": "该课程时间线独立于其他专业，须单独向招生办确认下一入学季日期。",
        "en": "This course runs on its own admissions timeline; confirm dates with admissions.",
        "enType": "original",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/ma-songwriting/"
        ],
        "school": "trinity",
        "country": "UK",
        "stages": [
          {
            "k": "pre",
            "zh": "- 三首原创歌曲，至少一首由申请人本人演唱 / 演奏；其余两首可由他人演唱，一首可与他人合写（须注明分工）\n- 建议附歌词、乐谱及制作技术截图\n- 3 分钟视频陈述：为何学习词曲创作、自身适合度",
            "en": "Applicants are required to upload a portfolio of three original songs written and composed. At least one of the songs must be a performed by the applicant. Two of the works may be performed by somebody else and one work may be co-written (these must be fully credited and state the roles played in creating the material). Applicants are required to record a 3-minute video statement describing why they wish to study songwriting and their suitability for the programme.",
            "enType": "original",
            "t": "第一阶段 · 作品集（Embark）",
            "ten": "Stage 1 · Portfolio (Embark)"
          },
          {
            "k": "all",
            "zh": "- 讨论作品集、灵感来源、创作流程与技巧",
            "en": "Applicants will be asked to discuss their portfolio and their sources of inspiration, processes and techniques.",
            "enType": "original",
            "t": "第二阶段 · 面试",
            "ten": "Stage 2 · Interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027/28 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires（院校代码 T75；MMus 800F 全日制 / 800P 兼读；MA Songwriting 502P）\n- 录像与作品集统一在 Embark 平台上传\n## 时间线\n- 申请开放：2026 年 7 月 10 日\n- **UCAS 主轮截止：2026 年 10 月 1 日 18:00**\n- Embark 材料：多数专业 2026 年 10 月 23 日 18:00；BA Music Performance and Industry 11 月 2 日\n- 古典类现场考试：11 月 16–27 日；爵士：11 月 30 日–12 月 18 日\n- UCAS 第二轮 / 最终截止：2027 年 1 月 13 日 18:00\n- 考试后约 4 周内出结果；主轮多在 12 月底前通过 UCAS 通知\n- MA Songwriting 时间线独立（查到的为 2026 年入学：1 月 14 日 / 9 月 1 日），须单独确认\n## 费用\n- UCAS 管理费 £34.50\n- 考试费：BMus / MMus £98（UCAS 页面写 £95，以缴费页为准）；BA Music Performance and Industry £52",
        "en": "Apply through UCAS Conservatoires (T75; MMus 800F full-time / 800P part-time; MA Songwriting 502P) and upload recordings/portfolios to Embark.\nApplications open 10 July 2026; on-time UCAS deadline 1 October 2026, 6pm; Embark deadline 23 October 2026 for most programmes (BA Music Performance and Industry: 2 November 2026); classical auditions 16–27 November 2026; jazz 30 November–18 December 2026; final UCAS deadline 13 January 2027.\nFees: UCAS £34.50; audition fee £98 (BMus/MMus; UCAS lists £95) or £52 (BA Music Performance and Industry).",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/music-auditions/",
          "https://www.trinitylaban.ac.uk/courses/master-of-music-mmus/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027-28 Tuition",
        "zh": "- BMus（含钢琴、声乐、弦乐、爵士）国际学生：£28,100 / 年（英国 £10,050）\n- BA Music Performance and Industry 国际学生：£27,910 / 年",
        "en": "2027-28: BMus £28,100 per year international (UK £10,050); BA Music Performance and Industry £27,910 international.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/bmus-hons-music-composition-performance-jazz/",
          "https://www.trinitylaban.ac.uk/courses/bmus-hons-music-performance-and-industry/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "tl-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027-28 Tuition",
        "zh": "- MMus 全日制（2 年）国际学生：£27,020 / 年；兼读 £16,730 / 年\n- **声乐方向另加 vocal premium**：全日制 £1,500 / 年，兼读 £840 / 年\n- MA Songwriting（线上兼读 2 年）：£7,180 / 年",
        "en": "2027-28: MMus full-time £27,020 per year international (part-time £16,730); vocal premium £1,500 full-time / £840 part-time; MA Songwriting £7,180.",
        "enType": "summary",
        "src": [
          "https://www.trinitylaban.ac.uk/courses/master-of-music-mmus/",
          "https://www.trinitylaban.ac.uk/courses/ma-songwriting/"
        ],
        "school": "trinity",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BMus (Hons) Music – Instrumental and Vocal · UCAS 300F",
        "zh": "- 不采用 UCAS Tariff 积分，录取以考试为核心\n- 音乐水平相当于 ABRSM 8 级优秀（Distinction）\n- 至少 2 门 A-Level（含音乐）或同等 Level 3 资格：苏格兰 Highers、BTEC National Diploma / Certificate、WBQ、IB、Advanced GNVQ、AVCE、Advanced Diploma 等\n- ABRSM 乐理 6 级及以上可替代 A-Level 音乐\n- 实际录取条件按个人申请与考试而定，常高于最低要求\n- 学位由 University of South Wales 授予，4 年全日制",
        "en": "Musical ability equivalent to that required to gain a Distinction at ABRSM Grade VIII.\nAt least two A-Levels including Music or an equivalent level 3 qualification (Scottish Highers, BTEC National Diploma/Certificate, WBQ, International Baccalaureate, Advanced GNVQ, AVCE or Advanced Diploma (Level 3)).\nABRSM music theory qualifications at Grade VI or above may also be considered as an alternative to an A-Level in Music.\nThe minimum conditions attached to any offer of a place are based on individual applications/auditions, and will often be higher than the minimum requirements.",
        "enType": "original",
        "src": [
          "https://digital.ucas.com/coursedisplay/courses/15b27fa5-9fc7-5382-5e05-e1ea639c6d09"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MMus Music Performance · Collaborative Piano",
        "zh": "- 须有音乐类本科学位或同等资格（未要求具体学位等级）\n- 在其他领域学习或工作过的申请人也会被考虑\n- 以考试为主要录取依据\n- 学制：2 年全日制或 13 个月强化制",
        "en": "An undergraduate degree in music or an equivalent qualification. Applications from candidates who have been studying or working in another field will also be considered. Entry is by audition.",
        "enType": "original",
        "src": [
          "https://www.ucas.com/explore/courses/dfcf22e1-2768-5014-9565-a533a637b427/course"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "BMus",
        "zh": "- **IELTS Academic 总分 5.5，各单项不低于 5.5**\n- TOEFL iBT 总分 72（听力 17 / 阅读 18 / 写作 17 / 口语 20）\n- CAE 162；PTE Academic 59；Trinity ISE II 各项通过\n- 成绩有效期 2 年",
        "en": "Undergraduate programmes: IELTS Academic overall 5.5 (5.5 in each component); TOEFL iBT overall 72 (Listening 17, Reading 18, Writing 17, Speaking 20); CAE overall 162; Trinity ISE II Pass; PTE Academic overall 59.\nYour test results are only valid for two years. If you have a results certificate that is dated more than two years before the start of your course, we will not be able to accept it.",
        "enType": "original",
        "src": [
          "https://www.rwcmd.ac.uk/international-students/english-language-requirements"
        ],
        "school": "rwcmd",
        "country": "UK",
        "ielts": [
          {
            "p": "BMus",
            "pen": "BMus",
            "o": "5.5",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MMus (2 years / 13 months intensive)",
        "zh": "## MMus 2 年全日制\n- **IELTS Academic 总分 6.0，各单项不低于 5.5**\n- TOEFL iBT 72（听 17 / 读 18 / 写 17 / 说 20）；CAE 169；PTE 64；Trinity ISE II 听读写 Distinction、口语 Pass\n## MMus 13 个月强化\n- **IELTS Academic 总分 6.5，阅读与写作 6.0，听力与口语 5.5**\n- TOEFL iBT 85（阅读 / 写作 20、听力 17、口语 20）；CAE 176；PTE 70\n成绩有效期 2 年。",
        "en": "MMus Music (Two Years Full Time): IELTS Academic overall 6.0 (5.5 in each component); TOEFL iBT 72 (Listening 17, Reading 18, Writing 17, Speaking 20); CAE 169; PTE Academic 64.\nMMus Music (13 Months Intensive): IELTS Academic overall 6.5 (Listening 5.5, Reading 6.0, Writing 6.0, Speaking 5.5); TOEFL iBT 85; CAE 176; PTE Academic 70.\nYour test results are only valid for two years.",
        "enType": "original",
        "src": [
          "https://www.rwcmd.ac.uk/international-students/english-language-requirements"
        ],
        "school": "rwcmd",
        "country": "UK",
        "ielts": [
          {
            "p": "MMus（2 年制）",
            "pen": "MMus (2 years)",
            "o": "6.0",
            "m": "5.5"
          },
          {
            "p": "MMus（13 个月强化）",
            "pen": "MMus (13-month intensive)",
            "o": "6.5",
            "m": "阅读 / 写作 6.0，听力 / 口语 5.5",
            "men": "Reading/Writing 6.0, Listening/Speaking 5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-aud-general",
        "level": "ALL",
        "majors": [
          "piano",
          "voice",
          "violin",
          "viola",
          "cello",
          "doublebass",
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BMus / MMus · Audition format & recording rules",
        "zh": "在 UCAS Conservatoires 申请表上选择现场考试或录像考试；无论哪种都须注册 Acceptd。**各乐器 / 声部的具体曲目清单在官网折叠面板中，知识库未能抓取**，须人工打开 audition-guidance 页面展开查看，或邮件 admissions@rwcmd.ac.uk 索取。力争考试后 3 周内通知结果。",
        "en": "Choose an in-person or recorded audition on the UCAS Conservatoires form; Acceptd registration is required either way. Instrument-specific repertoire is on the website and should be checked directly. Decisions are aimed within 3 weeks of the audition.",
        "enType": "original",
        "src": [
          "https://www.rwcmd.ac.uk/audition-guidance/audition-guidance-music",
          "https://www.rwcmd.ac.uk/audition-guidance/audition-guidance-collaborative-piano",
          "https://www.rwcmd.ac.uk/how-to-apply-music"
        ],
        "note": "逐乐器曲目清单为官网 JS 折叠面板，知识库未抓取到，需人工浏览器核实后补录。",
        "school": "rwcmd",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 选择现场考试则无需提交录像；录像截止 2026 年 10 月 19 日\n- 演奏须一镜到底、不剪辑（仅开场 / 结束口述可剪）\n- 设备固定在三脚架或平面；手机横屏，不用自拍模式；全程可见演奏者\n- 距离约 5–6 英尺（1.5–1.8 米）起调；避免逆光；最响段落不能破音；选安静、少回声的房间",
            "en": "If you select to attend an audition in-person you do not need to submit a video recording. Your performance must be one continuous shot with no edits or cuts. Edits are accepted for introduction and closing dialogue only. Please be sure your recording device is placed on a tripod or flat surface, and ensure you are visible for the duration of your performance. If using a mobile phone, record horizontally. Start at five to six feet away and adjust from there.",
            "enType": "original",
            "t": "录像考试",
            "ten": "Recorded audition"
          },
          {
            "k": "live",
            "zh": "- 卡迪夫现场，或中国大陆考点：**上海、成都、广州、北京，2026 年 10 月 24 日–11 月 6 日**\n- 通过 Acceptd 预约现场考试，截止 10 月 5 日；中国考生 self-tape 上传截止 10 月 5 日",
            "en": "Cardiff, or the China tour: Shanghai, Chengdu, Guangzhou and Beijing between 24 October and 6 November 2026. Book via Acceptd by 5 October 2026; China self-tape upload by 5 October 2026.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-aud-orch-violin",
        "level": "PG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Orchestral Performance · Violin (2023 guide, reference)",
        "zh": "仅供参考：2023 版研究生 Orchestral Performance 指南，非当期官方要求。",
        "en": "For reference only: 2023 postgraduate Orchestral Performance guide, not the current official requirement.",
        "enType": "original",
        "src": [
          "https://resources.rwcmd.ac.uk/pdf/Audition-Guidance-PG-Orchestral-Performance-2023.pdf"
        ],
        "note": "2023 版旧资料，用前须确认是否仍现行。",
        "school": "rwcmd",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 自选一首莫扎特协奏曲第一乐章（不含华彩）\n- 一首风格对比的作品\n- 乐队片段：亨德尔《耶夫塔》序曲与小步舞曲；贝多芬第一交响曲第 2、3 乐章；罗西尼《威廉·退尔》序曲；柏辽兹《幻想交响曲》第 1 乐章；勃拉姆斯第四交响曲第 1 乐章；马勒第四交响曲第 3 乐章；贝尔格《沃采克》第二幕",
            "en": "The 1st movement of a Mozart concerto (without cadenza) of their choice, plus a contrasting work. Required excerpts: Handel – Jephtha (Overture, Menuet); Beethoven – Symphony No. 1 (2nd & 3rd movements); Rossini – William Tell Overture; Berlioz – Symphonie Fantastique (1st movement); Brahms – Symphony No. 4 (1st movement); Mahler – Symphony No. 4 (3rd movement); Berg – Wozzeck (Act 2).\nApplicants should study these excerpts to show that they understand the context and style, and observe all the marks (dynamics and tempo) written by the composer.",
            "enType": "original",
            "t": "曲目与乐队片段",
            "ten": "Repertoire and excerpts"
          },
          {
            "k": "live",
            "zh": "- 总时长约 10–15 分钟\n- 入围者现场进一步测试：简单视唱练耳、音阶、根据谱面即兴演示",
            "en": "About 10–15 minutes in total; shortlisted candidates take further tests (simple aural, scales and sight-reading-based tasks).",
            "enType": "summary",
            "t": "入围后进一步测试",
            "ten": "Further tests (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-aud-orch-viola",
        "level": "PG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Orchestral Performance · Viola (2023 guide, reference)",
        "zh": "仅供参考：2023 版研究生 Orchestral Performance 指南，非当期官方要求。",
        "en": "For reference only: 2023 postgraduate Orchestral Performance guide, not the current official requirement.",
        "enType": "original",
        "src": [
          "https://resources.rwcmd.ac.uk/pdf/Audition-Guidance-PG-Orchestral-Performance-2023.pdf"
        ],
        "note": "2023 版旧资料，用前须确认是否仍现行。",
        "school": "rwcmd",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 以下协奏曲之一的第一乐章（自选华彩）：施塔米茨降 B 大调或 D 大调协奏曲；霍夫迈斯特 D 大调协奏曲\n- 一首风格对比的作品\n- 乐队片段：巴赫《勃兰登堡协奏曲》第三号；莫扎特第三十五交响曲；马勒第九交响曲；R. 施特劳斯《堂吉诃德》；埃尔加《谜语变奏曲》",
            "en": "The 1st movement (with a cadenza of the student's choice) of ONE of the following: Stamitz: Concerto in Bb major; Stamitz: Concerto in D major; Hoffmeister: Concerto in D major. Required excerpts: Bach – Brandenburg Concerto No. 3; Mozart – Symphony No. 35; Mahler – Symphony No. 9; Strauss – Don Quixote; Elgar – Enigma Variations.",
            "enType": "original",
            "t": "曲目与乐队片段",
            "ten": "Repertoire and excerpts"
          },
          {
            "k": "live",
            "zh": "- 总时长约 10–15 分钟\n- 入围者现场进一步测试：简单视唱练耳、音阶、根据谱面即兴演示",
            "en": "About 10–15 minutes in total; shortlisted candidates take further tests (simple aural, scales and sight-reading-based tasks).",
            "enType": "summary",
            "t": "入围后进一步测试",
            "ten": "Further tests (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-aud-orch-cello",
        "level": "PG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Orchestral Performance · Cello (2023 guide, reference)",
        "zh": "仅供参考：2023 版研究生 Orchestral Performance 指南，非当期官方要求。",
        "en": "For reference only: 2023 postgraduate Orchestral Performance guide, not the current official requirement.",
        "enType": "original",
        "src": [
          "https://resources.rwcmd.ac.uk/pdf/Audition-Guidance-PG-Orchestral-Performance-2023.pdf"
        ],
        "note": "2023 版旧资料，用前须确认是否仍现行。",
        "school": "rwcmd",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 海顿 C 大调或 D 大调协奏曲第一乐章（自选华彩）\n- 一首风格对比的作品\n- 乐队片段：巴赫康塔塔；莫扎特第三十九交响曲；马勒第五交响曲；斯美塔那《被出卖的新嫁娘》；R. 施特劳斯《英雄生涯》；瓦格纳《罗恩格林》；门德尔松《仲夏夜之梦》；柴可夫斯基《叶甫盖尼·奥涅金》；莫扎特《费加罗》序曲；普契尼《曼侬·列斯科》",
            "en": "The 1st movement (with a cadenza of the student's choice) of ONE of the following: Haydn: Concerto in C major; Haydn: Concerto in D major. Required excerpts: Bach Cantata; Mozart Symphony No. 39; Mahler Symphony No. 5; Smetana – The Bartered Bride; Strauss – Ein Heldenleben; Wagner – Lohengrin; Mendelssohn – A Midsummer Night's Dream; Tchaikovsky – Eugene Onegin; Mozart – Figaro Overture; Puccini – Manon Lescaut.",
            "enType": "original",
            "t": "曲目与乐队片段",
            "ten": "Repertoire and excerpts"
          },
          {
            "k": "live",
            "zh": "- 总时长约 10–15 分钟\n- 入围者现场进一步测试：简单视唱练耳、音阶、根据谱面即兴演示",
            "en": "About 10–15 minutes in total; shortlisted candidates take further tests (simple aural, scales and sight-reading-based tasks).",
            "enType": "summary",
            "t": "入围后进一步测试",
            "ten": "Further tests (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-aud-orch-doublebass",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MMus Orchestral Performance · Double Bass (2023 guide, reference)",
        "zh": "仅供参考：2023 版研究生 Orchestral Performance 指南，非当期官方要求。",
        "en": "For reference only: 2023 postgraduate Orchestral Performance guide, not the current official requirement.",
        "enType": "original",
        "src": [
          "https://resources.rwcmd.ac.uk/pdf/Audition-Guidance-PG-Orchestral-Performance-2023.pdf"
        ],
        "note": "2023 版旧资料，用前须确认是否仍现行。",
        "school": "rwcmd",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 协奏曲第 1、2 乐章，从迪特斯多夫、德拉戈内蒂、雅各布或欣德米特中选\n- 一首风格对比的自选作品\n- 乐队片段：选自贝多芬、舒伯特、马勒、肖斯塔科维奇、威尔第作品；须自备分谱",
            "en": "A concerto (1st and 2nd movements) by Dittersdorf, Dragonetti, Jacob or Hindemith; a contrasting work of your own choice AND the following excerpts (from Beethoven, Schubert, Mahler, Shostakovich and Verdi). Applicants are expected to provide their own copies of these extracts.",
            "enType": "original",
            "t": "曲目与乐队片段",
            "ten": "Repertoire and excerpts"
          },
          {
            "k": "live",
            "zh": "- 总时长约 10–15 分钟\n- 入围者现场进一步测试：简单视唱练耳、音阶、根据谱面即兴演示",
            "en": "About 10–15 minutes in total; shortlisted candidates take further tests (simple aural, scales and sight-reading-based tasks).",
            "enType": "summary",
            "t": "入围后进一步测试",
            "ten": "Further tests (if shortlisted)"
          }
        ],
        "verified": "2026-09-21",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-port-cmt",
        "level": "ALL",
        "majors": [
          "musictech"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "Composition and Creative Music Technology · 相近方向",
        "zh": "RWCMD 无独立音乐科技学位。电子音乐创作、影视 / 游戏 / 舞蹈 / 戏剧配乐等内容在作曲学位下的 Composition and Creative Music Technology 方向。\n- 申请入口：BMus (Hons) Composition 或 MMus Composition\n- 方式：原创作品集 + 线上面试讨论作品\n- 作品集细则知识库未收录，须向招生办确认",
        "en": "Music technology is taught within the Composition degrees (Composition and Creative Music Technology). Apply to BMus (Hons) Composition or MMus Composition with a portfolio of original work and an online interview.",
        "enType": "summary",
        "src": [
          "https://www.rwcmd.ac.uk/department/music/composition-and-creative-music-technology"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027/28 Entry",
        "zh": "## 申请系统\n- UCAS Conservatoires（院校代码 R59），并须注册 Acceptd\n## 时间线\n- 申请开放：2026 年 7 月 9 日\n- **申请截止：2026 年 10 月 1 日**（研究生平等考虑截止另见 10 月 2 日，以官网当期为准）\n- 现场考试预约截止：2026 年 10 月 5 日（Acceptd）\n- 中国考生 self-tape 上传截止：2026 年 10 月 5 日\n- 录像考试提交截止：2026 年 10 月 19 日\n- **中国大陆现场考试：上海、成都、广州、北京，10 月 24 日–11 月 6 日**\n- 开学：2027 年 9 月 19 日\n## 费用\n- UCAS 申请费 £34.50；考试费 £63（可申请减免）",
        "en": "Apply through UCAS Conservatoires (R59) and register on Acceptd. Applications open 9 July 2026; deadline 1 October 2026; in-person audition booking by 5 October 2026; recorded auditions by 19 October 2026.\nFor all China-based applicants, we will be in Shanghai, Chengdu, Guangzhou and Beijing between Saturday 24th October and Friday 6th November 2026 to do in-person auditions (self-tape upload deadline Monday 5th October 2026).\nFees: UCAS £34.50; audition fee £63 (fee waiver policy available).",
        "enType": "summary",
        "src": [
          "https://www.rwcmd.ac.uk/how-to-apply-music"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027/28 Tuition",
        "zh": "- BMus 国际学生：£30,400 / 年（2026/27 为 £29,500）\n- 本地生 £9,790 / 年（供参考）",
        "en": "BMus 2027/28: £30,400 per year for international students (2026/27: £29,500); home £9,790.",
        "enType": "summary",
        "src": [
          "https://www.rwcmd.ac.uk/fees-and-funding/tuition-fees-for-undergraduate-courses"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "rwcmd-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2027/28 Tuition",
        "zh": "国际学生：\n- **MMus 器乐类**（钢琴、弦乐、钢琴伴奏）：2 年制 £31,300 / 年；13 个月强化 £35,200\n- **MMus 声乐类**（声乐、歌剧）：2 年制 £33,000 / 年；13 个月强化 £37,000\n钢琴伴奏费用表未单列，按器乐类参考，以官网确认。",
        "en": "International 2027/28: MMus Instrumental £31,300 per year (2 years) or £35,200 (13-month intensive); MMus Vocal £33,000 per year (2 years) or £37,000 (intensive).",
        "enType": "summary",
        "src": [
          "https://www.rwcmd.ac.uk/fees-and-funding/tuition-fees-for-postgraduate-courses"
        ],
        "school": "rwcmd",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BA (Hons) · 3 years / 4 years with Foundation Year",
        "zh": "- **3 年制：96 UCAS Tariff 分（相当于 A-Level CCC）**；含预科年 4 年制：64 分\n- 通常含 A-Level 音乐或音乐相关 BTEC Extended Diploma（古典音乐等专业）\n- 至少 3 门 GCSE，含英语语言 C / 4 级或同等国际资格（如 IELTS 6.0）\n- 入学注册最后一天须年满 18 周岁\n- 演奏水平：表演类（古典 Performer 等）8 级；**Songwriting 6 级**；预科年申请人 6 级\n- 学位由 University of Hull 认证",
        "en": "We will review every application on an individual basis to assess academic eligibility which must be equivalent to 96 UCAS tariff points (UK A-Level CCC). (Foundation Year: 64 UCAS tariff points.)\n96 UCAS tariff points from level 3 studies or equivalent, which normally include A Level Music or a BTEC Extended Diploma in a Music-related subject.\nA minimum of three GCSEs including English Language at Grade C / Grade 4 or above or equivalent international qualification, eg IELTS 6.0 (5.5 in each component).\nPlease note that all applicants must be at least 18 years of age on the final day of enrolment.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/apply-audition-fees/entry-requirements/",
          "https://www.leedsconservatoire.ac.uk/courses/undergraduate-courses/ba-hons-classical-music/"
        ],
        "school": "leeds",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MA (1 year full-time)",
        "zh": "- 本科学位 2:2 或以上，专业不限\n- 或经先前学习 / 经验认定（APEL / APL）的同等专业经验\n- MA Popular Music 各方向另交书面材料（见作品集 / 考试要求）",
        "en": "An undergraduate degree at 2:2 or above in any subject, or equivalent professional experience recognised through APEL/APL.",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/postgraduate-study/entry-requirements/"
        ],
        "school": "leeds",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-english",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "UG & PG (same requirement)",
        "zh": "本科与研究生要求相同：\n- **IELTS Academic / UKVI 总分 6.0，各单项不低于 5.5**\n- PTE Academic 总分 60，各单项 59\n- Cambridge C1 Advanced 总分 169，各单项 162\n- Trinity ISE II 各项 Distinction；ISE III 各项 Pass\n- LanguageCert Academic 总分 65，各单项 60\n- New TOEFL：官网写总分 4.5、各单项 4.0（数值存疑，建议核实官网原表）\n- 须在认可考点线下考试；成绩有效期 2 年（C1 Advanced 除外）",
        "en": "IELTS Academic/UKVI: Overall score of 6.0 with no sub-test below 5.5. Pearson PTE Academic/UKVI: Overall score of 60 with no sub-test below 59. Cambridge C1 Advanced: Overall score of 169 and no sub-test below 162. Trinity College London ISE II: Distinction in Listening, Speaking, Reading and Writing; ISE III: Pass in Listening, Speaking, Reading and Writing. LanguageCert Academic: 65 overall and no skill below 60. New TOEFL: Overall score of 4.5 and 4.0 for the subtests.\nTests must be taken in person at approved test centres.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/international-applicants/english-language-requirements/"
        ],
        "school": "leeds",
        "country": "UK",
        "ielts": [
          {
            "p": "BA / MA",
            "pen": "BA / MA",
            "o": "6.0",
            "m": "5.5"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-aud-classical",
        "level": "UG",
        "majors": [
          "piano",
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BA (Hons) Classical Music · Performer",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/z02j4d2c/ba-classical-music-audition-guide-2026-1.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 30 分钟热身 + 30 分钟正式考试\n- 两首风格对比的曲目，8 级水平（预科年 6 级）\n- 除钢琴、吉他、打击乐外，至少一首须有钢琴伴奏（现场提供伴奏）\n- **音阶 / 技术练习** + 简短面试（音乐知识与兴趣）",
            "en": "Perform two contrasting pieces that demonstrate your musical strengths. The pieces should be of grade 8 standard and contrasting in style. At least one of your chosen pieces should have piano accompaniment. (This does not apply to piano, guitar and percussion applicants.) Scales or technical exercises and a short interview.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 两首对比曲目录像，只报曲名与作曲家\n- 乐理视频：指出并讲解其中一首曲目的三个有趣特征\n- 面试视频：报考原因、擅长的曲目风格与时期、优势与待提升处、室内乐经历、喜欢的演奏家\n- 现场考试周结束后（12 月以后）只接受线上提交；线上不考音阶",
            "en": "Video performances of two contrasting pieces (announce title and composer only). Identify and describe THREE interesting features of one of your audition pieces. Interview video: Why are you interested in studying at Leeds Conservatoire? What sort of repertoire do you like playing? What do you feel are your strengths as a player? Have you had any experience of chamber music? Do you have any favourite performers? After the live audition weeks only online submissions are accepted.",
            "enType": "summary",
            "t": "线上提交（Acceptd）",
            "ten": "Online submission (Acceptd)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-aud-voice-classical",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BA (Hons) Classical Music · Vocalist",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/z02j4d2c/ba-classical-music-audition-guide-2026-1.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 30 分钟热身 + 30 分钟正式考试\n- 两首风格对比的曲目，8 级水平；建议至少一首有钢琴伴奏（现场提供，也可自带）\n- 音阶 / 技术练习 + 简短面试",
            "en": "Two contrasting pieces of Grade 8 standard, at least one with piano accompaniment (accompanist provided or bring your own); scales or technical exercises and a short interview.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 两首曲目演唱视频\n- **1–2 分钟英语诗歌或散文朗读视频**（仅线上要求）\n- 乐理视频：讲解其中一首曲目的三个有趣特征\n- 面试视频：报考原因、擅长曲目风格、声乐优势与待提升处、合唱 / 重唱经历、喜欢的歌唱家",
            "en": "Video performances of TWO pieces that are contrasting in style. The pieces should be of Grade 8 standard. Video performance of you reading a short text in English (one to two minutes in length). Theory video on three features of one piece. Interview video questions on repertoire, strengths, choir/ensemble experience and favourite singers.",
            "enType": "summary",
            "t": "线上提交（Acceptd）",
            "ten": "Online submission (Acceptd)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-aud-bavoice",
        "level": "UG",
        "majors": [
          "voice",
          "popvoice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BA (Hons) Voice (Performance and Pedagogy)",
        "zh": "声乐表演与教学法本科，可自选流行、古典、爵士、民谣或音乐剧方向；走 UCAS Undergraduate 申请。",
        "en": "Voice performance and pedagogy degree in the genre of your choice; apply through UCAS Undergraduate.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/102fs4ak/ba-voice-2026-audition-guide.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首展示声乐特质与个人风格的曲目；可原创或翻唱，翻唱应有个人诠释；若全为翻唱，至少一首须是与原版不同的个人改编\n- 伴奏不限：自弹、无伴奏或伴奏带",
            "en": "Two pieces you have selected to demonstrate your vocal strengths and identity. You may play original pieces or covers but covers should ideally be interpretative and not identical copies. If you perform solely covers at least one of the pieces should be your own creative version that differs from the original version. You may accompany yourself, play unaccompanied or use a backing track.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 1 段音频 + 1 段视频，或 2 段视频\n- 面试视频回答 4 题：报考原因、演唱经历、影响你的歌手、职业目标",
            "en": "a) 1 audio recording and 1 video performance; or, b) 2 video performances. Interview video: Why do you want to study BA (Hons) Voice at Leeds Conservatoire? Please tell us about your experience as a singer. Who influences you as a singer and why? What are your career aspirations?",
            "enType": "original",
            "t": "线上提交（Acceptd）",
            "ten": "Online submission (Acceptd)"
          },
          {
            "k": "live",
            "zh": "- 30 分钟热身 + 30 分钟正式考试\n- 两首自选曲目 + 面试；现场有钢琴、PA 与麦克风、CD 播放器",
            "en": "30 minutes warm-up and a 30-minute audition: two pieces and a panel interview; piano, PA with microphones and CD player available.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-port-repetiteur",
        "level": "UG",
        "majors": [
          "collab"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "BA (Hons) Classical Music · Repetiteur / Piano Accompaniment",
        "zh": "Repetiteur 指歌剧或芭蕾舞团的专业钢琴伴奏，负责排练伴奏与声乐指导。",
        "en": "A Repetiteur is a specialised piano accompanist for an opera or ballet company.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/z02j4d2c/ba-classical-music-audition-guide-2026-1.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "rec",
            "zh": "- 作品集：两到三份乐谱（PDF，每首单独一份）+ 展示伴奏能力的视频（排练或音乐会实况均可）\n- 乐理视频：讲解其中一份乐谱的三个有趣特征\n- 面试视频：报考原因、欣赏的艺术指导及其影响、作为伴奏的优势与待提升处、其他重要音乐经历（是否也做独奏）",
            "en": "Submit a portfolio of two or three scores (in PDF format) and video recordings that demonstrate your accompaniment skills, a theory video on three features of one score, and an interview video (repetiteurs you admire, your strengths, other musical experience, whether you also perform as a solo pianist).",
            "enType": "summary",
            "t": "仅线上作品集（不设现场考试）",
            "ten": "Online portfolio only (no in-person audition)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-aud-classical",
        "level": "PG",
        "majors": [
          "piano",
          "voice",
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MA Music (Classical) · Performer",
        "zh": "声乐申请人适用相同框架，曲目为声乐作品。注意：**视奏只在现场考试中出现**。",
        "en": "Vocalists follow the same framework with vocal repertoire. Sight-reading appears only in the live audition.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/0qykrnmz/ma-music-classical-audition-guide-2026.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首风格对比的曲目，至少 8 级水平，展示技术与表现力；钢琴无须钢琴伴奏",
            "en": "The pieces should be at least grade 8 standard and contrasting in style – aim to show us what you can do technically and expressively.",
            "enType": "original"
          },
          {
            "k": "rec",
            "zh": "- 4 个背景问题视频问答 + 两首曲目演奏录像\n- 乐理视频：讲解其中一首曲目的三个有趣特征",
            "en": "Videos answering four background questions, recordings of TWO contrasting pieces, and a theory video on three features of one piece.",
            "enType": "summary",
            "t": "线上作品集",
            "ten": "Online portfolio"
          },
          {
            "k": "online",
            "zh": "- 可能追加 Zoom 面试（对古典音乐的兴趣、经验与知识）",
            "en": "A Zoom interview about your interest, experience and knowledge of classical music may follow.",
            "enType": "summary",
            "t": "Zoom 面试（可能安排）",
            "ten": "Zoom interview (if requested)"
          },
          {
            "k": "live",
            "zh": "- 30 分钟：热身后**视奏** + 音阶 / 技术练习 + 简短面谈",
            "en": "30 minutes: sight-reading, scales/technical work and a short discussion after warm-up.",
            "enType": "summary",
            "t": "现场考试（视名额而定）",
            "ten": "Live audition (subject to availability)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-aud-popular",
        "level": "UG",
        "majors": [
          "popvoice",
          "popinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BA (Hons) Popular Music · UCAS W302",
        "zh": "走 UCAS Undergraduate 申请（学院代码 L30）。",
        "en": "Apply through UCAS Undergraduate (institution code L30).",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/4yaj0g45/ba-popular-2026-audition-guide.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 两首展示音乐特质与个人风格的曲目；原创或有个人诠释的翻唱均可\n- 可自弹自唱、无伴奏或用伴奏带；不可带乐队成员或伴奏者\n- **鼓手**：一首准备好的曲目配 play-along 音轨，并按考官要求即兴演奏常见节奏型与加花\n- 乐理：口头分析其中一首曲目（不超过 5 分钟），覆盖至少三项要素；无视奏",
            "en": "You will be asked to play two pieces you have selected to demonstrate your musical strengths and identity. (Drummers) You will be required to perform one prepared piece with a play-along track, and be prepared to improvise various common beats and fills as instructed. Please perform a brief spoken analysis of one of your audition pieces (no longer than five minutes).",
            "enType": "summary"
          },
          {
            "k": "rec",
            "zh": "- 1 段音频 + 1 段视频，或 2 段视频\n- 面试视频：报考原因、影响你的音乐人、最近在听的音乐、演出经历、当代流行音乐人面临的挑战",
            "en": "Submit 1 audio and 1 video, or 2 videos. Interview video: Why do you want to study at Leeds Conservatoire? Who influences you as a popular musician and why? What music are you currently listening to and why? Please tell us about your performance experience. What challenges do popular musicians face today?",
            "enType": "summary",
            "t": "线上提交（Acceptd）",
            "ten": "Online submission (Acceptd)"
          },
          {
            "k": "live",
            "zh": "- 30 分钟热身 + 30 分钟正式考试\n- 现场有钢琴、音箱、鼓组、PA 与麦克风，可用 mini jack 播放伴奏带",
            "en": "Your audition will consist of 30 minutes warm up time with your instrument followed by a 30-minute individual audition. Piano, amps, drum kit, PA and mics are provided; backing tracks via mini jack.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-port-songwriting",
        "level": "UG",
        "majors": [
          "songwriting"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "BA (Hons) Songwriting",
        "zh": "走 UCAS Undergraduate 申请；演奏水平要求 6 级。所有歌曲须有人声，歌词须为英文创作并演唱。",
        "en": "Apply through UCAS Undergraduate; Grade 6 performance standard. All songs need vocals and lyrics written and performed in English.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/p4ap2fxi/ba-songwriting-2026-audition-guide-1.pdf",
          "https://www.leedsconservatoire.ac.uk/courses/apply-audition-fees/entry-requirements/"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "live",
            "zh": "- 准备三首原创歌曲，**至少一首现场演唱 / 演奏**，其余可现场或播放录音\n- 讨论：创作影响与方法、对作品的技术分析、乐理概念（调性、和弦进行、歌曲结构）、职业目标",
            "en": "Prepare three original songs in total for the audition. At least one of these should be played live in the audition to demonstrate your ability to play and/or sing. Discussion of influences, technical analysis, theory (keys, chord progressions, song structure) and career goals.",
            "enType": "summary",
            "t": "现场考试",
            "ten": "Live audition"
          },
          {
            "k": "rec",
            "zh": "- 三首完全由本人创作的歌曲；**至少一首为视频**（最长 10 分钟），其余为音频 + 歌词单\n- 面试视频（最长 10 分钟）：报考原因、创作影响、最近在听的音乐、演出经历、录音技术经验、分析一首作品、词曲作者面临的问题、你能带来什么、毕业后计划",
            "en": "Submit recordings of three full songs that you have written entirely by yourself, at least one as a video (max 10 minutes), the others as audio with lyric sheets. Interview video (max 10 minutes) answering the set prompts.",
            "enType": "summary",
            "t": "线上提交（Acceptd）",
            "ten": "Online submission (Acceptd)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-port-production",
        "level": "UG",
        "majors": [
          "production",
          "musictech"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "BA (Hons) Music Production (W301) / Electronic Music Production (W331)",
        "zh": "走 UCAS Undergraduate 申请；同时申请 Music Production 与 Electronic Music Production 只需面试一次。",
        "en": "Apply through UCAS Undergraduate; one interview covers both Music Production and Electronic Music Production.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/jsrlqzx2/ba-productionemp-audition-guide-2026.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "online",
            "zh": "- 无需提前提交作品，面试时准备最多两段制作作品 / 录音展示讨论\n- 面试问题：过去 12 个月的制作经验；最熟悉的 DAW 及熟练程度；录音棚 / 制作经验与所用设备（电子音乐制作问制作人 / DJ 经验）；乐器或制作类现场表演经历；欣赏或影响你的制作人\n- 面试后可能要求补充材料",
            "en": "Please be prepared to share up to two tracks or recordings that showcase your music production skills and experience so far. Interview: Can you provide details about your Music Production experience over the past 12 months? What DAW software are you most familiar with? How much studio/recording experience have you had as a producer? What experience, if any, do you have playing an instrument/music? Please can you tell us about a producer's work that you admire?",
            "enType": "summary",
            "t": "线上面试（Acceptd，无现场考试）",
            "ten": "Online interview (Acceptd; no live audition)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-aud-popmusic",
        "level": "PG",
        "majors": [
          "popvoice",
          "popinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MA Popular Music (Performer) · UCAS 807F",
        "zh": "以下依据 2025 入学版指南，用前核对最新版本。",
        "en": "Based on the 2025-entry guide; check the latest version.",
        "enType": "original",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/tkzfxzwy/ma-popular-music-2025-audition-requirements-1.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 学习方向陈述（Intended Direction of Study），最多 500 字\n- 学术写作样本，1,000–2,000 字",
            "en": "A written submission outlining your intended direction of study on the course (max 500 words) and a 1000-2000 word sample of your academic writing.",
            "enType": "original",
            "t": "书面材料（各方向通用）",
            "ten": "Written materials (all variants)"
          },
          {
            "k": "pre",
            "zh": "- 三首曲目，约 10–12 分钟；翻唱可，可用伴奏带\n- 1 段音频 + 2 段视频，或 3 段视频",
            "en": "Please prepare THREE pieces (c.10-12 minutes) you have selected to demonstrate your musical strengths and identity: 1 audio and 2 videos, or 3 videos. Covers and backing tracks are acceptable.",
            "enType": "summary",
            "t": "第一轮 · 线上提交（必交）",
            "ten": "Round 1 · Online submission (required)"
          },
          {
            "k": "online",
            "zh": "- 纯线上申请：提交不超过 15 分钟的自我介绍视频（动机、从业项目、音乐影响、研究与反思如何影响创作）",
            "en": "Online-only applicants submit a video of up to 15 minutes answering the interview questions (motivation, practice, influences, research and reflective practice).",
            "enType": "summary",
            "t": "线上面试视频（纯线上路径）",
            "ten": "Interview video (online route)"
          },
          {
            "k": "live",
            "zh": "- 三首全部现场演出；可用伴奏带，不可带乐队或伴奏者；现场有钢琴、音箱、鼓组、麦克风\n- 考试后面对面面试；上一周期现场考试安排在 2、4、6 月",
            "en": "All three pieces performed live (backing tracks allowed, no band or accompanist), followed by a face-to-face interview. Previous cycle live auditions ran in February, April and June.",
            "enType": "summary",
            "t": "现场考试（可选）",
            "ten": "Live audition (optional)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-port-songwriting",
        "level": "PG",
        "majors": [
          "songwriting"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "MA Popular Music (Songwriter 808F / Writer Performer 809F / Writer Producer 810F)",
        "zh": "以下依据 2025 入学版指南。",
        "en": "Based on the 2025-entry guide.",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/tkzfxzwy/ma-popular-music-2025-audition-requirements-1.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "all",
            "zh": "- 学习方向陈述（≤500 字）+ 学术写作样本（1,000–2,000 字）",
            "en": "Intended direction of study (max 500 words) and a 1000-2000 word academic writing sample.",
            "enType": "summary",
            "t": "书面材料（各方向通用）",
            "ten": "Written materials (all variants)"
          },
          {
            "k": "pre",
            "zh": "- **Songwriter**：三首完全由本人创作的歌曲（约 10–12 分钟），交音频（.mp3 / .wav）+ 歌词单，歌词英文创作并演唱，无需乐谱\n- **Writer Performer**：三首原创须由本人演唱 / 演奏；1 音频 + 2 视频或 3 视频\n- **Writer Producer**：三首自己创作并制作的歌曲；音频 + 歌词单，可邀请他人参与录音",
            "en": "Songwriter: THREE songs (c.10-12 minutes) you have written entirely by yourself, as audio with lyric sheets (in English). Writer Performer: three original songs performed by you (1 audio + 2 videos or 3 videos). Writer Producer: three songs written and produced by you, as audio with lyric sheets.",
            "enType": "summary",
            "t": "第一轮 · 线上提交",
            "ten": "Round 1 · Online submission"
          },
          {
            "k": "live",
            "zh": "- Songwriter：可现场演唱和 / 或播放录音，可用伴奏带，不可带伴奏者 / 乐队\n- Writer Performer：至少两首现场演唱，第三首可现场或预录；仅独唱\n- Writer Producer：自带预录音频（手机 / 电脑播放）",
            "en": "Songwriter: perform live and/or play recordings (no band). Writer Performer: at least two songs live, solo only. Writer Producer: bring pre-recorded audio.",
            "enType": "summary",
            "t": "现场考试（可选）",
            "ten": "Live audition (optional)"
          },
          {
            "k": [
              "live",
              "online"
            ],
            "zh": "- 线上视频（≤15 分钟）或现场面谈：动机、从业经历、影响、反思实践",
            "en": "Interview by video (max 15 minutes) or in person: motivation, experience, influences and reflective practice.",
            "enType": "summary",
            "t": "面试（线上视频或现场）",
            "ten": "Interview (video or in person)"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-port-production",
        "level": "PG",
        "majors": [
          "production",
          "musictech"
        ],
        "cat": "portfolio",
        "order": 4,
        "prog": "MA Music Production",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/media/gctpr0oz/ma-music-production-audition-guide-2026.pdf"
        ],
        "school": "leeds",
        "country": "UK",
        "stages": [
          {
            "k": "online",
            "zh": "- 准备最多三段制作作品 / 录音，在面试中讨论创作与技术思路\n- 面试问题：近 24 个月的制作经验、个人制作风格、作为制作人的优劣势、相关音乐经历、拟定学习方向及如何支持职业发展",
            "en": "Prepare up to three tracks or recordings to discuss at an online interview covering production experience over the last 24 months, your production style, strengths and weaknesses as a producer, related musical experience, and your intended direction of study and career plans.",
            "enType": "summary",
            "t": "线上面试",
            "ten": "Online interview"
          }
        ],
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "2027 Entry",
        "zh": "## 两套申请系统\n- **UCAS Conservatoires**：BA Classical Music、BA Jazz 及全部 MA（MA 也可官网直申）；学院代码 L31\n- **UCAS Undergraduate**：Popular Music、Songwriting、Music Production、Electronic Music Production、Voice、Film TV & Games 等其余本科；学院代码 L30\n## 截止日期\n- 官网未公布 2027/28 确切截止日，以 UCAS 当季日历为准（Conservatoires 通常早于 Undergraduate 主轮）\n- 参考上一周期：本科现场考试周为 10 月下旬与 12 月初；MA Popular Music 现场考试 2、4、6 月\n## 费用\n- **所有本科与研究生考试 / 面试免费**\n- 视频提交平台：Acceptd",
        "en": "UCAS Conservatoires: BA Classical Music, BA Jazz and all MA programmes (MA also by direct application). UCAS Undergraduate: all other undergraduate courses, including Popular Music, Songwriting, Music Production, Electronic Music Production and Voice.\nExact 2027/28 deadlines are not published on the website; follow the UCAS calendar.\nLeeds Conservatoire does not charge audition fees for any Undergraduate or Postgraduate course. Recordings are submitted via Acceptd.",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/apply-audition-fees/how-to-apply/",
          "https://www.leedsconservatoire.ac.uk/courses/apply-audition-fees/audition-information/"
        ],
        "school": "leeds",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition",
        "zh": "- BA (Hons) 国际学生：**2027 入学 £21,700 / 年**（2026 入学 £20,900）\n- 预科年（Year 0）国际学生：2027 入学 £16,850\n- 国际学费在读期间锁定（同一课程）",
        "en": "BA (Hons) international: £21,700 per year for 2027 entry (2026 entry £20,900); Foundation Year £16,850. International fees are fixed for the duration of the course.",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/international-applicants/fees-funding/tuition-fees-scholarships/"
        ],
        "school": "leeds",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "leeds-pg-fees",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition",
        "zh": "- 各 MA 方向国际学生：**2027 入学 £21,400**（1 年制；2026 入学 £20,600）\n- 2027 入学英国本地生学费尚未最终确定",
        "en": "MA (all pathways) international: £21,400 for 2027 entry (2026 entry £20,600). 2027 home fees not yet finalised.",
        "enType": "summary",
        "src": [
          "https://www.leedsconservatoire.ac.uk/courses/apply-audition-fees/fees-funding/postgraduate-tuition-fees/"
        ],
        "school": "leeds",
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-16"
      },
      {
        "id": "ram-pg-aud-opera",
        "school": "ram",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Advanced Opera Diploma",
        "zh": "",
        "en": "",
        "enType": "summary",
        "src": [
          "https://www.ram.ac.uk/study/departments/opera/audition-requirements"
        ],
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "zh": "- 准备四首风格对比、语种各异的歌剧咏叹调，至少一首用英语或英译演唱\n- 无需提交书面作业",
            "en": "You should prepare four contrasting operatic arias in a variety of languages, one of which must be sung in English or English translation. You are not required to submit written work for this course.",
            "enType": "original",
            "t": "曲目准备：四首咏叹调（预审与现场共用）",
            "ten": "Repertoire: four arias (used for the prescreening video and the live rounds)"
          },
          {
            "k": "pre",
            "zh": "- 只录其中**两首**不同语种的对比咏叹调\n- 附全部四首曲目清单、CV、英语口语自我介绍；不必一镜到底，但须同一录制场次\n- UCAS 截止 2026 年 10 月 2 日；Acceptd 材料截止 10 月 25 日中午\n- 视频申请者先经录像筛选，入选者受邀参加复试",
            "en": "Prescreening video: Two contrasting operatic arias in different languages, plus the list of all four arias you have prepared, a CV and a spoken English introduction. UCAS deadline 2 October 2026; Acceptd materials by 25 October 2026, noon. Video applicants who pass are invited to the recall.",
            "enType": "summary",
            "t": "第一轮 · 预审录像",
            "ten": "Round 1 · Pre-screening video"
          },
          {
            "k": "live",
            "zh": "- 伦敦现场：2026 年 12 月 5–6 日、9–12 日",
            "en": "In-person auditions (round one) take place at the Academy on 5 & 6 December and 9 to 12 December.",
            "enType": "original",
            "t": "现场第一轮",
            "ten": "Live round one"
          },
          {
            "k": "live",
            "zh": "- 2026 年 12 月 13 日\n- 评委从剩余两首中选一首；考生自选第二首（可为第一轮已唱曲目，或第四首）",
            "en": "Recall on 13 December. The recall panel will select one aria from the remaining two arias in your list. You will choose the second aria, which can be from your first submission, or it can be the fourth aria.",
            "enType": "summary",
            "t": "复试（Recall）",
            "ten": "Recall"
          }
        ],
        "country": "UK",
        "verified": "2026-09-21",
        "note": "",
        "updated": "2026-10-17"
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "Bachelor of Music (BM)",
        "zh": "- 入学时须持有高中毕业文凭或同等学历；须有前期专业训练，英语流利\n- 一般**不要求**特定课程、GPA、标准化考试成绩或班级排名；但会仔细审核成绩单和申请文书，确认能胜任大学课程\n- 美国以外的学生：所修课程须与美国高中课程相当或相近；如需正式学历认证，学校会另行通知（可用 The Evaluation Company、WES、ECE 等机构）\n- 成绩单非英文的，须同时提交原文和认证翻译件（由发证学校或 NACES 成员机构翻译，不能自己翻）；申请阶段可交非正式成绩单，录取入学后须交正式成绩单\n- 自学 / 在家教育（homeschool）申请者须提交 SAT 或 ACT 成绩\n- 同一学位最多申请三次：三次“不利结果”（预审或面试后被拒、缺考）后不能再申请；撤回申请不计入\n- 本科每年约录取 150 名古典器乐与声乐学生（另约 7–9 名爵士器乐学生）",
        "en": "In order to be admitted as a Bachelor of Music student, you must have:\n- A high school diploma or its equivalent by the time you enroll\n- Prior artistic training\n- English language fluency\nIn most cases, the Juilliard School requires no specific courses, GPAs, standardized test scores, or class rankings for entry to this program.\nHowever, we will carefully evaluate your academic record and required essay to make sure you have the scholastic competence necessary to succeed in college-level coursework.\nFor students studying outside of the United States, your coursework must be equivalent or similar to a US high school curriculum.\nYou will be notified if an official evaluation of your transcript is required in order to verify your academic level. Companies such as The Evaluation Company (use this link for a discounted evaluation: The Evaluation Company - The Juilliard School), WES, or ECE can provide this service for a fee.\nIf your transcript is not in English, we require the transcript in its original language as well as a certified translation.\nIf you apply to this degree program and are denied admission, you can apply again. After three unfavorable results, you are no longer eligible to apply. A favorable result is defined as receiving admission to Juilliard or being placed on the waitlist. An unfavorable result is defined as a denial of admission after the prescreening, after the audition, or not showing up for your scheduled audition (“no-show”). Withdrawals do not count towards the three opportunities you have to apply to Juilliard.\nThe Music Division accepts a total of approximately 150 classical instrumentalists and vocalists, and approximately 7 to 9 jazz instrumentalists, into the BM program every year.",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/bachelor-music"
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MM / Graduate Diploma / Artist Diploma / DMA",
        "zh": "## 各项目入学条件\n- **MM（音乐硕士，2 年）**：入学时须持有学士学位或同等学历；本科非音乐专业也可申请，但须具备足以准备规定曲目的专业训练。已在其他院校获得同专业 MM 者不能申请\n- **Graduate Diploma（研究生文凭）**：入学时须持有三年或四年制本科文凭、学士学位或同等学历。器乐（钢琴、弦乐）GD 为 1 年制；已获同专业 MM 者不能申请。声乐与钢琴伴奏 GD：已在其他院校获同专业 MM 者**可以**申请（只有在 Juilliard 读完同专业 MM 的不能申请）；声乐 GD 为 2 年制\n- **Artist Diploma（艺术家文凭，2 年）**：主要看演奏水平和成就，须达到研究生后（post-graduate）水平；页面未列学位前置要求\n- **DMA（音乐艺术博士）**：入学时须持有学士和硕士学位或同等学历；已获同专业 DMA 者不能申请。录取综合考虑现场面试表现、笔试和博士委员会面谈\n## 通用\n- 不要求特定课程、GPA、标准化考试成绩或班级排名，但会审核成绩单和申请文书\n- 研究生不接受转学：在别校读 MM 中途转来须从头读\n- 录取的国际学生须成功取得学生签证才能入学\n- 同一学位最多申请三次（规则同本科）\n- MM 每年约录取 150 名器乐和声乐学生（另约 6–8 名爵士器乐与爵士声乐学生）",
        "en": "## Master of Music\nThe 2-year graduate Master of Music (MM) degree provides advanced musical training and focuses on studio and ensemble work, supplemented by academic course requirements and electives.\nThe Music Division accepts a total of approximately 150 instrumentalists and vocalists, and approximately 6 to 8 jazz instrumentalists and vocalists, into the MM program every year.\nIn order to be admitted as a Master of Music student, you must have:\n- A bachelor's degree or its equivalent by the time you enroll. If your undergraduate degree is in an area other than music, you may still apply to the Master of Music program. However, the assumption is that you have had training in your major sufficient to prepare the required repertoire and application materials.\n- Prior artistic training.\n- English language fluency.\nYou are NOT eligible to apply to this program if you will have earned a Master of Music in the same major from another institution by the start of your studies at Juilliard.\nTransfer status is not offered for graduate students. If you are currently enrolled in a Master of Music (MM) degree program at another institution and choose to abandon that program to enroll at The Juilliard School, you will be required to start your MM program from the beginning.\n## Graduate Diploma\n(Piano and strings) Highly gifted musicians with undergraduate degrees or diplomas, but who are not seeking a full Master of Music degree, can apply for the 1-year Graduate Diploma program.\n(Voice) Highly gifted musicians with undergraduate degrees or diplomas, but who are not seeking a full Master of Music degree, can apply for the 2-year Graduate Diploma program.\nIn order to be admitted as a Graduate Diploma student, you must have:\n- A three- or four-year undergraduate diploma, bachelor’s degree, or equivalent by the time you enroll\n- Prior artistic training\n- English language fluency\n(Piano and strings) You are NOT eligible to apply for this program if you will have earned a Master of Music with the same major by the start of your studies at Juilliard.\n(Voice and Collaborative Piano) You are eligible to apply for this program even if you already possess a Master of Music with the same major from another institution. You are not eligible for this program if you have completed a Master of Music with the same major at Juilliard.\n## Artist Diploma\nThis highly selective, two-year preprofessional program is suited for musicians who wish to pursue advanced, focused studies designed to refine their artistry and professionalism, supporting their advancement in their field.\nQualification to enter this program is predicated principally on the level and quality of performance and/or achievement, which is of a post-graduate level. Demonstrated post-graduate level proficiency through the audition and application process is required.\n## Doctor of Musical Arts\nIn order to be admitted as a DMA student, you must have:\n- A bachelor's degree and a master's degree or their equivalents by the time you enroll\n- Prior artistic training\n- English language fluency\nYou are ineligible to apply to this program if you have already earned a Doctor of Musical Arts in the same major from another institution.\nAdmission decisions for the DMA program are based on a combination of the audition, test score, and interview.\n## All graduate programs\nThe Juilliard School requires no specific courses, GPAs, standardized test scores, or class rankings for entry to this program.\nPlease note that admitted international applicants must successfully obtain a student visa in order to matriculate.",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/master-music",
          "https://www.juilliard.edu/arm/music/college/piano/graduate-diploma",
          "https://www.juilliard.edu/arm/music/college/voice/graduate-diploma",
          "https://www.juilliard.edu/arm/music/college/piano/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/piano/doctor-musical-arts"
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "Bachelor of Music (BM)",
        "zh": "- 母语非英语者（不论国籍）须在截止日前提交英语能力证明；“母语”指儿时最先说、家中主要使用的语言\n- **最低分数**：IELTS Academic **6**；TOEFL **73**（2026 年 1 月 21 日前考试）/ 新计分制 **4**（2026 年 1 月 21 日及以后）；Cambridge English B2；SAT 阅读写作（EBRW）610；ACT 24\n- 页面未规定雅思单项分\n- **TOEFL 99 分及以下（或其他考试的同等分数）须参加 Juilliard ESL 主任的线上面试**\n- 豁免：过去 10 年中累计 7 年在全英文授课学校全日制就读（小学、中学、大学均可计入），豁免者同时免面试\n- 评估依据：标准化考试成绩 + 英语办公室线上面试 + 过往学业记录；分数远低于最低线的，学校可能不安排面试\n- 官方成绩须由考试机构直接寄送，截止 **12 月 15 日**；成绩到位前不会发录取或候补结果",
        "en": "You are required to show proof of English language proficiency by the application deadline if your native language is not English, regardless of citizenship. The Juilliard School defines native language as the language first spoken as a child and the primary language spoken at home.\nTo qualify for an exemption, you must:\n- Have attended school(s) on a full-time basis where instruction was entirely in English for a TOTAL of SEVEN of the past TEN years. Qualifying schools include primary, secondary, and undergraduate institutions.\nWe assess your English language abilities using the following criteria:\n- The results of a standardized English language proficiency test\n- An online interview with staff from our English language office\n- Your previous academic record\n## Test Scores (Minimum Score)\n- Cambridge English: B2\n- TOEFL (tests taken prior to 21 January 2026): 73\n- TOEFL (tests taken on or after 21 January 2026): 4\n- IELTS Academic Test: 6\n- SAT Evidence-Based Reading and Writing: 610\n- ACT: 24\nWe reserve the right to deny an audition based on scores that fall considerably below our minimum.\nThe official test results must be sent directly from the testing company and received by the Office of Admissions by the appropriate deadline. Official test results must be on file before a decision of admit or waitlist can be released.\nProof of English Language Proficiency (received-by deadline): December 15\n## Interview Requirement\n- Any applicant with a test score of 99 TOEFL and below (or the equivalent score for other accepted tests) is required to interview with Juilliard’s Director of ESL in order to demonstrate fluency in the English language.\n- Applicants who are exempt from the test score requirement also are exempt from the interview requirement.",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/bachelor-music"
        ],
        "ielts": [
          {
            "p": "BM",
            "pen": "BM",
            "o": "6",
            "m": "—",
            "n": "单项未规定；TOEFL 73 / 新制 4；TOEFL ≤99 须 ESL 面试",
            "nen": "No sub-score stated; TOEFL 73 / new scale 4; TOEFL 99 or below requires ESL interview"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Artist Diploma 的英语最低分（IELTS 6 / TOEFL 73）低于 MM / GD（6.5 / 89），官网各 AD 页面一致如此写，已按原文录入。",
        "updated": "2026-10-17",
        "id": "juilliard-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MM / GD · AD · DMA",
        "zh": "## 最低分数（三档）\n- **MM / Graduate Diploma**：IELTS Academic **6.5**；TOEFL **89**（2026 年 1 月 21 日前）/ 新制 **4.5**；Cambridge English C1\n- **Artist Diploma**：IELTS Academic **6**；TOEFL **73** / 新制 **4**；Cambridge English B2\n- **DMA**：IELTS Academic **7.5**；TOEFL **102** / 新制 **5**；Cambridge English C1\n- 以上均未规定雅思单项分\n## 面试\n- MM、GD、AD：TOEFL 99 分及以下（或同等分数）须参加 ESL 主任面试；成绩获“豁免（waiver）”的也仍须面试\n## 豁免与免考\n- **自动豁免（exemption）**：MM / GD 须英文高中 4 年 + 英文授课本科（3–4 年）；AD 须英文高中 4 年 + 四年制英文本科；DMA 须英文高中 4 年 + 英文本科 + 两年制英文硕士\n- **申请免考（waiver）**：在英文授课院校取得本科（MM / GD 为三或四年制，AD 为四年制）；DMA 须累计 7–8 年英文授课（高中连续 2 年 + 本科 3–4 年 + 硕士 2 年）。还须提交最近一个学期写的两篇英文学术论文（每篇至少 1200 词）和非正式成绩单，由 ESL 主任审核\n## 截止\n- 英语成绩截止：MM / GD（钢琴、弦乐、声乐）**12 月 15 日**；Artist Diploma **12 月 1 日**；钢琴伴奏 MM / GD **12 月 1 日**（随预审提交）；DMA **12 月 2 日**（随预审提交）；AD Opera Studies 11 月 2 日",
        "en": "## Test Scores (Minimum Score) — Master of Music / Graduate Diploma\n- Cambridge English: C1\n- TOEFL (tests taken prior to 21 January 2026): 89\n- TOEFL (tests taken on or after 21 January 2026): 4.5\n- IELTS Academic Test: 6.5\n## Test Scores (Minimum Score) — Artist Diploma\n- Cambridge English: B2\n- TOEFL (tests taken prior to 21 January 2026): 73\n- TOEFL (tests taken on or after 21 January 2026): 4\n- IELTS Academic Test: 6\n## Test Scores (Minimum Score) — Doctor of Musical Arts\n- Cambridge English: C1\n- TOEFL (tests taken prior to 21 January 2026): 102\n- TOEFL (tests taken on or after 21 January 2026): 5\n- IELTS Academic Test: 7.5\n## Interview Requirement\n- Any Master of Music (MM) and Graduate Diploma (GD) applicant with a test score of 99 TOEFL and below (or the equivalent score for other tests) is required to interview with Juilliard’s Director of ESL in order to demonstrate fluency in the English language.\n- MM and GD applicants whose test scores are waived are still required to interview with the School’s Director of ESL.\n- Artist Diploma (AD) applicants with a test score of 99 TOEFL and below (or the equivalent score for other tests) are required to interview with Juilliard’s Director of ESL in order to demonstrate fluency in the English language.\n## Deadline\n- (MM / GD piano, strings, voice) Proof of English Language Proficiency: December 15\n- (Artist Diploma: piano, strings) Proof of English Language Proficiency: December 1\n- (Collaborative Piano MM / GD / AD) Proof of English Language Proficiency Official Test Scores as part of prescreening: December 1\n- (DMA) Proof of English Language Proficiency Official Test Scores as part of prescreening: December 2\n- (Artist Diploma in Opera Studies) Proof of English Language Proficiency: November 2\n## Exemption (MM / GD)\nTo qualify for an exemption, BOTH of the following must be true:*\n- You have attended an English language high school/secondary school for four years AND\n- You have completed or will complete an undergraduate degree (3-4 years in length) at an English language institution.\n## Exemption (DMA)\nYou are exempt from this requirement if ALL of the following are true:*\n- You have attended an English language high school/secondary school for four years AND\n- You have attended a three- or four-year undergraduate degree at an English language institution AND\n- You have completed or will complete a two-year master's degree at an English language institution\n## Waiver (MM / GD)\nA waiver of the requirement to provide a test score as proof of English language proficiency may be granted at the school’s discretion if the following criteria are met:\n- The applicant has earned (or will have earned by the time of matriculation) a THREE- or FOUR-year undergraduate degree from a school where the language of instruction is English AND\n- The applicant submits two academic papers written in English, for review by our Director of ESL. The papers must have been written in the applicant’s most recently completed academic term. Each paper must be a minimum of 1200 words in length AND\n- The applicant submits an unofficial transcript for review.\n## Waiver (Artist Diploma)\n- The applicant has earned (or will have earned by the time of matriculation) a FOUR-year undergraduate degree from a school where the language of instruction is English AND\n## Waiver (DMA)\n- The applicant has attended schools where the language of instruction is English for a TOTAL of SEVEN to EIGHT years: 2 consecutive years of high school + 3-4 years of bachelor’s degree study + 2 years of master’s degree study AND",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/master-music",
          "https://www.juilliard.edu/arm/music/college/piano/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/piano/doctor-musical-arts"
        ],
        "ielts": [
          {
            "p": "MM / Graduate Diploma",
            "pen": "MM / Graduate Diploma",
            "o": "6.5",
            "m": "—",
            "n": "单项未规定；TOEFL 89 / 新制 4.5；TOEFL ≤99 须 ESL 面试",
            "nen": "No sub-score stated; TOEFL 89 / new scale 4.5; TOEFL 99 or below requires ESL interview"
          },
          {
            "p": "Artist Diploma",
            "pen": "Artist Diploma",
            "o": "6",
            "m": "—",
            "n": "单项未规定；TOEFL 73 / 新制 4；TOEFL ≤99 须 ESL 面试",
            "nen": "No sub-score stated; TOEFL 73 / new scale 4; TOEFL 99 or below requires ESL interview"
          },
          {
            "p": "DMA",
            "pen": "DMA",
            "o": "7.5",
            "m": "—",
            "mj": [
              "@classical"
            ],
            "n": "单项未规定；TOEFL 102 / 新制 5",
            "nen": "No sub-score stated; TOEFL 102 / new scale 5"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "DMA 截止：各 DMA 项目页时间表写 December 2，招生总页写 All Music Degrees (except AD Opera Studies) 为 Tue, Dec 1，两处不一致；Dossier / Graded Paper 时间表写 February 16，正文写 February 15。建议一律按较早日期准备。",
        "updated": "2026-10-17",
        "id": "juilliard-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "Fall 2027 Entry",
        "zh": "## 申请系统\n- Juilliard 自有申请系统，**2026 年 9 月 1 日开放**；所有本库专业都须提交预审录像（在申请系统内上传）\n- 申请费 **110 美元**，不退；可申请费用减免（须提交经济困难证明）\n## 截止日期（BM / MM / GD；括号内为差异）\n- **12 月 1 日**：网申（含艺术简历、文书、1 分钟自我介绍视频）、申请费、预审录像、推荐人信息\n- **12 月 15 日**：英语成绩（BM、MM、GD 及爵士各项目；钢琴伴奏 MM / GD 与 AD 为 12 月 1 日，DMA 12 月 2 日）、推荐信、成绩单\n- **1 月 15 日**：考试无障碍便利申请\n- **2 月 20 日**：奖学金 / 助学金申请（只有收到现场考试邀请的才需要提交；国际学生交 CSS Profile 和家长收入证明）\n- **AD / DMA**：收到面试邀请后，2 月 16 日前交 Dossier（演出资料包，一个 PDF）；DMA 另交一篇英文评分论文（≥1200 词）⚠️ 时间表写 2 月 16 日，正文写 2 月 15 日，建议按 2 月 15 日\n- **DMA**：网申、申请费、预审及英语成绩截止为 **12 月 2 日**（招生总页写 12 月 1 日，⚠️存疑）\n- **AD Opera Studies**：截止 **11 月 2 日**，预审结果 11 月中旬，现场考试 2026 年 12 月 12–14 日，结果 12 月 22 日前\n## 流程与结果\n- 预审结果：**1 月中旬**邮件通知\n- 通过预审 → 受邀到**纽约校园现场考试**（无海外考点，**不接受录像考试**）；有限的旅费补助（按经济需要）\n- 2027 年秋季入学现场考试多数在 **2027 年 2 月 26 日–3 月 5 日**，按专业和学位分日（见各专业考试条目）\n- 录取结果（录取 / 候补 / 拒绝）：**4 月 1 日前**在申请状态页公布\n- 已录取的本科生 5 月 1 日前、研究生 4 月 15 日前交 250 美元入学押金（不退）\n## 文书与材料\n- 文书 1–2 页（约 500–600 词，最少 250、最多 650 词），须本人用英文写，不得借助他人或 AI；2027 申请季题目为 Wynton Marsalis 关于“自我认识”的引文\n- 两封推荐信：BM 为一封学术推荐（高中学科老师，须谈英语能力）+ 一封艺术推荐\n- 须在网申中填报导师意向（不影响录取，录取后按意向尽量分配）\n- 同一学位最多申请三次（三次“不利结果”后不能再申请）",
        "en": "Applications to the College Division open on September 1 each year for enrollment the following fall.\n## Application Timeline (Received-by Deadline) — BM / MM / GD\n- Online Application with Artistic Resume, Essay(s), and Introduction Video: December 1\n- Application Fee ($USD) or Fee Waiver: December 1\n- Prescreening Materials: December 1\n- SAT/ACT Scores (homeschooled applicants only): December 1\n- Recommender Information: December 1\n- Proof of English Language Proficiency: December 15 (BM / MM / GD; Jazz); December 1 (Artist Diploma; Collaborative Piano MM / GD — Official Test Scores as part of prescreening); December 2 (DMA)\n- Recommendation(s) Received: December 15\n- Request for ADA audition accommodations: January 15\n- Transcripts: December 15\n- Scholarship / Financial Aid Application*: February 20\n*Scholarship / Financial Aid Application required only if an invitation to an in-person audition is received.\n- (AD, DMA) Dossier*: February 16; (DMA) Graded Paper*: February 16\n- (DMA) Online Application, Application Fee, Prescreening Materials, Proof of English Language Proficiency Official Test Scores as part of prescreening: December 2\nPRESCREENING NOTIFICATIONS: Results announced via email by Mid-January\nYou will receive notification of your admission status (admit, wait list, or deny) through your application status page no later than April 1, if all required application materials have been received.\n## Application Fee\nThe $110 application fee is nonrefundable and must be paid through your application status page upon submission of your application. Your application is not considered complete until the fee has been received.\n## Audition Scheduling\nAfter successfully passing the prescreening portion of the audition process, you will receive an invitation to attend an in-person audition.\n- Auditions take place only at The Juilliard School in New York City.\n- Video auditions are not accepted\nMusic auditions at The Juilliard School are held in person on our New York City campus; limited funds are available for need-based travel grants.\nAuditions for entry in Fall 2027 for most programs will take place between February 26-March 5, 2027. Specific audition dates will be listed below as they are confirmed with faculty. Dates may be posted as late as November 2026.\n## Essay & deposit\nEssay Requirements: 1–2 pages, double-spaced, 12-point font; Approximately 500-600 words, with a minimum of 250 and a maximum of 650 words; Written in English (not translated from another language).\nIn your application you will be required to identify two individuals who will provide your recommendations. Please identify one individual to provide an academic recommendation and one individual to provide an artistic recommendation.\nNewly admitted undergraduate students wishing to reserve their places in the next entering class must pay the enrollment deposit by May 1. Newly admitted graduate students must pay the enrollment deposit by April 15. (Enrollment Deposit: $250)\n## Artist Diploma in Opera Studies\nApplication, fee, prescreening and proof of English: November 2. Prescreening Notifications: Results announced by Mid-November. Auditions: Saturday, December 12 - Monday, December 14, 2026. You will receive notification of your admission status ... no later than December 22.",
        "enType": "summary",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/bachelor-music",
          "https://www.juilliard.edu/arm/music/college/piano/master-music",
          "https://www.juilliard.edu/arm/music/college/piano/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/piano/doctor-musical-arts",
          "https://www.juilliard.edu/arm/music/college/opera-studies/artist-diploma",
          "https://www.juilliard.edu/admissions/audition-dates",
          "https://www.juilliard.edu/admissions"
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网目前只有 2026–27 学年预算；2027 年秋季入学的 2027–28 学费待公布。",
        "updated": "2026-10-17",
        "id": "juilliard-fees",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "2026–27 Student Budget (for reference)",
        "zh": "- 学费 **57,200 美元 / 年**（2026–27 学年，官网尚未公布 2027–28 数字，入学年可能上调）\n- 住校双人间含餐 24,940 美元；学生医疗保险约 3,000 美元（国际学生必须购买）；新生迎新费 250 美元\n- 住校学生预估总花费 **91,946 美元 / 年**（含书本杂费 4,300、交通 2,256）\n- **Artist Diploma（所有专业）与 DMA（所有专业）免学费或全额奖学金**，但生活费和保险等费用自理\n- 其他：入学押金 250 美元；宿舍预订费 500 美元；双专业费 14,940 美元\n- 官网称多数学生不付全额，近年 90% 以上学生获得奖学金资助",
        "en": "Student Budget for 2026–27\nTuition: $57,200\nDouble Room, including Meal Plan: $24,940\nStudent Health Insurance (Estimate): $3,000\nOrientation Fee: $250\nSubtotal of Billable Charges: $85,390\nBooks, Supplies, Personal Expenses: $4,300\nTransportation: $2,256\nTOTAL ESTIMATED COST OF ATTENDANCE: $91,946\nHealth insurance is billed to all students. The plan is mandatory for all international students.\nNote: The following programs are either tuition-free or offer full-tuition scholarships to all admitted applicants.\n- Artist Diploma program (any major)\n- Doctor of Musical Arts program (any major)\nPlease note, however, that students are responsible for their living expenses and fees, including the Student Health Insurance Fee and the Orientation Fee when applicable.\nEnrollment Deposit: $250; Residence Hall Reservation Fee: $500; Double Major Fee: $14,940\nIn recent years, more than 90 percent of our students have received scholarship assistance.",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/campus-life/tuition-financial-aid/tuition-fees-and-expenses"
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 录像须清楚拍到双手和双脚；全部背谱（部分 20、21 世纪作品经钢琴系同意可例外）；不得用协奏曲\n- 一首肖邦练习曲\n- 以下任选一首完整奏鸣曲（各乐章分开录成单独视频）：\n- › 贝多芬任一完整奏鸣曲（Op. 14、49、79 除外）\n- › 海顿奏鸣曲 Hob. 20、23、32、46、49、50、52 之一\n- › 莫扎特奏鸣曲 K. 281、284、310、332、333、457、533、576 之一\n- › 舒伯特奏鸣曲 D. 568、664、784、845、850、894、958、959、960 之一，或《流浪者幻想曲》D. 760\n- 一首肖邦、舒曼、勃拉姆斯、李斯特或门德尔松的大型作品（练习曲、夜曲、短小舞曲、圆舞曲等不可；不接受单个乐章或不完整作品）",
            "en": "- Applicants' hands and feet must be clearly visible.\n- All pieces must be performed from memory. Exceptions may be permitted only in the case of some 20th and 21st-century pieces. Permission must be granted by the Juilliard piano faculty upon request.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- One Chopin Etude\n- One of the following (movements must be divided into separate videos):\n- › An entire sonata by Beethoven (excluding Opp. 14, 49, and 79), or\n- › One of the following Haydn sonatas: Hob. 20, 23, 32, 46, 49, 50, 52, or\n- › One of the following Mozart sonatas: K. 281, 284, 310, 332, 333, 457, 533, or 576, or\n- › One of the following Schubert sonatas: D. 568, 664, 784, 845, 850, 894, 958, 959, 960, or the Wanderer Fantasie, D. 760\n- A substantial composition by Chopin, Schumann, Brahms, Liszt, or Mendelssohn (Etudes, nocturnes, short dances, waltzes, or comparable pieces are not acceptable.) *No individual movements or partial works will be permitted in this category.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 2 月 28 日、3 月 1–5 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "## 考试安排\n- 只在纽约校园考，不接受录像代替；BM 钢琴考试日：2027 年 2 月 28 日、3 月 1、2、3、4、5 日\n- 全部曲目总时长**至少 45 分钟**（更短须钢琴系批准）；评委可能不听完整曲目，但可要求演奏任何部分\n- 受邀考生同一天还须参加**基础音乐能力笔试**和**现场音乐技能测评**\n## 曲目\n- 全部背谱；不得用协奏曲\n- 巴赫：任一大型作品，前奏曲与赋格可以；不接受改编曲\n- 一首完整奏鸣曲（范围同预审：贝多芬 / 海顿 / 莫扎特 / 舒伯特指定曲目）\n- 一首肖邦、舒曼、勃拉姆斯、李斯特或门德尔松的大型作品（练习曲、夜曲、短小舞曲、圆舞曲等不可；须完整）\n- 一首肖邦炫技练习曲\n- 一首自选大型作品或一组短曲：风格不同、作曲家不在上述名单内，且不少于 6 分钟",
            "en": "Music auditions at The Juilliard School are held in person on our New York City campus. While faculty may not hear entire works, they may ask you to perform any part of a required work.\n- All applicants who are invited to a live audition are required to take a written exam of basic musicianship skills and an in-person musical skills evaluation. All audition components take place on the same day.\n- The entire audition program should be a minimum total of 45 minutes. Shorter programs are subject to approval by the piano faculty.\n## Audition Repertoire\n- All pieces must be performed from memory. Exceptions may be permitted by the piano faculty upon request, but only in the case of some 20th- and 21st-century pieces.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- Bach: Any major work. A prelude and fugue is acceptable. Transcriptions are not permitted.\n- One of the following:\n- › An entire sonata by Beethoven (excluding Opp. 14, 49, and 79), or\n- › One of the following Haydn sonatas: Hob. 20, 23, 32, 46, 49, 50, 52, or\n- › One of the following Mozart sonatas: K. 281, 284, 310, 332, 333, 457, 533, or 576, or\n- › One of the following Schubert sonatas: D. 568, 664, 784, 845, 850, 894, 958, 959, 960, or the Wanderer Fantasie, D. 760\n- A substantial composition by Chopin, Schumann, Brahms, Liszt, or Mendelssohn. Etudes, nocturnes, short dances, waltzes, or comparable pieces are not acceptable. *No individual movements or partial works are permitted in this category.\n- One virtuosic etude by Chopin\n- A substantial work, or a collection of shorter works, of the applicant’s choice, which is:\n- › in a different style and by a composer not listed in the previous requirements, and\n- › no fewer than six minutes in length.\n## Piano audition dates (Fall 2027)\n- Friday, February 26, 2027: Artist Diploma, Graduate Diploma, Master of Music\n- Sunday, February 28, 2027: Bachelor of Music, Doctor of Musical Arts\n- Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Wednesday, March 3, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Friday, March 5, 2027: Bachelor of Music, Graduate Diploma, Master of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-piano-mm",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/master-music",
          "https://www.juilliard.edu/arm/music/college/piano/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "MM 与 Graduate Diploma 预审曲目相同，且与本科相同：\n- 录像须清楚拍到双手和双脚；全部背谱（部分 20、21 世纪作品经钢琴系同意可例外）；不得用协奏曲\n- 一首肖邦练习曲\n- 以下任选一首完整奏鸣曲（各乐章分开录成单独视频）：\n- › 贝多芬任一完整奏鸣曲（Op. 14、49、79 除外）\n- › 海顿奏鸣曲 Hob. 20、23、32、46、49、50、52 之一\n- › 莫扎特奏鸣曲 K. 281、284、310、332、333、457、533、576 之一\n- › 舒伯特奏鸣曲 D. 568、664、784、845、850、894、958、959、960 之一，或《流浪者幻想曲》D. 760\n- 一首肖邦、舒曼、勃拉姆斯、李斯特或门德尔松的大型作品（练习曲、夜曲、短小舞曲、圆舞曲等不可；不接受单个乐章或不完整作品）",
            "en": "- Applicants' hands and feet must be clearly visible.\n- All pieces must be performed from memory. Exceptions may be permitted only in the case of some 20th and 21st-century pieces. Permission must be granted by the Juilliard piano faculty upon request.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- One Etude by Chopin\n- One of the following (movements must be divided into separate videos):\n- › An entire sonata by Beethoven (excluding Opp. 14, 49, and 79), or\n- › One of the following Haydn sonatas: Hob. 20, 23, 32, 46, 49, 50, 52, or\n- › One of the following Mozart sonatas: K. 281, 284, 310, 332, 333, 457, 533, or 576, or\n- › One of the following Schubert sonatas: D. 568, 664, 784, 845, 850, 894, 958, 959, 960, or the Wanderer Fantasie, D. 760\n- A substantial composition by Chopin, Schumann, Brahms, Liszt, or Mendelssohn (Etudes, nocturnes, short dances, waltzes, or comparable pieces are not acceptable.) *No individual movements or partial works will be permitted in this category.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园）",
            "ten": "In-person audition (New York campus)",
            "zh": "## 考试安排\n- 只在纽约校园考，不接受录像；MM / GD 钢琴考试日：2027 年 2 月 26 日、3 月 1、2、3、4、5 日\n- 全部曲目总时长**至少 60 分钟**（更短须钢琴系批准）\n## 曲目（与本科相同，时长要求更高）\n- 全部背谱；不得用协奏曲\n- 巴赫：任一大型作品，前奏曲与赋格可以；不接受改编曲\n- 一首完整奏鸣曲（范围同预审：贝多芬 / 海顿 / 莫扎特 / 舒伯特指定曲目）\n- 一首肖邦、舒曼、勃拉姆斯、李斯特或门德尔松的大型作品（练习曲、夜曲、短小舞曲、圆舞曲等不可；须完整）\n- 一首肖邦炫技练习曲\n- 一首自选大型作品或一组短曲：风格不同、作曲家不在上述名单内，且不少于 6 分钟",
            "en": "- The entire audition program should reach a minimum of 60 minutes. Shorter programs are subject to approval by the piano faculty.\n## Audition Repertoire\n- All pieces must be performed from memory. Exceptions may be permitted by the piano faculty upon request, but only in the case of some 20th- and 21st-century pieces.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- Bach: Any major work. A prelude and fugue is acceptable. Transcriptions are not permitted.\n- One of the following:\n- › An entire sonata by Beethoven (excluding Opp. 14, 49, and 79), or\n- › One of the following Haydn sonatas: Hob. 20, 23, 32, 46, 49, 50, 52, or\n- › One of the following Mozart sonatas: K. 281, 284, 310, 332, 333, 457, 533, or 576, or\n- › One of the following Schubert sonatas: D. 568, 664, 784, 845, 850, 894, 958, 959, 960, or the Wanderer Fantasie, D. 760\n- A substantial composition by Chopin, Schumann, Brahms, Liszt, or Mendelssohn. Etudes, nocturnes, short dances, waltzes, or comparable pieces are not acceptable. *No individual movements or partial works are permitted in this category.\n- One virtuosic etude by Chopin\n- A substantial work, or a collection of shorter works, of the applicant’s choice, which is:\n- › in a different style and by a composer not listed in the previous requirements, and\n- › no fewer than six minutes.\n## Piano audition dates (Fall 2027)\n- Friday, February 26, 2027: Artist Diploma, Graduate Diploma, Master of Music\n- Sunday, February 28, 2027: Bachelor of Music, Doctor of Musical Arts\n- Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Wednesday, March 3, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Friday, March 5, 2027: Bachelor of Music, Graduate Diploma, Master of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-piano-ad",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/piano/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/piano/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening video (AD December 1; DMA December 2)",
            "zh": "Artist Diploma 与 DMA 预审曲目相同：\n- 录像须拍到双手和双脚；全部背谱；不得用协奏曲\n- 任选一首完整奏鸣曲（各乐章分开录）：\n- › 贝多芬 Op. 2 No. 2 或 No. 3、Op. 7、Op. 10 No. 3、Op. 22、Op. 28，或 Op. 28 之后任一首（Op. 49、79 除外）\n- › 或舒伯特 Op. 42、Op. 78、Op. 53、Op. 143、三首遗作奏鸣曲之一、《流浪者幻想曲》\n- 两首不同作曲家的大型作品：A 组一首、B 组一首\n- › A 组：肖邦、舒曼、勃拉姆斯、李斯特、门德尔松\n- › B 组：19 世纪末或 20 世纪初的作品，包括但不限于柴可夫斯基、穆索尔斯基、斯克里亚宾、拉赫玛尼诺夫、布索尼、福雷、德彪西、拉威尔、格里格（不可用 A 组作曲家）",
            "en": "- Applicants' hands and feet must be clearly visible.\n- All pieces must be performed from memory. Exceptions may be permitted only in the case of some 20th and 21st-century pieces. Permission must be granted by the Juilliard piano faculty upon request.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- Choose one of the following (movements must be divided into separate videos):\n- › Beethoven sonatas Op. 2, Nos. 2 or 3; Op. 7; Op. 10, No. 3; Op. 22; Op. 28; any sonata later than Op. 28, excluding Op. 49 and 79\n- › OR Schubert sonatas: Op. 42, Op. 78, Op. 53, Op. 143, any of the three posthumous sonatas, Wanderer Fantasie\n- Two substantial works by different composers: one from Group A, the other from Group B.\n- › Group A: Chopin, Schumann, Brahms, Liszt, Mendelssohn\n- › Group B: A work written in the late 19th or early 20th century. This includes, but is not limited to, the following composers: Tchaikovsky, Mussorgsky, Scriabin, Rachmaninoff, Busoni, Fauré, Debussy, Ravel, and Grieg. (Composers from Group A are not permitted for this requirement.)",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试面谈（纽约校园）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "## 考试安排\n- AD 考试日：2027 年 2 月 26 日；DMA：2027 年 2 月 28 日\n- 全部曲目总时长**至少 60 分钟**；全部背谱，不得用协奏曲\n## 曲目\n- 巴赫任一大型作品（前奏曲与赋格可以，不接受改编曲）\n- 一首完整奏鸣曲：贝多芬或舒伯特，范围同预审\n- 两首不同作曲家的大型作品：A 组一首、B 组一首（分组同预审）\n- 一首印象派之后作曲家的 20 或 21 世纪大型作品\n## 复试\n- **AD**：部分考生会被叫回，与 Artist Diploma 委员会面谈（日期待定），须出席才能被考虑录取\n- **DMA**：可能受邀与博士委员会面谈（在首轮考试的第二天）；DMA 考生还须参加乐理与音乐史笔试（含和声配写与对位）\n- 收到面试邀请后，AD 与 DMA 须提交 Dossier（演出资料包）；DMA 另交一篇英文评分论文",
            "en": "- All pieces must be performed from memory. Exceptions may be permitted by the piano faculty upon request, but only in the case of some 20th- and 21st-century pieces.\n- Concerti may not be used to fulfill any prescreening or audition repertoire requirements.\n- The entire audition program should reach a minimum of 60 minutes. Shorter programs may be subject to approval by the piano faculty.\n## Audition Repertoire\n- Any major work by Bach. Preludes and Fugue are permitted. Transcriptions are not permitted.\n- Choose:\n- › One of the following Beethoven sonatas Op. 2, Nos. 2 or 3; Op. 7; Op. 10, No. 3; Op. 22; Op. 28; any sonata later than Op. 28, excluding Op. 49 and 79.\n- › OR One of the following Schubert sonatas: Op. 42, Op. 78, Op. 53, Op. 143, any of the three posthumous sonatas, Wanderer Fantasie.\n- Two substantial works by different composers: one from Group A, the other from Group B.\n- › Group A: Chopin, Schumann, Brahms, Liszt, Mendelssohn.\n- › Group B: A work written in the late 19th or early 20th century. This includes, but is not limited to, the following composers: Tchaikovsky, Mussorgsky, Scriabin, Rachmaninoff, Busoni, Fauré, Debussy, Ravel, and Grieg. (Composers from Group A are not permitted for this requirement.)\n- A substantial 20th- or 21st-century work by a composer post-dating Impressionism.\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n\n## Piano audition dates (Fall 2027)\n- Friday, February 26, 2027: Artist Diploma, Graduate Diploma, Master of Music\n- Sunday, February 28, 2027: Bachelor of Music, Doctor of Musical Arts\n- Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Wednesday, March 3, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music, Graduate Diploma, Master of Music\n- Friday, March 5, 2027: Bachelor of Music, Graduate Diploma, Master of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-violin",
        "level": "UG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Violin",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/violin/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首 19、20 或 21 世纪协奏曲的一个慢乐章和一个快乐章\n- 巴赫无伴奏奏鸣曲或组曲（Partita）中的一个乐章\n- 一首帕格尼尼随想曲\n- 注意：申请时提交的现场考试曲目是否完整、用心，会影响是否获邀现场考试",
            "en": "- Please note: the completeness and thoughtfulness of live audition repertoire submitted with the application is a factor in the decision whether to invite a candidate for an audition.\n- A slow and a fast movement from a 19th-, 20th-, 21st-century concerto\n- One movement from an unaccompanied Bach sonata or partita\n- One Paganini caprice",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 3 月 1–5 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 第 1、3 项中须有一首 1960 年以后的作品（鼓励选历史上被忽视群体作曲家的作品）；1960 年后作品鼓励但不强制背谱，其余全部背谱；尽量减少钢琴间奏\n- 一首 19、20 或 21 世纪协奏曲的一个慢乐章和一个快乐章（共两个乐章）\n- 巴赫无伴奏奏鸣曲或组曲中两个对比乐章（不反复，除非加装饰；舞曲与其 Double 算一个乐章；d 小调第二组曲的恰空可满足此项）\n- 一首华丽的音乐会作品（若协奏曲写于 1960 年以前，此曲须为 1960 年以后）\n- 一首巴托克、恩斯特、米尔斯坦、帕格尼尼或维尼亚夫斯基的无伴奏炫技作品（或乐章）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- Of Numbers 1 and 3 below, one must be a work composed since 1960. The faculty encourages you to explore and perform a work by a historically underrepresented composer for this requirement.\n- Memorization of music since 1960 is encouraged but optional. All other compositions must be performed from memory.\n- Please minimize piano accompaniment interludes.\n- 1. A slow and a fast movement from a 19th-, 20th-, 21st-century concerto, for a total of two movements\n- 2. Two contrasting movements from an unaccompanied Bach sonata or partita. No repeats please, unless ornamented. A dance movement and its double constitute one movement. The Chaconne from Partita No. 2 in d minor will satisfy this requirement.\n- 3. One brilliant concert piece. If the concerto in No. 1 was composed before 1960, this work must be post-1960.\n- 4. One additional virtuosic work (or movement) for unaccompanied violin by Bartok, Ernst, Milstein, Paganini, or Wieniawski.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Violin audition dates (Fall 2027)\n- Monday, March 1, 2027\n- Tuesday, March 2, 2027\n- Wednesday, March 3, 2027\n- Thursday, March 4, 2027\n- Friday, March 5, 2027*\n*Due to the Doctor of Musical Arts callback process, DMA applicants are not permitted to audition on Friday, March 5, 2027.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-violin-mm",
        "level": "PG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Violin",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/violin/master-music",
          "https://www.juilliard.edu/arm/music/college/violin/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首 19、20 或 21 世纪协奏曲的一个慢乐章和一个快乐章\n- 巴赫无伴奏奏鸣曲或组曲（Partita）中的一个乐章\n- 一首帕格尼尼随想曲\n- 注意：申请时提交的现场考试曲目是否完整、用心，会影响是否获邀现场考试",
            "en": "- Please note: the completeness and thoughtfulness of live audition repertoire submitted with the application is a factor in the decision whether to invite a candidate for an audition.\n- A slow and a fast movement from a 19th-, 20th-, 21st-century concerto\n- One movement from an unaccompanied Bach sonata or partita\n- One Paganini caprice",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 3 月 1–5 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- MM 与 GD 曲目相同；第 1、3、4 项中须有一首 1960 年以后的作品；除二重奏奏鸣曲外全部背谱（1960 年后作品鼓励背谱）\n- 一首完整的 19、20 或 21 世纪协奏曲\n- 巴赫无伴奏奏鸣曲或组曲中两个对比乐章（恰空可满足此项）\n- 一首古典时期小提琴与钢琴奏鸣曲（若第 1 项选贝多芬协奏曲，则改奏浪漫派或 20、21 世纪奏鸣曲；若为 1960 年后作品，可同时满足 1960 年后作品要求）\n- 至少一首华丽的音乐会作品\n- 一首巴托克、恩斯特、米尔斯坦、帕格尼尼或维尼亚夫斯基的无伴奏炫技作品（或乐章）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- Of Numbers 1, 3 and 4, one work must be a selection composed since 1960. The faculty encourages you to explore and perform a work by a historically underrepresented composer for this requirement. See note about Number 3.\n- Memorization of music since 1960 is encouraged but optional. All other compositions must be performed from memory except for duo sonatas.\n- Please minimize piano accompaniment interludes.\n- 1. A complete concerto from the 19th-, 20th-, 21st-century.\n- 2. Two contrasting movements from an unaccompanied Bach sonata or partita. No repeats please, unless ornamented. A dance section and its double constitute one movement. The Chaconne from Partita No. 2 in d minor will satisfy this requirement.\n- 3. A Classical-era sonata for violin and piano. Note: If the Beethoven Concerto is chosen for No. 1, a Romantic or 20th- or 21st-century sonata should be played. In this case, if the chosen piece has been composed since 1960, this will fulfill the requirement to present a selection composed since 1960.\n- 4. At least one brilliant concert piece.\n- 5. One additional virtuosic work (or movement) for unaccompanied violin by Bartok, Ernst, Milstein, Paganini or Wieniawski.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Violin audition dates (Fall 2027)\n- Monday, March 1, 2027\n- Tuesday, March 2, 2027\n- Wednesday, March 3, 2027\n- Thursday, March 4, 2027\n- Friday, March 5, 2027*\n*Due to the Doctor of Musical Arts callback process, DMA applicants are not permitted to audition on Friday, March 5, 2027.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-violin-ad",
        "level": "PG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Violin",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/violin/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/violin/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening video (AD December 1; DMA December 2)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首 19、20 或 21 世纪协奏曲的一个慢乐章和一个快乐章\n- 巴赫无伴奏奏鸣曲或组曲（Partita）中的一个乐章\n- 一首帕格尼尼随想曲\n- 注意：申请时提交的现场考试曲目是否完整、用心，会影响是否获邀现场考试",
            "en": "- Please note: the completeness and thoughtfulness of live audition repertoire submitted with the application is a factor in the decision whether to invite a candidate for an audition.\n- A slow and a fast movement from a 19th-, 20th-, 21st-century concerto\n- One movement from an unaccompanied Bach sonata or partita\n- One Paganini caprice",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试（纽约校园）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "- AD 与 DMA 曲目相同；第 1、3、4 项中须有一首 1960 年以后的当代作品；除二重奏奏鸣曲外全部背谱\n- 一首完整的 19、20 或 21 世纪协奏曲\n- 一首完整的巴赫无伴奏奏鸣曲或组曲（不反复，除非加装饰）\n- 一首小提琴与钢琴奏鸣曲（若第 1 项选贝多芬协奏曲，改奏浪漫派或 20、21 世纪奏鸣曲）\n- 两首对比的华丽音乐会作品\n- 两首巴托克、恩斯特、米尔斯坦、帕格尼尼或维尼亚夫斯基的无伴奏炫技作品（或不同作品的乐章）\n- 一首完整的莫扎特协奏曲，强烈建议用自己写的华彩\n- DMA 考生不能排在 2027 年 3 月 5 日考试\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）\n## 复试\n- **AD**：部分考生会被叫回与 Artist Diploma 委员会面谈（日期待定），须出席\n- **DMA**：可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "- Of Numbers 1, 3, and 4, one must be a contemporary selection composed since 1960. The faculty encourages you to explore and perform a work by a historically underrepresented composer for this requirement. See note about Number 3.\n- Memorization of music since 1960 is encouraged but optional. All other compositions must be performed from memory except duo sonatas.\n- Please minimize piano accompaniment interludes.\n- 1. A complete concerto from the 19th-, 20th-, 21st-century\n- 2. A complete Bach sonata or partita. No repeats please, unless ornamented.\n- 3. A sonata for violin and piano. Note: If the Beethoven Concerto is chosen for No. 1, a Romantic or 20th- or 21st-century sonata should be played. In this case, if the chosen piece has been composed since 1960, this will fulfill the requirement to present a selection composed since 1960.\n- 4. Two contrasting brilliant concert pieces\n- 5. Two additional virtuosic works (or movements from different works) for unaccompanied violin by Bartok, Ernst, Milstein, Paganini or Wieniawski.\n- 6. A complete concerto by Mozart. The candidate is strongly encouraged to offer their own cadenzas.\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Violin audition dates (Fall 2027)\n- Monday, March 1, 2027\n- Tuesday, March 2, 2027\n- Wednesday, March 3, 2027\n- Thursday, March 4, 2027\n- Friday, March 5, 2027*\n*Due to the Doctor of Musical Arts callback process, DMA applicants are not permitted to audition on Friday, March 5, 2027.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-viola",
        "level": "UG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Viola",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/viola/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 必录第 1 项，再从第 2、3 项中任选一项\n- 1. 巴赫任一无伴奏组曲（原为大提琴）或奏鸣曲 / 组曲（原为小提琴）中两个对比乐章\n- 2. 一个奏鸣曲乐章或短曲（无伴奏或钢琴伴奏）\n- 3. 协奏曲中有代表性的较大段落，例如：泰勒曼一对慢-快乐章；斯塔米茨 D 大调、霍夫迈斯特 D 大调、罗拉降 E 大调或万哈尔 C 大调第一乐章（含华彩）；沃尔顿第一或第二乐章；巴托克第一乐章或第二、三乐章；欣德米特《天鹅转子》任一乐章；任一 20、21 世纪协奏曲中分量足的快乐章",
            "en": "- Prepare No. 1 and select either No. 2 OR No. 3 from the repertoire listed below.\n- 1. Two contrasting movements from any Bach solo suite (originally for cello) or sonata or partita (originally for violin)\n- 2. A sonata movement or short work, solo or with piano\n- 3. A representative substantial portion of a concerto. Examples include (but are not limited to):\n- › A slow-fast pair of movements of the Telemann\n- › First movement with cadenza of the Stamitz D Major, Hoffmeister D Major, Rolla E-flat Major or Vanhal C Major\n- › First or second movement of Walton\n- › First or second and third movements of Bartok\n- › Any movement of Hindemith Der Schwanendreher\n- › A substantial fast movement of any 20th or 21st-century concerto",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 3 月 1–3 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 强烈建议除二重奏奏鸣曲外全部背谱；第 2、3 项中须有一首 20 或 21 世纪作品\n- 1. 巴赫无伴奏组曲（原为大提琴）或奏鸣曲 / 组曲（原为小提琴）中两个对比乐章\n- 2. 一个奏鸣曲乐章或短曲（无伴奏或钢琴伴奏）\n- 3. 协奏曲中有代表性的较大段落（示例同预审）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- Memorization is strongly encouraged for all works except duo sonatas.\n- Of Numbers 2 and 3, one must be a 20th or 21st-century composition.\n- 1. Two contrasting movements from any Bach solo suite (originally for cello) or sonata or partita (originally for violin)\n- 2. A sonata movement or short work, solo or with piano\n- 3. A representative substantial portion of a concerto. Examples include (but are not limited to):\n- › A slow-fast pair of movements of the Telemann\n- › First movement with cadenza of the Stamitz D Major, Hoffmeister D Major, Rolla E-flat Major or Vanhal C Major\n- › First or second movement of Walton\n- › First or second and third movements of Bartok\n- › Any movement of Hindemith Der Schwanendreher\n- › A substantial fast movement of any 20th or 21st-century concerto\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Viola audition dates (Fall 2027)\nMonday, March 1, 2027; Tuesday, March 2, 2027; Wednesday, March 3, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-viola-mm",
        "level": "PG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Viola",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/viola/master-music",
          "https://www.juilliard.edu/arm/music/college/viola/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- MM 与 GD 曲目相同\n- 巴赫组曲、奏鸣曲或组曲（Partita）中的两个乐章\n- 以下任选一项：\n- › 一首中提琴奏鸣曲或同类作品的第一乐章（无伴奏或钢琴伴奏）；**不可用**勃拉姆斯两首奏鸣曲和丽贝卡·克拉克奏鸣曲\n- › 或一首协奏曲的第一乐章，如巴托克、欣德米特《室内乐第 5 号》《协奏音乐》《天鹅转子》或沃尔顿等",
            "en": "- Two movements from a Bach suite, sonata, or partita.\n- One of the following:\n- › The first movement of a sonata or equivalent work for viola, solo or with piano. In the interest of encouraging exploration of a wider range of repertoire, the following works are EXCLUDED from this requirement: the two Brahms Sonatas and the Rebecca Clarke Sonata.\n- › OR The first movement of a concerto such as the Bartok, Hindemith Kammermusik no. 5, Konzertmusik, or Der Schwanendreher or the Walton, etc.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 3 月 1–3 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 强烈建议除二重奏奏鸣曲外全部背谱；第 2、3 项中须有一首 20 或 21 世纪作品\n- 1. 一首完整的巴赫无伴奏组曲、奏鸣曲或组曲（Partita）\n- 2. 一首完整的中提琴奏鸣曲或同类作品（勃拉姆斯两首与丽贝卡·克拉克奏鸣曲除外）\n- 3. 一首完整的协奏曲，如巴托克、欣德米特《室内乐第 5 号》《协奏音乐》《天鹅转子》或沃尔顿等\n- 4. 一首 1945 年以后的中提琴短曲（无伴奏或钢琴伴奏，约 10 分钟以内），如巴比特、卡特、佩尔西凯蒂、潘德列茨基、库塔格、利盖蒂、齐默尔曼等\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- Memorization is strongly encouraged for all works except duo sonatas.\n- Of Numbers 2 and 3, one must be a 20th or 21st-century composition.\n- 1. A complete solo Bach suite, sonata, or partita\n- 2. A complete sonata or equivalent work for viola, solo or with piano. In the interest of encouraging exploration of a wider range of repertoire, the following works are EXCLUDED from this requirement: the two Brahms Sonatas and the Rebecca Clarke Sonata.\n- 3. A complete concerto such as the Bartok, Hindemith Kammermusik no. 5, Konzertmusik, or Der Schwanendreher or the Walton, etc.\n- 4. A short work for viola, solo or with piano, up to about 10 minutes duration, composed after 1945 by composers such as Babbitt, Carter, Persichetti, Penderecki, Kurtag, Ligeti, Zimmermann, etc.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Viola audition dates (Fall 2027)\nMonday, March 1, 2027; Tuesday, March 2, 2027; Wednesday, March 3, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-viola-ad",
        "level": "PG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Viola",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/viola/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/viola/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening video (AD December 1; DMA December 2)",
            "zh": "- AD 与 DMA 曲目相同\n- 巴赫无伴奏组曲、奏鸣曲或组曲（Partita）中的两个乐章\n- 以下任选一项（强烈建议选原为中提琴写的作品）：\n- › 一首中提琴奏鸣曲或同类作品的第一乐章（勃拉姆斯两首与丽贝卡·克拉克奏鸣曲除外）；示例：W. F. 巴赫 c 小调奏鸣曲、博凯里尼 c 小调奏鸣曲（原版中提琴）、韦伯《行板与匈牙利回旋曲》、维厄当 Op. 36 或未完成奏鸣曲、雷格三首无伴奏组曲、欣德米特奏鸣曲、约克·鲍恩两首奏鸣曲、巴克斯奏鸣曲、利盖蒂无伴奏奏鸣曲、巴比特等\n- › 或一首协奏曲的第一乐章，**不可用**巴托克、沃尔顿、欣德米特《天鹅转子》、泰勒曼、斯塔米茨 D 大调、霍夫迈斯特 D 大调；示例：罗拉降 E 大调、万哈尔 C 大调、欣德米特《室内乐第 5 号》或《协奏音乐》、约克·鲍恩、派斯顿、潘德列茨基、哈比森协奏曲等",
            "en": "- Two movements from a solo Bach suite, sonata, or partita.\n- One of the following:\n- › The first movement of a sonata or equivalent work for viola, solo or with piano. In the interest of encouraging exploration of a wider range of repertoire, the following works are EXCLUDED from this requirement: the two Brahms Sonatas and the Rebecca Clarke Sonata. We strongly encourage candidates to choose works originally written for viola. Examples include (but are not limited to): W. F. Bach C minor Sonata, L. Boccherini C minor Sonata (original viola sonata, not cello), Weber Andante and Rondo Ongarese, Vieuxtemps Sonata Op. 36 or Unfinished Sonata, Reger 3 Suites (unaccompanied), Hindemith any of three sonatas with piano or four unaccompanied sonatas, York Bowen two sonatas, A. Bax Sonata, Ligeti Unaccompanied Sonata, Babbitt Piece for Viola and Piano, etc.\n- › OR The first movement of a concerto EXCLUDING Bartok, Walton, Hindemith “Der Schwanendreher”, Telemann, Stamitz D major, Hoffmeister D major; again, encouraging exploration of wider repertoire. We strongly encourage candidates to choose works originally written for viola. Examples include (but are not limited to): A. Rolla Concerto in E-flat Major, Vanhall C Major, Hindemith Kammermusik No. 5 or Konzertmusik, Y. Bowen Concerto, W. Piston Concerto, K. Penderecki Concerto, J. Harbison Concerto, etc.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试（纽约校园）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "- 第 2、3 项中须有一首 20 或 21 世纪作品；强烈建议除二重奏奏鸣曲外全部背谱\n- 1. 一首完整的巴赫无伴奏组曲、奏鸣曲或组曲（Partita）\n- 2. 一首完整的中提琴奏鸣曲或同类作品（勃拉姆斯两首与丽贝卡·克拉克除外；强烈建议选原为中提琴写的作品，示例同预审）\n- 3. 一首完整的协奏曲（不可用巴托克、沃尔顿、泰勒曼、斯塔米茨 D 大调、霍夫迈斯特 D 大调、欣德米特《天鹅转子》；示例同预审）\n- 4. 一首 1945 年以后的中提琴短曲（约 10 分钟以内）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）\n## 复试\n- **AD**：部分考生会被叫回与 Artist Diploma 委员会面谈（日期待定），须出席\n- **DMA**：可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "- Of Numbers 2 and 3, one must be a 20th or 21st-century composition.\n- Memorization is strongly encouraged for all works except duo sonatas.\n- 1. A complete solo Bach suite, sonata, or partita\n- 2. A complete sonata or equivalent work for viola, solo or with piano. In the interest of encouraging exploration of a wider range of repertoire, the following works are EXCLUDED from this requirement: the two Brahms Sonatas and the Rebecca Clarke Sonata.\n- › We strongly encourage candidates to choose works originally written for viola. Examples include (but are not limited to): W. F. Bach C minor Sonata, L. Boccherini C minor Sonata (original viola sonata, not cello), Weber Andante and Rondo Ongarese, Vieuxtemps Sonata Op. 36 or Unfinished Sonata, Reger 3 Suites (unaccompanied), Hindemith any of three sonatas with piano or four unaccompanied sonatas, York Bowen two sonatas, A. Bax Sonata, Ligeti Unaccompanied Sonata, Babbitt Piece for Viola and Piano, etc.\n- 3. A complete concerto EXCLUDING the Bartok, Walton, Telemann, Stamitz D major, Hoffmeister D major, and Hindemith “Der Schwanendreher”; again we encourage exploration of wider repertoire.\n- › We strongly encourage candidates to choose works originally written for viola. Examples include (but are not limited to): A. Rolla Concerto in E-flat Major, Vanhall C Major, Hindemith Kammermusik No. 5 or Konzertmusik, Y. Bowen Concerto, W. Piston Concerto, K. Penderecki Concerto, J. Harbison Concerto, etc.\n- 4. A short work for viola, solo or with piano, up to about 10 minutes duration, composed after 1945 by composers such as Babbitt, Carter, Persichetti, Penderecki, Kurtag, Ligeti, Zimmermann etc.\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Viola audition dates (Fall 2027)\nMonday, March 1, 2027; Tuesday, March 2, 2027; Wednesday, March 3, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-cello",
        "level": "UG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/cello/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 一首标准大提琴协奏曲的一个乐章，如德沃夏克、舒曼、海顿 D 或 C 大调、拉罗、肖斯塔科维奇、巴伯、赫伯特、普罗科菲耶夫《交响协奏曲》、埃尔加或圣-桑（选圣-桑奏第 2、3 乐章；埃尔加奏第 1、2 或第 3、4 乐章；肖斯塔科维奇第一奏第 1、2 乐章；海顿 C 大调奏第 1、2 乐章；《洛可可变奏曲》Fitzenhagen 版奏主题及第 1、2、3、7 变奏，原版奏主题及第 1–4 变奏；《所罗门》须完整）\n- 巴赫组曲中的前奏曲 + 同一组曲中另一个乐章",
            "en": "- One movement of a concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Please follow the detailed instructions below.\n- › if Saint-Saëns is chosen, please play the 2nd and 3rd movements;\n- › if Elgar is chosen, please play either the 1st and 2nd movements or the 3rd and 4th movements;\n- › if Shostakovich Concerto #1 is chosen, please play the 1st and 2nd movements;\n- › if Haydn C Major is chosen, please play the 1st and 2nd movements;\n- › if the Fitzenhagen version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, and 7;\n- › if the original version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, 4;\n- › if Schelomo is chosen, please play it in its entirety.\n- A Bach prelude and one other movement from any Bach suite (the prelude and movement should come from the same Suite).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 2 月 28 日或 3 月 1 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 一首标准协奏曲的一个乐章（指定乐章同预审）\n- 巴赫组曲中的前奏曲 + 同一组曲中另一个乐章\n- 一首炫技作品，如波佩尔《纺车》或《精灵舞》、帕格尼尼《无穷动》、福雷《蝴蝶》、博凯里尼奏鸣曲《女皇》、皮亚蒂随想曲或波佩尔练习曲、达维多夫《在泉边》、舒伯特《阿佩乔尼奏鸣曲》第一乐章、柴可夫斯基《随想小品》\n- 一首 1945 年以后的作品（卡特、塞欣斯、杜蒂耶、卢托斯瓦夫斯基、潘德列茨基、沙佩等），6–8 分钟，可以是完整短曲或大型作品的完整乐章\n- 一首抒情短曲，如圣-桑《天鹅》、福雷《梦后》、肖邦/波佩尔降 E 大调夜曲 Op. 9 No. 2、门德尔松《无词歌》、肖邦奏鸣曲慢乐章、舒曼《民间风格小品五首》第二首、舒曼《幻想小品》第一首，或自选\n- 一首古典或浪漫派奏鸣曲的第一乐章（选贝多芬 Op. 5 No. 1 或 No. 2 的，只奏回旋曲末乐章）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- One movement of a concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Please follow the detailed instructions below.\n- › if Saint-Saëns is chosen, please play the 2nd and 3rd movements;\n- › if Elgar is chosen, please play either the 1st and 2nd movements or the 3rd and 4th movements;\n- › if Shostakovich Concerto #1 is chosen, please play the 1st and 2nd movements;\n- › if Haydn C Major is chosen, please play the 1st and 2nd movements;\n- › if the Fitzenhagen version of Rococo Variations is chosen, please play the Theme and Variations 1,2,3, and 7;\n- › if the original version of Rococo Variations is chosen, please play the Theme and Variations 1,2,3, 4;\n- › if Schelomo is chosen, please play it in its entirety.\n- A Bach prelude and one other movement from any Bach suite; the prelude and movement should come from the same suite\n- One virtuoso piece such as those listed here: Popper Spinning Song or Elfentanz, Paganini Moto Perpetuo, Faure Papillons, Boccherini Sonata L’Imperatrice, Piatti Caprices or Popper Etudes, Davidoff At the Fountain, Schubert Arpeggione Sonata (1st movement), or Tchaikovsky Pezzo Capricioso\n- One work composed after 1945 such as works by Carter, Sessions, Dutilleux, Lutoslawski, Penderecki, Shapey, etc., which is 6-8 minutes in length. The work may be either a complete short piece or a complete movement from a larger work.\n- A short lyrical piece such as Saint-Saëns The Swan, Fauré Après un Rêve, Chopin/Popper Nocturne No. 2 in E flat major, Op. 9, No. 2, Mendelssohn Songs Without Words, Chopin Sonata slow movement, Schumann Five Pieces in Folk Style, 2nd movement, Schumann Fantasy Pieces, 1st movement, or the choice of the applicant\n- First movement of a Classical or Romantic sonata. If Beethoven Op. 5 #1 or #2 is chosen, please only play the Rondo (last movement).\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Cello audition dates (Fall 2027)\nSunday, February 28, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Tuesday, March 2, 2027: Artist Diploma, Doctor of Musical Arts",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-cello-mm",
        "level": "PG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/cello/master-music",
          "https://www.juilliard.edu/arm/music/college/cello/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "MM 与 GD 曲目相同，且与本科预审相同：\n- 一首标准大提琴协奏曲的一个乐章，如德沃夏克、舒曼、海顿 D 或 C 大调、拉罗、肖斯塔科维奇、巴伯、赫伯特、普罗科菲耶夫《交响协奏曲》、埃尔加或圣-桑（选圣-桑奏第 2、3 乐章；埃尔加奏第 1、2 或第 3、4 乐章；肖斯塔科维奇第一奏第 1、2 乐章；海顿 C 大调奏第 1、2 乐章；《洛可可变奏曲》Fitzenhagen 版奏主题及第 1、2、3、7 变奏，原版奏主题及第 1–4 变奏；《所罗门》须完整）\n- 巴赫组曲中的前奏曲 + 同一组曲中另一个乐章",
            "en": "- One movement of a concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Please follow the detailed instructions below.\n- › if Saint-Saëns is chosen, please play the 2nd and 3rd movements;\n- › if Elgar is chosen, please play either the 1st and 2nd movements or the 3rd and 4th movements;\n- › if Shostakovich Concerto #1 is chosen, please play the 1st and 2nd movements;\n- › if Haydn C Major is chosen, please play the 1st and 2nd movements;\n- › if the Fitzenhagen version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, and 7;\n- › if the original version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, 4;\n- › if Schelomo is chosen, please play it in its entirety.\n- A Bach prelude and one other movement from any Bach suite (the prelude and movement should come from the same Suite).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 2 月 28 日或 3 月 1 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 一首**完整**的标准大提琴协奏曲，须背谱\n- 巴赫组曲中的前奏曲 + 同一组曲中另一个乐章，须背谱\n- 一首炫技作品，如波佩尔《纺车》或《精灵舞》、帕格尼尼《无穷动》、福雷《蝴蝶》、博凯里尼奏鸣曲《女皇》、皮亚蒂随想曲或波佩尔练习曲、达维多夫《在泉边》、舒伯特《阿佩乔尼奏鸣曲》第一乐章、柴可夫斯基《随想小品》\n- 一首 1945 年以后的作品（卡特、塞欣斯、杜蒂耶、卢托斯瓦夫斯基、潘德列茨基、沙佩等），6–8 分钟，可以是完整短曲或大型作品的完整乐章\n- 一首抒情短曲，如圣-桑《天鹅》、福雷《梦后》、肖邦/波佩尔降 E 大调夜曲 Op. 9 No. 2、门德尔松《无词歌》、肖邦奏鸣曲慢乐章、舒曼《民间风格小品五首》第二首、舒曼《幻想小品》第一首，或自选\n- 一首古典或浪漫派奏鸣曲的第一乐章（选贝多芬 Op. 5 No. 1 或 No. 2 的，只奏回旋曲末乐章）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- A complete concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Must be performed from memory.\n- A Bach prelude and one other movement from any Bach suite; the prelude and movement should come from the same Suite. Must be performed from memory.\n- One virtuoso piece such as those listed here: Popper Spinning Song or Elfentanz, Paganini Moto Perpetuo, Faure Papillons, Boccherini Sonata L’Imperatrice, Piatti Caprices or Popper Etudes, Davidoff At the Fountain, Schubert Arpeggione Sonata 1st movement, or Tchaikovsky Pezzo Capricioso\n- One work composed after 1945 such as works by Carter, Sessions, Dutilleux, Lutoslawski, Penderecki, Shapey, etc., which is 6-8 minutes in length. The work may be either a complete short piece or a complete movement from a larger work.\n- A short lyrical piece such as Saint-Saëns The Swan, Fauré Après un Rêve, Chopin/Popper Nocturne No. 2 in E flat major, Op. 9, No. 2, Mendelssohn Songs Without Words, Chopin Sonata slow movement, Schumann Five Pieces in Folk Style, 2nd movement, Schumann Fantasy Pieces, 1st movement, or the choice of the applicant\n- First movement of a Classical or Romantic sonata. If Beethoven Op. 5 #1 or #2 is chosen, please only play the Rondo (last movement).\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Cello audition dates (Fall 2027)\nSunday, February 28, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Tuesday, March 2, 2027: Artist Diploma, Doctor of Musical Arts",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-cello-ad",
        "level": "PG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/cello/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/cello/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening video (AD December 1; DMA December 2)",
            "zh": "- AD 与 DMA 曲目相同\n- 一首标准大提琴协奏曲的一个乐章（作曲家与指定乐章同本科）\n- 一首**完整**的巴赫组曲，须背谱",
            "en": "- One movement of a concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Please follow the detailed instructions below.\n- › if Saint-Saëns is chosen, please play the 2nd and 3rd movements;\n- › if Elgar is chosen, please play either the 1st and 2nd movements or the 3rd and 4th movements;\n- › if Shostakovich Concerto #1 is chosen, please play the 1st and 2nd movements;\n- › if Haydn C Major is chosen, please play the 1st and 2nd movements;\n- › if the Fitzenhagen version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, and 7;\n- › if the original version of Rococo Variations is chosen, please play the Theme and Variations 1, 2, 3, 4;\n- › if Schelomo is chosen, please play it in its entirety.\n- A complete Bach suite. Must be performed from memory.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试（纽约校园，2027 年 3 月 2 日）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "- 一首完整的标准大提琴协奏曲，须背谱\n- 一首完整的巴赫组曲，须背谱\n- 一首炫技作品，如波佩尔《纺车》或《精灵舞》、帕格尼尼《无穷动》、福雷《蝴蝶》、博凯里尼奏鸣曲《女皇》、皮亚蒂随想曲或波佩尔练习曲、达维多夫《在泉边》、舒伯特《阿佩乔尼奏鸣曲》第一乐章、柴可夫斯基《随想小品》\n- 一首 1945 年以后的作品（卡特、塞欣斯、杜蒂耶、卢托斯瓦夫斯基、潘德列茨基、沙佩等），6–8 分钟，可以是完整短曲或大型作品的完整乐章\n- 一首抒情短曲，如圣-桑《天鹅》、福雷《梦后》、肖邦/波佩尔降 E 大调夜曲 Op. 9 No. 2、门德尔松《无词歌》、肖邦奏鸣曲慢乐章、舒曼《民间风格小品五首》第二首、舒曼《幻想小品》第一首，或自选\n- 一首**完整**的古典或浪漫派奏鸣曲（选贝多芬 Op. 5 No. 1 或 No. 2 的，只奏回旋曲末乐章）\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）\n## 复试\n- **AD**：部分考生会被叫回与 Artist Diploma 委员会面谈（日期待定），须出席\n- **DMA**：可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "- A complete concerto from the standard cello repertoire, such as Dvorak, Schumann, Haydn D or C, Lalo, Shostakovich, Barber, Herbert, Prokofiev Sinfonia Concertante, Elgar, or Saint-Saëns. Must be performed from memory.\n- A complete Bach suite. Must be performed from memory.\n- One virtuoso piece such as those listed here: Popper Spinning Song or Elfentanz, Paganini Moto Perpetuo, Faure Papillons, Boccherini Sonata L’Imperatrice, Piatti Caprices or Popper Etudes, Davidoff At the Fountain, Schubert Arpeggione Sonata 1st movement, or Tchaikovsky Pezzo Capricioso\n- One work composed after 1945 such as works by Carter, Sessions, Dutilleux, Lutoslawski, Penderecki, Shapey, etc., which is 6-8 minutes in length. The work may be either a complete short piece or a complete movement from a larger work.\n- A short lyrical piece such as Saint-Saëns The Swan, Fauré Après un Rêve, Chopin/Popper Nocturne No. 2 in E flat major, Op. 9, No. 2, Mendelssohn Songs Without Words, Chopin Sonata slow movement, Schumann Five Pieces in Folk Style, 2nd movement, Schumann Fantasy Pieces, 1st movement, or the choice of the applicant.\n- A complete Classical or Romantic sonata. If Beethoven Op. 5 #1 or #2 is chosen, please only play the Rondo (last movement).\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Cello audition dates (Fall 2027)\nSunday, February 28, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Monday, March 1, 2027: Bachelor of Music, Graduate Diploma, Master of Music; Tuesday, March 2, 2027: Artist Diploma, Doctor of Musical Arts",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/double-bass/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首巴洛克时期作品（可以是奏鸣曲的一个乐章或巴赫无伴奏作品）\n- 一首自选独奏作品\n- 两段风格和 / 或时期对比的乐队片段",
            "en": "- One work from the Baroque period (may be a movement from a sonata or solo Bach)\n- One solo work of your choice\n- Two excerpts of contrasting styles and/or periods",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 2 月 28 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- 一首巴洛克时期作品（可以是奏鸣曲的一个乐章或巴赫无伴奏作品）\n- 一首自选独奏作品\n- 两段自选的标准乐队片段，风格和 / 或时期对比\n- 考生须自带乐器，学校不提供乐器存放\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- One work from the Baroque period (may be a movement from a sonata or solo Bach)\n- One solo work of applicant's choice\n- Two standard orchestral excerpts of the applicant's choice of contrasting styles and/or periods\nApplicants are expected to bring their own instruments for the audition. We regret that there is no instrument storage available at The Juilliard School for auditioning applicants.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Double Bass audition dates (Fall 2027)\nSunday, February 28, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-doublebass-mm",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/double-bass/master-music",
          "https://www.juilliard.edu/arm/music/college/double-bass/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首巴洛克时期作品（可以是奏鸣曲的一个乐章或巴赫无伴奏作品）\n- 一首自选独奏作品\n- 两段风格和 / 或时期对比的乐队片段",
            "en": "- One work from the Baroque period (may be a movement from a sonata or solo Bach)\n- One solo work of your choice\n- Two excerpts of contrasting styles and/or periods",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 2 月 28 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "- MM 与 GD 曲目相同\n- 一个巴赫无伴奏乐章\n- 两首对比的独奏作品\n- 三段自选的标准乐队片段，风格和 / 或时期对比\n- 考生须自带乐器，学校不提供乐器存放\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）",
            "en": "- One movement of solo Bach\n- Two contrasting solo works\n- Three standard orchestral excerpts of the applicant's choice of contrasting styles and/or periods\nApplicants are expected to bring their own instruments for the audition. We regret that there is no instrument storage available at The Juilliard School for auditioning applicants.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Double Bass audition dates (Fall 2027)\nSunday, February 28, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-doublebass-ad",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/double-bass/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/double-bass/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening video (AD December 1; DMA December 2)",
            "zh": "- BM / MM / GD / AD / DMA 预审曲目相同\n- 一首巴洛克时期作品（可以是奏鸣曲的一个乐章或巴赫无伴奏作品）\n- 一首自选独奏作品\n- 两段风格和 / 或时期对比的乐队片段",
            "en": "- One work from the Baroque period (may be a movement from a sonata or solo Bach)\n- One solo work of your choice\n- Two excerpts of contrasting styles and/or periods",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试（纽约校园，2027 年 2 月 28 日）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "- AD 与 DMA 曲目相同\n- 一套独奏会曲目，须包含巴洛克、古典、浪漫和当代（1945 年以后）作品\n- 五段自选的标准乐队片段，体现不同风格和 / 或时期\n- 考生须自带乐器，学校不提供乐器存放\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系并寄谱；学校提供的伴奏考试免费（排练收费），也可自带伴奏（学校不付费，考试时间不因伴奏调整）\n## 复试\n- **AD**：部分考生会被叫回与 Artist Diploma 委员会面谈（日期待定），须出席\n- **DMA**：可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "- A recital program including Baroque, Classical, Romantic and Contemporary (after 1945)\n- Five standard orchestral excerpts of the applicant's choice demonstrating varied styles and/or periods\nApplicants are expected to bring their own instruments for the audition. We regret that there is no instrument storage available at The Juilliard School for auditioning applicants.\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Double Bass audition dates (Fall 2027)\nSunday, February 28, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/voice/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 录像质量会显著影响预审结果：避免声音失真、杂音，钢琴与人声比例要平衡\n- 曲目须在风格、速度和语言上形成对比\n- 一首 18 世纪或更早的意大利艺术歌曲或咏叹调\n- 一首英文艺术歌曲（不能是译配版）\n- 第三首任意语言（欢迎但不强制选歌剧或清唱剧咏叹调）\n- 母语不是英语的，另准备一首母语歌曲",
            "en": "- The quality of your prescreening recording may significantly affect the determination of the prescreening jury. Avoid distortion of the voice, excessive “buzz,” and lack of balance between the piano accompaniment and the voice.\n- Prescreening repertoire selections must show contrast in musical styles, tempos, and languages.\n- An Italian art song or aria from 18th century or before\n- An art song in English (not a translation)\n- A third selection in any language. Please note: An aria from an opera or oratorio is welcome, though not required.\n- If English is not your native speaking language, please prepare an additional song in your native language.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 当日复试（纽约校园，2027 年 3 月 4–5 日）",
            "ten": "In-person audition + same-day callback (New York campus)",
            "zh": "- 曲目同预审（意大利 18 世纪或更早作品、英文艺术歌曲、第三首任意语言、非英语母语者加一首母语歌曲），全部背谱\n- 评委可能让考生唱几组音阶检查音域\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系；学校提供的伴奏考试免费（排练收费），也可自带\n## 复试（同日）\n- 首轮结束后当天进行：集体热身（肢体，不开嗓）+ 个人指导课，由声乐系评委评估咬字、表演和形体\n- 无需另外准备，用考试曲目；不要穿考试礼服，穿便于活动的衣服\n- 复试一般下午开始，考试当天须留到晚上 10 点；未被叫复试即可视为不在录取考虑范围",
            "en": "- Faculty may ask applicants to sing several scales to check vocal range.\n- All compositions must be performed from memory.\n- An Italian art song or aria from 18th century or before\n- An art song in English (not a translation)\n- A third selection in any language. Please note: An aria from an opera or oratorio is welcome, though not required.\n- If English is not your native speaking language, please prepare an additional song in your native language.\n## Callbacks\n- Callbacks consist of a group warm-up (physical, not vocal) and an individual coaching session where diction, acting, and movement are evaluated by a panel of Vocal Arts faculty.\n- There is no specific preparation needed; callback material will be the repertoire prepared for the audition.\n- Do not wear audition clothing for the callback; please wear clothing in which you can work and move comfortably.\n- Callbacks will be held following the conclusion of the first-round auditions, on the same day.\n- Callbacks typically start in the afternoon; you should plan on being available until 10PM on your audition day.\nIf you are not called back, you may reasonably conclude that you are not under consideration for admission.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Voice audition dates (Fall 2027)\n- Sunday, February 28, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Monday, March 1, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music\n- Friday, March 5, 2027: Bachelor of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-voice-mm",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/voice/master-music",
          "https://www.juilliard.edu/arm/music/college/voice/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- MM 与 GD（声乐 GD 为 2 年制）曲目相同；曲目须在风格、速度和语言上形成对比\n- 一首 18 世纪或更早的艺术歌曲或咏叹调\n- 一首英文歌曲（不能是译配版）\n- 一首意大利语歌剧咏叹调\n- 一首任何时期、意大利语以外任何语言的歌剧咏叹调（不能用清唱剧咏叹调）\n- 一首德语艺术歌曲（Lied）\n- 二选一：一首法语艺术歌曲（mélodie），或一首 1970 年以后创作的任意语言歌曲 / 咏叹调",
            "en": "- The quality of your prescreening recording may significantly affect the determination of the prescreening jury. Avoid distortion of the voice, excessive “buzz,” and lack of balance between the piano accompaniment and the voice.\n- Prescreening repertoire selections must show contrast in musical styles, tempos, and languages.\n- An art song or aria from 18th century or before\n- A song in English (not a translation)\n- An opera aria in Italian\n- An opera aria from any period, in any language other than Italian. (An oratorio aria may not be used to fulfill this requirement.)\n- One German Lied\n- Please choose one:\n- › One French mélodie OR\n- › A song or aria in any language composed after 1970",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 当日复试（纽约校园，2027 年 2 月 28 日–3 月 2 日）",
            "ten": "In-person audition + same-day callback (New York campus)",
            "zh": "- 曲目与预审相同，全部背谱\n- 一首 18 世纪或更早的艺术歌曲或咏叹调\n- 一首英文歌曲（不能是译配版）\n- 一首意大利语歌剧咏叹调\n- 一首任何时期、意大利语以外任何语言的歌剧咏叹调（不能用清唱剧咏叹调）\n- 一首德语艺术歌曲（Lied）\n- 二选一：一首法语艺术歌曲（mélodie），或一首 1970 年以后创作的任意语言歌曲 / 咏叹调\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系；学校提供的伴奏考试免费（排练收费），也可自带\n## 复试（同日）\n- 首轮结束后当天进行：集体热身（肢体，不开嗓）+ 个人指导课，由声乐系评委评估咬字、表演和形体\n- 无需另外准备，用考试曲目；不要穿考试礼服，穿便于活动的衣服\n- 复试一般下午开始，考试当天须留到晚上 10 点；未被叫复试即可视为不在录取考虑范围",
            "en": "All compositions must be performed from memory.\n- An art song or aria from 18th century or before\n- A song in English (not a translation)\n- An opera aria in Italian\n- An opera aria from any period, in any language other than Italian. (An oratorio aria may not be used to fulfill this requirement.)\n- One German Lied\n- Please choose one:\n- › One French mélodie OR\n- › A song or aria in any language composed after 1970\n## Callbacks\n- Callbacks consist of a group warm-up (physical, not vocal) and an individual coaching session where diction, acting, and movement are evaluated by a panel of Vocal Arts faculty.\n- There is no specific preparation needed; callback material will be the repertoire prepared for the audition.\n- Do not wear audition clothing for the callback; please wear clothing in which you can work and move comfortably.\n- Callbacks will be held following the conclusion of the first-round auditions, on the same day.\n- Callbacks typically start in the afternoon; you should plan on being available until 10PM on your audition day.\nIf you are not called back, you may reasonably conclude that you are not under consideration for admission.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Voice audition dates (Fall 2027)\n- Sunday, February 28, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Monday, March 1, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music\n- Friday, March 5, 2027: Bachelor of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-voice-dma",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "DMA Voice",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/voice/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 2 日截止）",
            "ten": "Round 1 · Prescreening video (due December 2)",
            "zh": "- 曲目须在风格、速度和语言上形成对比\n- 一首 18 世纪或更早的意大利艺术歌曲或咏叹调\n- 一首英文歌曲（不能是译配版）\n- 第三首任意语言\n- 一首任何时期、任何语言的歌剧咏叹调（不能用清唱剧咏叹调）\n- 另一首自选咏叹调\n- 一首德语艺术歌曲（Lied）\n- 二选一：一首法语艺术歌曲（mélodie），或一首 1970 年以后创作的任意语言歌曲 / 咏叹调",
            "en": "- The quality of your prescreening recording may significantly affect the determination of the prescreening jury. Avoid distortion of the voice, excessive “buzz,” and lack of balance between the piano accompaniment and the voice.\n- Prescreening repertoire selections must show contrast in musical styles, tempos, and languages.\n- An Italian art song or aria from 18th century or before\n- A song in English (not a translation)\n- A third selection in any language\n- An opera aria from any period, in any language (An oratorio aria may not be used to fulfill this requirement.)\n- Another aria of the applicant’s choice\n- One German Lied\n- Please choose one:\n- › One French mélodie OR\n- › A song or aria in any language composed after 1970",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 博士复试（纽约校园，2027 年 2 月 28 日–3 月 2 日）",
            "ten": "In-person audition + DMA callback (New York campus)",
            "zh": "- 全部背谱\n- 入选考生须演唱一场完整的独奏会：包含两首咏叹调，并满足预审曲目的语言要求；曲目须涵盖多个时期、风格和语言\n- 有钢琴伴奏的作品现场必须带伴奏；考前约两周提供伴奏名单，须在考前至少一周联系；学校提供的伴奏考试免费（排练收费），也可自带\n## 复试\n- 可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "All compositions must be performed from memory.\nSelected candidates must present a full recital that includes two arias and also fulfills the language requirements of the pre-screening repertoire. The recital program should be expansive in the sense that a variety of musical periods, styles, and languages are represented.\n## Callbacks\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Accompanist Information\n- Works with piano accompaniment must be accompanied for the in-person audition\n- A list of accompanists will be provided approximately two weeks before auditions. You must contact an accompanist from the list as soon as you receive the information but no later than one week prior to your audition and provide them with a piano score of the repertoire for the audition\n- Accompanists will be provided free of charge for the audition; please note that accompanists charge fees for rehearsals\n- If you wish to bring your own accompanist, you may do so. However, Juilliard will not pay them, nor can your Juilliard audition be rescheduled around your accompanist's availability\n## Voice audition dates (Fall 2027)\n- Sunday, February 28, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Monday, March 1, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Tuesday, March 2, 2027: Doctor of Musical Arts, Graduate Diploma, Master of Music\n- Thursday, March 4, 2027: Bachelor of Music\n- Friday, March 5, 2027: Bachelor of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-opera-ad",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma in Opera Studies",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/opera-studies/artist-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（2026 年 11 月 2 日截止）",
            "ten": "Round 1 · Prescreening video (due November 2, 2026)",
            "zh": "- 截止比其他项目早：**2026 年 11 月 2 日**，预审结果 11 月中旬公布\n- 除曲目外，须提交曲目单，注明学过和演过的角色（含演出地点、日期和评论）；头像照片可选\n- 一首英文咏叹调（不能是译配版）\n- 一首意大利语咏叹调\n- 一首法语或德语咏叹调\n- 第四首自选语言的咏叹调",
            "en": "- In addition to the repertoire below, you must submit a repertoire list indicating roles studied and roles performed (with locations, dates, and reviews). A headshot is optional.\n- An aria in English (not a translation)\n- An aria in Italian\n- An aria in either French or German\n- A fourth aria in a language of the applicant’s choice\nPrescreening Notifications: Results announced by Mid-November",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试三天（纽约，2026 年 12 月 12–14 日）",
            "ten": "In-person auditions, 3 days (New York, December 12–14, 2026)",
            "zh": "## 曲目\n- 一首英文咏叹调（不能是译配版）、一首意大利语咏叹调、一首法语或德语咏叹调、第四首自选语言咏叹调\n- 一首 20 或 21 世纪咏叹调\n- 可选第 6 首：自选的非咏叹调作品\n- 一段背诵的戏剧独白，约 3–4 分钟，须选自戏剧作品（不能是诗歌、歌词或咏叹调歌词）；可能被要求按指导调整表演\n## 流程\n- 第 1 天：首轮演唱；第 2 天：第二轮演唱（被叫回者）；第 3 天（决赛轮）：初面、指导课、一节课和终面\n- 三天都必须到场，复试不能改期；第 3 天穿舒适且适合教学场合的衣服\n- 录取结果 **2026 年 12 月 22 日前**公布\n- 有钢琴伴奏的作品须带伴奏，学校提供伴奏名单（考试免费，排练收费）",
            "en": "- An aria in English (not a translation)\n- An aria in Italian\n- An aria in either French or German\n- A fourth aria in a language of the applicant’s choice\n- An aria from the 20th or 21st century\n- An optional 6th work of the applicant’s choice, which is not an aria\n- A memorized dramatic monologue, which is approximately 3-4 minutes in length. The monologue must be from a theatrical work, and may not be a poem, song lyrics, or text from an aria. Applicants may be asked to show their ability to take direction through the presentation of this monologue.\n## Audition Procedures\n- Applicants selected from the prescreening round shall be scheduled for a first-round singing audition (Day 1).\n- If you are called back for a second round of singing, it will take place on the following day (Day 2).\n- If you are called back for the final round (Day 3), you will take part in the following activities: a preliminary interview, a coaching session, a class, and a final interview.\nYou must be available for all days and portions of the callbacks, as they provide critical information for the creation of our Opera Studies ensemble. Callbacks cannot be rescheduled.\nOpera Studies: Saturday, December 12 - Monday, December 14, 2026. Artist Diploma in Opera Studies auditions are scheduled to take place in person in New York City on these dates. Applicants should plan to be available for all three days.\nYou will receive notification of your admission status (admit, wait list, or deny) through your application status page no later than December 22, if all required application materials have been received.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "预审页写“All vocal repertoire must be performed in the high keys unless otherwise stated”，现场考试页写“in the original keys”，两处不一致，已原样录入，建议向系里确认。",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-collab-mm",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma Collaborative Piano (Instrumental or Vocal focus)",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/collaborative-piano/master-music",
          "https://www.juilliard.edu/arm/music/college/collaborative-piano/graduate-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 + 材料（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening videos + materials (due December 1)",
            "zh": "- MM 与 GD 要求相同；项目分器乐方向和声乐方向两套课程\n- 须与合作者一起录制；录像可专为预审录制，也可用近 18 个月内录制的\n- 另交：英语成绩（如适用）、演出与教育简历（CV）、完整曲目单（器乐与声乐，另加规定考试曲目），**所有曲目须交 PDF 乐谱**\n- 声乐曲目除注明外按**高调（high keys）**演奏 ⚠️（现场考试页写按原调，两处不一致）\n- 共 4 段录像：\n- › 声乐类选 2 首：舒曼《月夜》、舒伯特《缪斯之子》（G 大调）、舒伯特《春天里》、巴伯《圣伊塔的幻象》（原调）、德彪西《绿》、贝尔格《夜莺》（选自《七首早期歌曲》）\n- › 器乐 A 组选 1 个乐章：莫扎特降 B 大调小提琴奏鸣曲 K. 454，或贝多芬 c 小调小提琴奏鸣曲 Op. 30 No. 2，或贝多芬大提琴奏鸣曲 Op. 102 No. 1\n- › 器乐 B 组选 1 个乐章：勃拉姆斯 G 大调小提琴奏鸣曲，或德彪西大提琴奏鸣曲",
            "en": "- Proof of English Language Proficiency, if applicable\n- A performance and education résumé or C.V.\n- A complete repertoire list (instrumental and vocal), in addition to the list of required audition repertoire. PDFs of ALL repertoire must be submitted\n- Prescreening repertoire must include partners. Video recordings may be made specifically for this prescreening round, or have been made within the past 18 months.\n- All vocal repertoire must be performed in the high keys unless otherwise stated\n- Video recordings of the following (a total of 4 songs/movements):\n- › Two selections from #1's Vocal Category AND\n- › One movement from the selections in #2A's Instrumental Category AND\n- › One movement from the selections in #2B's Instrumental Category\n- 1. Vocal: Schumann \"Mondnacht\"; Schubert \"Der Musensohn,\" in the key of G major; Schubert \"Im Frühling\"; Barber \"St. Ita’s Vision,\" in the original key; Debussy \"Green\"; Berg \"Die Nachtigall\" from Sieben frühe Lieder\n- 2A. Instrumental: Mozart Sonata for Piano and Violin in B-flat Major, KV. 454 OR Beethoven Sonata for Piano and Violin in C minor, Op. 30, No. 2 OR Beethoven Sonata for Piano and Cello, Op. 102, No. 1\n- 2B. Instrumental: Brahms G Major Violin Sonata OR Debussy Cello Sonata",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（纽约校园，2027 年 3 月 5 日）",
            "ten": "In-person audition (New York campus)",
            "zh": "## 曲目\n- 声乐：六首全部准备——舒曼《月夜》、舒伯特《缪斯之子》（G 大调）、舒伯特《春天里》、巴伯《圣伊塔的幻象》（原调）、德彪西《绿》、贝尔格《夜莺》\n- 器乐（三项）：莫扎特 K. 454 或贝多芬 Op. 30 No. 2（小提琴）或贝多芬 Op. 102 No. 1（大提琴）；勃拉姆斯 G 大调小提琴奏鸣曲或德彪西大提琴奏鸣曲；克莱斯勒《爱之喜》或《中国花鼓》\n## 规则\n- 考前约两周学校提供合作伙伴名单，**必须用学校安排的搭档，不能自带**；与搭档排练最早在考前一周\n- 曲目提交后，考前一个月以内不能更改；更改须系主任批准\n- 声乐曲目除注明外按原调演奏\n- 现场另考视奏（声乐和 / 或器乐，由评委指定），并有个人面谈",
            "en": "- A list of appropriate audition partners from The Juilliard School will be provided approximately two weeks before the audition period. Applicants must use the partners provided by The Juilliard School. It is not permitted to bring your own partners. You must contact your partners as soon as the list is made available.\n- Rehearsals with Juilliard partners may be scheduled for no earlier than one week prior to your audition date.\n- Once an applicant’s audition program has been submitted, it may not be changed unless notification is received earlier than one month before the audition. All changes must be approved by the Collaborative Piano department chair.\n- All vocal repertoire must be performed in the original keys unless otherwise stated.\n- Vocal: There are a total of six required songs, as follows: Schumann Mondnacht; Schubert Der Musensohn, in the key of G major; Schubert \"Im Frühling\"; Barber St. Ita’s Vision, in the original key; Debussy Green; Berg \"Die Nachtigall\" from \"Sieben frühe Lieder\"\n- Instrumental: There are three required choices as follows:\n- › Mozart Sonata for Piano and Violin in B-flat Major, KV. 454 OR Beethoven Sonata for Piano and Violin in C minor, Op. 30, No. 2 OR Beethoven Sonata for Piano and Cello, Op. 102, No. 1\n- › Brahms G major Violin Sonata OR Debussy Cello Sonata\n- › Kreisler Liebesfreud OR Tambourin Chinois for violin and piano\n- Sight-reading skills to be demonstrated by applicant in vocal and/or instrumental repertoire chosen by the faculty\n- A personal interview of the applicant will be conducted by the faculty in conjunction with the audition.\n## Collaborative Piano audition dates (Fall 2027)\nThursday, March 4, 2027: Artist Diploma, Doctor of Musical Arts; Friday, March 5, 2027: Graduate Diploma, Master of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-collab-ad",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma / DMA Collaborative Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/collaborative-piano/artist-diploma",
          "https://www.juilliard.edu/arm/music/college/collaborative-piano/doctor-musical-arts",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 + 材料（AD 12 月 1 日；DMA 12 月 2 日）",
            "ten": "Round 1 · Prescreening videos + materials (AD December 1; DMA December 2)",
            "zh": "- AD 与 DMA 曲目相同（第 5 类仅 DMA）\n- 另交：英语成绩（如适用）、演出与教育简历（CV）、完整曲目单；**所有曲目须交 PDF 乐谱**\n- 录像可专为预审录制，也可用近 18 个月内录制的；曲目须均衡，展示全面的技术与艺术能力；声乐曲目除注明外按原调\n- 第 1 类（选一）：贝多芬 c 小调小提琴奏鸣曲 Op. 30 No. 2；或莫扎特降 B 大调 K. 454；或舒伯特五首歌（须全部准备）：《春天里》《伽倪墨得斯》《不安的爱》《年轻的修女》《沉醉》\n- 第 2 类（选一）：勃拉姆斯 d 小调小提琴奏鸣曲；或肖邦《引子与华丽波兰舞曲》（International 版）；或 A 舒曼五首歌（《月夜》《情歌》《胡桃树》《春夜》（Op. 39）《雪花莲》）/ B 沃尔夫五首歌（《我有个爱人住在彭纳》《在我卷发的阴影里》《你们飘荡的》《用花覆盖我》《你愿看着你的爱人死去》），须全部准备\n- 第 3 类（选一）：福雷 A 大调小提琴奏鸣曲 Op. 13；或德彪西大提琴奏鸣曲；或德彪西《被遗忘的小咏叹调》（全套）；或普朗克《玩笑般的订婚》（全套）\n- 第 4 类（选一）：克莱斯勒三首（《爱之悲》《爱之喜》《中国花鼓》）；或巴伯《隐士之歌》（全套）；或拉威尔《茨冈》\n- 第 5 类：自选钢琴独奏曲（**仅 DMA**；现场须背谱）",
            "en": "- Proof of English Language Proficiency, if applicable.\n- A performance and education résumé or C.V.\n- A complete repertoire list (instrumental and vocal), in addition to the list of required audition repertoire.\n- Video recordings may be made specifically for this prescreening round, or have been made within the past 18 months\n- A balanced program is of the utmost importance and should show the applicant's full range of technical and artistic ability\n- PDFs of ALL repertoire must be submitted\n- All vocal repertoire must be performed in the original keys unless otherwise stated.\n- Category 1 – Choose one of the following: Beethoven Sonata in C minor, Op. 30, No. 2 OR Mozart Sonata in B-flat Major, KV. 454 OR Schubert (prepare complete list): Im Frühling; Ganymed; Rastlose Liebe; Die junge Nonne; Versunken\n- Category 2 – Choose one of the following: Brahms Violin Sonata in D minor OR Chopin Introduction and Polonaise Brillante (International Edition) OR Either A or B:\n- › A. Schumann (prepare all five songs): Mondnacht; Liebeslied; Der Nussbaum; Frühlingsnacht (from Liederkreis, Op.39); Schneeglöckchen\n- › B. Wolf (prepare all five songs): Ich hab’ in Penna; In dem Schatten meiner Locken; Die ihr schwebet; Bedeckt mich mit Blume; Und willst du deinem Liebsten sterben sehen\n- Category 3 – Choose one of the following: Fauré Violin Sonata in A Major, Op. 13 OR Debussy Cello Sonata OR Debussy Ariettes oubliées (full cycle) OR Poulenc Fiançailles pour rire (full cycle)\n- Category 4 – Choose one of the following: Kreisler (all three): Liebesleid, Liebesfreud, and Tambourin Chinois OR Barber Hermit Songs (full cycle) OR Ravel Tzigane\n- Category 5: Solo piano piece of the applicant's choosing (DMA ONLY)",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 复试（纽约校园，2027 年 3 月 4 日）",
            "ten": "In-person audition + callback (New York campus)",
            "zh": "## 曲目\n- 与预审相同的五类曲目（第 5 类钢琴独奏仅 DMA，须背谱）\n## 规则\n- 考前约两周学校提供合作伙伴名单，**必须用学校安排的搭档，不能自带**；与搭档排练最早在考前一周\n- 曲目提交后，考前一个月以内不能更改；更改须系主任批准\n- 声乐曲目除注明外按原调演奏\n- 现场另考视奏（声乐和 / 或器乐，由评委指定），并有个人面谈\n## 复试\n- **AD**：部分考生会被叫回与 Artist Diploma 委员会面谈（日期待定），须出席\n- **DMA**：可能受邀与博士委员会面谈（首轮考试第二天），并须参加乐理与音乐史笔试（含和声配写与对位）",
            "en": "- A list of appropriate audition partners from The Juilliard School will be provided approximately two weeks before the audition period. Applicants must use the partners provided by The Juilliard School. It is not permitted to bring your own partners. You must contact your partners as soon as the list is made available.\n- Rehearsals with Juilliard partners may be scheduled for no earlier than one week prior to your audition date.\n- Once an applicant’s audition program has been submitted, it may not be changed unless notification is received earlier than one month before the audition. All changes must be approved by the Collaborative Piano department chair.\n- All vocal repertoire must be performed in the original keys unless otherwise stated.\n- Choose one of the following: Beethoven: Sonata in C minor, Op. 30, No. 2 OR Mozart: Sonata in B-flat Major, KV. 454 OR Schubert (if you choose Schubert, you must prepare all 5 songs): Im Frühling; Ganymed; Rastlose Liebe; Die junge Nonne; Versunken\n- Choose one of the following: Brahms: Violin Sonata in D minor OR Chopin: Introduction and Polonaise Brillante (International Edition) OR Either A or B:\n- › A. Schumann (prepare all five songs): Mondnacht; Liebeslied; Der Nussbaum; Frühlingsnacht (from Liederkreis, Op.39); Schneeglöckchen\n- › B. Wolf (prepare all five songs): Ich hab’ in Penna; In dem Schatten meiner Locken; Die ihr schwebet; Bedeckt mich mit Blume; Und willst du deinem Liebsten sterben sehen\n- Choose one of the following: Fauré: Violin Sonata in A Major, Op. 13 OR Debussy: Cello Sonata OR Debussy: Ariettes oubliées (full cycle) OR Poulenc: Fiançailles pour rire (full cycle)\n- Choose one of the following: Kreisler (all three): Liebesleid, Liebesfreud, and Tambourin Chinois OR Barber: Hermit Songs (full cycle) OR Ravel: Tzigane\n- Solo piano piece of the applicant's choosing (DMA ONLY), memorized\n- Sight-reading skills to be demonstrated by the applicant in vocal and/or instrumental repertoire chosen by the faculty\n- A personal interview of the applicant will be conducted by the faculty in conjunction with the audition.\n## Callbacks\n- (AD) Following the in-person audition, some applicants may be called back for an interview with members of the Artist Diploma Committee on a date TBA. You must be available for the interview to be considered for admission.\n- (DMA) You may be invited to a required interview with members of the Doctoral Governance Committee, based on the recommendation of the audition panel. DMA interview callbacks will take place on the day following the first round of auditions.\n- (DMA) DMA applicants must also take a written exam in music theory and music history; the exam includes exercises in harmonization and counterpoint, as well as a music history component.\n## Collaborative Piano audition dates (Fall 2027)\nThursday, March 4, 2027: Artist Diploma, Doctor of Musical Arts; Friday, March 5, 2027: Graduate Diploma, Master of Music",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Jazz Voice（爵士声乐）只有 MM 和 AD，本科不设（jazz-voice/bachelor-music 页面不存在）。Jazz 各项目（含 MM、AD）的英语成绩截止为 12 月 15 日（与古典 BM / MM / GD 相同；古典 AD 为 12 月 1 日）。",
        "updated": "2026-10-17",
        "id": "juilliard-pg-aud-jazzvoice",
        "level": "PG",
        "majors": [
          "jazzvoice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Jazz Voice · MM / Artist Diploma",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/jazz-voice/master-music",
          "https://www.juilliard.edu/arm/music/college/jazz-voice/artist-diploma",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "all",
            "t": "项目说明",
            "ten": "About the program",
            "zh": "- Jazz Voice（爵士声乐）**只在研究生阶段开设 MM 和 Artist Diploma**\n- **Jazz Artist Diploma 隔年招生**，2026 年 9 月 1 日开放申请，对应 2027 年秋季入学\n- MM 每年约录取 6–8 名爵士器乐与爵士声乐学生\n- 申请截止 12 月 1 日；英语与学术要求按研究生通用标准（MM 雅思 6.5，AD 雅思 6）",
            "en": "Applications for the Artist Diploma in Jazz Studies are open every other year. Applications will open on September 1, 2026 for matriculation in Fall 2027.\nThe Music Division accepts a total of approximately 150 instrumentalists and vocalists, and approximately 6 to 8 jazz instrumentalists and vocalists, into the MM program every year.",
            "enType": "original"
          },
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 四类各选一首，共 4 首，只能从指定曲目中选（官网附参考录音）：\n- › 第一类 赞美诗与民歌：Wade in the Water / Amazing Grace / Crazy\n- › 第二类 早期爵士与摇摆时代美国歌本：I'm Coming Virginia / This Time the Dream's On Me / Sweet Georgia Brown\n- › 第三类 爵士标准曲：Dance to the Lady / Confirmation / Four in One\n- › 第四类 “西班牙色彩”（巴西 / 拉丁音乐）：Dos Gardenias（西语波莱罗）/ Waters of March（英语或葡语）/ Son de La Loma\n- 须用乐器伴奏或可听见的节拍器录制（节拍器打 1、3 拍或 2、4 拍的二分音符）；每首不超过 4 分钟\n- 爵士声乐：每首唱完整旋律（4 首中至少 2 首带歌词）、一段无词即兴（scat）、再唱旋律收尾；可换调，但须标明所选调，现场按同调演唱\n- 评估：音色、摇摆感、即兴构思，对旋律、和声、节奏型和曲式的掌握，以及与参考录音相符的风格与情感（含歌词）",
            "en": "- Applicants must submit one of the selections listed below under each of four categories for a total of four tunes. Reference recordings for these specific tunes are provided to aid in your preparation of them. Please do not submit any tune not listed below.\n- Applicants must record with either instrumental accompaniment or a sounding metronome. If using a metronome as accompaniment, the metronome should beat half notes on 1 and 3 or 2 and 4. If purposely rubato, the metronome can be stopped.\n- Jazz Voice applicants should perform the full melody (at least two of the four must be with lyrics), a single wordless chorus of improvisation and the melody out on their chosen selection from each category. Applicants may choose different keys from the ones listed, but must clearly label the keys chosen for each piece and are expected to perform in those keys if invited to the live audition.\n- Performances of the selections below should be no more than four minutes.\nFall 2027 Entrance Auditions\n- Category I: Hymns and Folksongs (Vernacular Music): \"Wade in the Water\" (Traditional American Spiritual); \"Amazing Grace\" by John Newton; \"Crazy\" by Willie Nelson\n- Category II: Early Jazz and Swing Era American Songbook: \"I'm Coming Virginia\" by Donald Heywood with lyrics by Will Marion Cook; \"This Time the Dream's On Me\" by Harold Arlen with lyrics by Johnny Mercer; \"Sweet Georgia Brown\" by Ben Bernie and Maceo Pinkard with lyrics by Kenneth Casey\n- Category III: Jazz Standards: \"Dance to the Lady\" by John Handy; \"Confirmation\" by Charlie Parker; \"Four in One\" by Thelonious Monk\n- Category IV: The \"Spanish\" Tinge (Brazilian Music): \"Dos Gardenias\" by Isolina Carrillo (in Spanish; a bolero); \"Waters of March\" by Antonio Carlos Jobim (in English or Portuguese); \"Son de La Loma\" by Miguel Matamoros (a son)\nWe are evaluating the quality of your sound, swing feel, improvisation ideas, and demonstrated knowledge of the music (including accurate melodies, harmonies, underlying rhythms, and form) and the appropriate emotional and stylistic aesthetics inherent in the source recordings, including lyrics where applicable.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 当日复试（纽约校园；声乐 2027 年 3 月 3 日，AD 3 月 5 日）",
            "ten": "In-person audition + same-day callback (New York campus)",
            "zh": "## 首轮\n- 分两部分：音乐能力测评（用于分班）+ 首轮考试；受邀考生须提交一个创意项目和爵士曲目单（注明作曲者和调），并提前准备学校寄来的大乐队片段\n- 与 Juilliard 爵士校友节奏组合作，背谱演唱预审曲目（不用书面编曲）\n- 演唱 W.C. Handy《St. Louis Blues》，并练声展示全音域\n- 演唱学校发来的练声曲片段（提前准备）\n- 演唱瓦卡伊《实用声乐教程》第 15 课（带两份谱）\n## 复试（同日，须留到晚上 10 点）\n- 与 Juilliard 爵士校友节奏组合作，背谱演唱 / 演奏 4 首预审曲目，不用书面编曲\n- 评委可能要求演奏其他指定曲目：本科生第二类，研究生第二、三类\n- 提交并简短讨论一个“创意项目”（诗歌、原创作品、摄影、绘画、菜谱等乐器演奏之外的创作）\n- 器乐考生可能要视奏并即兴一首新作品；声乐考生演唱 St. Louis Blues 并练声展示全音域",
            "en": "The audition is composed of two parts: a Musicianship Assessment (used for class placement) and the 1st Round Audition.\nApplicants invited to the live audition will be asked to submit a creative project and their repertoire list of jazz tunes with the composer and key noted. Applicants will receive big band excerpts from the School to prepare in advance.\n- Perform your prescreening selections from memory and without written arrangements along with a professional rhythm section of Juilliard Jazz alumni\n- Perform “St Louis Blues” by W.C. Handy, and to vocalize through their full range to demonstrate proficient vocal technique\n- Perform vocalise excerpts which you will receive when invited to the 1st Round and are expected to prepare in advance\n- Perform Lesson #15 from “Practical Vocal Method” by Nicola Vaccai\nPlease bring two copies of your etude to the audition.\n## Callbacks\nThe callback round occurs on the same date as your live, first-round audition. If called back, you should be prepared to stay at The Juilliard School until 10 p.m.\n- Perform your four prescreening selections from memory, and without written arrangements along with a professional rhythm section of Juilliard Jazz alumni.\n- Be prepared to perform any of the other selections, as requested by the panel, in: Category II for undergraduate applicants. Categories II & III for graduate applicants.\n- You will submit and be prepared to briefly discuss your motivation and process behind a creative project (i.e. a poem, original composition, photography, etc.)\n- Instrumentalists may be asked to sight read and improvise a new composition. Vocalists will be asked to perform a “St Louis Blues” by W.C. Handy, and to vocalize through their full range to demonstrate proficient vocal technique.\n## Jazz Studies audition dates (Fall 2027)\nMonday, March 1, 2027: Guitar & Saxophone; Tuesday, March 2, 2027: Trumpet & Trombone; Wednesday, March 3, 2027: Voice, Bass, & Drums; Thursday, March 4, 2027: Piano & Vibes; Friday, March 5, 2027: Artist Diploma",
            "enType": "original"
          }
        ]
      },
      {
        "school": "juilliard",
        "country": "US",
        "verified": "2026-10-17",
        "note": "各乐器（Bass、Drums、Guitar、Piano、Saxophone、Trombone、Trumpet、Vibraphone）预审曲目表相同，但演奏方式说明和现场练习曲因乐器而异，本条以 Jazz Piano 为例，其他乐器须按 juilliard.edu/arm/music/college/jazz-<乐器>/ 对应页面逐一核对。",
        "updated": "2026-10-17",
        "id": "juilliard-aud-jazzinst",
        "level": "ALL",
        "majors": [
          "jazzinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Jazz Studies 器乐 · BM / MM / Artist Diploma",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://www.juilliard.edu/arm/music/college/jazz-piano/bachelor-music",
          "https://www.juilliard.edu/arm/music/college/jazz-piano/master-music",
          "https://www.juilliard.edu/arm/music/college/jazz-guitar/bachelor-music",
          "https://www.juilliard.edu/admissions/audition-dates"
        ],
        "stages": [
          {
            "k": "all",
            "t": "项目说明",
            "ten": "About the program",
            "zh": "- Jazz Studies（爵士）器乐：贝斯、鼓、吉他、钢琴、萨克斯、长号、小号、颤音琴\n- 学位：BM、MM、Artist Diploma；**Jazz AD 隔年招生**，本轮（2027 秋季入学）开放\n- 每年约录取 BM 7–9 名爵士器乐学生，MM 6–8 名爵士器乐与声乐学生\n- 截止 12 月 1 日；英语与学术要求按本科 / 研究生通用标准",
            "en": "Applications for the Artist Diploma in Jazz Studies are open every other year. Applications will open on September 1, 2026 for matriculation in Fall 2027.\nThe Music Division accepts a total of approximately 150 classical instrumentalists and vocalists, and approximately 7 to 9 jazz instrumentalists, into the BM program every year.\nThe Music Division accepts a total of approximately 150 instrumentalists and vocalists, and approximately 6 to 8 jazz instrumentalists and vocalists, into the MM program every year.",
            "enType": "original"
          },
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 四类各选一首，共 4 首，只能从指定曲目中选（官网附参考录音）：\n- › 第一类 赞美诗与民歌：Wade in the Water / Amazing Grace / Crazy\n- › 第二类 早期爵士与摇摆时代美国歌本：I'm Coming Virginia / This Time the Dream's On Me / Sweet Georgia Brown\n- › 第三类 爵士标准曲：Dance to the Lady / Confirmation / Four in One\n- › 第四类 “西班牙色彩”（巴西 / 拉丁音乐）：Dos Gardenias（西语波莱罗）/ Waters of March（英语或葡语）/ Son de La Loma\n- 须用乐器伴奏或可听见的节拍器录制（节拍器打 1、3 拍或 2、4 拍的二分音符）；每首不超过 4 分钟\n- 以爵士钢琴为例：每首须演奏旋律、即兴并为另一位独奏者伴奏——至少一段旋律 chorus、半段伴奏、半段旋律性即兴\n- 其他乐器的演奏方式说明见各乐器页面",
            "en": "- Applicants must submit one of the selections listed below under each of four categories for a total of four tunes. Please do not submit any tune not listed below.\n- Applicants must record with either instrumental accompaniment or a sounding metronome.\n- (Jazz Piano) In each selection, Jazz Piano applicants should perform the melody, improvise, and accompany another soloist.\n- (Jazz Piano) Jazz Piano applicants should perform at least a melody chorus, a half chorus of accompanying, and a half chorus of melodic improvisation on their chosen selection from each category. All selections should be under four minutes in length.\nFall 2027 Entrance Auditions\n- Category I: Hymns and Folksongs (Vernacular Music): \"Wade in the Water\" (Traditional American Spiritual); \"Amazing Grace\" by John Newton; \"Crazy\" by Willie Nelson\n- Category II: Early Jazz and Swing Era American Songbook: \"I'm Coming Virginia\" by Donald Heywood with lyrics by Will Marion Cook; \"This Time the Dream's On Me\" by Harold Arlen with lyrics by Johnny Mercer; \"Sweet Georgia Brown\" by Ben Bernie and Maceo Pinkard with lyrics by Kenneth Casey\n- Category III: Jazz Standards: \"Dance to the Lady\" by John Handy; \"Confirmation\" by Charlie Parker; \"Four in One\" by Thelonious Monk\n- Category IV: The \"Spanish\" Tinge (Brazilian Music): \"Dos Gardenias\" by Isolina Carrillo (in Spanish; a bolero); \"Waters of March\" by Antonio Carlos Jobim (in English or Portuguese); \"Son de La Loma\" by Miguel Matamoros (a son)",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 当日复试（纽约校园，2027 年 3 月 1–5 日按乐器分日）",
            "ten": "In-person audition + same-day callback (New York campus)",
            "zh": "## 首轮（以爵士钢琴为例）\n- 音乐能力测评（分班用）+ 首轮考试；受邀考生须提交创意项目和爵士曲目单，并准备学校寄来的大乐队片段\n- 与 Juilliard 爵士校友节奏组合作，背谱演奏预审曲目（不用书面编曲）\n- 评委可能要求演奏其他指定曲目：本科生第二类，研究生第二、三类\n- 古典练习曲（展示技术，不考古典风格）：本科从巴赫《二部创意曲》第 1 首 C 大调 BWV 772、德特《In the Bottoms》第三首《Honey: Humoresque》、克拉拉·舒曼 g 小调前奏曲 Op. 16 No. 1 中选一首；研究生从后两首中选一首\n## 复试（同日，须留到晚上 10 点）\n- 与 Juilliard 爵士校友节奏组合作，背谱演唱 / 演奏 4 首预审曲目，不用书面编曲\n- 评委可能要求演奏其他指定曲目：本科生第二类，研究生第二、三类\n- 提交并简短讨论一个“创意项目”（诗歌、原创作品、摄影、绘画、菜谱等乐器演奏之外的创作）\n- 器乐考生可能要视奏并即兴一首新作品；声乐考生演唱 St. Louis Blues 并练声展示全音域",
            "en": "The audition is composed of two parts: a Musicianship Assessment (used for class placement) and the 1st Round Audition.\n- Perform your prescreening selections from memory and without written arrangements along with a professional rhythm section of Juilliard Jazz alumni\n- Be prepared to perform any of the other selections, as requested by the panel, in: Category II for undergraduate applicants. Categories II & III for graduate applicants.\n- (Jazz Piano) Choose one of the following: Undergraduate applicants (choose from these three options): Invention #1 in C Major, BWV 772 by J.S. Bach; In the Bottoms: III. Honey: Humoresque by R. Nathaniel Dett; Prelude in G minor Op.16 No.1 by Clara Schumann. Graduate applicants (choose from these two options): In the Bottoms: III. Honey: Humoresque by R. Nathaniel Dett; Prelude in G minor Op.16 No.1 by Clara Schumann\nPlease note: Etudes are required so that applicants can demonstrate their technical proficiency, not their knowledge of any particular style of classical music.\n## Callbacks\nThe callback round occurs on the same date as your live, first-round audition. If called back, you should be prepared to stay at The Juilliard School until 10 p.m.\n- Perform your four prescreening selections from memory, and without written arrangements along with a professional rhythm section of Juilliard Jazz alumni.\n- Be prepared to perform any of the other selections, as requested by the panel, in: Category II for undergraduate applicants. Categories II & III for graduate applicants.\n- You will submit and be prepared to briefly discuss your motivation and process behind a creative project (i.e. a poem, original composition, photography, etc.)\n- Instrumentalists may be asked to sight read and improvise a new composition. Vocalists will be asked to perform a “St Louis Blues” by W.C. Handy, and to vocalize through their full range to demonstrate proficient vocal technique.\n## Jazz Studies audition dates (Fall 2027)\nMonday, March 1, 2027: Guitar & Saxophone; Tuesday, March 2, 2027: Trumpet & Trombone; Wednesday, March 3, 2027: Voice, Bass, & Drums; Thursday, March 4, 2027: Piano & Vibes; Friday, March 5, 2027: Artist Diploma",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "Bachelor of Music · Undergraduate Diploma · Undergraduate Performance Certificate",
        "zh": "## 本科项目\n- **Bachelor of Music（BM）**：主修专业训练 + 乐理、音乐史 + 通识课程\n- **Undergraduate Diploma（本科文凭，3 年全日制）**：器乐、声乐或作曲；**考试标准高于 BM**\n- **Undergraduate Performance Certificate（1 年）**：以专业课为核心的定制课程；须有高中毕业文凭或同等学历，英语须达到本科最低分\n- **5 年制本硕项目**：哈佛学院或圣十字学院本科 + NEC 音乐硕士（MM），两校须分别申请并录取\n## 申请材料\n- 上传非正式高中成绩单（PDF，须为英文；读过多所高中须全部提交）；录取入学后提交正式成绩单\n- **国际学生**：最终成绩单须经 WES、ECE 或 The Evaluation Company（TEC）翻译认证\n- 两篇短文（每篇 150–300 词）；CMA 申请者另写一篇\n- 艺术简历；两封推荐信：主专业老师的艺术推荐 + 非音乐科目老师的学术推荐\n- 申请材料清单中未列 SAT / ACT 或 GPA 要求\n- 转学生：读大学不满 1 年的交高中和大学成绩单，满 1 年的只交大学成绩单",
        "en": "## Bachelor of Music\nThe undergraduate curriculum provides extensive training in students’ majors, comprehensive instruction in music theory and music history, and an introduction to liberal arts disciplines.\n## Undergraduate Diploma\nThis program consists of three years of full-time study in instrumental performance, vocal performance, or composition. Students register for studio, repertoire coaching, ensemble, chamber music, and coursework related to their major. Audition standards are higher than those for the Bachelor of Music program.\n## Undergraduate Performance Certificate\nThis program is designed at the undergraduate level, so requires a high school diploma or equivalent.\nIn addition, applicants must meet or exceed the undergraduate minimum for TOEFL or its equivalent.\n## 5-Year Bachelor/Master’s Programs\nDual-degree students earn both an undergraduate degree at a partner institution and a Master of Music degree at New England Conservatory over a five-year period.\nThese programs require separate applications and admission to both institutions.\n## Unofficial Transcripts\nUpload electronic PDF versions of your unofficial high school transcripts as part of the application; please do not have them emailed or mailed directly to NEC. Transcripts should show coursework completed, grades earned to date, and classes in which the applicant is currently enrolled.\nAll transcripts must be in English. Applicants who are accepted and matriculate at NEC will submit official copies of all final transcripts showing graduation dates and degrees received (or high school equivalency for homeschool students per the laws of their state of residence).\nNote for international applicants: Final transcripts must be translated and evaluated using World Education Services (WES), Educational Credential Evaluators (ECE), or The Evaluation Company (TEC).\n## Short Essays\nAll applicants will submit short essays (150-300 words each) on the following topics:\n- As you look toward your future, you’ve had to make some choices about how you’ll spend your time in the years ahead. What draws you to pursue music over other areas of study or career paths? Please share your motivations for a degree in music, as well as your aspirations for a musical life.\n- We find inspiration everywhere: through people, places, hobbies, art, and everyday experiences. What ignites creativity and motivation in your musical life? Please reflect on where you find inspiration and how those influences have shaped your music and musical identity.\n- Contemporary Musical Arts (CMA) applicants only: Please explain your reasons for choosing to pursue the CMA major, including a description of the influences on and motivations for your personal style.\n## Letters of Recommendation\n- Artistic recommendation from your primary music teacher (or another music teacher or conductor) addressing your musical progress and readiness to study music at a conservatory level\n- Academic recommendation from a non-music teacher addressing your academic abilities\n## Undergraduate Transfers\n- Transfers with less than 1 year of college should submit both high school and college transcripts to date.\n- Transfers who have successfully completed at least 1 year of full time college enrollment only need to submit their college transcripts to date.",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/undergraduate-applicants/",
          "https://necmusic.edu/admissions/degree-programs/undergraduate-programs/"
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-academic",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MM · Graduate Diploma · Graduate Performance Certificate · Artist Diploma · DMA",
        "zh": "## 各项目入学条件\n- **MM（音乐硕士）**：须已完成经认证院校的学士学位或公认同等学历\n- **Graduate Diploma（研究生文凭，2 年全日制）**：作曲、演奏或指挥；最低要求为学士学位、本科文凭或同等学历；**考试标准高于 MM、低于 Artist Diploma**\n- **Graduate Performance Certificate（1 年）**：以专业课为核心的定制课程；须有本科文凭或学士学位或同等学历\n- **Artist Diploma（Institute for Concert Artists）**：NEC 最高级别演奏文凭；**全额学费奖学金 + 每年 10,000 美元津贴**\n- **DMA（音乐艺术博士）**：面向在主专业达到最高水准、并在音乐学和乐理上有成就的“演奏家-学者”；须提交约 1,000–1,500 词的英文学术论文；现场考试晋级者须在**考试次日参加乐理、音乐史各 3 小时笔试**，须在波士顿停留两天\n## 申请材料\n- 所有本科及研究生阶段的非正式成绩单（英文）；国际学生最终成绩单须经 WES、ECE 或 TEC 翻译认证\n- 短文（每篇 150–300 词，题目按项目不同）；艺术简历\n- 推荐信：两封艺术推荐；**DMA 和 AD 须第三封**",
        "en": "## Master of Music\nAdmission to the Master of Music program at NEC requires a completed bachelor’s degree, or its recognized equivalent, from an accredited college or university.\n## Graduate Diploma\nThis program consists of two years of full-time study in composition, performance, or conducting. The minimum requirement for entry into this program is a bachelor’s degree, undergraduate diploma, or the equivalent.\nAudition standards are higher than those for the Master of Music program, although not as high as for the Artist Diploma.\n## Graduate Performance Certificate\nThis one-year certificate program affords students the opportunity to craft a customized, focused curriculum that centers around studio instruction instrument/area of study, supplemented by elective offerings that complement the studio experience and align with the student’s professional, artistic and/ or academic objectives. This program requires an undergraduate diploma or bachelor’s degree or the equivalent.\n## Artist Diploma (Institute for Concert Artists)\nThe Artist Diploma is the highest-level performance designation offered by NEC, earned through the Institute for Concert Artists.\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\n## Doctor of Musical Arts\nIt is a rigorous and selective program for performer-scholars who combine the highest standards in their major area with proven accomplishments in musicology and music theory.\nApplicants to the Doctor of Musical Arts (DMA) program are required to include a PDF of a short academic paper (or an excerpt from a longer paper) in their application that demonstrates graduate-level research and writing ability on music.\n- Your essay should be typed, approximately 1,000 to 1,500 words in length, and demonstrate facility with the mechanics of academic citation.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition. All applicants will be notified during the evening of their audition day if they will be required to take the entrance exams the next day. Applicants should therefore be prepared to be in Boston for two days. The results of both exams will factor into the DMA Committee’s admission decisions.\n## Short Essays\nAll applicants will submit short essays (150-300 words each) depending on their program of choice.\n## Transcripts\nIf you attended multiple schools, please include transcripts from all previous undergraduate and graduate study, not just the most recent program.\nNote for international applicants: Final transcripts must be translated and evaluated using World Education Services (WES), Educational Credential Evaluators (ECE), or The Evaluation Company (TEC).\n## Letters of Recommendation\n- One artistic recommendation from your primary music teacher (or another music teacher or conductor) addressing your musical progress and readiness to study music at a conservatory level\n- A second artistic recommendation from another music teacher or ensemble director/coach\n- DMA and AD Only – A third artistic recommendation from another music teacher or ensemble director/coach",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/graduate-applicants/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "Undergraduate programs",
        "zh": "- 英语非母语者（包括美国公民和永久居民）须提交官方 TOEFL、IELTS 或多邻国成绩，**只接受这三种考试**；成绩须在两年内\n- **本科最低分**：TOEFL iBT **61**（2026 年 1 月 21 日前考试）/ 新计分制 **3.5**（2026 年 1 月 21 日及以后，**各部分均须 ≥3.5**）；IELTS **6.0**；Duolingo **100**\n- 页面未规定雅思单项分\n- 豁免：在美国完成全日制大学学位或高中文凭；或将在以英语授课的非美国大学完成全日制学位者，可提交不少于 100 词的英语经历说明申请豁免\n- 截止：**2027 年 1 月 15 日**；未达标可在 **3 月 1 日前**补交重考成绩；英语达标前不会发录取\n- NEC 的 ETS 代码：3659",
        "en": "An official TOEFL, IELTS, or Duolingo English Test score is required of applicants for whom English is not a native language, including U.S. citizens and permanent residents. You may upload an official score report from within the past two years with your application. NEC’s ETS school code is 3659. NEC does not accept scores from anything other than TOEFL, IELTS, or the Duolingo English Test.\n## Minimum scores for undergraduate programs\n- TOEFL iBT: 61 (tests taken before January 21, 2026); 3.5 (tests taken on or after January 21, 2026); a minimum score of 3.5 in each section is required\n- IELTS – 6.0\n- Duolingo English Test – 100\n## Waivers may be granted in certain circumstances\n- Applicants who have completed a full-time degree program at a U.S. college or university or a diploma at a U.S. high school\n- Applicants who will have completed a full-time degree program at a non-U.S. college or university where English is the language of instruction may request an exemption by submitting a written statement of at least 100 words describing your experience with the English language. Requests should be uploaded as a part of the online application.\nNEC may need, and request, additional information. No offer of admission will be made until English proficiency has been demonstrated.\n## Deadlines\n- January 15: Letters of recommendation and English proficiency test scores due\n- March 1: English Proficiency re-test score reports due (if applicable)",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/undergraduate-applicants/",
          "https://necmusic.edu/admissions/application-faqs/"
        ],
        "ielts": [
          {
            "p": "本科（BM / 本科文凭 / 本科表演证书）",
            "pen": "Undergraduate programs",
            "o": "6.0",
            "m": "—",
            "n": "单项未规定；TOEFL 61 / 新制 3.5（各部分 ≥3.5）；Duolingo 100",
            "nen": "No IELTS sub-score stated; TOEFL 61 / new scale 3.5 (3.5 in each section); Duolingo 100"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-english",
        "level": "PG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "Graduate programs",
        "zh": "- 英语非母语者（包括美国公民和永久居民）须提交官方 TOEFL、IELTS 或多邻国成绩，**只接受这三种考试**；成绩须在两年内\n- **研究生最低分**：TOEFL iBT **79**（2026 年 1 月 21 日前考试）/ 新计分制 **4.0**（2026 年 1 月 21 日及以后）；IELTS **6.5**；Duolingo **110**\n- 页面未规定雅思单项分；研究生页面也未写新制托福各部分最低分（本科页写了各部分 3.5）\n- 豁免条件同本科：在美国完成全日制大学学位或高中文凭；或将在以英语授课的非美国大学完成全日制学位者，可提交不少于 100 词的说明申请豁免\n- 截止：**2027 年 1 月 15 日**；重考成绩 **3 月 1 日前**；英语达标前不会发录取\n- NEC 的 ETS 代码：3659",
        "en": "An official TOEFL, IELTS, or Duolingo English Test score is required of applicants for whom English is not a native language, including U.S. citizens and permanent residents. You may upload an official score report from within the past two years with your application. NEC’s ETS school code is 3659. NEC does not accept scores from anything other than TOEFL, IELTS, or the Duolingo English Test.\n## Minimum scores for graduate programs\n- TOEFL iBT: 79 (tests taken before January 21, 2026); 4.0 (tests taken on or after January 21, 2026)\n- IELTS: 6.5\n- Duolingo English Test: 110\n## Waivers may be granted in certain circumstances\n- Applicants who have completed a full-time degree program at a U.S. college or university or a diploma at a U.S. high school.\n- Applicants who will have completed a full-time degree program at a non-U.S. college or university where English is the language of instruction may request an exemption by submitting a written statement of at least 100 words describing your experience with the English language. Requests should be uploaded as a part of the online application.\nNEC may need, and request, additional information. No offer of admission will be made until English proficiency has been demonstrated.\n## Deadlines\n- January 15: Letters of recommendation and English proficiency test scores due\n- March 1: TOEFL or IELTS re-test score reports due (if applicable)",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/graduate-applicants/",
          "https://necmusic.edu/admissions/application-faqs/"
        ],
        "ielts": [
          {
            "p": "研究生（MM / GD / GPC / AD / DMA）",
            "pen": "Graduate programs",
            "o": "6.5",
            "m": "—",
            "n": "单项未规定；TOEFL 79 / 新制 4.0；Duolingo 110",
            "nen": "No IELTS sub-score stated; TOEFL 79 / new scale 4.0; Duolingo 110"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-process",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "Fall 2027 Entry",
        "zh": "## 申请系统与费用\n- NEC 自有网申系统，**2026 年 9 月 15 日开放**；所有材料在网申内上传，不接受邮寄或 Parchment / Naviance 等第三方寄送\n- 申请费 **125 美元**，不退；每申请一个专业 / 项目须单独提交一份申请和费用\n- 本科有特殊经济困难者可在 11 月 15 日前申请免申请费；**研究生不减免申请费**\n- 部分情况下 12 月 1 日后仍接受申请，须联系招生办；延期按个案处理\n## 时间线（2027 秋季入学）\n- **2026 年 12 月 1 日**：网申、预审录像（或作品集）截止；同时提交推荐人信息\n- **2027 年 1 月 15 日**：推荐信、英语成绩截止\n- **2 月 15 日**：NEC 奖学金 / 助学金申请截止\n- **2 月**：在 NEC 现场考试（各专业日期见考试条目）\n- **2 月 1 日**：最终录像考试截止（只对部分项目、居住地距 NEC 500 英里以外、获批的申请人开放）\n- **3 月 1 日**：英语重考成绩截止\n- **3 月下旬**：发录取通知与奖学金通知\n- **5 月 1 日**（本科）/ **4 月 15 日**（研究生）：确认入学截止\n## 其他\n- 选现场还是录像考试，收到预审结果后可以改；从现场改为录像更容易，想现场考的话申请时先选现场\n- 网申中有一段自我介绍视频，官网说明此视频不影响录取\n- 春季入学申请也已开放，11 月 1 日截止（空位与师资名额须咨询招生办）",
        "en": "## Key dates (undergraduate and graduate)\n- September 15: Applications open\n- December 1: Application and prescreening video due\n- January 15: Letters of recommendation and English proficiency test scores due\n- February 15: Institutional Aid Application (all applicants applying for aid) and Free Application for Federal Student Aid (FAFSA) priority filing deadline (U.S. citizens and permanent residents)\n- March 1: English Proficiency re-test score reports due (if applicable)\n- Late March: Admission decision letters and financial aid award letters sent\n- May 1 (undergraduate) / April 15 (graduate): Enrollment decisions due from admitted students\n- February: Live auditions at NEC take place — see audition dates by instrument\n- February 1: Video auditions due for approved applicants. Video-recorded auditions are only allowed for applicants to certain programs who live outside a 500-mile radius of NEC.\n## Application\nUpload these items to the online application: please do not mail or have items delivered through Parchment, Naviance, or other third-party systems. Incomplete applications will not be considered. In some situations, we will accept applications after December 1. Contact us for more information.\nA non-refundable fee of $125 is payable by credit card when you submit the application. If you apply to more than one major/program, submit a separate application and fee for each major/program. (Undergraduate) Undergraduate applicants with exceptional financial need can receive an application fee waiver by submitting official proof of one of the following to the Admissions Office by November 15. (Graduate) NEC does not grant fee waivers for graduate applicants.\n## FAQ\n- Can I change my mind about my choice between live audition or recorded audition later on? Yes, you may change your mind after receiving your prescreening decision. It is easier to change from a live audition to a recorded audition, so please list live audition if you may want to audition in person.\n- What do I say in my introductory video? ... This video does not factor into your admission decision.\nNote on Spring Admission: Applications for Spring admission are now open — due November 1.",
        "enType": "summary",
        "src": [
          "https://necmusic.edu/admissions/undergraduate-applicants/",
          "https://necmusic.edu/admissions/graduate-applicants/",
          "https://necmusic.edu/admissions/application-faqs/",
          "https://necmusic.edu/admissions/audition-dates/"
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网目前只有 2026–27 学年费用；2027 年秋季入学的 2027–28 学费待公布。",
        "updated": "2026-10-17",
        "id": "nec-fees",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition and Fees 2026–2027 (for reference)",
        "zh": "- 学费 **64,208 美元 / 年**（本科与研究生相同，2026–27 学年；官网尚未公布 2027–28）\n- 1 年制本科 / 研究生表演证书学费 51,358 美元\n- 本科：住宿与餐费 22,400 美元（校内双人间）、综合费 1,144、健康中心 784、医疗保险 2,717，**合计账单 91,253 美元**\n- 研究生：综合费 1,144、健康中心 784、医疗保险 3,268，**合计账单 69,404 美元**（研究生预算未列住宿）\n- **Artist Diploma：全额学费奖学金 + 每年 10,000 美元津贴**\n- 奖学金综合考虑经济需要和艺术水平；所有申请资助者须在 2 月 15 日前提交 NEC 资助申请（官网 FAQ 写不接受 CSS Profile）",
        "en": "## Tuition and Fees (2026-2027)\nUndergraduate Programs: Tuition $64,208; Tuition for the 1-Year Undergraduate Certificate is $51,358; Food and Housing $22,400 (Assumes on-campus housing in a double-occupancy room.); Comprehensive Fee $1,144; Health Center $784; Health Insurance $2,717; Total Billed Costs $91,253\nGraduate Programs: Tuition $64,208; Tuition for the 1-Year Graduate Certificate is $51,358; Comprehensive Fee $1,144; Health Center $784; Health Insurance $3,268; Total Billed Costs $69,404\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\nNEC is committed to providing financial support to the world’s best emerging musicians, with scholarships based on a combination of financial need and artistic merit.\nFebruary 15: All applicants: NEC application for institutional scholarship + financial assistance due\nWe do not accept the CSS profile.",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/tuition-aid/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/",
          "https://necmusic.edu/admissions/application-faqs/"
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Piano · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/undergraduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening recording (due December 1)",
            "zh": "- 一首完整的古典时期奏鸣曲（如贝多芬、海顿、莫扎特、舒伯特等）\n- 一首分量足的浪漫派作品（如肖邦、舒曼、勃拉姆斯、李斯特、门德尔松等）\n- 一首快速练习曲\n- 有意走 5 年制 Piano + Collaborative Piano 双学位的，在申请中注明，并随预审附一段说明为何感兴趣的简短视频",
            "en": "All undergraduates applicants must submit the following prescreening repertoire:\n- A complete Classical sonata (e.g., music by Beethoven, Haydn, Mozart, Schubert, or others).\n- A substantial Romantic work (e.g., music by Chopin, Schumann, Brahms, Liszt, Mendelssohn, or others)\n- A fast etude\nIf you are an undergraduate applicant interested in the possibility of pursuing the dual degree program in Piano and Collaborative Piano while being enrolled in the BM Piano program, please indicate this in the application and include a brief video with your prescreening materials that states why this program interests you.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 13、14、16、17、28 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 曲目不是录取与否的依据，但被视为艺术身份的表达；除有难度的当代作品外，全部背谱\n- 一首完整的古典时期奏鸣曲（全部乐章）\n- 一首分量足的浪漫派作品\n- 一首快速练习曲\n- 一首与上述曲目风格形成对比的自选曲\n- 鼓励选择女性作曲家、历史上被忽视的族裔群体或本人文化背景作曲家的作品\n- 曲目为指导性要求，选曲有一定弹性",
            "en": "Although pianists are not accepted or rejected on the basis of the chosen pieces, the audition repertoire is seen as a statement of artistic identity. All works must be performed by memory with the possible exception of challenging contemporary music.\n- A complete Classical sonata (all movements)\n- A substantial Romantic work\n- A fast etude\n- A piece chosen by the applicant that contrasts in style to the other audition pieces.\nPlease consider the following to be guidelines rather than strict requirements; some flexibility in choice of repertoire is permitted.\nNEC encourages applicants to submit diverse repertoire, including works composed by women, people from historically underrepresented racial/ethnic groups, and/or musicians from one’s own cultural background.\n## Piano audition dates (Fall 2027)\n- Saturday, February 13, 2027\n- Sunday, February 14, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 28, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 如预审时已录了完整曲目（下列全部），无需再录\n- 录像须是近期的，**不早于今年 6 月**录制；每首一镜到底不剪辑，乐章可分开录\n- 一首完整古典奏鸣曲（全部乐章）、一首分量足的浪漫派作品、一首快速练习曲、一首风格和时期形成对比的自选曲",
            "en": "Applicants who have already submitted recordings of a complete program (all of the following pieces) for prescreening are not required to submit additional recordings for their audition.\nPlease submit recordings of the following pieces. All recordings must be recent, and recorded no earlier than this past June. Each piece should be recorded in one unedited take, but movements may be recorded separately.\n- A complete Classical sonata (all movements)\n- A substantial Romantic work\n- A fast etude\n- A piece chosen by the applicant that contrasts in style and period to the other audition pieces.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-piano-mm",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "MM 与 GD / GPC 曲目相同，且与本科相同：\n- 一首完整的古典时期奏鸣曲（如贝多芬、海顿、莫扎特、舒伯特等）\n- 一首分量足的浪漫派作品（如肖邦、舒曼、勃拉姆斯、李斯特、门德尔松等）\n- 一首快速练习曲",
            "en": "All applicants must submit the following prescreening repertoire:\n- A complete Classical sonata (e.g., music by Beethoven, Haydn, Mozart, Schubert, or others)\n- A substantial Romantic work (e.g., music by Chopin, Schumann, Brahms, Liszt, Mendelssohn, or others)\n- A fast etude",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 13、14、16、17、28 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 曲目不是录取与否的依据，但被视为艺术身份的表达；除有难度的当代作品外，全部背谱\n- 一首完整的古典时期奏鸣曲（全部乐章）\n- 一首分量足的浪漫派作品\n- 一首快速练习曲\n- 一首与上述曲目风格形成对比的自选曲\n- 鼓励选择女性作曲家、历史上被忽视的族裔群体或本人文化背景作曲家的作品",
            "en": "Although pianists are not accepted or rejected on the basis of the chosen pieces, the audition repertoire is seen as a statement of artistic identity. All works must be performed by memory with the possible exception of challenging contemporary music.\n- A complete Classical sonata (all movements)\n- A substantial Romantic work\n- A fast etude\n- A piece chosen by the applicant that contrasts in style to the other audition pieces.\nNEC encourages applicants to submit diverse repertoire, including works composed by women, people from historically underrepresented racial/ethnic groups, and/or musicians from one’s own cultural background.\n## Piano audition dates (Fall 2027)\n- Saturday, February 13, 2027\n- Sunday, February 14, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 28, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 如预审时已录了完整曲目（下列全部），无需再录\n- 录像须是近期的，**不早于今年 6 月**录制；每首一镜到底不剪辑，乐章可分开录\n- 一首完整古典奏鸣曲（全部乐章）、一首分量足的浪漫派作品、一首快速练习曲、一首风格和时期形成对比的自选曲",
            "en": "Applicants who have already submitted recordings of a complete program (all of the following pieces) for prescreening are not required to submit additional recordings for their audition.\nPlease submit recordings of the following pieces. All recordings must be recent, and recorded no earlier than this past June. Each piece should be recorded in one unedited take, but movements may be recorded separately.\n- A complete Classical sonata (all movements)\n- A substantial Romantic work\n- A fast etude\n- A piece chosen by the applicant that contrasts in style and period to the other audition pieces.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "DMA 钢琴页面没有“Recorded Auditions”部分（弦乐 DMA 页面明确写不接受录像考试），按官网理解为须现场考。",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-piano-dma",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "DMA Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 上传一套独奏会长度（60 分钟或以上）的曲目，风格多样，音乐与技术上都有挑战性",
            "en": "All applicants must submit prescreening videos.\nPlease upload a recital-length program (60 minutes or more) of stylistically diverse works that are musically and technically challenging.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 + 次日笔试（波士顿 NEC）",
            "ten": "Final audition + entrance exams the next day",
            "zh": "- 一套独奏会长度（60 分钟或以上）、风格多样且有挑战性的曲目；除有难度的当代作品外全部背谱\n- 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试，须在波士顿停留两天",
            "en": "Although pianists are not accepted or rejected on the basis of the chosen pieces, the audition repertoire is seen as a statement of artistic identity. All works must be performed by memory with the possible exception of challenging contemporary music.\nPlease present a recital-length program (60 minutes or more) of stylistically diverse works that are musically and technically challenging.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.\n## Piano audition dates (Fall 2027)\n- Saturday, February 13, 2027\n- Sunday, February 14, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 28, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-piano-ad",
        "level": "PG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma (Institute for Concert Artists) Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 所有申请者（含 NEC 在读生和校友）都须交预审视频，12 月 1 日前上传\n- 每个乐章一镜到底；文件编号并标注作曲家、作品名、乐章；光线充足、拍到完整动作；录音质量要最高\n- 一套多样化、完整独奏会长度的曲目，展示音乐感、技术与风格意识\n- 一首完整协奏曲（全部乐章，含华彩），带伴奏\n- 一段不超过 3 分钟的视频，说明为什么选这套曲目、它如何体现你的艺术目标与价值观",
            "en": "Video prescreening recordings are required of all Artist Diploma (Institute for Concert Artists) applicants, including NEC students and alumni. Recordings must be uploaded as digital files to our online application by December 1, and must be produced in accordance with the following guidelines:\n- Each movement must be performed in a single, unedited take.\n- All tracks must be clearly numbered and labeled with composer’s name, title of work, and movement.\n- Proper lighting should be used and camera should show full range of movement and use of instrument.\n- Recordings should be of the highest quality.\nPrescreening repertoire should include a complete program demonstrating advanced mastery in performance, musicianship, and interpretation. Please note that while applicants are not selected or rejected based on repertoire alone, the musical choices an applicant makes are considered an important indicator of artistic identity.\nPlease record and submit videos of the following:\n- A varied, full recital-length program that best represents you as an artist, displaying musical sensibilities, technical accomplishment, and stylistic awareness, and\n- A full concerto (all movements, including any cadenzas) with accompaniment.\n- A short video (no more than 3 minutes) telling us about why you chose this musical program to submit as your prescreening and how it reflects your artistic purpose/values.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "决赛现场考试 + 面谈（Jordan Hall；官网 AD Instrumental 考试日 2027 年 1 月 19 日）",
            "ten": "Live audition and interview (Jordan Hall)",
            "zh": "- 入围者在 Jordan Hall 面对外部知名艺术家和业界人士组成的评委演奏（须带钢琴伴奏；可通过 NEC 付费请伴奏，也可自带）\n- 准备一套 60 分钟的独奏会曲目（可含协奏曲）；评委从中选约 25 分钟，**考前 24 小时通知**；考生可自定所选曲目的顺序，按完整独奏会来演\n- 演奏后与评委面谈\n- AD：全额学费奖学金 + 每年 10,000 美元津贴",
            "en": "The NEC Artist Diploma offers a transformative experience for artists poised to launch significant careers. Finalists will present their auditions (with a pianist) in Jordan Hall before a panel of distinguished external artists and industry leaders. Collaborative pianists are available for hire through NEC, or finalists may procure their own pianist.\nCandidates should prepare a 60-minute recital program (may include a concerto) that demonstrates both artistic vision and technical mastery. From this program, the panel will select approximately 25 minutes of repertoire, which will be communicated to the candidate twenty-four hours in advance of the audition. Candidates may choose the order of the selected works, and each audition should be approached as a complete recital performance.\nFollowing the audition, candidates will also participate in a live interview with the panel.\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\n## Artist Diploma audition dates (Fall 2027)\n- AD Instrumental: Tuesday, January 19, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-violin",
        "level": "UG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Violin · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 一首 1800–1945 年间小提琴协奏曲第一乐章的呈示部或前 5 分钟（肖斯塔科维奇第一协奏曲也可，但须改奏第四乐章及华彩）\n- 巴赫无伴奏奏鸣曲或组曲（Partita）中两个对比乐章（选 d 小调恰空可只交这一首；b 小调组曲各乐章须连同 Double 录在同一视频）\n- 每首一镜到底，单独文件并标注作曲家、作品、乐章",
            "en": "- The exposition, or first 5 minutes, of the 1st movement of a major concerto for violin and orchestra written between 1800 and 1945. Shostakovich Concerto No. 1 is also acceptable. If you select Shostakovich No. 1, you must perform from the fourth movement and cadenza instead of the first movement.\n- Two contrasting movements from an unaccompanied sonata or partita by J.S. Bach. If you select the D minor Chaconne, you do not need to submit a second movement. All movements from the B minor Partita must include the accompanying double in the same video.\nEach piece must be performed in a single, unedited take and submitted as a separate file labeled with the composers name, title of work, and movement (if applicable).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 7、13、16、17、21 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 一首 1800–1945 年间小提琴协奏曲的第一乐章（背谱；肖斯塔科维奇第一须改奏第四乐章及华彩）\n- 巴赫无伴奏奏鸣曲或组曲中两个对比乐章（背谱，不必反复；可沿用预审曲目）\n- 一首练习曲或随想曲：罗德 Op. 22、东特 Op. 35、维尼亚夫斯基 Op. 10 或 18、帕格尼尼 Op. 1（背谱）\n- 一首与协奏曲风格对比的小提琴与钢琴奏鸣曲第一乐章，或莫扎特协奏曲第一乐章呈示部（无钢琴伴奏时选莫扎特）\n- 一首对你个人有意义的自选曲（鼓励选被忽视群体作曲家的作品）",
            "en": "- First movement of a major concerto for violin and orchestra written between 1800 and 1945 (memorized). Shostakovich Concerto No. 1 is also acceptable. If you select Shostakovich No. 1, you must perform the fourth movement and cadenza instead of the first movement.\n- Two contrasting movements from an unaccompanied sonata or partita by J.S. Bach (memorized). Please note that repeats are not required. You may use your original prescreening repertoire selections for this requirement.\n- One etude or caprice from Rode Op. 22, Dont Op. 35, Wieniawski Op. 10 or 18, or Paganini Op. 1 (memorized)\n- First movement of a sonata for violin and piano, of contrasting style from the selected concerto, or Exposition of the first movement of a Mozart concerto. If playing without piano, please select Mozart.\n- One piece of your choosing which is personally meaningful to you. Applicants are encouraged to explore works by underrepresented composers.\n## Violin audition dates (Fall 2027)\n- Sunday, February 7, 2027\n- Saturday, February 13, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 一镜到底录 **15 分钟**，至少包含下列 3 个不同曲目（可在合适处停下以控制时长）；非独奏作品尽量带钢琴伴奏\n- 1800–1945 年间小提琴协奏曲第一乐章呈示部（背谱；肖斯塔科维奇第一改奏第四乐章开头及华彩）\n- 巴赫无伴奏奏鸣曲或组曲中一个乐章（背谱，不反复）\n- 一首自选（练习曲或随想曲、奏鸣曲乐章或其他作品），曲目风格多样",
            "en": "Please record a 15-minute audition in one continuous and unedited take, comprised of at least 3 different selections from the repertoire listed below. You may stop at an appropriate place in the music to fit your audition within the expected time frame. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- The exposition of the first movement of a major concerto for violin and orchestra written between 1800 and 1945 (memorized). If you select Shostakovich No. 1, you must perform the opening of the fourth movement and cadenza.\n- One movement from an unaccompanied sonata or partita by J.S. Bach (memorized, no repeats).\n- One selection from a piece of your choosing, such as an etude or caprice, a movement of a sonata, or an additional work of your choice. Please choose a program which is varied in style and which best represents you both violinistically and artistically.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "小提琴 DMA 页面没有写是否接受录像考试（中提琴、大提琴、低音提琴 DMA 页面都写明不接受），建议按须现场考准备。",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-violin",
        "level": "PG",
        "majors": [
          "violin"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate / DMA Violin",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（MM / GD / GPC / DMA 相同，12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (same for MM / GD / GPC / DMA)",
            "zh": "- 一首 1800–1945 年间小提琴协奏曲第一乐章的呈示部或前 5 分钟（肖斯塔科维奇第一协奏曲也可，但须改奏第四乐章及华彩）\n- 巴赫无伴奏奏鸣曲或组曲（Partita）中两个对比乐章（选 d 小调恰空可只交这一首；b 小调组曲各乐章须连同 Double 录在同一视频）\n- 两个巴赫乐章可录在同一视频或分开录",
            "en": "- The exposition, or first 5 minutes, of the 1st movement of a major concerto for violin and orchestra written between 1800 and 1945. Shostakovich Concerto No. 1 is also acceptable. If you select Shostakovich No. 1, you must perform from the fourth movement and cadenza instead of the first movement.\n- Two contrasting movements from an unaccompanied sonata or partita by J.S. Bach. These movements may be either in the same recording video, or in two separate videos. If you select the D minor Chaconne, you do not need to submit a second movement. All movements from the B minor Partita must include the accompanying double in the same video.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · MM / GD / GPC（2027 年 2 月 7、13、16、17、21 日）",
            "ten": "Final audition · MM / GD / GPC",
            "zh": "- MM 与 GD / GPC 曲目相同\n- 一首完整的 1800–1945 年间小提琴协奏曲（背谱；肖斯塔科维奇第一也可）\n- 一首完整的巴赫无伴奏奏鸣曲或组曲（背谱，不必反复）\n- 一首帕格尼尼随想曲（背谱）\n- 一首完整的小提琴与钢琴奏鸣曲，风格与协奏曲形成对比\n- 一首对你个人有意义的自选曲",
            "en": "- A complete major concerto for violin and orchestra written between 1800 and 1945 (memorized). Shostakovich Concerto No. 1 is also acceptable.\n- A complete unaccompanied Sonata or Partita by J.S. Bach (memorized). Please note that repeats are not required.\n- One Paganini Caprice (memorized).\n- A complete sonata for violin and piano, of contrasting style from the selected concerto.\n- One piece of your choosing which is personally meaningful to you. Applicants are encouraged to explore works by underrepresented composers.\n## Violin audition dates (Fall 2027)\n- Sunday, February 7, 2027\n- Saturday, February 13, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · DMA",
            "ten": "Final audition · DMA",
            "zh": "- 5 首风格对比的完整作品，其中一首须写于近 50 年内，且须包括一首完整协奏曲和一首完整的巴赫无伴奏奏鸣曲或组曲\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试，须在波士顿停留两天",
            "en": "5 complete works of contrasting styles, one of which was written in the last 50 years, including a complete concerto, and complete unaccompanied Sonata or Partita by J.S. Bach.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · MM / GD / GPC（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition · MM / GD / GPC",
            "zh": "- 一镜到底录 **15 分钟**，至少 3 个不同曲目；非独奏作品尽量带钢琴伴奏\n- 1800–1945 年间小提琴协奏曲第一乐章呈示部（背谱；肖斯塔科维奇第一改奏第四乐章开头及华彩）\n- 至少一个巴赫无伴奏乐章（背谱，不反复），须从指定乐章中选：g 小调奏鸣曲 赋格、西西里舞曲；b 小调组曲 萨拉班德、布列舞曲；a 小调奏鸣曲 赋格、行板；d 小调组曲 库朗特、萨拉班德、恰空（至第 133 小节）；C 大调奏鸣曲 柔板、赋格；E 大调组曲 前奏曲、卢尔舞曲、回旋加沃特（多于一个乐章须出自同一作品）\n- 一首自选（帕格尼尼随想曲、奏鸣曲乐章或其他作品）",
            "en": "Please record a 15-minute audition in one continuous and unedited take, comprised of at least 3 different selections from the repertoire listed below. You may stop at an appropriate place in the music to fit your audition within the expected time frame. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- The exposition of the first movement of a major concerto for violin and orchestra written between 1800 and 1945 (memorized). If you select Shostakovich No. 1, you must perform the opening of the fourth movement and cadenza.\n- At least one movement from an unaccompanied sonata or partita by J.S. Bach (memorized, no repeats), within the following selections. If performing more than one movement, please select from the same work:\n- › G minor sonata: Fuga, Siciliana\n- › B minor partita: Sarabande, Tempo di Borea\n- › A minor sonata: Fuga, Andante\n- › D minor partita: Corrente, Sarabanda, Ciaconna (until measure 133)\n- › C major sonata: Adagio, Fuga\n- › E major partita: Preludio, Loure, Gavotte en Rondeau\n- One piece of your choosing, such a Paganini caprice, a movement of a sonata, or an additional work of your choice. Please choose a program which is varied in style and which best represents you both violinistically and artistically.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-viola",
        "level": "UG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Viola · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 巴赫大提琴组曲的前奏曲 + 任一舞曲乐章，或巴赫无伴奏小提琴奏鸣曲 / 组曲中两个对比乐章\n- 一首自选协奏曲、奏鸣曲或其他作品中的一个乐章",
            "en": "- The Prelude and any dance movement from a J.S. Bach Cello Suite, or two contrasting movements from a Bach solo violin sonata or partita.\n- One movement from a concerto, sonata, or other work of an applicant’s choosing.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 15–17 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 巴赫大提琴组曲的前奏曲 + 任一舞曲乐章，或巴赫无伴奏小提琴奏鸣曲 / 组曲中两个对比乐章（可沿用预审曲目）\n- 一首自选协奏曲的一个乐章\n- 一首奏鸣曲的一个乐章或其他自选作品\n- 至少一首须背谱",
            "en": "- The Prelude and any dance movement from a J.S. Bach Cello Suite, or two contrasting movements from a Bach solo violin sonata or partita. You may use your original prescreening repertoire selections for this requirement.\n- One movement from a concerto of your choosing.\n- One movement from a sonata, or another work of the applicant’s choosing. Applicants are encouraged to explore works by underrepresented composers.\nOne or more of the chosen selections should be performed from memory.\n## Viola audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 一镜到底录 **15 分钟**；除巴赫外可在合适处停下，协奏曲与奏鸣曲 / 自选曲时长大致相当；非独奏作品尽量带钢琴伴奏\n- 巴赫大提琴组曲或无伴奏小提琴奏鸣曲 / 组曲的一个完整乐章（不反复）\n- 一首大型协奏曲的第一乐章\n- 一首奏鸣曲的一个乐章或其他自选作品\n- 至少一首须背谱",
            "en": "Please record a 15-minute audition in one continuous and unedited take, comprised of the requirements listed below. Other than Bach, please stop at an appropriate place in the music to fit your audition within the expected time frame; as a rough guideline, attempt to play a similar amount of your concerto and sonata/work of your choice. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- One complete movement from a J.S. Bach cello suite, solo violin sonata or partita (no repeats).\n- The first movement from a major concerto.\n- One movement from a sonata, or another work of the applicant’s choosing. Applicants are encouraged to explore works by underrepresented composers.\n*One or more of the chosen selections must be performed from memory.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-viola",
        "level": "PG",
        "majors": [
          "viola"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate / DMA Viola",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（MM / GD / GPC / DMA 相同，12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (same for MM / GD / GPC / DMA)",
            "zh": "- 巴赫大提琴组曲的前奏曲 + 任一舞曲乐章，或巴赫无伴奏小提琴奏鸣曲 / 组曲中两个对比乐章\n- 一首自选协奏曲、奏鸣曲或其他作品中的一个乐章\n- 每首一镜到底，单独文件并标注作曲家、作品、乐章",
            "en": "- The Prelude and any dance movement from a J.S. Bach Cello Suite, or two contrasting movements from a Bach solo violin sonata or partita.\n- One movement from a concerto, sonata, or other work of an applicant’s choosing.\nEach piece must be performed in a single, unedited take and submitted as a separate file labeled with the composers name, title of work, and movement (if applicable).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · MM / GD / GPC（2027 年 2 月 15–17 日）",
            "ten": "Final audition · MM / GD / GPC",
            "zh": "- MM 与 GD / GPC 曲目相同\n- 一首完整的巴赫大提琴组曲、小提琴组曲或奏鸣曲（背谱）\n- 一首完整协奏曲（背谱）\n- 一首完整的中提琴与钢琴奏鸣曲或中提琴独奏奏鸣曲\n- 一首对你个人有意义的自选曲\n- 以上须有一首**创作于你在世期间**",
            "en": "- A complete J.S. Bach cello suite, violin partita, or sonata (memorized).\n- A complete concerto (memorized).\n- A complete sonata for viola and piano or viola solo.\n- One piece of your choosing which is personally meaningful to you. Applicants are encouraged to explore works by underrepresented composers.\nOne of the above must have been composed within your lifetime.\n## Viola audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · DMA（不接受录像）",
            "ten": "Live final audition · DMA (no recorded audition)",
            "zh": "- 4 首风格对比的完整作品，其中一首创作于你在世期间；协奏曲和无伴奏作品须背谱\n- **DMA 不接受最终录像考试**\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试，须在波士顿停留两天",
            "en": "Four complete works of contrasting styles, one of which has been composed in your lifetime. Concerti and unaccompanied works should be performed from memory. Recorded final auditions are not permitted for DMA candidates.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · MM / GD / GPC（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition · MM / GD / GPC",
            "zh": "- 一镜到底录 **20 分钟**，包含以下四项；除巴赫外可在合适处停下；非独奏作品尽量带钢琴伴奏\n- 巴赫大提琴组曲或无伴奏小提琴奏鸣曲 / 组曲的一个完整乐章（背谱，不反复）\n- 一首大型协奏曲的第一乐章（背谱）\n- 一首中提琴与钢琴或中提琴独奏奏鸣曲的第一乐章\n- 一首对你个人有意义的自选曲，另附 1–2 分钟口头介绍（为什么选这首）\n- 以上须有一首创作于你在世期间",
            "en": "Please record a 20-minute audition in one continuous and unedited take, comprised of the four requirements listed below. Other than Bach, please stop at an appropriate place in the music to fit your audition within the expected 20-minute time frame; as a rough guideline, attempt to play a similar amount of your concerto and sonata/work of your choice. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- One complete movement from a J.S. Bach cello suite, solo violin sonata or partita (memorized; no repeats).\n- The first movement from a major concerto (memorized).\n- The first movement of a sonata, for viola and piano or viola solo.\n- A work of your choice which is personally meaningful to you. Applicants are encouraged to explore works by underrepresented composers. For this selection, also include a short 1-2 minute verbal introduction to the music and why you chose this particular work.\n*One of the above works for graduate applicants must have been composed within your lifetime.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "本科大提琴要求页面标注“*updated October 9, 2024.”，即最近一次更新为 2024 年 10 月，官网未说明 2027 申请季是否另有调整 ⚠️存疑，建议提交前再核对。",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-cello",
        "level": "UG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Cello · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 一首大型大提琴协奏曲的呈示部或前 5 分钟（背谱）；选埃尔加的，预审录第一乐章第一页 + 第四乐章至第 217 小节\n- 巴赫组曲中两个对比乐章（背谱）\n- ⚠️ 页面标注“2024 年 10 月 9 日更新”",
            "en": "- The exposition, or first 5 minutes, of a major cello concerto (memorized). If you choose Elgar, please submit a recording of the first page of the 1st movement and up to m. 217 of the 4th movement for prescreening.*\n- Two contrasting movements of a J.S. Bach Suite (memorized).\n*updated October 9, 2024.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 15、16、17、21 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 一首大型大提琴协奏曲的完整第一乐章（背谱；选埃尔加的准备第 1、2 乐章或第 1、4 乐章）\n- 巴赫组曲中两个对比乐章（背谱；可沿用预审曲目）\n- 以下任选一项：炫技曲（如柴可夫斯基《随想小品》、波佩尔《精灵舞》、达维多夫《在泉边》）；或博凯里尼、瓦伦蒂尼、洛卡泰利的意大利奏鸣曲（一慢一快两个乐章，不能用贝多芬、勃拉姆斯等二重奏奏鸣曲代替）；或一首波佩尔练习曲 / 皮亚蒂随想曲\n- 一首对你个人有意义的自选曲",
            "en": "- The entire first movement of a major cello concerto (memorized). If performing Elgar, please prepare movements 1 & 2 or movements 1 & 4.*\n- Two contrasting movements of a J.S. Bach Suite (memorized). You may use your original prescreening repertoire selections for this requirement.\n- One of the following:\n- › A showpiece such as Tchaikovsky Pezzo Capriccioso, Popper Elfentanz, or Davidoff At the Fountain\n- › An Italian sonata by Boccherini, Valentini or Locatelli. One slow and one fast movement should be presented. No duo sonatas (Beethoven, Brahms, etc.) may be substituted in this category.\n- › A Popper Etude or Piatti Caprice\n- One piece of your choosing which is personally meaningful to you. Applicants are encouraged to explore works by underrepresented composers.\n*updated October 9, 2024.\n## Cello audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 一镜到底录约 **15 分钟**；除巴赫外可在合适处停下；非独奏作品尽量带钢琴伴奏\n- 巴赫组曲的一个完整乐章（背谱，不反复）\n- 一首大型协奏曲或自选协奏曲第一乐章呈示部（背谱）；埃尔加须包含第一、二乐章的内容；《洛可可变奏曲》须包含主题及第 1、2、3、7 变奏\n- 以下任选一项：一首大型奏鸣曲第一乐章呈示部、一首短小炫技曲、或一首皮亚蒂随想曲",
            "en": "Please record a ~15-minute audition in one continuous and unedited take, comprised of the requirements listed below. Other than Bach, please stop at an appropriate place in the music to fit your audition within the expected time frame. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- One complete movement of a J.S. Bach Suite (memorized, no repeats).\n- The exposition of the first movement of a major cello concerto or your choice (memorized).\n- › If performing Elgar, please include material from both the first and second movement.\n- › If performing the Rococo Variations, please include the Theme, and Variations 1, 2, 3, and 7.\n- One of the following. Applicants are encouraged to explore works by underrepresented composers:\n- › The exposition of the first movement of a major sonata, or\n- › A short showpiece, or\n- › A Piatti Caprice of your choice.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-cello",
        "level": "PG",
        "majors": [
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate / DMA Cello",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 · MM / GD / GPC（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening · MM / GD / GPC",
            "zh": "- 一首大型大提琴协奏曲的完整第一乐章（背谱）；选埃尔加的，一镜录第 1、4 乐章或第 1、2 乐章\n- 巴赫组曲中两个对比乐章（背谱）",
            "en": "- The entire first movement of a major cello concerto (memorized). If you choose Elgar, please submit a recording of both the 1st and 4th movements or the 1st and 2nd movements in one take.\n- Two contrasting movements of a J.S. Bach Suite (memorized).",
            "enType": "original"
          },
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 · DMA（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening · DMA",
            "zh": "- 一首大型大提琴协奏曲的完整第一乐章（背谱）\n- 巴赫组曲中两个对比乐章（背谱）\n- 现场考试曲目中某一首的片段，合计不超过 5 分钟（背谱）",
            "en": "- The entire first movement of a major cello concerto (memorized).\n- Two contrasting movements of a J.S. Bach Suite (memorized).\n- Excerpts from one of the works on your “Final Audition” list (see below), totaling no more than 5 minutes (memorized).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · MM / GD / GPC（2027 年 2 月 15、16、17、21 日）",
            "ten": "Final audition · MM / GD / GPC",
            "zh": "- MM 与 GD / GPC 曲目相同；除 1970 年后作品外，其余各项均注明须背谱\n- 一首完整的标准曲目协奏曲（背谱）\n- 一首完整的巴赫组曲（背谱）\n- 一首 1970 年以后创作的完整作品\n- 以下任选一项（背谱）：炫技曲（如柴可夫斯基《随想小品》、波佩尔《精灵舞》、达维多夫《在泉边》）；或博凯里尼、瓦伦蒂尼、洛卡泰利的意大利奏鸣曲；或一首波佩尔练习曲 / 皮亚蒂随想曲\n- 一首对你个人有意义的自选曲（背谱）",
            "en": "- A complete concerto from the standard repertoire (memorized).\n- A complete J.S. Bach Suite (memorized).\n- A complete work written after 1970.\n- One of the following (memorized):\n- › A showpiece such as Tchaikovsky Pezzo Capriccioso, Popper Elfentanz, or Davidoff At the Fountain\n- › An Italian sonata by Boccherini, Valentini or Locatelli\n- › A Popper Etude or Piatti Caprice\n- An additional piece of your choosing which is personally meaningful to you (memorized). Applicants are encouraged to explore works by underrepresented composers.\n## Cello audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027\n- Wednesday, February 17, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · DMA（不接受录像）",
            "ten": "Live final audition · DMA (no recorded audition)",
            "zh": "- 5 首风格对比的完整作品，其中一首写于近 50 年内，须包括一首完整协奏曲和一首完整巴赫组曲\n- **DMA 不接受最终录像考试**\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试，须在波士顿停留两天",
            "en": "- 5 complete works of contrasting styles, one of which was written in last 50 years, including a complete concerto, and a complete J.S. Bach Suite.\nRecorded final auditions are not permitted for DMA candidates.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · MM / GD / GPC（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition · MM / GD / GPC",
            "zh": "- 一镜到底录约 **20 分钟**；除巴赫外可在合适处停下；非独奏作品尽量带钢琴伴奏\n- 巴赫组曲的一个完整乐章（背谱，不反复）\n- 一首大型协奏曲第一乐章呈示部（背谱），**不能选埃尔加和《洛可可变奏曲》**\n- 一首大型奏鸣曲第一乐章呈示部或一首无伴奏作品\n- 一首 1970 年以后作品（或其片段）",
            "en": "Please record a ~20-minute audition in one continuous and unedited take, comprised of the requirements listed below. Other than Bach, please stop at an appropriate place in the music to fit your audition within the expected 20-minute time frame. Please make every possible effort to record non-solo works with piano accompaniment. Your tape must include:\n- One complete movement of a J.S. Bach Suite (memorized, no repeats).\n- The exposition of the first movement of a major concerto of your choice (memorized), excluding Elgar and the Rococo Variations.\n- The exposition of the first movement of a major sonata or an unaccompanied piece.\n- An additional piece – or an excerpt of it – written after 1970. Applicants are encouraged to explore works by underrepresented composers.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-doublebass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Double Bass · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 巴赫组曲或巴洛克奏鸣曲的一个乐章\n- 协奏曲或独奏作品的一个乐章\n- 两段对比的乐队片段",
            "en": "- A movement of a J.S. Bach Suite or Baroque Sonata.\n- A movement from a concerto or solo piece.\n- Two contrasting orchestral excerpts.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，2027 年 2 月 13 日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 独奏文献中两个对比乐章\n- 一首练习曲或巴赫组曲的一个乐章\n- 两段对比的乐队片段\n- 至少一首须背谱；部分可沿用预审曲目",
            "en": "- Two contrasting movements from the solo literature\n- An etude OR a movement from a Bach suite\n- Two contrasting orchestral excerpts\nOne or more of these chosen selections should be performed from memory. You may use your original prescreening repertoire selections for parts of this requirement. If submitting a final recorded audition, you must re-record the requirements.\n## Double Bass audition dates (Fall 2027)\n- Saturday, February 13, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition (instead of live)",
            "zh": "- 曲目同现场：独奏文献中两个对比乐章、一首练习曲或巴赫组曲乐章、两段对比乐队片段\n- 须重新录制（部分曲目可沿用预审曲目，但要重录）",
            "en": "- Two contrasting movements from the solo literature\n- An etude OR a movement from a Bach suite\n- Two contrasting orchestral excerpts\nYou may use your original prescreening repertoire selections for parts of this requirement. If submitting a final recorded audition, you must re-record the requirements.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-doublebass",
        "level": "PG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate / DMA Double Bass",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（MM / GD / GPC / DMA 相同，12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (same for MM / GD / GPC / DMA)",
            "zh": "- 巴赫组曲或巴洛克奏鸣曲的一个乐章\n- 协奏曲或独奏作品的一个乐章\n- 两段对比的乐队片段",
            "en": "- A movement of a J.S. Bach Suite or Baroque Sonata.\n- A movement from a concerto or solo piece.\n- Two contrasting orchestral excerpts.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · MM / GD / GPC（2027 年 2 月 13 日）",
            "ten": "Final audition · MM / GD / GPC",
            "zh": "- MM 与 GD / GPC 曲目相同\n- 一首大型协奏曲的两个对比乐章（背谱）\n- 巴赫大提琴组曲的一个乐章（背谱）\n- 两段对比的乐队片段\n- 一首短小的当代作品\n- 部分可沿用预审曲目",
            "en": "- Two contrasting movements of a major concerto (memorized).\n- One movement from a J.S. Bach Cello Suite (memorized).\n- Two contrasting orchestral excerpts.\n- A short contemporary work: Applicants are encouraged to explore works by underrepresented composers.\nYou may use your original prescreening repertoire selections for parts of this requirement. If submitting a final recorded audition, you must re-record the requirements.\n## Double Bass audition dates (Fall 2027)\n- Saturday, February 13, 2027",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · DMA（不接受录像）",
            "ten": "Live final audition · DMA (no recorded audition)",
            "zh": "- 一首完整的协奏曲或奏鸣曲（背谱）\n- 巴赫大提琴组曲中两个对比乐章（背谱）\n- 一首当代独奏作品，并简短介绍这首作品及选曲原因\n- 速度和风格对比的标准乐队片段\n- **DMA 不接受录像考试**\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试，须在波士顿停留两天",
            "en": "- A complete concerto or sonata (memorized).\n- Two contrasting movements from a J.S. Bach Cello Suite (memorized).\n- A contemporary solo piece: Applicants are encouraged, but not required, to explore works by underrepresented composers. Please include a short introduction to the piece and why you chose it.\n- Standard orchestral excerpts of contrasting tempi and styles.\nYou may use your original prescreening repertoire selections for parts of this requirement. Recorded auditions are not permitted for DMA candidates.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · MM / GD / GPC（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition · MM / GD / GPC",
            "zh": "- 曲目同现场：一首大型协奏曲的两个对比乐章（背谱）、巴赫大提琴组曲一个乐章（背谱）、两段对比乐队片段、一首短小当代作品\n- 须重新录制",
            "en": "- Two contrasting movements of a major concerto (memorized).\n- One movement from a J.S. Bach Cello Suite (memorized).\n- Two contrasting orchestral excerpts.\n- A short contemporary work: Applicants are encouraged to explore works by underrepresented composers.\nYou may use your original prescreening repertoire selections for parts of this requirement.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-strings-ad",
        "level": "PG",
        "majors": [
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma (Institute for Concert Artists) Strings",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 适用于所有弦乐（小提琴、中提琴、大提琴、低音提琴、竖琴、吉他）AD 申请者\n- 所有申请者（含 NEC 在读生和校友）都须交预审视频，12 月 1 日前上传\n- 每个乐章一镜到底；文件编号并标注作曲家、作品名、乐章；光线充足、拍到完整动作；录音质量要最高\n- 一套多样化、完整独奏会长度的曲目，展示音乐感、技术与风格意识\n- 一首完整协奏曲（全部乐章，含华彩），带伴奏\n- 一段不超过 3 分钟的视频，说明为什么选这套曲目、它如何体现你的艺术目标与价值观",
            "en": "These audition requirements apply to all string applicants in violin, viola, cello, double bass, harp, and guitar.\nVideo prescreening recordings are required of all Artist Diploma (Institute for Concert Artists) applicants, including NEC students and alumni. Recordings must be uploaded as digital files to our online application by December 1, and must be produced in accordance with the following guidelines:\n- Each movement must be performed in a single, unedited take.\n- All tracks must be clearly numbered and labeled with composer’s name, title of work, and movement.\n- Proper lighting should be used and camera should show full range of movement and use of instrument.\n- Recordings should be of the highest quality.\nPrescreening repertoire should include a complete program demonstrating advanced mastery in performance, musicianship, and interpretation. Please note that while applicants are not selected or rejected based on repertoire alone, the musical choices an applicant makes are considered an important indicator of artistic identity.\nPlease record and submit videos of the following:\n- A varied, full recital-length program that best represents you as an artist, displaying musical sensibilities, technical accomplishment, and stylistic awareness, and\n- A full concerto (all movements, including any cadenzas) with accompaniment.\n- A short video (no more than 3 minutes) telling us about why you chose this musical program to submit as your prescreening and how it reflects your artistic purpose/values.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "决赛现场考试 + 面谈（Jordan Hall；官网 AD Instrumental 考试日 2027 年 1 月 19 日）",
            "ten": "Live audition and interview (Jordan Hall)",
            "zh": "- 入围者在 Jordan Hall 面对外部知名艺术家和业界人士组成的评委演奏（须带钢琴伴奏；可通过 NEC 付费请伴奏，也可自带）\n- 准备一套 60 分钟的独奏会曲目（可含协奏曲）；评委从中选约 25 分钟，考前 24 小时通知；按完整独奏会来演\n- **曲目须在考前至少 3 周提交，考前 2 周内不接受更改**\n- 演奏后与评委面谈\n- AD：全额学费奖学金 + 每年 10,000 美元津贴",
            "en": "The NEC Artist Diploma offers a transformative experience for artists poised to launch significant careers. Finalists will present their auditions (with a pianist) in Jordan Hall before a panel of distinguished external artists and industry leaders. Collaborative pianists are available for hire through NEC, or finalists may procure their own pianist.\nCandidates should prepare a 60-minute recital program (may include a concerto) that demonstrates both artistic vision and technical mastery. From this program, the panel will select approximately 25 minutes of repertoire, which will be communicated to the candidate twenty-four hours in advance of the audition. Each audition should be approached as a complete recital performance.\nPrograms must be submitted at least 3 weeks in advance of the audition and changes will not be accepted within 2 weeks of the audition.\nFollowing the audition, candidates will also participate in a live interview with the panel.\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\n## Artist Diploma audition dates (Fall 2027)\n- AD Instrumental: Tuesday, January 19, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "声乐各页面（本科、MM / GD、DMA、AD）都没有“Recorded Auditions”部分，而招生页写录像考试“只对部分项目开放”，按官网理解声乐须现场考，建议向招生办确认。",
        "updated": "2026-10-17",
        "id": "nec-ug-aud-voice",
        "level": "UG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM Vocal Performance · Undergraduate Auditions",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/application-faqs/"
        ],
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "t": "预审录像与现场考试（曲目相同；预审 12 月 1 日截止）",
            "ten": "Prescreening and live audition (same repertoire)",
            "zh": "- 预审曲目与现场考试相同；**曲目不完整或擅自替换的录像不予审阅**；通过预审者受邀到 NEC 现场考试\n- 官网 FAQ：声乐考生预审录像最好带钢琴伴奏（非必须）\n## BM 申请者\n- 一首英文艺术歌曲\n- 一首意大利语艺术歌曲\n- 一首自选语言的艺术歌曲\n- **不接受咏叹调**\n## 哈佛 / NEC 双学位及本科转学申请者\n- 意大利语、法语、德语、英语艺术歌曲各一首；可选一首清唱剧咏叹调\n- 可选加一首母语歌曲（尤其是英语非第一语言者），计入整体曲目\n- 现场考试日：2027 年 2 月 7、13、14、15、21 日",
            "en": "Prescreening repertoire requirements are the same as for the live audition; recordings will not be reviewed if repertoire is incomplete or substitutions are made. Please upload your prescreening recording files as part of your online application. After review, qualified applicants will be invited to present a live audition at NEC.\n## Bachelor of Music Applicants\n- One art song in English\n- One art song in Italian\n- One art song in a language of the applicant’s choice\nPlease note that arias will not be accepted.\n## Harvard/NEC and BM Transfer Applicants\n- One art song in Italian\n- One art song in French\n- One art song in German\n- One art song in English\n- Optional: One oratorio aria\nIn addition to the listed repertoire requirements, applicants are welcome to include a song performed in their native language, particularly if their first language is not English. We value the authenticity and expressiveness that come from performing in a familiar language. This selection is optional and will be considered part of your overall repertoire submission.\nFAQ: If you are a violinist, violist, cellist, or singer, the faculty prefers to see videos with a pianist (if applicable). However, you are not required to use a pianist.\n## Vocal Performance audition dates (Fall 2027)\n- Sunday, February 7, 2027\n- Saturday, February 13, 2027\n- Sunday, February 14, 2027\n- Monday, February 15, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "声乐各页面（本科、MM / GD、DMA、AD）都没有“Recorded Auditions”部分，而招生页写录像考试“只对部分项目开放”，按官网理解声乐须现场考，建议向招生办确认。",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-voice",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate / DMA Vocal Performance",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": [
              "pre",
              "live"
            ],
            "t": "MM / GD / GPC · 预审与现场考试（曲目相同）",
            "ten": "MM / GD / GPC · Prescreening and final auditions",
            "zh": "- MM 与 GD / GPC 曲目相同，预审与现场相同\n- 意大利语、法语、德语、英语艺术歌曲各一首\n- 一首歌剧咏叹调\n- 一首清唱剧咏叹调\n- 可用第二首对比的歌剧咏叹调替换其中一首艺术歌曲，但六首中须涵盖四种主要语言\n- 可选加一首母语歌曲（尤其是英语非第一语言者），计入整体曲目\n- 现场考试日：2027 年 2 月 7、13、14、15、21 日",
            "en": "- One art song in Italian\n- One art song in French\n- One art song in German\n- One art song in English\n- One opera aria\n- One oratorio aria\nGraduate singers may choose to substitute a second contrasting operatic aria for one of the art songs, as long as all four major languages are represented in the six selections.\nIn addition to the listed repertoire requirements, applicants are welcome to include a song performed in their native language, particularly if their first language is not English. We value the authenticity and expressiveness that come from performing in a familiar language. This selection is optional and will be considered part of your overall repertoire submission.\n## Vocal Performance audition dates (Fall 2027)\n- Sunday, February 7, 2027\n- Saturday, February 13, 2027\n- Sunday, February 14, 2027\n- Monday, February 15, 2027\n- Sunday, February 21, 2027",
            "enType": "original"
          },
          {
            "k": [
              "pre",
              "live"
            ],
            "t": "DMA · 预审与现场考试（曲目相同）",
            "ten": "DMA · Prescreening and final auditions",
            "zh": "- 一套 45 分钟的完整独奏会曲目，涵盖至少三个不同风格时期，须包含意大利语、法语、德语和英语作品\n- 另加任意时期的一首歌剧咏叹调和一首清唱剧咏叹调\n- 可选加一首母语歌曲（尤其是英语非第一语言者），计入整体曲目\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试",
            "en": "Applicants must prepare a full recital program consisting of 45 minutes of music covering at least three distinct stylistic periods and including repertoire in Italian, French, German and English. In addition to the recital repertoire, the applicant must present one operatic and one oratorio aria from any period.\nIn addition to the listed repertoire requirements, applicants are welcome to include a song performed in their native language, particularly if their first language is not English. We value the authenticity and expressiveness that come from performing in a familiar language. This selection is optional and will be considered part of your overall repertoire submission.\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-voice-ad",
        "level": "PG",
        "majors": [
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Artist Diploma (Institute for Concert Artists) Vocal Performance",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening video (due December 1)",
            "zh": "- 所有 AD 申请者（含 NEC 在读生和校友）都须交预审视频；每首一镜到底，单独上传并标注\n- 预审与现场曲目：**6–8 首歌剧咏叹调，至少三种语言**；不要交清唱剧咏叹调或艺术歌曲\n- 另交一段不超过 3 分钟的视频，说明为什么选这套曲目、如何体现你的艺术目标与价值观",
            "en": "Video prescreening recordings are required of all Artist Diploma (Institute for Concert Artists) applicants, including NEC students and alumni. Each piece must be performed in a single, unedited take. Each piece should be recorded and uploaded individually, and clearly labeled with the composer’s name, title of work, and movement, if applicable.\nThe prescreening and audition program should demonstrate the fullest range of the applicant’s artistry. Please include six to eight opera arias in at least three different languages. Please do not submit oratorios or art songs.\nAdditionally, submit a short video (no more than 3 minutes) telling us about why you chose this musical program to submit as your prescreening and how it reflects your artistic purpose/values.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "决赛现场考试 + 面谈（Jordan Hall；AD Opera 考试日 2027 年 2 月 2 日）",
            "ten": "Live audition and interview (Jordan Hall)",
            "zh": "- 入围者在 Jordan Hall 面对外部业界人士评委现场演唱（带钢琴伴奏），曲目同预审\n- 演唱后回答评委面谈问题\n- AD：全额学费奖学金 + 每年 10,000 美元津贴",
            "en": "Be prepared to answer interview questions with the adjudicating panel after your live audition.\nFinalists audition live (with pianists) in Jordan Hall before a jury consisting of external industry colleagues.\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\n## Artist Diploma audition dates (Fall 2027)\n- AD Opera: Tuesday, February 2, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-collab",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM / Graduate Diploma / Graduate Performance Certificate Collaborative Piano (incl. Vocal Specialization – Opera Emphasis)",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 · 钢琴伴奏（MM / GD / GPC，12 月 1 日截止）",
            "ten": "Round 1 · Prescreening · Collaborative Piano",
            "zh": "- 录 4 首（段）：\n- › 现场考试声乐曲目四首中的两首\n- › 你准备在现场考试演奏的贝多芬小提琴或大提琴奏鸣曲中的一个乐章\n- › 另一首钢琴与独奏乐器作品中的一个乐章（可以是同一首贝多芬奏鸣曲的另一个乐章，也可以是别的器乐作品）",
            "en": "Submit a recording with four selections:\n- Two of the four vocal repertoire songs listed below under the Live Audition requirements\n- One movement from the Beethoven violin or cello sonata which you plan to present at your audition\n- One additional movement from a work for piano and solo instrument (can be another movement from the Beethoven sonata or a different instrumental work)",
            "enType": "original"
          },
          {
            "k": "pre",
            "t": "第一轮 · 预审录像 · 声乐方向（歌剧侧重，GD / GPC 页面列出）",
            "ten": "Round 1 · Prescreening · Vocal Specialization (Opera Emphasis)",
            "zh": "- 从下方“声乐方向（歌剧侧重）现场考试”的五组曲目中选四首录制",
            "en": "Collaborative Piano with Vocal Specialization (Opera Emphasis) Prescreening: Four of the five live audition pieces listed below under the Live Audition requirements.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · 钢琴伴奏（2027 年 2 月 15–16 日）",
            "ten": "Live audition · Collaborative Piano",
            "zh": "- 现场可能要求视奏声乐或器乐作品；申请时须提交考试曲目单和完整曲目单（器乐与声乐）；考试要求如需变动，须在考前至少 4 周与系主任 Cameron Stowe 商量\n- 可自带歌手和器乐搭档，也可申请由 NEC 安排合作者\n- 三类都要准备：\n- › 声乐（全部用高调）：舒伯特《春梦》（选自《冬之旅》）、勃拉姆斯《口信》、德彪西《泪落在我心》、巴伯《圣伊塔的幻象》\n- › 以下奏鸣曲选一首（完整）：贝多芬第七小提琴奏鸣曲 c 小调 Op. 30 No. 2、第五小提琴奏鸣曲 F 大调 Op. 24、第三大提琴奏鸣曲 A 大调 Op. 69、第四大提琴奏鸣曲 C 大调 Op. 102 No. 1\n- › 勃拉姆斯第二小提琴奏鸣曲 A 大调 Op. 100 第一乐章，或第三小提琴奏鸣曲 d 小调 Op. 108 第一乐章",
            "en": "Collaborative Piano applicants should prepare the repertoire listed below. Candidates may be asked to sight-read vocal or instrumental works during the audition. Both an audition repertoire list and a complete repertoire list (instrumental and vocal) must be submitted with your application. Any changes to the audition requirements must be discussed with Cameron Stowe, Chair of Collaborative Piano, at least four weeks before the scheduled audition.\nApplicants may bring their own vocalists and instrumentalists, or may request to perform with collaborative partners from NEC.\nPlease prepare all 3 categories:\n- Vocal repertoire (all high keys):\n- › Schubert “Frühlingstraum” (from Winterreise)\n- › Brahms “Botschaft”\n- › Debussy “Il pleure dans mon coeur”\n- › Barber “St. Ita’s Vision”\n- One of the following sonatas (complete):\n- › Beethoven Violin Sonata No. 7 in C minor (Op. 30, No. 2)\n- › Beethoven Violin Sonata No. 5 in F Major (Op. 24)\n- › Beethoven Cello Sonata No. 3 in A Major (Op. 69)\n- › Beethoven Cello Sonata No. 4 in C Major (Op. 102, No. 1)\n- Brahms Violin Sonata No. 2 in A Major (Op. 100), first movement only OR Brahms Violin Sonata No. 3 in D Minor (Op. 108), first movement only\n## Collaborative Piano audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试 · 声乐方向（歌剧侧重）",
            "ten": "Live audition · Vocal Specialization (Opera Emphasis)",
            "zh": "- 五组各选一首：\n- › 理查·施特劳斯：《阿里阿德涅在纳克索斯》“Sein wir wieder gut”（至排练号 117）或《玫瑰骑士》“Wie du warst”（自排练号 14）或“Ich bin Euer Liebden”\n- › 普契尼《艺术家的生涯》：第三幕四重唱“Dunque è proprio finita”至幕终，或第四幕开头至鲁道夫与马切洛二重唱结束\n- › 莫扎特《费加罗的婚礼》：第 5 首“Via resti servita”或第 16 首“Esci omai garzon malnato”至苏珊娜上场（须能边弹边唱任一声部）\n- › 德彪西《被遗忘的小咏叹调》：“Il pleure dans mon coeur”或“Green”\n- › 理查·施特劳斯：《明天》Op. 27 No. 4 或《万灵节》Op. 10 No. 8",
            "en": "Choose one selection from each of the following five groups:\n- Richard Strauss: “Sein wir wieder gut” from Ariadne auf Naxos (through rehearsal 117) OR “Wie du warst” from Der Rosenkavalier (starting from rehearsal 14) OR “Ich bin Euer Liebden” from Der Rosenkavalier\n- Puccini, La Bohème: “Dunque è proprio finita” (Act III quartet through end of act) OR Opening of Act IV though the end of Rodolfo & Marcello Duet\n- Mozart, Le Nozze di Figaro: No. 5 “Via resti servita” OR No. 16, “Esci omai garzon malnato” until Susanna’s entrance (Applicant should be prepared to sing either vocal part while playing)\n- Debussy, from Ariettes oubliées: “Il pleure dans mon coeur” OR “Green”\n- Richard Strauss, “Morgen!” Op. 27, No. 4 OR “Allerseelen” Op 10, No. 8",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · 钢琴伴奏（代替现场；2 月 1 日截止）",
            "ten": "Recorded audition · Collaborative Piano",
            "zh": "- 一段至少 **30 分钟**的二重奏曲目视频，风格多样，须同时有钢琴-器乐和钢琴-声乐作品\n- 钢琴-器乐至少 20 分钟，其中至少一首（或一个乐章）为古典时期作品\n- 钢琴-声乐（艺术歌曲）至少 10 分钟，风格多样\n- 现场考试曲目可作参考，但录像考试不强制使用",
            "en": "Submit a video of at least 30 minutes of duo repertoire, including a variety of musical styles. Both piano-instrumental and piano-vocal works are required.\n- 20 minutes (minimum) of the recording should consist of piano-instrumental repertoire. At least one piece or movement should be from the Classical period.\n- 10 minutes (minimum) of the recording should consist of piano-vocal repertoire (art songs), showing a variety of styles.\nWhen choosing repertoire, applicants may find it helpful to refer to the requirements for live auditions listed above. These pieces are not required for recorded auditions, but may be used as a guide.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试 · 声乐方向（歌剧侧重）",
            "ten": "Recorded audition · Vocal Specialization (Opera Emphasis)",
            "zh": "## 歌剧选段\n- 莫扎特《费加罗的婚礼》第 5 首“Via resti servita”：边弹边唱马切林娜声部，就像为学苏珊娜角色的女高音录练习带\n- 多尼采蒂《唐·帕斯夸莱》“Quel guardo il cavaliere”：完整前奏，补足钢琴缩谱中可能缺少的乐队声部\n- 普契尼《艺术家的生涯》第一幕：开头至排练号 6（科林上场），只在乐队休止时唱声乐声部\n## 艺术歌曲（须与歌手合作，不能自弹自唱）\n- 德彪西“Il pleure dans mon coeur”或“Green”\n- 理查·施特劳斯《明天》Op. 27 No. 4 或《万灵节》Op. 10 No. 8\n- 找不到女高音或男高音时，可换成两首同样对比的歌曲与歌手合作",
            "en": "OPERA EXCERPTS\n- Mozart, “Via resti servita” (No. 5) from Le nozze di Figaro — play while singing the Marcellina line as though you were making a recording for a soprano studying the role of Susanna\n- Donizetti, “Quel guardo il cavaliere” from Don Pasquale — full introduction, supplying orchestral material that may not be accounted for in the piano/vocal score\n- Puccini, La Bohème, Act I — opening until rehearsal 6 (Colline’s entrance), singing vocal lines only when orchestra is tacet\nSONGS\n- Debussy, “Il pleure dans mon coeur” OR “Green” from Ariettes oublieés\n- Richard Strauss, “Morgen!” Op. 27, No. 4 OR “Allerseelen” Op 10, No. 8\nIf you are unable to find a soprano or tenor for these two songs, you may submit two different, similarly contrasting songs with a singer. These selections must demonstrate your work with a singer, rather than accompanying your own singing.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "DMA 钢琴伴奏页面没有“Recorded Auditions”部分，按官网理解须现场考。",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-collab-dma",
        "level": "PG",
        "majors": [
          "collab"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "DMA Collaborative Piano",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 从下方四组现场曲目中各选一首，合计录 30 分钟",
            "en": "Applicants should prepare a prescreening recording with 30 minutes of music selected from the live audition repertoire for doctoral candidates listed below. Please choose a selection from each of the four categories.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（2027 年 2 月 15–16 日）",
            "ten": "Live audition",
            "zh": "- 四组各选一项：\n- › 贝多芬奏鸣曲选一首完整（小提琴第七 Op. 30 No. 2、第五 Op. 24、大提琴第三 Op. 69、第四 Op. 102 No. 1），或舒伯特四首歌（高调，须全部准备）：《在水上歌唱》《缪斯之子》《春天里》《苏莱卡 I》\n- › 勃拉姆斯第二小提琴奏鸣曲 Op. 100 或第三 Op. 108，或勃拉姆斯四首歌（高调，全部准备）：《五月之夜》Op. 43、《口信》Op. 47、《如旋律般萦绕》Op. 105、《小夜曲》Op. 106\n- › 弗朗克小提琴奏鸣曲，或福雷第一小提琴奏鸣曲 A 大调 Op. 13，或德彪西《被遗忘的小咏叹调》（高调，全套）\n- › 欣德米特中提琴与钢琴奏鸣曲 Op. 11 No. 4，或巴伯《隐士之歌》（高调，全套）\n- DMA 现场晋级者考试次日参加乐理、音乐史各 3 小时笔试",
            "en": "Choose one selection from each of the following 4 groups:\n- One of the following Beethoven sonatas (complete): Beethoven Violin Sonata No. 7 in C minor (Op. 30, No. 2); Beethoven Violin Sonata No. 5 in F Major (Op. 24); Beethoven Cello Sonata No. 3 in A Major (Op. 69); Beethoven Cello Sonata No. 4 in C Major (Op. 102, No. 1) OR Schubert songs (high keys; prepare complete list): “Auf dem Wasser zu singen”; “Der Musensohn”; “Im Frühling”; “Suleika 1”\n- Brahms Violin Sonata No. 2 in A Major (op. 100) OR Brahms Violin Sonata No. 3 in D minor (op. 108) OR Brahms songs (high keys; prepare complete list): “Die Mainacht” (op. 43); “Botschaft” (op. 47); “Wie Melodien zieht es mir” (op. 105); “Ständchen” (op. 106)\n- Franck Violin Sonata OR Fauré Violin Sonata No. 1 in A major, Op. 13 OR Debussy Ariettes oubliées (high keys; complete cycle)\n- Hindemith Sonata for Viola and Piano, op. 11, no 4. OR Barber Hermit Songs (high keys; complete cycle)\nDMA applicants who advance from the live auditions will sit for a three-hour exam in music theory and a three-hour exam in music history the day after their audition.\n## Collaborative Piano audition dates (Fall 2027)\n- Monday, February 15, 2027\n- Tuesday, February 16, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Jazz Studies（爵士，含爵士声乐 Jazz Voice）。研究生爵士页面写最终录像截止 2 月 3 日，而招生日程写 2 月 1 日 ⚠️存疑，建议按 2 月 1 日准备；本科爵士页面未写录像截止日。",
        "updated": "2026-10-17",
        "id": "nec-aud-jazz",
        "level": "ALL",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Jazz Studies – Performance · BM / MM / GD / GPC / DMA",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/undergraduate-programs/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "all",
            "t": "项目说明",
            "ten": "About the program",
            "zh": "- **Jazz Studies – Concentration in Performance**：本科 BM、研究生 MM 均开设，DMA 的 Performance 方向包含爵士\n- 招生考试日期中有 Jazz Voice（爵士声乐）、爵士钢琴、贝斯、吉他、鼓、萨克斯、铜管、小提琴及“非传统乐器”\n- 本科、MM、GD / GPC、DMA 页面要求基本相同（本科第二首为“对比曲目”，研究生为“另一首自选”）",
            "en": "Bachelor of Music majors include: Jazz Studies – Concentration in Performance. Master of Music programs include: Jazz Studies – Concentration in Performance. Doctor of Musical Arts: Performance (including all areas of solo performance, Collaborative Piano, Contemporary Musical Arts and Jazz)",
            "enType": "summary"
          },
          {
            "k": "pre",
            "t": "第一轮 · 预审录像（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 录两首对比曲目，边唱 / 奏边即兴：一首布鲁斯或爵士标准曲 + 一首自选（另一首标准曲、原创或爵士作品）\n- 最好有一位或多位乐手现场合奏；做不到可用伴奏音轨\n- 欢迎附上原创音乐录音和自己制作的音乐",
            "en": "Record yourself singing/playing and improvising on two contrasting pieces: a blues or jazz standard as well as a second piece of your choice (another standard, original or jazz composition). We prefer that the two submissions include one or more musicians playing with you live. If that is not possible, play-along accompaniment is allowed. We welcome additional materials, including recordings of original music, and music you have produced.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 NEC，按乐器分日）",
            "ten": "Final audition (live at NEC)",
            "zh": "- 背谱并即兴：一首爵士标准曲 + 一首对比曲目（研究生：另一首自选）；须与预审曲目不同\n- 学校提供钢琴、贝斯、鼓节奏组；考生须带 3 份 lead sheet\n- 另考和弦辨认、模唱 / 模奏旋律乐句、视奏\n- 爵士声乐考试日：2027 年 2 月 13 日",
            "en": "All applicants invited for live auditions should be prepared to perform from memory and improvise on the following:\n- One jazz standard\n- (Undergraduate) One contrasting piece of your choice\n- (Graduate) One additional piece of your choice\nPieces performed for the live audition should differ from those included on the prescreening recording. A rhythm section including piano, bass, and drums will be provided for live auditions. Applicants must provide 3 lead sheets for the musicians. You will also be asked to identify chords, sing and play back melodic phrases, and sight-read.\nNEC encourages applicants to submit diverse repertoire, including works composed by women, people from historically underrepresented racial/ethnic groups, and/or musicians from one’s own cultural background.\n## Jazz audition dates (Fall 2027)\n- Jazz Voice: Saturday, February 13, 2027\n- Jazz Piano: Tuesday, February 16, 2027\n- Jazz Bass and Guitar: Sunday, February 7, 2027\n- Jazz Drums and Percussion: Sunday, February 14, 2027\n- Jazz Saxophone: Monday, February 15, 2027\n- Jazz Brass: Sunday, February 21, 2027\n- Jazz Violin: Sunday, February 21, 2027\n- Jazz Non-Traditional Instruments: An audition date will be arranged with qualifying applicants after prescreening.",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（视频；代替现场）",
            "ten": "Recorded audition (video only)",
            "zh": "- 选录像考试的也须先交预审；通过预审后受邀提交最终录像\n- 一首爵士标准曲 + 一首对比曲目（研究生：另一首自选），须与预审不同；须用现场节奏组录制\n- 截止：研究生页面写 **2 月 3 日** ⚠️（招生日程写 2 月 1 日）",
            "en": "Applicants who choose to submit final recorded auditions must still submit prescreening requirements as part of the online application. Applicants who pass the prescreening round will be invited to submit a final recorded audition. Final recorded auditions are due by February 3, and all other application and supporting materials, including prescreening, are due by December 1. We will not review recordings submitted without a completed application.\n- One jazz standard\n- (Undergraduate) One contrasting piece of your choice\n- (Graduate) One additional piece of your choice\n- Pieces performed for final auditions should differ from those included on the prescreening recording.\n- A live rhythm section should be used for the recorded audition.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "CMA 不是流行音乐专业，而是面向作曲者、演奏者和即兴者的跨风格当代音乐专业（官网强调听觉训练、技术、跨学科合作和世界各地的即兴传统），考试要求“再创作 + 原创”，最接近词曲创作 / 流行演唱演奏的学生可作参考。CMA 录像不要求一镜到底。",
        "updated": "2026-10-17",
        "id": "nec-aud-cma",
        "level": "ALL",
        "majors": [
          "popvoice",
          "popinst",
          "songwriting"
        ],
        "cat": "audition",
        "order": 4,
        "prog": "Contemporary Musical Arts (CMA) · BM / MM / GD / GPC / DMA（相近方向）",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/the-college/departments/contemporary-musical-arts/",
          "https://necmusic.edu/admissions/degree-programs/undergraduate-programs/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "all",
            "t": "项目说明",
            "ten": "About CMA",
            "zh": "- **CMA**：作曲者、演奏者与即兴者的社群，强调听觉训练、技术、概念、跨学科合作，以及美国和世界各地多种即兴传统；本科 BM、MM、GD、DMA 均开设\n- 申请需另写一篇 CMA 短文（选择 CMA 的原因、个人风格的影响与动机）",
            "en": "Contemporary Musical Arts at New England Conservatory brings together a diverse group of the world’s finest young artists in a setting where they can grow as a community of composers, performers, and improvisers, learning from each other and from accomplished faculty.\nWith an emphasis on ear training, technique, conceptual ideas, interdisciplinary collaboration, and a wide range of improvisational traditions from the United States and around the world, the CMA program is at the forefront of groundbreaking music, innovation, and artistry.",
            "enType": "original"
          },
          {
            "k": [
              "pre",
              "live",
              "rec"
            ],
            "t": "考试曲目（预审与最终考试相同；最终录像须换曲目）",
            "ten": "Prescreening and final audition repertoire",
            "zh": "- **两首对比作品**：\n- › 一首对现有作品的“再创作”（re-composition）：体现个人风格，你须是主要独奏、编曲或音乐总监；“现有作品”可以是任何非你本人创作的作品，包括传统音乐、任何风格流派或影响你的艺术家的作品\n- › 一首原创作品，**或**第二首再创作，须与第一首形成对比（如第一首基于巴赫赋格即兴，第二首应取材非古典曲目，换不同律动、节奏感、风格、流派）\n- 不能交两首原创；必须有一首体现你与既有作品或传统的关联\n- 要能听出你如何建立节奏律动（任何风格）\n- CMA 录像**不要求一镜到底**（其他专业须一镜到底）",
            "en": "Applicants should perform two contrasting pieces:\n- A re-composition of an existing piece. This piece should express your personal musical style and you should take a leadership role in the piece as the primary soloist, arranger, and/or musical director. An “existing piece” includes any work or composition that was not written by you; this can extend to traditional music, compositions from any style or genre, or works by artists who have influenced you.\n- An original composition OR a second re-composition, that is a contrast from your first submission (e.g., if your first submission is your improvisation based on a J.S. Bach fugue, the second piece should be something drawing on non-classical repertoire; consider different grooves/pulses/rhythmic feels/styles/genres.)\n- It is important that we hear how you create a rhythmic groove (in any style) as rhythmic, melodic, and harmonic work are all important parts of our curriculum.\n- Please do not submit two original compositions. One piece must show your engagement with a pre-existing work or tradition.\nEach piece or movement must be performed in a single, unedited take (with the exception of Contemporary Musical Arts recordings).",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试附加项（2027 年 2 月 7 日或 13 日）",
            "ten": "Final auditions only",
            "zh": "- 除演奏曲目外，须模唱 / 模奏短乐句，并在简短和声进行上用人声和乐器即兴\n- 鼓手须展示多种律动；器乐考生须展示作为乐队成员的功能性演奏（如贝斯即兴低音线、吉他或钢琴做节奏伴奏）\n- 学校按需提供钢琴、贝斯、鼓节奏组\n- 所有考生另有面谈和听觉技能测试（音程与和弦辨认、长段旋律与节奏记忆）\n- **DMA 不接受最终录像考试**",
            "en": "- In addition to the performed pieces, live audition applicants will be asked to sing and play back brief musical phrases and improvise vocally and instrumentally on brief harmonic progressions. Drummers will be asked to demonstrate ability to play in various grooves. Instrumentalists will be asked to demonstrate ability to perform as functional ensemble musicians (for example, bassists might improvise bass lines and guitarists or pianists might provide rhythmic accompaniment).\n- A rhythm section (consisting of piano, bass, and drums) will be provided to assist with your live audition as needed.\n- The audition process for all applicants will also include an interview and an aural skills test (including interval and chord identification, long-term melodic and rhythmic retention).\n- (DMA) Please note we do not allow recorded final auditions.\n## Contemporary Musical Arts audition dates (Fall 2027)\n- Sunday, February 7, 2027\n- Saturday, February 13, 2027",
            "enType": "original"
          },
          {
            "k": "rec",
            "t": "最终录像考试（视频；BM / MM / GD / GPC；2 月 1 日截止）",
            "ten": "Recorded audition (video only; not DMA)",
            "zh": "- 选录像考试的也须先交预审；通过预审后受邀提交最终录像\n- 曲目要求同现场，但须与预审曲目不同\n- **2 月 1 日**截止；录像考试者的面谈和听觉测试通过 Zoom 进行",
            "en": "Applicants who choose to submit a final recorded audition must still submit prescreening videos as part of the online application. Applicants who pass the prescreening round will be invited to submit a final video audition recording. Repertoire requirements for the final video audition recording are the same as those for live auditions, however repertoire chosen should differ from what was submitted for prescreening. Final audition video recordings are due by February 1, and all other application and supporting materials, including prescreening, are due by December 1. No recording will be reviewed without a completed application. Applicants being considered for admission by final recorded audition will be interviewed and given an aural skills test by Zoom.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "nec",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "nec-pg-aud-ad-jazzcma",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst",
          "popvoice",
          "popinst",
          "songwriting"
        ],
        "cat": "audition",
        "order": 4,
        "prog": "Artist Diploma (Institute for Concert Artists) · Jazz / CMA（CMA 为流行方向的相近方向）",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://necmusic.edu/admissions/audition-requirements/",
          "https://necmusic.edu/admissions/audition-dates/",
          "https://necmusic.edu/admissions/degree-programs/graduate-programs/"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "第一轮 · 预审作品集（12 月 1 日截止）",
            "ten": "Round 1 · Prescreening (due December 1)",
            "zh": "- 所有 AD 申请者（含 NEC 在读生和校友）都须交预审视频；文件编号并标注作曲者、作品名；视频中申请人须光线充足、清楚可见；录音应聚焦申请人本人，除非作品构思需要，不要有大段他人演奏 / 演唱\n- 一份 **15–20 分钟、至少 4 首**的作品集，展示艺术广度并表达个人艺术主张；原创、再创作、编曲均可，至少一首体现与既有作品或传统的关联；建议至少一首为现场演出视频（制作完成的非视频作品也可提交）\n- 一段不超过 3 分钟的视频，说明为什么选这套曲目、如何体现你的艺术目标与价值观",
            "en": "Video prescreening recordings are required of all Artist Diploma (Institute for Concert Artists) applicants, including NEC students and alumni.. Recordings must be uploaded as digital files to our online application by December 1, and must be produced in accordance with the following guidelines:\n- All tracks must be clearly numbered and labeled with composer’s name, title of work.\n- For video, the applicant should be clearly lit and visible.\n- Recordings should focus on the applicant’s artistry and not include long portions of other players/singers, unless it reflects a key compositional aspect of your work.\nPlease submit:\n- A compelling 15-20 minute portfolio with at least 4 pieces, showcasing your artistic range and that makes a personal artistic statement. We want to hear your best work. We welcome originals, recompositions, and/or arrangements. Include at least one piece that shows your engagement with a pre-existing work or tradition. Works should be recorded and submitted as separate videos or tracks. If you have a produced piece that is not video, you may submit it. However, it is recommended that applicants submit at least one piece that is a live video performance.\n- A short video (no more than 3 minutes) telling us about why you chose this musical program to submit as your prescreening and how it reflects your artistic purpose/values.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "决赛现场考试（Jordan Hall；AD Jazz/CMA 考试日 2027 年 2 月 17 日）",
            "ten": "Live audition (Jordan Hall)",
            "zh": "- 一套 **15 分钟**、风格对比的作品，展示艺术广度和个人主张；原创、再创作、编曲均可，至少一首体现与既有作品或传统的关联；**须与预审曲目不同**\n- 入围者在 Jordan Hall 面对外部业界人士评委现场演出\n- 学校可按需提供钢琴、贝斯、鼓节奏组；自带乐手须联系招生顾问；可能被要求与节奏组或老师现场合作或回答面谈问题\n- AD：全额学费奖学金 + 每年 10,000 美元津贴",
            "en": "- Perform a compelling 15-minute set of contrasting works showcasing your artistic range and that makes a personal artistic statement. We want to hear your best work. We welcome originals, recompositions, and/or arrangements. Include at least one piece that shows your engagement with a pre-existing work or tradition.\nThis set should be different from what was submitted for pre-screening.\nFinalists audition live in Jordan Hall before a jury consisting of external industry colleagues.\n- A rhythm section (consisting of piano, bass, and drums) will be provided to assist with your live audition upon request.\n- If you plan to bring additional players with you, please contact your admission counselor.\nYou may be additionally asked to engage with a rhythm section or faculty at the audition musically or through interview questions.\nICA artists receive a full-tuition scholarship, $10,000 annual stipend, and are eligible for travel and project support.\n## Artist Diploma audition dates (Fall 2027)\n- AD Jazz/CMA: Wednesday, February 17, 2027",
            "enType": "original"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "申报专业时间官网三处写法不一致：申请步骤页（How to Apply）“after your second or third semester”，FAQ “until the end of your second semester”，各系专业页（钢琴、弦乐、贝斯、声乐等）“by your third semester”；以入学后注册处通知为准。",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "Bachelor of Music · Professional Diploma · BA（入学不分专业，适用全部本科专业）",
        "zh": "## 本科项目\n- 可申请：**Bachelor of Music（BM）**、**Professional Diploma（专业文凭）**、**BA in Black Music and Culture**（须考试）、**BA in Music Industry Leadership and Innovation**（不考试、不要求乐器能力）；**只能申请其中一个项目**\n- BM 可夏季、秋季、春季入学；BA 只在秋季招生\n- BM 专业：Black Music and Culture、Composition、Contemporary Writing and Production、Electronic Production and Design、Film and Media Scoring、Game and Interactive Media Scoring、Global Jazz Performance、Independent Recording and Production、Jazz Composition、Music Business/Management、Music Education、Music Production and Engineering、Music Therapy、Performance、Professional Music、Songwriting\n- Professional Diploma 几乎全部是音乐课程（含通识课）；音乐商业、音乐治疗、音乐教育专业不设文凭；在读期间满足学业要求可转为学位\n## 入学不分专业（特殊情况）\n- **所有学生入学时都没有专业**，任何专业都不能提前录取；入学开始学习后才申请专业\n- 申请表里选的专业**不算申报**；录取后再申报专业。申报时间官网三处写法不一：申请步骤页写“第二或第三学期后”，FAQ 写“第二学期结束前不必申报”，各系专业页写“第三学期前须申报” ⚠️存疑\n- 部分专业入学后须另行申请或考试（如 Music Production and Engineering、Electronic Production and Design、Global Jazz Performance、Performance 的部分乐器），见各专业“入学后申报条件”条目\n- 主修乐器（principal instrument）：申请时选定，是学习重点和考试所用乐器；可选贝斯、铜管、电子数字乐器（EDI）、吉他、打击乐、钢琴（含 Hammond 风琴）、弦乐、声乐、木管\n## 申请材料\n- 高中成绩单或 GED（如有大学经历另交大学成绩单），全部须为英文\n- **国际学生**（在美国 / 加拿大以外读高中或大学）：不要直接寄成绩单，须由认证机构出具**逐课程（course-by-course）含成绩**的认证报告，由机构直接寄给 Berklee；官网推荐 The Evaluation Company（原 SpanTran）和 Educational Credential Evaluators（ECE）；IB 文凭学生免认证\n- **不要求文书、个人陈述、SAT / ACT**（不看标化成绩）；BM 与 BA Black Music and Culture 申请者不要求提交补充材料\n- 可选材料：推荐信（最多两封）、演奏视频、个人短文；可表明对 Harvard-Berklee 联合项目或第一年在西班牙瓦伦西亚校区就读（First Year Abroad）的兴趣\n- GPA 可自报，非必填，官网建议填写\n- 不接受 Common App",
        "en": "Berklee College of Music admits new Bachelor of Music (BM) students in summer, fall, and spring. Bachelor of Arts (BA) programs enroll a new class once per year in the fall. Apply to either the BM or the BA program (not both).\nYou may apply to the Bachelor of Music, Bachelor of Arts in Black Music and Culture, Bachelor of Arts in Music Industry Leadership and Innovation, or Professional Diploma program.\n## Bachelor of Music: Majors\n- Black Music and Culture\n- Composition\n- Contemporary Writing and Production\n- Electronic Production and Design\n- Film and Media Scoring\n- Game and Interactive Media Scoring\n- Global Jazz Performance\n- Independent Recording and Production\n- Jazz Composition\n- Music Business/ Management\n- Music Education\n- Music Production and Engineering\n- Music Therapy\n- Performance\n- Professional Music\n- Songwriting\n## Music Degrees and Diplomas\nThe professional diploma program is almost entirely devoted to the study of music. It includes liberal arts courses and is not offered for music business, music therapy, and music education majors. If accepted to the diploma program, you can switch to the degree program while enrolled at Berklee College of Music if you meet certain academic requirements.\nIn Black Music and Culture, you’ll train to become a Black music scholar and versatile musician while building a strong foundation through Berklee’s core curriculum; an audition is required for this program. In Music Industry Leadership and Innovation, you’ll transform your passion for music into strategic leadership; no audition or instrument proficiency is required.\n## Do I have to declare a major when I apply?\nAll students enter Berklee with no major, as there is no advance enrollment process for any major. Students apply to a major only after they have begun their studies at Berklee.\nFor Bachelor of Music applicants, choosing an academic major in your application does not act as a declaration. If admitted, you’ll declare your major after your second or third semester.\nIf you are applying to the Bachelor of Music program, you do not need to declare a major until the end of your second semester.\nAs an enrolled Berklee College of Music undergraduate student, you will be required to declare a major field of study by your third semester.\n## Principal Instruments\nSelect your principal instrument, which will be the focus of your studies and the instrument with which you audition.\nAs an undergraduate student pursuing a Bachelor of Music degree, you must declare one principal instrument on which you will advance your proficiency through private instruction, ensembles, and instrumental labs.\n## Transcripts and Supplemental Materials\nSubmit an official copy of your high school transcript or GED and, if applicable, any college transcripts. All documentation must be provided in English.\nApplicants outside the US and Canada are required to submit a credential evaluation report from an accredited credential evaluation agency. Documents must be submitted to Berklee directly from a credential evaluation agency. Berklee works closely with The Evaluation Company (formerly SpanTran) and Educational Credential Evaluators, and we recommend their services. Please ask for a course-by-course evaluation with grades.\nAny applicant who is enrolled in or has graduated from an international baccalaureate (IB) diploma school with an IB diploma is exempt from submitting documents through a credential evaluator.\nBerklee does not require essays, personal statements, or standardized test (e.g., SAT/ACT) scores.\nBachelor of Music and Bachelor of Arts in Black Music and Culture applicants are not required to submit supplemental materials to complete their application.\nThese optional materials help us further understand your artistic and academic progress and goals:\n- Letters of recommendation (up to two)\n- Videos of your musical abilities\n- Personal essay\n- Indicate interest in the Harvard-Berklee Joint Studies Program\n- Indicate interest in beginning your studies on our Valencia, Spain, campus in the First Year Abroad program\nYou may submit your current Grade Point Average (GPA) as a part of your application, even if it might change later in the school year. This field is not required for the submission of your application, but it is recommended.\nPlease note that Berklee College of Music does not accept the Common App.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/deadlines",
          "https://college.berklee.edu/admissions/undergraduate/how-to-apply",
          "https://college.berklee.edu/majors",
          "https://college.berklee.edu/undergraduate/berklee-boston",
          "https://college.berklee.edu/electronic-production-design/applying-electronic-production-and-design-major",
          "https://college.berklee.edu/piano/bachelor-of-music-in-performance-piano",
          "https://college.berklee.edu/principal-instruments",
          "https://college.berklee.edu/admissions/undergraduate/international",
          "https://college.berklee.edu/admissions/undergraduate/supportingmaterials"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Berklee 没有古典演奏专业，钢琴、声乐、弦乐、低音提琴按 Chris 的要求作为“相近方向”显示（以主修乐器身份读 Performance 等专业）。低音提琴对应官网的 Acoustic Bass，官网未直接写 double bass。",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-perf",
        "level": "UG",
        "majors": [
          "popvoice",
          "popinst",
          "jazzvoice",
          "jazzinst",
          "piano",
          "voice",
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Performance / Global Jazz Performance · 入学后申报专业条件（入学录取不分专业）",
        "zh": "- Performance 专业须选定主修乐器（贝斯、铜管、EDI、吉他、打击乐、钢琴、弦乐、声乐、木管）；通过私课（期末按能力考核）、乐团、器乐 / 声乐 lab 和表演课程学习；毕业须完成含**毕业独奏会**的演奏作品集\n- 申报条件“见各乐器要求”，入学后（第二 / 第三学期）按乐器办理：\n- › **声乐**：已修完 PIVC-111 并在修 PIVC-112；总 GPA 2.7，且表演类课程（私课、lab / 乐团、练耳）GPA 2.7；完成一个线上说明模块；可能被要求参加声乐系考试 / 面谈\n- › **钢琴**：修完 PIPN-111 和 PIPN-112\n- › **弦乐**（小提琴、中提琴、大提琴等）：须参加弦乐系考试 / 面谈\n- › **贝斯**（Acoustic Bass / Electric Bass）：修完 PIBS-111 和 PIBS-112；表演核心课程 GPA 2.7；参加贝斯系考试与面谈\n- › **吉他**：参加吉他系短考与面谈——准备 5 分钟曲目，可独奏、配预录伴奏或二重奏 / 三重奏（贝斯和鼓，乐手自备）；评估节奏、音准、音色、触键、完成度和整体音乐性，可能要求音阶、和弦等\n- **Global Jazz Performance**（BM）：只能通过考试进入，最晚在第二或第三学期参加 Berklee Global Jazz Institute 的考试\n- 古典方向（相近方向）说明：专业列表中没有古典演奏专业；钢琴、声乐、小提琴、中提琴、大提琴可作为主修乐器，在 Performance 等专业学习。低音提琴按官网乐器名对应 Acoustic Bass（官网未出现 double bass 字样）",
        "en": "## Bachelor of Music in Performance\nAs a student majoring in performance, you will declare a principal instrument.\nThe performance program will teach you skills, concepts, and methodology sufficient to demonstrate a level of proficiency on your principal instrument typical of that generally required in professional performance. This is achieved through private lessons, which include proficiency-based final exams, ensembles, instrumental or vocal labs, and performance studies classes.\nTo demonstrate mastery of these skills, you will complete a performance portfolio, including a senior recital, that typifies current professional performance standards.\nEntrance Requirements\nSee individual requirements for each instrument.\n## Voice\nEnrolled Berklee College of Music undergraduate students are required to declare a major field of study by their third semester. To declare this major, students must have successfully completed PIVC-111 and be enrolled in PIVC-112.\nStudents must have a cumulative overall GPA of 2.7, as well as a GPA of 2.7 in their performance courses (private instruction, labs/ensembles, and ear training).\nStudents must complete an online informational module before being accepted into the major.\nStudents may be asked to complete an audition/interview through the Voice Department.\n## Piano\nAs an enrolled Berklee College of Music undergraduate student, you will be required to declare a major field of study by your third semester.\nTo declare this major, you must have successfully completed PIPN-111 and PIPN-112.\n## Strings\nYou will be asked to complete an audition/interview through the String Department to assess potential for success as a performance major.\n## Bass\nTo declare this major, you must have successfully completed PIBS-111 and PIBS-112.\nYou must have a cumulative GPA of 2.7 in your performance core courses (private instruction, labs/ensembles, and ear training), and you will be asked to complete an audition and interview through the Bass Department to assess your potential for success as a performance major.\n## Guitar\nAs a second or third semester student declaring performance as your major, you will be asked to participate in a short audition and interview with the Guitar Department faculty. Details about this process include the following:\n- For the audition, you will be asked to perform five minutes of prepared music.\n- Regarding format, you may choose to perform solo guitar, playing with a pre-recorded play-along track, or in a duo or trio (bass and drums)—you will provide the accompanying musicians.\n- You will be evaluated on your potential to be an effective participant in the performance major, and criteria will include time, intonation, tone, touch, execution, and overall musicality. During this audition process, you may be asked to perform some scales, chords, and so on, commensurate with your level of study.\n## Global Jazz Performance\nEntrance to this major is by audition only. Students should audition with the Berklee Global Jazz Institute in their second or third semester at the latest.\n## Principal Instruments\nBass: Instruments: Acoustic Bass, Electric Bass\nPiano: Instruments: Piano (Acoustic), Hammond Organ\nStrings: Instruments: Acoustic Strings, Banjo, Cello, Mandolin, Harp, Viola, Violin",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/undergraduate/bachelor-of-music-in-performance",
          "https://college.berklee.edu/voice/bachelor-of-music-in-performance-voice",
          "https://college.berklee.edu/piano/bachelor-of-music-in-performance-piano",
          "https://college.berklee.edu/strings/bachelor-of-music-in-performance-strings",
          "https://college.berklee.edu/bass/bachelor-of-music-in-performance-bass",
          "https://college.berklee.edu/guitar/bachelor-of-music-in-performance-guitar",
          "https://college.berklee.edu/professional-performance/bachelor-of-music-in-global-jazz-performance",
          "https://college.berklee.edu/principal-instruments"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-songwriting",
        "level": "UG",
        "majors": [
          "songwriting"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Songwriting · 入学后申报专业条件（入学录取不分专业）",
        "zh": "- 申报 Songwriting 专业**没有额外入学要求**，按注册处常规流程申报即可\n- 专业要求 31 学分（21 学分专业核心 + 10 学分方向课），加上 BM 必修核心音乐课 41 学分、通识课 40 学分、自选课 8 学分，共 120 学分\n- 申请考试时：以作曲 / 词曲创作为主的申请者可在主修乐器上演奏原创（见统一考试条目）；创作型歌手须在乐器和声乐中二选一作为考核乐器",
        "en": "## Entrance Requirements\nThere are no entrance requirements to declare the songwriting major. Please follow the regular declaration of major process as outlined by the Registrar's Office.\n## Curriculum and Courses\nThere are 31 required credits specific to this major (21 major core credits, and 10 songwriting track credits) in addition to the B.M. required core music courses (41 credits), liberal arts courses (40 credits), and general electives (8 credits) for a degree total of 120 credits.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/songwriting/bachelor-of-music-in-songwriting",
          "https://college.berklee.edu/admissions/undergraduate/audition"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-production",
        "level": "UG",
        "majors": [
          "production"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Music Production and Engineering / Independent Recording and Production / Contemporary Writing and Production · 入学后申报专业条件",
        "zh": "## Music Production and Engineering（MP&E）\n- **只能申请进入、竞争性录取**：依据音乐能力、以往学业记录和对专业的热情\n- 每学期初在线接受申请，学生**通常在入校第二学期申请**\n- 申请两步：在线书面申请（一组简答短文）+ **最长 5 分钟**的视频回答指定问题；由 MP&E 选拔委员会审核，下学期选课前邮件通知结果\n- 前提：须是 Berklee 在读生，已在校学习至少一个学期或有至少 12 个转入学分；打算申请者最晚第二学期选修 MP-113\n- 申请时在表中表明意向的学生，招生办会寄送详细说明\n## Independent Recording and Production（IRP）\n- 打算申报者最晚第二学期选修 MP-113，按注册处常规流程申报\n- 须自购指定硬件和软件\n## Contemporary Writing and Production（CWP）\n- 申报后须在 MTEC-111 / MTEC-122、AR-111 / AR-123、HR-112 / HR-114 每门取得 B 或以上才能留在专业",
        "en": "## Music Production and Engineering\nPlease review these frequently asked questions to learn more about applying to the MP&E major. Prospective students indicating preference for this major will be sent detailed information by the Office of Admissions.\nDue to the rigor and popularity of the program, admission to the MP&E major is by application only. Acceptance is competitive and decisions are based on musicianship, prior academic record, and demonstrated passion for the craft.\nApplications are accepted online at the beginning of fall and spring semesters, and students typically apply during their second semester on campus.\nThe application is a two-step process that includes:\n- submission of a written online application consisting of a series of short-answer essays; and\n- a five-minute (maximum) video responding to selected prompts.\nOnce received, applications will be reviewed by the MP&E selections committee. All applicants will be notified of their decision via email prior to registration for the following semester.\nYou must be a currently enrolled Berklee College of Music student before being considered for admission to the MP&E major. Prior to applying, potential applicants must have completed at least one semester of study at the college or have a minimum of 12 transfer credits. Students intending to apply for MP&E should enroll in MP-113 no later than their second semester.\n## Independent Recording and Production\nStudents intending to declare IRP should enroll in MP-113 no later than their second semester. Follow the regular declaration of major process as outlined by the Registrar's Office (login required).\nTechnology Requirements: Please note that students majoring in independent recording and production are required to purchase specific hardware and software.\n## Contemporary Writing and Production\nStudents who have declared Contemporary Writing and Production (CWP) as their major and received a grade of B or better in each of the following classes may continue in the major:\n- MTEC-111 Introduction to Music Technology or MTEC-122 Accelerated Introduction to Music Technology\n- AR-111 Arranging 1 for Entering Students or AR-123 Arranging 1 for Continuing Students\n- HR-112 Harmony 2 or HR-114 Harmony 2 for Entering Students",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/undergraduate/music-production-and-engineering-bachelors-degree",
          "https://college.berklee.edu/mpe/bachelor-of-music-in-independent-recording-and-production",
          "https://college.berklee.edu/cwp/bachelor-of-music-in-contemporary-writing-and-production"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-musictech",
        "level": "UG",
        "majors": [
          "musictech"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Electronic Production and Design（EPD）· 入学后申报专业条件",
        "zh": "- Electronic Production and Design 是**限额专业**，单独申请：填申请表、写一篇短文、提交原创音乐（**两个代表作媒体文件**），再与系主任或全职教师面谈；全部面谈结束后由系里开会决定\n- 只能由在读生通过在线申请系统提交；秋季学期申请、次年春季进入专业，或春季学期申请、夏 / 秋季进入专业\n- 2026 年秋季的申请窗口：**2026 年 9 月 2 日至 10 月 2 日**（美东时间晚 11:59），不收迟交，且早于 MP&E 的截止\n- 专业课 33 学分；建议尽早修 LMSC-208 / LMSC-209 声学和 LMSC-261 编程入门\n- 申请考试时，用电脑 / 软件 / 硬件做音乐的申请者可报**电子数字乐器（EDI）**为主修乐器，见 EDI 考试条目",
        "en": "Electronic production and design is a capped major with a separate application process. Each student completes an application form, submits an essay and original music, and interviews with the chair or a full-time faculty member. The chair and full-time faculty have a selections meeting following the conclusion of all interviews.\nAll students enter Berklee with no major, as there is no advance enrollment process for any major. Students apply to a major only after they have begun their studies at Berklee.\nApplication to the EPD major should be made during the fall semester for admission to the major for the following spring semester, or during the spring semester for admission to the major in the following summer or fall semester. All applications and supporting materials must be submitted to the EPD office via the online application portal, which can only be accessed by enrolled students.\nThe EPD Application Portal (for Berklee students only) is open from Wednesday, September 2, 2026, until Friday, October 2, 2026, at 11:59 p.m. ET. Please submit your application before this deadline. We do not accept late applications. Please note this is earlier than the MP&E deadline.\nApplicants must submit an essay as well as two media files of their best work when applying, and then be interviewed by EPD faculty before the EPD Department decides on acceptance into the major.\nThere are 33 required credits specific to this major in addition to the B.M. required core music courses (41 credits), liberal arts courses (36 unique credits, and 3 credits that double count towards the major), and general electives (10 credits) for a degree total of 120 credits.\n*Students are strongly encouraged to register for LMSC-208 Music Acoustics or LMSC-209 Architectural Acoustics and LMSC-261 Introduction to Computer Programming as early as possible in the major",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/electronic-production-and-design/bachelor-of-music-in-electronic-production-and-design",
          "https://college.berklee.edu/electronic-production-design/applying-electronic-production-and-design-major"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "英语分数表头为 Recommended Minimum Score（建议最低分），未写是否可低于该分录取；Professional Diploma 是否适用同一标准官网未单列（页面写“applying to the degree program”）。",
        "updated": "2026-10-17",
        "id": "berklee-ug-english",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 2,
        "prog": "Bachelor of Music · Professional Diploma · BA in Black Music and Culture",
        "zh": "- 申请学位项目且母语非英语者，须提交英语成绩才算完成申请；官方成绩发邮件至 eo@berklee.edu；Berklee 签发 I-20 也需要该成绩\n- **BM 与 BA Black Music and Culture（建议最低分）**：TOEFL iBT **72**（2026 年 1 月 21 日前考试）/ 新计分制 **4**（1 月 21 日及以后）；IELTS **6.0**；Duolingo **110**；PTE Academic **48**\n- **BA in Music Industry Leadership and Innovation（音乐商业方向，不考试）**：TOEFL 100 / 新制 5；IELTS **7.0**；Duolingo 120；PTE 60\n- 官网表头写的是“建议最低分”（Recommended Minimum Score）⚠️，非“硬性最低分”；未规定雅思单项\n- 雅思：首选 Academic，也接受 General Training；**不接受 IELTS Indicator**\n- 不接受：TOEFL Special Home Edition、TOEFL Essentials、TOEFL ITP\n- **豁免**：完成 IB Diploma（不含 IB Bilingual Diploma）；或完全以英语学习满两年高中或两个学期大学；成绩单到达后由学校审核是否符合\n- 面试全部用英语进行",
        "en": "If you are applying to the degree program and your first language is not English, you are required to submit an English test score to complete your application for admission. Please email official test results to eo@berklee.edu.\nThese scores are also required for Berklee to be able to issue a Form I-20 to admitted students. An I-20 is required of all international students, regardless of F-1 visa status.\n## Bachelor of Music and Bachelor of Arts in Black Music and Culture: Recommended Minimum Score\n- TOEFL iBT: Exams taken before January 21, 2026: 72; Exams taken on or after January 21, 2026: 4\n- IELTS: 6.0\n- Duolingo English Test: 110\n- PTE Academic: 48\n## Bachelor of Arts in Music Industry Leadership and Innovation: Recommended Minimum Score\n- TOEFL iBT: Exams taken before January 21, 2026: 100; Exams taken on or after January 21, 2026: 5\n- IELTS: 7.0\n- Duolingo English Test: 120\n- PTE Academic: 60\nThe following TOEFL tests are not accepted: TOEFL Special Home Edition, TOEFL Essentials, TOEFL ITP\nThe IELTS Academic is preferred, but the General Training is also accepted. IELTS Indicator is not accepted.\n## English Language Requirement Waiver\nIf you complete an IB Diploma (excluding the IB Bilingual Diploma), your English test requirement can be waived. If you have studied for two years of high school or two semesters of college entirely in English, your requirement can also be waived. When your transcripts arrive, we will review them to see if they meet the requirements for a waiver.\nAll interviews are conducted in English.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/international",
          "https://college.berklee.edu/admissions/undergraduate/interview"
        ],
        "ielts": [
          {
            "p": "本科 BM / 专业文凭 / BA Black Music and Culture",
            "pen": "Bachelor of Music / BA in Black Music and Culture",
            "o": "6.0",
            "m": "—",
            "n": "官网为“建议最低分”，单项未规定；Academic 优先，接受 General Training，不接受 Indicator；TOEFL 72 / 新制 4；Duolingo 110；PTE 48",
            "nen": "Recommended minimum; no sub-scores stated; Academic preferred, General Training accepted, Indicator not accepted; TOEFL 72 / new scale 4; Duolingo 110; PTE 48"
          },
          {
            "p": "本科 BA in Music Industry Leadership and Innovation",
            "pen": "BA in Music Industry Leadership and Innovation",
            "o": "7.0",
            "m": "—",
            "mj": [
              "musicbiz"
            ],
            "n": "官网为“建议最低分”，单项未规定；TOEFL 100 / 新制 5；Duolingo 120；PTE 60",
            "nen": "Recommended minimum; no sub-scores stated; TOEFL 100 / new scale 5; Duolingo 120; PTE 60"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-process",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "process",
        "order": 5,
        "prog": "Fall 2027 Entry · 本科申请流程",
        "zh": "## 申请步骤\n- 在 berklee.edu/apply 建账户；选 Undergraduate（Bachelor's Degree or Professional Diploma）· Berklee Boston Undergraduate、入学学期和意向专业（意向专业不算申报）\n- 选主修乐器（即考试乐器）并回答音乐背景问题；提交后想换考试乐器须发邮件至 eo@berklee.edu\n- BM 与 BA Black Music and Culture：在申请表里**选两个考试 / 面试地点**；想线上考须把“Online”选为第一志愿\n- 提交成绩单（国际学生走认证机构）及可选材料\n- 缴 **150 美元申请费**并点击“Submit Your Application”后申请才算完成；**11 月 1 日前**申请夏季或秋季入学，申请费**减半**\n## 时间线（2027 秋季入学）\n- **2026 年 11 月 1 日**：Early Action（非约束）申请与材料截止；考试 8 月–1 月；**1 月 31 日前**出录取与资助结果\n- **2027 年 1 月 15 日**：Regular Action 申请与材料截止；考试 8 月–3 月；**3 月 31 日前**出结果\n- **5 月 1 日**：交押金确认入学\n- EA 与 RA 奖学金考虑相同；奖学金和资助结果随录取一起发\n- Berklee 夏校学员提前考试通道：申请截止 2026 年 7 月 30 日，考试 2026 年 7 月 25 日 / 8 月 1 日，10 月 15 日前出结果（截至 2026-10-17 已过）\n- 其他入学学期：2027 夏季（5 月）EA 11 月 1 日 / RA 12 月 1 日，出结果 1 月 31 日 / 3 月 1 日，押金 4 月 1 日；春季（1 月）7 月 1 日截止、9 月 15 日出结果、10 月 15 日押金；春季无 Early Action\n## 考试安排\n- 约在考试前 **4 周**收到邮件邀请；须在申请系统 Next Steps 里**立即确认**，否则名额让给其他人；确认前不要订行程\n- 地点和线上名额先到先得，可能被安排到备选地点；未按时参加可能被撤销申请\n## 录取后\n- 国际学生须办 I-20 和 F-1 签证\n- 秋季新生 5 月 1 日前交押金、5 月 5 日前申请住宿，第一学年保证校内住宿",
        "en": "Start by visiting berklee.edu/apply. Create an account using an email address you regularly check.\nSelect the Undergraduate (Bachelor's Degree or Professional Diploma), Berklee Boston Undergraduate application type, and your preferred start term.\nSelect your principal instrument, which will be the focus of your studies and the instrument with which you audition. Then, answer a few questions about your musical background.\nIf you change the instrument you wish to audition with after submitting your application form, please email eo@berklee.edu.\nApplicants will complete a live audition and interview. Please select two audition and interview locations from the dropdown menu in the application.\nTo be scheduled for an online audition and interview, you must select \"Online\" as your first location preference in your application form.\nYour application form is not considered complete until the $150 application fee is paid and you’ve clicked the “Submit Your Application” button.\nApply for the summer or fall semester by November 1 to receive 50% off your application fee.\n## Deadlines at a Glance (Fall: classes start in September)\n- Summer Programs Participants: Application due July 30, 2026; Auditions/Interviews July 25 & August 1, 2026; Admissions Decisions Issued October 15; Deposit Due May 1\n- Early Action (nonbinding): November 1; August–January; January 31; May 1\n- Regular Action: January 15; August–March; March 31; May 1\nEarly Action is nonbinding, and applicants receive the same scholarship consideration as Regular Action.\n## Summer (Classes start in May)\n- Early Action (nonbinding): November 1; August–January; January 31; April 1\n- Regular Action: December 1; August–January; March 1; April 1\n## Spring (Classes start in January)\n- Standard: July 1; March–August; September 15; October 15\nNote: The spring term does not offer Early Action; please follow the term-specific timeline below.\n## How to Schedule Your Audition and Interview\nYou will receive an email invitation with your date and time details approximately four weeks before your scheduled audition and interview.\nCertain locations and online slots fill up quickly, in which case you may be scheduled for an alternate option.\nYou must confirm your assigned audition and interview time immediately or your space will be given to another qualified applicant. Please do not make travel arrangements until you have confirmed your audition and interview assignment.\nAll applicants invited to audition are expected to attend on their scheduled date and time. Failure to do so may result in your application being withdrawn.\n## What Comes Next?\nVisa Requirements for International Students: Admitted international students must obtain an I-20 and an F-1 visa.\nFall Entering Students: New students are guaranteed on-campus housing for their first academic year when they submit their tuition deposit by May 1, apply for housing by May 5, and continue to meet all housing eligibility requirements.",
        "enType": "summary",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/how-to-apply",
          "https://college.berklee.edu/admissions/undergraduate/deadlines",
          "https://college.berklee.edu/admissions/undergraduate/auditionandinterview",
          "https://college.berklee.edu/admissions/undergraduate/audition",
          "https://college.berklee.edu/admissions/undergraduate/audition-interview-online"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网目前只有 2026–27 学年费用；2027 年秋季入学适用的 2027–28 学费待公布。",
        "updated": "2026-10-17",
        "id": "berklee-ug-fees",
        "level": "UG",
        "majors": [
          "*"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition and Related Costs 2026–2027 · Boston undergraduate (for reference)",
        "zh": "- 以下为 **2026–27 学年**费用（官网尚未公布 2027–28）\n- BM 学位学费：2026 秋季、2027 春季各 **27,010 美元 / 学期**；Professional Diploma **23,260 美元 / 学期**\n- 综合费（全日制）**800 美元 / 学期**；医疗保险 **2,781 美元**（秋季收取，覆盖全年；有同等保险可申请豁免）\n- 官网汇总：本科学位学费 + 必缴费用 **55,620 美元 / 年**；校内住宿含全餐 **21,300 美元 / 年**（只对申请到校内住宿者收取）；标准宿舍 + 全餐 10,650 美元 / 学期\n- 申请费 **150 美元**（不退）；学费押金 **1,000 美元**（计入第一学期学费；秋季入学在 5 月 1 日前通知不入学可退）\n- **奖学金**：所有全日制新生在录取过程中自动参评 Berklee 奖学金（依据考试和面试的 merit-based 奖学金），无需另外申请，结果随录取通知发放\n- 资助资格评估使用 FAFSA 和 CSS Profile 两份表格",
        "en": "For Berklee College of Music, undergraduate degree tuition and mandatory fees will be $55,620—an increase of $1,620.\nOn-campus housing, including the full meal program, will be $21,300—an increase of $620. This charge only applies to students who have secured on-campus housing through the housing selection process.\nTuition and fees are subject to change.\n## Tuition by Semester\n## Fall 2026\n- Degree program: $27,010\n- Diploma program: $23,260\n## Spring 2027\n- Degree program: $27,010\n- Diploma program: $23,260\n## Comprehensive Fees\nCharged per semester of attendance to all students for cost of noncurricular facilities, programs, and services.\n- Full-time students: $800\n## Health Insurance\nCharged once per academic year—may be waived with proof of comparable insurance coverage\n- Covers students for the entire year: $2,781\n## Housing by Semester\n- Standard residence hall/full meal plan: $10,650\n## Entering Student Fees\n- Application fee (nonrefundable): $150\n- Tuition deposit (may be refundable if the Office of Admissions is notified of nonattendance plans for the summer by April 1, for the fall by May 1, or for the spring by October 15; the tuition deposit is credited toward tuition charges in the first semester of attendance.): $1,000\n## Scholarships\nAll full-time entering students are automatically considered for Berklee-funded scholarships as part of the admissions process when applying to the college.\nAll applicants to Berklee’s undergraduate programs are automatically considered for merit-based scholarships as part of the audition and interview process. No further application is necessary.\nYour scholarship decision will be issued with the admissions decision.\nBerklee uses two forms to evaluate your eligibility for financial aid: the Free Application for Federal Student Aid (FAFSA) and the College Scholarship Service (CSS) Profile.",
        "enType": "original",
        "src": [
          "https://www.berklee.edu/student-accounts/tuition-and-related-costs",
          "https://college.berklee.edu/admissions/undergraduate/financial-aid-and-scholarships",
          "https://college.berklee.edu/admissions/undergraduate/how-to-apply",
          "https://college.berklee.edu/admissions/undergraduate/auditionandinterview"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "本科入学不分专业，所有 BM 申请者参加同一套考试 + 面试（按主修乐器考），因此本条显示在全部本科专业下（流行、爵士、词曲、制作、音乐科技、作曲、电影音乐、音乐教育、音乐商业，以及作为相近方向的古典钢琴、声乐、弦乐、低音提琴）；音乐商业另有不考试的 BA in Music Industry Leadership and Innovation（只做线上面试）。考试日期表为官网 2026–27 申请季（含 2026 年夏季已举行的场次）。",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud",
        "level": "UG",
        "majors": [
          "popvoice",
          "popinst",
          "songwriting",
          "production",
          "musictech",
          "jazzvoice",
          "jazzinst",
          "composition",
          "filmscoring",
          "musiced",
          "musicbiz",
          "piano",
          "voice",
          "violin",
          "viola",
          "cello",
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "BM / Professional Diploma / BA Black Music and Culture · 统一考试 + 面试（入学不分专业，适用全部本科专业）",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/auditionandinterview",
          "https://college.berklee.edu/admissions/undergraduate/audition",
          "https://college.berklee.edu/admissions/undergraduate/interview",
          "https://college.berklee.edu/admissions/undergraduate/dates",
          "https://college.berklee.edu/admissions/undergraduate/audition-interview-online",
          "https://college.berklee.edu/admissions/undergraduate/online-audition-and-interview-faqs",
          "https://college.berklee.edu/admissions/undergraduate/proctored-audition-and-interview"
        ],
        "stages": [
          {
            "k": "all",
            "t": "考试内容与面试（15 分钟考试 + 15 分钟面试）",
            "ten": "Audition components and interview",
            "zh": "- BM 与 BA Black Music and Culture 申请者须参加**考试 + 面试**（现场或线上，录取和奖学金权重相同）；BA in Music Industry Leadership and Innovation 不考试，只做线上面试（Kira Talent 平台）\n- **入学不分专业：无论意向是演奏、制作、词曲创作还是电子音乐，都参加同一套考试**，用申请时选的主修乐器考\n- 签到后全程约 **1 小时**：**15 分钟考试 + 15 分钟面试**；须提前 **30 分钟**签到\n- 考察重点：演奏、即兴、视奏、练耳；官网说明各项能力不均衡很常见，目的是看当前水平和发展潜力\n## 准备曲目（Prepared Piece）\n- 必须**现场演奏**（不可预录）、**3–5 分钟**、用主修乐器演奏\n- 风格不限，选自己最拿手、最能体现能力的曲目，而不是“猜考官想听的”。官网举例：知名艺人或乐队的歌（任何风格）；带自己即兴的标准曲 / 爵士曲（可含布鲁斯和 rhythm changes）；器乐 / 声乐曲目中的作品，或奏鸣曲、协奏曲的一个乐章、练习曲；知名艺人独奏的扒带（transcription）\n- **以作曲 / 词曲创作为主**：可在主修乐器上演奏一首体现个人风格的原创，**不超过 3 分钟**，另准备一首上述类型的曲目（**不超过 3 分钟**）\n- **创作型歌手**须二选一：例如既弹吉他又唱，只能选吉他或声乐其中一个接受考核\n- **用电脑、软件和硬件做音乐的制作人 / 电子音乐人**：可报电子数字乐器（EDI），见 EDI 条目\n## 即兴、视奏、练耳\n- **即兴**：在一段短的器乐进行或鼓点上即兴，须能在标准 **I-IV-V 布鲁斯**进行上演奏或演唱；线上考由考官分享伴奏音轨，以便合拍即兴\n- **视奏**：读一段乐谱，用乐器奏出正确音高和时值；难度由浅到深\n- **练耳**：模奏 / 拍出 / 模唱短节奏和旋律；辨认音程与和弦性质；音高匹配（唱出或奏出一串音）\n- 部分乐器另有技术要求（音阶、琶音、力度等），见各乐器条目\n## 面试（英文进行）\n- 与招生代表面谈，谈目标、志向，以及你能为 Berklee 带来什么；线上面试与现场同等对待\n- 三方面话题：为什么想从事音乐 / 表演艺术、你是怎样的艺术家；社区对你意味着什么、Berklee 社区能从你身上学到什么；为什么选 Berklee、哪些项目和活动契合你的职业目标\n## 其他\n- 考试现场**不接受**作品集、演奏录音等补充材料；作品请按网申说明随申请提交\n- 考试和面试过程中自动参评 merit 奖学金，结果随录取通知发",
            "en": "Applying to be a Bachelor of Music or a Bachelor of Arts in Black Music and Culture student at Berklee College of Music requires a live audition and interview.\nBachelor of Arts in Music Industry Leadership and Innovation applicants are not asked to audition, but must complete an online interview as a part of the application process.\nThe audition and interview process for Bachelor of Music and Bachelor of Arts in Black Music and Culture applicants takes about one hour after you check in. Once it’s time for you to begin, we will guide you through the entire experience, which includes a 15-minute audition and a 15-minute interview. We request that you check in 30 minutes prior to your scheduled time to ensure you have the proper setup.\nWe focus on performance, improvisation, sight-reading, and ear training because we seek students who are prepared to study and master all elements of their craft.\nWe recognize that it is common to have imbalances in playing abilities and that you may not have advanced skills in each aspect of the audition. Our goal is to see where your musicianship is right now and learn how you might further develop your skills.\n## Prepared Piece\nYour prepared piece must be:\n- performed live (it cannot be prerecorded—you must be able to demonstrate live performance skills);\n- three to five minutes in length; and\n- performed on your primary instrument (the instrument you select when you submit the application form).\nBerklee embraces and values all musical styles, so you should perform a piece that you are comfortable with and that displays your strengths as a musician. Select a piece that highlights what you feel represents your best abilities, rather than a piece you think the audition team wants to hear.\nSome examples that may help with your selection include the following:\n- A tune from a well-known artist or band (any style)\n- A standard or jazz tune (which may include blues and rhythm changes) with your own improvisation\n- A composition from the instrumental/voice repertoire or a movement, sonata, concerto, or etude\n- A transcription of a well-known artist's solo\n## Composers and Songwriters\nIf composing or songwriting is your primary focus, you may choose to perform an original piece on your primary instrument that showcases your individual style. Your original piece should be no longer than three minutes, and you should also prepare a second piece from the above listing (no longer than three minutes).\nIf you are a singer-songwriter, please note that you must choose one principal instrument for the audition. For example, if you play guitar and sing, you must choose to be assessed on either guitar or voice (not both).\n## Producers and Electronic Musicians\nIf you create music digitally using a computer, software, and hardware, you may qualify for the electronic digital instrument (EDI) program.\n## Improvisation\nYou will improvise over a short instrumental progression or drum beat. You should be prepared to play or sing over a standard I-IV-V blues progression. If you audition online, the faculty adjudicators will share a backing track file with you, which gives you the chance to improvise in-time.\n## Sight-Reading\nYou will be asked to read a written notation example and play it on your instrument with the correct pitches and note durations. The examples range from basic to complex in order for the audition team to gauge your reading ability.\n## Ear Training\nYou will be asked to participate in ear training exercises, including the following:\n- Call and response: playing, clapping, or singing back short rhythms and melodies\n- Identifying intervals and chord qualities\n- Pitch matching: singing or playing back a series of pitches\nPlease be sure to review the Additional Guidelines by Instrument page, as some instrument departments require additional demonstration of technical abilities.\n## Your Interview\nYou will interview with an admissions representative to discuss your goals, your aspirations, and what you will bring to Berklee. Interviews completed online are given the same admission and scholarship consideration as those completed in person.\nDuring the interview process, we will explore the following areas:\n- What motivates you to pursue a career in music/performing arts? Who are you as an artist? What excites you about the music/the performing arts industry?\n- Berklee is committed to supporting its diverse community by creating a safe, supportive, and welcoming environment. What does community mean to you? Why is being a part of a safe and welcoming environment important to you? What can the Berklee community learn from you?\n- Why Berklee? What about Berklee’s programs and activities speak to your career goals?\nAll interviews are conducted in English.\n## Supporting Materials\nWe encourage you to share your creative work, but we are unable to accept supporting materials, such as a portfolio, performance recording, etc., during your audition. Please review the Transcripts and Other Supporting Materials page for instructions on how to submit supporting materials with your online application.\nYou are automatically considered for Berklee's merit-based scholarships during your audition and/or interview. Online auditions are weighted no differently from in-person events.",
            "enType": "original"
          },
          {
            "k": "live",
            "t": "现场考试（波士顿 / 全球 40 多个考点；香港 2026.12.4–6、上海 2027.1.7/8/10）",
            "ten": "In-person audition and interview (Boston or regional sites)",
            "zh": "- 可到波士顿本校，或到全球 40 多个地区考点（美国、加拿大、欧洲、拉美、亚洲）现场考；官网鼓励尽量到波士顿考（可参观校园、见在校生、看学生演出）\n- **中国考点**：**香港 2026 年 12 月 4、5、6 日**；**上海 2027 年 1 月 7、8、10 日**\n- 亚洲其他现场考点：首尔 2026 年 10 月 27、28 日及 11 月 1、2 日；东京 2027 年 1 月 8、9 日；新加坡 1 月 12、13 日；新德里 1 月 22 日；胡志明市 2 月 15 日\n- 波士顿考试日：2026 年 7 月 25 日、8 月 1 日、8 月 15 日、11 月 14 日、11 月 21 日、12 月 5 日；2027 年 1 月 9 日、1 月 30 日、2 月 20 日、2 月 27 日、3 月 6 日\n- 考场一般配有钢琴、架子鼓、吉他和贝斯音箱、扩声系统和谱架\n- **须自带乐器**：原声 / 电贝斯、铜管、吉他、手鼓类打击乐、弦乐器（含竖琴、曼陀林、班卓）、木管；自带所需线材和转接头\n- **学校不提供伴奏**：准备曲目需要伴奏的，可自带伴奏或用手机播放伴奏\n- 家人朋友可在候考时陪同，但不能观看热身、考试或面试；伴奏 / 乐队只能参加热身和准备曲目部分\n- 另有**监考考试（Proctored）**：到 Berklee 全球合作学校，通过视频连线波士顿考官；乐器要求与现场考试相同，合作学校提供技术设备（只面向 BM 申请者）",
            "en": "- Visit our Boston campus.\nWe encourage those who can to visit campus and explore our facilities while completing their audition and interview.\n- Travel to a regional site.\nFaculty and staff travel to over 40 locations worldwide to conduct in-person auditions and interviews throughout the US and Canada, Europe, Latin America, and Asia.\n## Audition and interview dates (selected rows)\n- December 4, 2026 \t Hong Kong, China\n- December 5, 2026 \t Hong Kong, China\n- December 6, 2026 \t Hong Kong, China\n- January 7, 2027 \t Shanghai, China\n- January 8, 2027 \t Shanghai, China\n- January 10, 2027 \t Shanghai, China\n- October 27, 2026 \t Seoul, South Korea\n- October 28, 2026 \t Seoul, South Korea\n- November 1, 2026 \t Seoul, South Korea\n- November 2, 2026 \t Seoul, South Korea\n- January 8, 2027 \t Tokyo, Japan\n- January 9, 2027 \t Tokyo, Japan\n- January 12, 2027 \t Singapore\n- January 13, 2027 \t Singapore\n- January 22, 2027 \t New Delhi, India\n- February 15, 2027 \t Ho Chi Minh, Vietnam\n- Boston, MA: July 25, 2026; August 1, 2026; August 15, 2026; November 14, 2026; November 21, 2026; December 5, 2026; January 9, 2027; January 30, 2027; February 20, 2027; February 27, 2027; March 6, 2027\n## What to Bring\nAudition rooms are typically equipped with a piano, a drum set, guitar and bass amplifiers, a PA system, and music stands. You need to supply the following:\n- Your instrument: You must bring your instrument to the audition if you play acoustic or electric bass, brass, guitar, hand percussion, a string instrument (including the harp, mandolin, and banjo), or woodwinds.\n- Your accompaniment/backing track: If you require accompaniment for your prepared piece, you may bring an accompanist or a smartphone. Berklee does not provide an accompanist to applicants at auditions.\n- Your cables/adapters: You must bring any necessary cables and adapters for your instrument.\nFamily and friends may wait with you prior to being called, but they are not allowed to observe your warm-up, audition, or interview. If you have an accompanist or backing band, they may only join you for the warm-up and prepared piece section of the audition.\n## Proctored Audition and Interview\nProctored auditions and interviews are a hybrid of our online and in-person events for Bachelor of Music applicants. During a proctored audition and interview, you will travel to a Berklee Global Partner school and then connect virtually with Boston-based faculty and staff.\nThe instrument requirements for proctored events are the same as those for in-person locations. The Berklee Global Partner school will provide all of the necessary technological resources that you'll need to participate.",
            "enType": "original"
          },
          {
            "k": "online",
            "t": "线上考试与面试（Zoom；亚洲时段美东时间晚 8:00–12:00）",
            "ten": "Online audition and interview (Zoom)",
            "zh": "- 线上考试与面试内容和现场**完全相同**，录取和奖学金**权重相同**；在自己的空间通过 **Zoom** 与 Berklee 考官实时视频\n- **申请表里须把“Online”选为第一志愿地点**，才会被安排线上考试\n- **亚洲时段线上考试日（Online (Asian Region)）**：2026 年 8 月 6 日、11 月 12 日、12 月 3 日；2027 年 1 月 7 日、2 月 11 日、2 月 25 日、3 月 4 日。亚太地区申请者的考试在**美东时间晚 8:00 至 12:00** 进行\n- 所有线上考试日期和时间均为美东时间（EDT / EST），须自行换算成当地时间\n- 网速建议：下载 2.6 Mbps、上传 1.8 Mbps；测速时选波士顿或附近的服务器；建议用网线而非 Wi-Fi\n- 须具备：无人打扰的独立房间（除伴奏外不得有他人，伴奏在准备曲目结束后须离开）；带音视频的电脑（macOS 10.11 及以上，或 Windows 11 / Windows 10 Home、Pro、Enterprise，不支持 S 模式；建议四核 2.5GHz 以上、16 GB 内存、64 位）；带麦克风的耳机；所需全部乐器和伴奏\n- 最佳配置为声卡或有线耳机 + 外接麦克风；**不要用蓝牙耳机**；自弹自唱时须让考官同时听到人声和伴奏\n- 视奏：考官共享屏幕显示乐谱；即兴：考官分享音轨链接\n- Zoom 显示名须与申请姓名一致；家人朋友不得在场",
            "en": "Online auditions and interviews include the exact same components as an in-person audition, with admission and scholarship considerations weighted equally. These events are completed from the comfort of your own space using Zoom. You’ll complete both your audition and interview through a live video chat with Berklee faculty and staff members.\nTo be scheduled for an online audition and interview, you must select \"Online\" as your first location preference in your application form.\n## Online (Asian Region) dates\n- August 6, 2026 \t Online (Asian Region)\n- November 12, 2026 \t Online (Asian Region)\n- December 3, 2026 \t Online (Asian Region)\n- January 7, 2027 \t Online (Asian Region)\n- February 11, 2027 \t Online (Asian Region)\n- February 25, 2027 \t Online (Asian Region)\n- March 4, 2027 \t Online (Asian Region)\nFor applicants living in Asia/Pacific regions only, auditions will run from 8:00 p.m. until 12:00 a.m. ET.\nAll online audition and interview dates and times are listed in Eastern time (EDT/EST). Please be sure you convert the date and time you received to your local time zone.\n## Internet Speed Recommendations\nWhen checking your internet speed, first manually type in the location and connect to a server in or near Boston, Massachusetts. We recommend using a direct ethernet connection as opposed to a wireless connection.\n- Download: 2.6 mbps\n- Upload: 1.8 mbps\n## At-Home Audition Room Requirements\nYou must have access to:\n- a private room without interruption (no one else should be present in the room other than an accompanist, if necessary);\n- a computer with an internet connection and audio/video capability (a computer/laptop with built-in audio/video is preferred);\n- › Supported operating systems: macOS X with macOS X (10.11) or later (recommended); Windows 11 (recommended); Windows 10: Must run Windows 10 Home, Pro, or Enterprise. S Mode is not supported.\n- › Recommended processor, RAM, and CPU bit: Quad-core 2.5Ghz or higher processor; 16 GB of RAM; 64 CPU bit\n- headphones with a built-in microphone; and\n- all instruments and accompaniment needed to participate (the accompanist should exit the room after the prepared piece).\nThe optimal setup includes an audio interface or corded headphones with an external microphone. You may use wired headphones with a built-in microphone if this is the equipment available to you. Do not use bluetooth headphones.\nIf you are accompanying yourself, make sure we can hear both you and the accompaniment.\nThe faculty member(s) conducting your audition will share their screen so you can view the sight-reading material for your instrument.\nThe faculty member(s) conducting your audition will share links to audio tracks that you will be asked to play.\nMake sure that the name appearing on Zoom matches the name used on your application.\nFamily and friends are not allowed to attend an online audition and interview.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-voice",
        "level": "UG",
        "majors": [
          "popvoice",
          "jazzvoice",
          "voice"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Voice principal · 声乐主修乐器附加说明（流行 / 爵士演唱；古典声乐为相近方向）",
        "zh": "- 学校**不提供伴奏**：准备曲目可用伴奏音轨或现场伴奏；也可自弹自唱（如吉他、钢琴），但作为声乐主修**只按声乐能力评分**\n- 不要求用麦克风；想用的话须自带（麦克风 + XLR 线）\n- 其余按统一考试要求：3–5 分钟现场准备曲目、即兴（I-IV-V 布鲁斯）、视奏、练耳、英文面试\n- 古典声乐（相近方向）：专业列表中没有古典声乐 / 歌剧专业；官网准备曲目示例包括“器乐 / 声乐曲目中的作品”，但即兴和视奏同样必考",
        "en": "## Voice\nBerklee does not provide an accompanist at the audition. You are welcome to use a backing track or live accompaniment for your prepared piece. Alternatively, you may accompany yourself with another instrument (like guitar or piano), but keep in mind that you are auditioning as a voice principal and will solely be assessed based on your vocal abilities. You are not required to audition with a microphone, but you must provide your own if you prefer to use one for your prepared piece.\nAudition Day Checklist\n- Microphone and XLR cable (if preferred)\n- Accompanist or backing track (not required)\nIn addition to the above, please be sure to review the general audition requirements.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/additional-guidelines-instrument",
          "https://college.berklee.edu/admissions/undergraduate/audition"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-piano",
        "level": "UG",
        "majors": [
          "piano"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Piano principal · 钢琴附加要求（古典钢琴为相近方向）",
        "zh": "- 除统一要求外，须展示**双手、正确指法演奏大调音阶**；可能要求在不同大调上**上下行最多两个八度**\n- 钢琴考试提供原声钢琴；热身室可能是原声钢琴或电子键盘\n- Hammond 风琴申请者只能线上或在波士顿考\n- 古典钢琴（相近方向）：准备曲目可以是奏鸣曲 / 协奏曲的一个乐章或练习曲（官网示例），但即兴（I-IV-V 布鲁斯）、视奏和练耳同样必考",
        "en": "## Piano and Hammond Organ\nIn addition to the general audition requirements, be prepared to demonstrate your ability to perform major scales using both hands with appropriate fingering. You may be asked to play ascending and descending scales up to two octaves in various major keys.\nAudition Day Checklist\n- Any necessary performance items\nThe warm-up room will either have an acoustic piano or a keyboard. Acoustic pianos will be provided for piano auditions. All Hammond organ applicants must audition online or in Boston.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/additional-guidelines-instrument",
          "https://college.berklee.edu/admissions/undergraduate/audition"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-strings",
        "level": "UG",
        "majors": [
          "violin",
          "viola",
          "cello"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Strings principal · 弦乐附加说明（小提琴、中提琴、大提琴为相近方向）",
        "zh": "- 弦乐页面**没有额外的技术要求**，按统一考试要求准备（3–5 分钟现场准备曲目、即兴、视奏、练耳、英文面试）\n- 须自带乐器；考试当天清单：乐器、调音器、乐器线、准备曲目需要的效果器、松香 / 肩垫 / 备用弦 / 大提琴止滑垫（rock top）等\n- 现场考点提供电弦乐器音箱（可自带，但不能额外占用搭设时间）；学校不提供竖琴\n- 入学后申报 Performance 专业须参加弦乐系考试 / 面谈（见入学后申报条件条目）",
        "en": "## Strings (Acoustic Strings, Banjo, Cello, Harp, Mandolin, Viola, Violin)\nAudition Day Checklist\n- Instrument\n- Tuner\n- Instrument cable(s)\n- Any effects needed for your prepared piece\n- Rosin, shoulder rest, spare string, rock top, or any other equipment you might need\nAmplifiers for electric string instruments will be provided for the audition at all in-person locations, though you may choose to bring your own as long as it does not require extra setup time.\nWe do not provide harps.\nIn addition to the above, please be sure to review the general audition requirements.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/additional-guidelines-instrument",
          "https://college.berklee.edu/admissions/undergraduate/audition"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网只写 Acoustic Bass，未出现 double bass 字样；按乐器名对应为低音提琴。考试要求以爵士 / 流行风格 bass line 为主，与古典低音提琴考试差别较大，顾问须提醒学生。",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-bass",
        "level": "UG",
        "majors": [
          "doublebass"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Bass principal (Acoustic Bass) · 贝斯附加要求（低音提琴为相近方向）",
        "zh": "- 低音提琴按官网乐器名对应 **Acoustic Bass**（与电贝斯同属贝斯主修）\n- 除统一要求外，须准备在标准和弦进行上演奏不同风格的 bass line：**爵士 two-feel、walking、流行摇滚（直八分）、桑巴、波萨诺瓦、放克**\n- 自带：乐器（原声或电贝斯）、调音器、乐器线、准备曲目需要的效果器；现场考点提供贝斯音箱",
        "en": "## Bass (Acoustic and Electric)\nIn addition to the general audition requirements, be prepared to play some bass lines in different styles—jazz two-feel, walking, pop-rock (straight eights), samba, bossa, funk—on standard chord progressions.\nAudition Day Checklist\n- Your instrument (acoustic or electric bass)\n- Tuner\n- Instrument cable(s)\n- Any effects needed for your prepared piece\nBass amplifiers will be provided at in-person auditions.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/additional-guidelines-instrument",
          "https://college.berklee.edu/principal-instruments"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-instruments",
        "level": "UG",
        "majors": [
          "popinst",
          "jazzinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Additional Guidelines by Instrument · 各主修乐器附加要求（流行 / 爵士器乐）",
        "zh": "- 统一考试要求之外，各乐器另有以下要求（以下摘要；钢琴、弦乐、贝斯、声乐另见单独条目）：\n- **贝斯（原声 / 电贝斯）**：在标准和弦进行上演奏不同风格的 bass line（爵士 two-feel、walking、流行摇滚直八分、桑巴、波萨诺瓦、放克）；现场提供贝斯音箱\n- **铜管**（上低音号、低音长号、圆号、长号、小号、大号）：通过音阶、琶音、长音等练习展示不同音区的力度变化、音色与音准\n- **吉他（原声 / 电吉他）**：准备曲目须展示自己的主要风格（爵士、摇滚、金属、布鲁斯、放克、融合、古典、指弹等）；现场提供吉他音箱\n- **架子鼓**：可能被要求演奏 4/4 swing、3/4 swing、jazz shuffle、funk、rock、bossa nova、mambo、calypso/soca、reggae 等律动；现场考点提供完整鼓组，线上考须自备全套鼓\n- **手鼓**（康加、邦戈、卡洪、天巴鼓、框鼓等）：康加基本音色、cha-cha 和 mambo 的基本律动、康加 tumbao 与邦戈 martillo 慢速基本节奏及变化即兴\n- **马林巴 / 颤音琴**：只能在波士顿、瓦伦西亚或线上考；可选两槌或四槌准备曲目\n- **钢鼓**：两 / 三 / 四槌独奏曲，或为钢鼓改编的传统 / 当代旋律（可配伴奏录音）\n- **管弦打击乐**：只能在波士顿或线上考；在颤音琴或马林巴上做音阶、琶音等练习，或展示小军鼓 rudiments；准备曲目可用小军鼓、马林巴、定音鼓或木琴；视奏、技术、即兴环节须换一件准备曲目未用的乐器\n- **钢琴 / Hammond 风琴**：双手、正确指法演奏大调音阶，最多两个八度；Hammond 只能线上或在波士顿考\n- **弦乐**：无额外技术要求；学校不提供竖琴\n- **声乐**：学校不提供伴奏，自弹自唱也只按声乐评分；麦克风自备（非必须）\n- **木管**（巴松、单簧管、长笛、双簧管、萨克斯）：可能被要求通过音阶、琶音、长音展示技术、不同音区的力度变化和不同运音法\n- **电子数字乐器（EDI）**：见 EDI 条目",
        "en": "Some instrumental departments require an additional demonstration of technical abilities such as scales, arpeggios, dynamics, etc. In addition, each instrument requires a different setup for an online audition, depending on input needs and accompaniment. Below, you can learn about any additional requirements and review the audition day checklist for your instrument.\n## Bass (Acoustic and Electric)\nIn addition to the general audition requirements, be prepared to play some bass lines in different styles—jazz two-feel, walking, pop-rock (straight eights), samba, bossa, funk—on standard chord progressions.\nBass amplifiers will be provided at in-person auditions.\n## Brass (Baritone Horn, Bass Trombone, French Horn, Trombone, Trumpet, Tuba)\nIn addition to the general audition requirements, be prepared to demonstrate your ability to play varying dynamic levels in different registers with good sound and intonation through typical practice routines including scales, arpeggios, and tone exercises.\n## Guitar (Acoustic and Electric)\nIn addition to the audition expectations outlined, the prepared piece should showcase your ability to perform your primary chosen style (jazz, rock, metal, blues, funk, fusion, classical, fingerstyle, etc.).\nGuitar amplifiers will be provided at the in-person audition.\n## Drum Set\nIn addition to the audition expectations outlined, you may also be asked to play selected examples from the following list of grooves:\n- 4/4 swing\n- 3/4 swing\n- Jazz shuffle\n- Funk\n- Rock\n- Bossa nova\n- Mambo\n- Calypso/soca\n- Reggae\nAudition Day Checklist\n- Full drum kit (for only online auditions)\nA complete drum kit with snare, toms, bass drum, ride, hi-hat, crash, and throne will be provided for the audition at all in-person locations.\n## Hand Percussion\nYou may audition with hand percussion instruments such as congas, bongos, cajon, timbales, frame drum, or another primary instrument. In addition to the general audition requirements, be prepared to demonstrate the following:\n- Specific, basic tone on the conga drum (closed tones, open tones, heel-toe, hand-rocking motion, slaps muted, and slaps open)\n- Basic performance of timekeeping for cha-cha and mambo\n- Congas: basic tumbao rhythm at a slow tempo—including some basic variations and improvisations\n- Bongos: basic martillo rhythm at a slow tempo—including some basic variations and improvisations\n## Marimba and Vibraphone\nAll marimba and vibraphone principals are required to audition on our campuses in Boston, Massachusetts, and Valencia, Spain, or online. You may choose to select a two- or four-mallet prepared piece that demonstrates your strengths on the instrument.\n## Steelpan\nYou may choose a composition for solo steelpan featuring two-, three-, or four-mallet technique. You may also perform a traditional or contemporary melody arranged for steelpan, which may be accompanied by a play-along recording.\n## Orchestral Percussion\nAll orchestral percussion principals are required to audition in Boston or online.\nIn addition to the general audition requirements, be prepared to demonstrate your technical facility via typical practice routines and exercises (scales, arpeggios, etc.), on either vibraphone or marimba, or to showcase rudiments on the snare drum.\nYou may perform your prepared piece, as a solo, on one of the following instruments:\n- snare drum\n- marimba\n- timpani\n- xylophone\nOrchestral percussion principals study a wide range of instruments (timpani, snare drum, tambourine, cymbals, etc.) that are typically associated with orchestra, chamber, and contemporary percussion, and theater idioms. Therefore, we will assess your proficiency on a variety of orchestral percussion instruments by asking applicants to perform on an orchestral instrument that was not utilized during their prepared piece performance as part of the reading, technique, and improvisation segments of the audition.\n## Piano and Hammond Organ\nIn addition to the general audition requirements, be prepared to demonstrate your ability to perform major scales using both hands with appropriate fingering. You may be asked to play ascending and descending scales up to two octaves in various major keys.\nAll Hammond organ applicants must audition online or in Boston.\n## Strings (Acoustic Strings, Banjo, Cello, Harp, Mandolin, Viola, Violin)\nWe do not provide harps.\n## Voice\nBerklee does not provide an accompanist at the audition. You are welcome to use a backing track or live accompaniment for your prepared piece. Alternatively, you may accompany yourself with another instrument (like guitar or piano), but keep in mind that you are auditioning as a voice principal and will solely be assessed based on your vocal abilities.\n## Woodwinds (Bassoon, Clarinet, Flute, Oboe, Saxophone)\nIn addition to the general audition requirements, you may also be asked to demonstrate your technical facility via scales, arpeggios, and tone exercises. This will showcase your ability to play varying dynamic levels in different registers and your use of different articulations.\n## Electronic Digital Instrument (EDI)\nPlease review the EDI audition requirements.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/additional-guidelines-instrument"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "EDI 主修页面两处写法不一：一处写“除音乐教育外均可申报”，另一处写“目前除音乐教育和音乐治疗外均可申报”；对本库涉及的制作 / 音乐科技 / 词曲创作 / 演奏专业没有影响。",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-edi",
        "level": "UG",
        "majors": [
          "production",
          "musictech",
          "popinst"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "Electronic Digital Instrument (EDI) principal · 电子数字乐器考试（制作人 / 电子音乐人）",
        "zh": "- **电子数字乐器（EDI）**= 电脑 + 用户自配软件 + 控制器（Grid 控制，如 Ableton Push 2、Novation Launchpad；键盘控制，如 Novation Launchkey、Arturia KeyStep Pro；调音台控制，如 Novation Launch Control、AKAI APC40 mkII，可任意组合）；入学后须拥有最新版 **Ableton Live Suite**\n- 考试环节：现场演奏准备曲目（**不可预录**）；旋律、节奏、和声练耳；一项即兴练习；用所选控制器读谱\n- **准备曲目**：用 EDI 现场演奏，**约 3–5 分钟**，风格不限，展示演奏能力和整体音乐性；可展示 clip launching、现场合成器演奏、finger drumming、现场效果处理、live looping、loop 变化；可以是原创、翻唱或现场 remix\n- **视奏**：读谱并用控制器奏出正确音高和时值，难度由浅到深；类型含旋律、贝斯、和弦伴奏、鼓、打击乐；须能快速切换到旋律、贝斯或打击乐音色\n- **练耳**：用控制器或演唱模仿短节奏和旋律；辨认音程与和弦性质；音高匹配；可能被要求展示对自己演出系统的技术了解\n- **键盘控制器**：演示常用音阶、和弦或琶音；准备一个混响很少、起音清晰短促的简单钢琴音色（普通钢琴或电钢琴音色最合适）\n- **Grid 控制器 / finger drumming**：演示稳定节拍，以及在基本鼓组音色上的变化和即兴；可用 4/4 直拍或各种电子音乐风格的切分律动；预先在软件里载入鼓组，音色少用混响和效果\n- **面试**：与招生代表简短面谈；不要带补充材料，可在网申时提交流媒体账号（YouTube、SoundCloud、Spotify 等）或个人网站链接\n- **自带**：电脑及电源线 / 充电器；控制器（现场有 49 键 MIDI 键盘，但强烈建议自带）；线材（扩声系统支持母头 XLR、平衡 1/4 英寸和 1/8 英寸接口）；需要的话带声卡和 / 或调音台；耳机（如想进考场前试音）\n- **只有 15 分钟搭设和热身**，演出系统要能快速搭好；现场有麦克风、线和话筒架\n- 入学后：EDI 主修可申报除音乐教育外的所有专业（同一页面另一处写“除音乐教育和音乐治疗外” ⚠️存疑）；无论哪个专业，至少 4 个学期的 EDI 私课、lab 和乐团",
        "en": "## Producers and Electronic Musicians\nIf you create music digitally using a computer, software, and hardware, you may qualify for the electronic digital instrument (EDI) program.\n## What is an EDI?\nAn electronic digital instrument (EDI) comprises:\n- a computer;\n- user-configured software; and\n- any combination of the following controller capabilities:\n- › Grid control (e.g., Ableton Push 2, Novation Launchpad)\n- › Keyboard control (e.g., Novation Launchkey, Arturia KeyStep Pro)\n- › Mix control (e.g., Novation Launch Control, AKAI APC40 mkII)\nEDI instruction is done using Ableton Live software, and students are required to own the current version of Ableton Live Suite.\n## How to Audition on Your EDI\nThese are the sections of your audition:\n- Prepared piece performed live (cannot be pre-recorded)\n- Melodic, rhythmic, and harmonic ear training\n- An improvisational exercise\n- Music reading with your chosen controller\n## Your Live Performance Requirement\nYour prepared piece should be:\n- performed live (cannot be pre-recorded);\n- approximately three–five minutes in length; and\n- in any style that demonstrates your instrumental proficiency and your overall musicianship.\nYour selection should showcase your ability in areas such as:\n- clip launching;\n- live synth playing;\n- finger drumming;\n- live effects processing;\n- live looping; and/or\n- loop variation.\nChoose a piece that showcases your individual style and your ability to perform live, such as an original, a cover, or a live remix.\n## Sight-Reading\nYou will be asked to read a written notation example and play it on your controller with the correct pitches and note durations. The examples range from basic to complex to gauge your reading ability. Be sure you can easily choose a sound that plays a melodic, bass, or percussion instrument.\nThe reading examples will cover the following types of musical parts:\n- Melody\n- Bass\n- Chordal accompaniment\n- Drums\n- Percussion\n## Ear Training\nYou will be asked to participate in exercises such as:\n- call-and-response (playing on your controller or singing back short rhythms and melodies);\n- identifying intervals and chord qualities; and/or\n- pitch matching (singing or playing back a series of pitches).\nYou may also be asked to demonstrate your current technical knowledge of your performance system.\n## Keyboard Controller Skills\nYou should be prepared to demonstrate common scales, chords, or arpeggios. Please have a simple piano sound ready to play, with very little reverb and a clear and short attack at the start of the sound, for this portion of the audition. A common piano or electric piano sound usually works best.\n## Grid Controller/Finger Drumming Skills\nYou should be prepared to demonstrate accurate timekeeping along with variations and improvisations on basic drum kit sounds. Grooves can be straight 4/4 grooves or syncopated grooves in various electronic music styles. Please have a drum kit loaded into your software for easy access, and use sounds that don’t have much reverb or other effects on them.\n## Your Interview\nYou will complete a brief interview with one of our admissions representatives to discuss your musical experience, aspirations, and what you will bring to Berklee.\nWe encourage you to share your creative work; however, instead of bringing supplemental material to your interview, please provide a link to your streaming account (YouTube, SoundCloud, Spotify, etc.) or a personal website when you submit your application.\n## Your Audition Day Checklist\n- Computer and power cords/cables/charger.\n- Controllers (grid, keyboard, mixer, or other): there is a 49-key midi controller available on site, but we strongly suggest that you use your own controllers.\n- Cables for your setup: our PA system allows for female XLR, balanced 1/4\", and 1/8\" cable connections.\n- An audio interface and/or mixer if you need one: we will provide tables and music stands.\n- Headphones if you'd like to check your sound before playing in the room.\n## Setting up\nYou will have only 15 minutes to set up and warm up for the audition, so please be mindful of bringing a performance system that you can set up relatively quickly that will still allow you to demonstrate your musical abilities. There will be a microphone, cable, and mic stand on site if you need them; however, you may choose to bring your own.\n## After you enroll\nThose who choose EDI as their principal instrument can declare any major except music education. No matter what major you end up pursuing, you will complete at least four semesters of private instruction, labs, and ensembles with this instrument.\nEDI principals can currently declare all majors except for music education and music therapy.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/electronic-digital-instrument-guidelines",
          "https://college.berklee.edu/electronic-production-design/electronic-digital-instrument-principal",
          "https://college.berklee.edu/principal-instruments",
          "https://college.berklee.edu/admissions/undergraduate/audition"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Berklee 波士顿本校研究生只有 Global Jazz（爵士演奏 MM）与 Music Education（另见“音乐教育”）。纽约、瓦伦西亚校区研究生按 Chris 的安排作为独立学校另行收录。 课程为秋、春、夏三个学期（官网课程表 Semester 1–3）。",
        "updated": "2026-10-17",
        "id": "berklee-pg-academic",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MM in Global Jazz（波士顿本校，1 年）",
        "zh": "## 波士顿本校研究生项目\n- 只有 **Global Jazz（MM，1 年）** 和 **Music Education**（MM 2 年；MM 自闭症方向 2 年；音乐教育与自闭症研究生证书 18 个月）；本条为 Global Jazz（爵士演唱 / 爵士器乐），Music Education 见“音乐教育”\n- 纽约校区（MA in Creative Media and Technology）和西班牙瓦伦西亚校区（MM / MA）的研究生项目另有申请流程，本库作为独立学校另行收录；Berklee Online 与 Boston Conservatory at Berklee 也是单独申请\n## MM in Global Jazz 入学条件\n- 面向器乐和声乐演奏者；在 Berklee Global Jazz Institute（艺术总监 Danilo Pérez）学习，1 年全日制（秋、春、夏三个学期，41–42 学分）\n- 须持有 **BM，或主修音乐的 BA**，学业记录和音乐能力都要强；**其他专业本科毕业的杰出音乐人也可能被考虑**\n- 须熟悉大量爵士曲目、有高级合奏经验，并有动力、创造力和突出潜力；理想人选入学时器乐或声乐技术已达**很高水平**\n- **所有被录取者获全额学费奖学金**（每年 20 人），无需另外申请\n## 申请材料\n- **个人陈述**（Statement of Purpose）**400–500 词**：音乐、学业和职业经历，为什么想在 Berklee 读硕士；写明个人信息、教育背景和工作经历\n- **一封推荐信**：来自合作过、能深入谈你音乐长处和能力的人\n- **本科官方成绩单**（不要交高中成绩单），可通过 Parchment、National Student Clearinghouse 等电子渠道或由学校直接发邮件；申请时不需要毕业证，录取后入学前须证明已毕业\n- 美国 / 加拿大以外取得的学位须提交认证机构（官网推荐 SpanTran、ECE）的**逐课程含成绩**认证报告；未毕业者提交至今所有课程成绩的认证报告；所有材料须为英文\n- **作品集**（视为“考试”）：见考试条目",
        "en": "## Graduate Programs (Boston Campus)\n- Global Jazz \t MM \t 1 year\n- Music Education \t MM \t 2 years\n- Music Education (Autism Concentration) \t MM \t 2 years\n- Music Education and Autism \t Graduate Certificate \t 18 months\nNote that there is a separate application process for Berklee Online and Boston Conservatory at Berklee.\nBerklee's campus in New York City offers a Master of Arts in creative media and technology, with specializations in songwriting and production, live music production and design, and writing and design for musical theater.\nThe college's campus in Spain offers Master of Arts and Master of Music degrees.\n## Master of Music in Global Jazz\nThe Master of Music in global jazz program offers advanced studies to instrumentalists and vocalists who demonstrate excellent musical proficiency and desire to develop their performance career.\nStudents in this program study in Berklee’s Global Jazz Institute, under the artistic direction of Danilo Pérez.\n## Entrance Requirements\nApplicants to Berklee's Master of Music in global jazz program are required to hold a Bachelor of Music degree or a Bachelor of Arts degree with a major in music, demonstrating a strong academic record as well as strong musicianship. Outstanding musicians with a bachelor's degree in other disciplines may also be considered. Applicants should possess significant knowledge of the jazz repertoire, advanced ensemble experience, motivation, creativity, and the promise of great achievement in their area of study.\nThe program seeks extraordinary musicians who want to use their art to do good in the world. Ideal candidates will:\n- enter the program with a very advanced level of instrumental or vocal technique and musical skill;\n- desire to expand their creativity and artistry by working with top jazz artists; and\n- be deeply motivated to advance the power of music as a tool for the betterment of society.\n## 41–42 total credits\nEach year, all 20 students accepted into Berklee College of Music’s highly selective Master of Music in Global Jazz program on the Boston campus are awarded full-tuition grants. There is no separate application to fill out in order to receive a grant.\n## Statement of Purpose\nThis is your chance to tell us all about you, including your musical, academic, and professional journey, and why you would like to pursue a master’s degree at Berklee (400–500 words).\nInclude your personal details, educational background, and work experience.\n## One Letter of Recommendation\nRecommendation should come from someone you have worked or collaborated with who can speak in-depth about your musical strengths and skills.\n## Official Transcripts and Diploma\nSubmit official transcripts from your undergraduate degree only; do not submit transcripts from high school. You may send your transcripts to Berklee via a digital delivery service such as Parchment or National Student Clearinghouse, or via an email from the issuing institution, not the applicant.\nTo start the master's degree program, you must complete your bachelor’s degree, but your undergraduate diploma is not required to apply. If accepted, you must provide proof of graduation to matriculate.\nApplicants with a degree completed outside the U.S. and Canada are required to submit a credential evaluation report for their transcripts from an accredited credential evaluation agency. Berklee works closely with SpanTran and Educational Credential Evaluators, and we recommend their services. Please ask for a course-by-course evaluation with grades, and note that all supporting materials must be provided in English.\nIf you have not yet finished your degree, you must submit a credential evaluation report of all your courses/marks received so far. If you are admitted, you will be required to submit proof of graduation from your college/university before attending Berklee.\n## Portfolio\nThis is considered your \"audition.\" It should include a table of contents and clearly labeled sections.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/graduate",
          "https://college.berklee.edu/admissions/graduate",
          "https://college.berklee.edu/graduate/global-jazz",
          "https://college.berklee.edu/global-jazz/apply-master-music",
          "https://college.berklee.edu/admissions/graduate/eligibility-requirements",
          "https://college.berklee.edu/admissions/graduate/financial-aid"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "研究生雅思 7.5 是官网的“建议”分数（We recommend …），TOEFL 100 / 5 写在列表中、未注明是否为最低分；以招生办确认为准。",
        "updated": "2026-10-17",
        "id": "berklee-pg-english",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "english",
        "order": 2,
        "prog": "Graduate programs (Boston) · MM in Global Jazz",
        "zh": "- 英语为第二语言、**且本科在非英语授课院校就读**者，须提交以下考试之一：TOEFL、IELTS、PTE Academic、Duolingo\n- TOEFL：**100**（2026 年 1 月 21 日前考试）/ 新计分制 **5**（2026 年 1 月 21 日及以后）\n- 雅思、PTE、多邻国：官网写**建议** IELTS **7.5 或以上**、PTE Academic **73**、Duolingo **120 或以上**；是建议值，未写硬性最低分，也未规定雅思单项 ⚠️\n- 送分时 Berklee 的院校代码 **3107**",
        "en": "## English Language Requirement\nIf English is your second language and your undergraduate degree was earned at an institution where the language of instruction was not English, you will need to submit the results of one of the following standardized tests.\n- TOEFL: Exams taken before January 21, 2026: 100; Exams taken on or after January 21, 2026: 5\n- International English Language Testing System (IELTS)\n- Pearson Test of English Academic\n- Duolingo\nWe recommend a IELTS score of 7.5 or higher, a Pearson Test of English Academic score of 73, or a Duolingo score of 120 or higher. To send exam scores, you may be asked for a code that represents Berklee College of Music. The institution code for Berklee is 3107.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/graduate/eligibility-requirements",
          "https://college.berklee.edu/global-jazz/apply-master-music"
        ],
        "ielts": [
          {
            "p": "MM in Global Jazz（波士顿）",
            "pen": "MM in Global Jazz (Boston)",
            "o": "7.5",
            "m": "—",
            "n": "官网为建议分（recommend 7.5 or higher），非硬性最低；单项未规定；TOEFL 100 / 新制 5；PTE 73；Duolingo 120",
            "nen": "Recommended (7.5 or higher), not stated as a minimum; no sub-scores; TOEFL 100 / new scale 5; PTE 73; Duolingo 120"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Berklee 波士顿本校研究生只有 Global Jazz（爵士演奏 MM）与 Music Education（另见“音乐教育”）。纽约、瓦伦西亚校区研究生按 Chris 的安排作为独立学校另行收录。 官网未写明面试是线上还是现场 ⚠️。",
        "updated": "2026-10-17",
        "id": "berklee-pg-aud-globaljazz",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "audition",
        "order": 4,
        "prog": "MM in Global Jazz · 作品集（视为考试）+ 受邀面试",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/global-jazz/apply-master-music",
          "https://college.berklee.edu/admissions/graduate/interview-process",
          "https://college.berklee.edu/admissions/graduate"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "作品集录像（随网申提交，2027 年 1 月 15 日截止）",
            "ten": "Portfolio — considered your audition (due with the application, January 15)",
            "zh": "- 作品集即“考试”，须有目录、各部分清楚标注\n- **演奏视频**（以下每项一段）：\n- › 一首布鲁斯\n- › Wayne Shorter《Footprints》，或 John Coltrane《Impressions》或《Naima》——须用 **6/8 律动**\n- › 一首原创作品\n- › 一首自选曲\n- **至少两段须为合奏**\n- **毕业项目设想**：描述 1–3 个感兴趣的毕业（thesis）项目，可以是演出构想、录音项目、原创专辑或其他计划；每个一段，尽量具体，并说明对学业、艺术、音乐和职业发展的帮助\n- 可选：个人网站或艺人页面链接；一页艺人简介（不用第一人称，不同于个人陈述和简历）\n- 在网申“Next Steps”页按说明上传",
            "en": "## Portfolio\nThis is considered your \"audition.\" It should include a table of contents and clearly labeled sections.\n## 1. Performance Videos\nYou will be asked to submit video recordings of your performance of each of the following:\n- A blues tune\n- Wayne Shorter’s “Footprints” or John Coltrane’s “Impressions” or “Naima.” This tune should be in a 6/8 groove.\n- An original composition\n- A piece of your choice\nAt least two of these performances should be in an ensemble setting.\n## 2. Thesis Ideas\nDescribe one to three potential projects that interest you as possible ideas for your culminating experience (thesis) project. These could be a musical performance idea, a recording project, an original album idea, or another initiative that you would like to pursue while at Berklee.\nEach description should be one paragraph long, as specific as possible, and include how each project will foster your academic, artistic, musical, and professional growth.\n## 3. Optional Materials\nIn addition to the above requirements, you also have the option to submit the following materials for consideration:\n- A link to your personal website or artist page that conveys a sense of your artistry; and\n- Your one-page artist biography, not written in the first-person voice (note that this is different from the statement of purpose and résumé).\nLog in to your application and follow the instructions on the “Next Steps” tab to upload your supporting materials.",
            "enType": "original"
          },
          {
            "k": "all",
            "t": "面试（初试 + 终试，受邀；终试邀请约 2 月中旬）",
            "ten": "Interviews (preliminary and final, by invitation)",
            "zh": "- 所有硕士项目都要求面试\n- 收到申请后，研究生招生委员会审核并联系申请人进行**初试面谈**\n- 看完作品集和初试后，委员会邀请部分申请人参加**终试面谈**，邀请通常在 **2 月中旬**发出\n- **3 月 31 日前**通过邮件发最终结果\n- 面谈以申请材料为基础，可能问技术或专业问题；四方面话题：入学准备（含对 Berklee 历史、使命和开放包容理念的理解）、职业目标、为什么选 Berklee、你能为 Berklee 社区带来什么\n- 官网未写明面试形式（线上或现场）⚠️",
            "en": "An interview is required for entry into all of our master’s degree programs.\nOnce your application is received, the graduate admissions committee will review it and contact you for a preliminary interview.\nAfter reviewing the portfolios and the initial interviews, the committee will invite selected applicants for a final interview. These invitations are typically sent out around mid-February.\nThe final decisions will be sent out by March 31. You will receive your decision via email.\nThe interviewer will use the information provided on your application as the foundation for this discussion. Depending on which master’s degree program you are applying to, you may be asked technical or field-based questions during the interview. Come prepared to highlight your strengths and share your creative aspirations. The following are the four primary areas of discussion in the interview:\n- 1. Preparation to begin study at Berklee\n- 2. Professional/career goals\n- 3. Why Berklee?\n- 4. What will you bring?",
            "enType": "original"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "Berklee 波士顿本校研究生只有 Global Jazz（爵士演奏 MM）与 Music Education（另见“音乐教育”）。纽约、瓦伦西亚校区研究生按 Chris 的安排作为独立学校另行收录。",
        "updated": "2026-10-17",
        "id": "berklee-pg-process",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "process",
        "order": 5,
        "prog": "Fall 2027 Entry · MM in Global Jazz 申请流程",
        "zh": "- **2027 年 1 月 15 日**：申请截止（**无 Early Action**）；**3 月 31 日前**出结果\n- 官网建议尽早开始申请\n- 流程：网申建账户并交**不退的申请费**（官网费用表：**150 美元**，Berklee 校友免）→ 在网申“Next Steps”上传材料、寄送成绩单 → 受邀面试 → 3 月 31 日前邮件发结果\n- 建议定期登录申请系统查看 Next Steps 清单，缺什么材料会显示在那里\n- 入读波士顿校区须 F-1 学生签证（美国公民或合法居民除外）",
        "en": "## Important Dates\nWe recommend that you begin the admissions process as early as possible to ensure enrollment in the desired academic year.\n- Application deadline: January 15\n- Admissions decisions issued: March 31\n## Global Jazz\n- Apply for regular admissions by January 15 to receive a decision by March 31.\n- Note that early action is not available for this program.\n## 1. Application\nCreate your account and submit your online application along with the nonrefundable application fee. Note that the application fee is waived for Berklee alumni.\n- Application fee (nonrefundable; waived for Berklee alumni): $150\n## 2. Supporting Materials\nApplicants are required to submit the supporting materials below. Log in to your application and follow the instructions on the “Next Steps” tab to upload your supporting materials.\n## 3. Interviews\nOnce your application is received, the graduate admissions committee will review it and contact you for a preliminary interview.\n## 4. Final Decisions\nThe final decisions will be sent out by March 31. You will receive your decision via email.\nThroughout the admissions process, we recommend that you sign in to the application portal regularly to ensure that the admissions team has received everything they need to issue your decision. Any outstanding items will appear in your Next Steps checklist.\nAll master's degree program participants on the Boston and New York City campuses need a visa unless they are a citizen or legal resident of the United States.",
        "enType": "summary",
        "src": [
          "https://college.berklee.edu/global-jazz/apply-master-music",
          "https://college.berklee.edu/admissions/graduate/deadlines",
          "https://college.berklee.edu/admissions/graduate",
          "https://college.berklee.edu/admissions/graduate/eligibility-requirements",
          "https://www.berklee.edu/student-accounts/tuition-and-related-costs"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网目前只有 2026–27 学年费用；2027–28 学费待公布。全额学费奖学金官网写的是覆盖学费（tuition）；综合费、医疗保险、押金在费用表中另列，官网说明仍可申请资助来覆盖相关费用。",
        "updated": "2026-10-17",
        "id": "berklee-pg-fees",
        "level": "PG",
        "majors": [
          "jazzvoice",
          "jazzinst"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition and Related Costs 2026–2027 · MM in Global Jazz (for reference)",
        "zh": "- 以下为 **2026–27 学年**费用（官网尚未公布 2027–28）\n- MM Global Jazz 学费：2026 秋季、2027 春季、2027 夏季各 **20,585 美元 / 学期**\n- **所有被录取者获全额学费奖学金**（每年 20 人，无需另外申请）；仍可申请资助以覆盖相关费用\n- 综合费 **1,625 美元**（只在秋季收）；医疗保险 **2,781 美元**（秋季收取，覆盖全年；有同等保险可申请豁免）\n- 申请费 **150 美元**（不退，Berklee 校友免）；学费押金 **2,500 美元（不退）**",
        "en": "## Tuition by Semester\n## Fall 2026\n- M.M. in global jazz: $20,585\n## Spring 2027\n- M.M. in global jazz: $20,585\n## Summer 2027\n- M.M. in global jazz: $20,585\n## Full-Tuition Grants\nEvery student accepted into this program receives a full-tuition grant.\nYou may still choose to apply for financial aid in order to cover related costs.\nEach year, all 20 students accepted into Berklee College of Music’s highly selective Master of Music in Global Jazz program on the Boston campus are awarded full-tuition grants. There is no separate application to fill out in order to receive a grant.\n## Comprehensive Fees\nCharged for the cost of noncurricular facilities, programs, and services.\n- M.M. in global jazz (fall only): $1,625\n## Health Insurance\nCharged once per academic year—may be waived with proof of comparable insurance coverage.\n- Covers students for the entire year: $2,781\n## Entering Student Fees\n- Application fee (nonrefundable; waived for Berklee alumni): $150\n- Tuition deposit (global jazz; nonrefundable; ): $2,500",
        "enType": "original",
        "src": [
          "https://www.berklee.edu/student-accounts/tuition-and-related-costs",
          "https://college.berklee.edu/global-jazz/apply-master-music",
          "https://college.berklee.edu/admissions/graduate/financial-aid"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-composition",
        "level": "UG",
        "majors": [
          "composition"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Composition · 入学后申报专业条件（入学录取不分专业）",
        "zh": "- 申报 Composition 专业**没有额外入学要求**；入学考试与其他专业相同（以作曲为主的申请者可在主修乐器上演奏一首原创，见统一考试条目）\n- 方向：当代音乐会音乐（contemporary concert music）作曲——当代作曲技法、分析、配器、和声、对位、音乐史；毕业须完成含独奏、室内乐、声乐与管弦乐作品的总谱作品集\n- 专业课 32 学分，另加 BM 必修核心音乐课 41 学分、通识课 40 学分、自选课 7 学分，共 120 学分；课程含古典与浪漫派音乐分析、对位、全编制管弦乐写作等\n- 官网建议作曲专业学生在第三或第四学期到西班牙瓦伦西亚校区交换",
        "en": "Entrance Requirements\nThere are no entrance requirements to declare this major.\nComposition majors study contemporary composition approaches, analysis, orchestration, harmony, counterpoint, and music history. The composition program prepares a composer to enter the contemporary music field by building strong fundamentals, developing their own individual compositional voice, and interacting with the vibrant and vast contemporary concert music field of today.\nThe student will demonstrate mastery of these skills and concepts by completing a portfolio of scores that include (but are not limited to) solo, chamber, vocal, and orchestral music.\nThere are 32 required credits specific to this major in addition to the B.M. required core music courses (41 credits), liberal arts courses (40 credits), and general electives (7 credits) for a degree total of 120 credits.\n- MLAN-311 Analysis of Classical and Romantic Music (2 credits)\n- CP-215 The Art of Counterpoint 2 (2 credits)\n- CM-441 Scoring for Full Orchestra (2 credits)\nIt is recommended that Composition majors study in Valencia during their third or fourth semester.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/composition/bachelor-of-music-in-composition",
          "https://college.berklee.edu/admissions/undergraduate/auditionandinterview"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-filmscoring",
        "level": "UG",
        "majors": [
          "filmscoring"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Film and Media Scoring / Game and Interactive Media Scoring · 入学后申报专业条件",
        "zh": "## Film and Media Scoring（影视配乐）\n- 申报须经**系里批准**：Introduction to Film and Media Scoring（FILM-200）须得 **B 或以上**才能最终批准申报；特殊情况可在成绩出来前申请，系里个案处理\n- 专业课 32 学分，共 120 学分\n## Game and Interactive Media Scoring（游戏与互动媒体配乐）\n- 申报**没有额外入学要求**，按注册处常规流程申报\n- 专业课 30 学分，共 120 学分\n- 入学考试与其他专业相同（见统一考试条目）",
        "en": "## Film and Media Scoring\nAdmission to the film and media scoring major requires departmental approval.\nStudents wishing to declare film and media scoring as their major must have earned a grade of B or higher in FILM-200: Introduction to Film and Media Scoring before ﬁnal approval of the declaration of major can be given.\nIf special circumstances require consideration for declaration of major before a grade is received for FILM-200, the department will consider such requests on a case-by-case basis.\nThere are 32 required credits specific to this major in addition to the B.M. required core music courses (41 credits), liberal arts and sciences courses (40 credits), and general electives (7 credits) for a degree total of 120 credits.\n## Game and Interactive Media Scoring\nThere are no entrance requirements to declare this major. Follow the regular declaration of major process as outlined by the Registrar's Office (login required).\nThere are 30 required credits specific to this major in addition to the B.M. required core music courses (41 credits), liberal arts courses (40 credits), and general electives (9 credits) for a degree total of 120 credits.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/film-scoring/bachelor-of-music-in-film-scoring",
          "https://college.berklee.edu/film-scoring/bachelor-of-music-in-game-and-interactive-media-scoring"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-musiced",
        "level": "UG",
        "majors": [
          "musiced"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Music Education · 入学后申报专业条件",
        "zh": "- 第三学期前须申报专业\n- 申请进入音乐教育专业：须完成第一学期的全校核心音乐课程，并提交**申请 + 面试**\n- 专业课 50 学分，另加 BM 必修核心音乐课 41 学分、通识课 43 学分，共 **132 学分**（多于其他 BM 专业的 120 学分）\n- 音乐教育专业不设 Professional Diploma（只能读学位）；电子数字乐器（EDI）主修不能申报音乐教育",
        "en": "Entrance Requirements\nAs an enrolled Berklee College of Music undergraduate student, you will be required to declare a major field of study by your third semester.\nTo apply to this major, you must complete your first semester of the general college core music requirements as well as an application and interview.\nThere are 50 required credits specific to this major in addition to the B.M. required core music courses (41 credits) and liberal arts courses (43 credits) for a degree total of 132 credits.\nThe professional diploma program is almost entirely devoted to the study of music. It includes liberal arts courses and is not offered for music business, music therapy, and music education majors.\nThose who choose EDI as their principal instrument can declare any major except music education.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/music-education/bachelor-of-music-in-music-education",
          "https://college.berklee.edu/majors",
          "https://college.berklee.edu/electronic-production-design/electronic-digital-instrument-principal"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "BA MILI 专业页写“A minimum 3.0 G.P.A.”，而招生页把 GPA 列为“可自报、非必填”⚠️；国际学生的 GPA 如何换算官网未说明，以招生办确认为准。",
        "updated": "2026-10-17",
        "id": "berklee-ug-academic-musicbiz",
        "level": "UG",
        "majors": [
          "musicbiz"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "BM in Music Business/Management · BA in Music Industry Leadership and Innovation",
        "zh": "## BM in Music Business/Management（须参加统一考试，入学后申报）\n- 最晚**第三学期**申报，向音乐商业 / 管理系提交申报表\n- 条件：累计 GPA **2.7 或以上**；LENG-111 Introduction to College Writing 成绩 **C 或以上**\n- 课程：14 学分商科基础、12 学分音乐产业各领域（法律、唱片、版权出版、现场演出、艺人管理）、4 学分专业选修、2 学分实习；另加 41 学分核心音乐课等，共 120 学分\n- 音乐商业专业不设 Professional Diploma\n## BA in Music Industry Leadership and Innovation（直接申请，不考试）\n- 面向希望成为音乐产业领导者（而非演奏者）的学生，尤其是没有正规音乐训练的学生；**不考试、不要求乐器能力**，但学业与职业潜力要求高\n- 申请材料：**GPA 最低 3.0**；简历（突出产业或领导经历）；求职信式陈述（对项目的理解和职业目标）；视频面试\n- 直接申请 BA，与 BM 只能二选一；只在秋季招生\n- BA 课程：52 学分核心课 + 43 学分通识 + 25 学分自选，共 120 学分",
        "en": "## Bachelor of Music in Music Business/Management\nStudents interested in declaring their major must do so by no later than their third semester. Submit the Declaration of Major/Minor form to the Music Business/Management Department.\nIn order to declare Music Business/Management as your major, students must meet the following requirements:\n- Have a cumulative GPA of 2.7 or above.\n- Have successfully completed the following courses with a grade of C or better:\n- › LENG-111 Introduction to College Writing.\n- 14 traditional business credits, most with an “industry twist”, which provide Music Business/Management majors with a solid foundation in business, finance, ethics and entrepreneurship.\n- 12 credits of courses that cover every major sector of the music industry: legal aspects, record labels, music publishing, live performance, and artist management.\n- 4 credits of major electives.\n- 2 internship credits.\nIn addition, every BM student is required to take:\n- 41 credits of core music courses;\n- 40 credits of Liberal Arts courses (6 of which count towards LARTS major requirements); and\n- 7 credits of General Electives, for a degree total of 120 credits.\n## Bachelor of Arts in Music Industry Leadership and Innovation\nThis highly selective program is designed for students, especially thosewithout prior formal musical training, who aspire to be leaders in the music industry, rather than performers. While it does not require an audition or instrument proficiency, we look for a high standard of academic and professional potential.\nTo apply, students must provide:\n- A minimum 3.0 G.P.A.\n- A resume highlighting prior industry or leadership experience.\n- A cover letter expressing your understanding of the program and your career goals.\n- A video interview to showcase your drive and perspective.\nStudents who are interested in this program will apply directly to the B.A. There is no audition required.\nThere are 52 core required credits in addition to liberal arts and sciences courses (43 credits), and general electives (25 credits) for a degree total of 120 credits.\nBachelor of Arts (BA) programs enroll a new class once per year in the fall. Apply to either the BM or the BA program (not both).\nThe professional diploma program is almost entirely devoted to the study of music. It includes liberal arts courses and is not offered for music business, music therapy, and music education majors.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/music-business-management/bachelor-of-music-in-music-business-management",
          "https://college.berklee.edu/music-business-management/bachelor-of-arts-in-music-industry-leadership-and-innovation",
          "https://college.berklee.edu/majors",
          "https://college.berklee.edu/admissions/undergraduate/deadlines"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "只适用于 BA in Music Industry Leadership and Innovation；读 BM in Music Business/Management 的学生参加统一考试 + 面试。",
        "updated": "2026-10-17",
        "id": "berklee-ug-aud-mili",
        "level": "UG",
        "majors": [
          "musicbiz"
        ],
        "cat": "audition",
        "order": 4,
        "prog": "BA in Music Industry Leadership and Innovation · 线上面试（不考试）",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/admissions/undergraduate/auditionandinterview",
          "https://college.berklee.edu/admissions/undergraduate/interview",
          "https://college.berklee.edu/admissions/undergraduate/supportingmaterials",
          "https://college.berklee.edu/admissions/undergraduate/how-to-apply"
        ],
        "stages": [
          {
            "k": "all",
            "t": "申请材料：作品集（简历 / CV + 一页求职信）",
            "ten": "Portfolio: résumé or CV + one-page cover letter",
            "zh": "- **不考试**，但须提交作品集：简历或 CV + 一页求职信（cover letter），在申请系统“Next Steps”中上传\n- 成绩单、英语成绩要求同其他本科申请者（英语建议分更高：IELTS 7.0）",
            "en": "Bachelor of Arts in Music Industry Leadership and Innovation applicants are required to submit a portfolio that contains a résumé or CV and a one-page cover letter. Log in to the application and follow the instructions on the “Next Steps” tab to submit the required materials.",
            "enType": "original"
          },
          {
            "k": "online",
            "t": "线上面试（Kira Talent，自录，约 20–30 分钟）",
            "ten": "Online interview (Kira Talent)",
            "zh": "- 提交申请表后会收到邮件邀请，通过 **Kira Talent** 平台完成线上面试\n- 形式：看到问题 → 准备时间 → 限时作答；全程约 **20–30 分钟**，可在方便时自行录制\n- 内容：是什么激励你从事音乐行业、你为在 Berklee 读学位做了哪些准备；面试用英语",
            "en": "While there is no audition requirement for the Bachelor of Arts in Music Industry Leadership and Innovation program, applicants are required to complete an online interview during which they answer questions that help us gain a deeper understanding of what inspires them to build a career in music and learn about how they have prepared to pursue a degree at Berklee.\nThe online interview for the Bachelor of Arts in Music Industry Leadership and Innovation program is hosted through a digital platform called Kira Talent. Through this portal, you will be asked a question, be given prep time, and then have a set amount of time to respond. The interview should only take 20 to 30 minutes to complete and can be recorded at your convenience.\nAfter submitting the application form, you will be invited via email to complete your online interview, which is conducted through Kira Talent.\nAll interviews are conducted in English.",
            "enType": "original"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "音乐教育研究生 2027 年**夏季（6 月最后一个周一）**开学，不是秋季。专业页的英语要求（TOEFL 91 / 4.5、IELTS 6.5、DET 120）与研究生总页（TOEFL 100 / 5，建议 IELTS 7.5）不同 ⚠️；Regular 结果日期专业页写 3 月 31 日，研究生截止页写 4 月 7 日 ⚠️。",
        "updated": "2026-10-17",
        "id": "berklee-pg-academic-musiced",
        "level": "PG",
        "majors": [
          "musiced"
        ],
        "cat": "academic",
        "order": 1,
        "prog": "MM in Music Education / MM (Autism Concentration) / Graduate Certificate（波士顿本校）",
        "zh": "## 项目\n- **MM in Music Education**（2 年）；**MM in Music Education（Autism Concentration，自闭症方向）**（2 年）；**Graduate Certificate in Music Education and Autism**（研究生证书，18 个月）\n- 申请时选**夏季（6 月）**入学，课程 6 月最后一个周一开始\n## 申请材料（均须英文，尽量用 PDF）\n- **个人陈述**：写五年后你在职业上的位置，并论证“艺术对所有人的生活都重要”\n- **简历 / CV**：个人信息、教育背景、工作经历\n- **两封推荐信**：来自在不同场合与你合作过、能说明你音乐长处与能力的两个人（专业、工作相关）；推荐人收到邮件后直接上传\n- **本科官方成绩单**（只交学士学位的，不交其他学位或高中）；入学前须完成学士学位并交毕业证明；美国 / 加拿大以外取得的学位须经认证机构评估，不要由学校直接寄给 Berklee\n- **不要求 GMAT 或 GRE**\n- 学费有困难、或为 Berklee 在读生 / 校友，可发邮件到 ad@berklee.edu 申请免申请费",
        "en": "## Boston Campus\n- Music Education \t MM \t 2 years\n- Music Education (Autism Concentration) \t MM \t 2 years\n- Music Education and Autism \t Graduate Certificate \t 18 months\nCreate your account on the application portal and select the summer (June) start term. You will be asked to upload a personal statement, résumé/CV, and two letters of recommendation. Then pay the nonrefundable fee to submit your completed application.\nIf paying the application fee presents a hardship for you, or if you are a current Berklee student or alumnus, please reach out to ad@berklee.edu to request a fee waiver.\n## Personal Statement\nYour personal statement should be uploaded to your application. It should describe where you see yourself professionally in five years and support the statement that the arts are important for all peoples' lives.\n## Résumé/CV\nYour résumé or CV should include your personal details, educational background, and work experience within the application portal. The document must be written in or translated to English and submitted as a PDF.\n## Two Letters of Recommendation\nYour letters of recommendation should come from two people you have worked or collaborated with in different contexts who can affirm and convey your musical strengths and skills. These letters are required and must be written in or translated to English and submitted as a PDF.\n## Transcripts\nWe require official transcripts from your undergraduate bachelor’s degree by the applicable deadline. Do not submit transcripts for additional degrees or high school.\nApplicants need to complete their bachelor’s degree in order to start the master's degree program and must submit official transcripts before the start of the program. If you are admitted, you will be required to submit a copy of your diploma from your college or university before enrolling at Berklee.\nYou are not required to submit GMAT or GRE scores with this application. If you received your undergraduate bachelor’s degree outside the US or Canada, do not have your institution submit your transcript directly to Berklee. Instead, please have your transcript evaluated by a credential agency.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/music-education/how-to-apply-to-the-m-m-in-music-education",
          "https://college.berklee.edu/graduate"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "同一学校两处英语要求不一致（专业页 IELTS 6.5 / 研究生总页建议 7.5）⚠️，以专业页为准录入。",
        "updated": "2026-10-17",
        "id": "berklee-pg-english-musiced",
        "level": "PG",
        "majors": [
          "musiced"
        ],
        "cat": "english",
        "order": 2,
        "prog": "MM in Music Education（波士顿本校）",
        "zh": "- 英语为第二语言者须提交以下考试之一，且须在**入学前两年内**考取：\n- › TOEFL iBT：**91**（2026 年 1 月 21 日前考试）/ 新计分制 **4.5**（1 月 21 日及以后）\n- › IELTS：**6.5**\n- › Duolingo（DET）：**120**\n- 院校代码 3107\n- **豁免**：在英语授课大学完成至少两年全日制学习，收到成绩单后可豁免\n- 截止前没有提交成绩或获得豁免，申请**不予审理**\n- ⚠️ 研究生总页（适用所有项目的入学要求页）写 TOEFL 100 / 5、建议 IELTS 7.5，与本专业页不同；本条按音乐教育专业页录入，提交前请向招生办（ad@berklee.edu）确认",
        "en": "Applicants for whom English is a second language must submit the results of one of the following standardized tests, taken within two years of starting the graduate program:\n- TOEFL iBT: Exams taken before January 21, 2026: 91; Exams taken on or after January 21, 2026: 4.5\n- IELTS: 6.5\n- Duolingo English Test (DET): 120\nWhen you send your exam scores, you may be asked for Berklee’s institution code: 3107.\nIf you completed at least two years of full-time study at an English-speaking college or university, this requirement may be waived upon receipt of your transcripts.\nIf you do not submit your exam scores or receive a waiver by the posted deadlines, your application will not be considered. Please reach out to ad@berklee.edu if you have any questions or concerns about meeting your application deadline.",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/music-education/how-to-apply-to-the-m-m-in-music-education",
          "https://college.berklee.edu/admissions/graduate/eligibility-requirements"
        ],
        "ielts": [
          {
            "p": "MM in Music Education（波士顿）",
            "pen": "MM in Music Education (Boston)",
            "o": "6.5",
            "m": "—",
            "n": "音乐教育专业页数值，单项未规定；TOEFL 91 / 新制 4.5；DET 120；研究生总页写建议 IELTS 7.5 ⚠️",
            "nen": "From the Music Education page; no sub-scores; TOEFL 91 / new scale 4.5; DET 120; the general graduate page recommends IELTS 7.5"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "音乐教育研究生 2027 年**夏季（6 月最后一个周一）**开学，不是秋季。专业页的英语要求（TOEFL 91 / 4.5、IELTS 6.5、DET 120）与研究生总页（TOEFL 100 / 5，建议 IELTS 7.5）不同 ⚠️；Regular 结果日期专业页写 3 月 31 日，研究生截止页写 4 月 7 日 ⚠️。",
        "updated": "2026-10-17",
        "id": "berklee-pg-aud-musiced",
        "level": "PG",
        "majors": [
          "musiced"
        ],
        "cat": "audition",
        "order": 3,
        "prog": "MM in Music Education · 预审面试（Kira 自录）+ 线上考试与面试",
        "zh": "",
        "en": "",
        "enType": "original",
        "src": [
          "https://college.berklee.edu/music-education/how-to-apply-to-the-m-m-in-music-education",
          "https://college.berklee.edu/admissions/graduate/interview-process"
        ],
        "stages": [
          {
            "k": "pre",
            "t": "预审 · Kira 自录面试（材料截止：EA 11 月 9 日 / Regular 2 月 22 日）",
            "ten": "Pre-screen interview (self-recorded on Kira Talent)",
            "zh": "- 提交申请表后，会收到邮件，在 **Kira Talent** 平台完成**自录视频面试**\n- 内容：音乐背景、未来在音乐教育领域的目标，用于评估你是否适合本项目\n- 招生委员会审阅后，**入选者**才会被邀请参加线上考试与面试；未入选者会收到邮件和申请系统通知",
            "en": "Once you submit your application form, you will receive an email with instructions to complete a self-recorded interview on the Kira Talent platform. In this video, you’ll answer questions about your musical background and future goals in music education to help the admissions team assess your fit for the program. Once your self-recorded interview is reviewed by the Board of Admissions, selected applicants will be invited to complete a live online audition and interview.\n- Deadline to submit supporting documents (Pre-screen, transcripts, language scores, etc.): November 9\n- Deadline to submit supporting documents (Pre-screen, transcripts, language scores, etc.): February 22",
            "enType": "original"
          },
          {
            "k": "online",
            "t": "线上考试与面试（EA 2026 年 12 月 6 日；Regular 2027 年 3 月 27、28 日）",
            "ten": "Live online audition and interview",
            "zh": "- 受邀者在申请系统中报名线上考试与面试\n- **考试**：演奏 / 演唱 **5 分钟**自选音乐，展示音乐能力；**任何风格都可以**\n- **面试**：与音乐教育系主任、副主任及其他音乐教育系教师线上面谈\n- 日期：Early Action **2026 年 12 月 6 日**；Regular **2027 年 3 月 27、28 日**",
            "en": "After the admissions team has received your online application and recorded interview, selected applicants will then be invited to register for an online audition and interview in the application portal. Applicants not selected to move forward with the admissions process will be notified via email and in their applicant portal. During your live online audition, you will be asked to perform five minutes of music of your choice to demonstrate your musicianship. Please note that any style of music can be performed at the audition. Your online interview will take place with Cecil Adderley, chair of the Music Education Department; Rhoda Bernard, assistant chair of the Music Education Department and the managing director of the Berklee Institute for Accessible Arts Education; and other Berklee Music Education faculty members.\n- Live online audition and interview dates: December 6\n- Live online audition and interview dates: March 27 and 28",
            "enType": "original"
          }
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "音乐教育研究生 2027 年**夏季（6 月最后一个周一）**开学，不是秋季。专业页的英语要求（TOEFL 91 / 4.5、IELTS 6.5、DET 120）与研究生总页（TOEFL 100 / 5，建议 IELTS 7.5）不同 ⚠️；Regular 结果日期专业页写 3 月 31 日，研究生截止页写 4 月 7 日 ⚠️。",
        "updated": "2026-10-17",
        "id": "berklee-pg-process-musiced",
        "level": "PG",
        "majors": [
          "musiced"
        ],
        "cat": "process",
        "order": 5,
        "prog": "Summer 2027 Entry · MM in Music Education 申请流程",
        "zh": "## Early Action\n- **2026 年 11 月 1 日**：网申截止\n- **11 月 9 日**：补充材料截止（预审面试、成绩单、语言成绩等）\n- **12 月 6 日**：线上考试与面试\n- **1 月 15 日前**：发录取结果\n## Regular\n- **2027 年 2 月 15 日**：网申截止\n- **2 月 22 日**：补充材料截止\n- **3 月 27、28 日**：线上考试与面试\n- **3 月 31 日前**：发录取结果（研究生截止页写 4 月 7 日 ⚠️）\n## 其他\n- **5 月 1 日**：交学费押金；**6 月最后一个周一**开学\n- 申请费不退（官网费用表：150 美元，Berklee 校友免）\n- 录取过程中自动参评 merit 奖学金，结果随录取一起发\n- 国际学生录取后须办 I-20 和 F-1 签证，可能需要几个月",
        "en": "## Early Action Deadlines\n- Deadline to submit the online application form: November 1\n- Deadline to submit supporting documents (Pre-screen, transcripts, language scores, etc.): November 9\n- Live online audition and interview dates: December 6\n- Admissions decisions issued by: January 15\n- Deadline to submit tuition deposit: May 1\n- Classes start: Last Monday in June\n## Regular Admission Deadlines\n- Deadline to submit the online application form: February 15\n- Deadline to submit supporting documents (Pre-screen, transcripts, language scores, etc.): February 22\n- Live online audition and interview dates: March 27 and 28\n- Admissions decisions issued by: March 31\n- Apply for regular admissions by February 15 to receive a decision by April 7.\n- Application fee (nonrefundable; waived for Berklee alumni): $150\nYou’ll be considered for a merit-based scholarship automatically through the admissions process.\nAdmitted international students must obtain an I-20 and an F-1 visa, and the process could take a couple of months.",
        "enType": "summary",
        "src": [
          "https://college.berklee.edu/music-education/how-to-apply-to-the-m-m-in-music-education",
          "https://college.berklee.edu/admissions/graduate/deadlines",
          "https://www.berklee.edu/student-accounts/tuition-and-related-costs"
        ]
      },
      {
        "school": "berklee",
        "country": "US",
        "verified": "2026-10-17",
        "note": "官网目前只有 2026–27 学年费用；音乐教育 MM 夏季开学，2027 夏季学期按 2026–27 费用表列出。总学分官网本页未写，未计算总学费。",
        "updated": "2026-10-17",
        "id": "berklee-pg-fees-musiced",
        "level": "PG",
        "majors": [
          "musiced"
        ],
        "cat": "fees",
        "order": 6,
        "prog": "Tuition and Related Costs 2026–2027 · MM in Music Education (for reference)",
        "zh": "- 以下为 **2026–27 学年**费用（官网尚未公布 2027–28）\n- MM 音乐教育学费**按学分收费**：**2,215 美元 / 学分**\n- 综合费：每学期修 3 学分及以上 **1,250 美元**，不足 3 学分 625 美元（秋、春、夏学期均收）\n- 医疗保险：秋季收 2,781 美元（覆盖全年）；2027 夏季学期对未在 2026 秋、2027 春就读的学生收 720 美元（音乐教育 6 月入学，按理适用此项 ⚠️推断）\n- 申请费 150 美元（不退，Berklee 校友免）；学费押金 **1,000 美元（不退）**\n- 录取过程中自动参评 merit 奖学金",
        "en": "## Tuition by Semester\n- M.M. in music education: $2,215 (billed per credit)\n## Comprehensive Fees\nCharged for the cost of noncurricular facilities, programs, and services.\n- M.M. in music education (three or more credits): $1,250\n- M.M. in music education (less than three credits): $625\n## Health Insurance\nCharged once per academic year—may be waived with proof of comparable insurance coverage.\n- Covers students for the entire year: $2,781\n- Charged to students who did not attend fall 2026 or spring 2027: $720\n## Entering Student Fees\n- Application fee (nonrefundable; waived for Berklee alumni): $150\n- Tuition deposit (music education; nonrefundable;): $1,000\nYou’ll be considered for a merit-based scholarship automatically through the admissions process.",
        "enType": "original",
        "src": [
          "https://www.berklee.edu/student-accounts/tuition-and-related-costs",
          "https://college.berklee.edu/music-education/how-to-apply-to-the-m-m-in-music-education"
        ]
      },
      {
        "id": "msm-english",
        "school": "msm",
        "country": "US",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 1,
        "prog": "English & Academic Requirements (BM / MM / PSD)",
        "zh": "- **直录语言要求**：**IELTS Academic 总分 6.0** 或 **TOEFL iBT 79 分**（部分博士 DMA / 伴奏方向要求更高）\n- 若专业面试表现优异但语言略差小分，可关注曼哈顿夏季语言衔接项目（Summer English Study）政策\n- 须在 **12 月 1 日前**提交成绩单、个人文书、两封推荐信与预审录像",
        "en": "Direct entry typically requires IELTS Academic 6.0 or TOEFL iBT 79 (higher for DMA and select majors). Application, transcripts, recommendations, and prescreening videos are due December 1.",
        "enType": "summary",
        "src": [
          "https://www.msmnyc.edu/admissions/international-applicants/"
        ],
        "ielts": [
          {
            "p": "BM / MM 常规直录",
            "pen": "BM / MM Direct",
            "o": "6.0",
            "m": "5.5"
          }
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      },
      {
        "id": "msm-audition",
        "school": "msm",
        "country": "US",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "audition",
        "order": 2,
        "prog": "预审录像与纽约 Audition Week 终审",
        "zh": "- 预审视频于 **12 月 1 日截止**，每首曲目须独立录制、镜头清晰展现手部与全身演奏姿态，不得剪辑拼接\n- 通过预审后于次年 2 月下旬至 3 月初参加曼哈顿音乐学院 Audition Week 终审及乐理/视唱摸底测试",
        "en": "Prescreening videos must be uploaded by December 1 with unedited single takes clearly showing hands and posture. Invited finalists audition during MSM Audition Week in late February / early March.",
        "enType": "summary",
        "src": [
          "https://www.msmnyc.edu/admissions/apply/prescreening-and-audition-procedures/"
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      },
      {
        "id": "curtis-english",
        "school": "curtis",
        "country": "US",
        "level": "ALL",
        "majors": [
          "@classical"
        ],
        "cat": "english",
        "order": 1,
        "prog": "全额学费奖学金制 · 学术与语言要求",
        "zh": "- 柯蒂斯音乐学院对所有录取学生提供**全额学费奖学金（Full-Tuition Scholarship）**，录取完全基于艺术水准与培养潜力\n- **本科学位（BM）与硕士（MM）非英语母语要求**：**TOEFL iBT 79 分或 IELTS Academic 6.5**（文凭类 Diploma 视年龄与学位申报情况核对当年官网简章）",
        "en": "Curtis provides full-tuition scholarships to all admitted students based solely on artistic merit. Bachelor and Master of Music degree candidates require TOEFL iBT 79 or IELTS 6.5.",
        "enType": "summary",
        "src": [
          "https://www.curtis.edu/admissions/"
        ],
        "ielts": [
          {
            "p": "BM / MM 学位线",
            "pen": "BM / MM Degree",
            "o": "6.5",
            "m": "6.0"
          }
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      },
      {
        "id": "curtis-audition",
        "school": "curtis",
        "country": "US",
        "level": "ALL",
        "majors": [
          "@classical"
        ],
        "cat": "audition",
        "order": 2,
        "prog": "预审视频与费城现场多轮复试",
        "zh": "- 网申与预审视频通常在 **12 月初截止**，曲目体量极大（如钢琴、小提琴常需准备完整巴赫大型作品、整套贝多芬/莫扎特奏鸣曲、全套大型协奏曲及多首浪漫派代表作）\n- 通过预审后必须本人亲赴费城参加现场初试与复试（Live Callback），不接受纯线上终审代替",
        "en": "Prescreening recordings are due in early December with extensive full-work repertoire requirements. Invited applicants must audition in person in Philadelphia.",
        "enType": "summary",
        "src": [
          "https://www.curtis.edu/admissions/audition-information/"
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      },
      {
        "id": "peabody-english",
        "school": "peabody",
        "country": "US",
        "level": "ALL",
        "majors": [
          "*"
        ],
        "cat": "english",
        "order": 1,
        "prog": "Academic & English Proficiency (BM / MM / MA)",
        "zh": "- 隶属约翰霍普金斯大学（Johns Hopkins University），兼具顶尖音乐学院专业训练与常春藤盟校级综合大学学术资源\n- **语言直录线**：**IELTS Academic 总分 6.5** 或 **TOEFL iBT 79 分**\n- 常规网申、两至三封推荐信与预审材料统一于 **12 月 1 日截止**",
        "en": "Part of The Johns Hopkins University. International applicants require IELTS Academic 6.5 or TOEFL iBT 79. Regular decision applications and prescreening media close December 1.",
        "enType": "summary",
        "src": [
          "https://peabody.jhu.edu/audition-apply/international-applicants/"
        ],
        "ielts": [
          {
            "p": "BM / MM / MA 直录",
            "pen": "BM / MM / MA",
            "o": "6.5",
            "m": "6.0"
          }
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      },
      {
        "id": "peabody-audition",
        "school": "peabody",
        "country": "US",
        "level": "ALL",
        "majors": [
          "@classical",
          "production",
          "musictech"
        ],
        "cat": "audition",
        "order": 2,
        "prog": "古典演奏预审 / 音乐科技与录音艺术作品集要求",
        "zh": "- **古典器乐与声乐**：12 月 1 日前上传无剪辑预审视频（涵盖巴洛克、古典完整奏鸣曲/协奏曲乐章、浪漫与现当代作品），入围后参加 2 月复试\n- **Computer Music / Recording Arts & Sciences（音乐制作科技与录音工程）**：须提交 **3–4 件代表性电子音乐创作、声音设计或多轨混音工程作品集**（附详细技术制作报告）并参加系主任技术面试，本科录音工程方向还需兼具一项器乐/声乐试音能力",
        "en": "Classical performance majors upload unedited prescreening videos by December 1. Computer Music and Recording Arts applicants submit 3–4 original compositions/engineering portfolios with technical documentation plus a faculty interview.",
        "enType": "summary",
        "src": [
          "https://peabody.jhu.edu/audition-apply/audition-requirements/"
        ],
        "verified": "2026-10-15",
        "note": "",
        "updated": "2026-10-15"
      }
    ]
  }
};
