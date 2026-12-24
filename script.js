
function clearDropBoxes() {
    var dropdowns = document.querySelectorAll('.dropdown-content');
    for (var i = 0; i < dropdowns.length; i++) {
        if (dropdowns[i].classList.contains('show-dropbox')) {
            dropdowns[i].classList.remove('show-dropbox');
        }
    }
}

function findDropdown(button) {
    // Desktop: dropdown is inside the same .button-content-container
    var container = button.closest('.button-content-container');
    if (container) return container.querySelector('.dropdown-content');
    // Mobile: dropdown is a sibling inside the parent <li>
    var li = button.closest('li');
    if (li) return li.querySelector('.dropdown-content');
    return null;
}

var dropButtons = document.querySelectorAll('.dropbutton');
for (var i = 0; i < dropButtons.length; i++) {
    dropButtons[i].addEventListener('click', function(e) {
        e.stopPropagation();
        var dropdown = findDropdown(e.currentTarget);
        if (!dropdown) return;

        if (dropdown.classList.contains('show-dropbox')) {
            dropdown.classList.remove('show-dropbox');
        } else {
            clearDropBoxes();
            dropdown.classList.add('show-dropbox');
        }
    });
}

window.addEventListener('click', (e) => {
    if (!e.target.matches('.dropbutton')) {
        clearDropBoxes();
    }
});
/* This code allows user to close dropbox by clicking off of the dropbox */

document.querySelector(".toggle-button").addEventListener("click", () => {
    const navMobile = document.querySelector(".nav-links-mobile");
    if (navMobile.classList.contains("show-dropbox")) {
        navMobile.classList.remove("show-dropbox");
    } 
    else if (!navMobile.classList.contains("show-dropbox")) {
        /* adding cleardropboxes makes sure that the dropboxes close upon clicking on another dropbox */
        navMobile.classList.add("show-dropbox");
    }
});

// Tell screen readers whether each menu is open
function syncExpanded() {
    document.querySelectorAll('button.dropbutton').forEach((button) => {
        button.setAttribute('aria-expanded', findDropdown(button).classList.contains('show-dropbox'));
    });
    document.querySelector('.toggle-button').setAttribute('aria-expanded',
        document.querySelector('.nav-links-mobile').classList.contains('show-dropbox'));
}
// true: runs before the handlers above, which stop some clicks from reaching the window
window.addEventListener('click', () => setTimeout(syncExpanded), true);
