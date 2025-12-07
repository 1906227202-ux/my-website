// 登录状态显示功能测试脚本 - 修复版

// 辅助函数：显示时间格式
function formatTestDate(date) {
    return new Date(date).toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
    });
}

// 测试场景1: 模拟未登录状态
function testLoggedOutState() {
    console.log('===== 测试场景1: 未登录状态 =====');
    
    try {
        // 清除登录相关的localStorage数据
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginToken');
        localStorage.removeItem('isLoggedIn');
        
        console.log('✅ 已清除所有登录状态数据');
        console.log('📋 预期显示: "游客用户" 和 "请登录以访问更多功能"');
        console.log('📋 登录按钮可见，退出按钮隐藏');
        console.log('📋 头像显示 "游" 字');
        console.log('📋 注册时间、上次登录和当前登录时间均隐藏');
        console.log('🔄 测试提示: 页面应自动更新，无需手动刷新');
        
        // 等待1秒让页面自动更新
        setTimeout(() => {
            console.log('\n⏱️  等待页面自动更新...');
            console.log('✅ 检查完成，可以查看页面显示效果');
        }, 1000);
    } catch (error) {
        console.error('❌ 测试未登录状态时出错:', error);
    }
}

// 测试场景2: 模拟普通用户登录状态
function testLoggedInState() {
    console.log('===== 测试场景2: 普通用户登录状态 =====');
    
    try {
        // 创建模拟用户数据
        const now = new Date();
        const mockUser = {
            id: 'test-user-123',
            username: '测试用户',
            loginTime: now.toISOString(),
            lastLoginTime: new Date(now.getTime() - 86400000).toISOString(), // 24小时前
            registrationDate: new Date(now.getTime() - 30 * 86400000).toISOString() // 30天前
        };
        
        // 设置登录状态
        localStorage.setItem('currentUser', JSON.stringify(mockUser));
        localStorage.setItem('loginToken', 'test-token-' + Math.random().toString(36).substring(2, 15));
        localStorage.setItem('isLoggedIn', 'true');
        
        console.log('✅ 已设置模拟登录状态数据');
        console.log('📋 预期显示用户名: "' + mockUser.username + '"');
        console.log('📋 预期显示账户信息: "' + mockUser.username + ' 的账户"');
        console.log('📋 预期显示注册时间: ' + formatTestDate(mockUser.registrationDate));
        console.log('📋 预期显示上次登录时间: ' + formatTestDate(mockUser.lastLoginTime));
        console.log('📋 预期显示当前登录时间: ' + formatTestDate(mockUser.loginTime));
        console.log('📋 预期头像显示用户名首字符: "测"');
        console.log('📋 登录按钮隐藏，退出按钮可见');
        console.log('🔄 测试提示: 页面应自动更新，无需手动刷新');
        
        // 等待1秒让页面自动更新
        setTimeout(() => {
            console.log('\n⏱️  等待页面自动更新...');
            console.log('✅ 检查完成，可以查看页面显示效果');
        }, 1000);
    } catch (error) {
        console.error('❌ 测试已登录状态时出错:', error);
        // 出错时清理状态
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginToken');
        localStorage.removeItem('isLoggedIn');
    }
}

// 测试场景3: 模拟实时登录状态变化
function testRealTimeUpdate() {
    console.log('===== 测试场景3: 实时登录状态变化 =====');
    
    try {
        console.log('🔄 开始模拟实时登录过程...');
        
        // 先设置为未登录状态
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginToken');
        localStorage.removeItem('isLoggedIn');
        console.log('✅ 步骤1: 已清除登录状态，页面应显示为游客模式');
        
        // 等待2秒
        setTimeout(() => {
            console.log('\n⏱️  2秒后模拟登录操作...');
            
            // 模拟登录
            const mockUser = {
                id: 'realtime-test-user',
                username: '实时测试',
                loginTime: new Date().toISOString(),
                lastLoginTime: new Date(Date.now() - 12 * 3600000).toISOString() // 12小时前
            };
            
            localStorage.setItem('currentUser', JSON.stringify(mockUser));
            localStorage.setItem('loginToken', 'realtime-token-' + Math.random().toString(36).substring(2, 15));
            localStorage.setItem('isLoggedIn', 'true');
            
            console.log('✅ 步骤2: 已模拟登录，页面应自动更新为登录状态');
            console.log('📋 预期看到页面从游客模式切换到用户"实时测试"的登录状态');
            
            // 等待2秒后模拟登出
            setTimeout(() => {
                console.log('\n⏱️  2秒后模拟登出操作...');
                
                localStorage.removeItem('currentUser');
                localStorage.removeItem('loginToken');
                localStorage.removeItem('isLoggedIn');
                
                console.log('✅ 步骤3: 已模拟登出，页面应自动更新为游客状态');
                console.log('📋 预期看到页面从登录状态切换回游客模式');
                console.log('\n✅ 实时更新测试完成！');
            }, 2000);
        }, 2000);
    } catch (error) {
        console.error('❌ 测试实时更新时出错:', error);
    }
}

