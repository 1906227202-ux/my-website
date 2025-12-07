// 模态框功能模块
console.log('modal.js文件已加载');

// 立即将函数添加到全局作用域，确保在任何时候都可用
window.openModal = function(modalId) {
    console.log('openModal函数被调用，模态框ID:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        console.log('找到模态框元素:', modal);
        console.log('当前display样式:', modal.style.display);
        modal.style.display = 'flex';
        console.log('修改后display样式:', modal.style.display);
        // 阻止背景滚动
        document.body.style.overflow = 'hidden';
        console.log('背景滚动已禁止');
    } else {
        console.error('未找到模态框元素:', modalId);
        // 尝试列出所有模态框元素
        const allModals = document.querySelectorAll('.modal');
        console.log('页面上所有模态框元素:', allModals);
    }
}

window.closeModal = function(modalId) {
    console.log('closeModal函数被调用，模态框ID:', modalId);
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        // 恢复背景滚动
        document.body.style.overflow = 'auto';
        console.log('模态框已关闭，背景滚动已恢复');
    } else {
        console.error('未找到模态框元素:', modalId);
    }
}

// 点击模态框外部关闭
function setupModalOutsideClose() {
    console.log('设置模态框外部点击关闭功能');
    window.addEventListener('click', function(event) {
        console.log('检测到点击事件，目标元素:', event.target);
        if (event.target.classList.contains('modal')) {
            console.log('点击了模态框外部，关闭模态框');
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// 初始化模态框功能
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM已加载，初始化模态框功能');
    setupModalOutsideClose();
    
    // 再次确保函数在全局作用域可用（冗余但安全）
    window.openModal = window.openModal;
    window.closeModal = window.closeModal;
    
    console.log('模态框功能初始化完成');
    console.log('全局作用域中的openModal:', window.openModal);
    console.log('全局作用域中的closeModal:', window.closeModal);
});

// 添加一个测试按钮，用于验证模态框功能是否正常工作
document.addEventListener('DOMContentLoaded', function() {
    console.log('尝试添加测试按钮');
    const testButton = document.createElement('button');
    testButton.textContent = '测试模态框功能';
    testButton.style.position = 'fixed';
    testButton.style.top = '10px';
    testButton.style.right = '10px';
    testButton.style.zIndex = '9999';
    testButton.onclick = function() {
        console.log('测试按钮被点击');
        window.openModal('favorites-modal');
    };
    document.body.appendChild(testButton);
    console.log('测试按钮已添加');
});