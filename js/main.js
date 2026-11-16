function generateLinksHTML(itemList) {
    var html = '';
    for (var i = 0; i < itemList.length; i++) {
        var item = itemList[i];
        html += '<li' + (i % 2 == 0 ? ' class="bg"' : '') + '>';
        html += '<h2>' + item.title + '</h2>';
        html += '<div class="span_box">';
        item.web.forEach(function (link) {
            html += '<span><a href="' + link.url + '" target="_blank">' + link.name + '</a></span>';
        });
        html += '</div>';
        html += '</li>';
    }
    return html;
}

function filterLinks(keyword) {
    var kw = keyword.trim().toLowerCase();
    var categories = document.querySelectorAll('.list_ul > li');
    for (var i = 0; i < categories.length; i++) {
        var li = categories[i];
        var matchAll = li.querySelector('h2').textContent.toLowerCase().indexOf(kw) !== -1;
        var spans = li.querySelectorAll('.span_box > span');
        var visible = 0;
        for (var j = 0; j < spans.length; j++) {
            var show = kw === '' || matchAll || spans[j].textContent.toLowerCase().indexOf(kw) !== -1;
            spans[j].style.display = show ? '' : 'none';
            if (show) visible++;
        }
        li.style.display = kw === '' || visible > 0 ? '' : 'none';
    }
}

function initNav(itemList) {
    var root = document.querySelector('.list_ul');
    if (!root) return;
    root.innerHTML = generateLinksHTML(itemList);
    var input = document.querySelector('.search_input');
    if (input) input.addEventListener('input', function () { filterLinks(this.value); });
}

if (typeof document !== 'undefined' && typeof itemList !== 'undefined') {
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function () { initNav(itemList); });
    } else {
        initNav(itemList);
    }
}
