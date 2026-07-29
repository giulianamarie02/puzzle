function showEasy(){

    document.getElementById("puzzleContainer").innerHTML = `
    
    <iframe src="https://www.jigsawplanet.com/?rc=play&amp;pid=04e62315bf71&amp;view=iframe&amp;bgcolor=0xffffff" style="width:100%;height:600px" frameborder="0" allowfullscreen></iframe>

    `;
}


function showHard(){

    document.getElementById("puzzleContainer").innerHTML = `
    
    <iframe
    src="https://www.jigsawplanet.com/?rc=play&pid=2bc0def98a54&view=iframe"
    style="width:100%;height:700px;border:none;"
    allowfullscreen>
    </iframe>

    `;
}