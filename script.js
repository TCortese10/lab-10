// Task 1
document.getElementById('loadFetch').addEventListener('click', function () { //calling API with fetch
    fetch('https://jsonplaceholder.typicode.com/posts/1')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
            displayData(data);
        })
        .catch(error => console.error('Error fetching data:', error));
});

//sets table data and appends it
function displayData(data) {
    const tableBody = document.getElementById('outputTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = ''; 

    const row = document.createElement('tr');
    const cellTitle = document.createElement('td');
    cellTitle.textContent = data.title;
    const cellBody = document.createElement('td');
    cellBody.textContent = data.body;

    row.appendChild(cellTitle);
    row.appendChild(cellBody);

    tableBody.appendChild(row);
    

}

// Task 2
document.getElementById('loadXHR').addEventListener('click', function() {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts/2', true);

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) { 
            if (xhr.status === 200) { 
                const data = JSON.parse(xhr.responseText);
                console.log(data);
                displayData(data);
            } else {
                console.error('Error fetching data:', xhr.statusText);
            }
        }
    };

    xhr.send();
});

//sets table data and appends it
function displayData(data) {
    const tableBody = document.getElementById('outputTable').getElementsByTagName('tbody')[0];
    tableBody.innerHTML = '';

   
    const row = document.createElement('tr');
    const cellTitle = document.createElement('td');
    cellTitle.textContent = data.title;
    const cellBody = document.createElement('td');
    cellBody.textContent = data.body;

    row.appendChild(cellTitle);
    row.appendChild(cellBody);
    
    
    tableBody.appendChild(row);
}
// task 3
document.getElementById('postForm').addEventListener('submit', function(event) { 
    event.preventDefault();

    const title = document.getElementById('postTitle').value.trim();
    const body = document.getElementById('postBody').value.trim();

    const messageDiv = document.getElementById('message');
    if (messageDiv) messageDiv.textContent = '';

    const postData = {
        title: title,
        body: body
    };
    
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(postData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        if (messageDiv) messageDiv.textContent = 'Post added successfully';
    })
    .catch(error => {
        if (messageDiv) messageDiv.textContent = 'Error Adding Post';
    });


});

// Task 4
document.getElementById('updatePostForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const postId = document.getElementById('updatePostId').value.trim();
    const title = document.getElementById('updatePostTitle').value.trim();
    const body = document.getElementById('updatePostBody').value.trim();

    const updateMessageDiv = document.getElementById('updateMessage');
    updateMessageDiv.textContent = ''; 

    if (!postId) {
        updateMessageDiv.textContent = 'Please enter a valid Post ID.';
        return;
    }

    const xhr = new XMLHttpRequest();
    const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

    xhr.open('PUT', url, true);
    xhr.setRequestHeader('Content-Type', 'application/json;charset=UTF-8');

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status >= 200 && xhr.status < 300) {
                // Request successful
                const updatedData = JSON.parse(xhr.responseText);
                updateMessageDiv.textContent = 'Post updated successfully.';
                displayData(updatedData);
            } else {
                updateMessageDiv.textContent = 'Error updating post.';
            }
        }
    };

    const updatedPost = {
        title: title,
        body: body
    };

    xhr.send(JSON.stringify(updatedPost));
});

