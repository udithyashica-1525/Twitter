const predefinedUsername = "udith yashica";
const predefinedPassword = "password321";

document.getElementById('login-button').addEventListener('click', function() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === predefinedUsername && password === predefinedPassword) {
        document.getElementById('login-form').style.display = 'none';
        document.getElementById('nav-menu').style.display = 'block';
        document.getElementById('tweet-form').style.display = 'block';
        document.getElementById('tweets').style.display = 'block';
    } else {
        document.getElementById('login-error').textContent = "Invalid username or password.";
    }
});

document.getElementById('tweet-button').addEventListener('click', function() {
    const tweetText = document.querySelector('textarea').value;
    if (tweetText) {
        const tweetsList = document.getElementById('tweets-list');
        const newTweet = document.createElement('li');
        newTweet.textContent = tweetText;
        tweetsList.appendChild(newTweet);
        document.querySelector('textarea').value = '';
    } else {
        alert('Please write a tweet before posting.');
    }
});