// 测试场景4: 验证错误处理
function testErrorHandling() {
    console.log('===== 测试场景4: 错误处理测试 =====');
    
    try {
        console.log('🔄 测试损坏的用户数据处理...');
        
        // 设置损坏的用户数据
        localStorage.setItem('currentUser', 'invalid-json-data');
        localStorage.setItem('isLoggedIn', 'true');
        
        console.log('✅ 已设置损坏的用户数据');
        console.log('📋 预期: 系统应检测到损坏的数据并自动清除，显示为游客状态');
        
        setTimeout(() => {
            // 检查是否已清除损坏数据
            const remainingUser = localStorage.getItem('currentUser');
            const remainingLoggedIn = localStorage.getItem('isLoggedIn');
            
            if (!remainingUser && !remainingLoggedIn) {
                console.log('✅ 测试通过: 损坏的数据已被成功清除');
            } else {
                console.log('⚠️  注意: 数据可能仍存在，请检查控制台错误信息');
            }
            console.log('\n✅ 错误处理测试完成！');
        }, 1000);
    } catch (error) {
        console.error('❌ 测试错误处理时出错:', error);
    }
}

// 显示当前登录状态信息
function showCurrentStatus() {
    console.log('===== 当前登录状态信息 =====');
    
    try {
        const userJson = localStorage.getItem('currentUser');
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        
        console.log('当前登录状态:', isLoggedIn ? '✅ 已登录' : '❌ 未登录');
        
        if (userJson) {
            try {
                const user = JSON.parse(userJson);
                console.log('用户信息:');
                console.log('- 用户名:', user.username || '未设置');
                console.log('- 用户ID:', user.id || '未设置');
                if (user.loginTime) {
                    console.log('- 当前登录时间:', formatTestDate(user.loginTime));
                }
                if (user.lastLoginTime) {
                    console.log('- 上次登录时间:', formatTestDate(user.lastLoginTime));
                }
                if (user.registrationDate) {
                    console.log('- 注册时间:', formatTestDate(user.registrationDate));
                }
            } catch (e) {
                console.log('用户数据格式错误，无法解析');
            }
        } else {
            console.log('没有用户数据');
        }
    } catch (error) {
        console.error('获取当前状态时出错:', error);
    }
}

// 执行测试菜单
function showTestMenu() {
    console.log('\n====================================');
    console.log('🎯 登录状态显示功能测试工具 - 修复版');
    console.log('====================================');
    console.log('1. 查看当前登录状态');
    console.log('2. 测试未登录状态显示');
    console.log('3. 测试已登录状态显示');
    console.log('4. 测试实时状态更新功能');
    console.log('5. 测试错误数据处理');
    console.log('====================================');
}

// 运行测试脚本
showTestMenu();
console.log('\n使用方法:');
console.log('- 输入 showCurrentStatus() 查看当前状态');
console.log('- 输入 testLoggedOutState() 测试未登录状态');
console.log('- 输入 testLoggedInState() 测试已登录状态');
console.log('- 输入 testRealTimeUpdate() 测试实时更新');
console.log('- 输入 testErrorHandling() 测试错误处理');
console.log('\n✅ 页面会自动更新显示，无需手动刷新！');
console.log('💡 提示: 请打开浏览器控制台查看详细的状态更新日志');

