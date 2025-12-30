let trs = document.querySelectorAll('tr');
            // 获取所有按钮元素
    for (let i = 0; i < trs.length; i++) {
        trs[i].addEventListener('mouseenter', function () {
            // 获取当前行下的所有按钮元素
            trs[i].style.backgroundColor = '#f2e2e2';
        });
        trs[i].addEventListener('mouseleave', function () {
            trs[i].style.backgroundColor = 'white';
        });
    }