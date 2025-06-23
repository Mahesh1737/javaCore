const insert = document.querySelector('.insert');

window.addEventListener('keyup', (e) => {

    console.log(e.key === ' ' ? 'space' : e.key + "-" + e.keyCode + "-" + e.code);

    insert.innerHTML = `    
<table border="1" style="text-align:center;">
    <tr>
        <th>Keyname</th>
        <th>Key code</th>
        <th>Code</th>
    </tr>
    <tr>
        <td>${e.key === ' ' ? 'space' : e.key}</td>
        <td>${e.keyCode}</td>
        <td>${e.code}</td>
    </tr>
</table>
    `;

})