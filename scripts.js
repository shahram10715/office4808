document.addEventListener('DOMContentLoaded', function () {
    const buttons = document.querySelectorAll('.tab-button');
    const contents = document.querySelectorAll('.tab-content');

    function activate(tab) {
        buttons.forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        contents.forEach(c => c.classList.toggle('active', c.id === tab));
    }

    buttons.forEach(btn => {
        btn.addEventListener('click', () => activate(btn.dataset.tab));
    });

    const projectListBody = document.getElementById('project-list-body');

    fetch('https://raw.githubusercontent.com/shahram10715/office4808/refs/heads/main/List_of_projects_03.csv')
        .then(response => {
            if (!response.ok) {
                throw new Error('Project list could not be loaded.');
            }
            return response.text();
        })
        .then(csv => {
            const rows = csv.trim().split(/\r?\n/).slice(1)
                .map(row => row.split(',').slice(0, 5))
                .filter(row => row.some(cell => cell.trim()));

            projectListBody.innerHTML = rows.map(row => `
                <tr>${row.map(cell => `<td>${cell.trim()}</td>`).join('')}</tr>
            `).join('');
        })
        .catch(() => {
            projectListBody.innerHTML = '<tr><td colspan="5">فهرست پروژه‌ها در حال حاضر قابل بارگذاری نیست.</td></tr>';
        });
});
