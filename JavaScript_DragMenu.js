const menuList = document.getElementById('menu-list');

menuList.addEventListener('dragstart', (e) => {
    e.dataTransfer.setData('text/plain', e.target.innerHTML);
    e.target.style.opacity = '0.5';
});

menuList.addEventListener('dragend', (e) => {
    e.target.style.opacity = '1';
});

menuList.addEventListener('dragover', (e) => {
    e.preventDefault();
});

menuList.addEventListener('drop', (e) => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text/plain');
    const draggedElement = document.querySelector(`li:contains('${data}')`);

    if (draggedElement && e.target.tagName === 'LI') {
        const droppedElement = e.target;
        const parent = droppedElement.parentNode;
        const indexDragged = Array.from(parent.children).indexOf(draggedElement);
        const indexDropped = Array.from(parent.children).indexOf(droppedElement);

        if (indexDragged < indexDropped) {
            parent.insertBefore(draggedElement, droppedElement.nextSibling);
        } else {
            parent.insertBefore(draggedElement, droppedElement);
        }
    }
});

// Custom :contains() selector for case-insensitive search
jQuery.expr[':'].contains = function (a, i, m) {
    return jQuery(a).text().toUpperCase()
        .indexOf(m[3].toUpperCase()) >= 0;
};