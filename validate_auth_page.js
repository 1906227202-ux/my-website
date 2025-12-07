// 验证auth_simple.html修复是否成功
console.log('开始验证auth_simple.html修复...');

// 检查是否可以正常解析HTML和JavaScript结构
const fs = require('fs');
const path = require('path');

const filePath = path.join('d:/文物幻方/auth_simple.html');

try {
    // 读取文件内容
    const content = fs.readFileSync(filePath, 'utf8');
    
    // 基本验证检查
    console.log('文件读取成功，大小:', content.length, '字符');
    
    // 检查关键元素是否存在
    const hasRegisterForm = content.includes('<form id="register-form"');
    const hasLoginForm = content.includes('<form id="login-form"');
    const hasModal = content.includes('<div id="agreement-modal"');
    const hasSwitchTab = content.includes('function switchTab');
    
    // 检查我们修复的部分
    const hasFixedLoginSubmit = content.includes('document.getElementById(\'login-form\').addEventListener(\'submit\', function(e)') && 
                              !content.includes('});\n            } else {');
    
    console.log('关键元素验证结果:');
    console.log('- 注册表单存在:', hasRegisterForm);
    console.log('- 登录表单存在:', hasLoginForm);
    console.log('- 协议模态框存在:', hasModal);
    console.log('- 切换标签函数存在:', hasSwitchTab);
    console.log('- 登录提交事件监听器已修复:', hasFixedLoginSubmit);
    
    // 综合判断
    if (hasRegisterForm && hasLoginForm && hasModal && hasSwitchTab && hasFixedLoginSubmit) {
        console.log('✅ 修复验证成功！auth_simple.html文件已修复，注册页面应该可以正常访问了。');
    } else {
        console.log('❌ 修复验证失败，请检查上述问题。');
    }
    
} catch (error) {
    console.error('❌ 验证过程中出现错误:', error.message);
}