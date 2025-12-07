// 测试模型配置的脚本

// 模拟原始的modelConfigs对象结构
const modelConfigs = {
    '春秋铸客大鼎（安徽）': {
        type: 'iframe',
        iframeSrc: 'https://3dconvert.nsdt.cloud/conv/share?uid=frame-133030cf87-1764509511330&hideTitle=1&hideFooter=1&hideOperator=1&hideInfo=1&transparent=0'
    }
};

// 模拟loadModel函数的关键部分
function testLoadModel(modelName) {
    console.log('测试加载模型:', modelName);
    
    // 检查是否需要处理iframe类型的模型
    const config = modelConfigs[modelName];
    
    if (!config) {
        console.error('未找到模型配置:', modelName);
        return false;
    }
    
    console.log('模型配置:', config);
    
    // 检查配置是否正确
    if (config.type === 'iframe' && config.iframeSrc) {
        console.log('✓ 模型配置正确，iframe链接:', config.iframeSrc);
        return true;
    } else {
        console.error('✗ 模型配置无效:', config);
        return false;
    }
}

// 测试春秋铸客大鼎（安徽）
const testResult = testLoadModel('春秋铸客大鼎（安徽）');
console.log('\n测试结果:', testResult ? '通过' : '失败');
console.log('请在实际浏览器环境中打开index.分类.html文件以验证完整的模型切换功能。');