function getPostsWithCallback(callback) {
    showLoading();
    
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/posts', true);
    
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            hideLoading();
            
            if (xhr.status === 200) {
                try {
                    const posts = JSON.parse(xhr.responseText);
                    const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
                    
                    if (callback) {
                        callback(null, sortedPosts);
                    } else {
                        displayResult('callback-result', 'callback-data', sortedPosts);
                    }
                } catch (error) {
                    const errorMsg = 'Ошибка при парсинге JSON: ' + error.message;
                    if (callback) {
                        callback(errorMsg, null);
                    } else {
                        showError('callback-result', errorMsg);
                    }
                }
            } else {
                const errorMsg = 'Ошибка HTTP: ' + xhr.status;
                if (callback) {
                    callback(errorMsg, null);
                } else {
                    showError('callback-result', errorMsg);
                }
            }
        }
    };
    
    xhr.onerror = function() {
        hideLoading();
        const errorMsg = 'Ошибка сети';
        if (callback) {
            callback(errorMsg, null);
        } else {
            showError('callback-result', errorMsg);
        }
    };
    
    xhr.send();
}

function getCommentsWithCallback(callback) {
    showLoading();
    
    const xhr = new XMLHttpRequest();
    xhr.open('GET', 'https://jsonplaceholder.typicode.com/comments', true);
    
    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            hideLoading();
            
            if (xhr.status === 200) {
                try {
                    const comments = JSON.parse(xhr.responseText);
                    const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
                    
                    if (callback) {
                        callback(null, sortedComments);
                    } else {
                        displayResult('callback-result', 'callback-data', sortedComments);
                    }
                } catch (error) {
                    const errorMsg = 'Ошибка при парсинге JSON: ' + error.message;
                    if (callback) {
                        callback(errorMsg, null);
                    } else {
                        showError('callback-result', errorMsg);
                    }
                }
            } else {
                const errorMsg = 'Ошибка HTTP: ' + xhr.status;
                if (callback) {
                    callback(errorMsg, null);
                } else {
                    showError('callback-result', errorMsg);
                }
            }
        }
    };
    
    xhr.onerror = function() {
        hideLoading();
        const errorMsg = 'Ошибка сети';
        if (callback) {
            callback(errorMsg, null);
        } else {
            showError('callback-result', errorMsg);
        }
    };
    
    xhr.send();
}

function getUsersWithPromise() {
    showLoading();
    
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(users => {
            const filteredUsers = users.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
            
            hideLoading();
            displayResult('promise-result', 'promise-data', filteredUsers);
            return filteredUsers;
        })
        .catch(error => {
            hideLoading();
            showError('promise-result', 'Ошибка: ' + error.message);
            throw error;
        });
}

function getTodosWithPromise() {
    showLoading();
    
    return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => {
            if (!response.ok) {
                throw new Error('Ошибка HTTP: ' + response.status);
            }
            return response.json();
        })
        .then(todos => {
            const filteredTodos = todos.filter(todo => !todo.completed);
            
            hideLoading();
            displayResult('promise-result', 'promise-data', filteredTodos);
            return filteredTodos;
        })
        .catch(error => {
            hideLoading();
            showError('promise-result', 'Ошибка: ' + error.message);
            throw error;
        });
}

async function getPostsWithAsync() {
    showLoading();
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        
        if (!response.ok) {
            throw new Error('Ошибка HTTP: ' + response.status);
        }
        
        const posts = await response.json();
        const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
        
        hideLoading();
        displayResult('async-result', 'async-data', sortedPosts);
        return sortedPosts;
    } catch (error) {
        hideLoading();
        showError('async-result', 'Ошибка: ' + error.message);
        throw error;
    }
}

async function getCommentsWithAsync() {
    showLoading();
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        
        if (!response.ok) {
            throw new Error('Ошибка HTTP: ' + response.status);
        }
        
        const comments = await response.json();
        const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
        
        hideLoading();
        displayResult('async-result', 'async-data', sortedComments);
        return sortedComments;
    } catch (error) {
        hideLoading();
        showError('async-result', 'Ошибка: ' + error.message);
        throw error;
    }
}

