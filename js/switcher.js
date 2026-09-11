// 版本切换器
(function() {
    const selector = document.getElementById('version-selector');
    const contentFrame = document.getElementById('content-frame');

    // 定义所有可用的版本（手动维护列表）
    const versions = [
        { file: 'default.html', name: '默认页面' },
        { file: 'about.html', name: '关于我' },
        { file: 'portfolio.html', name: '作品集' }
    ];

    // 初始化选择器
    function initSelector() {
        selector.innerHTML = '';
        versions.forEach((version, index) => {
            const option = document.createElement('option');
            option.value = version.file;
            option.textContent = version.name;
            selector.appendChild(option);
        });

        // 从 URL hash 读取初始版本
        const hash = window.location.hash.substring(1);
        if (hash && versions.find(v => v.file === hash)) {
            selector.value = hash;
            loadVersion(hash);
        } else {
            selector.value = versions[0].file;
            loadVersion(versions[0].file);
        }
    }

    // 加载指定版本
    function loadVersion(filename) {
        contentFrame.src = `versions/${filename}`;
        window.location.hash = filename;
    }

    // 监听选择器变化
    selector.addEventListener('change', function() {
        loadVersion(this.value);
    });

    // 监听浏览器前进/后退
    window.addEventListener('hashchange', function() {
        const hash = window.location.hash.substring(1);
        if (hash && versions.find(v => v.file === hash)) {
            selector.value = hash;
            contentFrame.src = `versions/${hash}`;
        }
    });

    // 初始化
    initSelector();

    // 添加新版本的说明
    console.log('💡 如何添加新版本：');
    console.log('1. 将新的 HTML 文件放入 versions/ 文件夹');
    console.log('2. 在 js/switcher.js 的 versions 数组中添加新条目');
    console.log('3. Git 提交并推送到 GitHub');
})();
