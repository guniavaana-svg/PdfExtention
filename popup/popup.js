const openPdf=document.querySelector(".openPdf");
openPdf.addEventListener("click", function(){
    chrome.tabs.query(
        {active:true, currentWindow:true},
        function(tabs){
            const pdfUrl=tabs[0].url;
            // console.log("pdf url:",pdfUrl);
            const viwerUrl=chrome.runtime.getURL(
                "viewer/viewer.html"
            );
            const finalUrl=`${viwerUrl}?file=${encodeURIComponent(pdfUrl)}`;
            // console.log("viewer URL:",viwerUrl)
            console.log("Opening:", finalUrl)
            chrome.tabs.create({
                url:finalUrl
            })
        }
    )
    console.log("btn in on")
})