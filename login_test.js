// 登录状态测试脚本
// 用于验证登录状态管理功能在不同场景下的正确性

// 测试计划：
// 1. 测试登录状态检测
// 2. 测试登录状态切换
// 3. 测试多标签页同步
// 4. 测试错误处理机制

// 运行此脚本以查看当前登录状态
testCurrentLoginStatus();

function testCurrentLoginStatus() {
    console.log('======= 登录状态测试 =======');
    
    try {
        // 检查localStorage是否可用
        if (typeof localStorage === 'undefined') {
            console.error('localStorage不可用');
            return;
        }
        
        // 读取当前登录状态
        const isLoggedIn = localStorage.getItem('isLoggedIn');
        const currentUserJson = localStorage.getItem('currentUser');
        const loginToken = localStorage.getItem('loginToken');
        
        console.log('当前登录状态:', isLoggedIn);
        console.log('是否有登录令牌:', !!loginToken);
        console.log('是否有用户数据:', !!currentUserJson);
        
        // 尝试解析用户数据
        if (currentUserJson) {
            try {
                const userData = JSON.parse(currentUserJson);
                console.log('用户信息:', {
                    id: userData.id,
                    username: userData.username,
                    loggedIn: userData.loggedIn,
                    hasLoginTime: !!userData.loginTime,
                    hasLastLoginTime: !!userData.lastLoginTime
                });
            } catch (e) {
                console.error('解析用户数据失败:', e);
            }
        }
        
        // 验证数据一致性
        console.log('\n数据一致性检查:');
        const shouldBeLoggedIn = isLoggedIn === 'true' && currentUserJson;
        if (isLoggedIn === 'true' && !currentUserJson) {
            console.warn('⚠️ 不一致: isLoggedIn为true但无用户数据');
        }
        if (isLoggedIn !== 'true' && currentUserJson) {
            console.warn('⚠️ 不一致: isLoggedIn不为true但有用户数据');
        }
        
        // 显示测试建议
        console.log('\n======= 测试建议 =======');
        console.log('1. 打开auth_simple.html页面，使用测试账号登录:');
        console.log('   - 用户名: test');
        console.log('   - 密码: 123456');
        console.log('2. 登录成功后确认my_account.html正确显示用户信息');
        console.log('3. 测试多标签页同步:');
        console.log('   - 在一个标签页登录');
        console.log('   - 在另一个标签页打开my_account.html');
        console.log('   - 确认两个标签页都显示登录状态');
        console.log('4. 测试退出登录功能');
        console.log('5. 刷新页面，确认状态保持正确');
        
    } catch (error) {
        console.error('测试过程中发生错误:', error);
    }
}

// 提供清理功能，用于测试前重置状态
function resetLoginState() {
    try {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginToken');
        localStorage.setItem('isLoggedIn', 'false');
        console.log('已重置登录状态');
    } catch (e) {
        console.error('重置登录状态失败:', e);
    }
}

// 提供测试登录功能
function testLogin(username, userId) {
    try {
        const loginTime = new Date().toISOString();
        const loginToken = 'test_token_' + Date.now();
        
        const userInfo = {
            id: userId || 'test_user_id',
            username: username || 'test_user',
            loggedIn: true,
            loginTime: loginTime,
            lastLoginTime: loginTime,
            loginToken: loginToken
        };
        
        localStorage.setItem('currentUser', JSON.stringify(userInfo));
        localStorage.setItem('loginToken', loginToken);
        localStorage.setItem('isLoggedIn', 'true');
        
        console.log('已设置测试登录状态:', userInfo.username);
    } catch (e) {
        console.error('设置测试登录状态失败:', e);
    }
}

// 测试场景示例
function runTestScenarios() {
    console.log('\n======= 开始测试场景 =======');
    
    // 场景1: 模拟正常登录
    console.log('\n场景1: 模拟正常登录');
    testLogin('test_scenario_user', 'scenario_user_id');
    testCurrentLoginStatus();
    
    // 场景2: 模拟数据不一致
    console.log('\n场景2: 模拟数据不一致');
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.removeItem('currentUser');
    testCurrentLoginStatus();
    
    // 场景3: 清理并恢复正常
    console.log('\n场景3: 清理并恢复');
    resetLoginState();
    testCurrentLoginStatus();
    
    console.log('\n======= 测试场景完成 =======');
}

// 暴露方法供手动测试
window.loginTests = {
    checkStatus: testCurrentLoginStatus,
    resetState: resetLoginState,
    testLogin: testLogin,
    runScenarios: runTestScenarios
};

console.log('\n使用以下命令进行手动测试:');
console.log('loginTests.checkStatus() - 检查当前登录状态');
console.log('loginTests.resetState() - 重置登录状态');
console.log('loginTests.testLogin("username", "userid") - 模拟登录');
console.log('loginTests.runScenarios() - 运行完整测试场景');