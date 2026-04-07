/* ============================================
   大考中心成績查詢 - JavaScript 邏輯
   ============================================ */

// ================================================
// 初始化
// ================================================
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
    attachEventListeners();
});

// ================================================
// 初始化表單
// ================================================
function initializeForm() {
    console.log('表單已初始化');
    // 可在此放置初始化邏輯
}

// ================================================
// 事件監聽器
// ================================================
function attachEventListeners() {
    // 表單提交事件
    const form = document.getElementById('scoreSearchForm');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }

    // 表單輸入框 - 實時移除錯誤提示
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            clearError(this);
        });
        input.addEventListener('input', function() {
            clearError(this);
        });
    });
}

// ================================================
// 表單提交處理
// ================================================
function handleFormSubmit(event) {
    event.preventDefault();
    
    console.log('表單提交中...');
    
    // 清除所有之前的錯誤提示
    clearAllErrors();
    
    // 獲取表單值
    const testID = document.getElementById('TestID').value.trim();
    const pid = document.getElementById('PID').value.trim();
    const captcha = document.getElementById('Captcha').value.trim();
    
    // 驗證
    let isValid = true;
    
    if (!validateTestID(testID)) {
        showError('TestID', '應試號碼必須為 8~10 位數字');
        isValid = false;
    }
    
    if (!validatePID(pid)) {
        showError('PID', '身分證號格式不正確');
        isValid = false;
    }
    
    if (!captcha) {
        showError('Captcha', '請輸入驗證碼');
        isValid = false;
    }
    
    if (!isValid) {
        console.log('表單驗證失敗');
        return;
    }
    
    // 驗證通過
    console.log('表單驗證成功', {
        testID,
        pid,
        captcha
    });
    
    // 顯示成功消息
    alert('成績查詢中，請稍候...\n\n（此為示意頁面，實際系統會顯示成績資訊）');
    
    // 重置表單
    resetForm();
}

// ================================================
// 驗證函數
// ================================================

/* 驗證應試號碼：8~10位數字 */
function validateTestID(value) {
    const regex = /^\d{8,10}$/;
    return regex.test(value);
}

/* 驗證身分證號或居留證號
   台灣身分證：1個英文字母 + 9個數字
   居留證號：10位數字
*/
function validatePID(value) {
    const idPattern = /^[A-Z]\d{9}$/;           // 身分證
    const residencePattern = /^\d{10}$/;        // 居留證
    
    return idPattern.test(value) || residencePattern.test(value);
}

// ================================================
// 錯誤處理
// ================================================

/* 顯示特定欄位的錯誤 */
function showError(fieldId, message) {
    const input = document.getElementById(fieldId);
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (!input || !errorElement) return;
    
    // 添加錯誤樣式
    input.classList.add('is-invalid');
    
    // 顯示錯誤訊息
    errorElement.textContent = message;
    errorElement.classList.add('show');
}

/* 清除特定欄位的錯誤 */
function clearError(inputElement) {
    const fieldId = inputElement.id;
    const errorElement = document.getElementById(fieldId + 'Error');
    
    if (!errorElement) return;
    
    inputElement.classList.remove('is-invalid');
    errorElement.classList.remove('show');
    errorElement.textContent = '';
}

/* 清除所有錯誤 */
function clearAllErrors() {
    const inputs = document.querySelectorAll('.form-control');
    inputs.forEach(input => {
        clearError(input);
    });
}

// ================================================
// 驗證碼功能
// ================================================

/* 刷新驗證碼 */
function refreshCaptcha() {
    const captchaImage = document.getElementById('valiCode');
    const captchaInput = document.getElementById('Captcha');
    
    console.log('刷新驗證碼');
    
    if (!captchaImage) return;
    
    // 更新驗證碼圖片（加入時間戳避免快取）
    const timestamp = new Date().getTime();
    captchaImage.src = `https://ap.ceec.edu.tw/RegExam/User/CaptchaImage?time=${timestamp}`;
    
    // 清空驗證碼輸入框
    if (captchaInput) {
        captchaInput.value = '';
        clearError(captchaInput);
    }
    
    console.log('驗證碼已刷新');
}

// ================================================
// 重置表單
// ================================================
function resetForm() {
    const form = document.getElementById('scoreSearchForm');
    if (form) {
        form.reset();
    }
    clearAllErrors();
    console.log('表單已重置');
}

// ================================================
// 開發者工具（可移除）
// ================================================

/* 在控制台輸出表單狀態（用於測試） */
function getFormState() {
    return {
        testID: document.getElementById('TestID').value,
        pid: document.getElementById('PID').value,
        captcha: document.getElementById('Captcha').value
    };
}

console.log('%c大考中心成績查詢系統已載入', 'color: #007BFF; font-size: 14px; font-weight: bold;');
console.log('在控制台輸入 getFormState() 查看表單狀態');
