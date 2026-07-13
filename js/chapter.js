// 宋史演义知识库 - 章节页交互脚本

document.addEventListener('DOMContentLoaded', () => {
    // 实体高亮开关
    const toggleEntitiesBtn = document.getElementById('toggle-entities');
    if (toggleEntitiesBtn) {
        let entitiesVisible = true;
        toggleEntitiesBtn.addEventListener('click', () => {
            entitiesVisible = !entitiesVisible;
            const entities = document.querySelectorAll('.entity');
            entities.forEach(el => {
                el.classList.toggle('hidden', !entitiesVisible);
            });
            toggleEntitiesBtn.textContent = entitiesVisible ? '隐藏实体高亮' : '显示实体高亮';
        });
    }
    
    // 段落编号开关
    const toggleParaBtn = document.getElementById('toggle-para-nums');
    if (toggleParaBtn) {
        let paraNumsVisible = true;
        toggleParaBtn.addEventListener('click', () => {
            paraNumsVisible = !paraNumsVisible;
            document.querySelectorAll('.para-num').forEach(el => {
                el.classList.toggle('hidden', !paraNumsVisible);
            });
            toggleParaBtn.textContent = paraNumsVisible ? '隐藏段落编号' : '显示段落编号';
        });
    }
    
    // 按类别筛选实体
    document.querySelectorAll('.filter-check').forEach(check => {
        check.addEventListener('change', () => {
            const category = check.dataset.cat;
            const isChecked = check.checked;
            const colorMap = {
                '人物': 'person',
                '地名': 'place',
                '事件': 'event',
                '政权': 'regime',
                '官职': 'title',
                '制度': 'system',
            };
            const cssClass = colorMap[category];
            if (cssClass) {
                document.querySelectorAll(`.entity.${cssClass}`).forEach(el => {
                    el.classList.toggle('hidden', !isChecked);
                });
            }
        });
    });
    
    // 实体点击（可扩展为跳转到 Wiki）
    document.querySelectorAll('.entity').forEach(el => {
        el.addEventListener('click', () => {
            const entityName = el.dataset.entity;
            const category = el.dataset.category;
            if (entityName) {
                console.log(`实体: ${entityName} (${category})`);
            }
        });
    });
});
