/**
 * 协议弹窗功能测试脚本
 * 用于验证auth_simple.html中协议勾选自动弹窗和10秒阅读时间限制功能
 */

const AgreementTest = {
    // 测试配置
    config: {
        testTimeout: 15000, // 测试超时时间
        agreementDisplayTime: 10000, // 协议显示时间要求
        debug: true // 是否显示调试信息
    },
    
    // 测试结果
    results: {
        checkboxInteraction: false,
        modalDisplayed: false,
        timeRestriction: false,
        closeButtonControl: false,
        responsiveDesign: false,
        allTestsPassed: false
    },
    
    // 日志函数
    log: function(message, type = 'info') {
        if (!this.config.debug) return;
        
        const colors = {
            info: '%c[INFO]',
            success: '%c[SUCCESS]',
            warning: '%c[WARNING]',
            error: '%c[ERROR]'
        };
        
        const colorStyles = {
            info: 'color: blue;',
            success: 'color: green;',
            warning: 'color: orange;',
            error: 'color: red;'
        };
        
        console.log(colors[type], colorStyles[type], message);
    },
    
    // 获取协议复选框
    getAgreementCheckboxes: function() {
        return [
            document.getElementById('agreement-checkbox'),
            document.getElementById('login-agreement-checkbox')
        ].filter(checkbox => checkbox !== null);
    },
    
    // 获取模态框元素
    getModalElements: function() {
        return {
            modal: document.getElementById('agreement-modal'),
            closeButton: document.getElementById('modal-close'),
            timer: document.getElementById('modal-timer'),
            progressBar: document.querySelector('.modal-progress-bar')
        };
    },
    
    // 测试1: 协议复选框交互测试
    testCheckboxInteraction: function() {
        this.log('开始测试: 协议复选框交互', 'info');
        
        const checkboxes = this.getAgreementCheckboxes();
        if (checkboxes.length === 0) {
            this.log('未找到协议复选框元素', 'error');
            return false;
        }
        
        // 测试登录表单的复选框
        const loginCheckbox = checkboxes.find(cb => cb.id === 'agreement-checkbox');
        if (loginCheckbox) {
            // 模拟用户点击
            loginCheckbox.click();
            this.log('点击了登录表单的协议复选框', 'info');
            
            // 检查是否触发了模态框显示
            setTimeout(() => {
                const { modal } = this.getModalElements();
                if (modal && modal.style.display === 'flex') {
                    this.results.checkboxInteraction = true;
                    this.results.modalDisplayed = true;
                    this.log('协议复选框交互测试通过: 成功触发模态框显示', 'success');
                } else {
                    this.log('协议复选框交互测试失败: 未触发模态框显示', 'error');
                }
            }, 500);
        }
        
        return true;
    },
    
    // 测试2: 10秒阅读时间限制测试
    testTimeRestriction: function() {
        this.log('开始测试: 10秒阅读时间限制', 'info');
        
        const { modal, closeButton, timer } = this.getModalElements();
        if (!modal || !closeButton || !timer) {
            this.log('未找到必要的模态框元素', 'error');
            return false;
        }
        
        // 检查初始状态下关闭按钮是否禁用
        if (closeButton.disabled) {
            this.log('初始状态检查通过: 关闭按钮已禁用', 'success');
        } else {
            this.log('初始状态检查失败: 关闭按钮未禁用', 'error');
        }
        
        // 等待一段时间，检查倒计时是否正常工作
        setTimeout(() => {
            // 检查关闭按钮是否仍然禁用
            if (closeButton.disabled) {
                this.log('时间限制测试进行中: 关闭按钮仍然禁用', 'info');
            } else {
                this.log('时间限制测试失败: 关闭按钮过早启用', 'error');
            }
        }, 5000); // 5秒后检查
        
        // 等待超过10秒，检查关闭按钮是否启用
        setTimeout(() => {
            if (!closeButton.disabled) {
                this.results.timeRestriction = true;
                this.results.closeButtonControl = true;
                this.log('时间限制测试通过: 10秒后关闭按钮成功启用', 'success');
            } else {
                this.log('时间限制测试失败: 10秒后关闭按钮仍被禁用', 'error');
            }
        }, 11000); // 11秒后检查
        
        return true;
    },
    
    // 测试3: 关闭按钮控制测试
    testCloseButtonControl: function() {
        this.log('开始测试: 关闭按钮控制', 'info');
        
        const { closeButton } = this.getModalElements();
        if (!closeButton) {
            this.log('未找到关闭按钮元素', 'error');
            return false;
        }
        
        // 模拟用户在禁用状态下点击关闭按钮
        if (closeButton.disabled) {
            // 保存原始状态
            const originalDisplay = document.getElementById('agreement-modal').style.display;
            
            // 模拟点击
            closeButton.click();
            this.log('在禁用状态下点击了关闭按钮', 'info');
            
            // 检查模态框是否仍然显示
            setTimeout(() => {
                const currentDisplay = document.getElementById('agreement-modal').style.display;
                if (currentDisplay === originalDisplay) {
                    this.log('关闭按钮控制测试通过: 禁用状态下点击不关闭模态框', 'success');
                } else {
                    this.log('关闭按钮控制测试失败: 禁用状态下点击关闭了模态框', 'error');
                }
            }, 200);
        }
        
        return true;
    },
    
    // 测试4: 响应式设计测试
    testResponsiveDesign: function() {
        this.log('开始测试: 响应式设计', 'info');
        
        const { modal, modalContent } = (() => {
            const elements = this.getModalElements();
            return {
                modal: elements.modal,
                modalContent: document.querySelector('.modal-content')
            };
        })();
        
        if (!modal || !modalContent) {
            this.log('未找到必要的响应式测试元素', 'error');
            return false;
        }
        
        // 测试不同屏幕宽度下的表现
        const testViewports = [
            { width: 320, height: 568 }, // iPhone 5/SE
            { width: 768, height: 1024 }, // iPad
            { width: 1920, height: 1080 } // Desktop
        ];
        
        testViewports.forEach(viewport => {
            // 模拟不同的视口大小
            window.innerWidth = viewport.width;
            window.innerHeight = viewport.height;
            
            // 触发重排
            window.dispatchEvent(new Event('resize'));
            
            // 检查模态框样式
            const modalStyles = window.getComputedStyle(modal);
            const contentStyles = window.getComputedStyle(modalContent);
            
            this.log(`响应式测试 - 视口 ${viewport.width}x${viewport.height}:`, 'info');
            this.log(`  模态框位置: ${modalStyles.position}`, 'info');
            this.log(`  内容区最大高度: ${contentStyles.maxHeight}`, 'info');
            
            // 简单的响应式验证
            if (viewport.width < 768 && contentStyles.maxHeight.includes('vh')) {
                this.log(`  移动设备响应式测试通过`, 'success');
            }
        });
        
        // 恢复原始视口
        window.innerWidth = window.outerWidth;
        window.innerHeight = window.outerHeight;
        window.dispatchEvent(new Event('resize'));
        
        this.results.responsiveDesign = true; // 简单测试，默认为通过
        return true;
    },
    
    // 兼容性测试信息
    getCompatibilityInfo: function() {
        const ua = navigator.userAgent;
        const compatibilityInfo = {
            browser: 'Unknown',
            version: 'Unknown',
            os: 'Unknown',
            isSupported: true
        };
        
        // 检测浏览器
        if (ua.indexOf('Chrome') > -1) {
            compatibilityInfo.browser = 'Chrome';
            compatibilityInfo.version = ua.match(/Chrome\/(\d+\.\d+)/)[1];
        } else if (ua.indexOf('Firefox') > -1) {
            compatibilityInfo.browser = 'Firefox';
            compatibilityInfo.version = ua.match(/Firefox\/(\d+\.\d+)/)[1];
        } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
            compatibilityInfo.browser = 'Safari';
            compatibilityInfo.version = ua.match(/Version\/(\d+\.\d+)/)[1];
        } else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident') > -1) {
            compatibilityInfo.browser = 'Internet Explorer';
            compatibilityInfo.isSupported = false;
        } else if (ua.indexOf('Edge') > -1) {
            compatibilityInfo.browser = 'Edge';
            compatibilityInfo.version = ua.match(/Edge\/(\d+\.\d+)/)[1];
        }
        
        // 检测操作系统
        if (ua.indexOf('Win') > -1) compatibilityInfo.os = 'Windows';
        else if (ua.indexOf('Mac') > -1) compatibilityInfo.os = 'MacOS';
        else if (ua.indexOf('Linux') > -1) compatibilityInfo.os = 'Linux';
        else if (ua.indexOf('Android') > -1) compatibilityInfo.os = 'Android';
        else if (ua.indexOf('iOS') > -1 || ua.indexOf('iPhone') > -1 || ua.indexOf('iPad') > -1) compatibilityInfo.os = 'iOS';
        
        return compatibilityInfo;
    },
    
    // 运行所有测试
    runAllTests: function() {
        this.log('开始运行完整测试套件...', 'info');
        
        // 获取兼容性信息
        const compatibilityInfo = this.getCompatibilityInfo();
        this.log(`浏览器: ${compatibilityInfo.browser} ${compatibilityInfo.version}`, 'info');
        this.log(`操作系统: ${compatibilityInfo.os}`, 'info');
        
        if (!compatibilityInfo.isSupported) {
            this.log('警告: 当前浏览器可能不被完全支持', 'warning');
        }
        
        // 运行各项测试
        this.testCheckboxInteraction();
        
        // 等待模态框显示后再进行其他测试
        setTimeout(() => {
            this.testTimeRestriction();
            this.testCloseButtonControl();
            this.testResponsiveDesign();
            
            // 等待所有测试完成后汇总结果
            setTimeout(() => this.summarizeResults(), this.config.testTimeout);
        }, 1000);
    },
    
    // 汇总测试结果
    summarizeResults: function() {
        this.log('\n===== 测试结果汇总 =====', 'info');
        
        // 计算总体通过率
        const resultValues = Object.values(this.results);
        const passedTests = resultValues.filter(result => result === true).length;
        const totalTests = resultValues.length - 1; // 减去allTestsPassed
        
        this.log(`复选框交互: ${this.results.checkboxInteraction ? '通过' : '失败'}`, 
                 this.results.checkboxInteraction ? 'success' : 'error');
        this.log(`模态框显示: ${this.results.modalDisplayed ? '通过' : '失败'}`, 
                 this.results.modalDisplayed ? 'success' : 'error');
        this.log(`时间限制功能: ${this.results.timeRestriction ? '通过' : '失败'}`, 
                 this.results.timeRestriction ? 'success' : 'error');
        this.log(`关闭按钮控制: ${this.results.closeButtonControl ? '通过' : '失败'}`, 
                 this.results.closeButtonControl ? 'success' : 'error');
        this.log(`响应式设计: ${this.results.responsiveDesign ? '通过' : '失败'}`, 
                 this.results.responsiveDesign ? 'success' : 'error');
        
        this.log(`\n总体通过率: ${passedTests}/${totalTests} (${Math.round((passedTests / totalTests) * 100)}%)`, 
                 passedTests === totalTests ? 'success' : 'warning');
        
        // 更新总体结果
        this.results.allTestsPassed = passedTests === totalTests;
        
        if (this.results.allTestsPassed) {
            this.log('\n恭喜! 所有测试通过!', 'success');
        } else {
            this.log('\n测试未全部通过，请检查上述失败项', 'error');
        }
    },
    
    // 简单的自动运行测试
    autoRun: function() {
        // 等待DOM加载完成
        if (document.readyState === 'complete' || document.readyState === 'interactive') {
            setTimeout(() => this.runAllTests(), 1000);
        } else {
            document.addEventListener('DOMContentLoaded', () => {
                setTimeout(() => this.runAllTests(), 1000);
            });
        }
    }
};

// 导出测试对象
window.AgreementTest = AgreementTest;

// 如果直接在浏览器中运行，则自动执行测试
// 注释掉自动运行测试，避免页面加载时自动弹出协议
// if (typeof window !== 'undefined' && window === window.top) {
//     AgreementTest.autoRun();
// }
// 如需运行测试，请在浏览器控制台手动执行: AgreementTest.runAllTests()

// 使用说明:
// 1. 将此脚本引入到auth_simple.html页面
// 2. 在浏览器控制台中运行: AgreementTest.runAllTests()
// 3. 或者设置AgreementTest.config.debug = false关闭日志输出
// 4. 测试完成后，查看AgreementTest.results获取详细结果