async function getUsersWithAsync() {
    showLoading();
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
            throw new Error('Ошибка HTTP: ' + response.status);
        }
        
        const users = await response.json();
        const filteredUsers = users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
        
        hideLoading();
        displayResult('async-result', 'async-data', filteredUsers);
        return filteredUsers;
    } catch (error) {
        hideLoading();
        showError('async-result', 'Ошибка: ' + error.message);
        throw error;
    }
}

async function getTodosWithAsync() {
    showLoading();
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        
        if (!response.ok) {
            throw new Error('Ошибка HTTP: ' + response.status);
        }
        
        const todos = await response.json();
        const filteredTodos = todos.filter(todo => !todo.completed);
        
        hideLoading();
        displayResult('async-result', 'async-data', filteredTodos);
        return filteredTodos;
    } catch (error) {
        hideLoading();
        showError('async-result', 'Ошибка: ' + error.message);
        throw error;
    }
}

function showLoading() {
    document.getElementById('loading').style.display = 'block';
}

function hideLoading() {
    document.getElementById('loading').style.display = 'none';
}

function displayResult(containerId, dataId, data) {
    const container = document.getElementById(containerId);
    const dataElement = document.getElementById(dataId);
    
    const displayData = Array.isArray(data) ? data.slice(0, 10) : data;
    
    dataElement.textContent = JSON.stringify(displayData, null, 2);
    container.style.display = 'block';
    
    const count = Array.isArray(data) ? data.length : 1;
    const message = Array.isArray(data) && data.length > 10 
        ? `Показано ${Math.min(10, data.length)} из ${data.length} элементов`
        : `Получено ${count} элементов`;
    
    showSuccess(containerId, message);
}

function showError(containerId, message) {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="error">${message}</div>`;
    container.style.display = 'block';
}

function showSuccess(containerId, message) {
    const container = document.getElementById(containerId);
    const existingContent = container.innerHTML;
    container.innerHTML = existingContent + `<div class="success">${message}</div>`;
}

function demonstrateCallbackChain() {
    console.log('=== Демонстрация цепочки коллбэков ===');
    
    getPostsWithCallback((error, posts) => {
        if (error) {
            console.error('Ошибка при получении posts:', error);
            return;
        }
        
        console.log('Posts получены, количество:', posts.length);
        console.log('Первый post (самый длинный title):', posts[0]);
        
        getCommentsWithCallback((error, comments) => {
            if (error) {
                console.error('Ошибка при получении comments:', error);
                return;
            }
            
            console.log('Comments получены, количество:', comments.length);
            console.log('Первый comment (по алфавиту):', comments[0]);
        });
    });
}

function demonstratePromiseChain() {
    console.log('=== Демонстрация цепочки промисов ===');
    
    getUsersWithPromise()
        .then(users => {
            console.log('Users получены, количество:', users.length);
            console.log('Первый user:', users[0]);
            return getTodosWithPromise();
        })
        .then(todos => {
            console.log('Todos получены, количество:', todos.length);
            console.log('Первый todo (не выполненный):', todos[0]);
        })
        .catch(error => {
            console.error('Ошибка в цепочке промисов:', error);
        });
}

async function demonstrateAsyncAwait() {
    console.log('=== Демонстрация async/await ===');
    
    try {
        const posts = await getPostsWithAsync();
        console.log('Posts получены через async/await, количество:', posts.length);
        
        const comments = await getCommentsWithAsync();
        console.log('Comments получены через async/await, количество:', comments.length);
        
        const users = await getUsersWithAsync();
        console.log('Users получены через async/await, количество:', users.length);
        
        const todos = await getTodosWithAsync();
        console.log('Todos получены через async/await, количество:', todos.length);
        
        console.log('Все операции выполнены успешно!');
    } catch (error) {
        console.error('Ошибка в async/await:', error);
    }
}