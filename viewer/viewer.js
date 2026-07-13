import * as pdfjsLib from "./pdfjs/pdf.mjs";
pdfjsLib.GlobalWorkerOptions.workerSrc =
    "./pdfjs/pdf.worker.mjs";
const textDiv = document.getElementById("text");
const params=new URLSearchParams(window.location.search);
const file=params.get("file");
// console.log("PDF file", file);
let pages=[];
let currentIndex=0;

const loadingTask=pdfjsLib.getDocument({
    url:file
});
loadingTask.promise.then(async pdf=>{
    console.log("PDF loaded");
    console.log("Pages:", pdf.numPages);
    for(let i=1;i<=pdf.numPages;i++){
        const page=await pdf.getPage(i);
        const textContent=await page.getTextContent();
        const PageWords = [];
        textContent.items.forEach(item=>{
            if(item.str.trim() !== "") {
        PageWords.push(item.str);}
        });
        pages.push({
            pageNumber:i,
            PageWords:PageWords
        });
    }
    console.log(pages)
    pages.forEach(page=>{
        const pageDiv=document.createElement("div");
        const title=document.createElement("h3");
        title.innerText="page"+page.pageNumber;
        const text=document.createElement("p");
        text.innerText=page.PageWords.join(" ");
        pageDiv.appendChild(title);
        pageDiv.appendChild(text);
        textDiv.appendChild(pageDiv);
    })
});
let currentPageIndex = 0;
let currentWordIndex = 0;   
function showCurrentWord(){
    const page=pages[currentPageIndex]
    const word=page.PageWords[currentWordIndex];
    const text=page.PageWords.join(" ");
    const parts=text.split(word);
    textDiv.innerHTML=parts[0] +
        `<span style="font-weight:bold; background-color:yellow">
            ${word}
        </span>` +
        parts.slice(1).join(word);
}
document.addEventListener("keydown", function(event){
    if(event.key==="Tab"){
        event.preventDefault();
        if(pages.length===0){
            return;
        }
        showCurrentWord();
        currentWordIndex++;
        if(currentWordIndex>=pages[currentPageIndex].PageWords.length){
            currentWordIndex=0;
            currentPageIndex++;
        }
        if(currentPageIndex>=pages.length){
            currentPageIndex=0;
        }
    }
})
document.addEventListener("keydown", function(event){

    console.log("Key:", event.key);

})
