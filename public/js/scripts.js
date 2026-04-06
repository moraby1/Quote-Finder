// Target specifically the author links
let authorLinks = document.querySelectorAll(".author-link");
for (let link of authorLinks) {
    link.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo(event) {
    event.preventDefault(); // Stop page from jumping

    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    let author = data[0];

    let authorInfo = document.querySelector("#authorInfo");

    authorInfo.innerHTML = `
        <div class="row">
            <div class="col-md-4 text-center">
                <img src="${author.portrait}" class="img-fluid rounded shadow mb-3" alt="${author.firstName}">
            </div>
            <div class="col-md-8">
                <h2 class="text-primary">${author.firstName} ${author.lastName}</h2>
                <p><strong>Profession:</strong> ${author.profession}</p>
                <p><strong>Country:</strong> ${author.country}</p>
                <p><strong>Sex:</strong> ${author.sex === 'M' ? 'Male' : 'Female'}</p>
                <p><strong>Born:</strong> ${new Date(author.dob).toLocaleDateString()}</p>
                ${author.dod ? `<p><strong>Died:</strong> ${new Date(author.dod).toLocaleDateString()}</p>` : ''}
                <hr>
                <h5>Biography</h5>
                <p class="text-muted small">${author.biography}</p>
            </div>
        </div>
    `;

    // Initialize and show modal
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
}