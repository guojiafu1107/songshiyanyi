// 宋史演义知识库 - 交互式时间线

const TIMELINE_DATA = [
    { year: "927", event: "赵匡胤出生（香孩儿出世）", chapter: 1, category: "birth" },
    { year: "960", event: "陈桥兵变，黄袍加身，北宋建立", chapter: 5, category: "founding" },
    { year: "961", event: "杯酒释兵权", chapter: 7, category: "politics" },
    { year: "963", event: "南下戡定荆湘", chapter: 8, category: "military" },
    { year: "965", event: "后蜀灭亡", chapter: 9, category: "military" },
    { year: "971", event: "南汉覆灭", chapter: 10, category: "military" },
    { year: "975", event: "南唐灭亡", chapter: 10, category: "military" },
    { year: "976", event: "烛影斧声，宋太祖驾崩，宋太宗即位", chapter: 12, category: "politics" },
    { year: "979", event: "高梁河之战，宋军大败", chapter: 14, category: "military" },
    { year: "986", event: "杨业战死李陵碑", chapter: 17, category: "military" },
    { year: "1004", event: "澶渊之盟", chapter: 23, category: "treaty" },
    { year: "1022", event: "宋真宗驾崩，宋仁宗即位", chapter: 24, category: "politics" },
    { year: "1038", event: "李元昊称帝，建立西夏", chapter: 28, category: "founding" },
    { year: "1043", event: "庆历新政", chapter: 30, category: "reform" },
    { year: "1069", event: "王安石变法开始", chapter: 36, category: "reform" },
    { year: "1085", event: "神宗驾崩，高太后垂帘听政", chapter: 43, category: "politics" },
    { year: "1100", event: "宋徽宗即位", chapter: 48, category: "politics" },
    { year: "1102", event: "蔡京拜相", chapter: 49, category: "politics" },
    { year: "1115", event: "完颜阿骨打建立金国", chapter: 54, category: "founding" },
    { year: "1120", event: "方腊起义", chapter: 55, category: "rebellion" },
    { year: "1125", event: "金灭辽", chapter: 58, category: "military" },
    { year: "1127", event: "靖康之变，北宋灭亡", chapter: 62, category: "fall" },
    { year: "1127", event: "赵构称帝，南宋建立", chapter: 63, category: "founding" },
    { year: "1130", event: "黄天荡之战，韩世忠大败金兵", chapter: 67, category: "military" },
    { year: "1140", event: "岳飞北伐，郾城大捷", chapter: 70, category: "military" },
    { year: "1142", event: "岳飞冤死风波亭", chapter: 75, category: "tragedy" },
    { year: "1141", event: "绍兴和议", chapter: 76, category: "treaty" },
    { year: "1161", event: "采石之战，虞允文大破金兵", chapter: 78, category: "military" },
    { year: "1189", event: "宋光宗即位", chapter: 82, category: "politics" },
    { year: "1194", event: "宋宁宗即位", chapter: 83, category: "politics" },
    { year: "1206", event: "开禧北伐", chapter: 85, category: "military" },
    { year: "1206", event: "铁木真称成吉思汗", chapter: 87, category: "founding" },
    { year: "1208", event: "嘉定和议", chapter: 86, category: "treaty" },
    { year: "1227", event: "蒙古灭西夏", chapter: 87, category: "military" },
    { year: "1234", event: "宋蒙联合灭金", chapter: 91, category: "military" },
    { year: "1235", event: "端平入洛，宋蒙战争全面爆发", chapter: 92, category: "military" },
    { year: "1259", event: "钓鱼城之战，蒙哥战死", chapter: 95, category: "military" },
    { year: "1260", event: "忽必烈即位", chapter: 96, category: "politics" },
    { year: "1267", event: "襄阳之战开始", chapter: 97, category: "military" },
    { year: "1273", event: "襄阳失陷", chapter: 97, category: "military" },
    { year: "1274", event: "元军大举南下", chapter: 98, category: "military" },
    { year: "1276", event: "临安陷落，宋恭帝被掳", chapter: 99, category: "fall" },
    { year: "1278", event: "宋端宗驾崩，赵昺即位", chapter: 99, category: "politics" },
    { year: "1279", event: "厓山海战，南宋灭亡", chapter: 100, category: "fall" },
];

// 如果页面包含时间线容器，则渲染时间线
document.addEventListener('DOMContentLoaded', () => {
    const timelineContainer = document.getElementById('timeline-container');
    if (timelineContainer) {
        renderTimeline(timelineContainer);
    }
});

function renderTimeline(container) {
    const sortedData = [...TIMELINE_DATA].sort((a, b) => parseInt(a.year) - parseInt(b.year));
    
    const categoryLabels = {
        'birth': '诞生',
        'founding': '建国',
        'politics': '政治',
        'military': '军事',
        'treaty': '和约',
        'reform': '变法',
        'rebellion': '起义',
        'tragedy': '悲剧',
        'fall': '灭亡',
    };
    
    sortedData.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.innerHTML = `
            <div class="timeline-marker"></div>
            <div class="timeline-content">
                <div class="event-date">${item.year} 年 · ${categoryLabels[item.category] || item.category}</div>
                <h3>${item.event}</h3>
                <p>第 ${item.chapter} 章</p>
            </div>
        `;
        container.appendChild(div);
    });
}
