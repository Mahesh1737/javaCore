let searchInput = document.getElementById('search-box');
const searchBtn = document.getElementById('submit-btn');
let loader = document.querySelector('.loader');
let wrapper = document.querySelector('.wrapper');

let generateGif = function () {

    if (searchInput.value !== "") {


        console.log('button is clicked');
        //if the GIF are loading then show the loader instead
        loader.style.display = "block";
        wrapper.style.display = "none";

        //limit the count of the GIF display on page at a time
        let gifCount = 10;

        let apiKey = "BrzFWkwBxHjmQQiYLzISM8iT01JX3y6l";

        let finalUrl = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${searchInput.value}&limit=${gifCount}&offset=0&rating=g&lang=en`;

        wrapper.innerHTML = "";

        async function consumeResponse() {
            try {
                let response = await fetch(finalUrl);
                let data = await response.json();
                console.log('In the try');
                console.log(data);

                let gifData = data.data;
                // console.log(box);
                gifData.forEach(function (meme) {
                    console.log(meme);
                    // console.log(meme.url);
                    let box = document.createElement('div');
                    // box.className = 'container';
                    box.classList.add("box");
                    wrapper.appendChild(box);
                    // box.style.display = "grid";
                    let imgBox = document.createElement('img');
                    imgBox.className = 'imgBox';
                    imgBox.setAttribute('src', meme.images.downsized_medium.url);
                    console.log(imgBox);

                    imgBox.onload = () => {

                        gifCount--;
                        console.log(gifCount);
                        if (gifCount == 0) {
                            loader.style.display = "none";
                            wrapper.style.display = "grid";

                        }
                    }
                    box.append(imgBox);

                    let copyBtn = document.createElement('button');
                    // copyBtn.setAttribute('type','text');
                    copyBtn.innerHTML = 'copy Url';

                    let copyUrl = `https://media4.giphy.com/media/${meme.id}/giphy.mp4`;

                    copyBtn.addEventListener('click', function () {
                        navigator.clipboard.writeText(copyUrl)
                            .then(() => {
                                alert('GIF copied to the clipboard');
                            })
                            .catch((err) => {
                                alert('Error occur while copying the URL', err);
                            });
                    })
                    box.append(copyBtn);


                })


            }
            catch (error) {
                console.log("error while fetching data from the api", error);
            }
        }

        consumeResponse();

    }
}

//generate the GIF on the load
window.addEventListener('load', generateGif);

//generate the GIF on clicking on the search
searchBtn.addEventListener('click', generateGif)