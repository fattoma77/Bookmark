var siteNameInput = document.getElementById("siteName");
var siteURLInput = document.getElementById("siteURL");
var submitBtn = document.getElementById("submitBtn");
var tableContent = document.getElementById("tableContent");
var boxInfo = document.getElementById("boxInfo");
var closeBtn = document.getElementById("closeBtn");

var bookmarks = [];

if (localStorage.getItem("bookmarksList")) {
    bookmarks = JSON.parse(localStorage.getItem("bookmarksList"));
    displayBookmarks();
}

function isValid(name, url) {
    var nameRegex = /^.{3,}$/;
    var urlRegex =
        /^(https?:\/\/)([\w\-]+\.)+[\w\-]+(\/[\w\-._~:/?#[\]@!$&'()*+,;=]*)?$/;
    return nameRegex.test(name) && urlRegex.test(url);
}

function addBookmark() {
    var name = siteNameInput.value.trim();
    var url = siteURLInput.value.trim();

    if (!isValid(name, url)) {
        boxInfo.style.display = "flex";
        return;
    }

    if (bookmarks.some((b) => b.name.toLowerCase() === name.toLowerCase())) {
        alert("This bookmark name already exists!");
        return;
    }

    bookmarks.push({ name, url });
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    clearForm();
    displayBookmarks();
}

function clearForm() {
    siteNameInput.value = "";
    siteURLInput.value = "";
}

function displayBookmarks() {
    var tableRows = "";
    for (var i = 0; i < bookmarks.length; i++) {
        tableRows += `
        <tr>
            <td>${i + 1}</td>
            <td>${bookmarks[i].name}</td>
            <td><a class="visit-btn" href="${
            bookmarks[i].url
            }" target="_blank">Visit</a></td>
            <td><button onclick="devareBookmark(${i})" class="devare-btn">Devare</button></td>
        </tr>`;
    }
    tableContent.innerHTML = tableRows;
}

function devareBookmark(index) {
    bookmarks.splice(index, 1);
    localStorage.setItem("bookmarksList", JSON.stringify(bookmarks));
    displayBookmarks();
}

closeBtn.addEventListener("click", function () {
    boxInfo.style.display = "none";
});

submitBtn.addEventListener("click", addBookmark);
