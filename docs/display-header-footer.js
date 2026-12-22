// D I S P L A Y I N G   H E A D E R / F O O T E R

// Declaration
// will load the contents at the url, check if it is valid and then returns it if it is
async function readPageComp(url) {
    const response = await fetch(url);
    
    if (!response.ok) {
        console.log("Error " + url, response);
        return;
    }
    
    return await response.text();
}


// Implementation
// will find the .main-header html element and the replace it with the prebuilt one (in short, it loads the header)
if (document.querySelector(".main-header")) {
    readPageComp("../components/header.html").then(content => {
        document.querySelector(".main-header").innerHTML = content;
    });
}
else if (document.querySelector(".index-header")) {
    readPageComp("../components/header.html").then(content => {
        document.querySelector(".index-header").innerHTML = content;
    });
}

if (document.querySelector(".main-footer")) {
    readPageComp("../components/footer.html").then(content => {
        document.querySelector(".main-footer").innerHTML = content;
    });
}
else if (document.querySelector(".index-footer")) {
    readPageComp("../components/footer.html").then(content => {
        document.querySelector(".index-footer").innerHTML = content;
    });
}