document.addEventListener('DOMContentLoaded', function () {
    const disclosures = document.querySelectorAll('button.more-authors, button.abstract, button.bibtex');
    disclosures.forEach(function (button) {
        const panel = document.getElementById(button.getAttribute('aria-controls'));
        if (!panel) return;

        const authorLabel = button.classList.contains('more-authors') ? button.textContent : '';
        function setExpanded(expanded) {
            panel.hidden = !expanded;
            panel.classList.toggle('open', expanded);
            button.setAttribute('aria-expanded', String(expanded));
            if (authorLabel) {
                button.textContent = expanded ? 'Show fewer authors' : authorLabel;
            }
        }

        setExpanded(!panel.hidden);
        button.addEventListener('click', function () {
            setExpanded(panel.hidden);
        });
    });

    document.querySelectorAll('a.waves-effect, a.waves-light').forEach(function (link) {
        link.classList.remove('waves-effect', 'waves-light');
    });
});
