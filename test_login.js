// 测试登录功能
// 此文件用于测试登录后是否能正确显示用户账户信息

// 模拟用户登录数据
const testUserData = {
    id: 'test_user_001',
    username: '测试用户',
    email: 'test@example.com',
    registrationDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString(), // 30天前注册
    createTime: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30).toISOString()
};

// 测试登录函数
function testLogin() {
    console.log('=== 测试登录功能 ===');
    
    try {
        // 调用登录成功处理函数
        if (typeof handleLoginSuccess !== 'undefined') {
            handleLoginSuccess(testUserData);
        } else {
            // 如果handleLoginSuccess函数不可用，手动设置登录状态
            const loginTime = new Date().toISOString();
            const loginToken = 'test_token_' + Date.now();
            
            const userInfo = {
                id: testUserData.id,
                username: testUserData.username,
                email: testUserData.email,
                loggedIn: true,
                loginTime: loginTime,
                lastLoginTime: loginTime,
                loginToken: loginToken,
                registrationDate: testUserData.registrationDate
            };
            
            localStorage.setItem('currentUser', JSON.stringify(userInfo));
            localStorage.setItem('loginToken', loginToken);
            localStorage.setItem('isLoggedIn', 'true');
            
            console.log('✅ 手动设置登录状态成功');
            console.log('用户信息:', userInfo);
            
            // 跳转到个人中心页面
            setTimeout(() => {
                window.location.href = 'my_account.html';
            }, 1000);
        }
    } catch (error) {
        console.error('❌ 测试登录失败:', error);
    }
}

// 测试登出函数
function testLogout() {
    console.log('=== 测试登出功能 ===');
    
    try {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('loginToken');
        localStorage.setItem('isLoggedIn', 'false');
        
        console.log('✅ 登出成功');
        
        // 刷新页面以显示游客状态
        window.location.reload();
    } catch (error) {
        console.error('❌ 测试登出失败:', error);
    }
}

// 检查当前登录状态
function checkCurrentLoginStatus() {
    console.log('=== 检查当前登录状态 ===');
    
    try {
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        const currentUserJson = localStorage.getItem('currentUser');
        
        console.log('登录状态:', isLoggedIn ? '✅ 已登录' : '❌ 未登录');
        
        if (currentUserJson) {
            const currentUser = JSON.parse(currentUserJson);
            console.log('用户信息:');
            console.log('- 用户名:', currentUser.username);
            console.log('- 用户ID:', currentUser.id);
            console.log('- 邮箱:', currentUser.email);
            console.log('- 注册时间:', new Date(currentUser.registrationDate).toLocaleDateString());
            console.log('- 登录时间:', new Date(currentUser.loginTime).toLocaleString());
        } else {
            console.log('用户信息: 无');
        }
    } catch (error) {
        console.error('❌ 检查登录状态失败:', error);
    }
}

// 页面加载时自动检查登录状态
window.addEventListener('load', function() {
    checkCurrentLoginStatus();
    
    // 为登录按钮添加测试功能（如果存在）
    const loginBtn = document.querySelector('.btn-primary');
    if (loginBtn && loginBtn.textContent.includes('登录')) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault();
            testLogin();
        });
    }
    
    // 为登出按钮添加测试功能（如果存在）
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            testLogout();
        });
    }
});

// 导出测试函数（供其他页面使用）
window.testLogin = testLogin;
window.testLogout = testLogout;
window.checkCurrentLoginStatus = checkCurrentLoginStatus;